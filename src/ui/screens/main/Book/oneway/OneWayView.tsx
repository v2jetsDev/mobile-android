import { COLORS, EVENT, FONT_SIZE, SPACE, STRINGS } from 'config'
import React, {
    FC,
    useCallback,
    useEffect,
    useLayoutEffect,
    useState,
} from 'react'
import { Pressable, StyleSheet, View } from 'react-native'
import { AppLabel, TEXT_TYPE } from 'ui/components/atoms/app_label/AppLabel'
import { LinkButton } from 'ui/components/atoms/link_button/LinkButton'
import Screen from 'ui/components/atoms/Screen'
import {
    AppButton,
    BUTTON_TYPES,
} from 'ui/components/molecules/app_button/AppButton'
import { FlatListWithPb } from 'ui/components/organisms/flat_list/FlatListWithPb'
import RequestQuoteComponent, {
    BookFlightListModel,
} from 'ui/screens/main/Book/RequestQuoteComponent'
//import Plus from 'assets/images/ic_add_leg.svg'
import Plus from 'ui/components/svgassets/IcAddLeg'
import { BOOK_FLIGHT_TYPE } from 'ui/components/BookingCustomField'
import useEffectWithSkipFirstTime from 'hooks/useEffectWithSkipFirstTime'
import _ from 'lodash'
import EventBus from 'react-native-event-bus'
import { Airport } from 'models/api_responses/SearchAirportsResponseModel'
import { AircraftType } from 'models/api_responses/GetAircraftTypeResponseModel'
import { StackNavigationProp } from '@react-navigation/stack'
import { HomeStackParamList } from 'routes/HomeStack'
import AppMultiSelectList from 'ui/components/organisms/app_multi_select/AppMultiSelect'
import { MultiSelect } from 'models/MultiSelect'
import ItemMultiSelect from 'ui/components/organisms/item_multi_select/ItemMultiSelect'
import { AppInputField } from 'ui/components/molecules/appinputfield/AppInputField'
//import Aeroplane from 'assets/images/ic_aeroplane.svg'
import Aeroplane from 'ui/components/svgassets/IcAeroplane'
import FlatListEmptyState from 'ui/components/organisms/flatlist_empty_state/FlatListEmptyState'
// import EmptyStateImage from 'assets/images/ic_notification_empty_state.svg'
import EmptyStateImage from 'ui/components/svgassets/IcNotificationEmptyState'
import { useIsFocused } from '@react-navigation/native'
// import AssociatesIcon from 'assets/images/manage_associates.svg'
import AssociatesIcon from 'ui/components/svgassets/ManageAssociates'
import ManageAssociates from 'ui/components/organisms/manage_associates/ManageAssociates'
import { SegmentedControl } from 'ui/components/molecules/segmented_control/SegmentedControl'

// import OneWay from 'assets/images/ic_oneway.svg'
import OneWay from 'ui/components/svgassets/IcOneway'
// import RoundTrip from 'assets/images/ic_roundtrip.svg'
import RoundTrip from 'ui/components/svgassets/IcRoundTrip'
// import MultiLeg from 'assets/images/ic_multileg.svg'
import MultiLeg from 'ui/components/svgassets/IcMultiLeg'


type props = {
    onPress: (
        bookingData: BookingData[],
        selectedAircraft: MultiSelect[],
        selectedassociates: MultiSelect[]
    ) => void
    preFilledData: BookingData[] | undefined
    bookingId: number | undefined
    aircraftClass?: AircraftType[] | undefined
    onBackPressed: () => void
    shouldShowBackButton: boolean
    aircraftTypes: AircraftType[] | undefined
    isLoading?: boolean
    errorMessage?: string
    isOpenFromHome?: boolean
    associatesList?: MultiSelect[]
    associateModify?: boolean
    selectedTripType: any
    setSelectedTripType: any
}

export type BookingData = {
    id?: number
    data: Data
}

type Data = {
    places: BookFlightListModel[]
    outbound: BookFlightListModel[]
    passengers: number
}

const initPlaces = [
    {
        id: 1,
        label: 'Where from?',
        value: '',
        placeHolder: 'Where from?',
        type: BOOK_FLIGHT_TYPE.SELECT_PLACE,
        airport: {} as Airport,
    },
    {
        id: 2,
        label: 'Where To?',
        value: '',
        placeHolder: 'Where to?',
        type: BOOK_FLIGHT_TYPE.SELECT_PLACE,
        airport: {} as Airport,
    },
]

const outBoundAndReturnDateInitial = [
    {
        id: 1,
        label: 'Select date and time',
        value: '',
        return_value: '',
        placeHolder: 'Select date and time',
        type: BOOK_FLIGHT_TYPE.SELECT_CALENDER,
    },
]

const legData: BookingData[] = [
    {
        id: 1,
        data: {
            places: _.cloneDeep(initPlaces),
            outbound: _.cloneDeep(outBoundAndReturnDateInitial),
            passengers: 5,
        },
    },
]

export type OneWayNavigation = StackNavigationProp<HomeStackParamList, 'Home'>

export type tripTypeModel = {
    label: string
    value: string
    icon: SvgProp
}

export const tripTypes: tripTypeModel[] = [
    {
        label: 'One-way',
        value: 'one-way',
        icon: (color: string) =>  <OneWay width={16} height={16} fill={color} />,
    },
    {
        label: 'Round Trip',
        value: 'round-trip',
        icon: (color: string) => (
             <RoundTrip width={16} height={16} fill={color} />
        ),
    },
    {
        label: 'Multi-Leg',
        value: 'multi-leg',
        icon: (color: string) => (
           <MultiLeg width={16} height={16} fill={color} />
        ),
    },
]

const OneWayView: FC<props> = ({
    onPress,
    preFilledData,
    bookingId,
    aircraftClass,
    onBackPressed,
    shouldShowBackButton,
    aircraftTypes,
    isLoading,
    isOpenFromHome,
    associatesList,
    associateModify,
    selectedTripType,
    setSelectedTripType,
}) => {
    const [data, setData] = useState<BookingData[]>(_.cloneDeep(legData))
    const [disableButton, setDisableButton] = useState(true)
    const [isMultiSelectVisible, setIsMultiSelectVisible] =
        useState<boolean>(false)
    const [isMultiSelectAssociates, setIsMultiSelectAssociates] =
        useState<boolean>(false)
    const [selectedIds, setSelectedIds] = useState<MultiSelect[]>([])
    const [selectedAircrafts, setSelectedAircrafts] = useState<
        MultiSelect[] | undefined
    >(undefined)
    const [associates, setAssociates] = useState<MultiSelect[]>()
    const onSelectionChange = useCallback((_selectedIds: MultiSelect[]) => {
        setSelectedIds(_selectedIds)
    }, [])

    const renderMultiSelectedItem = useCallback((item) => {
        return <ItemMultiSelect item={item} isSelected={item.isSelected} />
    }, [])
    const [selectedIndex, setSelectedIndex] = useState(-1)

    useEffectWithSkipFirstTime(() => {
        performValidationOnButton(data)
    }, [selectedAircrafts])
    useLayoutEffect(() => {
        setData(_.cloneDeep(legData))
        setSelectedAircrafts(undefined)
        setAssociates(undefined)
    }, [])

    const getFilteredAircrafts = useCallback(() => {
        return (selectedAircrafts ?? []).filter((_item) => _item.isSelected)
    }, [selectedAircrafts])

    const getFilteredAssociates = useCallback(() => {
        return (associates ?? []).filter((_item) => _item.isSelected)
    }, [associates])

    const performValidationOnButton = useCallback(
        (list: BookingData[]) => {
            for (let i = 0; i < list.length; i++) {
                if (
                    Number(list[i].data?.passengers) > 0 &&
                    list[i].data?.outbound?.filter(
                        (_item) =>
                            _item.value === '' ||
                            (selectedTripType === 1 &&
                                _item.return_value === '')
                    )?.length === 0 &&
                    list[i].data?.places?.filter((_item) => _item.value === '')
                        ?.length === 0 &&
                    getFilteredAircrafts().length > 0
                ) {
                    setDisableButton(false)
                } else {
                    setDisableButton(true)
                    break
                }
            }
        },
        [getFilteredAircrafts, selectedTripType]
    )

    const AddLegOnPress = useCallback(() => {
        setData((prev: BookingData[]) => {
            let prevCopy = _.cloneDeep(prev)

            let placesWithDestination = _.cloneDeep(initPlaces)

            placesWithDestination[0].value =
                prevCopy[prevCopy.length - 1].data.places[1].value
            placesWithDestination[0].airport =
                prevCopy[prevCopy.length - 1].data.places[1].airport ??
                ({} as Airport)

            let outboundDate = _.cloneDeep(outBoundAndReturnDateInitial)

            // outboundDate[0].value =
            //     prevCopy[prevCopy.length - 1].data.outbound[0].value

            let newList = [
                ...prevCopy,
                {
                    id: prevCopy[prevCopy.length - 1].id! + 1,
                    data: {
                        places: placesWithDestination,
                        outbound: outboundDate,
                        passengers:
                            prevCopy[prevCopy.length - 1].data.passengers,
                    },
                },
            ]
            performValidationOnButton(newList)
            return newList
        })
    }, [performValidationOnButton])

    const removeItemFromList = useCallback(
        (index: number) => {
            setData((prev) => {
                prev.splice(index, 1)

                performValidationOnButton([...prev])

                return [...prev]
            })
        },
        [performValidationOnButton]
    )

    const updateListData = useCallback(
        (
            index: number,
            places: BookFlightListModel[],
            outbound: BookFlightListModel[],
            passenger: number
        ) => {
            setSelectedIndex(index)
            setData((prev) => {
                let item = { ...prev[index] }
                item.data.places = places
                item.data.passengers = passenger
                item.data.outbound = outbound

                prev.splice(index, 1, item)

                performValidationOnButton(prev)

                return [...prev]
            })
        },
        [performValidationOnButton]
    )

    const resetBooking = useCallback(() => {
        setData(_.cloneDeep(legData))
        setSelectedAircrafts(undefined)
        setAssociates(undefined)
    }, [])

    useEffect(() => {
        EventBus.getInstance().addListener(
            EVENT.RESET_BOOKING_DATA,
            resetBooking
        )

        return () => EventBus.getInstance().removeListener(resetBooking)
    }, [resetBooking])

    const getAircraftTypes = () => {
        let selectedItems = (selectedAircrafts ?? []).filter(
            (_item) => _item.isSelected
        )
        if (selectedItems.length > 0) {
            return `${String(
                selectedItems
                    ?.map((a) => a.title)
                    .reduce((p, c, i: number) => {
                        return (
                            p +
                            (i === selectedItems?.length - 1 ? ' or ' : ', ') +
                            c
                        )
                    })
            )
                .substring(0, 40)
                .concat(
                    String(
                        selectedItems?.map((item) => item!.title).join(' or ')
                    ).length > 40
                        ? '...'
                        : ''
                )}`
        } else {
            return ''
        }
    }

    const getAssociates = () => {
        let selectedItems = (associates ?? []).filter(
            (_item) => _item.isSelected
        )
        if (selectedItems.length > 0) {
            return `${String(
                selectedItems
                    ?.map((a) => a.title)
                    .reduce((p, c, i: number) => {
                        return (
                            p +
                            (i === selectedItems?.length - 1 ? ' and ' : ', ') +
                            c
                        )
                    })
            )
                .substring(0, 40)
                .concat(
                    String(
                        selectedItems?.map((item) => item!.title).join(' and ')
                    ).length > 40
                        ? '...'
                        : ''
                )}`
        } else {
            return ''
        }
    }

    const getModalItems = useCallback(() => {
        let itemContainer: MultiSelect[] = []
        aircraftTypes?.map((_item) => {
            let item: MultiSelect = {
                id: _item.id ?? 0,
                title: _item.name ?? '',
                isSelected: false,
            }
            itemContainer.push(item)
        })
        setSelectedAircrafts(itemContainer)
    }, [aircraftTypes])

    const isFocused = useIsFocused()

    const updateAircraftTypes = useCallback(
        (items: AircraftType[]) => {
            let itemContainer: MultiSelect[] = []
            aircraftTypes?.map((_item) => {
                let itemToFind = items.find(
                    (singleAircraft) => singleAircraft.id === _item.id
                )
                let item: MultiSelect = {
                    id: _item.id ?? 0,
                    title: _item.name ?? '',
                    isSelected: itemToFind ? true : false,
                }
                itemContainer.push(item)
            })
            setSelectedAircrafts(itemContainer)
        },
        [aircraftTypes]
    )

    useEffect(() => {
        if (isFocused) {
            if (preFilledData) {
                setSelectedAircrafts(undefined)
                setAssociates(undefined)
                if (data[0]?.data.outbound[0].value && isOpenFromHome) {
                    const newData = {
                        id: preFilledData[0].id,
                        data: {
                            places: preFilledData[0]?.data.places,
                            outbound: data[0]?.data.outbound,
                            passengers: data[0]?.data.passengers,
                        },
                    }
                    setData([newData])
                } else {
                    setData(_.cloneDeep(preFilledData))
                }
                if (aircraftClass) {
                    updateAircraftTypes(aircraftClass)
                } else {
                    getModalItems()
                }
                if (associatesList) {
                    setAssociates(associatesList)
                }
            } else {
                getModalItems()
            }
        }
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [
        getModalItems,
        isFocused,
        aircraftTypes,
        preFilledData,
        aircraftClass,
        associatesList,
        updateAircraftTypes,
    ])
    return (
        <Screen
            style={{ flex: 1 }}
            shouldAddBottomInset={false}
            requiresExplicitPadding={false}
        >
            <FlatListWithPb
                bounces={false}
                data={data}
                contentContainerStyle={{
                    paddingTop: SPACE.lg,
                    paddingHorizontal: SPACE.lg,
                }}
                keyboardShouldPersistTaps={'handled'}
                showsVerticalScrollIndicator={false}
                keyExtractor={(item: BookingData) => item?.id?.toString() ?? ''}
                renderItem={({ item, index }) => {
                    return (
                        (index === 0 || selectedTripType === 2) && (
                            <RequestQuoteComponent
                                item={item}
                                crossCallback={() => {
                                    removeItemFromList(index)
                                }}
                                showCross={index !== 0}
                                showCalender={
                                    !bookingId &&
                                    index === 0 &&
                                    preFilledData !== undefined
                                }
                                onDataChange={(places, outbound, number) => {
                                    updateListData(
                                        index,
                                        places,
                                        outbound,
                                        number
                                    )
                                }}
                                index={index}
                                selectedIndex={selectedIndex}
                                selectedTripType={selectedTripType}
                            />
                        )
                    )
                }}
                ItemSeparatorComponent={() => (
                    <View style={{ marginTop: SPACE.lg }} />
                )}
                ListHeaderComponent={() => (
                    <>
                        <AppLabel
                            text="BOOK A FLIGHT"
                            textType={TEXT_TYPE.SEMI_BOLD}
                        />
                        <SegmentedControl
                            values={tripTypes}
                            selectedIndex={selectedTripType}
                            onChange={(value, index) => {
                                setSelectedTripType(index)
                            }}
                        />
                    </>
                )}
                ListFooterComponent={() => (
                    <>
                        {selectedTripType === 2 && (
                            <View style={styles.addLegContainer}>
                                <LinkButton
                                    onPress={AddLegOnPress}
                                    leftIcon={() => (                                        
                                        <Plus
                                             fill={COLORS.theme?.primaryColor}
                                             width={12}
                                             height={12}
                                         />
                                    )}
                                    viewStyle={styles.addLegViewStyle}
                                    text="Add Leg"
                                    textType={TEXT_TYPE.BOLD}
                                    textStyle={styles.addLegLabel}
                                />
                            </View>
                        )}
                        <Pressable
                            onPress={() => setIsMultiSelectVisible(true)}
                            style={[
                                styles.selectedAircraftContainer,
                                styles.nextFieldStyle,
                            ]}
                        >
                            <AppInputField
                                shouldDisable={true}
                                leftIcon={() => (
                                     <Aeroplane
                                         width={20}
                                         height={20}
                                         fill={
                                             (selectedAircrafts?.length ?? 0) > 0
                                                 ? COLORS.grey_normal
                                                 : COLORS.black
                                         }
                                     />
                                )}
                                pointerEvents="none"
                                placeholder={STRINGS.oneWay.preferred_aircraft}
                                placeholderTextColor={
                                    COLORS.theme?.interface['600']
                                }
                                value={
                                    (selectedAircrafts?.length ?? 0) > 0
                                        ? getAircraftTypes()
                                        : undefined
                                }
                            />
                        </Pressable>
                        {(associatesList?.length ?? 0) > 0 && (
                            <Pressable
                                onPress={() => setIsMultiSelectAssociates(true)}
                                style={[
                                    styles.selectedAircraftContainer,
                                    styles.nextFieldStyle,
                                ]}
                            >
                                <AppInputField
                                    shouldDisable={true}
                                    leftIcon={() => (
                                        <AssociatesIcon
                                            width={20}
                                            height={20}
                                            fill={COLORS.grey_normal}
                                        />
                                    )}
                                    pointerEvents="none"
                                    placeholder={
                                        STRINGS.oneWay.select_associates
                                    }
                                    placeholderTextColor={
                                        COLORS.theme?.interface['600']
                                    }
                                    value={
                                        (associates?.length ?? 0) > 0
                                            ? getAssociates()
                                            : undefined
                                    }
                                />
                            </Pressable>
                        )}
                        <AppButton
                            text={STRINGS.signUp.continue}
                            buttonType={BUTTON_TYPES.NORMAL}
                            isDisable={disableButton}
                            buttonDisableStyle={[styles.buttonDisableContainer]}
                            textType={TEXT_TYPE.SEMI_BOLD}
                            textDisableStyle={{ textTransform: 'uppercase' }}
                            textStyle={[styles.continueButtonText]}
                            buttonStyle={styles.continueButtonContainer}
                            onPress={() =>
                                onPress?.(
                                    data,
                                    getFilteredAircrafts(),
                                    getFilteredAssociates()
                                )
                            }
                        />

                        {bookingId && shouldShowBackButton && (
                            <Pressable onPress={onBackPressed}>
                                <AppLabel
                                    text={'GO BACK'}
                                    style={[styles.underlinedText]}
                                    textType={TEXT_TYPE.SEMI_BOLD}
                                />
                            </Pressable>
                        )}
                    </>
                )}
            />
            <AppMultiSelectList
                isVisible={isMultiSelectVisible}
                closeModal={() => setIsMultiSelectVisible(false)}
                selectedItems={selectedIds}
                onSelectionChange={onSelectionChange}
                itemView={renderMultiSelectedItem}
                showsVerticalScrollIndicator={false}
                data={selectedAircrafts}
                noRecordFoundImage={
                    <FlatListEmptyState
                        title={STRINGS.emptyStates.searchAirports_title}
                        image={() => (
                            <EmptyStateImage width={180} height={78} />
                        )}
                    />
                }
                shouldShowProgressBar={isLoading}
                retryCallback={() => {}}
                selectedItemsCallBack={(_item) => {
                    selectedAircrafts?.filter((item, index) => {
                        if (item.id === _item.id) {
                            item.isSelected = !item.isSelected
                            selectedAircrafts.splice(index, 1, item)
                        }
                    })
                    setSelectedAircrafts(selectedAircrafts)
                }}
                ItemSeparatorComponent={() => (
                    <View style={styles.itemSeparator} />
                )}
                style={[styles.multiListStyle]}
            />
            {isMultiSelectAssociates && (
                <ManageAssociates
                    isMultiSelectAssociates={isMultiSelectAssociates}
                    setIsMultiSelectAssociates={setIsMultiSelectAssociates}
                    setAssociates={setAssociates}
                    associates={associatesList}
                    isModify={associateModify}
                    bookingId={bookingId}
                />
            )}
        </Screen>
    )
}

export default OneWayView

const styles = StyleSheet.create({
    container: {
        flex: 1,
    },
    listContainer: {
        borderWidth: 0.5,
        borderTopLeftRadius: 6,
        borderTopRightRadius: 6,
        borderColor: COLORS.theme?.interface['200'],
        overflow: 'hidden',
    },
    nextFieldStyle: { marginTop: SPACE.md },
    continueButtonText: {
        fontSize: FONT_SIZE.sm,
        color: COLORS.theme?.primaryBackground,
        textTransform: 'uppercase',
    },
    buttonDisableContainer: {
        marginVertical: SPACE.lg,
        borderRadius: 6,
        backgroundColor: COLORS.theme?.interface['200'],
    },
    continueButtonContainer: {
        marginVertical: SPACE.lg,
        borderRadius: 6,
        backgroundColor: COLORS.theme?.primaryColor,
    },
    addLegContainer: {
        justifyContent: 'flex-start',
        flexDirection: 'row',
    },
    addLegViewStyle: {
        marginTop: SPACE.md,
        marginRight: SPACE.md,
    },
    addLegLabel: {
        fontSize: FONT_SIZE._2xs,
        color: COLORS.theme?.primaryColor,
        paddingLeft: SPACE._2xs,
    },
    underlinedText: {
        textDecorationLine: 'underline',
        color: COLORS.black,
        lineHeight: 19,
        paddingBottom: SPACE.lg,
    },
    labelStyle: {
        marginTop: SPACE.md,
    },
    multiSelectTitle: { alignSelf: 'center', fontSize: FONT_SIZE.lg },
    itemSeparator: {
        backgroundColor: COLORS.theme?.interface['200'],
        height: 1,
    },
    multiListStyle: {
        marginHorizontal: SPACE._2xl,
        marginTop: SPACE.lg,
    },
    selectedAircraftContainer: {
        flex: 1,
        backgroundColor: COLORS.theme?.primaryBackground,
        borderColor: COLORS.theme?.interface['100'],
        borderWidth: 0.5,
        borderRadius: 6,
        height: 46,
        width: '100%',
    },
})
