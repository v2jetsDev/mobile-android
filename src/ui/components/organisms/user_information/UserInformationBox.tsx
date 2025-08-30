import { COLORS, FONT_SIZE, SPACE } from 'config'
import {
    BookingUser,
    FlightDetails,
} from 'models/api_responses/GetTripsResponseModel'
import React, { FC } from 'react'
import { StyleSheet, View } from 'react-native'
import Dash from 'react-native-dash'
import { AppLabel } from 'ui/components/atoms/app_label/AppLabel'
import { formatDate } from 'utils/Util'

type props = {
    bookingUser: BookingUser
    booking: FlightDetails
}

const UserInformationBox: FC<props> = ({ bookingUser, booking }) => {
    const getNameAndPriceText = (name: string, price: string) => {
        return (
            <View>
                <View style={styles.nameAndPriceContainer}>
                    <AppLabel text={name} style={styles.nameAndPriceLabel} />
                    <AppLabel text={price} style={styles.nameAndPriceLabel} />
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
        <View style={styles.container}>
            {getNameAndPriceText('Quote ID', String(booking?.id))}

            {getNameAndPriceText(
                'Customer',
                booking.companyName
                    ? booking.companyName
                    : bookingUser?.firstName + ' ' + bookingUser?.lastName
            )}

            {bookingUser?.brokerFirstName !== 'null' &&
                bookingUser?.brokerFirstName &&
                getNameAndPriceText(
                    'Sales Person',
                    booking?.brokerFirstName
                        ? bookingUser?.brokerFirstName +
                              ' ' +
                              bookingUser?.brokerLastName
                        : 'N/A'
                )}

            <View style={styles.dateOfContractContainer}>
                <AppLabel
                    text={'Date of Contract'}
                    style={styles.nameAndPriceLabel}
                />
                <AppLabel
                    text={formatDate(booking.quoteApprovedAt, 'MMM DD, YYYY')}
                    style={styles.nameAndPriceLabel}
                />
            </View>
        </View>
    )
}

export default UserInformationBox

const styles = StyleSheet.create({
    container: {
        backgroundColor: COLORS.white,
        paddingTop: SPACE.md,
        borderRadius: 6,
        borderWidth: 0.5,
        borderColor: COLORS.theme?.interface['200'],
    },
    nameAndPriceContainer: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        paddingHorizontal: SPACE.lg,
    },
    itemSeparator: {
        width: '100%',
        height: 0.5,
        paddingVertical: SPACE.md,
    },
    dateOfContractContainer: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        paddingHorizontal: SPACE.lg,
        borderBottomLeftRadius: 6,
        borderBottomRightRadius: 6,
        paddingBottom: SPACE.md,
    },
    nameAndPriceLabel: {
        fontSize: FONT_SIZE._2xs,
    },
})
