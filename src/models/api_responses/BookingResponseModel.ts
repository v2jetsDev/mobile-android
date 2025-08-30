import { ApiSuccessResponseModel } from './ApiSuccessResponseModel'

export type BookingResponseModel = ApiSuccessResponseModel<BookingResponse>

export interface BookingResponse {
    message: string
    data: BookingCreated
}

export interface BookingCreated {
    contractId: null
    status: string
    aircraftId: null
    aircraftName: null
    subTotal: null
    total: null
    taxPercentage: null
    segmentFeeTax: null
    charterPrice: null
    paymentMethod: null
    paymentStatus: string
    id: number
    clientId: number
    clientFirstName: string
    clientLastName: string
    brokerId: null
    brokerFirstName: null
    brokerLastName: null
    updatedAt: Date
    createdAt: Date
}
