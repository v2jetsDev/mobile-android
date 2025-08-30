import { ApiSuccessResponseModel } from './ApiSuccessResponseModel'

export type UserApiResponseModel = ApiSuccessResponseModel<User>
export type User = {
    id: number
    firstName: string
    lastName: string
    email: string
    mobileNumber: string
    address: string
    roleId: number
    roleName: string
    brokerId: number
    brokerName: string
    status: string
    stripeCustomerId: string
    defaultPaymentMethod: string
    cateringDetails: string
    groundTransportation: string
    additionalNotes: string
    noOfNotifications: number
    activatedAt: string
    createdAt: string
    updatedAt: string
    access_token?: string
}
