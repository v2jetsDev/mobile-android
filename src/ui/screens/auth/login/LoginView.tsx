import * as Yup from 'yup'
import React, { FC } from 'react'
import { FormikValues } from 'formik'
import { ScrollView } from 'react-native-gesture-handler'
import {
    KeyboardAvoidingView,
    Platform,
    Pressable,
    StyleSheet,
    View,
    Keyboard,
    Image
} from 'react-native'

import Strings from 'config/Strings'
import { usePreferredTheme } from 'hooks'
import { COLORS, FONT_SIZE, SPACE, STRINGS } from 'config'

import {
    AppButton,
    BUTTON_TYPES,
} from 'ui/components/molecules/app_button/AppButton'
import AppForm from 'ui/components/molecules/app_form/AppForm'
import AppFormField from 'ui/components/molecules/app_form/AppFormField'
import { GenericModal } from 'ui/components/templates/modal/GenericModal'
import { AppFormSubmit } from 'ui/components/molecules/app_form/AppFormSubmit'
import { AppLabel, TEXT_TYPE } from 'ui/components/atoms/app_label/AppLabel'

// import Cross from 'assets/images/cross.svg'
import Cross from 'ui/components/svgassets/Cross'


type Props = {
    signIn: (values: LoginFormValues) => void
    biometricSignIn: () => void
    biometricKeysExist: boolean
    shouldShowProgressBar: boolean
    showModal: boolean
    onModalClose: (screenName?: string) => void
    showCreateAccount?: boolean
}

type LoginFormValues = {
    email: string
    password: string
    remember: boolean
    permission: string
}

const validationSchema = Yup.object().shape({
    email: Yup.string()
        .email(Strings.login.enter_valid_email_validation)
        .required(Strings.login.email_required_validation),
    password: Yup.string()
        .required(Strings.login.pass_required_validation)
        .min(8, Strings.login.min_pass_validation),
})

let initialValues: FormikValues = {
    email: '',
    password: '',
    remember: true,
}

export const LoginView: FC<Props> = ({
    signIn,
    biometricSignIn,
    biometricKeysExist,
    shouldShowProgressBar,
    showModal,
    onModalClose,
    showCreateAccount,
}) => {
    const { themedColors } = usePreferredTheme()
    const onSubmit = (_value: FormikValues) => {
        Keyboard.dismiss()
        signIn({
            email: _value.email,
            password: _value.password,
            remember: true,
            permission: 'client-login',
        })
    }

    const handleBiometricAuth = async () => {
        Keyboard.dismiss()
        biometricSignIn()
    }

    return (
        <>
            <GenericModal visibility={showModal} hideSelf={onModalClose}>
                <KeyboardAvoidingView
                    behavior={Platform.OS === 'ios' ? 'padding' : undefined}
                    keyboardVerticalOffset={Platform.OS === 'ios' ? 40 : 0}
                    style={styles.keyboardAvoidingView}
                >
                    <View style={styles.rootContainer}>
                        <View style={styles.signInAndCrossContainer}>
                            <AppLabel
                                style={styles.signInLabel}
                                text={STRINGS.login.sign_in}
                                textType={TEXT_TYPE.SEMI_BOLD}
                            />
                            <Pressable
                                onPress={() => onModalClose()}
                                style={styles.crossContainer}
                            >
                                <Cross
                                    width={22}
                                    height={22}
                                    fill={COLORS.black}
                                />
                            </Pressable>
                        </View>
                        <ScrollView
                            style={styles.scrollView}
                            keyboardShouldPersistTaps={'handled'}
                            showsVerticalScrollIndicator={false}
                            contentContainerStyle={styles.scrollViewContent}
                        >
                            <View style={styles.appFormContainer}>
                                <AppForm
                                    initialValues={initialValues}
                                    onSubmit={onSubmit}
                                    validationSchema={validationSchema}
                                >
                                    <AppFormField
                                        fieldTestID="email"
                                        validationLabelTestID={
                                            'emailValidationLabel'
                                        }
                                        name="email"
                                        labelProps={{
                                            text: STRINGS.login.email_address,
                                            style: {
                                                fontSize: FONT_SIZE._2xs,
                                            },
                                        }}
                                        fieldInputProps={{
                                            textContentType: 'emailAddress',
                                            keyboardType: 'email-address',
                                            returnKeyType: 'next',
                                            placeholder:
                                                STRINGS.login.email_placeholder,
                                            autoCapitalize: 'none',
                                            placeholderTextColor:
                                                themedColors.placeholderColor,
                                            style: {
                                                color: COLORS.theme?.interface[
                                                    '900'
                                                ],
                                            },
                                            viewStyle: [styles.textFieldStyle],
                                        }}
                                    />
                                    <AppFormField
                                        fieldTestID="password"
                                        validationLabelTestID={
                                            'passwordValidationLabel'
                                        }
                                        name="password"
                                        labelProps={{
                                            text: STRINGS.login.password,
                                            style: styles.nextField,
                                        }}
                                        secureTextEntry={true}
                                        fieldInputProps={{
                                            textContentType: 'password',
                                            keyboardType: 'default',
                                            returnKeyType: 'done',
                                            placeholder:
                                                STRINGS.login.pass_placeholder,
                                            autoCapitalize: 'none',
                                            placeholderTextColor:
                                                themedColors.placeholderColor,
                                            style: {
                                                color: COLORS.theme?.interface[
                                                    '900'
                                                ],
                                            },
                                            viewStyle: [styles.textFieldStyle],
                                        }}
                                    />
                                    <AppFormSubmit
                                        text={STRINGS.login.sign_in}
                                        buttonType={BUTTON_TYPES.NORMAL}
                                        textType={TEXT_TYPE.SEMI_BOLD}
                                        shouldShowProgressBar={
                                            shouldShowProgressBar
                                        }
                                        textStyle={[
                                            styles.signInButtonText,
                                            {
                                                color: themedColors.primaryBackground,
                                            },
                                        ]}
                                        buttonStyle={styles.signInContainer}
                                    />
                                    {biometricKeysExist && (
                                        <AppButton
                                            text={STRINGS.biometric.button_text}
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
                                                {
                                                    backgroundColor:
                                                        COLORS.theme
                                                            ?.primaryBackground,
                                                },
                                            ]}
                                            onPress={handleBiometricAuth}
                                        />
                                    )}

                                    <View
                                        style={
                                            styles.createAccAndForgotPassContainer
                                        }
                                    >
                                        <Pressable
                                            onPress={() => {
                                                onModalClose('forgotPassword')
                                            }}
                                        >
                                            <AppLabel
                                                text={
                                                    STRINGS.login
                                                        .forgot_password_login
                                                }
                                                style={
                                                    styles.forgotPasswordLabel
                                                }
                                            />
                                        </Pressable>
                                        {showCreateAccount && (
                                            <Pressable
                                                onPress={() => {
                                                    onModalClose('signUp')
                                                }}
                                                style={
                                                    styles.signInPressableContainer
                                                }
                                            >
                                                <AppLabel
                                                    text={
                                                        STRINGS.login
                                                            .create_account
                                                    }
                                                    style={
                                                        styles.createAccountLabel
                                                    }
                                                />
                                            </Pressable>
                                        )}
                                    </View>
                                </AppForm>
                            </View>
                        </ScrollView>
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
    },
    rootContainer: {
        flex: 1,
        paddingHorizontal: SPACE._2xl,
        marginTop: SPACE._3xl,
    },
    appFormContainer: { marginTop: SPACE._2xl },
    keyboardAvoidingView: {
        flex: 1,
    },
    textFieldStyle: {
        borderWidth: 1,
    },
    signInButtonText: {
        fontSize: FONT_SIZE.sm,
    },
    scrollViewContent: {
        flexGrow: 1,
        flexDirection: 'column',
        paddingBottom: SPACE._3xl,
    },
    nextField: {
        marginTop: SPACE.lg,
        fontSize: FONT_SIZE._2xs,
    },
    signInContainer: { marginVertical: SPACE.lg, borderRadius: 6 },
    register: {
        color: COLORS.theme?.primaryShade[700],
    },
    createAccAndForgotPassContainer: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginTop: SPACE.md,
    },
    forgotPasswordLabel: {
        color: COLORS.theme?.primaryColor,
        fontSize: FONT_SIZE._2xs,
    },
    createAccountLabel: {
        color: COLORS.theme?.primaryColor,
        fontSize: FONT_SIZE._2xs,
    },
    signInAndCrossContainer: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
    },
    signInLabel: {
        fontSize: FONT_SIZE._2xl,
    },
    crossContainer: {
        paddingVertical: SPACE.sm,
        paddingLeft: SPACE.sm,
    },
    signInPressableContainer: {
        paddingVertical: SPACE.md,
    },
})
