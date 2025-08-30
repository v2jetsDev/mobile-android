import { STRINGS } from 'config'
import React, { useEffect, useLayoutEffect, useRef, useState } from 'react'
import HeaderLeftTextWithIcon from 'ui/components/headers/header_left_text_with_icon/HeaderLeftTextWithIcon'
import HeaderTitle from 'ui/components/headers/header_title/HeaderTitle'
import CreditCardsView from './CreditCardsView'
// import LeftArrow from 'assets/images/left.svg'
import LeftArrow from 'ui/components/svgassets/Left'
import { StackNavigationProp } from '@react-navigation/stack'
import { HomeStackParamList } from 'routes/HomeStack'
import { useNavigation } from '@react-navigation/native'
import { useGeneralApis } from 'repo/general/GeneralApis'
import { usePreventDoubleTap } from 'hooks'
import { CreditCard } from 'models/api_responses/GetCreditCardResponseModel'
import SimpleToast from 'react-native-simple-toast'
import { useAppSelector } from 'hooks/redux'
import { RootState } from 'stores/store'
import _ from 'lodash'
import AlertWithTwoButtons from 'ui/components/organisms/app_popup/AlertWithTwoButtons'
import { EUserRoleName } from 'models/enums/EUserRoleName'

type CreditCardsNavigationProp = StackNavigationProp<
    HomeStackParamList,
    'CreditCards'
>
const CreditCardsController = () => {
    const { user } = useAppSelector((state: RootState) => state.auth)
    const [isVisible, setIsVisible] = useState<boolean>(false)
    const { client } = useAppSelector((state: RootState) => state.general)
    const [cardData, setCardData] = useState<CreditCard[] | undefined>(
        undefined
    )
    let defaultCardId = useRef<string>()
    const {
        request: getCardsRequest,
        loading,
        error,
    } = useGeneralApis().getCards
    const { request: deleteCardsRequest, loading: deleteCardLoader } =
        useGeneralApis().deleteCard
    const { request: setDefaultCreditCard, loading: defaultCardLoader } =
        useGeneralApis().setDefaultCard
    const navigation = useNavigation<CreditCardsNavigationProp>()
    const getCards = usePreventDoubleTap(async (onComplete?: () => void) => {
        const { hasError, dataBody, errorBody, statusCode } =
            await getCardsRequest({
                user_id:
                    user?.roleName === EUserRoleName.CLIENT
                        ? user?.id
                        : client?.clientId,
            })
        if (!hasError && dataBody !== undefined) {
            setCardData(dataBody.data)
            onComplete?.()
        } else {
            onComplete?.()
            if (statusCode !== 401) {
                SimpleToast.show(
                    errorBody ?? STRINGS.common.some_thing_bad_happened
                )
            }
        }
    })

    const deleteCard = usePreventDoubleTap(async (id: string) => {
        const { hasError, dataBody, errorBody, statusCode } =
            await deleteCardsRequest({
                user_id:
                    user?.roleName === EUserRoleName.CLIENT
                        ? user?.id
                        : client?.clientId,
                paymentMethodId: id,
            })
        if (!hasError && dataBody !== undefined) {
            const filteredArray = cardData?.filter(
                (item) => item.customerPaymentProfileId !== id
            )
            setCardData(_.cloneDeep(filteredArray))
            SimpleToast.show(dataBody.message)
        } else {
            if (statusCode !== 401) {
                SimpleToast.show(
                    errorBody ?? STRINGS.common.some_thing_bad_happened
                )
            }
        }
    })

    useLayoutEffect(() => {
        navigation.setOptions({
            headerLeft: () => (
                <HeaderLeftTextWithIcon
                    text={STRINGS.common.back_btn}
                    icon={() =>  <LeftArrow width={12} height={12} />}
                    onPress={() => navigation.goBack()}
                />
            ),
            headerTitle: () => (
                <HeaderTitle
                    text={STRINGS.creditCards.title}
                    shouldTruncate={false}
                />
            ),
        })
    }, [navigation])
    const onDelete = (id: string) => {
        deleteCard(id)
    }
    useEffect(() => {
        getCards()
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [])

    const pullToRefresh = (onComplete?: () => void) => {
        getCards(onComplete)
    }

    const addCreditCrdCallBack = (card: CreditCard) => {
        setCardData((prev) => _.cloneDeep([...(prev ?? []), card]))
    }

    const retryCallBack = (onComplete?: () => void) => {
        getCards(onComplete)
    }

    const onSetDefault = async () => {
        const { hasError, dataBody, errorBody, statusCode } =
            await setDefaultCreditCard({
                paymentMethodId: defaultCardId.current ?? '',
            })
        if (!hasError && dataBody !== undefined) {
            setIsVisible(false)
            const itemToFind = cardData?.find(
                (item) =>
                    item.customerPaymentProfileId === defaultCardId.current
            )
            if (itemToFind) {
                itemToFind.isDefault = true
                cardData?.splice(
                    cardData?.findIndex(
                        (item) =>
                            item.customerPaymentProfileId ===
                            defaultCardId.current
                    ),
                    1,
                    itemToFind
                )
                setCardData(_.cloneDeep(cardData))
            }
            SimpleToast.show(dataBody.message)
            defaultCardId.current = undefined
        } else {
            if (statusCode !== 401) {
                SimpleToast.show(
                    errorBody ?? STRINGS.common.some_thing_bad_happened
                )
            }
        }
    }

    const setCardAsDefault = usePreventDoubleTap((card: CreditCard) => {
        defaultCardId.current = card.customerPaymentProfileId
        setIsVisible(true)
    })

    return (
        <>
            <CreditCardsView
                cardsData={cardData}
                shouldShowProgressBar={loading}
                onDelete={onDelete}
                deleteCardLoader={deleteCardLoader}
                getCards={pullToRefresh}
                addCreditCrdCallBack={addCreditCrdCallBack}
                error={error}
                retryCallBack={retryCallBack}
                setCardAsDefault={setCardAsDefault}
            />
            <AlertWithTwoButtons
                isVisible={isVisible}
                title={STRINGS.creditCards.modalTitle}
                message={STRINGS.creditCards.modalMessage}
                shouldShowCrossIcon={true}
                crossIconPress={() => {
                    setIsVisible(false)
                }}
                onRightButtonPress={() => {
                    onSetDefault()
                }}
                leftButtonLoader={false}
                rightButtonLoader={defaultCardLoader}
                onLeftButtonPress={() => {
                    setIsVisible(false)
                }}
                rightButtonText={'Yes'}
                leftButtonText={'No'}
            />
        </>
    )
}
export default CreditCardsController
