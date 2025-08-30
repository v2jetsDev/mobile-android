import React, { FC, useCallback } from 'react'
import { Dimensions, Pressable, StyleSheet, View } from 'react-native'
import { AppLabel, TEXT_TYPE } from 'ui/components/atoms/app_label/AppLabel'
import { GenericModal } from 'ui/components/templates/modal/GenericModal'
// import Cross from 'assets/images/cross.svg'
import Cross from 'ui/components/svgassets/Cross'

import { COLORS, FONT_SIZE, SPACE } from 'config'
import Strings from 'config/Strings'
import ItemAircraftType from 'ui/components/organisms/item_aircraft_type/ItemAircraftType'
import { FlatListWithPb } from 'ui/components/organisms/flat_list/FlatListWithPb'
import BottomViewWithButton from 'ui/components/atoms/bottom_view_with_button/BottomViewWithButton'
import { useSafeAreaInsets } from 'react-native-safe-area-context'
import { shadowStyleProps } from 'utils/Util'
import { AircraftType } from 'models/api_responses/GetAircraftTypeResponseModel'
// import EmptyStateImage from 'assets/images/ic_trips_empty_state.svg'
import EmptyStateImage from 'ui/components/svgassets/IcTripsEmptyState'
import FlatListEmptyState from 'ui/components/organisms/flatlist_empty_state/FlatListEmptyState'
import SimpleToast from 'react-native-simple-toast'

type props = {
    onModalClose: () => void
    showModal: boolean
    onPress?: (selectedAircrafts: AircraftType[]) => void
    aircrafttypes: AircraftType[] | undefined
    shouldShowProgressBar: boolean
    pullToRefreshCallback: (onComplete: () => void) => void
    errorMessage: string | undefined
    retryCallback: () => void
    updateAircraftTypes: (item: AircraftType) => void
    aircraftItemKey: number
}

const AircraftTypeView: FC<props> = ({
    aircrafttypes,
    showModal,
    onModalClose,
    onPress,
    errorMessage,
    shouldShowProgressBar,
    pullToRefreshCallback,
    retryCallback,
    updateAircraftTypes,
    aircraftItemKey,
}) => {
    const safeAreaInset = useSafeAreaInsets()
    const renderItem = useCallback(
        ({ item }: { item: AircraftType }) => {
            return (
                <View style={[styles.fleetContainer, { ...shadowStyleProps }]}>
                    <ItemAircraftType
                        item={item}
                        onPress={(_item: AircraftType) =>
                            updateAircraftTypes(_item)
                        }
                    />
                </View>
            )
        },
        [updateAircraftTypes]
    )

    return (
        <GenericModal visibility={showModal} hideSelf={onModalClose}>
            <View style={{ flex: 1 }}>
                <View style={styles.topView}>
                    <View style={[styles.titleContainer]}>
                        <AppLabel
                            style={styles.title}
                            text={Strings.aircraftType.topHeading}
                            textType={TEXT_TYPE.SEMI_BOLD}
                        />
                        <Pressable
                            style={[styles.crossContainer]}
                            onPress={onModalClose}
                        >
                            <Cross
                                width={22}
                                height={22}
                                fill={COLORS.black}
                                onPress={onModalClose}
                            />
                        </Pressable>
                    </View>
                </View>
                <FlatListWithPb
                    data={aircrafttypes}
                    renderItem={renderItem}
                    horizontal={false}
                    shouldShowProgressBar={shouldShowProgressBar}
                    scrollEnabled={true}
                    extraData={aircraftItemKey}
                    shouldShowNoRecordView={true}
                    noRecordFoundImage={
                        <FlatListEmptyState
                            title={Strings.emptyStates.aircraft_classes_title}
                            image={() => (
                               <EmptyStateImage width={180} height={78} />
                            )}
                        />
                    }
                    showsVerticalScrollIndicator={false}
                    ItemSeparatorComponent={() => <View />}
                    numColumns={2}
                    error={errorMessage}
                    isAllDataLoaded={true}
                    retryCallback={retryCallback}
                    pullToRefreshCallback={pullToRefreshCallback}
                    style={{ flex: 1, paddingHorizontal: SPACE.md }}
                    contentContainerStyle={styles.contentContainerStyle}
                />
                {aircrafttypes?.length! > 0 && aircrafttypes !== undefined && (
                    <BottomViewWithButton
                        text={Strings.aircraftType.continue.toUpperCase()}
                        onPress={() => {
                            if ((aircrafttypes?.length ?? 0) > 0) {
                                const selectedAircraft = aircrafttypes?.filter(
                                    (item) => item.isSelected
                                )
                                onPress?.(selectedAircraft)
                                onModalClose()
                            } else {
                                SimpleToast.show(
                                    'Please Select at least one aircraft class'
                                )
                            }
                        }}
                        containerStyle={
                            safeAreaInset.bottom <= 0
                                ? { paddingBottom: SPACE.lg }
                                : undefined
                        }
                    />
                )}
            </View>
        </GenericModal>
    )
}

export default AircraftTypeView

const styles = StyleSheet.create({
    rootContainer: {
        flex: 1,
    },
    topView: {
        paddingTop: SPACE._3xl,
        paddingHorizontal: SPACE._2xl,
    },
    contentContainerStyle: {
        marginTop: SPACE.lg,
        paddingBottom: SPACE.md,
    },
    titleContainer: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
    },
    title: {
        fontSize: FONT_SIZE.sm,
    },
    fleetContainer: {
        width: Dimensions.get('window').width / 2.15,
    },
    crossContainer: {
        paddingVertical: SPACE.sm,
        paddingLeft: SPACE.sm,
    },
})
