import React, { FC, useCallback } from 'react'
import HeaderTitle from 'ui/components/headers/header_title/HeaderTitle'
import { HomeStack } from './HomeStack'
import HomeController from 'ui/screens/main/home/HomeController'
import HomeBaseController from 'ui/screens/main/HomeBaseController/HomeBaseController'
import ChangePasswordController from 'ui/screens/main/More/ChangePassword/ChangePasswordController'
import ContactUsController from 'ui/screens/main/More/ContactUs/ContactUsController'
import MeetTheFleet from 'ui/screens/main/meet_the_fleet/MeetTheFleetController'
import { COLORS } from 'config'
import FrequentFliersController from 'ui/screens/main/More/FrequentFliers/FrequentFliersController'
import SearchAirportController from 'ui/screens/main/search_airport/SearchAirportController'
import ConfirmItineraryController from 'ui/screens/main/confirm_itinerary/ConfirmItineraryController'
import AircraftDetailsController from 'ui/screens/main/aircraft_details/AircraftDetailsController'
import AircraftOptionsController from 'ui/screens/main/aircraft_options/AircraftOptionsController'
import CreditCardsController from 'ui/screens/main/More/CreditCards/CreditCardsController'
import ReviewQuoteController from 'ui/screens/main/review-quote/ReviewQuoteController'
import PassengersController from 'ui/screens/main/MyTrips/passenger/PassengersController'
import SubscribersController from 'ui/screens/main/MyTrips/subscribers/SubscribersController'
import ReviewContractController from 'ui/screens/main/review_contract/ReviewContractController'
import AdditionalDetailsController from 'ui/screens/main/MyTrips/additional_details/AdditionalDetailsController'
import AdditionalQuoteController from 'ui/screens/main/MyTrips/additional_details/quotation/AdditionalQuoteController'
import FlightDetailsController from 'ui/screens/main/flight_details/FlightDetailsController'
import PaymentOptionsController from 'ui/screens/main/payment_options/PaymentOptionsController'
import CateringInfoController from 'ui/screens/main/catering_info/CateringInfoController'
import AircraftTypeController from 'ui/screens/main/aircraft_type/AircraftTypeController'
import PrivacyPolicyController from 'ui/screens/main/More/privacy_policy/PrivacyPolicyController'
import SignUpController from 'ui/screens/auth/sign-up/SignUpController'
import { usePushNotificationsContextToNavigate } from 'hooks/usePushNotificationContextToNavigate'
import { AppLog, TAG } from 'utils/Util'
import ContractContentController from 'ui/screens/main/Book/contact/ContractContentController'
import DigitalSignatureController from 'ui/components/organisms/digital_signature/DigitalSignatureModal'
import { CardStyleInterpolators } from '@react-navigation/stack'
import ViewDocumentController from 'ui/screens/main/view_document/ViewDocumentController'
import ManageAssociatesController from 'ui/screens/main/More/ManageAssociates/ManageAssociatesController'
import AddExistingTripController from 'ui/screens/main/More/AddExistingTrip/AddExistingTripController'
import SwitchAccountController from 'ui/screens/main/More/SwitchAccount/SwitchAccountController'
import InsuranceController from 'ui/screens/main/insurance/InsuranceController'

type Props = {
    initialRouteName: 'HomeBase'
}

export const HomeRoutes: FC<Props> = ({ initialRouteName }) => {
    // For handling redirection through push notification
    usePushNotificationsContextToNavigate(
        useCallback((value) => {
            AppLog.log(
                () => 'handlingRedirectionPushNotiifcation: ' + value,
                TAG.NOTIFICATION
            )
        }, [])
    )

    return (
        <HomeStack.Navigator
            initialRouteName={initialRouteName}
            screenOptions={{
                headerTitleAlign: 'center',
                headerStyle: {
                    backgroundColor: COLORS.black,
                },
            }}
        >
            <HomeStack.Screen
                name="Home"
                component={HomeController}
                options={{
                    headerTitle: () => <HeaderTitle text={'home'} />,
                }}
            />

            <HomeStack.Screen
                name="HomeBase"
                component={HomeBaseController}
                options={{
                    headerShown: false,
                }}
            />

            <HomeStack.Screen
                name="ChangePassword"
                component={ChangePasswordController}
            />

            <HomeStack.Screen
                name="ContactUs"
                component={ContactUsController}
            />
            <HomeStack.Screen name="MeetTheFleet" component={MeetTheFleet} />
            <HomeStack.Screen
                name="FrequentFliers"
                component={FrequentFliersController}
            />
            <HomeStack.Screen
                name="SearchAirport"
                component={SearchAirportController}
            />
            <HomeStack.Screen
                name="ConfirmItinerary"
                component={ConfirmItineraryController}
            />
            <HomeStack.Screen
                name="AircraftDetails"
                component={AircraftDetailsController}
            />
            <HomeStack.Screen
                name="CreditCards"
                component={CreditCardsController}
            />
            <HomeStack.Screen
                name="ManageAssociates"
                component={ManageAssociatesController}
            />
            <HomeStack.Screen
                name="AircraftOptions"
                component={AircraftOptionsController}
            />
            <HomeStack.Screen
                name="ReviewQuote"
                component={ReviewQuoteController}
            />
            <HomeStack.Screen
                name="AddPassengers"
                component={PassengersController}
                options={{
                    headerShown: false,
                    cardStyleInterpolator:
                        CardStyleInterpolators.forModalPresentationIOS,
                }}
            />
            <HomeStack.Screen
                name="Subscribers"
                component={SubscribersController}
                options={{
                    headerShown: false,
                    cardStyleInterpolator:
                        CardStyleInterpolators.forModalPresentationIOS,
                }}
            />
            <HomeStack.Screen
                name="CateringInfo"
                component={CateringInfoController}
            />
            <HomeStack.Screen
                name="ReviewContract"
                component={ReviewContractController}
            />
            <HomeStack.Screen
                name="Insurance"
                component={InsuranceController}
            />
            <HomeStack.Screen
                name="AdditionalDetails"
                component={AdditionalDetailsController}
            />
            <HomeStack.Screen
                name="AdditionalQuote"
                component={AdditionalQuoteController}
            />
            <HomeStack.Screen
                name="FlightDetails"
                component={FlightDetailsController}
            />
            <HomeStack.Screen
                name="PaymentOptions"
                component={PaymentOptionsController}
            />
            <HomeStack.Screen
                name="AircraftType"
                component={AircraftTypeController}
            />
            <HomeStack.Screen
                name="PrivacyPolicy"
                component={PrivacyPolicyController}
            />
            <HomeStack.Screen name="SignUp" component={SignUpController} />

            <HomeStack.Screen
                name="ContractContent"
                component={ContractContentController}
            />
            <HomeStack.Screen
                name="DigitalSignature"
                component={DigitalSignatureController}
            />
            <HomeStack.Screen
                name="CancellationPolicy"
                component={PrivacyPolicyController}
            />
            <HomeStack.Screen
                name="ViewDocument"
                component={ViewDocumentController}
            />
            <HomeStack.Screen
                name="AddExistingTrip"
                component={AddExistingTripController}
            />
            <HomeStack.Screen
                name="SwitchAccount"
                component={SwitchAccountController}
            />
        </HomeStack.Navigator>
    )
}
