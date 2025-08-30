import { RouteProp, useNavigation, useRoute } from '@react-navigation/native'
import { StackNavigationProp } from '@react-navigation/stack'
import React, { useCallback, useEffect, useLayoutEffect, useState } from 'react'
import { HomeStackParamList } from 'routes/HomeStack'
import HeaderLeftTextWithIcon from 'ui/components/headers/header_left_text_with_icon/HeaderLeftTextWithIcon'
import HeaderTitle from 'ui/components/headers/header_title/HeaderTitle'
// import Left from 'assets/images/left.svg'
import Left from 'ui/components/svgassets/Left'
import { COLORS, STRINGS } from 'config'
import HeaderRightTextWithIcon from 'ui/components/headers/header_right_text_with_icon/HeaderRightTextWithIcon'
// import AssociatesIcon from 'assets/images/manage_associates.svg'
import AssociatesIcon from 'ui/components/svgassets/ManageAssociates'
import ManageAssociates from 'ui/components/organisms/manage_associates/ManageAssociates'
import { MultiSelect } from 'models/MultiSelect'
import { useAssociates } from 'hooks/useAssociates'
import { useAppSelector } from 'hooks/redux'
import { RootState } from 'stores/store'
import { AssociatedClients } from 'models/api_responses/GetTripsResponseModel'
import InsuranceView from './InsuranceView'

type InsuranceNavigationProp = StackNavigationProp<
    HomeStackParamList,
    'Insurance'
>
type InsuranceRouteProp = RouteProp<HomeStackParamList, 'Insurance'>

const InsuranceController = () => {
    const [isMultiSelectAssociates, setIsMultiSelectAssociates] =
        useState<boolean>(false)
    const [associates, setAssociates] = useState<MultiSelect[]>()
    const { client } = useAppSelector((state: RootState) => state.general)
    const route = useRoute<InsuranceRouteProp>()
    const navigation = useNavigation<InsuranceNavigationProp>()
    const {
        request: getAssociates,
        associatesList,
        loading: isLoadingPB,
    } = useAssociates({
        accountType: 'associate-client',
        clientId: client?.clientId,
    })

    const filterdAssociate = useCallback(
        (items: AssociatedClients[]) => {
            let itemContainer: MultiSelect[] = []
            associatesList?.map((_item) => {
                let itemToFind = items.find(
                    (singleAssociate) => singleAssociate.userId === _item.id
                )
                let item: MultiSelect = {
                    id: _item.id ?? 0,
                    title: _item.title ?? '',
                    isSelected: itemToFind ? true : false,
                }
                itemContainer.push(item)
            })
            setAssociates(itemContainer)
        },
        [associatesList]
    )

    useLayoutEffect(() => {
        navigation.setOptions({
            headerTitle: () => <HeaderTitle text={STRINGS.insurance.title} />,
            headerLeft: () => (
                <HeaderLeftTextWithIcon
                    icon={() => <Left width={12} height={12} />}
                    text={STRINGS.common.back_btn}
                    onPress={() => {
                        navigation.goBack()
                    }}
                />
            ),
            headerRight: () => (
                <HeaderRightTextWithIcon
                    showIcon={true}
                    icon={() => (
                         <AssociatesIcon width="25" height="25" fill="#fff" />
                    )}
                    onPress={() => setIsMultiSelectAssociates(true)}
                />
            ),
            headerStyle: {
                backgroundColor: COLORS.black,
            },
        })
    }, [navigation])

    useEffect(() => {
        if (associatesList?.length) {
            filterdAssociate(route.params.booking?.associatedClients ?? [])
        }
    }, [
        associatesList,
        route.params.booking?.associatedClients,
        filterdAssociate,
    ])
    const onSubmitInsurancePolicy = (insuranceStatus: string) => {
        if (insuranceStatus === 'Decline') {
            route.params.requestModel!.applyInsurance = false
        } else {
            route.params.requestModel!.applyInsurance = true
        }
        navigation.navigate('PaymentOptions', {
            flightDetails: route.params.booking,
            requestModel: route.params.requestModel,
            insuranceStatus: insuranceStatus,
        })
    }

    useEffect(() => {
        getAssociates()
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [])
    return (
        <>
            <InsuranceView
                booking={route?.params?.booking}
                onSubmitInsurancePolicy={onSubmitInsurancePolicy}
            />
            {isMultiSelectAssociates && (
                <ManageAssociates
                    isMultiSelectAssociates={isMultiSelectAssociates}
                    setIsMultiSelectAssociates={setIsMultiSelectAssociates}
                    setAssociates={setAssociates}
                    associates={associates}
                    isModify={true}
                    bookingId={route?.params?.booking.id}
                    shouldShowProgressBar={isLoadingPB}
                />
            )}
        </>
    )
}
export default InsuranceController
