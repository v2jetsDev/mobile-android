import { StyleProp, StyleSheet, View, ViewStyle } from 'react-native'
import React, { FC } from 'react'
import { AppLabel, TEXT_TYPE } from 'ui/components/atoms/app_label/AppLabel'
import { COLORS, FONT_SIZE, SPACE } from 'config'
import { TicketDetail } from 'models/api_responses/GetTripsResponseModel'

type props = {
    data: TicketDetail
    showPassengers: boolean
    containerStyle: StyleProp<ViewStyle>
}

const JourneyDetails: FC<props> = ({ data, containerStyle }) => {
    return (
        <View style={containerStyle}>
            <AppLabel
                text={data.originCode}
                textType={TEXT_TYPE.SEMI_BOLD}
                style={[styles.airportName]}
            />
            <AppLabel
                text={data.originCity}
                textType={TEXT_TYPE.SEMI_BOLD}
                style={[styles.cityName]}
            />
            <AppLabel
                text={data.takeOffDate}
                textType={TEXT_TYPE.SEMI_BOLD}
                style={[styles.dateText]}
            />
            {/* <View style={styles.timeAndPassengerContainer}>
                <AppLabel
                    text={data.takeoffTime + ' '}
                    textType={TEXT_TYPE.BOLD}
                    style={[styles.dateText]}
                />

                {showPassengers && (
                    <AppLabel
                        text={`- ${data.passengers} ${Strings.home.passengers}`}
                        textType={TEXT_TYPE.SEMI_BOLD}
                        style={[styles.passengerText]}
                    />
                )}
            </View> */}
        </View>
    )
}

export default JourneyDetails

const styles = StyleSheet.create({
    airportName: {
        fontSize: FONT_SIZE._2xl,
    },
    cityName: {
        fontSize: FONT_SIZE._3xs,
        color: COLORS.theme?.interface[500],
        marginTop: SPACE._2xs,
    },
    dateText: {
        fontSize: FONT_SIZE._2xs,
    },
    timeAndPassengerContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        marginTop: SPACE._2xs,
        justifyContent: 'center',
    },
    timeText: {
        fontSize: FONT_SIZE._2xs,
        marginTop: SPACE._2xs,
    },
    passengerText: {
        fontSize: FONT_SIZE._2xs,
    },
})
