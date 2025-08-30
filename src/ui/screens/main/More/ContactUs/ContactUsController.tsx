import { useNavigation } from '@react-navigation/native'
import { StackNavigationProp } from '@react-navigation/stack'
import { STRINGS } from 'config'
import React, { useLayoutEffect, useRef } from 'react'
import { HomeStackParamList } from 'routes/HomeStack'
import HeaderLeftTextWithIcon from 'ui/components/headers/header_left_text_with_icon/HeaderLeftTextWithIcon'
import ContactUsView from './ContactUsView'
// import LeftArrow from 'assets/images/left.svg'
import LeftArrow from 'ui/components/svgassets/Left'
import { usePreventDoubleTap } from 'hooks'
import HeaderTitle from 'ui/components/headers/header_title/HeaderTitle'
import { ContactUsApiRequestModel } from 'models/api_requests/ContactUsApiRequestModel'
import SimpleToast from 'react-native-simple-toast'
import { RootState } from 'stores/store'
import { useAppSelector } from 'hooks/redux'
import { getUserFullName } from 'models/api_responses/GetUserApiResponseModel'
import { useGeneralApis } from 'repo/general/GeneralApis'

export type ContactUsNavigation = StackNavigationProp<
    HomeStackParamList,
    'Home'
>
const ContactUsController = () => {
    const navigation = useNavigation<ContactUsNavigation>()
    const requestModel = useRef<ContactUsApiRequestModel>()
    const { user } = useAppSelector((state: RootState) => state.auth)
    const { isGuest } = useAppSelector((state: RootState) => state.general)
    const { request: contactUsRequest, loading } = useGeneralApis().contactUs
    const handleSubmit = usePreventDoubleTap(async () => {
        if (!isGuest) {
            requestModel.current!.fullName = getUserFullName(
                user?.firstName!,
                user?.lastName!
            )
            requestModel.current!.email = user?.email
        }
        if (requestModel.current === undefined) {
            return
        }
        const { hasError, dataBody, errorBody, statusCode } =
            await contactUsRequest(requestModel.current)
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

        navigation.goBack()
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
                    text={STRINGS.contactUs.title}
                    shouldTruncate={false}
                />
            ),
        })
    }, [navigation])

    return (
        <ContactUsView
            submit={(values) => {
                requestModel.current = values
                handleSubmit()
            }}
            shouldShowProgressBar={loading}
        />
    )
}
export default ContactUsController
