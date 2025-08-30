import React, { useEffect, useLayoutEffect, useRef, useState } from 'react'
import AddExistingTripView from './AddExistingTripView'
// import LeftArrow from 'assets/images/left.svg'
import LeftArrow from 'ui/components/svgassets/Left'
import HeaderLeftTextWithIcon from 'ui/components/headers/header_left_text_with_icon/HeaderLeftTextWithIcon'
import { EVENT, STRINGS } from 'config'
import { StackNavigationProp } from '@react-navigation/stack'
import { HomeStackParamList } from 'routes/HomeStack'
import { useNavigation } from '@react-navigation/native'
import { AssociatesNavigation } from '../ManageAssociates/ManageAssociatesController'
import HeaderTitle from 'ui/components/headers/header_title/HeaderTitle'
import { GetTripsRequestModel } from 'models/api_requests/GetTripsRequestModel'
import { useFlightApis } from 'repo/flight/FlightApis'
import { usePreventDoubleTap } from 'hooks'
import SimpleToast from 'react-native-simple-toast'
import { TicketDetail } from 'models/api_responses/GetTripsResponseModel'
import EventBus from 'react-native-event-bus'

export type ExistingTripNavigation = StackNavigationProp<
    HomeStackParamList,
    'Home'
>
const AddExistingTripController = () => {
    const { request: fetchLegsRequest, loading } =
        useFlightApis().listToSubscribe
    const { request: subscribeRequest, loading: subcribeLoading } =
        useFlightApis().subscribeMe
    const navigation = useNavigation<AssociatesNavigation>()
    const [showLegs, setShowLegs] = useState(false)
    const requestModel = useRef<GetTripsRequestModel>()
    const [legs, setLegs] = useState<TicketDetail[]>([])
    useEffect(() => {
        legs.map((leg) => {
            if (leg.flightSubscribers?.length! > 0) {
                leg.flightSubscribers?.map((item) => {
                    if (item.flightId === leg.id) {
                        leg.isSelected = true
                    } else {
                        leg.isSelected = false
                    }
                })
            }
        })
        setLegs(legs)
    }, [legs])
    useLayoutEffect(() => {
        navigation.setOptions({
            headerLeft: () => (
                <HeaderLeftTextWithIcon
                    text={STRINGS.common.back_btn}
                    icon={() => <LeftArrow width={12} height={12} />}
                    onPress={() => navigation.goBack()}
                />
            ),
            headerTitle: () => (
                <HeaderTitle
                    text={STRINGS.AddExistingTrip.title}
                    shouldTruncate={false}
                />
            ),
        })
    }, [navigation])

    const fetchLegs = usePreventDoubleTap(async () => {
        const { hasError, dataBody, errorBody, statusCode } =
            await fetchLegsRequest(requestModel.current!)
        if (!hasError && dataBody !== undefined) {
            if (dataBody.data.length > 0) {
                setShowLegs(true)
                setLegs(dataBody.data)
            } else {
                SimpleToast.show(STRINGS.AddExistingTrip.flight_doesnt_exit)
            }
        } else {
            if (statusCode !== 401) {
                SimpleToast.show(
                    errorBody ?? STRINGS.common.some_thing_bad_happened
                )
            }
        }
    })

    const onSubscribe = usePreventDoubleTap(
        async (selectedIds: (string | undefined)[]) => {
            const preSelectedIds = legs
                .filter((item) => item.isSelected)
                .map((item) => item.id?.toString())
            const { hasError, dataBody, errorBody, statusCode } =
                await subscribeRequest({
                    bookingId: requestModel.current?.bookingId,
                    flightIds: preSelectedIds ? preSelectedIds : selectedIds,
                })
            if (!hasError && dataBody !== undefined) {
                EventBus.getInstance().fireEvent(EVENT.REFRESH_BOOKING_LISTING)
                navigation.goBack()
                SimpleToast.show(dataBody.message)
            } else {
                if (statusCode !== 401) {
                    SimpleToast.show(
                        errorBody ?? STRINGS.common.some_thing_bad_happened
                    )
                }
            }
        }
    )

    return (
        <AddExistingTripView
            onFetchLegs={(values) => {
                requestModel.current = values
                fetchLegs()
            }}
            shouldShowProgressBar={loading || subcribeLoading}
            legs={legs}
            showLegs={showLegs}
            onSubscribe={onSubscribe}
        />
    )
}
export default AddExistingTripController
