import { View, StyleSheet, StyleProp, ViewStyle } from 'react-native'
import React, { FC } from 'react'
import { COLORS, FONT_SIZE, SPACE } from 'config'
import { shadowStyleProps } from 'utils/Util'
import {
    AppButton,
    AppButtonProps,
    BUTTON_TYPES,
} from 'ui/components/molecules/app_button/AppButton'
import { AppLabel, TEXT_TYPE } from '../app_label/AppLabel'
import { usePreferredTheme } from 'hooks'

type props = {
    text: string
    buttonTopText?: string
    onPress?: () => void
    shouldShowBottomLabels?: boolean
    appButtonProps?: AppButtonProps
    bottomLeftOnPress?: () => void
    bottomRightOnPress?: () => void
    containerStyle?: StyleProp<ViewStyle>
    shouldShowProgressBar?: boolean
    isDisable?: boolean
    isCustomDisabled?: boolean
}

const BottomViewWithButton: FC<props> = ({
    text,
    onPress,
    buttonTopText,
    shouldShowBottomLabels = false,
    appButtonProps,
    bottomLeftOnPress,
    bottomRightOnPress,
    containerStyle,
    shouldShowProgressBar,
    isDisable,
    isCustomDisabled,
}) => {
    const theme = usePreferredTheme()
    return (
        <View style={[styles.requestButtonViewStyle, containerStyle]}>
            {buttonTopText && (
                <AppLabel
                    text={buttonTopText}
                    numberOfLines={0}
                    style={styles.topText}
                />
            )}

            <AppButton
                text={text}
                buttonType={BUTTON_TYPES.NORMAL}
                textType={TEXT_TYPE.SEMI_BOLD}
                textStyle={[styles.requestButtonText]}
                buttonStyle={[
                    styles.requestButtonContainer,
                    isCustomDisabled && {
                        backgroundColor: theme.themedColors.interface[400],
                    },
                ]}
                shouldShowProgressBar={shouldShowProgressBar}
                onPress={onPress}
                isDisable={isDisable}
                {...appButtonProps}
            />

            {shouldShowBottomLabels && (
                <View
                    style={{
                        flexDirection: 'row',
                        justifyContent: 'space-between',
                        marginTop: SPACE.lg,
                    }}
                >
                    <AppLabel
                        onPress={bottomLeftOnPress}
                        text="Modify Itinerary"
                        textType={TEXT_TYPE.SEMI_BOLD}
                        style={styles.bottomText}
                    />
                    <AppLabel
                        onPress={bottomRightOnPress}
                        text="Cancel"
                        textType={TEXT_TYPE.SEMI_BOLD}
                        style={styles.bottomText}
                    />
                </View>
            )}
        </View>
    )
}

export default BottomViewWithButton

const styles = StyleSheet.create({
    requestButtonText: {
        fontSize: FONT_SIZE.sm,
        color: COLORS.theme?.primaryBackground,
        textTransform: 'uppercase',
    },
    requestButtonContainer: {
        borderRadius: 6,
        backgroundColor: COLORS.theme?.primaryColor,
    },
    requestButtonViewStyle: {
        paddingTop: SPACE.lg,
        paddingHorizontal: SPACE._2xl,
        backgroundColor: COLORS.theme?.primaryBackground,
        borderTopWidth: 0.3,
        borderColor: COLORS.theme?.interface['200'],
        ...shadowStyleProps,
        shadowOffset: { width: 0, height: -3 },
    },
    bottomText: {
        color: COLORS.black,
        textDecorationLine: 'underline',
        textDecorationStyle: 'solid',
    },
    topText: { paddingBottom: SPACE.md, fontSize: FONT_SIZE.sm },
})
