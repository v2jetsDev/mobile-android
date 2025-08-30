import { createBottomTabNavigator } from '@react-navigation/bottom-tabs'

export type DigitalSignatureTabParamsList = {
    SignatureDraw: undefined
    SignatureType: undefined
    SignatureImage: undefined
}

export const SignatureTabBar =
    createBottomTabNavigator<DigitalSignatureTabParamsList>()
