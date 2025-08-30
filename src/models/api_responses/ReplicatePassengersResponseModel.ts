import { ApiSuccessResponseModel } from './ApiSuccessResponseModel'
import { Flier } from './GetFliersResponseModel'

export type ReplicatePassengerResponseModel = ApiSuccessResponseModel<Flier[]>
