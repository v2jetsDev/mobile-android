/* eslint-disable @typescript-eslint/no-shadow */
import { useNavigation } from '@react-navigation/native'
import { StackNavigationProp } from '@react-navigation/stack'
import React, { FC, useEffect, useLayoutEffect, useState } from 'react'
import { HomeStackParamList } from 'routes/HomeStack'
import HeaderLeftTextWithIcon from 'ui/components/headers/header_left_text_with_icon/HeaderLeftTextWithIcon'
import HeaderTitle from 'ui/components/headers/header_title/HeaderTitle'
import MeetTheFleetView from './MeetTheFleetView'
// import Left from 'assets/images/left.svg'
import Left from 'ui/components/svgassets/Left'
import { STRINGS } from 'config'
import { useAircraftApis } from 'repo/aircraft/AircraftApis'
import AircraftDetailsController from '../aircraft_details/AircraftDetailsController'
import { Fleet } from 'models/api_responses/GetFleetResponseModel'
import { usePaginatedApi } from 'hooks/usePaginatedApi'

type props = {}
type HomeNavigationProp = StackNavigationProp<HomeStackParamList, 'Home'>

const MeetTheFleetController: FC<props> = ({}) => {
    const [shouldShowAircraftDetails, setShouldShowAircraftDetails] =
        useState<boolean>(false)
    const [fleet, setFleet] = useState<Fleet>()
    const [fleetData, setFleetData] = useState<Fleet[]>()
    const navigation = useNavigation<HomeNavigationProp>()
    const {
        isLoading,
        request: getAircraftFleet,
        isAllDataLoaded,
        onEndReached,
        onPullToRefresh,
        refetchDataFromStart,
        errorMessage,
    } = useAircraftApis().getFleets(
        usePaginatedApi,
        setFleetData,
        { displayOnMeetTheFleet: true },
        {
            paginate: true,
        }
    )
    useLayoutEffect(() => {
        navigation.setOptions({
            headerTitle: () => <HeaderTitle text={'Meet the Fleet'} />,
            headerLeft: () => (
                <HeaderLeftTextWithIcon
                    icon={() =>  <Left width={12} height={12} />}
                    text={STRINGS.common.back_btn}
                    onPress={() => {
                        navigation.goBack()
                    }}
                />
            ),
        })
    }, [navigation])

    const onPressAircraft = (fleet: Fleet) => {
        setFleet(fleet)
        setShouldShowAircraftDetails(true)
    }
    useEffect(() => {
        getAircraftFleet()
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [])

    return (
        <>
            <MeetTheFleetView
                onPressAircraft={onPressAircraft}
                fleetData={fleetData ?? undefined}
                shouldShowProgressBar={isLoading}
                errorMessage={errorMessage}
                retryCallback={refetchDataFromStart}
                pullToRefreshCallback={onPullToRefresh}
                onEndReached={onEndReached}
                isAllDataLoaded={isAllDataLoaded}
            />
            <AircraftDetailsController
                onModalClose={() => {
                    setShouldShowAircraftDetails(false)
                }}
                showModal={shouldShowAircraftDetails}
                fleet={fleet ?? {}}
            />
        </>
    )
}

export default MeetTheFleetController
