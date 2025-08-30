import {
    View,
    StyleSheet,
    Pressable,
    Image,
    Platform,
    Dimensions,
    Linking,
} from 'react-native'
import React, { FC } from 'react'
import {
    FlightDetails,
    TicketDetail,
} from 'models/api_responses/GetTripsResponseModel'
//import FlightTo from 'assets/images/flight_to.svg'
import FlightTo from 'ui/components/svgassets/FlightTo'
import { AppLabel, TEXT_TYPE } from 'ui/components/atoms/app_label/AppLabel'
import { COLORS, FONT_SIZE, SPACE } from 'config'
import Strings from 'config/Strings'
import { formatDate, getLandingTime } from 'utils/Util'
import dayjs from 'dayjs'
import duration from 'dayjs/plugin/duration'
import utc from 'dayjs/plugin/utc'
import FlightDuration from 'ui/components/atoms/flight_duration/FlightDuration'

dayjs.extend(duration)
dayjs.extend(utc)

type props = {
    data: TicketDetail
    fromTerminal?: string
    toTerminal?: string
    booking?: FlightDetails
    openAdditionalQuote?: (bookingId: number, flightId: number) => void
    showTailNumber?: boolean
}

const TicketDetails: FC<props> = ({
    data,
    booking,
    openAdditionalQuote,
    showTailNumber = false,
}) => {
    const windowWidth = Dimensions.get('window').width
    return (
        <>
            <View style={[styles.topContainer]}>
                <View style={[styles.container]}>
                    <View
                        style={{
                            maxWidth:
                                windowWidth / 2 -
                                (SPACE.lg + SPACE.lg + SPACE.lg),
                        }}
                    >
                        <AppLabel
                            text={data.originCode}
                            textType={TEXT_TYPE.SEMI_BOLD}
                            style={[styles.airportName]}
                        />
                        {data.originFBOName && (
                            <Pressable
                                onPress={() =>
                                    Linking.openURL(
                                        `https://www.google.com/maps/search/?api=1&query=${data?.originFBOMapLink}`
                                    )
                                }
                            >
                                <AppLabel
                                    text={data.originFBOName}
                                    textType={TEXT_TYPE.NORMAL}
                                    style={[
                                        styles.cityName,
                                        styles.fboNames,
                                        {
                                            zIndex: 1,
                                        },
                                    ]}
                                />
                            </Pressable>
                        )}
                        <AppLabel
                            text={data.originName}
                            textType={TEXT_TYPE.NORMAL}
                            numberOfLines={0}
                            style={[
                                styles.cityName,
                                {
                                    fontSize: 12,
                                    lineHeight: 14,
                                },
                            ]}
                        />
                        {/* <AppLabel
                            text={`${data.originCity}, ${data.originState}`}
                            textType={TEXT_TYPE.NORMAL}
                            style={[
                                styles.terminal,
                                {
                                    fontSize: 12,
                                    lineHeight: 14,
                                },
                            ]}
                        /> */}

                        <AppLabel
                            text={formatDate(
                                data?.takeOffDate ?? '',
                                'ddd, MMM DD, YYYY'
                            )}
                            textType={TEXT_TYPE.NORMAL}
                            style={[styles.dateText]}
                        />
                    </View>
                    <View style={[styles.aircraftImgaeContainer]}>
                         <FlightTo /> 
                        <FlightDuration data={data} />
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
                            text={data.destinationCode}
                            textType={TEXT_TYPE.SEMI_BOLD}
                            style={[styles.airportName]}
                        />

                        {data.destinationFBOName && (
                            <Pressable
                                onPress={() =>
                                    Linking.openURL(
                                        `https://www.google.com/maps/search/?api=1&query=${data?.destinationFBOMapLink}`
                                    )
                                }
                            >
                                <AppLabel
                                    text={data.destinationFBOName}
                                    textType={TEXT_TYPE.NORMAL}
                                    style={[styles.cityName, styles.fboNames]}
                                />
                            </Pressable>
                        )}
                        <AppLabel
                            text={data.destinationName}
                            textType={TEXT_TYPE.NORMAL}
                            numberOfLines={0}
                            style={[
                                styles.cityName,
                                {
                                    fontSize: 12,
                                    lineHeight: 14,
                                },
                            ]}
                        />

                        <AppLabel
                            text={
                                data.landingDate &&
                                getLandingTime(data).destinationDate
                            }
                            textType={TEXT_TYPE.NORMAL}
                            style={[styles.dateText]}
                        />
                    </View>
                </View>
                <View style={[styles.bottomContainer]}>
                    <View style={styles.timeAndPassengerContainer}>
                        <AppLabel
                            text={
                                data.takeOffTimeTBD
                                    ? 'TBD'
                                    : formatDate(
                                          data.takeOffDate +
                                              ' ' +
                                              data.takeOffTime,
                                          'hh:mm A'
                                      )
                            }
                            textType={TEXT_TYPE.SEMI_BOLD}
                            style={[styles.dateText]}
                        />
                        <AppLabel
                            text={` - ${
                                (data?.flightPassengers?.length ?? []) > 0
                                    ? data?.flightPassengers?.length
                                    : data?.noOfPassengers
                            } ${
                                (data?.flightPassengers?.length ?? []) > 1
                                    ? Strings.home.passengers
                                    : Strings.flightDetails.passenger
                            }`}
                            textType={TEXT_TYPE.NORMAL}
                            style={[styles.passengerText, { marginTop: 2 }]}
                        />
                    </View>
                    <View style={styles.timeAndPassengerContainer}>
                        <AppLabel
                            text={
                                data.takeOffTimeTBD
                                    ? 'TBD'
                                    : data.landingTime &&
                                      getLandingTime(data).destinationTime
                            }
                            textType={TEXT_TYPE.SEMI_BOLD}
                            style={[styles.dateText]}
                        />
                    </View>
                </View>

                {showTailNumber && (
                    <View style={[styles.tailNumberContainer]}>
                         <AppLabel
                            text= 'Tail Number : '
                            textType={TEXT_TYPE.BOLD}
                            style={[styles.tailNumber]}
                        />
                        <Image
                            source={require('assets/images/tail.png')}
                            resizeMode={'contain'}
                            style={{
                                marginBottom: Platform.OS === 'ios' ? 0 : 0,
                            }}
                        />
                        <AppLabel
                            text={data.tailNumber ? data.tailNumber : 'TBD'}
                            textType={TEXT_TYPE.BOLD}
                            style={[styles.tailNumber]}
                        />
                    </View>
                )}
                {data.aircraftName && (
                    <View style={[styles.aircraftClassContainer]}>
                        <AppLabel
                            text={'Aircraft Type: '}
                            textType={TEXT_TYPE.NORMAL}
                            style={[styles.aircraftClass]}
                        />
                        <AppLabel
                            text={data.aircraftName}
                            textType={TEXT_TYPE.BOLD}
                            style={[styles.aircraftClass]}
                        />
                    </View>
                )}
            </View>

            {booking &&
                data.clientNotes?.status === 'additional-quote-received' && (
                    <View>
                        <Pressable
                            onPress={() => {
                                openAdditionalQuote?.(booking?.id!, data.id!)
                            }}
                            style={styles.requestFullFilled}
                        >
                            <AppLabel
                                text={
                                    Strings.MyTrips.upcomingTrips
                                        .request_fullfilled
                                }
                                numberOfLines={0}
                                textType={TEXT_TYPE.SEMI_BOLD}
                                style={{ fontSize: FONT_SIZE._2xs }}
                            />
                            <View style={styles.requestInnerContainer}>
                                <AppLabel
                                    text={Strings.MyTrips.upcomingTrips.review}
                                    textType={TEXT_TYPE.SEMI_BOLD}
                                    style={{
                                        fontSize: FONT_SIZE._3xs,
                                        color: COLORS.red2,
                                    }}
                                />
                            </View>
                        </Pressable>
                    </View>
                )}
        </>
    )
}

export default TicketDetails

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
        bottom: 15,
    },
    timeAndPassengerContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
    },
    aircraftClassContainer: {
        flexDirection: 'row',
        paddingTop: SPACE._2xs,
    },
    aircraftClass: {
        fontSize: FONT_SIZE.xs,
    },
    passengerText: {
        fontSize: FONT_SIZE._2xs,
    },
    dateText: {
        marginTop: SPACE._2xs,
        fontSize: FONT_SIZE._2xs,
        lineHeight: 18,
    },
    bottomContainer: {
        flexDirection: 'row',
        justifyContent: 'space-between',
    },
    airportName: {
        fontSize: FONT_SIZE._2xl,
    },
    cityName: {
        fontSize: FONT_SIZE._3xs,
        color: COLORS.theme?.interface[500],
        marginTop: SPACE._2xs,
    },
    terminal: {
        fontSize: FONT_SIZE._3xs,
        color: COLORS.theme?.interface[500],
        marginTop: SPACE._2xs,
    },
    requestFullFilled: {
        paddingVertical: SPACE.md,
        borderRadius: 6,
        borderWidth: 0.5,
        marginTop: SPACE.lg,
        paddingHorizontal: SPACE.lg,
        borderColor: COLORS.theme?.interface['200'],
        backgroundColor: COLORS.theme?.interface['50'],
    },
    requestInnerContainer: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginTop: SPACE.xs,
        alignItems: 'center',
    },
    tailNumberContainer: {
        flexDirection: 'row',
        marginTop: SPACE.lg,
        alignItems: 'center',
    },
    tailNumber: {
        color: COLORS.theme?.primaryColor,
        fontSize: FONT_SIZE._2xs,
        marginLeft: SPACE.xs,
    },
    fboNames: {
        fontSize: 12,
        lineHeight: 14,
        textDecorationLine: 'underline',
    },
})
