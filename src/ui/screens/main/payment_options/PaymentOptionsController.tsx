import React, {
    FC,
    useCallback,
    useEffect,
    useLayoutEffect,
    useRef,
    useState,
} from 'react'
import PaymentOptionsView from './PaymentOptionsView'
import { RouteProp, useNavigation, useRoute } from '@react-navigation/native'
import { StackNavigationProp } from '@react-navigation/stack'
import { HomeStackParamList } from 'routes/HomeStack'
import HeaderTitle from 'ui/components/headers/header_title/HeaderTitle'
import HeaderLeftTextWithIcon from 'ui/components/headers/header_left_text_with_icon/HeaderLeftTextWithIcon'
// import Left from 'assets/images/left.svg'
import Left from 'ui/components/svgassets/Left'
import { EVENT, STRINGS } from 'config'
import { usePreventDoubleTap } from 'hooks'
import { useAppDispatch, useAppSelector } from 'hooks/redux'
import { BottomTabNavigationProp } from '@react-navigation/bottom-tabs'
import { HomeBottomBarParamList } from 'routes/HomeBottomBar'
import AddCreditCardController from '../More/CreditCards/AddCreditCard/AddCreditCardController'
import { useGeneralApis } from 'repo/general/GeneralApis'
import { RootState } from 'stores/store'
import { CreditCard } from 'models/api_responses/GetCreditCardResponseModel'
import SimpleToast from 'react-native-simple-toast'
import _ from 'lodash'
import { UpdatePaymentMethodRequestModel } from 'models/api_requests/UpdatePaymentMethodRequestModel'
import {
    AssociatedClients,
    FlightDetails,
} from 'models/api_responses/GetTripsResponseModel'
import EventBus from 'react-native-event-bus'
import HeaderRightTextWithIcon from 'ui/components/headers/header_right_text_with_icon/HeaderRightTextWithIcon'
// import AssociatesIcon from 'assets/images/manage_associates.svg'
import AssociatesIcon from 'ui/components/svgassets/ManageAssociates'
import ManageAssociates from 'ui/components/organisms/manage_associates/ManageAssociates'
import { MultiSelect } from 'models/MultiSelect'
import { useAssociates } from 'hooks/useAssociates'
import { EUserRoleName } from 'models/enums/EUserRoleName'
import { setBookingAlertStatus } from 'stores/generalSlice'
import { EFlightStatus } from 'models/enums/EFlightStatus'
import { useBookingApis } from 'repo/booking/BookingApis'

type HomeNavigationProp = StackNavigationProp<HomeStackParamList, 'Home'>
type paymentNavigationProp = RouteProp<HomeStackParamList, 'PaymentOptions'>
export type BottomBarNavigation =
    BottomTabNavigationProp<HomeBottomBarParamList>

const PaymentOptionsController: FC = () => {
    const route = useRoute<paymentNavigationProp>()
    const navigation = useNavigation<HomeNavigationProp>()
    const [submitCount, setSubmitCount] = useState(0)
    const [addCardModal, setAddCardModal] = useState(false)
    const bottomBarNavigation = useNavigation<BottomBarNavigation>()
    const { user } = useAppSelector((state: RootState) => state.auth)
    const { request: getCardsRequest, loading } = useGeneralApis().getCards
    const { request: submitContractRequest, loading: submitContractLoading } =
        useBookingApis().submitContract
    const [cardData, setCardData] = useState<CreditCard[] | undefined>(
        undefined
    )
    const { client } = useAppSelector((state: RootState) => state.general)
    const [isMultiSelectAssociates, setIsMultiSelectAssociates] =
        useState<boolean>(false)
    const [booking, setBooking] = useState<FlightDetails | undefined>()
    const { request: getBookingRequest } = useBookingApis().getBooking
    const [selectedPaymentOption, setSelectedPaymentOption] = useState<string>()
    const [associates, setAssociates] = useState<MultiSelect[]>()
    const dispatch = useAppDispatch()

    const {
        request: getAssociates,
        associatesList,
        loading: isLoadingPB,
    } = useAssociates({
        accountType: 'associate-client',
        clientId: client?.clientId,
    })

    const filterdAssociate = useCallback(
        (items: AssociatedClients[]) => {
            let itemContainer: MultiSelect[] = []
            associatesList?.map((_item) => {
                let itemToFind = items.find(
                    (singleAssociate) => singleAssociate.userId === _item.id
                )
                let item: MultiSelect = {
                    id: _item.id ?? 0,
                    title: _item.title ?? '',
                    isSelected: itemToFind ? true : false,
                }
                itemContainer.push(item)
            })
            setAssociates(itemContainer)
        },
        [associatesList]
    )

    const {
        request: updatePaymentMethodRequest,
        loading: updatePaymentMethodLoader,
    } = useBookingApis().updatePaymentMethod
    let requesModel = useRef<UpdatePaymentMethodRequestModel>({})

    const getBooking = usePreventDoubleTap(async () => {
        const { hasError, dataBody, errorBody, statusCode } =
            await getBookingRequest({
                id: route.params?.flightDetails?.id!,
                clientId: client?.clientId ?? undefined,
            })
        if (!hasError || dataBody !== undefined) {
            setBooking(dataBody?.data)
        } else {
            if (statusCode === 403) {
                SimpleToast.show(
                    'You are not authorized to view this contract.'
                )
                navigation.goBack()
            } else {
                if (statusCode !== 401) {
                    SimpleToast.show(
                        errorBody ?? STRINGS.common.some_thing_bad_happened
                    )
                }
            }
        }
    })

    useLayoutEffect(() => {
        navigation.setOptions({
            headerTitle: () => <HeaderTitle text={'Payment Options'} />,
            headerLeft: () => (
                <HeaderLeftTextWithIcon
                    icon={() =>  <Left width={12} height={12} />}
                    text={STRINGS.common.back_btn}
                    onPress={() => {
                        navigation.goBack()
                    }}
                />
            ),
            headerRight: () => (
                <HeaderRightTextWithIcon
                    showIcon={true}
                    icon={() => (
                        <AssociatesIcon width="25" height="25" fill="#fff" />
                    )}
                    onPress={() => setIsMultiSelectAssociates(true)}
                />
            ),
        })
    }, [navigation])
    const didUpdatePaymentMethod = useCallback(async () => {
        requesModel.current.clientId = client?.clientId ?? undefined
        const { hasError, dataBody, errorBody, statusCode } =
            await updatePaymentMethodRequest(requesModel.current)

        if (hasError || dataBody === undefined) {
            if (statusCode !== 401) {
                SimpleToast.show(
                    errorBody ?? STRINGS.common.some_thing_bad_happened
                )
            }
        } else {
            // SimpleToast.show(dataBody.message)
            if (route.params.isFromFlightDetails) {
                bottomBarNavigation.goBack()
            } else {
                SimpleToast.show(
                    'Payment method has been selected successfully.'
                )
                EventBus.getInstance().fireEvent(EVENT.REFRESH_BOOKING_LISTING)
                dispatch(setBookingAlertStatus(EFlightStatus.CONTRACT_SIGNED))
                // bottomBarNavigation.navigate('MyTrips', {
                //     screen: 'TakeActions',
                // })
                bottomBarNavigation.navigate("HomeBase", {
                                            screen: "MyTrips",
                                            params: { screen: "TakeActions" }
                                        });
            }
        }
    }, [
        bottomBarNavigation,
        client?.clientId,
        dispatch,
        route.params.isFromFlightDetails,
        updatePaymentMethodRequest,
    ])
    const submitContract = useCallback(async () => {
        const { hasError, dataBody, errorBody, statusCode } =
            await submitContractRequest(route?.params?.requestModel!)
        if (!hasError || dataBody !== undefined) {
            if (booking?.isCreditCardRequired) {
                didUpdatePaymentMethod()
            } else {
                SimpleToast.show('Contract has beeen signed successfully')
                EventBus.getInstance().fireEvent(EVENT.REFRESH_BOOKING_LISTING)
                dispatch(setBookingAlertStatus(EFlightStatus.CONTRACT_SIGNED))
                // bottomBarNavigation.navigate('MyTrips', {
                //     screen: 'TakeActions',
                // })
                bottomBarNavigation.navigate("HomeBase", {
                                            screen: "MyTrips",
                                            params: { screen: "TakeActions" }
                                        });
            }
        } else {
            if (statusCode !== 401) {
                SimpleToast.show(
                    errorBody ?? STRINGS.common.some_thing_bad_happened
                )
            }
        }
    }, [
        booking?.isCreditCardRequired,
        bottomBarNavigation,
        didUpdatePaymentMethod,
        dispatch,
        route?.params?.requestModel,
        submitContractRequest,
    ])

    const onSubmit = usePreventDoubleTap(() => {
        setSubmitCount(submitCount + 1)
        requesModel.current.bookingId = booking?.id.toString()
        if (selectedPaymentOption === undefined) {
            SimpleToast.show('Payment method field is required.')
            return
        } else {
            requesModel.current.paymentMethod = selectedPaymentOption
        }
        let selectedCard =
            cardData?.find((card) => card.isSelected) ||
            cardData?.find((card) => card.isDefault)

        if (
            !selectedCard &&
            (booking?.isCreditCardRequired ||
                selectedPaymentOption === 'credit-card')
        ) {
            if (!cardData?.length) {
                SimpleToast.show('Please add a credit card before continuing.')
            } else {
                SimpleToast.show(
                    'Please select a credit card before continuing.'
                )
            }
        } else {
            if (selectedCard) {
                requesModel.current.paymentMethodId =
                    selectedCard?.customerPaymentProfileId
            }
            submitContract()
        }
    })

    const onPressAddCard = () => {
        setAddCardModal(true)
    }

    const getCards = usePreventDoubleTap(async (onComplete?: () => void) => {
        const { hasError, dataBody, errorBody, statusCode } =
            await getCardsRequest({
                user_id:
                    user?.roleName === EUserRoleName.CLIENT
                        ? user?.id
                        : client?.clientId,
            })
        if (!hasError && dataBody !== undefined) {
            setCardData(dataBody.data)
            onComplete?.()
        } else {
            onComplete?.()
            if (statusCode !== 401) {
                SimpleToast.show(
                    errorBody ?? STRINGS.common.some_thing_bad_happened
                )
            }
        }
    })

    useEffect(() => {
        getCards()
        getAssociates()
        getBooking()
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [])

    useEffect(() => {
        if (associatesList?.length) {
            filterdAssociate(booking?.associatedClients ?? [])
        }
    }, [associatesList, booking?.associatedClients, filterdAssociate])
    const setSelectedCard = (card: CreditCard) => {
        cardData?.filter((item) => {
            if (
                item.customerPaymentProfileId === card.customerPaymentProfileId
            ) {
                item.isSelected = true
            } else {
                item.isSelected = false
            }
        })

        setCardData(_.cloneDeep(cardData))
    }

    const didSelectPaymentOption = (option: string) => {
        setSelectedPaymentOption(option)
    }

    const updateCardList = (card: CreditCard) => {
        getCards()
        setCardData(_.cloneDeep(card))
    }

    return (
        <>
            <PaymentOptionsView
                onSubmit={onSubmit}
                submitCount={submitCount}
                onPressAddCard={onPressAddCard}
                cardsData={cardData}
                loading={loading}
                setSelectedCard={setSelectedCard}
                didSelectPaymentOption={didSelectPaymentOption}
                updatePaymentMethodLoader={
                    booking?.isCreditCardRequired
                        ? updatePaymentMethodLoader
                        : submitContractLoading
                }
                booking={booking}
                insuranceStatus={route?.params?.insuranceStatus!}
            />
            <AddCreditCardController
                showModal={addCardModal}
                onModalClose={() => setAddCardModal(false)}
                addCreditCrdCallBack={(card) => updateCardList(card)}
                isDefault
            />
            {isMultiSelectAssociates && (
                <ManageAssociates
                    isMultiSelectAssociates={isMultiSelectAssociates}
                    setIsMultiSelectAssociates={setIsMultiSelectAssociates}
                    setAssociates={setAssociates}
                    associates={associates}
                    isModify={true}
                    bookingId={route?.params?.flightDetails?.id}
                    shouldShowProgressBar={isLoadingPB}
                />
            )}
        </>
    )
}

export default PaymentOptionsController
