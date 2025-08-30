import React, { FC } from 'react'
import { AppLabel, TEXT_TYPE } from 'ui/components/atoms/app_label/AppLabel'
import { Pressable, StyleSheet, View } from 'react-native'
import { GenericModal } from 'ui/components/templates/modal/GenericModal'
import { COLORS, FONT_SIZE, SPACE, STRINGS } from 'config'
// import Cross from 'assets/images/cross.svg'
import Cross from 'ui/components/svgassets/Cross'
import PaymentMethod from 'ui/components/organisms/payment_method/PaymentMethod'
import { Payment } from 'models/api_responses/GetBookingPaymentResponseModel'
import { FlightDetails } from 'models/api_responses/GetTripsResponseModel'

type Props = {
    showModal: boolean
    onModalClose: (screenName?: string) => void
    paymentDetails: Payment | undefined
    onPressViewMore?: () => void
    navigateToPaymentOptions?: () => void
    flightData?: FlightDetails | undefined
}

export const TransactionsView: FC<Props> = ({
    showModal,
    onModalClose,
    paymentDetails,
    onPressViewMore,
    navigateToPaymentOptions,
    flightData,
}) => {
    return (
        <GenericModal
            visibility={showModal}
            hideSelf={onModalClose}
            rootStyleProp={{ backgroundColor: COLORS.theme?.interface['100'] }}
        >
            <View style={styles.rootContainer}>
                <View style={styles.signInAndCrossContainer}>
                    <AppLabel
                        style={styles.signInLabel}
                        text={STRINGS.transactions.transactions}
                        textType={TEXT_TYPE.SEMI_BOLD}
                    />
                    <Pressable
                        onPress={() => onModalClose()}
                        style={styles.crossContainer}
                    >
                        <Cross width={22} height={22} fill={COLORS.black} />
                    </Pressable>
                </View>

                <PaymentMethod
                    paymentDetails={paymentDetails}
                    onPressViewMore={onPressViewMore}
                    navigateToPaymentOptions={navigateToPaymentOptions}
                    flightData={flightData}
                    viewAll={true}
                />
            </View>
        </GenericModal>
    )
}

const styles = StyleSheet.create({
    rootContainer: {
        flex: 1,
        paddingHorizontal: SPACE._2xl,
        marginTop: SPACE._3xl,
    },

    crossContainer: {
        paddingVertical: SPACE.sm,
        paddingLeft: SPACE.sm,
    },
    signInLabel: {
        fontSize: FONT_SIZE._2xl,
    },
    signInAndCrossContainer: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
    },

    list: {
        flex: 1,
    },
})
