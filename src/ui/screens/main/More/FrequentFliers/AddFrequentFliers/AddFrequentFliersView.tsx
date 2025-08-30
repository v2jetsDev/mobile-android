import React, { FC, useEffect, useState } from 'react'
import {
    ActivityIndicator,
    Keyboard,
    KeyboardAvoidingView,
    Platform,
    Pressable,
    ScrollView,
    StyleSheet,
    View,
    Image
} from 'react-native'
import DateTimePicker, { Event } from '@react-native-community/datetimepicker'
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
import DownArrow from 'assets/images/ic_down_arrow.svg'
import { AppFormDropDown } from 'ui/components/molecules/app_form/AppFormDropDown'
import EIntBoolean from 'models/enums/EIntBoolean'
import { DropDownItem } from 'models/DropDownItem'
// import Document from 'assets/images/document.svg'
import Document from 'ui/components/svgassets/Document'
import { useImageUpload } from 'hooks/useImageUpload'
import { formatDate } from 'utils/Util'
import Screen from 'ui/components/atoms/Screen'
import useDocumentPicker from 'hooks/useDocumentPicker'
import { DocumentPickerResponse } from 'react-native-document-picker'
import SelectedFilesController from 'ui/screens/main/selected_files/SelectedFilesController'
import _ from 'lodash'
import AppBottomSheet from 'ui/components/organisms/bottom_sheet/BottomSheet'
import BottomSheetItem from 'models/BottomSheetItem'
import { Asset } from 'react-native-image-picker'
import MyImagePickerResponse from 'models/api_responses/MyImagePickerResponse'
import { Flier } from 'models/api_responses/GetFliersResponseModel'
import { AppFormPhoneInput } from 'ui/components/molecules/app_form/AppFormPhoneInput'
import dayjs from 'dayjs'

type Props = {
    onAddFlyer: (values: Flier, documents: DocumentPicker[]) => void
    onModalClose: () => void
    showModal: boolean
    shouldShowProgressBar: boolean
    renderInModal?: boolean
    onModifyFlyer?: Flier
    imageUploadOptions: BottomSheetItem[]
}

export type DocumentPicker =
    | (Asset | DocumentPickerResponse) & MyImagePickerResponse

const validationSchema = Yup.object().shape({
    firstName: Yup.string()
        .required(STRINGS.AddFrequentFlier.first_name_validation)
        .matches(/^[aA-zZ\s]+$/, STRINGS.addCreditCard.name_valid),
    middleName: Yup.string()
        .optional()
        .matches(/^[aA-zZ\s]+$/, STRINGS.addCreditCard.name_valid),
    lastName: Yup.string()
        .required(STRINGS.AddFrequentFlier.last_name_validation)
        .matches(/^[aA-zZ\s]+$/, STRINGS.addCreditCard.name_valid),
    weight: Yup.string()
        .optional()
        .min(1, STRINGS.AddFrequentFlier.weight_min)
        .max(4, STRINGS.AddFrequentFlier.weight_max),
    email: Yup.string()
        .email(STRINGS.AddFrequentFlier.enter_valid_email_validation)
        .optional(),
    streetAddress1: Yup.string()
        .optional()
        .max(255, STRINGS.updateProfile.address_max),
    streetAddress2: Yup.string()
        .optional()
        .max(255, STRINGS.updateProfile.address_max),
    city: Yup.string().optional().max(100, STRINGS.updateProfile.city_max),
    state: Yup.string().optional().max(100, STRINGS.updateProfile.state_max),
    zipCode: Yup.string().optional().max(10, STRINGS.updateProfile.zipcode_max),
})
const currentDate = new Date()
const maxDate = dayjs(currentDate).subtract(1, 'day').toDate()
const AddFrequentFliersView: FC<Props> = ({
    onModalClose,
    showModal,
    onAddFlyer,
    shouldShowProgressBar,
    renderInModal,
    onModifyFlyer,
    imageUploadOptions,
}) => {
    const { openCamera, fileName, setFileName, openGallery } = useImageUpload()
    const { pickMultipleDocuments, result } = useDocumentPicker()

    const [isVisible, setIsVisible] = useState(false)
    const [showDatePicker, setShowDatePicker] = useState<boolean>(false)
    const [dateOfBirth, setDateOfBirth] = useState<any>(
        onModifyFlyer?.dateOfBirth ?? ''
    )
    const [datePickerDate, setDatePicketDate] = useState<Date>(maxDate)
    const [selectedFiles, setSelectedFiles] = useState<DocumentPicker[]>(
        [
            ...((onModifyFlyer?.documents?.length ?? 0) > 0
                ? onModifyFlyer?.documents!
                : []),
        ] ?? []
    )
    const [shouldShowSelectedFiles, setShouldShowSelectedFiles] =
        useState<boolean>(false)

    const genderList: DropDownItem[] = [
        { value: 'Male', text: 'Male' },
        { value: 'Female', text: 'Female' },
    ]

    useEffect(() => {
        if ((result?.data?.length ?? 0) > 0) {
            setSelectedFiles((prev) => {
                if (
                    prev.length > 0 &&
                    prev?.findIndex((item) => item.name === result?.name) !== -1
                ) {
                    prev.splice(
                        prev?.findIndex((item) => item.name === result?.name),
                        1
                    )
                }
                return [...prev!, result!]
            })
        }
    }, [result])
    useEffect(() => {
        if ((Object.values(fileName ?? {})?.length ?? 0) > 0) {
            setSelectedFiles((prev) => {
                if (
                    prev.length > 0 &&
                    prev?.findIndex((item) => item.name === fileName?.name) !==
                        -1
                ) {
                    prev.splice(
                        prev?.findIndex((item) => item.name === fileName?.name),
                        1
                    )
                }

                return [...prev!, fileName!]
            })
        }
    }, [fileName])

    const pickImage = async (item: BottomSheetItem) => {
        if (item.title === 'Open Camera') {
            await openCamera()
        } else if (item.title === 'Select From Camera Roll') {
            await openGallery(true)
        } else {
            await pickMultipleDocuments(() => {
                setIsVisible(false)
            })
        }
        setIsVisible(false)
    }
    let initialValues: FormikValues = {
        firstName: onModifyFlyer?.firstName ?? '',
        middleName: onModifyFlyer?.middleName ?? '',
        lastName: onModifyFlyer?.lastName ?? '',
        gender: onModifyFlyer?.gender ?? '',
        dateOfBirth: onModifyFlyer?.dateOfBirth ?? null,
        weight: onModifyFlyer?.weight ?? '',
        passportNumber: onModifyFlyer?.passportNumber ?? '',
        documents: '',
        email: onModifyFlyer?.email ?? '',
        mobileNumber: onModifyFlyer?.mobileNumber ?? '',
        streetAddress1: onModifyFlyer?.streetAddress1 ?? '',
        streetAddress2: onModifyFlyer?.streetAddress2 ?? '',
        city: onModifyFlyer?.city ?? '',
        state: onModifyFlyer?.state ?? '',
        zipCode: onModifyFlyer?.zipCode ?? '',
    }

    const onSubmit = (_values: FormikValues) => {
        onAddFlyer(
            {
                firstName: _values.firstName,
                middleName: _values.middleName,
                lastName: _values.lastName,
                gender: _values.gender.value,
                dateOfBirth: _values.dateOfBirth,
                weight: _values.weight,
                passportNumber: _values.passportNumber,
                documents: _values.documents,
                email: _values.email,
                mobileNumber:
                    _values.mobileNumber.length === 1 &&
                    _values.mobileNumber === '+'
                        ? ''
                        : _values.mobileNumber,
                streetAddress1: _values.streetAddress1,
                streetAddress2: _values.streetAddress2,
                city: _values.city,
                state: _values.state,
                zipCode: _values.zipCode,
            },
            selectedFiles
        )
    }

    const onChange = (event: Event, selectedDate: Date | undefined) => {
        setShowDatePicker(Platform.OS === 'ios')
        if (event?.type !== 'dismissed' && selectedDate) {
            setDatePicketDate(new Date(selectedDate))
            setDateOfBirth(formatDate(String(selectedDate), 'YYYY-MM-DD'))
        }
    }

    const onDeleteItem = (file: DocumentPicker) => {
        const isAsset = (props: unknown): props is Asset =>
            Object.prototype.hasOwnProperty.call(props, 'base64')
        let itemToDelete = selectedFiles?.find((item: DocumentPicker) => {
            if (isAsset(file) && isAsset(item)) {
                return (
                    (item as Asset).fileName === (file as Asset).fileName &&
                    (item as Asset).type === (file as Asset).type
                )
            } else {
                return (
                    (item as DocumentPickerResponse).name ===
                        (file as DocumentPickerResponse).name &&
                    (item as DocumentPickerResponse).type ===
                        (file as DocumentPickerResponse).type
                )
            }
        })
        if (itemToDelete) {
            selectedFiles?.splice(
                selectedFiles?.findIndex((_item: DocumentPicker) => {
                    if (isAsset(file) && isAsset(_item)) {
                        return (
                            (_item as Asset).fileName ===
                                (file as Asset).fileName &&
                            (_item as Asset).type === (file as Asset).type
                        )
                    } else {
                        return (
                            (_item as DocumentPickerResponse).name ===
                                (file as DocumentPickerResponse).name &&
                            (_item as DocumentPickerResponse).type ===
                                (file as DocumentPickerResponse).type
                        )
                    }
                }),
                1
            )

            setSelectedFiles(_.cloneDeep(selectedFiles))
        }
    }

    const getChildren = () => {
        console.log("GETCHILDREN")
        return (
            <>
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
                        <View
                            pointerEvents={isVisible ? 'none' : 'auto'}
                            style={
                                renderInModal
                                    ? styles.rootContainer
                                    : {
                                          paddingVertical: SPACE.lg,
                                          paddingHorizontal: SPACE._2xl,
                                          backgroundColor: COLORS.white,
                                      }
                            }
                        >
                            {renderInModal && (
                                <View style={styles.crossContainer}>
                                    <AppLabel
                                        style={styles.addFlyerLabel}
                                        text={
                                            onModifyFlyer?.id
                                                ? STRINGS.AddFrequentFlier
                                                      .edit_flyer
                                                : STRINGS.AddFrequentFlier.title
                                        }
                                        textType={TEXT_TYPE.BOLD}
                                    />
                                    <Pressable
                                        onPress={() => {
                                            setDateOfBirth('')
                                            setFileName({})
                                            onModalClose()
                                        }}
                                        style={styles.cross}
                                    >
                                        <Cross
                                            width={22}
                                            height={22}
                                            fill={COLORS.black}
                                        />
                                    </Pressable>
                                </View>
                            )}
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
                                                    text: STRINGS
                                                        .AddFrequentFlier
                                                        .first_name,
                                                }}
                                                fieldInputProps={{
                                                    returnKeyType: 'next',
                                                    placeholder:
                                                        STRINGS.AddFrequentFlier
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
                                                isFieldInHorizontalContainer={
                                                    true
                                                }
                                                isFieldMandatory={true}
                                            />
                                        </View>
                                        <View
                                            style={styles.middleNameContainer}
                                        >
                                            <AppFormField
                                                fieldTestID="middleName"
                                                validationLabelTestID={
                                                    'middleNameValidationLabel'
                                                }
                                                name="middleName"
                                                labelProps={{
                                                    text: STRINGS
                                                        .AddFrequentFlier
                                                        .middle_name,
                                                }}
                                                fieldInputProps={{
                                                    returnKeyType: 'next',
                                                    placeholder:
                                                        STRINGS.AddFrequentFlier
                                                            .enter_middle_name,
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
                                                isFieldInHorizontalContainer={
                                                    true
                                                }
                                            />
                                        </View>
                                    </View>
                                    <AppFormField
                                        fieldTestID="lastName"
                                        validationLabelTestID={
                                            'lastNameValidationLabel'
                                        }
                                        name="lastName"
                                        labelProps={{
                                            text: STRINGS.AddFrequentFlier
                                                .last_name,
                                            style: styles.nextField,
                                        }}
                                        fieldInputProps={{
                                            returnKeyType: 'next',
                                            placeholder:
                                                STRINGS.AddFrequentFlier
                                                    .enter_last_name,
                                            autoCapitalize: 'words',
                                            maxLength: 50,
                                            placeholderTextColor:
                                                COLORS.theme?.placeholderColor,
                                            style: styles.fieldStyle,
                                            viewStyle: [styles.textFieldStyle],
                                            onFocus: () => {
                                                setShowDatePicker(false)
                                            },
                                        }}
                                        isFieldMandatory={true}
                                    />
                                    <AppFormDropDown
                                        name="gender"
                                        validationLabelTestID={
                                            'genderValidationTestID'
                                        }
                                        labelProps={{
                                            text: STRINGS.AddFrequentFlier
                                                .gender_label_text,
                                            style: [styles.nextField],
                                        }}
                                        appDropDownProps={{
                                            shouldShowCustomIcon: true,
                                            title: STRINGS.AddFrequentFlier
                                                .gender_default_text,
                                            items: genderList,
                                            selectedItemCallback: () => {
                                                //setTitle(item.title);
                                            },
                                            dropDownIcon: () => (
                                                // <DownArrow
                                                //     width={12}
                                                //     height={12}
                                                //     fill={
                                                //         COLORS.theme?.interface[
                                                //             '500'
                                                //         ]
                                                //     }
                                                // />
                                                <Image source={require('assets/images/ic_down_arrow.png')} style={{width: 15, height: 15}} />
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
                                                    marginTop: SPACE._2xs,
                                                },
                                            ],
                                        }}
                                    />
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
                                                        .AddFrequentFlier.dob,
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
                                                        STRINGS.AddFrequentFlier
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
                                        <View style={{ flex: 1 }}>
                                            <AppFormField
                                                fieldTestID="weight"
                                                validationLabelTestID={
                                                    'estimatedWeightValidationLabel'
                                                }
                                                name="weight"
                                                labelProps={{
                                                    text: STRINGS
                                                        .AddFrequentFlier
                                                        .estimated_weight,
                                                    style: [styles.nextField],
                                                }}
                                                fieldInputProps={{
                                                    keyboardType: 'number-pad',
                                                    returnKeyType: 'next',
                                                    placeholder:
                                                        STRINGS.AddFrequentFlier
                                                            .weight_placeholder,
                                                    autoCapitalize: 'none',
                                                    placeholderTextColor:
                                                        COLORS.theme
                                                            ?.placeholderColor,
                                                    style: [
                                                        styles.fieldStyle,
                                                        {
                                                            marginLeft:
                                                                SPACE._2xs,
                                                        },
                                                    ],
                                                    viewStyle: [
                                                        styles.textFieldStyle,
                                                    ],
                                                    onFocus: () => {
                                                        setShowDatePicker(false)
                                                    },
                                                }}
                                                isFieldInHorizontalContainer={
                                                    true
                                                }
                                            />
                                        </View>
                                    </View>

                                    <AppFormField
                                        fieldTestID="passportNumber"
                                        validationLabelTestID={
                                            'passportNumberValidationLabel'
                                        }
                                        name="passportNumber"
                                        labelProps={{
                                            text: STRINGS.AddFrequentFlier
                                                .passport_number,
                                            style: [styles.nextField],
                                        }}
                                        fieldInputProps={{
                                            keyboardType: 'default',
                                            returnKeyType: 'next',
                                            placeholder:
                                                STRINGS.AddFrequentFlier
                                                    .enter_passport_no,
                                            autoCapitalize: 'none',
                                            placeholderTextColor:
                                                COLORS.theme?.placeholderColor,
                                            style: styles.fieldStyle,
                                            viewStyle: [styles.textFieldStyle],
                                            onFocus: () => {
                                                setShowDatePicker(false)
                                            },
                                        }}
                                        isFieldInHorizontalContainer={true}
                                    />
                                    <Pressable
                                        onPress={() => setIsVisible(true)}
                                    >
                                        <AppFormField
                                            fieldTestID="documents"
                                            validationLabelTestID={
                                                'passportPhotoValidationLabel'
                                            }
                                            name="documents"
                                            labelProps={{
                                                text: STRINGS.AddFrequentFlier
                                                    .documents,
                                                style: [styles.nextField],
                                            }}
                                            fieldInputProps={{
                                                value:
                                                    selectedFiles.length > 0
                                                        ? `${
                                                              selectedFiles.length
                                                          } ${
                                                              selectedFiles.length >
                                                              1
                                                                  ? 'items'
                                                                  : 'item'
                                                          } selected`
                                                        : '',
                                                returnKeyType: 'next',
                                                placeholder:
                                                    STRINGS.AddFrequentFlier
                                                        .passport_placeholder,
                                                autoCapitalize: 'none',
                                                pointerEvents: 'none',
                                                leftIcon: () => (
                                                     <Document
                                                         width={20}
                                                         height={20}
                                                     />                                                    
                                                ),
                                                rightIcon: () =>
                                                    fileName?.loading ||
                                                    result?.loading ? (
                                                        <ActivityIndicator
                                                            testID="initial-loader"
                                                            size="small"
                                                            color={
                                                                COLORS.theme
                                                                    ?.primaryColor
                                                            }
                                                            style={[
                                                                {
                                                                    backgroundColor:
                                                                        COLORS.transparent,
                                                                },
                                                            ]}
                                                        />
                                                    ) : null,
                                                placeholderTextColor:
                                                    COLORS.theme
                                                        ?.placeholderColor,
                                                style: [styles.fieldStyle],
                                                numberOfLines: 1,
                                                viewStyle: [
                                                    styles.textFieldStyle,
                                                ],
                                                onFocus: () =>
                                                    setShowDatePicker(false),
                                            }}
                                            isLocked={EIntBoolean.TRUE}
                                        />
                                    </Pressable>
                                    {selectedFiles &&
                                        selectedFiles.length !== 0 && (
                                            <Pressable
                                                style={[
                                                    styles.itemsSelectedContainer,
                                                ]}
                                                onPress={() =>
                                                    setShouldShowSelectedFiles(
                                                        true
                                                    )
                                                }
                                            >
                                                <AppLabel
                                                    text={'View All'}
                                                    style={[
                                                        styles.itemsSelectedText,
                                                    ]}
                                                    textType={
                                                        TEXT_TYPE.SEMI_BOLD
                                                    }
                                                />
                                            </Pressable>
                                        )}
                                    <AppFormField
                                        fieldTestID="email"
                                        validationLabelTestID={
                                            'emailAddressValidationLabel'
                                        }
                                        name="email"
                                        labelProps={{
                                            text: STRINGS.AddFrequentFlier
                                                .email_address,
                                            style: [styles.nextField],
                                        }}
                                        fieldInputProps={{
                                            textContentType: 'emailAddress',
                                            keyboardType: 'email-address',
                                            returnKeyType: 'next',
                                            placeholder:
                                                STRINGS.AddFrequentFlier
                                                    .enter_email_address,
                                            autoCapitalize: 'none',
                                            placeholderTextColor:
                                                COLORS.theme?.placeholderColor,
                                            style: styles.fieldStyle,
                                            viewStyle: [styles.textFieldStyle],
                                            onFocus: () => {
                                                setShowDatePicker(false)
                                            },
                                        }}
                                        isFieldInHorizontalContainer={true}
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

                                    <AppFormField
                                        fieldTestID="streetAddress1"
                                        validationLabelTestID={
                                            'streetAddress1ValidationLabel'
                                        }
                                        name="streetAddress1"
                                        labelProps={{
                                            text: STRINGS.updateProfile
                                                .street_address_1,
                                            style: [styles.nextField],
                                        }}
                                        fieldInputProps={{
                                            returnKeyType: 'next',
                                            placeholder:
                                                STRINGS.updateProfile
                                                    .address_placeholder_1,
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
                                    <AppFormField
                                        fieldTestID="streetAddress2"
                                        validationLabelTestID={
                                            'streetAddress2ValidationLabel'
                                        }
                                        name="streetAddress2"
                                        labelProps={{
                                            text: STRINGS.updateProfile
                                                .street_address_2,
                                            style: [styles.nextField],
                                        }}
                                        fieldInputProps={{
                                            returnKeyType: 'next',
                                            placeholder:
                                                STRINGS.updateProfile
                                                    .address_placeholder_2,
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
                                    <View
                                        style={{
                                            flexDirection: 'row',
                                        }}
                                    >
                                        <View
                                            style={{
                                                flex: 1,
                                                marginEnd: SPACE.lg,
                                            }}
                                        >
                                            <AppFormField
                                                fieldTestID="state"
                                                validationLabelTestID={
                                                    'stateValidationLabel'
                                                }
                                                name="state"
                                                labelProps={{
                                                    text: STRINGS.updateProfile
                                                        .state,
                                                    style: styles.nextField,
                                                }}
                                                isFieldInHorizontalContainer={
                                                    true
                                                }
                                                fieldInputProps={{
                                                    returnKeyType: 'next',
                                                    placeholder:
                                                        STRINGS.updateProfile
                                                            .state_placeholder,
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
                                                    text: STRINGS.updateProfile
                                                        .city,
                                                    style: [styles.nextField],
                                                }}
                                                fieldInputProps={{
                                                    returnKeyType: 'next',
                                                    placeholder:
                                                        STRINGS.updateProfile
                                                            .city_placeholder,
                                                    autoCapitalize: 'none',
                                                    placeholderTextColor:
                                                        COLORS.theme
                                                            ?.placeholderColor,
                                                    viewStyle: [
                                                        styles.textFieldStyle,
                                                    ],
                                                    style: {
                                                        color: COLORS.theme
                                                            ?.interface['900'],
                                                    },
                                                }}
                                                isFieldInHorizontalContainer={
                                                    true
                                                }
                                            />
                                        </View>
                                    </View>
                                    <AppFormField
                                        fieldTestID="zipCode"
                                        validationLabelTestID={
                                            'zipCodeValidationLabel'
                                        }
                                        name="zipCode"
                                        labelProps={{
                                            text: STRINGS.updateProfile.zipcode,
                                            style: [styles.nextField],
                                        }}
                                        fieldInputProps={{
                                            returnKeyType: 'next',
                                            keyboardType: 'number-pad',
                                            placeholder:
                                                STRINGS.updateProfile
                                                    .zipcode_placeholder,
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

                                    <AppFormSubmit
                                        text={
                                            renderInModal
                                                ? onModifyFlyer?.id
                                                    ? STRINGS.AddFrequentFlier
                                                          .update
                                                    : STRINGS.AddFrequentFlier
                                                          .add_btn
                                                : STRINGS.flightDetails
                                                      .add_passengers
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
                                        buttonStyle={styles.btnContainer}
                                        shouldShowProgressBar={
                                            shouldShowProgressBar
                                        }
                                    />
                                </AppForm>
                            </View>
                        </View>
                    </ScrollView>
                </KeyboardAvoidingView>
                <AppBottomSheet
                    isVisible={isVisible}
                    onItemClicked={(item) => {
                        pickImage(item)
                    }}
                    items={imageUploadOptions}
                    onClosed={() => setIsVisible(false)}
                    title={STRINGS.AddFrequentFlier.bottomSheetTitle}
                />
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
                <SelectedFilesController
                    showModal={shouldShowSelectedFiles}
                    onModalClose={() => setShouldShowSelectedFiles(false)}
                    selectedFiles={selectedFiles}
                    onDeleteItem={onDeleteItem}
                />
            </>
        )
    }
    const getView = () => {
        return renderInModal ? (
            <GenericModal visibility={showModal} hideSelf={onModalClose}>
                {getChildren()}
            </GenericModal>
        ) : (
            <KeyboardAvoidingView
                behavior={Platform.OS === 'ios' ? 'padding' : undefined}
                keyboardVerticalOffset={Platform.OS === 'ios' ? 40 : 0}
                style={[styles.keyboardAvoidingView]}
            >
                <Screen
                    style={{ flex: 1 }}
                    onPress={() => setShowDatePicker(false)}
                    bottomSafeAreaColor={COLORS.white}
                    contentViewBackgroundColor={COLORS.transparent}
                    topSafeAreaAndStatusBarColor={COLORS.transparent}
                    shouldAddBottomInset={false}
                >
                    {getChildren()}
                </Screen>
            </KeyboardAvoidingView>
        )
    }
    return getView()
}
export default AddFrequentFliersView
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
    btnContainer: { marginTop: SPACE.lg, borderRadius: 6, marginBottom: 60 },
    firstNameContainer: {
        flexDirection: 'row',
        justifyContent: 'space-evenly',
        flex: 1,
    },
    middleNameContainer: {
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
    addFlyerLabel: {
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
