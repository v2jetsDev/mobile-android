import { ListApiSuccessResponseModel } from './ListApiSuccessResponseModel'

export type GetAssociatesResponseModel = ListApiSuccessResponseModel<Associate>
export type Associate = {
    id?: number
    clientId?: number
    subAccountId?: number
    clientFirstName?: string
    clientLastName?: string
    clientBrokerMobileNumber?: string
    firstName?: string
    lastName?: string
    roleId?: number
    roleName?: string
    createdAt?: string
    updatedAt?: string
    subAccount?: SubAccount
    email?: string
    mobileNumber?: string
    primaryClient?: PrimaryClient
    isSelected?: boolean
}
export type SubAccount = {
    email: string
    firstName?: string
    lastName?: string
    status: string
    mobileNumber: string
    id: number,
    dateOfBirth:string
}
export type PrimaryClient = {
    email: string
    status: string
    mobileNumber: string
    id: number
}
export function getAssociateFullName(item: Associate) {
    return item.firstName + ' ' + item.lastName
}
export function getClientFullName(item: Associate) {
    return item.clientFirstName + ' ' + item.clientLastName
}
