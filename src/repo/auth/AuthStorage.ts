import {
    GetUserApiResponseModel,
    User,
} from 'models/api_responses/GetUserApiResponseModel'
import * as Keychain from 'react-native-keychain'
import { AppLog } from 'utils/Util'

const key = 'user_data'

const storeUser = async (user: GetUserApiResponseModel) => {
    try {
        await Keychain.setGenericPassword(key, JSON.stringify(user))
    } catch (error: any) {
        AppLog.log(() => 'Error storing the user', error)
    }
}

const storeProfileInCurrentUser = async (profile: User) => {
    const user = await getUser()
    if (user !== undefined) {
        user.data = profile
        await storeUser(user)
    }
}

const getRefreshToken = async () => {
    try {
        const user = await getUser()
        const userRefreshToken = user?.data.refreshToken
        if (userRefreshToken === undefined) {
            throw Error('Unable to fetch user token from AsyncStorage')
        }
        return userRefreshToken
    } catch (error: any) {
        AppLog.log(() => 'Error getting the user: ', error)
    }
}

const getUser = async () => {
    try {
        const userAsString = await Keychain.getGenericPassword()
        if (typeof userAsString !== 'boolean') {
            return JSON.parse(userAsString.password) as GetUserApiResponseModel
        }
    } catch (error) {
        AppLog.warn('Error getting the user', error)
    }
}

const getUserToken = async () => {
    try {
        const user = await getUser()
        const userToken = user?.data.access_token
        if (userToken === undefined) {
            throw Error('Unable to fetch user token from AsyncStorage')
        }
        return userToken
    } catch (error: any) {
        AppLog.log(() => 'Error getting the user: ', error)
    }
}

const removeUser = async (callback?: () => void) => {
    try {
        await Keychain.resetGenericPassword()
        callback?.()
    } catch (error) {
        AppLog.warn('Error removing the user', error)
    }
}

export default {
    storeUser,
    getUser,
    removeUser,
    getUserToken,
    storeProfileInCurrentUser,
    getRefreshToken,
}
