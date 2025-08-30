import React, {
    Dispatch,
    FC,
    SetStateAction,
    useCallback,
    useEffect,
    useState,
} from 'react'
import { Pressable, StyleSheet, View } from 'react-native'
import { COLORS, EVENT, FONT_SIZE, SPACE, STRINGS } from 'config'
import { AppLabel, TEXT_TYPE } from 'ui/components/atoms/app_label/AppLabel'
import Checked from 'ui/components/svgassets/CheckedButton'
import UnChecked from '../../svgassets/UnChecked'
import {
    FlightDetails,
    TicketDetail,
} from 'models/api_responses/GetTripsResponseModel'
import { usePreventDoubleTap } from 'hooks'
import { useFlightApis } from 'repo/flight/FlightApis'
import SimpleToast from 'react-native-simple-toast'
import FlatListEmptyState from '../flatlist_empty_state/FlatListEmptyState'
// import EmptyStateImage from 'assets/images/ic_notification_empty_state.svg'
import EmptyStateImage from 'ui/components/svgassets/IcNotificationEmptyState'
import AppMultiSelectList from '../app_multi_select/AppMultiSelect'
import EventBus from 'react-native-event-bus'
import AlertWithTwoButtons from '../app_popup/AlertWithTwoButtons'

type Props = {
    isForManageSubscription: boolean
    setIsForManageSubscription: Dispatch<SetStateAction<boolean>>
    booking: FlightDetails
    unSubscribeTrip?: (bookingId: number) => void
    unSubscribeLoading?: boolean
}
const ManageSubscription: FC<Props> = ({
    isForManageSubscription,
    setIsForManageSubscription,
    booking,
    unSubscribeTrip,
    unSubscribeLoading,
}) => {
    const [selectAll, setSelectAll] = useState(false)
    const [legs, setLegs] = useState<TicketDetail[] | undefined>(undefined)
    const [selectedIds, setSelectedIds] = useState<(string | undefined)[]>()
    const [isForUnsubscribe, setIsForUnsubscribe] = useState(false)
    const { request: fetchLegsRequest, loading } =
        useFlightApis().listToSubscribe
    const { request: subscribeRequest, loading: subcribeLoading } =
        useFlightApis().subscribeMe
    const onSelectionChange = useCallback((_selectedIds: string[]) => {
        setSelectedIds(_selectedIds)
    }, [])
    const fetchLegs = usePreventDoubleTap(async () => {
        const { hasError, dataBody, errorBody, statusCode } =
            await fetchLegsRequest({
                bookingId: booking.id,
                clientName: booking.clientLastName,
            })
        if (!hasError && dataBody !== undefined) {
            if (dataBody.data.length > 0) {
                setLegs(dataBody.data)
            } else {
                SimpleToast.show(STRINGS.AddExistingTrip.flight_doesnt_exit)
            }
        } else {
            if (statusCode !== 401) {
                SimpleToast.show(
                    errorBody ?? STRINGS.common.some_thing_bad_happened
                )
            }
        }
    })
    useEffect(() => {
        if (selectAll) {
            legs?.map((item) => {
                item.isSelected = true
            })
            let _selectedIds = legs?.map((item) => item.id?.toString())
            setSelectedIds(_selectedIds)
        } else {
            legs?.map((item) => {
                item.isSelected = false
            })
            setSelectedIds([])
        }
    }, [legs, selectAll])
    useEffect(() => {
        legs?.map((leg) => {
            if (leg.flightSubscribers?.length! > 0) {
                leg.flightSubscribers?.map((item) => {
                    if (item.flightId === leg.id) {
                        leg.isSelected = true
                    } else {
                        leg.isSelected = false
                    }
                })
            }
        })
        setLegs(legs)
    }, [legs])
    const onSubscribe = usePreventDoubleTap(async () => {
        const preSelectedIds = legs
            ?.filter((item) => item.isSelected)
            .map((item) => item.id?.toString())
        const { hasError, dataBody, errorBody, statusCode } =
            await subscribeRequest({
                bookingId: booking.id,
                flightIds: preSelectedIds ? preSelectedIds : selectedIds,
            })
        if (!hasError && dataBody !== undefined) {
            EventBus.getInstance().fireEvent(EVENT.REFRESH_BOOKING_LISTING)
            EventBus.getInstance().fireEvent(EVENT.REFRESH_HOME_BOOKING)
            setIsForManageSubscription(false)
            SimpleToast.show(dataBody.message)
        } else {
            if (statusCode !== 401) {
                SimpleToast.show(
                    errorBody ?? STRINGS.common.some_thing_bad_happened
                )
            }
        }
    })

    useEffect(() => {
        if (isForManageSubscription) {
            fetchLegs()
        } else {
            setLegs(undefined)
        }
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [isForManageSubscription])
    const listHeaderComponent = () => {
        return (
            <View style={styles.listTopContainer}>
                <AppLabel
                    text={STRINGS.AddExistingTrip.select_legs}
                    textType={TEXT_TYPE.SEMI_BOLD}
                />
                <View style={styles.listTopRightContainer}>
                    <AppLabel text={STRINGS.AddExistingTrip.select_all} />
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
                            <UnChecked width={18} height={18} />
                        )}
                    </Pressable>
                </View>
            </View>
        )
    }
    const renderTripItem = useCallback((item, isSelected, index) => {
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
        <>
            <AppMultiSelectList
                isVisible={isForManageSubscription}
                closeModal={() => setIsForManageSubscription(false)}
                selectedItems={selectedIds}
                onSelectionChange={onSelectionChange}
                itemView={renderTripItem}
                showsVerticalScrollIndicator={false}
                data={legs}
                shouldShowHeaderComponent={true}
                listHeaderComponent={listHeaderComponent}
                noRecordFoundImage={
                    <FlatListEmptyState
                        title={STRINGS.emptyStates.searchAirports_title}
                        image={() => (
                            <EmptyStateImage width={180} height={78} />
                        )}
                    />
                }
                shouldShowProgressBar={loading}
                retryCallback={() => {}}
                selectedItemsCallBack={(_item) => {
                    legs?.filter((item, index) => {
                        if (item.id === _item.id) {
                            item.isSelected = !item.isSelected
                            legs.splice(index, 1, item)
                        }
                    })
                }}
                ItemSeparatorComponent={() => (
                    <View style={styles.itemSeparator} />
                )}
                style={[styles.multiListStyle]}
                onSubscribe={onSubscribe}
                subcribeLoading={subcribeLoading}
                setIsForUnsubscribe={setIsForUnsubscribe}
                setIsForManageSubscription={setIsForManageSubscription}
            />
            {isForUnsubscribe && (
                <AlertWithTwoButtons
                    isVisible={isForUnsubscribe}
                    title={'UnSubscribe Trip'}
                    message={'Are you sure you want to unsubscribe this trip?'}
                    shouldShowCrossIcon={true}
                    rightButtonLoader={unSubscribeLoading}
                    crossIconPress={() => {
                        setIsForUnsubscribe(false)
                        setIsForManageSubscription(true)
                    }}
                    onRightButtonPress={() => {
                        unSubscribeTrip?.(booking.id)
                        if (!unSubscribeLoading) {
                            setTimeout(() => {
                                setIsForUnsubscribe(false)
                                setIsForManageSubscription(false)
                            }, 1000)
                        }
                    }}
                    onLeftButtonPress={() => {
                        setIsForUnsubscribe(false)
                        setIsForManageSubscription(true)
                    }}
                    rightButtonText={'Yes'}
                    leftButtonText={'No'}
                />
            )}
        </>
    )
}
export default ManageSubscription
const styles = StyleSheet.create({
    itemSeparator: {
        backgroundColor: COLORS.theme?.interface['200'],
        height: 1,
    },
    multiListStyle: {
        marginHorizontal: SPACE._2xl,
        marginTop: SPACE.lg,
    },
    listTopContainer: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginVertical: SPACE.xl,
    },
    listTopRightContainer: {
        flexDirection: 'row',
        justifyContent: 'space-evenly',
        alignItems: 'center',
    },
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
    iconContainer: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    buttonStyle: {
        marginVertical: SPACE.md,
        borderRadius: 6,
        backgroundColor: COLORS.theme?.primaryColor,
    },
    container: {
        flex: 1,
        backgroundColor: COLORS.theme?.interface['100'],
    },
    root: {
        flex: 1,
        justifyContent: 'center',
        backgroundColor: 'rgba(90,94,94,0.7)',
    },
    //to handle auto height according to list
    contentWrapper: {
        flex: 0,
        height: 'auto',
    },
    content: {
        borderRadius: 10,
        justifyContent: 'center',
        marginHorizontal: 25,
        marginVertical: 60,
        paddingBottom: SPACE.lg,
        backgroundColor: COLORS.theme?.primaryBackground,
        overflow: 'hidden',
    },
    circleWrapper: {
        borderRadius: 10,
        alignSelf: 'flex-end',
        margin: SPACE.md,
    },
    circle: {
        borderWidth: 1.5,
        alignItems: 'center',
        justifyContent: 'center',
        width: 25,
        height: 25,
        borderRadius: 50,
    },
    unSubscribeView: {
        alignSelf: 'center',
    },
    unSubscribe: {
        color: COLORS.theme?.primaryColor,
        fontSize: FONT_SIZE._2xs,
        textDecorationLine: 'underline',
    },
    initialPb: {
        width: '100%',
        height: '100%',
        justifyContent: 'center',
        alignItems: 'center',
    },
})
