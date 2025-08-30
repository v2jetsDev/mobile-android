import { GetBookingsRequestModel } from 'models/api_requests/GetBookingsRequestModel'
import React, { FC, useCallback, useEffect, useRef, useState } from 'react'
import SimpleToast from 'react-native-simple-toast'
import { useFlightApis, useTripsPaginatedApis } from 'repo/flight/FlightApis'
import { useAircraftApis } from 'repo/aircraft/AircraftApis'
import { HomeView } from './HomeView'
import { Fleet } from 'models/api_responses/GetFleetResponseModel'
import AircraftDetailsController from '../aircraft_details/AircraftDetailsController'
import { StackNavigationProp } from '@react-navigation/stack'
import { HomeStackParamList } from 'routes/HomeStack'
import { useNavigation } from '@react-navigation/native'
import {
    FlightDetails,
    FlightDetails as FlightDetailsResponse,
} from 'models/api_responses/GetTripsResponseModel'
import { usePaginatedApi } from 'hooks/usePaginatedApi'
import { useGeneralApis } from 'repo/general/GeneralApis'
import { EVENT, STRINGS } from 'config'
import { NewsUpdate } from 'models/api_responses/GetNewsResponseModel'
import { useAppDispatch, useAppSelector } from 'hooks/redux'
import { RootState } from 'stores/store'
import { PAGINATE_ORDER } from 'hooks/usePaginatedApi/PaginationParamsModel'
import EventBus from 'react-native-event-bus'
import { EFlightStatus } from 'models/enums/EFlightStatus'
import { usePreventDoubleTap } from 'hooks'
import { useBookingApis } from 'repo/booking/BookingApis'
import AlertWithTwoButtons from 'ui/components/organisms/app_popup/AlertWithTwoButtons'
import { setShowTripModalFromOther } from 'stores/generalSlice'
import { EUserRoleName } from 'models/enums/EUserRoleName'
import { setUser } from 'stores/authSlice'
import { GetUserApiResponseModel } from 'models/api_responses/GetUserApiResponseModel'
import AddAssociatesController from '../More/ManageAssociates/AddAssociates/AddAssociatesController'
import { useAuthApis } from 'repo/auth/AuthApis'
import AuthStorage from 'repo/auth/AuthStorage'
import { Platform } from 'react-native'
// import ReactNativeBiometrics from 'react-native-biometrics'
import { SignUpApiRequestModel } from 'models/api_requests/SignUpApiRequestModel'
import ModifyMobileAndDobView from 'ui/screens/main/More/ModifyMobileAndDob/ModifyMobileAndDobView'

type Props = {}

type HomeNavigationProp = StackNavigationProp<HomeStackParamList, 'Home'>

const HomeController: FC<Props> = () => {
    // const rnBiometrics = new ReactNativeBiometrics()
    // const [isNewAccount, setIsNewAccount] = useState<boolean>(null)
    const [isNewAccount, setIsNewAccount] = useState<boolean>(false)

    /*
    useEffect(() => {
        const checkKeyExists = async () => {
            const { available, biometryType } =
                await rnBiometrics.isSensorAvailable()

            if (available) {
                const { keysExist } = await rnBiometrics.biometricKeysExist()
                setIsNewAccount(!keysExist)
            }
        }
        checkKeyExists()
    }, [isNewAccount, setIsNewAccount])
    */

    const navigation = useNavigation<HomeNavigationProp>()
    const { sliderImages, dynamicLink } = useAppSelector(
        (state: RootState) => state.general
    )

    const [ShowMobileAndDobModal, setShowMobileAndDobModal] =
        useState<boolean>(false)

    const [shouldShowAircraftDetails, setShouldShowAircraftDetails] =
        useState<boolean>(false)
    const [fleet, setFleet] = useState<Fleet>()
    const [fleetData, setFleetData] = useState<Fleet[]>()
    const [newsData, setNewsData] = useState<NewsUpdate[]>()
    const [refreshing, setRefreshing] = useState<boolean>(false)
    const requestModel = useRef<GetBookingsRequestModel>({
        status: 'upcoming',
    })
    const { request: getBookingDetails } = useFlightApis().getBookings
    const { request: fetchUser } = useAuthApis().getUser
    const { user } = useAppSelector((state: RootState) => state.auth)

    const [forceChangePassword, setForceChangePassword] = useState<boolean>(
        !!user.forceChangePassword
    )

    const [isMFARequired, setIsMFARequired] = useState<boolean>(
        !!user.isMFARequired
    )


    const {
        request: getAircraftFleet,
        isLoading,
        onPullToRefresh: fleetPullToRefresh,
    } = useAircraftApis().getFleets(
        usePaginatedApi,
        setFleetData,
        { displayOnMeetTheFleet: true },
        {
            paginate: false,
        }
    )
    const [upcomingTrips, setUpcomingTrips] = useState<
        FlightDetails[] | undefined
    >()
    const [actionTripFiltered, setActionTripFiltered] = useState<
        FlightDetails | undefined
    >()
    const [isNewUser, setIsNewUser] = useState(false)
    const [actionTrips, setActionTrips] = useState<
        FlightDetails[] | undefined
    >()
    const { showTripsModalonHome, showTripModalFromOther } = useAppSelector(
        (state: RootState) => state.general
    )
    const dispatch = useAppDispatch()
    const { request: unSubscribeRequest, loading: unSubscribeLoading } =
        useFlightApis().unSubscribeMe
    const [showModal, setShowModal] = useState(false)
    const { request: getNewsData, loading: newsLoading } =
        useGeneralApis().getNews
    const { client } = useAppSelector((state: RootState) => state.general)
    const { request: updateReminderRequest } = useGeneralApis().updateReminder
    const {
        request: getUpcomingTrips,
        refetchDataFromStart,
        isLoading: upcomingTripsLoading,
        onPullToRefresh,
    } = useTripsPaginatedApis().getTrips(
        usePaginatedApi,
        setUpcomingTrips,
        {
            clientId:
                user?.roleName === EUserRoleName.CLIENT
                    ? user?.id
                    : client?.clientId,
            status: 'confirmed',
        },
        {
            order: PAGINATE_ORDER.ASCENDING,
            paginate: false,
            orderBy: 'id',
        }
    )

    const { request: getActionTrips } = useTripsPaginatedApis().getTrips(
        usePaginatedApi,
        setActionTrips,
        {
            clientId: user?.id,
            statuses: [
                'waiting-for-quote',
                'quotation-received',
                'quote-approved',
                'contract-sent',
                'contract-signed',
                'payment-received',
                'cancellation-request',
            ],
        },
        {
            order: PAGINATE_ORDER.DESCENDING,
            paginate: false,
            orderBy: 'id',
        }
    )

    const { request: getBookingRequest } = useBookingApis().getBooking

    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    const getUserBookingDetails = async () => {
        const { hasError, dataBody, errorBody } = await getBookingDetails(
            requestModel.current
        )

        if (!hasError && dataBody !== undefined) {
        } else {
            if (errorBody) {
                SimpleToast.show(errorBody)
            }
        }
    }
    const getUser = async () => {
        const { hasError, dataBody, errorBody, statusCode } = await fetchUser(
            undefined
        )
        if (!hasError && dataBody !== undefined) {
            const accessToken = await AuthStorage.getUserToken()
            const refreshToken = await AuthStorage.getRefreshToken()
            dataBody.data.access_token = accessToken
            dataBody.data.refreshToken = refreshToken
            dispatch(setUser(dataBody))
        } else {
            if (statusCode !== 401) {
                SimpleToast.show(
                    errorBody ?? STRINGS.common.some_thing_bad_happened
                )
            }
        }
    }
    const getNews = async () => {
        const { hasError, dataBody, errorBody, statusCode } = await getNewsData(
            {
                isLive: 1,
            }
        )
        if (!hasError && dataBody !== undefined) {
            setNewsData(dataBody.data)
        } else {
            if (statusCode !== 401) {
                SimpleToast.show(
                    errorBody ?? STRINGS.common.some_thing_bad_happened
                )
            }
        }
    }

    const retryCallBack = () => {
        getUpcomingTrips()
        getAircraftFleet()
        getNews()
    }

    const getBooking = usePreventDoubleTap(async (bookingId: number) => {
        const { hasError, dataBody, errorBody, statusCode } =
            await getBookingRequest({
                id: bookingId,
                clientId: client?.clientId ?? undefined,
            })
        if (!hasError || dataBody !== undefined) {
            navigation.navigate('ReviewContract', {
                bookingId: bookingId,
                isOpenForView:
                    dataBody.data.status === EFlightStatus.CONTRACT_SIGNED,
            })
        } else {
            if (statusCode !== 401) {
                SimpleToast.show(
                    errorBody ?? STRINGS.common.some_thing_bad_happened
                )
            }
        }
    })
    const unSubscribeTrip = usePreventDoubleTap(async (bookingId: number) => {
        const { hasError, dataBody, errorBody, statusCode } =
            await unSubscribeRequest(bookingId)
        if (!hasError && dataBody !== undefined) {
            const updatedTrips = upcomingTrips?.filter(
                (item) => item.id !== bookingId
            )
            setUpcomingTrips(updatedTrips)
            setTimeout(
                () => {
                    SimpleToast.show(dataBody.message)
                },
                Platform.OS === 'ios' ? 2000 : 0
            )
        } else {
            if (statusCode !== 401) {
                SimpleToast.show(
                    errorBody ?? STRINGS.common.some_thing_bad_happened
                )
            }
        }
    })

    const handleDynamicLink = useCallback(() => {
        if (dynamicLink) {
            if (dynamicLink.includes('my-trip/')) {
                let bookingArr = dynamicLink.split('my-trip/')
                let bookingIdArr = bookingArr[1].split('/')
                let guestIDArr = bookingIdArr[1].split('guestId=')
                if (bookingIdArr[1] === 'review-contract-guest') {
                    navigation.navigate('ReviewContract', {
                        bookingId: Number(bookingIdArr[0]),
                        isOpenForView: false,
                        guestID: guestIDArr[1],
                    })
                } else if (bookingIdArr[1] === 'review-contract') {
                    getBooking(Number(bookingIdArr[0]))
                } else if (bookingIdArr[1].includes('flight-details')) {
                    navigation.navigate('FlightDetails', {
                        flightDetails: {
                            id: bookingIdArr[0],
                        } as unknown as FlightDetails,
                        guestID: guestIDArr[1],
                        showSubscribers:
                            dynamicLink.endsWith('showSubscribers'),
                    })
                } else if (bookingIdArr[1].includes('review-quotes')) {
                    navigation.navigate('AircraftOptions', {
                        bookingId: bookingIdArr[0],
                    })
                }
            }
        }
    }, [dynamicLink, getBooking, navigation])

    const updateReminder = usePreventDoubleTap(async () => {
        const { hasError, dataBody, errorBody, statusCode } =
            await updateReminderRequest(undefined)
        if (!hasError || dataBody !== undefined) {
            user!.showReminder = 0
            dispatch(setUser({ data: user } as GetUserApiResponseModel))
        } else {
            if (statusCode !== 401) {
                SimpleToast.show(
                    errorBody ?? STRINGS.common.some_thing_bad_happened
                )
            }
        }
    })
    useEffect(() => {
        handleDynamicLink()
    }, [handleDynamicLink, dynamicLink])

    useEffect(() => {
        getUpcomingTrips()
        getAircraftFleet()
        getNews()
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [])

    useEffect(() => {
        if (user?.roleName === EUserRoleName.CLIENT && user?.showReminder) {
            setIsNewUser(true)
        }
        if ((!user?.mobileNumber || !user?.dateOfBirth) && isMFARequired
        ) {
            setShowMobileAndDobModal(true)
        }
    }, [user])

    useEffect(() => {
        if (showTripsModalonHome) {
            getActionTrips()
        }
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [showTripsModalonHome])

    useEffect(() => {
        if (actionTrips) {
            const actionTripFilter = actionTrips?.find(
                (_item) =>
                    _item?.status === EFlightStatus.QUOTATION_RECEIVED ||
                    _item?.status === EFlightStatus.READY_TO_BOOK
            )
            if (actionTripFilter) {
                dispatch(setShowTripModalFromOther(true))
                setActionTripFiltered(actionTripFilter)
            }
        }
    }, [actionTrips, dispatch])

    const openFlightDetailsScreen = (flightDetails?: FlightDetailsResponse) => {
        if (flightDetails?.status === EFlightStatus.ON_TIME)
            navigation.push('FlightDetails', { flightDetails: flightDetails })
    }
    const onPressAircraft = (_fleet: Fleet) => {
        setFleet(_fleet)
        setShouldShowAircraftDetails(true)
    }

    const refreshListing = useCallback(() => {
        refetchDataFromStart()
    }, [refetchDataFromStart])

    useEffect(() => {
        EventBus.getInstance().addListener(
            EVENT.REFRESH_HOME_BOOKING,
            refreshListing
        )

        return () => EventBus.getInstance().removeListener(refreshListing)
    }, [refreshListing])

    const onRefresh = async () => {
        EventBus.getInstance().fireEvent(EVENT.REFRESH_CONFIGURATION)
        setRefreshing(true)
        await onPullToRefresh()
        await getUser()
        await fleetPullToRefresh()
        await getNews()
        setRefreshing(false)
    }

    const signUpRequestModel = useRef<SignUpApiRequestModel>()
    const { request: updateProfileRequest, loading: updateLoading } =
        useAuthApis().updateMobileAndDob

    const submitMobileAndDob = usePreventDoubleTap(async () => {
        if (signUpRequestModel.current === undefined) {
            return
        }
        
        const { hasError, dataBody, errorBody } = await updateProfileRequest(
            signUpRequestModel.current
        )
        if (!hasError || dataBody !== undefined) {
            getUser()
            SimpleToast.show(dataBody.message)
            setShowMobileAndDobModal(false)
            // navigation.goBack()
        } else {
            SimpleToast.show(
                errorBody ?? STRINGS.common.some_thing_bad_happened
            )
        }
    })

    return (
        <>
            <HomeView
                onPressAircraft={onPressAircraft}
                openFlightDetailScreen={openFlightDetailsScreen}
                fleetData={fleetData ?? undefined}
                shouldShowProgressBar={isLoading}
                unSubscribeLoading={unSubscribeLoading}
                newsData={newsData ?? undefined}
                newsLoading={newsLoading}
                upComingTrips={upcomingTrips}
                carouselImages={sliderImages ?? undefined}
                upComingTripsLoading={upcomingTripsLoading}
                retryCallback={retryCallBack}
                onRefresh={onRefresh}
                refreshing={refreshing}
                unSubscribeTrip={unSubscribeTrip}
            />
            <AircraftDetailsController
                onModalClose={() => {
                    setShouldShowAircraftDetails(false)
                }}
                showModal={shouldShowAircraftDetails}
                fleet={fleet ?? {}}
            />

            <AlertWithTwoButtons
                isVisible={
                    isNewAccount === false &&
                    !forceChangePassword &&
                    showTripModalFromOther
                }
                title={
                    actionTripFiltered?.status ===
                        EFlightStatus.QUOTATION_RECEIVED
                        ? STRINGS.home.pendingActionAircraftOptions
                        : STRINGS.home.pendingActionReview
                }
                message={
                    actionTripFiltered?.status ===
                        EFlightStatus.QUOTATION_RECEIVED
                        ? STRINGS.home.pendingActionAircraftOptionsDesc
                        : STRINGS.home.pendingActionReviewDesc
                }
                shouldShowCrossIcon={true}
                crossIconPress={() => {
                    dispatch(setShowTripModalFromOther(false))
                }}
                onRightButtonPress={() => {
                    dispatch(setShowTripModalFromOther(false))
                    if (
                        actionTripFiltered?.status ===
                        EFlightStatus.QUOTATION_RECEIVED
                    ) {
                        navigation.navigate('AircraftOptions', {
                            bookingId: actionTripFiltered?.id,
                        })
                    } else {
                        navigation.navigate('ReviewContract', {
                            bookingId: actionTripFiltered?.id ?? 0,
                            isOpenForView: false,
                        })
                    }
                }}
                onLeftButtonPress={() => {
                    dispatch(setShowTripModalFromOther(false))
                }}
                rightButtonText={'Continue'}
                leftButtonText={'Cancel'}
            />
            <AlertWithTwoButtons
                isVisible={isNewUser}
                title={STRINGS.AddAssociates.popup_heading}
                message={STRINGS.AddAssociates.popup_message}
                shouldShowCrossIcon={true}
                crossIconPress={() => {
                    updateReminder()
                    setIsNewUser(false)
                }}
                onRightButtonPress={() => {
                    updateReminder()
                    setIsNewUser(false)
                    setShowModal(true)
                }}
                onLeftButtonPress={() => {
                    updateReminder()
                    setIsNewUser(false)
                }}
                rightButtonText={STRINGS.AddAssociates.popup_right_button}
                leftButtonText={STRINGS.AddAssociates.popup_left_button}
            />
            <AlertWithTwoButtons
                isVisible={isNewAccount === false && forceChangePassword}
                title={STRINGS.changePassword.enter_new_pass}
                message={STRINGS.changePassword.force_change_password_message}
                shouldShowCrossIcon={true}
                crossIconPress={() => {
                    setForceChangePassword(false)
                }}
                onRightButtonPress={() => {
                    setForceChangePassword(false)
                    navigation.navigate('ChangePassword')
                }}
                onLeftButtonPress={() => {
                    setForceChangePassword(false)
                }}
                rightButtonText={STRINGS.changePassword.popup_right_button}
                leftButtonText={STRINGS.changePassword.popup_left_button}
            />

            {/* top are custom comments need to be removed */}
            {/*
            <AlertWithTwoButtons
                isVisible={isNewAccount}
                title={STRINGS.biometric.enable_title}
                message={STRINGS.biometric.enable_description}
                shouldShowCrossIcon={true}
                crossIconPress={() => {
                    isNewAccount(false)
                }}
                onRightButtonPress={async () => {
                    isNewAccount(false)

                    const { publicKey } = await rnBiometrics.createKeys()

                    console.log('publicKey', publicKey)
                }}
                onLeftButtonPress={() => {
                    isNewAccount(false)
                }}
                rightButtonText={STRINGS.changePassword.popup_right_button}
                leftButtonText={STRINGS.changePassword.popup_left_button}
            />
            */}
            {showModal && (
                <AddAssociatesController
                    onModalClose={() => setShowModal(false)}
                    showModal={showModal}
                />
            )}
            {ShowMobileAndDobModal && (
                    <ModifyMobileAndDobView
                        onModifyMobileAndDob={(values) => {
                            signUpRequestModel.current = values
                            submitMobileAndDob()
                        }}
                        onModalClose={() => setShowMobileAndDobModal(false)}
                        showModal={ShowMobileAndDobModal}
                        shouldShowProgressBar={updateLoading }
                        mobileNumber={user?.mobileNumber ?? ''}
                        dob={user?.dateOfBirth ?? null}
                    />
            )}

        </>
    )
}

export default HomeController
