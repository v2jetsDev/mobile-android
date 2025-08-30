import { COLORS, FONT_SIZE, SPACE } from 'config'
import { usePreferredTheme } from 'hooks'
import React, { useEffect, useState } from 'react'
import {
    StyleProp,
    StyleSheet,
    TextStyle,
    View,
    ViewProps,
    ViewStyle,
} from 'react-native'
import CheckBox from 'react-native-check-box'
import EIntBoolean from 'models/enums/EIntBoolean'

interface OwnProps extends ViewProps {
    text: string
    isBold?: boolean
    style?: StyleProp<ViewStyle>
    preSelected?: boolean
    onChange: (checked: boolean, text?: string) => void
    shouldNotOptimize?: boolean
    isLocked?: EIntBoolean
    textStyle?: StyleProp<TextStyle>
}

type Props = OwnProps

const CheckboxWithText = React.memo<Props>(
    ({ text, style, preSelected, onChange, textStyle }) => {
        const [checked, setChecked] = useState(false)
        const { themedColors } = usePreferredTheme()

        //callback for preselected item only
        useEffect(() => {
            if (preSelected) {
                setChecked(true)
                onChange?.(true, text)
            }
            // eslint-disable-next-line react-hooks/exhaustive-deps
        }, [preSelected])

        return (
            <View style={[styles.container, style]}>
                <CheckBox
                    onClick={() => {
                        setChecked(!checked)
                        onChange(!checked, text)
                    }}
                    rightTextStyle={[
                        styles.textStyle,
                        { color: themedColors.interface['900'] },
                        textStyle,
                    ]}
                    style={styles.checkBox}
                    isChecked={checked}
                    rightText={text}
                    checkBoxColor={COLORS.theme?.borderColor}
                    checkedCheckBoxColor={COLORS.red}
                />
            </View>
        )
    }
)
const styles = StyleSheet.create({
    checkboxText: {
        fontSize: FONT_SIZE.xs,
        marginLeft: SPACE.sm,
    },
    container: {
        flex: 1,
        flexDirection: 'row',
        alignItems: 'center',
        marginTop: SPACE._2md,
    },
    checkBox: {
        flex: 1,
        paddingBottom: SPACE._2md,
    },
    textStyle: { fontSize: FONT_SIZE._2xs },
})

export default CheckboxWithText
