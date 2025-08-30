import jwtDecode from 'jwt-decode'
import ChangePasswordView from './ChangePasswordView'
import React, { useLayoutEffect, useRef } from 'react'
import HeaderLeftTextWithIcon from 'ui/components/headers/header_left_text_with_icon/HeaderLeftTextWithIcon'
import HeaderTitle from 'ui/components/headers/header_title/HeaderTitle'
import { COLORS, STRINGS } from 'config'
// import LeftArrow from 'assets/images/left.svg'
import LeftArrow from 'ui/components/svgassets/Left'
import { RouteProp, useNavigation, useRoute } from '@react-navigation/native'
import { StackNavigationProp } from '@react-navigation/stack'
import { usePreventDoubleTap } from 'hooks'
import { resetApiClient } from 'repo/Client'
import { useAuthApis } from 'repo/auth/AuthApis'
import SimpleToast from 'react-native-simple-toast'
import { AuthStackParamList } from 'routes'
import { SignUpApiRequestModel } from 'models/api_requests/SignUpApiRequestModel'
import { SignInApiResponseModel } from 'models/api_responses/SignInApiResponseModel'
import { HomeStackParamList } from 'routes/HomeStack'
import {
    setDynamicLink,
    setClient,
    setGuest,
    setScopes,
} from 'stores/generalSlice'
import { setUser } from 'stores/authSlice'
import { useAppDispatch } from 'hooks/redux'

type HomeNavigationProp = StackNavigationProp<
    HomeStackParamList,
    'ChangePassword'
>
type AuthNavigationProp = StackNavigationProp<
    AuthStackParamList,
    'ChangePassword'
>
type AuthRouteProp = RouteProp<AuthStackParamList, 'ChangePassword'>
const ChangePasswordController = () => {
    const route = useRoute<AuthRouteProp>()
    const { request: setPassword, loading: resetLoading } =
        useAuthApis().resetPassword
    const { request: updatePasswordRequest, loading } =
        useAuthApis().updatePassword
    const { request: fetchUser } = useAuthApis().getUser
    const homeNavigation = useNavigation<HomeNavigationProp>()
    const navigation = useNavigation<AuthNavigationProp>()
    const requestModel = useRef<SignUpApiRequestModel>()
    const dispatch = useAppDispatch()

    const getUser = async (response: SignInApiResponseModel) => {
        const { hasError, dataBody, errorBody } = await fetchUser(undefined)
        if (!hasError && dataBody !== undefined) {
            dataBody.data.access_token = response.data.accessToken
            dataBody.data.refreshToken = response.data.refreshToken
            dispatch(setUser(dataBody))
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
        } else {
            SimpleToast.show(
                errorBody ?? STRINGS.common.some_thing_bad_happened
            )
        }
    }

    useLayoutEffect(() => {
        navigation.setOptions({
            headerStyle: { backgroundColor: COLORS.black },
            headerLeft: () => (
                <HeaderLeftTextWithIcon
                    text={STRINGS.common.back_btn}
                    icon={() =>  <LeftArrow width={12} height={12} />}
                    onPress={() => {
                        if (route?.params?.token) {
                            dispatch(setDynamicLink(undefined))
                            navigation.goBack()
                        } else {
                            homeNavigation.goBack()
                        }
                    }}
                />
            ),
            headerTitle: () => (
                <HeaderTitle
                    text={STRINGS.changePassword.title}
                    shouldTruncate={false}
                />
            ),
        })
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [navigation])

    const onUpdate = usePreventDoubleTap(async () => {
        if (requestModel.current === undefined) {
            return
        }
        const { hasError, dataBody, errorBody, statusCode } =
            await updatePasswordRequest(requestModel.current)
        if (!hasError || dataBody !== undefined) {
            SimpleToast.show(dataBody.message)
            navigation.goBack()
        } else {
            if (statusCode !== 401) {
                SimpleToast.show(
                    errorBody ?? STRINGS.common.some_thing_bad_happened
                )
            }
        }
    })

    const resetPassword = usePreventDoubleTap(async () => {
        if (requestModel.current === undefined) {
            return
        }

        requestModel.current.token = route?.params?.token
        const { hasError, dataBody, errorBody, statusCode } = await setPassword(
            requestModel.current
        )
        if (!hasError || dataBody !== undefined) {
            resetApiClient(dataBody.data.accessToken)
            const decodedToken: any = jwtDecode(dataBody.data.accessToken)
            dispatch(setScopes(decodedToken.scopes))
            getUser(dataBody)
            dispatch(setDynamicLink(undefined))
        } else {
            if (statusCode !== 401) {
                SimpleToast.show(
                    errorBody ?? STRINGS.common.some_thing_bad_happened
                )
            }
        }
    })
    return (
        <ChangePasswordView
            update={(values) => {
                requestModel.current = values
                route?.params ? resetPassword() : onUpdate()
            }}
            shouldShowProgressBar={loading}
            passwordToken={route?.params?.token}
            resetLoading={resetLoading}
        />
    )
}
export default ChangePasswordController
