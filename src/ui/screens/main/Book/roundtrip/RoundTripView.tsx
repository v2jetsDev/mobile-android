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

export type BookFlightListModel = {
    id: number
    label: string
    value: string
    placeHolder: string
    type: BOOK_FLIGHT_TYPE
}

const RoundTripView: FC<props> = ({}) => {
    const outBoundAndReturnDateInitial = [
        {
            id: 1,
            label: 'Select outbound date and time',
            value: '',
            placeHolder: 'Select outbound date and time',
            type: BOOK_FLIGHT_TYPE.SELECT_CALENDER,
        },
        {
            id: 2,
            label: 'Select return date and time',
            value: '',
            placeHolder: 'Select return date and time',
            type: BOOK_FLIGHT_TYPE.SELECT_CALENDER,
        },
    ]
    return (
        <RequestQuoteComponent
            outBoundAndReturnDate={outBoundAndReturnDateInitial}
        />
    )
}

export default RoundTripView
