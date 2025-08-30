import { ViewContractResponseModel } from 'models/api_responses/ViewContractResponseModel'
import React, { FC } from 'react'
import Screen from 'ui/components/atoms/Screen'
import { ActivityIndicator, StyleSheet } from 'react-native'
import { COLORS } from 'config'
import EScreen from 'models/enums/EScreen'
import Strings from 'config/Strings'
import { AppWebView } from 'ui/components/atoms/webview/AppWebView'

type prop = {
    privacyPolicyData: ViewContractResponseModel | undefined
    loading: boolean
    screenType?: EScreen
}
const PrivacyPolicyView: FC<prop> = ({
    privacyPolicyData,
    loading,
    screenType,
}) => {
    return (
        <Screen
            style={{ flex: 1, backgroundColor: COLORS.theme?.interface['100'] }}
            requiresSafeArea={false}
        >
            {loading && (
                <ActivityIndicator
                    testID='"initial-loader'
                    size="large"
                    color={COLORS.black}
                    style={styles.initialPb}
                />
            )}

            {/* // <ScrollView
                //     style={{
                //         flex: 1,
                //         backgroundColor: COLORS.theme?.interface['100'],
                //     }}
                // >
                //     <HTMLView
                //         value={
                //             `<body>${privacyPolicyData?.data?.content}</body>` ??
                //             ''
                //         }
                //         stylesheet={styleDesc}
                //     />
                // </ScrollView> */}

            {(privacyPolicyData ||
                screenType === EScreen.CancellationPolicy) && (
                <AppWebView
                    content={
                        screenType === EScreen.CancellationPolicy
                            ? Strings.flightDetails.flight_static_text
                            : privacyPolicyData?.data?.content ?? ''
                    }
                />
            )}
        </Screen>
    )
}

const styles = StyleSheet.create({
    initialPb: {
        width: '100%',
        height: '100%',
        justifyContent: 'center',
        alignItems: 'center',
    },
})

export default PrivacyPolicyView
