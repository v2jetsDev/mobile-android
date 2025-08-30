import { Pressable, StyleSheet, View } from 'react-native'
import React, { FC } from 'react'
import { AppLabel, TEXT_TYPE } from '../../atoms/app_label/AppLabel'
import { COLORS, FONT_SIZE, SPACE, STRINGS } from 'config'
import Separator, { Type } from '../../atoms/separator/Separator'
import {
    InvoiceTransaction,
    Payment,
} from 'models/api_responses/GetBookingPaymentResponseModel'
import { useAppSelector } from 'hooks/redux'
import { RootState } from 'stores/store'
import { getUserFullName } from 'models/api_responses/GetUserApiResponseModel'
import { EPaymentMethod, getPaymentStatus } from 'models/enums/EPaymentMethod'
import { ScrollView } from 'react-native-gesture-handler'
import Strings from 'config/Strings'
import { formatDate, toFormatNumber } from 'utils/Util'
import {
    FlightDetails,
    shouldShowPayment,
} from 'models/api_responses/GetTripsResponseModel'

type props = {
    paymentDetails: Payment | undefined
    onPressViewMore?: () => void
    viewAll?: boolean
    navigateToPaymentOptions?: () => void
    flightData: FlightDetails | undefined
    isOpenForView?: boolean
    isSubscribeBooking?: boolean
}

const PaymentMethod: FC<props> = ({
    paymentDetails,
    onPressViewMore,
    viewAll = false,
    navigateToPaymentOptions,
    flightData,
    isOpenForView,
    isSubscribeBooking,
}) => {
    const { user } = useAppSelector((state: RootState) => state.auth)
    const { scopes } = useAppSelector((state: RootState) => state.general)
    const getText = (value: string) => {
        return (
            <AppLabel
                text={value}
                style={{
                    fontSize: FONT_SIZE._2xs,
                    paddingVertical: SPACE._2md,
                    paddingHorizontal: SPACE.lg,
                }}
            />
        )
    }

    const separatorComp = () => (
        <Separator
            type={Type.HORIZONTAL}
            thickness={0.7}
            color={COLORS.theme?.interface['200']}
        />
    )

    const getView = (_item: InvoiceTransaction) => {
        return (
            <View style={styles.listContainer}>
                {getText(
                    user?.firstName
                        ? `${getPaymentStatus(
                              _item?.paymentMethod
                          )} by ${getUserFullName(
                              user?.firstName!,
                              user?.lastName!
                          )}`
                        : `${getPaymentStatus(_item?.paymentMethod)}`
                )}
                {separatorComp()}
                {getText(
                    `${
                        _item.paymentMethod === EPaymentMethod.REFUND_AMOUNT
                            ? Strings.transactions.refundedAt
                            : Strings.transactions.paymentReceivedOn
                    }  ${formatDate(
                        _item?.createdAt.toString(),
                        'MMM, DD YYYY'
                    )}`
                )}
                {separatorComp()}
                {getText(
                    `${
                        _item.paymentMethod === EPaymentMethod.REFUND_AMOUNT
                            ? Strings.transactions.refundedAmount
                            : Strings.transactions.amountCharged
                    } ` + toFormatNumber('$' + _item?.amount?.toFixed(2))
                )}
                {_item.paymentMethod !== EPaymentMethod.REFUND_AMOUNT && (
                    <>
                        {separatorComp()}
                        {getText(`Transaction ID is ${_item?.transactionId}`)}
                    </>
                )}
            </View>
        )
    }
    return (
        <ScrollView
            style={styles.scrollView}
            showsVerticalScrollIndicator={false}
        >
            <View style={styles.headerContainer}>
                <AppLabel
                    text={STRINGS.flightDetails.payment_method}
                    textType={TEXT_TYPE.SEMI_BOLD}
                    style={styles.paymentMethodLabel}
                />
                <View
                    style={[
                        styles.statusContainer,
                        {
                            backgroundColor:
                                paymentDetails?.status === 'paid'
                                    ? '#059669'
                                    : paymentDetails?.status === 'partial'
                                    ? '#EA580C'
                                    : COLORS.theme?.interface['600'],
                        },
                    ]}
                >
                    <AppLabel
                        text={paymentDetails?.status}
                        textType={TEXT_TYPE.BOLD}
                        style={styles.selectPaymentMethodStatus}
                    />
                </View>
            </View>
            <View
                style={{
                    flexDirection: 'row',
                    marginTop: SPACE.xs,
                }}
            >
                {shouldShowPayment(flightData!) && !isOpenForView && (
                    <Pressable
                        onPress={navigateToPaymentOptions}
                        disabled={
                            isSubscribeBooking ||
                            scopes?.includes('associate-client')
                                ? true
                                : false
                        }
                    >
                        <AppLabel
                            text={STRINGS.flightDetails.selectPaymentMethod}
                            style={
                                scopes?.includes('associate-client')
                                    ? [
                                          styles.selectPaymentMethod,
                                          { color: COLORS.grey_normal },
                                      ]
                                    : [styles.selectPaymentMethod]
                            }
                        />
                    </Pressable>
                )}
            </View>

            {paymentDetails?.invoiceTransactions.map((_item, index) => {
                if (
                    !viewAll &&
                    index === paymentDetails?.invoiceTransactions?.length - 1
                ) {
                    return getView(_item)
                } else {
                    if (!viewAll) {
                        return null
                    }
                    return getView(_item)
                }
            })}

            {(paymentDetails?.invoiceTransactions.length ?? 0) > 1 &&
                !viewAll && (
                    <AppLabel
                        text={STRINGS.transactions.viewMore}
                        textType={TEXT_TYPE.BOLD}
                        onPress={onPressViewMore}
                        style={{
                            fontSize: FONT_SIZE._2xs,
                            color: COLORS.red2,
                            justifyContent: 'flex-end',
                            paddingTop: SPACE._2md,
                            alignSelf: 'flex-end',
                        }}
                    />
                )}
        </ScrollView>
    )
}

export default PaymentMethod

const styles = StyleSheet.create({
    headerContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        marginTop: SPACE.md,
    },

    scrollView: { flex: 1 },
    paymentMethodLabel: { fontSize: FONT_SIZE.lg },
    listContainer: {
        marginTop: SPACE.md,
        borderWidth: 0.5,
        borderRadius: 6,
        borderColor: COLORS.theme?.interface['200'],
        overflow: 'hidden',
        backgroundColor: COLORS.white,
    },
    paymentMethodContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        marginTop: SPACE.md,
    },
    selectPaymentMethod: {
        fontSize: FONT_SIZE._3xs,
        alignSelf: 'flex-end',
        color: COLORS.red2,
        textDecorationLine: 'underline',
        marginLeft: 5,
    },
    selectPaymentMethodStatus: {
        fontSize: FONT_SIZE._3xs,
        color: COLORS.white,
        textTransform: 'capitalize',
    },
    statusContainer: {
        alignSelf: 'flex-end',
        paddingVertical: SPACE.xs,
        paddingHorizontal: SPACE.sm,
        borderRadius: 6,
        alignItems: 'center',
        justifyContent: 'center',
    },
})
