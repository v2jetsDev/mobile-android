import { COLORS, FONT_SIZE, SPACE, STRINGS } from 'config'
import React, { FC, useCallback, useEffect, useState } from 'react'
import Screen from 'ui/components/atoms/Screen'
import { CardView } from 'ui/components/atoms/CardView'
import {
    KeyboardAvoidingView,
    Platform,
    Pressable,
    ScrollView,
    StyleSheet,
    View,
} from 'react-native'
import AppForm from 'ui/components/molecules/app_form/AppForm'
import AppFormField from 'ui/components/molecules/app_form/AppFormField'
import * as Yup from 'yup'
import AppFormSubmit from 'ui/components/molecules/app_form/AppFormSubmit'
import {
    AppButton,
    BUTTON_TYPES,
} from 'ui/components/molecules/app_button/AppButton'
import { AppLabel, TEXT_TYPE } from 'ui/components/atoms/app_label/AppLabel'
import MultiSelectList from 'ui/components/organisms/multi_select_list/MultiSelectList'
import Checked from 'ui/components/svgassets/CheckedButton'
import UnChecked from '../../../../components/svgassets/UnChecked'
import { FormikValues } from 'formik'
import { GetTripsRequestModel } from 'models/api_requests/GetTripsRequestModel'
import { TicketDetail } from 'models/api_responses/GetTripsResponseModel'

type Props = {
    onFetchLegs: (values: GetTripsRequestModel) => void
    onSubscribe: (selectedIds: (string | undefined)[]) => void
    shouldShowProgressBar: boolean
    legs: TicketDetail[]
    showLegs: boolean
}
let initialValues = {
    tripNumber: '',
    lastName: '',
}
let validationSchema = Yup.object().shape({
    tripNumber: Yup.string().required(),
    lastName: Yup.string().required(),
})
const AddExistingTripView: FC<Props> = ({
    onFetchLegs,
    shouldShowProgressBar,
    legs,
    showLegs,
    onSubscribe,
}) => {
    const [selectAll, setSelectAll] = useState(false)
    const [selectedIds, setSelectedIds] = useState<(string | undefined)[]>()
    const onSelectionChange = useCallback((_selectedIds: string[]) => {
        setSelectedIds(_selectedIds)
    }, [])
    const onSubmit = (values: FormikValues) => {
        onFetchLegs({
            bookingId: values.tripNumber,
            clientName: values.lastName,
        })
    }
    useEffect(() => {
        if (selectAll) {
            legs.map((item) => {
                item.isSelected = true
            })
            let _selectedIds = legs.map((item) => item.id?.toString())
            setSelectedIds(_selectedIds)
        } else {
            legs.map((item) => {
                item.isSelected = false
            })
            setSelectedIds([])
        }
    }, [legs, selectAll])
    const renderTripItem = useCallback((isSelected, item, index) => {
        return (
            <>
                <View
                    style={[
                        styles.viewStyle,
                        index % 2 === 0 && {
                            backgroundColor: COLORS.theme?.interface[50],
                        },
                    ]}
                >
                    <View style={[styles.flexContainer]}>
                        <AppLabel
                            text={
                                item.originCode + ' -> ' + item.destinationCode
                            }
                            style={styles.listItemsStyle}
                        />
                        <View style={[styles.iconContainer]}>
                            <AppLabel text={`Leg ${index + 1}`} />
                            <View style={{ marginHorizontal: SPACE.md }}>
                                {item.isSelected ? (
                                    <Checked
                                        width={18}
                                        height={18}
                                        stroke={COLORS.white}
                                    />
                                    
                                ) : (
                                    <UnChecked width={18} height={18} />
                                )}
                            </View>
                        </View>
                    </View>
                </View>
            </>
        )
    }, [])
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
                        {showLegs ? (
                            <>
                                <View style={styles.listTopContainer}>
                                    <AppLabel
                                        text={
                                            STRINGS.AddExistingTrip.select_legs
                                        }
                                        textType={TEXT_TYPE.SEMI_BOLD}
                                    />
                                    <View style={styles.listTopRightContainer}>
                                        <AppLabel
                                            text={
                                                STRINGS.AddExistingTrip
                                                    .select_all
                                            }
                                        />
                                        <Pressable
                                            style={{
                                                marginHorizontal: SPACE.lg,
                                            }}
                                            onPress={() => {
                                                setSelectAll((prev) => !prev)
                                            }}
                                        >
                                            {selectAll ? (
                                                <Checked
                                                    width={18}
                                                    height={18}
                                                    stroke={COLORS.white}
                                                />
                                            ) : (
                                                <UnChecked
                                                    width={18}
                                                    height={18}
                                                />
                                            )}
                                        </Pressable>
                                    </View>
                                </View>
                                <MultiSelectList
                                    selectedIds={selectedIds}
                                    onSelectionChange={onSelectionChange}
                                    itemView={renderTripItem}
                                    showsVerticalScrollIndicator={false}
                                    data={legs}
                                    selectedItemsCallBack={(_item) => {
                                        legs.filter((item, index) => {
                                            if (item.id === _item.id) {
                                                item.isSelected =
                                                    !item.isSelected
                                                legs.splice(index, 1, item)
                                            }
                                        })
                                    }}
                                    ItemSeparatorComponent={() => (
                                        <View style={styles.itemSeparator} />
                                    )}
                                    style={
                                        legs?.length
                                            ? [styles.multiListStyle]
                                            : [
                                                  styles.multiListStyle,
                                                  {
                                                      borderWidth: 0,
                                                  },
                                              ]
                                    }
                                    contentContainerStyle={{ flexGrow: 1 }}
                                />
                                <AppButton
                                    text={STRINGS.AddExistingTrip.subscribe}
                                    buttonType={BUTTON_TYPES.NORMAL}
                                    textType={TEXT_TYPE.SEMI_BOLD}
                                    textDisableStyle={{
                                        textTransform: 'uppercase',
                                    }}
                                    shouldShowProgressBar={
                                        shouldShowProgressBar
                                    }
                                    buttonStyle={styles.buttonStyle}
                                    onPress={() => onSubscribe(selectedIds!)}
                                />
                            </>
                        ) : (
                            <>
                                <AppLabel
                                    text={STRINGS.AddExistingTrip.description}
                                    numberOfLines={0}
                                    style={styles.topDesc}
                                    textType={TEXT_TYPE.BOLD}
                                />
                                <AppForm
                                    initialValues={initialValues}
                                    onSubmit={onSubmit}
                                    validationSchema={validationSchema}
                                >
                                    <AppFormField
                                        fieldTestID="tripNumber"
                                        validationLabelTestID={
                                            'tripNumberValidationLabel'
                                        }
                                        name="tripNumber"
                                        labelProps={{
                                            text: STRINGS.AddExistingTrip
                                                .trip_no,
                                        }}
                                        fieldInputProps={{
                                            returnKeyType: 'next',
                                            keyboardType: 'number-pad',
                                            placeholder:
                                                STRINGS.AddExistingTrip
                                                    .enter_trip_no,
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
                                        fieldTestID="lastName"
                                        validationLabelTestID={
                                            'lastNameValidationLabel'
                                        }
                                        name="lastName"
                                        labelProps={{
                                            text: STRINGS.AddExistingTrip
                                                .last_name,
                                            style: { marginTop: SPACE.lg },
                                        }}
                                        fieldInputProps={{
                                            returnKeyType: 'next',
                                            placeholder:
                                                STRINGS.AddExistingTrip
                                                    .enter_last_name,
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
                                    />
                                    <AppFormSubmit
                                        text={STRINGS.AddExistingTrip.submit}
                                        buttonType={BUTTON_TYPES.NORMAL}
                                        textType={TEXT_TYPE.SEMI_BOLD}
                                        textStyle={[
                                            {
                                                color: COLORS.theme
                                                    ?.primaryBackground,
                                                fontSize: FONT_SIZE.sm,
                                            },
                                        ]}
                                        buttonStyle={styles.buttonContainer}
                                        shouldShowProgressBar={
                                            shouldShowProgressBar
                                        }
                                    />
                                </AppForm>
                            </>
                        )}
                    </CardView>
                </ScrollView>
            </Screen>
        </KeyboardAvoidingView>
    )
}
export default AddExistingTripView
const styles = StyleSheet.create({
    viewStyle: {
        paddingStart: SPACE.lg,
    },
    flexContainer: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        flex: 1,
    },
    scrollView: {
        flex: 1,
    },
    listItemsStyle: {
        paddingLeft: SPACE._2xs,
        paddingVertical: SPACE.md,
        flex: 1,
    },
    listTopContainer: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        flex: 1,
        marginTop: SPACE.xs,
    },
    listTopRightContainer: {
        flexDirection: 'row',
        justifyContent: 'space-evenly',
        alignItems: 'center',
    },
    iconContainer: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    buttonStyle: {
        marginVertical: SPACE.lg,
        borderRadius: 6,
        backgroundColor: COLORS.theme?.primaryColor,
    },
    textStyle: {
        fontSize: FONT_SIZE._2xs,
    },
    multiListStyle: {
        borderColor: COLORS.theme?.interface['200'],
        marginTop: SPACE.lg,
        borderWidth: 1,
        overflow: 'hidden',
        borderRadius: 10,
    },
    container: {
        flex: 1,
        backgroundColor: COLORS.theme?.interface['100'],
    },
    cardView: {
        paddingHorizontal: SPACE.lg,
        paddingVertical: SPACE.lg,
    },
    itemSeparator: {
        borderColor: COLORS.theme?.interface['200'],
        borderBottomWidth: 0.7,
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
    topDesc: {
        marginBottom: SPACE._2md,
        fontSize: FONT_SIZE._3xs,
    },
})
