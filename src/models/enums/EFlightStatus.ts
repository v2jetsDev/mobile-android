export enum EFlightStatus {
    ON_TIME = 'confirmed',
    READY_TO_BOOK = 'contract-sent',
    CONTRACT_SIGNED = 'contract-signed',
    COMPLETED = 'completed',
    WAITING_FOR_CONTRACT = 'quote-approved',
    QUOTATION_RECEIVED = 'quotation-received',
    WAITING_FOR_QUOTE = 'waiting-for-quote',
    SUBMIT_ADDITIONAL_REQUEST = 'submit-additional-request',
    APPROVE = 'approve',
    CANCELLATION_REQUEST = 'cancellation-request',
    PAYMENT_RECEIVED = 'payment-received',
}

export type FlightStatus = {
    type: EFlightStatus
    displayText: string
}

export const FlightStatus: FlightStatus[] = [
    {
        type: EFlightStatus.ON_TIME,
        displayText: 'ON TIME',
    },
]
