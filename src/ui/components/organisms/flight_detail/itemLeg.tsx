import React, { FC, useCallback, useEffect, useRef, useState } from 'react'
import { View, StyleSheet } from 'react-native'
import { AppLabel, TEXT_TYPE } from 'ui/components/atoms/app_label/AppLabel'
import { COLORS, EVENT, FONT_SIZE, SPACE, STRINGS } from 'config'
import Dash from 'react-native-dash'
import AdditionalRequest from 'ui/components/organisms/additional_request_buttons/AdditionalRequest'
import ApprovedAdditionalRequest from 'ui/components/organisms/approved_additional_requests/ApprovedAdditionalRequest'
import AddPassengers from 'ui/components/organisms/add_passengers/AddPassengers'
import { EAdditionDetails } from 'models/enums/EAdditionalDetails'
import {
    FlightDetails,
    TicketDetail,
} from 'models/api_responses/GetTripsResponseModel'
import EventBus from 'react-native-event-bus'
import SimpleToast from 'react-native-simple-toast'
import { BookingAdditionalRequestModel } from 'models/api_requests/BookingAdditionalRequestModel'
import { BookingAdditionalRequestResponseModel } from 'models/api_responses/BookingAdditionalRequestResponseModel'
import { ReplicatePassengerRequestModel } from 'models/api_requests/ReplicatePassengersRequestModel'
import { PaginationParamsModel } from 'hooks/usePaginatedApi/PaginationParamsModel'
import { Flier } from 'models/api_responses/GetFliersResponseModel'
import _ from 'lodash'
import { useAppSelector } from 'hooks/redux'
import { RootState } from 'stores/store'

type props = {
    flightDetailsData: FlightDetails | undefined
    item: TicketDetail
    index: number
    replicatePassengerApiLoading: boolean
    replicatePassengerRequest: (
        args: ReplicatePassengerRequestModel,
        params?: PaginationParamsModel | undefined,
        shouldUpdateStates?: boolean
    ) => Promise<any>
    legItemKey?: number
    addCateringApiLoading: boolean
    selectedLegRef?: React.MutableRefObject<number | undefined>
    onAddPassenger: (flightId?: number, updatedFliers?: Flier[]) => void
    setLegItemKey?: (prev: number) => void
    additionalRequest?: (
        request: BookingAdditionalRequestModel,
        successCallback?: (data: BookingAdditionalRequestResponseModel) => void
    ) => void
    setShowAdditionalDetail?: (
        screenName: EAdditionDetails,
        shouldShow: boolean,
        ticket: TicketDetail
    ) => void
    setShowCateringInfoScreen?: (
        shouldShow: boolean,
        ticket: TicketDetail
    ) => void
    isOpenForView?: boolean
    isSubscribeBooking?: boolean
}

const LegItem: FC<props> = ({
    flightDetailsData,
    item,
    index,
    replicatePassengerApiLoading,
    replicatePassengerRequest,
    legItemKey,
    addCateringApiLoading,
    selectedLegRef,
    setShowAdditionalDetail,
    setShowCateringInfoScreen,
    onAddPassenger,
    setLegItemKey,
    additionalRequest,
    isOpenForView,
    isSubscribeBooking,
}) => {
    const requestModel = useRef<BookingAdditionalRequestModel>({})
    const [passengerItemKey, setPassengerItemKey] = useState<number>(0)
    const { client } = useAppSelector((state: RootState) => state.general)
    //Additional request work for same as above leg
    const flightAdditionalDetailsListener = useCallback(
        (additionalDetails: BookingAdditionalRequestModel) => {
            let findItem: TicketDetail | undefined =
                flightDetailsData?.bookingFlight?.[selectedLegRef?.current!]

            if (findItem) {
                if (!findItem.clientNotes) {
                    findItem.clientNotes = {}
                }

                if (additionalDetails?.cateringDetails) {
                    findItem.clientNotes!.cateringDetails =
                        additionalDetails.cateringDetails
                }

                if (
                    (additionalDetails?.groundTransportation?.length ?? 0) > 0
                ) {
                    findItem.clientNotes!.groundTransportation =
                        additionalDetails.groundTransportation
                }

                if (additionalDetails?.additionalNotes) {
                    findItem.clientNotes!.additionalNotes =
                        additionalDetails.additionalNotes
                }

                flightDetailsData?.bookingFlight?.splice(
                    selectedLegRef?.current!,
                    1,
                    findItem
                )

                setLegItemKey?.(legItemKey!)
            }
        },
        [
            flightDetailsData?.bookingFlight,
            legItemKey,
            selectedLegRef,
            setLegItemKey,
        ]
    )

    useEffect(() => {
        EventBus.getInstance().addListener(
            EVENT.FLIGHT_ADDITIONAL_DETAILS,
            flightAdditionalDetailsListener
        )

        return () =>
            EventBus.getInstance().removeListener(
                flightAdditionalDetailsListener
            )
    }, [flightAdditionalDetailsListener])

    // Additional request work for same as above leg end
    const frequentFlierAdded = useCallback(
        (data: Flier[]) => {
            let findItem: TicketDetail | undefined =
                flightDetailsData?.bookingFlight?.[selectedLegRef?.current!]

            if (findItem) {
                if ((findItem.flightPassengers?.length ?? 0) === 0) {
                    findItem.flightPassengers = []
                }
                findItem.flightPassengers = data
                flightDetailsData?.bookingFlight?.splice(
                    selectedLegRef?.current!,
                    1,
                    findItem
                )
                setLegItemKey?.(legItemKey!)
            }
        },
        [
            flightDetailsData?.bookingFlight,
            legItemKey,
            selectedLegRef,
            setLegItemKey,
        ]
    )

    const successCallback = (
        dataBody: BookingAdditionalRequestResponseModel
    ) => {
        flightAdditionalDetailsListener({
            cateringDetails: dataBody.data.clientNotes?.cateringDetails,
            additionalNotes: dataBody.data.clientNotes.additionalNotes,
            groundTransportation:
                dataBody.data.clientNotes.groundTransportation,
        })
    }

    const additionalRequestAsLeg = (_index: number) => {
        if (
            (flightDetailsData?.bookingFlight![_index].clientNotes
                ?.cateringDetails?.length ?? 0) > 0 ||
            flightDetailsData?.bookingFlight![_index].clientNotes
                ?.additionalNotes ||
            (flightDetailsData?.bookingFlight![_index].clientNotes
                ?.groundTransportation?.length ?? 0) > 0
        ) {
            selectedLegRef!.current = index
            requestModel.current.id = item.id
            requestModel.current.clientId = client?.clientId ?? undefined
            requestModel.current.cateringDetails =
                flightDetailsData?.bookingFlight![
                    _index
                ].clientNotes?.cateringDetails

            requestModel.current.groundTransportation =
                flightDetailsData?.bookingFlight![
                    _index
                ].clientNotes?.groundTransportation

            requestModel.current.additionalNotes =
                flightDetailsData?.bookingFlight![
                    _index
                ].clientNotes?.additionalNotes

            additionalRequest?.(requestModel.current, successCallback)
        } else {
            SimpleToast.show(`Additions requests are empty in Leg(${index})`)
        }
    }

    const addPassengerRequestAsLeg = async (_index: number) => {
        if (
            (flightDetailsData?.bookingFlight![_index]?.flightPassengers
                ?.length ?? 0) > 0
        ) {
            selectedLegRef!.current = index

            if (replicatePassengerApiLoading) {
                return
            }

            const { hasError, dataBody, errorBody, statusCode } =
                await replicatePassengerRequest({
                    currentFlightId:
                        flightDetailsData?.bookingFlight![index].id!,
                    copyFromFlightId:
                        flightDetailsData?.bookingFlight![_index].id!,
                    clientId: client?.clientId ?? undefined,
                })
            if (!hasError && dataBody !== undefined) {
                SimpleToast.show(dataBody.message)
                frequentFlierAdded(dataBody.data ?? [])
            } else {
                if (statusCode !== 401) {
                    SimpleToast.show(
                        errorBody ?? STRINGS.common.some_thing_bad_happened
                    )
                }
            }
        } else {
            SimpleToast.show(`Passengers are empty in Leg(${index})`)
        }
    }
    const newPassengerAdded = useCallback(
        (data: Flier) => {
            let find = item.flightPassengers?.find(
                (e: Flier) => e.id === data?.id
            )
            if (find) {
                item.flightPassengers?.splice(
                    item.flightPassengers?.findIndex(
                        (e: Flier) => e.id === data?.id
                    ),
                    1,
                    data
                )
                setPassengerItemKey((prev) => prev + 1)
            } else {
                item.flightPassengers = _.cloneDeep([
                    ...(item.flightPassengers ?? []),
                    data,
                ])
                setPassengerItemKey((prev) => prev + 1)
            }
        },
        [item]
    )

    useEffect(() => {
        EventBus.getInstance().addListener(
            EVENT.ADD_FREQUENT_FLIER,
            newPassengerAdded
        )

        return () => EventBus.getInstance().removeListener(newPassengerAdded)
    }, [newPassengerAdded])

    return (
        <View style={{}}>
            {index > 0 && (
                <Dash
                    style={styles.sectionSeparator}
                    dashThickness={1}
                    dashGap={0}
                    dashLength={4}
                    dashColor={COLORS.theme?.interface[200]}
                />
            )}
            {item?.flightPassengers?.length !== 0 && (
                <View
                    style={[
                        styles.originAndDestinationContainer,
                        {
                            marginTop: SPACE.sm,
                        },
                    ]}
                >
                    <AppLabel
                        text={`Leg #${index + 1}`}
                        textType={TEXT_TYPE.SEMI_BOLD}
                        style={{ fontSize: FONT_SIZE.xl }}
                    />
                </View>
            )}

            {!isOpenForView && !isSubscribeBooking && (
                <AdditionalRequest
                    bookingStatus={flightDetailsData?.status}
                    onPressAdditionalRequest={() => {
                        if (!addCateringApiLoading) {
                            selectedLegRef!.current = index
                            setShowAdditionalDetail?.(
                                EAdditionDetails.ADDITIONAL_INSTRUCTION,
                                true,
                                item
                            )
                        }
                    }}
                    onPressGroundTransport={() => {
                        if (!addCateringApiLoading) {
                            selectedLegRef!.current = index
                            setShowAdditionalDetail?.(
                                EAdditionDetails.GROUND_TRANSPORT,
                                true,
                                item
                            )
                        }
                    }}
                    onPressCatering={() => {
                        if (!addCateringApiLoading) {
                            selectedLegRef!.current = index
                            setShowCateringInfoScreen?.(true, item)
                        }
                    }}
                    index={index}
                    additionalRequestAsLeg={additionalRequestAsLeg}
                    addCateringApiLoading={
                        addCateringApiLoading &&
                        selectedLegRef!.current === index
                    }
                />
            )}

            {item?.clientNotes && (
                <ApprovedAdditionalRequest
                    clientNotes={item?.clientNotes}
                    isOpenForView={isOpenForView}
                />
            )}

            {isOpenForView && item?.flightPassengers?.length === 0 ? (
                <></>
            ) : (
                <AddPassengers
                    bookingStatus={flightDetailsData?.status}
                    onAddPassenger={() => {
                        selectedLegRef!.current = index
                        onAddPassenger?.(
                            flightDetailsData?.bookingFlight?.[
                                selectedLegRef!.current
                            ].id,
                            [
                                ...(flightDetailsData?.bookingFlight?.[
                                    selectedLegRef!.current
                                ].flightPassengers! ?? []),
                            ]
                        )
                    }}
                    onSuccessFullDelete={(
                        itemIndex: number,
                        passenger: Flier
                    ) => {
                        let findItem =
                            flightDetailsData?.bookingFlight?.[itemIndex]

                        if (findItem) {
                            findItem.flightPassengers =
                                findItem.flightPassengers?.filter(
                                    (itemPassenger) =>
                                        itemPassenger.id !== passenger.id
                                )

                            flightDetailsData?.bookingFlight?.splice(
                                itemIndex,
                                1,
                                findItem
                            )

                            setLegItemKey?.(legItemKey!)
                        }
                    }}
                    index={index}
                    passengers={[...(item.flightPassengers ?? [])]}
                    passengerRequestAsLeg={addPassengerRequestAsLeg}
                    replicatePassengerApiLoading={replicatePassengerApiLoading}
                    isOpenForView={isOpenForView}
                    passengerItemKey={passengerItemKey}
                    isSubscribeBooking={isSubscribeBooking}
                />
            )}
        </View>
    )
}
const styles = StyleSheet.create({
    originAndDestinationContainer: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    sectionSeparator: {
        width: '100%',
        height: 0.5,
        paddingVertical: SPACE.lg,
    },
})
export default LegItem
