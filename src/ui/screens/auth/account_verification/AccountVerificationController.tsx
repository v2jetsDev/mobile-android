import React, { FC } from 'react'
import { AccountVerificationView } from 'ui/screens/auth/account_verification/AccountVerificationView'
import { usePreventDoubleTap } from 'hooks'
import { setUser } from 'stores/authSlice'
import { useAppDispatch } from 'hooks/redux'
import { useAuthApis } from 'repo/auth/AuthApis'
import { setGuest } from 'stores/generalSlice'
import SimpleToast from 'react-native-simple-toast'
import { STRINGS } from 'config'
import { resetApiClient } from 'repo/Client'

type Props = {
    onModalClose: () => void
    showModal: boolean
    userEmail?: string
    mobileNumber?: string
}

const AccountVerificationController: FC<Props> = ({
    onModalClose,
    showModal,
    userEmail,
    mobileNumber,
}) => {
    const dispatch = useAppDispatch()

    const { request: accountVerificationRequest, loading } =
        useAuthApis().verification
    const { request: resendVerificationRequest } =
        useAuthApis().resendVerification

    const { request: fetchUser } = useAuthApis().getUser

    const getUser = async (accessToken: string, refreshToken: string) => {
        const { hasError, dataBody, errorBody } = await fetchUser(undefined)
        if (!hasError && dataBody !== undefined) {
            dataBody.data.access_token = accessToken
            dataBody.data.refreshToken = refreshToken
            dispatch(setUser(dataBody))
            dispatch(setGuest(false))
            onModalClose()
        } else {
            SimpleToast.show(
                errorBody ?? STRINGS.common.some_thing_bad_happened
            )
        }
    }

    const handleAccountVerification = usePreventDoubleTap(
        async (code: string) => {
            const { hasError, dataBody, errorBody, statusCode } =
                await accountVerificationRequest({
                    verificationCode: code,
                    email: userEmail,
                })

            if (!hasError || !dataBody === undefined) {
                resetApiClient(dataBody.data.accessToken)
                getUser(dataBody.data.accessToken, dataBody.data.refreshToken)
            } else {
                if (statusCode !== 401) {
                    SimpleToast.show(
                        errorBody ?? STRINGS.common.some_thing_bad_happened
                    )
                }
            }
        }
    )

    const handleResendVerificationCode = usePreventDoubleTap(async () => {
        const { hasError, dataBody, errorBody } =
            await resendVerificationRequest({
                email: userEmail,
            })

        if (!hasError || !dataBody === undefined) {
            SimpleToast.show(dataBody?.message)
        } else {
            SimpleToast.show(
                errorBody ?? STRINGS.common.some_thing_bad_happened
            )
        }
    })

    return (
        <AccountVerificationView
            showModal={showModal}
            onModalClose={onModalClose}
            verifiedCallBack={handleAccountVerification}
            shouldShowProgressBar={loading}
            mobileNumber={mobileNumber}
            resendVerificationCode={handleResendVerificationCode}
        />
    )
}

export default AccountVerificationController
