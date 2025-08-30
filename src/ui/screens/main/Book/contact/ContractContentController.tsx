import { FC, useCallback, useEffect, useLayoutEffect, useState } from 'react'
import { StackNavigationProp } from '@react-navigation/stack'
import { HomeStackParamList } from 'routes/HomeStack'
import { RouteProp, useNavigation, useRoute } from '@react-navigation/native'
import { STRINGS } from 'config'
import SimpleToast from 'react-native-simple-toast'
import { useBookingApis } from 'repo/booking/BookingApis'
import ContractContentView from 'ui/screens/main/Book/contact/ContractContentView'
import React from 'react'
import HeaderLeftTextWithIcon from 'ui/components/headers/header_left_text_with_icon/HeaderLeftTextWithIcon'
import HeaderTitle from 'ui/components/headers/header_title/HeaderTitle'
// import Left from 'assets/images/left.svg'
import Left from 'ui/components/svgassets/Left'

type prop = {}

type HomeNavigationProp = StackNavigationProp<
    HomeStackParamList,
    'ContractContent'
>
type HomeRouteProp = RouteProp<HomeStackParamList, 'ContractContent'>

export type ContractContentNavigation = StackNavigationProp<
    HomeStackParamList,
    'ContractContent'
>
const ContractContentController: FC<prop> = ({}) => {
    const navigation = useNavigation<HomeNavigationProp>()
    const params = useRoute<HomeRouteProp>()?.params

    const [contract, setContract] = useState<string>('')

    const { request: getBookingRequest, loading } = useBookingApis().getBooking

    useLayoutEffect(() => {
        navigation.setOptions({
            headerTitle: () => <HeaderTitle text={STRINGS.Contract.title} />,
            headerLeft: () => (
                <HeaderLeftTextWithIcon
                    icon={() =>  <Left width={12} height={12} />
                        }
                    text={STRINGS.common.back_btn}
                    onPress={() => {
                        navigation.goBack()
                    }}
                />
            ),
        })
    }, [navigation])

    const getBooking = useCallback(async () => {
        const { hasError, dataBody, errorBody, statusCode } =
            await getBookingRequest({
                id: params?.bookingId,
                contract: true,
            })
        if (!hasError || dataBody !== undefined) {
            setContract(dataBody?.data?.contract ?? '')
        } else {
            if (statusCode !== 401) {
                SimpleToast.show(
                    errorBody ?? STRINGS.common.some_thing_bad_happened
                )
            }
        }
    }, [getBookingRequest, params?.bookingId])

    useEffect(() => {
        getBooking()
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [])

    return <ContractContentView contract={contract} loading={loading} />
}

export default ContractContentController
