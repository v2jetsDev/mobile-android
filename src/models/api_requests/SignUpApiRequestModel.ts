export type SignUpApiRequestModel = {
    firstName?: string
    lastName?: string
    email?: string
    workMobileNumber?: string
    mobileNumber?: string
    password?: string
    brokerId?: number

    //update_password
    oldPassword?: string
    newPassword?: string
    confirmPassword?: string

    //update_profile
    streetAddress1?: string
    streetAddress2?: string
    city?: string
    state?: string
    zipCode?: string

    //reset password
    token?: string
    dateOfBirth?: string
    isMFARequired?: boolean
 
}
