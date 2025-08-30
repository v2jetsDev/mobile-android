import React, { useEffect, useRef, useState } from 'react'
import {
    Animated,
    Easing,
    StyleProp,
    StyleSheet,
    TouchableOpacity,
    View,
    ViewStyle,
} from 'react-native'
import { AppLog, SvgProp, TAG } from 'utils/Util'
import { AppLabel, TEXT_TYPE } from 'ui/components/atoms/app_label/AppLabel'
import { COLORS, FONT_SIZE, SPACE } from 'config'
import useEffectWithSkipFirstTime from 'hooks/useEffectWithSkipFirstTime'

export type Choice = { label: string; value: string; icon?: SvgProp }

interface Props {
    containerStyle?: StyleProp<ViewStyle>
    tabStyle?: StyleProp<ViewStyle>
    values: Array<Choice>
    selectedIndex?: number
    onChange?: (value: Choice, index: number) => void
    isDisabled?: boolean
}

export const SegmentedControl = React.memo<Props>(
    ({
        onChange,
        selectedIndex = 0,
        containerStyle,
        tabStyle,
        values,
        isDisabled = false,
    }) => {
        AppLog.log(() => 'rendering SegmentedControl...', TAG.V2_JETS)

        if (values.length < 2) {
            throw new Error('At-least 2 values are required')
        }

        const [selectedPosition, setSelectedPosition] = useState<number>(
            values.length - 1 >= selectedIndex ? selectedIndex : 0
        )

        useEffectWithSkipFirstTime(() => {
            setSelectedPosition(selectedIndex)
        }, [selectedIndex])

        // setup animation
        const [segmentWidth, setSegmentWidth] = useState(0)
        const animation = useRef(new Animated.Value(0)).current
        useEffect(() => {
            function computeToValue() {
                return segmentWidth * (selectedPosition || 0)
            }

            if (animation) {
                Animated.timing(animation, {
                    toValue: computeToValue(),
                    duration: 150,
                    easing: Easing.out(Easing.quad),
                    useNativeDriver: true,
                }).start()
            }
        }, [animation, segmentWidth, selectedPosition])

        function getStyleAsPerSelectionStatus(position: number) {
            return selectedPosition === position
                ? [{ color: COLORS.white }]
                : [{ color: COLORS.theme?.interface['600'] }]
        }

        function buttonPressed(position: number) {
            if (!isDisabled) {
                const oldSelectedOption = selectedPosition
                setSelectedPosition(position)
                if (position !== oldSelectedOption) {
                    onChange?.(values[position], position)
                }
            }
        }

        const selectPadding = 0

        const getSelectedTabStyle = (currentIndex: number) => {
            if (currentIndex === 0) {
                return styles.firstSelectedBg
            } else if (currentIndex === 1) {
                return styles.midSelectedBg
            } else {
                return styles.lastSelectedBg
            }
        }

        return (
            <View>
                <View
                    style={[styles.container, containerStyle]}
                    onLayout={({
                        nativeEvent: {
                            layout: { width },
                        },
                    }) => {
                        const newSegmentWidth = values.length
                            ? width / values.length
                            : 0
                        if (newSegmentWidth !== segmentWidth) {
                            animation.setValue(
                                newSegmentWidth * (selectedIndex || 0)
                            )
                            setSegmentWidth(newSegmentWidth)
                        }
                    }}
                >
                    <Animated.View
                        testID={'animatedView'}
                        style={[
                            styles.selectedOptionBg,

                            getSelectedTabStyle(selectedPosition),
                            { transform: [{ translateX: animation }] },
                            {
                                width: segmentWidth - selectPadding * 2,
                                top: selectPadding,
                                bottom: selectPadding,
                                start: selectPadding,
                                end: selectPadding,
                                backgroundColor: COLORS.theme?.primaryColor,
                            },
                        ]}
                    />

                    <View style={styles.segmentsContainer}>
                        {values &&
                            values.map((value, index) => {
                                return (
                                    <View
                                        style={{
                                            flex: 1,
                                            borderLeftWidth:
                                                (index === 1 &&
                                                    selectedPosition === 2) ||
                                                (index === 2 &&
                                                    selectedPosition === 0)
                                                    ? 1
                                                    : 0,
                                            borderColor:
                                                index === 0
                                                    ? COLORS.white
                                                    : COLORS.theme?.interface[
                                                          '200'
                                                      ],
                                        }}
                                    >
                                        <TouchableOpacity
                                            style={[
                                                styles.tabContainer,
                                                tabStyle,
                                            ]}
                                            key={value.value}
                                            onPress={() => {
                                                buttonPressed(index)
                                            }}
                                        >
                                            <View
                                                style={{
                                                    flexDirection: 'row',
                                                    alignItems: 'center',
                                                }}
                                            >
                                                {value.icon?.(
                                                    getStyleAsPerSelectionStatus(
                                                        index
                                                    )?.[0].color
                                                )}
                                                <AppLabel
                                                    style={[
                                                        styles.text,
                                                        {
                                                            marginLeft:
                                                                value.icon
                                                                    ? SPACE._2xs
                                                                    : 0,
                                                        },
                                                        getStyleAsPerSelectionStatus(
                                                            index
                                                        ),
                                                    ]}
                                                    textType={TEXT_TYPE.NORMAL}
                                                    text={value.label}
                                                />
                                            </View>
                                        </TouchableOpacity>
                                    </View>
                                )
                            })}
                    </View>
                </View>
            </View>
        )
    }
)

const styles = StyleSheet.create({
    container: {
        flexDirection: 'row',
        borderStyle: 'solid',
        alignItems: 'center',
        borderRadius: 6,
        overflow: 'hidden',
        height: 40,
        backgroundColor: COLORS.white,
        borderColor: COLORS.theme?.interface['200'],
        borderWidth: 1,
    },
    selectedOptionBg: {
        position: 'absolute',
        borderRadius: 6,
    },
    text: {
        fontSize: FONT_SIZE._2xs,
    },
    selectedOption: {},
    unselectedOption: {},
    segmentsContainer: {
        flex: 1,
        flexDirection: 'row',
        justifyContent: 'space-around',
        alignItems: 'center',
        backgroundColor: 'transparent',
    },
    tabContainer: {
        flex: 1,
        justifyContent: 'center',
        alignContent: 'center',
        alignItems: 'center',
    },
    firstSelectedBg: {
        borderTopRightRadius: 0,
        borderBottomRightRadius: 0,
    },
    midSelectedBg: {
        borderRadius: 0,
    },
    lastSelectedBg: {
        borderTopLeftRadius: 0,
        borderBottomLeftRadius: 0,
    },
})
