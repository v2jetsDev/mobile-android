// A utility class

import { SPACE } from 'config'
import React from 'react'
import { ViewStyle } from 'react-native'
import { Color, NumberProp } from 'react-native-svg'
import dayjs from 'dayjs'
import { TicketDetail } from 'models/api_responses/GetTripsResponseModel'
import advancedFormat from 'dayjs/plugin/advancedFormat'
import isBetween from 'dayjs/plugin/isBetween'

dayjs.extend(isBetween)

export enum TAG {
    ONE_SIGNAL = 'one_signal',
    NOTIFICATION = 'notification',
    AUTHENTICATION = 'authentication',
    VERSION_CHECK = 'version_check',
    API = 'api',
    TRACE_UPDATE = 'trace_update',
    V2_JETS = 'v2_jets',
    DOCUMENT_PICKER = 'document_picker',
}

export const AppLog = (function () {
    const LOGS_TAG_FILTER: TAG[] = []
    return {
        log: (onComputeMessage: () => string, tag?: string | TAG) => {
            if (tag && LOGS_TAG_FILTER.includes(tag)) {
                // eslint-disable-next-line no-console
                console.log(onComputeMessage())
            }
        },
        warn: (message?: any, ...optionalParams: any[]) => {
            // eslint-disable-next-line no-console
            console.warn(message, ...optionalParams)
        },
        bug: (message?: any, ...optionalParams: any[]) => {
            // eslint-disable-next-line no-console
            console.error(message, ...optionalParams)
        },
    }
})()

export const isValueExists = (value: string = ''): boolean => {
    return (
        value !== undefined &&
        value !== '' &&
        value !== null &&
        value !== 'null'
    )
}

export const toPriceString = (function () {
    return {
        toString: (currency?: string, amount?: number) => {
            return (
                (currency ?? '£') +
                ' ' +
                (amount != null
                    ? (Math.round(amount * 100) / 100).toFixed(2)
                    : '0.00')
            )
        },
    }
})()

export const toFormatNumber = (
    price: string,
    currency: string = '$',
    fracDigit: number = 2
) => {
    if (price.substring(0, 1) === currency) {
        return `${currency}${Number(price.substring(1)).toLocaleString(
            undefined,
            {
                minimumFractionDigits: fracDigit,
            }
        )}`
    } else {
        return `${Number(price.substring(1)).toLocaleString(undefined, {
            minimumFractionDigits: fracDigit,
        })}`
    }
}

export enum TruncateEnum {
    SHORT = 11,
    MEDIUM = 15,
    LONG = 20,
}
export const truncateString = function (
    textToTruncate: string,
    truncateLength: TruncateEnum
) {
    return textToTruncate.substring(0, truncateLength)
}

/***
 * @example parameterizedString("my name is %s1 and surname is %s2", "John", "Doe");
 * @return "my name is John and surname is Doe"
 *
 * @firstArgument {String} like "my name is %s1 and surname is %s2"
 * @otherArguments {String | Number}
 * @returns {String}
 */
export const parameterizedString = (...args: string[]) => {
    const str = args[0]
    const params = args.filter((arg: string, index: number) => index !== 0)
    if (!str) {
        return ''
    }
    return str.replace(/%s[0-9]+/g, (matchedStr: string) => {
        const variableIndex = Number.parseInt(matchedStr.replace('%s', '')) - 1
        return params[variableIndex]
    })
}

// eslint-disable-next-line @typescript-eslint/no-unused-vars
export function delay<T, U, V>(t: T, v?: V) {
    return new Promise<U>((resolve) => {
        setTimeout(resolve.bind(null), t)
    })
}

export type SvgProp = (
    color?: Color,
    width?: NumberProp,
    height?: NumberProp
) => React.ReactElement

export const shadowStyleProps: ViewStyle = {
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 6,
    elevation: 2,
}

export const listItemSeparator: ViewStyle = {
    height: SPACE.lg,
}

export const listContentContainerStyle: ViewStyle = {
    paddingVertical: SPACE.lg,
}

export const loginRegx = new RegExp('(?=.*[0-9])(?=.*[A-Z])[A-Za-z\\d]{8,}$')

export const getCircularReplacer = () => {
    const seen = new WeakSet()
    return (key: any, value: any) => {
        if (typeof value === 'object' && value !== null) {
            if (seen.has(value)) {
                return
            }
            seen.add(value)
        }
        return value
    }
}
export const isValidAge = (date: string) => {
    const formattedDAte = formatDate(date, 'MM / DD / YYYY')

    return dayjs(new Date()).diff(
        formatDate(formattedDAte, 'MM/DD/YYYY'),
        'years',
        false
    )
}

export const formatDate = (
    date?: string,
    outputFormat: string = 'YYYY-MM-DD',
    inputFormat?: string
) => {
    dayjs.extend(advancedFormat)

    //with advanced format you can do this like these
    // dayjs(date).format('dddd, MMMM Do [at] h:mma')
    //Friday,April 1st at 9:27pm

    //dayjs(date).format('Do, YYYY')
    //17th, 2022

    if (inputFormat) {
        return dayjs(dayjs(date).format(inputFormat)).format(outputFormat)
    }
    return dayjs(date).format(outputFormat)
}

export const phoneFormat = (input: string | undefined) => {
    let temp = ('' + input).replace(/\D/g, '')
    if (temp && temp?.length === 11) {
        temp = temp.substring(temp.length - 11)
        temp = temp.match(/^(\d{1})(\d{3})(\d{3})(\d{4})$/)
        if (temp) {
            return `+${temp[1]} (${temp[2]}) ${temp[3]}-${temp[4]}`
        }
    } else {
        temp = temp.substring(temp.length - 10)
        temp = temp.match(/^(\d{3})(\d{3})(\d{4})$/)
        if (temp) {
            return `(${temp[1]}) ${temp[2]}-${temp[3]}`
        }
    }
    return input
}

export const getLandingTime = (data: TicketDetail) => {
    let originIsInBetween = false
    const originDaylightStartDate = data?.originDaylightStartDate
    const originDaylightEndDate = data?.originDaylightEndDate
    if (originDaylightStartDate && originDaylightEndDate) {
        originIsInBetween = dayjs(
            `${data.takeOffDate} ${data.takeOffTime}`
        ).isBetween(
            dayjs(originDaylightStartDate),
            dayjs(originDaylightEndDate)
        )
    }
    const originTimezone =
        originIsInBetween && data?.originUTCDaylightOffset
            ? data?.originUTCDaylightOffset
            : data?.originUTCOffset || 0

    const destinationDaylightStartDate = data?.destinationDaylightStartDate
    const destinationDaylightEndDate = data?.destinationDaylightEndDate
    let isInBetween = false
    if (destinationDaylightStartDate && destinationDaylightEndDate) {
        isInBetween = dayjs(
            `${data.landingDate} ${data.landingTime}`
        ).isBetween(
            dayjs(destinationDaylightStartDate),
            dayjs(destinationDaylightEndDate)
        )
    }

    const destinationTimezone =
        isInBetween && data?.destinationUTCDaylightOffset
            ? data?.destinationUTCDaylightOffset
            : data?.destinationUTCOffset || 0

    const destinationDateTime =
        data.landingDate && data.landingTime
            ? dayjs(`${data.landingDate} ${data.landingTime}`)
                  ?.utcOffset(
                      isNaN(originTimezone)
                          ? originTimezone
                          : parseInt(originTimezone),
                      true
                  )
                  ?.utc()
                  ?.utcOffset(
                      isNaN(destinationTimezone)
                          ? destinationTimezone
                          : parseInt(destinationTimezone)
                  )
            : ''
    const destinationDate = destinationDateTime
        ? destinationDateTime?.format('ddd, MMM DD, YYYY')
        : ''
    const destinationTime = destinationDateTime
        ? destinationDateTime?.format('hh:mm A')
        : ''

    return {
        destinationDate: destinationDate,
        destinationTime: destinationTime,
    }
}

export const getFlightDuration = (flight: TicketDetail) => {
    let landingTime = formatDate(
        flight.landingDate + ' ' + flight.landingTime,
        'YYYY-MM-DD HH:mm:ss'
    )
    let takeOffTime = formatDate(
        flight.takeOffDate + ' ' + flight.takeOffTime,
        'YYYY-MM-DD HH:mm:ss'
    )
    let totalTime = dayjs(formatDate(landingTime, 'YYYY-MM-DD HH:mm:ss')).diff(
        formatDate(takeOffTime, 'YYYY-MM-DD HH:mm:ss')
    )

    let finalTime =
        Math.floor(dayjs.duration(totalTime).asHours()) +
        dayjs.utc(totalTime).format(':mm')
    return finalTime
}
