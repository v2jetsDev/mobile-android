import { View, StyleSheet, Dimensions } from 'react-native'
import React, { FC, useCallback } from 'react'
import { FONT_SIZE, SPACE, STRINGS } from 'config'
import { AppLabel, TEXT_TYPE } from 'ui/components/atoms/app_label/AppLabel'
import Strings from 'config/Strings'
import { FlatListWithPb } from 'ui/components/organisms/flat_list/FlatListWithPb'
import ItemFleet from 'ui/components/organisms/item_fleet/ItemFleet'
import { Fleet } from 'models/api_responses/GetFleetResponseModel'
import Screen from 'ui/components/atoms/Screen'
import FlatListEmptyState from 'ui/components/organisms/flatlist_empty_state/FlatListEmptyState'
// import EmptyStateImage from 'assets/images/ic_notification_empty_state.svg'
import EmptyStateImage from 'ui/components/svgassets/IcNotificationEmptyState'

type props = {
    onPressAircraft: (fleet: Fleet) => void
    fleetData: Fleet[] | undefined
    shouldShowProgressBar: boolean
    onEndReached: () => void
    pullToRefreshCallback: (onComplete: () => void) => void
    isAllDataLoaded: boolean
    errorMessage: string | undefined
    retryCallback: () => void
}

const MeetTheFleetView: FC<props> = ({
    onPressAircraft,
    fleetData,
    shouldShowProgressBar,
    isAllDataLoaded,
    onEndReached,
    pullToRefreshCallback,
    errorMessage,
    retryCallback,
}) => {
    const renderItem = useCallback(
        ({ item }: { item: Fleet }) => {
            return (
                <>
                    <View style={[styles.fleetContainer]}>
                        <ItemFleet
                            item={item}
                            onPressAircraft={onPressAircraft}
                        />
                    </View>
                </>
            )
        },
        [onPressAircraft]
    )

    return (
        <Screen style={styles.container} requiresSafeArea={false}>
            <FlatListWithPb
                data={fleetData}
                renderItem={renderItem}
                horizontal={false}
                ListHeaderComponent={() => (
                    <AppLabel
                        text={Strings.meetTheFleet.topTitle}
                        numberOfLines={0}
                        textType={TEXT_TYPE.SEMI_BOLD}
                        style={[styles.topTitle]}
                    />
                )}
                shouldShowProgressBar={shouldShowProgressBar}
                scrollEnabled={true}
                listKey="2"
                shouldShowNoRecordView={true}
                noRecordFoundImage={
                    <FlatListEmptyState
                        title={STRINGS.emptyStates.searchAirports_title}
                        image={() => (
                            <EmptyStateImage width={180} height={78} />
                        )}
                    />
                }
                showsVerticalScrollIndicator={false}
                ItemSeparatorComponent={() => <View />}
                numColumns={2}
                error={errorMessage}
                retryCallback={retryCallback}
                isAllDataLoaded={isAllDataLoaded}
                onEndReached={onEndReached}
                pullToRefreshCallback={pullToRefreshCallback}
                style={{ flex: 1 }}
                contentContainerStyle={[
                    {
                        paddingHorizontal: SPACE.lg,
                    },
                ]}
            />
        </Screen>
    )
}

export default MeetTheFleetView

const styles = StyleSheet.create({
    container: {
        flex: 1,
    },
    topTitle: {
        fontSize: FONT_SIZE.sm,
        marginTop: SPACE._2xl,
        paddingBottom: SPACE.lg,
    },
    fleetContainer: {
        marginBottom: SPACE._2xs,
        width: Dimensions.get('window').width / 2.1,
    },
})
