import { View, StyleSheet } from 'react-native'
import React, { FC } from 'react'
import { COLORS, SPACE } from 'config'
import { LinkButton } from 'ui/components/atoms/link_button/LinkButton'
import Strings from 'config/Strings'
import Separator, { Type } from 'ui/components/atoms/separator/Separator'
// import TakeOff from 'assets/images/icn_take_off.svg'
import TakeOff from 'ui/components/svgassets/IcnTakeOff'
// import Landing from 'assets/images/icn_landing.svg'
import Landing from 'ui/components/svgassets/IcnLanding'

type props = {}

const FlightInfo: FC<props> = ({}) => {
    return (
        <View style={[styles.flightQuestionContainer]}>
            <LinkButton
                onPress={() => {}}
                leftIcon={() =>  <TakeOff />}
                text={Strings.home.whereFrom}
            />
            <Separator type={Type.HORIZONTAL} thickness={0.5} />
            <LinkButton
                onPress={() => {}}
                leftIcon={() =>  <Landing />}
                text={Strings.home.whereTo}
            />
        </View>
    )
}
export default FlightInfo

const styles = StyleSheet.create({
    flightQuestionContainer: {
        height: 100,
        width: '100%',
        borderRadius: SPACE.xs,
        backgroundColor: COLORS.white,
        marginTop: SPACE.sm,
        borderColor: COLORS.theme?.interface[200],
        borderWidth: 0.5,
        flexDirection: 'column',
        justifyContent: 'space-evenly',
        paddingHorizontal: SPACE.lg,
    },
})
