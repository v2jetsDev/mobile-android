import { ApiSuccessResponseModel } from './ApiSuccessResponseModel'

export type GetNewsResponseModel = ApiSuccessResponseModel<NewsUpdate[]>

export type NewsUpdate = {
    id: number
    title: string
    coverPhoto: CoverPhoto[]
    excerpt: string
    content: string
    createdAt: string
    updatedAt: string
}

export type CoverPhoto = {
    original: Original
    thumbnail: Original
}

export type Original = {
    fileURL: string
    originalName: string
}
