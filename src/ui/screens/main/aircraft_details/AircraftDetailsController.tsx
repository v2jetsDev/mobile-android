import { STRINGS } from 'config'
import { Fleet } from 'models/api_responses/GetFleetResponseModel'
import React, { FC, useCallback, useEffect, useState } from 'react'
import SimpleToast from 'react-native-simple-toast'
import { useAircraftApis } from 'repo/aircraft/AircraftApis'
import AircraftDetailsView from './AircraftDetailsView'

type props = {
    onModalClose: () => void
    showModal: boolean
    fleet?: Fleet
    airCraftId?: number
}

const AircraftDetailsController: FC<props> = ({
    onModalClose,
    showModal,
    fleet,
    airCraftId,
}) => {
    const [airCraft, setAirCarft] = useState<Fleet>({})
    const { request: airCraftDetailsRequest, loading } =
        useAircraftApis().getAirCraftDetails

    const getAirCraftDetails = useCallback(async () => {
        const { hasError, dataBody, errorBody, statusCode } =
            await airCraftDetailsRequest(airCraftId)
        if (!hasError && dataBody !== undefined) {
            setAirCarft(dataBody.data)
        } else {
            if (statusCode !== 401) {
                SimpleToast.show(
                    errorBody ?? STRINGS.common.some_thing_bad_happened
                )
            }
        }
    }, [airCraftDetailsRequest, airCraftId])

    useEffect(() => {
        if (airCraftId) {
            getAirCraftDetails()
        }

        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [])

    return (
        <AircraftDetailsView
            showModal={showModal}
            onModalClose={onModalClose}
            fleet={fleet ?? airCraft}
            showLoader={loading ?? false}
        />
    )
}

export default AircraftDetailsController
