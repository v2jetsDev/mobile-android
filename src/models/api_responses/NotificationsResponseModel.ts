import dayjs from 'dayjs'
import relativeTime from 'dayjs/plugin/relativeTime'
import updateLocale from 'dayjs/plugin/updateLocale'
import { ListApiSuccessResponseModel } from './ListApiSuccessResponseModel'

export type NotificationsResponseModel =
    ListApiSuccessResponseModel<Notification>

export type Notification = {
    id?: number
    senderId?: number
    userId?: number
    bookingId?: number | null
    feature?: string
    module?: string
    data?: NotificationData
    isRead?: boolean
    createdAt?: string
}

export type NotificationData = {
    message?: string
    announcementId?: number
    user?: Sender
    booking?: Booking
    data?: NotificationDataInfo
    sender?: Sender
    flightId?: number
    amount?: number
    client?: Client
    lastDestinationCode: string
}

export type Booking = {
    id: number
}

export type NotificationDataInfo = {
    id: number
    total: null
    status: string
    brokerId: null
    clientId: number
    subTotal: null
    createdAt: string
    updatedAt: string
    aircraftId: null
    contractId: null
    isArchived: boolean
    aircraftName: null
    charterPrice: null
    paymentMethod: null
    paymentStatus: string
    segmentFeeTax: null
    taxPercentage: null
    brokerLastName: null
    clientLastName: string
    aircraftClassId: number
    brokerFirstName: null
    clientFirstName: string
    notifyClientType: string
    aircraftClassName: string
    isTermAndConditionRequired: boolean
    paidAmount: number
    totalAmount: number
}
export type Client = {
    id: number
    lastName: string
    firstName: string
}

export type Sender = {
    id: number
    lastName: string
    firstName: string
    email?: string
}

export function getBrokerFullName(item: Notification) {
    return item.data?.sender?.firstName + ' ' + item.data?.sender?.lastName
}
export const timeFromNow = (dateTime: string) => {
    dayjs.extend(relativeTime)

    dayjs.extend(updateLocale)

    dayjs.updateLocale('en', {
        relativeTime: {
            future: 'in %s',
            past: '%s ago',
            s: 'a few seconds',
            m: 'a minute',
            mm: '%d minutes',
            h: 'an hour ago',
            hh: '%d hours ago',
            d: 'a day ago',
            dd: '%d days ago',
            M: 'a month ago',
            MM: '%d months ago',
            y: 'a year ago',
            yy: '%d years ago',
        },
    })

    return dayjs(dateTime).fromNow(true)
}
