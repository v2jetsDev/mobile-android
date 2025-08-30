import { EPaymentMethod } from 'models/enums/EPaymentMethod'
import { ApiSuccessResponseModel } from './ApiSuccessResponseModel'

export type GetBookingPaymentResponseModel = ApiSuccessResponseModel<Payment>

export interface Payment {
    id: number
    bookingId: number
    clientId: number
    brokerId: null
    transactions: any[]
    stripePaymentId: null
    status: string
    totalAmount: number
    paidAmount: number
    paymentMethodId: string
    paymentMethod: string
    isRefunded: boolean
    releasedAt: null
    amountHeld: number
    amountHeldAt: null
    refundedAmount: number
    creditCardProcessingFee: number
    createdAt: Date
    updatedAt: Date
    invoiceTransactions: InvoiceTransaction[]
}

export interface InvoiceTransaction {
    id: number
    transactionId: string
    bookingId: number
    paymentId: number
    amount: number
    status: string
    paymentMethod: EPaymentMethod
    createdAt: Date
}
