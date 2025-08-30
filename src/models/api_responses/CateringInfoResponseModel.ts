import { ApiSuccessResponseModel } from './ApiSuccessResponseModel'

export type CateringInfoResponseModel = ApiSuccessResponseModel<CateringMenu[]>

export type CateringMenu = {
    id: number
    title: string
    description?: string
    parentId?: number
    deletedAt?: string
    createdAt?: string
    updatedAt?: string
    children: CateringMenuItem[]
}

export type CateringMenuItem = {
    id: number
    title: string
    description: string
    quantity?: number
    isSelected?: boolean
}

export type CateringSubMenu = {
    title: string
    description: string
}
