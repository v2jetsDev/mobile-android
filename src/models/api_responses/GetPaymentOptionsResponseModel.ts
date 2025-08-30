import { ApiSuccessResponseModel } from './ApiSuccessResponseModel'

export type GetPaymentOptionsResponseModel =
    ApiSuccessResponseModel<GetPaymentOptions>

export type GetPaymentOptions = {
    message: string
    data: PaymentOption[]
}

export type PaymentOption = {
    title: string
    description: string
    key: string
}
