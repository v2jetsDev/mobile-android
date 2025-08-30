import { COLORS, FONT_SIZE, SPACE, STRINGS } from 'config'
import { useAppSelector } from 'hooks/redux'
import { FlightDetails } from 'models/api_responses/GetTripsResponseModel'
import React, { FC } from 'react'
import { ActivityIndicator, StyleSheet, View } from 'react-native'
import Dash from 'react-native-dash'
import { RootState } from 'stores/store'
import { AppLabel, TEXT_TYPE } from 'ui/components/atoms/app_label/AppLabel'
import Screen from 'ui/components/atoms/Screen'
import {
    AppButton,
    BUTTON_TYPES,
} from 'ui/components/molecules/app_button/AppButton'
import { toFormatNumber } from 'utils/Util'

type Props = {
    onSubmit: () => void
    onCancel: () => void
    flightId?: number
    booking?: FlightDetails | undefined
    loading?: boolean
    approveQuoteLoader: boolean
    cancelLoader: boolean
}

const AdditionalQuoteView: FC<Props> = ({
    onSubmit,
    onCancel,
    booking,
    loading,
    flightId,
    approveQuoteLoader,
    cancelLoader,
}) => {
    const { client } = useAppSelector((state: RootState) => state.general)
    const { user } = useAppSelector((state: RootState) => state.auth)
    const getNameAndPriceText = (name: string, price: string) => {
        return (
            <View>
                <View style={styles.nameAndPriceContainer}>
                    <AppLabel
                        text={name}
                        textType={TEXT_TYPE.NORMAL}
                        style={styles.nameAndPriceLabel}
                    />
                    <AppLabel
                        text={toFormatNumber(price)}
                        textType={TEXT_TYPE.NORMAL}
                        style={styles.nameAndPriceLabel}
                    />
                </View>
                <Dash
                    style={[styles.itemSeparator]}
                    dashThickness={0.5}
                    dashGap={0}
                    dashLength={4}
                    dashColor={COLORS.theme?.interface[200]}
                />
            </View>
        )
    }
    return (
        <Screen style={styles.screen} requiresSafeArea={false}>
            {loading && (
                <View>
                    <ActivityIndicator
                        testID="initial-loader"
                        size="large"
                        color={COLORS.black}
                        style={[
                            styles.initialPb,
                            {
                                backgroundColor: COLORS.transparent,
                            },
                        ]}
                    />
                </View>
            )}

            {booking && (
                <View style={{ flex: 1, paddingHorizontal: SPACE.lg }}>
                    <AppLabel
                        text={STRINGS.MyTrips.quotation.main_heading}
                        textType={TEXT_TYPE.BOLD}
                        style={{ fontSize: FONT_SIZE.sm }}
                    />
                    <View style={styles.container}>
                        {booking?.bookingLineItems
                            ?.filter((item) => item.flightId === flightId)
                            ?.map((mapItem) =>
                                getNameAndPriceText(
                                    mapItem.name,
                                    '$' + Number(mapItem.amount ?? 0).toFixed(2)
                                )
                            )}

                        <View style={[styles.totalContainer]}>
                            <AppLabel
                                text="Total"
                                style={{
                                    color: COLORS.white,
                                    fontSize: FONT_SIZE._2xs,
                                }}
                                textType={TEXT_TYPE.SEMI_BOLD}
                            />
                            <AppLabel
                                text={toFormatNumber(
                                    '$' +
                                        booking?.bookingLineItems
                                            ?.filter(
                                                (item) =>
                                                    item.flightId === flightId
                                            )
                                            ?.reduce(
                                                (partialSum, a) =>
                                                    partialSum +
                                                    Number(a.amount),
                                                0
                                            )
                                            .toFixed(2)
                                )}
                                style={{
                                    color: COLORS.white,
                                    fontSize: FONT_SIZE._2xs,
                                }}
                                textType={TEXT_TYPE.SEMI_BOLD}
                            />
                        </View>
                    </View>
                </View>
            )}
            {booking?.clientId !== user?.id &&
            booking?.clientId !== client?.clientId ? (
                <></>
            ) : (
                <View style={styles.bottomView}>
                    <AppButton
                        text={STRINGS.MyTrips.quotation.approve}
                        buttonType={BUTTON_TYPES.NORMAL}
                        textType={TEXT_TYPE.SEMI_BOLD}
                        textStyle={[
                            {
                                color: COLORS.theme?.primaryBackground,
                                fontSize: FONT_SIZE.xs,
                            },
                        ]}
                        buttonStyle={styles.buttonContainer}
                        onPress={onSubmit}
                        shouldShowProgressBar={approveQuoteLoader}
                    />

                    <>
                        {!cancelLoader ? (
                            <AppLabel
                                text={STRINGS.MyTrips.quotation.cancel}
                                textType={TEXT_TYPE.BOLD}
                                style={styles.cancelButton}
                                onPress={onCancel}
                            />
                        ) : (
                            <ActivityIndicator
                                testID="initial-loader"
                                size="small"
                                color={COLORS.black}
                                style={[
                                    styles.smallPb,
                                    {
                                        backgroundColor: COLORS.transparent,
                                    },
                                ]}
                            />
                        )}
                    </>
                </View>
            )}
        </Screen>
    )
}

export default AdditionalQuoteView
const styles = StyleSheet.create({
    screen: { flex: 1, paddingTop: SPACE.lg },
    itemSeparator: {
        width: '100%',
        height: 0.5,
        borderStyle: 'solid',
    },
    buttonContainer: { marginTop: SPACE.lg, borderRadius: 6 },
    bottomView: {
        backgroundColor: COLORS.white,
        paddingHorizontal: SPACE._2xl,
        paddingBottom: SPACE.lg,
        alignItems: 'center',
    },
    cancelButton: {
        textDecorationLine: 'underline',
        marginTop: SPACE.lg,
        fontSize: FONT_SIZE.sm,
    },
    nameAndPriceContainer: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        paddingHorizontal: SPACE.lg,
        paddingVertical: SPACE.md,
    },
    container: {
        backgroundColor: COLORS.white,
        marginVertical: SPACE.md,
        borderRadius: 6,
        borderWidth: 0.5,
        borderColor: COLORS.theme?.interface['200'],
    },
    totalContainer: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        paddingHorizontal: SPACE.lg,
        borderBottomLeftRadius: 6,
        borderBottomRightRadius: 6,
        backgroundColor: 'black',
        paddingVertical: SPACE.md,
        alignItems: 'center',
    },
    nameAndPriceLabel: {
        fontSize: FONT_SIZE._2xs,
    },
    initialPb: {
        width: '100%',
        height: '100%',
        justifyContent: 'center',
        alignItems: 'center',
    },
    smallPb: {
        width: 25,
        height: 25,
        justifyContent: 'center',
        alignItems: 'center',
        marginTop: SPACE.lg,
        marginBottom: 2,
    },
})
