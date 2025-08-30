import { ListApiSuccessResponseModel } from './ListApiSuccessResponseModel'

export type GetSubscribersResponseModel =
    ListApiSuccessResponseModel<Subscriber>

export function getSubscribersFullName(item: Subscriber) {
    return item['client.firstName'] && item['client.lastName']
        ? item['client.firstName'] +
              ' ' +
              (item['client.middleName']
                  ? item['client.middleName'] + ' '
                  : '') +
              item['client.lastName']
        : item.clientEmail
}

export type Subscriber = {
    id?: number
    firstName?: string
    middleName?: string
    lastName?: string
}
