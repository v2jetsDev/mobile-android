import React, { FC, useCallback, useEffect, useRef, useState } from 'react'
import {
    ActivityIndicator,
    Image,
    Pressable,
    StyleSheet,
    View,
    RefreshControl,
    ScrollView,
    Dimensions
} from 'react-native'
import { AppLabel, TEXT_TYPE } from 'ui/components/atoms/app_label/AppLabel'
import { COLORS, EVENT, FONT_SIZE, SPACE, STRINGS } from 'config'
import { formatDate, shadowStyleProps } from 'utils/Util'
import Screen from 'ui/components/atoms/Screen'
import {
    FlightDetails,
    getFlightStatus,
} from 'models/api_responses/GetTripsResponseModel'
import TicketDetails from 'ui/components/organisms/ticket_details/TicketDetails'
import Dash from 'react-native-dash'
import { FlatListWithPb } from 'ui/components/organisms/flat_list/FlatListWithPb'
import Separator, { Type } from 'ui/components/atoms/separator/Separator'
import { TouchableOpacity } from 'react-native-gesture-handler'
import FlightQuote from 'ui/components/organisms/flight_quote/FlightQuote'
import AdditionalDetailsController from '../MyTrips/additional_details/AdditionalDetailsController'
import { EAdditionDetails } from 'models/enums/EAdditionalDetails'
import CateringInfoController from '../catering_info/CateringInfoController'
import FlightMapController from '../home/flight_map_view/FlightMapController'
import EventBus from 'react-native-event-bus'
import { Flier } from 'models/api_responses/GetFliersResponseModel'
import { TicketDetail } from 'models/api_responses/GetTripsResponseModel'
import MapView, { Marker, Polyline } from 'react-native-maps'
import EScreen from 'models/enums/EScreen'
import { useFrequentFliersApis } from 'repo/fliers/FrequentFliersApis'
import { Payment } from 'models/api_responses/GetBookingPaymentResponseModel'
import TransactionsController from './transactions/TransactionsController'
import ErrorWithRetryView from 'ui/components/molecules/ErrorWithRetryView'
import Strings from 'config/Strings'
import LegItem from 'ui/components/organisms/flight_detail/itemLeg'
import { useBookingAdditinalRequest } from 'hooks/useBookingAdditionalRequest'
import ItemSingleFlightDetail from 'ui/components/organisms/flight_detail/itemSingleFlightDetail'
// import DownArrow from 'assets/images/chevron-down.svg'
import DownArrow from 'ui/components/svgassets/ChevronDown'
// import UpArrow from 'assets/images/chevron-up.svg'
import UpArrow from 'ui/components/svgassets/ChevronUp'
import { EFlightStatus } from 'models/enums/EFlightStatus'
import { useAppSelector } from 'hooks/redux'
import { RootState } from 'stores/store'
import { useNavigation } from '@react-navigation/native'
import { FlightDetailsNavigation } from 'ui/components/organisms/Item_booking/ItemBooking'
import { Text, Linking } from 'react-native';

type Props = {
    onAddPassenger: (flightId?: number, updatedFliers?: Flier[]) => void
    onPressCancellation: () => void
    flightDetailsData: FlightDetails | undefined
    cancelBookingLoading: boolean
    coordinates?: number[][]
    showLoader?: boolean
    onDeleteUser?: () => void
    paymentDetails: Payment | undefined
    openContractScreen: () => void
    retryCallback: () => void
    pullToRefreshCallback: () => void
    navigateToPaymentOptions: () => void
    isOpenForView: boolean
}
const FlightDetailsView: FC<Props> = ({
    onAddPassenger,
    onPressCancellation,
    flightDetailsData,
    cancelBookingLoading,
    showLoader,
    paymentDetails,
    openContractScreen,
    retryCallback,
    pullToRefreshCallback,
    navigateToPaymentOptions,
    isOpenForView,
}) => {
    const screenWidth = Dimensions.get('window').width;
    const navigation = useNavigation<FlightDetailsNavigation>()
    const { user } = useAppSelector((state: RootState) => state.auth)
    const [showAdditionalDetail, setShowAdditionalDetail] = useState<{
        screenName?: EAdditionDetails
        shouldShow: boolean
        ticket?: TicketDetail
    }>({ shouldShow: false })
    const { client } = useAppSelector((state: RootState) => state.general)

    const [showCateringInfoScreen, setShowCateringInfoScreen] = useState<{
        ticket?: TicketDetail
        shouldShow: boolean
    }>({ shouldShow: false })
    const [showFlightMapScreen, setShowFlightMapScreen] = useState(false)
    const selectedLegRef = useRef<number>()
    const [pendingFlight, setPendingFlight] = useState<
        TicketDetail[] | undefined
    >()
    const [legItemKey, setLegItemKey] = useState<number>(0)
    const [shouldShowTransactions, setShouldShowTransactions] = useState(false)
    const {
        request: replicatePassengerRequest,
        loading: replicatePassengerApiLoading,
    } = useFrequentFliersApis().replicatePassengers
    const { scopes } = useAppSelector((state: RootState) => state.general)
    const mapRef = useRef<any>(null)
    const [refreshing, setRefreshing] = useState(false)
    const [showFlightQuote, setShowFlightQuote] = useState<boolean>(false)
    const isSubcribeBooking =
        flightDetailsData?.clientId !== user?.id &&
        flightDetailsData?.clientId !== client?.clientId

    const noteLink = 'https://www.tsa.gov/real-id';
    useEffect(() => {
        if (!showLoader) {
            setRefreshing(false)
        }
    }, [showLoader])

    const onRefresh = useCallback(() => {
        setRefreshing(true)
        pullToRefreshCallback()
    }, [pullToRefreshCallback])

    const frequentFlierAdded = useCallback(
        (data: Flier[]) => {
            let findItem: TicketDetail | undefined =
                flightDetailsData?.bookingFlight?.[selectedLegRef.current!]

            if (findItem) {
                if ((findItem.flightPassengers?.length ?? 0) === 0) {
                    findItem.flightPassengers = []
                }
                findItem.flightPassengers = [
                    ...(findItem.flightPassengers ?? []),
                    ...data,
                ]
                flightDetailsData?.bookingFlight?.splice(
                    selectedLegRef.current!,
                    1,
                    findItem
                )
                setLegItemKey((prev) => prev + 1)
            }
        },
        [flightDetailsData]
    )

    useEffect(() => {
        EventBus.getInstance().addListener(EVENT.PASSENGERS, frequentFlierAdded)

        return () => EventBus.getInstance().removeListener(frequentFlierAdded)
    }, [frequentFlierAdded])
    let [coordinates, setCoordinates] = useState<number[][]>([])
    let selectedCoordinates = useRef<number[][]>([])

    const getCoordinates = useCallback(() => {
        let innerCoordinates: number[][] = []
        flightDetailsData?.bookingFlight?.map((_coordinates: TicketDetail) => {
            if (
                _coordinates.originCoordinates &&
                _coordinates.originCoordinates
            ) {
                innerCoordinates.push(_coordinates?.originCoordinates!)

                innerCoordinates.push(_coordinates?.destinationCoordinates!)
            }

            console.log("SET coordinatessss   ", innerCoordinates)
            setCoordinates([...innerCoordinates])
            setTimeout(()=> {
                console.log("Coorddddd  ", coordinates)
            }, 100)
            selectedCoordinates.current = innerCoordinates
        })
    }, [flightDetailsData])

    const { additionalRequest, loading: addCateringApiloading } =
        useBookingAdditinalRequest()
    useEffect(() => {
        getCoordinates()
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [flightDetailsData])
    const legItem = useCallback(
        ({ item, index }: { item: TicketDetail; index: number }) => {
            return (
                (flightDetailsData?.clientId === client?.clientId ||
                    flightDetailsData?.clientId === user?.id ||
                    !!item?.flightSubscribers?.length) && (
                    <LegItem
                        flightDetailsData={flightDetailsData}
                        item={item}
                        index={index}
                        replicatePassengerApiLoading={
                            replicatePassengerApiLoading
                        }
                        legItemKey={legItemKey}
                        addCateringApiLoading={addCateringApiloading}
                        additionalRequest={additionalRequest}
                        replicatePassengerRequest={replicatePassengerRequest}
                        selectedLegRef={selectedLegRef}
                        onAddPassenger={onAddPassenger}
                        setLegItemKey={(prev) => setLegItemKey(prev + 1)}
                        setShowCateringInfoScreen={(shouldShow, ticket) =>
                            setShowCateringInfoScreen({ shouldShow, ticket })
                        }
                        setShowAdditionalDetail={(
                            screenName,
                            shouldShow,
                            ticket
                        ) =>
                            setShowAdditionalDetail({
                                screenName,
                                shouldShow,
                                ticket,
                            })
                        }
                        isOpenForView={isOpenForView}
                        isSubscribeBooking={isSubcribeBooking}
                    />
                )
            )
        },
        [
            flightDetailsData,
            client?.clientId,
            user?.id,
            replicatePassengerApiLoading,
            legItemKey,
            addCateringApiloading,
            additionalRequest,
            replicatePassengerRequest,
            onAddPassenger,
            isOpenForView,
            isSubcribeBooking,
        ]
    )

    const renderItem = useCallback(
        ({ item }: { item: TicketDetail }) => {
            return (
                (flightDetailsData?.clientId === client?.clientId ||
                    flightDetailsData?.clientId === user?.id ||
                    !!item?.flightSubscribers?.length) && (
                    <ItemSingleFlightDetail
                        item={item}
                        selectedCoordinates={selectedCoordinates}
                        onPressMapView={() => setShowFlightMapScreen(true)}
                    />
                )
            )
        },
        [client?.clientId, flightDetailsData?.clientId, user?.id]
    )
    const openAdditionalQuote = useCallback(
        (bookingId: number, flightId: number) => {
            navigation.navigate('AdditionalQuote', {
                bookingId: bookingId,
                flightId: flightId,
            })
        },
        [navigation]
    )

    const SeparatorComp = () => (
        <Separator
            type={Type.HORIZONTAL}
            thickness={0.7}
            color={COLORS.theme?.interface['200']}
        />
    )

    const showInitials = useCallback(() => {
        return (
            <>
                {showLoader && !refreshing && (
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

                {!flightDetailsData && (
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
    }, [flightDetailsData, refreshing, retryCallback, showLoader])
    useEffect(() => {
        const pendingFlights = flightDetailsData?.bookingFlight?.filter(
            (item) => item.status === 'pending'
        )
        setPendingFlight(pendingFlights)
    }, [flightDetailsData])

    const coordinate = {
    latitude: 40.7128,
    longitude: -74.0060,
  };

  const openNoteLink = () => {
        Linking.openURL(noteLink);
    }

    return (
        <>
            <Screen style={styles.container} requiresSafeArea={false}>
                {showInitials()}
                <ScrollView
                    style={styles.scrollView}
                    showsVerticalScrollIndicator={false}
                    contentContainerStyle={{
                        paddingVertical: SPACE.lg,
                        paddingHorizontal: SPACE.lg,
                    }}
                    refreshControl={
                        <RefreshControl
                            refreshing={refreshing}
                            onRefresh={onRefresh}
                        />
                    }
                >
                    <View style={styles.imageAndAircraftNameContainer}>
                        <View style={[styles.flightStatusContainer]}>
                            {flightDetailsData && (
                                <AppLabel
                                    text={getFlightStatus(flightDetailsData)}
                                    textType={TEXT_TYPE.SEMI_BOLD}
                                    style={[
                                        styles.flightStatusText,
                                        flightDetailsData.status !==
                                            EFlightStatus.CONTRACT_SIGNED && {
                                            textTransform: 'uppercase',
                                        },
                                    ]}
                                />
                            )}
                        </View>
                        { ((pendingFlight && pendingFlight?.[0]?.aircraft?.photoURLs) || 
                        (flightDetailsData && flightDetailsData?.aircraftOptions?.[0]?.photoURLs)) &&
                        <Image
                            source={{
                                uri:
                                    pendingFlight &&
                                    pendingFlight?.[0]?.aircraft?.photoURLs
                                        ? pendingFlight?.[0].aircraft
                                              ?.photoURLs?.[0]?.original
                                              ?.fileURL
                                        : flightDetailsData
                                              ?.aircraftOptions?.[0]
                                              ?.photoURLs?.[0]?.original
                                              ?.fileURL ?? '',
                            }}
                            resizeMode="cover"
                            style={styles.airCraftImage}
                        />
                        }

                        {/* <AppLabel
                            text={
                                pendingFlight?.length
                                    ? pendingFlight?.[0]?.aircraftName
                                    : flightDetailsData?.aircraftOptions?.[0]
                                          ?.aircraftName
                            }
                            textType={TEXT_TYPE.SEMI_BOLD}
                            style={styles.aircraftLabel}
                        /> */}
                    </View>
                    {flightDetailsData?.bookingFlight?.map((item, index) => {
                        return (
                            (flightDetailsData?.clientId === client?.clientId ||
                                flightDetailsData?.clientId === user?.id ||
                                !!item?.flightSubscribers?.length) && (
                                <View style={styles.ticketContainer}>
                                    <TicketDetails
                                        data={item}
                                        showTailNumber={true}
                                        booking={flightDetailsData}
                                        openAdditionalQuote={
                                            openAdditionalQuote
                                        }
                                    />
                                    {index <
                                        flightDetailsData?.bookingFlight!
                                            .length -
                                            1 && (
                                        <Dash
                                            style={styles.itemSeparator}
                                            dashThickness={0.5}
                                            dashGap={2}
                                            dashLength={4}
                                            dashColor={
                                                COLORS.theme?.interface[200]
                                            }
                                        />
                                    )}
                                </View>
                            )
                        )
                    })}
                    {coordinates?.length > 0 && (
                        <>
                            <Dash
                                style={[styles.sectionSeparator]}
                                dashThickness={1}
                                dashGap={0}
                                dashLength={4}
                                dashColor={COLORS.theme?.interface[200]}
                            />
                            <AppLabel
                                text={STRINGS.flightDetails.flight_map}
                                textType={TEXT_TYPE.SEMI_BOLD}
                                style={styles.flightMapLabel}
                            />
                            <View style={{ flex: 1,
    justifyContent: "center",
    alignItems: "center" }}>
        { coordinates && coordinates.length >= 2  &&
                            <MapView
                                onPress={() => {
                                    coordinates?.length > 0 && getCoordinates()
                                    setShowFlightMapScreen(true)
                                }}
                                ref={(ref) => {
                                    if (mapRef)
                                        mapRef.current = ref
                                }}
                                style={{ width: "100%", height: 300}}
                                onMapReady={() =>
                                    mapRef.current.fitToCoordinates(
                                        coordinates?.map((coOrdinates) => {
                                            return {
                                                latitude: coOrdinates[0],
                                                longitude: coOrdinates[1],
                                            }
                                        }),
                                        {
                                            edgePadding: styles.edgePoint,
                                            animated: true,
                                        }
                                    )
                                }
                            >
                                {coordinates && coordinates.length >= 2 && coordinates?.map((_coordinates, index) => {
                                    return (
                                        <Marker
                                            coordinate={{
                                                latitude: _coordinates[0],
                                                longitude: _coordinates[1],
                                            }}
                                            pinColor={
                                                index === 0
                                                    ? 'green'
                                                    : index ===
                                                      coordinates.length - 1
                                                    ? 'red'
                                                    : 'yellow'
                                            }
                                        />
                                    )
                                })}
                                <Polyline
                                    coordinates={coordinates?.map(
                                        (coOrdinates) => {
                                            return {
                                                latitude: coOrdinates[0],
                                                longitude: coOrdinates[1],
                                            }
                                        }
                                    )}
                                    strokeColor="#2f68cb"
                                    fillColor="439ded"
                                    strokeColors={['#439ded']}
                                    strokeWidth={3}
                                />
                            </MapView>
}
                            </View>
                        </>
                    )}
                    {flightDetailsData?.bookingFlight && (
                        <>
                            <ScrollView
                                style={styles.listContainer}
                                horizontal={true}
                                scrollEnabled={false}
                                contentContainerStyle={{ flex: 1 }}
                            >
                                <FlatListWithPb
                                    style={{ flex: 1 }}
                                    scrollEnabled={false}
                                    data={flightDetailsData?.bookingFlight}
                                    renderItem={renderItem}
                                    keyExtractor={(item) => item.id!.toString()}
                                    ItemSeparatorComponent={SeparatorComp}
                                />
                            </ScrollView>
                            <Dash
                                style={styles.sectionSeparator}
                                dashThickness={1}
                                dashGap={0}
                                dashLength={4}
                                dashColor={COLORS.theme?.interface[200]}
                            />
                        </>
                    )}
                    <ScrollView
                        horizontal={true}
                        scrollEnabled={false}
                        contentContainerStyle={{ flex: 1 }}
                    >
                        <FlatListWithPb
                            style={{ flex: 1 }}
                            scrollEnabled={false}
                            data={flightDetailsData?.bookingFlight!}
                            renderItem={legItem}
                            keyExtractor={(item) => item.id!.toString()}
                            extraData={
                                String(addCateringApiloading) ?? legItemKey
                            }
                        />
                    </ScrollView>
                    {(flightDetailsData?.bookingLineItems?.length ?? 0) > 0 &&
                        !isSubcribeBooking && (
                            <View>
                                <View style={styles.flightQuoteLabelContainer}>
                                    <AppLabel
                                        text={
                                            Strings.flightDetails
                                                .invoice_breakdown
                                        }
                                        textType={TEXT_TYPE.SEMI_BOLD}
                                        style={{
                                            fontSize: FONT_SIZE.lg,
                                        }}
                                    />

                                    <Pressable
                                        onPress={() =>
                                            setShowFlightQuote(!showFlightQuote)
                                        }
                                    >
                                        {showFlightQuote ? (
                                            <UpArrow
                                                width={30}
                                                height={30}
                                                fill={
                                                    COLORS.theme?.interface[
                                                        '200'
                                                    ]
                                                }
                                            />
                                        ) : (
                                            // <DownArrow
                                            //     width={30}
                                            //     height={30}
                                            //     fill={
                                            //         COLORS.theme?.interface[
                                            //             '200'
                                            //         ]
                                            //     }
                                            // />
                                            <Image source={require('assets/images/ic_down_arrow.png')} style={{width: 15, height: 15}} />
                                        )}
                                    </Pressable>
                                </View>
                                {showFlightQuote && (
                                    <FlightQuote
                                        booking={flightDetailsData}
                                        eScreen={EScreen.FLIGHT_DETAILS_VIEW}
                                        showAdditionalReq={true}
                                    />
                                )}
                            </View>
                        )}

                    {flightDetailsData?.contractSignedAt &&
                        !isSubcribeBooking && (
                            <>
                                <View
                                    style={styles.contractSignedHeaderContainer}
                                >
                                    <AppLabel
                                        text={STRINGS.flightDetails.contract}
                                        textType={TEXT_TYPE.SEMI_BOLD}
                                        style={{ fontSize: FONT_SIZE.lg }}
                                    />
                                    <AppLabel
                                        text={
                                            'Signed on ' +
                                            formatDate(
                                                flightDetailsData?.contractSignedAt!,
                                                'MMM, DD YYYY'
                                            )
                                        }
                                        style={styles.signedOn}
                                    />
                                </View>

                                {(flightDetailsData?.initialsURL ||
                                    flightDetailsData?.signatureURL) && (
                                    <TouchableOpacity
                                        style={styles.listContainer}
                                        onPress={openContractScreen}
                                    >
                                        <AppLabel
                                            text={
                                                STRINGS.flightDetails
                                                    .view_signed_contract
                                            }
                                            style={styles.viewSignedContainer}
                                        />
                                    </TouchableOpacity>
                                )}
                            </>
                        )}
                    {!isOpenForView && !isSubcribeBooking && (
                        <>
                            <AppLabel
                                text={STRINGS.flightDetails.flight_cancellation}
                                textType={TEXT_TYPE.SEMI_BOLD}
                                style={styles.flightCancellationHeading}
                            />
                            <Pressable
                                disabled={
                                    cancelBookingLoading ||
                                    scopes?.includes('associate-client')
                                }
                                onPress={() => onPressCancellation()}
                            >
                                <View style={{ flexDirection: 'row' }}>
                                    <AppLabel
                                        text={
                                            STRINGS.flightDetails
                                                .request_cancellation
                                        }
                                        textType={TEXT_TYPE.SEMI_BOLD}
                                        style={[
                                            styles.requestCancellationLabel,
                                            scopes?.includes(
                                                'associate-client'
                                            ) && {
                                                color: COLORS.theme?.interface[
                                                    '400'
                                                ],
                                            },
                                        ]}
                                    />
                                    {cancelBookingLoading && (
                                        <ActivityIndicator
                                            size="small"
                                            color={COLORS.black}
                                            style={styles.loader}
                                        />
                                    )}
                                </View>
                            </Pressable>
                        </>
                    )}
                    <View>
                               {/* Note text added */}
            <Text style={styles.noteText}>
                Please note beginning on May 7th, 2025 that a REAL ID-compliant identification will be required for all passengers boarding a Charter flight. Failure to present a REAL ID-compliant identification may be denied boarding. For more information on this, please visit:&nbsp;
                <Text onPress={openNoteLink} style={styles.noteLink}>REAL ID | Transportation Security Administration</Text>
            </Text>
                    </View>
                </ScrollView>
            </Screen>
            {showAdditionalDetail.shouldShow && (
                <AdditionalDetailsController
                    onModalClose={() =>
                        setShowAdditionalDetail({ shouldShow: false })
                    }
                    showModal={showAdditionalDetail.shouldShow}
                    additionalDetails={showAdditionalDetail.screenName}
                    ticket={showAdditionalDetail.ticket}
                />
            )}
            {showCateringInfoScreen && !isOpenForView && (
                <CateringInfoController
                    onModalClose={() =>
                        setShowCateringInfoScreen({ shouldShow: false })
                    }
                    showModal={showCateringInfoScreen.shouldShow}
                    ticket={showCateringInfoScreen.ticket}
                />
            )}
            {showFlightMapScreen && (
                <FlightMapController
                    onModalClose={() => setShowFlightMapScreen(false)}
                    showModal={showFlightMapScreen}
                    coordinates={selectedCoordinates.current}
                />
            )}
            {shouldShowTransactions && (
                <TransactionsController
                    onModalClose={() => setShouldShowTransactions(false)}
                    showModal={shouldShowTransactions}
                    paymentDetails={paymentDetails}
                    navigateToPaymentOptions={() => {
                        setShouldShowTransactions(false)
                        navigateToPaymentOptions()
                    }}
                    flightData={flightDetailsData}
                />
            )}
        </>
    )
}
const styles = StyleSheet.create({
    container: {
        flex: 1,
    },
    flightCancellation: {
        fontSize: FONT_SIZE._2xs,
        color: COLORS.black,
        marginTop: SPACE._2xl,
    },
    noteText: {
        fontStyle: 'italic',
        fontSize: 14
    },
    noteLink: {
        paddingLeft: 5,
        fontStyle: 'italic',
        fontSize: 14,
        textDecorationLine: 'underline'
    },
    scrollView: { flexGrow: 1, paddingBottom: SPACE.lg },
    underlinedText: {
        fontSize: FONT_SIZE._2xs,
        textDecorationLine: 'underline',
        color: COLORS.theme?.primaryColor,
        lineHeight: 19,
    },
    flightStatusContainer: {
        backgroundColor: COLORS.theme?.primaryColor,
        borderBottomRightRadius: SPACE._3xl,
        borderTopLeftRadius: SPACE.xs,
        minWidth: 100,
        height: 35,
        position: 'absolute',
        zIndex: 9,
        paddingRight: SPACE.xs,
    },
    flightStatusText: {
        color: COLORS.white,
        fontSize: FONT_SIZE._2xs,
        paddingVertical: SPACE.sm,
        paddingHorizontal: SPACE.lg,
    },
    itemSeparator: {
        width: '100%',
        height: 0.5,
        paddingTop: SPACE.lg,
    },
    sectionSeparator: {
        width: '100%',
        height: 0.5,
        paddingVertical: SPACE.lg,
    },
    ticketContainer: { marginTop: SPACE.lg },
    imageAndAircraftNameContainer: {
        backgroundColor: COLORS.white,
        borderRadius: 6,
        overflow: 'hidden',
        ...shadowStyleProps,
    },
    airCraftImage: {
        flex: 1,
        aspectRatio: 1.8,
        width: '100%',
        borderTopRightRadius: 6,
        borderTopLeftRadius: 6,
    },
    aircraftLabel: {
        alignSelf: 'center',
        paddingVertical: SPACE.xs,
        fontSize: FONT_SIZE.lg,
    },
    flightMapLabel: { fontSize: FONT_SIZE.xl },
    mapImage: {
        marginTop: SPACE.lg,
        width: '100%',
        aspectRatio: 1 / 1,
        flex: 1,
    },
    listContainer: {
        marginTop: SPACE.lg,
        borderWidth: 0.5,
        borderRadius: 6,
        borderColor: COLORS.theme?.interface['200'],
        overflow: 'hidden',
        backgroundColor: COLORS.white,
    },
    contractSignedHeaderContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        marginTop: SPACE._2xl,
    },
    flightCancellationHeading: {
        fontSize: FONT_SIZE.lg,
        marginTop: SPACE._2xl,
    },
    flightCancellationDesc: { marginTop: SPACE.lg, marginRight: SPACE.xs },
    signedOn: { fontSize: FONT_SIZE._2xs },
    viewSignedContainer: {
        fontSize: FONT_SIZE._2xs,
        paddingVertical: SPACE._2md,
        paddingHorizontal: SPACE.lg,
        color: COLORS.red2,
    },
    requestCancellationLabel: {
        fontSize: FONT_SIZE.sm,
        marginTop: SPACE.lg,
        marginBottom: SPACE.md,
        textDecorationLine: 'underline',
    },
    loader: {
        marginHorizontal: 15,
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
    edgePoint: {
        top: 40,
        right: 40,
        bottom: 10,
        left: 40,
    },
    flightQuoteLabelContainer: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        alignContent: 'center',
        marginTop: SPACE.sm,
    },
    paymentMethodLabel: { fontSize: FONT_SIZE.lg },
})
export default FlightDetailsView
