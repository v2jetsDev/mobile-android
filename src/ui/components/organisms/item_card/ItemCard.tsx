import React from 'react'
import { FC } from 'react'
import { ActivityIndicator, Pressable, StyleSheet, View } from 'react-native'
import { AppLabel, TEXT_TYPE } from 'ui/components/atoms/app_label/AppLabel'
import { COLORS, FONT_SIZE, SPACE } from 'config'
import Trash from '../../svgassets/Trash'
import { shadowStyleProps } from 'utils/Util'
import { CreditCard } from 'models/api_responses/GetCreditCardResponseModel'
import AmericanExpress from 'ui/components/svgassets/AmericanExpress'
import DiscoverCard from '../../svgassets/DiscoverCard'
import MasterCard from 'ui/components/svgassets/MasterCard'
import VisaCard from '../../svgassets/VisaCard'
import Amex from 'assets/images/amex.svg'
import JCB from 'assets/images/jcb.svg'
import UnionPay from 'assets/images/unionpay.svg'
import RadioOn from 'ui/components/svgassets/IcnRadioOn'
import RadioOff from 'ui/components/svgassets/IcnRadioOff'
import RadioError from 'ui/components/svgassets/IcnRadioError'


type props = {
    item: CreditCard
    shouldShowDeleteIcon?: boolean
    onDelete?: (id: string) => void
    deleteCardLoader?: boolean
    shouldDelete?: boolean
    isSelected?: boolean
    onPress?: () => void
    onLongPress?: () => void
    disable?: boolean
    value: Number
    submitCount: Number
}

export const getCardImage = (item: CreditCard) => {
    let brand: string = item.cardType
    if (brand === 'visa') {
        return <VisaCard style={[styles.cardImage]} />
    } else if (brand === 'discover') {
        return <DiscoverCard style={[styles.cardImage]} />
    } else if (brand === 'mastercard') {
        return <MasterCard style={[styles.cardImage]} />
    } else if (brand === 'americanexpress') {
        return  <AmericanExpress style={[styles.cardImage]} />
    } else if (brand === 'amex') {
        return <></> // <Amex style={[styles.cardImage]} />
    } else if (brand === 'unionpay') {
        return <></> // <UnionPay style={[styles.cardImage]} />
    } else if (brand === 'jcb') {
        return <></> // <JCB style={[styles.cardImage]} />
    } else {
        return <AmericanExpress style={[styles.cardImage]} />
    }
}

const ItemCard: FC<props> = ({
    item,
    shouldShowDeleteIcon = true,
    onDelete,
    deleteCardLoader,
    shouldDelete,
    isSelected,
    onPress,
    onLongPress,
    disable = false,
    value,
    submitCount,
}) => {
    return (
        <Pressable
            style={[
                styles.container,
                !shouldShowDeleteIcon && {
                    paddingHorizontal: SPACE.lg,
                    paddingVertical: SPACE.md,
                },
            ]}
            onLongPress={
                shouldShowDeleteIcon ? () => onLongPress?.() : undefined
            }
            onPress={shouldShowDeleteIcon ? undefined : () => onPress?.()}
            disabled={disable}
        >
            <View style={[styles.rightContainer]}>
                {getCardImage(item)}
                <AppLabel
                    text={item.cardType ? item.cardType.toUpperCase() : ''}
                    textType={TEXT_TYPE.NORMAL}
                    style={[styles.textStyle]}
                    numberOfLines={1}
                />
            </View>
            <View style={[styles.leftContainer]}>
                <AppLabel text={item.cardNumber} textType={TEXT_TYPE.NORMAL} />
                <Pressable>
                    {shouldShowDeleteIcon ? (
                        deleteCardLoader && shouldDelete ? (
                            <View style={[styles.deleteContainer]}>
                                <ActivityIndicator
                                    size={'small'}
                                    color={COLORS.black}
                                    animating={true}
                                    style={{ height: 16, width: 12 }}
                                />
                            </View>
                        ) : (
                            <Pressable
                                style={[styles.deleteContainer]}
                                onPress={() => {
                                    deleteCardLoader
                                        ? () => {}
                                        : onDelete?.(
                                              item.customerPaymentProfileId
                                          )
                                }}
                                disabled={disable}
                            >
                                <Trash
                                    fill={
                                        disable
                                            ? COLORS.grey2
                                            : COLORS.theme?.interface['600']
                                    }
                                />
                            </Pressable>
                        )
                    ) : (
                        <Pressable
                            onPress={onPress}
                            style={[{ paddingEnd: SPACE.xs }]}
                        >
                            {isSelected ? (
                                <RadioOn width={20} height={20} />
                            ) : submitCount && value === -1 ? (
                                <RadioError width={20} height={20} />
                            ) : (
                                <RadioOff width={20} height={20} />
                            )}
                        </Pressable>
                    )}
                </Pressable>
            </View>
        </Pressable>
    )
}
export default ItemCard
const styles = StyleSheet.create({
    container: {
        flex: 1,
        paddingStart: SPACE.lg,
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginBottom: SPACE.lg,
        backgroundColor: COLORS.theme?.primaryBackground,
        borderRadius: 6,
        ...shadowStyleProps,
    },
    textStyle: {
        fontSize: FONT_SIZE.xs,
        marginLeft: SPACE.sm,
    },
    deleteContainer: {
        height: 45,
        justifyContent: 'center',
        alignItems: 'center',
        paddingHorizontal: SPACE.lg,
        paddingStart: SPACE.xs,
    },
    cardImage: { height: 30, width: 30 },
    leftContainer: {
        flex: 1,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'flex-end',
    },
    rightContainer: {
        flex: 1,
        flexDirection: 'row',
        justifyContent: 'flex-start',
        alignItems: 'center',
    },
})
