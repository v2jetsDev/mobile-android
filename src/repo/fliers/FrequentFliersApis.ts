import { API } from 'config'
import { useApi } from 'hooks/useApi'
import { PaginationParamsModel } from 'hooks/usePaginatedApi/PaginationParamsModel'
import {
    Flier,
    GetFliersResponseModel,
} from 'models/api_responses/GetFliersResponseModel'
import { apiClient } from 'repo/Client'
import { usePaginatedApi } from 'hooks/usePaginatedApi'
import { Dispatch, SetStateAction } from 'react'
import { DeleteFrequentFlierResponseModal } from 'models/api_responses/DeleteFrequentFlierResponseModal'
import { DeleteFrequentFlierRequestModal } from 'models/api_requests/DeleteFrequentFlierRequestModal'
import { AddFlierResponseModel } from 'models/api_responses/AddFlierResponseModel'
import { ReplicatePassengerRequestModel } from 'models/api_requests/ReplicatePassengersRequestModel'
import { ReplicatePassengerResponseModel } from 'models/api_responses/ReplicatePassengersResponseModel'

function getFliers(
    requestModel: any,
    paginationParamsModel?: PaginationParamsModel
) {
    return apiClient.get<GetFliersResponseModel>(API.FREQUENT_FLIERS, {
        ...paginationParamsModel,
        ...requestModel,
    })
}
function deleteFlyer(requestModel: DeleteFrequentFlierRequestModal) {
    return apiClient.delete<DeleteFrequentFlierResponseModal>(
        API.FREQUENT_FLIERS + `/${requestModel.id}`
    )
}
function addFlyer(requestModel: Flier) {
    return apiClient.post<AddFlierResponseModel>(
        API.POST_FLYER,
        JSON.stringify(requestModel)
    )
}

function addPassenger(requestModel: Flier) {
    return apiClient.post<ReplicatePassengerResponseModel>(
        API.ADD_PASSENGER + `/${requestModel?.flightId}`,
        JSON.stringify(requestModel)
    )
}

function deletePassenger(requestModel: DeleteFrequentFlierRequestModal) {
    return apiClient.delete<any>(API.DELETE_PASSENGER + `/${requestModel.id}`)
}

function replicatePassengers(requestModel: ReplicatePassengerRequestModel) {
    return apiClient.post<ReplicatePassengerResponseModel>(
        API.REPLICATE_PASSENGERS + `/${requestModel.currentFlightId}`,
        JSON.stringify(requestModel)
    )
}
function updateFlyer(requestModel: Flier) {
    return apiClient.put<AddFlierResponseModel>(
        API.FREQUENT_FLIERS + `/${requestModel.id}`,
        JSON.stringify(requestModel)
    )
}
export const useFrequentFliersApis = () => {
    return {
        getFliers: (
            _usePaginatedApi: typeof usePaginatedApi,
            setData: Dispatch<SetStateAction<Flier[] | undefined>>,
            requestModel?: any, //it will be your request model
            paginationOverriddenModel?: PaginationParamsModel
        ) => {
            return _usePaginatedApi(
                getFliers,
                requestModel,
                setData,
                paginationOverriddenModel
            )
        },
        addFlyer: useApi(addFlyer),
        deleteFlyer: useApi(deleteFlyer),
        updateFlyer: useApi(updateFlyer),
        addPassenger: useApi(addPassenger),
        deletePassenger: useApi(deletePassenger),
        replicatePassengers: useApi(replicatePassengers),
    }
}
