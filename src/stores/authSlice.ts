import * as Sentry from '@sentry/react-native'
// import Intercom from '@intercom/intercom-react-native'
import { createSlice, PayloadAction } from '@reduxjs/toolkit'

import {
    GetUserApiResponseModel,
    User,
} from 'models/api_responses/GetUserApiResponseModel'
import AuthStorage from 'repo/auth/AuthStorage'
import { resetApiClient } from 'repo/Client'
import { PushNotification } from 'utils/PushNotification'
import { AppLog, TAG } from 'utils/Util'

export interface AuthState {
    user: User | undefined
}

const initialState: AuthState = {
    user: undefined,
}

export const authSlice = createSlice({
    name: 'user',
    initialState,
    reducers: {
        setUser: (
            state,
            { payload }: PayloadAction<GetUserApiResponseModel>
        ) => {
            console.log("set user")
            let user = payload
            state.user = user.data
            AuthStorage.storeUser(user)
            Sentry.setUser({
                email: user.data.email ?? 'no.email.found@app.com',
            })
            // Intercom.loginUserWithUserAttributes({
            //     email: state.user.email,
            //     userId: state.user.id,
            //     name: state.user.firstName,
            // })
            const token = user.data.access_token

            AppLog.log(
                () => 'Resetting Authorization Token: ' + token,
                TAG.AUTHENTICATION
            )

            resetApiClient(token)
            // PushNotification.registerUser(user.data.id)
        },
        logOut: (state) => {
            state.user = undefined
            AuthStorage.removeUser(() => resetApiClient())
            // Intercom.loginUnidentifiedUser()
            // PushNotification.unRegisterUser()
        },
        setApiClient: (state, { payload }: PayloadAction<string>) => {
            AppLog.log(
                () => 'Resetting Authorization Token: ' + payload,
                TAG.AUTHENTICATION
            )
            resetApiClient(payload)
        },
        updateUserProfile: (state, { payload }: PayloadAction<User>) => {
            state.user = { ...state.user, ...payload }
            AuthStorage.storeProfileInCurrentUser({ ...state.user, ...payload })
        },
    },
})

// Action creators are generated for each case reducer function
export const { setUser, logOut, updateUserProfile, setApiClient } =
    authSlice.actions

export default authSlice.reducer
