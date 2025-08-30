import { createStackNavigator } from '@react-navigation/stack'
import { SignUpApiRequestModel } from 'models/api_requests/SignUpApiRequestModel'
import { FlightDetails } from 'models/api_responses/GetTripsResponseModel'
import EScreen from 'models/enums/EScreen'
import { MultiSelect } from 'models/MultiSelect'
import { BookingData } from 'ui/screens/main/Book/oneway/OneWayView'
import { Flier } from '../models/api_responses/GetFliersResponseModel'
import { HomeBottomBarParamList } from './HomeBottomBar'
import { SubmitContractRequestModel } from 'models/api_requests/SubmitContractRequestModel'

export type HomeStackParamList = {
    Home: undefined
    HomeBase: { initialRoute?: keyof HomeBottomBarParamList }
    ChangePassword: undefined
    ContactUs: undefined
    MeetTheFleet: undefined
    FrequentFliers: undefined
    SearchAirport: undefined
    ConfirmItinerary: {
        bookingData: BookingData[]
        selectedAircraft: MultiSelect[]
        bookingId?: number
        legsIds?: number[] | undefined
        selectedAssociates?: MultiSelect[]
    }
    AircraftDetails: undefined
    AircraftOptions: { bookingId: number }
    CreditCards: undefined
    ReviewQuote: {
        booking: FlightDetails
        selectedIndex: number
        clientId: number | undefined
        selectedFunctionality: string
    }
    AddPassengers: { flightId?: number; updatedFliers?: Flier[] }
    CateringInfo: undefined
    ReviewContract: {
        bookingId: number
        isOpenForView?: boolean
        guestID?: string
    }
    AdditionalDetails: undefined
    AdditionalQuote: { bookingId: number; flightId: number }
    FlightDetails: { flightDetails?: FlightDetails; guestID?: string }
    PaymentOptions: {
        flightDetails?: FlightDetails
        isFromFlightDetails?: boolean
        requestModel?: SubmitContractRequestModel
        insuranceStatus?: string
    }
    AircraftType: undefined
    PrivacyPolicy: { screenType?: EScreen }
    SignUp: {
        isOpenFromUpdateProfile?: boolean
        requestModel?: SignUpApiRequestModel
    }
    ContractContent: {
        bookingId: number
    }
    DigitalSignature: undefined
    CancellationPolicy: undefined
    ViewDocument: undefined
    ManageAssociates: undefined
    AddExistingTrip: undefined
    SwitchAccount: undefined
    Insurance: {
        booking: FlightDetails
        requestModel?: SubmitContractRequestModel
    }
}

export const HomeStack = createStackNavigator<HomeStackParamList>()
