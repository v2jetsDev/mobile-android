import { EVENT, STRINGS } from 'config'
import React, { useCallback, useEffect, useLayoutEffect, useState } from 'react'
import HeaderLeftTextWithIcon from 'ui/components/headers/header_left_text_with_icon/HeaderLeftTextWithIcon'
import FrequentFliersView from './FrequentFliersView'
// import LeftArrow from 'assets/images/left.svg'
import LeftArrow from 'ui/components/svgassets/Left'
import HeaderTitle from 'ui/components/headers/header_title/HeaderTitle'
import { StackNavigationProp } from '@react-navigation/stack'
import { HomeStackParamList } from 'routes/HomeStack'
import { RouteProp, useNavigation, useRoute } from '@react-navigation/native'
import { useFrequentFliersApis } from 'repo/fliers/FrequentFliersApis'
import { PassengerTabParamList } from 'routes/PassengerTabParamList'
import { Flier } from 'models/api_responses/GetFliersResponseModel'
import { usePaginatedApi } from 'hooks/usePaginatedApi'
import { usePreventDoubleTap } from 'hooks'
import SimpleToast from 'react-native-simple-toast'
import EventBus from 'react-native-event-bus'
import { useAppSelector } from 'hooks/redux'
import { RootState } from 'stores/store'

export type ChangePasswordNavigation = StackNavigationProp<
    HomeStackParamList,
    'FrequentFliers'
>
type PassengerRouteProp = RouteProp<PassengerTabParamList, 'PassengerListing'>

const FrequentFliersController = () => {
    const route = useRoute<PassengerRouteProp>()
    const [flierData, setFlierData] = useState<Flier[] | undefined>(undefined)
    const { client } = useAppSelector((state: RootState) => state.general)
    const [passengerItemKey, setPassengerItemKey] = useState<number>(0)
    const {
        isLoading,
        request: getFliersRequest,
        isAllDataLoaded,
        onEndReached,
        onPullToRefresh,
        refetchDataFromStart,
        errorMessage,
    } = useFrequentFliersApis().getFliers(
        usePaginatedApi,
        setFlierData,
        { clientId: client?.clientId ?? undefined },
        {
            paginate:
                (route?.params?.updatedFliers?.length ?? 0) > 0 ? false : true,
            limit: 20,
            page: 1,
        }
    )
    const { request: deleteFrequentFlyer, loading } =
        useFrequentFliersApis().deleteFlyer

    const navigation = useNavigation<ChangePasswordNavigation>()
    useLayoutEffect(() => {
        navigation.setOptions({
            headerLeft: () => (
                <HeaderLeftTextWithIcon
                    text={STRINGS.common.back_btn}
                    icon={() => <LeftArrow width={12} height={12} />}
                    onPress={() => navigation.goBack()}
                />
            ),
            headerTitle: () => (
                <HeaderTitle
                    text={STRINGS.FrequentFliers.title}
                    shouldTruncate={false}
                />
            ),
        })
    }, [navigation])

    const onDeleteFlyer = usePreventDoubleTap(async (id: number) => {
        const { hasError, dataBody, errorBody, statusCode } =
            await deleteFrequentFlyer({
                id: (id ?? 0).toString(),
            })
        if (!hasError && dataBody !== undefined) {
            const filteredArray = flierData?.filter((item) => item.id !== id)
            setFlierData(filteredArray)
            SimpleToast.show(dataBody.message)
        } else {
            if (statusCode !== 401) {
                SimpleToast.show(
                    errorBody ?? STRINGS.common.some_thing_bad_happened
                )
            }
        }
    })

    const { request: addPassengerRequest, loading: addPassengerLoader } =
        useFrequentFliersApis().addPassenger

    const onAddPassenger = usePreventDoubleTap(async (passengers: Flier[]) => {
        const frequentFlierIds = passengers.map((item) => item.id)
        const { hasError, dataBody, errorBody, statusCode } =
            await addPassengerRequest({
                flightId: route?.params?.flightId,
                frequentFlierIds: frequentFlierIds,
                clientId: client?.clientId ?? undefined,
            })
        if (!hasError && dataBody !== undefined) {
            EventBus.getInstance().fireEvent(EVENT.PASSENGERS, dataBody.data)
            navigation.getParent()?.goBack()
            SimpleToast.show(dataBody.message)
        } else {
            if (statusCode !== 401) {
                SimpleToast.show(
                    errorBody ?? STRINGS.common.some_thing_bad_happened
                )
            }
        }
    })

    const frequentFlierAdded = useCallback(
        (data: Flier) => {
            let find = flierData?.find((e: Flier) => e.id === data?.id)
            if (find) {
                flierData?.splice(
                    flierData?.findIndex((e: Flier) => e.id === data?.id),
                    1,
                    data
                )
                setPassengerItemKey((prev) => prev + 1)
            } else {
                flierData?.unshift({ ...data })
                setPassengerItemKey((prev) => prev + 1)
            }
        },
        [flierData]
    )

    useEffect(() => {
        EventBus.getInstance().addListener(
            EVENT.ADD_FREQUENT_FLIER,
            frequentFlierAdded
        )

        return () => EventBus.getInstance().removeListener(frequentFlierAdded)
    }, [frequentFlierAdded])

    useEffect(() => {
        getFliersRequest()
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [])

    useEffect(() => {
        if ((route?.params?.updatedFliers?.length ?? 0) > 0) {
            // eslint-disable-next-line @typescript-eslint/no-shadow
            flierData?.forEach((item, index, array) => {
                if (
                    route?.params?.updatedFliers?.find(
                        (_flier) =>
                            _flier.firstName === item.firstName &&
                            _flier.lastName === item.lastName &&
                            _flier.middleName === item.middleName
                    )
                ) {
                    let findItem: Flier =
                        route?.params?.updatedFliers[
                            route?.params?.updatedFliers?.findIndex(
                                (_flier) =>
                                    _flier.firstName === item.firstName &&
                                    _flier.lastName === item.lastName &&
                                    _flier.middleName === item.middleName
                            )
                        ]
                    findItem.isSelected = true
                    array[index] = findItem
                } else {
                    array[index].isSelected = false
                }
            })

            setPassengerItemKey((prev) => prev + 1)
        }
    }, [flierData, route?.params?.updatedFliers])

    return (
        <FrequentFliersView
            fliersData={flierData ?? undefined}
            shouldShowProgressBar={isLoading}
            renderInModal={route?.params?.requiredModal ?? true}
            onDelete={onDeleteFlyer}
            isAllDataLoaded={isAllDataLoaded}
            pullToRefreshCallback={onPullToRefresh}
            onEndReached={onEndReached}
            deleteLoader={loading}
            errorMessage={errorMessage}
            retryCallback={refetchDataFromStart}
            onAddPassenger={onAddPassenger}
            addPassengerLoader={addPassengerLoader}
            deletePassengerLoader={loading}
            passengerItemKey={passengerItemKey}
        />
    )
}
export default FrequentFliersController
