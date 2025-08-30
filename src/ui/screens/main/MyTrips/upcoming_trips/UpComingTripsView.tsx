import React, { FC, useCallback, useState } from 'react'
import { StyleSheet, View } from 'react-native'
import { FlatListWithPb } from 'ui/components/organisms/flat_list/FlatListWithPb'
import {
    FlightDetails as FlightDetailsResponse,
    isAdditionalRequestPending,
} from 'models/api_responses/GetTripsResponseModel'
import { COLORS, FONT_SIZE, SPACE, STRINGS } from 'config'
import RequestConfirmationView from 'ui/components/organisms/request_confirmation/RequestConfirmationBox'
import { EFlightStatus } from 'models/enums/EFlightStatus'
import { useAppDispatch, useAppSelector } from 'hooks/redux'
import { useNavigation } from '@react-navigation/native'
import { StackNavigationProp } from '@react-navigation/stack'
import { HomeStackParamList } from 'routes/HomeStack'
// import EmptyStateImage from 'assets/images/ic_trips_empty_state.svg'
import EmptyStateImage from 'ui/components/svgassets/IcTripsEmptyState'
import FlatListEmptyState from 'ui/components/organisms/flatlist_empty_state/FlatListEmptyState'
import { RootState } from 'stores/store'
import ItemBooking from 'ui/components/organisms/Item_booking/ItemBooking'
import { setBookingAlertStatus } from 'stores/generalSlice'
import { EUserRoleName } from 'models/enums/EUserRoleName'
import {
    AppButton,
    BUTTON_TYPES,
} from 'ui/components/molecules/app_button/AppButton'
import { TEXT_TYPE } from 'ui/components/atoms/app_label/AppLabel'

type props = {
    requestFlight?: FlightDetailsResponse[]
    openBookFlightScreen?: () => void
    shouldShowProgressBar: boolean
    onEndReached: () => void
    pullToRefreshCallback: (onComplete: () => void) => void
    isAllDataLoaded: boolean
    errorMessage: string | undefined
    retryCallback: () => void
    onRefresh?: () => void
    isRefreshing: boolean
    unSubscribeTrip?: (bookingId: number) => void
    onPressExistingTrip?: () => void
    unSubscribeLoading?: boolean
}

export type Navigation = StackNavigationProp<HomeStackParamList, 'Home'>

const UpComingTripsView: FC<props> = ({
    requestFlight,
    openBookFlightScreen,
    shouldShowProgressBar,
    pullToRefreshCallback,
    errorMessage,
    retryCallback,
    onRefresh,
    isRefreshing,
    unSubscribeTrip,
    onPressExistingTrip,
    unSubscribeLoading,
}) => {
    const { isGuest, bookingAlertStatus } = useAppSelector(
        (state: RootState) => state.general
    )
    const [subcribeItemIndex, setSubcribeItemIndex] = useState(-1)
    const { user } = useAppSelector((state: RootState) => state.auth)
    const dispatch = useAppDispatch()
    const navigation = useNavigation<Navigation>()
    const { scopes } = useAppSelector((state: RootState) => state.general)
    const updateFlightList = useCallback(
        (item: FlightDetailsResponse) => {
            dispatch(setBookingAlertStatus(undefined))
            if (
                isAdditionalRequestPending(item) ===
                EFlightStatus.SUBMIT_ADDITIONAL_REQUEST
            ) {
                navigation.navigate('FlightDetails', {
                    flightDetails: item,
                })
            } else if (item.status === EFlightStatus.ON_TIME) {
                navigation.navigate('FlightDetails', {
                    flightDetails: item,
                })
            }
        },
        [dispatch, navigation]
    )

    const listHeader = useCallback(() => {
        return <RequestConfirmationView status={bookingAlertStatus} />
    }, [bookingAlertStatus])

    const listItem = useCallback(
        ({ item, index }: { item: FlightDetailsResponse; index: number }) => {
            return (
                <>
                    {index === 0 &&
                        bookingAlertStatus ===
                            EFlightStatus.SUBMIT_ADDITIONAL_REQUEST &&
                        listHeader()}
                    <ItemBooking
                        flightData={item}
                        shouldShowAirCraftDetails={true}
                        onPress={updateFlightList}
                        style={{
                            marginTop: SPACE.lg,
                        }}
                        unSubscribeTrip={(bookingId: number) => {
                            setSubcribeItemIndex(index)
                            unSubscribeTrip?.(bookingId)
                        }}
                        shouldShowProgressBar={shouldShowProgressBar}
                        itemToSubcribe={subcribeItemIndex === index}
                        unSubscribeLoading={unSubscribeLoading}
                    />
                </>
            )
        },
        [
            bookingAlertStatus,
            listHeader,
            shouldShowProgressBar,
            subcribeItemIndex,
            unSubscribeLoading,
            unSubscribeTrip,
            updateFlightList,
        ]
    )

    return (
        <View style={[styles.container]}>
            <FlatListWithPb
                showsVerticalScrollIndicator={false}
                style={{ flex: 1 }}
                contentContainerStyle={{
                    paddingHorizontal: SPACE.lg,
                    paddingVertical: SPACE.lg,
                }}
                data={isGuest ? [] : requestFlight}
                renderItem={listItem}
                error={isGuest ? undefined : errorMessage}
                retryCallback={retryCallback}
                keyExtractor={(item) => item.id.toString()}
                noRecordFoundImage={
                    <>
                        <FlatListEmptyState
                            image={() => (
                                <EmptyStateImage width={180} height={78} />
                            )}
                            title={STRINGS.emptyStates.upcoming_trips_title}
                            description={
                                STRINGS.emptyStates.upcoming_trips_desc
                            }
                            buttonText={'Book A Flight'}
                            shouldShowButton={true}
                            onPress={openBookFlightScreen}
                            onRefresh={onRefresh}
                            isRefreshing={isRefreshing}
                            disable={
                                scopes?.includes('associate-client')
                                    ? true
                                    : false
                            }
                        >
                            {user?.roleName === EUserRoleName.CLIENT && (
                                <AppButton
                                    text={STRINGS.AddExistingTrip.title}
                                    buttonType={BUTTON_TYPES.NORMAL}
                                    textType={TEXT_TYPE.SEMI_BOLD}
                                    textStyle={[styles.buttonText]}
                                    buttonStyle={styles.buttonContainer}
                                    onPress={onPressExistingTrip}
                                />
                            )}
                        </FlatListEmptyState>
                    </>
                }
                shouldShowProgressBar={shouldShowProgressBar}
                // isAllDataLoaded={isAllDataLoaded}
                pullToRefreshCallback={(onComplete) => {
                    pullToRefreshCallback(onComplete)
                    dispatch(setBookingAlertStatus(undefined))
                }}
                // onEndReached={onEndReached}

                // Performance settings
                maxToRenderPerBatch={10}
                // removeClippedSubviews={true} // Unmount components when outside of window
                initialNumToRender={10} // Reduce initial render amount
                updateCellsBatchingPeriod={100} // Increase time between renders
            />
        </View>
    )
}

export default UpComingTripsView

const styles = StyleSheet.create({
    container: {
        flex: 1,
    },
    buttonText: {
        fontSize: FONT_SIZE.sm,
        color: COLORS.theme?.primaryBackground,
        textTransform: 'uppercase',
    },
    buttonContainer: {
        borderRadius: 6,
        backgroundColor: COLORS.theme?.primaryColor,
        marginTop: SPACE.lg,
    },
})
