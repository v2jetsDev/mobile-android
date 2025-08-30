import { STRINGS } from 'config'
import { CateringDetail } from 'models/api_requests/BookingAdditionalRequestModel'
import { EFlightStatus } from 'models/enums/EFlightStatus'
import { Flier } from './GetFliersResponseModel'
import { ListApiSuccessResponseModel } from './ListApiSuccessResponseModel'

export type GetTripsResponseModel = ListApiSuccessResponseModel<FlightDetails>
export type FlightDetails = {
    id: number
    clientId?: number
    clientFirstName?: string
    clientLastName?: string
    bookingId?: number
    brokerFirstName: null
    brokerLastName: null
    aircraftClassId?: number
    aircraftClassName?: string
    userId?: number
    contractId?: number
    aircraftId: number
    bookingOption: string
    aircraftOptions?: AircraftOption[]
    brokerId?: number | null
    status?: EFlightStatus
    aircraftName?: string
    bookingFlight?: TicketDetail[]
    bookingSubscriber?: Subcriber[]
    bookingLineItems?: LineItem[]
    bookingAircraft?: BookingAircraft
    additionalNotes?: string
    groundTransportation?: string
    flightQuote?: FlightQuote
    paymentMethod?: PaymentMethod
    paymentStatus?: string
    contract?: string
    subTotal?: number
    total?: number
    taxPercentage?: number
    segmentFeeTax?: number
    charterPrice?: number
    signingId?: number
    quoteApprovedAt: string
    contractSignedAt?: string
    insuranceId?: number
    insuranceTemplate?: string
    insuranceFee?: number
    showInsuranceDisclaimer?: boolean
    applyInsurance?: boolean
    insuranceDisclaimer?: string
    isArchived?: boolean
    isTermAndConditionRequired?: boolean
    termsAndConditions?: string
    notifyClientType: string
    companyName?: string
    aircraftClasses?: AircraftClass[]
    bookingUser?: BookingUser
    createdAt?: string
    updatedAt?: string
    signatureURL?: string
    initialsURL?: string
    bookingInvoice?: string
    expireAt?: Date
    isCreditCardRequired?: boolean
    associatedClients?: AssociatedClients[]
}
export interface AircraftClass {
    label: string
    value: number
}

export type BookingAircraft = {
    id?: string
    name?: string
    aircraftClassName?: string
    photoURLs?: AirCraftImages[]
}

export interface AircraftOption {
    total: number
    lineItems: LineItem[]
    aircraftId: number
    aircraftName: string
    aircraftClassName?: string
    aircraftOperatorPrice: string
    photoURLs?: AirCraftImages[]
    aircraftNotes?: string
    aircraftPassengerCapacity?: string
}

export interface AirCraftImages {
    original: Image
    thumbnail: Image
}

export interface LineItem {
    name: string
    type: string
    amount?: string
    percentage?: number
    bookingId?: number
    flightId?: number
    isAdditionalQuote?: boolean
    noOfPassengers?: number
}

export interface Image {
    fileURL: string
    originalName: string
}

export type TicketDetail = {
    id?: number
    originFBOId?: number
    order?: number
    originFBOName?: string
    originFBOMapLink?: string
    destinationFBOMapLink?: string
    originAirportId?: number
    originName?: string
    originCode?: string
    originCountry?: string
    originState?: string
    originCity?: string
    originFBOZipCode?: string
    destinationFBOZipCode?: string
    destinationFBOId?: number
    destinationFBOName?: string
    destinationAirportId?: number
    destinationName?: string
    destinationCode?: string
    destinationCountry?: string
    destinationState?: string
    destinationCity?: string
    flightTrackingCode?: string
    originFBOCoordinates?: string
    bookingFlight: Client
    tailNumber?: string
    flightPassengers?: Flier[]
    aircraftId: number
    aircraftName: string
    aircraft: {
        photoURLs?: AirCraftImages[]
    }
    noOfPassengers?: number
    takeOffTime?: string
    takeOffDate?: string
    takeOffTimeTBD?: boolean
    landingTime?: string
    landingDate?: string
    status?: string
    isArchived?: boolean
    createdAt?: string
    updatedAt?: string
    originCoordinates?: number[]
    destinationCoordinates?: number[]
    clientNotes?: ClientNotes
    originUTCDaylightOffset?: number
    originUTCOffset?: number
    destinationUTCDaylightOffset?: number
    destinationUTCOffset?: number
    destinationDaylightStartDate?: number
    destinationDaylightEndDate?: number
    originDaylightStartDate?: number
    originDaylightEndDate?: number
    originFBOPhoneNumberTollFree?: string
    destinationFBOPhoneNumberTollFree?: string
    originFBOAddress?: string
    destinationFBOAddress?: string
    //for booking post api
    outboundDate?: string
    outboundTime?: string
    duration?: number
    originFBOPhoneNumberMain?: string
    destinationFBOPhoneNumberMain?: string
    flightSubscribers?: Subcriber[]
    isSelected?: boolean
}

export type Subcriber = {
    id: number
    flightId: number
    bookingId: number
    clientId: number
    clientFirstName: string
    clientLastName: string
    clientEmail: string
    createdAt: string
    updatedAt: string
}

export type Client = {
    clientFirstName: string
    clientLastName: string
    brokerFirstName: string
    brokerLastName: string
    aircraftName: string
    aircraftClassName: string
    status: string
    updatedAt: string
}
export type FlightQuote = {
    charterPrice: string
    segmentFeeTax: string
    FET: string
    subTotal: string
    total: string
}

export type PaymentMethod = {
    method: string
    paymentReceivedAt: string
    status: string
    transactionId: string
}

export type StoredFile = {
    name: string
    url: string
}

export interface ClientNotes {
    status?: 'approved' | 'pending' | 'additional-quote-received' | 'cancelled'
    lastUpdatedAt?: string
    additionalNotes?: string
    cateringDetails?: CateringDetail[]
    groundTransportation?: string[]
}

export interface BookingUser {
    id: number
    firstName: string
    lastName: string
    email: string
    mobileNumber: string
    address: string
    brokerId: null
    brokerFirstName: null
    brokerLastName: null
    activatedAt: Date
}

export type AssociatedClients = {
    bookingId: number
    createdAt: string
    firstName: string
    id: number
    lastName: string
    userId: number
}
export const isAdditionalRequestPending = (
    booking: FlightDetails
): EFlightStatus => {
    let statusArray: (string | undefined)[] | undefined =
        booking.bookingFlight?.map((item) => item.clientNotes?.status)

    if (statusArray && statusArray.find((status) => status === 'pending')) {
        return EFlightStatus.SUBMIT_ADDITIONAL_REQUEST
    }

    return booking.status ?? EFlightStatus.WAITING_FOR_QUOTE
}

export const getFlightStatus = (flightData: FlightDetails) => {
    if (flightData?.expireAt) {
        return STRINGS.MyTrips.upcomingTrips.expired
    } else if (flightData?.status === EFlightStatus.QUOTATION_RECEIVED) {
        return STRINGS.MyTrips.upcomingTrips.quotes_received
    } else if (flightData?.status === EFlightStatus.ON_TIME) {
        return STRINGS.MyTrips.upcomingTrips.onTime
    } else if (flightData?.status === EFlightStatus.WAITING_FOR_QUOTE) {
        return STRINGS.MyTrips.upcomingTrips.waiting_quote
    } else if (flightData?.status === EFlightStatus.COMPLETED) {
        return STRINGS.MyTrips.upcomingTrips.completed
    } else if (flightData?.status === EFlightStatus.WAITING_FOR_CONTRACT) {
        return STRINGS.MyTrips.upcomingTrips.waiting_contract
    } else if (flightData?.status === EFlightStatus.READY_TO_BOOK) {
        return STRINGS.MyTrips.upcomingTrips.ready_to_book
    } else if (flightData?.status === EFlightStatus.CONTRACT_SIGNED) {
        return STRINGS.MyTrips.upcomingTrips.awaiting_confirmation.toUpperCase()
    } else if (
        flightData?.status === EFlightStatus.SUBMIT_ADDITIONAL_REQUEST ||
        flightData?.status === EFlightStatus.APPROVE
    ) {
        return STRINGS.MyTrips.upcomingTrips.onTime
    } else if (
        flightData.status === EFlightStatus.CANCELLATION_REQUEST &&
        !flightData.isArchived
    ) {
        return STRINGS.MyTrips.upcomingTrips.cancel
    } else if (flightData.status === EFlightStatus.PAYMENT_RECEIVED) {
        return STRINGS.MyTrips.upcomingTrips.awaiting_confirmation.toUpperCase()
    } else if (
        flightData.status === EFlightStatus.CANCELLATION_REQUEST &&
        flightData.isArchived
    ) {
        return STRINGS.MyTrips.upcomingTrips.cancelled
    }
}
export const shouldShowPayment = (flightData: FlightDetails) => {
    if (
        flightData?.status === EFlightStatus.COMPLETED ||
        (flightData?.status === EFlightStatus.CANCELLATION_REQUEST &&
            flightData?.isArchived)
    ) {
        return false
    }
    return true
}
