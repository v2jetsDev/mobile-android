import { RouteProp, useNavigation, useRoute } from '@react-navigation/native'
import { StackNavigationProp } from '@react-navigation/stack'
import { COLORS, EVENT, STRINGS } from 'config'
import Strings from 'config/Strings'
import React, {
    FC,
    useCallback,
    useEffect,
    useLayoutEffect,
    useRef,
    useState,
} from 'react'
import { HomeStackParamList } from 'routes/HomeStack'
import HeaderLeftTextWithIcon from 'ui/components/headers/header_left_text_with_icon/HeaderLeftTextWithIcon'
import HeaderTitle from 'ui/components/headers/header_title/HeaderTitle'
// import Left from 'assets/images/left.svg'
import Left from 'ui/components/svgassets/Left'
import ReviewContractView from './ReviewContractView'
import { usePreventDoubleTap } from 'hooks'
import { HomeBottomBarParamList } from 'routes/HomeBottomBar'
import { BottomTabNavigationProp } from '@react-navigation/bottom-tabs'
import { useBookingApis } from 'repo/booking/BookingApis'
import SimpleToast from 'react-native-simple-toast'
import {
    AssociatedClients,
    FlightDetails,
} from 'models/api_responses/GetTripsResponseModel'
import EventBus from 'react-native-event-bus'
import {
    setBookingAlertStatus,
    setDynamicLink,
    setShowTripModalFromOther,
    setShowTripsModalonHome,
} from 'stores/generalSlice'
import { useAppDispatch, useAppSelector } from 'hooks/redux'
import { EFlightStatus } from 'models/enums/EFlightStatus'
import { useFlightApis } from 'repo/flight/FlightApis'
import { RootState } from 'stores/store'
import HeaderRightTextWithIcon from 'ui/components/headers/header_right_text_with_icon/HeaderRightTextWithIcon'
// import AssociatesIcon from 'assets/images/manage_associates.svg'
import AssociatesIcon from 'ui/components/svgassets/ManageAssociates'
import ManageAssociates from 'ui/components/organisms/manage_associates/ManageAssociates'
import { MultiSelect } from 'models/MultiSelect'
import { useAssociates } from 'hooks/useAssociates'
import { SubmitContractRequestModel } from 'models/api_requests/SubmitContractRequestModel'

type props = {}

export type SignatureType = {
    value: string
    type: string
}
type HomeNavigationProp = StackNavigationProp<HomeStackParamList, 'Home'>

type ContractNavigationProp = RouteProp<HomeStackParamList, 'ReviewContract'>

export type TripsTabNavigation = BottomTabNavigationProp<HomeBottomBarParamList>

export type BottomBarNavigation =
    BottomTabNavigationProp<HomeBottomBarParamList>

const ReviewContractController: FC<props> = ({}) => {
    const navigation = useNavigation<HomeNavigationProp>()
    const requestModel = useRef<SubmitContractRequestModel>()
    const tripsTabNavigation = useNavigation<TripsTabNavigation>()
    const route = useRoute<ContractNavigationProp>()
    const { user } = useAppSelector((state: RootState) => state.auth)
    const { client } = useAppSelector((state: RootState) => state.general)
    const [booking, setBooking] = useState<FlightDetails | undefined>()
    const [signatureImage, setSignatureImage] = useState<string>('')
    const [isMultiSelectAssociates, setIsMultiSelectAssociates] =
        useState<boolean>(false)
    const [initialImage, setInitialImage] = useState<string>('')
    const selectedSign = useRef<boolean>(false)
    const { request: getBookingRequest, loading } = useBookingApis().getBooking
    const [shouldOverrideParams, setShouldOverrideParams] = useState<
        boolean | undefined
    >(undefined)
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
    const { request: getGuestBookingRequest, loading: guestLoading } =
        useFlightApis().getGuestBooking
    const { request: submitContractRequest, loading: submitLoader } =
        useBookingApis().submitContract

    const { request: submitGuestContractRequest, loading: submitGuestLoader } =
        useBookingApis().submitGuestContract

    const getBooking = usePreventDoubleTap(async () => {
        const { hasError, dataBody, errorBody, statusCode } =
            await getBookingRequest({
                id: route?.params?.bookingId,
                clientId: client?.clientId ?? undefined,
                contract: true,
                insurance: true,
            })
        if (!hasError || dataBody !== undefined) {
            if (
                !route?.params?.isOpenForView &&
                dataBody?.data.status !== EFlightStatus.READY_TO_BOOK
            ) {
                setShouldOverrideParams(true)
                setInitialImage(dataBody?.data?.initialsURL ?? '')
                setSignatureImage(dataBody?.data?.signatureURL ?? '')
            }
            setBooking(dataBody?.data)
            if (route?.params?.isOpenForView) {
                setInitialImage(dataBody?.data?.initialsURL ?? '')
                setSignatureImage(dataBody?.data?.signatureURL ?? '')
            }
            dispatch(setDynamicLink(undefined))
        } else {
            dispatch(setDynamicLink(undefined))
            if (statusCode !== 403) {
                if (statusCode !== 401) {
                    SimpleToast.show(
                        errorBody ?? STRINGS.common.some_thing_bad_happened
                    )
                }
            } else {
            }
        }
    })

    const getGuestBooking = usePreventDoubleTap(async () => {
        const { hasError, dataBody, errorBody, statusCode } =
            await getGuestBookingRequest({
                contract: true,
                guestId: route.params.guestID,
                flightId: route?.params?.bookingId.toString(),
            })
        if (!hasError || dataBody !== undefined) {
            if (
                !route?.params?.isOpenForView &&
                dataBody?.data.status !== EFlightStatus.READY_TO_BOOK
            ) {
                // navigation.goBack()
                // SimpleToast.show('Contract is already signed')
                setShouldOverrideParams(true)
                setInitialImage(dataBody?.data?.initialsURL ?? '')
                setSignatureImage(dataBody?.data?.signatureURL ?? '')
            }
            setBooking(dataBody?.data)
            if (route?.params?.isOpenForView) {
                setInitialImage(dataBody?.data?.initialsURL ?? '')
                setSignatureImage(dataBody?.data?.signatureURL ?? '')
            }
            dispatch(setDynamicLink(undefined))
        } else {
            dispatch(setDynamicLink(undefined))
            if (statusCode !== 403) {
                if (statusCode !== 401) {
                    SimpleToast.show(
                        errorBody ?? STRINGS.common.some_thing_bad_happened
                    )
                }
            }
        }
    })

    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    const submitContract = useCallback(
        async (content: string) => {
            const { hasError, dataBody, errorBody, statusCode } =
                await submitContractRequest({
                    bookingId: route.params.bookingId.toString(),
                    signature: signatureImage ?? '',
                    initials: initialImage ?? '',
                    contract: content,
                    additionalTerms: booking?.termsAndConditions ?? '',
                    clientId: client?.clientId ?? undefined,
                })
            if (!hasError || dataBody !== undefined) {
                SimpleToast.show('Contract has beeen signed successfully')
                EventBus.getInstance().fireEvent(EVENT.REFRESH_BOOKING_LISTING)
                dispatch(setBookingAlertStatus(EFlightStatus.CONTRACT_SIGNED))
                // tripsTabNavigation.navigate('MyTrips', {
                //     screen: 'TakeActions',
                // })
                tripsTabNavigation.navigate("HomeBase", {
                                            screen: "MyTrips",
                                            params: { screen: "TakeActions" }
                                        });
            } else {
                if (statusCode !== 401) {
                    SimpleToast.show(
                        errorBody ?? STRINGS.common.some_thing_bad_happened
                    )
                }
            }
        },
        [
            booking?.termsAndConditions,
            client?.clientId,
            dispatch,
            initialImage,
            route.params.bookingId,
            signatureImage,
            submitContractRequest,
            tripsTabNavigation,
        ]
    )

    useEffect(() => {
        dispatch(setShowTripModalFromOther(false))
        dispatch(setShowTripsModalonHome(false))
    }, [dispatch])

    const submitGuestContract = useCallback(
        async (content: string) => {
            const { hasError, dataBody, errorBody, statusCode } =
                await submitGuestContractRequest({
                    bookingId: route.params.bookingId.toString(),
                    signature: signatureImage ?? '',
                    initials: initialImage ?? '',
                    contract: content,
                    additionalTerms: booking?.termsAndConditions ?? '',
                    guestId: route.params.guestID,
                })
            if (!hasError || dataBody !== undefined) {
                SimpleToast.show('Contract has beeen signed successfully')
                EventBus.getInstance().fireEvent(EVENT.REFRESH_BOOKING_LISTING)
                dispatch(setBookingAlertStatus(EFlightStatus.CONTRACT_SIGNED))
            } else {
                if (statusCode !== 401) {
                    SimpleToast.show(
                        errorBody ?? STRINGS.common.some_thing_bad_happened
                    )
                }
            }
        },
        [
            booking?.termsAndConditions,
            dispatch,
            initialImage,
            route,
            signatureImage,
            submitGuestContractRequest,
        ]
    )

    const getBookingRequests = useCallback(() => {
        if (
            route?.params?.guestID &&
            route.params.guestID !== user?.id.toString()
        ) {
            getGuestBooking()
        } else {
            getBooking()
        }
    }, [getBooking, getGuestBooking, route, user])

    useEffect(() => {
        getBookingRequests()
        getAssociates()
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [])
    useEffect(() => {
        if (associatesList?.length) {
            filterdAssociate(booking?.associatedClients ?? [])
        }
    }, [associatesList, booking?.associatedClients, filterdAssociate])
    useLayoutEffect(() => {
        navigation.setOptions({
            headerTitle: () => (
                <HeaderTitle text={Strings.reviewContract.title} />
            ),
            headerLeft: () => (
                <HeaderLeftTextWithIcon
                    icon={() =>  <Left width={12} height={12} />}
                    text={STRINGS.common.back_btn}
                    onPress={() => {
                        setShouldOverrideParams(undefined)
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
            headerStyle: {
                backgroundColor: COLORS.black,
            },
        })
    }, [navigation])

    const onSubmit = usePreventDoubleTap(() => {
        if (booking?.contract) {
            if (
                route?.params?.guestID &&
                route?.params?.guestID !== user?.id.toString()
            ) {
                submitGuestContract(booking?.contract)
            } else {
                requestModel.current = {
                    bookingId: route.params.bookingId.toString(),
                    signature: signatureImage ?? '',
                    initials: initialImage ?? '',
                    contract: booking?.contract,
                    additionalTerms: booking?.termsAndConditions ?? '',
                    clientId: client?.clientId ?? undefined,
                    applyInsurance: false,
                }
                if (booking.insuranceId !== null) {
                    navigation.navigate('Insurance', {
                        booking: booking,
                        requestModel: requestModel.current,
                    })
                } else {
                    navigation.navigate('PaymentOptions', {
                        flightDetails: booking,
                        requestModel: requestModel.current,
                    })
                }
            }
        }
    })

    const viewContract = () => {
        navigation.navigate('ContractContent', {
            bookingId: route?.params.bookingId,
        })
    }

    const didConfirmSignature = useCallback((signature: SignatureType) => {
        if (selectedSign.current === true) {
            setInitialImage(signature.value)
        } else {
            setSignatureImage(signature.value)
        }
    }, [])

    useEffect(() => {
        EventBus.getInstance().addListener(
            EVENT.CONFIRM_SIGNATURE,
            didConfirmSignature
        )

        return () => EventBus.getInstance().removeListener(didConfirmSignature)
    }, [didConfirmSignature])

    const didTapSignature = (isInitial: boolean) => {
        selectedSign.current = isInitial
        navigation.navigate('DigitalSignature')
    }

    const retryCallback = useCallback(() => {
        getBookingRequests()
    }, [getBookingRequests])

    return (
        <>
            <ReviewContractView
                onSubmit={onSubmit}
                booking={booking}
                shouldShowPb={loading || guestLoading}
                viewContract={viewContract}
                submitLoader={submitLoader || submitGuestLoader}
                didTapSignature={didTapSignature}
                signatureImage={signatureImage}
                initialImage={initialImage}
                isOpenForView={
                    shouldOverrideParams
                        ? shouldOverrideParams
                        : route?.params?.isOpenForView ?? false
                }
                retryCallback={retryCallback}
            />
            {isMultiSelectAssociates && (
                <ManageAssociates
                    isMultiSelectAssociates={isMultiSelectAssociates}
                    setIsMultiSelectAssociates={setIsMultiSelectAssociates}
                    setAssociates={setAssociates}
                    associates={associates}
                    isModify={true}
                    bookingId={route?.params?.bookingId}
                    shouldShowProgressBar={isLoadingPB}
                />
            )}
        </>
    )
}

export default ReviewContractController
