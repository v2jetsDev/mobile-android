import { Payment } from 'models/api_responses/GetBookingPaymentResponseModel'
import { FlightDetails } from 'models/api_responses/GetTripsResponseModel'
import React, { FC } from 'react'
import { TransactionsView } from './TransactionsView'

type Props = {
    onModalClose: (screenName?: string) => void
    showModal: boolean
    paymentDetails: Payment | undefined
    navigateToPaymentOptions?: () => void
    flightData?: FlightDetails | undefined
}

const TransactionsController: FC<Props> = ({
    onModalClose,
    showModal,
    paymentDetails,
    navigateToPaymentOptions,
    flightData,
}) => {
    return (
        <TransactionsView
            showModal={showModal}
            onModalClose={onModalClose}
            paymentDetails={paymentDetails}
            navigateToPaymentOptions={navigateToPaymentOptions}
            flightData={flightData}
        />
    )
}

export default TransactionsController
