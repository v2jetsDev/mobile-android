import { createBottomTabNavigator } from '@react-navigation/bottom-tabs'

export type BookFlightStackParamList = {
    OneWay: undefined
    RoundTrip: undefined
    MultiLeg: undefined
}

export const BookFlightStack =
    createBottomTabNavigator<BookFlightStackParamList>()
