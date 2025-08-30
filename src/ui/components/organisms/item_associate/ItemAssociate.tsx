import { COLORS, SPACE } from 'config'
import React, { FC } from 'react'
import { Pressable, StyleProp, StyleSheet, View, ViewStyle } from 'react-native'
import { AppLabel } from 'ui/components/atoms/app_label/AppLabel'
// import Edit from 'assets/images/edit.svg'
import Edit from 'ui/components/svgassets/Edit'
import {
    Associate,
    getAssociateFullName,
} from 'models/api_responses/GetAssociatesResponseModel'
// import Cross from 'assets/images/ic_cross.svg'
import Cross from 'ui/components/svgassets/IcCross'


type props = {
    item: Associate
    index: number
    onEdit?: (item: Associate) => void
    onDelete?: (item: Associate) => void
    containerStyle?: StyleProp<ViewStyle>
    addPassengerLoader?: boolean
    deletePassengerLoader?: boolean
    disabled?: boolean
}

const ItemAssociate: FC<props> = ({
    item,
    index,
    onEdit,
    onDelete,
    containerStyle,
    disabled,
}) => {
    return (
        <>
            <View
                style={[
                    styles.viewStyle,
                    index % 2 === 0 && {
                        backgroundColor: COLORS.theme?.interface[50],
                    },
                    containerStyle,
                ]}
            >
                <View style={[styles.flexContainer]}>
                    <AppLabel
                        text={getAssociateFullName(item)}
                        style={{
                            paddingLeft: SPACE._2xs,
                            paddingVertical: SPACE.md,
                            flex: 1,
                        }}
                    />
                    <View style={styles.iconContainer}>
                        <Pressable
                            disabled={disabled}
                            style={styles.editIcon}
                            onPress={() => {
                                onEdit?.(item)
                            }}
                        >
                            <Edit
                                fill={
                                    disabled
                                        ? colors.grey2
                                        : colors.theme?.primarycolor
                                }
                            />
                        </Pressable>
                        <Pressable
                            disabled={disabled}
                            style={styles.deleteStyle}
                            onPress={() => {
                                onDelete?.(item)
                            }}
                        >
                            <Cross
                                fill={
                                    disabled
                                        ? COLORS.grey2
                                        : COLORS.theme?.primaryColor
                                }
                            />
                        </Pressable>
                    </View>
                </View>
            </View>
        </>
    )
}

export default ItemAssociate

const styles = StyleSheet.create({
    textStyle: { fontWeight: '400' },
    viewStyle: {
        paddingStart: SPACE.lg,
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
    editIcon: {
        height: '100%',
        justifyContent: 'center',
        paddingHorizontal: SPACE.sm,
    },
    checkboxStyle: {
        flex: 1,
        flexDirection: 'row',
        justifyContent: 'flex-end',
    },
    loader: {
        width: '100%',
        height: '100%',
        backgroundColor: COLORS.transparent,
        justifyContent: 'center',
        alignItems: 'center',
    },
    deleteStyle: {
        height: '100%',
        width: '10%',
        justifyContent: 'center',
        alignItems: 'center',
        paddingHorizontal: SPACE.lg,
        marginEnd: SPACE.lg,
    },
})
