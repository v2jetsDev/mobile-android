import { useCallback } from 'react'
import { useGeneralApis } from '../repo/general/GeneralApis'
import { Asset } from 'react-native-image-picker'
import { AppLog } from '../utils/Util'

export const useImageUploadToS3 = () => {
    const { request: uploadFileToS3, loading } = useGeneralApis().uploadFileToS3

    const uploadImage = useCallback(
        async (image: Asset) => {
            const { hasError, dataBody } = await uploadFileToS3({
                data: image,
            })

            if (hasError || dataBody === undefined) {
                //SimpleToast.show('Image upload failed' + pickedDocument!!)
                return { error: hasError }
            } else {
                AppLog.log(
                    () => 'Your Signed Url : ' + JSON.stringify(dataBody)
                )
                return { error: hasError, data: dataBody }
            }
        },
        [uploadFileToS3]
    )
    return { uploadImage, loading }
}
