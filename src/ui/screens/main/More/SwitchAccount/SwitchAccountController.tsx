import React, { useCallback, useEffect, useLayoutEffect, useState } from 'react'
import SwitchAccountView from './SwitchAccountView'
import { StackNavigationProp } from '@react-navigation/stack'
import { HomeStackParamList } from 'routes/HomeStack'
import { useNavigation } from '@react-navigation/native'
// import LeftArrow from 'assets/images/left.svg'
import LeftArrow from 'ui/components/svgassets/Left'
import HeaderLeftTextWithIcon from 'ui/components/headers/header_left_text_with_icon/HeaderLeftTextWithIcon'
import { STRINGS } from 'config'
import HeaderTitle from 'ui/components/headers/header_title/HeaderTitle'
import { useAssociatesApis } from 'repo/associates/AssociatesApis'
import { EUserRoleName } from 'models/enums/EUserRoleName'
import SimpleToast from 'react-native-simple-toast'
import { Associate } from 'models/api_responses/GetAssociatesResponseModel'
import { useAppDispatch } from 'hooks/redux'
import { resetApiClient } from 'repo/Client'
import jwtDecode from 'jwt-decode'
import { setScopes } from 'stores/generalSlice'

export type SwitchAccountNavigation = StackNavigationProp<HomeStackParamList>

const SwitchAccountController = () => {
    const { request: getClientsRequest, loading } =
        useAssociatesApis().getClients
    const { request: switchClientRequest } = useAssociatesApis().switchAccount
    const navigation = useNavigation<SwitchAccountNavigation>()
    const [clients, setClients] = useState<Associate[] | undefined>()
    const dispatch = useAppDispatch()
    const getClients = useCallback(
        async (onComplete?: () => void) => {
            const { hasError, dataBody, errorBody, statusCode } =
                await getClientsRequest(EUserRoleName.CLIENT.toLowerCase())
            if (!hasError && dataBody !== undefined) {
                setClients(dataBody.data)
                onComplete?.()
            } else {
                if (statusCode !== 401) {
                    SimpleToast.show(
                        errorBody ?? STRINGS.common.some_thing_bad_happened
                    )
                }
            }
        },
        // eslint-disable-next-line react-hooks/exhaustive-deps
        []
    )
    const pullToRefreshCallback = useCallback(
        (onComplete?: () => void) => {
            getClients(onComplete)
        },
        [getClients]
    )
    const onSwitchClient = useCallback(
        async (item: Associate) => {
            const { hasError, dataBody, errorBody, statusCode } =
                await switchClientRequest(item?.clientId!)
            if (!hasError && dataBody !== undefined) {
                resetApiClient(dataBody.data.accessToken)
                const decodedToken: any = jwtDecode(dataBody.data.accessToken)
                dispatch(setScopes(decodedToken.scopes))
                navigation.reset({
                    index: 0,
                    routes: [{ name: 'HomeBase' }],
                })
            } else {
                if (statusCode !== 401) {
                    SimpleToast.show(
                        errorBody ?? STRINGS.common.some_thing_bad_happened
                    )
                }
            }
        },
        [dispatch, navigation, switchClientRequest]
    )
    useEffect(() => {
        getClients()
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [])
    useLayoutEffect(() => {
        navigation.setOptions({
            headerLeft: () => (
                <HeaderLeftTextWithIcon
                    text={STRINGS.common.back_btn}
                    icon={() => <LeftArrow width={12} height={12} />}
                    onPress={() => navigation.goBack()}
                />
            ),
            headerTitle: () => (
                <HeaderTitle
                    text={STRINGS.switchAccount.title}
                    shouldTruncate={false}
                />
            ),
        })
    }, [navigation])
    return (
        <SwitchAccountView
            Clients={clients}
            shouldShowProgressBar={loading}
            pullToRefreshCallback={pullToRefreshCallback}
            onSwitchClient={onSwitchClient}
        />
    )
}
export default SwitchAccountController
