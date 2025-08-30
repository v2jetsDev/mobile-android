import { createBottomTabNavigator } from '@react-navigation/bottom-tabs'
import { Flier } from '../models/api_responses/GetFliersResponseModel'

export type PassengerTabParamList = {
    AddPassenger: { requiredModal?: boolean; flightId?: number }
    PassengerListing: {
        requiredModal?: boolean
        flightId?: number
        updatedFliers?: Flier[]
    }
}

export const PassengerStack = createBottomTabNavigator<PassengerTabParamList>()
