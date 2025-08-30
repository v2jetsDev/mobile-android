import { useNavigation } from '@react-navigation/native'
import React, { useEffect } from 'react'
import { useBookingApis } from 'repo/booking/BookingApis'
import { HomeStackParamList } from 'routes/HomeStack'
import { AppLog, TAG } from 'utils/Util'
import usePreventDoubleTap from './usePreventDoubleTap'
import SimpleToast from 'react-native-simple-toast'
import { STRINGS } from 'config'
import { EFlightStatus } from 'models/enums/EFlightStatus'

export type PushNotificationContext = {
    screenName: keyof HomeStackParamList
    params?: HomeStackParamList[keyof HomeStackParamList]
}

export const PushNotificationContext =
    React.createContext<PushNotificationContext>({
        screenName: 'HomeBase',
    })

export const usePushNotificationsContextToNavigate = (
    callback: (value: PushNotificationContext) => void
) => {
    const { screenName, params } = React.useContext(PushNotificationContext)
    const { request: getBookingRequest } = useBookingApis().getBooking
    const navigation = useNavigation()
    const getBooking = usePreventDoubleTap(
        async (bookingId: number, clientId: number) => {
            const { hasError, dataBody, errorBody, statusCode } =
                await getBookingRequest({
                    id: bookingId,
                    clientId: clientId,
                })
            if (!hasError || dataBody !== undefined) {
                // @ts-ignore
                navigation.push('ReviewContract', {
                    bookingId: bookingId,
                    isOpenForView:
                        dataBody.data.status === EFlightStatus.CONTRACT_SIGNED
                            ? true
                            : false,
                })
            } else {
                if (statusCode !== 401) {
                    SimpleToast.show(
                        errorBody ?? STRINGS.common.some_thing_bad_happened
                    )
                }
            }
        }
    )
    useEffect(() => {
        if (screenName !== 'HomeBase') {
            AppLog.log(
                () =>
                    'screenName: ' +
                    screenName +
                    ', params: ' +
                    JSON.stringify(params),
                TAG.NOTIFICATION
            )
            if (screenName === 'PaymentOptions') {
                getBooking(
                    params?.flightDetails?.id,
                    params?.flightDetails.clientId
                )
            } else {
                // @ts-ignore
                navigation.push(screenName, params)
            }
            callback({ screenName, params })
        } else {
            // @ts-ignore
            navigation.navigate(screenName, params)
            callback({ screenName, params })
        }
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [navigation, screenName, params, callback])
}
