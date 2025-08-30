import { COLORS, FONT_SIZE, SPACE, STRINGS } from 'config'
import { FormikValues } from 'formik'
import _ from 'lodash'
import React, { FC } from 'react'
import {
    KeyboardAvoidingView,
    Platform,
    ScrollView,
    StyleSheet,
} from 'react-native'
import { RootState } from 'stores/store'
import { useAppSelector } from 'hooks/redux'
import { TEXT_TYPE } from 'ui/components/atoms/app_label/AppLabel'
import { CardView } from 'ui/components/atoms/CardView'
import Screen from 'ui/components/atoms/Screen'
import { BUTTON_TYPES } from 'ui/components/molecules/app_button/AppButton'
import AppForm from 'ui/components/molecules/app_form/AppForm'
import AppFormField from 'ui/components/molecules/app_form/AppFormField'
import AppFormSubmit from 'ui/components/molecules/app_form/AppFormSubmit'
import * as Yup from 'yup'

type Props = {
    update: (values: FormikValues) => void
    shouldShowProgressBar: boolean
    passwordToken?: string | undefined
    resetLoading: boolean
}
let initialValues = {
    token: '',
    oldPassword: '',
    password: '',
    confirmPassword: '',
}
let schema = {
    token: Yup.string(),
    oldPassword: Yup.string()
        .required(STRINGS.changePassword.password_required_validation)
        .min(8, STRINGS.changePassword.password_min_length),
    password: Yup.string()
        .required(STRINGS.changePassword.new_pass_validation)
        .min(8, STRINGS.changePassword.password_min_length),
    confirmPassword: Yup.string()
        .required(STRINGS.changePassword.confirm_pass_validation)
        .oneOf([Yup.ref('password'), null], 'Passwords must match'),
}
const ChangePasswordView: FC<Props> = ({
    shouldShowProgressBar,
    update,
    passwordToken,
    resetLoading,
}) => {
    const { user } = useAppSelector((state: RootState) => state.auth)

    let validationSchema
    if (passwordToken || user?.forceChangePassword) {
        validationSchema = Yup.object().shape(_.omit(schema, 'oldPassword'))
    } else {
        validationSchema = Yup.object().shape(schema)
    }
    const onSubmit = (_values: FormikValues) => {
        if (passwordToken || user?.forceChangePassword) {
            update(_.omit(_values, 'oldPassword'))
        } else {
            update({
                ..._values,
            })
        }
    }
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
                            {!passwordToken && !user?.forceChangePassword && (
                                <AppFormField
                                    fieldTestID="oldPassword"
                                    validationLabelTestID={
                                        'oldPasswordValidationLabel'
                                    }
                                    name="oldPassword"
                                    labelProps={{
                                        text: STRINGS.changePassword
                                            .old_password,
                                        style: styles.textfieldLabel,
                                    }}
                                    secureTextEntry={true}
                                    fieldInputProps={{
                                        textContentType: 'password',
                                        keyboardType: 'default',
                                        returnKeyType: 'done',
                                        placeholder:
                                            STRINGS.changePassword
                                                .enter_old_pass,
                                        autoCapitalize: 'none',
                                        placeholderTextColor:
                                            COLORS.theme?.placeholderColor,
                                        style: {
                                            color: COLORS.theme?.interface[
                                                '900'
                                            ],
                                        },
                                        viewStyle: [styles.textFieldStyle],
                                    }}
                                />
                            )}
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
                                text={STRINGS.changePassword.update_btn}
                                buttonType={BUTTON_TYPES.NORMAL}
                                textType={TEXT_TYPE.SEMI_BOLD}
                                textStyle={[
                                    styles.updateButtonText,
                                    {
                                        color: COLORS.theme?.primaryBackground,
                                    },
                                ]}
                                buttonStyle={styles.buttonContainer}
                                shouldShowProgressBar={
                                    shouldShowProgressBar || resetLoading
                                }
                            />
                        </AppForm>
                    </CardView>
                </ScrollView>
            </Screen>
        </KeyboardAvoidingView>
    )
}
export default ChangePasswordView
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
})
