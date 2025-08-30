import { View, StyleSheet, Pressable, Image, ScrollView } from 'react-native'
import React, { FC, useCallback, useEffect, useRef, useState } from 'react'
import { COLORS, FONT_SIZE, SPACE } from 'config'
import { AppLabel, TEXT_TYPE } from 'ui/components/atoms/app_label/AppLabel'
// import Cross from 'assets/images/cross.svg'
import Cross from 'ui/components/svgassets/Cross'
import { GenericModal } from 'ui/components/templates/modal/GenericModal'
import { Calendar } from 'react-native-calendars'
import { AppDropdown } from 'ui/components/organisms/app_dropdown/AppDropdown'
import { DropDownItem } from 'models/DropDownItem'
// import ArrowDown from 'assets/images/chevron-down.svg'
import ArrowDown from 'ui/components/svgassets/ChevronDown'
// import Clock from 'assets/images/clock.svg'
import Clock from 'ui/components/svgassets/Clock'
import BottomViewWithButton from 'ui/components/atoms/bottom_view_with_button/BottomViewWithButton'
import Strings from 'config/Strings'
import { useSafeAreaInsets } from 'react-native-safe-area-context'
import SimpleToast from 'react-native-simple-toast'
import { formatDate } from 'utils/Util'

import dayjs from 'dayjs'
import isToday from 'dayjs/plugin/isToday'
import isSameOrAfter from 'dayjs/plugin/isSameOrAfter'
import utc from 'dayjs/plugin/utc'
import timezone from 'dayjs/plugin/timezone'

dayjs.extend(isToday)
dayjs.extend(isSameOrAfter)
dayjs.extend(utc)
dayjs.extend(timezone)

type props = {
    showModal: boolean
    onModalClose: (selectedData?: string) => void
    selectedDate: string
    selectedReturnDate: string
    selectedTripType: number
}

let data: DropDownItem[] = [
    { text: '12', value: '12:00 AM' },
    { text: '12-30', value: '12:30 AM' },
    { text: '1', value: '01:00 AM' },
    { text: '1-30', value: '01:30 AM' },
    { text: '2', value: '02:00 AM' },
    { text: '2-30', value: '02:30 AM' },
    { text: '3', value: '03:00 AM' },
    { text: '3-30', value: '03:30 AM' },
    { text: '4', value: '04:00 AM' },
    { text: '4-30', value: '04:30 AM' },
    { text: '5', value: '05:00 AM' },
    { text: '5-30', value: '05:30 AM' },
    { text: '6', value: '06:00 AM' },
    { text: '6-30', value: '06:30 AM' },
    { text: '7', value: '07:00 AM' },
    { text: '7-30', value: '07:30 AM' },
    { text: '8', value: '08:00 AM' },
    { text: '8-30', value: '08:30 AM' },
    { text: '9', value: '09:00 AM' },
    { text: '9-30', value: '09:30 AM' },
    { text: '10', value: '10:00 AM' },
    { text: '10-30', value: '10:30 AM' },
    { text: '11', value: '11:00 AM' },
    { text: '11-30', value: '11:30 AM' },
    { text: '12', value: '12:00 PM' },
    { text: '12-30', value: '12:30 PM' },
    { text: '1', value: '01:00 PM' },
    { text: '1-30', value: '01:30 PM' },
    { text: '2', value: '02:00 PM' },
    { text: '2-30', value: '02:30 PM' },
    { text: '3', value: '03:00 PM' },
    { text: '3-30', value: '03:30 PM' },
    { text: '4', value: '04:00 PM' },
    { text: '4-30', value: '04:30 PM' },
    { text: '5', value: '05:00 PM' },
    { text: '5-30', value: '05:30 PM' },
    { text: '6', value: '06:00 PM' },
    { text: '6-30', value: '06:30 PM' },
    { text: '7', value: '07:00 PM' },
    { text: '7-30', value: '07:30 PM' },
    { text: '8', value: '08:00 PM' },
    { text: '8-30', value: '08:30 PM' },
    { text: '9', value: '09:00 PM' },
    { text: '9-30', value: '09:30 PM' },
    { text: '10', value: '10:00 PM' },
    { text: '10-30', value: '10:30 PM' },
    { text: '11', value: '11:00 PM' },
    { text: '11-30', value: '11:30 PM' },
]

const CalenderView: FC<props> = ({
    showModal,
    onModalClose,
    selectedDate,
    selectedReturnDate,
    selectedTripType,
}) => {
    let calenderRef = useRef<any>()
    // const [validTimeSlots, setValidTimeSlots] = useState<DropDownItem[]>([])
    const [current, setCurrent] = useState(
        formatDate(String(new Date()), 'YYYY-MM-DD')
    )
    const [end, setEnd] = useState(null)

    const [selectedTime, setSelectedTime] = useState<DropDownItem>()

    const safeAreaInset = useSafeAreaInsets()

    useEffect(() => {
        if (selectedDate) {
            setCurrent(
                formatDate(
                    selectedDate.replace('-', ' ').replace(' : ', ':'),
                    'YYYY-MM-DD'
                )
            )

            setSelectedTime(
                data.find(
                    (item) => item.value === selectedDate.split('-')?.[1].trim()
                )
            )
        } else {
            setCurrent(formatDate(String(new Date()), 'YYYY-MM-DD'))

            setSelectedTime(data[18])
        }
    }, [selectedDate])

    useEffect(() => {
        if (selectedReturnDate) {
            setEnd(
                formatDate(
                    selectedReturnDate.replace('-', ' ').replace(' : ', ':'),
                    'YYYY-MM-DD'
                )
            )
        } else {
            setEnd(null)
        }
    }, [selectedReturnDate])

    const renderHeader = useCallback(() => {
        return (
            <View
                style={{
                    flexDirection: 'row',
                    flex: 1,
                    justifyContent: 'space-between',
                    paddingVertical: SPACE.lg,
                }}
            >
                <AppLabel
                    text={formatDate(current, 'MMMM YYYY')}
                    textType={TEXT_TYPE.SEMI_BOLD}
                    style={{ fontSize: 20 }}
                />
                <View
                    style={{
                        flexDirection: 'row',
                    }}
                >
                    {dayjs(dayjs(current).format('YYYY-MM')).isAfter(
                        dayjs().format('YYYY-MM')
                    ) && (
                        <Pressable
                            onPress={() => {
                                calenderRef?.current?.subMonth(1)
                            }}
                            style={{ paddingHorizontal: SPACE.md }}
                        >
                            <Image
                                source={require('assets/images/calender_arrow_left.png')}
                                style={{ width: 12, height: 12 }}
                                resizeMode="contain"
                            />
                        </Pressable>
                    )}
                    <View style={{ marginStart: SPACE._2xs }} />

                    <Pressable
                        onPress={() => {
                            calenderRef?.current?.addMonth(1)
                        }}
                        style={{
                            paddingStart: SPACE.md,
                        }}
                    >
                        <Image
                            source={require('assets/images/calender_arrow_right.png')}
                            style={{ width: 12, height: 12 }}
                            resizeMode="contain"
                        />
                    </Pressable>
                </View>
            </View>
        )
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [current])

    const getCalendarStyle = () => {
        return {
            backgroundColor: '#ffffff',
            calendarBackground: '#ffffff',
            textSectionTitleColor: COLORS.black,
            textSectionTitleDisabledColor: COLORS.theme?.interface['300'],
            selectedDayBackgroundColor: COLORS.black,
            selectedDayTextColor: '#ffffff',
            // todayTextColor: '#00adf5',
            dayTextColor: COLORS.black,
            textDisabledColor: COLORS.theme?.interface['300'],
            dotColor: COLORS.black,
            selectedDotColor: 'red',
            arrowColor: COLORS.black,
            disabledArrowColor: '#d9e1e8',
            monthTextColor: COLORS.black,
            indicatorColor: COLORS.black,
            textDayFontFamily: 'AcuminPro-Regular',
            textMonthFontFamily: 'AcuminPro-Regular',
            textDayHeaderFontFamily: 'AcuminPro-Regular',
            textDayFontWeight: '400',
            textMonthFontWeight: 'bold',
            textDayHeaderFontWeight: '700',
            textDayFontSize: 18,
            textMonthFontSize: 20,
            textDayHeaderFontSize: 15,
            'stylesheet.day.basic': {
                base: {
                    width: 40,
                    height: 40,
                    justifyContent: 'center',
                    alignItems: 'center',
                },
                today: {
                    // backgroundColor: '#BB0000',
                    // borderRadius: 8,
                },
                selected: {
                    backgroundColor: '#BB0000',
                    borderRadius: 8,
                },
                todayText: {
                    // color: COLORS.white,
                    // fontWeight: '500',
                },
                selectedText: {
                    color: COLORS.white,
                    fontWeight: '500',
                },
            },

            'stylesheet.day.period': {
                base: {
                    width: 38,
                    height: 34,
                    alignItems: 'center',
                    justifyContent: 'center',
                },
            },
            'stylesheet.calendar.header': {
                week: {
                    paddingVertical: SPACE.md,
                    flexDirection: 'row',
                    justifyContent: 'space-around',
                    borderBottomWidth: 0.8,
                    borderColor: COLORS.theme?.interface['200'],
                },
                header: {
                    flexDirection: 'row',
                    justifyContent: 'space-between',
                    marginTop: 6,
                    alignItems: 'center',
                },
            },
        }
    }

    const renderMarkedDates = useCallback(() => {
        if (selectedTripType === 1) {
            const markedDates = {}
            if (current) {
                markedDates[current] = {
                    startingDay: true,
                    color: COLORS.red2,
                    textColor: 'white',
                }

                if (end) {
                    if (current !== end) {
                        let currentDate = dayjs(current).add('1', 'day')
                        while (currentDate.isBefore(dayjs(end))) {
                            const dateString = currentDate.format('YYYY-MM-DD')
                            markedDates[dateString] = {
                                color: COLORS.red,
                                textColor: 'white',
                            }
                            currentDate = currentDate.add(1, 'day')
                        }

                        markedDates[end] = {
                            endingDay: true,
                            color: COLORS.red2,
                            textColor: 'white',
                        }
                    } else {
                        markedDates[current].startingDay = false
                    }
                }
            }
            return markedDates

            // return {
            //     '2024-07-21': {
            //         startingDay: true,
            //         color: COLORS.red2,
            //         textColor: 'white',
            //     },
            //     '2024-07-22': {
            //         color: COLORS.red,
            //         textColor: 'white',
            //     },
            //     '2024-07-23': {
            //         color: COLORS.red,
            //         textColor: 'white',
            //     },
            //     '2024-07-24': {
            //         color: COLORS.red,
            //         textColor: 'white',
            //     },
            //     '2024-07-25': {
            //         endingDay: true,
            //         color: COLORS.red2,
            //         textColor: 'white',
            //     },
            // }
        }

        return {
            [current]: { selected: true },
        }
    }, [selectedTripType, current, end])

    const getCalender = useCallback(() => {
        return (
            <Calendar
                // Initially visible month. Default = now
                key={current}
                ref={(ref: any) => (calenderRef.current = ref)}
                current={current}
                minDate={formatDate(String(new Date()), 'YYYY-MM-DD')}
                maxDate={'2080-05-30'}
                onDayPress={(day) => {
                    if (selectedTripType === 1) {
                        if (!current) {
                            setCurrent(day.dateString)
                            setEnd(null)
                        } else if (!end) {
                            const start = dayjs(current)
                            const end = dayjs(day.dateString)
                            if (end.isSameOrAfter(start)) {
                                setEnd(day.dateString)
                            } else {
                                setCurrent(day.dateString)
                                setEnd(null)
                            }
                        } else {
                            setCurrent(day.dateString)
                            setEnd(null)
                        }
                    } else {
                        setCurrent(day.dateString)
                    }
                }}
                monthFormat={'MMMM yyyy'}
                onMonthChange={(month: any) => {
                    setCurrent(formatDate(month.dateString, 'YYYY-MM'))
                }}
                hideArrows={true}
                hideExtraDays={false}
                disableMonthChange={false}
                firstDay={7}
                hideDayNames={false}
                showWeekNumbers={false}
                onPressArrowLeft={(subtractMonth) => subtractMonth()}
                onPressArrowRight={(addMonth) => addMonth()}
                disableAllTouchEventsForDisabledDays={false}
                enableSwipeMonths={true}
                markingType={selectedTripType === 1 ? 'period' : 'custom'}
                state="selected"
                markedDates={renderMarkedDates()}
                renderHeader={renderHeader}
                theme={getCalendarStyle()}
            />
        )
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [calenderRef, current, renderMarkedDates, getCalendarStyle])

    // useEffect(() => {
    //     let start = 0
    //     const isDateToday = dayjs(current).isToday()
    //     if (isDateToday) {
    //         start = dayjs().format('H')
    //     }

    //     let timeSlots = []

    //     for (let h = start; h <= 23; h++) {
    //         for (let m = 0; m < 60; m += 30) {
    //             const nextDateTime = formatDate(
    //                 current + ' ' + h + m,
    //                 'YYYY-MM-DD H:mm'
    //             )

    //             const currentDateTime = formatDate(
    //                 String(dayjs()),
    //                 'YYYY-MM-DD H:mm'
    //             )
    //             if (dayjs(nextDateTime).isAfter(dayjs(currentDateTime))) {
    //                 timeSlots.push({
    //                     text: m ? `${h}-${m}` : `${h}`,
    //                     value: dayjs()
    //                         .startOf('day')
    //                         .set('hour', h)
    //                         .set('minute', m)
    //                         .format('hh:mm A'),
    //                 })
    //             }
    //         }
    //     }
    //     setValidTimeSlots([...timeSlots])
    //     if (timeSlots.length > 0) {
    //         setSelectedTime(timeSlots[0])
    //     }
    // }, [current])
    const validateDateTime = useCallback(() => {
        if (current.length === 7) {
            SimpleToast.show('Please select the date')
            return
        }
        // const timezones = ['Asia/Karachi', 'America/New_York', 'Europe/London']
        // let formattedDate
        // for (const tz of timezones) {
        //     formattedDate = dayjs.tz(current, tz).format('MMM DD, YYYY')
        // }
        // onModalClose(formattedDate + ' - ' + selectedTime?.value)
        onModalClose(
            dayjs(current).utc(true).format('MMM DD, YYYY') +
                ' - ' +
                selectedTime?.value,
            dayjs(end).utc(true).format('MMM DD, YYYY') +
                ' - ' +
                selectedTime?.value
        )
    }, [current, end, onModalClose, selectedTime?.value])

    return (
        <GenericModal visibility={showModal} hideSelf={onModalClose}>
            <ScrollView
                showsVerticalScrollIndicator={false}
                style={styles.keyboardAvoidingView}
                contentContainerStyle={{ paddingBottom: SPACE.lg }}
                bounces={false}
            >
                <View style={[styles.container]}>
                    <View style={styles.flightMapAndCrossContainer}>
                        <AppLabel
                            text="Select outbound date and time"
                            textType={TEXT_TYPE.SEMI_BOLD}
                        />
                        <Pressable
                            style={styles.cross}
                            onPress={() => onModalClose()}
                        >
                            <Cross width={22} height={22} fill={COLORS.black} />
                        </Pressable>
                    </View>

                    <AppLabel
                        style={styles.flightLabelSmall}
                        text="Select Date"
                        textType={TEXT_TYPE.SEMI_BOLD}
                    />

                    {getCalender()}

                    <AppLabel
                        style={[
                            styles.flightLabelSmall,
                            { marginTop: SPACE.lg },
                        ]}
                        text="Select time slot"
                        textType={TEXT_TYPE.SEMI_BOLD}
                    />

                    <AppDropdown
                        items={data}
                        selectedItemCallback={(item) => {
                            setSelectedTime(item)
                        }}
                        preselectedItemString={
                            selectedTime?.value ?? data?.[18].value
                        }
                        textStyle={{ color: COLORS.black }}
                        style={{
                            backgroundColor: COLORS.theme?.interface['100'],
                            marginTop: SPACE.lg,
                        }}
                        dropDownIcon={() => <ArrowDown />}
                        leftIcon={() => <Clock />}
                        shouldShowCustomIcon={true}
                    />
                </View>
            </ScrollView>
            <BottomViewWithButton
                text={Strings.common.done.toUpperCase()}
                isDisable={selectedTripType === 1 && !end}
                onPress={validateDateTime}
                containerStyle={
                    safeAreaInset.bottom <= 0
                        ? { paddingBottom: SPACE.lg }
                        : undefined
                }
            />
        </GenericModal>
    )
}

export default CalenderView

const styles = StyleSheet.create({
    container: {
        paddingHorizontal: SPACE._2xl,
        flex: 1,
    },
    keyboardAvoidingView: {
        flex: 1,
    },
    cross: {
        paddingVertical: SPACE._2xs,
        paddingLeft: SPACE._2xs,
    },
    rootContainer: {},
    flightMapAndCrossContainer: {
        paddingTop: SPACE._3xl,

        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: SPACE.lg,
    },
    flightLabelSmall: {
        fontSize: FONT_SIZE._3xs,
        color: COLORS.theme?.interface['600'],
        textTransform: 'uppercase',
    },
    map: {
        width: '100%',
        height: '100%',
        marginTop: SPACE.lg,
    },
})
