import {
    ActivityIndicator,
    Image,
    Pressable,
    StyleSheet,
    View,
} from 'react-native'
import React, { FC, useState } from 'react'
import { COLORS, FONT_SIZE, SPACE } from 'config'
import { AppLabel, TEXT_TYPE } from 'ui/components/atoms/app_label/AppLabel'
import { Fleet } from 'models/api_responses/GetFleetResponseModel'
import { shadowStyleProps } from 'utils/Util'

type props = {
    item: Fleet
    onPressAircraft?: (fleet: Fleet) => void
}
const ItemFleet: FC<props> = ({ item, onPressAircraft }) => {
    const [isAnimating, setIsAnimating] = useState<boolean>(false)
    return (
        <Pressable
            style={[styles.container, { ...shadowStyleProps }]}
            onPress={() => onPressAircraft?.(item)}
        >
            <View style={styles.aircraftImageContainer}>
                <ActivityIndicator
                    size={'small'}
                    animating={isAnimating}
                    color={COLORS.black}
                    style={[styles.activityIndicator]}
                />
                <Image
                    source={{ uri: item.photoURLs?.[0]?.original?.fileURL }}
                    style={[styles.aircraftImage]}
                    onLoadStart={() => setIsAnimating(true)}
                />
            </View>
            <View style={[styles.bottomContainer]}>
                <AppLabel
                    text={item.aircraftClassName?.toUpperCase()}
                    textType={TEXT_TYPE.NORMAL}
                    style={[styles.name]}
                    numberOfLines={1}
                />
                <AppLabel
                    text={item.name?.toUpperCase()}
                    textType={TEXT_TYPE.SEMI_BOLD}
                    style={[styles.desc]}
                    numberOfLines={1}
                />
            </View>
        </Pressable>
    )
}

export default ItemFleet

const styles = StyleSheet.create({
    container: {
        borderRadius: SPACE.xs,
        backgroundColor: COLORS.white,
        marginRight: SPACE.lg,
        marginBottom: SPACE.md,
    },
    aircraftImage: {
        aspectRatio: 1.48,
        width: '100%',
        borderTopRightRadius: SPACE.xs,
        borderTopLeftRadius: SPACE.xs,
    },
    name: {
        fontSize: FONT_SIZE._3xs,
        color: COLORS.theme?.interface[600],
        marginTop: SPACE.md,
        textAlign: 'center',
    },
    desc: {
        marginTop: SPACE._2xs,
        fontSize: FONT_SIZE._2xs,
    },
    bottomContainer: {
        alignItems: 'center',
        justifyContent: 'center',
        paddingBottom: SPACE.md,
        paddingHorizontal: SPACE._2xs,
    },
    activityIndicator: {
        position: 'absolute',
        left: 0,
        right: 0,
        top: 0,
        bottom: 0,
    },
    aircraftImageContainer: {
        backgroundColor: COLORS.theme?.interface[200],
        borderTopRightRadius: SPACE.xs,
        borderTopRadius: SPACE.xs,
    },
})
