import { STRINGS } from 'config'
import { useEffect, useState } from 'react'
import DocumentPicker, {
    isInProgress,
    types,
} from '@react-native-documents/picker'
import SimpleToast from 'react-native-simple-toast'
import { DocumentPicker as DocumentPickerModel } from 'ui/screens/main/More/FrequentFliers/AddFrequentFliers/AddFrequentFliersView'
import { AppLog, TAG } from 'utils/Util'
import { useImageUploadToS3 } from './useImageUploadToS3'

export default () => {
    const [result, setResult] = useState<DocumentPickerModel>()
    const { uploadImage } = useImageUploadToS3()

    useEffect(() => {
        // AppLog.log(() => JSON.stringify(result, null, 2), TAG.DOCUMENT_PICKER)
    }, [result])

    const handleError = (err: unknown) => {
        if (DocumentPicker.isCancel(err)) {
            AppLog.log(() => 'cancelled', TAG.DOCUMENT_PICKER)
            // User cancelled the picker, exit any dialogs or menus and move on
        } else if (isInProgress(err)) {
            AppLog.log(
                () =>
                    'multiple pickers were opened, only the last will be considered',
                TAG.DOCUMENT_PICKER
            )
        } else {
            throw err
        }
    }

    const pickMultipleDocuments = async (callBack: () => void) => {
        await DocumentPicker.pickMultiple({
            allowMultiSelection: true,
            type: [types.images, types.pdf],
        })
            .then(async (_result: any) => {
                callBack()
                for (let i = 0; i < _result.length; i++) {
                    let size = _result[i].size / 1000000
                    if (size <= 2) {
                        let newData = {
                            ..._result,
                            name: _result[i].name,
                        } as DocumentPickerModel
                        newData.loading = true
                        setResult(newData)
                        const { error, data } = await uploadImage(_result[i])
                        if (!error) {
                            setResult({
                                ...data,
                                name: data?.data?.[0].original.originalName,
                                loading: false,
                            })
                        } else {
                            setResult({
                                loading: false,
                            })
                            SimpleToast.show(
                                STRINGS.common.some_thing_bad_happened
                            )
                        }
                    } else {
                        SimpleToast.show(
                            `${_result[i].name} ${STRINGS.AddFrequentFlier.size_limit}`
                        )
                    }
                }
            })
            .catch(handleError)
    }

    return {
        pickMultipleDocuments,
        result,
    }
}
