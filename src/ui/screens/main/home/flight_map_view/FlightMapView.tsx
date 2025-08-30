import { View, StyleSheet, Pressable, Platform } from 'react-native'
import React, { FC, useRef } from 'react'
import { COLORS, FONT_SIZE, SPACE, STRINGS } from 'config'
import { AppLabel, TEXT_TYPE } from 'ui/components/atoms/app_label/AppLabel'
import Cross from 'assets/images/cross.svg'
import { GenericModal } from 'ui/components/templates/modal/GenericModal'
import { getStatusBarHeight } from 'react-native-status-bar-height'
import { useSafeAreaInsets } from 'react-native-safe-area-context'
import MapView, { Marker, Polyline } from 'react-native-maps'

type props = {
    showModal: boolean
    onModalClose: (screenName?: string) => void
    coordinates: number[][]
}

const FlightMapView: FC<props> = ({ showModal, onModalClose, coordinates }) => {
    const safeAreaInset = useSafeAreaInsets()
    const mapRef = useRef<any>(null)

    return (
        <GenericModal
            visibility={showModal}
            hideSelf={onModalClose}
            enableSwipe={false}
            screenProps={{
                requiresSafeArea: false,
                style: {
                    marginTop:
                        safeAreaInset.bottom > 0
                            ? getStatusBarHeight()
                            : Platform.OS === 'android'
                            ? 0
                            : getStatusBarHeight(),
                    flex: 1,
                    width: '100%',
                    backgroundColor: COLORS.transparent,
                },
            }}
        >
            <View style={[styles.container]}>
                <View style={styles.flightMapAndCrossContainer}>
                    <AppLabel
                        style={styles.flightLabel}
                        text={STRINGS.flightDetails.flight_map}
                        textType={TEXT_TYPE.SEMI_BOLD}
                    />
                    <Pressable
                        style={styles.cross}
                        onPress={() => onModalClose()}
                    >
                        {/* <Cross width={22} height={22} fill={COLORS.black} /> */}
                    </Pressable>
                </View>

                <MapView
                    ref={(ref) => {
                        mapRef.current = ref
                    }}
                    style={styles.mapView}
                    zoomEnabled={true}
                    zoomControlEnabled={true}
                    scrollEnabled={true}
                    maxZoomLevel={6}
                    onMapReady={() =>
                        mapRef.current.fitToCoordinates(
                            coordinates?.map((coOrdinates) => {
                                return {
                                    latitude: coOrdinates[0],
                                    longitude: coOrdinates[1],
                                }
                            }),
                            {
                                edgePadding: styles.edgePoint,
                                animated: true,
                            }
                        )
                    }
                >
                    {coordinates?.map((_coordinates, index) => {
                        return (
                            <Marker
                                coordinate={{
                                    latitude: _coordinates[0],
                                    longitude: _coordinates[1],
                                }}
                                pinColor={
                                    index === 0
                                        ? 'green'
                                        : index === coordinates.length - 1
                                        ? 'red'
                                        : 'yellow'
                                }
                            />
                        )
                    })}
                    <Polyline
                        coordinates={coordinates?.map((coOrdinates) => {
                            return {
                                latitude: coOrdinates[0],
                                longitude: coOrdinates[1],
                            }
                        })}
                        strokeColor="#2f68cb"
                        fillColor="439ded"
                        strokeColors={['#439ded']}
                        strokeWidth={3}
                    />
                </MapView>
            </View>
        </GenericModal>
    )
}

export default FlightMapView

const styles = StyleSheet.create({
    container: {
        ...StyleSheet.absoluteFillObject,
    },
    rootContainer: {},
    flightMapAndCrossContainer: {
        paddingTop: SPACE._3xl,
        paddingHorizontal: SPACE._2xl,
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
    },
    flightLabel: {
        fontSize: FONT_SIZE._2xl,
    },
    mapView: {
        marginTop: SPACE.lg,
        flex: 1,
    },
    cross: {
        paddingVertical: SPACE._2xs,
        paddingLeft: SPACE._2xs,
    },
    edgePoint: {
        top: 40,
        right: 20,
        bottom: 10,
        left: 20,
    },
})
