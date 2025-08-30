import { View, Pressable, StyleSheet, Image } from 'react-native'
import React, { FC } from 'react'
import { COLORS, FONT_SIZE, SPACE } from 'config'
import { AppLabel, TEXT_TYPE } from 'ui/components/atoms/app_label/AppLabel'
import RadioOn from 'assets/images/radio_box_on.svg'
import { shadowStyleProps } from 'utils/Util'
import { AircraftType } from 'models/api_responses/GetAircraftTypeResponseModel'

type props = {
    item: AircraftType
    onPress?: (aircraftType: AircraftType) => void
}

const ItemAircraftType: FC<props> = ({ item, onPress }) => {
    return (
        <Pressable style={[styles.container]} onPress={() => onPress?.(item)}>
            <Image
                source={{ uri: item?.photoURLs?.[0]?.original?.fileURL }}
                style={[styles.aircraftImage]}
            />
            {item.isSelected ? (
                // <RadioOn style={[styles.checkBox]} />
                <></>
            ) : (
                <View style={[styles.radioOffIcon, styles.checkBox]} />
            )}
            <View
                style={[
                    styles.bottomCotainer,
                    {
                        backgroundColor: item.isSelected
                            ? COLORS.red2
                            : COLORS.white,
                    },
                ]}
            >
                <AppLabel
                    text={item.name}
                    textType={TEXT_TYPE.NORMAL}
                    style={[
                        styles.name,
                        {
                            color: item.isSelected
                                ? COLORS.white
                                : COLORS.black,
                        },
                    ]}
                    numberOfLines={0}
                />
            </View>
        </Pressable>
    )
}

export default ItemAircraftType

const styles = StyleSheet.create({
    container: {
        borderRadius: SPACE.xs,
        backgroundColor: COLORS.white,
        marginHorizontal: SPACE._2md,
        marginBottom: SPACE.lg,
        ...shadowStyleProps,
    },
    aircraftImage: {
        height: 116,
        width: '100%',
        borderTopRightRadius: SPACE.xs,
        borderTopLeftRadius: SPACE.xs,
    },
    name: {
        fontSize: FONT_SIZE._2xs,
        paddingVertical: SPACE.md,
        textAlign: 'center',
    },
    bottomCotainer: {
        alignItems: 'center',
        justifyContent: 'center',
        borderBottomLeftRadius: 6,
        borderBottomRightRadius: 6,
    },
    checkBox: { position: 'absolute', top: SPACE.sm, left: SPACE.sm },
    radioOffIcon: {
        height: 16,
        width: 16,
        backgroundColor: COLORS.white,
        borderRadius: 4,
        borderWidth: 0.5,
        borderColor: COLORS.theme?.interface[300],
    },
})
