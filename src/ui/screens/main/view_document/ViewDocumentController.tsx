import React, { FC } from 'react'
import { DocumentPicker } from '../More/FrequentFliers/AddFrequentFliers/AddFrequentFliersView'
import ViewDocumentView from './ViewDocumentView'

type props = {
    onModalClose: () => void
    showModal: boolean
    document: DocumentPicker | undefined
}

const ViewDocumentController: FC<props> = ({
    onModalClose,
    showModal,
    document,
}) => {
    return (
        <ViewDocumentView
            showModal={showModal}
            onModalClose={onModalClose}
            document={document}
        />
    )
}

export default ViewDocumentController
