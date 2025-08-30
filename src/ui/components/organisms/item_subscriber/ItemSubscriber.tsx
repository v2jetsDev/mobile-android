import { COLORS, SPACE } from 'config'
import React, { FC } from 'react'
import {
    ActivityIndicator,
    Pressable,
    StyleProp,
    StyleSheet,
    View,
    ViewStyle,
} from 'react-native'
import { AppLabel } from 'ui/components/atoms/app_label/AppLabel'
import Trash from '../../svgassets/Trash'
import {
    Subscriber,
    getSubscribersFullName,
} from 'models/api_responses/GetSubscribersResponseModel'
import Checked from 'ui/components/svgassets/CheckedButton'
import UnChecked from '../../svgassets/UnChecked'

type props = {
    item: Subscriber
    index: number
    renderInModal?: boolean
    isSelected?: boolean
    onDelete?: (clientId: number) => void
    containerStyle?: StyleProp<ViewStyle>
    deleteLoader?: boolean
    itemToDelete?: boolean
    deletePassengerLoader?: boolean
    disable?: boolean
}

const ItemSubscriber: FC<props> = ({
    item,
    index,
    renderInModal,
    onDelete,
    containerStyle,
    deleteLoader,
    itemToDelete,
    deletePassengerLoader,
    disable = false,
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
                        text={getSubscribersFullName(item)}
                        style={{
                            paddingLeft: SPACE._2xs,
                            paddingVertical: SPACE.md,
                            flex: 1,
                        }}
                    />
                    {!renderInModal ? (
                        <View style={styles.iconContainer}>
                            <Pressable
                                disabled={deleteLoader || disable}
                                style={styles.deleteStyle}
                                onPress={() => {
                                    onDelete?.(item?.clientId!)
                                }}
                            >
                                {deleteLoader && itemToDelete ? (
                                    <ActivityIndicator
                                        testID="initial-loader"
                                        size="small"
                                        color={COLORS.black}
                                        style={[styles.loader]}
                                    />
                                ) : (
                                    <Trash
                                        fill={
                                            disable
                                                ? COLORS.grey2
                                                : COLORS.theme?.interface['600']
                                        }
                                    />
                                )}
                            </Pressable>
                        </View>
                    ) : deletePassengerLoader && itemToDelete ? (
                        <ActivityIndicator
                            size={'small'}
                            color={COLORS.theme?.primaryColor}
                            style={[
                                styles.iconContainer,
                                { marginEnd: SPACE.lg },
                            ]}
                        />
                    ) : (
                        <View
                            style={[
                                styles.iconContainer,
                                { marginEnd: SPACE.lg },
                            ]}
                        >
                            {item?.isSelected ? (
                                <Checked
                                    width={18}
                                    height={18}
                                    stroke={COLORS.white}
                                />
                                
                            ) : (
                                <UnChecked width={18} height={18} />
                            )}
                        </View>
                    )}
                </View>
            </View>
        </>
    )
}

export default ItemSubscriber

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
        paddingHorizontal: SPACE.xs,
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
