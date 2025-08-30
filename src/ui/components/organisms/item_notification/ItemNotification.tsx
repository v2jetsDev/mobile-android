import { COLORS, FONT_SIZE, SPACE } from 'config'
import React from 'react'
import { StyleSheet, View, Pressable, Platform } from 'react-native'
import { AppLabel, TEXT_TYPE } from 'ui/components/atoms/app_label/AppLabel'
import {
    getBrokerFullName,
    Notification,
    timeFromNow,
} from 'models/api_responses/NotificationsResponseModel'
// import NotificationIcon from 'assets/images/notification_bell.svg'
import NotificationIcon from '../../svgassets/Notification'
import NotificationType from 'models/enums/NotificationType'
import Strings from 'config/Strings'

type Props = {
    notification: Notification
    didReadNotification: (
        notification: Notification,
        callback?: () => void,
        shouldShowToast?: boolean
    ) => void
    navigateToScreen: (notification: Notification) => void
    deleteLoader?: boolean
}

export const ItemNotification = React.memo<Props>(
    ({ notification, didReadNotification, navigateToScreen, deleteLoader }) => {
        const getMessage = () => {
            if (
                notification.feature ===
                    NotificationType.BOOKING_PRICE_QUOTE_RECEIVED ||
                notification.feature === NotificationType.QUOTATION_RECEIVED
            ) {
                return (
                    getBrokerFullName(notification) +
                    ' ' +
                    Strings.notificationMessages.aircraftOptionReady
                )
            } else if (
                notification.feature === NotificationType.CONTRACT_READY
            ) {
                return Strings.notificationMessages.contractReady
            } else if (
                notification.feature ===
                NotificationType.BOOKING_PRICE_QUOTE_APPROVED
            ) {
                return Strings.notificationMessages.quotationApproved
            } else if (
                notification.feature === NotificationType.PAYMENT_CHARGED
            ) {
                return (
                    Strings.notificationMessages.paymentCharged +
                    notification.bookingId?.toString() +
                    ' has been charged'
                )
            } else if (notification.feature === NotificationType.PAYMENT_HOLD) {
                return Strings.notificationMessages.paymentHold
            } else if (
                notification.feature ===
                NotificationType.FLIGHT_PRICE_QUOTE_APPROVED
            ) {
                return Strings.notificationMessages.flightAdditionalQuotes
            } else if (
                notification.feature === NotificationType.BOOKING_CONFIRMED
            ) {
                return Strings.notificationMessages.bookingConfirmed
            } else if (
                notification.feature === NotificationType.PAYMENT_REFUNDED
            ) {
                return `${notification.data?.amount} has been refunded to ${
                    notification.data?.client?.firstName +
                    ' ' +
                    notification.data?.client?.lastName
                } by ${
                    notification.data?.sender?.firstName +
                    ' ' +
                    notification.data?.sender?.lastName
                }`
            } else if (
                notification.feature === NotificationType.BOOKING_ARCHIVED
            ) {
                return `Your booking ${notification.bookingId} has been archived`
            } else if (
                notification.feature === NotificationType.BOOKING_CANCELLED
            ) {
                return `Your booking ${notification.bookingId} has been cancelled.`
            } else if (
                notification.feature === NotificationType.UPDATE_PAYMENT
            ) {
                return `The contract for ${notification.data?.sender?.lastName}'s flight to ${notification?.data?.lastDestinationCode} has been signed.`
            } else if (
                notification.feature === NotificationType.NEW_SUBSCRIBER
            ) {
                return `${notification.data.sender.firstName} ${notification.data.sender.lastName} joined your trip to ${notification.data.booking.lastFlight.destinationName}. They can now view information regarding your upcoming trip.`
            }
        }

        const getTitle = () => {
            if (notification.module === 'announcement') {
                return Strings.notificationTitles.announcement
            } else {
                if (
                    notification.feature ===
                        NotificationType.BOOKING_PRICE_QUOTE_RECEIVED ||
                    notification.feature === NotificationType.QUOTATION_RECEIVED
                ) {
                    return Strings.notificationTitles.aircraftOptionReady
                } else if (
                    notification.feature === NotificationType.CONTRACT_READY
                ) {
                    return Strings.notificationTitles.contractReady
                } else if (
                    notification.feature ===
                    NotificationType.BOOKING_PRICE_QUOTE_APPROVED
                ) {
                    return Strings.notificationTitles.quotationApproved
                } else if (
                    notification.feature === NotificationType.PAYMENT_CHARGED
                ) {
                    return Strings.notificationTitles.paymentCharged
                } else if (
                    notification.feature === NotificationType.PAYMENT_HOLD
                ) {
                    return Strings.notificationTitles.paymentHold
                } else if (
                    notification.feature ===
                    NotificationType.FLIGHT_PRICE_QUOTE_APPROVED
                ) {
                    return Strings.notificationTitles.flightAdditionalQuotes
                } else if (
                    notification.feature === NotificationType.BOOKING_CONFIRMED
                ) {
                    return Strings.notificationTitles.bookingConfirmed
                } else if (
                    notification.feature === NotificationType.PAYMENT_REFUNDED
                ) {
                    return Strings.notificationTitles.refundPayment
                } else if (
                    notification.feature === NotificationType.BOOKING_ARCHIVED
                ) {
                    return Strings.notificationTitles.bookingArchived
                } else if (
                    notification.feature === NotificationType.BOOKING_CANCELLED
                ) {
                    return Strings.notificationTitles.bookingCancelled
                } else if (
                    notification.feature === NotificationType.UPDATE_PAYMENT
                ) {
                    return 'Your contract has been signed'
                } else if (
                    notification.feature === NotificationType.NEW_SUBSCRIBER
                ) {
                    return `${notification.data.sender.firstName} ${notification.data.sender.lastName} joined your trip to ${notification.data.booking.lastFlight.destinationName}.`
                }
            }
        }

        return (
            <Pressable
                style={[styles.container]}
                onPress={() => {
                    if (!deleteLoader) {
                        if (!notification.isRead) {
                            didReadNotification(notification, undefined, true)
                        }
                        navigateToScreen(notification)
                    }
                }}
            >
                <View style={styles.mainContainer}>
                    <NotificationIcon
                        fill={
                            notification.isRead
                                ? COLORS.grey_normal
                                : COLORS.theme?.primaryColor
                        }
                        style={{
                            marginTop:
                                Platform.OS === 'android' ? SPACE._2xs : 2,
                        }}
                    />
                    <View style={styles.titleTimeMessageContainer}>
                        <View style={styles.titleTimeContainer}>
                            <AppLabel
                                numberOfLines={1}
                                textType={TEXT_TYPE.BOLD}
                                text={getTitle()}
                                style={[
                                    styles.title,
                                    {
                                        color: notification.isRead
                                            ? COLORS.theme?.interface[600]
                                            : COLORS.black,
                                    },
                                ]}
                            />
                            <AppLabel
                                text={timeFromNow(notification.createdAt ?? '')}
                                style={[
                                    styles.time,
                                    {
                                        color: COLORS.theme?.interface[600],
                                    },
                                ]}
                            />
                        </View>
                        <AppLabel
                            numberOfLines={0}
                            text={
                                notification.data?.message
                                    ? notification.data.message
                                    : getMessage()
                            }
                            style={[
                                styles.description,
                                {
                                    color: notification.isRead
                                        ? COLORS.theme?.interface[600]
                                        : COLORS.black,
                                },
                            ]}
                        />
                    </View>
                </View>
            </Pressable>
        )
    }
)

export const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: COLORS.white,
    },
    mainContainer: {
        flex: 1,
        flexDirection: 'row',
        paddingHorizontal: SPACE.xl,
        paddingVertical: SPACE.md,
    },
    title: {
        fontSize: FONT_SIZE._2xs,
        paddingLeft: SPACE.md,
        flex: 1,
        paddingEnd: SPACE.sm,
    },
    description: {
        fontSize: FONT_SIZE._2xs,
        paddingTop: SPACE.sm,
        paddingLeft: SPACE.lg,
    },
    time: {
        fontSize: FONT_SIZE._2xs,
        paddingRight: SPACE.xs,
    },
    separator: {
        height: 0.5,
        backgroundColor: COLORS.black,
    },
    titleTimeMessageContainer: {
        flex: 1,
    },
    titleTimeContainer: {
        flex: 1,
        flexDirection: 'row',
        justifyContent: 'space-around',
    },
})
