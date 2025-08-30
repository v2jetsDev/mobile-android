import { EVENT, STRINGS } from 'config'
import React, { useCallback, useEffect, useLayoutEffect, useState } from 'react'
import HeaderLeftTextWithIcon from 'ui/components/headers/header_left_text_with_icon/HeaderLeftTextWithIcon'
import SubscribersView from './SubscribersView'
// import LeftArrow from 'assets/images/left.svg'
import LeftArrow from 'ui/components/svgassets/Left'
import HeaderTitle from 'ui/components/headers/header_title/HeaderTitle'
import { StackNavigationProp } from '@react-navigation/stack'
import { HomeStackParamList } from 'routes/HomeStack'
import { RouteProp, useNavigation, useRoute } from '@react-navigation/native'
import { useSubscribersApis } from 'repo/subscribers/SubscribersApis'
import { PassengerTabParamList } from 'routes/PassengerTabParamList'
import { Subscriber } from 'models/api_responses/GetSubscribersResponseModel'
import { usePaginatedApi } from 'hooks/usePaginatedApi'
import { usePreventDoubleTap } from 'hooks'
import SimpleToast from 'react-native-simple-toast'
import EventBus from 'react-native-event-bus'
import { useAppSelector } from 'hooks/redux'
import { RootState } from 'stores/store'

type PassengerRouteProp = RouteProp<PassengerTabParamList, 'Subscribers'>

const SubscribersController = () => {
    const route = useRoute<PassengerRouteProp>()
    const [subscriberList, setSubscriberList] = useState<
        Subscriber[] | undefined
    >(undefined)
    // const { client } = useAppSelector((state: RootState) => state.general)
    // const [passengerItemKey, setPassengerItemKey] = useState<number>(0)

    const {
        isLoading,
        request: getSubscribersRequest,
        isAllDataLoaded,
        onEndReached,
        onPullToRefresh,
        refetchDataFromStart,
        errorMessage,
    } = useSubscribersApis().getSubscribers(
        usePaginatedApi,
        setSubscriberList,
        {
            bookingId: route?.params?.bookingId,
        },
        {
            paginate: false,
            limit: 20,
            page: 1,
        }
    )

    const { request: deleteSubscriber, loading } =
        useSubscribersApis().deleteSubscriber

    const onDeleteSubscriber = usePreventDoubleTap(async (clientId: number) => {
        const { hasError, dataBody, errorBody, statusCode } =
            await deleteSubscriber({
                bookingId: route?.params?.bookingId,
                clientId: (clientId ?? 0).toString(),
            })

        if (!hasError && dataBody !== undefined) {
            const filteredArray = subscriberList?.filter(
                (item) => item.clientId !== clientId
            )
            setSubscriberList(filteredArray)
            SimpleToast.show(dataBody.message)
        } else {
            if (statusCode !== 401) {
                SimpleToast.show(
                    errorBody ?? STRINGS.common.some_thing_bad_happened
                )
            }
        }
    })

    useEffect(() => {
        getSubscribersRequest()
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [])

    // useEffect(() => {
    //     if ((route?.params?.updatedFliers?.length ?? 0) > 0) {
    //         // eslint-disable-next-line @typescript-eslint/no-shadow
    //         subscriberList?.forEach((item, index, array) => {
    //             if (
    //                 route?.params?.updatedFliers?.find(
    //                     (_flier) =>
    //                         _flier.firstName === item.firstName &&
    //                         _flier.lastName === item.lastName &&
    //                         _flier.middleName === item.middleName
    //                 )
    //             ) {
    //                 let findItem: Subscriber =
    //                     route?.params?.updatedFliers[
    //                         route?.params?.updatedFliers?.findIndex(
    //                             (_flier) =>
    //                                 _flier.firstName === item.firstName &&
    //                                 _flier.lastName === item.lastName &&
    //                                 _flier.middleName === item.middleName
    //                         )
    //                     ]
    //                 findItem.isSelected = true
    //                 array[index] = findItem
    //             } else {
    //                 array[index].isSelected = false
    //             }
    //         })

    //         setPassengerItemKey((prev) => prev + 1)
    //     }
    // }, [subscriberList, route?.params?.updatedFliers])

    return (
        <SubscribersView
            subscriberList={subscriberList ?? undefined}
            shouldShowProgressBar={isLoading}
            onDelete={onDeleteSubscriber}
            isAllDataLoaded={isAllDataLoaded}
            pullToRefreshCallback={onPullToRefresh}
            onEndReached={onEndReached}
            errorMessage={errorMessage}
            deleteLoader={loading}
            retryCallback={refetchDataFromStart}
        />
    )
}
export default SubscribersController
