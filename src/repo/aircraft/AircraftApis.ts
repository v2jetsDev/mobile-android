import { API } from 'config'
import { useApi } from 'hooks/useApi'
import { usePaginatedApi } from 'hooks/usePaginatedApi'
import { PaginationParamsModel } from 'hooks/usePaginatedApi/PaginationParamsModel'
import { GetFleetRequestModel } from 'models/api_requests/GetFleetRequestModel'
import { GetAirCraftResponseModel } from 'models/api_responses/GetAirCraftResponseModel'
import {
    AircraftType,
    GetAircraftTypeResponseModel,
} from 'models/api_responses/GetAircraftTypeResponseModel'
import {
    Fleet,
    GetFleetResponseModel,
} from 'models/api_responses/GetFleetResponseModel'
import { Dispatch, SetStateAction } from 'react'
import { apiClient } from 'repo/Client'

function getFleets(
    requestModel: GetFleetRequestModel,
    paginationParamsModel?: PaginationParamsModel
) {
    return apiClient.get<GetFleetResponseModel>(API.FLEET, {
        ...paginationParamsModel,
        ...requestModel,
    })
}

function getAirCraftDetails(airCraftId?: number) {
    return apiClient.get<GetAirCraftResponseModel>(API.FLEET + `/${airCraftId}`)
}

function getAircraftClasses(
    requestModel: any,
    paginationParamsModel?: PaginationParamsModel
) {
    return apiClient.get<GetAircraftTypeResponseModel>(API.AIRCRAFT_CLASS, {
        ...paginationParamsModel,
        ...requestModel,
    })
}

export const useAircraftApis = () => {
    return {
        getFleets: (
            _usePaginatedApi: typeof usePaginatedApi,
            setData: Dispatch<SetStateAction<Fleet[] | undefined>>,
            requestModel?: GetFleetRequestModel, //it will be your request model
            paginationOverriddenModel?: PaginationParamsModel
        ) => {
            return _usePaginatedApi(
                getFleets,
                requestModel,
                setData,
                paginationOverriddenModel
            )
        },
        getAircraftClasses: (
            _usePaginatedApi: typeof usePaginatedApi,
            setData: Dispatch<SetStateAction<AircraftType[] | undefined>>,
            requestModel?: any,
            paginationOverriddenModel?: PaginationParamsModel
        ) => {
            return _usePaginatedApi(
                getAircraftClasses,
                requestModel,
                setData,
                paginationOverriddenModel
            )
        },
        getAirCraftDetails: useApi(getAirCraftDetails),
    }
}
