import { COLORS, FONT_SIZE, FONTS, SPACE, STRINGS } from 'config'
import React, { FC } from 'react'
import {
    KeyboardAvoidingView,
    Platform,
    Pressable,
    StyleSheet,
    View,
    Text,
} from 'react-native'
import { AppLabel, TEXT_TYPE } from 'ui/components/atoms/app_label/AppLabel'
import { GenericModal } from 'ui/components/templates/modal/GenericModal'
// import Cross from 'assets/images/cross.svg'
import Cross from 'ui/components/svgassets/Cross'

import MultilineSpannableText from 'ui/components/atoms/multiline_spannable_text/MultilineSpannableText'
import AppVerificationField from 'ui/components/molecules/code_verification/AppVerificationField'

type Props = {
    showModal: boolean
    onModalClose: () => void
    verifiedCallBack?: (string: string) => void
    shouldShowProgressBar?: boolean
    mobileNumber?: string
    resendVerificationCode: () => void
}

export const AccountVerificationView: FC<Props> = ({
    showModal,
    onModalClose,
    verifiedCallBack,
    shouldShowProgressBar,
    mobileNumber,
    resendVerificationCode,
}) => {
    return (
        <>
            <GenericModal visibility={showModal} hideSelf={onModalClose}>
                <KeyboardAvoidingView
                    behavior={Platform.OS === 'ios' ? 'padding' : undefined}
                    keyboardVerticalOffset={Platform.OS === 'ios' ? 40 : 0}
                    style={styles.keyboardAvoidingView}
                >
                    <View style={[styles.container]}>
                        <View style={styles.verifyAndCrossContainer}>
                            <AppLabel
                                style={styles.verifyLabel}
                                text={STRINGS.verification.verify_label}
                                textType={TEXT_TYPE.SEMI_BOLD}
                            />
                            <Pressable
                                onPress={onModalClose}
                                style={styles.crossContainer}
                            >
                                <Cross
                                    width={22}
                                    height={22}
                                    fill={COLORS.black}
                                    onPress={onModalClose}
                                />
                            </Pressable>
                        </View>

                        <MultilineSpannableText
                            numberOfLines={0}
                            text={[
                                STRINGS.verification.verify_description,
                                mobileNumber ?? '',
                                STRINGS.verification.complete_your_account,
                            ]}
                            appLabelProps={[
                                {
                                    style: styles.firstText,
                                },
                                {
                                    style: styles.email,
                                },
                                {
                                    style: styles.thirdText,
                                },
                            ]}
                            containerStyle={styles.sentYouEmailContainer}
                        />
                        <AppVerificationField
                            CELL_COUNT={5}
                            showButton={true}
                            verifiedCallBack={verifiedCallBack}
                            shouldShowProgressBar={shouldShowProgressBar}
                        />

                        <Text style={[styles.receive_verification]}>
                            {STRINGS.verification.receive_verification_code}
                            <Text
                                onPress={resendVerificationCode}
                                style={styles.resendVerificationLabel}
                            >
                                {STRINGS.verification.resend_verification_code}
                            </Text>
                            .
                        </Text>
                    </View>
                </KeyboardAvoidingView>
            </GenericModal>
        </>
    )
}

const styles = StyleSheet.create({
    scrollView: {
        flex: 1,
    },
    container: {
        flex: 1,
        backgroundColor: COLORS.white,
        paddingVertical: SPACE._3xl,
        paddingHorizontal: SPACE._2xl,
    },
    keyboardAvoidingView: {
        flex: 1,
    },
    verifyAndCrossContainer: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
    },
    sentYouEmailContainer: {
        marginTop: SPACE._2xl,
    },
    verifyLabel: {
        fontSize: FONT_SIZE._2xl,
        textTransform: 'uppercase',
    },
    firstText: {
        fontSize: FONT_SIZE.sm,
    },
    email: {
        fontSize: FONT_SIZE.sm,
        textDecorationLine: 'underline',
    },
    thirdText: {
        fontSize: FONT_SIZE.sm,
    },
    verifyButtonText: {
        fontSize: FONT_SIZE.sm,
        textTransform: 'uppercase',
    },
    receiveVerificationCodeContainer: {
        marginTop: SPACE._2xl,
    },
    verifyButtonContainer: {
        borderRadius: 6,
    },
    receive_verification: {
        fontSize: FONT_SIZE._2xs,
        fontFamily: FONTS.regular,
        color: COLORS.black,
        marginTop: SPACE._2xl,
        lineHeight: 22,
    },
    resendVerificationLabel: {
        fontSize: FONT_SIZE._2xs,
        textDecorationLine: 'underline',
        color: COLORS.theme?.primaryColor,
        fontFamily: FONTS.regular,
        lineHeight: 19,
    },
    crossContainer: {
        paddingVertical: SPACE.sm,
        paddingLeft: SPACE.sm,
    },
})
