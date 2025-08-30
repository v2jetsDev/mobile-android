import dayjs from 'dayjs'
import { formatDate } from 'utils/Util'

type DateTime = {
    date?: Date
    timezone_type?: number
    timezone?: string
}

export const toString = (dateTime: DateTime) => {
    return formatDate(dateTime.date?.toString(), 'MMMM D YYYY HH:mm')
}

export const timeFromNow = (dateTime: DateTime) => {
    return dayjs(dateTime.date?.toString()).fromNow(true)
}

export default DateTime
