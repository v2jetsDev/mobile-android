import { FC, useEffect, useLayoutEffect, useState } from 'react'
import { StackNavigationProp } from '@react-navigation/stack'
import { HomeStackParamList } from 'routes/HomeStack'
import { RouteProp, useNavigation, useRoute } from '@react-navigation/native'
import { STRINGS } from 'config'
import SimpleToast from 'react-native-simple-toast'
import { ViewContractResponseModel } from 'models/api_responses/ViewContractResponseModel'
import React from 'react'
import HeaderLeftTextWithIcon from 'ui/components/headers/header_left_text_with_icon/HeaderLeftTextWithIcon'
import HeaderTitle from 'ui/components/headers/header_title/HeaderTitle'
// import Left from 'assets/images/left.svg'
import Left from 'ui/components/svgassets/Left'
import { useGeneralApis } from 'repo/general/GeneralApis'
import PrivacyPolicyView from './PrivacyPolicyView'
import Strings from 'config/Strings'
import EScreen from 'models/enums/EScreen'

type prop = {}

type HomeNavigationProp = StackNavigationProp<
    HomeStackParamList,
    'PrivacyPolicy'
>
type StaticContentRouteProp = RouteProp<HomeStackParamList, 'PrivacyPolicy'>
const PrivacyPolicyController: FC<prop> = ({}) => {
    const route = useRoute<StaticContentRouteProp>()
    const navigation = useNavigation<HomeNavigationProp>()
    const [privacyPolicyData, setPrivacyPolicyData] =
        useState<ViewContractResponseModel>()
    const { request: privacyPolicyRequest, loading } =
        useGeneralApis().privacyPolicy

    useLayoutEffect(() => {
        navigation.setOptions({
            headerTitle: () => (
                <HeaderTitle
                    text={
                        route?.params?.screenType === EScreen.CancellationPolicy
                            ? Strings.flightDetails.flight_cancellation_policy
                            : Strings.PrivacyPolicy.title
                    }
                    shouldTruncate={false}
                />
            ),
            headerLeft: () => (
                <HeaderLeftTextWithIcon
                    icon={() =>  <Left width={12} height={12} />}
                    text={STRINGS.common.back_btn}
                    onPress={() => {
                        navigation.goBack()
                    }}
                />
            ),
        })
    }, [navigation, route])

    const getPrivacyPolicy = async () => {
        const { hasError, dataBody, errorBody, statusCode } =
            await privacyPolicyRequest(undefined)
            console.log("DATPPPP   ", statusCode)
        if (!hasError || dataBody !== undefined) {
            setPrivacyPolicyData(dataBody)
        } else {
            if (statusCode !== 401) {
                SimpleToast.show(
                    errorBody ?? STRINGS.common.some_thing_bad_happened
                )
            }
        }
    }

    useEffect(() => {
        if (route?.params?.screenType !== EScreen.CancellationPolicy) {
            getPrivacyPolicy()
        }
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [])

    return (
        <PrivacyPolicyView
            privacyPolicyData={privacyPolicyData}
            loading={loading}
            screenType={route?.params?.screenType ?? undefined}
        />
    )
}

export default PrivacyPolicyController
