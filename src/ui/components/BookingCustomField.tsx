import React, { FC, useCallback } from 'react'
import { Pressable, StyleProp, StyleSheet, ViewStyle } from 'react-native'
import {
    AppInputField,
    AppInputFieldProps,
} from 'ui/components/molecules/appinputfield/AppInputField'
import { COLORS } from 'config'
import TakeOff from 'ui/components/svgassets/IcnTakeOff'
import Landing from 'ui/components/svgassets/IcnLanding'
import Calender from 'ui/components/svgassets/IcCalender'
import Aeroplane from 'ui/components/svgassets/IcAeroplane'
import User from 'ui/components/svgassets/User'
import FlightReturn from 'ui/components/svgassets/IcFlightReturnDate'
import { BookFlightListModel } from 'ui/screens/main/Book/RequestQuoteComponent'

type props = {
    fieldInputProps: AppInputFieldProps
    item?: BookFlightListModel
    onPress?: (item?: BookFlightListModel) => void
    containerStyle?: StyleProp<ViewStyle>
    bookFlightType?: BOOK_FLIGHT_TYPE
    onCrossIconPress?: (item?: BookFlightListModel) => void
    disable?: boolean
}

export enum BOOK_FLIGHT_TYPE {
    SELECT_PLACE = 'select_place',
    SELECT_CALENDER = 'calender',
    SELECT_AIRCRAFT = 'select_aircraft',
    SELECT_PASSENGER = 'select_passenger',
}

const BookingCustomField: FC<props> = ({
    onPress,
    fieldInputProps,
    containerStyle,
    bookFlightType,
    item,
    onCrossIconPress,
    disable,
}) => {
    const leftIcon: any = useCallback(() => {
        if (
            bookFlightType === BOOK_FLIGHT_TYPE.SELECT_PLACE &&
            fieldInputProps.placeholder === 'Where from?'
        ) {
            return (
                <TakeOff
                    width={20}
                    height={20}
                    fill={!item?.value ? COLORS.grey_normal : COLORS.black}
                />
            )
        } else if (
            bookFlightType === BOOK_FLIGHT_TYPE.SELECT_PLACE &&
            fieldInputProps.placeholder === 'Where to?'
        ) {
            return (
                <Landing
                    width={20}
                    height={20}
                    fill={!item?.value ? COLORS.grey_normal : COLORS.black}
                />
            )
        } else if (
            bookFlightType === BOOK_FLIGHT_TYPE.SELECT_PLACE &&
            fieldInputProps.placeholder === 'Where next?'
        ) {
            return (
                <Landing
                    width={20}
                    height={20}
                    fill={!item?.value ? COLORS.grey_normal : COLORS.black}
                />
                
            )
        } else if (
            bookFlightType === BOOK_FLIGHT_TYPE.SELECT_CALENDER &&
            fieldInputProps.placeholder === 'Select date and time'
        ) {
            return (
                 <Calender
                     width={20}
                     height={20}
                     fill={!item?.value ? COLORS.grey_normal : COLORS.black}
                 />
            )
        } else if (
            bookFlightType === BOOK_FLIGHT_TYPE.SELECT_CALENDER &&
            fieldInputProps.placeholder?.includes('leg')
        ) {
            return (
                 <Calender
                     width={20}
                     height={20}
                     fill={!item?.value ? COLORS.grey_normal : COLORS.black}
                 />
            )
        } else if (
            bookFlightType === BOOK_FLIGHT_TYPE.SELECT_CALENDER &&
            fieldInputProps.placeholder === 'Select return date and time'
        ) {
            return (
                 <FlightReturn
                     width={20}
                     height={20}
                     fill={!item?.value ? COLORS.grey_normal : COLORS.black}
                 />                
            )
        } else if (bookFlightType?.includes(BOOK_FLIGHT_TYPE.SELECT_AIRCRAFT)) {
            return (
                 <Aeroplane
                     width={20}
                     height={20}
                     fill={
                         !fieldInputProps?.value
                             ? COLORS.grey_normal
                             : COLORS.black
                     }
                 />
            )
        } else if (bookFlightType === BOOK_FLIGHT_TYPE.SELECT_PASSENGER) {
            let initialValue = fieldInputProps.value?.substring(1, 0)
            return (
                // <User
                //     width={20}
                //     height={20}
                //     fill={
                //         (initialValue ?? 0) > 0
                //             ? COLORS.black
                //             : COLORS.grey_normal
                //     }
                // />
                <></>
            )
        }
    }, [bookFlightType, fieldInputProps, item])

    return (
        <Pressable
            disabled={disable}
            onPress={() => {
                onPress?.(item)
            }}
            style={[styles.container, containerStyle]}
        >
            <AppInputField
                shouldDisable={true}
                leftIcon={leftIcon}
                onClickedOnRightIcon={() => onCrossIconPress?.(item)}
                {...fieldInputProps}
            />
        </Pressable>
    )
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: COLORS.theme?.primaryBackground,
        borderColor: COLORS.theme?.interface['100'],
        borderWidth: 0.5,
        borderRadius: 6,
        height: 46,
        width: '100%',
    },
})

export default BookingCustomField
