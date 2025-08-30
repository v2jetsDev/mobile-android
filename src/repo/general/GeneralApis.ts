import { API } from 'config'
import { useApi } from 'hooks/useApi'
import { ContactUsApiRequestModel } from 'models/api_requests/ContactUsApiRequestModel'
import { CreditCardRequestModel } from 'models/api_requests/CreditCardRequestModel'
import { DeleteCardRequestModel } from 'models/api_requests/DeleteCardRequestModel'
import { GetCreditCardRequestModel } from 'models/api_requests/GetCreditCardRequestModel'
import { S3ImageUploadRequest } from 'models/api_requests/S3ImageUploadRequest'
import { ContactUseApiResponseModel } from 'models/api_responses/ContactUsApiResponseModel'
import { GetCreditCardResponseModel } from 'models/api_responses/GetCreditCardResponseModel'
import { GetConfigurationResponseModel } from 'models/api_responses/GetConfigurationResponseModel'
import { GetNewsResponseModel } from 'models/api_responses/GetNewsResponseModel'
import { apiClient } from 'repo/Client'
import { GenerateSignedUrlResponse } from 'models/api_responses/GenerateSignedUrlResponse'
import MyImagePickerResponse from 'models/api_responses/MyImagePickerResponse'
import { ViewContractResponseModel } from 'models/api_responses/ViewContractResponseModel'
import { AddCreditCardResponseModel } from 'models/api_responses/AddCreditCardResponseModel'
import { SetDefaultCardRequestModel } from 'models/api_requests/setDefaultCardRequestModel'
import { UpdateReminderResponseModel } from 'models/api_responses/UpdateReminderResponseModel'

function getCards(requestModel: GetCreditCardRequestModel) {
    return apiClient.get<GetCreditCardResponseModel>(
        API.GET_CARDS + `/${requestModel.user_id}`
    )
}

function deleteCard(requestModel: DeleteCardRequestModel) {
    return apiClient.put<ContactUseApiResponseModel>(
        API.DELETE_CARD + `${requestModel.user_id}`,
        {
            paymentMethodId: requestModel.paymentMethodId,
        }
    )
}

function addCard(requestModel: CreditCardRequestModel) {
    return apiClient.put<AddCreditCardResponseModel>(
        API.POST_CARD +
            `${requestModel?.clientId ? requestModel.clientId : 'me'}`,
        JSON.stringify(requestModel)
    )
}

function setDefaultCard(requestModel: SetDefaultCardRequestModel) {
    return apiClient.put<any>(API.DEFAULT_CARD, JSON.stringify(requestModel))
}

function postAdditionalDetails(requestModel: string) {
    return apiClient.post<any>(API.POST_DETAILS, JSON.stringify(requestModel))
}

function contactUs(requestModel: ContactUsApiRequestModel) {
    return apiClient.post<ContactUseApiResponseModel>(
        API.CONTACT_US,
        JSON.stringify(requestModel)
    )
}

function getNews(requestModel: any) {
    return apiClient.get<GetNewsResponseModel>(API.NEWS, {
        ...requestModel,
    })
}
function createSignedUrl(filename: string) {
    const headers = {
        'x-amz-meta-filekey': filename,
    }

    return apiClient.post<string, GenerateSignedUrlResponse>(
        API.FILE_UPLOAD,
        [],
        {
            headers: headers,
        }
    )
}

async function uploadFileToS3(request: S3ImageUploadRequest) {
    const data = new FormData()
    data.append('type', 'frequent-fliers')
    data.append('files', {
        uri: request.data.uri,
        type: request.data.type,
        name: request?.data?.fileName ?? request?.data?.name,
    })

    return apiClient.post<MyImagePickerResponse>(API.FILE_UPLOAD, data)
}

function getConfiguration() {
    return apiClient.get<GetConfigurationResponseModel>(API.CONFIGURTION)
}
function privacyPolicy() {
    return apiClient.get<ViewContractResponseModel>(API.PRIVACY_POLICY)
}
function deleteAccount() {
    return apiClient.delete<ContactUseApiResponseModel>(API.DELETE_ACCOUNT)
}
function updateReminder() {
    return apiClient.put<UpdateReminderResponseModel>(API.UPDATE_REMINDER)
}
export const useGeneralApis = () => {
    return {
        getCards: useApi(getCards),
        addCard: useApi(addCard),
        postAdditionalDetails: useApi(postAdditionalDetails),
        contactUs: useApi(contactUs),
        getNews: useApi(getNews),
        deleteCard: useApi(deleteCard),
        getConfiguration: useApi(getConfiguration),
        createSignedUrl: useApi(createSignedUrl),
        uploadFileToS3: useApi(uploadFileToS3),
        privacyPolicy: useApi(privacyPolicy),
        setDefaultCard: useApi(setDefaultCard),
        deleteAccount: useApi(deleteAccount),
        updateReminder: useApi(updateReminder),
    }
}
