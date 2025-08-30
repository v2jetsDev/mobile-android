import React, { FC } from 'react'
import GuestUserView from './GuestUserView'

type prop = {
    onModalClose: (screenName?: string) => void
    showModal: boolean
}

const GuestUserController: FC<prop> = ({ onModalClose, showModal }) => {
    return <GuestUserView onModalClose={onModalClose} showModal={showModal} />
}

export default GuestUserController
