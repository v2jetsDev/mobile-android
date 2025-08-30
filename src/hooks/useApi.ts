/* eslint-disable max-depth */
import { ApiResponse } from 'apisauce'
import { ApiErrorResponseModel } from 'models/api_responses/ApiErrorResponseModel'
import { PaginationParamsModel } from 'hooks/usePaginatedApi/PaginationParamsModel'
import { useRef, useState } from 'react'
import { AppLog, TAG } from 'utils/Util'
import AuthStorage from 'repo/auth/AuthStorage'
import { apiClient, resetApiClient } from 'repo/Client'
import Env from 'envs/env'
import { useAppDispatch } from './redux'
import { logOut } from 'stores/authSlice'
import jwtDecode from 'jwt-decode'

export type ApiMethodType<T, U, V> =
    | ((args: T, params?: PaginationParamsModel) => Promise<ApiResponse<U, V>>)
    | ((params?: PaginationParamsModel) => Promise<ApiResponse<U, V>>)

export const useApi = <
    T,
    U,
    V extends ApiErrorResponseModel = ApiErrorResponseModel
>(
    apiFunc: ApiMethodType<T, U, V>,
    shouldChangeLoadingStatusUponSuccessfullCompletion: boolean = true
) => {
    const [data, setData] = useState<U | undefined>(undefined)
    const [error, setError] = useState<string | undefined>(undefined)
    const [loading, setLoading] = useState(false)
    const dispatch = useAppDispatch()

    type RequestReturnType =
        | {
              hasError: false
              errorBody?: undefined
              dataBody: U
              statusCode?: number
          }
        | {
              hasError: true
              errorBody: string
              dataBody?: undefined
              statusCode?: number
          }

    const request = async (
        args: T,
        params?: PaginationParamsModel,
        shouldUpdateStates: boolean = true
    ): Promise<RequestReturnType> => {
        if (shouldUpdateStates) {
            setLoading(true)
            setError(undefined)
        }

        AppLog.log(() => 'Request Body:', TAG.API)
        AppLog.log(() => JSON.stringify(args), TAG.API)

        let response: any
        try {
            response = await apiFunc(args, params)
        } catch (e) {
            AppLog.bug('Error while calling apiFunc(...args): ')
            AppLog.bug(e)
        }

        AppLog.log(() => 'Response Body:', TAG.API)
        AppLog.log(
            () => response?.config?.url + ': ' + JSON.stringify(response),
            TAG.API
        )

        if (!response?.ok) {
            // move user to login screen if the token has expired
            let errorBody: string = ''
            if (response?.status === 401) {
                const user = await AuthStorage.getUser()
                const refreshToken = user?.data.refreshToken
                if (user) {
                    if (refreshToken) {
                        let decodedToken: any = jwtDecode(refreshToken)
                        let currentDate = new Date()
                        AppLog.log(
                            () =>
                                'Decoding token: ' +
                                JSON.stringify(decodedToken),
                            TAG.API
                        )
                        // JWT exp is in seconds
                        if (decodedToken.exp * 1000 < currentDate.getTime()) {
                            AppLog.log(
                                () => 'Refresh Token also expired.',
                                TAG.API
                            )
                            errorBody = 'Token Expired'
                            dispatch(logOut())
                        } else {
                            resetApiClient(refreshToken)
                            const _data = await apiClient.post<any>(
                                `${Env.BASE_URL}api/auth/refresh`
                            )
                            AppLog.log(
                                () =>
                                    'Refresh token API: ' +
                                    JSON.stringify(_data),
                                TAG.API
                            )
                            const res = _data.data
                            if (
                                res &&
                                Object.values(res).length > 0 &&
                                res.token
                            ) {
                                user!.data.access_token = res.token.accessToken
                                user!.data.refreshToken = res.token.refreshToken
                                AuthStorage.storeUser(user!)
                                resetApiClient()
                                try {
                                    response = await apiFunc(args, params)
                                    AppLog.log(
                                        () =>
                                            'API Call after 401: ' +
                                            JSON.stringify(response),
                                        TAG.API
                                    )
                                } catch (e) {
                                    AppLog.bug(
                                        'Error while calling apiFunc(...args): '
                                    )
                                    AppLog.bug(e)
                                }
                            } else {
                                errorBody = 'Token Expired'
                                dispatch(logOut())
                            }
                        }
                    }
                }
            } else {
                errorBody = getErrorMessage(response.data)
            }
            if (shouldUpdateStates) {
                setError(errorBody)
                setLoading(false)
            }
            if (response.ok) {
                let dataBody = response.data
                return {
                    hasError: false,
                    dataBody,
                    statusCode: response?.status,
                }
            } else {
                let errorData = response.data
                return {
                    hasError: true,
                    errorBody,
                    errorData,
                    statusCode: response?.status,
                }
            }
        } else {
            let dataBody = response.data
            if (shouldUpdateStates) {
                setData(dataBody)
                if (shouldChangeLoadingStatusUponSuccessfullCompletion) {
                    setLoading(false)
                }
            }
            return { hasError: false, dataBody, statusCode: response?.status }
        }
    }

    const result = useRef({ data, error, loading, request })
    Object.assign(result.current, { data, error, loading, request })

    const getErrorMessage = (response: any) => {
        //this line response?.response?.data
        //returns response for world pay on response code 428

        let message =
            response?.message ??
            'An unexpected error occurred. Please check your internet connection'
        if (response?.errors) {
            message = ''
            Object.values(response.errors).map((value) => {
                message += (value as string) + ' '
            })
        }
        return message
    }

    return result.current
}
