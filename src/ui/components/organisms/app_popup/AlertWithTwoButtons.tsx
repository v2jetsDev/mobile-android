import React, { FC } from 'react'
import { Modal, Pressable, StyleSheet, View } from 'react-native'

// import Cross from 'assets/images/cross.svg'
import Cross from 'ui/components/svgassets/Cross'

import { COLORS, FONT_SIZE, SPACE } from 'config'
import {
    AppLabelProps,
    AppLabel,
    TEXT_TYPE,
} from 'ui/components/atoms/app_label/AppLabel'
import { shadowStyleProps } from 'utils/Util'
import { AppButton } from 'ui/components/molecules/app_button/AppButton'

type Props = {
    message?: string
    title: string
    leftButtonLoader?: boolean
    rightButtonLoader?: boolean
    onLeftButtonPress?: () => void
    onRightButtonPress?: () => void
    crossIconPress: () => void
    shouldShowCrossIcon?: boolean
    isVisible: boolean
    titleStyle?: AppLabelProps
    messageStyle?: AppLabelProps
    rightButtonText: string
    leftButtonText: string
}

const AlertWithTwoButtons: FC<Props> = React.memo(
    ({
        title,
        onLeftButtonPress,
        onRightButtonPress,
        leftButtonLoader,
        rightButtonLoader,
        crossIconPress,
        shouldShowCrossIcon,
        isVisible,
        message,
        titleStyle,
        messageStyle,
        rightButtonText,
        leftButtonText,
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
                                    textType={TEXT_TYPE.NORMAL}
                                    numberOfLines={0}
                                    {...messageStyle}
                                />
                            )}
                        </View>

                        <View style={[styles.buttonContainer]}>
                            <AppButton
                                text={leftButtonText}
                                textType={TEXT_TYPE.SEMI_BOLD}
                                buttonStyle={[styles.leftButton]}
                                onPress={() => onLeftButtonPress?.()}
                                textStyle={[styles.leftButtonText]}
                                shouldShowProgressBar={leftButtonLoader}
                            />
                            <AppButton
                                text={rightButtonText}
                                textType={TEXT_TYPE.SEMI_BOLD}
                                buttonStyle={[styles.RightButton]}
                                onPress={() => onRightButtonPress?.()}
                                shouldShowProgressBar={rightButtonLoader}
                            />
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
        fontSize: FONT_SIZE.sm,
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
    leftButton: {
        flex: 0.45,
        backgroundColor: COLORS.transparent,
        borderColor: COLORS.grey_normal,
        borderWidth: 0.5,
    },
    leftButtonText: {
        color: COLORS.red2,
    },
    RightButton: {
        flex: 0.45,
    },
    buttonContainer: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        paddingHorizontal: SPACE.lg,
    },
})

export default AlertWithTwoButtons
