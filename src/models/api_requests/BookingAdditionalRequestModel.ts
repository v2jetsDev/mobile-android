export type BookingAdditionalRequestModel = {
    id?: number
    clientId?: number
    cateringDetails?: CateringDetail[]
    groundTransportation?: string[]
    additionalNotes?: string
}

export interface CateringDetail {
    id?: number | string
    name: string
    quantity?: number
    type?: string
}
