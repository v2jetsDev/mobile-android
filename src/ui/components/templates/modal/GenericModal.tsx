import { COLORS } from 'config'
import React, { FC } from 'react'
import { StyleProp, StyleSheet, View, ViewProps, ViewStyle } from 'react-native'
import Screen, { ScreenProps } from 'ui/components/atoms/Screen'
import Modal from 'react-native-modalbox'
import { scaleWithThreshold } from 'config/Dimens'
interface OwnProps extends ViewProps {
    visibility: boolean
    hideSelf?: () => void
    screenProps?: ScreenProps
    rootStyleProp?: StyleProp<ViewStyle>
    enableSwipe?: boolean
}

type Props = OwnProps

export const GenericModal: FC<Props> = ({
    children,
    visibility = false,
    hideSelf,
    screenProps,
    rootStyleProp,
    enableSwipe = true,
}) => {
    return (
        <Modal
            isOpen={visibility}
            backdrop={false}
            onClosed={() => {
                hideSelf?.()
            }}
            position={'top'}
            coverScreen={true}
            style={{ backgroundColor: COLORS.transparent }}
            swipeArea={scaleWithThreshold(120)}
            swipeThreshold={20}
            swipeToClose={enableSwipe}
        >
            <Screen
                style={[styles.container]}
                requiresSafeArea={true}
                requiresExplicitPadding={false}
                contentViewBackgroundColor={COLORS.transparent}
                bottomSafeAreaColor={COLORS.white}
                shouldAddBottomInset={true}
                topSafeAreaAndStatusBarColor={COLORS.transparent}
                statusBarProps={{
                    translucent: true,
                    barStyle: 'light-content',
                }}
                {...screenProps}
            >
                <View style={[styles.root, rootStyleProp]}>{children}</View>
            </Screen>
        </Modal>
    )
}

const styles = StyleSheet.create({
    root: {
        backgroundColor: COLORS.white,
        borderTopLeftRadius: 40,
        borderTopRightRadius: 40,
        overflow: 'hidden',
        flex: 1,
    },
    container: {
        flex: 1,
        width: '100%',
        marginTop: 5,
        backgroundColor: COLORS.transparent,
    },
    wrapper: {
        flex: 1,
    },
    bottomSafeArea: {
        width: '100%',
        alignSelf: 'flex-end',
    },
})
