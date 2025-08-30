import {
    View,
    StyleSheet,
    Image,
    Pressable,
    StyleProp,
    ViewStyle,
    ActivityIndicator,
} from 'react-native'
import React, { FC, useCallback, useState } from 'react'
import { COLORS, FONT_SIZE, SPACE, STRINGS } from 'config'
import { shadowStyleProps } from 'utils/Util'
import { AppLabel, TEXT_TYPE } from 'ui/components/atoms/app_label/AppLabel'
import Strings from 'config/Strings'
import RoundTrip from 'assets/images/round_trip.svg'
import TicketDetails from 'ui/components/organisms/ticket_details/TicketDetails'
import {
    FlightDetails,
    getFlightStatus,
} from 'models/api_responses/GetTripsResponseModel'
import Dash from 'react-native-dash'
import { EFlightStatus } from 'models/enums/EFlightStatus'
import { AppButton } from 'ui/components/molecules/app_button/AppButton'
import { useNavigation } from '@react-navigation/native'
import { StackNavigationProp } from '@react-navigation/stack'
import { HomeStackParamList } from 'routes/HomeStack'
import { setBookingAlertStatus } from 'stores/generalSlice'
import { useAppDispatch, useAppSelector } from 'hooks/redux'
import UnSubscribe from 'assets/images/unsubscribe.svg'
import { RootState } from 'stores/store'
import ManageSubscription from '../manage_subscription/ManageSubscription'

type props = {
    flightData: FlightDetails
    shouldShowAirCraftDetails?: boolean
    onPress?: (item: FlightDetails) => void
    style?: StyleProp<ViewStyle>
    onRescindBooking?: (bookingId: number) => void
    rescindLoading?: boolean
    shouldShowLoading?: boolean
    unSubscribeTrip?: (bookingId: number) => void
    shouldShowProgressBar?: boolean
    itemToSubcribe?: boolean
    unSubscribeLoading?: boolean
}

export type FlightDetailsNavigation = StackNavigationProp<
    HomeStackParamList,
    'Home'
>

const ItemBooking: FC<props> = ({
    flightData,
    shouldShowAirCraftDetails = true,
    onPress,
    style,
    onRescindBooking,
    rescindLoading,
    shouldShowLoading,
    shouldShowProgressBar,
    itemToSubcribe,
    unSubscribeTrip,
    unSubscribeLoading,
}) => {
    flightData?.bookingFlight?.sort((a, b) => (a?.order! > b?.order! ? 1 : -1))
    const navigation = useNavigation<FlightDetailsNavigation>()
    const { scopes } = useAppSelector((state: RootState) => state.general)
    const [isForManageSubscription, setIsForManageSubscription] =
        useState<boolean>(false)
    const dispatch = useAppDispatch()
    const onButtonPress = () => {
        dispatch(setBookingAlertStatus(undefined))
        if (flightData?.status === EFlightStatus.QUOTATION_RECEIVED) {
            navigation.navigate('AircraftOptions', {
                bookingId: flightData?.id,
            })
        } else {
            navigation.navigate('ReviewContract', {
                bookingId: flightData?.id,
                isOpenForView:
                    flightData?.status === EFlightStatus.CONTRACT_SIGNED,
            })
        }
    }

    const openAdditionalQuote = useCallback(
        (bookingId: number, flightId: number) => {
            navigation.navigate('AdditionalQuote', {
                bookingId: bookingId,
                flightId: flightId,
            })
        },
        [navigation]
    )

    return (
        <>
            <Pressable
                style={[style, styles.flightDetailsContainer]}
                onPress={() => {
                    onPress?.(flightData)
                }}
            >
                <View style={[styles.detailsTopView]}>
                    <View style={[styles.flightStatusContainer]}>
                        <AppLabel
                            text={getFlightStatus(flightData)}
                            textType={TEXT_TYPE.SEMI_BOLD}
                            style={[
                                styles.flightStatusText,
                                flightData.status !==
                                    EFlightStatus.CONTRACT_SIGNED && {
                                    textTransform: 'uppercase',
                                },
                            ]}
                            centerAlignForIos={true}
                        />
                    </View>
                    {flightData.bookingSubscriber?.length! > 0 &&
                        (shouldShowProgressBar && itemToSubcribe ? (
                            <ActivityIndicator
                                testID="loader"
                                style={{ paddingEnd: SPACE.lg }}
                                size={'small'}
                                color={COLORS.theme?.secondaryBackground}
                            />
                        ) : (
                            <Pressable
                                onPress={() => {
                                    setIsForManageSubscription(true)
                                }}
                                disabled={
                                    scopes?.includes('associate-client') ||
                                    flightData.status ===
                                        EFlightStatus.COMPLETED
                                }
                                style={styles.manageSubscriptionView}
                            >
                                <AppLabel
                                    text={STRINGS.booking.manage_subscribtion}
                                    style={styles.manageSubscription}
                                />
                                {/* <UnSubscribe width={20} height={20} /> */}
                            </Pressable>
                        ))}
                    {!shouldShowAirCraftDetails && (
                        <View style={[styles.flightBookingOptionContainer]}>
                            {/* <RoundTrip /> */}
                            <AppLabel
                                text={Strings.home.roundTrip}
                                textType={TEXT_TYPE.SEMI_BOLD}
                                style={[styles.roundTrip]}
                            />
                        </View>
                    )}
                </View>
                <View style={[styles.ticketContainer]}>
                    {flightData?.bookingFlight?.map((item, index) => {
                        return (
                            <View key={index}>
                                <TicketDetails
                                    data={item}
                                    booking={flightData}
                                    openAdditionalQuote={openAdditionalQuote}
                                    showTailNumber={true}
                                />

                                {index <
                                    flightData?.bookingFlight!.length - 1 && (
                                    <Dash
                                        style={styles.itemSeparator}
                                        dashThickness={0.5}
                                        dashGap={2}
                                        dashLength={4}
                                        dashColor={COLORS.theme?.interface[200]}
                                    />
                                )}
                            </View>
                        )
                    })}

                    {flightData?.status === 'cancellation-request' &&
                        !flightData.isArchived && (
                            <View>
                                <Pressable
                                    onPress={() => {
                                        onRescindBooking?.(flightData.id)
                                    }}
                                    style={styles.requestFullFilled}
                                >
                                    <AppLabel
                                        text={
                                            Strings.booking.cancellationMessage
                                        }
                                        numberOfLines={0}
                                        textType={TEXT_TYPE.SEMI_BOLD}
                                        style={{ fontSize: FONT_SIZE._2xs }}
                                    />
                                    <View style={styles.requestInnerContainer}>
                                        {rescindLoading && shouldShowLoading ? (
                                            <ActivityIndicator
                                                size={'small'}
                                                color={COLORS.black}
                                                animating={true}
                                                style={{ height: 16 }}
                                            />
                                        ) : (
                                            <AppLabel
                                                text={
                                                    Strings.booking.recindButton
                                                }
                                                textType={TEXT_TYPE.SEMI_BOLD}
                                                style={{
                                                    fontSize: FONT_SIZE._3xs,
                                                    color: COLORS.red2,
                                                }}
                                            />
                                        )}
                                    </View>
                                </Pressable>
                            </View>
                        )}

                    {flightData?.bookingAircraft && (
                        <View>
                            <Dash
                                style={styles.itemSeparator}
                                dashThickness={0.5}
                                dashGap={2}
                                dashLength={4}
                                dashColor={COLORS.theme?.interface[200]}
                            />

                            <View style={[styles.aircraftDetailsContainer]}>
                                <View
                                    style={{
                                        justifyContent: 'center',
                                    }}
                                >
                                    <AppLabel
                                        text={flightData?.bookingAircraft.name}
                                        textType={TEXT_TYPE.SEMI_BOLD}
                                        style={[styles.aircraftName]}
                                    />
                                    <AppLabel
                                        text={
                                            flightData?.bookingAircraft
                                                .aircraftClassName
                                        }
                                        style={[styles.aircraftDesc]}
                                    />
                                </View>
                                <Image
                                    source={{
                                        uri: flightData?.bookingAircraft
                                            ?.photoURLs?.[0]?.original?.fileURL,
                                    }}
                                    style={{
                                        height: 80,
                                        width: 140,
                                        borderRadius: 6,
                                    }}
                                />
                            </View>
                        </View>
                    )}

                    {(flightData?.status === EFlightStatus.QUOTATION_RECEIVED ||
                        flightData?.status === EFlightStatus.READY_TO_BOOK) && (
                        <View>
                            <Dash
                                style={styles.itemSeparator}
                                dashThickness={0.5}
                                dashGap={2}
                                dashLength={4}
                                dashColor={COLORS.theme?.interface[200]}
                            />

                            <AppButton
                                text={
                                    flightData?.status ===
                                    EFlightStatus.QUOTATION_RECEIVED
                                        ? 'Review quotes'
                                        : flightData?.status ===
                                          EFlightStatus.READY_TO_BOOK
                                        ? 'Complete Your Booking'
                                        : ''
                                }
                                textType={TEXT_TYPE.SEMI_BOLD}
                                textStyle={styles.requestQuoteButtonText}
                                buttonStyle={styles.requestQuoteContainer}
                                onPress={onButtonPress}
                            />
                        </View>
                    )}
                </View>
            </Pressable>
            <ManageSubscription
                isForManageSubscription={isForManageSubscription}
                setIsForManageSubscription={setIsForManageSubscription}
                booking={flightData}
                unSubscribeTrip={unSubscribeTrip}
                unSubscribeLoading={unSubscribeLoading}
            />
        </>
    )
}

export default ItemBooking

const styles = StyleSheet.create({
    flightDetailsContainer: {
        borderRadius: SPACE.xs,
        backgroundColor: COLORS.white,
        ...shadowStyleProps,
        paddingBottom: SPACE.lg,
    },
    flightStatusContainer: {
        backgroundColor: COLORS.theme?.primaryColor,
        borderBottomRightRadius: SPACE._3xl,
        borderTopLeftRadius: SPACE.xs,
        minWidth: 100,
        height: 35,
        paddingRight: SPACE.lg,
        justifyContent: 'center',
        alignItems: 'center',
        flexDirection: 'row',
    },
    detailsTopView: {
        flexDirection: 'row',
        justifyContent: 'space-between',
    },
    flightStatusText: {
        color: COLORS.white,
        fontSize: FONT_SIZE._2xs,
        paddingLeft: SPACE.lg,
    },
    roundTrip: {
        fontSize: FONT_SIZE._2xs,
        marginLeft: SPACE.xs,
    },
    flightBookingOptionContainer: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginRight: SPACE.xl,
    },
    itemSeparator: {
        width: '100%',
        height: 0.5,
        paddingVertical: SPACE.lg,
    },
    ticketContainer: {
        paddingHorizontal: SPACE.lg,
        marginTop: SPACE.lg,
    },
    passengerContainer: {
        flexDirection: 'row',
    },
    passengerText: {
        fontSize: FONT_SIZE._3xs,
        marginLeft: SPACE.xs,
    },
    aircraftName: {
        fontSize: FONT_SIZE._2xs,
    },
    aircraftDetailsContainer: {
        flexDirection: 'row',
        justifyContent: 'space-between',
    },
    aircraftDesc: {
        fontSize: FONT_SIZE._3xs,
        color: COLORS.theme?.interface[500],
        marginTop: SPACE.xs,
    },
    requestQuoteContainer: { borderRadius: 6 },
    requestQuoteButtonText: {
        fontSize: FONT_SIZE.xs,
        textTransform: 'uppercase',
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
    manageSubscriptionView: {
        flexDirection: 'row',
        alignItems: 'center',
        marginEnd: SPACE.lg,
    },
    manageSubscription: {
        color: COLORS.theme?.secondaryColor,
        fontSize: FONT_SIZE._2xs,
        marginEnd: SPACE._2xs,
    },
})
