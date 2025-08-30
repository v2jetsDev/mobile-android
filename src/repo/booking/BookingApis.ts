import { API } from 'config'
import { useApi } from 'hooks/useApi'
import { apiClient } from 'repo/Client'
import { BookingRequestModel } from 'models/api_requests/BookingRequestModel'
import { BookingResponseModel } from 'models/api_responses/BookingResponseModel'
import { BookingAdditionalRequestResponseModel } from 'models/api_responses/BookingAdditionalRequestResponseModel'
import { BookingAdditionalRequestModel } from 'models/api_requests/BookingAdditionalRequestModel'
import { CancelBookingRequestModel } from 'models/api_requests/CancelBookingRequestModel'
import { GetBookingResponseModel } from 'models/api_responses/GetBookingResponseModel'
import { ApproveQuoteRequestModel } from 'models/api_requests/ApproveQuoteRequestModel'
import { UpdatePaymentMethodRequestModel } from 'models/api_requests/UpdatePaymentMethodRequestModel'
import { ContactUseApiResponseModel } from 'models/api_responses/ContactUsApiResponseModel'
import { ViewContractResponseModel } from 'models/api_responses/ViewContractResponseModel'
import { UpdateSignatureRequestModel } from 'models/api_requests/UpdateSignatureRequestModel'
// import Base64 from 'base-64'
// import Env from 'envs/env'
import Api from 'config/Api'
import { BookingInformationRequestModel } from 'models/api_requests/BookingInformationRequestModel'
import { GetUserSignaturesResponseModel } from 'models/api_responses/GetUserSignaturesResponseModel'
import { GetUserSignaturesRequestModel } from 'models/api_requests/GetUserSignaturesRequestModel'
import { SubmitContractRequestModel } from 'models/api_requests/SubmitContractRequestModel'
import { GetBookingPaymentResponseModel } from 'models/api_responses/GetBookingPaymentResponseModel'
import { GetBookingRequestModel } from 'models/api_requests/GetBookingRequestModel'

function bookFlight(requestModel: BookingRequestModel) {
    return apiClient.post<BookingResponseModel>(
        API.BOOKING,
        JSON.stringify(requestModel)
    )
}

function updateFlight(requestModel: BookingRequestModel) {
    return apiClient.put<BookingResponseModel>(
        API.UPDATE_BOOKING + requestModel.id,
        JSON.stringify(requestModel)
    )
}

function addBookingAdditionalRequest(
    requestModel: BookingAdditionalRequestModel
) {
    return apiClient.put<BookingAdditionalRequestResponseModel>(
        API.ADDITIONAL_REQUEST + `/${requestModel.id}`,
        JSON.stringify(requestModel)
    )
}

function cancelBooking(requestModel: CancelBookingRequestModel) {
    return apiClient.put<any>(
        API.CANCEL_BOOKING + `/${requestModel.id}`,
        JSON.stringify(requestModel)
    )
}

function rescindBooking(requestModel: CancelBookingRequestModel) {
    return apiClient.put<any>(
        API.RESEND_BOOKING + `/${requestModel.id}`,
        JSON.stringify(requestModel)
    )
}

function getBooking(requestModel: GetBookingRequestModel) {
    return apiClient.get<GetBookingResponseModel>(
        API.BOOKING + `/${requestModel?.id}`,
        requestModel
    )
}

function approveQuote(requestModel: ApproveQuoteRequestModel) {
    return apiClient.put<any>(
        API.APPROVE_QUOTE + `/${requestModel.id}`,
        JSON.stringify(requestModel)
    )
}

function updatePaymentMethod(requestModel: UpdatePaymentMethodRequestModel) {
    return apiClient.put<ContactUseApiResponseModel>(
        API.UPDATE_PAYMENT_METHOD + `/${requestModel.bookingId}`,
        JSON.stringify(requestModel)
    )
}

function getContract(contractId: string) {
    return apiClient.get<ViewContractResponseModel>(API.VIEW_CONTRACT, {
        id: contractId,
    })
}

function updateSiganture(requestModel: UpdateSignatureRequestModel) {
    return apiClient.post<any>(
        Api.SIGNATURE,
        JSON.stringify(requestModel)
        // {
        //     headers: {
        //         authorization:
        //             'Basic ' +
        //             Base64.encode(
        //                 Env.BASIC_API_KEY + ':' + Env.BASIC_API_SECRET
        //             ),
        //     },
        // }
    )
}

function approveAdditionalQuote(requestModel: ApproveQuoteRequestModel) {
    return apiClient.put<any>(
        API.APPROVE_ADDITIONAL_QUOTE + `${requestModel.flightId}`,
        JSON.stringify(requestModel)
    )
}

function getUserSignatures(requestModel: GetUserSignaturesRequestModel) {
    return apiClient.get<GetUserSignaturesResponseModel>(
        API.SIGNATURE,
        JSON.stringify(requestModel)
    )
}

function submitContract(requestModel: SubmitContractRequestModel) {
    return apiClient.post<any>(
        API.SUBMIT_CONTRACT,
        JSON.stringify(requestModel)
    )
}

function submitGuestContract(requestModel: SubmitContractRequestModel) {
    return apiClient.post<any>(
        API.SUBMIT_GUEST_CONTRACT,
        JSON.stringify(requestModel)
    )
}

function getBookingPayment(bookingId: number) {
    return apiClient.get<GetBookingPaymentResponseModel>(
        API.GET_PAYMENT + `${bookingId}`
    )
}

function bookingSearchLog(requestModel: BookingInformationRequestModel) {
    return apiClient.post<any>(API.BOOKING_SEARCH_LOG + requestModel.clientId, {
        bookingInformation: requestModel,
    }
    );
}

export const useBookingApis = () => {
    return {
        bookFlight: useApi(bookFlight),
        updateFlight: useApi(updateFlight),
        addBookingAdditionalRequest: useApi(addBookingAdditionalRequest),
        cancelBooking: useApi(cancelBooking),
        getBooking: useApi(getBooking),
        approveQuote: useApi(approveQuote),
        updatePaymentMethod: useApi(updatePaymentMethod),
        getContract: useApi(getContract),
        updateSiganture: useApi(updateSiganture),
        getUserSignatures: useApi(getUserSignatures),
        approveAdditionalQuote: useApi(approveAdditionalQuote),
        submitContract: useApi(submitContract),
        getBookingPayment: useApi(getBookingPayment),
        submitGuestContract: useApi(submitGuestContract),
        rescindBooking: useApi(rescindBooking),
        bookingSearchLog: useApi(bookingSearchLog),
    }
}
