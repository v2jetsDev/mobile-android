import { COLORS, SPACE, STRINGS } from 'config'
import { Associate } from 'models/api_responses/GetAssociatesResponseModel'
import Screen from 'ui/components/atoms/Screen'
import React, { FC, useCallback } from 'react'
import { StyleSheet, View } from 'react-native'
import { FlatListWithPb } from 'ui/components/organisms/flat_list/FlatListWithPb'
// import EmptyStateImage from 'assets/images/ic_notification_empty_state.svg'
import EmptyStateImage from 'ui/components/svgassets/IcNotificationEmptyState'
import FlatListEmptyState from 'ui/components/organisms/flatlist_empty_state/FlatListEmptyState'
import { shadowStyleProps } from 'utils/Util'
import ItemClient from 'ui/components/organisms/item_client/ItemClient'

type Props = {
    Clients: Associate[] | undefined
    shouldShowProgressBar: boolean
    pullToRefreshCallback: (onComplete: () => void) => void
    onSwitchClient: (item: Associate) => void
}
const SwitchAccountView: FC<Props> = ({
    Clients,
    shouldShowProgressBar,
    pullToRefreshCallback,
    onSwitchClient,
}) => {
    const renderClient = useCallback(
        ({ item }: { item: Associate; index: number }) => {
            return <ItemClient onSwitchClient={onSwitchClient} item={item} />
        },
        [onSwitchClient]
    )
    return (
        <Screen style={styles.container} requiresSafeArea={false}>
            <View style={styles.listWrapper}>
                <FlatListWithPb
                    data={Clients}
                    showsVerticalScrollIndicator={false}
                    renderItem={renderClient}
                    ItemSeparatorComponent={() => (
                        <View style={styles.itemSeparator} />
                    )}
                    isAllDataLoaded={true}
                    style={
                        Clients?.length
                            ? [styles.shadowStyle, styles.bgColor]
                            : null
                    }
                    pullToRefreshCallback={pullToRefreshCallback}
                    shouldShowNoRecordView={true}
                    noRecordFoundImage={
                        <FlatListEmptyState
                            title={STRINGS.emptyStates.searchAirports_title}
                            image={() => (
                                <EmptyStateImage width={180} height={78} />
                            )}
                        />
                    }
                    shouldShowProgressBar={shouldShowProgressBar}
                />
            </View>
        </Screen>
    )
}
export default SwitchAccountView
const styles = StyleSheet.create({
    container: {
        flex: 1,
        padding: SPACE.lg,
    },
    listWrapper: {
        flexShrink: 1,
        marginVertical: SPACE.lg,
        borderRadius: 10,
        overflow: 'hidden',
    },
    itemSeparator: {
        borderColor: COLORS.theme?.interface['200'],
        borderBottomWidth: 0.7,
    },
    bgColor: {
        backgroundColor: COLORS.theme?.primaryBackground,
    },
    shadowStyle: {
        borderRadius: 10,
        ...shadowStyleProps,
    },
})
