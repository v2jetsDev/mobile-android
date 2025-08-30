import { COLORS, FONT_SIZE, SPACE, STRINGS } from 'config'
import React, { FC, useCallback, useState } from 'react'
import {
    ActivityIndicator,
    Pressable,
    StyleSheet,
    useWindowDimensions,
    View,
} from 'react-native'
import { AppLabel, TEXT_TYPE } from 'ui/components/atoms/app_label/AppLabel'
import { GenericModal } from 'ui/components/templates/modal/GenericModal'
// import Cross from 'assets/images/cross.svg'
import Cross from 'ui/components/svgassets/Cross'
import { FlatListWithPb } from 'ui/components/organisms/flat_list/FlatListWithPb'
import { Notification } from 'models/api_responses/NotificationsResponseModel'
import { ItemNotification } from 'ui/components/organisms/item_notification/ItemNotification'
import Dash from 'react-native-dash'
import FlatListEmptyState from 'ui/components/organisms/flatlist_empty_state/FlatListEmptyState'
// import EmptyStateImage from 'assets/images/ic_notification_empty_state.svg'
import EmptyStateImage from 'ui/components/svgassets/IcNotificationEmptyState'
import { RootState } from 'stores/store'
import { useAppSelector } from 'hooks/redux'
// import Trash from 'assets/images/trash.svg'
import Trash from '../../../components/svgassets/Trash'
import { SwipeRow } from 'react-native-swipe-list-view'

type Props = {
    showModal: boolean
    onModalClose: () => void
    shouldShowProgressBar: boolean
    onEndReached: () => void
    pullToRefreshCallback: (onComplete: () => void) => void
    isAllDataLoaded: boolean
    notifications: Notification[] | undefined
    didReadNotification: (
        notification: Notification,
        callback?: () => void,
        shouldShowToast?: boolean
    ) => void
    navigateToScreen: (notification: Notification) => void
    errorMessage: string | undefined
    retryCallback: () => void
    handleDeleteAllNotification?: () => void
    deleteAllLoader?: boolean
    deleteNotification?: (
        notification: Notification,
        shouldShowLoader: boolean
    ) => void
    deleteNotificationLoading?: boolean
}

export const NotificationsView: FC<Props> = ({
    showModal,
    onModalClose,
    shouldShowProgressBar,
    isAllDataLoaded,
    onEndReached,
    pullToRefreshCallback,
    notifications,
    didReadNotification,
    navigateToScreen,
    errorMessage,
    retryCallback,
    handleDeleteAllNotification,
    deleteAllLoader,
    deleteNotification,
    deleteNotificationLoading,
}) => {
    const { isGuest } = useAppSelector((state: RootState) => state.general)
    const [itemToDelete, setItemToDelete] = useState<number>(0)
    const { width: screenWidth } = useWindowDimensions()
    const renderItem = useCallback(
        ({ item, index }: { item: Notification; index: number }) => {
            return (
                <SwipeRow
                    disableRightSwipe={true}
                    rightOpenValue={-70}
                    rightActionValue={-screenWidth}
                    rightActivationValue={-200}
                    onRightActionStatusChange={() => {
                        //this prop is mandatory to be called
                    }}
                    onSwipeValueChange={(data) => {
                        if (Math.ceil(data.value) === -screenWidth) {
                            setItemToDelete(index)
                            deleteNotification?.(item, false)
                        }
                    }}
                >
                    <Pressable
                        style={[styles.deleteContainer]}
                        onPress={() => {
                            !deleteNotificationLoading &&
                                deleteNotification?.(item, true)
                        }}
                    >
                        {deleteNotificationLoading && itemToDelete === index ? (
                            <ActivityIndicator
                                testID="initial-loader"
                                size="small"
                                color={COLORS.white}
                                style={[styles.initialPb]}
                            />
                        ) : (
                            <Trash
                                width={25}
                                height={25}
                                fill={COLORS.white}
                            />
                        )}
                    </Pressable>
                    <ItemNotification
                        notification={item}
                        didReadNotification={didReadNotification}
                        navigateToScreen={() => {
                            navigateToScreen(item)
                        }}
                        deleteLoader={deleteNotificationLoading}
                    />
                </SwipeRow>
            )
        },
        [
            deleteNotification,
            deleteNotificationLoading,
            didReadNotification,
            itemToDelete,
            navigateToScreen,
            screenWidth,
        ]
    )

    return (
        <>
            <GenericModal
                visibility={showModal}
                hideSelf={onModalClose}
                screenProps={{
                    bottomSafeAreaColor: COLORS.theme?.interface['50'],
                }}
            >
                <View style={styles.rootContainer}>
                    <View style={styles.headerContainer}>
                        <AppLabel
                            style={styles.notification}
                            text={STRINGS.notifications.title}
                            textType={TEXT_TYPE.BOLD}
                        />
                        <Pressable style={styles.cross} onPress={onModalClose}>
                            <Cross
                                width={22}
                                height={22}
                                fill={COLORS.black}
                                onPress={onModalClose}
                            />
                        </Pressable>
                    </View>
                    <FlatListWithPb
                        data={isGuest ? [] : notifications}
                        renderItem={renderItem}
                        horizontal={false}
                        style={styles.list}
                        shouldShowProgressBar={shouldShowProgressBar}
                        isAllDataLoaded={isAllDataLoaded}
                        bounces={false}
                        onEndReached={onEndReached}
                        error={errorMessage}
                        retryCallback={retryCallback}
                        pullToRefreshCallback={pullToRefreshCallback}
                        scrollEnabled={true}
                        showsVerticalScrollIndicator={false}
                        ItemSeparatorComponent={() => (
                            <Dash
                                style={[styles.itemSeparator]}
                                dashThickness={0.5}
                                dashGap={2}
                                dashLength={4}
                                dashColor={COLORS.theme?.interface[200]}
                            />
                        )}
                        contentContainerStyle={[
                            {
                                paddingTop: SPACE.lg,
                                paddingBottom: SPACE.md,
                            },
                        ]}
                        noRecordFoundImage={
                            <FlatListEmptyState
                                title={STRINGS.emptyStates.notifications_title}
                                description={
                                    STRINGS.emptyStates.notification_desc
                                }
                                image={() => (
                                    <EmptyStateImage width={180} height={78} />
                                )}
                            />
                        }
                    />
                </View>

                {(notifications?.length ?? 0) > 0 && (
                    <View
                        style={{
                            backgroundColor: COLORS.theme?.interface['50'],
                            borderTopWidth: 0.5,
                            borderTopColor: COLORS.theme?.interface['200'],
                            paddingHorizontal: SPACE.lg,
                            paddingVertical: SPACE.md,
                        }}
                    >
                        {!deleteAllLoader ? (
                            <Pressable onPress={handleDeleteAllNotification}>
                                <AppLabel
                                    text={'Clear All'}
                                    textType={TEXT_TYPE.SEMI_BOLD}
                                    style={{
                                        color: COLORS.red2,
                                        fontSize: FONT_SIZE.xs,
                                        alignSelf: 'flex-end',
                                    }}
                                />
                            </Pressable>
                        ) : (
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
                    </View>
                )}
            </GenericModal>
        </>
    )
}

const styles = StyleSheet.create({
    rootContainer: {
        flex: 1,
        paddingTop: SPACE._3xl,
    },
    cross: {
        paddingVertical: SPACE._2xs,
        paddingLeft: SPACE._2xs,
    },
    headerContainer: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingHorizontal: SPACE._2xl,
    },
    notification: {
        fontSize: FONT_SIZE.lg,
    },
    dashedSeparator: {
        paddingLeft: 10,
        marginVertical: SPACE.lg,
        borderStyle: 'dashed',
        borderRadius: 1,
        borderWidth: 1,
        margin: SPACE._3xl,
    },
    list: {
        flex: 1,
        marginTop: SPACE.xl,
    },
    itemSeparator: {
        marginHorizontal: SPACE._2xl,
        height: 0.5,
        borderStyle: 'solid',
    },
    initialPb: {
        width: 25,
        height: 25,
        right: 20,
        justifyContent: 'center',
        alignItems: 'center',
        alignSelf: 'flex-end',
        backgroundColor: COLORS.transparent,
    },
    deleteContainer: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'flex-end',
        backgroundColor: COLORS.red2,
        paddingVertical: 30,
    },
})
