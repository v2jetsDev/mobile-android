import { ListApiSuccessResponseModel } from './ListApiSuccessResponseModel'

export type GetAircraftTypeResponseModel =
    ListApiSuccessResponseModel<AircraftType>
export type AircraftType = {
    id?: number
    name?: string
    photoURLs?: imageProps[]
    createdAt?: string
    updatedAt?: string
    isSelected?: boolean
}
export type imageProps = {
    original: imageType
    thumbnail: imageType
}
export type imageType = {
    fileURL: string
    originalName: string
}
