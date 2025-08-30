import { View, StyleSheet, Dimensions } from 'react-native'
import React, { FC } from 'react'
import { TicketDetail } from 'models/api_responses/GetTripsResponseModel'
//import FlightTo from 'assets/images/flight_to.svg'
import FlightTo from 'ui/components/svgassets/FlightTo'
import { AppLabel, TEXT_TYPE } from 'ui/components/atoms/app_label/AppLabel'
import { COLORS, FONT_SIZE, SPACE } from 'config'
import { formatDate } from 'utils/Util'
import FlightDuration from 'ui/components/atoms/flight_duration/FlightDuration'

type props = {
    data: TicketDetail
}

const AircraftOptionsTicketDetails: FC<props> = ({ data }) => {
    const windowWidth = Dimensions.get('window').width
    return (
        <>
            <View style={[styles.topContainer]}>
                <View style={styles.container}>
                    <View
                        style={{
                            maxWidth:
                                windowWidth / 2 -
                                (SPACE.lg + SPACE.lg + SPACE.lg),
                        }}
                    >
                        <AppLabel
                            text={formatDate(
                                data.takeOffDate,
                                'ddd, MMM DD, YYYY'
                            )}
                            textType={TEXT_TYPE.NORMAL}
                            style={styles.dateText}
                        />
                        <AppLabel
                            text={data.originName}
                            textType={TEXT_TYPE.NORMAL}
                            style={styles.cityName}
                        />
                        <AppLabel
                            text={`${data.originCity}, ${data.originState}`}
                            textType={TEXT_TYPE.NORMAL}
                            style={styles.terminal}
                        />
                    </View>
                    <View
                        style={{
                            alignItems: 'flex-end',
                            maxWidth:
                                windowWidth / 2 -
                                (SPACE.lg + SPACE.lg + SPACE.lg),
                        }}
                    >
                        <AppLabel
                            text={
                                data.landingDate &&
                                formatDate(
                                    data.landingDate,
                                    'ddd, MMM DD, YYYY'
                                )
                            }
                            textType={TEXT_TYPE.NORMAL}
                            style={styles.dateText}
                        />
                        <AppLabel
                            text={data.destinationName}
                            textType={TEXT_TYPE.NORMAL}
                            style={styles.cityName}
                        />

                        <AppLabel
                            text={`${data.destinationCity}, ${data.destinationState}`}
                            textType={TEXT_TYPE.NORMAL}
                            style={[
                                styles.terminal,
                                {
                                    textAlign: 'right',
                                },
                            ]}
                        />
                    </View>
                </View>
                <View style={[styles.aircraftImgaeContainer]}>
                    <View
                        style={{
                            alignItems: 'center',
                        }}
                    >
                        <FlightTo /> 
                        <FlightDuration data={data} />
                    </View>
                </View>
            </View>
        </>
    )
}

export default AircraftOptionsTicketDetails

const styles = StyleSheet.create({
    topContainer: {},
    container: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        flexGrow: 1,
    },
    aircraftImgaeContainer: {
        alignItems: 'center',
        justifyContent: 'center',
        position: 'absolute',
        flex: 1,
        height: '100%',
        alignSelf: 'center',
    },
    dateText: {
        marginTop: SPACE._2xs,
        fontSize: FONT_SIZE._2xs,
        lineHeight: 18,
    },
    cityName: {
        marginTop: SPACE._2xs,
        fontSize: 12,
        lineHeight: 14,
        color: COLORS.theme?.interface[500],
    },
    terminal: {
        marginTop: SPACE._2xs,
        fontSize: 12,
        lineHeight: 14,
        color: COLORS.theme?.interface[500],
    },
})
