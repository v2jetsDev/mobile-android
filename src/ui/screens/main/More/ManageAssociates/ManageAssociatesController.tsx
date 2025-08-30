import { useNavigation } from '@react-navigation/native'
import { StackNavigationProp } from '@react-navigation/stack'
import { EVENT, STRINGS } from 'config'
import React, { useCallback, useEffect, useLayoutEffect, useState } from 'react'
// import LeftArrow from 'assets/images/left.svg'
import LeftArrow from 'ui/components/svgassets/Left'
import { HomeStackParamList } from 'routes/HomeStack'
import HeaderLeftTextWithIcon from 'ui/components/headers/header_left_text_with_icon/HeaderLeftTextWithIcon'
import HeaderTitle from 'ui/components/headers/header_title/HeaderTitle'
import ManageAssociatesView from './ManageAssociatesView'
import { Associate } from 'models/api_responses/GetAssociatesResponseModel'
import EventBus from 'react-native-event-bus'
import { useAppSelector } from 'hooks/redux'
import { RootState } from 'stores/store'
import { getAssociatescall } from 'hooks/useAssociates'
import { useApi } from 'hooks/useApi'
import SimpleToast from 'react-native-simple-toast'
import { usePreventDoubleTap } from 'hooks'
import { useAssociatesApis } from 'repo/associates/AssociatesApis'
import AlertWithTwoButtons from 'ui/components/organisms/app_popup/AlertWithTwoButtons'

export type AssociatesNavigation = StackNavigationProp<
    HomeStackParamList,
    'FrequentFliers'
>
const ManageAssociatesController = () => {
    const [associates, setAssociates] = useState<Associate[] | undefined>()
    const [shouldRemoveAssociate, setShouldRemoveAssociate] = useState(false)
    const [deleteItem, setDeleteItem] = useState<Associate>()
    const { client } = useAppSelector((state: RootState) => state.general)
    const { request: deleteAssociateRequest, loading: deleteLoading } =
        useAssociatesApis().deleteAssociate
    const { request, loading } = useApi(getAssociatescall)
    const navigation = useNavigation<AssociatesNavigation>()
    const getAssociates = useCallback(
        async (onComplete?: () => void) => {
            const { hasError, dataBody, errorBody, statusCode } = await request(
                {
                    accountType: 'associate-client',
                    clientId: client?.clientId,
                }
            )
            if (!hasError && dataBody !== undefined) {
                setAssociates(dataBody.data)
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
    const onDeleteAssociate = usePreventDoubleTap(async () => {
        const { hasError, dataBody, errorBody, statusCode } =
            await deleteAssociateRequest(deleteItem?.id!)
        if (!hasError && dataBody !== undefined) {
            const filteredArray = associates?.filter(
                (_item) => _item.id !== deleteItem?.id!
            )
            setAssociates(filteredArray)
            setShouldRemoveAssociate(false)
            SimpleToast.show(dataBody.message)
        } else {
            if (statusCode !== 401) {
                SimpleToast.show(
                    errorBody ?? STRINGS.common.some_thing_bad_happened
                )
            }
        }
    })
    const associateActions = useCallback(
        (data: Associate) => {
            let find = associates?.find((e: Associate) => e.id === data?.id)
            if (find) {
                associates?.splice(
                    associates?.findIndex((e: Associate) => e.id === data?.id),
                    1,
                    data
                )
            } else {
                associates?.unshift({ ...data })
            }
        },
        [associates]
    )

    const pullToRefreshCallback = useCallback(
        (onComplete?: () => void) => {
            getAssociates(onComplete)
        },
        [getAssociates]
    )
    useEffect(() => {
        EventBus.getInstance().addListener(
            EVENT.ASSOCIATE_ACTIONS,
            associateActions
        )

        return () => EventBus.getInstance().removeListener(associateActions)
    }, [associateActions])

    useEffect(() => {
        getAssociates()
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [])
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
                    text={STRINGS.ManageAssociates.title}
                    shouldTruncate={false}
                />
            ),
        })
    }, [navigation])
    return (
        <>
            <ManageAssociatesView
                Associates={associates}
                shouldShowProgressBar={loading}
                pullToRefreshCallback={pullToRefreshCallback}
                onDelete={(item) => {
                    setDeleteItem(item)
                    setShouldRemoveAssociate(true)
                }}
            />
            <AlertWithTwoButtons
                isVisible={shouldRemoveAssociate}
                title={STRINGS.ManageAssociates.remove_popup_title}
                message={
                    STRINGS.ManageAssociates.remove_popup_desc +
                    ' ' +
                    deleteItem?.firstName +
                    ' ' +
                    deleteItem?.lastName +
                    ' ' +
                    'from sub accounts?'
                }
                shouldShowCrossIcon={true}
                crossIconPress={() => setShouldRemoveAssociate(false)}
                onRightButtonPress={onDeleteAssociate}
                onLeftButtonPress={() => setShouldRemoveAssociate(false)}
                rightButtonText={STRINGS.ManageAssociates.remove}
                leftButtonText={STRINGS.ManageAssociates.cancel}
                rightButtonLoader={deleteLoading}
            />
        </>
    )
}
export default ManageAssociatesController
