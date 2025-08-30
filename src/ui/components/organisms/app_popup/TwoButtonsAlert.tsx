import React, { FC } from 'react'
import {
    ActivityIndicator,
    Modal,
    Pressable,
    StyleSheet,
    View,
} from 'react-native'

// import Cross from 'assets/images/cross.svg'
import Cross from 'ui/components/svgassets/Cross'

import { COLORS, STRINGS, FONT_SIZE, SPACE } from 'config'
import {
    AppLabelProps,
    AppLabel,
    TEXT_TYPE,
} from 'ui/components/atoms/app_label/AppLabel'
import Separator, { Type } from 'ui/components/atoms/separator/Separator'
import { shadowStyleProps } from 'utils/Util'

type Props = {
    message?: string
    title: string
    onCancelLoader?: boolean
    onCancelPress?: () => void
    onModifyPress?: () => void
    crossIconPress: () => void
    shouldShowCrossIcon?: boolean
    isVisible: boolean
    titleStyle?: AppLabelProps
    messageStyle?: AppLabelProps
}

const TwoButtonsAlert: FC<Props> = React.memo(
    ({
        title,
        onCancelPress,
        onModifyPress,
        onCancelLoader,
        crossIconPress,
        shouldShowCrossIcon,
        isVisible,
        message,
        titleStyle,
        messageStyle,
    }) => {
        return (
            <Modal
                testID="popup-modal"
                visible={isVisible}
                animationType="fade"
                transparent={true}
            >
                <View style={styles.root}>
                    <View
                        style={[
                            styles.content,
                            {
                                backgroundColor: COLORS.theme?.interface['100'],
                            },
                        ]}
                    >
                        <View style={styles.textContainer}>
                            {title && (
                                <AppLabel
                                    style={[styles.titleStyle]}
                                    textType={TEXT_TYPE.BOLD}
                                    text={title}
                                    numberOfLines={0}
                                    {...titleStyle}
                                />
                            )}

                            {shouldShowCrossIcon && (
                                <Pressable
                                    onPress={crossIconPress}
                                    style={[styles.crossContainer]}
                                >
                                    <Cross
                                        width={22}
                                        height={22}
                                        fill={COLORS.black}
                                    />
                                </Pressable>
                            )}

                            {title && message && <View style={styles.spacer} />}
                            <View style={[styles.separator]} />
                            {message && (
                                <AppLabel
                                    style={[styles.messageStyle]}
                                    text={message}
                                    textType={TEXT_TYPE.SEMI_BOLD}
                                    numberOfLines={0}
                                    {...messageStyle}
                                />
                            )}
                        </View>

                        <View
                            style={{
                                alignItems: 'center',
                            }}
                        >
                            <View style={[styles.separator]} />
                            <Pressable
                                style={styles.labelContainer}
                                onPress={onModifyPress}
                            >
                                <AppLabel
                                    text={
                                        STRINGS.MyTrips.modifyItinerarayPopUp
                                            .modify_itinerary
                                    }
                                    style={styles.modifyItenerayLabel}
                                    textType={TEXT_TYPE.SEMI_BOLD}
                                />
                            </Pressable>

                            <Separator
                                type={Type.HORIZONTAL}
                                thickness={0.7}
                                color={COLORS.theme?.interface['200']}
                            />

                            {!onCancelLoader ? (
                                <Pressable
                                    style={styles.labelContainer}
                                    onPress={onCancelPress}
                                >
                                    <AppLabel
                                        text={
                                            STRINGS.MyTrips
                                                .modifyItinerarayPopUp
                                                .cancel_itinerary
                                        }
                                        style={[styles.cancelItenarayLabel, {}]}
                                        textType={TEXT_TYPE.SEMI_BOLD}
                                    />
                                </Pressable>
                            ) : (
                                <View style={styles.loader}>
                                    <ActivityIndicator
                                        testID="initial-loader"
                                        size="small"
                                        color={COLORS.black}
                                        style={[
                                            {
                                                backgroundColor:
                                                    COLORS.transparent,
                                            },
                                        ]}
                                    />
                                </View>
                            )}
                        </View>
                    </View>
                </View>
            </Modal>
        )
    }
)

const styles = StyleSheet.create({
    cancelItenarayLabel: {
        fontSize: FONT_SIZE.sm,
        textDecorationLine: 'underline',
        color: COLORS.theme?.primaryColor,
    },
    separator: {
        height: 0.5,
    },
    modifyItenerayLabel: {
        fontSize: FONT_SIZE.sm,
        textDecorationLine: 'underline',
        color: COLORS.theme?.primaryColor,
    },

    root: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: 'rgba(90,94,94,0.6)',
    },

    content: {
        width: '100%',
        maxWidth: 300,
        borderRadius: 12,
        overflow: 'hidden',
        ...shadowStyleProps,
        paddingBottom: SPACE.md,
    },
    textContainer: {
        padding: SPACE.lg,
    },
    titleStyle: {
        fontSize: FONT_SIZE.base,
        textAlign: 'center',
    },
    messageStyle: {
        fontSize: FONT_SIZE.lg,
        textAlign: 'center',
    },

    spacer: {
        padding: SPACE.xs,
    },
    crossContainer: {
        paddingVertical: SPACE.md,
        paddingRight: SPACE.md,
        paddingLeft: SPACE.md,
        position: 'absolute',
        zIndex: 1,
        alignSelf: 'flex-end',
    },
    loader: {
        padding: SPACE.md,
        height: 50,
    },
    labelContainer: {
        padding: SPACE.md,
    },
})

export default TwoButtonsAlert
