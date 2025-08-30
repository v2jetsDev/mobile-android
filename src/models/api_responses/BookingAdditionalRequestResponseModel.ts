import { CateringDetail } from 'models/api_requests/BookingAdditionalRequestModel'
import { ApiSuccessResponseModel } from './ApiSuccessResponseModel'

export type BookingAdditionalRequestResponseModel =
    ApiSuccessResponseModel<ClientNotes>

export interface ClientNotes {
    clientNotes: AdditionalNotes
}

export interface AdditionalNotes {
    cateringDetails?: CateringDetail[]
    groundTransportation?: string[]
    additionalNotes?: string
}
