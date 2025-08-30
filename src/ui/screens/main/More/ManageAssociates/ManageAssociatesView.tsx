import React, { FC, useCallback, useState } from 'react'
import Screen from 'ui/components/atoms/Screen'
import { StyleSheet, View } from 'react-native'
import { TEXT_TYPE } from 'ui/components/atoms/app_label/AppLabel'
import { COLORS, SPACE, STRINGS } from 'config'
import { LinkButton } from 'ui/components/atoms/link_button/LinkButton'
// import Add from 'assets/images/add.svg'
import Add from 'ui/components/svgassets/Add'
import { shadowStyleProps } from 'utils/Util'
import { FlatListWithPb } from 'ui/components/organisms/flat_list/FlatListWithPb'
import ItemAssociate from 'ui/components/organisms/item_associate/ItemAssociate'
import AddAssociatesController from './AddAssociates/AddAssociatesController'
import { Associate } from 'models/api_responses/GetAssociatesResponseModel'
import FlatListEmptyState from 'ui/components/organisms/flatlist_empty_state/FlatListEmptyState'
// import EmptyStateImage from 'assets/images/ic_notification_empty_state.svg'
import EmptyStateImage from 'ui/components/svgassets/IcNotificationEmptyState'
import { useAppSelector } from 'hooks/redux'
import { RootState } from 'stores/store'

type Props = {
    Associates: Associate[] | undefined
    shouldShowProgressBar: boolean
    pullToRefreshCallback: (onComplete: () => void) => void
    onDelete: (item: Associate) => void
}
const ManageAssociatesView: FC<Props> = ({
    Associates,
    shouldShowProgressBar,
    pullToRefreshCallback,
    onDelete,
}) => {
    const [showModal, setShowModal] = useState(false)
    const { scopes } = useAppSelector((state: RootState) => state.general)
    const [onModifyAssociate, setOnModifyAssociate] = useState<Associate>({})
    const renderAssociate = useCallback(
        ({ item, index }: { item: Associate; index: number }) => {
            return (
                <ItemAssociate
                    item={item}
                    index={index}
                    onEdit={(e: Associate) => {
                        setOnModifyAssociate(e)
                        setShowModal(true)
                    }}
                    onDelete={() => {
                        onDelete?.(item)
                    }}
                    containerStyle={
                        index === 0
                            ? {
                                  borderTopLeftRadius: 10,
                                  borderTopRightRadius: 10,
                              }
                            : null
                    }
                    disabled={
                        scopes?.includes('associate-client') ? true : false
                    }
                />
            )
        },
        [onDelete, scopes]
    )
    return (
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
                        backgroundColor: COLORS.theme?.secondaryBackground,
                    },
                ]}
            >
                <LinkButton
                    text={STRINGS.ManageAssociates.add_associates}
                    leftIcon={() =>  <Add />}
                    textType={TEXT_TYPE.BOLD}
                    onPress={() => {
                        setOnModifyAssociate({})
                        setShowModal(true)
                    }}
                    disabled={
                        scopes?.includes('associate-client') ? true : false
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
                    data={Associates}
                    showsVerticalScrollIndicator={false}
                    renderItem={renderAssociate}
                    ItemSeparatorComponent={() => (
                        <View style={styles.itemSeparator} />
                    )}
                    isAllDataLoaded={true}
                    style={
                        Associates?.length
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
            {showModal && (
                <AddAssociatesController
                    onModalClose={() => setShowModal(false)}
                    showModal={showModal}
                    onModifyAssociate={onModifyAssociate}
                />
            )}
        </Screen>
    )
}
export default ManageAssociatesView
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
