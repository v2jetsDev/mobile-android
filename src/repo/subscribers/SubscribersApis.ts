import { Dispatch, SetStateAction } from 'react'

import { API } from 'config'
import { useApi } from 'hooks/useApi'
import { PaginationParamsModel } from 'hooks/usePaginatedApi/PaginationParamsModel'
import {
    Subscriber,
    GetSubscribersResponseModel,
} from 'models/api_responses/GetSubscribersResponseModel'
import { apiClient } from 'repo/Client'
import { usePaginatedApi } from 'hooks/usePaginatedApi'

import { DeleteFrequentFlierRequestModal } from 'models/api_requests/DeleteFrequentFlierRequestModal'
import { DeleteFrequentFlierResponseModal } from 'models/api_responses/DeleteFrequentFlierResponseModal'

function getSubscribers(
    requestModel: any,
    paginationParamsModel?: PaginationParamsModel
) {
    return apiClient.get<GetSubscribersResponseModel>(
        API.SUBSCRIBERS + `/${requestModel.bookingId}`,
        {
            ...paginationParamsModel,
            ...requestModel,
        }
    )
}
function deleteSubscriber(requestModel: DeleteFrequentFlierRequestModal) {
    return apiClient.delete<DeleteFrequentFlierResponseModal>(
        API.SUBSCRIBERS + `/${requestModel.bookingId}`,
        {},
        {
            data: { userId: requestModel.clientId },
        }
    )
}

export const useSubscribersApis = () => {
    return {
        getSubscribers: (
            _usePaginatedApi: typeof usePaginatedApi,
            setData: Dispatch<SetStateAction<Subscriber[] | undefined>>,
            requestModel?: any, //it will be your request model
            paginationOverriddenModel?: PaginationParamsModel
        ) => {
            return _usePaginatedApi(
                getSubscribers,
                requestModel,
                setData,
                paginationOverriddenModel
            )
        },
        deleteSubscriber: useApi(deleteSubscriber),
    }
}
