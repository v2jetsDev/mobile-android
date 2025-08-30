import React, { FC } from 'react'
import { HomeBottomBar, HomeBottomBarParamList } from './HomeBottomBar'
import MyTripsController from 'ui/screens/main/MyTrips/MyTripsController'
import MoreController from 'ui/screens/main/More/MoreController'
import Book from 'ui/components/svgassets/Book'
import MyTrips from 'ui/components/svgassets/MyTrips'
import More from 'ui/components/svgassets/More'
import { COLORS, FONTS, SPACE, EVENT } from 'config'
import { shadowStyleProps } from 'utils/Util'
import { useSafeAreaInsets } from 'react-native-safe-area-context'
import HeaderHome from 'ui/components/headers/header_home/HeaderHome'
import HomeController from 'ui/screens/main/home/HomeController'
import { AppLabel } from 'ui/components/atoms/app_label/AppLabel'
import OneWayController from 'ui/screens/main/Book/oneway/OneWayController'
import { PushNotification } from 'utils/PushNotification'
import { NotificationReceivedEvent } from 'react-native-onesignal'
import EventBus from 'react-native-event-bus'
import { useAppDispatch, useAppSelector } from 'hooks/redux'
import { setBookingAlertStatus } from 'stores/generalSlice'
import { RootState } from 'stores/store'

import Home from 'ui/components/svgassets/Home'

type Props = { initialParams: keyof HomeBottomBarParamList }

export const HomeBottomBarRoutes: FC<Props> = ({ initialParams }) => {
    const safeAreaInset = useSafeAreaInsets()
    const { scopes } = useAppSelector((state: RootState) => state.general)

    const dispatch = useAppDispatch()

    // PushNotification.setForegroundHandler(
    //     (event: NotificationReceivedEvent) => {
    //         const notification = event.getNotification()
    //         EventBus.getInstance().fireEvent(
    //             EVENT.READ_NOTIFICATION_COUNT,
    //             true
    //         )
    //         event.complete(notification)
    //     }
    // )

    const onTabPress = () => {
        dispatch(setBookingAlertStatus(undefined))
    }
    return (
        <HomeBottomBar.Navigator
            initialRouteName={initialParams}
            screenOptions={{
                tabBarActiveTintColor: COLORS.theme?.primaryColor,
                tabBarInactiveTintColor: COLORS.theme?.interface['500'],
                headerTitleAlign: 'center',
                tabBarIconStyle: { height: 0 },
                tabBarItemStyle: {
                    justifyContent: 'center',
                    flexDirection: 'column',
                },
                tabBarStyle: {
                    justifyContent: 'center',
                    alignItems: 'center',
                    paddingTop:
                        safeAreaInset.bottom === 0
                            ? SPACE._2xl - SPACE.sm
                            : SPACE._2xl,
                    paddingBottom: safeAreaInset.bottom === 0 ? 5 : safeAreaInset.bottom - 5,
                    paddingHorizontal: 20,
                    height: 65 + safeAreaInset.bottom,
                    ...{
                        ...shadowStyleProps,
                        shadowOpacity: 0.1,
                        shadowOffset: { width: 0, height: -0.1 },
                    },
                },
                header: () => <HeaderHome />,
                headerStyle: {
                    ...shadowStyleProps,
                    shadowOpacity: 0.2,
                },
            }}
        >
            <HomeBottomBar.Screen
                name="Home"
                component={HomeController}
                listeners={{
                    tabPress: onTabPress,
                }}
                options={{
                    tabBarLabel: ({ focused }) => (
                        <AppLabel
                            text="Home"
                            style={[
                                {
                                    fontSize: 12,
                                    fontFamily: FONTS.semi_bold,
                                    textTransform: 'uppercase',
                                    paddingTop: SPACE.md,
                                },
                                focused
                                    ? {
                                          fontFamily: FONTS.semi_bold,
                                          color: COLORS.theme?.primaryColor,
                                      }
                                    : {
                                          fontFamily: FONTS.regular,
                                          color: COLORS.theme?.interface['600'],
                                      },
                            ]}
                        />
                    ),
                    tabBarIcon: ({ focused }) => (
                        <Home
                             height={25}
                             width={25}
                             fill={
                                 focused
                                     ? COLORS.theme?.primaryColor
                                     : COLORS.theme?.interface['600']
                             }
                         />                        
                    ),
                }}
            />
            <HomeBottomBar.Screen
                name="Book"
                component={OneWayController}
                listeners={
                    scopes?.includes('associate-client')
                        ? { tabPress: (e) => e.preventDefault() }
                        : {
                              tabPress: onTabPress,
                          }
                }
                options={{
                    tabBarLabel: ({ focused }) => (
                        <AppLabel
                            text="Book"
                            style={[
                                {
                                    fontSize: 12,
                                    fontFamily: FONTS.semi_bold,
                                    textTransform: 'uppercase',
                                    paddingTop: SPACE.md,
                                },
                                scopes?.includes('associate-client')
                                    ? {
                                          fontFamily: FONTS.regular,
                                          color: COLORS.grey_normal,
                                      }
                                    : focused
                                    ? {
                                          fontFamily: FONTS.semi_bold,
                                          color: COLORS.theme?.primaryColor,
                                      }
                                    : {
                                          fontFamily: FONTS.regular,
                                          color: COLORS.theme?.interface['600'],
                                      },
                            ]}
                        />
                    ),
                    tabBarIcon: ({ focused }) => (
                        <Book
                            height={25}
                            width={25}
                            fill={
                                scopes?.includes('associate-client')
                                    ? COLORS.grey_normal
                                    : focused
                                    ? COLORS.theme?.primaryColor
                                    : COLORS.theme?.interface['600']
                            }
                        />
                    ),
                }}
            />
            <HomeBottomBar.Screen
                name="MyTrips"
                component={MyTripsController}
                listeners={{
                    tabPress: onTabPress,
                }}
                options={{
                    tabBarLabel: ({ focused }) => (
                        <AppLabel
                            text="My Trips"
                            style={[
                                {
                                    fontSize: 12,
                                    fontFamily: FONTS.semi_bold,
                                    textTransform: 'uppercase',
                                    paddingTop: SPACE.md,
                                },
                                focused
                                    ? {
                                          fontFamily: FONTS.semi_bold,
                                          color: COLORS.theme?.primaryColor,
                                      }
                                    : {
                                          fontFamily: FONTS.regular,
                                          color: COLORS.theme?.interface['600'],
                                      },
                            ]}
                        />
                    ),
                    tabBarIcon: ({ focused }) => (
                        <MyTrips
                            height={25}
                            width={25}
                            fill={
                                focused
                                    ? COLORS.theme?.primaryColor
                                    : COLORS.theme?.interface['600']
                            }
                        />
                    ),
                }}
            />
            <HomeBottomBar.Screen
                name="More"
                component={MoreController}
                listeners={{
                    tabPress: onTabPress,
                }}
                options={{
                    tabBarLabel: ({ focused }) => (
                        <AppLabel
                            text="More"
                            style={[
                                {
                                    fontSize: 12,
                                    fontFamily: FONTS.semi_bold,
                                    textTransform: 'uppercase',
                                    paddingTop: SPACE.md,
                                },
                                focused
                                    ? {
                                          fontFamily: FONTS.semi_bold,
                                          color: COLORS.theme?.primaryColor,
                                      }
                                    : {
                                          fontFamily: FONTS.regular,
                                          color: COLORS.theme?.interface['600'],
                                      },
                            ]}

                        />
                    ),
                    tabBarIcon: ({ focused }) => (
                        <More
                            height={25}
                            width={25}
                            fill={
                                focused
                                    ? COLORS.theme?.primaryColor
                                    : COLORS.theme?.interface['600']
                            }
                        />
                    ),
                }}
            />
        </HomeBottomBar.Navigator>
    )
}
