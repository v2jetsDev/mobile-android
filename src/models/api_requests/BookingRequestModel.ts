import { TicketDetail } from 'models/api_responses/GetTripsResponseModel'

export interface BookingRequestModel {
    legs?: TicketDetail[]
    clientId?: number
    aircraftClasses?: { value: number; label: string | undefined }[]
    id?: number
    associateClients?: number[] | undefined
}

export interface Leg {
    originAirportId: number
    destinationAirportId: number
    outboundDate: Date
    outboundTime: string
    noOfPassengers: number
}
