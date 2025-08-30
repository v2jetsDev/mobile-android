import { ScrollView, StyleSheet, View } from 'react-native'
import React, { FC, useCallback, useState } from 'react'
import Screen from 'ui/components/atoms/Screen'
import { COLORS, FONT_SIZE, SPACE, STRINGS } from 'config'
import ItemAircraftOptions from 'ui/components/organisms/item_aircraft_options/ItemAircraftOptions'
import { FlatListWithPb } from 'ui/components/organisms/flat_list/FlatListWithPb'
import {
    AircraftOption,
    FlightDetails,
} from 'models/api_responses/GetTripsResponseModel'
import AircraftDetailsController from '../aircraft_details/AircraftDetailsController'
import FlatListEmptyState from 'ui/components/organisms/flatlist_empty_state/FlatListEmptyState'
// import EmptyStateImage from 'assets/images/ic_notification_empty_state.svg'
import EmptyStateImage from 'ui/components/svgassets/IcNotificationEmptyState'
import Dash from 'react-native-dash'
import { AppLabel, TEXT_TYPE } from 'ui/components/atoms/app_label/AppLabel'
import AircraftOptionsTicketDetails from 'ui/components/organisms/aircraft_options/AircraftOptionsTicketDetails'
type props = {
    openReviewQuoteScreen: (selectedIndex: number) => void
    booking?: FlightDetails | undefined
    shouldShowPb?: boolean
    error?: string
    retryCallBack?: () => void
}

const AircraftOptionsView: FC<props> = ({
    openReviewQuoteScreen,
    booking,
    shouldShowPb,
    error,
    retryCallBack,
}) => {
    const [shouldShowAirCraftDetails, setShouldShowAirCraftDetails] = useState<{
        shouldShow?: boolean
        airCraftId?: number
    }>({ shouldShow: false })

    const renderItem = useCallback(
        ({ item, index }: { item: AircraftOption; index: number }) => {
            return (
                <ItemAircraftOptions
                    item={item}
                    onPress={() => {
                        openReviewQuoteScreen(index)
                    }}
                    onPressAirCarftImage={(airCraftId) =>
                        setShouldShowAirCraftDetails({
                            shouldShow: true,
                            airCraftId: airCraftId,
                        })
                    }
                />
            )
        },
        [openReviewQuoteScreen]
    )

    return (
        <>
            <Screen style={styles.container} requiresSafeArea={false}>
                <ScrollView showsVerticalScrollIndicator={false}>
                    {booking && booking?.bookingFlight && (
                        <View style={styles.itineraryLabelContainer}>
                            <AppLabel
                                text={STRINGS.aircraftOptions.itinerary}
                                textType={TEXT_TYPE.SEMI_BOLD}
                                style={styles.itineraryLabel}
                            />
                            <Dash
                                style={[styles.itemSeparator]}
                                dashThickness={0.5}
                                dashGap={0}
                                dashLength={4}
                                dashColor={COLORS.theme?.interface[400]}
                            />
                        </View>
                    )}

                    {booking &&
                        booking?.bookingFlight!.map((item, index) => {
                            return (
                                <View style={styles.ticketContainer}>
                                    <AircraftOptionsTicketDetails data={item} />
                                    {index <
                                        booking?.bookingFlight!.length - 1 && (
                                        <Dash
                                            style={styles.itemSeparator}
                                            dashThickness={0.5}
                                            dashGap={2}
                                            dashLength={4}
                                            dashColor={
                                                COLORS.theme?.interface[200]
                                            }
                                        />
                                    )}
                                </View>
                            )
                        })}
                    <FlatListWithPb
                        data={booking?.aircraftOptions}
                        renderItem={renderItem}
                        shouldShowProgressBar={shouldShowPb}
                        isAllDataLoaded={true}
                        showsVerticalScrollIndicator={false}
                        ItemSeparatorComponent={() => (
                            <View style={{ height: SPACE.lg }} />
                        )}
                        error={error}
                        retryCallback={retryCallBack}
                        noRecordFoundImage={
                            <FlatListEmptyState
                                title={STRINGS.emptyStates.searchAirports_title}
                                image={() => (
                                     <EmptyStateImage width={180} height={78} />
                                )}
                            />
                        }
                        style={styles.list}
                        contentContainerStyle={[
                            {
                                marginTop: SPACE.lg,
                                paddingBottom: SPACE.lg,
                                paddingHorizontal: SPACE.lg,
                            },
                        ]}
                    />
                </ScrollView>
            </Screen>

            {shouldShowAirCraftDetails.shouldShow && (
                <AircraftDetailsController
                    onModalClose={() => {
                        setShouldShowAirCraftDetails({ shouldShow: false })
                    }}
                    showModal={shouldShowAirCraftDetails.shouldShow!}
                    airCraftId={shouldShowAirCraftDetails.airCraftId}
                />
            )}
        </>
    )
}

export default AircraftOptionsView

const styles = StyleSheet.create({
    container: {
        flex: 1,
    },
    list: {},
    ticketContainer: {
        paddingHorizontal: SPACE.lg,
        paddingVertical: SPACE.lg,
    },
    itemSeparator: {
        width: '100%',
        height: 1,
        paddingTop: SPACE.md,
    },
    itineraryLabelContainer: {
        paddingTop: SPACE.lg,
        paddingHorizontal: SPACE.lg,
    },
    itineraryLabel: {
        fontSize: FONT_SIZE.xs,
        textTransform: 'uppercase',
    },
})
