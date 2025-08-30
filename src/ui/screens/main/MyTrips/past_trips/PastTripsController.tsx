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
import PastTripsView from './PastTripsView'
import EventBus from 'react-native-event-bus'
import { EVENT } from 'config'
import { EUserRoleName } from 'models/enums/EUserRoleName'

type props = {}
export type BottomBarNavigation =
    BottomTabNavigationProp<HomeBottomBarParamList>

const PastTripsController: FC<props> = ({}) => {
    const bottomBarNavigation = useNavigation<BottomBarNavigation>()
    const { user } = useAppSelector((state: RootState) => state.auth)
    const { isGuest } = useAppSelector((state: RootState) => state.general)
    const { client } = useAppSelector((state: RootState) => state.general)
    const [pastTrips, setPastTrips] = useState<FlightDetails[] | undefined>()
    const [isRefreshing, setIsRefreshing] = useState(false)
    const {
        isLoading,
        request: getPastTrips,
        isAllDataLoaded,
        onEndReached,
        onPullToRefresh,
        errorMessage,
        refetchDataFromStart,
    } = useTripsPaginatedApis().getTrips(
        usePaginatedApi,
        setPastTrips,
        {
            clientId:
                user?.roleName === EUserRoleName.CLIENT
                    ? user?.id
                    : client?.clientId,
            type: 'past',
        },
        {
            order: PAGINATE_ORDER.DESCENDING,
            paginate: true,
            orderBy: 'id',
            limit: 20,
        }
    )

    useEffect(() => {
        getPastTrips()
        // eslint-disable-next-line react-hooks/exhaustive-deps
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

    const openBookFlightScreen = () => {
        bottomBarNavigation.navigate('Book', { placesData: undefined })
    }

    const onRefresh = async () => {
        setIsRefreshing(true)
        await getPastTrips()
        setIsRefreshing(false)
    }

    return (
        <PastTripsView
            openBookFlightScreen={openBookFlightScreen}
            pastTripsData={pastTrips}
            shouldShowProgressBar={isLoading}
            isAllDataLoaded={isAllDataLoaded}
            pullToRefreshCallback={onPullToRefresh}
            onEndReached={onEndReached}
            errorMessage={errorMessage}
            retryCallback={refetchDataFromStart}
            onRefresh={onRefresh}
            isRefreshing={isRefreshing}
        />
    )
}

export default PastTripsController
