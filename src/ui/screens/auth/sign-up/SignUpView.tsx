import { COLORS, FONT_SIZE, SPACE, STRINGS } from 'config'
import { FormikValues } from 'formik'
import React, { FC, useState } from 'react'
import {
    Keyboard,
    KeyboardAvoidingView,
    Platform,
    Pressable,
    StyleSheet,
    View,
} from 'react-native'
import { BUTTON_TYPES } from 'ui/components/molecules/app_button/AppButton'
import { AppLabel, TEXT_TYPE } from 'ui/components/atoms/app_label/AppLabel'
import { AppLog } from 'utils/Util'
import * as Yup from 'yup'
import { GenericModal } from 'ui/components/templates/modal/GenericModal'
import Cross from 'ui/components/svgassets/Cross'
// import Cross from 'assets/images/cross.svg'
import AppFormField from 'ui/components/molecules/app_form/AppFormField'
import { usePreferredTheme } from 'hooks'
import AppForm from 'ui/components/molecules/app_form/AppForm'
import { AppFormSubmit } from 'ui/components/molecules/app_form/AppFormSubmit'
import Strings from 'config/Strings'
import { ScrollView } from 'react-native-gesture-handler'
import Screen from 'ui/components/atoms/Screen'
import { CardView } from 'ui/components/atoms/CardView'
import _ from 'lodash'
import { SignUpApiRequestModel } from 'models/api_requests/SignUpApiRequestModel'
import EIntBoolean from 'models/enums/EIntBoolean'
import { AppFormPhoneInput } from 'ui/components/molecules/app_form/AppFormPhoneInput'
import DateTimePicker, { Event } from '@react-native-community/datetimepicker'
import dayjs from 'dayjs'
import { formatDate } from 'utils/Util'
type Props = {
    signUp: (values: FormikValues) => void
    shouldShowProgressBar: boolean
    showModal: boolean
    onModalClose: (screenName?: string) => void
    isOpenFromUpdateProfile?: boolean
    preFilledRequestModel: SignUpApiRequestModel | undefined
}

let schema = {
    firstName: Yup.string()
        .required(Strings.signUp.first_name_validation)
        .max(50, Strings.updateProfile.first_name_max),
    lastName: Yup.string()
        .required(Strings.signUp.last_name_validation)
        .max(50, Strings.updateProfile.last_name_max),
    email: Yup.string()
        .email(Strings.login.enter_valid_email_validation)
        .required(Strings.login.email_required_validation),
    mobileNumber: Yup.string()
        .required(Strings.signUp.mobile_number_validation)
        .matches(/^[+0-9-() ]{12,17}$/, Strings.AddFrequentFlier.phone_min),
    workMobileNumber: Yup.string()
        .required(Strings.signUp.work_mobile_no_validation)
        .matches(/^[+0-9-() ]{12,17}$/, Strings.AddFrequentFlier.phone_min),
    streetAddress1: Yup.string()
        .optional()
        .max(255, Strings.updateProfile.address_max),
    streetAddress2: Yup.string()
        .optional()
        .max(255, Strings.updateProfile.address_max),
    city: Yup.string().optional().max(100, Strings.updateProfile.city_max),
    state: Yup.string().optional().max(100, Strings.updateProfile.state_max),
    zipCode: Yup.string().optional().max(10, Strings.updateProfile.zipcode_max),
    password: Yup.string()
        .required(Strings.login.pass_required_validation)
        .min(8, Strings.login.min_pass_validation),
    confirmPassword: Yup.string()
        .required(Strings.login.confirm_required_validation)
        .oneOf([Yup.ref('password'), null], 'Passwords must match'),
    dateOfBirth: Yup.string()
        .required(Strings.signUp.dob_validation)
}

const currentDate = new Date()
const maxDate = dayjs(currentDate).subtract(1, 'day').toDate()
export const SignUpView: FC<Props> = ({
    showModal,
    onModalClose,
    signUp,
    shouldShowProgressBar,
    isOpenFromUpdateProfile,
    preFilledRequestModel,
}) => {
    const [showDatePicker, setShowDatePicker] = useState<boolean>(false)
    if (preFilledRequestModel?.dateOfBirth) {
        preFilledRequestModel.dateOfBirth = formatDate(String(new Date(preFilledRequestModel.dateOfBirth)), 'MM-DD-YYYY')
    }
    const [dateOfBirth, setDateOfBirth] = useState<any>(
        preFilledRequestModel?.dateOfBirth ?? ''
        )
    const [datePickerDate, setDatePicketDate] = useState<Date>(maxDate)
    AppLog.log(() => 'Rendering SignUpView...')
    let prefilledInitialValues: SignUpApiRequestModel = {
        ...preFilledRequestModel,
        lastName: preFilledRequestModel?.lastName ?? '',
        email:  preFilledRequestModel?.email ?? '',
        password: preFilledRequestModel?.password ?? '',
        mobileNumber: (preFilledRequestModel?.mobileNumber && preFilledRequestModel?.mobileNumber !== '') ? preFilledRequestModel?.mobileNumber : '+1',
        workMobileNumber: (preFilledRequestModel?.workMobileNumber && preFilledRequestModel?.workMobileNumber !== '') ? preFilledRequestModel?.workMobileNumber : '+1',
        streetAddress1: preFilledRequestModel?.streetAddress1 ?? '',
        streetAddress2: preFilledRequestModel?.streetAddress2 ?? '',
        city: preFilledRequestModel?.city ?? '',
        state: preFilledRequestModel?.state ?? '',
        zipCode: preFilledRequestModel?.zipCode ?? '',
        confirmPassword: '',
        dateOfBirth: preFilledRequestModel?.dateOfBirth ?? '',
    }
    const { themedColors } = usePreferredTheme()
    
    let validationSchema: any
    if (isOpenFromUpdateProfile && !preFilledRequestModel?.firstName) {
        validationSchema = Yup.object().shape(
            _.omit(schema, 'firstName', 'password', 'confirmPassword')
        )
    } else if (isOpenFromUpdateProfile && preFilledRequestModel?.firstName) {
        _.omit(schema, 'password', 'confirmPassword')
    } else {
        validationSchema = Yup.object().shape(
            _.omit(
                schema,
                'workMobileNumber',
                'streetAddress1',
                'streetAddress2',
                'city',
                'state',
                'zipCode'
            )
        )
    }
    const onSubmit = (_value: FormikValues) => {
        if (isOpenFromUpdateProfile && !preFilledRequestModel?.firstName) {
            signUp(_.omit(_value, 'firstName', 'password', 'confirmPassword'))
        } else if (
            isOpenFromUpdateProfile &&
            preFilledRequestModel?.firstName
        ) {
            signUp(_.omit(_value, 'password', 'confirmPassword'))
        } else {
            signUp(
                _.omit(
                    _value,
                    'workMobileNumber',
                    'streetAddress1',
                    'streetAddress2',
                    'city',
                    'state',
                    'zipCode'
                )
            )
        }
    }

      const onChange = (event: Event, selectedDate: Date | undefined) => {
                    setShowDatePicker(Platform.OS === 'ios')
                    if (event?.type !== 'dismissed' && selectedDate) {
                        setDatePicketDate(new Date(selectedDate))
                        setDateOfBirth(formatDate(String(selectedDate), 'MM-DD-YYYY'))
                    }
            }


    const renderLastName = (label: string, placeholderText: string) => {
        return (
            <AppFormField
                fieldTestID="lastName"
                validationLabelTestID={'lastNameValidationLabel'}
                name="lastName"
                labelProps={{
                    text: label,
                }}
                fieldInputProps={{
                    returnKeyType: 'next',
                    placeholder: placeholderText,
                    autoCapitalize: 'words',
                    placeholderTextColor: themedColors.placeholderColor,
                    style: {
                        color: themedColors.interface['900'],
                    },
                    viewStyle: [styles.textFieldStyle],
                    onFocus: () =>
                        setShowDatePicker(false),
                }}
                isFieldInHorizontalContainer={true}
            />
        )
    }

    const getChildren = () => {
        return (
            <AppForm
                initialValues={prefilledInitialValues}
                onSubmit={onSubmit}
                validationSchema={validationSchema}
            >
                {isOpenFromUpdateProfile &&
                    !preFilledRequestModel?.firstName ? (
                    renderLastName(
                        STRINGS.signUp.company_name,
                        STRINGS.signUp.enter_company_name
                    )
                ) : (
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
                                        text: STRINGS.signUp.first_name,
                                    }}
                                    fieldInputProps={{
                                        returnKeyType: 'next',
                                        placeholder:
                                            STRINGS.signUp.enter_first_name,
                                        autoCapitalize: 'words',
                                        placeholderTextColor:
                                            themedColors.placeholderColor,
                                        style: {
                                            color: themedColors.interface[
                                                '900'
                                            ],
                                        },
                                        viewStyle: [styles.textFieldStyle],
                                        onFocus: () =>
                                            setShowDatePicker(false),
                                    }}
                                    isFieldInHorizontalContainer={true}
                                />
                            </View>
                            <View style={styles.lastNameContainer}>
                                {renderLastName(
                                    STRINGS.signUp.last_name,
                                    STRINGS.signUp.enter_last_name
                                )}
                            </View>
                        </View>
                    </>
                )}

                <AppFormField
                    fieldTestID="email"
                    validationLabelTestID={'emailValidationLabel'}
                    name="email"
                    labelProps={{
                        text: STRINGS.login.email_address,
                        style: [styles.nextField],
                    }}
                    fieldInputProps={{
                        textContentType: 'emailAddress',
                        keyboardType: 'email-address',
                        returnKeyType: 'next',
                        placeholder: STRINGS.signUp.enter_your_email,
                        autoCapitalize: 'none',
                        placeholderTextColor: themedColors.placeholderColor,
                        style: {
                            color: COLORS.theme?.interface['900'],
                        },
                        viewStyle: [
                            styles.textFieldStyle,
                            {
                                backgroundColor: isOpenFromUpdateProfile
                                    ? COLORS.theme?.interface[100]
                                    : '',
                            },
                        ],
                        onFocus: () =>
                            setShowDatePicker(false),
                    }}
                    isLocked={
                        isOpenFromUpdateProfile
                            ? EIntBoolean.TRUE
                            : EIntBoolean.FALSE
                    }
                />

                {/* added for dob  */}
                <View
                    style={{
                        flexDirection: 'row',
                    }}
                >
                    <Pressable
                        onTouchEnd={() => {
                            Keyboard.dismiss()
                            setShowDatePicker(true)
                        }}
                        style={styles.dobContainer}
                    >
                        <AppFormField
                            fieldTestID="dateOfBirth"
                            validationLabelTestID={
                                'dobcodeValidationLabel'
                            }
                            name="dateOfBirth"
                            labelProps={{
                                text: STRINGS.signUp.dob,
                                style: styles.nextField,
                            }}
                            isFieldInHorizontalContainer={
                                true
                            }
                            isLocked={EIntBoolean.TRUE}
                            fieldInputProps={{
                                value: dateOfBirth,
                                returnKeyType: 'next',
                                placeholder:
                                    STRINGS.signUp
                                        .enter_dob,
                                autoCapitalize: 'none',
                                placeholderTextColor:
                                    COLORS.theme
                                        ?.placeholderColor,
                                style: styles.fieldStyle,
                                viewStyle: [
                                    styles.textFieldStyle,
                                ],
                            }}
                        />
                    </Pressable>
                </View>

                <AppFormPhoneInput
                    fieldTestID="mobileNumber"
                    name={'mobileNumber'}
                    validationLabelTestID={'mobileNumberValidationLabel'}
                    placeholder={STRINGS.signUp.placeHolder_number}
                    initialValue={
                        ''
                    }
                    labelProps={{
                        text: STRINGS.signUp.mobile_number,
                        style: [styles.nextField],
                    }}
                />
                {isOpenFromUpdateProfile ? (
                    <>
                        <AppFormPhoneInput
                            fieldTestID="workMobileNumber"
                            name={'workMobileNumber'}
                            validationLabelTestID={
                                'workMobileNumberValidationLabel'
                            }
                            initialValue={
                                ''
                            }
                            placeholder={STRINGS.signUp.placeHolder_number}
                            labelProps={{
                                text: STRINGS.signUp.work_mobile_number,
                                style: [styles.nextField],
                            }}
                        />

                        <AppFormField
                            fieldTestID="streetAddress1"
                            validationLabelTestID={
                                'streetAddress1ValidationLabel'
                            }
                            name="streetAddress1"
                            labelProps={{
                                text: Strings.updateProfile.street_address_1,
                                style: [
                                    styles.nextField,
                                    styles.textfieldLabel,
                                ],
                            }}
                            fieldInputProps={{
                                returnKeyType: 'next',
                                placeholder:
                                    Strings.updateProfile.address_placeholder_1,
                                autoCapitalize: 'none',
                                placeholderTextColor:
                                    COLORS.theme?.placeholderColor,
                                style: {
                                    color: COLORS.theme?.interface['900'],
                                },
                                viewStyle: [styles.textFieldStyle],
                                onFocus: () =>
                                    setShowDatePicker(false),
                            }}
                        />
                        <AppFormField
                            fieldTestID="streetAddress2"
                            validationLabelTestID={
                                'streetAddress2ValidationLabel'
                            }
                            name="streetAddress2"
                            labelProps={{
                                text: Strings.updateProfile.street_address_2,
                                style: [
                                    styles.nextField,
                                    styles.textfieldLabel,
                                ],
                            }}
                            fieldInputProps={{
                                returnKeyType: 'next',
                                placeholder:
                                    Strings.updateProfile.address_placeholder_2,
                                autoCapitalize: 'none',
                                placeholderTextColor:
                                    COLORS.theme?.placeholderColor,
                                style: {
                                    color: COLORS.theme?.interface['900'],
                                },
                                viewStyle: [styles.textFieldStyle],
                                onFocus: () =>
                                    setShowDatePicker(false),
                            }}
                        />
                        <View
                            style={{
                                flexDirection: 'row',
                            }}
                        >
                            <View style={{ flex: 1, marginEnd: SPACE.lg }}>
                                <AppFormField
                                    fieldTestID="state"
                                    validationLabelTestID={
                                        'stateValidationLabel'
                                    }
                                    name="state"
                                    labelProps={{
                                        text: STRINGS.updateProfile.state,
                                        style: styles.nextField,
                                    }}
                                    isFieldInHorizontalContainer={true}
                                    fieldInputProps={{
                                        returnKeyType: 'next',
                                        placeholder:
                                            STRINGS.updateProfile
                                                .state_placeholder,
                                        autoCapitalize: 'none',
                                        placeholderTextColor:
                                            COLORS.theme?.placeholderColor,
                                        style: {
                                            color: COLORS.theme?.interface[
                                                '900'
                                            ],
                                        },
                                        viewStyle: [styles.textFieldStyle],
                                        onFocus: () =>
                                            setShowDatePicker(false),
                                    }}
                                />
                            </View>
                            <View style={{ flex: 1 }}>
                                <AppFormField
                                    fieldTestID="city"
                                    validationLabelTestID={
                                        'cityValidationLabel'
                                    }
                                    name="city"
                                    labelProps={{
                                        text: STRINGS.updateProfile.city,
                                        style: [styles.nextField],
                                    }}
                                    fieldInputProps={{
                                        returnKeyType: 'next',
                                        placeholder:
                                            STRINGS.updateProfile
                                                .city_placeholder,
                                        autoCapitalize: 'none',
                                        placeholderTextColor:
                                            COLORS.theme?.placeholderColor,
                                        viewStyle: [styles.textFieldStyle],
                                        style: {
                                            color: COLORS.theme?.interface[
                                                '900'
                                            ],
                                        },
                                        onFocus: () =>
                                            setShowDatePicker(false),
                                    }}
                                    isFieldInHorizontalContainer={true}
                                />
                            </View>
                        </View>
                        <AppFormField
                            fieldTestID="zipCode"
                            validationLabelTestID={'zipCodeValidationLabel'}
                            name="zipCode"
                            labelProps={{
                                text: Strings.updateProfile.zipcode,
                                style: [
                                    styles.nextField,
                                    styles.textfieldLabel,
                                ],
                            }}
                            fieldInputProps={{
                                returnKeyType: 'next',
                                keyboardType: 'number-pad',
                                placeholder:
                                    Strings.updateProfile.zipcode_placeholder,
                                autoCapitalize: 'none',
                                placeholderTextColor:
                                    COLORS.theme?.placeholderColor,
                                style: {
                                    color: COLORS.theme?.interface['900'],
                                },
                                viewStyle: [styles.textFieldStyle],
                                onFocus: () =>
                                    setShowDatePicker(false),
                            }}
                        />
                    </>
                ) : (
                    <>
                        <AppFormField
                            fieldTestID="password"
                            validationLabelTestID={'passwordValidationLabel'}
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
                                placeholder: STRINGS.signUp.create_account_pass,
                                autoCapitalize: 'none',
                                placeholderTextColor:
                                    themedColors.placeholderColor,
                                style: {
                                    color: COLORS.theme?.interface['900'],
                                },
                                viewStyle: [styles.textFieldStyle],
                                onFocus: () =>
                                    setShowDatePicker(false),
                            }}
                        />
                        <AppFormField
                            fieldTestID="confirmPassword"
                            validationLabelTestID={
                                'confirmPasswordValidationLabel'
                            }
                            name="confirmPassword"
                            labelProps={{
                                text: STRINGS.login.confirm_password,
                                style: styles.nextField,
                            }}
                            secureTextEntry={true}
                            fieldInputProps={{
                                textContentType: 'password',
                                keyboardType: 'default',
                                returnKeyType: 'done',
                                placeholder:
                                    STRINGS.signUp.confirm_pass_placeholder,
                                autoCapitalize: 'none',
                                placeholderTextColor:
                                    themedColors.placeholderColor,
                                style: {
                                    color: COLORS.theme?.interface['900'],
                                },
                                viewStyle: [styles.textFieldStyle],
                                onFocus: () =>
                                    setShowDatePicker(false),
                            }}
                        />
                    </>
                )}

                <AppFormSubmit
                    text={
                        isOpenFromUpdateProfile
                            ? STRINGS.updateProfile.update
                            : STRINGS.signUp.continue
                    }
                    buttonType={BUTTON_TYPES.NORMAL}
                    textType={TEXT_TYPE.SEMI_BOLD}
                    shouldShowProgressBar={shouldShowProgressBar}
                    textStyle={[
                        styles.signUpButtonText,
                        {
                            color: themedColors.primaryBackground,
                        },
                    ]}
                    buttonStyle={styles.signInContainer}
                />
            </AppForm>
        )
    }
    const getView = () => {
        return isOpenFromUpdateProfile ? (
            <>
            <KeyboardAvoidingView
                behavior={Platform.OS === 'ios' ? 'padding' : undefined}
                keyboardVerticalOffset={Platform.OS === 'ios' ? 40 : 0}
                style={styles.flex}
            >
                <Screen
                    style={[styles.container]}
                    contentViewBackgroundColor={COLORS.theme?.interface['100']}
                    requiresSafeArea={false}
                >
                    <ScrollView
                        style={styles.flex}
                        contentContainerStyle={[
                            styles.scrollViewContent,
                            { padding: SPACE.lg },
                        ]}
                    >
                        <CardView style={styles.cardView}>
                            {getChildren()}
                        </CardView>
                    </ScrollView>
                </Screen>
            </KeyboardAvoidingView>
             {showDatePicker && (
                <DateTimePicker
                    testID="dateTimePicker"
                    display={Platform.OS === 'ios' ? 'spinner' : 'default'}
                    value={datePickerDate}
                    mode="date"
                    onChange={onChange}
                    themeVariant="light"
                    maximumDate={maxDate}
                />
            )}
            </>
 
        ) : (
            <GenericModal visibility={showModal} hideSelf={onModalClose}>
                <KeyboardAvoidingView
                    behavior={Platform.OS === 'ios' ? 'padding' : undefined}
                    keyboardVerticalOffset={Platform.OS === 'ios' ? 40 : 0}
                    style={styles.flex}
                >
                    <View style={styles.rootContainer}>
                        <View style={styles.signInAndCrossContainer}>
                            <AppLabel
                                style={styles.registerLabel}
                                text={STRINGS.signUp.register}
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
                            contentContainerStyle={[
                                styles.scrollViewContent,
                                { paddingBottom: SPACE._3xl },
                            ]}
                            showsVerticalScrollIndicator={false}
                            onTouchStart={() => {
                                setShowDatePicker(false)
                            }}
                        >
                            <View style={styles.appFormContainer}>
                                {getChildren()}

                                <View style={styles.alreadyMemberContainer}>
                                    <AppLabel
                                        text={STRINGS.signUp.already_memeber}
                                        style={styles.signInLabel}
                                    />
                                    <Pressable
                                        onPress={() => {
                                            onModalClose('signIn')
                                        }}
                                        style={styles.signInPressableContainer}
                                    >
                                        <AppLabel
                                            text={STRINGS.signUp.sign_in}
                                            style={styles.alreadyMemberLabel}
                                        />
                                    </Pressable>
                                </View>
                            </View>
                        </ScrollView>
                    </View>
                </KeyboardAvoidingView>
                 {showDatePicker && (
                                                            <DateTimePicker
                                                                testID="dateTimePicker"
                                                                display={Platform.OS === 'ios' ? 'spinner' : 'default'}
                                                                value={datePickerDate}
                                                                mode="date"
                                                                onChange={onChange}
                                                                themeVariant="light"
                                                                maximumDate={maxDate}
                                                            />
                                                        )}
            </GenericModal>
        )
    }
    return getView()
}

const styles = StyleSheet.create({
    dobContainer: { flex: 1, marginEnd: SPACE.lg },
    cardView: {
        paddingHorizontal: SPACE.lg,
        paddingVertical: SPACE.lg,
    },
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
    flex: {
        flex: 1,
    },
    textFieldStyle: {
        borderWidth: 1,
    },
    signUpButtonText: {
        fontSize: FONT_SIZE.sm,
        textTransform: 'uppercase',
    },
    scrollViewContent: {
        flexGrow: 1,
        flexDirection: 'column',
    },
    nextField: {
        marginTop: SPACE.lg,
    },
    label: {
        marginBottom: SPACE.xs,
        fontSize: FONT_SIZE._2xs,
    },
    firstAndLastNameContainer: {
        flexDirection: 'row',
        justifyContent: 'center',
    },
    signInContainer: { marginVertical: SPACE.lg, borderRadius: 6 },
    register: {
        color: COLORS.theme?.primaryShade[700],
    },

    createAccountLabel: {
        color: COLORS.theme?.primaryColor,
        fontSize: FONT_SIZE._2xs,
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
    signInAndCrossContainer: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
    },
    registerLabel: {
        fontSize: FONT_SIZE._2xl,
    },
    flexContainer: {
        flexDirection: 'column',
        flexWrap: 'nowrap',
        flexGrow: 1,
        flex: 0.5,
    },
    alreadyMemberContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        marginTop: SPACE.lg,
    },
    signInLabel: {
        fontSize: FONT_SIZE._2xs,
    },
    signInPressableContainer: {
        paddingVertical: SPACE._2md,
    },
    alreadyMemberLabel: {
        color: COLORS.theme?.primaryColor,
        fontSize: FONT_SIZE._2xs,
    },
    crossContainer: {
        paddingVertical: SPACE.sm,
        paddingLeft: SPACE.sm,
    },
    textfieldLabel: {
        fontSize: FONT_SIZE.xs,
    },
    PhoneInputTextStyle: { height: 30, fontSize: FONT_SIZE.xs },
    PhoneInputTextCont: {
        backgroundColor: '#fffff',
    },
    PhoneInputCont: {
        borderWidth: 1,
        height: 44,
        width: '100%',
        borderRadius: 4,
        backgroundColor: '#fffff',
        borderColor: '#B7BBC2',
    },
    codeTextStyle: { marginLeft: -10, fontSize: FONT_SIZE.xs },
})
