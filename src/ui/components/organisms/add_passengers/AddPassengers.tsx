import { ActivityIndicator, Pressable, StyleSheet, View } from 'react-native'
import React, { FC, useCallback, useRef, useState } from 'react'
import { AppLabel, TEXT_TYPE } from '../../atoms/app_label/AppLabel'
import { FlatListWithPb } from '../flat_list/FlatListWithPb'
import { COLORS, FONT_SIZE, SPACE, STRINGS } from 'config'
import Separator, { Type } from '../../atoms/separator/Separator'
import { LinkButton } from '../../atoms/link_button/LinkButton'
// import Add from 'assets/images/add.svg'
import Add from 'ui/components/svgassets/Add'
// import Trash from 'assets/images/trash.svg'
import Trash from '../../svgassets/Trash'
import {
    Flier,
    getFliersFullName,
} from 'models/api_responses/GetFliersResponseModel'
import { useFrequentFliersApis } from 'repo/fliers/FrequentFliersApis'
import { usePreventDoubleTap } from 'hooks'
import SimpleToast from 'react-native-simple-toast'
import PassengerAlert from '../app_popup/PassengerAlert'
import { useAppSelector } from 'hooks/redux'
import { RootState } from 'stores/store'

type props = {
    bookingStatus?: string
    onAddPassenger: () => void
    index: number
    passengers: Flier[] | undefined
    passengerRequestAsLeg?: (index: number) => void
    replicatePassengerApiLoading?: boolean
    onSuccessFullDelete?: (index: number, passenger: Flier) => void
    isOpenForView?: boolean
    passengerItemKey?: number
    isSubscribeBooking?: boolean
}

const AddPassengers: FC<props> = ({
    bookingStatus,
    onAddPassenger,
    index: _index,
    passengers,
    passengerRequestAsLeg,
    replicatePassengerApiLoading,
    onSuccessFullDelete,
    isOpenForView,
    passengerItemKey,
    isSubscribeBooking,
}) => {
    const [showModal, setShowModal] = useState(false)
    const { scopes } = useAppSelector((state: RootState) => state.general)
    const passengerRef = useRef<Flier>()
    const { request: deletePassengerRequest, loading: deletePassengerLoader } =
        useFrequentFliersApis().deletePassenger

    const currentIndex = useRef<number>(-1)
    const onDeletePassenger = usePreventDoubleTap(async (passenger: Flier) => {
        if (deletePassengerLoader) {
            return
        }
        const { hasError, dataBody, errorBody, statusCode } =
            await deletePassengerRequest({
                id: (passenger.id ?? 0).toString(),
            })
        if (!hasError && dataBody !== undefined) {
            onSuccessFullDelete?.(_index, passenger)
        } else {
            if (statusCode !== 401) {
                SimpleToast.show(
                    errorBody ?? STRINGS.common.some_thing_bad_happened
                )
            }
        }
    })

    const renderItem = useCallback(
        ({ item, index }: { item: Flier; index: number }) => {
            return (
                <Pressable
                    onPress={() => {
                        setShowModal(true)
                        passengerRef.current = item
                    }}
                >
                    <View style={styles.listRowCont}>
                        <AppLabel
                            text={index + 1 + '. ' + getFliersFullName(item)}
                            style={{
                                fontSize: FONT_SIZE._2xs,
                            }}
                        />
                        {!isOpenForView && !isSubscribeBooking && (
                            <Pressable
                                onPress={() => {
                                    currentIndex.current = index
                                    onDeletePassenger(item)
                                }}
                                style={{
                                    paddingHorizontal: SPACE.sm,
                                    paddingVertical: SPACE.xs,
                                }}
                                disabled={
                                    scopes?.includes('associate-client')
                                        ? true
                                        : false
                                }
                            >
                                {currentIndex.current === index &&
                                deletePassengerLoader ? (
                                    <ActivityIndicator
                                        testID="initial-loader"
                                        size="small"
                                        color={COLORS.black}
                                        style={[
                                            styles.initialPb,
                                            {
                                                width: 16,
                                                height: 16,
                                                backgroundColor:
                                                    COLORS.transparent,
                                            },
                                        ]}
                                    />
                                ) : (
                                    <Trash
                                        fill={
                                            scopes?.includes('associate-client')
                                                ? COLORS.grey_normal
                                                : COLORS.theme?.interface['600']
                                        }
                                    />
                                )}
                            </Pressable>
                        )}
                    </View>
                </Pressable>
            )
        },
        [
            deletePassengerLoader,
            isOpenForView,
            isSubscribeBooking,
            onDeletePassenger,
            scopes,
        ]
    )

    const SeparatorComp = () => (
        <Separator
            type={Type.HORIZONTAL}
            thickness={0.7}
            color={COLORS.theme?.interface['200']}
        />
    )

    return (
        <View>
            <View style={styles.headerContainer}>
                {passengers?.length !== 0 && (
                    <AppLabel
                        text={STRINGS.flightDetails.passengers}
                        textType={TEXT_TYPE.SEMI_BOLD}
                        style={styles.passengerLabel}
                    />
                )}

                {_index > 0 && !isOpenForView && !isSubscribeBooking && (
                    <>
                        {!replicatePassengerApiLoading && (
                            <AppLabel
                                text={`Use same as Leg ${_index}`}
                                style={[
                                    styles.useSameLegLabel,
                                    bookingStatus === 'completed' ||
                                    bookingStatus !== 'confirmed' ||
                                    scopes?.includes('associate-client')
                                        ? {
                                              color: COLORS.theme?.interface[
                                                  '400'
                                              ],
                                          }
                                        : {},
                                ]}
                                onPress={
                                    bookingStatus === 'confirmed'
                                        ? () => {
                                              passengerRequestAsLeg?.(
                                                  _index - 1
                                              )
                                          }
                                        : undefined
                                }
                                disabled={
                                    isSubscribeBooking ||
                                    scopes?.includes('associate-client')
                                }
                            />
                        )}

                        {replicatePassengerApiLoading && (
                            <ActivityIndicator
                                testID="initial-loader"
                                size="small"
                                color={COLORS.black}
                                style={[
                                    styles.initialPb,
                                    {
                                        backgroundColor: COLORS.transparent,
                                    },
                                ]}
                            />
                        )}
                    </>
                )}
            </View>

            {/* <ScrollView
                style={styles.listContainer}
                horizontal={true}
                scrollEnabled={false}
                contentContainerStyle={{ flex: 1 }}
            > */}
            {passengers?.length !== 0 && (
                <FlatListWithPb
                    style={styles.listContainer}
                    scrollEnabled={false}
                    data={passengers}
                    renderItem={renderItem}
                    keyExtractor={(item) => item?.id?.toString()!}
                    ItemSeparatorComponent={SeparatorComp}
                    extraData={passengerItemKey}
                />
            )}

            {/* </ScrollView> */}
            {!isSubscribeBooking && !isOpenForView && (
                <View
                    style={{
                        marginTop: SPACE._2md,
                        width: '40%',
                    }}
                >
                    <LinkButton
                        text={STRINGS.flightDetails.add_passengers}
                        leftIcon={() => (
                            <Add
                                width={11}
                                height={11}
                                fill={
                                    bookingStatus === 'completed' ||
                                    bookingStatus !== 'confirmed' ||
                                    isSubscribeBooking ||
                                    scopes?.includes('associate-client')
                                        ? COLORS.theme?.interface['400']
                                        : COLORS.theme?.primaryColor
                                }
                            />
                           
                        )}
                        textType={TEXT_TYPE.SEMI_BOLD}
                        textStyle={[
                            styles.addPassengerTextStyle,
                            bookingStatus === 'completed' ||
                            bookingStatus !== 'confirmed' ||
                            isSubscribeBooking ||
                            scopes?.includes('associate-client')
                                ? { color: COLORS.theme?.interface[400] }
                                : {},
                        ]}
                        onPress={onAddPassenger}
                        disabled={
                            bookingStatus === 'completed' ||
                            bookingStatus !== 'confirmed' ||
                            scopes?.includes('associate-client')
                        }
                    />
                </View>
            )}
            <PassengerAlert
                crossIconPress={() => setShowModal(!showModal)}
                shouldShowCrossIcon={true}
                isVisible={showModal}
                passengerRef={passengerRef?.current}
            />
        </View>
    )
}

export default AddPassengers

const styles = StyleSheet.create({
    headerContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingTop: SPACE._2xl,
    },
    passengerLabel: { fontSize: FONT_SIZE.lg },
    addPassengerTextStyle: {
        color: COLORS.red2,
        fontSize: FONT_SIZE._2xs,
        marginLeft: 0,
    },
    useSameLegLabel: {
        fontSize: FONT_SIZE._2xs,
        alignSelf: 'flex-end',
        color: COLORS.red2,
        textDecorationLine: 'underline',
    },
    listContainer: {
        marginTop: SPACE.md,
        borderWidth: 0.5,
        borderRadius: 6,
        borderColor: COLORS.theme?.interface['200'],
        overflow: 'hidden',
        backgroundColor: COLORS.white,
        flex: 1,
    },
    list: {
        width: '100%',
        flex: 1,
    },
    initialPb: {
        width: 25,
        height: 25,
        justifyContent: 'center',
        alignItems: 'center',
        right: 0,
    },
    loader: {
        width: '100%',
        height: '100%',
        backgroundColor: COLORS.transparent,
        justifyContent: 'center',
        alignItems: 'center',
    },
    listRowCont: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingVertical: SPACE._2md,
        paddingHorizontal: SPACE.lg,
    },
})
