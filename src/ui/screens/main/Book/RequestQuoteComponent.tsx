import React, { FC, useCallback, useEffect, useRef, useState } from 'react'
import { Pressable, StyleSheet, View } from 'react-native'
import { COLORS, FONT_SIZE, SPACE, STRINGS } from 'config'
import BookingCustomField, {
    BOOK_FLIGHT_TYPE,
} from 'ui/components/BookingCustomField'
import UpdatePassenger from './UpdatePassenger'
// import Cross from 'assets/images/cross.svg'
import Cross from 'ui/components/svgassets/Cross'

import { BookingData } from './oneway/OneWayView'
import SearchAirportController from '../search_airport/SearchAirportController'
import { Airport } from 'models/api_responses/SearchAirportsResponseModel'
import CalenderController from '../outbound_date/CalenderController'
import useEffectWithSkipFirstTime from 'hooks/useEffectWithSkipFirstTime'

type props = {
    item: BookingData
    showCross?: boolean
    crossCallback?: () => void
    showCalender?: boolean
    onDataChange: (
        places: BookFlightListModel[],
        outboud: BookFlightListModel[],
        passengers: number
    ) => void
    index?: number
    selectedIndex?: number
    selectedTripType?: number
}

export type BookFlightListModel = {
    id: number
    label: string
    value: string
    placeHolder: string
    type: BOOK_FLIGHT_TYPE
    airport?: Airport
}

const RequestQuoteComponent: FC<props> = ({
    showCross = false,
    crossCallback,
    onDataChange,
    item,
    index,
    selectedIndex,
    selectedTripType,
}) => {
    const [bookFlightData, setBookFlightData] = useState<BookFlightListModel[]>(
        item.data.places
    )
    const [outBoundDate, setOutBoundDate] = useState<BookFlightListModel[]>(
        item.data.outbound
    )
    const [count, setCount] = useState<number>(item.data.passengers)
    const [calendarItemIndex, setCalendarItemIndex] = useState(-1)
    const [searchItemIndex, setSearchItemIndex] = useState(-1)
    const placeItemRef = useRef<BookFlightListModel>()
    const outBoundItemRef = useRef<BookFlightListModel>()

    useEffectWithSkipFirstTime(() => {
        setBookFlightData(item.data.places)
        setOutBoundDate(item.data.outbound)
        setCount(item.data.passengers)
    }, [item])

    // commented previous calendar prompt implementation and added new below
    // useEffect(() => {
    //     if (showCalender) {
    //         outBoundItemRef.current = outBoundDate?.[0]
    //         setShouldShowCalenderModal(true)
    //     }
    //     // eslint-disable-next-line react-hooks/exhaustive-deps
    // }, [showCalender])

    //prompt user for booking empty states when departure slected
    useEffect(() => {
        if (
            bookFlightData?.[0]?.value !== '' &&
            bookFlightData?.[1]?.value === ''
        ) {
            placeItemRef.current = bookFlightData?.[1]
            setTimeout(() => {
                setSearchItemIndex(index!)
            }, 800)
        } else if (
            bookFlightData?.[0]?.value !== '' &&
            bookFlightData?.[1]?.value !== '' &&
            outBoundDate?.[0]?.value === '' &&
            selectedIndex === index
        ) {
            outBoundItemRef.current = outBoundDate?.[0]
            setTimeout(() => {
                setCalendarItemIndex(index!)
            }, 500)
        } else if (
            bookFlightData?.[0]?.value !== '' &&
            bookFlightData?.[1]?.value !== '' &&
            outBoundDate?.[0]?.value !== '' &&
            outBoundDate?.[0]?.return_value === '' &&
            selectedTripType === 1 &&
            selectedIndex === index
        ) {
            outBoundItemRef.current = outBoundDate?.[0]
            setTimeout(() => {
                setCalendarItemIndex(index!)
            }, 500)
        }
    }, [bookFlightData, index, selectedIndex, selectedTripType, outBoundDate])

    //show selected places
    const onPlaceDataItemPress = useCallback(
        (places: BookFlightListModel) => {
            placeItemRef.current = places
            setSearchItemIndex(index!)
        },
        [index]
    )

    const onPlaceItemSelect = useCallback(
        (selectedItem: Airport) => {
            let result = bookFlightData.find(
                (prevValue: BookFlightListModel) =>
                    prevValue.id === placeItemRef.current?.id
            )

            if (!result) {
                return
            }

            result = { ...result }
            result.value = selectedItem.name
            result.airport = selectedItem

            setBookFlightData((prev) => {
                let newItems = [...prev]
                newItems.splice(
                    bookFlightData.findIndex(
                        (prevValue: BookFlightListModel) =>
                            prevValue.id === result?.id
                    ),
                    1,
                    result!
                )

                onDataChange([...newItems], outBoundDate, count)

                return [...newItems]
            })
        },
        [bookFlightData, count, onDataChange, outBoundDate]
    )
    //show selected places end

    //show selected date
    const outBoundItemPress = useCallback(
        (bound: BookFlightListModel) => {
            outBoundItemRef.current = bound
            setCalendarItemIndex(index!)
        },
        [index]
    )

    const onDateSelected = useCallback(
        (selectedDate: string, selectedReturnDate: string) => {
            let result = outBoundDate.find(
                (prevValue: BookFlightListModel) =>
                    prevValue.id === outBoundItemRef.current?.id
            )

            if (!result) {
                return
            }

            result = { ...result }
            result.value = selectedDate
            result.return_value = selectedReturnDate

            setOutBoundDate((prev) => {
                let newItems = [...prev]
                newItems.splice(
                    outBoundDate.findIndex(
                        (prevValue: BookFlightListModel) =>
                            prevValue.id === result?.id
                    ),
                    1,
                    result!
                )

                onDataChange(bookFlightData, [...newItems], count)
                return [...newItems]
            })
        },
        [bookFlightData, count, onDataChange, outBoundDate]
    )
    //show selected date end

    const UpdatePassengerCount = () => (
        <UpdatePassenger
            onChange={(value) => {
                setCount(value)
                onDataChange(bookFlightData, outBoundDate, value)
            }}
            count={count}
        />
    )

    return (
        <View style={[styles.container]}>
            {showCross && (
                <Pressable
                    style={{
                        zIndex: 1,
                        alignSelf: 'flex-end',
                    }}
                    onPress={crossCallback}
                >
                    <Cross
                        width={22}
                        height={22}
                        fill={COLORS.theme?.interface['400']}
                    />
                </Pressable>
            )}
            <View
                style={{
                    borderRadius: 6,
                    overflow: 'hidden',
                    marginTop: SPACE.md,
                }}
            >
                {bookFlightData.map((place) => {
                    return (
                        <BookingCustomField
                            fieldInputProps={{
                                shouldDisable: true,
                                placeholder: place.placeHolder,
                                placeholderTextColor:
                                    COLORS.theme?.interface['600'],
                                value: place.value,
                                rightIcon: () => null,
                                pointerEvents: 'none',
                                selection: { start: 0 },
                            }}
                            item={place}
                            onPress={(placeData) =>
                                onPlaceDataItemPress(placeData!)
                            }
                            bookFlightType={place.type}
                            containerStyle={{
                                borderWidth: 0,
                                borderBottomWidth: 0.5,
                                borderRadius: 0,
                            }}
                        />
                    )
                })}
                {outBoundDate.map((outbound) => {
                    return (
                        <BookingCustomField
                            fieldInputProps={{
                                shouldDisable: true,
                                placeholder: outbound.placeHolder,
                                placeholderTextColor:
                                    COLORS.theme?.interface['600'],
                                value:
                                    selectedTripType === 1
                                        ? outbound.value &&
                                          outbound.return_value
                                            ? `${outbound.value}/${outbound.return_value}`
                                            : ''
                                        : outbound.value,
                                pointerEvents: 'none',
                                selectedTripType,
                            }}
                            item={outbound}
                            onPress={(placeData) =>
                                outBoundItemPress(placeData!)
                            }
                            bookFlightType={outbound.type}
                            containerStyle={{
                                borderWidth: 0,
                                borderBottomWidth: 0.5,
                                borderRadius: 0,
                            }}
                        />
                    )
                })}
                <BookingCustomField
                    fieldInputProps={{
                        placeholder: `0 ${STRINGS.oneWay.passengers}`,
                        placeholderTextColor: COLORS.theme?.interface['600'],
                        value:
                            (Number(count) ?? 0) > 0
                                ? `${count} ${STRINGS.oneWay.passengers}`
                                : undefined,
                        rightIcon: UpdatePassengerCount,
                    }}
                    bookFlightType={BOOK_FLIGHT_TYPE.SELECT_PASSENGER}
                    containerStyle={{
                        borderRadius: 0,
                        borderColor: COLORS.transparent,
                    }}
                />
            </View>

            <SearchAirportController
                onModalClose={() => {
                    setSearchItemIndex(-1)
                }}
                showModal={searchItemIndex === index}
                didSelectItem={(selectedItem: Airport) => {
                    onPlaceItemSelect(selectedItem)
                }}
            />

            <CalenderController
                onModalClose={(
                    selectedData?: string,
                    selectedReturnData?: string
                ) => {
                    if (selectedData) {
                        onDateSelected(selectedData, selectedReturnData)
                    }
                    setCalendarItemIndex(-1)
                }}
                showModal={calendarItemIndex === index}
                selectedDate={outBoundDate?.[0].value}
                selectedReturnDate={outBoundDate?.[0].return_value}
                selectedTripType={selectedTripType}
            />
        </View>
    )
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
    },
    listContainer: {
        borderWidth: 0.5,
        borderTopLeftRadius: 6,
        borderTopRightRadius: 6,
        borderColor: COLORS.theme?.interface['200'],
        overflow: 'hidden',
    },
    nextFieldStyle: { marginTop: SPACE.md },
    continueButtonText: {
        fontSize: FONT_SIZE.sm,
        color: COLORS.theme?.primaryBackground,
    },
    buttonDisableContainer: {
        marginVertical: SPACE.lg,
        borderRadius: 6,
        backgroundColor: COLORS.theme?.interface['200'],
    },
    continueButtonContainer: {
        marginVertical: SPACE.lg,
        borderRadius: 6,
        backgroundColor: COLORS.theme?.primaryColor,
    },
    addLegContainer: {
        justifyContent: 'flex-start',
        flexDirection: 'row',
    },
    addLegViewStyle: {
        marginTop: SPACE.md,
        marginRight: SPACE.md,
    },
    addLegLabel: {
        fontSize: FONT_SIZE._2xs,
        color: COLORS.theme?.primaryColor,
        paddingLeft: SPACE._2xs,
    },
})

export default RequestQuoteComponent
