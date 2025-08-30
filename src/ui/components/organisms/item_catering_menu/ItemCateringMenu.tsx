import { View, StyleSheet, Pressable, Platform } from 'react-native'
import React, { FC, useCallback, useState } from 'react'
import { COLORS, FONT_SIZE, SPACE } from 'config'
import Checked from 'ui/components/svgassets/CheckedButton'
import UnChecked from '../../svgassets/UnChecked'
import ChevronDown from 'ui/components/svgassets/ChevronDown'
import ChevronUp from 'ui/components/svgassets/ChevronUp'
import { CateringMenuItem } from 'models/api_responses/CateringInfoResponseModel'
import { AppLabel, TEXT_TYPE } from 'ui/components/atoms/app_label/AppLabel'
import { Stepper } from '../stepper/Stepper'
import useEffectWithSkipFirstTime from 'hooks/useEffectWithSkipFirstTime'

type props = {
    menu: CateringMenuItem
    didSelectMenu: (menu: CateringMenuItem, updateQuantity?: boolean) => void
}

const ItemCateringMenu: FC<props> = ({ menu, didSelectMenu }) => {
    const [isSelected, setIsSelected] = useState<boolean>(
        menu?.isSelected ?? false
    )
    const [shouldShowDetails, setShouldShowDetails] = useState<boolean>(false)

    useEffectWithSkipFirstTime(() => {
        menu?.isSelected && setIsSelected(true)
    }, [menu])

    const onValueChange = useCallback(
        (value) => {
            menu.quantity = value
            if (isSelected) {
                didSelectMenu(menu, true)
            }
        },
        [didSelectMenu, isSelected, menu]
    )

    return (
        <>
            <View style={[styles.rootContainer]}>
                <Pressable
                    style={[
                        styles.container,
                        isSelected || shouldShowDetails
                            ? { backgroundColor: COLORS.white }
                            : { backgroundColor: COLORS.theme?.interface[50] },
                    ]}
                    onPress={() => {
                        didSelectMenu(menu)
                        setIsSelected((prev) => !prev)
                    }}
                >
                    <View style={[styles.leftContainer]}>
                        {isSelected ? (
                            <Checked
                                height={18}
                                width={18}
                                stroke={COLORS.white}
                            />
                            
                        ) : (
                            <UnChecked height={18} width={18} />
                        )}
                        <AppLabel
                            text={menu.title}
                            textType={TEXT_TYPE.BOLD}
                            style={[styles.title]}
                        />
                    </View>
                </Pressable>
                <Pressable
                    style={[
                        styles.rightArrowContainer,
                        shouldShowDetails || isSelected
                            ? { backgroundColor: COLORS.white }
                            : { backgroundColor: COLORS.theme?.interface[50] },
                    ]}
                    onPress={() => setShouldShowDetails((prev) => !prev)}
                >
                    {shouldShowDetails ? <ChevronUp />
                    :  <ChevronDown /> 
                    }
                </Pressable>
            </View>
            {shouldShowDetails && (
                <View style={[styles.bottomView]}>
                    <AppLabel
                        text={menu.description}
                        style={[styles.desc]}
                        numberOfLines={0}
                    />
                    <Stepper
                        initialValue={menu?.quantity ?? 1}
                        min={1}
                        onValueChange={onValueChange}
                        containerStyle={{ marginTop: SPACE.xs }}
                    />
                </View>
            )}
        </>
    )
}

export default ItemCateringMenu

const styles = StyleSheet.create({
    container: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingLeft: SPACE.lg,
        paddingVertical: SPACE.md,
        width: '85%',
        height: '100%',
    },
    leftContainer: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    title: {
        fontSize: FONT_SIZE._2xs,
        marginLeft: SPACE.sm,
        marginTop: Platform.OS === 'ios' ? 2 : 0,
    },
    bottomView: {
        paddingHorizontal: 40,
        paddingBottom: SPACE.sm,
    },
    desc: {
        color: COLORS.theme?.interface[600],
        fontSize: FONT_SIZE._2xs,
    },
    radioOffIcon: {
        height: 16,
        width: 16,
        backgroundColor: COLORS.white,
        borderRadius: 4,
        borderWidth: 1,
        borderColor: COLORS.theme?.interface[300],
    },
    rightArrowContainer: {
        alignItems: 'center',
        justifyContent: 'center',
        width: '15%',
    },
    rootContainer: {
        flexDirection: 'row',
        justifyContent: 'space-between',
    },
})
