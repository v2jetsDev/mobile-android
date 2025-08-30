import { COLORS, FONT_SIZE, SPACE, STRINGS } from 'config'
import { FormikValues } from 'formik'
import React, { FC } from 'react'
import {
    KeyboardAvoidingView,
    Platform,
    Pressable,
    StyleSheet,
    View,
} from 'react-native'
import { ScrollView } from 'react-native-gesture-handler'
import { BUTTON_TYPES } from 'ui/components/molecules/app_button/AppButton'
import AppForm from 'ui/components/molecules/app_form/AppForm'
import { AppFormSubmit } from 'ui/components/molecules/app_form/AppFormSubmit'
import * as Yup from 'yup'
import { AppLabel, TEXT_TYPE } from 'ui/components/atoms/app_label/AppLabel'
import { GenericModal } from 'ui/components/templates/modal/GenericModal'
// import Cross from 'assets/images/cross.svg'
import Cross from 'ui/components/svgassets/Cross'
import AppFormField from 'ui/components/molecules/app_form/AppFormField'
import { EAdditionDetails } from 'models/enums/EAdditionalDetails'

type Props = {
    addNotes: (message: string) => void
    showModal: boolean
    onModalClose: () => void
    additionalDetails?: EAdditionDetails
    shouldShowProgressBar: boolean
    initialValue: string
}

const validationSchema = Yup.object().shape({
    message: Yup.string().required(STRINGS.additionalDetails.message),
})

export const AdditionalDetailsView: FC<Props> = ({
    showModal,
    onModalClose,
    additionalDetails,
    addNotes,
    shouldShowProgressBar,
    initialValue: _initialValue,
}) => {
    const onSubmit = (_value: FormikValues) => {
        addNotes(_value.message)
    }

    let initialValues: FormikValues = {
        message: _initialValue,
    }

    return (
        <GenericModal visibility={showModal} hideSelf={onModalClose}>
            <KeyboardAvoidingView
                behavior={Platform.OS === 'ios' ? 'padding' : undefined}
                keyboardVerticalOffset={Platform.OS === 'ios' ? 40 : 0}
                style={styles.keyboardAvoidingView}
            >
                <View style={styles.rootContainer}>
                    <View style={styles.crossContainer}>
                        <AppLabel
                            style={styles.appLabel}
                            text={
                                additionalDetails ===
                                EAdditionDetails.ADDITIONAL_INSTRUCTION
                                    ? STRINGS.additionalDetails
                                          .addition_instruction
                                    : STRINGS.additionalDetails.ground_transport
                            }
                            textType={TEXT_TYPE.BOLD}
                        />
                        <Pressable style={styles.cross} onPress={onModalClose}>
                            <Cross width={22} height={22} fill={COLORS.black} />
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
                                    fieldTestID="message"
                                    validationLabelTestID={
                                        'messageValidationLabel'
                                    }
                                    name="message"
                                    fieldInputProps={{
                                        multiline: true,
                                        numberOfLines: 8,
                                        keyboardType: 'default',
                                        returnKeyType: 'next',
                                        placeholder:
                                            additionalDetails ===
                                            EAdditionDetails.ADDITIONAL_INSTRUCTION
                                                ? STRINGS.additionalDetails
                                                      .instructions_placeholder
                                                : STRINGS.additionalDetails
                                                      .ground_transport_placeholder,
                                        autoCapitalize: 'none',
                                        placeholderTextColor:
                                            COLORS.theme?.placeholderColor,
                                        style: {
                                            color: COLORS.theme?.interface[
                                                '900'
                                            ],
                                            textAlignVertical: 'top',
                                            paddingTop: SPACE._2md,
                                        },
                                        viewStyle: [
                                            styles.textFieldStyle,
                                            { height: 170 },
                                        ],
                                    }}
                                />
                                <AppFormSubmit
                                    text={STRINGS.additionalDetails.btn_text}
                                    buttonType={BUTTON_TYPES.NORMAL}
                                    textType={TEXT_TYPE.SEMI_BOLD}
                                    textStyle={{
                                        color: COLORS.theme?.primaryBackground,
                                    }}
                                    buttonStyle={styles.btnContainer}
                                    shouldShowProgressBar={
                                        shouldShowProgressBar
                                    }
                                />
                            </AppForm>
                        </View>
                    </ScrollView>
                </View>
            </KeyboardAvoidingView>
        </GenericModal>
    )
}

const styles = StyleSheet.create({
    scrollView: {
        flex: 1,
    },
    appLabel: {
        fontSize: FONT_SIZE.base,
    },
    cross: {
        paddingVertical: SPACE._2xs,
        paddingLeft: SPACE._2xs,
    },
    container: {
        flex: 1,
        backgroundColor: COLORS.white,
    },
    rootContainer: {
        flex: 1,
        paddingVertical: SPACE._3xl,
        paddingHorizontal: SPACE._2xl,
    },
    appFormContainer: { marginTop: SPACE.lg },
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
    },
    nextField: {
        marginTop: SPACE.lg,
        fontSize: FONT_SIZE._2xs,
    },
    btnContainer: { marginVertical: SPACE.lg, borderRadius: 6 },
    register: {
        color: COLORS.theme?.primaryShade[700],
    },
    createAccAndForgotPassContainer: {
        flexDirection: 'row',
        justifyContent: 'space-between',
    },
    forgotPasswordLabel: {
        color: COLORS.theme?.primaryColor,
        fontSize: FONT_SIZE._2xs,
    },
    createAccountLabel: {
        color: COLORS.theme?.primaryColor,
        fontSize: FONT_SIZE._2xs,
    },
    crossContainer: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
    },
    signInLabel: {
        fontSize: FONT_SIZE._2xl,
    },
})
