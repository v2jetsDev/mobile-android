import { ApiSuccessResponseModel } from './ApiSuccessResponseModel'

export type ViewContractResponseModel = ApiSuccessResponseModel<Contract>

export type Contract = {
    id: number
    type: string
    content: string
    createdAt?: string
    updatedAt?: string
}
