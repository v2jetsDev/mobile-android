import { BottomTabNavigationProp } from '@react-navigation/bottom-tabs'
import { useNavigation } from '@react-navigation/native'
import { useAppSelector } from 'hooks/redux'
import { usePaginatedApi } from 'hooks/usePaginatedApi'
import { PAGINATE_ORDER } from 'hooks/usePaginatedApi/PaginationParamsModel'
import { FlightDetails } from 'models/api_responses/GetTripsResponseModel'
import React, { FC, useCallback, useEffect, useState } from 'react'
import { useFlightApis, useTripsPaginatedApis } from 'repo/flight/FlightApis'
import { HomeBottomBarParamList } from 'routes/HomeBottomBar'
import { RootState } from 'stores/store'
import UpComingTripsView from './UpComingTripsView'
import EventBus from 'react-native-event-bus'
import { EVENT, STRINGS } from 'config'
import { usePreventDoubleTap } from 'hooks'
import SimpleToast from 'react-native-simple-toast'
import { StackNavigationProp } from '@react-navigation/stack'
import { HomeStackParamList } from 'routes/HomeStack'
import { EUserRoleName } from 'models/enums/EUserRoleName'

type props = {}

export type BottomBarNavigation =
    BottomTabNavigationProp<HomeBottomBarParamList>

export type HomeNavigation = StackNavigationProp<HomeStackParamList, 'Home'>

const UpComingTripsController: FC<props> = ({}) => {
    const { user } = useAppSelector((state: RootState) => state.auth)
    const { client } = useAppSelector((state: RootState) => state.general)
    const { isGuest } = useAppSelector((state: RootState) => state.general)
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
            statuses: ['confirmed'],
        },
        {
            order: PAGINATE_ORDER.ASCENDING,
            paginate: false,
            orderBy: 'id',
        }
    )
    const { request: unSubscribeRequest, loading: unSubscribeLoading } =
        useFlightApis().unSubscribeMe
    const bottomBarNavigation = useNavigation<BottomBarNavigation>()
    const homeNavigation = useNavigation<HomeNavigation>()
    const [isRefreshing, setIsRefreshing] = useState(false)
    const openBookFlightScreen = () => {
        bottomBarNavigation.navigate('Book', { placesData: undefined })
    }
    const unSubscribeTrip = usePreventDoubleTap(async (bookingId: number) => {
        const { hasError, dataBody, errorBody, statusCode } =
            await unSubscribeRequest(bookingId)
        if (!hasError && dataBody !== undefined) {
            const updatedTrips = upcomingTrips?.filter(
                (item) => item.id !== bookingId
            )
            setUpcomingTrips(updatedTrips)
            SimpleToast.show(dataBody.message)
        } else {
            if (statusCode !== 401) {
                SimpleToast.show(
                    errorBody ?? STRINGS.common.some_thing_bad_happened
                )
            }
        }
    })
    useEffect(() => {
        getUpcomingTrips()
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [isGuest])

    const refreshListing = useCallback(() => {
        refetchDataFromStart()

        EventBus.getInstance().fireEvent(EVENT.REFRESH_HOME_BOOKING)
    }, [refetchDataFromStart])

    useEffect(() => {
        EventBus.getInstance().addListener(
            EVENT.REFRESH_BOOKING_LISTING,
            refreshListing
        )

        return () => EventBus.getInstance().removeListener(refreshListing)
    }, [refreshListing])

    const onRefresh = async () => {
        setIsRefreshing(true)
        await getUpcomingTrips()
        setIsRefreshing(false)
    }

    return (
        <UpComingTripsView
            requestFlight={upcomingTrips}
            openBookFlightScreen={openBookFlightScreen}
            shouldShowProgressBar={isLoading || unSubscribeLoading}
            isAllDataLoaded={isAllDataLoaded}
            pullToRefreshCallback={onPullToRefresh}
            onEndReached={onEndReached}
            errorMessage={errorMessage}
            retryCallback={refetchDataFromStart}
            onRefresh={onRefresh}
            isRefreshing={isRefreshing}
            unSubscribeTrip={unSubscribeTrip}
            onPressExistingTrip={() =>
                homeNavigation.navigate('AddExistingTrip')
            }
            unSubscribeLoading={unSubscribeLoading}
        />
    )
}

export default UpComingTripsController
