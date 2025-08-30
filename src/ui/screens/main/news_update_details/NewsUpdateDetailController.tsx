import { NewsUpdate } from 'models/api_responses/GetNewsResponseModel'
import React, { FC } from 'react'
import NewsUpdateDetailView from './NewsUpdateDetailView'

type Props = {
    onModalClose: () => void
    showModal: boolean
    item: NewsUpdate
}
const NewsUpdateDetailController: FC<Props> = ({
    onModalClose,
    showModal,
    item,
}) => {
    return (
        <NewsUpdateDetailView
            showModal={showModal}
            onModalClose={onModalClose}
            item={item}
        />
    )
}
export default NewsUpdateDetailController
