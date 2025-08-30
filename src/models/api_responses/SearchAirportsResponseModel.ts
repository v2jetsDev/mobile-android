import { ListApiSuccessResponseModel } from './ListApiSuccessResponseModel'

export type GetSearchAirportResponseModel = ListApiSuccessResponseModel<Airport>

export type Airport = {
    id: number
    coordinates: number[]
    code: string
    name: string
    city: string
    state: string
    country: string
    createdAt: string
    updatedAt: string
    airportType: string
    UTCOffset: string
    UTCDaylightOffset: string
    daylightStartDate: string | null
    daylightEndDate: string | null
}

export const getAirportLocation = (item: Airport) => {
    return (
        item.code +
        `${item.code !== '' ? ', ' : ''}` +
        item.city +
        ', ' +
        item.state
    )
}
