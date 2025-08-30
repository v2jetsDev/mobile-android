import { DocumentPicker } from 'ui/screens/main/More/FrequentFliers/AddFrequentFliers/AddFrequentFliersView'
import { ListApiSuccessResponseModel } from './ListApiSuccessResponseModel'

export type GetFliersResponseModel = ListApiSuccessResponseModel<Flier>

export function getFliersFullName(item: Flier) {
    return (
        item.firstName +
        ' ' +
        (item.middleName ? item.middleName + ' ' : '') +
        item.lastName
    )
}

export type Flier = {
    id?: number
    clientId?: number
    firstName?: string
    middleName?: string
    lastName?: string
    gender?: string
    dateOfBirth?: Date
    weight?: string
    passportNumber?: string
    documents?: DocumentPicker[]
    email?: string
    mobileNumber?: string
    cateringDetails?: string
    address?: string
    lastTraveledAt?: string
    createdAt?: string
    updatedAt?: string
    deletedAt?: string
    flightId?: number
    isSelected?: boolean
    streetAddress1?: string
    streetAddress2?: string
    city?: string
    state?: string
    zipCode?: string
    frequentFlierIds?: (number | undefined)[]
}
