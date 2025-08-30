import { createSlice, PayloadAction } from '@reduxjs/toolkit'
import {
    FlightDetails,
    StoredFile,
} from 'models/api_responses/GetTripsResponseModel'
import { GetConfigurationResponseModel } from 'models/api_responses/GetConfigurationResponseModel'
import { BookingData } from 'ui/screens/main/Book/oneway/OneWayView'
import { EFlightStatus } from 'models/enums/EFlightStatus'
import { Associate } from 'models/api_responses/GetAssociatesResponseModel'

export type EventName = {
    POP_UP_OPEN: Boolean
}

type AtLeastOne<T, U = { [K in keyof T]: Pick<T, K> }> = Partial<T> & U[keyof U]

export type RefreshingEventType = AtLeastOne<EventName>

export interface GeneralState {
    requestFlight: FlightDetails[] | []
    isGuest: boolean
    booking: BookingData[]
    configuration: GetConfigurationResponseModel | undefined
    sliderImages: StoredFile[] | undefined
    dynamicLink: string | undefined
    bookingAlertStatus: EFlightStatus | undefined
    showTripsModalonHome: boolean
    showTripModalFromOther: boolean
    brokerId: number | undefined
    client: Associate | undefined
    scopes: string[] | undefined
}

const initialState: GeneralState = {
    requestFlight: [],
    isGuest: false,
    booking: [],
    configuration: undefined,
    sliderImages: undefined,
    dynamicLink: undefined,
    bookingAlertStatus: EFlightStatus.WAITING_FOR_QUOTE,
    showTripsModalonHome: true,
    showTripModalFromOther: false,
    brokerId: undefined,
    client: undefined,
    scopes: undefined,
}

export const generalSlice = createSlice({
    name: 'general',
    initialState,
    reducers: {
        updateFlightData: (
            state,
            { payload }: PayloadAction<FlightDetails>
        ) => {
            state.requestFlight = [payload]
        },
        setGuest: (state, { payload }: PayloadAction<boolean>) => {
            state.isGuest = payload
        },
        setBooking: (state, { payload }: PayloadAction<BookingData[]>) => {
            state.booking = [...payload]
        },
        setConfiguration: (
            state,
            { payload }: PayloadAction<GetConfigurationResponseModel>
        ) => {
            state.configuration = payload
        },
        setSliderImages: (state, { payload }: PayloadAction<StoredFile[]>) => {
            state.sliderImages = [...payload]
        },
        setDynamicLink: (
            state,
            { payload }: PayloadAction<string | undefined>
        ) => {
            state.dynamicLink = payload
        },
        setBookingAlertStatus: (
            state,
            { payload }: PayloadAction<EFlightStatus | undefined>
        ) => {
            state.bookingAlertStatus = payload
        },
        setShowTripsModalonHome: (
            state,
            { payload }: PayloadAction<boolean>
        ) => {
            state.showTripsModalonHome = payload
        },
        setShowTripModalFromOther: (
            state,
            { payload }: PayloadAction<boolean>
        ) => {
            state.showTripModalFromOther = payload
        },
        setBrokerId: (
            state,
            { payload }: PayloadAction<number | undefined>
        ) => {
            state.brokerId = payload
        },
        setClient: (
            state,
            { payload }: PayloadAction<Associate | undefined>
        ) => {
            state.client = payload
        },
        setScopes: (
            state,
            { payload }: PayloadAction<string[] | undefined>
        ) => {
            state.scopes = payload
        },
    },
})

// Action creators are generated for each case reducer function
export const {
    updateFlightData,
    setGuest,
    setBooking,
    setConfiguration,
    setSliderImages,
    setDynamicLink,
    setBookingAlertStatus,
    setShowTripsModalonHome,
    setShowTripModalFromOther,
    setBrokerId,
    setClient,
    setScopes,
} = generalSlice.actions

export default generalSlice.reducer
