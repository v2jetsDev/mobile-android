export type ApproveQuoteRequestModel = {
    id?: number
    aircraftId?: number
    aircraftIndex?: number
    clientId?: number

    //approve additional quote

    flightId?: number
    action?: string
}
