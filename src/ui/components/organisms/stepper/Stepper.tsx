import React, { useEffect, useState } from 'react'
import {
    TouchableOpacity,
    StyleProp,
    StyleSheet,
    View,
    ViewStyle,
} from 'react-native'
import Plus from 'ui/components/svgassets/Plus'
// import Minus from 'assets/images/ic_minus.svg'
import Minus from 'ui/components/svgassets/IcMinus'
import { AppLabel } from 'ui/components/atoms/app_label/AppLabel'
import { COLORS } from 'config'
// test missing
type Props = {
    containerStyle?: StyleProp<ViewStyle>
    buttonStyle?: StyleProp<ViewStyle>
    textStyle?: StyleProp<ViewStyle>
    initialValue?: number
    min?: number
    max?: number
    onValueChange?: (value: number, shouldAdd?: boolean) => void
    shouldDisableRightButton?: boolean
    shouldDisableLeftButton?: boolean
    shouldStepperUpdateCount?: boolean
}

export const Stepper = React.memo<Props>( // use default exports
    ({
        containerStyle,
        buttonStyle,
        textStyle,
        initialValue,
        min = 1,
        max,
        onValueChange,
        shouldDisableRightButton = false,
        shouldDisableLeftButton = false,
        shouldStepperUpdateCount = true,
    }) => {
        const [count, setCount] = useState(initialValue ?? min ?? 1)

        useEffect(() => {
            setCount(initialValue!)
        }, [initialValue])

        return (
            <View style={[styles.container, containerStyle]}>
                <TouchableOpacity
                    activeOpacity={0.4}
                    onPress={() => {
                        const newCount = count - 1
                        if (
                            newCount >= min &&
                            shouldDisableRightButton === false
                        ) {
                            onValueChange?.(newCount, false)
                            shouldStepperUpdateCount && setCount(newCount)
                        }
                    }}
                >
                    <View
                        style={[
                            styles.iconBg,
                            {
                                backgroundColor:
                                    count !== min &&
                                    shouldDisableRightButton === false
                                        ? COLORS.theme?.primaryColor
                                        : COLORS.theme?.interface[300],
                                /* use primary shade from Figma */
                            },
                        ]}
                    >
                        <Minus
                            width={12}
                            height={12}
                            fill={COLORS.theme?.primaryBackground}
                        />
                    </View>
                </TouchableOpacity>
                <AppLabel style={[textStyle]} text={count.toString()} />
                <TouchableOpacity
                    activeOpacity={0.4}
                    onPress={() => {
                        const newCount = count + 1
                        // if (
                        //     (max === undefined || (max && newCount <= max)) &&
                        //     shouldDisableLeftButton === false
                        // ) {
                        onValueChange?.(newCount, true)
                        shouldStepperUpdateCount && setCount(newCount)
                        // }
                    }}
                >
                    <View
                        style={[
                            styles.iconBg,
                            {
                                backgroundColor:
                                    count !== max &&
                                    shouldDisableLeftButton === false
                                        ? COLORS.theme?.primaryColor
                                        : COLORS.theme
                                              ?.interface[300] /* use primary shade from Figma */,
                            },
                            buttonStyle,
                        ]}
                    >
                        <Plus
                            width={12}
                            height={12}
                            fill={
                                COLORS.theme
                                    ?.primaryBackground 
                            }
                        />
                    </View>
                </TouchableOpacity>
            </View>
        )
    }
)

const styles = StyleSheet.create({
    container: {
        borderWidth: 1,
        borderColor: COLORS.theme?.borderColor,
        backgroundColor: '#ffffff',
        borderRadius: 30,
        height: 30,
        width: 80,
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        alignContent: 'center',
        paddingHorizontal: 2,
    },
    iconBg: {
        borderRadius: 20,
        padding: 5,
    },
})
