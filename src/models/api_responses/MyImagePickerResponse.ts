export type MyImagePickerResponse = {
    data?: Image[]
    loading?: boolean
    name?: string
}

export type Image = {
    original: ImageProperties
    medium: ImageProperties
    thumbnail: ImageProperties
}

export type ImageProperties = { fileURL: string; originalName: string }

export default MyImagePickerResponse
