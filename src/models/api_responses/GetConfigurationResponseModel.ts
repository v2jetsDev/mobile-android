import { ApiSuccessResponseModel } from './ApiSuccessResponseModel'

export type GetConfigurationResponseModel =
    ApiSuccessResponseModel<ConfigurationUpdate>

export type ConfigurationUpdate = {
    id?: number
    updatedBy?: number
    segmentFeeTax?: number
    taxPercentage?: number
    processingFeePercentage?: number
    contactEmail?: string
    contactNumber?: string
    coverPhotosMobile?: coverPhotoURLs[]
    createdAt?: string
    updatedAt?: string
}

export type coverPhotoURLs = {
    medium: imageType
    original: imageType
    thumbnail: imageType
}

export type imageType = {
    fileURL: string
    originalName: string
}
