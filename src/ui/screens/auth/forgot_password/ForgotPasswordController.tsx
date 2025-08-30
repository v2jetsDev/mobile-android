import { STRINGS } from 'config'
import { usePreventDoubleTap } from 'hooks'
import { SignInApiRequestModel } from 'models/api_requests/SignInApiRequestModel'
import React, { FC, useRef, useState } from 'react'
import { useAuthApis } from 'repo/auth/AuthApis'
import { VerifyCodeView } from './VerifyCodeView'
import { ForgotPasswordView } from './ForgotPasswordView'
import SimpleToast from 'react-native-simple-toast'

import { useNavigation } from '@react-navigation/native'
import { StackNavigationProp } from '@react-navigation/stack'

import { AuthStackParamList } from './AuthStack'

type Props = {
    showModal: boolean
    onModalClose: (screenName?: string) => void
}

type authNavigation = StackNavigationProp<AuthStackParamList, 'Splash'>

const ForgotPasswordController: FC<Props> = ({ showModal, onModalClose }) => {
    const navigation = useNavigation<authNavigation>()

    const requestModel = useRef<SignInApiRequestModel>()

    const [email, setEmail] = useState(null)
    const [mobileNumber, setMobileNumber] = useState(null)
    const [isMobileNumber, setIsMobileNumber] = useState(false)
    const [apiErrorMessage, setApiErrorMessage] = useState(null)
 

    const { request: forgotPasswordRequest, loading } =
        useAuthApis().forgotPassword
    const { request: verificationCodeValidationRequest } =
        useAuthApis().validation

    const handleForgotPassword = usePreventDoubleTap(async () => {
        if (requestModel === undefined) {
            return
        }
        const { hasError, dataBody, errorBody } = await forgotPasswordRequest(
            requestModel.current!
        )
        if (hasError && dataBody === undefined) {
            setApiErrorMessage(errorBody ?? Null)
        } else {
            setIsMobileNumber(requestModel.current.isMobileNumber)
            if (requestModel.current.isMobileNumber) {
                setMobileNumber(requestModel.current.mobileNumber)
            } else {
                setEmail(requestModel.current.email)
            }
            // setFieldsDisable(true)
        }
    })

    const handleVerificationCodeValidation = usePreventDoubleTap(
        async (code: string) => {
            const { hasError, dataBody, errorBody, statusCode } =
                await verificationCodeValidationRequest({
                    verificationCode: code,
                    email,
                    mobileNumber,
                    isMobileNumber,
                })

            if (!hasError || !dataBody === undefined) {
 
                navigation.navigate('ChangePassword', {
                    token: dataBody.data.passwordToken,
                })
            } else {
                if (statusCode !== 401) {
                    setApiErrorMessage(errorBody ?? STRINGS.common.some_thing_bad_happened)
                }
            }
        }
    )

    return (
        <>
            {!email && !mobileNumber && (
                <ForgotPasswordView
                    forgotPassword={(values: SignInApiRequestModel) => {
                        requestModel.current = values
                        handleForgotPassword()
                    }}
                    shouldShowProgressBar={loading}
                    showModal={showModal}
                    onModalClose={(screenName) => {
                        // setFieldsDisable(false)
                        onModalClose(screenName)
                    }}
                    // areFieldsDisabled={disabledFields}
                    resendEmail={() => handleForgotPassword()}
                    email={email}
                    mobileNumber={mobileNumber}
                    isMobileNumber={isMobileNumber}
                    apiErrorMessage={apiErrorMessage}
                    setApiErrorMessage={setApiErrorMessage}
                />
            )}
            {email || mobileNumber ? (
               <VerifyCodeView
                   showModal={showModal}
                   onModalClose={onModalClose}
                   verifiedCallBack={handleVerificationCodeValidation}
                   shouldShowProgressBar={loading}
                   email={email}
                   mobileNumber={mobileNumber}
                   isMobileNumber={isMobileNumber}
                   setIsMobileNumber={setIsMobileNumber} 
                   setEmail={setEmail}  //  Pass setEmail
                   setMobileNumber={setMobileNumber} // Pass setMobileNumber
                   forgotPassword={(values: SignInApiRequestModel) => {
                       requestModel.current = values
                       handleForgotPassword()
                   }}
               />            ) : null}
        </>
    )
}

export default ForgotPasswordController
