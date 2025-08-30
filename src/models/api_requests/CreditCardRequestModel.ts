export type CreditCardRequestModel = {
    name?: string
    cardNumber?: string
    expirationMonth?: string
    expirationYear?: string
    cvc?: string
    paymentMethodId?: string
    cardType?: string
    cardHolderName?: string
    streetAddress1?: string
    streetAddress2?: string
    country?: string
    city?: string
    state?: string
    zipCode?: string
    notes?: string
    isAuthorized?: boolean
    isDefault?: boolean
    clientId?: number | null
}
