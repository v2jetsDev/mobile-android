import { STRINGS } from 'config'
import { usePreventDoubleTap } from 'hooks'
import { useAppDispatch } from 'hooks/redux'
import {
    SignInApiRequestModel,
    BiometricSignInApiRequestModel,
} from 'models/api_requests/SignInApiRequestModel'
import { SignInApiResponseModel } from 'models/api_responses/SignInApiResponseModel'
import React, { FC, useEffect, useRef, useState } from 'react'
import SimpleToast from 'react-native-simple-toast'
import { useAuthApis } from 'repo/auth/AuthApis'
import { resetApiClient } from 'repo/Client'
import { setUser } from 'stores/authSlice'
import { setClient, setGuest, setScopes } from 'stores/generalSlice'
import CustomAlertWithTitleAndMessage from 'ui/components/organisms/app_popup/CustomAlertWithTitleAndMessage'
import { LoginView } from 'ui/screens/auth/login/LoginView'
import AccountVerificationController from '../account_verification/AccountVerificationController'
import { jwtDecode } from 'jwt-decode'
import ReactNativeBiometrics, { BiometryTypes } from 'react-native-biometrics'
import { decode as atob } from 'base-64';

type Props = {
    onModalClose: (screenName?: string) => void
    showModal: boolean
    showCreateAccount?: boolean
}

const LoginController: FC<Props> = ({
    onModalClose,
    showModal,
    showCreateAccount,
}) => {
    const requestModel = useRef<SignInApiRequestModel>()
    const biometricRequestModel = useRef<BiometricSignInApiRequestModel>()

    const dispatch = useAppDispatch()

    const [biometricKeysExist, setBiometricKeysExist] = useState(false)
    const [shouldShowErrorDialog, setShouldShowErrorDialog] = useState(false)
    const [shouldShowAccountVerify, setShouldShowAccountVerify] =
        useState(false)

    const { request: signInRequest, loading, error } = useAuthApis().signIn
    const {
        request: biometricSignInRequest,
        loading2,
        error2,
    } = useAuthApis().biometricSignIn
    const { request: fetchUser } = useAuthApis().getUser

    useEffect(() => {
        const rnBiometrics = new ReactNativeBiometrics()
        rnBiometrics.biometricKeysExist().then((resultObject) => {
            setBiometricKeysExist(resultObject.keysExist)
        })
    }, [setBiometricKeysExist])

    const getUser = async (response: SignInApiResponseModel) => {
        const { hasError, dataBody, errorBody } = await fetchUser(undefined)
        console.log("$%$%$%$%$  ")
        if (!hasError && dataBody !== undefined) {
            console.log("FINNN   ", dataBody)
            dataBody.data.access_token = response.data.accessToken
            console.log("enter1")
            dataBody.data.refreshToken = response.data.refreshToken
            console.log("enter2")
            dispatch(setUser(dataBody))
            console.log("CCCCC   ", dataBody.data)
            dispatch(
                setClient({
                    clientId: dataBody?.data?.clientId!,
                    clientFirstName: dataBody?.data?.clientFirstName!,
                    clientLastName: dataBody?.data?.clientLastName!,
                    clientBrokerMobileNumber:
                        dataBody?.data?.clientBrokerMobileNumber!,
                    isSelected: true,
                })
            )
            dispatch(setGuest(false))
            onModalClose()
        } else {
            SimpleToast.show(
                errorBody ?? STRINGS.common.some_thing_bad_happened
            )
        }
    }
    const handleSignIn = usePreventDoubleTap(async () => {
        if (requestModel.current === undefined) {
            return
        }
        const { hasError, dataBody, errorBody, statusCode, errorData } =
            await signInRequest(requestModel.current)
        if (!hasError || dataBody !== undefined) {
            console.log("LOGGGG enter   ", dataBody.data.accessToken)
            resetApiClient(dataBody.data.accessToken)
            // console.log("LOGGGG exist step1   ", jwtDecode(dataBody.data.accessToken))
            let decodedToken: any;
            try {
                // decodedToken = jwtDecode(dataBody.data.accessToken)
                const base64Url = dataBody.data.accessToken.split('.')[1];
                const base64 = base64Url.replace(/-/g, '+').replace(/_/g, '/');
                decodedToken = JSON.parse(atob(base64));
            } catch (e) {
                console.log("EXCCC   ", e)
            }
            console.log("&&&&&      ", decodedToken)
            dispatch(setScopes(decodedToken.scopes))
            getUser(dataBody)
        } else if (statusCode === 410) {
            onModalClose()
            requestModel.current.mobileNumber = errorData.data.mobileNumber
            setShouldShowAccountVerify(true)
        } else {
            SimpleToast.show(
                errorBody ?? STRINGS.common.some_thing_bad_happened
            )
        }
    })
    const handleBiometricSignIn = usePreventDoubleTap(async () => {
        try {
            const payload = 'payload'
            const rnBiometrics = new ReactNativeBiometrics({
                allowDeviceCredentials: true,
            })

            const { success, signature } = await rnBiometrics.createSignature({
                promptMessage: 'Authenticate to continue',
                payload,
            })

            if (success) {
                biometricRequestModel.current = {
                    payload,
                    signature,
                    remember: true,
                    permission: 'client-login',
                }
                const { hasError, dataBody, errorBody, statusCode, errorData } =
                    await biometricSignInRequest(biometricRequestModel.current)

                if (!hasError || dataBody !== undefined) {
                    resetApiClient(dataBody.data.accessToken)
                    const decodedToken: any = jwtDecode(
                        dataBody.data.accessToken
                    )
                    dispatch(setScopes(decodedToken.scopes))
                    getUser(dataBody)
                } else {
                    SimpleToast.show(
                        errorBody ?? STRINGS.common.some_thing_bad_happened
                    )
                }
            } else {
                SimpleToast.show(STRINGS.biometric.failed)
            }
        } catch (error) {
            console.log(error)
            SimpleToast.show(STRINGS.biometric.errored)
        }
    })

    return (
        <>
            {showModal && (
                <LoginView
                    signIn={(values) => {
                        requestModel.current = {
                            ...values,
                        }
                        handleSignIn()
                    }}
                    biometricSignIn={handleBiometricSignIn}
                    biometricKeysExist={biometricKeysExist}
                    shouldShowProgressBar={loading}
                    showModal={showModal}
                    onModalClose={onModalClose}
                    showCreateAccount={showCreateAccount}
                />
            )}
            <CustomAlertWithTitleAndMessage
                title={'Unable to Sign In'}
                message={error ?? 'N/A'}
                shouldShow={shouldShowErrorDialog}
                hideDialogue={() => setShouldShowErrorDialog(false)}
            />
            {shouldShowAccountVerify && (
                <AccountVerificationController
                    onModalClose={() => {
                        setShouldShowAccountVerify(false)
                    }}
                    showModal={shouldShowAccountVerify}
                    userEmail={requestModel.current?.email}
                    mobileNumber={requestModel.current?.mobileNumber}
                />
            )}
        </>
    )
}

export default LoginController
