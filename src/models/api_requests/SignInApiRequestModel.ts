export type SignInApiRequestModel = {
    email: string
    password: string
    remember: boolean
    permission: string
}

export type BiometricSignInApiRequestModel = {
    payload: string
    signature: string
}
