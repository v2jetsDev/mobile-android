export type SignInApiResponseModel = {
    message: string
    data: {
        accessToken: string
        refreshToken: string
        expiresIn: string
    }
}
