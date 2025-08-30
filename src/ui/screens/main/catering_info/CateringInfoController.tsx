import React, { FC, useCallback, useEffect, useRef, useState } from 'react'
import CateringInfoView from './CateringInfoView'
import { useFlightApis } from 'repo/flight/FlightApis'
import { BottomTabNavigationProp } from '@react-navigation/bottom-tabs'
import { HomeBottomBarParamList } from 'routes/HomeBottomBar'
import { useNavigation } from '@react-navigation/native'
import {
    CateringMenu,
    CateringMenuItem,
} from 'models/api_responses/CateringInfoResponseModel'
import SimpleToast from 'react-native-simple-toast'
import { EVENT, STRINGS } from 'config'
import { useBookingAdditinalRequest } from 'hooks/useBookingAdditionalRequest'
import {
    BookingAdditionalRequestModel,
    CateringDetail,
} from 'models/api_requests/BookingAdditionalRequestModel'
import { BookingAdditionalRequestResponseModel } from 'models/api_responses/BookingAdditionalRequestResponseModel'
import EventBus from 'react-native-event-bus'
import { TicketDetail } from 'models/api_responses/GetTripsResponseModel'
import _ from 'lodash'
import { useAppDispatch, useAppSelector } from 'hooks/redux'
import { EFlightStatus } from 'models/enums/EFlightStatus'
import { setBookingAlertStatus } from 'stores/generalSlice'
import { RootState } from 'stores/store'

type props = {
    onModalClose: () => void
    showModal: boolean
    ticket?: TicketDetail
}

export type BottomBarNavigation =
    BottomTabNavigationProp<HomeBottomBarParamList>
const CateringInfoController: FC<props> = ({
    onModalClose,
    showModal,
    ticket,
}) => {
    const [menuContainer, setMenuContainer] = useState<CateringMenuItem[]>([])
    const { client } = useAppSelector((state: RootState) => state.general)
    const [customOrderText, setCustomOrderText] = useState<string>(
        ticket?.clientNotes?.cateringDetails?.find(
            (item) => item.type === 'custom'
        )?.name ?? ''
    )

    const [cateringMenu, setCateringMenu] = useState<CateringMenu[]>()
    const dispatch = useAppDispatch()

    const {
        request: getCateringData,
        loading,
        error,
    } = useFlightApis().getCateringInfo
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    const bottomBarNavigation = useNavigation<BottomBarNavigation>()

    const requestModel = useRef<BookingAdditionalRequestModel>({})
    const { additionalRequest, loading: addCateringApiloading } =
        useBookingAdditinalRequest()

    const setCateringData = useCallback(
        (data: CateringMenu[]) => {
            data.forEach((item, index, array) => {
                item.children?.forEach((children, childrenIndex) => {
                    if (
                        (ticket?.clientNotes?.cateringDetails?.length ?? 0) >
                            0 &&
                        ticket?.clientNotes?.cateringDetails?.find(
                            (prev: CateringDetail) => prev.id === children.id
                        )
                    ) {
                        array[index]!.children[childrenIndex]!.quantity =
                            ticket?.clientNotes?.cateringDetails?.find(
                                (prev: CateringDetail) =>
                                    prev.id === children.id
                            )?.quantity ?? 1
                        array[index]!.children[childrenIndex]

                        array[index]!.children[childrenIndex]!.isSelected = true
                    } else {
                        array[index]!.children[childrenIndex]!.isSelected =
                            false
                    }
                })
            })

            setCateringMenu(_.cloneDeep(data))

            setMenuContainer(
                ticket?.clientNotes?.cateringDetails
                    ?.filter((_item) => _item?.type !== 'custom')
                    ?.map((item) => {
                        return {
                            id: item?.id,
                            title: item.name,
                            quantity: item?.quantity,
                            type: item?.type,
                        } as unknown as CateringMenuItem
                    }) ?? []
            )

            setCustomOrderText(
                ticket?.clientNotes?.cateringDetails?.find(
                    (prev: CateringDetail) => prev.type === 'custom'
                )?.name ?? ''
            )
        },
        [ticket]
    )

    const getCateringInfoData = useCallback(async () => {
        const { hasError, dataBody, errorBody, statusCode } =
            await getCateringData(undefined)

        if (!hasError && dataBody !== undefined) {
            setCateringData(dataBody.data)
        } else {
            if (statusCode !== 401) {
                SimpleToast.show(
                    errorBody ?? STRINGS.common.some_thing_bad_happened
                )
            }
        }
    }, [getCateringData, setCateringData])

    const successCallback = useCallback(
        // eslint-disable-next-line @typescript-eslint/no-unused-vars
        (databody: BookingAdditionalRequestResponseModel) => {
            // bottomBarNavigation.navigate('MyTrips', {
            //     isFrom: EScreen.BOOKING,
            // })

            EventBus.getInstance().fireEvent(
                EVENT.FLIGHT_ADDITIONAL_DETAILS,
                requestModel.current
            )

            dispatch(
                setBookingAlertStatus(EFlightStatus.SUBMIT_ADDITIONAL_REQUEST)
            )

            setMenuContainer([])

            onModalClose()
        },
        [dispatch, onModalClose]
    )

    const submit = useCallback(() => {
        if (menuContainer.length > 0 || customOrderText !== '') {
            // dispatch(updateFlightData(newFlightDetails))

            requestModel.current.id = ticket?.id
            requestModel.current.clientId = client?.clientId ?? undefined
            requestModel.current!.cateringDetails = menuContainer?.map(
                (item) => {
                    return {
                        id: item.id,
                        name: item.title,
                        quantity: item.quantity,
                    }
                }
            )

            if (customOrderText) {
                requestModel.current.cateringDetails.push({
                    id: 'custom',
                    type: 'custom',
                    quantity: 0,
                    name: customOrderText,
                })
            }

            additionalRequest(requestModel.current, successCallback)
        } else {
            SimpleToast.show(
                'Please select an item or provide custom catering message'
            )
        }
    }, [
        menuContainer,
        customOrderText,
        ticket?.id,
        client?.clientId,
        additionalRequest,
        successCallback,
    ])

    const didChangeText = useCallback((customOrder: string) => {
        setCustomOrderText(customOrder)
    }, [])

    const didSelectMenu = useCallback(
        (index: number, menu: CateringMenuItem, updateQuantity?: boolean) => {
            setMenuContainer((prev) => {
                let findMenuItem: CateringMenuItem | undefined = prev?.find(
                    (_item) => _item.id === menu.id
                )

                if (updateQuantity) {
                    if (findMenuItem) {
                        findMenuItem.quantity = menu.quantity
                        prev?.splice(
                            prev?.findIndex((_item) => _item.id === menu.id),
                            1,
                            findMenuItem
                        )
                        return prev
                    }
                    return prev
                } else {
                    if (findMenuItem) {
                        prev?.splice(
                            prev?.findIndex((_item) => _item.id === menu.id),
                            1
                        )

                        // eslint-disable-next-line @typescript-eslint/no-shadow
                        setCateringMenu((_prev) => {
                            let parentItem: CateringMenu | undefined =
                                _prev?.[index]

                            if (parentItem) {
                                let childItem: CateringMenuItem | undefined =
                                    parentItem.children?.find(
                                        (_menuItem) =>
                                            _menuItem.id === findMenuItem?.id
                                    )

                                if (childItem) {
                                    childItem.isSelected = false
                                    parentItem.children.splice(
                                        parentItem.children?.findIndex(
                                            (_menuItem) =>
                                                _menuItem.id ===
                                                findMenuItem?.id
                                        ),
                                        1,
                                        childItem!
                                    )
                                }

                                _prev?.splice(index, 1, parentItem)
                            }

                            return _.cloneDeep(_prev)
                        })
                        return prev
                    } else {
                        if ((menu?.quantity ?? 0) === 0) {
                            menu.quantity = 1
                        }

                        return [...prev, menu]
                    }
                }
            })
        },
        []
    )

    useEffect(() => {
        if ((cateringMenu?.length ?? 0) <= 0) getCateringInfoData()
        else setCateringData(cateringMenu!)
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [ticket])

    return (
        <CateringInfoView
            showModal={showModal}
            onModalClose={() => {
                setMenuContainer([])
                onModalClose?.()
            }}
            onSubmit={submit}
            didSelectMenu={didSelectMenu}
            didChangeText={didChangeText}
            cateringMenu={cateringMenu ?? undefined}
            shouldShowProgressBar={loading}
            error={error}
            onRefreshCallBack={getCateringInfoData}
            cateringApiLoading={addCateringApiloading}
            customText={customOrderText}
        />
    )
}

export default CateringInfoController
