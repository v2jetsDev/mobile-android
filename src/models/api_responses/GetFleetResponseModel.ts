import { ListApiSuccessResponseModel } from './ListApiSuccessResponseModel'

export type GetFleetResponseModel = ListApiSuccessResponseModel<Fleet>
export type Fleet = {
    id?: number
    aircraftClassId?: number
    aircraftClassName?: string
    aircraftClassPhotoURLs?: string[]
    name?: string
    description?: string
    subtitle?: string
    passengerCapacity?: string
    range?: string
    maxSpeed?: string
    dimensions?: string
    photoURLs?: photoURLs[]
    createdAt?: string
    updatedAt?: string
    cabinDimensions?: string
    charterPrice?: string
}
export type photoURLs = {
    original: imageType
    thumbnail: imageType
}
export type imageType = {
    fileURL: string
    originalName: string
}
