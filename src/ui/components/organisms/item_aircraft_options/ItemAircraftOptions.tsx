import { View, StyleSheet, Image, Pressable } from 'react-native'
import React, { FC } from 'react'
import { COLORS, FONT_SIZE, SPACE } from 'config'
import { AppLabel, TEXT_TYPE } from 'ui/components/atoms/app_label/AppLabel'
import Strings from 'config/Strings'
import { AircraftOption } from 'models/api_responses/GetTripsResponseModel'
import { isValueExists, toFormatNumber } from 'utils/Util'
import {
    AppButton,
    BUTTON_TYPES,
} from 'ui/components/molecules/app_button/AppButton'
type props = {
    item: AircraftOption
    onPress: () => void
    onPressAirCarftImage?: (airCraftId?: number) => void
}
const ItemAircraftOptions: FC<props> = ({
    item,
    onPress,
    onPressAirCarftImage,
}) => {
    const lineItem = item.lineItems?.[0] ?? []
    return (
        <View style={[styles.container]}>
            <View style={styles.topContainer}>
                <View style={[styles.leftContainer]}>
                    <AppLabel
                        text={item.aircraftName.toUpperCase()}
                        textType={TEXT_TYPE.BOLD}
                        style={[styles.title]}
                        numberOfLines={1}
                    />
                    <AppLabel
                        text={item.aircraftClassName}
                        style={styles.aircraftClass}
                    />
                    {isValueExists(item.aircraftPassengerCapacity) && (
                        <AppLabel
                            text={`Seats ${item.aircraftPassengerCapacity} Passengers`}
                            style={styles.aircraftClass}
                        />
                    )}
                    {isValueExists(item.aircraftNotes) && (
                        <AppLabel
                            text={item.aircraftNotes}
                            style={styles.aircraftClass}
                            numberOfLines={0}
                        />
                    )}
                </View>

                <Pressable
                    style={[styles.rightContainer]}
                    onPress={() => onPressAirCarftImage?.(item?.aircraftId)}
                >
                    <Image
                        source={{
                            uri: item?.photoURLs?.[0]?.original?.fileURL,
                        }}
                        style={[styles.imageContainer]}
                    />
                </Pressable>
            </View>
            <View style={[styles.bottomContainer]}>
                <View style={[styles.priceContainer]}>
                    <AppLabel
                        text={Strings.aircraftOptions.charterPrice}
                        textType={TEXT_TYPE.NORMAL}
                        style={[styles.price]}
                    />
                    <AppLabel
                        numberOfLines={1}
                        ellipsizeMode="tail"
                        text={toFormatNumber('$' + lineItem.amount)}
                        textType={TEXT_TYPE.SEMI_BOLD}
                        style={[styles.price, { flex: 1 }]}
                    />
                </View>
            </View>
            <AppButton
                text={'View'}
                buttonType={BUTTON_TYPES.NORMAL}
                textType={TEXT_TYPE.SEMI_BOLD}
                textStyle={[styles.viewButtonText]}
                buttonStyle={styles.viewButtonContainer}
                onPress={onPress}
            />
        </View>
    )
}

export default ItemAircraftOptions

const styles = StyleSheet.create({
    container: {
        flex: 1,
        borderRadius: SPACE.xs,
        backgroundColor: COLORS.white,
        padding: SPACE._2md,
    },
    topContainer: {
        flex: 1,
        flexDirection: 'row',
    },
    leftContainer: {
        flex: 1,
        paddingStart: 2,
        paddingVertical: SPACE.xs,
        paddingEnd: 5,
    },
    title: {
        fontSize: FONT_SIZE._2xs,
    },
    aircraftClass: {
        color: COLORS.theme?.interface[600],
        fontSize: FONT_SIZE._3xs,
        marginTop: SPACE.xs,
    },
    bottomContainer: {
        marginTop: SPACE.sm,
    },
    price: {
        color: COLORS.theme?.primaryColor,
        fontSize: FONT_SIZE._2xs,
    },
    priceContainer: {
        flex: 1,
        flexDirection: 'row',
        alignItems: 'center',
    },
    rightContainer: {
        justifyContent: 'center',
        alignItems: 'center',
    },
    imageContainer: {
        borderRadius: SPACE.xs,
        overflow: 'hidden',
        height: 80,
        width: 135,
    },
    viewButtonText: {
        fontSize: FONT_SIZE._3xs,
        color: COLORS.theme?.primaryBackground,
        textTransform: 'uppercase',
    },
    viewButtonContainer: {
        alignSelf: 'flex-start',
        paddingVertical: 0,
        width: 90,
        minHeight: 22,
        borderRadius: 6,
        backgroundColor: COLORS.theme?.primaryColor,
        marginTop: SPACE.xs,
    },
})
