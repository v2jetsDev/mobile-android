import { COLORS, FONT_SIZE, SPACE, STRINGS } from 'config'
import React, { FC, useCallback, useState } from 'react'
import { StyleSheet, View } from 'react-native'
import { AppLabel, TEXT_TYPE } from 'ui/components/atoms/app_label/AppLabel'
import Screen from 'ui/components/atoms/Screen'
// import Add from 'assets/images/add.svg'
import Add from 'ui/components/svgassets/Add'
import { FlatListWithPb } from 'ui/components/organisms/flat_list/FlatListWithPb'
import ItemCard from 'ui/components/organisms/item_card/ItemCard'
import { LinkButton } from 'ui/components/atoms/link_button/LinkButton'
import AddCreditCardController from './AddCreditCard/AddCreditCardController'
import { shadowStyleProps } from 'utils/Util'
import { CreditCard } from 'models/api_responses/GetCreditCardResponseModel'
import FlatListEmptyState from 'ui/components/organisms/flatlist_empty_state/FlatListEmptyState'
// import EmptyStateImage from 'assets/images/ic_notification_empty_state.svg'
import EmptyStateImage from 'ui/components/svgassets/IcNotificationEmptyState'
import { useAppSelector } from 'hooks/redux'
import { RootState } from 'stores/store'

type Props = {
    cardsData: CreditCard[] | undefined
    shouldShowProgressBar: boolean
    onDelete: (id: string) => void
    deleteCardLoader: boolean
    getCards: () => void
    addCreditCrdCallBack: (card: CreditCard) => void
    error: string | undefined
    retryCallBack?: () => void
    setCardAsDefault: (card: CreditCard) => void
}
const CreditCardsView: FC<Props> = ({
    shouldShowProgressBar,
    cardsData,
    onDelete,
    deleteCardLoader,
    getCards,
    addCreditCrdCallBack,
    error,
    retryCallBack,
    setCardAsDefault,
}) => {
    const [showModal, setShowModal] = useState(false)
    const [itemToDelete, setItemToDelete] = useState<number>(0)
    const { scopes } = useAppSelector((state: RootState) => state.general)
    const renderItem = useCallback(
        ({ item, index }: { item: CreditCard; index: number }) => {
            return (
                <ItemCard
                    item={item}
                    onDelete={(id) => {
                        onDelete(id)
                        setItemToDelete(index)
                    }}
                    deleteCardLoader={deleteCardLoader}
                    shouldDelete={itemToDelete === index}
                    onLongPress={() => setCardAsDefault(item)}
                    disable={
                        scopes?.includes('associate-client') ? true : false
                    }
                />
            )
        },
        [deleteCardLoader, itemToDelete, onDelete, scopes, setCardAsDefault]
    )

    return (
        <Screen style={styles.container} requiresSafeArea={false}>
            <View
                style={[
                    styles.cardView,
                    scopes?.includes('associate-client') && {
                        backgroundColor: COLORS.theme?.secondaryBackground,
                    },
                ]}
            >
                <LinkButton
                    text={STRINGS.creditCards.add_credit_card}
                    leftIcon={() =>  <Add />}
                    textType={TEXT_TYPE.BOLD}
                    textStyle={[
                        scopes?.includes('associate-client')
                            ? {
                                  color: COLORS.white,
                              }
                            : { color: COLORS.theme?.primaryColor },
                    ]}
                    viewStyle={styles.viewStyle}
                    onPress={() => setShowModal(true)}
                    disabled={
                        scopes?.includes('associate-client') ? true : false
                    }
                />
            </View>
            {(cardsData ?? [])?.length > 0 && (
                <AppLabel
                    text={STRINGS.creditCards.topMessage}
                    style={[styles.topMessage]}
                    numberOfLines={0}
                />
            )}
            <FlatListWithPb
                data={cardsData}
                renderItem={renderItem}
                shouldShowNoRecordView={true}
                style={{ flex: 1 }}
                shouldShowProgressBar={shouldShowProgressBar}
                showsVerticalScrollIndicator={false}
                pullToRefreshCallback={getCards}
                error={error}
                retryCallback={retryCallBack}
                contentContainerStyle={{
                    paddingVertical: SPACE.lg,
                    paddingHorizontal: SPACE.lg,
                }}
                noRecordFoundImage={
                    <FlatListEmptyState
                        title={STRINGS.emptyStates.searchAirports_title}
                        image={() => (
                             <EmptyStateImage width={180} height={78} />
                           
                        )}
                    />
                }
            />
            {showModal && (
                <AddCreditCardController
                    showModal={showModal}
                    onModalClose={() => setShowModal(false)}
                    addCreditCrdCallBack={addCreditCrdCallBack}
                />
            )}
        </Screen>
    )
}
export default CreditCardsView
const styles = StyleSheet.create({
    container: {
        paddingTop: SPACE.lg,
        flex: 1,
    },
    buttonStyle: {
        backgroundColor: COLORS.theme?.interface[50],
        borderRadius: 6,
        borderWidth: 0.5,
        borderColor: COLORS.theme?.borderColor,
    },
    cardView: {
        marginHorizontal: SPACE.lg,
        paddingVertical: SPACE.md,
        backgroundColor: COLORS.theme?.primaryBackground,
        borderRadius: 10,
        ...shadowStyleProps,
    },
    viewStyle: { alignSelf: 'center' },
    topMessage: {
        marginHorizontal: SPACE.lg,
        marginTop: SPACE.xs,
        color: COLORS.red2,
        fontSize: FONT_SIZE._3xs,
    },
})
