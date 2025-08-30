import { COLORS, FONT_SIZE, SPACE, STRINGS } from 'config'
import React, { FC } from 'react'
import {
    KeyboardAvoidingView,
    Platform,
    Pressable,
    StyleSheet,
    View,
} from 'react-native'
import { AppLabel, TEXT_TYPE } from 'ui/components/atoms/app_label/AppLabel'
import { GenericModal } from 'ui/components/templates/modal/GenericModal'
 import Cross from 'ui/components/svgassets/Cross'
// import Cross from 'assets/images/cross.svg'
import MultilineSpannableText from 'ui/components/atoms/multiline_spannable_text/MultilineSpannableText'
import AppVerificationField from 'ui/components/molecules/code_verification/AppVerificationField'
import { usePreventDoubleTap } from 'hooks'
import { SignInApiRequestModel } from 'models/api_requests/SignInApiRequestModel'


type Props = {
    showModal: boolean
    onModalClose: () => void
    verifiedCallBack?: (string: string) => void
    shouldShowProgressBar?: boolean
    email?: string
    mobileNumber?: string
    isMobileNumber: boolean
    setIsMobileNumber: (value: boolean) => void
    setEmail: (value: string | null) => void
    setMobileNumber: (value: string | null) => void
    forgotPassword: (values: SignInApiRequestModel) => void
}

export const VerifyCodeView: FC<Props> = ({
    showModal,
    onModalClose,
    verifiedCallBack,
    shouldShowProgressBar,
    email,
    mobileNumber,
    isMobileNumber,
    setIsMobileNumber,
    setEmail,
    setMobileNumber,
    forgotPassword
}) => {

    const initialStateResendCode = {
        email: email || '',
        isMobileNumber,
        mobileNumber: mobileNumber || '',
        permission: "client-login",
    };

    const handleResendCode = usePreventDoubleTap((_value:any) => {
        forgotPassword({
            ..._value,
        } as SignInApiRequestModel);
    });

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
                                isMobileNumber
                                    ? STRINGS.common.forgot_pass_message
                                    : STRINGS.common.forgot_pass_email,
                                isMobileNumber ? mobileNumber : email,
                                STRINGS.common.complete_change_password_request,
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

                        <View
                               style={{
                                        flexDirection: 'row',
                                        justifyContent: 'space-between',
                                        alignItems: 'center',
                                        marginTop: SPACE.md,
                                    }}
                            >
                            <Pressable
                            onPress={() => handleResendCode(initialStateResendCode)}
                            >
                                <AppLabel
                                    text={
                                        STRINGS.login
                                            .resend_code
                                    }
                                    style={{
                                        color: COLORS
                                            .theme
                                            ?.primaryColor,
                                        fontSize:
                                            FONT_SIZE._2xs,
                                        marginTop:
                                            SPACE.md,
                                    }}
                                />
                            </Pressable>

                            <Pressable
                                onPress={() => {
                                    setIsMobileNumber(!isMobileNumber); 
                                    if (isMobileNumber) {
                                        setMobileNumber(null); 
                                    } else {
                                        setEmail(null); 
                                    }
                                }}
                            >
                                <AppLabel
                                    text={
                                        isMobileNumber
                                            ? STRINGS
                                                .login
                                                .try_email_instead
                                            : STRINGS
                                                .login
                                                .try_mobile_instead
                                    }
                                    style={{
                                        color: COLORS
                                            .theme
                                            ?.primaryColor,
                                        fontSize:
                                            FONT_SIZE._2xs,
                                        marginTop:
                                            SPACE.md,
                                    }}
                                />
                            </Pressable>
                        </View>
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
    crossContainer: {
        paddingVertical: SPACE.sm,
        paddingLeft: SPACE.sm,
    },
})
