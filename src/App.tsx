import React from 'react'
import 'react-native-gesture-handler'
import { SafeAreaProvider } from 'react-native-safe-area-context'
import { AppLog, TAG } from 'utils/Util'
// import { PushNotification } from 'utils/PushNotification'
import { PushNotificationContext } from 'hooks/usePushNotificationContextToNavigate'
import { OpenedEvent } from 'react-native-onesignal'
import { Provider } from 'react-redux'
import { store } from 'stores/store'
import { AuthRoutes } from 'routes'
import { NavigationContainer } from '@react-navigation/native'
import useNotificationHandler from 'hooks/useNotificationHandler'
import EventBus from 'react-native-event-bus'
import { EVENT } from 'config'

type Props = {}

const App: React.FC<Props> = () => {
    AppLog.log(() => 'Rendering App...')
    const { data: notificationUpdate, handleNotification } =
        useNotificationHandler()

    const notificationOpenedHandler = (data: OpenedEvent) => {
        AppLog.log(
            () =>
                'OneSignal: setNotificationOpenedHandler: ' +
                JSON.stringify(data),
            TAG.ONE_SIGNAL
        )

        const { additionalData } = data.notification
        EventBus.getInstance().fireEvent(EVENT.READ_NOTIFICATION_COUNT, {
            isAdd: true,
        })
        handleNotification(additionalData)
    }

    // useEffect(() => {
    //     firebase.initializeApp()
    // }, [])

    // PushNotification.init(notificationOpenedHandler)

    return (
        <Provider store={store}>
            {/* <AppThemeProvider colorScheme={AppColorScheme.DARK}> */}
            <SafeAreaProvider>
                {/* <PushNotificationContext.Provider value={notificationUpdate}> */}
                    <NavigationContainer>
                        <AuthRoutes initialRouteName={'Splash'} />
                    </NavigationContainer>
                {/* </PushNotificationContext.Provider> */}
                {/* <SplashView /> */}
            </SafeAreaProvider>
            {/* </AppThemeProvider> */}
        </Provider>
    )
}
export default App
