export enum EPaymentMethod {
    CREDIT_CARD = 'credit-card',
    WIRE_TRANSFER = 'wire-transfer',
    CHECK = 'check',
    REFUND_AMOUNT = 'refund-amount',
}
export const getPaymentStatus = (ePaymentMethod: string) => {
    if (ePaymentMethod === EPaymentMethod.CREDIT_CARD) {
        return 'Credit Card'
    } else if (ePaymentMethod === EPaymentMethod.CHECK) {
        return 'Check'
    } else if (ePaymentMethod === EPaymentMethod.REFUND_AMOUNT) {
        return 'Refund Amount'
    } else if (ePaymentMethod === EPaymentMethod.WIRE_TRANSFER) {
        return 'Wire Transfer'
    } else {
        return ''
    }
}
