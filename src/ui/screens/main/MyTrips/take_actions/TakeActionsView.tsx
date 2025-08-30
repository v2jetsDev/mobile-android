import React, { FC, useCallback, useState } from 'react'
import { StyleSheet, View } from 'react-native'
import { FlatListWithPb } from 'ui/components/organisms/flat_list/FlatListWithPb'
import {
    FlightDetails,
    FlightDetails as FlightDetailsResponse,
    isAdditionalRequestPending,
} from 'models/api_responses/GetTripsResponseModel'
import { EVENT, SPACE, STRINGS } from 'config'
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
import SimpleToast from 'react-native-simple-toast'
import EventBus from 'react-native-event-bus'
import { usePreventDoubleTap } from 'hooks'
import { useBookingApis } from 'repo/booking/BookingApis'
import TwoButtonsAlert from 'ui/components/organisms/app_popup/TwoButtonsAlert'
import { setBookingAlertStatus } from 'stores/generalSlice'

type props = {
    requestFlight?: FlightDetailsResponse[]
    openBookFlightScreen?: () => void
    shouldShowProgressBar: boolean
    onEndReached: () => void
    pullToRefreshCallback: (onComplete: () => void) => void
    isAllDataLoaded: boolean
    errorMessage: string | undefined
    retryCallback: () => void
    modifyItinerary?: (flightDetails: FlightDetails) => void
    onRefresh?: () => void
    isRefreshing: boolean
    onRescindBooking: (bookingId: number) => void
    rescindLoading: boolean
}

export type Navigation = StackNavigationProp<HomeStackParamList, 'Home'>

const TakeActionsView: FC<props> = ({
    requestFlight,
    openBookFlightScreen,
    shouldShowProgressBar,
    pullToRefreshCallback,
    errorMessage,
    retryCallback,
    modifyItinerary,
    onRefresh,
    isRefreshing,
    onRescindBooking,
    rescindLoading,
}) => {
    const { isGuest, bookingAlertStatus } = useAppSelector(
        (state: RootState) => state.general
    )
    const { scopes } = useAppSelector((state: RootState) => state.general)
    const dispatch = useAppDispatch()
    const { client } = useAppSelector((state: RootState) => state.general)
    const navigation = useNavigation<Navigation>()
    const [selectedItem, setSelectedItem] = useState<number>(-1)
    const [shouldShowCancellationDialog, setShouldShowCancellationDialog] =
        useState<{ shouldShow: boolean; flightDetails?: FlightDetails }>({
            shouldShow: false,
        })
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
            } else if (
                item.status === EFlightStatus.WAITING_FOR_QUOTE &&
                !scopes?.includes('associate-client')
            ) {
                setShouldShowCancellationDialog({
                    shouldShow: true,
                    flightDetails: item,
                })
            } else if (item.status === EFlightStatus.ON_TIME) {
                navigation.navigate('FlightDetails', {
                    flightDetails: item,
                })
            }
        },
        [dispatch, navigation, scopes]
    )

    const { request: cancelBookingRequest, loading } =
        useBookingApis().cancelBooking

    const onCancelBooking = usePreventDoubleTap(async (id: number) => {
        const { hasError, dataBody, errorBody, statusCode } =
            await cancelBookingRequest({
                id: (id ?? 0).toString(),
                clientId: client?.clientId ?? undefined,
            })
        if (!hasError && dataBody !== undefined) {
            SimpleToast.show(dataBody.message)
            setShouldShowCancellationDialog({ shouldShow: false })
            EventBus.getInstance().fireEvent(EVENT.REFRESH_BOOKING_LISTING)
        } else {
            if (statusCode !== 401) {
                SimpleToast.show(
                    errorBody ?? STRINGS.common.some_thing_bad_happened
                )
            }
        }
    })

    const listHeader = useCallback(() => {
        return <RequestConfirmationView status={bookingAlertStatus} />
    }, [bookingAlertStatus])

    const listItem = useCallback(
        ({ item, index }: { item: FlightDetailsResponse; index: number }) => {
            return (
                <>
                    {index === 0 &&
                        (bookingAlertStatus ===
                            EFlightStatus.WAITING_FOR_QUOTE ||
                            bookingAlertStatus ===
                                EFlightStatus.WAITING_FOR_CONTRACT ||
                            bookingAlertStatus ===
                                EFlightStatus.CONTRACT_SIGNED) &&
                        listHeader()}
                    <ItemBooking
                        flightData={item}
                        shouldShowAirCraftDetails={true}
                        onPress={updateFlightList}
                        style={{
                            marginTop: SPACE.lg,
                        }}
                        onRescindBooking={(bookingId) => {
                            setSelectedItem(index)
                            onRescindBooking(bookingId)
                        }}
                        rescindLoading={rescindLoading}
                        shouldShowLoading={selectedItem === index}
                    />
                </>
            )
        },
        [
            bookingAlertStatus,
            listHeader,
            onRescindBooking,
            rescindLoading,
            selectedItem,
            updateFlightList,
        ]
    )

    return (
        <>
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
                        />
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
                    //removeClippedSubviews={true} // Unmount components when outside of window
                    initialNumToRender={10} // Reduce initial render amount
                    updateCellsBatchingPeriod={100} // Increase time between renders
                />
            </View>

            <TwoButtonsAlert
                isVisible={shouldShowCancellationDialog.shouldShow}
                title={STRINGS.MyTrips.modifyItinerarayPopUp.popUp_desc}
                shouldShowCrossIcon={true}
                crossIconPress={() => {
                    setShouldShowCancellationDialog({ shouldShow: false })
                }}
                onModifyPress={() => {
                    modifyItinerary?.(
                        shouldShowCancellationDialog?.flightDetails!
                    )
                    setShouldShowCancellationDialog({ shouldShow: false })
                }}
                onCancelLoader={loading}
                onCancelPress={() =>
                    onCancelBooking?.(
                        shouldShowCancellationDialog.flightDetails?.id
                    )
                }
            />
        </>
    )
}

export default TakeActionsView

const styles = StyleSheet.create({
    container: {
        flex: 1,
    },
})
