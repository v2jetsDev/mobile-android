import { useCallback, useState } from 'react'
import {
    Asset,
    ImagePickerResponse,
    launchCamera,
    launchImageLibrary,
} from 'react-native-image-picker'
import { DocumentPicker } from 'ui/screens/main/More/FrequentFliers/AddFrequentFliers/AddFrequentFliersView'
import { useImageUploadToS3 } from '../hooks/useImageUploadToS3'

export const useImageUpload = (requriedCallback: boolean = false) => {
    const [fileName, setFileName] = useState<DocumentPicker>()
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    const { uploadImage, loading } = useImageUploadToS3()

    const uploadToS3 = useCallback(
        async (image: Asset) => {
            image.base64 = ''
            let newData = {
                ...image,
                name: image.fileName,
            } as DocumentPicker
            newData.loading = true
            setFileName(newData)

            const { error, data } = await uploadImage(image)
            if (!error) {
                setFileName({
                    ...data,
                    name: data?.data?.[0].original.originalName,
                    loading: false,
                })
            } else {
                newData.loading = false
                setFileName(newData)
            }
        },
        [uploadImage]
    )

    const openCamera = useCallback(async () => {
        await launchCamera(
            {
                mediaType: 'photo',
                includeBase64: true,
                quality: 0.5,
                maxWidth: 512,
                maxHeight: 512,
            },
            async (response: ImagePickerResponse) => {
                response.assets?.map(async (image: Asset) => {
                    if (requriedCallback) {
                        setFileName(image)
                    } else {
                        uploadToS3(image)
                    }
                })
            }
        )
    }, [requriedCallback, uploadToS3])

    const openGallery = useCallback(
        (shouldUploadImage: boolean) => {
            launchImageLibrary(
                {
                    mediaType: 'photo',
                    includeBase64: true,
                    quality: 0.5,
                    maxWidth: 512,
                    maxHeight: 512,
                },
                async (response: ImagePickerResponse) => {
                    response.assets?.map(async (image: Asset) => {
                        if (
                            response !== null &&
                            response !== undefined &&
                            response.didCancel !== true
                        ) {
                            if (shouldUploadImage) {
                                uploadToS3(image)
                            } else {
                                setFileName(image)
                            }
                        }
                    })
                }
            )
        },
        [uploadToS3]
    )

    return { openCamera, fileName, setFileName, openGallery }
}
