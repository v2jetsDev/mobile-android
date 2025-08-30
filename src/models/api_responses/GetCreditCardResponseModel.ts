import { ListApiSuccessResponseModel } from './ListApiSuccessResponseModel'

export type GetCreditCardResponseModel = ListApiSuccessResponseModel<CreditCard>

export type CreditCard = {
    cardNumber: string
    cardHolderName: string
    cardType: string
    isDefault: boolean
    customerPaymentProfileId: string
    expirationDate: string
    notes: string
    isSelected?: boolean
    lastFourDigits?: string
}
