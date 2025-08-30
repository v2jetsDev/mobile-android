import React, { FC } from 'react'
import { StyleSheet } from 'react-native'
import Screen from 'ui/components/atoms/Screen'
import { MyTripsTabsRoutes } from './MyTripsTabRoutes'

type props = {}

const MyTripsController: FC<props> = ({}) => {
    return (
        <Screen style={styles.container} requiresSafeArea={false}>
            <MyTripsTabsRoutes />
        </Screen>
    )
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
    },
})

export default MyTripsController
