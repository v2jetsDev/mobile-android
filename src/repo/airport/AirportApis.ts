import { API } from 'config'
import { usePaginatedApi } from 'hooks/usePaginatedApi'
import { PaginationParamsModel } from 'hooks/usePaginatedApi/PaginationParamsModel'
import { SearchAirportsRequestModel } from 'models/api_requests/SearchAirportRequestModel'
import {
    Airport,
    GetSearchAirportResponseModel,
} from 'models/api_responses/SearchAirportsResponseModel'
import { Dispatch, SetStateAction } from 'react'
import { apiClient } from 'repo/Client'

function getSearchedAirports(
    requestModel: any,
    paginationParamsModel?: PaginationParamsModel
) {
    return apiClient.get<GetSearchAirportResponseModel>(API.AIRPORT, {
        ...paginationParamsModel,
        ...requestModel,
    })
}

export const useAirportApis = () => {
    return {
        getSearchedAirports: (
            _usePaginatedApi: typeof usePaginatedApi,
            setData: Dispatch<SetStateAction<Airport[] | undefined>>,
            requestModel?: SearchAirportsRequestModel, //it will be your request model
            paginationOverriddenModel?: PaginationParamsModel
        ) => {
            return _usePaginatedApi(
                getSearchedAirports,
                requestModel,
                setData,
                paginationOverriddenModel
            )
        },
    }
}
