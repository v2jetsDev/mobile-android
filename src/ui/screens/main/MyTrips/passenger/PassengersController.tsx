import React, { FC, useCallback, useEffect, useState } from 'react'
import { COLORS, EVENT, FONT_SIZE, SPACE, STRINGS } from 'config'
import { Pressable, StyleSheet, View } from 'react-native'
import { RouteProp, useNavigation, useRoute } from '@react-navigation/native'
import { PassengerTabParamList } from 'routes/PassengerTabParamList'
// import Cross from 'assets/images/cross.svg'
import Cross from 'ui/components/svgassets/Cross'
import { AppLabel, TEXT_TYPE } from 'ui/components/atoms/app_label/AppLabel'
import { SegmentedControl } from 'ui/components/molecules/segmented_control/SegmentedControl'
import { PassengerTabRoutes } from 'routes/PassengerTabRoutes'
import { BottomTabNavigationProp } from '@react-navigation/bottom-tabs'
import { useSafeAreaInsets } from 'react-native-safe-area-context'
import { HomeStackParamList } from 'routes/HomeStack'
import EventBus from 'react-native-event-bus'

type prop = {}

type PassengerTabNavigationProps = BottomTabNavigationProp<
    PassengerTabParamList,
    'AddPassenger'
>

type AddPassengersRouteProp = RouteProp<HomeStackParamList, 'AddPassengers'>
export const AddPassenger = [
    {
        label: 'Select from existing list',
        value: 'Select from existing list',
    },
    {
        label: 'Add new passenger',
        value: 'Add new passenger',
    },
]

const PassengersController: FC<prop> = () => {
    const route = useRoute<AddPassengersRouteProp>()
    const navigation = useNavigation<PassengerTabNavigationProps>()
    const [selectedIndex, setSelectedIndex] = useState(0)

    const getView = () => {
        return (
            <View style={styles.mainView}>
                <View style={styles.viewStyle}>
                    <View style={styles.crossContainer}>
                        <AppLabel
                            style={styles.addFlyerLabel}
                            text={STRINGS.addPassengers.addPassenger}
                            textType={TEXT_TYPE.BOLD}
                        />
                        <Pressable
                            onPress={() => {
                                navigation.goBack()
                            }}
                        >
                            <Cross width={22} height={22} fill={COLORS.black} />
                        </Pressable>
                    </View>
                    <SegmentedControl
                        containerStyle={{ marginHorizontal: SPACE._2xl }}
                        values={AddPassenger}
                        selectedIndex={selectedIndex}
                        onChange={(value, index) => {
                            if (index === 0) {
                                setSelectedIndex(0)
                                navigation.navigate('AddPassengers', { screen: 'PassengerListing', params: {
                                    requiredModal: false,
                                    flightId: route?.params?.flightId,
                                    updatedFliers: route?.params?.updatedFliers,
                                }})
                            } else if (index === 1) {
                                setSelectedIndex(1)
                                navigation.navigate('AddPassengers', { screen: 'AddPassenger', params: {
                                    requiredModal: false,
                                    flightId: route?.params?.flightId,
                                }})
                            }
                        }}
                    />

                    <PassengerTabRoutes
                        initialRouteName={'PassengerListing'}
                        flightId={route?.params?.flightId}
                        updatedFliers={route?.params?.updatedFliers}
                    />
                </View>
            </View>
        )
    }

    const safeAreaInset = useSafeAreaInsets()

    const frequestFlierAdded = useCallback(() => {
        setTimeout(() => {
            setSelectedIndex(0)
        }, 200)
    }, [])

    useEffect(() => {
        EventBus.getInstance().addListener(
            EVENT.ADD_FREQUENT_FLIER,
            frequestFlierAdded
        )

        return () => EventBus.getInstance().removeListener(frequestFlierAdded)
    }, [frequestFlierAdded])

    return (
        <>
            <View style={[styles.rootContainer]}>
                {/* <View style={{ width: '100%', height: getStatusBarHeight() }} /> */}
                <View style={styles.root}>{getView()}</View>
            </View>
            {selectedIndex === 0 && (
                <View
                    style={[
                        {
                            height: safeAreaInset.bottom,
                            backgroundColor: COLORS.white,
                        },
                        styles.bottomSafeArea,
                    ]}
                />
            )}
        </>
    )
}

const styles = StyleSheet.create({
    rootContainer: {
        flex: 1,
        width: '100%',
        backgroundColor: COLORS.black,
    },
    root: {
        backgroundColor: COLORS.white,
        borderTopLeftRadius: 40,
        borderTopRightRadius: 40,
        overflow: 'hidden',
        flex: 1,
    },
    mainView: {
        flex: 1,
    },
    crossContainer: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingBottom: SPACE.lg,
        paddingHorizontal: SPACE._2xl,
    },
    addFlyerLabel: {
        fontSize: FONT_SIZE.sm,
    },
    viewStyle: {
        flex: 1,
        paddingTop: SPACE._3xl,
    },
    bottomSafeArea: {
        width: '100%',
        alignSelf: 'flex-end',
    },
})

export default PassengersController
