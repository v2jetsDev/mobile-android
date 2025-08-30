import { View, StyleSheet } from 'react-native'
import React, { FC, useCallback } from 'react'
import { COLORS, FONT_SIZE, SPACE } from 'config'
import { AppLabel, TEXT_TYPE } from 'ui/components/atoms/app_label/AppLabel'
import {
    CateringMenu,
    CateringMenuItem,
} from 'models/api_responses/CateringInfoResponseModel'
import ItemCateringMenu from '../item_catering_menu/ItemCateringMenu'
import { FlatListWithPb } from '../flat_list/FlatListWithPb'

type props = {
    item: CateringMenu
    didSelectMenu: (menu: CateringMenuItem, updateQuantity?: boolean) => void
}

const ItemCatering: FC<props> = ({ item, didSelectMenu }) => {
    const renderItem = useCallback(
        // eslint-disable-next-line @typescript-eslint/no-shadow
        ({ item }: { item: CateringMenuItem }) => {
            return (
                <ItemCateringMenu menu={item} didSelectMenu={didSelectMenu} />
            )
        },
        [didSelectMenu]
    )

    return (
        <View style={[styles.container]}>
            <AppLabel
                text={item?.title?.toUpperCase()}
                textType={TEXT_TYPE.BOLD}
                style={[styles.title]}
            />
            {item?.description !== 'null' &&
                item?.description !== '' &&
                item?.description !== null && (
                    <AppLabel
                        text={item?.description}
                        style={[styles.desc]}
                        numberOfLines={0}
                    />
                )}

            <FlatListWithPb
                data={item.children}
                renderItem={renderItem}
                shouldShowProgressBar={false}
                isAllDataLoaded={true}
                scrollEnabled={false}
                keyExtractor={(_item) => _item.id.toString()}
                showsVerticalScrollIndicator={false}
                ItemSeparatorComponent={() => (
                    <View style={[styles.flatListBorders]} />
                )}
                style={[styles.flatList]}
                contentContainerStyle={[
                    {
                        marginBottom: SPACE.sm,
                    },
                ]}
            />
        </View>
    )
}

export default ItemCatering

const styles = StyleSheet.create({
    container: {
        marginBottom: SPACE.lg,
    },
    title: {
        fontSize: FONT_SIZE._2xs,
    },
    desc: {
        fontSize: FONT_SIZE._3xs,
        color: COLORS.theme?.interface[600],
        marginVertical: SPACE._2xs,
    },
    flatList: {
        borderRadius: SPACE.xs,
        overflow: 'hidden',
        marginTop: SPACE.xs,
        borderWidth: 0.5,
        borderColor: COLORS.theme?.interface[200],
        flex: 1,
    },
    flatListBorders: {
        borderBottomWidth: 1,
        borderBottomColor: COLORS.theme?.interface[200],
    },
})
