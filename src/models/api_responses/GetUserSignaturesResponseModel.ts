import { ApiSuccessResponseModel } from './ApiSuccessResponseModel'

export type GetUserSignaturesResponseModel =
    ApiSuccessResponseModel<UserSignatures>

export type UserSignatures = {
    initials: string
    signature: string
}
