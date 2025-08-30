import { ApiSuccessResponseModel } from './ApiSuccessResponseModel'
import { CreditCard } from './GetCreditCardResponseModel'

export type GetUserApiResponseModel = ApiSuccessResponseModel<User>
export type User = {
    id: number
    firstName: string
    lastName: string
    email: string
    mobileNumber: string
    streetAddress1?: string
    streetAddress2?: string
    city?: string
    workMobileNumber?: string
    state?: string
    zipCode?: string
    roleId: number
    roleName: string
    brokerId: number
    brokerFirstName?: string
    brokerLastName?: string
    brokerMobileNumber?: string
    verificationCode?: string
    cardDetails?: CreditCard[]
    status: string
    stripeCustomerId: string
    defaultPaymentMethod: string
    cateringDetails: string
    groundTransportation: string
    additionalNotes: string
    noOfNotifications: number
    noOfBookings?: number
    activatedAt: string
    createdAt: string
    updatedAt: string
    access_token?: string
    refreshToken?: string
    clientId?: number
    showReminder?: number
    clientFirstName?: string
    clientLastName?: string
    deletedAt?: string
    internalNotes?: string
    lastActiveAt?: string
    platform?: string
    referredBy?: string
}

export function getUserFullName(firstName: string, lastName: string) {
    return firstName + ' ' + lastName
}
