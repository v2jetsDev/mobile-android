import { StyleSheet, View } from 'react-native'
import React, { FC } from 'react'
import { AppLabel, TEXT_TYPE } from '../../atoms/app_label/AppLabel'
import { COLORS, FONT_SIZE, SPACE, STRINGS } from 'config'
import Dash from 'react-native-dash'
import { ClientNotes } from 'models/api_responses/GetTripsResponseModel'
import { CateringDetail } from 'models/api_requests/BookingAdditionalRequestModel'
import { isValueExists } from 'utils/Util'

type props = {
    clientNotes?: ClientNotes | undefined
    isOpenForView?: boolean
}

const ApprovedAdditionalRequest: FC<props> = ({
    clientNotes,
    isOpenForView,
}) => {
    const getText = (title: string, modifiers: string) => {
        return (
            <View style={styles.itemContainer}>
                <AppLabel
                    text={title}
                    textType={TEXT_TYPE.SEMI_BOLD}
                    style={styles.title}
                />
                <AppLabel
                    text={modifiers}
                    numberOfLines={0}
                    style={styles.modifier}
                />
            </View>
        )
    }

    const getCateringDetails = () => {
        if ((clientNotes?.cateringDetails?.length ?? 0) <= 0) {
            return undefined
        }

        return clientNotes?.cateringDetails
            ?.reduce(
                (newArray: string[], _item: CateringDetail) => (
                    newArray.push(_item.name), newArray
                ),
                []
            )
            .join(', ')
    }

    return (
        <>
            {(getCateringDetails() ||
                (clientNotes?.groundTransportation?.[0]?.length ?? 0) > 0 ||
                isValueExists(clientNotes?.additionalNotes)) && (
                <View>
                    <AppLabel
                        text={
                            clientNotes?.status === 'approved'
                                ? STRINGS.flightDetails
                                      .approved_additional_requests
                                : clientNotes?.status === 'cancelled'
                                ? STRINGS.flightDetails
                                      .cancelled_additional_requests
                                : STRINGS.flightDetails
                                      .pending_additional_requests
                        }
                        textType={TEXT_TYPE.SEMI_BOLD}
                        style={[
                            styles.approvedAdditionalLabel,
                            {
                                paddingTop: isOpenForView
                                    ? SPACE._2md
                                    : SPACE._2xl,
                            },
                        ]}
                    />
                    <View style={[styles.container]}>
                        {getCateringDetails() && (
                            <>
                                {getText('Catering', getCateringDetails()!)}
                                <Dash
                                    style={styles.itemSeparator}
                                    dashThickness={1}
                                    dashGap={0}
                                    dashLength={4}
                                    dashColor={COLORS.theme?.interface[200]}
                                />
                            </>
                        )}
                        {(clientNotes?.groundTransportation?.[0]?.length ?? 0) >
                            0 && (
                            <>
                                {getText(
                                    'Ground TransPort',
                                    clientNotes?.groundTransportation?.[0]!
                                )}
                                <Dash
                                    style={styles.itemSeparator}
                                    dashThickness={1}
                                    dashGap={0}
                                    dashLength={4}
                                    dashColor={COLORS.theme?.interface[200]}
                                />
                            </>
                        )}
                        {isValueExists(clientNotes?.additionalNotes) &&
                            getText(
                                'Additional Request',
                                clientNotes?.additionalNotes!
                            )}
                    </View>
                </View>
            )}
        </>
    )
}

export default ApprovedAdditionalRequest

const styles = StyleSheet.create({
    container: {
        borderWidth: 0.5,
        borderRadius: 6,
        marginTop: SPACE.md,
        borderColor: COLORS.theme?.interface['200'],
        overflow: 'hidden',
        backgroundColor: COLORS.white,
    },
    approvedAdditionalLabel: { fontSize: FONT_SIZE.lg },
    itemSeparator: {
        width: '100%',
        height: 0.5,
        // paddingVertical: SPACE.lg,
    },
    itemContainer: {
        paddingHorizontal: SPACE.lg,
        paddingVertical: SPACE._2md,
    },
    title: {
        fontSize: FONT_SIZE._3xs,
        textTransform: 'uppercase',
        color: COLORS.theme?.interface['600'],
    },
    modifier: { fontSize: FONT_SIZE._2xs, marginTop: SPACE.xs },
})
