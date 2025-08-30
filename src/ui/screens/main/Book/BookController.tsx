import React, { FC } from 'react'
// import OneWay from 'assets/images/ic_oneway.svg'
import OneWay from 'ui/components/svgassets/IcOneway'
// import RoundTrip from 'assets/images/ic_roundtrip.svg'
import RoundTrip from 'ui/components/svgassets/IcRoundTrip'
// import MultiLeg from 'assets/images/ic_multileg.svg'
import MultiLeg from 'ui/components/svgassets/IcMultiLeg'
import { BookFlightTabRoutes } from 'routes/BookFlightTabRoutes'
import { SvgProp } from 'utils/Util'

type prop = {}

export type bookFlightModel = {
    label: string
    value: string
    icon: SvgProp
}

export const bookFlightProperties: bookFlightModel[] = [
    {
        label: 'One-way',
        value: 'one-way',
        icon: (color: string) =>  <OneWay width={16} height={16} fill={color} />,
    },
    {
        label: 'Round Trip',
        value: 'round-trip',
        icon: (color: string) => (
          <RoundTrip width={16} height={16} fill={color} />
        ),
    },
    {
        label: 'Multi-Leg',
        value: 'multi-leg',
        icon: (color: string) => (
             <MultiLeg width={16} height={16} fill={color} />
        ),
    },
]

const BookController: FC<prop> = ({}) => {
    // eslint-disable-next-line no-lone-blocks
    {
        /* <SegmentedControl
                values={bookFlightProperties}
                selectedIndex={0}
                onChange={(value, index) => {
                    if (index === 0) {
                        navigation.navigate('OneWay')
                    } else if (index === 1) {
                        navigation.navigate('RoundTrip')
                    } else if (index === 2) {
                        navigation.navigate('MultiLeg')
                    }
                }}
            /> */
    }

    return <BookFlightTabRoutes initialRouteName={'OneWay'} />
}

export default BookController
