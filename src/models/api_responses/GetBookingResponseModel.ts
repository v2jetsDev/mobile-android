import { ApiSuccessResponseModel } from './ApiSuccessResponseModel'
import { FlightDetails } from './GetTripsResponseModel'

export type GetBookingResponseModel = ApiSuccessResponseModel<FlightDetails>
