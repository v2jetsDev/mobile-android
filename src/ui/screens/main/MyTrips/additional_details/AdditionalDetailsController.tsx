import { BottomTabNavigationProp } from '@react-navigation/bottom-tabs'
import { useNavigation } from '@react-navigation/native'
import { usePreventDoubleTap } from 'hooks'
import { EAdditionDetails } from 'models/enums/EAdditionalDetails'
import React, { FC, useCallback, useRef } from 'react'
import { HomeBottomBarParamList } from 'routes/HomeBottomBar'
import { AdditionalDetailsView } from './AdditionalDetailsView'
import { BookingAdditionalRequestModel } from 'models/api_requests/BookingAdditionalRequestModel'
import { BookingAdditionalRequestResponseModel } from 'models/api_responses/BookingAdditionalRequestResponseModel'
import { useBookingAdditinalRequest } from 'hooks/useBookingAdditionalRequest'
import EventBus from 'react-native-event-bus'
import { EVENT } from 'config'
import { TicketDetail } from 'models/api_responses/GetTripsResponseModel'
import { EFlightStatus } from 'models/enums/EFlightStatus'
import { setBookingAlertStatus } from 'stores/generalSlice'
import { useAppDispatch, useAppSelector } from 'hooks/redux'
import { RootState } from 'stores/store'

type Props = {
    onModalClose: () => void
    showModal: boolean
    additionalDetails?: EAdditionDetails
    ticket?: TicketDetail
}

export type BottomBarNavigation =
    BottomTabNavigationProp<HomeBottomBarParamList>

const AdditionalDetailsController: FC<Props> = ({
    onModalClose,
    showModal,
    additionalDetails,
    ticket,
}) => {
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    const bottomBarNavigation = useNavigation<BottomBarNavigation>()
    const requestModel = useRef<BookingAdditionalRequestModel>({})
    const { additionalRequest, loading } = useBookingAdditinalRequest()
    const dispatch = useAppDispatch()
    const { client } = useAppSelector((state: RootState) => state.general)
    const successCallback = useCallback(
        // eslint-disable-next-line @typescript-eslint/no-unused-vars
        (databody: BookingAdditionalRequestResponseModel) => {
            // bottomBarNavigation.navigate('MyTrips', {
            //     isFrom: EScreen.BOOKING,
            // })

            EventBus.getInstance().fireEvent(
                EVENT.FLIGHT_ADDITIONAL_DETAILS,
                requestModel.current
            )

            dispatch(
                setBookingAlertStatus(EFlightStatus.SUBMIT_ADDITIONAL_REQUEST)
            )

            onModalClose()
        },
        [dispatch, onModalClose]
    )

    const submitNotes = usePreventDoubleTap(async () => {
        additionalRequest(requestModel.current, successCallback)
    })

    return (
        <AdditionalDetailsView
            addNotes={(message) => {
                requestModel.current.clientId = client?.clientId ?? undefined
                requestModel.current.id = ticket?.id
                if (
                    additionalDetails ===
                    EAdditionDetails.ADDITIONAL_INSTRUCTION
                ) {
                    requestModel.current.additionalNotes = message
                } else {
                    requestModel.current.groundTransportation = [message]
                }
                submitNotes()
            }}
            showModal={showModal}
            onModalClose={onModalClose}
            additionalDetails={additionalDetails}
            shouldShowProgressBar={loading}
            initialValue={
                additionalDetails === EAdditionDetails.ADDITIONAL_INSTRUCTION
                    ? ticket?.clientNotes?.additionalNotes ?? ''
                    : ticket?.clientNotes?.groundTransportation?.[0] ?? ''
            }
        />
    )
}
export default AdditionalDetailsController
