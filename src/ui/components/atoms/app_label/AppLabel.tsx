import {
    FONT_SIZE,
    FONT_SIZE_LINE_HEIGHT,
    scaleWithThreshold,
} from 'config/Dimens'
import Fonts from 'config/Fonts'
import { usePreferredTheme } from 'hooks'
import React from 'react'
import {
    Platform,
    StyleProp,
    StyleSheet,
    Text,
    TextProps,
    TextStyle,
} from 'react-native'
import { TouchableOpacity } from 'react-native-gesture-handler'

export interface AppLabelProps extends TextProps {
    text?: string
    style?: StyleProp<TextStyle>
    onPress?: () => void
    textType?: TEXT_TYPE
    centerAlignForIos?: boolean
}

type Props = AppLabelProps

//centerAlignForIos read below
//Since, android textAlignVertical works for anfroid, In iOS we have slightly bigger lineHeight and text is align top, which looks bad for vertically center text
//To handle this {centerAlignForIos} is used, which adds minor top padding to make text looks like align center
//use this prop only when in ios your text is not align vertically, i.e AppButton
// I have added this prop in app button, make it false and see alignment goes wrong for ios

export enum TEXT_TYPE {
    NORMAL = 'normal',
    ITALIC = 'italic',
    BOLD = 'bold',
    UNDERLINE = 'underline',
    LINE_THROUGH = 'line-through',
    SEMI_BOLD = 'semi-bold',
}

export const AppLabel = React.memo<Props>(
    ({
        text,
        style,
        onPress,
        textType,
        centerAlignForIos = false,
        disabled,
        ...rest
    }) => {
        const theme = usePreferredTheme()

        const getTextStyle = () => {
            if (textType === TEXT_TYPE.NORMAL) {
                return styles.normal
            } else if (textType === TEXT_TYPE.ITALIC) {
                return styles.italic
            } else if (textType === TEXT_TYPE.BOLD) {
                return styles.bold
            } else if (textType === TEXT_TYPE.UNDERLINE) {
                return styles.underLine
            } else if (textType === TEXT_TYPE.LINE_THROUGH) {
                return styles.lineThrough
            } else if (textType === TEXT_TYPE.SEMI_BOLD) {
                return styles.semi_bold
            } else {
                return styles.normal
            }
        }

        const textJsx = (
            <Text
                style={[
                    getTextStyle(),
                    {
                        color: theme.themedColors.interface['900'],
                        fontSize: FONT_SIZE.sm,
                    },
                    {
                        lineHeight: FONT_SIZE_LINE_HEIGHT.ofFontSize(
                            // @ts-ignore
                            StyleSheet.flatten(style)?.fontSize ?? FONT_SIZE.sm
                        ),
                    },
                    style,
                    centerAlignForIos && {
                        paddingTop:
                            (Platform.OS === 'ios'
                                ? scaleWithThreshold(1)
                                : 0) +
                            Number(
                                StyleSheet.flatten(style)?.paddingTop ??
                                    StyleSheet.flatten(style)?.padding ??
                                    StyleSheet.flatten(style)
                                        ?.paddingVertical ??
                                    0
                            ),
                    },
                ]}
                allowFontScaling={false}
                numberOfLines={1}
                {...rest}
            >
                {text}
            </Text>
        )

        if (onPress) {
            return (
                <TouchableOpacity
                    activeOpacity={0.3}
                    onPress={onPress}
                    disabled={disabled}
                >
                    {textJsx}
                </TouchableOpacity>
            )
        } else {
            return textJsx
        }
    }
)

const styles = StyleSheet.create({
    bold: {
        fontFamily: Fonts.bold,
    },
    normal: {
        fontFamily: Fonts.regular,
    },
    semi_bold: {
        fontFamily: Fonts.semi_bold,
    },
    italic: {
        fontStyle: 'italic',
    },
    underLine: {
        textDecorationLine: 'underline',
    },
    lineThrough: {
        textDecorationLine: 'line-through',
    },
})
