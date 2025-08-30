import React, { useEffect, useState } from 'react'
import {
    Dimensions,
    Pressable,
    StyleProp,
    StyleSheet,
    TouchableOpacity,
    View,
    ViewStyle,
} from 'react-native'
import { AppLabel } from 'ui/components/atoms/app_label/AppLabel'
import usePreferredTheme from 'hooks/theme/usePreferredTheme'
import EIntBoolean from 'models/enums/EIntBoolean'
import { DropDownItem as OptionsData } from 'models/DropDownItem'
import { COLORS, FONT_SIZE, SPACE } from 'config'

export type Choice = { id: number; value: string }

type Props = {
    style?: StyleProp<ViewStyle>
    values: Array<OptionsData>
    onChange?: (value: OptionsData, index: number) => void
    direction: DIRECTION_TYPE
    byDefaultSelected?: number
    itemsInRow?: number //for horizontal buttons
    shouldNotOptimize?: boolean
    isLocked?: EIntBoolean
    disabledIndex?: number
}

export enum DIRECTION_TYPE {
    HORIZONTAL = 'horizontal',
    VERTICAL = 'vertical',
}

export const RadioGroup = React.memo<Props>(
    ({
        style,
        values,
        onChange,
        itemsInRow = 2,
        direction,
        byDefaultSelected = -1,
        isLocked = EIntBoolean.FALSE,
        disabledIndex = -1,
    }) => {
        const theme = usePreferredTheme()
        const [selectedPosition, setSelectedPosition] = useState<number>(
            disabledIndex !== -1 ? disabledIndex : byDefaultSelected
        )
        //only used to sent default callback when byDefaultSelected is updated
        useEffect(() => {
            if (selectedPosition !== -1) {
                onChange?.(values[selectedPosition], selectedPosition)
            }
            // eslint-disable-next-line react-hooks/exhaustive-deps
        }, [byDefaultSelected, selectedPosition])

        function buttonPressed(position: number) {
            if (position !== selectedPosition) {
                setSelectedPosition(position)
                onChange?.(values[position], position)
            }
        }
        function getStyleAsPerCustomSelection(position: number) {
            return (
                selectedPosition === position && [
                    {
                        backgroundColor: theme.themedColors.secondaryBackground,
                    },
                ]
            )
        }
        function getStyleAsPerSelectionStatus(position: number) {
            return selectedPosition === position
                ? [
                      {
                          backgroundColor: COLORS.red,
                      },
                  ]
                : [
                      {
                          backgroundColor: !isLocked
                              ? theme.themedColors.primaryBackground
                              : theme.themedColors.secondaryBackground,
                      },
                  ]
        }

        const getDirection = () => {
            if (direction === DIRECTION_TYPE.HORIZONTAL) {
                return styles.direction_horizontal
            } else if (direction === DIRECTION_TYPE.VERTICAL) {
                return styles.direction_vertical
            }
        }

        return (
            <View
                style={[style, getDirection(), styles.radioButtonWrapper]}
                testID={'RADIO_GROUP'}
            >
                {values?.map((item, index) => (
                    <View
                        style={[
                            styles.radioButtonContainer,
                            {
                                width:
                                    Dimensions.get('window').width /
                                    (itemsInRow - 10),
                            },
                        ]}
                        key={item.value}
                    >
                        <TouchableOpacity
                            testID={'RADIO_GROUP_BUTTON'}
                            activeOpacity={isLocked ? 1 : 0.2}
                            style={[
                                styles.radioButton,
                                {
                                    borderColor: COLORS.theme?.borderColor,
                                    backgroundColor: COLORS.theme?.borderColor,
                                },
                            ]}
                            onPress={() =>
                                !isLocked &&
                                disabledIndex !== index &&
                                buttonPressed(index)
                            }
                        >
                            <View
                                style={[
                                    styles.radioButtonIcon,
                                    index === disabledIndex
                                        ? getStyleAsPerCustomSelection(
                                              disabledIndex
                                          )
                                        : getStyleAsPerSelectionStatus(index),
                                ]}
                            />
                        </TouchableOpacity>
                        <Pressable
                            testID="RADIO_GROUP_LABEL"
                            onPress={() =>
                                !isLocked &&
                                disabledIndex !== index &&
                                buttonPressed(index)
                            }
                        >
                            <AppLabel
                                style={styles.radioButtonText}
                                text={item.value ?? ''}
                                numberOfLines={0}
                            />
                        </Pressable>
                    </View>
                ))}
            </View>
        )
    }
)

const styles = StyleSheet.create({
    radioButtonContainer: {
        flexDirection: 'row',
        flex: 1,
        marginTop: SPACE.sm,
    },
    radioButtonWrapper: {
        flexWrap: 'wrap',
        alignItems: 'flex-start',
        flex: 1,
    },
    radioButton: {
        height: 20,
        width: 20,
        borderRadius: 10,
        borderWidth: 1,
        alignSelf: 'flex-start',
    },
    radioButtonIcon: {
        height: 18,
        width: 18,
        borderRadius: 10,
        justifyContent: 'flex-start',
    },
    radioButtonText: {
        fontSize: FONT_SIZE.xs,
        marginLeft: 10,
        marginRight: 16,
    },
    direction_horizontal: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        alignItems: 'center',
    },
    direction_vertical: {
        flexDirection: 'column',
    },
})
