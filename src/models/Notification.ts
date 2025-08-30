import NotificationType from './enums/NotificationType'

type Notification = {
    userId: number
    clientId?: number
    bookingId: string
    data: string
    notificationId: number
    module: string
    feature: NotificationType
    senderId: number
}

export default Notification
