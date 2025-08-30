import { RouteProp, useNavigation, useRoute } from '@react-navigation/native'
import { StackNavigationProp } from '@react-navigation/stack'
import { EVENT, STRINGS } from 'config'
import React, {
    FC,
    useCallback,
    useLayoutEffect,
    useRef,
    useState,
} from 'react'
import { HomeStackParamList } from 'routes/HomeStack'
import HeaderLeftTextWithIcon from 'ui/components/headers/header_left_text_with_icon/HeaderLeftTextWithIcon'
import HeaderTitle from 'ui/components/headers/header_title/HeaderTitle'
import ConfirmItineraryView from './ConfirmItineraryView'
// import LeftArrow from 'assets/images/left.svg'
import LeftArrow from 'ui/components/svgassets/Left'
import { BottomTabNavigationProp } from '@react-navigation/bottom-tabs'
import { useAppDispatch, useAppSelector } from 'hooks/redux'
import GuestUserController from 'ui/screens/auth/guest_user/GuestUserController'
import { RootState } from 'stores/store'
import LoginController from 'ui/screens/auth/login/LoginController'
import SignUpController from 'ui/screens/auth/sign-up/SignUpController'
import { useBookingApis } from 'repo/booking/BookingApis'
import { BookingRequestModel } from 'models/api_requests/BookingRequestModel'
import { TicketDetail } from 'models/api_responses/GetTripsResponseModel'
import { BookingData } from '../Book/oneway/OneWayView'
import SimpleToast from 'react-native-simple-toast'
import EventBus from 'react-native-event-bus'
import ForgotPasswordController from 'ui/screens/auth/forgot_password/ForgotPasswordController'
import { setBookingAlertStatus } from 'stores/generalSlice'
import { EFlightStatus } from 'models/enums/EFlightStatus'
import { formatDate } from 'utils/Util'
import { HomeBottomBarParamList } from 'routes/HomeBottomBar'
import { usePreventDoubleTap } from 'hooks'
import HeaderRightTextWithIcon from 'ui/components/headers/header_right_text_with_icon/HeaderRightTextWithIcon'
// import AssociatesIcon from 'assets/images/manage_associates.svg'
import AssociatesIcon from 'ui/components/svgassets/ManageAssociates'
import ManageAssociates from 'ui/components/organisms/manage_associates/ManageAssociates'
import { MultiSelect } from 'models/MultiSelect'
import { EUserRoleName } from 'models/enums/EUserRoleName'
import dayjs from 'dayjs'
import customParseFormat from 'dayjs/plugin/customParseFormat'
dayjs.extend(customParseFormat)

type props = {}

export type ConfirmItineraryNavigation = StackNavigationProp<
    HomeStackParamList,
    'FrequentFliers'
>

type ConfirmItineraryRouteProp = RouteProp<
    HomeStackParamList,
    'ConfirmItinerary'
>

export type TripsTabNavigation = BottomTabNavigationProp<HomeBottomBarParamList>

const ConfirmItineraryController: FC<props> = ({}) => {
    const navigation = useNavigation<ConfirmItineraryNavigation>()
    const { client } = useAppSelector((state: RootState) => state.general)
    const tripsTabNavigation = useNavigation<TripsTabNavigation>()
    const {
        selectedTripType,
        bookingData,
        selectedAircraft,
        bookingId = undefined,
        legsIds,
        selectedAssociates,
        bookinginforequestModel,
    } = useRoute<ConfirmItineraryRouteProp>()?.params
    const [showGuestUserScreen, setShowGuestUserScreen] = useState(false)
    const { isGuest } = useAppSelector((state: RootState) => state.general)
    const [shouldShowSignUp, setShouldShowSignUp] = useState(false)
    const [shouldShowSignIn, setShouldShowSignIn] = useState(false)
    const [associates, setAssociates] = useState<MultiSelect[] | undefined>(
        selectedAssociates ?? []
    )
    const [showForgotPasswordModal, setShowForgotPasswordModal] =
        useState(false)
    const [isMultiSelectAssociates, setIsMultiSelectAssociates] =
        useState<boolean>(false)
    const { user } = useAppSelector((state: RootState) => state.auth)

    const requestModel = useRef<BookingRequestModel>({})

    const dispatch = useAppDispatch()

    const { request, loading } = useBookingApis().bookFlight

    const { request: bookingSearchLogRequest } =
            useBookingApis().bookingSearchLog

    const handleBookFlightApi = useCallback(async () => {
        if (requestModel.current === undefined) {
            return
        }
        const { hasError, dataBody, errorBody, statusCode } = await request(
            requestModel.current
        )
        bookinginforequestModel.bookingStage = 'stage2'
        bookinginforequestModel.platform = "mobile"
        console.log('Sending API Request:', bookinginforequestModel)

        const response = await bookingSearchLogRequest(bookinginforequestModel)

        if (!hasError || dataBody !== undefined) {
            // tripsTabNavigation.navigate('MyTrips', { screen: 'TakeActions' })
            tripsTabNavigation.navigate("HomeBase", {
                                            screen: "MyTrips",
                                            params: { screen: "TakeActions" }
                                        });

            EventBus.getInstance().fireEvent(EVENT.RESET_BOOKING_DATA)

            EventBus.getInstance().fireEvent(EVENT.REFRESH_BOOKING_LISTING)

            dispatch(setBookingAlertStatus(EFlightStatus.WAITING_FOR_QUOTE))
        } else {
            if (statusCode !== 401) {
                SimpleToast.show(
                    errorBody ?? STRINGS.common.some_thing_bad_happened
                )
            }
        }
    }, [dispatch, request, tripsTabNavigation])

    const { request: updateFlightRequest, loading: updateFlightLoader } =
        useBookingApis().updateFlight

    const updateBooking = useCallback(async () => {
        if (requestModel.current === undefined) {
            return
        }

        requestModel.current.id = bookingId

        const { hasError, dataBody, errorBody, statusCode } =
            await updateFlightRequest(requestModel.current)
        if (!hasError || dataBody !== undefined) {
            // tripsTabNavigation.navigate('MyTrips', { screen: 'TakeActions' })
            tripsTabNavigation.navigate("HomeBase", {
                                            screen: "MyTrips",
                                            params: { screen: "TakeActions" }
                                        });
            EventBus.getInstance().fireEvent(EVENT.RESET_BOOKING_DATA)
            EventBus.getInstance().fireEvent(EVENT.REFRESH_BOOKING_LISTING)
        } else {
            if (statusCode !== 401) {
                SimpleToast.show(
                    errorBody ?? STRINGS.common.some_thing_bad_happened
                )
            }
        }
    }, [bookingId, tripsTabNavigation, updateFlightRequest])

    useLayoutEffect(() => {
        navigation.setOptions({
            headerLeft: () => (
                <HeaderLeftTextWithIcon
                    text={STRINGS.common.back_btn}
                    icon={() =>  <LeftArrow width={12} height={12} />}
                    onPress={() => navigation.goBack()}
                />
            ),
            headerTitle: () => (
                <HeaderTitle
                    text={STRINGS.confirmItinerary.title}
                    shouldTruncate={false}
                />
            ),
            headerRight: () => (
                <HeaderRightTextWithIcon
                    showIcon={true}
                    icon={() => (
                        <AssociatesIcon width="25" height="25" fill="#fff" />
                    )}
                    onPress={() => setIsMultiSelectAssociates(true)}
                />
            ),
        })
    }, [navigation])

    const openMyTripsScreen = usePreventDoubleTap(() => {
        requestModel.current!.legs = parseBookingData('hh:mm A', 'YYYY-MM-DD')

        requestModel.current!.clientId =
            user?.roleName === EUserRoleName.CLIENT
                ? user?.id
                : client?.clientId
        requestModel.current!.aircraftClasses = selectedAircraft?.map(
            (item) => {
                return { value: item.id!, label: item.title }
            }
        )
        requestModel.current!.associateClients = associates
            ?.filter((item) => item.isSelected === true)
            ?.map((item) => {
                return item.id!
            })
        let shouldBookFlight = true
        requestModel.current!.legs.forEach((leg, index) => {
            let departedAirport = bookingData[
                selectedTripType === 1 ? 0 : index
            ].data.places.find(
                (airport) => airport.label === 'Where from?'
            )?.airport
            if (departedAirport) {
                const date = dayjs(leg.takeOffDate).format('YYYY-MM-DD')
                const time = dayjs(leg.takeOffTime!, 'hh:mm A').format(
                    'hh:mm A'
                )
                const selectedTime = dayjs(
                    date + ' ' + time,
                    'YYYY-MM-DD hh:mm A'
                )
                const originIsInBetween =
                    departedAirport.daylightStartDate &&
                    departedAirport.daylightEndDate &&
                    selectedTime.isBetween(
                        dayjs(departedAirport.daylightStartDate),
                        dayjs(departedAirport.daylightEndDate)
                    )

                const originTimezone =
                    originIsInBetween && departedAirport.UTCDaylightOffset
                        ? departedAirport.UTCDaylightOffset
                        : departedAirport.UTCOffset

                if (originTimezone) {
                    selectedTime.utcOffset(parseInt(originTimezone, 10), true)
                }
                if (dayjs().isAfter(selectedTime)) {
                    shouldBookFlight = false
                }
            }
        })

        if (shouldBookFlight) {
            if (isGuest) {
                setShowGuestUserScreen(true)
            } else {
                if (bookingId) {
                    updateBooking()
                } else {
                    handleBookFlightApi()
                }
            }
        } else {
            SimpleToast.show(
                'Outbound time should be greater than current time'
            )
            return
        }
    })

    const parseBookingData = useCallback(
        (timeFormat?: string, dateFormat?: string) => {
            let ticketDetails: TicketDetail[] = []

            if (selectedTripType === 2) {
                bookingData?.forEach((item: BookingData) => {
                    let takeOffDate = dateFormat
                        ? formatDate(
                              item.data.outbound[0].value.split('-')[0].trim(),
                              dateFormat,
                              'MMM DD, YYYY'
                          )
                        : item.data.outbound[0].value.split('-')[0].trim()
                    let takeOffTime = timeFormat
                        ? formatDate(
                              '1/1/1 ' +
                                  item.data.outbound[0].value
                                      .split('-')[1]
                                      .trim(),
                              timeFormat
                          )
                        : item.data.outbound[0].value.split('-')[1].trim()

                    let ticket: TicketDetail = {
                        id:
                            legsIds && legsIds?.find((id) => id === item.id)
                                ? item.id
                                : undefined,
                        originAirportId: item.data.places[0].airport?.id,
                        originName: item.data.places[0].airport?.name,
                        originCode: item.data.places[0].airport?.code,
                        originCountry: item.data.places[0].airport?.country,
                        originState: item.data.places[0].airport?.state,
                        originCity: item.data.places[0].airport?.city,
                        destinationAirportId: item.data.places[1].airport?.id,
                        destinationName: item.data.places[1].airport?.name,
                        destinationCode: item.data.places[1].airport?.code,
                        destinationCountry:
                            item.data.places[1].airport?.country,
                        destinationState: item.data.places[1].airport?.state,
                        destinationCity: item.data.places[1].airport?.city,
                        noOfPassengers: item.data.passengers,
                        takeOffTime: takeOffTime,
                        takeOffDate: takeOffDate,
                        landingTime: '',
                        landingDate: takeOffDate,
                        outboundDate: takeOffDate,
                        outboundTime: takeOffTime,
                    }

                    ticketDetails.push(ticket)
                })
            } else {
                const item = bookingData[0]

                let takeOffDate = dateFormat
                    ? formatDate(
                          item.data.outbound[0].value.split('-')[0].trim(),
                          dateFormat,
                          'MMM DD, YYYY'
                      )
                    : item.data.outbound[0].value.split('-')[0].trim()
                let takeOffTime = timeFormat
                    ? formatDate(
                          '1/1/1 ' +
                              item.data.outbound[0].value.split('-')[1].trim(),
                          timeFormat
                      )
                    : item.data.outbound[0].value.split('-')[1].trim()

                let ticket: TicketDetail = {
                    id:
                        legsIds && legsIds?.find((id) => id === item.id)
                            ? item.id
                            : undefined,
                    originAirportId: item.data.places[0].airport?.id,
                    originName: item.data.places[0].airport?.name,
                    originCode: item.data.places[0].airport?.code,
                    originCountry: item.data.places[0].airport?.country,
                    originState: item.data.places[0].airport?.state,
                    originCity: item.data.places[0].airport?.city,
                    destinationAirportId: item.data.places[1].airport?.id,
                    destinationName: item.data.places[1].airport?.name,
                    destinationCode: item.data.places[1].airport?.code,
                    destinationCountry: item.data.places[1].airport?.country,
                    destinationState: item.data.places[1].airport?.state,
                    destinationCity: item.data.places[1].airport?.city,
                    noOfPassengers: item.data.passengers,
                    takeOffTime: takeOffTime,
                    takeOffDate: takeOffDate,
                    landingTime: '',
                    landingDate: takeOffDate,
                    outboundDate: takeOffDate,
                    outboundTime: takeOffTime,
                }

                ticketDetails.push(ticket)

                if (selectedTripType === 1) {
                    let takeOffDate = dateFormat
                        ? formatDate(
                              item.data.outbound[0].return_value
                                  .split('-')[0]
                                  .trim(),
                              dateFormat,
                              'MMM DD, YYYY'
                          )
                        : item.data.outbound[0].return_value
                              .split('-')[0]
                              .trim()
                    let takeOffTime = timeFormat
                        ? formatDate(
                              '1/1/1 ' +
                                  item.data.outbound[0].return_value
                                      .split('-')[1]
                                      .trim(),
                              timeFormat
                          )
                        : item.data.outbound[0].return_value
                              .split('-')[1]
                              .trim()

                    let ticket: TicketDetail = {
                        id:
                            legsIds && legsIds?.find((id) => id === item.id)
                                ? item.id
                                : undefined,
                        originAirportId: item.data.places[1].airport?.id,
                        originName: item.data.places[1].airport?.name,
                        originCode: item.data.places[1].airport?.code,
                        originCountry: item.data.places[1].airport?.country,
                        originState: item.data.places[1].airport?.state,
                        originCity: item.data.places[1].airport?.city,
                        destinationAirportId: item.data.places[0].airport?.id,
                        destinationName: item.data.places[0].airport?.name,
                        destinationCode: item.data.places[0].airport?.code,
                        destinationCountry:
                            item.data.places[0].airport?.country,
                        destinationState: item.data.places[0].airport?.state,
                        destinationCity: item.data.places[0].airport?.city,
                        noOfPassengers: item.data.passengers,
                        takeOffTime: takeOffTime,
                        takeOffDate: takeOffDate,
                        landingTime: '',
                        landingDate: takeOffDate,
                        outboundDate: takeOffDate,
                        outboundTime: takeOffTime,
                    }

                    ticketDetails.push(ticket)
                }
            }

            return ticketDetails
        },
        [selectedTripType, bookingData, legsIds]
    )

    let ticketDetails: TicketDetail[] = parseBookingData(
        'HH:mm:ss',
        'YYYY-MM-DD'
    )

    return (
        <>
            <ConfirmItineraryView
                onPress={openMyTripsScreen}
                ticketDetails={ticketDetails}
                isLoading={loading || updateFlightLoader}
                bookingId={bookingId}
            />

            {showGuestUserScreen && (
                <GuestUserController
                    onModalClose={(screenName?: string) => {
                        setShowGuestUserScreen(false)
                        if (screenName === 'signUp') {
                            setShouldShowSignUp(true)
                        } else if (screenName === 'signIn') {
                            setShouldShowSignIn(true)
                        }
                    }}
                    showModal={showGuestUserScreen}
                />
            )}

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
            {isMultiSelectAssociates && (
                <ManageAssociates
                    isMultiSelectAssociates={isMultiSelectAssociates}
                    setIsMultiSelectAssociates={setIsMultiSelectAssociates}
                    associates={associates}
                    setAssociates={setAssociates}
                    isModify={false}
                    bookingId={bookingId}
                />
            )}
        </>
    )
}

export default ConfirmItineraryController
