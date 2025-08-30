export type GetTripsRequestModel = {
    clientId?: number
    type?: string
    order?: string
    status?: string
    statuses?: string[]

    // subcribe to list
    bookingId?: number
    clientName?: string
    flightIds?: (string | undefined)[]
}
