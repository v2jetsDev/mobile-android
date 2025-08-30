import { DropDownItem } from 'models/DropDownItem'

export type ContactUsApiRequestModel = {
    email?: string
    fullName?: string
    reason: DropDownItem
    message: string
}
