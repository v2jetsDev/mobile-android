import { usePreferredTheme } from 'hooks'
import React, { FC } from 'react'
import { StyleProp, StyleSheet, View, ViewStyle } from 'react-native'
import { shadowStyleProps } from 'utils/Util'

interface ownProps {
    children?: any
    style?: StyleProp<ViewStyle>
    shouldNotOptimize?: boolean
}

type props = ownProps

export const CardView: FC<props> = ({ children, style }) => {
    const theme = usePreferredTheme()
    return (
        <View
            style={[
                { backgroundColor: theme.themedColors.primaryBackground },
                styles.container,
                style,
            ]}
        >
            {children}
        </View>
    )
}

const styles = StyleSheet.create({
    container: {
        flexDirection: 'column',
        shadowRadius: 5,
        borderRadius: 10,
        ...shadowStyleProps,
    },
})
