import { RouteProp, useNavigation, useRoute } from '@react-navigation/native'
import { StackNavigationProp } from '@react-navigation/stack'
import { EVENT, STRINGS } from 'config'
import React, { useCallback, useEffect, useLayoutEffect, useState } from 'react'
import { HomeStackParamList } from 'routes/HomeStack'
import HeaderLeftTextWithIcon from 'ui/components/headers/header_left_text_with_icon/HeaderLeftTextWithIcon'
import HeaderTitle from 'ui/components/headers/header_title/HeaderTitle'
// import LeftArrow from 'assets/images/left.svg'
import LeftArrow from 'ui/components/svgassets/Left'
import { HomeBottomBarParamList } from 'routes/HomeBottomBar'
import { BottomTabNavigationProp } from '@react-navigation/bottom-tabs'
import { usePreventDoubleTap } from 'hooks'
import { FlightDetails } from 'models/api_responses/GetTripsResponseModel'
import SimpleToast from 'react-native-simple-toast'
import { useBookingApis } from 'repo/booking/BookingApis'
import AdditionalQuoteView from './AdditionalQuoteView'
import EventBus from 'react-native-event-bus'
import { useAppSelector } from 'hooks/redux'
import { RootState } from 'stores/store'

export type QuotationNavigation = StackNavigationProp<
    HomeStackParamList,
    'Home'
>

type QuotationRouteProp = RouteProp<HomeStackParamList, 'AdditionalQuote'>

export type BottomBarNavigation =
    BottomTabNavigationProp<HomeBottomBarParamList>
const AdditionalQuoteController = () => {
    const navigation = useNavigation<QuotationNavigation>()
    const bottomBarNavigation = useNavigation<BottomBarNavigation>()

    const { params } = useRoute<QuotationRouteProp>()

    const [booking, setBooking] = useState<FlightDetails | undefined>()

    const { request: getBookingRequest, loading } = useBookingApis().getBooking

    const { request: approveAdditionalQuote } =
        useBookingApis().approveAdditionalQuote

    const [cancelLoader, setCancelLoader] = useState(false)
    const { client } = useAppSelector((state: RootState) => state.general)
    const [approveLoader, setApproveLoader] = useState(false)

    const getBooking = useCallback(async () => {
        const { hasError, dataBody, errorBody, statusCode } =
            await getBookingRequest({
                id: params.bookingId,
                clientId: client?.clientId ?? undefined,
            })
        if (!hasError || dataBody !== undefined) {
            dataBody?.data.bookingFlight?.map((flight) => {
                if (flight.id === params.flightId) {
                    if (
                        flight.clientNotes?.status ===
                            'additional-quote-received' ||
                        flight.clientNotes?.status === 'pending'
                    ) {
                        setBooking(dataBody?.data)
                    } else {
                        if (flight.clientNotes?.status !== 'cancelled') {
                            SimpleToast.show(
                                'Additional quotes already approved.'
                            )
                        } else {
                            SimpleToast.show(
                                'Additional quotes has been cancelled.'
                            )
                        }
                        navigation.goBack()
                    }
                }
            })
        } else {
            if (statusCode !== 401) {
                SimpleToast.show(
                    errorBody ?? STRINGS.common.some_thing_bad_happened
                )
            }
        }
    }, [
        client,
        getBookingRequest,
        navigation,
        params.bookingId,
        params.flightId,
    ])

    useEffect(() => {
        getBooking()
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [])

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
                    text={STRINGS.MyTrips.quotation.title}
                    shouldTruncate={false}
                />
            ),
        })
    }, [navigation])

    const updateQuote = useCallback(
        async (action: 'approved' | 'cancelled') => {
            if (action === 'approved') {
                setApproveLoader(true)
            } else {
                setCancelLoader(true)
            }

            const { hasError, dataBody, errorBody, statusCode } =
                await approveAdditionalQuote({
                    flightId: params.flightId,
                    action: action,
                    clientId: client?.clientId,
                })

            setApproveLoader(false)
            setCancelLoader(false)
            if (!hasError || dataBody !== undefined) {
                // bottomBarNavigation.navigate('MyTrips', {
                //     screen: 'UpComingTrips',
                // })
                bottomBarNavigation.navigate("HomeBase", {
                                            screen: "MyTrips",
                                            params: { screen: "TakeActions" }
                                        });

                EventBus.getInstance().fireEvent(EVENT.REFRESH_BOOKING_LISTING)
            } else {
                if (statusCode !== 401) {
                    SimpleToast.show(
                        errorBody ?? STRINGS.common.some_thing_bad_happened
                    )
                }
            }
        },
        [approveAdditionalQuote, bottomBarNavigation, client, params.flightId]
    )

    const approveQuote = usePreventDoubleTap(async () => {
        updateQuote('approved')
    })

    const onCancel = usePreventDoubleTap(() => {
        updateQuote('cancelled')
    })

    return (
        <AdditionalQuoteView
            booking={booking}
            loading={loading}
            flightId={params.flightId}
            onSubmit={approveQuote}
            onCancel={onCancel}
            approveQuoteLoader={approveLoader}
            cancelLoader={cancelLoader}
        />
    )
}
export default AdditionalQuoteController
