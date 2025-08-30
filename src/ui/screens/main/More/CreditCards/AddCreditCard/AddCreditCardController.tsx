import { usePreventDoubleTap } from 'hooks'
import { CreditCardRequestModel } from 'models/api_requests/CreditCardRequestModel'
import React, { FC, useRef } from 'react'
import { useGeneralApis } from 'repo/general/GeneralApis'
import AddCreditCardView from './AddCreditCardView'
import SimpleToast from 'react-native-simple-toast'
import { STRINGS } from 'config'
import { CreditCard } from 'models/api_responses/GetCreditCardResponseModel'
import { useAppSelector } from 'hooks/redux'
import { RootState } from 'stores/store'

type Props = {
    showModal: boolean
    isDefault: boolean
    onModalClose: () => void
    addCreditCrdCallBack: (card: CreditCard) => void
}
const AddCreditCardController: FC<Props> = ({
    showModal,
    isDefault,
    onModalClose,
    addCreditCrdCallBack,
}) => {
    const { client } = useAppSelector((state: RootState) => state.general)
    const requestModel = useRef<CreditCardRequestModel>()
    const { request: addCardRequest, loading } = useGeneralApis().addCard

    const addCard = usePreventDoubleTap(async () => {
        if (requestModel.current === undefined) {
            return
        }
        const { hasError, dataBody, errorBody, statusCode } =
            await addCardRequest(requestModel.current)
        if (!hasError || dataBody !== undefined) {
            addCreditCrdCallBack(
                dataBody.data.cardDetails[dataBody.data.cardDetails.length - 1]
            )
            onModalClose()
            return
        } else {
            if (statusCode !== 401) {
                SimpleToast.show(
                    errorBody ?? STRINGS.common.some_thing_bad_happened
                )
            }
        }
    })

    return (
        <AddCreditCardView
            addCard={(values) => {
                requestModel.current = values
                requestModel.current.clientId = client?.clientId
                addCard()
            }}
            shouldShowProgressBar={loading}
            showModal={showModal}
            onModalClose={onModalClose}
            isDefault={isDefault}
        />
    )
}
export default AddCreditCardController
