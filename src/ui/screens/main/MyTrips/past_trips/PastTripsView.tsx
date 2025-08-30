import { SPACE, STRINGS } from 'config'
import React, { FC, useCallback } from 'react'
import { StyleSheet, View } from 'react-native'
import { FlatListWithPb } from 'ui/components/organisms/flat_list/FlatListWithPb'
import ItemBooking from 'ui/components/organisms/Item_booking/ItemBooking'
import { FlightDetails as FlightDetailsResponse } from 'models/api_responses/GetTripsResponseModel'
import {} from 'ui/components/molecules/app_button/AppButton'
import FlatListEmptyState from 'ui/components/organisms/flatlist_empty_state/FlatListEmptyState'
// import EmptyStateImage from 'assets/images/ic_trips_empty_state.svg'
import EmptyStateImage from 'ui/components/svgassets/IcTripsEmptyState'
import { useAppSelector } from 'hooks/redux'
import { RootState } from 'stores/store'
import { StackNavigationProp } from '@react-navigation/stack'
import { HomeStackParamList } from 'routes/HomeStack'
import { useNavigation } from '@react-navigation/native'
import { EFlightStatus } from 'models/enums/EFlightStatus'

type Navigation = StackNavigationProp<HomeStackParamList, 'Home'>
type props = {
    openBookFlightScreen?: () => void
    pastTripsData?: FlightDetailsResponse[]
    shouldShowProgressBar: boolean
    onEndReached: () => void
    pullToRefreshCallback: (onComplete: () => void) => void
    isAllDataLoaded: boolean
    errorMessage: string | undefined
    retryCallback: () => void
    onRefresh?: () => void
    isRefreshing: boolean
}

const PastTripsView: FC<props> = ({
    pastTripsData,
    openBookFlightScreen,
    shouldShowProgressBar,
    onEndReached,
    pullToRefreshCallback,
    isAllDataLoaded,
    retryCallback,
    errorMessage,
    isRefreshing,
    onRefresh,
}) => {
    const navigation = useNavigation<Navigation>()
    const { isGuest } = useAppSelector((state: RootState) => state.general)
    const { scopes } = useAppSelector((state: RootState) => state.general)
    const openFlightDetails = useCallback(
        (item: FlightDetailsResponse) => {
            if (item.status === EFlightStatus.COMPLETED) {
                navigation.navigate('FlightDetails', {
                    flightDetails: item,
                })
            }
        },
        [navigation]
    )

    const listItem = useCallback(
        ({ item }: { item: FlightDetailsResponse }) => {
            return (
                <View style={{ marginBottom: 10 }}>
                    <ItemBooking
                        flightData={item}
                        onPress={openFlightDetails}
                    />
                    <></>
                </View>
            )
        },
        [openFlightDetails]
    )

    return (
        <View style={[styles.container]}>
            <FlatListWithPb
                showsVerticalScrollIndicator={false}
                style={[styles.flatlist]}
                contentContainerStyle={{
                    paddingVertical: SPACE.lg,
                    paddingHorizontal: SPACE.lg,
                }}
                data={isGuest ? [] : pastTripsData}
                renderItem={listItem}
                keyExtractor={(item) => item.id.toString()}
                error={isGuest ? undefined : errorMessage}
                retryCallback={retryCallback}
                noRecordFoundImage={
                    <FlatListEmptyState
                        image={() => (
                         <EmptyStateImage width={180} height={78} />
                        )}
                        title={STRINGS.emptyStates.upcoming_trips_title}
                        description={STRINGS.emptyStates.upcoming_trips_desc}
                        buttonText={'Book A Flight'}
                        shouldShowButton={true}
                        onPress={openBookFlightScreen}
                        onRefresh={onRefresh}
                        isRefreshing={isRefreshing}
                        disable={
                            scopes?.includes('associate-client') ? true : false
                        }
                    />
                }
                shouldShowProgressBar={shouldShowProgressBar}
                isAllDataLoaded={isAllDataLoaded}
                pullToRefreshCallback={pullToRefreshCallback}
                onEndReached={onEndReached}
            />
        </View>
    )
}

export default PastTripsView

const styles = StyleSheet.create({
    container: {
        flex: 1,
    },
    flatlist: {
        flex: 1,
    },
})
