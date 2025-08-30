import { ActionSheetIOS, Image } from 'react-native'
import EventBus from 'react-native-event-bus'
import SimpleToast from 'react-native-simple-toast'
import Intercom from '@intercom/intercom-react-native'
import React, { FC, useEffect, useState } from 'react'
import { useSafeAreaInsets } from 'react-native-safe-area-context'
import { View, StyleSheet, Pressable, Platform, Linking } from 'react-native'

import { scaleWithThreshold } from 'config/Dimens'
import { COLORS, EVENT, SPACE, STRINGS } from 'config'

// import Logo from 'assets/images/v2-jets-logo.svg'
import BellIcon from 'ui/components/svgassets/BellIcon'
import PhoneOutgoing from 'ui/components/svgassets/PhoneOutgoing'

// import Logo from 'ui/components/svgassets/Logo'

import { EUserRoleName } from 'models/enums/EUserRoleName'

import NotificationsController from 'ui/screens/main/notifications/NotificationsController'
import { AppLabel, TEXT_TYPE } from 'ui/components/atoms/app_label/AppLabel'

import { RootState } from 'stores/store'
import { setBookingAlertStatus } from 'stores/generalSlice'

import { usePreventDoubleTap } from 'hooks'
import { useAppDispatch, useAppSelector } from 'hooks/redux'

import { useNotificationApis } from 'repo/notification/NotificationApis'

type props = {}

const HeaderHome: FC<props> = () => {
    const safeAreaInset = useSafeAreaInsets()
    const [shouldShowNotification, setShouldShowNotification] = useState(false)
    const dispatch = useAppDispatch()
    const { isGuest, configuration, client } = useAppSelector(
        (state: RootState) => state.general
    )
    const [contactNumber, setContactNumber] = useState<string>(
        configuration?.data.contactNumber
    )
    const { user } = useAppSelector((state: RootState) => state.auth)

    const { request: getNotificationCountRequest } =
        useNotificationApis().getNotificationCount
    const [notificationCount, setNotificationCount] = useState<number>(0)

    const getnotificationCount = usePreventDoubleTap(async () => {
        const { hasError, dataBody, errorBody, statusCode } =
            await getNotificationCountRequest({})
        if (!hasError && dataBody !== undefined) {
            setNotificationCount(dataBody.data)
        } else {
            if (isGuest !== true && statusCode !== 401) {
                SimpleToast.show(
                    errorBody ?? STRINGS.common.some_thing_bad_happened
                )
            }
        }
    })

    const notificationCountUpdate = (isAdd: boolean) => {
        if (isAdd) {
            setNotificationCount((prev) => prev + 1)
        } else {
            setNotificationCount((prev) => {
                if (prev !== 0) {
                    prev = prev - 1
                }
                return prev
            })
        }
    }

    useEffect(() => {
        if (
            user?.roleName !== EUserRoleName.CLIENT &&
            client?.clientBrokerMobileNumber
        ) {
            setContactNumber(client?.clientBrokerMobileNumber)
        } else if (user?.brokerMobileNumber) {
            setContactNumber(user?.brokerMobileNumber)
        } else {
            setContactNumber(configuration?.data.contactNumber)
        }
    }, [user, client, configuration, setContactNumber])

    useEffect(() => {
        EventBus.getInstance().addListener(
            EVENT.READ_NOTIFICATION_COUNT,
            notificationCountUpdate
        )

        return () =>
            EventBus.getInstance().removeListener(notificationCountUpdate)
    }, [])

    const resetNotificationCount = () => {
        setNotificationCount(0)
    }

    useEffect(() => {
        EventBus.getInstance().addListener(
            EVENT.READ_ALL_NOTIFICATIONS,
            resetNotificationCount
        )

        return () =>
            EventBus.getInstance().removeListener(resetNotificationCount)
    }, [])

    useEffect(() => {
        getnotificationCount()
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [])

    const onHelpPress = () =>
        Platform.OS === 'ios'
            ? ActionSheetIOS.showActionSheetWithOptions(
                  {
                      options: ['Cancel', `Call ${contactNumber}`, 'Support'],
                      options: ['Cancel', `Call ${contactNumber}`],
                      destructiveButtonIndex: 2,
                      cancelButtonIndex: 0,
                      userInterfaceStyle: 'dark',
                  },
                  (buttonIndex) => {
                      if (buttonIndex === 1) {
                          Linking.openURL(`tel:${contactNumber}`)
                      } else if (buttonIndex === 2) {
                          Intercom.present()
                      }
                  }
              )
            : Linking.openURL(`tel:${contactNumber}`)

    return (
        <>
            <View
                style={[
                    styles.container,
                    {
                        paddingTop: safeAreaInset.top + 8,
                        height: safeAreaInset.top + 60,
                    },
                ]}
            >
                <Pressable
                    style={({ pressed }) => [
                        pressed && { opacity: 0.3 },
                        styles.icon,
                    ]}
                    onPress={onHelpPress}
                >
                    <PhoneOutgoing />
                </Pressable>
                <View>
                    {/* <Logo /> */}
                    <Image style={styles.LogoStyle} source={require('assets/images/Logo.png')} />
                </View>
                <Pressable
                    style={({ pressed }) => [
                        pressed && { opacity: 0.3 },
                        styles.icon,
                    ]}
                    onPress={() => {
                        !isGuest &&
                            (dispatch(setBookingAlertStatus(undefined)),
                            setShouldShowNotification(true))
                    }}
                >
                    <BellIcon />
                    {!isGuest && notificationCount > 0 && (
                        <View style={styles.notificationBadge}>
                            <AppLabel
                                text={`${
                                    notificationCount > 9
                                        ? '9+'
                                        : notificationCount
                                }`}
                                style={[
                                    styles.count,
                                    {
                                        left: Platform.OS === 'ios' ? 1 : 0,
                                    },
                                ]}
                                textType={TEXT_TYPE.SEMI_BOLD}
                            />
                        </View>
                    )}
                </Pressable>
            </View>

            {shouldShowNotification && (
                <NotificationsController
                    onModalClose={() => {
                        setShouldShowNotification(false)
                    }}
                    showModal={shouldShowNotification}
                />
            )}
        </>
    )
}

export default HeaderHome

const styles = StyleSheet.create({
    container: {
        width: '100%',
        backgroundColor: COLORS.black,
        justifyContent: 'space-between',
        flexDirection: 'row',
        paddingHorizontal: SPACE.xl,
        alignItems: 'flex-start',
    },
    icon: {
        marginTop: 5,
        paddingLeft: 6,
    },
    notificationBadge: {
        flex: 1,
        width: scaleWithThreshold(15),
        height: scaleWithThreshold(15),
        borderRadius: scaleWithThreshold(15) / 2,
        backgroundColor: COLORS.white,
        position: 'absolute',
        left: 18,
        top: 3,
        zIndex: 1,
        flexDirection: 'column',
        justifyContent: 'center',
        alignItems: 'center',
    },
    count: {
        color: COLORS.black,
        fontSize: 10,
        lineHeight: 10,
        alignSelf: 'center',
        textAlignVertical: 'center',
        top: 1,
    },
    LogoStyle: {
        width: 40,
        height: 40
    }
})
