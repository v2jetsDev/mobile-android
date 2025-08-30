import { View, Text, StyleSheet } from 'react-native'
import React, { FC } from 'react'

type props = {}

const MyTripsView: FC<props> = ({}) => {
    return (
        <View style={[styles.screenNameContainer]}>
            <Text style={{ color: 'black' }}>MyTripsView</Text>
        </View>
    )
}

export default MyTripsView

const styles = StyleSheet.create({
    screenNameContainer: {
        flex: 1,
        alignItems: 'center',
        justifyContent: 'center',
    },
})
