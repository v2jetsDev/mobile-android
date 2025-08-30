import React, { FC } from 'react'
import AddFrequentFliersController from 'ui/screens/main/More/FrequentFliers/AddFrequentFliers/AddFrequentFliersController'
import FrequentFliersController from 'ui/screens/main/More/FrequentFliers/FrequentFliersController'
import { PassengerStack } from './PassengerTabParamList'
import { Flier } from '../models/api_responses/GetFliersResponseModel'

type Props = {
    initialRouteName?: 'PassengerListing'
    flightId?: number
    updatedFliers?: Flier[]
}

export const PassengerTabRoutes: FC<Props> = ({
    initialRouteName,
    flightId,
    updatedFliers,
}) => {
    return (
        <PassengerStack.Navigator
            initialRouteName={initialRouteName}
            tabBar={() => null}
            screenOptions={{
                headerShown: false,
            }}
        >
            <PassengerStack.Screen
                name="AddPassenger"
                component={AddFrequentFliersController}
                initialParams={{ requiredModal: false, flightId: flightId }}
            />
            <PassengerStack.Screen
                name="PassengerListing"
                component={FrequentFliersController}
                initialParams={{
                    requiredModal: false,
                    flightId: flightId,
                    updatedFliers: updatedFliers,
                }}
            />
        </PassengerStack.Navigator>
    )
}
