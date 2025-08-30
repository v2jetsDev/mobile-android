import { COLORS, FONT_SIZE, SPACE } from 'config'
import React, { useState, FC, useEffect } from 'react'
import {
    View,
    StyleSheet,
    Text,
    ViewProps,
    StyleProp,
    TextStyle,
} from 'react-native'
import {
    CodeField,
    Cursor,
    RenderCellOptions,
    useBlurOnFulfill,
} from 'react-native-confirmation-code-field'
import { TEXT_TYPE } from 'ui/components/atoms/app_label/AppLabel'
import { AppButton, BUTTON_TYPES } from '../app_button/AppButton'

type Props = {
    CELL_COUNT?: number
    verifiedCallBack?: (string: string) => void
    showButton?: boolean
    rootStyle?: ViewProps['style']
    textInputStyle?: StyleProp<TextStyle>
    shouldShowProgressBar?: boolean
}
const AppVerificationField: FC<Props> = ({
    CELL_COUNT,
    verifiedCallBack,
    showButton,
    rootStyle,
    textInputStyle,
    shouldShowProgressBar,
}) => {
    const [value, setValue] = useState('')
    const ref = useBlurOnFulfill({ value, cellCount: CELL_COUNT! })
    const renderCell = ({ index, symbol, isFocused }: RenderCellOptions) => {
        let textChild = null
        if (symbol) {
            textChild = symbol
        } else if (isFocused) {
            textChild = <Cursor />
        }
        return (
            <Text testID={`text-${index}`} key={index} style={styles.cell}>
                {textChild === null ? 'X' : textChild}
            </Text>
        )
    }

    useEffect(() => {
        if (value.length === CELL_COUNT && showButton === false) {
            verifiedCallBack?.(value)
        }
    }, [value, CELL_COUNT, showButton, verifiedCallBack])

    return (
        <>
            <View style={[styles.fieldRow]}>
                <CodeField
                    testID="code-field"
                    ref={ref}
                    autoFocus={true}
                    value={value}
                    onChangeText={setValue}
                    cellCount={CELL_COUNT}
                    keyboardType="number-pad"
                    textContentType="oneTimeCode"
                    renderCell={renderCell}
                    rootStyle={rootStyle}
                    textInputStyle={textInputStyle}
                />
            </View>
            {showButton && (
                <AppButton
                    text="VERIFY"
                    onPress={() => verifiedCallBack?.(value)}
                    buttonType={BUTTON_TYPES.NORMAL}
                    buttonStyle={styles.buttonStyle}
                    textType={TEXT_TYPE.SEMI_BOLD}
                    isDisable={value.length !== CELL_COUNT}
                    shouldShowProgressBar={shouldShowProgressBar}
                />
            )}
        </>
    )
}

const styles = StyleSheet.create({
    fieldRow: {
        width: '100%',
        alignSelf: 'center',
        alignItems: 'stretch',
        paddingVertical: SPACE.lg,
    },
    cell: {
        width: 54,
        height: 45,
        fontSize: FONT_SIZE.lg,
        lineHeight: 42,
        fontWeight: '400',
        textAlign: 'center',
        borderRadius: 6,
        backgroundColor: COLORS.white,
        color: COLORS.theme?.interface['600'],
        borderColor: '#B7BBC2',
        borderWidth: 1,
    },
    buttonStyle: {
        borderRadius: 6,
    },
})

export default AppVerificationField
