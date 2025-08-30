import { COLORS, SPACE, STRINGS } from 'config'
import Strings from 'config/Strings'
import { Airport } from 'models/api_responses/SearchAirportsResponseModel'
import React, { FC, useCallback, useState } from 'react'
import { KeyboardAvoidingView, Platform, StyleSheet, View } from 'react-native'
import Dash from 'react-native-dash'
import { SearchField } from 'ui/components/atoms/search_field/SearchField'
import FlatListEmptyState from 'ui/components/organisms/flatlist_empty_state/FlatListEmptyState'
import { FlatListWithPb } from 'ui/components/organisms/flat_list/FlatListWithPb'
import ItemSearch from 'ui/components/organisms/item_search/ItemSearch'
import { GenericModal } from 'ui/components/templates/modal/GenericModal'
// import EmptyStateImage from 'assets/images/ic_notification_empty_state.svg'
import EmptyStateImage from 'ui/components/svgassets/IcNotificationEmptyState'
import SearchAirportCategoryHeader from 'ui/components/organisms/search_airport_category/SearchAirportCategory'

type props = {
    showModal: boolean
    onModalClose: () => void
    searchAirports: (text: string) => void
    loading: boolean
    filteredData: Airport[] | undefined
    didSelectItem: (item: Airport) => void
    errorMessage: string | undefined
    retryCallback: () => void
    onEndReached: () => void
    isAllDataLoaded: boolean
    sharedDataRef: React.MutableRefObject<string>
}

const SearchAirportView: FC<props> = ({
    showModal,
    onModalClose,
    searchAirports,
    loading,
    filteredData,
    didSelectItem,
    errorMessage,
    retryCallback,
    onEndReached,
    isAllDataLoaded,
    sharedDataRef,
}) => {
    const [searchText, setSearchText] = useState<string>('')
    const renderItem = useCallback(
        ({ item }: { item: Airport }) => {
            return (
                <>
                    <SearchAirportCategoryHeader
                        airportType={item.airportType}
                        sharedDataRef={sharedDataRef}
                    />
                    <ItemSearch
                        item={item}
                        didSelectItem={didSelectItem}
                        value={searchText}
                    />
                </>
            )
        },
        [didSelectItem, searchText, sharedDataRef]
    )
    return (
        <GenericModal visibility={showModal} hideSelf={onModalClose}>
            <KeyboardAvoidingView
                behavior={Platform.OS === 'ios' ? 'padding' : undefined}
                keyboardVerticalOffset={Platform.OS === 'ios' ? 40 : 0}
                style={styles.keyboardAvoidingView}
            >
                <View style={[styles.rootContainer]}>
                    <SearchField
                        placeholder={Strings.SearchAirport.placeholder}
                        onChangeText={(textToSearch?: string) => {
                            setSearchText(textToSearch ?? '')
                            searchAirports(textToSearch ?? '')
                        }}
                        leftIcon={true}
                        rightIcon={true}
                        style={styles.searchField}
                        onCancelPressed={onModalClose}
                    />
                    <FlatListWithPb
                        style={[styles.flatList]}
                        scrollEnabled={true}
                        shouldShowNoRecordView={true}
                        data={filteredData}
                        renderItem={renderItem}
                        error={errorMessage}
                        shouldShowProgressBar={loading}
                        retryCallback={retryCallback}
                        onEndReached={onEndReached}
                        isAllDataLoaded={isAllDataLoaded}
                        contentContainerStyle={{
                            paddingTop: SPACE.lg,
                            paddingHorizontal: SPACE.md,
                        }}
                        showsVerticalScrollIndicator={false}
                        keyboardShouldPersistTaps={'handled'}
                        ItemSeparatorComponent={() => (
                            <View>
                                <Dash
                                    style={styles.itemSeparator}
                                    dashThickness={0.5}
                                    dashGap={2}
                                    dashLength={4}
                                    dashColor={COLORS.theme?.interface[200]}
                                />
                            </View>
                        )}
                        noRecordFoundImage={
                            <FlatListEmptyState
                                title={
                                    searchText.length === 0
                                        ? STRINGS.emptyStates
                                              .emptyAirportErrorTitle
                                        : STRINGS.emptyStates
                                              .searchAirports_title
                                }
                                description={
                                    searchText.length === 0
                                        ? STRINGS.emptyStates
                                              .emptyAirportErrorDesc
                                        : STRINGS.emptyStates.searchAirport_desc
                                }
                                image={() => (
                                    <EmptyStateImage width={180} height={78} />
                                )}
                            />
                        }
                    />
                </View>
            </KeyboardAvoidingView>
        </GenericModal>
    )
}

export default SearchAirportView

const styles = StyleSheet.create({
    keyboardAvoidingView: {
        flex: 1,
    },
    rootContainer: {
        flex: 1,
        paddingTop: SPACE._3xl,
        paddingHorizontal: SPACE.lg,
    },
    searchField: {
        backgroundColor: COLORS.theme?.interface[100],
    },
    flatList: {
        flex: 1,
    },
    itemSeparator: {
        width: '100%',
        height: 0.5,
    },
})
