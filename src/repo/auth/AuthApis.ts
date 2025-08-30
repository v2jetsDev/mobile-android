import { API } from 'config'
import { useApi } from 'hooks/useApi'
import {
    SignInApiRequestModel,
    BiometricSignInApiRequestModel,
} from 'models/api_requests/SignInApiRequestModel'
import { SignUpApiResponseModel } from 'models/api_responses/SignUpApiResponseModel'
import { apiClient, dicomClient } from 'repo/Client'
import { ValidationApiRequestModel } from 'models/api_requests/ValidationApiRequestModel'
import { VerificationApiRequestModel } from 'models/api_requests/VerificationApiRequestModel'
import { SignInApiResponseModel } from 'models/api_responses/SignInApiResponseModel'
import { GetUserApiResponseModel } from 'models/api_responses/GetUserApiResponseModel'
import { SignUpApiRequestModel } from 'models/api_requests/SignUpApiRequestModel'

function signIn(requestModel: SignInApiRequestModel) {
    return apiClient.post<SignInApiResponseModel>(
        API.LOGIN_URL,
        JSON.stringify(requestModel)
    )
}

function biometricSignIn(requestModel: BiometricSignInApiRequestModel) {
    return apiClient.post<SignInApiResponseModel>(
        API.BIOMETRIC_LOGIN_URL,
        JSON.stringify(requestModel)
    )
}

function signUp(requestModel: SignUpApiRequestModel) {
    return apiClient.post<SignUpApiResponseModel>(
        API.SIGN_UP_URL,
        JSON.stringify(requestModel)
    )
}

function getUser() {
    return apiClient.get<GetUserApiResponseModel>(API.USER_PROFILE)
}

function validation(requestModel: ValidationApiRequestModel) {
    return apiClient.post<any>(API.VALIDATE, JSON.stringify(requestModel))
}

function verification(requestModel: VerificationApiRequestModel) {
    return apiClient.put<any>(API.VERIFY, JSON.stringify(requestModel))
}

function resendVerificationCode(requestModel: VerificationApiRequestModel) {
    return apiClient.post<any>(
        API.RESEND_VERIFICATION,
        JSON.stringify(requestModel)
    )
}

function updatePassword(requestModel: SignUpApiRequestModel) {
    return apiClient.put<any>(API.CHANGE_PASSWORD, JSON.stringify(requestModel))
}

function forgotPassword(requestModel: SignInApiRequestModel) {
    return apiClient.post<any>(
        API.FORGOT_PASSWORD,
        JSON.stringify(requestModel)
    )
}


function updateProfile(requestModel: SignUpApiRequestModel) {
    return apiClient.put<SignUpApiResponseModel>(
        API.USER_PROFILE,
        JSON.stringify(requestModel)
    )
}

function updateMobileAndDob(requestModel: SignUpApiRequestModel) {
    return apiClient.put<SignUpApiResponseModel>(
        API.USER_PROFILE,
        JSON.stringify(requestModel)
    )
}



function resetPassword(requestModel: SignUpApiRequestModel) {
    return apiClient.put<any>(
        API.SET_PASSWORD + `/${requestModel.token}`,
        JSON.stringify(requestModel)
    )
}
function addPublicKey(requestModel) {
    return apiClient.post<any>(API.BIOMETRIC_URL, JSON.stringify(requestModel))
}
function removePublicKey(requestModel) {
    return apiClient.delete<any>(
        API.BIOMETRIC_URL,
        JSON.stringify(requestModel)
    )
}

export const useAuthApis = () => {
    return {
        signIn: useApi(signIn),
        biometricSignIn: useApi(biometricSignIn),
        signUp: useApi(signUp),
        validation: useApi(validation),
        verification: useApi(verification),
        updatePassword: useApi(updatePassword),
        updateProfile: useApi(updateProfile),
        getUser: useApi(getUser),
        forgotPassword: useApi(forgotPassword),
        resetPassword: useApi(resetPassword),
        resendVerification: useApi(resendVerificationCode),
        addPublicKey: useApi(addPublicKey),
        removePublicKey: useApi(removePublicKey),
        updateMobileAndDob: useApi(updateMobileAndDob),
    }
}
