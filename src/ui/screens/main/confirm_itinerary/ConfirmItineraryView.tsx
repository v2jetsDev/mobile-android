import { View, StyleSheet, ScrollView } from 'react-native'
import React, { FC } from 'react'
import Screen from 'ui/components/atoms/Screen'
import TicketDetails from 'ui/components/organisms/ticket_details/TicketDetails'
import { TicketDetail } from 'models/api_responses/GetTripsResponseModel'
import { COLORS, SPACE, STRINGS } from 'config'
import Dash from 'react-native-dash'
import BottomViewWithButton from 'ui/components/atoms/bottom_view_with_button/BottomViewWithButton'

type props = {
    onPress: () => void
    ticketDetails: TicketDetail[]
    isLoading: boolean
    bookingId?: number
}

const ConfirmItineraryView: FC<props> = ({
    onPress,
    ticketDetails,
    isLoading,
    bookingId,
}) => {
    return (
        <Screen style={[styles.container]}>
            <ScrollView
                style={styles.scrollView}
                keyboardShouldPersistTaps={'handled'}
                contentContainerStyle={{ flexGrow: 1 }}
                showsVerticalScrollIndicator={false}
            >
                <View style={styles.ticketDetailsView}>
                    {ticketDetails.map((item) => {
                        return (
                            <View>
                                <TicketDetails
                                    data={item}
                                    showTailNumber={true}
                                />
                                <Dash
                                    style={styles.itemSeparator}
                                    dashThickness={0.5}
                                    dashGap={2}
                                    dashLength={4}
                                    dashColor={COLORS.theme?.interface[200]}
                                />
                            </View>
                        )
                    })}
                </View>
            </ScrollView>
            <BottomViewWithButton
                text={
                    bookingId
                        ? STRINGS.confirmItinerary.update_quote
                        : STRINGS.confirmItinerary.request_quote
                }
                onPress={onPress}
                appButtonProps={{
                    shouldShowProgressBar: isLoading,
                }}
            />
        </Screen>
    )
}

export default ConfirmItineraryView

const styles = StyleSheet.create({
    container: {
        flex: 1,
    },
    scrollView: {
        paddingVertical: SPACE.lg,
    },
    ticketDetailsView: {
        flex: 1,
        paddingHorizontal: SPACE.lg,
    },
    itemSeparator: {
        width: '100%',
        height: 0.5,
        paddingVertical: SPACE.lg,
    },
})
