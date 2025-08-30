import { COLORS, FONT_SIZE, SPACE } from 'config'
import React, { FC } from 'react'
import { StyleProp, StyleSheet, View, ViewStyle } from 'react-native'
import { AppLabel } from 'ui/components/atoms/app_label/AppLabel'
import CheckedButton from 'ui/components/svgassets/CheckedButton'
import UnChecked from '../../svgassets/UnChecked'
import { MultiSelect } from 'models/MultiSelect'

type props = {
    item: MultiSelect
    isSelected: boolean
    containerStyle?: StyleProp<ViewStyle>
}

const ItemMultiSelect: FC<props> = ({ item, containerStyle, isSelected }) => {
    return (
        <>
            <View style={[styles.viewStyle, containerStyle]}>
                <View style={[styles.flexContainer]}>
                    <View
                        style={[styles.iconContainer, { marginEnd: SPACE.lg }]}
                    >
                        {isSelected ? (
                            <CheckedButton
                                width={16}
                                height={16}
                                stroke={COLORS.white}
                            />
                           
                        ) : (
                            <UnChecked width={16} height={16} />
                        )}
                    </View>
                    <AppLabel text={item.title} style={[styles.title]} />
                </View>
            </View>
        </>
    )
}

export default ItemMultiSelect

const styles = StyleSheet.create({
    viewStyle: {
        paddingStart: SPACE._2md,
    },
    flexContainer: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        flex: 1,
    },
    iconContainer: {
        flexDirection: 'row',
        justifyContent: 'flex-end',
        alignItems: 'center',
    },
    title: {
        paddingVertical: SPACE.md,
        flex: 1,
        color: COLORS.black,
        fontSize: FONT_SIZE._2xs,
    },
})
