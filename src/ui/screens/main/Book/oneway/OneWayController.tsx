import { RouteProp, useNavigation, useRoute } from '@react-navigation/native'
import { StackNavigationProp } from '@react-navigation/stack'
import { EVENT } from 'config'
import { AircraftType } from 'models/api_responses/GetAircraftTypeResponseModel'
import React, { FC, useCallback, useEffect, useState } from 'react'
import { HomeBottomBarParamList } from 'routes/HomeBottomBar'
import { HomeStackParamList } from 'routes/HomeStack'
import OneWayView, { BookingData } from 'ui/screens/main/Book/oneway/OneWayView'
import EventBus from 'react-native-event-bus'
import { useAircraftApis } from 'repo/aircraft/AircraftApis'
import { usePaginatedApi } from 'hooks/usePaginatedApi'
import { useAssociates } from 'hooks/useAssociates'
import { MultiSelect } from 'models/MultiSelect'
import { useAppSelector } from 'hooks/redux'
import { RootState } from 'stores/store'
import { useBookingApis } from 'repo/booking/BookingApis'
import { BookingRequestModel } from 'models/api_requests/BookingRequestModel'
import { BookingInformationRequestModel } from 'models/api_requests/BookingInformationRequestModel'
import { TicketDetail } from 'models/api_responses/GetTripsResponseModel'
import { formatDate } from 'utils/Util'
import SimpleToast from 'react-native-simple-toast'

type prop = {}
type HomeNavigationProp = StackNavigationProp<HomeStackParamList, 'Home'>
type HomeRouteProp = RouteProp<HomeBottomBarParamList, 'Book'>

const OneWayController: FC<prop> = ({}) => {
    const navigation = useNavigation<HomeNavigationProp>()
    const params = useRoute<HomeRouteProp>()?.params
    const [selectedTripType, setSelectedTripType] = useState<string>(
        params?.selectedTripType || 0
    )
    const [aircraftTypes, setAircraftTypes] = useState<AircraftType[]>()
    const { user } = useAppSelector((state: RootState) => state.auth)
    const { client } = useAppSelector((state: RootState) => state.general)
    const { request: getAssociates, associatesList } = useAssociates({
        accountType: 'associate-client',
        clientId: client?.clientId,
    })
    const {
        request: getAircraftClasses,
        isLoading,
        errorMessage,
    } = useAircraftApis().getAircraftClasses(
        usePaginatedApi,
        setAircraftTypes,
        undefined,
        {
            paginate: false,
        }
    )

    //return selected associate
    const filterdAssociate = useCallback(
        (items: MultiSelect[]) => {
            let itemContainer: MultiSelect[] = []
            associatesList?.map((_item) => {
                let itemToFind = items.find(
                    (singleAssociate) => singleAssociate.id === _item.id
                )
                let item: MultiSelect = {
                    id: _item.id ?? 0,
                    title: _item.title ?? '',
                    isSelected: itemToFind ? true : false,
                }
                itemContainer.push(item)
            })
            return itemContainer
        },
        [associatesList]
    )

    const { request: bookingSearchLogRequest, loading } =
        useBookingApis().bookingSearchLog

    const openConfirmItineraryScreen = async (
        bookingData: BookingData[],
        selectedAircraft: MultiSelect[],
        selectedAssociates: MultiSelect[]
    ) => {
        try {
            // Step 1: Parse bookingData into legs using your parseBookingData function
            const parsedLegs = parseBookingData(bookingData, selectedTripType)

            // Step 2: Create the request models
            const bookinginforequestModel: BookingInformationRequestModel = {
                id: params?.bookingId,
                clientId: user?.id,
                bookingStage: "stage1",
                platform: "mobile",
                tripType: selectedTripType,
                legs: parsedLegs, // Parsed legs are now passed here
                aircraftClasses: selectedAircraft.map((a) => ({
                    value: a.id,
                    label: a.title,
                })),
                associateClients: filterdAssociate(selectedAssociates).map(
                    (a) => a.id as number
                ),
            }

            console.log('Sending API Request:', bookinginforequestModel)

            const response = await bookingSearchLogRequest(bookinginforequestModel)

            // Navigating to ConfirmItinerary
            navigation.push('ConfirmItinerary', {
                selectedTripType,
                bookingData,
                selectedAircraft,
                bookingId: params?.bookingId,
                legsIds: params?.legsIds,
                selectedAssociates: filterdAssociate(selectedAssociates),
                bookinginforequestModel,
            })
        } catch (error) {
            console.error('API Error:', error)
        }
    }

    const parseBookingData = useCallback(
        (
            bookingData,
            selectedTripType,
            timeFormat?: string,
            dateFormat?: string
        ) => {
            let ticketDetails: TicketDetail[] = []

            const formatTakeOffTime = (time: string) =>
                timeFormat
                    ? formatDate(`1/1/1 ${time.trim()}`, timeFormat)
                    : time.trim()

            const formatTakeOffDate = (date: string) =>
                dateFormat
                    ? formatDate(date.trim(), dateFormat, 'MMM DD, YYYY')
                    : date.trim()

            const createTicket = (
                item: BookingData,
                originIndex: number,
                destinationIndex: number,
                dateValue: string,
                timeValue: string
            ): TicketDetail => ({
                id: params?.legsIds && params?.legsIds.find((id) => id === item.id)
                    ? item.id
                    : undefined,
                originAirportId: item.data.places[originIndex].airport?.id,
                originName: item.data.places[originIndex].airport?.name,
                originCode: item.data.places[originIndex].airport?.code,
                originCountry: item.data.places[originIndex].airport?.country,
                originState: item.data.places[originIndex].airport?.state,
                originCity: item.data.places[originIndex].airport?.city,
                destinationAirportId: item.data.places[destinationIndex].airport?.id,
                destinationName: item.data.places[destinationIndex].airport?.name,
                destinationCode: item.data.places[destinationIndex].airport?.code,
                destinationCountry: item.data.places[destinationIndex].airport?.country,
                destinationState: item.data.places[destinationIndex].airport?.state,
                destinationCity: item.data.places[destinationIndex].airport?.city,
                noOfPassengers: item.data.passengers,
                takeOffTime: formatTakeOffTime(timeValue),
                takeOffDate: formatTakeOffDate(dateValue),
                landingTime: '',
                landingDate: formatTakeOffDate(dateValue),
                outboundDate: formatTakeOffDate(dateValue),
                outboundTime: formatTakeOffTime(timeValue),
                bookingFlight: {
                    clientFirstName: '',
                    clientLastName: '',
                    brokerFirstName: '',
                    brokerLastName: '',
                    aircraftName: '',
                    aircraftClassName: '',
                    status: '',
                    updatedAt: ''
                },
                aircraftId: 0,
                aircraftName: '',
                aircraft: {
                    photoURLs: undefined
                }
            })

            if (selectedTripType === 2) {
                bookingData?.forEach((item: BookingData) => {
                    const [dateValue, timeValue] =
                        item.data.outbound[0].value.split('-')
                    ticketDetails.push(
                        createTicket(item, 0, 1, dateValue, timeValue)
                    )
                })
            } else {
                const item = bookingData[0]

                const [dateValue, timeValue] =
                    item.data.outbound[0].value.split('-')
                ticketDetails.push(
                    createTicket(item, 0, 1, dateValue, timeValue)
                )

                if (selectedTripType === 1) {
                    const [returnDateValue, returnTimeValue] =
                        item.data.outbound[0].return_value.split('-')
                    ticketDetails.push(
                        createTicket(
                            item,
                            1,
                            0,
                            returnDateValue,
                            returnTimeValue
                        )
                    )
                }
            }

            return ticketDetails
        },
        []
    )

    const resetBooking = useCallback(() => {
        navigation.setParams({ bookingId: null, legs: undefined })
    }, [navigation])

    useEffect(() => {
        EventBus.getInstance().addListener(
            EVENT.RESET_BOOKING_DATA,
            resetBooking
        )

        return () => EventBus.getInstance().removeListener(resetBooking)
    }, [resetBooking])

    const onBackPressed = () => {
        navigation.navigate('ReviewQuote', {
            booking: params.booking,
            selectedIndex: params.selectedIndex ?? 0,
        })
    }

    useEffect(() => {
        getAircraftClasses()
        getAssociates()
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [])
    return (
        <OneWayView
            onPress={openConfirmItineraryScreen}
            preFilledData={params?.legs}
            bookingId={params?.bookingId}
            aircraftClass={params?.aircraftClasses}
            onBackPressed={onBackPressed}
            shouldShowBackButton={
                (params &&
                    params.booking &&
                    params.booking?.aircraftOptions !== undefined) ??
                false
            }
            aircraftTypes={aircraftTypes}
            isLoading={isLoading}
            errorMessage={errorMessage}
            isOpenFromHome={params?.isOpenFromHome ?? false}
            associateModify={params?.selectedAssociates ? true : false}
            associatesList={
                params?.selectedAssociates
                    ? filterdAssociate(params?.selectedAssociates)
                    : associatesList ?? []
            }
            selectedTripType={selectedTripType}
            setSelectedTripType={setSelectedTripType}
        />
    )
}

export default OneWayController
