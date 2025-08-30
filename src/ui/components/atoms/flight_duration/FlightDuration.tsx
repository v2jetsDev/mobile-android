import { COLORS, FONT_SIZE } from 'config'
import { TicketDetail } from 'models/api_responses/GetTripsResponseModel'
import React, { FC } from 'react'
import { StyleSheet } from 'react-native'
import { getFlightDuration, isValueExists } from 'utils/Util'
import { AppLabel, TEXT_TYPE } from '../app_label/AppLabel'
import dayjs from 'dayjs'

type Props = {
    data: TicketDetail
}

const FlightDuration: FC<Props> = ({ data }) => {
    return (
        <>
            {isValueExists(data?.landingTime) ? (
                <AppLabel
                    text={getFlightDuration(data)}
                    textType={TEXT_TYPE.SEMI_BOLD}
                    style={styles.aircraftTime}
                />
            ) : data?.duration !== null && data?.duration !== undefined ? (
                <AppLabel
                    text={dayjs
                        .duration(data?.duration ?? 0, 'ms')
                        .format('HH:mm')}
                    textType={TEXT_TYPE.SEMI_BOLD}
                    style={styles.aircraftTime}
                />
            ) : (
                <></>
            )}
        </>
    )
}
export default FlightDuration

const styles = StyleSheet.create({
    aircraftTime: {
        fontSize: FONT_SIZE._3xs,
        color: COLORS.theme?.interface[600],
    },
})
