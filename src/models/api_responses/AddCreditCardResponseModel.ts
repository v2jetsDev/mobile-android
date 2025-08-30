import { ApiSuccessResponseModel } from './ApiSuccessResponseModel'
import { CreditCard } from './GetCreditCardResponseModel'

export type AddCreditCardResponseModel = ApiSuccessResponseModel<CardDetails>

export interface CardDetails {
    cardDetails: CreditCard[]
}
