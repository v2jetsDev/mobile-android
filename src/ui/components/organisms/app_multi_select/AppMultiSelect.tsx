import { COLORS, FONT_SIZE, SPACE, STRINGS } from 'config'
import { usePreferredTheme } from 'hooks'
import React, { useCallback, useEffect, useState } from 'react'
import {
    Pressable,
    StyleProp,
    StyleSheet,
    ViewStyle,
    Modal,
    View,
} from 'react-native'
import {
    FlatListWithPb,
    OwnProps,
} from 'ui/components/organisms/flat_list/FlatListWithPb'
// import Cross from 'assets/images/ic_cross.svg'
import Cross from 'ui/components/svgassets/IcCross'

import {
    AppButton,
    BUTTON_TYPES,
} from 'ui/components/molecules/app_button/AppButton'
import {
    AppLabel,
    AppLabelProps,
    TEXT_TYPE,
} from 'ui/components/atoms/app_label/AppLabel'
import { shadowStyleProps } from 'utils/Util'
import { useAppSelector } from 'hooks/redux'
import { RootState } from 'stores/store'

type SelectableObject = {
    id: number
}

export enum SELECTION_TYPE {
    SINGLE = 'single',
    MULTIPLE = 'multiple',
}

export interface Props<T extends SelectableObject>
    extends Omit<OwnProps<T>, 'renderItem'> {
    selectedItems?: any[]
    itemView: (
        item: T,
        isSelected: boolean,
        index?: number
    ) => React.ReactElement
    onSelectionChange: (selectedIds: any) => void
    containerStyle?: StyleProp<ViewStyle>
    itemContainerStyle?: StyleProp<ViewStyle>
    selectionType?: SELECTION_TYPE
    selectedItemsCallBack?: (item: T) => void
    isVisible: boolean
    closeModal: () => void
    labelProps?: AppLabelProps
    isModify?: boolean
    onModifyCallback?: () => void
    buttonLoader?: boolean
    disableBtn?: boolean
    disableSelection?: boolean
    shouldShowHeaderComponent?: boolean
    listHeaderComponent?: React.ComponentType<any> | null
    onSubscribe?: () => void
    subcribeLoading?: boolean
    setIsForUnsubscribe?: React.Dispatch<React.SetStateAction<boolean>>
    setIsForManageSubscription?: React.Dispatch<React.SetStateAction<boolean>>
}

const AppMultiSelectList = <T extends SelectableObject>({
    selectedItems,
    itemView,
    onSelectionChange,
    containerStyle,
    itemContainerStyle,
    selectionType = SELECTION_TYPE.MULTIPLE,
    selectedItemsCallBack,
    isVisible,
    closeModal,
    isModify,
    onModifyCallback,
    buttonLoader = false,
    disableBtn = false,
    disableSelection = false,
    shouldShowHeaderComponent,
    listHeaderComponent,
    onSubscribe,
    subcribeLoading,
    setIsForUnsubscribe,
    setIsForManageSubscription,
    ...rest
}: Props<T>) => {
    const [_selectedIds, setSelectedIds] = useState<any[]>(selectedItems ?? [])
    const { themedColors } = usePreferredTheme()
    const { scopes } = useAppSelector((state: RootState) => state.general)
    useEffect(() => {
        if (selectedItems) {
            setSelectedIds(selectedItems)
        }
    }, [selectedItems])

    const renderPressableItem = useCallback(
        ({ item, index }: { item: T; index: number }) => {
            const isSelected = _selectedIds?.includes?.(item?.id)
            return (
                <Pressable
                    style={itemContainerStyle}
                    disabled={disableSelection}
                    onPress={() => {
                        setSelectedIds((prevState: any) => {
                            let newList: any
                            if (isSelected) {
                                if (selectionType === SELECTION_TYPE.SINGLE) {
                                    newList = [...prevState]
                                } else {
                                    newList = [
                                        ...prevState.filter(
                                            (_item: any) => _item !== item.id
                                        ),
                                    ]
                                }
                            } else {
                                let myList = [...prevState]
                                if (selectionType === SELECTION_TYPE.SINGLE) {
                                    myList = []
                                }
                                myList.push(item.id)
                                onSelectionChange?.(myList)
                                return myList
                            }
                            onSelectionChange?.(newList)
                            return newList
                        })
                        selectedItemsCallBack?.(item)
                    }}
                >
                    {itemView(item, isSelected, index)}
                </Pressable>
            )
        },
        [
            _selectedIds,
            itemContainerStyle,
            disableSelection,
            itemView,
            selectedItemsCallBack,
            onSelectionChange,
            selectionType,
        ]
    )

    return (
        <Modal
            testID="dropdown-modal"
            visible={isVisible}
            animationType="none"
            transparent={true}
        >
            <View style={styles.root}>
                <View style={styles.contentWrapper}>
                    <View style={[styles.content]}>
                        <FlatListWithPb
                            renderItem={renderPressableItem}
                            contentContainerStyle={[
                                containerStyle,
                                {
                                    paddingBottom: SPACE._4xl,
                                },
                            ]}
                            ListHeaderComponent={listHeaderComponent}
                            style={[styles.listStyle]}
                            {...rest}
                        />
                        {shouldShowHeaderComponent ? (
                            <View style={{ marginHorizontal: SPACE._2xl }}>
                                <AppButton
                                    text={STRINGS.AddExistingTrip.subscribe}
                                    buttonType={BUTTON_TYPES.NORMAL}
                                    textType={TEXT_TYPE.SEMI_BOLD}
                                    textDisableStyle={{
                                        textTransform: 'uppercase',
                                    }}
                                    buttonStyle={styles.buttonStyle}
                                    onPress={onSubscribe}
                                    shouldShowProgressBar={subcribeLoading}
                                />
                                <Pressable
                                    onPress={() => {
                                        setIsForManageSubscription?.(false)
                                        setIsForUnsubscribe?.(true)
                                    }}
                                    disabled={scopes?.includes(
                                        'associate-client'
                                    )}
                                >
                                    <AppLabel
                                        text={STRINGS.booking.unsubscribe_trip}
                                        style={styles.manageSubscription}
                                    />
                                </Pressable>
                            </View>
                        ) : (
                            <View style={[styles.button]}>
                                <AppButton
                                    shouldShowProgressBar={
                                        isModify ? buttonLoader : false
                                    }
                                    text={isModify ? 'Update' : 'Continue'}
                                    onPress={
                                        isModify ? onModifyCallback : closeModal
                                    }
                                    isDisable={
                                        rest.data === undefined ||
                                        (rest?.data?.length ?? 0) === 0 ||
                                        disableBtn
                                    }
                                    buttonStyle={[
                                        {
                                            borderRadius: 8,
                                        },
                                    ]}
                                    textType={TEXT_TYPE.SEMI_BOLD}
                                    textStyle={[styles.continueButtonText]}
                                />
                            </View>
                        )}
                    </View>
                    <Pressable
                        style={[
                            styles.circleWrapper,
                            {
                                backgroundColor: themedColors.interface['100'],
                            },
                        ]}
                        testID="close-modal"
                        onPress={closeModal}
                    >
                        <View
                            style={[
                                styles.circle,
                                {
                                    borderWidth: 0.6,
                                    borderColor: COLORS.black,
                                    backgroundColor: COLORS.transparent,
                                },
                            ]}
                        >
                            <Cross
                                width={15}
                                height={15}
                                fill={themedColors.interface['700']}
                            />
                        </View>
                    </Pressable>
                </View>
            </View>
        </Modal>
    )
}

export default AppMultiSelectList
const styles = StyleSheet.create({
    listStyle: {
        marginTop: SPACE.xl,
    },
    root: {
        flex: 1,
        justifyContent: 'center',
        backgroundColor: 'rgba(90,94,94,0.7)',
    },
    //to handle auto height according to list
    contentWrapper: {
        flex: 0,
        height: 'auto',
    },
    content: {
        borderRadius: 10,
        justifyContent: 'center',
        marginHorizontal: 25,
        marginVertical: 60,
        paddingBottom: SPACE.lg,
        backgroundColor: COLORS.theme?.primaryBackground,
        overflow: 'hidden',
    },
    manageSubscription: {
        color: COLORS.theme?.primaryColor,
        fontSize: FONT_SIZE._2xs,
        textAlign: 'center',
        textDecorationLine: 'underline',
        marginVertical: SPACE.lg,
    },
    buttonStyle: {
        borderRadius: 6,
        backgroundColor: COLORS.theme?.primaryColor,
    },
    circleWrapper: {
        top: 70,
        right: 45,
        position: 'absolute',
        justifyContent: 'center',
        alignItems: 'center',
        borderRadius: 10,
    },
    circle: {
        borderWidth: 1.5,
        alignItems: 'center',
        justifyContent: 'center',
        width: 25,
        height: 25,
        borderRadius: 50,
    },
    button: {
        paddingHorizontal: SPACE._2xl,
        paddingTop: SPACE._2md,
        paddingBottom: SPACE.xl,
        position: 'absolute',
        bottom: 0,
        width: '100%',
        backgroundColor: COLORS.white,
        ...shadowStyleProps,
    },
    continueButtonText: {
        fontSize: FONT_SIZE.sm,
        color: COLORS.theme?.primaryBackground,
        textTransform: 'uppercase',
    },
})
