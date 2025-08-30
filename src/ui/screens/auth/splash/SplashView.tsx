import { COLORS, EVENT, FONT_SIZE, SPACE, STRINGS } from 'config'
import Strings from 'config/Strings'
import Env from '../../../../envs/env'
import { usePreferredTheme } from 'hooks'
import { useAppDispatch, useAppSelector } from 'hooks/redux'
import React, { useCallback, useEffect, useState } from 'react'
import {
    ActivityIndicator,
    Alert,
    BackHandler,
    Image,
    Linking,
    StyleSheet,
    View,
} from 'react-native'
import VersionCheck from 'react-native-version-check'
import AuthStorage from 'repo/auth/AuthStorage'
import { setUser } from 'stores/authSlice'
import { RootState } from 'stores/store'
import { AppLabel, TEXT_TYPE } from 'ui/components/atoms/app_label/AppLabel'
import Screen from 'ui/components/atoms/Screen'
import { AppLog, TAG } from 'utils/Util'
import {
    AppButton,
    BUTTON_TYPES,
} from 'ui/components/molecules/app_button/AppButton'
// import Logo from 'assets/images/logo.svg'
// import Logo from 'ui/components/svgassets/Logo'
import { HomeRoutes } from 'routes/HomeRoutes'
import SignUpController from 'ui/screens/auth/sign-up/SignUpController'
import LoginController from 'ui/screens/auth/login/LoginController'
import {
    setGuest,
    setConfiguration,
    setSliderImages,
    setDynamicLink,
    setBrokerId,
    setClient,
    setScopes,
} from 'stores/generalSlice'
import { coverPhotoURLs } from 'models/api_responses/GetConfigurationResponseModel'
import SimpleToast from 'react-native-simple-toast'
import { StackNavigationProp } from '@react-navigation/stack'
import { AuthStackParamList } from 'routes'
import { useNavigation } from '@react-navigation/native'
import { useGeneralApis } from 'repo/general/GeneralApis'
import ForgotPasswordController from '../forgot_password/ForgotPasswordController'
import {
    FlightDetails,
    StoredFile,
} from 'models/api_responses/GetTripsResponseModel'
import { useAuthApis } from 'repo/auth/AuthApis'
import { resetApiClient } from 'repo/Client'
import { GetUserApiResponseModel } from 'models/api_responses/GetUserApiResponseModel'
import * as Sentry from '@sentry/react-native'
import { FirebaseDynamicLinksTypes, getDynamicLinks } from '@react-native-firebase/dynamic-links'
import EventBus from 'react-native-event-bus'
import jwtDecode from 'jwt-decode'
import { getApp } from '@react-native-firebase/app'

interface Props {}
type authNavigation = StackNavigationProp<AuthStackParamList, 'Splash'>
export const SplashView = React.memo<Props>(() => {
    AppLog.log(() => 'Rendering SplashView...')
    console.log("TESTTTTT")
    const navigation = useNavigation<authNavigation>()
    const { user } = useAppSelector((state: RootState) => state.auth)
    const { isGuest } = useAppSelector((state: RootState) => state.general)
    const dispatch = useAppDispatch()
    const [isReady, setIsReady] = useState(false)
    const [shouldShowSignUp, setShouldShowSignUp] = useState(false)
    const [shouldShowSignIn, setShouldShowSignIn] = useState(false)
    const [showCreateAccount, setShowCreateAccount] = useState(true)
    const [showForgotPasswordModal, setShowForgotPasswordModal] =
        useState(false)

    const { request: getConfigurationData } = useGeneralApis().getConfiguration

    const { request: fetchUser } = useAuthApis().getUser

    let app = null;
    let dynamicLinks: FirebaseDynamicLinksTypes.Module | null = null;

    const getUser = async (accessToken?: string) => {
        const { hasError, dataBody, errorBody, statusCode } = await fetchUser(
            undefined
        )
        if (!hasError && dataBody !== undefined) {
            dataBody.data.access_token = accessToken
            resetApiClient(dataBody.data.access_token)
            const decodedToken: any = jwtDecode(dataBody?.data?.access_token!)
            dispatch(setScopes(decodedToken.scopes))
            dispatch(setUser(dataBody))
            dispatch(
                setClient({
                    clientId: dataBody?.data?.clientId!,
                    clientFirstName: dataBody?.data?.clientFirstName!,
                    clientLastName: dataBody?.data?.clientLastName!,
                    clientBrokerMobileNumber:
                        dataBody?.data?.clientBrokerMobileNumber!,
                    isSelected: true,
                })
            )
        } else {
            if (statusCode !== 401) {
                SimpleToast.show(
                    errorBody ?? STRINGS.common.some_thing_bad_happened
                )
            }
        }
    }

    const handleDynamicLink = useCallback(
        async (link: string) => {
            // Handle dynamic link inside your own application
            dispatch(setDynamicLink(link))
            setShowForgotPasswordModal(false)
            if (link.includes('password/set/')) {
                await restoreUser().then((_user) => {
                    let token = link.split('password/set/')
                    if (_user === undefined && token) {
                        if (token[1].startsWith('subscribe')) {
                            const token1 = token[1].split('/').pop()
                            const passwordToken = token1.split('?')[0]
                            // const bookingId = ''
                            // const c = ''
                            // console.log('here 3', passwordToken)

                            navigation.navigate('Subscribe', {
                                token: passwordToken,
                            })
                        } else {
                            navigation.navigate('ChangePassword', {
                                token: token[1],
                            })
                        }
                    }
                })
            } else if (link.includes('my-trip/')) {
                console.log("TEST RUNNN")
                let bookingArr = link.split('my-trip/')
                let bookingIdArr = bookingArr[1].split('/')
                let guestIDArr = bookingIdArr[1].split('guestId=')
                console.log("#######     ", bookingIdArr)
                if (bookingIdArr[1].includes('review-contract-guest')) {
                    navigation.navigate('ReviewContract', {
                        bookingId: Number(bookingIdArr[0]),
                        isOpenForView: false,
                        guestID: guestIDArr[1],
                    })
                } else if (bookingIdArr[1].includes('flight-details')) {
                    navigation.navigate('FlightDetails', {
                        flightDetails: {
                            id: bookingIdArr[0],
                        } as unknown as FlightDetails,
                        guestID: guestIDArr[1],
                        showSubscribers: link.endsWith('showSubscribers'),
                    })
                } else if (bookingIdArr[1].includes('review-contract')) {
                    setShowCreateAccount(false)
                } 
                else if (bookingIdArr[1].includes('review-quotes')) {
                    let clientIDArr = link.split('clientId=')
                    let selectedParam = link.split('selectedAircraftOptions=')
                    let selectedFunctionality = link.split('selectedFunctionality=')
                    let aircraftList = []
                    let parameterObj = null
                    let aircraftIndex = 0
                    let clientId = 0
                    let selectedFunction
                    if (selectedParam && selectedParam.length > 1) {
                        const seperatedObjStr = selectedParam[1].split("&")
                        parameterObj = JSON.parse(decodeURIComponent(seperatedObjStr[0]))
                        console.log("Param   ", parameterObj)
                        aircraftIndex = parameterObj.aircraftIndex
                        for (var i = 0; i <= parameterObj.aircraftIndex; i++) {
                            if (i == parameterObj.aircraftIndex) {
                                aircraftList.push({aircraftId: parameterObj.aircraftId})
                            } else {
                                aircraftList.push({aircraftId: null})
                            }
                        }
                    }
                    if (clientIDArr && clientIDArr.length > 1) {
                        clientId = parseInt(clientIDArr[1].split('&')[0])
                    }
                    console.log("LLLLL  ", bookingArr)
                    console.log("SSSS    ", selectedFunctionality)
                    if (selectedFunctionality && selectedFunctionality.length > 1) {
                        const selectedFunctionalityObjStr = selectedFunctionality[1].split("&")
                        console.log("SSSELECT   ", selectedFunctionalityObjStr)
                        selectedFunction = selectedFunctionalityObjStr[0]
                    }
                    console.log("Redirect.....")
                    if (bookingIdArr[1].includes('review-quotes')) {
                        console.log("BBBOO  ", selectedFunction)
                        navigation.navigate('ReviewQuote', {
                            booking: { id: Number(bookingIdArr[0]), aircraftOptions: aircraftList },
                            clientId: clientId,
                            selectedIndex: aircraftIndex,
                            selectedFunctionality: selectedFunction
                        })
                    }
                }
            } else if (link.includes('register')) {
                await restoreUser().then((_user) => {
                    let brokerId = link.split('brokerId=')[1]
                    if (_user === undefined) {
                        dispatch(setBrokerId(Number(brokerId)))
                        setShouldShowSignUp(true)
                    }
                })
            }
        },
        // eslint-disable-next-line react-hooks/exhaustive-deps 
        [dispatch, navigation] 
    )


    useEffect(() => {
        if (dynamicLinks) {
            dynamicLinks
            .getInitialLink()
            .then((link: any) => {
                if (link?.url) {
                    console.log("LINKKKKK     ", link)
                    handleDynamicLink(link?.url)
                }
            })
        }
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []) 

    useEffect(() => {
        if (dynamicLinks) {
            const unsubscribe = dynamicLinks.onLink(async (link) => {
                if (link.url) { 
                    handleDynamicLink(link?.url) 
                }
                console.log("$$$$$    ", link)
            })
            // When the component is unmounted, remove the listener
            return () => unsubscribe()
        }
    }, [handleDynamicLink])

    useEffect(() => {
        // Sentry.init({
        //     dsn: Env.SENTRY_KEY,
        //     integrations: [
        //         new Sentry.ReactNativeTracing({
        //             tracingOrigins: ['localhost', 'my-site-url.com', /^\//],
        //             // ... other options
        //         }),
        //     ],
        // })
    }, [])

    const restoreUser = async () => {
        const _user: GetUserApiResponseModel | undefined =
            await AuthStorage.getUser()
        if (_user) {
            dispatch(setUser(_user))
            resetApiClient(_user.data.access_token)
            getUser(_user.data.access_token)
        }
        return _user
    }

    async function versionCheckLibraryImpl(): Promise<{
        isNeeded: boolean
        storeUrl: string
    }> {
        let versionCheckNeedUpdate: any
        const noStoreUrlFound = {
            isNeeded: false,
            storeUrl: 'N/A',
        }
        try {
            versionCheckNeedUpdate =
                (await VersionCheck.needUpdate()) ?? noStoreUrlFound
        } catch (e) {
            // in case of no store url found
            AppLog.log(
                () => 'Exception occurred.. No store url found..',
                TAG.VERSION_CHECK
            )
            versionCheckNeedUpdate = noStoreUrlFound
        }

        AppLog.log(
            () =>
                'versionCheckNeedUpdate: ' +
                JSON.stringify(versionCheckNeedUpdate),
            TAG.VERSION_CHECK
        )
        return versionCheckNeedUpdate
    }

    async function checkForForcedUpdate() {
        return await versionCheckLibraryImpl()
    }

    function showForcedUpdateDialog(storeUrl: string) {
        Alert.alert(
            'Update available',
            'It looks like you are using an older version of our app. Please update to continue.',
            [
                {
                    text: 'Update',
                    onPress: () => {
                        BackHandler.exitApp()
                        Linking.openURL(storeUrl)
                    },
                },
            ]
        )
    }

    const getConfiguration = useCallback(async () => {
        const { hasError, dataBody, errorBody, statusCode } =
            await getConfigurationData(undefined)
        if (!hasError && dataBody !== undefined) {
            let images: StoredFile[] = []
            dataBody?.data.coverPhotosMobile?.map((e: coverPhotoURLs) => {
                images?.push({
                    url: e?.medium?.fileURL,
                    name: e.medium?.originalName,
                })
            })
            dispatch(setSliderImages(images))
            dispatch(setConfiguration(dataBody))
        } else {
            if (statusCode !== 401) {
                SimpleToast.show(errorBody ?? STRINGS.common.no_record_found)
            }
        }
    }, [dispatch, getConfigurationData])

    const refreshListing = useCallback(() => {
        getConfiguration()
    }, [getConfiguration])

    useEffect(() => {
        EventBus.getInstance().addListener(
            EVENT.REFRESH_CONFIGURATION,
            refreshListing
        )

        return () => EventBus.getInstance().removeListener(refreshListing)
    }, [refreshListing])

    useEffect(() => {
        Linking.getInitialURL().then(async (url) => {
            await restoreUser().then((_user) => {
                const isPaswordReset = url?.includes('password/set')
                const data = url?.split('/')
                if (_user === undefined && isPaswordReset) {
                    navigation.navigate('ChangePassword', {
                        token: data?.[5],
                    })
                }
            })
        })
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [])

    const renderView = () => {
        return (
            <>
                <Screen
                    style={styles.container}
                    shouldAddBottomInset={false}
                    requiresSafeArea={false}
                    statusBarProps={{
                        translucent: true,
                        barStyle: 'light-content',
                    }}
                >
                   <View style={[styles.rootContainer]}>
                        <Image
                            source={require('assets/images/background.png')}
                            resizeMode={'cover'}
                            style={styles.backgroundImage}
                        />
                         <View style={styles.logoContainer}>
                            <Image source={require('assets/images/Logo.png')} style={styles.logoItem} />
                        </View>
                       <View style={styles.worldAwaitsContainer}>
                            {isReady ? (
                                <>
                                    <AppLabel
                                        text={Strings.splash.the_world_awaits}
                                        style={styles.label}
                                    />

                                    <AppButton
                                        text={STRINGS.login.sign_in}
                                        buttonType={BUTTON_TYPES.BORDER}
                                        textType={TEXT_TYPE.SEMI_BOLD}
                                        shouldShowProgressBar={false}
                                        textStyle={[
                                            styles.signInButtonText,
                                            {
                                                color: theme.themedColors
                                                    .primaryBackground,
                                            },
                                        ]}
                                        buttonStyle={[
                                            styles.signInContainer,
                                            {
                                                backgroundColor:
                                                    COLORS.transparent,
                                                borderColor:
                                                    COLORS.theme
                                                        ?.primaryBackground,
                                            },
                                        ]}
                                        onPress={() =>
                                            setShouldShowSignIn(true)
                                        }
                                    />
                                    {showCreateAccount && (
                                        <AppButton
                                            text={
                                                STRINGS.splash.create_an_account
                                            }
                                            buttonType={BUTTON_TYPES.NORMAL}
                                            textType={TEXT_TYPE.SEMI_BOLD}
                                            shouldShowProgressBar={false}
                                            textStyle={[
                                                styles.signInButtonText,
                                                {
                                                    color: COLORS.black,
                                                },
                                            ]}
                                            buttonStyle={[
                                                styles.accountContainer,
                                                {
                                                    backgroundColor:
                                                        COLORS.theme
                                                            ?.primaryBackground,
                                                },
                                            ]}
                                            onPress={() =>
                                                setShouldShowSignUp(true)
                                            }
                                        />
                                    )}

                                    {/* <AppLabel // not required
                                        text={STRINGS.splash.continue_as_guest}
                                        textType={TEXT_TYPE.SEMI_BOLD}
                                        style={styles.contAsGuestLabel}
                                        onPress={() => {
                                            dispatch(setGuest(true))
                                        }}
                                    /> // not required   */}
                                </>
                            ) : (
                                <ActivityIndicator
                                    testID="initial-loader"
                                    size="small"
                                    color={COLORS.white}
                                    style={[
                                        styles.initialPb,
                                        {
                                            backgroundColor: COLORS.transparent,
                                        },
                                    ]}
                                />
                            )}
                        </View>
                    </View>
                </Screen> 

                <LoginController
                    onModalClose={(screenName?: string) => {
                        if (screenName === 'signUp') {
                            setShouldShowSignUp(true)
                        }
                        if (screenName === 'forgotPassword') {
                            setShowForgotPasswordModal(true)
                        }
                        setShouldShowSignIn(false)
                    }}
                    showModal={shouldShowSignIn}
                    showCreateAccount={showCreateAccount}
                />

                <SignUpController
                    onModalClose={(screenName?: string) => {
                        if (screenName === 'signIn') {
                            setShouldShowSignIn(true)
                        }
                        setShouldShowSignUp(false)
                    }}
                    showModal={shouldShowSignUp}
                />

                {showForgotPasswordModal && (
                    <ForgotPasswordController
                        showModal={showForgotPasswordModal}
                        onModalClose={(screenName?: string) => {
                            if (screenName === 'signIn') {
                                setShouldShowSignIn(true)
                            }
                            setShowForgotPasswordModal(false)
                        }}
                    />
                )} 
            </>
        )
    }

    async function initializeApp() {
        // let { isNeeded, storeUrl } = await checkForForcedUpdate();
        let isNeeded = false;
        if (isNeeded && Env.SHOULD_ENABLE_FORCE_UPDATE) {
            // showForcedUpdateDialog(storeUrl)
        } else {
            if (!isReady) {
                restoreUser().then(() => {
                    AppLog.log(() => 'Logging in...', TAG.AUTHENTICATION)
                    setIsReady(true)
                    console.log("INNNNNNN")
                })
            }
        }
        app = getApp(); // Default app is used here (if not using multiple Firebase apps)
        // Get the dynamic links instance
        dynamicLinks = getDynamicLinks(app);
    }

    useEffect(() => {
        console.log("USEESSEEESESE")
        initializeApp()
        getConfiguration()

        return () => {
            dispatch(setGuest(false))
        }
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [])

    const theme = usePreferredTheme()

    return isReady && (user !== undefined || isGuest) ? (
        <HomeRoutes initialRouteName={'HomeBase'} />
    ) : (
        renderView()
    )
})

const styles = StyleSheet.create({
    container: {
        flex: 1,
    },
    rootContainer: {
        flex: 1,
        flexDirection: 'column',
        justifyContent: 'space-between',
    },
    logoContainer: {
        alignSelf: 'center',
        marginTop: '25%',
    },
    logoItem: {
        width: 120,
        height: 120
    },
    backgroundImage: {
        position: 'absolute',
        width: '100%',
        height: '100%',
    },
    label: {
        alignSelf: 'center',
        fontSize: FONT_SIZE._2xl,
        color: COLORS.theme?.primaryBackground,
    },
    worldAwaitsContainer: {
        paddingHorizontal: SPACE._3xl,
    },
    signInContainer: {
        marginTop: SPACE.lg,
        marginBottom: SPACE.lg,
        borderRadius: 6,
        elevation: 0,
    },
    signInButtonText: {
        fontSize: FONT_SIZE.sm
    },
    accountContainer: {
        borderRadius: 6,
        marginBottom: SPACE._3xl,
    },
    contAsGuestLabel: {
        alignSelf: 'center',
        fontSize: FONT_SIZE.xs,
        color: COLORS.theme?.primaryBackground,
        marginTop: SPACE.lg,
        marginBottom: SPACE._2xl,
    },
    loaderContainer: {
        padding: SPACE.md,
        position: 'absolute',
        bottom: 50,
    },
    loader: {},
    initialPb: {
        justifyContent: 'center',
        alignItems: 'center',
        marginBottom: 50,
    },
})
