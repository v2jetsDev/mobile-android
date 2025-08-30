import React, { FC } from 'react'

import { BookFlightStack } from 'routes/BookFlightTabParamList'
import MultiLegController from 'ui/screens/main/Book/multileg/MultiLegController'
import OneWayController from 'ui/screens/main/Book/oneway/OneWayController'
import RoundTripController from 'ui/screens/main/Book/roundtrip/RoundTripController'

type Props = {
    initialRouteName: 'OneWay'
}

export const BookFlightTabRoutes: FC<Props> = ({ initialRouteName }) => {
    return (
        <BookFlightStack.Navigator
            initialRouteName={initialRouteName}
            tabBar={() => null}
            screenOptions={{
                headerShown: false,
            }}
        >
            <BookFlightStack.Screen
                name="OneWay"
                component={OneWayController}
            />
            <BookFlightStack.Screen
                name="RoundTrip"
                component={RoundTripController}
            />
            <BookFlightStack.Screen
                name="MultiLeg"
                component={MultiLegController}
            />
        </BookFlightStack.Navigator>
    )
}
