import { COLORS, EVENT, SPACE, STRINGS } from 'config'
import React, { FC, useCallback, useEffect, useState } from 'react'
import { StyleSheet, View } from 'react-native'
import { LinkButton } from 'ui/components/atoms/link_button/LinkButton'
import Screen from 'ui/components/atoms/Screen'
import Add from 'assets/images/add.svg'
import { TEXT_TYPE } from 'ui/components/atoms/app_label/AppLabel'
import ItemFlier from 'ui/components/organisms/item_flier/ItemFlier'
import { FlatListWithPb } from 'ui/components/organisms/flat_list/FlatListWithPb'
import { Flier } from 'models/api_responses/GetFliersResponseModel'
import { shadowStyleProps } from 'utils/Util'
import AddFrequentFliersController from './AddFrequentFliers/AddFrequentFliersController'
import { HomeStackParamList } from 'routes/HomeStack'
import { StackNavigationProp } from '@react-navigation/stack'
import MultiSelectList from 'ui/components/organisms/multi_select_list/MultiSelectList'
import BottomViewWithButton from 'ui/components/atoms/bottom_view_with_button/BottomViewWithButton'
import { useSafeAreaInsets } from 'react-native-safe-area-context'
import { useNavigation } from '@react-navigation/native'
import { BottomTabNavigationProp } from '@react-navigation/bottom-tabs'
import { PassengerTabParamList } from 'routes/PassengerTabParamList'
import SimpleToast from 'react-native-simple-toast'
import FlatListEmptyState from 'ui/components/organisms/flatlist_empty_state/FlatListEmptyState'
// import EmptyStateImage from 'assets/images/ic_notification_empty_state.svg'
import EmptyStateImage from 'ui/components/svgassets/IcNotificationEmptyState'
import EventBus from 'react-native-event-bus'
import { useAppSelector } from 'hooks/redux'
import { RootState } from 'stores/store'

type Prop = {
    fliersData: Flier[] | undefined
    shouldShowProgressBar: boolean
    renderInModal?: boolean
    onDelete: (id: number) => void
    pullToRefreshCallback: (onComplete: () => void) => void
    onEndReached: () => void
    isAllDataLoaded: boolean
    deleteLoader: boolean
    errorMessage: string | undefined
    retryCallback: () => void
    onAddPassenger?: (passengers?: Flier[]) => void
    addPassengerLoader?: boolean
    deletePassengerLoader?: boolean
    passengerItemKey?: number
}
export type FrequentFliersNavigation = StackNavigationProp<
    HomeStackParamList,
    'FrequentFliers'
>
type PassengerTabNavigationProps = BottomTabNavigationProp<
    PassengerTabParamList,
    'AddPassenger'
>

const FrequentFliersView: FC<Prop> = ({
    fliersData,
    shouldShowProgressBar,
    renderInModal,
    onDelete,
    pullToRefreshCallback,
    onEndReached,
    isAllDataLoaded,
    deleteLoader,
    errorMessage,
    retryCallback,
    onAddPassenger,
    addPassengerLoader,
    deletePassengerLoader,
    passengerItemKey,
}) => {
    const navigation = useNavigation<PassengerTabNavigationProps>()
    const { scopes } = useAppSelector((state: RootState) => state.general)
    const [showModal, setShowModal] = useState(false)
    const [selectedIds, setSelectedIds] = useState<number[]>([])
    const onSelectionChange = useCallback((_selectedIds: number[]) => {
        setSelectedIds(_selectedIds)
    }, [])
    const [deletedItem, setDeletedItem] = useState<number>(0)
    const [onModifyFlyer, setOnModifyFlyer] = useState<Flier>({})
    const [addedPassengers, setAddedPassengers] = useState<Flier[]>()
    const renderMultiSelectFlierItem = useCallback(
        (isSelected, item, index) => {
            return (
                <ItemFlier
                    item={item}
                    index={index}
                    isSelected={item?.isSelected}
                    itemToDelete={deletedItem === index}
                    renderInModal={!renderInModal}
                    containerStyle={
                        index === 0
                            ? {
                                  borderTopLeftRadius: 10,
                                  borderTopRightRadius: 10,
                              }
                            : null
                    }
                    deletePassengerLoader={deletePassengerLoader}
                />
            )
        },
        [deletedItem, renderInModal, deletePassengerLoader]
    )

    const renderFlierItem = useCallback(
        ({ item, index }: { item: Flier; index: number }) => {
            return (
                <ItemFlier
                    deleteLoader={deleteLoader}
                    itemToDelete={deletedItem === index}
                    item={item}
                    index={index}
                    onDelete={() => {
                        setDeletedItem(index)
                        onDelete?.(item?.id!)
                    }}
                    onEdit={(e: Flier) => {
                        setOnModifyFlyer(e)
                        setShowModal(true)
                    }}
                    containerStyle={
                        index === 0
                            ? {
                                  borderTopLeftRadius: 10,
                                  borderTopRightRadius: 10,
                              }
                            : null
                    }
                    disable={
                        scopes?.includes('associate-client') ? true : false
                    }
                />
            )
        },
        [deleteLoader, deletedItem, onDelete, scopes]
    )

    const safeAreaInset = useSafeAreaInsets()

    const sendPassengers = useCallback(() => {
        const selectedData = fliersData?.filter((item) => item.isSelected)
        EventBus.getInstance().fireEvent(
            EVENT.PASSENGERS,
            (selectedData?.length ?? 0) > 0 ? selectedData : []
        )
    }, [fliersData])

    useEffect(() => {
        EventBus.getInstance().addListener(
            EVENT.SEND_PASSENGERS_IF_ANY,
            sendPassengers
        )

        return () => EventBus.getInstance().removeListener(sendPassengers)
    }, [sendPassengers])

    return (
        <>
            {!renderInModal ? (
                <View style={{ flex: 1, backgroundColor: COLORS.white }}>
                    <View
                        style={{
                            flex: 1,
                        }}
                    >
                        <MultiSelectList
                            selectedIds={selectedIds}
                            onSelectionChange={onSelectionChange}
                            itemView={renderMultiSelectFlierItem}
                            showsVerticalScrollIndicator={false}
                            data={fliersData}
                            extraData={passengerItemKey}
                            error={errorMessage}
                            retryCallback={retryCallback}
                            isAllDataLoaded={isAllDataLoaded}
                            onEndReached={onEndReached}
                            pullToRefreshCallback={pullToRefreshCallback}
                            shouldShowProgressBar={shouldShowProgressBar}
                            shouldShowNoRecordView={true}
                            selectedItemsCallBack={(_item) => {
                                fliersData?.filter((item, index) => {
                                    if (item.id === _item.id) {
                                        item.isSelected = !item.isSelected
                                        fliersData.splice(index, 1, item)
                                    }
                                })
                                setAddedPassengers(fliersData)
                            }}
                            ItemSeparatorComponent={() => (
                                <View style={styles.itemSeparator} />
                            )}
                            style={
                                fliersData?.length
                                    ? [styles.multiListStyle]
                                    : [
                                          styles.multiListStyle,
                                          {
                                              borderWidth: 0,
                                          },
                                      ]
                            }
                            noRecordFoundImage={
                                <FlatListEmptyState
                                    title={
                                        STRINGS.emptyStates.searchAirports_title
                                    }
                                    image={() => (
                                        <EmptyStateImage
                                            width={180}
                                            height={78}
                                        />
                                    )}
                                />
                            }
                            contentContainerStyle={{ flexGrow: 1 }}
                        />
                    </View>
                    <BottomViewWithButton
                        text={STRINGS.common.done}
                        containerStyle={
                            safeAreaInset.bottom <= 0
                                ? { paddingBottom: SPACE.lg }
                                : undefined
                        }
                        onPress={() => {
                            if ((addedPassengers?.length ?? 0) > 0) {
                                const selectedData = addedPassengers?.filter(
                                    (item) => item.isSelected
                                )
                                if ((selectedData?.length ?? 0) > 0) {
                                    onAddPassenger?.(selectedData)
                                } else {
                                    SimpleToast.show(
                                        'Please select at least one passenger'
                                    )
                                }
                            } else {
                                navigation.getParent()?.goBack()
                            }
                        }}
                        shouldShowProgressBar={addPassengerLoader}
                    />
                </View>
            ) : (
                <Screen
                    style={styles.container}
                    requiresSafeArea={false}
                    shouldAddBottomInset={false}
                    contentViewBackgroundColor={COLORS.theme?.interface['100']}
                >
                    <View
                        style={[
                            styles.cardView,
                            scopes?.includes('associate-client') && {
                                backgroundColor:
                                    COLORS.theme?.secondaryBackground,
                            },
                        ]}
                    >
                        <LinkButton
                            text={STRINGS.FrequentFliers.add_frequent_flier}
                            leftIcon={() => <></>}// <Add />}
                            textType={TEXT_TYPE.BOLD}
                            onPress={() => {
                                setOnModifyFlyer({})
                                setShowModal(true)
                            }}
                            disabled={
                                scopes?.includes('associate-client')
                                    ? true
                                    : false
                            }
                            textStyle={[
                                scopes?.includes('associate-client')
                                    ? {
                                          color: COLORS.white,
                                      }
                                    : { color: COLORS.theme?.primaryColor },
                            ]}
                            viewStyle={styles.viewStyle}
                        />
                    </View>
                    <View style={styles.listWrapper}>
                        <FlatListWithPb
                            data={fliersData}
                            showsVerticalScrollIndicator={false}
                            renderItem={renderFlierItem}
                            ItemSeparatorComponent={() => (
                                <View style={styles.itemSeparator} />
                            )}
                            error={errorMessage}
                            retryCallback={retryCallback}
                            isAllDataLoaded={isAllDataLoaded}
                            onEndReached={onEndReached}
                            pullToRefreshCallback={pullToRefreshCallback}
                            shouldShowNoRecordView={true}
                            noRecordFoundImage={
                                <FlatListEmptyState
                                    title={
                                        STRINGS.emptyStates.searchAirports_title
                                    }
                                    image={() => (
                                        <EmptyStateImage
                                            width={180}
                                            height={78}
                                        />
                                        
                                    )}
                                />
                            }
                            style={
                                fliersData?.length
                                    ? [styles.shadowStyle, styles.bgColor]
                                    : null
                            }
                            shouldShowProgressBar={shouldShowProgressBar}
                        />
                    </View>
                    {showModal && (
                        <AddFrequentFliersController
                            onModalClose={() => setShowModal(false)}
                            showModal={showModal}
                            onModifyFlyer={onModifyFlyer}
                        />
                    )}
                </Screen>
            )}
        </>
    )
}
const styles = StyleSheet.create({
    container: {
        flex: 1,
        padding: SPACE.lg,
    },
    cardView: {
        paddingVertical: SPACE.md,
        backgroundColor: COLORS.theme?.primaryBackground,
        borderRadius: 10,
        ...shadowStyleProps,
    },
    listWrapper: {
        flexShrink: 1,
        marginTop: SPACE.lg,
        marginBottom: SPACE.lg,
        borderRadius: 10,
        overflow: 'hidden',
    },
    listStyle: {
        flexGrow: 1,
    },
    bgColor: {
        backgroundColor: COLORS.theme?.primaryBackground,
    },
    shadowStyle: {
        borderRadius: 10,
        ...shadowStyleProps,
    },
    multiListStyle: {
        marginHorizontal: SPACE._2xl,
        borderColor: COLORS.theme?.interface['200'],
        marginTop: SPACE.lg,
        borderWidth: 1,
        overflow: 'hidden',
        borderRadius: 10,
    },
    viewStyle: { alignSelf: 'center' },
    itemSeparator: {
        borderColor: COLORS.theme?.interface['200'],
        borderBottomWidth: 0.7,
    },
    rowContainer: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        height: 35,
    },
    borderStyle: {
        // borderColor: COLORS.theme?.interface[200],
        // borderWidth: 0.5,
    },
})
export default FrequentFliersView
