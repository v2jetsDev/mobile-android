import { API } from 'config'
import { useApi } from 'hooks/useApi'
import { AddAssociateRequestModel } from 'models/api_requests/AddAssociateRequestModel'
import { AddAssociateResponseModel } from 'models/api_responses/AddAssociateResponseModel'
import { UpdateAssociatesRequestModel } from 'models/api_requests/UpdateAssociatesRequestModel'
import { ContactUseApiResponseModel } from 'models/api_responses/ContactUsApiResponseModel'
import { apiClient } from 'repo/Client'
import { GetAssociatesResponseModel } from 'models/api_responses/GetAssociatesResponseModel'
import { SignInApiResponseModel } from 'models/api_responses/SignInApiResponseModel'

function addAssociate(requestModel: AddAssociateRequestModel) {
    return apiClient.post<AddAssociateResponseModel>(
        API.ADD_ASSOCIATE,
        JSON.stringify(requestModel)
    )
}
function updateAssociate(requestModel: AddAssociateRequestModel) {
    return apiClient.put<AddAssociateResponseModel>(
        API.UPDATE_ASSOCIATES + `${requestModel.id}`,
        JSON.stringify(requestModel)
    )
}
function updateBookingAssociate(requestModel: UpdateAssociatesRequestModel) {
    return apiClient.put<ContactUseApiResponseModel>(
        API.UPDATE_BOOKING_ASSOCIATES + `${requestModel.bookingId}`,
        JSON.stringify(requestModel)
    )
}
function deleteAssociate(associateId: number) {
    return apiClient.delete<ContactUseApiResponseModel>(
        API.ASSOCIATES + `/${associateId}`
    )
}

function getClients(type: string) {
    return apiClient.get<GetAssociatesResponseModel>(
        API.ASSOCIATES + `/me?type=${type}`
    )
}
function switchAccount(clientId: number) {
    return apiClient.put<SignInApiResponseModel>(
        API.SWITCH_ACCOUNT,
        JSON.stringify({ clientId })
    )
}

export const useAssociatesApis = () => {
    return {
        addAssociate: useApi(addAssociate),
        updateAssociate: useApi(updateAssociate),
        updateBookingAssociate: useApi(updateBookingAssociate),
        deleteAssociate: useApi(deleteAssociate),
        getClients: useApi(getClients),
        switchAccount: useApi(switchAccount),
    }
}
