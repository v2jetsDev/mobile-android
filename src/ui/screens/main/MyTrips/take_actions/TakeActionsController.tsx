import { BottomTabNavigationProp } from '@react-navigation/bottom-tabs'
import { useNavigation } from '@react-navigation/native'
import { useAppSelector } from 'hooks/redux'
import { usePaginatedApi } from 'hooks/usePaginatedApi'
import { PAGINATE_ORDER } from 'hooks/usePaginatedApi/PaginationParamsModel'
import { FlightDetails } from 'models/api_responses/GetTripsResponseModel'
import React, { FC, useCallback, useEffect, useState } from 'react'
import { useTripsPaginatedApis } from 'repo/flight/FlightApis'
import { HomeBottomBarParamList } from 'routes/HomeBottomBar'
import { RootState } from 'stores/store'
import EventBus from 'react-native-event-bus'
import { EVENT, STRINGS } from 'config'
import { usePreventDoubleTap } from 'hooks'
import { AircraftType } from 'models/api_responses/GetAircraftTypeResponseModel'
import { Airport } from 'models/api_responses/SearchAirportsResponseModel'
import { BOOK_FLIGHT_TYPE } from 'ui/components/BookingCustomField'
import { BookingData } from '../../Book/oneway/OneWayView'
import { formatDate } from 'utils/Util'
import TakeActionsView from './TakeActionsView'
import SimpleToast from 'react-native-simple-toast'
import { useBookingApis } from 'repo/booking/BookingApis'
import { EUserRoleName } from 'models/enums/EUserRoleName'

type props = {}

export type BottomBarNavigation =
    BottomTabNavigationProp<HomeBottomBarParamList>

const TakeActionsController: FC<props> = ({}) => {
    const { user } = useAppSelector((state: RootState) => state.auth)
    const { isGuest } = useAppSelector((state: RootState) => state.general)
    const { client } = useAppSelector((state: RootState) => state.general)
    const [isRefreshing, setIsRefreshing] = useState(false)
    const [upcomingTrips, setUpcomingTrips] = useState<
        FlightDetails[] | undefined
    >(undefined)

    const {
        isLoading,
        request: getUpcomingTrips,
        isAllDataLoaded,
        onEndReached,
        onPullToRefresh,
        refetchDataFromStart,
        errorMessage,
    } = useTripsPaginatedApis().getTrips(
        usePaginatedApi,
        setUpcomingTrips,
        {
            clientId:
                user?.roleName === EUserRoleName.CLIENT
                    ? user?.id
                    : client?.clientId,
            statuses: [
                'waiting-for-quote',
                'quotation-received',
                'quote-approved',
                'contract-sent',
                'contract-signed',
                'payment-received',
                'cancellation-request',
            ],
        },
        {
            order: PAGINATE_ORDER.ASCENDING,
            paginate: false,
            orderBy: 'id',
        }
    )
    const bottomBarNavigation = useNavigation<BottomBarNavigation>()
    const openBookFlightScreen = () => {
        bottomBarNavigation.navigate('Book', { placesData: undefined })
    }
    useEffect(() => {
        console.log("$%$%$%$%    ", isGuest);
        getUpcomingTrips()
        // eslint-disable-next-line react-hooks/exhaustive-deps
    // setInterval(() => {
        // onPullToRefresh();
    // }, 5000)
    }, [isGuest])

    const refreshListing = useCallback(() => {
        refetchDataFromStart()
    }, [refetchDataFromStart])

    useEffect(() => {
        EventBus.getInstance().addListener(
            EVENT.REFRESH_BOOKING_LISTING,
            refreshListing
        )

        return () => EventBus.getInstance().removeListener(refreshListing)
    }, [refreshListing])

    const modifyItinerary = usePreventDoubleTap((item: FlightDetails) => {
        let legs: BookingData[] = []

        // let item: FlightDetails = route.params.booking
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
        })
    })

    const { request: rescindBookingRequest, loading } =
        useBookingApis().rescindBooking

    const onRescindBooking = usePreventDoubleTap(async (id: number) => {
        const { hasError, dataBody, errorBody, statusCode } =
            await rescindBookingRequest({
                id: (id ?? 0).toString(),
                clientId: client?.clientId ?? undefined,
            })
        if (!hasError && dataBody !== undefined) {
            let itemToModify = upcomingTrips?.find((_item) => _item.id === id)
            if (itemToModify) {
                upcomingTrips?.splice(
                    upcomingTrips.findIndex((item) => item.id === id),
                    1
                )
                setUpcomingTrips([...(upcomingTrips ?? [])])
            }
            SimpleToast.show(dataBody.message)
        } else {
            if (statusCode !== 401) {
                SimpleToast.show(
                    errorBody ?? STRINGS.common.some_thing_bad_happened
                )
            }
        }
    })

    const rescindBooking = usePreventDoubleTap((bookingId: number) => {
        onRescindBooking(bookingId)
    })

    const onRefresh = async () => {
        setIsRefreshing(true)
        await getUpcomingTrips()
        setIsRefreshing(false)
    }

    return (
        <TakeActionsView
            requestFlight={upcomingTrips}
            openBookFlightScreen={openBookFlightScreen}
            shouldShowProgressBar={isLoading}
            isAllDataLoaded={isAllDataLoaded}
            pullToRefreshCallback={onPullToRefresh}
            onEndReached={onEndReached}
            errorMessage={errorMessage}
            retryCallback={refetchDataFromStart}
            modifyItinerary={modifyItinerary}
            onRefresh={onRefresh}
            isRefreshing={isRefreshing}
            onRescindBooking={rescindBooking}
            rescindLoading={loading}
        />
    )
}

export default TakeActionsController