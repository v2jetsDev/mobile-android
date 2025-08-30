import { COLORS, FONT_SIZE, SPACE, STRINGS } from 'config'
import { FormikValues } from 'formik'
import React, { FC } from 'react'
import {
    KeyboardAvoidingView,
    Platform,
    ScrollView,
    StyleSheet,
    View,
} from 'react-native'
import { TEXT_TYPE } from 'ui/components/atoms/app_label/AppLabel'
import { CardView } from 'ui/components/atoms/CardView'
import Screen from 'ui/components/atoms/Screen'
import { BUTTON_TYPES } from 'ui/components/molecules/app_button/AppButton'
import AppForm from 'ui/components/molecules/app_form/AppForm'
import AppFormField from 'ui/components/molecules/app_form/AppFormField'
import AppFormSubmit from 'ui/components/molecules/app_form/AppFormSubmit'
import { AppFormPhoneInput } from 'ui/components/molecules/app_form/AppFormPhoneInput'
import * as Yup from 'yup'

type Props = {
    onSubmit: (values: FormikValues) => void
    shouldShowProgressBar: boolean
}

let initialValues = {
    firstName: '',
    lastName: '',
    mobileNumber: '',
    password: '',
    confirmPassword: '',
}

const SubscribeView: FC<Props> = ({ shouldShowProgressBar, onSubmit }) => {
    const validationSchema = Yup.object().shape({
        firstName: Yup.string()
            .required(STRINGS.signUp.first_name_validation)
            .max(50, STRINGS.updateProfile.first_name_max),
        lastName: Yup.string()
            .required(STRINGS.signUp.last_name_validation)
            .max(50, STRINGS.updateProfile.last_name_max),
        mobileNumber: Yup.string()
            .required(STRINGS.signUp.mobile_number_validation)
            .matches(/^[+0-9-() ]{12,17}$/, STRINGS.AddFrequentFlier.phone_min),

        password: Yup.string()
            .required(STRINGS.changePassword.new_pass_validation)
            .min(8, STRINGS.changePassword.password_min_length),
        confirmPassword: Yup.string()
            .required(STRINGS.changePassword.confirm_pass_validation)
            .oneOf([Yup.ref('password'), null], 'Passwords must match'),
    })

    return (
        <KeyboardAvoidingView
            behavior={Platform.OS === 'ios' ? 'padding' : undefined}
            keyboardVerticalOffset={Platform.OS === 'ios' ? 40 : 0}
            style={{ flex: 1 }}
        >
            <Screen
                style={styles.container}
                contentViewBackgroundColor={COLORS.theme?.interface['100']}
            >
                <ScrollView
                    style={styles.scrollView}
                    contentContainerStyle={styles.scrollViewContent}
                >
                    <CardView style={styles.cardView}>
                        <AppForm
                            initialValues={initialValues}
                            onSubmit={onSubmit}
                            validationSchema={validationSchema}
                        >
                            <View style={styles.firstNameContainer}>
                                <View style={styles.flexContainer}>
                                    <AppFormField
                                        fieldTestID="firstName"
                                        validationLabelTestID={
                                            'firstNameValidationLabel'
                                        }
                                        name="firstName"
                                        labelProps={{
                                            text: STRINGS.signUp.first_name,
                                        }}
                                        fieldInputProps={{
                                            returnKeyType: 'next',
                                            placeholder:
                                                STRINGS.signUp.enter_first_name,
                                            autoCapitalize: 'words',
                                            placeholderTextColor:
                                                COLORS.theme?.placeholderColor,
                                            style: {
                                                color: COLORS.theme?.interface[
                                                    '900'
                                                ],
                                            },
                                            viewStyle: [styles.textFieldStyle],
                                        }}
                                        isFieldInHorizontalContainer={true}
                                    />
                                </View>
                                <View style={styles.lastNameContainer}>
                                    <AppFormField
                                        fieldTestID="lastName"
                                        validationLabelTestID={
                                            'lastNameValidationLabel'
                                        }
                                        name="lastName"
                                        labelProps={{
                                            text: STRINGS.signUp.last_name,
                                        }}
                                        fieldInputProps={{
                                            returnKeyType: 'next',
                                            placeholder:
                                                STRINGS.signUp.enter_last_name,
                                            autoCapitalize: 'words',
                                            placeholderTextColor:
                                                COLORS.theme?.placeholderColor,
                                            style: {
                                                color: COLORS.theme?.interface[
                                                    '900'
                                                ],
                                            },
                                            viewStyle: [styles.textFieldStyle],
                                        }}
                                        isFieldInHorizontalContainer={true}
                                    />
                                </View>
                            </View>

                            <AppFormPhoneInput
                                fieldTestID="mobileNumber"
                                name={'mobileNumber'}
                                validationLabelTestID={
                                    'mobileNumberValidationLabel'
                                }
                                initialValue={
                                    ''
                                }
                                placeholder={STRINGS.signUp.placeHolder_number}
                                labelProps={{
                                    text: STRINGS.signUp.mobile_number,
                                    style: [styles.nextField],
                                }}
                            />

                            <AppFormField
                                fieldTestID="password"
                                validationLabelTestID={
                                    'newpasswordValidationLabel'
                                }
                                name="password"
                                labelProps={{
                                    text: STRINGS.changePassword.new_password,
                                    style: [
                                        styles.nextField,
                                        styles.textfieldLabel,
                                    ],
                                }}
                                secureTextEntry={true}
                                fieldInputProps={{
                                    textContentType: 'password',
                                    keyboardType: 'default',
                                    returnKeyType: 'done',
                                    placeholder:
                                        STRINGS.changePassword.enter_new_pass,
                                    autoCapitalize: 'none',
                                    placeholderTextColor:
                                        COLORS.theme?.placeholderColor,
                                    style: {
                                        color: COLORS.theme?.interface['900'],
                                    },
                                    viewStyle: [styles.textFieldStyle],
                                }}
                            />
                            <AppFormField
                                fieldTestID="confirmPassword"
                                validationLabelTestID={
                                    'confirmpasswordValidationLabel'
                                }
                                name="confirmPassword"
                                labelProps={{
                                    text: STRINGS.changePassword.confirm_pass,
                                    style: [
                                        styles.nextField,
                                        styles.textfieldLabel,
                                    ],
                                }}
                                secureTextEntry={true}
                                fieldInputProps={{
                                    textContentType: 'password',
                                    keyboardType: 'default',
                                    returnKeyType: 'done',
                                    placeholder:
                                        STRINGS.changePassword.re_enter_pass,
                                    autoCapitalize: 'none',
                                    placeholderTextColor:
                                        COLORS.theme?.placeholderColor,
                                    style: {
                                        color: COLORS.theme?.interface['900'],
                                    },
                                    viewStyle: [styles.textFieldStyle],
                                }}
                            />
                            <AppFormSubmit
                                text={STRINGS.subscribe.update_btn}
                                buttonType={BUTTON_TYPES.NORMAL}
                                textType={TEXT_TYPE.SEMI_BOLD}
                                textStyle={[
                                    styles.updateButtonText,
                                    {
                                        color: COLORS.theme?.primaryBackground,
                                    },
                                ]}
                                buttonStyle={styles.buttonContainer}
                                shouldShowProgressBar={shouldShowProgressBar}
                            />
                        </AppForm>
                    </CardView>
                </ScrollView>
            </Screen>
        </KeyboardAvoidingView>
    )
}
export default SubscribeView
const styles = StyleSheet.create({
    scrollView: {
        flex: 1,
    },
    textStyle: {
        fontSize: FONT_SIZE._2xs,
    },
    container: {
        flex: 1,
        backgroundColor: COLORS.theme?.interface['100'],
    },
    cardView: {
        paddingHorizontal: SPACE.lg,
        paddingVertical: SPACE.lg,
    },

    textFieldStyle: {
        borderWidth: 1,
    },
    scrollViewContent: {
        flexGrow: 1,
        flexDirection: 'column',
        padding: SPACE.lg,
    },
    nextField: {
        marginTop: SPACE.lg,
    },
    updateButtonText: {
        fontSize: FONT_SIZE.sm,
    },
    buttonContainer: {
        borderRadius: 6,
        marginTop: SPACE.lg,
        marginBottom: SPACE.sm,
    },
    textfieldLabel: {
        fontSize: FONT_SIZE.xs,
    },
    firstNameContainer: {
        flexDirection: 'row',
        justifyContent: 'space-evenly',
        flex: 1,
    },
    lastNameContainer: {
        marginLeft: SPACE.lg,
        flexGrow: 1,
        flex: 0.5,
    },
    flexContainer: {
        flexDirection: 'column',
        flexWrap: 'nowrap',
        flexGrow: 1,
        flex: 0.5,
    },
})
