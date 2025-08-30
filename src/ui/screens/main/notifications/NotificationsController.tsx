import { EVENT, STRINGS } from 'config'
import { usePreventDoubleTap } from 'hooks'
import { usePaginatedApi } from 'hooks/usePaginatedApi'
import { Notification } from 'models/api_responses/NotificationsResponseModel'
import React, { FC, useCallback, useEffect, useState } from 'react'
import SimpleToast from 'react-native-simple-toast'
import {
    useNotificationApis,
    useNotificationPaginatedApis,
} from 'repo/notification/NotificationApis'
import { AppLog, TAG } from 'utils/Util'
import { NotificationsView } from './NotificationsView'
import EventBus from 'react-native-event-bus'
import useNotificationHandler from 'hooks/useNotificationHandler'
import { HomeStackParamList } from 'routes/HomeStack'
import { StackNavigationProp } from '@react-navigation/stack'
import { useNavigation } from '@react-navigation/native'
import _ from 'lodash'
import NotificationType from 'models/enums/NotificationType'
import { useBookingApis } from 'repo/booking/BookingApis'
import NetInfo from '@react-native-community/netinfo'
import { LayoutAnimation } from 'react-native'
import { EFlightStatus } from 'models/enums/EFlightStatus'
import { useAppSelector } from 'hooks/redux'
import { RootState } from 'stores/store'

type Props = {
    onModalClose: () => void
    showModal: boolean
}
type HomeNavigationProp = StackNavigationProp<HomeStackParamList, 'Home'>

const NotificationsController: FC<Props> = ({ onModalClose, showModal }) => {
    const navigation = useNavigation<HomeNavigationProp>()
    const { client } = useAppSelector((state: RootState) => state.general)
    const { request: getBookingRequest } = useBookingApis().getBooking
    const [notificationData, setNotificationData] = useState<
        Notification[] | undefined
    >(undefined)
    const [shouldShowDeleteLoading, setShouldShowDeleteLoading] =
        useState<boolean>(false)
    const {
        isLoading,
        request: getNotificationData,
        isAllDataLoaded,
        onEndReached,
        onPullToRefresh,
        errorMessage,
        refetchDataFromStart,
    } = useNotificationPaginatedApis().notification(
        usePaginatedApi,
        setNotificationData,
        { clientId: client?.clientId ?? undefined },
        {
            paginate: true,
        }
    )

    const { request: markNotificationAsRead } =
        useNotificationApis().markAsReadNotification

    useEffect(() => {
        getNotificationData()
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [])

    const didReadNotification = usePreventDoubleTap(
        async (
            notification?: Notification,
            callback?: () => void,
            shouldShowToast: boolean = false
        ) => {
            AppLog.log(() => JSON.stringify(notification), TAG.NOTIFICATION)
            const { hasError, dataBody, errorBody, statusCode } =
                await markNotificationAsRead({
                    notificationIds: notification
                        ? [notification?.id ?? 0]
                        : undefined,
                })

            if (!hasError && dataBody !== undefined) {
                if (callback === undefined) {
                    let notificationToModify = notificationData?.find(
                        (_item) => _item.id === notification?.id
                    )
                    if (notificationToModify) {
                        notificationToModify.isRead = true
                        notificationData?.splice(
                            notificationData!.findIndex(
                                (_item) => _item.id === notification?.id
                            ),
                            1,
                            notificationToModify
                        )
                        setNotificationData([...notificationData!])
                    }
                }
                if (notification) {
                    EventBus.getInstance().fireEvent(
                        EVENT.READ_NOTIFICATION_COUNT,
                        false
                    )
                }
                callback?.()
                if (
                    notification?.module === 'announcement' &&
                    shouldShowToast
                ) {
                    SimpleToast.show(dataBody.message)
                }
            } else {
                setShouldShowDeleteLoading(false)
                if (statusCode !== 401) {
                    SimpleToast.show(
                        errorBody ?? STRINGS.common.some_thing_bad_happened
                    )
                }
            }
        }
    )

    const { request: deleteAllNotificationRequest, loading: deleteLoading } =
        useNotificationApis().deleteAllNotifications

    const handleDeleteAllNotification = useCallback(async () => {
        didReadNotification()
        const { hasError, dataBody, errorBody, statusCode } =
            await deleteAllNotificationRequest([])

        if (!hasError && dataBody !== undefined) {
            setNotificationData([])
            EventBus.getInstance().fireEvent(EVENT.READ_ALL_NOTIFICATIONS)
            setShouldShowDeleteLoading(false)
        } else {
            setShouldShowDeleteLoading(false)
            if (statusCode !== 401) {
                SimpleToast.show(
                    errorBody ?? STRINGS.common.some_thing_bad_happened
                )
            }
        }
    }, [deleteAllNotificationRequest, didReadNotification])

    const { handleNotification } = useNotificationHandler()

    const getBooking = usePreventDoubleTap(async (bookingId: number) => {
        const { hasError, dataBody, errorBody, statusCode } =
            await getBookingRequest({
                id: bookingId,
                clientId: client?.clientId ?? undefined,
            })
        if (!hasError || dataBody !== undefined) {
            onModalClose()
            navigation.navigate('ReviewContract', {
                bookingId: bookingId,
                isOpenForView:
                    dataBody.data.status === EFlightStatus.CONTRACT_SIGNED,
            })
        } else {
            if (statusCode !== 401) {
                SimpleToast.show(
                    errorBody ?? STRINGS.common.some_thing_bad_happened
                )
            }
        }
    })

    const navigateToScreen = async (notification: Notification) => {
        if (
            notification.feature === NotificationType.CONTRACT_READY ||
            notification.feature === NotificationType.UPDATE_PAYMENT
        ) {
            getBooking(notification.bookingId)
        } else {
            if (notification.module !== 'announcement') {
                const { screenName, params } = await handleNotification(
                    notification
                )
                AppLog.log(() => 'ScreenName: ' + screenName, TAG.NOTIFICATION)
                onModalClose()
                // @ts-ignore
                navigation.navigate(screenName, {
                    ...params,
                })
            }
        }
    }

    // eslint-disable-next-line react-hooks/exhaustive-deps
    const layoutAnimConfig = {
        duration: 300,
        update: {
            type: LayoutAnimation.Types.easeInEaseOut,
        },
        delete: {
            duration: 100,
            type: LayoutAnimation.Types.easeInEaseOut,
            property: LayoutAnimation.Properties.opacity,
        },
    }

    const { request: deleteNotificationRequest } =
        useNotificationApis().deleteNotification

    const handleDeleteNotification = useCallback(
        async (notification: Notification, shouldShowLoader: boolean) => {
            let itemToDelete: Notification | undefined = notificationData?.find(
                (_item) => _item.id === notification.id
            )
            NetInfo.fetch().then((state) => {
                if (shouldShowLoader) {
                    setShouldShowDeleteLoading(true)
                }
                if (state.isConnected) {
                    notificationData?.splice(
                        notificationData?.findIndex(
                            (_item) => _item.id === notification.id
                        ),
                        1
                    )
                    setNotificationData(_.cloneDeep(notificationData))
                    LayoutAnimation.configureNext(layoutAnimConfig)

                    didReadNotification(
                        itemToDelete,
                        async () => {
                            const {
                                hasError,
                                dataBody,
                                errorBody,
                                statusCode,
                            } = await deleteNotificationRequest(
                                itemToDelete?.id!
                            )
                            if (!hasError && dataBody !== undefined) {
                                setShouldShowDeleteLoading(false)
                                itemToDelete = undefined
                            } else {
                                setShouldShowDeleteLoading(false)
                                if (statusCode === 401) {
                                    SimpleToast.show(
                                        errorBody ??
                                            STRINGS.common
                                                .some_thing_bad_happened
                                    )
                                }
                            }
                        },
                        false
                    )
                } else {
                    SimpleToast.show(
                        'An unexpected error occurred. Please check your internet connection.'
                    )
                }
            })
        },
        [
            deleteNotificationRequest,
            didReadNotification,
            layoutAnimConfig,
            notificationData,
        ]
    )

    return (
        <NotificationsView
            showModal={showModal}
            onModalClose={onModalClose}
            shouldShowProgressBar={isLoading}
            pullToRefreshCallback={onPullToRefresh}
            onEndReached={onEndReached}
            isAllDataLoaded={isAllDataLoaded}
            errorMessage={errorMessage}
            retryCallback={refetchDataFromStart}
            notifications={notificationData}
            didReadNotification={didReadNotification}
            navigateToScreen={navigateToScreen}
            handleDeleteAllNotification={handleDeleteAllNotification}
            deleteAllLoader={deleteLoading}
            deleteNotification={handleDeleteNotification}
            deleteNotificationLoading={shouldShowDeleteLoading}
        />
    )
}

export default NotificationsController
