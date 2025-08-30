import { FONT_SIZE, SPACE, STRINGS } from 'config'
import { usePreferredTheme } from 'hooks'
import React from 'react'
import { StyleProp, StyleSheet, View, ViewStyle } from 'react-native'
import {
    AppButton,
    BUTTON_TYPES,
} from 'ui/components/molecules/app_button/AppButton'
import {
    AppLabel,
    AppLabelProps,
    TEXT_TYPE,
} from 'ui/components/atoms/app_label/AppLabel'

type Props = {
    text?: string
    retryCallback?: () => void
    style?: StyleProp<ViewStyle>
    appLabelProps?: AppLabelProps
}

const ErrorWithRetryView = React.memo<Props>(
    ({
        text = STRINGS.common.some_thing_bad_happened,
        retryCallback = () => {},
        style,
        appLabelProps,
    }) => {
        const theme = usePreferredTheme()
        return (
            <View testID="error" style={[style, styles.container]}>
                <AppLabel
                    text={text}
                    style={[
                        styles.text,
                        { color: theme.themedColors.interface['900'] },
                    ]}
                    {...appLabelProps}
                    numberOfLines={0}
                />
                <AppButton
                    text={STRINGS.common.try_again}
                    onPress={retryCallback}
                    buttonType={BUTTON_TYPES.NORMAL}
                    textType={TEXT_TYPE.SEMI_BOLD}
                    textStyle={[
                        styles.retryButtonText,
                        {
                            color: theme.themedColors.primaryBackground,
                        },
                    ]}
                    buttonStyle={[styles.buttonContainer]}
                />
            </View>
        )
    }
)
const styles = StyleSheet.create({
    container: {
        padding: 20,
        flexDirection: 'column',
        justifyContent: 'center',
        alignItems: 'center',
    },
    text: {
        fontSize: FONT_SIZE.sm,
        width: '100%',
        textAlign: 'center',
        margin: 20,
    },
    buttonContainer: {
        borderRadius: 6,
        marginTop: SPACE.lg,
        marginBottom: SPACE.sm,
    },
    retryButtonText: {
        fontSize: FONT_SIZE.sm,
    },
})

export default ErrorWithRetryView
