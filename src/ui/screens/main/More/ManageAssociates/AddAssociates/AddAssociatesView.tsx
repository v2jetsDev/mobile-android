import React, { FC, useState } from 'react'
import {
    Keyboard,
    KeyboardAvoidingView,
    Platform,
    Pressable,
    ScrollView,
    StyleSheet,
    View,
} from 'react-native'
import AppForm from 'ui/components/molecules/app_form/AppForm'
import AppFormField from 'ui/components/molecules/app_form/AppFormField'
import AppFormSubmit from 'ui/components/molecules/app_form/AppFormSubmit'
import { GenericModal } from 'ui/components/templates/modal/GenericModal'
// import Cross from 'assets/images/cross.svg'
import Cross from 'ui/components/svgassets/Cross'
import * as Yup from 'yup'
import { FormikValues } from 'formik'
import { COLORS, FONT_SIZE, SPACE, STRINGS } from 'config'
import { BUTTON_TYPES } from 'ui/components/molecules/app_button/AppButton'
import { AppLabel, TEXT_TYPE } from 'ui/components/atoms/app_label/AppLabel'
import { AppFormPhoneInput } from 'ui/components/molecules/app_form/AppFormPhoneInput'
import {
    DIRECTION_TYPE,
    RadioGroup,
} from 'ui/components/atoms/radio_group/RadioGroup'
import { AddAssociateRequestModel } from 'models/api_requests/AddAssociateRequestModel'
import SimpleToast from 'react-native-simple-toast'
import { Associate } from 'models/api_responses/GetAssociatesResponseModel'
import EIntBoolean from 'models/enums/EIntBoolean'
import { EUserRoleName } from 'models/enums/EUserRoleName'
import DateTimePicker, { Event } from '@react-native-community/datetimepicker'
import dayjs from 'dayjs'
import { formatDate } from 'utils/Util'

type Props = {
    onModalClose?: () => void
    showModal?: boolean
    onAddAssociate: (values: AddAssociateRequestModel) => void
    shouldShowProgressBar: boolean
    onModifyAssociate?: Associate
}

const validationSchema = Yup.object().shape({
    firstName: Yup.string().required(
        STRINGS.AddAssociates.first_name_validation
    ),
    lastName: Yup.string().required(STRINGS.AddAssociates.last_name_validation),
    email: Yup.string()
        .required(STRINGS.AddAssociates.email_required_validation)
        .email(STRINGS.AddAssociates.enter_valid_email_validation)
        .optional(),
    dateOfBirth: Yup.string()
        .required(STRINGS.AddAssociates.dob_validation)
})

const currentDate = new Date()
const maxDate = dayjs(currentDate).subtract(1, 'day').toDate()
const AddAssociatesView: FC<Props> = ({
    onModalClose,
    showModal,
    onAddAssociate,
    shouldShowProgressBar,
    onModifyAssociate,
}) => {
    const [showDatePicker, setShowDatePicker] = useState<boolean>(false)
    const [dateOfBirth, setDateOfBirth] = useState<any>(
        onModifyAssociate?.subAccount?.dateOfBirth ?? ''
    )
 
    const [datePickerDate, setDatePicketDate] = useState<Date>(maxDate)
    
    const [permission, setPermission] = useState<string>()
    let initialValues: FormikValues = {
        firstName: onModifyAssociate?.firstName ?? '',
        lastName: onModifyAssociate?.lastName ?? '',
        email:
            onModifyAssociate?.subAccount?.email ??
            onModifyAssociate?.email ??
            '',
        mobileNumber:
            onModifyAssociate?.subAccount?.mobileNumber ??
            onModifyAssociate?.mobileNumber ??
            '',
        // dateOfBirth: onModifyAssociate?.dateOfBirth ?? null,
        dateOfBirth:onModifyAssociate?.subAccount?.dateOfBirth ?? null,
       
    }
    const onSubmit = (_values: FormikValues) => {
        if (permission === undefined) {
            SimpleToast.show('Please select permission')
        } else {
            onAddAssociate({
                firstName: _values.firstName,
                lastName: _values.lastName,
                email: _values.email,
                mobileNumber: _values.mobileNumber,
                roleName:
                    permission === 'Full access'
                        ? 'Premium Associate Client'
                        : 'Associate Client',
                dateOfBirth: _values.dateOfBirth,
            })
        }
    }

    const onChange = (event: Event, selectedDate: Date | undefined) => {
                setShowDatePicker(Platform.OS === 'ios')
                if (event?.type !== 'dismissed' && selectedDate) {
                    setDatePicketDate(new Date(selectedDate))
                    setDateOfBirth(formatDate(String(selectedDate), 'YYYY-MM-DD'))
                }
        }
    return (
        <GenericModal visibility={showModal!} hideSelf={onModalClose}>
            <KeyboardAvoidingView
                behavior={Platform.OS === 'ios' ? 'padding' : undefined}
                keyboardVerticalOffset={Platform.OS === 'ios' ? 40 : 0}
                style={styles.keyboardAvoidingView}
            >
                <ScrollView
                    style={styles.scrollView}
                    keyboardShouldPersistTaps={'handled'}
                    contentContainerStyle={styles.scrollViewContent}
                    showsVerticalScrollIndicator={false}
                    onTouchStart={() => {
                        setShowDatePicker(false)
                    }}
                >
                    <View style={styles.rootContainer}>
                        <View style={styles.crossContainer}>
                            <AppLabel
                                style={styles.addAssociateLabel}
                                text={
                                    onModifyAssociate?.id
                                        ? STRINGS.EditAssociates.title
                                        : STRINGS.AddAssociates.title
                                }
                                textType={TEXT_TYPE.BOLD}
                            />
                            <Pressable
                                onPress={onModalClose}
                                style={styles.cross}
                            >
                                <Cross
                                    width={22}
                                    height={22}
                                    fill={COLORS.black}
                                />
                            </Pressable>
                        </View>
                        <View style={styles.appFormContainer}>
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
                                                text: STRINGS.AddAssociates
                                                    .first_name,
                                            }}
                                            fieldInputProps={{
                                                returnKeyType: 'next',
                                                placeholder:
                                                    STRINGS.AddAssociates
                                                        .enter_first_name,
                                                maxLength: 50,
                                                autoCapitalize: 'words',
                                                placeholderTextColor:
                                                    COLORS.theme
                                                        ?.placeholderColor,
                                                style: styles.fieldStyle,
                                                viewStyle: [
                                                    styles.textFieldStyle,
                                                ],
                                                onFocus: () => {
                                                    setShowDatePicker(false)
                                                },
                                            }}
                                            isFieldInHorizontalContainer={true}
                                            isFieldMandatory={true}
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
                                                text: STRINGS.AddAssociates
                                                    .last_name,
                                            }}
                                            fieldInputProps={{
                                                returnKeyType: 'next',
                                                placeholder:
                                                    STRINGS.AddAssociates
                                                        .enter_last_name,
                                                autoCapitalize: 'words',
                                                maxLength: 50,
                                                placeholderTextColor:
                                                    COLORS.theme
                                                        ?.placeholderColor,
                                                style: styles.fieldStyle,
                                                viewStyle: [
                                                    styles.textFieldStyle,
                                                ],
                                                onFocus: () => {
                                                    setShowDatePicker(false)
                                                },
                                            }}
                                            isFieldInHorizontalContainer={true}
                                            isFieldMandatory={true}
                                        />
                                    </View>
                                </View>
                                <AppFormField
                                    fieldTestID="email"
                                    validationLabelTestID={
                                        'emailAddressValidationLabel'
                                    }
                                    name="email"
                                    labelProps={{
                                        text: STRINGS.AddAssociates
                                            .email_address,
                                        style: [styles.nextField],
                                    }}
                                    fieldInputProps={{
                                        textContentType: 'emailAddress',
                                        keyboardType: 'email-address',
                                        returnKeyType: 'next',
                                        placeholder:
                                            STRINGS.AddAssociates
                                                .enter_email_address,
                                        autoCapitalize: 'none',
                                        placeholderTextColor:
                                            COLORS.theme?.placeholderColor,
                                        style: styles.fieldStyle,
                                        viewStyle: [
                                            styles.textFieldStyle,
                                            {
                                                backgroundColor:
                                                    onModifyAssociate?.id
                                                        ? COLORS.theme
                                                            ?.interface[100]
                                                        : '',
                                            },
                                        ],
                                        onFocus: () => {
                                            setShowDatePicker(false)
                                        },
                                    }}
                                    isFieldMandatory={true}
                                    isFieldInHorizontalContainer={true}
                                    isLocked={
                                        onModifyAssociate?.id
                                            ? EIntBoolean.TRUE
                                            : EIntBoolean.FALSE
                                    }
                                />
                                <AppFormPhoneInput
                                    fieldTestID="mobileNumber"
                                    validationLabelTestID={
                                        'phoneNoValidationLabel'
                                    }
                                    name="mobileNumber"
                                    placeholder={
                                        STRINGS.signUp.placeHolder_number
                                    }
                                    initialValue={
                                        ''
                                    }
                                    labelProps={{
                                        text: STRINGS.signUp.mobile_number,
                                        style: [styles.nextField],
                                    }}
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
                                                text: STRINGS
                                                    .AddAssociates.dob,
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
                                                    STRINGS.AddAssociates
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



                                <AppLabel
                                    text={STRINGS.AddAssociates.permissions}
                                    textType={TEXT_TYPE.SEMI_BOLD}
                                    style={{
                                        marginTop: SPACE.xl,
                                        fontSize: FONT_SIZE._2xs,
                                    }}
                                />
                                <RadioGroup
                                    values={[
                                        {
                                            value: 'Read only',
                                            text: 'Read only',
                                        },
                                        {
                                            value: 'Full access',
                                            text: 'Full access',
                                        },
                                    ]}
                                    onChange={(item) => {
                                        setPermission(item?.value)
                                    }}
                                    direction={DIRECTION_TYPE.HORIZONTAL}
                                    byDefaultSelected={
                                        onModifyAssociate?.roleName ===
                                            EUserRoleName.ASSOCIATE_CLIENT
                                            ? 0
                                            : onModifyAssociate?.roleName ===
                                                EUserRoleName.PREMIUM_ASSOCIATE_CLIENT
                                                ? 1
                                                : -1
                                    }
                                />

                                <View
                                    style={{
                                        flexDirection: 'row',
                                        flex: 1,
                                    }}
                                >
                                    <AppFormSubmit
                                        text={STRINGS.AddAssociates.cancel}
                                        buttonType={BUTTON_TYPES.NORMAL}
                                        textType={TEXT_TYPE.SEMI_BOLD}
                                        textStyle={[
                                            styles.addButtonText,
                                            {
                                                color: COLORS.theme
                                                    ?.primaryBackground,
                                            },
                                        ]}
                                        buttonStyle={[
                                            styles.btnContainer,
                                            { marginEnd: SPACE.md },
                                        ]}
                                        onPress={onModalClose}
                                    />
                                    <AppFormSubmit
                                        text={
                                            onModifyAssociate?.id
                                                ? STRINGS.EditAssociates.update
                                                : STRINGS.AddAssociates.submit
                                        }
                                        buttonType={BUTTON_TYPES.NORMAL}
                                        textType={TEXT_TYPE.SEMI_BOLD}
                                        textStyle={[
                                            styles.addButtonText,
                                            {
                                                color: COLORS.theme
                                                    ?.primaryBackground,
                                            },
                                        ]}
                                        buttonStyle={[styles.btnContainer]}
                                        shouldShowProgressBar={
                                            shouldShowProgressBar
                                        }
                                    />
                                </View>
                            </AppForm>
                        </View>
                    </View>
                </ScrollView>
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
export default AddAssociatesView
const styles = StyleSheet.create({
    scrollView: {
        flex: 1,
    },
    container: {
        flex: 1,
        backgroundColor: COLORS.white,
    },
    cross: {
        paddingVertical: SPACE._2xs,
        paddingLeft: SPACE._2xs,
    },
    rootContainer: {
        flex: 1,
        paddingVertical: SPACE._3xl,
        paddingHorizontal: SPACE._2xl,
    },
    appFormContainer: {},
    keyboardAvoidingView: {
        flex: 1,
        backgroundColor: COLORS.white,
    },
    dobContainer: { flex: 1, marginEnd: SPACE.lg },
    textFieldStyle: {
        borderWidth: 1,
    },
    separatorView: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingVertical: SPACE.xl,
    },
    optional: {
        textAlign: 'center',
        color: COLORS.theme?.interface[400],
        marginHorizontal: SPACE._2xs,
    },
    addButtonText: {
        fontSize: FONT_SIZE.sm,
        textTransform: 'uppercase',
    },
    scrollViewContent: {
        flexGrow: 1,
        flexDirection: 'column',
        backgroundColor: COLORS.white,
    },
    nextField: {
        marginTop: SPACE.lg,
    },
    firstAndLastNameContainer: {
        flexDirection: 'row',
        justifyContent: 'center',
    },
    btnContainer: {
        flex: 0.5,
        marginTop: SPACE.lg,
        borderRadius: 6,
        marginBottom: 60,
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
    crossContainer: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: SPACE._2xl,
    },
    addAssociateLabel: {
        fontSize: FONT_SIZE.sm,
    },
    flexContainer: {
        flexDirection: 'column',
        flexWrap: 'nowrap',
        flexGrow: 1,
        flex: 0.5,
    },
    fieldStyle: {
        color: COLORS.theme?.interface['900'],
    },
    itemsSelectedContainer: {
        alignSelf: 'flex-end',
    },
    itemsSelectedText: {
        fontSize: FONT_SIZE._2xs,
        color: COLORS.red2,
        marginTop: SPACE.sm,
    },
})
