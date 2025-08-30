import React, {
    FC,
    useLayoutEffect,
    useState,
    useEffect,
    useCallback,
} from 'react'
import { RouteProp, useNavigation, useRoute } from '@react-navigation/native'
import { StackNavigationProp } from '@react-navigation/stack'
import HeaderTitle from 'ui/components/headers/header_title/HeaderTitle'
import HeaderLeftTextWithIcon from 'ui/components/headers/header_left_text_with_icon/HeaderLeftTextWithIcon'
// import Left from 'assets/images/left.svg'
import Left from 'ui/components/svgassets/Left'
import { EVENT, STRINGS } from 'config'
import { HomeStackParamList } from 'routes/HomeStack'
import ReviewQuoteView from './ReviewQuoteView'
import Strings from 'config/Strings'
import { usePreventDoubleTap } from 'hooks'
import { HomeBottomBarParamList } from 'routes/HomeBottomBar'
import { BottomTabNavigationProp } from '@react-navigation/bottom-tabs'
import { useBookingApis } from 'repo/booking/BookingApis'
import SimpleToast from 'react-native-simple-toast'
import EventBus from 'react-native-event-bus'
import { BookingData } from '../Book/oneway/OneWayView'
import { BOOK_FLIGHT_TYPE } from 'ui/components/BookingCustomField'
import {
    AssociatedClients,
    FlightDetails,
} from 'models/api_responses/GetTripsResponseModel'
import { Airport } from 'models/api_responses/SearchAirportsResponseModel'
import { AircraftType } from 'models/api_responses/GetAircraftTypeResponseModel'
import { useAppDispatch } from 'hooks/redux'
import { EFlightStatus } from 'models/enums/EFlightStatus'
import {
    setDynamicLink,
    setBookingAlertStatus,
    setShowTripsModalonHome,
} from 'stores/generalSlice'
import { formatDate } from 'utils/Util'
import AlertWithTwoButtons from 'ui/components/organisms/app_popup/AlertWithTwoButtons'
import HeaderRightTextWithIcon from 'ui/components/headers/header_right_text_with_icon/HeaderRightTextWithIcon'
// import AssociatesIcon from 'assets/images/manage_associates.svg'
import AssociatesIcon from 'ui/components/svgassets/ManageAssociates'
import ManageAssociates from 'ui/components/organisms/manage_associates/ManageAssociates'
import { MultiSelect } from 'models/MultiSelect'
import { useAssociates } from 'hooks/useAssociates'
import { useAppSelector } from 'hooks/redux'
import { RootState } from 'stores/store'
import dynamicLinks from '@react-native-firebase/dynamic-links'

type props = {}
type HomeNavigationProp = StackNavigationProp<HomeStackParamList, 'Home'>
export type BottomBarNavigation =
    BottomTabNavigationProp<HomeBottomBarParamList>

type ReviewQuoteNavigationProp = RouteProp<HomeStackParamList, 'ReviewQuote'>

export type TripsTabNavigation = BottomTabNavigationProp<HomeBottomBarParamList>

const ReviewQuoteController: FC<props> = ({ }) => {
    const navigation = useNavigation<HomeNavigationProp>()
    const { client } = useAppSelector((state: RootState) => state.general)
    const bottomBarNavigation = useNavigation<BottomBarNavigation>()
    const tripsTabNavigation = useNavigation<TripsTabNavigation>()
    const route = useRoute<ReviewQuoteNavigationProp>()
    const [isMultiSelectAssociates, setIsMultiSelectAssociates] =
        useState<boolean>(false)
    const [isVisible, setIsVisible] = useState<boolean>(false)
    const [associates, setAssociates] = useState<MultiSelect[]>()
    const [bookingDetails, setBookingDetails] = useState<FlightDetails | undefined>()

    const dispatch = useAppDispatch()

    const { request: approveQuoteRequest, loading } =
        useBookingApis().approveQuote

    const { request: cancelBookingRequest, loading: cancelLoader } =
        useBookingApis().cancelBooking

    const {
        request: getAssociates,
        associatesList,
        loading: isLoadingPB,
    } = useAssociates({
        accountType: 'associate-client',
        clientId: client?.clientId,
    })

    const onCancelBooking = usePreventDoubleTap(async (id: number) => {
        const { hasError, dataBody, errorBody, statusCode } =
            await cancelBookingRequest({
                id: (id ?? 0).toString(),
                clientId: client?.clientId ?? undefined,
            })
        if (!hasError && dataBody !== undefined) {
            dispatch(setShowTripsModalonHome(false))
            SimpleToast.show(dataBody.message)
            setIsVisible(false)
            EventBus.getInstance().fireEvent(EVENT.REFRESH_BOOKING_LISTING)
            navigation.reset({
                index: 0,
                routes: [{ name: 'HomeBase' }],
            })
        } else {
            if (statusCode !== 401) {
                SimpleToast.show(
                    errorBody ?? STRINGS.common.some_thing_bad_happened
                )
            }
        }
    })


    const {
        request: getBookingRequest,
        bookingLoading,
        error,
    } = useBookingApis().getBooking

    useLayoutEffect(() => {
        navigation.setOptions({
            headerTitle: () => <HeaderTitle text={Strings.reviewQuote.title} />,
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
                         <AssociatesIcon width="25" height="25" fill={'#fff'} />
                    )}
                    onPress={() => setIsMultiSelectAssociates(true)}
                />
            ),
        })
    }, [navigation])

    const goToMyTrips = usePreventDoubleTap(async () => {
        const clientId = route?.params?.clientId ? route?.params?.clientId : client?.clientId ? client?.clientId : undefined
        const { hasError, dataBody, errorBody, statusCode } =
            await approveQuoteRequest({
                id: route?.params?.booking?.id,
                aircraftId:
                    route.params.booking?.aircraftOptions?.[
                        route.params.selectedIndex
                    ]?.aircraftId,
                aircraftIndex: route.params.selectedIndex,
                clientId: clientId,
            })

        if (!hasError || dataBody !== undefined) {
            tripsTabNavigation.navigate('MyTrips', { screen: 'TakeActions' })
            tripsTabNavigation.navigate("HomeBase", {
                                            screen: "MyTrips",
                                            params: { screen: "TakeActions" }
                                        });
            EventBus.getInstance().fireEvent(EVENT.REFRESH_BOOKING_LISTING)

            dispatch(setBookingAlertStatus(EFlightStatus.WAITING_FOR_CONTRACT))

            SimpleToast.show(dataBody?.message)
        } else {
            if (statusCode !== 401) {
                SimpleToast.show(
                    errorBody ?? STRINGS.common.some_thing_bad_happened
                )
            }
        }
    })

    const modifyItenary = usePreventDoubleTap((bookingDetailObject: FlightDetails | undefined) => {
        let legs: BookingData[] = []

        let item: FlightDetails = bookingDetailObject ? bookingDetailObject : route.params.booking
        for (let i = 0; i < item.bookingFlight?.length!; i++) {
            legs.push({
                id: item.bookingFlight?.[i]?.id,
                data: {
                    places: [
                        {
                            id: 1,
                            label: 'Where from?',
                            value: item.bookingFlight?.[i]?.originName!,
                            placeHolder: 'Where from?',
                            type: BOOK_FLIGHT_TYPE.SELECT_PLACE,
                            airport: {
                                id: item.bookingFlight?.[i]?.originAirportId,
                                coordinates:
                                    item.bookingFlight?.[i]?.originCoordinates,
                                code: item.bookingFlight?.[i]?.originCode,
                                name: item.bookingFlight?.[i]?.originName,
                                city: item.bookingFlight?.[i]?.originCity,
                                state: item.bookingFlight?.[i]?.originState,
                                country: item.bookingFlight?.[i]?.originCountry,
                                UTCOffset: `${item.bookingFlight?.[i]?.originUTCOffset}`,
                                UTCDaylightOffset: `${item.bookingFlight?.[i]?.originUTCDaylightOffset}`,
                                daylightStartDate: `${item.bookingFlight?.[i]?.originDaylightStartDate}`,
                                daylightEndDate: `${item.bookingFlight?.[i]?.originDaylightEndDate}`,
                            } as Airport,
                        },
                        {
                            id: 2,
                            label: 'Where To?',
                            value: item.bookingFlight?.[i]?.destinationName!,
                            placeHolder: 'Where to?',
                            type: BOOK_FLIGHT_TYPE.SELECT_PLACE,
                            airport: {
                                id: item.bookingFlight?.[i]
                                    ?.destinationAirportId,
                                coordinates:
                                    item.bookingFlight?.[i]
                                        ?.destinationCoordinates,
                                code: item.bookingFlight?.[i]?.destinationCode,
                                name: item.bookingFlight?.[i]?.destinationName,
                                city: item.bookingFlight?.[i]?.destinationCity,
                                state: item.bookingFlight?.[i]
                                    ?.destinationState,
                                country:
                                    item.bookingFlight?.[i]?.destinationCountry,
                            } as Airport,
                        },
                    ],
                    outbound: [
                        {
                            id: 1,
                            label: 'Select date and time',
                            value: formatDate(
                                item.bookingFlight?.[i]?.takeOffDate +
                                ' ' +
                                item.bookingFlight?.[i]?.takeOffTime,
                                'MMM DD, YYYY - hh:mm A'
                            ),
                            placeHolder: 'Select date and time',
                            type: BOOK_FLIGHT_TYPE.SELECT_CALENDER,
                        },
                    ],
                    passengers: item.bookingFlight?.[i]?.noOfPassengers ?? 0,
                },
            })
        }

        bottomBarNavigation.navigate('Book', {
            legs: legs,
            bookingId: item.id,
            aircraftClasses: item.aircraftClasses?.map((classItem) => {
                return {
                    id: classItem.value,
                    name: classItem.label,
                } as AircraftType
            }),
            legsIds: item.bookingFlight?.map((_item) => _item.id),
            booking: item,
            selectedIndex: route.params.selectedIndex,
            selectedAssociates: item?.associatedClients?.map((associate) => {
                return {
                    id: associate?.userId ?? 0,
                    title: `${associate.firstName} ${associate.lastName}` ?? '',
                    isSelected: true,
                } as MultiSelect
            }),
        })
    })

    const getBooking = usePreventDoubleTap(async (selectedFunction: string) => {
        const { hasError, dataBody, errorBody, statusCode } =
            await getBookingRequest({
                id: route.params?.booking?.id,
                clientId: client?.clientId ?? undefined
            })
        if (!hasError || dataBody !== undefined) {
            if (dataBody?.data.status !== EFlightStatus.QUOTATION_RECEIVED) {
                navigation.goBack()
                SimpleToast.show('The quotation is already approved')
            }
            setBookingDetails(dataBody?.data)
            
            if (selectedFunction === 'modifyItinerary') {
                modifyItenary(dataBody?.data)
            } else if (selectedFunction === 'cancelFlight') {
                setIsVisible(true)
            } else {
                console.log("ENTEREDDD in post")
                goToMyTrips()
            }
        } else {
            if (statusCode !== 401) {
                SimpleToast.show(
                    errorBody ?? STRINGS.common.some_thing_bad_happened
                )
            }
        }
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
    useEffect(() => {
        getAssociates()
        console.log("ASSOCIATES  ", route)
        // eslint-disable-next-line react-hooks/exhaustive-deps
        const selectedFunction = route?.params?.selectedFunctionality
        const selectedParam = route?.params?.selectedIndex
        if (selectedFunction || selectedParam) {
            getBooking(selectedFunction)
        }
        console.log("USEFFFECT EXIT")
    }, [])
    useEffect(() => {
        if (associatesList?.length) {
            filterdAssociate(route.params?.booking?.associatedClients ?? [])
        }
    }, [
        associatesList,
        filterdAssociate,
        route.params?.booking?.associatedClients,
    ])
    return (
        <>
            <ReviewQuoteView
                closeReviewQuoteScreen={() => setIsVisible(true)}
                goToMyTrips={goToMyTrips}
                modifyItenary={modifyItenary}
                booking={bookingDetails ? bookingDetails : route.params.booking}
                airCraftOptions={
                    bookingDetails ? bookingDetails?.aircraftOptions?.[route.params.selectedIndex] : route.params.booking?.aircraftOptions?.[route.params.selectedIndex]
                }
                shouldShowProgressBar={loading}
                selectedIndex={route.params.selectedIndex}
            />
            <AlertWithTwoButtons
                isVisible={isVisible}
                title={STRINGS.reviewQuote.modalTitle}
                message={STRINGS.reviewQuote.modalMessage}
                shouldShowCrossIcon={true}
                crossIconPress={() => {
                    setIsVisible(false)
                }}
                onRightButtonPress={() => {
                    onCancelBooking(route?.params?.booking?.id)
                }}
                leftButtonLoader={false}
                rightButtonLoader={cancelLoader}
                onLeftButtonPress={() => {
                    setIsVisible(false)
                }}
                rightButtonText={'Yes'}
                leftButtonText={'No'}
            />
            {isMultiSelectAssociates && (
                <ManageAssociates
                    isMultiSelectAssociates={isMultiSelectAssociates}
                    setIsMultiSelectAssociates={setIsMultiSelectAssociates}
                    setAssociates={setAssociates}
                    associates={associates}
                    isModify={true}
                    bookingId={route?.params?.booking?.id}
                    shouldShowProgressBar={isLoadingPB}
                />
            )}
        </>
    )
}

export default ReviewQuoteController
