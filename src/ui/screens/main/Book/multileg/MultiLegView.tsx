import { MultiSelect } from 'models/MultiSelect'
import React, { FC } from 'react'
import { BOOK_FLIGHT_TYPE } from 'ui/components/BookingCustomField'
import RequestQuoteComponent from 'ui/screens/main/Book/RequestQuoteComponent'
import { BookingData } from '../oneway/OneWayView'

type props = {
    onPress: (
        bookingData: BookingData[],
        selectedAircraft: MultiSelect[],
        selectedassociates: MultiSelect[]
    ) => void
}

const MultiLegView: FC<props> = ({}) => {
    const outBoundAndReturnDateInitial = [
        {
            id: 1,
            label: 'Select date and time (leg#1)',
            value: '',
            placeHolder: 'Select date and time (leg#1)',
            type: BOOK_FLIGHT_TYPE.SELECT_CALENDER,
        },
    ]

    return (
        <RequestQuoteComponent
            outBoundAndReturnDate={outBoundAndReturnDateInitial}
            shouldAddLeg={true}
        />
    )
}

export default MultiLegView
