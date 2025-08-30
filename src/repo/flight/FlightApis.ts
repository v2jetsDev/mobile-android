import { API } from 'config'
import { useApi } from 'hooks/useApi'
import { usePaginatedApi } from 'hooks/usePaginatedApi'
import { PaginationParamsModel } from 'hooks/usePaginatedApi/PaginationParamsModel'
import { GetBookingsRequestModel } from 'models/api_requests/GetBookingsRequestModel'
import { GetTripsRequestModel } from 'models/api_requests/GetTripsRequestModel'
import { GuestBookingRequestModel } from 'models/api_requests/GuestBookingRequestModel'
import { CateringInfoResponseModel } from 'models/api_responses/CateringInfoResponseModel'
import { GetBookingResponseModel } from 'models/api_responses/GetBookingResponseModel'
import { GetLegsResponseModel } from 'models/api_responses/GetLegsResponseModel'
import {
    FlightDetails,
    GetTripsResponseModel,
} from 'models/api_responses/GetTripsResponseModel'
import { Dispatch, SetStateAction } from 'react'
import { apiClient } from 'repo/Client'

function getUserBookings(requestModel: GetBookingsRequestModel) {
    return apiClient.get<GetTripsResponseModel>(API.BOOKINGS, {
        ...requestModel,
    })
}

function getGuestBooking(requestModel: GuestBookingRequestModel) {
    return apiClient.get<GetBookingResponseModel>(
        API.GUEST_BOOKING + requestModel.flightId,
        {
            ...requestModel,
        }
    )
}

function getCateringInfo() {
    return apiClient.get<CateringInfoResponseModel>(API.CATERING_INFO)
}

function getTrips(
    requestModel: GetTripsRequestModel,
    paginationParamsModel?: PaginationParamsModel
) {
    return apiClient.get<GetTripsResponseModel>(API.CLIENT_BOOKING_LIST, {
        ...paginationParamsModel,
        ...requestModel,
    })
}

function listToSubscribe(requestModel: GetTripsRequestModel) {
    return apiClient.get<GetLegsResponseModel>(
        API.FETCH_FLIGHTS +
            `/?bookingId=${requestModel.bookingId}&clientName=${requestModel.clientName}`
    )
}

function subscribeMe(requestModel: GetTripsRequestModel) {
    return apiClient.post<{ message: string }>(
        API.SUBSCRIBE,
        JSON.stringify(requestModel)
    )
}
function unSubscribeMe(bookingId: number) {
    return apiClient.delete<{ message: string }>(
        API.SUBSCRIBE + `/${bookingId}`
    )
}
export const useFlightApis = () => {
    return {
        getBookings: useApi(getUserBookings),
        getCateringInfo: useApi(getCateringInfo),
        getGuestBooking: useApi(getGuestBooking),
        listToSubscribe: useApi(listToSubscribe),
        subscribeMe: useApi(subscribeMe),
        unSubscribeMe: useApi(unSubscribeMe),
    }
}
export const useTripsPaginatedApis = () => {
    return {
        getTrips: (
            _usePaginatedApi: typeof usePaginatedApi,
            setData: Dispatch<SetStateAction<FlightDetails[] | undefined>>,
            requestModel?: GetTripsRequestModel, //it will be your request model
            paginationOverriddenModel?: PaginationParamsModel
        ) => {
            console.log("$%$%$%$%$%$%  ")
            return _usePaginatedApi(
                getTrips,
                requestModel!,
                setData,
                paginationOverriddenModel
            )
        },
    }
}
