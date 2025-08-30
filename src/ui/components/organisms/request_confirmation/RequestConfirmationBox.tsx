import { View, StyleSheet } from 'react-native'
import React, { FC } from 'react'
import { CardView } from 'ui/components/atoms/CardView'
//import InfoCircle from 'assets/images/ic_info_circle.svg'
import InfoCircle from 'ui/components/svgassets/IcInfoCircle'
import { AppLabel, TEXT_TYPE } from 'ui/components/atoms/app_label/AppLabel'
import { FONT_SIZE, SPACE, STRINGS } from 'config'
import { EFlightStatus } from 'models/enums/EFlightStatus'
import { useAppSelector } from 'hooks/redux'
import { RootState } from 'stores/store'

type props = {
    status: EFlightStatus | undefined
}

const RequestConfirmationView: FC<props> = ({ status }) => {
    const { user } = useAppSelector((state: RootState) => state.auth)
    const getFlightStatusTitle = () => {
        if (status === EFlightStatus.SUBMIT_ADDITIONAL_REQUEST) {
            return STRINGS.MyTrips.upcomingTrips.additional_requests
        } else if (status === EFlightStatus.WAITING_FOR_QUOTE) {
            return STRINGS.MyTrips.upcomingTrips.requesting_trip
        } else if (status === EFlightStatus.WAITING_FOR_CONTRACT) {
            return STRINGS.MyTrips.upcomingTrips.received_your_request
        } else if (status === EFlightStatus.CONTRACT_SIGNED) {
            return (
                STRINGS.MyTrips.upcomingTrips.booking_confirmation +
                `${user?.firstName} ${user?.lastName}`
            )
        } else if (status === EFlightStatus.ON_TIME) {
            return STRINGS.MyTrips.upcomingTrips.additional_requests
        }
    }

    const getFlightStatusDesc = () => {
        if (status === EFlightStatus.SUBMIT_ADDITIONAL_REQUEST) {
            return STRINGS.MyTrips.upcomingTrips.additional_requests_desc
        } else if (status === EFlightStatus.WAITING_FOR_QUOTE) {
            return STRINGS.MyTrips.upcomingTrips.requesting_trip_desc
        } else if (status === EFlightStatus.WAITING_FOR_CONTRACT) {
            return STRINGS.MyTrips.upcomingTrips.received_your_request_desc
        } else if (status === EFlightStatus.CONTRACT_SIGNED) {
            return STRINGS.MyTrips.upcomingTrips.booking_confirmation_desc
        } else if (status === EFlightStatus.ON_TIME) {
            return STRINGS.MyTrips.upcomingTrips.additional_requests_desc
        }
    }

    return (
        <CardView style={styles.cardView}>
            <View style={styles.container}>
                <InfoCircle width={20} height={20} /> 
                <View style={styles.iconAndLabelContainer}>
                    <AppLabel
                        text={getFlightStatusTitle()}
                        textType={TEXT_TYPE.SEMI_BOLD}
                        style={styles.title}
                        numberOfLines={0}
                    />
                    <AppLabel
                        text={getFlightStatusDesc()}
                        numberOfLines={0}
                        style={styles.description}
                    />
                </View>
            </View>
        </CardView>
    )
}

export default RequestConfirmationView

const styles = StyleSheet.create({
    cardView: {
        borderRadius: 6,
    },
    container: {
        flexDirection: 'row',
        paddingHorizontal: SPACE.lg,
        paddingVertical: SPACE.lg,
    },
    iconAndLabelContainer: {
        flexDirection: 'column',
        marginLeft: SPACE.lg,
        flex: 1,
    },
    title: {
        fontSize: FONT_SIZE._2xs,
    },
    description: {
        marginTop: SPACE._2md,
        fontSize: FONT_SIZE._2xs,
    },
})
