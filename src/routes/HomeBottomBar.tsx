import { createBottomTabNavigator } from '@react-navigation/bottom-tabs'
import { MultiSelect } from 'models/MultiSelect'
import { AircraftType } from 'models/api_responses/GetAircraftTypeResponseModel'
import { FlightDetails } from 'models/api_responses/GetTripsResponseModel'
import { BookingData } from 'ui/screens/main/Book/oneway/OneWayView'
import { TripsTabsParamList } from 'ui/screens/main/MyTrips/MyTripsTabParamList'

export type HomeBottomBarParamList = {
    Home: undefined
    Book: {
        legs?: BookingData[]
        bookingId?: number
        aircraftClasses?: AircraftType[] | undefined
        legsIds?: number[] | undefined
        booking?: FlightDetails
        selectedIndex?: number
        isOpenFromHome?: boolean
        selectedAssociates?: MultiSelect[]
    }
    MyTrips: { screen?: keyof TripsTabsParamList } | undefined
    More: undefined
}

export const HomeBottomBar = createBottomTabNavigator<HomeBottomBarParamList>()
