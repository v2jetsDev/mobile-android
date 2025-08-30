import React, { FC, useState , useRef} from 'react'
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
import { RootState } from 'stores/store'
import { useAppDispatch, useAppSelector } from 'hooks/redux'
import { COLORS, FONT_SIZE, SPACE, STRINGS } from 'config'
import { BUTTON_TYPES } from 'ui/components/molecules/app_button/AppButton'
import { AppLabel, TEXT_TYPE } from 'ui/components/atoms/app_label/AppLabel'
import { AppFormPhoneInput } from 'ui/components/molecules/app_form/AppFormPhoneInput'
import SimpleToast from 'react-native-simple-toast'
import { Associate } from 'models/api_responses/GetAssociatesResponseModel'
import EIntBoolean from 'models/enums/EIntBoolean'
import { SignUpApiRequestModel } from 'models/api_requests/SignUpApiRequestModel'
import DateTimePicker, { Event } from '@react-native-community/datetimepicker'
import dayjs from 'dayjs'
import { formatDate } from 'utils/Util'





type Props = {
    onModalClose?: () => void
    showModal?: boolean
    shouldShowProgressBar: boolean
    onModifyMobileAndDob: (values: FormikValues) => void
    mobileNumber?: string,
    dob?: string,
    userInfo:{},
}

const validationSchema = Yup.object().shape({
    mobileNumber: Yup.string()
        .required(STRINGS.mobileAndDob.mobile_number_validation)
        .matches(/^[+0-9-() ]{12,17}$/, STRINGS.mobileAndDob.phone_min),
    dateOfBirth: Yup.string()
        .nullable()
        .required(STRINGS.mobileAndDob.dob_validation)
})
 


const currentDate = new Date()
const maxDate = dayjs(currentDate).subtract(1, 'day').toDate()
const ModifyMobileAndDobView: FC<Props> = ({
    onModalClose,
    showModal,
    shouldShowProgressBar,
    onModifyMobileAndDob,
    mobileNumber,
    dob,
    userInfo,

}) => {
    const [showDatePicker, setShowDatePicker] = useState<boolean>(false)
    const [dateOfBirth, setDateOfBirth] = useState<any>(
        dob ?? ''
    )
    const [datePickerDate, setDatePicketDate] = useState<Date>(maxDate)

    const { user } = useAppSelector((state: RootState) => state.auth)

    let initialValues: FormikValues = {
        mobileNumber: mobileNumber ?? '+1',
        dateOfBirth: dob ?? null,
        email: user?.email ?? null,
        streetAddress1: user?.streetAddress1 ?? null,
        streetAddress2: user?.streetAddress2 ?? null,
        city: user?.city?? null ,
        state: user?.state ?? null,
        zipCode: user?.zipCode ?? null,
        lastName: user?.lastName ?? null,
        firstName: user?.firstName ?? null,
        workMobileNumber: user?.workMobileNumber ?? null,
    }

    const onSubmit = (_values: FormikValues) => {
            onModifyMobileAndDob({
                mobileNumber: _values.mobileNumber,
                dateOfBirth: _values.dateOfBirth,
                email: _values?.email,
                lastName: _values?.lastName,
                firstName: _values?.firstName,
                workMobileNumber: _values?.workMobileNumber,
            })
    }

    const onChange = (event: Event, selectedDate: Date | undefined) => {
            setShowDatePicker(Platform.OS === 'ios')
            if (event?.type !== 'dismissed' && selectedDate) {
                setDatePicketDate(new Date(selectedDate))
                setDateOfBirth(formatDate(String(selectedDate), 'MM-DD-YYYY'))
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
                                text={STRINGS.mobileAndDob.title}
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
                        <AppLabel
                                style={styles.addAssociateLabel}
                                text={STRINGS.mobileAndDob.text}
                                textType={TEXT_TYPE.BOLD}
                                numberOfLines={3}
                            />
                            <AppForm
                                initialValues={initialValues}
                                onSubmit={onSubmit}
                                validationSchema={validationSchema}
                            >
                                <AppFormPhoneInput
                                    fieldTestID="mobileNumber"
                                    validationLabelTestID={
                                        'phoneNoValidationLabel'
                                    }
                                    name="mobileNumber"
                                    placeholder={
                                        STRINGS.mobileAndDob.placeHolder_number
                                    }
                                    labelProps={{
                                        text: STRINGS.mobileAndDob.mobile_number,
                                        style: [styles.nextField],
                                    }}
                                    initialValue={
                                        initialValues.mobileNumber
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
                                                text: STRINGS
                                                    .mobileAndDob.dob,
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
                                                    STRINGS.mobileAndDob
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

                                <View
                                    style={{
                                        flexDirection: 'row',
                                        justifyContent: 'center',
                                        flex: 1,
                                    }}
                                >
                                    <AppFormSubmit
                                        text={
                                            STRINGS.mobileAndDob.submit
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
export default ModifyMobileAndDobView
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
    btnContainer: {
        flex: 0.5,
        marginTop: SPACE.lg,
        borderRadius: 6,
        marginBottom: 60,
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
