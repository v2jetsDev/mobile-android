import { COLORS, FONTS, FONT_SIZE } from 'config'
import { StyleSheet } from 'react-native'
import React, { FC } from 'react'
import { shadowStyleProps } from 'utils/Util'
import UpComingTripsController from './upcoming_trips/UpComingTripsController'
import { MyTripsTabs, TripsTabsParamList } from './MyTripsTabParamList'
import EScreen from 'models/enums/EScreen'
import PastTripsController from './past_trips/PastTripsController'
import TakeActionsController from './take_actions/TakeActionsController'

type Props = {
    initialRoute?: keyof TripsTabsParamList
}

export const MyTripsTabsRoutes: FC<Props> = ({
    initialRoute = 'UpComingTrips',
}) => {
    return (
        <MyTripsTabs.Navigator
            initialRouteName={initialRoute}
            screenOptions={{
                tabBarLabelStyle: styles.tabFont,
                tabBarIndicatorStyle: {
                    backgroundColor: COLORS.white,
                },
                tabBarStyle: [
                    shadowStyleProps,
                    { backgroundColor: COLORS.black },
                ],
            }}
        >
            <MyTripsTabs.Screen
                name="UpComingTrips"
                component={UpComingTripsController}
                initialParams={{ isFrom: EScreen.HOME }}
                options={{
                    tabBarLabel: 'UpComing',
                    tabBarAllowFontScaling: false,
                }}
            />
            <MyTripsTabs.Screen
                name="TakeActions"
                component={TakeActionsController}
                options={{
                    tabBarLabel: 'Take Actions',
                    tabBarAllowFontScaling: false,
                }}
            />
            <MyTripsTabs.Screen
                name="PastTrips"
                component={PastTripsController}
                options={{ tabBarLabel: 'Past', tabBarAllowFontScaling: false }}
            />
        </MyTripsTabs.Navigator>
    )
}

const styles = StyleSheet.create({
    tabFont: {
        fontFamily: FONTS.semi_bold,
        fontSize: FONT_SIZE._2xs,
        fontWeight: '600',
        textTransform: 'uppercase',
        color: COLORS.white,
    },
})
