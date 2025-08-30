import { COLORS, FONT_SIZE, SPACE, STRINGS } from 'config'
import Strings from 'config/Strings'
import { Formik, FormikValues } from 'formik'
import React, { FC } from 'react'
import {
    KeyboardAvoidingView,
    Platform,
    Pressable,
    View,
    StyleSheet,
} from 'react-native'
import { ScrollView } from 'react-native-gesture-handler'
import { FONT_SIZE_LINE_HEIGHT } from 'config/Dimens'
// import Cross from 'assets/images/cross.svg'
import Cross from 'ui/components/svgassets/Cross'

import { BUTTON_TYPES } from 'ui/components/molecules/app_button/AppButton'
import AppFormField from 'ui/components/molecules/app_form/AppFormField'
import { AppFormSubmit } from 'ui/components/molecules/app_form/AppFormSubmit'
import * as Yup from 'yup'
import { AppLabel, TEXT_TYPE } from 'ui/components/atoms/app_label/AppLabel'
import { usePreventDoubleTap } from 'hooks'
import { GenericModal } from 'ui/components/templates/modal/GenericModal'
import { AppFormPhoneInput } from 'ui/components/molecules/app_form/AppFormPhoneInput'
import { SignInApiRequestModel } from 'models/api_requests/SignInApiRequestModel'

type Props = {
    showModal: boolean
    onModalClose: (screenName?: string) => void
    forgotPassword: (values: SignInApiRequestModel) => void
    shouldShowProgressBar?: boolean
    // areFieldsDisabled: boolean
    resendEmail: () => void
    email?: string
    mobileNumber?: string
    isMobileNumber: boolean
    apiErrorMessage?:string
    setApiErrorMessage: (errorMessage?: string) => void
}

const validationSchema = Yup.object().shape({
    email: Yup.string().when('isMobileNumber', {
        is: false,
        then: Yup.string()
            .required(Strings.login.email_required_validation)
            .email(Strings.login.enter_valid_email_validation),
    }),

    mobileNumber: Yup.string().when('isMobileNumber', {
        is: true,
        then: Yup.string()
            .required(Strings.signUp.mobile_number_validation)
            .matches(/^[+0-9-() ]{12,17}$/, Strings.AddFrequentFlier.phone_min),
    }),
})

let initialValues: FormikValues = {
    email: '',
    isMobileNumber: true,
    mobileNumber: '+',
    permission: 'client-login',
}

export const ForgotPasswordView: FC<Props> = ({
    showModal,
    onModalClose,
    forgotPassword,
    shouldShowProgressBar,
    // areFieldsDisabled,
    // resendEmail,
    email,
    mobileNumber,
    isMobileNumber,
    apiErrorMessage,
    setApiErrorMessage,
}) => {
    
     // Redefine initialValues inside the component
     initialValues = {
        ...initialValues,
        email: email || initialValues.email,
        mobileNumber:
           mobileNumber ||
             initialValues.mobileNumber,
        isMobileNumber:
          typeof isMobileNumber !== 'undefined'
            ? isMobileNumber
            : initialValues.isMobileNumber,
      };
       
 
    const onSubmit = usePreventDoubleTap((_value: FormikValues) => {
        forgotPassword({
            ..._value,
        } as SignInApiRequestModel)
    })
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
                                style={{ fontSize: FONT_SIZE._2xl }}
                                text={STRINGS.login.forgot_password}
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
                            contentContainerStyle={styles.scrollViewContent}
                            showsVerticalScrollIndicator={false}
                        >
                            <View style={styles.appFormContainer}>
                                <Formik
                                    initialValues={initialValues}
                                    onSubmit={onSubmit}
                                    validationSchema={validationSchema}
                                >
                                    {({ setFieldValue, values }) => {
                                        return (
                                            <>
                                                {!values.isMobileNumber && (
                                                    <AppFormField
                                                        fieldTestID="email"
                                                        validationLabelTestID={
                                                            'emailValidationLabel'
                                                        }
                                                        name="email"
                                                        fieldInputProps={{
                                                            textContentType:
                                                                'emailAddress',
                                                            keyboardType:
                                                                'email-address',
                                                            returnKeyType:
                                                                'next',
                                                            placeholder:
                                                                STRINGS.login
                                                                    .email_placeholder,
                                                            autoCapitalize:
                                                                'none',
                                                            placeholderTextColor:
                                                                COLORS.theme
                                                                    ?.placeholderColor,
                                                            style: {
                                                                color: COLORS
                                                                    .theme
                                                                    ?.interface[
                                                                    '900'
                                                                ],
                                                            },
                                                            viewStyle: [
                                                                styles.textFieldStyle,
                                                            ],
                                                            value: values.email,
                                                        }}
                                                    />
                                                )}

                                                {values.isMobileNumber && (
                                                    <AppFormPhoneInput
                                                        fieldTestID="mobileNumber"
                                                        name={'mobileNumber'}
                                                        validationLabelTestID={
                                                            'mobileNumberValidationLabel'
                                                        }
                                                        placeholder={
                                                            STRINGS.signUp
                                                                .placeHolder_number
                                                        }
                                                        initialValue={
                                                            ''
                                                        }
                                                    />
                                                )}

                                                <AppFormSubmit
                                                    text={
                                                        STRINGS.login
                                                            .reset_password
                                                    }
                                                    buttonType={
                                                        BUTTON_TYPES.NORMAL
                                                    }
                                                    textType={
                                                        TEXT_TYPE.SEMI_BOLD
                                                    }
                                                    textStyle={[
                                                        {
                                                            color: COLORS.theme
                                                                ?.primaryBackground,
                                                            textTransform:
                                                                'uppercase',
                                                        },
                                                    ]}
                                                    buttonStyle={
                                                        styles.buttonContainer
                                                    }
                                                    shouldShowProgressBar={
                                                        shouldShowProgressBar
                                                    }
                                                />
                                                <View
                                                    style={{
                                                        flexDirection: 'row',
                                                        justifyContent:
                                                            'space-between',
                                                        alignItems: 'center',
                                                        marginTop: SPACE.md,
                                                    }}
                                                >
                                                    <Pressable
                                                        onPress={() => {
                                                            onModalClose(
                                                                'signIn'
                                                            )
                                                        }}
                                                    >
                                                        <AppLabel
                                                            text={
                                                                STRINGS.login
                                                                    .back_to_sign_in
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
                                                            setFieldValue(
                                                                'isMobileNumber',
                                                                !values.isMobileNumber
                                                            );
                                                            setApiErrorMessage(null)
                                                        }}
                                                    >
                                                     <AppLabel
                                                            text={
                                                                values.isMobileNumber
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

                                                 <AppLabel
                                                            text={apiErrorMessage}
                                                            style={[styles.apiErrorLabel]}
                                                            numberOfLines={0}
                                                    />

                                            </>
                                        )
                                    }}
                                </Formik>
                            </View>
                        </ScrollView>
                    </View>
                </KeyboardAvoidingView>
            </GenericModal>
            {/* {showLoginModal && (
                <LoginController
                    showModal={showLoginModal}
                    onModalClose={() => setShowLoginModal(false)}
                />
            )} */}
        </>
    )
}

const styles = StyleSheet.create({
    scrollView: {
        flex: 1,
    },
    buttonContainer: { marginVertical: SPACE.lg, borderRadius: 6 },
    signInAndCrossContainer: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
    },
    back: {
        textDecorationLine: 'underline',
        marginTop: SPACE.md,
        fontSize: FONT_SIZE.sm,
        color: COLORS.theme?.primaryColor,
    },
    crossContainer: {
        paddingVertical: SPACE.sm,
        paddingLeft: SPACE.sm,
    },

    rootContainer: {
        flex: 1,
        paddingHorizontal: SPACE._2xl,
        marginTop: SPACE._3xl,
    },
    container: {
        flex: 1,
        backgroundColor: COLORS.theme?.interface['100'],
    },
    appLabel: {
        padding: SPACE._2xl,
        textAlign: 'center',
        fontSize: FONT_SIZE.sm,
    },
     apiErrorLabel: {
        fontSize: FONT_SIZE.sm,
        color: COLORS.theme?.primaryColor,
        marginTop: SPACE.md,
        lineHeight: FONT_SIZE_LINE_HEIGHT.xs,
    },
    formContainer: {
        marginHorizontal: SPACE.lg,
        marginBottom: SPACE.lg,
    },
    keyboardAvoidingView: {
        flex: 1,
    },
    textFieldStyle: {
        borderWidth: 1,
        borderColor: COLORS.theme?.borderColor,
        padding: 2,
    },
    resetPasswordButtonText: {
        fontSize: FONT_SIZE.base,
    },
    scrollViewContent: {
        flexGrow: 1,
        flexDirection: 'column',
    },
    resetPassword: { marginTop: SPACE.lg },
    appFormContainer: { marginTop: SPACE._2xl },
})
