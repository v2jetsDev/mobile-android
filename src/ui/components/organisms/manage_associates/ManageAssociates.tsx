import React, {
    Dispatch,
    FC,
    SetStateAction,
    useCallback,
    useState,
} from 'react'
import AppMultiSelectList from '../app_multi_select/AppMultiSelect'
import { StyleSheet, View } from 'react-native'
import { COLORS, FONT_SIZE, SPACE, STRINGS } from 'config'
import ItemMultiSelect from '../item_multi_select/ItemMultiSelect'
import FlatListEmptyState from '../flatlist_empty_state/FlatListEmptyState'
// import EmptyStateImage from 'assets/images/ic_notification_empty_state.svg'
import EmptyStateImage from 'ui/components/svgassets/IcNotificationEmptyState'
import { MultiSelect } from 'models/MultiSelect'
import { useAssociatesApis } from 'repo/associates/AssociatesApis'
import SimpleToast from 'react-native-simple-toast'
import { usePreventDoubleTap } from 'hooks'
import { useAppSelector } from 'hooks/redux'
import { RootState } from 'stores/store'
import { EUserRoleName } from 'models/enums/EUserRoleName'
import { AppLabel, TEXT_TYPE } from 'ui/components/atoms/app_label/AppLabel'

type Props = {
    isMultiSelectAssociates: boolean
    setIsMultiSelectAssociates: Dispatch<SetStateAction<boolean>>
    setAssociates?: Dispatch<SetStateAction<MultiSelect[] | undefined>>
    associates?: MultiSelect[]
    isModify?: boolean
    bookingId?: number | undefined
    shouldShowProgressBar?: boolean
}
const ManageAssociates: FC<Props> = ({
    isMultiSelectAssociates,
    setIsMultiSelectAssociates,
    setAssociates,
    associates,
    isModify,
    bookingId,
    shouldShowProgressBar,
}) => {
    const { user } = useAppSelector((state: RootState) => state.auth)
    const { scopes } = useAppSelector((state: RootState) => state.general)
    const [selectedAssociates, setSelectedAssociates] = useState<MultiSelect[]>(
        associates ?? []
    )
    const [selectedAssociatesIds, setSelectedAssociatesIds] = useState<
        MultiSelect[]
    >([])
    const onAssociatesSelection = useCallback((_selectedIds: MultiSelect[]) => {
        setSelectedAssociatesIds(_selectedIds)
    }, [])
    const renderMultiSelectedAssociates = useCallback((item) => {
        return <ItemMultiSelect item={item} isSelected={item.isSelected} />
    }, [])

    const { request: updateAssociatesRequest, loading } =
        useAssociatesApis().updateBookingAssociate

    const updateAssociates = usePreventDoubleTap(async () => {
        let ids: number[] | undefined = associates
            ?.filter((e) => e.isSelected)
            .map((item) => item.id)
        const { hasError, dataBody, errorBody, statusCode } =
            await updateAssociatesRequest({
                bookingId: bookingId!,
                associateClients:
                    user?.roleName === EUserRoleName.CLIENT
                        ? ids ?? []
                        : [...(ids ?? []), user?.id!],
            })
        if (!hasError && dataBody !== undefined) {
            setIsMultiSelectAssociates(false)
        } else {
            if (statusCode !== 401) {
                SimpleToast.show(
                    errorBody ?? STRINGS.common.some_thing_bad_happened
                )
            }
        }
    })
    return (
        <AppMultiSelectList
            isVisible={isMultiSelectAssociates}
            closeModal={() => setIsMultiSelectAssociates(false)}
            selectedItems={selectedAssociatesIds}
            onSelectionChange={onAssociatesSelection}
            itemView={renderMultiSelectedAssociates}
            showsVerticalScrollIndicator={false}
            data={associates}
            shouldShowProgressBar={shouldShowProgressBar}
            noRecordFoundImage={
                <FlatListEmptyState
                    title={STRINGS.emptyStates.searchAirports_title}
                    image={() => <EmptyStateImage width={180} height={78} />}
                />
            }
            selectedItemsCallBack={(_item) => {
                selectedAssociates?.filter((item, index) => {
                    if (item.id === _item.id) {
                        item.isSelected = !item.isSelected
                        selectedAssociates.splice(index, 1, item)
                    }
                })
                setSelectedAssociates(selectedAssociates)
                setAssociates?.(selectedAssociates)
            }}
            ListHeaderComponent={() => (
                <AppLabel
                    text={STRINGS.ManageAssociates.modal_text}
                    numberOfLines={0}
                    textType={TEXT_TYPE.SEMI_BOLD}
                    style={styles.listHeaderComponent}
                />
            )}
            ItemSeparatorComponent={() => <View style={styles.itemSeparator} />}
            style={[styles.multiListStyle]}
            isModify={isModify}
            onModifyCallback={updateAssociates}
            buttonLoader={loading}
            disableBtn={scopes?.includes('associate-client')}
            disableSelection={scopes?.includes('associate-client')}
        />
    )
}
export default ManageAssociates
const styles = StyleSheet.create({
    itemSeparator: {
        backgroundColor: COLORS.theme?.interface['200'],
        height: 1,
    },
    multiListStyle: {
        marginHorizontal: SPACE._2xl,
        marginTop: SPACE.lg,
    },
    listHeaderComponent: {
        fontSize: FONT_SIZE.xs,
        textAlign: 'center',
        marginBottom: 4,
        marginTop: SPACE.lg,
    },
})
