import { STRINGS } from 'config'
import { BookingAdditionalRequestModel } from 'models/api_requests/BookingAdditionalRequestModel'
import { BookingAdditionalRequestResponseModel } from 'models/api_responses/BookingAdditionalRequestResponseModel'

import { useCallback } from 'react'
import SimpleToast from 'react-native-simple-toast'
import { useBookingApis } from 'repo/booking/BookingApis'

export const useBookingAdditinalRequest = () => {
    const { request: bookingAdditionalRequest, loading } =
        useBookingApis().addBookingAdditionalRequest

    const additionalRequest = useCallback(
        async (
            request: BookingAdditionalRequestModel,
            succesCallback?: (
                data: BookingAdditionalRequestResponseModel
            ) => void
        ) => {
            const { hasError, dataBody, errorBody, statusCode } =
                await bookingAdditionalRequest(request)

            if (hasError || dataBody === undefined) {
                if (statusCode !== 401) {
                    SimpleToast.show(
                        errorBody ?? STRINGS.common.some_thing_bad_happened
                    )
                }
            } else {
                // SimpleToast.show(dataBody.message)

                succesCallback?.(dataBody)
            }
        },
        [bookingAdditionalRequest]
    )
    return { additionalRequest, loading }
}
