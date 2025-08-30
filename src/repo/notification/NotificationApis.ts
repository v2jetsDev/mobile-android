import { API } from 'config'
import { usePaginatedApi } from 'hooks/usePaginatedApi'
import { Dispatch, SetStateAction } from 'react'
import { apiClient } from 'repo/Client'
import {
    Notification,
    NotificationsResponseModel,
} from 'models/api_responses/NotificationsResponseModel'
import { PaginationParamsModel } from 'hooks/usePaginatedApi/PaginationParamsModel'
import { useApi } from 'hooks/useApi'
import { MarkAsReadNotificationRequestModel } from 'models/api_requests/MarkAsReadNotificationRequestModel'
import { ContactUseApiResponseModel } from 'models/api_responses/ContactUsApiResponseModel'
import Api from 'config/Api'

function getNotifications(
    requestModel?: any,
    paginationParamsModel?: PaginationParamsModel
) {
    return apiClient.get<NotificationsResponseModel>(API.NOTIFICATION_URL, {
        ...paginationParamsModel,
        ...requestModel,
    })
}

function getNotificationCount() {
    return apiClient.get<any>(API.NOTIFICATION_COUNT)
}

function deleteAllNotifications() {
    return apiClient.delete<any>(Api.NOTIFICATION_DELETE_ALL)
}

function deleteNotification(notificationId: number) {
    return apiClient.delete<any>(Api.NOTIFICATION_URL + `/${notificationId}`)
}

function markAsReadNotification(
    requestModel: MarkAsReadNotificationRequestModel
) {
    return apiClient.put<ContactUseApiResponseModel>(Api.NOTIFICATION_URL, {
        ...requestModel,
    })
}

export const useNotificationPaginatedApis = () => {
    return {
        notification: (
            _usePaginatedApi: typeof usePaginatedApi,
            setData: Dispatch<SetStateAction<Notification[] | undefined>>,
            requestModel?: any, //it will be your request model
            paginationOverriddenModel?: PaginationParamsModel
        ) => {
            return _usePaginatedApi(
                getNotifications,
                requestModel,
                setData,
                paginationOverriddenModel
            )
        },
    }
}

export const useNotificationApis = () => {
    return {
        getNotificationCount: useApi(getNotificationCount),
        markAsReadNotification: useApi(markAsReadNotification),
        deleteAllNotifications: useApi(deleteAllNotifications),
        deleteNotification: useApi(deleteNotification),
    }
}
