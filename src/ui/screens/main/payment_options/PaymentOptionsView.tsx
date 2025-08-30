import { COLORS, FONT_SIZE, SPACE } from 'config'
import Strings from 'config/Strings'
import { PaymentOption } from 'models/api_responses/GetPaymentOptionsResponseModel'
import React, { FC, useCallback, useState } from 'react'
import { ScrollView, StyleSheet, View } from 'react-native'
import { AppLabel, TEXT_TYPE } from 'ui/components/atoms/app_label/AppLabel'
import Screen from 'ui/components/atoms/Screen'
import { FlatListWithPb } from 'ui/components/organisms/flat_list/FlatListWithPb'
import ItemCard from 'ui/components/organisms/item_card/ItemCard'
import ItemPaymentOption from 'ui/components/organisms/item_payment_option/ItemPaymentOption'
import PaymentOptionsData from './PaymentOptions.json'
// import Add from 'assets/images/add.svg'
import Add from 'ui/components/svgassets/Add'
import { LinkButton } from 'ui/components/atoms/link_button/LinkButton'
import FlightQuote from 'ui/components/organisms/flight_quote/FlightQuote'
import { shadowStyleProps } from 'utils/Util'
import BottomViewWithButton from 'ui/components/atoms/bottom_view_with_button/BottomViewWithButton'
import { CreditCard } from 'models/api_responses/GetCreditCardResponseModel'
import { FlightDetails } from 'models/api_responses/GetTripsResponseModel'
import EScreen from 'models/enums/EScreen'
import { useAppSelector } from 'hooks/redux'
import { RootState } from 'stores/store'

type props = {
    onSubmit: () => void
    onPressAddCard: () => void
    cardsData: CreditCard[] | undefined
    loading: boolean
    setSelectedCard: (card: CreditCard) => void
    didSelectPaymentOption: (option: string) => void
    updatePaymentMethodLoader: boolean
    booking: FlightDetails | undefined
    insuranceStatus: string
    submitCount: Number
}

const PaymentOptionsView: FC<props> = ({
    onSubmit,
    onPressAddCard,
    cardsData,
    loading,
    setSelectedCard,
    didSelectPaymentOption,
    updatePaymentMethodLoader,
    booking,
    insuranceStatus,
    submitCount,
}) => {
    const [isSelected, setIsSelected] = useState<number>(-1)
    const [selectedCardIndex, setSelectedCardIndex] = useState<number>(-1)
    const { scopes } = useAppSelector((state: RootState) => state.general)
    const renderItem = useCallback(
        ({ item, index }: { item: PaymentOption; index: number }) => {
            return (
                <ItemPaymentOption
                    item={item}
                    onPress={() => {
                        setIsSelected(index)
                        didSelectPaymentOption(item.key)
                    }}
                    isSelected={index === isSelected}
                    totalAmount={booking?.total ?? 0}
                    index={index}
                    disable={
                        scopes?.includes('associate-client') ? true : false
                    }
                    value={isSelected}
                    submitCount={submitCount}
                />
            )
        },
        [
            booking?.total,
            didSelectPaymentOption,
            isSelected,
            scopes,
            submitCount,
        ]
    )

    const cardRenderItem = useCallback(
        ({ item, index }: { item: CreditCard; index: number }) => {
            return (
                <ItemCard
                    item={item}
                    shouldShowDeleteIcon={false}
                    onPress={() => {
                        setSelectedCardIndex(index)
                        setSelectedCard(item)
                    }}
                    disable={scopes?.includes('associate-client')}
                    isSelected={
                        selectedCardIndex !== -1
                            ? index === selectedCardIndex
                            : item.isDefault
                    }
                    value={
                        item.isDefault && selectedCardIndex === -1
                            ? index
                            : selectedCardIndex
                    }
                    submitCount={submitCount}
                />
            )
        },
        [scopes, selectedCardIndex, setSelectedCard, submitCount]
    )
    return (
        <>
            <Screen style={styles.container}>
                <View style={{ flex: 1 }}>
                    <ScrollView
                        showsVerticalScrollIndicator={false}
                        style={{ flex: 1 }}
                        contentContainerStyle={{
                            paddingHorizontal: SPACE.lg,
                        }}
                    >
                        <AppLabel
                            text={Strings.paymentOptions.paymentMethod}
                            textType={TEXT_TYPE.BOLD}
                            style={[styles.title]}
                        />
                        <FlatListWithPb
                            data={PaymentOptionsData.data}
                            renderItem={renderItem}
                            shouldShowProgressBar={false}
                            isAllDataLoaded={true}
                            scrollEnabled={false}
                            listKey="1"
                            showsVerticalScrollIndicator={false}
                            style={[styles.flatlist]}
                            ItemSeparatorComponent={() => (
                                <View style={[styles.flatListBorders]} />
                            )}
                            contentContainerStyle={[{}]}
                        />
                        <AppLabel
                            text={Strings.paymentOptions.creditCard}
                            textType={TEXT_TYPE.BOLD}
                            style={[styles.creditCard]}
                        />
                        <FlatListWithPb
                            data={cardsData}
                            renderItem={cardRenderItem}
                            scrollEnabled={true}
                            shouldShowProgressBar={loading}
                            shouldShowNoRecordView={false}
                            style={[styles.cardsFlatlist]}
                            contentContainerStyle={{ flex: 1 }}
                        />
                        <View style={styles.addCreditCardContainer}>
                            <LinkButton
                                text={Strings.paymentOptions.addNewCard}
                                leftIcon={() => (
                                    <Add
                                        width={11}
                                        height={11}
                                        fill={
                                            scopes?.includes('associate-client')
                                                ? COLORS.theme?.interface['400']
                                                : COLORS.theme?.primaryColor
                                        }
                                    />
                                )}
                                textType={TEXT_TYPE.SEMI_BOLD}
                                textStyle={[
                                    styles.addPassengerTextStyle,
                                    scopes?.includes('associate-client')
                                        ? { color: COLORS.grey_normal }
                                        : { color: COLORS.red2 },
                                ]}
                                onPress={onPressAddCard}
                                disabled={
                                    scopes?.includes('associate-client')
                                        ? true
                                        : false
                                }
                            />
                        </View>
                        <AppLabel
                            text={Strings.reviewQuote.invoice_breakdown}
                            textType={TEXT_TYPE.SEMI_BOLD}
                            style={{
                                fontSize: FONT_SIZE.xl,
                                marginTop: SPACE._2xl,
                            }}
                        />

                        {booking && (
                            <View style={[styles.flightQuateContainer]}>
                                <FlightQuote
                                    booking={booking}
                                    eScreen={EScreen.InsurancePolicy}
                                    insuranceStatus={insuranceStatus}
                                />
                            </View>
                        )}
                    </ScrollView>
                </View>
                {!scopes?.includes('associate-client') && (
                    <BottomViewWithButton
                        text={Strings.common.submit}
                        onPress={onSubmit}
                        shouldShowProgressBar={updatePaymentMethodLoader}
                    />
                )}
            </Screen>
        </>
    )
}

export default PaymentOptionsView

const styles = StyleSheet.create({
    container: {
        flex: 1,
    },
    title: {
        fontSize: FONT_SIZE.lg,
        marginTop: SPACE.lg,
    },
    flatlist: {
        marginTop: SPACE.md,
        borderRadius: SPACE.xs,
        overflow: 'hidden',
        borderWidth: 0.5,
        borderColor: COLORS.theme?.interface[200],
    },
    flatListBorders: {
        borderBottomWidth: 1,
        borderBottomColor: COLORS.theme?.interface[200],
    },
    creditCard: {
        fontSize: FONT_SIZE.lg,
        marginTop: SPACE._2xl,
    },
    addCreditCardContainer: {
        justifyContent: 'space-between',
        marginTop: SPACE.sm,
    },
    passengerLabel: { fontSize: FONT_SIZE.lg },
    addPassengerTextStyle: {
        fontSize: FONT_SIZE._2xs,
    },
    buttonText: {
        color: COLORS.white,
        fontSize: FONT_SIZE.sm,
    },
    button: {
        borderRadius: 6,
    },
    bottomText: {
        color: COLORS.black,
        fontSize: FONT_SIZE._2xs,
        marginTop: -10,
        paddingHorizontal: SPACE._2xl,
    },
    flightQuateContainer: { marginBottom: SPACE.lg },
    bottomView: {
        bottom: 0,
        backgroundColor: COLORS.white,
        position: 'absolute',
        height: 90,
        width: '100%',
        paddingHorizontal: SPACE._2xl,
        justifyContent: 'center',
        ...shadowStyleProps,
        elevation: 5,
    },
    cardsFlatlist: { flex: 1, marginTop: SPACE.md },
    itineraryLabelContainer: {
        paddingTop: SPACE.lg,
    },
    itineraryLabel: {
        fontSize: FONT_SIZE.xs,
        textTransform: 'uppercase',
    },
    ticketContainer: {
        paddingTop: SPACE.lg,
    },
    itemSeparator: {
        width: '100%',
        height: 1,
        paddingTop: SPACE.md,
    },
})
