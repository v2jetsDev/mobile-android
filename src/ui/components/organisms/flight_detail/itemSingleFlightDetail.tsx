import React, { FC } from 'react'
import { View, StyleSheet, Text, Linking } from 'react-native'
import { AppLabel, TEXT_TYPE } from 'ui/components/atoms/app_label/AppLabel'
import { COLORS, FONT_SIZE, SPACE, STRINGS } from 'config'
import { TicketDetail } from 'models/api_responses/GetTripsResponseModel'
import Fonts from 'config/Fonts'
import { isValueExists } from 'utils/Util'

type props = {
    item: TicketDetail
    selectedCoordinates?: React.MutableRefObject<number[][] | undefined>
    onPressMapView?: () => void
}

const ItemSingleFlightDetail: FC<props> = ({
    item,
    selectedCoordinates,
    onPressMapView,
}) => {
    const getFBOStatus = (fbo: TicketDetail) => {
        if (
            fbo?.originFBOPhoneNumberMain ||
            fbo?.originFBOAddress ||
            fbo?.destinationFBOPhoneNumberMain ||
            fbo?.destinationFBOAddress
        ) {
            return true
        } else {
            return false
        }
    }

    const getFBODetails = (
        title: string,
        details?: string,
        onPress?: () => void
    ) => {
        if (details !== null && details !== '') {
            return (
                <View style={[styles.destinationContainer]}>
                    <Text allowFontScaling={false} style={styles.fboTitle}>
                        {title}
                        <Text
                            allowFontScaling={false}
                            style={[
                                styles.fboDetail,
                                onPress && {
                                    textDecorationLine: 'underline',
                                },
                            ]}
                            onPress={onPress}
                        >
                            {details}
                        </Text>
                    </Text>
                </View>
            )
        } else {
            return null
        }
    }
    return (
        <View style={styles.flightPlacesContainer}>
            {getFBOStatus(item) ? (
                <View>
                    {getFBODetails(
                        STRINGS.flightDetails.originFBOContact,
                        item?.originFBOPhoneNumberMain,
                        () => {
                            Linking.openURL(
                                `tel:${item.originFBOPhoneNumberMain}`
                            )
                        }
                    )}
                    {getFBODetails(
                        STRINGS.flightDetails.originFBOAddress,
                        `${
                            isValueExists(item?.originFBOAddress)
                                ? item?.originFBOAddress + ', '
                                : ''
                        }${item?.originCity}, ${item?.originState}, ${
                            item?.originCountry
                        }${
                            isValueExists(item?.originFBOZipCode)
                                ? ', ' + item?.originFBOZipCode
                                : ''
                        }`
                    )}
                    {getFBODetails(
                        STRINGS.flightDetails.originFBOZipCode,
                        item?.originFBOZipCode
                    )}
                    {getFBODetails(
                        STRINGS.flightDetails.destinationFBOContact,
                        item?.destinationFBOPhoneNumberMain,
                        () => {
                            Linking.openURL(
                                `tel:${item.destinationFBOPhoneNumberMain}`
                            )
                        }
                    )}
                    {getFBODetails(
                        STRINGS.flightDetails.destinationFBOAddress,
                        `${
                            isValueExists(item?.destinationFBOAddress)
                                ? item?.destinationFBOAddress + ', '
                                : ''
                        }${item?.destinationCity}, ${item?.destinationState}, ${
                            item?.destinationCountry
                        }${
                            isValueExists(item?.destinationFBOZipCode)
                                ? ', ' + item?.destinationFBOZipCode
                                : ''
                        }`
                    )}
                    {getFBODetails(
                        STRINGS.flightDetails.destinationFBOZipCode,
                        item?.destinationFBOZipCode
                    )}
                </View>
            ) : (
                <View>
                    <View style={styles.destinationContainer}>
                        <AppLabel
                            text={item?.originCode}
                            textType={TEXT_TYPE.SEMI_BOLD}
                            style={styles.from}
                        />
                        <AppLabel
                            text={` - ${item?.originCity} `}
                            numberOfLines={0}
                            style={{ fontSize: FONT_SIZE._2xs }}
                        />
                    </View>
                    <AppLabel
                        text={`${item?.originName}, ${item?.originState}`}
                        style={{ fontSize: FONT_SIZE._2xs }}
                    />
                </View>
            )}
            <AppLabel
                text={'View on map'}
                style={{
                    fontSize: FONT_SIZE._2xs,
                    marginTop: SPACE.xs,
                    color: COLORS.red2,
                }}
                onPress={() => {
                    if ((item.originCoordinates?.length ?? 0) > 0) {
                        selectedCoordinates!.current = [
                            item.originCoordinates!,
                            item.destinationCoordinates!,
                        ]
                        onPressMapView?.()
                    }
                }}
            />
        </View>
    )
}
const styles = StyleSheet.create({
    flightPlacesContainer: {
        paddingVertical: SPACE.sm,
        paddingHorizontal: SPACE.md,
    },
    destinationContainer: { flexDirection: 'row' },
    from: { fontSize: FONT_SIZE._2xs },
    fboDetail: {
        fontSize: FONT_SIZE._2xs,
        fontFamily: Fonts.regular,
    },
    fboTitle: {
        fontSize: FONT_SIZE._2xs,
        fontFamily: Fonts.semi_bold,
        color: COLORS.black,
        lineHeight: 17,
    },
})
export default ItemSingleFlightDetail
