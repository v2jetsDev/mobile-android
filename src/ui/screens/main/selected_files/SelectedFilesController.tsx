import React, { FC, useRef, useState } from 'react'
import { DocumentPicker } from '../More/FrequentFliers/AddFrequentFliers/AddFrequentFliersView'
import ViewDocumentController from '../view_document/ViewDocumentController'
import SelectedFilesView from './SelectedFilesView'

type props = {
    onModalClose: () => void
    showModal: boolean
    selectedFiles: DocumentPicker[]
    onDeleteItem: (file: DocumentPicker) => void
}

const SelectedFilesController: FC<props> = ({
    onModalClose,
    showModal,
    selectedFiles,
    onDeleteItem,
}) => {
    const [showDocumentView, setShowDocumentView] = useState<boolean>(false)
    let selectedDocument = useRef<DocumentPicker>()

    const navigateToDocumentView = (document: DocumentPicker) => {
        onModalClose()
        selectedDocument.current = document
        setShowDocumentView(true)
    }

    return (
        <>
            {showModal && (
                <SelectedFilesView
                    onModalClose={onModalClose}
                    showModal={showModal}
                    selectedFiles={selectedFiles}
                    onDeleteItem={onDeleteItem}
                    navigateToDocumentView={navigateToDocumentView}
                />
            )}
            {showDocumentView && (
                <ViewDocumentController
                    onModalClose={() => setShowDocumentView(false)}
                    showModal={showDocumentView}
                    document={selectedDocument.current}
                />
            )}
        </>
    )
}

export default SelectedFilesController
