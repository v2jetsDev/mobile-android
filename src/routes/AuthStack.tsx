import { createStackNavigator } from '@react-navigation/stack'
import { SignUpApiRequestModel } from 'models/api_requests/SignUpApiRequestModel'
import { FlightDetails } from 'models/api_responses/GetTripsResponseModel'

export type AuthStackParamList = {
    Splash: {
        isNotify?: boolean
    }
    Login: undefined
    SignUp: {
        isOpenFromUpdateProfile?: boolean
        requestModel?: SignUpApiRequestModel
    }
    ChangePassword: { token?: string }
    ReviewContract: {
        bookingId: number
        isOpenForView?: boolean
        guestID?: string
    }
    FlightDetails: { flightDetails?: FlightDetails; guestID?: string }
    DigitalSignature: undefined
}

export const AuthStack = createStackNavigator<AuthStackParamList>()
