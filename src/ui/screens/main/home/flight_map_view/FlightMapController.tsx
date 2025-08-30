import React, { FC } from 'react'
import FlightMapView from './FlightMapView'

type props = {
    onModalClose: (screenName?: string) => void
    showModal: boolean
    coordinates: number[][]
}

const FlightMapController: FC<props> = ({
    onModalClose,
    showModal,
    coordinates,
}) => {
    return (
        <FlightMapView
            onModalClose={onModalClose}
            showModal={showModal}
            coordinates={coordinates}
        />
    )
}

export default FlightMapController
