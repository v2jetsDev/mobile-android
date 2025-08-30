import React, {
    FC,
    useCallback,
    useEffect,
    useLayoutEffect,
    useState,
} from 'react'
import AircraftOptionsView from './AircraftOptionsView'
import { RouteProp, useNavigation, useRoute } from '@react-navigation/native'
import { StackNavigationProp } from '@react-navigation/stack'
import HeaderTitle from 'ui/components/headers/header_title/HeaderTitle'
import HeaderLeftTextWithIcon from 'ui/components/headers/header_left_text_with_icon/HeaderLeftTextWithIcon'
// import Left from 'assets/images/left.svg'
import Left from 'ui/components/svgassets/Left'
import { EVENT, STRINGS } from 'config'
import { HomeStackParamList } from 'routes/HomeStack'
import { usePreventDoubleTap } from 'hooks'
import { useBookingApis } from 'repo/booking/BookingApis'
import SimpleToast from 'react-native-simple-toast'
import {
    AssociatedClients,
    FlightDetails,
} from 'models/api_responses/GetTripsResponseModel'
import { EFlightStatus } from 'models/enums/EFlightStatus'
// import AssociatesIcon from 'assets/images/manage_associates.svg'
import AssociatesIcon from 'ui/components/svgassets/ManageAssociates'
import HeaderRightTextWithIcon from 'ui/components/headers/header_right_text_with_icon/HeaderRightTextWithIcon'
import ManageAssociates from 'ui/components/organisms/manage_associates/ManageAssociates'
import { MultiSelect } from 'models/MultiSelect'
import { useAssociates } from 'hooks/useAssociates'
import { useAppDispatch, useAppSelector } from 'hooks/redux'
import { RootState } from 'stores/store'
import EventBus from 'react-native-event-bus'
import {
    setShowTripModalFromOther,
    setShowTripsModalonHome,
} from 'stores/generalSlice'

type props = {}
type HomeNavigationProp = StackNavigationProp<HomeStackParamList, 'Home'>
type AircraftNavigationProp = RouteProp<HomeStackParamList, 'AircraftOptions'>

const AircraftOptionsController: FC<props> = ({}) => {
    const navigation = useNavigation<HomeNavigationProp>()
    const route = useRoute<AircraftNavigationProp>()
    const [isMultiSelectAssociates, setIsMultiSelectAssociates] =
        useState<boolean>(false)
    const dispatch = useAppDispatch()
    const [booking, setBooking] = useState<FlightDetails | undefined>()
    const [associates, setAssociates] = useState<MultiSelect[]>()
    const { client } = useAppSelector((state: RootState) => state.general)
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
    const openReviewQuoteScreen = usePreventDoubleTap(
        (selectedIndex: number) => {
            navigation.navigate('ReviewQuote', {
                booking: booking!,
                selectedIndex: selectedIndex,
                clientId: client?.clientId,
                selectedFunctionality: '',
            })
        }
    )

    const {
        request: getBookingRequest,
        loading,
        error,
    } = useBookingApis().getBooking

    useLayoutEffect(() => {
        navigation.setOptions({
            headerTitle: () => <HeaderTitle text={'Aircraft Options'} />,
            headerLeft: () => (
                <HeaderLeftTextWithIcon
                    icon={() => <Left width={12} height={12} />} 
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
                        <AssociatesIcon width="25" height="25" fill={'#fff'} />
                    )}
                    onPress={() => setIsMultiSelectAssociates(true)}
                />
            ),
        })
    }, [navigation])
    useEffect(() => {
        dispatch(setShowTripModalFromOther(false))
        dispatch(setShowTripsModalonHome(false))
    }, [dispatch])

    const getBooking = usePreventDoubleTap(async () => {
        const { hasError, dataBody, errorBody, statusCode } =
            await getBookingRequest({
                id: route.params.bookingId,
                clientId: client?.clientId ?? undefined,
            })
        if (!hasError || dataBody !== undefined) {
            if (dataBody?.data.status !== EFlightStatus.QUOTATION_RECEIVED) {
                navigation.goBack()
                SimpleToast.show('The quotation is already approved')
            }
            setBooking(dataBody?.data)
        } else {
            if (statusCode !== 401) {
                SimpleToast.show(
                    errorBody ?? STRINGS.common.some_thing_bad_happened
                )
            }
        }
    })

    useEffect(() => {
        getAssociates()
        getBooking()
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [])

    const refreshBooking = useCallback(() => {
        getBooking()
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [])

    useEffect(() => {
        EventBus.getInstance().addListener(
            EVENT.REFRESH_ASSOCIATES,
            refreshBooking
        )
        return () => EventBus.getInstance().removeListener()
    }, [refreshBooking])

    useEffect(() => {
        if (associatesList?.length) {
            filterdAssociate(booking?.associatedClients ?? [])
        }
    }, [associatesList, booking?.associatedClients, filterdAssociate])
    return (
        <>
            <AircraftOptionsView
                openReviewQuoteScreen={openReviewQuoteScreen}
                booking={booking}
                shouldShowPb={loading}
                error={error}
                retryCallBack={getBooking}
            />
            {isMultiSelectAssociates && (
                <ManageAssociates
                    isMultiSelectAssociates={isMultiSelectAssociates}
                    setIsMultiSelectAssociates={setIsMultiSelectAssociates}
                    setAssociates={setAssociates}
                    associates={associates}
                    isModify={true}
                    bookingId={route.params.bookingId}
                    shouldShowProgressBar={isLoadingPB}
                />
            )}
        </>
    )
}

export default AircraftOptionsController
