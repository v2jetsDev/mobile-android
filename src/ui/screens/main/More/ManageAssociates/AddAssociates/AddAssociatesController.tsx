import { EVENT, STRINGS } from 'config'
import { usePreventDoubleTap } from 'hooks'
import { AddAssociateRequestModel } from 'models/api_requests/AddAssociateRequestModel'
import EventBus from 'react-native-event-bus'
import React, { FC, useRef } from 'react'
import SimpleToast from 'react-native-simple-toast'
import { useAssociatesApis } from 'repo/associates/AssociatesApis'
import AddAssociatesView from './AddAssociatesView'
import { Associate } from 'models/api_responses/GetAssociatesResponseModel'
import { useAppSelector } from 'hooks/redux'
import { getAssociatescall } from 'hooks/useAssociates'
import { RootState } from 'stores/store'
import { useApi } from 'hooks/useApi'

type Props = {
    onModalClose: () => void
    showModal: boolean
    onModifyAssociate?: Associate
}

const AddAssociatesController: FC<Props> = ({
    onModalClose,
    showModal,
    onModifyAssociate,
}) => {
    const requestModel = useRef<AddAssociateRequestModel>()
    const { client } = useAppSelector((state: RootState) => state.general)
    const { scopes } = useAppSelector((state: RootState) => state.general)
    const { request: addAssociateRequest, loading: addLoading } =
        useAssociatesApis().addAssociate
    const { request: updateAssociateRequest, loading: editLoading } =
        useAssociatesApis().updateAssociate
    const { request } = useApi(getAssociatescall)
    const addAssociate = usePreventDoubleTap(async () => {
        if (requestModel.current === undefined) {
            return
        }
        requestModel.current.clientId = scopes?.includes(
            'premium-associate-client'
        )
            ? client?.clientId
            : undefined
        const { hasError, dataBody, errorBody, statusCode } =
            await addAssociateRequest(requestModel.current)
        if (!hasError || dataBody !== undefined) {
            EventBus.getInstance().fireEvent(
                EVENT.ASSOCIATE_ACTIONS,
                dataBody?.data
            )
            onModalClose()
        } else {
            if (statusCode !== 401) {
                SimpleToast.show(
                    errorBody ?? STRINGS.common.some_thing_bad_happened
                )
            }
        }
    })
    const getAssociates = async (id: number) => {
        const { hasError, dataBody, errorBody, statusCode } = await request({
            accountType: 'associate-client',
            clientId: client?.clientId,
        })
        if (!hasError && dataBody !== undefined) {
            let data = dataBody.data.find((item) => item.id === id)
            const _updatedData = data ? data : onModifyAssociate
            EventBus.getInstance().fireEvent(
                EVENT.ASSOCIATE_ACTIONS,
                _updatedData
            )
            onModalClose()
        } else {
            if (statusCode !== 401) {
                SimpleToast.show(
                    errorBody ?? STRINGS.common.some_thing_bad_happened
                )
            }
        }
    }

    const updateAssociate = usePreventDoubleTap(async () => {
        if (requestModel.current === undefined) {
            return
        }
        requestModel.current.id =
            onModifyAssociate?.subAccount?.id ?? onModifyAssociate?.id
        requestModel.current.clientId = onModifyAssociate?.clientId
        const { hasError, dataBody, errorBody, statusCode } =
            await updateAssociateRequest(requestModel.current)
        if (!hasError || dataBody !== undefined) {
            getAssociates(onModifyAssociate?.id!)
            SimpleToast.show(dataBody.message, 3000)
        } else {
            if (statusCode !== 401) {
                SimpleToast.show(
                    errorBody ?? STRINGS.common.some_thing_bad_happened
                )
            }
        }
    })
    return (
        <AddAssociatesView
            onAddAssociate={(values) => {
                requestModel.current = values
                onModifyAssociate?.id ? updateAssociate() : addAssociate()
            }}
            onModalClose={onModalClose}
            showModal={showModal}
            onModifyAssociate={onModifyAssociate}
            shouldShowProgressBar={
                onModifyAssociate?.id ? editLoading : addLoading
            }
        />
    )
}
export default AddAssociatesController
