import { StackNavigationProp } from '@react-navigation/stack'
import { HomeStackParamList } from 'routes/HomeStack'
import React, { FC } from 'react'
import Screen from 'ui/components/atoms/Screen'
import { ActivityIndicator, StyleSheet, View } from 'react-native'
import { COLORS } from 'config'
import { AppWebView } from 'ui/components/atoms/webview/AppWebView'

type prop = {
    contract: string | undefined
    loading: boolean
}

export type ContractContentNavigation = StackNavigationProp<
    HomeStackParamList,
    'ContractContent'
>
const ContractContentView: FC<prop> = ({ contract, loading }) => {
    return (
        <Screen style={styles.container} requiresSafeArea={false}>
            {loading && (
                <View>
                    <ActivityIndicator
                        testID="initial-loader"
                        size="large"
                        color={COLORS.black}
                        style={[
                            styles.initialPb,
                            {
                                backgroundColor: COLORS.transparent,
                            },
                        ]}
                    />
                </View>
            )}

            {contract !== '' && <AppWebView content={contract ?? ''} />}
        </Screen>
    )
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: COLORS.theme?.interface['100'],
    },
    initialPb: {
        width: '100%',
        height: '100%',
        justifyContent: 'center',
        alignItems: 'center',
    },
})

export default ContractContentView
