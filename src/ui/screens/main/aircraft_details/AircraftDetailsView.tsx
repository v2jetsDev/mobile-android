import {
    View,
    Pressable,
    StyleSheet,
    ScrollView,
    ActivityIndicator,
} from 'react-native'
import React, { FC } from 'react'
import { GenericModal } from 'ui/components/templates/modal/GenericModal'
import { AppLabel, TEXT_TYPE } from 'ui/components/atoms/app_label/AppLabel'
import Cross from 'ui/components/svgassets/Cross'
// import Cross from 'assets/images/cross.svg'
import { COLORS, FONT_SIZE, SPACE, STRINGS } from 'config'
import { Fleet, photoURLs } from 'models/api_responses/GetFleetResponseModel'
import ImageCarousel from 'ui/components/organisms/image_carousel/ImageCarousel'
import { StoredFile } from 'models/api_responses/GetTripsResponseModel'
import Dash from 'react-native-dash'

type props = {
    showModal: boolean
    onModalClose: () => void
    fleet: Fleet
    showLoader?: boolean
}
let carouselImages: StoredFile[] = []
const AircraftDetailsView: FC<props> = ({
    showModal,
    onModalClose,
    fleet,
    showLoader,
}) => {
    carouselImages = []
    fleet?.photoURLs?.map((image: photoURLs) => {
        carouselImages.push({
            name: image.original.originalName,
            url: image.original.fileURL,
        })
    })

    return (
        <GenericModal visibility={showModal} hideSelf={onModalClose}>
            {showLoader && (
                <View>
                    <ActivityIndicator
                        testID="initial-loader"
                        size="large"
                        color={COLORS.black}
                        style={[
                            styles.initialPb,
                            {
                                backgroundColor: COLORS.transparent,
                            },
                        ]}
                    />
                </View>
            )}
            <View style={styles.topView}>
                <View style={[styles.titleContainer]}>
                    <AppLabel
                        style={styles.title}
                        text={fleet?.name?.toUpperCase()}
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
                <AppLabel
                    text={fleet?.aircraftClassName?.toUpperCase()}
                    style={[styles.aircraftType]}
                    textType={TEXT_TYPE.SEMI_BOLD}
                />
            </View>
            <ScrollView
                style={styles.rootContainer}
                showsVerticalScrollIndicator={false}
            >
                <View style={[styles.carouselContainer]}>
                    <ImageCarousel
                        carouselImages={carouselImages}
                        sliderImageStyle={{ aspectRatio: 1.48 }}
                    />
                </View>

                <View style={[styles.bottomView]}>
                    <AppLabel
                        text={fleet?.subtitle?.toUpperCase()}
                        textType={TEXT_TYPE.SEMI_BOLD}
                        style={[styles.subTitle]}
                    />
                    <AppLabel
                        text={fleet?.description}
                        numberOfLines={0}
                        style={[styles.desc]}
                    />
                    <Dash
                        style={styles.itemSeparator}
                        dashThickness={0.5}
                        dashGap={2}
                        dashLength={4}
                        dashColor={COLORS.theme?.interface[200]}
                    />
                    <View style={[styles.textContainer]}>
                        <AppLabel
                            text={STRINGS.aircraftDetails.passengers}
                            style={[styles.leftText]}
                        />
                        <AppLabel
                            text={fleet?.passengerCapacity}
                            textType={TEXT_TYPE.SEMI_BOLD}
                            style={[styles.rightText]}
                        />
                    </View>
                    <Dash
                        style={styles.itemSeparator}
                        dashThickness={0.5}
                        dashGap={2}
                        dashLength={4}
                        dashColor={COLORS.theme?.interface[200]}
                    />
                    <View style={[styles.textContainer]}>
                        <AppLabel
                            text={STRINGS.aircraftDetails.maxSpeed}
                            style={[styles.leftText]}
                        />
                        <AppLabel
                            text={fleet?.maxSpeed}
                            textType={TEXT_TYPE.SEMI_BOLD}
                            style={[styles.rightText]}
                        />
                    </View>
                    <Dash
                        style={styles.itemSeparator}
                        dashThickness={0.5}
                        dashGap={2}
                        dashLength={4}
                        dashColor={COLORS.theme?.interface[200]}
                    />
                    <View style={[styles.textContainer]}>
                        <AppLabel
                            text={STRINGS.aircraftDetails.range}
                            style={[styles.leftText]}
                        />
                        <AppLabel
                            text={fleet?.range}
                            textType={TEXT_TYPE.SEMI_BOLD}
                            style={[styles.rightText]}
                        />
                    </View>
                    <Dash
                        style={styles.itemSeparator}
                        dashThickness={0.5}
                        dashGap={2}
                        dashLength={4}
                        dashColor={COLORS.theme?.interface[200]}
                    />
                    <View style={[styles.textContainer]}>
                        <AppLabel
                            text={STRINGS.aircraftDetails.canbinDimensions}
                            style={[styles.leftText]}
                        />
                        <AppLabel
                            text={fleet?.dimensions}
                            textType={TEXT_TYPE.SEMI_BOLD}
                            style={[styles.rightText]}
                        />
                    </View>
                </View>
            </ScrollView>
        </GenericModal>
    )
}

export default AircraftDetailsView

const styles = StyleSheet.create({
    rootContainer: {
        flex: 1,
    },
    topView: {
        paddingTop: SPACE._3xl,
        paddingHorizontal: SPACE._2xl,
        paddingBottom: SPACE.lg,
    },
    initialPb: {
        width: '100%',
        height: '100%',
        justifyContent: 'center',
        alignItems: 'center',
    },
    titleContainer: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
    },
    title: {
        fontSize: FONT_SIZE._2xl,
    },
    aircraftType: {
        color: COLORS.theme?.interface[600],
        fontSize: FONT_SIZE._3xs,
    },
    carouselContainer: {
        aspectRatio: 1.48,
        width: '100%',
    },
    bottomView: {
        paddingVertical: SPACE.lg,
        paddingHorizontal: SPACE._2xl,
    },
    subTitle: {
        fontSize: FONT_SIZE.sm,
    },
    desc: {
        marginTop: SPACE.md,
        fontSize: FONT_SIZE._2xs,
    },
    itemSeparator: {
        width: '100%',
        height: 0.5,
        paddingVertical: SPACE.md,
    },
    textContainer: {
        flexDirection: 'row',
        justifyContent: 'space-between',
    },
    leftText: {
        color: COLORS.theme?.interface[600],
        fontSize: FONT_SIZE._2xs,
    },
    rightText: {
        fontSize: FONT_SIZE._2xs,
    },
    crossContainer: {
        paddingVertical: SPACE.sm,
        paddingLeft: SPACE.sm,
    },
})
