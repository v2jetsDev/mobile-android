import { PushNotificationContext } from 'hooks/usePushNotificationContextToNavigate'
import { FlightDetails } from 'models/api_responses/GetTripsResponseModel'
import NotificationType from 'models/enums/NotificationType'
import Notification from 'models/Notification'
import { useState } from 'react'
import { HomeStackParamList } from 'routes/HomeStack'
import { AppLog, TAG } from 'utils/Util'

type HandleNotificationLiteralType = {
    [key: string]: () => void
}

const useNotificationHandler = () => {
    const [data, setData] = useState<PushNotificationContext>({
        screenName: 'HomeBase',
    })

    function handleNotification(
        notification: Notification
    ): PushNotificationContext {
        const notificationActions: HandleNotificationLiteralType = {
            [NotificationType.QUOTATION_RECEIVED]: () => {},
            [NotificationType.QUOTATION_READY]: () =>
                navigateMyTripsScreen(notification),
            [NotificationType.CONTRACT_READY]: () =>
                navigatePaymentOptionsScreen(notification),
            [NotificationType.CONFIRMED]: () =>
                navigateToFlightDetailScreen(notification),
            [NotificationType.CREATED]: () =>
                navigateMyTripsScreen(notification),
            [NotificationType.BOOKING_CANCELLED]: () => {},
            [NotificationType.ADDITIONAL_QUOTES_APPROVED]: () =>
                navigateToFlightDetailScreen(notification),
            [NotificationType.ADDITIONAL_QUOTES_CANCELLED]: () =>
                navigateToFlightDetailScreen(notification),
            [NotificationType.BOOKING_CANCELLATION_SENT]: () => {},
            [NotificationType.CANCELLATION_REQUEST_APPROVED]: () =>
                navigateMyTripsScreen(notification),
            [NotificationType.CANCELLATION_REQUEST_DENIED]: () =>
                navigateMyTripsScreen(notification),
            [NotificationType.PAYMENT_REFUNDED]: () =>
                navigateToFlightDetailScreen(notification),
            [NotificationType.PAYMENT_HOLD]: () =>
                navigateToFlightDetailScreen(notification),
            [NotificationType.PAYMENT_CHARGED]: () =>
                navigateToFlightDetailScreen(notification),
            [NotificationType.BOOKING_PRICE_QUOTE_RECEIVED]: () =>
                navigateAircraftOptionsScreen(notification),
            [NotificationType.BOOKING_PRICE_QUOTE_APPROVED]: () =>
                navigateMyTripsScreen(notification),
            [NotificationType.FLIGHT_PRICE_QUOTE_APPROVED]: () =>
                navigateToAdditionalQuotes(notification),
            [NotificationType.BOOKING_CONFIRMED]: () =>
                navigateToFlightDetailScreen(notification),
            [NotificationType.BOOKING_ARCHIVED]: () => {},
            [NotificationType.NEW_SUBSCRIBER]: () =>
                navigateToFlightDetailScreen(notification, true),
        }

        // @ts-ignore
        return notificationActions[notification.feature]?.()
    }

    function navigateAircraftOptionsScreen(notification: Notification) {
        let name: keyof HomeStackParamList = 'AircraftOptions'
        AppLog.log(
            () => 'Notification function' + JSON.stringify(notification),
            TAG.NOTIFICATION
        )
        let _data = {
            screenName: name,
            params: {
                bookingId: parseInt(notification.bookingId),
            },
        }
        setData(_data)
        return _data
    }

    function navigatePaymentOptionsScreen(notification: Notification) {
        let name: keyof HomeStackParamList = 'PaymentOptions'
        AppLog.log(
            () => 'Notification function' + JSON.stringify(notification),
            TAG.NOTIFICATION
        )
        let _data = {
            screenName: name,
            params: {
                flightDetails: {
                    id: notification.bookingId,
                    clientId: notification.clientId,
                } as unknown as FlightDetails,
            },
        }
        setData(_data)
        return _data
    }

    function navigateMyTripsScreen(notification: Notification) {
        let name = 'MyTrips'
        AppLog.log(
            () => 'Notification function' + JSON.stringify(notification),
            TAG.NOTIFICATION
        )
        let _data = {
            screenName: name,
        }
        setData(_data)
        return _data
    }

    function navigateToFlightDetailScreen(
        notification: Notification,
        showSubscribers: boolean = false
    ) {
        let name: keyof HomeStackParamList = 'FlightDetails'
        AppLog.log(
            () => 'Notification function' + JSON.stringify(notification),
            TAG.NOTIFICATION
        )
        let _data = {
            screenName: name,
            params: {
                flightDetails: {
                    id: notification.bookingId,
                } as unknown as FlightDetails,
                showSubscribers,
            },
        }
        setData(_data)
        return _data
    }

    function navigateToAdditionalQuotes(notification: Notification) {
        let name: keyof HomeStackParamList = 'AdditionalQuote'
        AppLog.log(
            () => 'Notification function' + JSON.stringify(notification),
            TAG.NOTIFICATION
        )
        let flightId: number = notification.flightId
            ? notification.flightId
            : notification.data.flightId
        let _data = {
            screenName: name,
            params: {
                bookingId: parseInt(notification.bookingId),
                flightId: parseInt(flightId),
            },
        }
        setData(_data)
        return _data
    }

    return {
        data: data,
        handleNotification: (notification: Notification) =>
            handleNotification(notification),
    }
}
export default useNotificationHandler
