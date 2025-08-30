import { usePaginatedApi } from 'hooks/usePaginatedApi'
import { AircraftType } from 'models/api_responses/GetAircraftTypeResponseModel'
import React, { FC, useEffect, useState } from 'react'
import { useAircraftApis } from 'repo/aircraft/AircraftApis'
import AircraftTypeView from './AircraftTypeView'

type props = {
    onModalClose: () => void
    showModal: boolean
    onPress?: (aircraftTypes: AircraftType[]) => void
    selectedAircrafts?: AircraftType[]
}

const AircraftTypeController: FC<props> = ({
    showModal,
    onModalClose,
    onPress,
    selectedAircrafts: selectedAirCrafts,
}) => {
    const [aircraftTypes, setAircraftTypes] = useState<AircraftType[]>()
    const [aircraftItemKey, setAircraftItemKey] = useState<number>(0)
    const {
        isLoading,
        errorMessage,
        request: getAircraftClasses,
        refetchDataFromStart,
        onPullToRefresh,
    } = useAircraftApis().getAircraftClasses(
        usePaginatedApi,
        setAircraftTypes,
        undefined,
        {
            paginate: false,
        }
    )
    const updateAircraftTypes = (_item: AircraftType) => {
        let itemToFind: AircraftType | undefined = aircraftTypes?.find(
            (_aircraftType) => _aircraftType.id === _item.id
        )
        if (itemToFind) {
            if (itemToFind.isSelected === undefined) {
                itemToFind.isSelected = false
            }
            itemToFind.isSelected = !itemToFind.isSelected
            aircraftTypes?.splice(
                aircraftTypes?.findIndex(
                    (_aircraftType) => _aircraftType.id === _item.id
                ),
                1,
                itemToFind
            )
            setAircraftItemKey((prev) => prev + 1)
        }
    }
    useEffect(() => {
        getAircraftClasses()
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [])
    useEffect(() => {
        if ((selectedAirCrafts?.length ?? 0) > 0) {
            aircraftTypes?.forEach((item, index, array) => {
                if (
                    selectedAirCrafts?.find(
                        (_aircraftType) => _aircraftType.id === item.id
                    )
                ) {
                    item.isSelected = true
                    array[index] = item
                } else {
                    array[index].isSelected = false
                }
            })
            setAircraftItemKey((prev) => prev + 1)
        }
    }, [aircraftTypes, selectedAirCrafts])

    return (
        <AircraftTypeView
            showModal={showModal}
            onModalClose={onModalClose}
            aircrafttypes={aircraftTypes ?? undefined}
            onPress={(_aircraftTypes) => onPress?.(_aircraftTypes)}
            shouldShowProgressBar={isLoading}
            pullToRefreshCallback={onPullToRefresh}
            errorMessage={errorMessage}
            retryCallback={refetchDataFromStart}
            updateAircraftTypes={updateAircraftTypes}
            aircraftItemKey={aircraftItemKey}
        />
    )
}

export default AircraftTypeController
