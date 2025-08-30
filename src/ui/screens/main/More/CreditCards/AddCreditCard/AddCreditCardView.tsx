import React, { FC, useEffect, useState } from 'react'
import {
    KeyboardAvoidingView,
    Platform,
    Pressable,
    ScrollView,
    StyleSheet,
    View,
} from 'react-native'
import { AppLabel, TEXT_TYPE } from 'ui/components/atoms/app_label/AppLabel'
import { GenericModal } from 'ui/components/templates/modal/GenericModal'
// import Cross from 'assets/images/cross.svg'
import Cross from 'ui/components/svgassets/Cross'
import { COLORS, FONT_SIZE, SPACE, STRINGS } from 'config'
import AppForm from 'ui/components/molecules/app_form/AppForm'
import AppFormField from 'ui/components/molecules/app_form/AppFormField'
import * as Yup from 'yup'
import Checked from 'ui/components/svgassets/CheckedButton'
import UnChecked from '../../../../../components/svgassets/UnChecked'
import AppFormSubmit from 'ui/components/molecules/app_form/AppFormSubmit'
import { BUTTON_TYPES } from 'ui/components/molecules/app_button/AppButton'
import { CreditCardRequestModel } from 'models/api_requests/CreditCardRequestModel'
import { FormikValues } from 'formik'
import ChevronDown from 'ui/components/svgassets/ChevronDown'
import ChevronUp from 'ui/components/svgassets/ChevronUp'
import SimpleToast from 'react-native-simple-toast'
import ArrowDown from 'ui/components/svgassets/ChevronDown'
import { DropDownItem } from 'models/DropDownItem'
import { AppFormDropDown } from 'ui/components/molecules/app_form/AppFormDropDown'
import Countries from './Countires.json'
import dayjs from 'dayjs'

let monthsData: DropDownItem[] = [
    { text: '01', value: 'Jan - 01' },
    { text: '02', value: 'Feb - 02' },
    { text: '03', value: 'Mar - 03' },
    { text: '04', value: 'Apr - 04' },
    { text: '05', value: 'May - 05' },
    { text: '06', value: 'Jun - 06' },
    { text: '07', value: 'Jul - 07' },
    { text: '08', value: 'Aug - 08' },
    { text: '09', value: 'Sep - 09' },
    { text: '10', value: 'Oct - 10' },
    { text: '11', value: 'Nov - 11' },
    { text: '12', value: 'Dec - 12' },
]

type Props = {
    addCard: (values: CreditCardRequestModel) => void
    shouldShowProgressBar: boolean
    showModal: boolean
    isDefault: boolean
    onModalClose: () => void
}
let initialValues = {
    name: '',
    cardNumber: '',
    month: '',
    year: '',
    cvv: '',
    notes: '',
    streetAddress1: '',
    streetAddress2: '',
    country: '',
    city: '',
    state: '',
    zipCode: '',
}
let validationSchema = Yup.object().shape({
    name: Yup.string()
        .required(STRINGS.addCreditCard.name_validation_label)
        .matches(/^[aA-zZ\s]+$/, STRINGS.addCreditCard.name_valid)
        .max(50, STRINGS.addCreditCard.name_max),
    cardNumber: Yup.string()
        .required(STRINGS.addCreditCard.card_number_validation_label)
        .min(18, STRINGS.addCreditCard.card_no_min)
        .max(26, STRINGS.addCreditCard.card_no_max),
    month: Yup.object().required(STRINGS.addCreditCard.month_required),
    year: Yup.object().required(STRINGS.addCreditCard.year_required),
    // cvv: Yup.string().required(STRINGS.addCreditCard.cvv_validation_label),
})
const AddCreditCardView: FC<Props> = ({
    showModal,
    isDefault,
    onModalClose,
    shouldShowProgressBar,
    addCard,
}) => {
    const [checked, setChecked] = useState(false)
    const [isSelected, setIsSelected] = useState(false)
    const [cardNumber, setCardNumber] = useState<string>('')
    const [yearData, setYearData] = useState<DropDownItem[]>([])
    const onSubmit = (values: FormikValues) => {
        if (checked) {
            addCard({
                cardHolderName: values.name,
                cardNumber: values.cardNumber,
                expirationMonth: values.month.text,
                expirationYear: values.year.value.split('20')[1],
                cvc: values.cvv,
                streetAddress1: values.streetAddress1,
                streetAddress2: values.streetAddress2,
                country: values.country.text,
                city: values.city,
                state: values.state,
                zipCode: values.zipCode,
                isAuthorized: true,
                isDefault,
                notes: values.notes,
            })
        } else {
            SimpleToast.show(STRINGS.addCreditCard.terms_conditions_validate)
        }
    }

    const fetchYears = () => {
        let currentYear: number = dayjs(new Date()).year()
        setYearData([])
        for (
            let yearCount = currentYear;
            yearCount <= currentYear + 20;
            yearCount++
        ) {
            let year: DropDownItem = {
                text: yearCount.toString(),
                value: yearCount.toString(),
            }
            setYearData((prev) => [...prev, year])
        }
    }

    useEffect(() => {
        fetchYears()
    }, [])

    const addCardForm = () => {
        return (
            <>
                <View style={styles.rootContainer}>
                    <View style={styles.crossContainer}>
                        <AppLabel
                            style={styles.creditCardLabel}
                            text={STRINGS.addCreditCard.title}
                            textType={TEXT_TYPE.BOLD}
                        />
                        <Pressable onPress={onModalClose}>
                            <Cross width={22} height={22} fill={COLORS.black} />
                            <></>
                        </Pressable>
                    </View>
                    <View style={styles.appFormContainer}>
                        <AppForm
                            initialValues={initialValues}
                            onSubmit={onSubmit}
                            validationSchema={validationSchema}
                        >
                            <AppFormField
                                fieldTestID="name"
                                validationLabelTestID={'nameValidationLabel'}
                                name="name"
                                labelProps={{
                                    text: STRINGS.addCreditCard
                                        .card_holder_name_label,
                                }}
                                fieldInputProps={{
                                    blurOnSubmit: false,
                                    returnKeyType: 'next',
                                    placeholder:
                                        STRINGS.addCreditCard.name_placeholder,
                                    autoCapitalize: 'words',
                                    placeholderTextColor:
                                        COLORS.theme?.placeholderColor,
                                    style: {
                                        color: COLORS.theme?.interface['900'],
                                    },
                                    viewStyle: [styles.textFieldStyle],
                                }}
                            />
                            <AppFormField
                                fieldTestID="cardNumber"
                                validationLabelTestID={'cardnoValidationLabel'}
                                name="cardNumber"
                                labelProps={{
                                    text: STRINGS.addCreditCard.card_no_label,
                                    style: styles.nextField,
                                }}
                                customTextChanged={(value: string) => {
                                    let _value = value
                                        .replace(/\W/gi, '')
                                        .replace(/(.{4})/g, '$1 ')
                                    setCardNumber(_value.trim())
                                }}
                                fieldInputProps={{
                                    maxLength: 24,
                                    value: cardNumber,
                                    returnKeyType: 'next',
                                    placeholder:
                                        STRINGS.addCreditCard
                                            .card_no_placeholder,
                                    autoCapitalize: 'none',
                                    placeholderTextColor:
                                        COLORS.theme?.placeholderColor,
                                    style: {
                                        color: COLORS.theme?.interface['900'],
                                    },
                                    viewStyle: [styles.textFieldStyle],
                                    keyboardType: 'numeric',
                                }}
                            />
                            <View style={styles.flexContainer}>
                                <View style={styles.dateContainer}>
                                    <AppLabel
                                        text={
                                            STRINGS.addCreditCard
                                                .expiration_date_label
                                        }
                                        textType={TEXT_TYPE.SEMI_BOLD}
                                        style={styles.appLabel}
                                    />
                                    <View style={styles.dateFieldContainer}>
                                        <View style={styles.month}>
                                            <AppFormDropDown
                                                name="month"
                                                validationLabelTestID={
                                                    'monthValidationLabel'
                                                }
                                                appDropDownProps={{
                                                    shouldShowCustomIcon: true,
                                                    title: 'MM',
                                                    items: monthsData,
                                                    selectedItemCallback:
                                                        () => {
                                                            // setSelectedTime(item)
                                                        },
                                                    dropDownIcon: () => (
                                                        <ArrowDown />
                                                     
                                                    ),
                                                    style: [
                                                        styles.textFieldStyle,
                                                        {
                                                            backgroundColor:
                                                                COLORS.theme
                                                                    ?.primaryBackground,
                                                            borderColor:
                                                                COLORS.theme
                                                                    ?.borderColor,
                                                        },
                                                    ],
                                                }}
                                            />
                                        </View>
                                        <View style={styles.year}>
                                            <AppFormDropDown
                                                name="year"
                                                validationLabelTestID={
                                                    'yearValidationLabel'
                                                }
                                                appDropDownProps={{
                                                    shouldShowCustomIcon: true,
                                                    title: 'YY',
                                                    items: yearData,
                                                    selectedItemCallback:
                                                        () => {
                                                            // setSelectedYear(item)
                                                        },
                                                    dropDownIcon: () => (
                                                        <ArrowDown />
                                                        
                                                    ),
                                                    style: [
                                                        styles.textFieldStyle,
                                                        {
                                                            backgroundColor:
                                                                COLORS.theme
                                                                    ?.primaryBackground,
                                                            borderColor:
                                                                COLORS.theme
                                                                    ?.borderColor,
                                                        },
                                                    ],
                                                }}
                                            />
                                        </View>
                                    </View>
                                </View>
                                <View style={{ flex: 0.3 }}>
                                    <AppFormField
                                        fieldTestID="cvv"
                                        validationLabelTestID={
                                            'cvvValidationLabel'
                                        }
                                        name="cvv"
                                        labelProps={{
                                            text: STRINGS.addCreditCard
                                                .cvv_label,
                                            style: styles.nextField,
                                        }}
                                        fieldInputProps={{
                                            keyboardType: 'number-pad',
                                            maxLength: 4,
                                            returnKeyType: 'next',
                                            placeholder:
                                                STRINGS.addCreditCard
                                                    .cvv_placeholder,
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
                                        isFieldInHorizontalContainer={true}
                                    />
                                </View>
                            </View>
                            <AppLabel
                                text={STRINGS.addCreditCard.notes}
                                style={{ marginVertical: SPACE.md }}
                                textType={TEXT_TYPE.SEMI_BOLD}
                            />
                            <AppFormField
                                fieldTestID="notes"
                                validationLabelTestID={'notesValidationLabel'}
                                name="notes"
                                fieldInputProps={{
                                    returnKeyType: 'next',
                                    placeholder:
                                        STRINGS.addCreditCard.startTypingNotes,
                                    autoCapitalize: 'words',
                                    placeholderTextColor:
                                        COLORS.theme?.placeholderColor,
                                    style: {
                                        color: COLORS.theme?.interface['900'],
                                    },
                                    viewStyle: [styles.textFieldStyle],
                                }}
                            />
                            <AppLabel
                                text={
                                    STRINGS.addCreditCard.billing_address_label
                                }
                                style={{ marginVertical: SPACE.md }}
                                textType={TEXT_TYPE.SEMI_BOLD}
                            />
                            <AppFormField
                                fieldTestID="streetAddress1"
                                validationLabelTestID={
                                    'streetAddress1ValidationLabel'
                                }
                                name="streetAddress1"
                                fieldInputProps={{
                                    returnKeyType: 'next',
                                    placeholder:
                                        STRINGS.addCreditCard.street_address_1,
                                    autoCapitalize: 'words',
                                    placeholderTextColor:
                                        COLORS.theme?.placeholderColor,
                                    style: {
                                        color: COLORS.theme?.interface['900'],
                                    },
                                    viewStyle: [styles.textFieldStyle],
                                }}
                            />
                            <AppFormField
                                fieldTestID="streetAddress2"
                                validationLabelTestID={
                                    'streetAddress2ValidationLabel'
                                }
                                name="streetAddress2"
                                labelProps={{}}
                                fieldInputProps={{
                                    returnKeyType: 'next',
                                    placeholder:
                                        STRINGS.addCreditCard.street_address_2,
                                    autoCapitalize: 'words',
                                    placeholderTextColor:
                                        COLORS.theme?.placeholderColor,
                                    style: {
                                        color: COLORS.theme?.interface['900'],
                                    },
                                    viewStyle: [styles.textFieldStyle],
                                }}
                            />

                            <View
                                style={{
                                    flexDirection: 'row',
                                }}
                            >
                                <View style={{ flex: 1, marginEnd: SPACE.lg }}>
                                    <AppFormField
                                        fieldTestID="city"
                                        validationLabelTestID={
                                            'cityValidationLabel'
                                        }
                                        name="city"
                                        labelProps={{}}
                                        isFieldInHorizontalContainer={true}
                                        fieldInputProps={{
                                            returnKeyType: 'next',
                                            placeholder:
                                                STRINGS.addCreditCard
                                                    .enter_city,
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
                                </View>
                                <View
                                    style={{
                                        flex: 1,
                                        justifyContent: 'flex-end',
                                    }}
                                >
                                    <AppFormField
                                        fieldTestID="state"
                                        validationLabelTestID={
                                            'stateValidationLabel'
                                        }
                                        name="state"
                                        labelProps={{}}
                                        isFieldInHorizontalContainer={true}
                                        fieldInputProps={{
                                            returnKeyType: 'next',
                                            placeholder:
                                                STRINGS.addCreditCard
                                                    .enter_state,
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
                                </View>
                            </View>
                            <AppFormField
                                fieldTestID="zipCode"
                                validationLabelTestID={'zipCodeValidationLabel'}
                                name="zipCode"
                                labelProps={{}}
                                fieldInputProps={{
                                    returnKeyType: 'next',
                                    placeholder:
                                        STRINGS.addCreditCard.enter_zipCode,
                                    autoCapitalize: 'none',
                                    placeholderTextColor:
                                        COLORS.theme?.placeholderColor,
                                    style: {
                                        color: COLORS.theme?.interface['900'],
                                    },
                                    viewStyle: [styles.textFieldStyle],
                                }}
                            />
                            <AppFormDropDown
                                name="country"
                                validationLabelTestID={
                                    'countryValidationTestID'
                                }
                                labelProps={{}}
                                appDropDownProps={{
                                    shouldShowCustomIcon: true,
                                    title: 'Select country',
                                    items: Countries.data,
                                    selectedItemCallback: () => {
                                        //setTitle(item.title);
                                    },
                                    dropDownIcon: () =>  <ArrowDown />,
                                    style: [
                                        styles.textFieldStyle,
                                        {
                                            backgroundColor:
                                                COLORS.theme?.primaryBackground,
                                            borderColor:
                                                COLORS.theme?.borderColor,
                                        },
                                    ],
                                }}
                            />
                            <View
                                style={{
                                    marginTop: SPACE.lg,
                                }}
                            >
                                <View
                                    style={{
                                        flexDirection: 'row',
                                    }}
                                >
                                    <Pressable
                                        onPress={() =>
                                            setChecked((prev) => !prev)
                                        }
                                        style={[styles.leftContainer]}
                                    >
                                        {checked ? (
                                            <Checked
                                                width={16}
                                                height={16}
                                                stroke={COLORS.white}
                                                style={{}}
                                            />
                                        ) : (
                                            <UnChecked
                                                width={16}
                                                height={16}
                                            />
                                        )}
                                        <AppLabel
                                            text={
                                                STRINGS.addCreditCard
                                                    .terms_and_conditions
                                            }
                                            textType={TEXT_TYPE.BOLD}
                                            style={{
                                                fontSize: FONT_SIZE.xs,
                                                marginLeft: SPACE.md,
                                            }}
                                            numberOfLines={0}
                                        />
                                    </Pressable>
                                    <View style={styles.termsConditions}>
                                        <Pressable
                                            style={[styles.rightContainer]}
                                            onPress={() =>
                                                setIsSelected((prev) => !prev)
                                            }
                                        >
                                            <View
                                                style={[
                                                    styles.agreeConditionsContainer,
                                                ]}
                                            >
                                                {isSelected ? (
                                                    <ChevronUp
                                                        style={{
                                                            marginTop:
                                                                SPACE._2xs,
                                                        }}
                                                    />
                                                    
                                                ) : (
                                                    <ChevronDown
                                                        style={{
                                                            marginTop:
                                                                SPACE._2xs,
                                                        }}
                                                    />
                                                    
                                                )}
                                            </View>
                                        </Pressable>
                                    </View>
                                </View>
                                {isSelected && (
                                    <AppLabel
                                        text={
                                            STRINGS.addCreditCard.checkbox_text
                                        }
                                        textType={TEXT_TYPE.NORMAL}
                                        style={{
                                            fontSize: FONT_SIZE.xs,
                                            paddingLeft: SPACE._3xl,
                                            paddingRight: SPACE._2xl,
                                        }}
                                        numberOfLines={0}
                                    />
                                )}
                            </View>
                            <AppFormSubmit
                                text={STRINGS.addCreditCard.add_btn}
                                buttonType={BUTTON_TYPES.NORMAL}
                                textType={TEXT_TYPE.SEMI_BOLD}
                                buttonStyle={styles.btnContainer}
                                shouldShowProgressBar={shouldShowProgressBar}
                            />
                        </AppForm>
                    </View>
                </View>
            </>
        )
    }

    return (
        <GenericModal visibility={showModal} hideSelf={onModalClose}>
            <KeyboardAvoidingView
                behavior={Platform.OS === 'ios' ? 'padding' : undefined}
                keyboardVerticalOffset={Platform.OS === 'ios' ? 40 : 0}
                style={styles.flex}
            >
                <ScrollView
                    style={[styles.flex]}
                    keyboardShouldPersistTaps={'handled'}
                    contentContainerStyle={styles.scrollViewContent}
                    showsVerticalScrollIndicator={false}
                >
                    {addCardForm()}
                </ScrollView>
            </KeyboardAvoidingView>
        </GenericModal>
    )
}
export default AddCreditCardView
const styles = StyleSheet.create({
    flex: {
        flex: 1,
    },
    appFormContainer: { marginTop: SPACE._2xl },
    container: {
        flex: 1,
        backgroundColor: COLORS.white,
    },
    textFieldStyle: {
        borderWidth: 1,
    },
    nextField: {
        marginTop: SPACE.lg,
    },
    btnContainer: { marginTop: SPACE.lg, borderRadius: 6 },
    rootContainer: {
        flex: 1,
        paddingVertical: SPACE._3xl,
        paddingHorizontal: SPACE._2xl,
    },
    radioOffIcon: {
        height: 16,
        width: 16,
        backgroundColor: COLORS.white,
        borderRadius: 4,
        borderWidth: 1,
        borderColor: COLORS.theme?.interface[300],
    },
    scrollViewContent: {
        flexGrow: 1,
        flexDirection: 'column',
    },
    crossContainer: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
    },
    creditCardLabel: {
        fontSize: FONT_SIZE.lg,
    },
    checkboxContainer: {
        flexDirection: 'row',
        marginTop: SPACE.xl,
    },
    appLabel: {
        fontSize: FONT_SIZE._2xs,
        marginTop: SPACE.lg,
    },
    flexContainer: {
        flex: 1,
        flexDirection: 'row',
        justifyContent: 'space-between',
    },
    dateContainer: {
        flexDirection: 'column',
        flex: 0.7,
    },
    dateFieldContainer: {
        marginTop: SPACE.xs,
        flex: 1,
        flexDirection: 'row',
    },
    year: {
        flex: 0.5,
        marginHorizontal: SPACE.xs,
    },
    month: { flex: 0.55 },
    termsConditions: {
        flex: 1,
        marginStart: SPACE.md,
        marginTop: 2,
        alignItems: 'flex-end',
    },
    agreeConditionsContainer: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
    },
    leftContainer: {
        marginTop: SPACE.xs,
        flexDirection: 'row',
        paddingVertical: SPACE._2xs,
        alignItems: 'center',
        alignContent: 'center',
    },
    rightContainer: {
        flex: 1,
        alignItems: 'center',
        justifyContent: 'center',
        alignSelf: 'flex-end',
        paddingHorizontal: SPACE._2xs,
    },
})
