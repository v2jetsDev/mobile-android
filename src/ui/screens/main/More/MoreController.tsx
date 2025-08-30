import React, { FC, useState, useEffect } from 'react'
import MoreView from './MoreView'
import { usePreventDoubleTap } from 'hooks'
import EMoreType from 'models/enums/EMoreType'
import { useAppDispatch, useAppSelector } from 'hooks/redux'
import { logOut } from 'stores/authSlice'
import { useNavigation } from '@react-navigation/native'
import { StackNavigationProp } from '@react-navigation/stack'
import { HomeStackParamList } from 'routes/HomeStack'
import { RootState } from 'stores/store'
import EScreen from 'models/enums/EScreen'
import { STRINGS } from 'config'
import AlertWithTwoButtons from 'ui/components/organisms/app_popup/AlertWithTwoButtons'
import { useGeneralApis } from 'repo/general/GeneralApis'
import SimpleToast from 'react-native-simple-toast'

import Intercom from '@intercom/intercom-react-native'
import ReactNativeBiometrics from 'react-native-biometrics'

type prop = {}

type HomeNavigationProp = StackNavigationProp<HomeStackParamList, 'Home'>
const MoreController: FC<prop> = ({}) => {
    const dispatch = useAppDispatch()
    const rnBiometrics = new ReactNativeBiometrics()
    const navigation = useNavigation<HomeNavigationProp>()
    const { user } = useAppSelector((state: RootState) => state.auth)
    const [isVisible, setIsVisible] = useState<boolean>(false)
    const { request: deleteAccount, loading: deleteAccountLoader } =
        useGeneralApis().deleteAccount

    const enableBiometric = async () => {
        const { keysExist } = await rnBiometrics.biometricKeysExist()
        console.log('keysExist', keysExist)

        if (!keysExist) {
            const resultObject = await rnBiometrics.createKeys()

            const { publicKey } = resultObject
            console.log('publicKey', publicKey)
            // sendPublicKeyToServer(publicKey)
        }
    }

    const disableBiometric = async () => {
        const resultObject = await rnBiometrics.deleteKeys()

        const { keysDeleted } = resultObject
        console.log(keysDeleted)
        // sendPublicKeyToServer(keysDeleted)
    }

    const moveToRequiredScreen = usePreventDoubleTap((moreType: EMoreType) => {
        switch (moreType) {
            case EMoreType.UPDATE_PROFILE:
                navigation.push('SignUp', {
                    isOpenFromUpdateProfile: true,
                    requestModel: {
                        firstName: user?.firstName,
                        lastName: user?.lastName,
                        email: user?.email,
                        mobileNumber: user?.mobileNumber,
                        streetAddress1: user?.streetAddress1,
                        streetAddress2: user?.streetAddress2,
                        workMobileNumber: user?.workMobileNumber,
                        city: user?.city,
                        state: user?.state,
                        zipCode: user?.zipCode,
                        password: '',
                        dateOfBirth: user?.dateOfBirth,
                    },
                })
                return
            case EMoreType.CHANGE_PASSWORD:
                navigation.push('ChangePassword')
                break
            case EMoreType.ADD_AN_EXISTING_TRIP:
                navigation.push('AddExistingTrip')
                break
            case EMoreType.MANAGE_FREQUENT_FLIERS:
                navigation.push('FrequentFliers')
                break
            case EMoreType.MANAGE_CREDIT_CARDS:
                navigation.push('CreditCards')
                break
            case EMoreType.MANAGE_ASSOCIATES:
                navigation.push('ManageAssociates')
                break
            case EMoreType.SWITCH_ACCOUNT:
                navigation.push('SwitchAccount')
                break
            case EMoreType.MEET_THE_FLEET:
                navigation.push('MeetTheFleet')
                break
            case EMoreType.CONTACT_US:
                navigation.push('ContactUs')
                break
            case EMoreType.PRIVACY_POLICY:
                navigation.push('PrivacyPolicy', {
                    screenType: EScreen.PrivacyPolicy,
                })
                break
            case EMoreType.DELETE_ACCOUNT:
                setIsVisible(true)
                break
            case EMoreType.SUPPORT:
                Intercom.present()
                break
            case EMoreType.ENABLE_BIOMETRIC:
                enableBiometric()
                break
            case EMoreType.DISABLE_BIOMETRIC:
                disableBiometric()
                break
            case EMoreType.SIGN_OUT:
                dispatch(logOut())
                break
        }
    })

    const onDeleteAccount = async () => {
        const { hasError, dataBody, errorBody, statusCode } =
            await deleteAccount(undefined)

        if (!hasError && dataBody !== undefined) {
            SimpleToast.show(dataBody.message)
            setIsVisible(false)
            dispatch(logOut())
        } else {
            if (statusCode !== 401) {
                SimpleToast.show(
                    errorBody ?? STRINGS.common.some_thing_bad_happened
                )
            }
        }
    }
    return (
        <>
            <MoreView moveToRequiredScreen={moveToRequiredScreen} />

            <AlertWithTwoButtons
                isVisible={isVisible}
                title={STRINGS.more.delete_modal_title}
                message={STRINGS.more.delete_modal_msg}
                shouldShowCrossIcon={true}
                crossIconPress={() => {
                    setIsVisible(false)
                }}
                onRightButtonPress={() => {
                    onDeleteAccount()
                }}
                leftButtonLoader={false}
                rightButtonLoader={deleteAccountLoader}
                onLeftButtonPress={() => {
                    if (!deleteAccountLoader) {
                        setIsVisible(false)
                    }
                }}
                rightButtonText={'Yes'}
                leftButtonText={'No'}
            />
        </>
    )
}

export default MoreController
