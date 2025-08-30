import { View, StyleSheet, Pressable, Platform } from 'react-native'
import React, { FC } from 'react'
import { COLORS, FONT_SIZE, SPACE } from 'config'
// import RadioOn from 'assets/images/icn_radioOn.svg'
import RadioOn from 'ui/components/svgassets/IcnRadioOn'
// import RadioOff from 'assets/images/icn_radioOff.svg'
import RadioOff from 'ui/components/svgassets/IcnRadioOff'
// import RadioError from 'assets/images/icn_radioError.svg'
import RadioError from 'ui/components/svgassets/IcnRadioError'
// import ChevronDown from 'assets/images/chevron-down.svg'
import ChevronDown from 'ui/components/svgassets/ChevronDown'
// import ChevronUp from 'assets/images/chevron-up.svg'
import ChevronUp from 'ui/components/svgassets/ChevronUp'
import { AppLabel, TEXT_TYPE } from 'ui/components/atoms/app_label/AppLabel'
import { PaymentOption } from 'models/api_responses/GetPaymentOptionsResponseModel'
import { toFormatNumber } from 'utils/Util'
import { RootState } from 'stores/store'
import { useAppSelector } from 'hooks/redux'

type props = {
    item: PaymentOption
    isSelected: boolean
    onPress: () => void
    totalAmount: number
    index: number
    disable?: boolean
    value: Number
    submitCount: Number
}

const ItemPaymentOption: FC<props> = ({
    item,
    isSelected,
    onPress,
    totalAmount,
    index,
    disable = false,
    value,
    submitCount,
}) => {
    const { configuration } = useAppSelector(
        (state: RootState) => state.general
    )
    return (
        <>
            <Pressable
                style={[
                    styles.container,
                    isSelected
                        ? { backgroundColor: COLORS.white }
                        : { backgroundColor: COLORS.theme?.interface[50] },
                ]}
                onPress={onPress}
                disabled={disable}
            >
                <View style={[styles.leftContainer]}>
                    {isSelected ? (
                        <RadioOn width={20} height={20} />
                    ) : submitCount && value === -1 ? (
                        <RadioError height={20} width={20} />
                    ) : (
                        <RadioOff height={20} width={20} />
                    )}
                    <AppLabel
                        text={
                            index === 0
                                ? item.title
                                      .replace(
                                          'textToReplace',
                                          `${configuration?.data.processingFeePercentage}%`
                                      )
                                      .toUpperCase()
                                : item.title.toUpperCase()
                        }
                        textType={TEXT_TYPE.BOLD}
                        style={[styles.title]}
                    />
                </View>
                {isSelected ? 
                 <ChevronUp />
                :  <ChevronDown />
                }
            </Pressable>
            {isSelected && (
                <View style={[styles.bottomView]}>
                    <AppLabel
                        text={item.description
                            .replace(
                                /amountToReplace/g,
                                `${toFormatNumber(
                                    `$${totalAmount.toFixed(2)}`
                                )}`
                            )
                            .replace(
                                /cardFeeToReplace/g,
                                `${configuration?.data.processingFeePercentage}%`
                            )}
                        style={[styles.desc]}
                        numberOfLines={0}
                    />
                </View>
            )}
        </>
    )
}

export default ItemPaymentOption

const styles = StyleSheet.create({
    container: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingHorizontal: SPACE.lg,
        paddingVertical: SPACE.md,
    },
    leftContainer: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
    },
    title: {
        fontSize: FONT_SIZE.sm,
        marginLeft: SPACE.sm,
        marginBottom: Platform.OS === 'ios' ? 0 : 2,
    },
    bottomView: {
        paddingHorizontal: 40,
        paddingBottom: SPACE.sm,
        backgroundColor: COLORS.white,
    },
    desc: {
        color: COLORS.theme?.interface[600],
        fontSize: FONT_SIZE._2xs,
    },
})
