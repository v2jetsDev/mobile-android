import React, { FC, useEffect, useRef, useState } from 'react'
import SearchAirportView from './SearchAirportView'
import { Airport } from 'models/api_responses/SearchAirportsResponseModel'
import { useAirportApis } from 'repo/airport/AirportApis'
import { usePaginatedApi } from 'hooks/usePaginatedApi'
import { useAppSelector } from 'hooks/redux'
import { RootState } from 'stores/store'

type props = {
    onModalClose: () => void
    showModal: boolean
    didSelectItem: (item: Airport) => void
}

const SearchAirportController: FC<props> = ({
    onModalClose,
    showModal,
    didSelectItem,
}) => {
    const { user } = useAppSelector((state: RootState) => state.auth)

    const [filteredData, setFilteredData] = useState<Airport[] | undefined>([])
    const [searchKeyword, setSearchKeyword] = useState<string>('')
    let sharedDataRef = useRef('')
    const {
        isLoading,
        errorMessage,
        refetchDataFromStart,
        onEndReached,
        isAllDataLoaded,
    } = useAirportApis().getSearchedAirports(
        usePaginatedApi,
        setFilteredData,
        {
            keyword: searchKeyword,
            clientId: user?.id,
        },
        { limit: 15 }
    )

    useEffect(() => {
        refetchDataFromStart()
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [searchKeyword])

    const searchAirports = (text: string) => {
        sharedDataRef.current = ''
        setSearchKeyword(text.trim())
    }

    useEffect(() => {
        if (showModal) {
            refetchDataFromStart()
        }
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [showModal])

    return (
        <SearchAirportView
            showModal={showModal}
            onModalClose={() => {
                setFilteredData([])
                sharedDataRef.current = ''
                setSearchKeyword('')
                onModalClose()
            }}
            searchAirports={searchAirports}
            loading={isLoading}
            filteredData={filteredData}
            errorMessage={errorMessage}
            retryCallback={refetchDataFromStart}
            onEndReached={onEndReached}
            isAllDataLoaded={isAllDataLoaded}
            didSelectItem={(item) => {
                didSelectItem(item)
                setFilteredData([])
                sharedDataRef.current = ''
                setSearchKeyword('')
                onModalClose()
            }}
            sharedDataRef={sharedDataRef}
        />
    )
}

export default SearchAirportController
