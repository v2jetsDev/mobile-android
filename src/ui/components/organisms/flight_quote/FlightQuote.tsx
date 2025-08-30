import { COLORS, FONT_SIZE, SPACE } from 'config'
import { LineItem } from 'models/api_responses/GetTripsResponseModel'
import { FlightDetails } from 'models/api_responses/GetTripsResponseModel'
import EScreen from 'models/enums/EScreen'
import React, { FC, useCallback } from 'react'
import { StyleSheet, View } from 'react-native'
import Dash from 'react-native-dash'
import { AppLabel, TEXT_TYPE } from 'ui/components/atoms/app_label/AppLabel'
import { toFormatNumber } from 'utils/Util'
import { FlatListWithPb } from '../flat_list/FlatListWithPb'

type props = {
    booking?: FlightDetails
    eScreen: EScreen
    selectedIndex?: number
    showAdditionalReq?: boolean
    insuranceStatus?: string
    contractOpenForReview?: boolean
}

const FlightQuote: FC<props> = ({
    booking,
    eScreen,
    selectedIndex = 0,
    showAdditionalReq = false,
    insuranceStatus,
    contractOpenForReview,
}) => {
    const getNameAndPriceText = (
        name: string,
        price: string,
        requiredDash?: boolean
    ) => {
        return (
            <View>
                {requiredDash && (
                    <Dash
                        style={[styles.itemSeparator]}
                        dashThickness={0.5}
                        dashGap={0}
                        dashLength={4}
                        dashColor={COLORS.theme?.interface[200]}
                    />
                )}

                <View style={styles.nameAndPriceContainer}>
                    <AppLabel text={name} style={styles.nameAndPriceLabel} />
                    <AppLabel
                        text={toFormatNumber(price)}
                        style={styles.nameAndPriceLabel}
                    />
                </View>
            </View>
        )
    }

    const getActualAmount = useCallback(
        (percentage: number) => {
            return (
                (percentage / 100) *
                Number(
                    eScreen === EScreen.AIRCRAFT_OPTIONS
                        ? booking?.aircraftOptions?.[selectedIndex]
                              ?.lineItems?.[0].amount
                        : booking?.bookingLineItems?.[0].amount
                )
            )
                .toFixed(2)
                .toString()
        },
        [
            booking?.aircraftOptions,
            booking?.bookingLineItems,
            eScreen,
            selectedIndex,
        ]
    )

    const renderItem = useCallback(
        ({ item }: { item: LineItem }) => {
            if (item.name !== 'Insurance Fee') {
                if (item?.amount) {
                    return getNameAndPriceText(
                        item.name,
                        '$' + Number(item?.amount).toFixed(2)
                    )
                } else
                    return getNameAndPriceText(
                        item.name,
                        '$' + getActualAmount(item?.percentage ?? 0)
                    )
            } else {
                return <></>
            }
        },
        [getActualAmount]
    )

    const getSegmentItem = () => {
        if (eScreen === EScreen.AIRCRAFT_OPTIONS)
            return booking?.aircraftOptions?.[selectedIndex]?.lineItems?.find(
                (item) => item.name.includes('Segment')
            )
        else
            return booking?.bookingLineItems?.find((item) =>
                item.name.includes('Segment')
            )
    }

    const getFetItem = () => {
        if (eScreen === EScreen.AIRCRAFT_OPTIONS) {
            return booking?.aircraftOptions?.[selectedIndex]?.lineItems?.find(
                (item) => item.name.includes('FET')
            )
        } else {
            return booking?.bookingLineItems?.find((item) =>
                item.name.includes('FET')
            )
        }
    }
    const getInsuranceFee = () => {
        if (eScreen === EScreen.FLIGHT_DETAILS_VIEW || contractOpenForReview) {
            if ((booking?.insuranceFee! * booking?.total!) / 100 === 0) {
                return undefined
            } else {
                return (booking?.insuranceFee! * booking?.total!) / 100
            }
        }
        if (
            eScreen === EScreen.InsurancePolicy &&
            insuranceStatus === 'Accept'
        ) {
            return (booking?.insuranceFee! * booking?.total!) / 100
        }
    }

    const renderTotal = () => {
        if (eScreen === EScreen.InsurancePolicy) {
            let total = booking?.bookingLineItems?.reduce(
                (partialSum, a) => partialSum + Number(a.amount),
                0
            )
            return ((total ?? 0) + (getInsuranceFee() ?? 0)).toFixed(2)
        } else {
            return booking?.bookingLineItems
                ?.reduce((partialSum, a) => partialSum + Number(a.amount), 0)
                .toFixed(2)
        }
    }

    return (
        <View style={styles.container}>
            <FlatListWithPb
                data={
                    eScreen === EScreen.AIRCRAFT_OPTIONS
                        ? booking?.aircraftOptions?.[
                              selectedIndex
                          ]?.lineItems?.filter(
                              (_item) =>
                                  !_item.name.includes('FET') &&
                                  !_item.name.includes('Segment') &&
                                  !_item.isAdditionalQuote
                          )
                        : booking?.bookingLineItems?.filter(
                              (_item) =>
                                  !_item.name.includes('FET') &&
                                  !_item.name.includes('Segment') &&
                                  !_item.isAdditionalQuote
                          )
                }
                renderItem={renderItem}
                ItemSeparatorComponent={() => (
                    <Dash
                        style={[styles.itemSeparator]}
                        dashThickness={0.5}
                        dashGap={0}
                        dashLength={4}
                        dashColor={COLORS.theme?.interface[200]}
                    />
                )}
                style={styles.list}
                ListFooterComponent={() => (
                    <>
                        {getFetItem() &&
                            getNameAndPriceText(
                                (getFetItem()?.percentage ?? 0) > 0
                                    ? 'FET (' + getFetItem()?.percentage + '%)'
                                    : 'FET',
                                '$' +
                                    String(
                                        (getFetItem()?.percentage ?? 0) > 0 &&
                                            eScreen === EScreen.AIRCRAFT_OPTIONS
                                            ? getFetItem()?.percentage!
                                            : Number(
                                                  getFetItem()?.amount!
                                              ).toFixed(2)
                                    ),
                                true
                            )}
                        {getSegmentItem() &&
                            getNameAndPriceText(
                                'Segment Fee Tax',
                                '$' +
                                    String(
                                        Number(
                                            getSegmentItem()?.amount
                                        ).toFixed(2)
                                    ),
                                true
                            )}
                        {getInsuranceFee() &&
                            getNameAndPriceText(
                                'Insurance Fee',
                                '$' +
                                    String(
                                        Number(getInsuranceFee()).toFixed(2)
                                    ),
                                true
                            )}

                        {showAdditionalReq &&
                            booking?.bookingFlight?.map((_booking) => {
                                if (
                                    booking?.bookingLineItems
                                        ?.filter(
                                            (item) =>
                                                item.flightId === _booking.id &&
                                                item.isAdditionalQuote
                                        )
                                        ?.reduce(
                                            (partialSum, a) =>
                                                partialSum + Number(a.amount),
                                            0
                                        )
                                ) {
                                    return getNameAndPriceText(
                                        `Additional Req (${_booking.originCode} - ${_booking.destinationCode})`,
                                        '$' +
                                            booking?.bookingLineItems
                                                ?.filter(
                                                    (item) =>
                                                        item.flightId ===
                                                            _booking.id &&
                                                        item.isAdditionalQuote
                                                )
                                                ?.reduce(
                                                    (partialSum, a) =>
                                                        partialSum +
                                                        Number(a.amount),
                                                    0
                                                )
                                                ?.toFixed(2) ?? '',
                                        true
                                    )
                                } else return null
                            })}

                        <View style={[styles.totalContainer]}>
                            <AppLabel
                                text="Total"
                                textType={TEXT_TYPE.SEMI_BOLD}
                                style={{
                                    color: COLORS.white,
                                    fontSize: FONT_SIZE._2xs,
                                }}
                            />
                            <AppLabel
                                text={toFormatNumber(
                                    eScreen === EScreen.AIRCRAFT_OPTIONS
                                        ? `$${Number(
                                              booking?.aircraftOptions?.[
                                                  selectedIndex
                                              ]?.total
                                          ).toFixed(2)}`
                                        : `$${renderTotal()}`
                                )}
                                textType={TEXT_TYPE.SEMI_BOLD}
                                style={{
                                    color: COLORS.white,
                                    fontSize: FONT_SIZE._2xs,
                                }}
                            />
                        </View>
                    </>
                )}
            />
        </View>
    )
}

export default FlightQuote

const styles = StyleSheet.create({
    container: {
        backgroundColor: COLORS.white,
        marginVertical: SPACE.md,
        borderRadius: 6,
        borderWidth: 0.5,
        borderColor: COLORS.theme?.interface['200'],
    },
    list: {
        flex: 1,
    },
    nameAndPriceContainer: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        paddingHorizontal: SPACE.lg,
        paddingVertical: SPACE.md,
    },
    itemSeparator: {
        width: '100%',
        height: 0.5,
        borderStyle: 'solid',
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
})
