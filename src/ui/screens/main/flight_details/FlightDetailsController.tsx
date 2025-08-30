import dayjs from 'dayjs'
import Env from 'envs/env'
import { RouteProp, useNavigation, useRoute } from '@react-navigation/native'
import { StackNavigationProp } from '@react-navigation/stack'
import RNFetchBlob from 'react-native-blob-util'
import React, {
    FC,
    useCallback,
    useEffect,
    useLayoutEffect,
    useState,
} from 'react'
import { ActivityIndicator, Platform } from 'react-native'
import RNShare from 'react-native-share'
import { HomeStackParamList } from 'routes/HomeStack'
import FlightDetailsView from './FlightDetailsView'
// import Left from 'assets/images/left.svg'
import Left from 'ui/components/svgassets/Left'
import Share from '../../../components/svgassets/Share'
import { COLORS, EVENT, STRINGS } from 'config'
import HeaderTitle from 'ui/components/headers/header_title/HeaderTitle'
import HeaderLeftTextWithIcon from 'ui/components/headers/header_left_text_with_icon/HeaderLeftTextWithIcon'
import HeaderRightTextWithIcon from 'ui/components/headers/header_right_text_with_icon/HeaderRightTextWithIcon'
import { usePreventDoubleTap } from 'hooks'
import { useBookingApis } from 'repo/booking/BookingApis'
import SimpleToast from 'react-native-simple-toast'
import { FlightDetails } from 'models/api_responses/GetTripsResponseModel'
import { Flier } from 'models/api_responses/GetFliersResponseModel'
import EventBus from 'react-native-event-bus'
import { Payment } from 'models/api_responses/GetBookingPaymentResponseModel'
import { setDynamicLink } from 'stores/generalSlice'
import { useAppDispatch, useAppSelector } from 'hooks/redux'
import AlertWithTwoButtons from 'ui/components/organisms/app_popup/AlertWithTwoButtons'
import { RootState } from 'stores/store'
import { useFlightApis } from 'repo/flight/FlightApis'
import { EFlightStatus } from 'models/enums/EFlightStatus'

type props = {}

type HomeNavigationProp = StackNavigationProp<HomeStackParamList, 'Home'>
type flightDetailNavigationProp = RouteProp<HomeStackParamList, 'FlightDetails'>

const FlightDetailsController: FC<props> = ({}) => {
    const [isSharing, setIsSharing] = useState<boolean>(false)
    const navigation = useNavigation<HomeNavigationProp>()
    const route = useRoute<flightDetailNavigationProp>()
    const [booking, setBooking] = useState<FlightDetails | undefined>()
    const { user } = useAppSelector((state: RootState) => state.auth)
    const dispatch = useAppDispatch()
    const [paymentDetails, setPaymentDetails] = useState<Payment | undefined>()
    const { client } = useAppSelector((state: RootState) => state.general)
    const { request: getBookingRequest, loading: bookingLoader } =
        useBookingApis().getBooking

    const { request: getGuestBookingRequest, loading: guestLoading } =
        useFlightApis().getGuestBooking

    const { request: getPaymentRequest } = useBookingApis().getBookingPayment
    const [isVisible, setIsVisible] = useState<boolean>(false)
    const getBooking = usePreventDoubleTap(async () => {
        const { hasError, dataBody, errorBody, statusCode } =
            await getBookingRequest({
                id: route.params?.flightDetails?.id!,
                clientId: client?.clientId ?? undefined,
            })

        if (!hasError || dataBody !== undefined) {
            setBooking(dataBody.data)
            getPayment(dataBody?.data?.id)
            dispatch(setDynamicLink(undefined))
        } else {
            dispatch(setDynamicLink(undefined))
            if (statusCode !== 403 && statusCode !== 401) {
                SimpleToast.show(
                    errorBody ?? STRINGS.common.some_thing_bad_happened
                )
            }
        }
    })

    const getGuestBooking = usePreventDoubleTap(async () => {
        const { hasError, dataBody, errorBody, statusCode } =
            await getGuestBookingRequest({
                contract: true,
                guestId: route.params.guestID,
                flightId: route.params?.flightDetails?.id!.toString(),
            })
        if (!hasError || dataBody !== undefined) {
            setBooking(dataBody.data)
            getPayment(dataBody?.data?.id)
            dispatch(setDynamicLink(undefined))
        } else {
            dispatch(setDynamicLink(undefined))

            if (statusCode !== 403 && statusCode !== 401) {
                SimpleToast.show(
                    errorBody ?? STRINGS.common.some_thing_bad_happened
                )
            }
        }
    })

    const getPayment = useCallback(
        async (bookingId: number) => {
            const { hasError, dataBody } = await getPaymentRequest(bookingId)
            if (!hasError || dataBody !== undefined) {
                setPaymentDetails(dataBody.data)
            }
        },
        [getPaymentRequest]
    )

    useEffect(() => {
        getBookingRequests()
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [])

    const getBookingRequests = useCallback(() => {
        if (
            route?.params?.guestID &&
            route?.params?.guestID !== user?.id.toString()
        ) {
            getGuestBooking()
        } else {
            getBooking()
        }
    }, [getBooking, getGuestBooking, route, user])

    useLayoutEffect(() => {
        navigation.setOptions({
            headerTitle: () => (
                <HeaderTitle text={STRINGS.flightDetails.title} />
            ),
            headerLeft: () => (
                <HeaderLeftTextWithIcon
                    icon={() =>  <Left width={12} height={12} />}
                    text={STRINGS.common.back_btn}
                    onPress={() => {
                        navigation.goBack()
                    }}
                />
            ),
            headerRight: () => (
                <HeaderRightTextWithIcon
                    icon={() =>
                        !isSharing ? (
                            <Share width={20} height={20} />
                            // <></>
                        ) : (
                            <ActivityIndicator size="small" />
                        )
                    }
                    onPress={async () => {
                        if (!isSharing) {
                            setIsSharing(true)

                            const documentLink = `${Env.USER_PANEL_URL}/my-trip/${booking?.id}/flight-details-guest?guestId=${booking?.clientId}`
                            const printApi =
                                `${Env.USER_PANEL_URL}/api/print?` +
                                new URLSearchParams({
                                    documentLink,
                                })

                                console.log("Doc URL   -", documentLink);
                                console.log("Print  -", printApi)

                            const configOptions = {
                                fileCache: true,
                                appendExt: 'pdf',
                                'User-Agent': 'com.v2jets.client',
                                path: `${
                                    RNFetchBlob.fs.dirs.DocumentDir
                                }/Itinerary ${booking?.clientFirstName} ${
                                    booking?.clientLastName
                                } ${dayjs(
                                    booking?.bookingFlight[0]?.takeOffDate
                                ).format('MMM DD, YYYY')} ${
                                    booking?.bookingFlight[0]?.originName
                                } ${
                                    booking?.bookingFlight[
                                        booking?.bookingFlight?.length - 1
                                    ]?.destinationName
                                }.pdf`,
                            }

                            RNFetchBlob.config(configOptions)
                                .fetch('GET', printApi)
                                .then(async (resp) => {
                                    console.log("ReS  path   ->", resp);
                                    const filePath = resp.path()
                                    await RNShare.open({
                                        /*
                                    title: `V2 Jets itinerary shared by ${user.firstName} ${user.lastName}`,
                                    subject: `V2 Jets itinerary shared by ${user.firstName} ${user.lastName}`,
                                    message: `${user.firstName} ${user.lastName} wants to share a V2 Jets itinerary with you. Click the link below to view.\n\nhttps://client.v2jets.com/my-trip/${booking?.id}/flight-details`,
                                    */
                                        type: 'application/pdf',
                                        url:
                                            Platform.OS === 'android'
                                                ? 'file://' + filePath
                                                : filePath,
                                        filename: configOptions.path,
                                    })
                                })
                                .finally(() => {
                                    setIsSharing(false)
                                })
                        }
                    }}
                />
            ),
            headerStyle: {
                backgroundColor: COLORS.black,
            },
        })
    }, [
        navigation,
        // user.firstName,
        // user.lastName,
        booking,
        isSharing,
        setIsSharing,
    ])

    // console.log('showSubscribers', route.params, route.params.showSubscribers)
    useEffect(() => {
        if (route.params.showSubscribers && booking?.id) {
            navigation.navigate('Subscribers', {
                bookingId: booking?.id,
            })
        }
    }, [route.params.showSubscribers, booking?.id])

    const onAddPassenger = usePreventDoubleTap(
        (flightId?: number, updatedFliers?: Flier[]) => {
            navigation.navigate('AddPassengers', {
  screen: 'PassengerListing',
  params: {
    "requiredModal": false,
    flightId: flightId,
    updatedFliers: updatedFliers,
  },
});
        }
    )

    const { request: cancelBookingRequest, loading } =
        useBookingApis().cancelBooking

    const onCancelBooking = usePreventDoubleTap(async (id: number) => {
        const { hasError, dataBody, errorBody, statusCode } =
            await cancelBookingRequest({
                id: (id ?? 0).toString(),
                clientId: client?.clientId ?? undefined,
            })
        if (!hasError && dataBody !== undefined) {
            SimpleToast.show(dataBody.message)
            navigation.goBack()
            EventBus.getInstance().fireEvent(EVENT.REFRESH_BOOKING_LISTING)
        } else {
            if (statusCode !== 401) {
                SimpleToast.show(
                    errorBody ?? STRINGS.common.some_thing_bad_happened
                )
            }
        }
    })

    const onPressCancellation = () => {
        setIsVisible(true)
    }

    const openContractScreen = () => {
        navigation.navigate('ReviewContract', {
            bookingId: booking?.id ?? -1,
            isOpenForView: booking?.status === EFlightStatus.READY_TO_BOOK,
            guestID: route.params.guestID,
        })
    }

    const retryCallback = useCallback(() => {
        getBookingRequests()
    }, [getBookingRequests])

    const onPullToRefresh = useCallback(() => {
        getBookingRequests()
    }, [getBookingRequests])

    const navigateToPaymentOptions = () => {
        navigation.navigate('PaymentOptions', {
            flightDetails: booking,
            isFromFlightDetails: true,
        })
    }

    return (
        <>
            <FlightDetailsView
                onAddPassenger={onAddPassenger}
                onPressCancellation={onPressCancellation}
                flightDetailsData={booking}
                showLoader={bookingLoader || guestLoading}
                cancelBookingLoading={loading}
                paymentDetails={paymentDetails}
                openContractScreen={openContractScreen}
                retryCallback={retryCallback}
                pullToRefreshCallback={onPullToRefresh}
                navigateToPaymentOptions={navigateToPaymentOptions}
                isOpenForView={
                    route?.params?.guestID !== undefined &&
                    route?.params?.guestID !== user?.id.toString()
                }
            />
            {/* guestID is coming from dynamic link only, in either public or private link.
                For now public dynamic link is removed from server and replaced by normal link which simply opens the web browser.
                Will remove this prop from here and from other places,Once we are sure dynamic link is permanently removed. */}
            <AlertWithTwoButtons
                isVisible={isVisible}
                title={STRINGS.reviewQuote.modalTitle}
                message={STRINGS.reviewQuote.modalMessage}
                shouldShowCrossIcon={true}
                crossIconPress={() => {
                    setIsVisible(false)
                }}
                onRightButtonPress={() => {
                    onCancelBooking(route.params?.flightDetails?.id)
                }}
                leftButtonLoader={false}
                rightButtonLoader={loading}
                onLeftButtonPress={() => {
                    setIsVisible(false)
                }}
                rightButtonText={'Yes'}
                leftButtonText={'No'}
            />
        </>
    )
}

export default FlightDetailsController
