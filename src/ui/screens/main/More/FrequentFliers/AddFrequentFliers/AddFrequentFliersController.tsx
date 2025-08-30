import AddFrequentFliersView, { DocumentPicker } from './AddFrequentFliersView'
import React, { FC, useRef, useState } from 'react'
import { useFrequentFliersApis } from 'repo/fliers/FrequentFliersApis'
import { usePreventDoubleTap } from 'hooks'
import { PassengerTabParamList } from 'routes/PassengerTabParamList'
import { RouteProp, useNavigation, useRoute } from '@react-navigation/native'
import { BottomTabNavigationProp } from '@react-navigation/bottom-tabs'
import SimpleToast from 'react-native-simple-toast'
import { STRINGS, EVENT } from 'config'
import EventBus from 'react-native-event-bus'
import { Flier } from 'models/api_responses/GetFliersResponseModel'
import BottomSheetItem from 'models/BottomSheetItem'
import { useAppSelector } from 'hooks/redux'
import { RootState } from 'stores/store'

type Props = {
    onModalClose: () => void
    showModal: boolean
    onModifyFlyer?: Flier
}

type PassengerRouteProp = RouteProp<PassengerTabParamList, 'AddPassenger'>

type PassengerTabNavigationProps = BottomTabNavigationProp<
    PassengerTabParamList,
    'AddPassenger'
>
const AddFrequentFliersController: FC<Props> = ({
    onModalClose,
    showModal,
    onModifyFlyer,
}) => {
    const navigation = useNavigation<PassengerTabNavigationProps>()
    const requestModel = useRef<Flier>()
    const { client } = useAppSelector((state: RootState) => state.general)
    const { request: addFlyerRequest, loading } =
        useFrequentFliersApis().addFlyer

    const { request: updateFlyerRequest, loading: updateFlyerLoading } =
        useFrequentFliersApis().updateFlyer

    const { request: addPassenger, loading: addPassengerLoader } =
        useFrequentFliersApis().addPassenger

    const route = useRoute<PassengerRouteProp>()
    const renderInModal = route?.params ? route.params.requiredModal : true

    const [key, setKey] = useState(1)

    const imageUploadOptions: BottomSheetItem[] = [
        { title: 'Open Camera', id: 1 },
        { title: 'Select From Library', id: 2 },
        { title: 'Select From Camera Roll', id: 3 },
    ]

    //Add Flyer
    const handleAddPassengerApi = usePreventDoubleTap(async () => {
        if (requestModel.current === undefined) {
            return
        }

        const { hasError, dataBody, errorBody, statusCode } =
            await addPassenger(requestModel.current)

        if (!hasError || dataBody !== undefined) {
            setKey((prev) => prev + 1)
            let data = dataBody.data?.[0] as Flier
            navigation.getParent()?.goBack()
            if (data) {
                data.isSelected = true
                EventBus.getInstance().fireEvent(EVENT.ADD_FREQUENT_FLIER, data)
            }
        } else {
            if (statusCode !== 401) {
                SimpleToast.show(
                    errorBody ?? STRINGS.common.some_thing_bad_happened
                )
            }
        }
    })

    //Add Flyer
    const addFlyer = usePreventDoubleTap(async () => {
        if (requestModel.current === undefined) {
            return
        }
        requestModel.current.clientId = client?.clientId ?? undefined
        const { hasError, dataBody, errorBody, statusCode } =
            await addFlyerRequest(requestModel.current)
        if (!hasError || dataBody !== undefined) {
            onModalClose()
            EventBus.getInstance().fireEvent(
                EVENT.ADD_FREQUENT_FLIER,
                dataBody?.data
            )
        } else {
            if (statusCode !== 401) {
                SimpleToast.show(
                    errorBody ?? STRINGS.common.some_thing_bad_happened
                )
            }
        }
    })

    //Update Flyer
    const updateFlyer = usePreventDoubleTap(async () => {
        if (requestModel.current === undefined) {
            return
        }
        requestModel.current.id = onModifyFlyer?.id
        requestModel.current.clientId = client?.clientId ?? undefined
        const { hasError, dataBody, errorBody, statusCode } =
            await updateFlyerRequest(requestModel.current)
        if (!hasError || dataBody !== undefined) {
            EventBus.getInstance().fireEvent(
                EVENT.ADD_FREQUENT_FLIER,
                dataBody?.data
            )
            onModalClose()
        } else {
            if (statusCode !== 401) {
                SimpleToast.show(
                    errorBody ?? STRINGS.common.some_thing_bad_happened
                )
            }
        }
    })

    return (
        <AddFrequentFliersView
            onAddFlyer={(values, selectedDocuments: DocumentPicker[]) => {
                requestModel.current = values
                requestModel.current.documents = [].concat.apply(
                    [],
                    selectedDocuments?.map((item: any) => item?.data ?? item)
                )
                if (!renderInModal) {
                    requestModel.current.flightId = route?.params?.flightId
                    requestModel.current.clientId =
                        client?.clientId ?? undefined
                    handleAddPassengerApi()
                } else {
                    requestModel.current.flightId = undefined
                    onModifyFlyer?.id ? updateFlyer() : addFlyer()
                }
            }}
            onModifyFlyer={onModifyFlyer}
            onModalClose={onModalClose}
            showModal={showModal}
            shouldShowProgressBar={
                onModifyFlyer?.id
                    ? updateFlyerLoading
                    : loading || addPassengerLoader
            }
            renderInModal={renderInModal ?? true}
            key={key}
            imageUploadOptions={imageUploadOptions}
        />
    )
}
export default AddFrequentFliersController
