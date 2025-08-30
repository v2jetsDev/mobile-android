import { View, StyleSheet, Pressable } from 'react-native'
import React, { FC, useCallback, useEffect } from 'react'
import { COLORS, FONT_SIZE, SPACE, STRINGS } from 'config'
import Strings from 'config/Strings'
import { AppLabel, TEXT_TYPE } from 'ui/components/atoms/app_label/AppLabel'
import { GenericModal } from 'ui/components/templates/modal/GenericModal'
// import Cross from 'assets/images/cross.svg'
import Cross from 'ui/components/svgassets/Cross'
import Trash from '../../../components/svgassets/Trash'
import { FlatListWithPb } from 'ui/components/organisms/flat_list/FlatListWithPb'
import Separator, { Type } from 'ui/components/atoms/separator/Separator'
import { DocumentPicker } from '../More/FrequentFliers/AddFrequentFliers/AddFrequentFliersView'
import { Asset } from 'react-native-image-picker'
// import EmptyState from 'assets/images/ic_notification_empty_state.svg'
import EmptyState from 'ui/components/svgassets/IcNotificationEmptyState'

type props = {
    onModalClose: () => void
    showModal: boolean
    selectedFiles: DocumentPicker[]
    onDeleteItem: (file: DocumentPicker) => void
    navigateToDocumentView: (document: DocumentPicker) => void
}

const SelectedFilesView: FC<props> = ({
    showModal,
    onModalClose,
    selectedFiles,
    onDeleteItem,
    navigateToDocumentView,
}) => {
    // const safeAreaInset = useSafeAreaInsets()
    const SeparatorComp = () => (
        <Separator
            type={Type.HORIZONTAL}
            thickness={0.7}
            color={COLORS.theme?.interface['200']}
        />
    )

    const renderItem = useCallback(
        ({ item }: { item: DocumentPicker }) => {
            // eslint-disable-next-line @typescript-eslint/no-unused-vars
            const isAsset = (props: unknown): props is Asset =>
                Object.prototype.hasOwnProperty.call(props, 'base64')
            let name: string = ''

            name = item.original ? item.original.fileURL : item.name
            return (
                <Pressable
                    style={[styles.itemContainer]}
                    onPress={() => navigateToDocumentView(item)}
                >
                    <AppLabel
                        text={
                            name?.length > 40
                                ? name.substring(0, 40 - 3) + '...'
                                : name
                        }
                        style={{
                            fontSize: FONT_SIZE._2xs,
                        }}
                    />
                    <Pressable
                        style={[styles.crossContainer]}
                        onPress={() => onDeleteItem(item)}
                    >
                        <Trash
                            width={18}
                            height={18}
                            fill={COLORS.black}
                            onPress={() => onDeleteItem(item)}
                        />
                    </Pressable>
                </Pressable>
            )
        },
        [navigateToDocumentView, onDeleteItem]
    )

    useEffect(() => {
        if (selectedFiles.length === 0) {
            onModalClose()
        }
    }, [onModalClose, selectedFiles])

    return (
        <GenericModal visibility={showModal} hideSelf={onModalClose}>
            <>
                <View style={styles.topView}>
                    <View style={[styles.titleContainer]}>
                        <AppLabel
                            style={styles.title}
                            text={Strings.selectedFiles.selectedFiles}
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
                    style={styles.list}
                    scrollEnabled={true}
                    data={selectedFiles}
                    renderItem={renderItem}
                    keyExtractor={(item) => item.uri!}
                    ItemSeparatorComponent={SeparatorComp}
                    noRecordFoundText={STRINGS.selectedFiles.noDocumentFound}
                    noRecordFoundImage={ <EmptyState />}
                />
            </>
        </GenericModal>
    )
}

export default SelectedFilesView

const styles = StyleSheet.create({
    topView: {
        paddingTop: SPACE._3xl,
        paddingHorizontal: SPACE._2xl,
    },
    titleContainer: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
    },
    title: {
        fontSize: FONT_SIZE.sm,
    },
    crossContainer: {
        paddingVertical: SPACE.sm,
        paddingLeft: SPACE.sm,
    },
    list: {
        width: '100%',
        flex: 1,
    },
    itemContainer: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingHorizontal: SPACE._2xl,
        paddingVertical: SPACE.xs,
    },
})
