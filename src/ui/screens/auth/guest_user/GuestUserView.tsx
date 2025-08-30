import { View, StyleSheet, Image, Pressable, Platform } from 'react-native'
import React, { FC } from 'react'
import { GenericModal } from 'ui/components/templates/modal/GenericModal'
import { AppLabel, TEXT_TYPE } from 'ui/components/atoms/app_label/AppLabel'
// import Logo from 'assets/images/logo.svg'
import { COLORS, FONT_SIZE, SPACE, STRINGS } from 'config'
import {
    AppButton,
    BUTTON_TYPES,
} from 'ui/components/molecules/app_button/AppButton'
import Cross from 'ui/components/svgassets/Cross'
// import Cross from 'assets/images/cross.svg'
import { getStatusBarHeight } from 'react-native-status-bar-height'

type props = {
    showModal: boolean
    onModalClose: (screenName?: string) => void
}

const GuestUserView: FC<props> = ({ showModal, onModalClose }) => {
    return (
        <>
            <GenericModal
                visibility={showModal}
                hideSelf={onModalClose}
                screenProps={{ requiresSafeArea: false }}
            >
                <View style={[styles.rootContainer]}>
                    <View
                        style={[
                            styles.innerContainer,
                            {
                                marginTop:
                                    Platform.OS === 'ios'
                                        ? getStatusBarHeight()
                                        : 0,
                            },
                        ]}
                    >
                        <Image
                            source={require('assets/images/background.png')}
                            resizeMode={'cover'}
                            style={styles.backgroundImage}
                        />
                        <Pressable
                            onPress={() => onModalClose()}
                            style={styles.crossContainer}
                        >
                            <Cross width={22} height={22} fill={COLORS.white} />
                        </Pressable>
                        <View style={styles.logoContainer}>
                            {/* <Logo /> */}
                        </View>
                        <View style={styles.worldAwaitsContainer}>
                            <AppLabel
                                text={STRINGS.splash.the_world_awaits}
                                style={styles.label}
                            />

                            <AppButton
                                text={STRINGS.login.sign_in}
                                buttonType={BUTTON_TYPES.BORDER}
                                textType={TEXT_TYPE.SEMI_BOLD}
                                shouldShowProgressBar={false}
                                textStyle={[
                                    styles.signInButtonText,
                                    {
                                        color: COLORS.theme?.primaryBackground,
                                    },
                                ]}
                                buttonStyle={[
                                    styles.signInContainer,
                                    {
                                        backgroundColor: COLORS.transparent,
                                        borderColor:
                                            COLORS.theme?.primaryBackground,
                                    },
                                ]}
                                onPress={() => onModalClose('signIn')}
                            />
                            {/* <AppButton
                                text={STRINGS.splash.create_an_account}
                                buttonType={BUTTON_TYPES.NORMAL}
                                textType={TEXT_TYPE.SEMI_BOLD}
                                shouldShowProgressBar={false}
                                textStyle={[
                                    styles.signInButtonText,
                                    {
                                        color: COLORS.black,
                                    },
                                ]}
                                buttonStyle={[
                                    styles.accountContainer,
                                    {
                                        backgroundColor:
                                            COLORS.theme?.primaryBackground,
                                    },
                                ]}
                                onPress={() => onModalClose('signUp')}
                            /> */}
                        </View>
                    </View>
                </View>
            </GenericModal>
        </>
    )
}

export default GuestUserView

const styles = StyleSheet.create({
    rootContainer: {
        flex: 1,
        flexDirection: 'column',
        justifyContent: 'space-between',
        // backgroundColor: COLORS.transparent,
        backgroundColor: COLORS.black,
    },
    innerContainer: {
        flex: 1,
        flexDirection: 'column',
        justifyContent: 'space-between',
        borderTopLeftRadius: 40,
        borderTopRightRadius: 40,
        overflow: 'hidden',
    },
    crossContainer: {
        paddingVertical: SPACE.sm,
        paddingLeft: SPACE.sm,
        alignSelf: 'flex-end',
        top: SPACE._3xl,
        right: SPACE._2xl,
        position: 'absolute',
    },
    logoContainer: {
        alignSelf: 'center',
        marginTop: '25%',
    },
    backgroundImage: {
        position: 'absolute',
        width: '100%',
        height: '100%',
    },
    label: {
        alignSelf: 'center',
        fontSize: FONT_SIZE._2xl,
        color: COLORS.theme?.primaryBackground,
    },
    worldAwaitsContainer: {
        paddingHorizontal: SPACE._3xl,
    },
    signInContainer: {
        marginTop: SPACE.lg,
        borderRadius: 6,
        elevation: 0,
        marginBottom: SPACE._2xl,
    },
    signInButtonText: {
        fontSize: FONT_SIZE.sm,
    },
    accountContainer: {
        borderRadius: 6,
        marginBottom: SPACE._2xl,
    },

    loaderContainer: {
        padding: SPACE.md,
        position: 'absolute',
        bottom: 50,
    },
})
