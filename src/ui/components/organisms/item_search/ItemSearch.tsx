import { View, StyleSheet, Pressable } from 'react-native'
import React, { FC } from 'react'
import {
    Airport,
    getAirportLocation,
} from 'models/api_responses/SearchAirportsResponseModel'
// import Airplane from 'assets/images/icn_airplane.svg'
import Airplane from 'ui/components/svgassets/IcnAirplane'
import { AppLabel, TEXT_TYPE } from 'ui/components/atoms/app_label/AppLabel'
import { COLORS, FONT_SIZE, SPACE } from 'config'
import CountryFlag from 'react-native-country-flag'

type props = {
    item: Airport
    didSelectItem: (item: Airport) => void
    value: string
}

const ItemSearch: FC<props> = ({ item, didSelectItem }) => {
    return (
        <Pressable
            style={[styles.container]}
            onPress={() => didSelectItem(item)}
        >
            <View style={[styles.leftContainer]}>
                <View style={{ justifyContent: 'center' }}>
                    <Airplane height={20} width={20} />
                </View>
                <View style={[styles.textContainer]}>
                    <AppLabel
                        text={item.name}
                        textType={TEXT_TYPE.SEMI_BOLD}
                        style={[styles.name]}
                        numberOfLines={1}
                    />
                    <AppLabel
                        text={getAirportLocation(item)}
                        textType={TEXT_TYPE.SEMI_BOLD}
                        style={[styles.desc]}
                        numberOfLines={1}
                    />
                </View>
            </View>
            <View style={[styles.rightContainer]}>
                <CountryFlag isoCode={item.country} size={20} />
            </View>
        </Pressable>
    )
}

export default ItemSearch

const styles = StyleSheet.create({
    container: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        paddingVertical: SPACE._2md,
    },
    leftContainer: {
        flexDirection: 'row',
        flex: 1,
    },
    textContainer: {
        marginLeft: SPACE._2md,
        justifyContent: 'space-between',
        flex: 1,
    },
    name: {
        fontSize: FONT_SIZE._2xs,
    },
    desc: {
        fontSize: FONT_SIZE._3xs,
        marginTop: SPACE._2xs,
        color: COLORS.theme?.interface[600],
    },
    dashedBorder: {
        borderTopWidth: 1,
        borderStyle: 'dashed',
        borderColor: COLORS.theme?.interface[200],
    },
    rightContainer: {},
    itemSeparator: {
        width: '100%',
        height: 0.5,
    },
})
