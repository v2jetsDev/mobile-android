import { COLORS, EVENT, FONT_SIZE, SPACE, STRINGS } from 'config'
import React, { FC, useCallback, useEffect, useState } from 'react'
import { Pressable, StyleSheet, View } from 'react-native'
import { LinkButton } from 'ui/components/atoms/link_button/LinkButton'
import Screen from 'ui/components/atoms/Screen'
// import Add from 'assets/images/add.svg'
import Add from 'ui/components/svgassets/Add'
// import Cross from 'assets/images/cross.svg'
import Cross from 'ui/components/svgassets/Cross'
import { AppLabel, TEXT_TYPE } from 'ui/components/atoms/app_label/AppLabel'
import ItemSubscriber from 'ui/components/organisms/item_subscriber/ItemSubscriber'
import { FlatListWithPb } from 'ui/components/organisms/flat_list/FlatListWithPb'
import { Subscriber } from 'models/api_responses/GetSubscribersResponseModel'
import { shadowStyleProps } from 'utils/Util'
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
    subscriberList: Subscriber[] | undefined
    shouldShowProgressBar: boolean
    onDelete: (clientId: number) => void
    pullToRefreshCallback: (onComplete: () => void) => void
    isAllDataLoaded: boolean
    deleteLoader: boolean
    errorMessage: string | undefined
    retryCallback: () => void
}
export type FrequentFliersNavigation = StackNavigationProp<
    HomeStackParamList,
    'FrequentFliers'
>
type PassengerTabNavigationProps = BottomTabNavigationProp<
    PassengerTabParamList,
    'AddPassenger'
>

const SubscribersView: FC<Prop> = ({
    subscriberList,
    shouldShowProgressBar,
    onDelete,
    pullToRefreshCallback,
    isAllDataLoaded,
    deleteLoader,
    errorMessage,
    retryCallback,
}) => {
    const navigation = useNavigation<PassengerTabNavigationProps>()
    const { scopes } = useAppSelector((state: RootState) => state.general)
    const [showModal, setShowModal] = useState(false)
    const [selectedIds, setSelectedIds] = useState<number[]>([])
    const onSelectionChange = useCallback((_selectedIds: number[]) => {
        setSelectedIds(_selectedIds)
    }, [])
    const [deletedItem, setDeletedItem] = useState<number>(0)
    const [onModifyFlyer, setOnModifyFlyer] = useState<Subscriber>({})
    const [addedPassengers, setAddedPassengers] = useState<Subscriber[]>()

    const renderSubscriberItem = useCallback(
        ({ item, index }: { item: Subscriber; index: number }) => {
            return (
                <ItemSubscriber
                    deleteLoader={deleteLoader}
                    itemToDelete={deletedItem === index}
                    item={item}
                    index={index}
                    onDelete={() => {
                        setDeletedItem(index)
                        onDelete?.(item?.clientId!)
                    }}
                    onEdit={(e: Subscriber) => {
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

    return (
        <>
            <View style={[styles.rootContainer]}>
                {/* <View style={{ width: '100%', height: getStatusBarHeight() }} /> */}
                <View style={styles.root}>
                    <View style={styles.mainView}>
                        <View style={styles.viewStyle}>
                            <View style={styles.crossContainer}>
                                <AppLabel
                                    style={styles.manageSubscribersLabel}
                                    text={STRINGS.subscribers.title}
                                    textType={TEXT_TYPE.BOLD}
                                />
                                <Pressable
                                    onPress={() => {
                                        navigation.goBack()
                                    }}
                                >
                                    <Cross
                                        width={22}
                                        height={22}
                                        fill={COLORS.black}
                                    />
                                </Pressable>
                            </View>

                            {
                                <View style={styles.listWrapper}>
                                    <FlatListWithPb
                                        data={subscriberList}
                                        showsVerticalScrollIndicator={false}
                                        renderItem={renderSubscriberItem}
                                        ItemSeparatorComponent={() => (
                                            <View
                                                style={styles.itemSeparator}
                                            />
                                        )}
                                        error={errorMessage}
                                        retryCallback={retryCallback}
                                        isAllDataLoaded={isAllDataLoaded}
                                        pullToRefreshCallback={
                                            pullToRefreshCallback
                                        }
                                        shouldShowNoRecordView={true}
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
                                        style={
                                            subscriberList?.length
                                                ? [
                                                      styles.shadowStyle,
                                                      styles.bgColor,
                                                  ]
                                                : null
                                        }
                                        shouldShowProgressBar={
                                            shouldShowProgressBar
                                        }
                                    />
                                </View>
                            }
                        </View>
                    </View>
                </View>
            </View>
        </>
    )
}

const styles = StyleSheet.create({
    rootContainer: {
        flex: 1,
        width: '100%',
        backgroundColor: COLORS.black,
    },
    root: {
        backgroundColor: COLORS.white,
        borderTopLeftRadius: 40,
        borderTopRightRadius: 40,
        overflow: 'hidden',
        flex: 1,
    },
    mainView: {
        flex: 1,
    },
    crossContainer: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingBottom: SPACE.lg,
        paddingHorizontal: SPACE._2xl,
    },
    manageSubscribersLabel: {
        fontSize: FONT_SIZE.sm,
    },
    viewStyle: {
        flex: 1,
        paddingTop: SPACE._3xl,
    },
    bottomSafeArea: {
        width: '100%',
        alignSelf: 'flex-end',
    },
})

export default SubscribersView
