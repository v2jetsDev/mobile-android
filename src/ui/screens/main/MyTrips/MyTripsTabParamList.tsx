import { createMaterialTopTabNavigator } from '@react-navigation/material-top-tabs'
import EScreen from 'models/enums/EScreen'
export type TripsTabsParamList = {
    UpComingTrips?: { isFrom: EScreen }
    TakeActions?: undefined
    PastTrips?: undefined
}

export const MyTripsTabs = createMaterialTopTabNavigator<TripsTabsParamList>()
