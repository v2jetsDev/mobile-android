import React, { FC, useEffect } from 'react'
import LoginController from 'ui/screens/auth/login/LoginController'
import { AuthStack, AuthStackParamList } from './AuthStack'
import { STRINGS } from 'config'
import { usePreferredTheme } from 'hooks'
import HeaderTitle from 'ui/components/headers/header_title/HeaderTitle'
import { shadowStyleProps } from 'utils/Util'
import SignUpController from 'ui/screens/auth/sign-up/SignUpController'
import SplashController from 'ui/screens/auth/splash/SplashController'
import ChangePasswordController from 'ui/screens/main/More/ChangePassword/ChangePasswordController'
import SubscribeController from 'ui/screens/auth/subscribe/SubscribeController'
import { Linking } from 'react-native'
import { useNavigation } from '@react-navigation/native'
import { StackNavigationProp } from '@react-navigation/stack'
import { useAppSelector } from 'hooks/redux'
import { RootState } from 'stores/store'
import FlightDetailsController from 'ui/screens/main/flight_details/FlightDetailsController'
import ReviewContractController from 'ui/screens/main/review_contract/ReviewContractController'
import DigitalSignatureController from 'ui/components/organisms/digital_signature/DigitalSignatureModal'

type Props = {
    initialRouteName: 'Splash'
}
type authNavigation = StackNavigationProp<AuthStackParamList, 'Splash'>
export const AuthRoutes: FC<Props> = ({ initialRouteName }) => {
    const navigation = useNavigation<authNavigation>()
    const { themedColors } = usePreferredTheme()
    const { user } = useAppSelector((state: RootState) => state.auth)
    useEffect(() => {
        const callback = ({ url }: { url: string }) => {
            const isPaswordReset = url?.includes('password/set')
            const data = url?.split('/')
            if (isPaswordReset && user === undefined) {
                navigation.reset({
                    index: 0,
                    routes: [{ name: 'Splash' }],
                })
                navigation.navigate('ChangePassword', {
                    token: data?.[5],
                })
                return
            }
        }
        const linkHandler = Linking.addEventListener('url', callback)
        return () => {
            linkHandler.remove()
        }
    }, [navigation, user])

    return (
        <AuthStack.Navigator
            initialRouteName={initialRouteName}
            screenOptions={{
                headerTitleAlign: 'center',
                headerStyle: {
                    backgroundColor: themedColors.primaryColor,
                    ...shadowStyleProps,
                    shadowOpacity: 0.2,
                },
            }}
        >
            <AuthStack.Screen
                name="Splash"
                component={SplashController}
                options={{
                    headerShown: false,
                }}
            />
            <AuthStack.Screen
                name="Login"
                component={LoginController}
                options={{
                    headerShown: false,
                }}
            />
            <AuthStack.Screen
                name="SignUp"
                component={SignUpController}
                options={{
                    headerTitle: () => (
                        <HeaderTitle text={STRINGS.signUp.title} />
                    ),
                }}
            />
            <AuthStack.Screen
                name="ChangePassword"
                component={ChangePasswordController}
            />
            <AuthStack.Screen
                name="Subscribe"
                component={SubscribeController}
            />
            <AuthStack.Screen
                name="FlightDetails"
                component={FlightDetailsController}
            />
            <AuthStack.Screen
                name="ReviewContract"
                component={ReviewContractController}
            />
            <AuthStack.Screen
                name="DigitalSignature"
                component={DigitalSignatureController}
            />
        </AuthStack.Navigator>
    )
}
