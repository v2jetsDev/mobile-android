import React, { FC } from 'react'
import CalenderView from './CalenderView'

type props = {
    onModalClose: (selectedData?: string) => void
    showModal: boolean
    selectedDate: string
    selectedReturnDate: string
    selectedTripType: number
}

const CalenderController: FC<props> = ({
    onModalClose,
    showModal,
    selectedDate,
    selectedReturnDate,
    selectedTripType,
}) => {
    return (
        <CalenderView
            onModalClose={onModalClose}
            showModal={showModal}
            selectedDate={selectedDate}
            selectedReturnDate={selectedReturnDate}
            selectedTripType={selectedTripType}
        />
    )
}

export default CalenderController
