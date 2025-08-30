import { COLORS, FONT_SIZE, SPACE, STRINGS } from 'config'
import React, { FC, useRef } from 'react'
import {
    KeyboardAvoidingView,
    Linking,
    Platform,
    ScrollView,
    StyleSheet,
    View,
    Image
} from 'react-native'
import Screen from 'ui/components/atoms/Screen'
import { AppLabel, TEXT_TYPE } from 'ui/components/atoms/app_label/AppLabel'
import AppForm from 'ui/components/molecules/app_form/AppForm'
import AppFormSubmit from 'ui/components/molecules/app_form/AppFormSubmit'
import { BUTTON_TYPES } from 'ui/components/molecules/app_button/AppButton'
import { AppFormDropDown } from 'ui/components/molecules/app_form/AppFormDropDown'
import DownArrow from 'assets/images/ic_down_arrow.svg'
import { DropDownItem } from 'models/DropDownItem'
import AppFormField from 'ui/components/molecules/app_form/AppFormField'
import * as Yup from 'yup'
import { FormikValues } from 'formik'
import { CardView } from 'ui/components/atoms/CardView'
import { RootState } from 'stores/store'
import { useAppSelector } from 'hooks/redux'
import _ from 'lodash'
import { getUserFullName } from 'models/api_responses/GetUserApiResponseModel'
import { phoneFormat } from 'utils/Util'

type Props = {
    submit: (values: ContactUsFormValues) => void
    shouldShowProgressBar: boolean
}
type ContactUsFormValues = {
    fullName: string
    email: string
    reason: DropDownItem
    message: string
}
const ContactUsView: FC<Props> = ({ submit, shouldShowProgressBar }) => {
    const { isGuest, configuration } = useAppSelector(
        (state: RootState) => state.general
    )
    const { user } = useAppSelector((state: RootState) => state.auth)

    const scrollViewRef = useRef<any>()
    const reasonList: DropDownItem[] = [
        { value: 'Booking a flight', text: 'Booking a flight' },
        { value: 'Payment', text: 'Payment' },
        { value: 'Make changes to a flight', text: 'Make changes to a flight' },
        { value: 'Technical Issue', text: 'Technical Issue' },
        { value: 'Request a phone call', text: 'Request a phone call' },
    ]
    let schema = {
        firstName: Yup.string()
            .required(STRINGS.signUp.first_name_validation)
            .max(50, STRINGS.updateProfile.first_name_max),
        lastName: Yup.string()
            .required(STRINGS.signUp.last_name_validation)
            .max(50, STRINGS.updateProfile.last_name_max),
        email: Yup.string()
            .email(STRINGS.login.enter_valid_email_validation)
            .required(STRINGS.login.email_required_validation),
        reason: Yup.object().required(STRINGS.contactUs.reason_validation),
        message: Yup.string().required(STRINGS.contactUs.message_validation),
    }

    let validationSchema
    if (!isGuest) {
        validationSchema = Yup.object().shape(
            _.omit(schema, 'email', 'firstName', 'lastName')
        )
    } else {
        validationSchema = Yup.object().shape(schema)
    }

    let initialValues: FormikValues = {
        firstName: '',
        lastName: '',
        email: '',
        reason: '',
        message: '',
    }
    const onSubmit = (_value: FormikValues) => {
        submit({
            fullName: getUserFullName(_value.firstName, _value.lastName),
            email: _value.email,
            reason: _value.reason.value,
            message: _value.message,
        })
    }
    return (
        <KeyboardAvoidingView
            behavior={Platform.OS === 'ios' ? 'padding' : undefined}
            keyboardVerticalOffset={Platform.OS === 'ios' ? 40 : 0}
            style={{ flex: 1 }}
        >
            <Screen
                style={styles.container}
                shouldAddBottomInset={false}
                requiresExplicitPadding={false}
                requiresSafeArea={false}
                contentViewBackgroundColor={COLORS.theme?.interface['100']}
            >
                <ScrollView
                    ref={scrollViewRef}
                    style={styles.scrollView}
                    contentContainerStyle={styles.scrollViewContent}
                >
                    <CardView style={styles.cardView}>
                        <AppLabel
                            text={STRINGS.contactUs.form_main_Text}
                            textType={TEXT_TYPE.BOLD}
                            numberOfLines={0}
                            style={styles.textStyle}
                        />
                        <AppForm
                            initialValues={initialValues}
                            onSubmit={onSubmit}
                            validationSchema={validationSchema}
                        >
                            {isGuest && (
                                <>
                                    <View style={styles.firstNameContainer}>
                                        <View style={styles.flexContainer}>
                                            <AppFormField
                                                fieldTestID="firstName"
                                                validationLabelTestID={
                                                    'firstNameValidationLabel'
                                                }
                                                name="firstName"
                                                labelProps={{
                                                    text: STRINGS.signUp
                                                        .first_name,
                                                    style: styles.textfieldLabel,
                                                }}
                                                fieldInputProps={{
                                                    returnKeyType: 'next',
                                                    placeholder:
                                                        STRINGS.signUp
                                                            .enter_first_name,
                                                    autoCapitalize: 'none',
                                                    placeholderTextColor:
                                                        COLORS.theme
                                                            ?.placeholderColor,
                                                    style: {
                                                        color: COLORS.theme
                                                            ?.interface['900'],
                                                    },
                                                    viewStyle: [
                                                        styles.textFieldStyle,
                                                    ],
                                                }}
                                                isFieldInHorizontalContainer={
                                                    true
                                                }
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
                                                    text: STRINGS.signUp
                                                        .last_name,
                                                    style: styles.textfieldLabel,
                                                }}
                                                fieldInputProps={{
                                                    returnKeyType: 'next',
                                                    placeholder:
                                                        STRINGS.signUp
                                                            .enter_last_name,
                                                    autoCapitalize: 'none',
                                                    placeholderTextColor:
                                                        COLORS.theme
                                                            ?.placeholderColor,
                                                    style: {
                                                        color: COLORS.theme
                                                            ?.interface['900'],
                                                    },
                                                    viewStyle: [
                                                        styles.textFieldStyle,
                                                    ],
                                                }}
                                                isFieldInHorizontalContainer={
                                                    true
                                                }
                                            />
                                        </View>
                                    </View>
                                    <AppFormField
                                        fieldTestID="email"
                                        validationLabelTestID={
                                            'emailValidationLabel'
                                        }
                                        name="email"
                                        labelProps={{
                                            text: STRINGS.login.email_address,
                                            style: [
                                                styles.nextField,
                                                styles.textfieldLabel,
                                            ],
                                        }}
                                        fieldInputProps={{
                                            textContentType: 'emailAddress',
                                            keyboardType: 'email-address',
                                            returnKeyType: 'next',
                                            placeholder:
                                                STRINGS.signUp.enter_your_email,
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
                                </>
                            )}
                            <AppFormDropDown
                                name="reason"
                                validationLabelTestID={'reasonValidationTestID'}
                                labelProps={{
                                    text: STRINGS.contactUs.reason_label_text,
                                    style: [styles.nextField],
                                }}
                                appDropDownProps={{
                                    shouldShowCustomIcon: true,
                                    title: STRINGS.contactUs
                                        .reason_default_text,
                                    items: reasonList,
                                    selectedItemCallback: () => {
                                        //setTitle(item.title);
                                    },
                                    dropDownIcon: () => (
                                        // <DownArrow
                                        //     width={12}
                                        //     height={12}
                                        //     fill={
                                        //         COLORS.theme?.interface['500']
                                        //     }
                                        // />
                                        <Image source={require('assets/images/ic_down_arrow.png')} style={{width: 15, height: 15}} />
                                    ),
                                    style: [
                                        styles.textFieldStyle,
                                        {
                                            backgroundColor:
                                                COLORS.theme?.primaryBackground,
                                            borderColor:
                                                COLORS.theme?.borderColor,
                                            marginTop: SPACE._2xs,
                                        },
                                    ],
                                }}
                            />
                            <AppFormField
                                fieldTestID="message"
                                validationLabelTestID={'messageValidationLabel'}
                                name="message"
                                labelProps={{
                                    text: STRINGS.contactUs.message,
                                    style: [styles.nextField],
                                }}
                                fieldInputProps={{
                                    multiline: true,
                                    numberOfLines: 6,
                                    keyboardType: 'default',
                                    returnKeyType: 'next',
                                    placeholder:
                                        STRINGS.contactUs
                                            .message_placeholder_text,
                                    autoCapitalize: 'none',
                                    placeholderTextColor:
                                        COLORS.theme?.placeholderColor,
                                    style: {
                                        color: COLORS.theme?.interface['900'],
                                        textAlignVertical: 'top',
                                        paddingTop: SPACE._2md,
                                    },
                                    viewStyle: [
                                        styles.textFieldStyle,
                                        { height: 100 },
                                    ],
                                    onFocus: () => {
                                        scrollViewRef.current.scrollToEnd({
                                            animated: true,
                                        })
                                    },
                                }}
                            />
                            <AppFormSubmit
                                text={STRINGS.contactUs.button_text}
                                buttonType={BUTTON_TYPES.NORMAL}
                                textType={TEXT_TYPE.SEMI_BOLD}
                                textStyle={[
                                    styles.contactUsButtonText,
                                    {
                                        color: COLORS.theme?.primaryBackground,
                                    },
                                ]}
                                buttonStyle={styles.buttonContainer}
                                shouldShowProgressBar={shouldShowProgressBar}
                            />
                        </AppForm>
                        <View style={styles.callUsNow}>
                            <AppLabel
                                text={STRINGS.contactUs.call_text}
                                textType={TEXT_TYPE.BOLD}
                                style={{ fontSize: FONT_SIZE.sm }}
                            />
                            <AppLabel
                                text={
                                    user?.brokerMobileNumber != null
                                        ? phoneFormat(
                                              user?.brokerMobileNumber
                                          ) ?? ''
                                        : phoneFormat(
                                              configuration?.data
                                                  ?.contactNumber ?? ''
                                          ) ?? ''
                                }
                                textType={TEXT_TYPE.BOLD}
                                style={[styles.contactNo]}
                                onPress={() =>
                                    Linking.openURL(
                                        `tel:${
                                            user?.brokerMobileNumber != null
                                                ? user?.brokerMobileNumber
                                                : configuration?.data
                                                      .contactNumber
                                        }`
                                    )
                                }
                            />
                        </View>
                    </CardView>
                </ScrollView>
            </Screen>
        </KeyboardAvoidingView>
    )
}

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
        padding: SPACE.lg,
    },
    contactNo: {
        marginLeft: SPACE.xs,
        fontSize: FONT_SIZE.sm,
        color: COLORS.theme?.primaryColor,
        textDecorationLine: 'underline',
    },
    callUsNow: {
        flexDirection: 'row',
        alignSelf: 'center',
        paddingBottom: SPACE.sm,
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
        fontSize: FONT_SIZE._2xs,
        fontWeight: 'bold',
    },
    contactUsButtonText: {
        fontSize: FONT_SIZE.sm,
    },
    buttonContainer: { marginVertical: SPACE.lg, borderRadius: 6 },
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
    textfieldLabel: {
        fontSize: FONT_SIZE.xs,
        marginTop: SPACE.lg,
    },
})

export default ContactUsView
