import { SPACE, STRINGS } from 'config'
import React, { useCallback, useEffect, useState } from 'react'
import { Pressable, StyleProp, StyleSheet, ViewStyle } from 'react-native'
import {
    FlatListWithPb,
    OwnProps,
} from 'ui/components/organisms/flat_list/FlatListWithPb'
import FlatListEmptyState from '../flatlist_empty_state/FlatListEmptyState'

type SelectableObject = {
    id: number
}

export enum SELECTION_TYPE {
    SINGLE = 'single',
    MULTIPLE = 'multiple',
}

export interface Props<T extends SelectableObject>
    extends Omit<OwnProps<T>, 'renderItem'> {
    selectedIds?: any[]
    itemView: (
        isSelected: boolean,
        item: T,
        index: number
    ) => React.ReactElement
    onSelectionChange: (selectedIds: any) => void
    containerStyle?: StyleProp<ViewStyle>
    itemContainerStyle?: StyleProp<ViewStyle>
    selectionType?: SELECTION_TYPE
    selectedItemsCallBack?: (item: T) => void
}

const MultiSelectList = <T extends SelectableObject>({
    selectedIds,
    itemView,
    onSelectionChange,
    containerStyle,
    itemContainerStyle,
    selectionType = SELECTION_TYPE.MULTIPLE,
    selectedItemsCallBack,
    ...rest
}: Props<T>) => {
    const [_selectedIds, setSelectedIds] = useState<any[]>(selectedIds ?? [])

    useEffect(() => {
        if (selectedIds) {
            setSelectedIds(selectedIds)
        }
    }, [selectedIds])

    const renderPressableItem = useCallback(
        ({ item, index }: { item: T; index: number }) => {
            const isSelected = _selectedIds?.includes?.(item?.id)
            return (
                <Pressable
                    style={itemContainerStyle}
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
                    {itemView(isSelected, item, index)}
                </Pressable>
            )
        },
        [
            onSelectionChange,
            _selectedIds,
            itemView,
            itemContainerStyle,
            selectionType,
            selectedItemsCallBack,
        ]
    )

    return (
        <FlatListWithPb
            renderItem={renderPressableItem}
            contentContainerStyle={containerStyle}
            style={[styles.listStyle]}
            {...rest}
            noRecordFoundImage={
                <FlatListEmptyState
                    title={STRINGS.emptyStates.searchAirports_title}
                />
            }
        />
    )
}

export default MultiSelectList
const styles = StyleSheet.create({
    listStyle: {
        marginTop: SPACE.lg,
    },
    contentWrapper: {
        flex: 0,
        height: 'auto',
    },
    root: {
        flex: 1,
        justifyContent: 'center',
        backgroundColor: 'rgba(90,94,94,0.7)',
    },
})
