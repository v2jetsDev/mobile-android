import React, { FC, useLayoutEffect, useRef, useState } from 'react'
import { usePreventDoubleTap } from 'hooks'
import { SignUpView } from './SignUpView'
// import LeftArrow from 'assets/images/left.svg'
import LeftArrow from 'ui/components/svgassets/Left'
import { useAuthApis } from 'repo/auth/AuthApis'
import AccountVerificationController from 'ui/screens/auth/account_verification/AccountVerificationController'
import SimpleToast from 'react-native-simple-toast'
import { STRINGS } from 'config'
import { useNavigation, useRoute } from '@react-navigation/native'
import { StackNavigationProp, StackScreenProps } from '@react-navigation/stack'
import { AuthStackParamList } from 'routes'
import { HomeStackParamList } from 'routes/HomeStack'
import HeaderLeftTextWithIcon from 'ui/components/headers/header_left_text_with_icon/HeaderLeftTextWithIcon'
import { SignUpApiRequestModel } from 'models/api_requests/SignUpApiRequestModel'
import HeaderTitle from 'ui/components/headers/header_title/HeaderTitle'
import { useAppDispatch, useAppSelector } from 'hooks/redux'
import { setUser } from 'stores/authSlice'
import { setBrokerId, setGuest } from 'stores/generalSlice'
import AuthStorage from 'repo/auth/AuthStorage'
import { RootState } from 'stores/store'

type Props = {
    onModalClose: (screenName?: string) => void
    showModal: boolean
}
type SignUpNavigationProp = StackScreenProps<AuthStackParamList, 'SignUp'>
type UpdateProfileNavigationProp = StackNavigationProp<
    HomeStackParamList,
    'SignUp'
>
const SignUpController: FC<Props> = ({ onModalClose, showModal }) => {
    const navigation = useNavigation<UpdateProfileNavigationProp>()
    const signUpRequestModel = useRef<SignUpApiRequestModel>()
    const dispatch = useAppDispatch()
    const [shouldShowAccountVerify, setShouldShowAccountVerify] =
        useState(false)
    const { request: signUpRequest, loading } = useAuthApis().signUp
    const { request: updateProfileRequest, loading: updateLoading } =
        useAuthApis().updateProfile
    const { params } = useRoute<SignUpNavigationProp['route']>()
    const { brokerId } = useAppSelector((state: RootState) => state.general)
    const { isOpenFromUpdateProfile } = params ?? {
        isOpenFromUpdateProfile: false,
    }
    const { requestModel } = params ?? {
        requestModel: undefined,
    }
    const { request: fetchUser } = useAuthApis().getUser
    const getUser = async () => {
        const { hasError, dataBody, errorBody } = await fetchUser(undefined)
        if (!hasError && dataBody !== undefined) {
            const accessToken = await AuthStorage.getUserToken()
            const refreshToken = await AuthStorage.getRefreshToken()
            dataBody.data.access_token = accessToken
            dataBody.data.refreshToken = refreshToken
            dispatch(setUser(dataBody))
            dispatch(setGuest(false))
        } else {
            SimpleToast.show(
                errorBody ?? STRINGS.common.some_thing_bad_happened
            )
        }
    }

    const handleSignUp = usePreventDoubleTap(async () => {
        if (signUpRequestModel.current === undefined) {
            return
        }
        signUpRequestModel.current.brokerId = brokerId ?? undefined
        const { hasError, dataBody, errorBody } = await signUpRequest(
            signUpRequestModel.current
        )

        if (!hasError || !dataBody === undefined) {
            onModalClose()
            setShouldShowAccountVerify(true)
            dispatch(setBrokerId(undefined))
        } else {
            SimpleToast.show(
                errorBody ?? STRINGS.common.some_thing_bad_happened
            )
        }
    })
    const updateProfile = usePreventDoubleTap(async () => {
        if (signUpRequestModel.current === undefined) {
            return
        }
        const { hasError, dataBody, errorBody } = await updateProfileRequest(
            signUpRequestModel.current
        )
        if (!hasError || dataBody !== undefined) {
            getUser()
            SimpleToast.show(dataBody.message)
            navigation.goBack()
        } else {
            SimpleToast.show(
                errorBody ?? STRINGS.common.some_thing_bad_happened
            )
        }
    })
    useLayoutEffect(() => {
        navigation.setOptions({
            headerLeft: () => (
                <HeaderLeftTextWithIcon
                    text={STRINGS.common.back_btn}
                    icon={() =>  <LeftArrow width={12} height={12} />}
                    onPress={() => navigation.goBack()}
                />
            ),
            headerTitle: () => (
                <HeaderTitle
                    text={STRINGS.updateProfile.title}
                    shouldTruncate={false}
                />
            ),
        })
    }, [navigation, isOpenFromUpdateProfile])

    return (
        <>
            {(isOpenFromUpdateProfile || showModal) && (
                <SignUpView
                    signUp={(values) => {
                        signUpRequestModel.current = {
                            ...values,
                        }
                        isOpenFromUpdateProfile
                            ? updateProfile()
                            : handleSignUp()
                    }}
                    shouldShowProgressBar={
                        isOpenFromUpdateProfile ? updateLoading : loading
                    }
                    showModal={showModal}
                    onModalClose={onModalClose}
                    isOpenFromUpdateProfile={isOpenFromUpdateProfile}
                    preFilledRequestModel={requestModel}
                />
            )}
            {shouldShowAccountVerify && (
                <AccountVerificationController
                    onModalClose={() => {
                        setShouldShowAccountVerify(false)
                    }}
                    showModal={shouldShowAccountVerify}
                    userEmail={signUpRequestModel.current?.email}
                    mobileNumber={signUpRequestModel.current?.mobileNumber}
                />
            )}
        </>
    )
}

export default SignUpController
