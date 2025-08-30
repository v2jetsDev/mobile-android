import { CateringMenu } from 'models/api_responses/CateringInfoResponseModel'

export type CateringInfoRequestModel = {
    prefrence: string
    customCateringOrder?: string
    requestedCateringMenu?: CateringMenu[]
}
