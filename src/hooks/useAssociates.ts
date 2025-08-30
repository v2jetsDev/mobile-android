import { useCallback, useState } from 'react'
import { API, STRINGS } from 'config'
import SimpleToast from 'react-native-simple-toast'
import { MultiSelect } from 'models/MultiSelect'
import { useApi } from './useApi'
import {
    Associate,
    GetAssociatesResponseModel,
} from 'models/api_responses/GetAssociatesResponseModel'
import { GetAssociatesRequestModel } from 'models/api_requests/GetAssociatesRequestModel'
import { apiClient } from 'repo/Client'

export function getAssociatescall(requestModel: GetAssociatesRequestModel) {
    return apiClient.get<GetAssociatesResponseModel>(
        API.ASSOCIATES +
            `/${requestModel?.clientId ? requestModel.clientId : 'me'}`
    )
}

export function useAssociates<RequestModel>(requestModel?: RequestModel) {
    const [associatesList, setAssociatesList] = useState<MultiSelect[]>()
    const [associatesResponse, setAssociateResponse] = useState<
        Associate[] | undefined
    >()
    const { loading, request } = useApi(getAssociatescall)

    const getAssociates = useCallback(async () => {
        const { hasError, dataBody, errorBody, statusCode } = await request(
            requestModel!
        )
        if (hasError || dataBody === undefined) {
            if (statusCode !== 401) {
                SimpleToast.show(
                    errorBody ?? STRINGS.common.some_thing_bad_happened
                )
            }
            return
        } else {
            let associations: Associate[] = dataBody?.data
            let itemContainer: MultiSelect[] = []
            setAssociateResponse(dataBody.data)
            associations?.map((_item) => {
                let item: MultiSelect = {
                    id: _item.subAccountId ?? 0,
                    title: `${_item.firstName} ${_item.lastName}` ?? '',
                    isSelected: false,
                }
                itemContainer.push(item)
            })
            setAssociatesList(itemContainer)
        }
    }, [request, requestModel])

    return {
        request: getAssociates,
        associatesList,
        associatesResponse,
        loading,
    }
}
