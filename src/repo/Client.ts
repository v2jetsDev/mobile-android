import { create } from 'apisauce'
import { API } from 'config'
import { AppLog } from 'utils/Util'
import AuthStorage from 'repo/auth/AuthStorage'
import Env from 'envs/env'

export const apiClient = create({
    baseURL: API.BASE_URL + API.API_URL,
    headers: { 'User-Agent': 'com.v2jets.client' },
})

export const signatureClient = create({
    baseURL: Env.SIGNATURE_URL + API.API_URL,
})

resetApiClient()

function clientsInNeedOfTokens() {
    return [apiClient]
}

export function resetApiClient(providedAuthToken?: string) {
    clientsInNeedOfTokens().forEach((it) => {
        it.addAsyncRequestTransform(async (request) => {
            request.headers.accept = 'application/json'

            const authToken =
                providedAuthToken ?? (await AuthStorage.getUserToken())

            AppLog.log(() => 'Authorization Token: ' + authToken, 'auth')
            if (authToken === undefined) {
                return
            }

            request.headers.Authorization = 'Bearer ' + authToken
        })
    })
}
