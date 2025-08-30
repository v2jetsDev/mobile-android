import {
    ActivityIndicator,
    Dimensions,
    RefreshControl,
    StyleSheet,
    View,
    ScrollView,
} from 'react-native'
import { COLORS, EVENT, FONT_SIZE, SPACE, STRINGS } from 'config'
import React, { FC, useCallback, useEffect, useRef, useState } from 'react'
import { AppLabel, TEXT_TYPE } from 'ui/components/atoms/app_label/AppLabel'
import Screen from 'ui/components/atoms/Screen'
import Strings from 'config/Strings'
import ItemBooking from 'ui/components/organisms/Item_booking/ItemBooking'
import ItemFleet from 'ui/components/organisms/item_fleet/ItemFleet'
import { FlatListWithPb } from 'ui/components/organisms/flat_list/FlatListWithPb'
import { StoredFile } from 'models/api_responses/GetTripsResponseModel'
import ImageCarousel from 'ui/components/organisms/image_carousel/ImageCarousel'
import ItemNews from 'ui/components/organisms/item_news/ItemNews'
import { Fleet } from 'models/api_responses/GetFleetResponseModel'
import Separator, { Type } from 'ui/components/atoms/separator/Separator'
import BookingCustomField, {
    BOOK_FLIGHT_TYPE,
} from 'ui/components/BookingCustomField'
import { FlightDetails as FlightDetailsResponse } from 'models/api_responses/GetTripsResponseModel'
import { BookFlightListModel } from '../Book/RequestQuoteComponent'
import { useNavigation } from '@react-navigation/native'
import { HomeBottomBarParamList } from 'routes/HomeBottomBar'
import { BottomTabNavigationProp } from '@react-navigation/bottom-tabs'
import { useAppSelector } from 'hooks/redux'
import { RootState } from 'stores/store'
import { FONT_SIZE_LINE_HEIGHT } from 'config/Dimens'
import { Airport } from 'models/api_responses/SearchAirportsResponseModel'
import SearchAirportController from '../search_airport/SearchAirportController'
import { NewsUpdate } from 'models/api_responses/GetNewsResponseModel'
import FlatListEmptyState from 'ui/components/organisms/flatlist_empty_state/FlatListEmptyState'
// import EmptyStateImage from 'assets/images/ic_notification_empty_state.svg'
import EmptyStateImage from 'ui/components/svgassets/IcNotificationEmptyState'
import EventBus from 'react-native-event-bus'
import _ from 'lodash'
import ErrorWithRetryView from 'ui/components/molecules/ErrorWithRetryView'
import { EUserRoleName } from 'models/enums/EUserRoleName'
import { isValueExists } from 'utils/Util'
import { SegmentedControl } from 'ui/components/molecules/segmented_control/SegmentedControl'

// import OneWay from 'assets/images/ic_oneway.svg'
import OneWay from 'ui/components/svgassets/IcOneway'
// import RoundTrip from 'assets/images/ic_roundtrip.svg'
import RoundTrip from 'ui/components/svgassets/IcRoundTrip'
// import MultiLeg from 'assets/images/ic_multileg.svg'
import MultiLeg from 'ui/components/svgassets/IcMultiLeg'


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

export type BottomBarNavigation =
    BottomTabNavigationProp<HomeBottomBarParamList>

type props = {
    fleetData: Fleet[] | undefined
    onPressAircraft: (fleet: Fleet) => void
    openFlightDetailScreen?: (flightDetails?: FlightDetailsResponse) => void
    shouldShowProgressBar: boolean
    newsData: NewsUpdate[] | undefined
    upComingTrips?: FlightDetailsResponse[]
    carouselImages: StoredFile[] | undefined
    newsLoading: boolean
    upComingTripsLoading?: boolean
    retryCallback?: () => void
    onRefresh: () => void
    refreshing: boolean
    unSubscribeTrip?: (bookingId: number) => void
    unSubscribeLoading?: boolean
}

const initPlaces = [
    {
        id: 1,
        label: 'Where from?',
        value: '',
        placeHolder: 'Where from?',
        type: BOOK_FLIGHT_TYPE.SELECT_PLACE,
    },
    {
        id: 2,
        label: 'Where To?',
        value: '',
        placeHolder: 'Where to?',
        type: BOOK_FLIGHT_TYPE.SELECT_PLACE,
    },
]

export const HomeView: FC<props> = ({
    onPressAircraft,
    openFlightDetailScreen,
    fleetData,
    shouldShowProgressBar,
    newsData,
    upComingTrips,
    carouselImages,
    newsLoading,
    upComingTripsLoading,
    retryCallback,
    onRefresh,
    refreshing,
    unSubscribeTrip,
    unSubscribeLoading,
}) => {
    console.log("CARARRRRRR  ", carouselImages)
    const { isGuest } = useAppSelector((state: RootState) => state.general)
    const { client, scopes } = useAppSelector(
        (state: RootState) => state.general
    )
    const { user } = useAppSelector((state: RootState) => state.auth)
    const renderItem = useCallback(
        ({ item }: { item: Fleet }) => {
            return (
                <View
                    style={{
                        width: Dimensions.get('window').width / 2.2,
                    }}
                >
                    <ItemFleet item={item} onPressAircraft={onPressAircraft} />
                </View>
            )
        },
        [onPressAircraft]
    )

    const [selectedTripType, setSelectedTripType] = useState<number>(0)
    const [bookFlightData, setBookFlightData] = useState<BookFlightListModel[]>(
        _.cloneDeep(initPlaces)
    )
    const [shouldShowSearchModal, setShouldShowSearchModal] = useState(false)
    const placeItemRef = useRef<BookFlightListModel>()
    const onPlaceDataItemPress = useCallback((item: BookFlightListModel) => {
        placeItemRef.current = item
        setShouldShowSearchModal(true)
    }, [])

    const bottomBarNavigation = useNavigation<BottomBarNavigation>()

    const showInitials = useCallback(() => {
        return (
            <>
                {upComingTripsLoading && (
                    <View>
                        <ActivityIndicator
                            testID="initial-loader"
                            size="large"
                            color={COLORS.black}
                            style={[
                                styles.initialPb,
                                {
                                    backgroundColor: COLORS.transparent,
                                },
                            ]}
                        />
                    </View>
                )}

                {!upComingTrips &&
                    user &&
                    !newsData &&
                    !fleetData &&
                    !carouselImages && (
                        <ErrorWithRetryView
                            text={Strings.common.some_thing_bad_happened}
                            retryCallback={retryCallback}
                            style={styles.errorView}
                            appLabelProps={{
                                numberOfLines: 0,
                            }}
                        />
                    )}
            </>
        )
    }, [
        upComingTripsLoading,
        upComingTrips,
        user,
        newsData,
        fleetData,
        carouselImages,
        retryCallback,
    ])

    const listItem = useCallback(
        ({ item }: { item: BookFlightListModel }) => {
            return (
                <View style={[styles.BookingCustomFieldContainer]}>
                    <BookingCustomField
                        fieldInputProps={{
                            shouldDisable: true,
                            placeholder: item.placeHolder,
                            placeholderTextColor: scopes?.includes(
                                'associate-client'
                            )
                                ? COLORS.theme?.interface[300]
                                : COLORS.theme?.interface[600],
                            value: item.value,
                            pointerEvents: 'none',
                            selection: { start: 0 },
                        }}
                        item={item}
                        onPress={(placeData) =>
                            onPlaceDataItemPress(placeData!)
                        }
                        bookFlightType={item.type}
                        containerStyle={{
                            borderRadius: 0,
                            borderColor: COLORS.transparent,
                        }}
                        disable={
                            scopes?.includes('associate-client') ? true : false
                        }
                    />
                </View>
            )
        },
        [onPlaceDataItemPress, scopes]
    )

    //prompt user for arival FBO when departure FBO is selected
    useEffect(() => {
        if (
            bookFlightData?.[0]?.value !== '' &&
            bookFlightData?.[1]?.value === ''
        ) {
            placeItemRef.current = bookFlightData?.[1]
            setTimeout(() => {
                setShouldShowSearchModal(true)
            }, 500)
        }
    }, [bookFlightData])

    useEffect(() => {
        let validated = false
        bookFlightData.forEach((item) => {
            item.value
        })

        for (let i = 0; i < bookFlightData.length; i++) {
            if (bookFlightData[i].value !== '') {
                validated = true
            } else {
                validated = false
                break
            }
        }

        if (validated) {
            //navigate to book flight
            bottomBarNavigation.navigate('Book', {
                selectedTripType,
                legs: [
                    {
                        id: 1,
                        data: {
                            places: bookFlightData,
                            outbound: [
                                {
                                    id: 1,
                                    label: 'Select date and time',
                                    value: '',
                                    type: BOOK_FLIGHT_TYPE.SELECT_CALENDER,
                                    placeHolder: 'Select date and time',
                                },
                            ],
                            passengers: 5,
                        },
                    },
                ],
                isOpenFromHome: true,
            })
        }
    }, [selectedTripType, bookFlightData, bottomBarNavigation])

    const onPlaceItemSelect = useCallback(
        (selectedItem: Airport) => {
            let result = bookFlightData.find(
                (prevValue: BookFlightListModel) =>
                    prevValue.id === placeItemRef.current?.id
            )

            if (!result) {
                return
            }

            result = { ...result }
            result.value = selectedItem.name
            result.airport = selectedItem

            setBookFlightData((prev) => {
                let newItems = [...prev]
                newItems.splice(
                    bookFlightData.findIndex(
                        (prevValue: BookFlightListModel) =>
                            prevValue.id === result?.id
                    ),
                    1,
                    result!
                )

                return [...newItems]
            })
        },
        [bookFlightData]
    )

    const resetBooking = useCallback(() => {
        setBookFlightData(_.cloneDeep(initPlaces))
    }, [])

    useEffect(() => {
        EventBus.getInstance().addListener(
            EVENT.RESET_BOOKING_DATA,
            resetBooking
        )

        return () => EventBus.getInstance().removeListener(resetBooking)
    }, [resetBooking])
    return (
        <>
            <Screen style={[styles.container]} shouldAddBottomInset={false}>
                <ScrollView
                    style={[styles.container]}
                    showsVerticalScrollIndicator={false}
                    refreshControl={
                        <RefreshControl
                            refreshing={refreshing}
                            onRefresh={onRefresh}
                        />
                    }
                >
                    {showInitials()}
                    <View style={[styles.carouselContainer]}>
                        <ImageCarousel carouselImages={carouselImages} />
                    </View>
                    <View style={[styles.detailsContainer]}>
                        <AppLabel
                            text={`${
                                isGuest
                                    ? Strings.home.welcome
                                    : Strings.home.welcome +
                                      `, ${
                                          isValueExists(user?.firstName)
                                              ? user?.firstName
                                              : user?.lastName
                                      }.`
                            }`}
                            textType={TEXT_TYPE.SEMI_BOLD}
                            style={[styles.userName]}
                        />
                        {user?.roleName !== EUserRoleName.CLIENT && (
                            <AppLabel
                                text={`Account associated with ${client?.clientFirstName} ${client?.clientLastName}'s account.`}
                                style={[styles.subAccount]}
                            />
                        )}
                        <View style={[styles.subAccount]}>
                            <SegmentedControl
                                values={tripTypes}
                                selectedIndex={selectedTripType}
                                onChange={(value, index) => {
                                    setSelectedTripType(index)
                                }}
                            />
                        </View>
                        <View style={styles.listContainer}>
                            <ScrollView
                                horizontal={true}
                                scrollEnabled={false}
                                showsHorizontalScrollIndicator={false}
                            >
                                <FlatListWithPb
                                    contentContainerStyle={{}}
                                    scrollEnabled={false}
                                    data={bookFlightData}
                                    renderItem={listItem}
                                    keyExtractor={(item) => item.id.toString()}
                                    ItemSeparatorComponent={() => (
                                        <View
                                            style={
                                                styles.itemSeparatorContainerStyle
                                            }
                                        >
                                            <Separator
                                                type={Type.HORIZONTAL}
                                                thickness={0.7}
                                                color={
                                                    COLORS.theme?.interface[
                                                        '200'
                                                    ]
                                                }
                                            />
                                        </View>
                                    )}
                                />
                            </ScrollView>
                        </View>
                        {!isGuest && (upComingTrips?.length ?? 0) > 0 && (
                            <>
                                <AppLabel
                                    text={Strings.home.upcomingFlight}
                                    textType={TEXT_TYPE.SEMI_BOLD}
                                    style={[styles.upcomingFlight]}
                                />
                                <ItemBooking
                                    onPress={() =>
                                        openFlightDetailScreen?.(
                                            upComingTrips?.[0]
                                        )
                                    }
                                    flightData={upComingTrips?.[0]!}
                                    style={{ marginTop: SPACE.md }}
                                    unSubscribeTrip={(bookingId: number) => {
                                        unSubscribeTrip?.(bookingId)
                                    }}
                                    shouldShowProgressBar={
                                        shouldShowProgressBar
                                    }
                                    unSubscribeLoading={unSubscribeLoading}
                                />
                            </>
                        )}
                    </View>
                    {(newsData?.length ?? 0) > 0 ? (
                        <>
                            <View style={[styles.detailsContainer]}>
                                <AppLabel
                                    text={Strings.home.newsAndUpdates.toUpperCase()}
                                    textType={TEXT_TYPE.SEMI_BOLD}
                                    style={[
                                        styles.userName,
                                        { marginTop: SPACE._2xl },
                                    ]}
                                />
                                <AppLabel
                                    text={Strings.home.newsDesc}
                                    style={[
                                        styles.newsDescText,
                                        { marginBottom: SPACE.md },
                                    ]}
                                />
                            </View>
                            <FlatListWithPb
                                showsHorizontalScrollIndicator={false}
                                data={newsData}
                                renderItem={(item) => {
                                    return <ItemNews item={item.item} />
                                }}
                                horizontal={true}
                                shouldShowProgressBar={newsLoading}
                                isAllDataLoaded={true}
                                scrollEnabled={true}
                                listKey="2"
                                showsVerticalScrollIndicator={false}
                                ItemSeparatorComponent={() => <View />}
                                contentContainerStyle={[
                                    {
                                        marginTop: SPACE.md,
                                        paddingBottom: SPACE._2xs,
                                        paddingLeft: SPACE.lg,
                                    },
                                ]}
                                style={{ flex: 1, paddingVertical: SPACE.sm }}
                                noRecordFoundImage={
                                    <FlatListEmptyState
                                        title={
                                            STRINGS.emptyStates
                                                .searchAirports_title
                                        }
                                        image={() => (
                                            <EmptyStateImage
                                                width={180}
                                                height={78}
                                            />
                                        )}
                                    />
                                }
                            />
                        </>
                    ) : null}

                    {(fleetData?.length ?? 0) > 0 ? (
                        <>
                            <View style={[styles.detailsContainer]}>
                                <AppLabel
                                    text={Strings.home.meetTheFleet.toUpperCase()}
                                    textType={TEXT_TYPE.SEMI_BOLD}
                                    style={[
                                        styles.fleetTitle,
                                        { marginTop: SPACE._2xl },
                                    ]}
                                />
                                <AppLabel
                                    text={Strings.home.fleetDesc}
                                    style={[styles.fleetDesc]}
                                    numberOfLines={0}
                                />
                            </View>
                            <FlatListWithPb
                                data={fleetData}
                                renderItem={renderItem}
                                horizontal={true}
                                shouldShowProgressBar={shouldShowProgressBar}
                                isAllDataLoaded={true}
                                scrollEnabled={true}
                                listKey="2"
                                showsHorizontalScrollIndicator={false}
                                showsVerticalScrollIndicator={false}
                                ItemSeparatorComponent={() => <View />}
                                contentContainerStyle={[
                                    {
                                        marginTop: SPACE.md,
                                        marginBottom: SPACE._2xs,
                                        paddingLeft: SPACE.lg,
                                    },
                                ]}
                                style={{
                                    flex: 1,
                                    paddingVertical: SPACE.lg,
                                }}
                                noRecordFoundImage={
                                    <FlatListEmptyState
                                        title={
                                            STRINGS.emptyStates
                                                .searchAirports_title
                                        }
                                        image={() => (
                                            // <EmptyStateImage
                                            //     width={180}
                                            //     height={78}
                                            // />
                                            <></>
                                        )}
                                    />
                                }
                            />
                        </>
                    ) : null}
                </ScrollView>
            </Screen>
            {shouldShowSearchModal && (
                <SearchAirportController
                    onModalClose={() => {
                        setShouldShowSearchModal(false)
                    }}
                    showModal={shouldShowSearchModal}
                    didSelectItem={(selectedItem: Airport) => {
                        onPlaceItemSelect(selectedItem)
                    }}
                />
            )}
        </>
    )
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
    },
    detailsContainer: {
        paddingHorizontal: SPACE.lg,
    },
    carouselContainer: {
        aspectRatio: 1.37,
        width: '100%',
    },
    userName: {
        fontSize: FONT_SIZE.sm,
        marginTop: SPACE.lg,
    },
    subAccount: {
        fontSize: FONT_SIZE._2xs,
        marginTop: SPACE._2xs,
    },
    initialPb: {
        width: '100%',
        height: '100%',
        justifyContent: 'center',
        alignItems: 'center',
    },
    errorView: {
        width: '100%',
        height: '100%',
        justifyContent: 'center',
        alignItems: 'center',
    },
    upcomingFlight: {
        fontSize: FONT_SIZE._2xs,
        marginTop: SPACE._2xl,
    },
    fleetTitle: {
        fontSize: FONT_SIZE._2xs,
    },
    fleetDesc: {
        fontSize: FONT_SIZE.sm,
        marginTop: SPACE.md,
        lineHeight: FONT_SIZE_LINE_HEIGHT.xs,
    },
    newsDescText: {
        fontSize: FONT_SIZE.sm,
        marginTop: SPACE.md,
        lineHeight: FONT_SIZE_LINE_HEIGHT.xs,
    },
    itemSeparatorContainerStyle: {
        backgroundColor: COLORS.white,
        //  paddingVertical: SPACE._2xs,
    },
    listContainer: {
        marginTop: SPACE.sm,
        borderWidth: 0.5,
        borderRadius: 6,
        borderColor: COLORS.theme?.interface['200'],
        overflow: 'hidden',
    },
    BookingCustomFieldContainer: {
        width: Dimensions.get('window').width - (SPACE.lg + SPACE.lg),
    },
})
