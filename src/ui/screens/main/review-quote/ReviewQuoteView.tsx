import { StyleSheet, View } from 'react-native'
import React, { FC } from 'react'
import Screen from 'ui/components/atoms/Screen'
import { COLORS, FONT_SIZE, SPACE, STRINGS } from 'config'
import BottomViewWithButton from 'ui/components/atoms/bottom_view_with_button/BottomViewWithButton'
import { AppLabel, TEXT_TYPE } from 'ui/components/atoms/app_label/AppLabel'
import { ScrollView } from 'react-native-gesture-handler'
import TicketDetails from 'ui/components/organisms/ticket_details/TicketDetails'
import Dash from 'react-native-dash'
import FlightQuote from 'ui/components/organisms/flight_quote/FlightQuote'
import { shadowStyleProps } from 'utils/Util'
import EScreen from 'models/enums/EScreen'
import {
    AircraftOption,
    FlightDetails,
    StoredFile,
} from 'models/api_responses/GetTripsResponseModel'
import ImageCarousel from 'ui/components/organisms/image_carousel/ImageCarousel'
import { photoURLs } from 'models/api_responses/GetFleetResponseModel'
import { useAppSelector } from 'hooks/redux'
import { RootState } from 'stores/store'

type props = {
    closeReviewQuoteScreen: () => void
    goToMyTrips: () => void
    modifyItenary: () => void
    booking?: FlightDetails
    shouldShowProgressBar?: boolean
    airCraftOptions: AircraftOption
    selectedIndex: number
}
let carouselImages: StoredFile[] = []
const ReviewQuoteView: FC<props> = ({
    closeReviewQuoteScreen,
    goToMyTrips,
    modifyItenary,
    booking,
    airCraftOptions,
    shouldShowProgressBar,
    selectedIndex,
}) => {
    const { scopes } = useAppSelector((state: RootState) => state.general)
    carouselImages = []
    airCraftOptions?.photoURLs?.map((image: photoURLs) => {
        carouselImages.push({
            name: image.original.originalName,
            url: image.original.fileURL,
        })
    })
    return (
        <Screen style={styles.container}>
            <ScrollView
                style={styles.list}
                contentContainerStyle={styles.contentContainerStyle}
                showsVerticalScrollIndicator={false}
            >
                <View style={styles.innerContainer}>
                    <View style={styles.imageAndAircraftNameContainer}>
                        <ImageCarousel
                            carouselImages={carouselImages}
                            sliderImageStyle={styles.airCraftImage}
                        />
                        <AppLabel
                            text={airCraftOptions?.aircraftName}
                            textType={TEXT_TYPE.SEMI_BOLD}
                            style={styles.aircraftLabel}
                        />
                    </View>

                    {booking?.bookingFlight?.map((item, index) => {
                        return (
                            <View style={styles.ticketContainer}>
                                <TicketDetails
                                    data={item}
                                    showTailNumber={true}
                                />

                                {index < booking?.bookingFlight!.length - 1 && (
                                    <Dash
                                        style={styles.itemSeparator}
                                        dashThickness={0.5}
                                        dashGap={2}
                                        dashLength={4}
                                        dashColor={COLORS.theme?.interface[200]}
                                    />
                                )}
                            </View>
                        )
                    })}

                    <Dash
                        style={[
                            styles.itemSeparator,
                            { paddingVertical: SPACE.lg },
                        ]}
                        dashThickness={1}
                        dashGap={0}
                        dashLength={4}
                        dashColor={COLORS.theme?.interface[200]}
                    />

                    <AppLabel
                        text={STRINGS.reviewQuote.invoice_breakdown}
                        textType={TEXT_TYPE.SEMI_BOLD}
                        style={{ fontSize: FONT_SIZE.xl, paddingTop: SPACE.sm }}
                    />

                    {booking && (
                        <FlightQuote
                            booking={booking}
                            eScreen={EScreen.AIRCRAFT_OPTIONS}
                            selectedIndex={selectedIndex}
                        />
                    )}
                </View>
            </ScrollView>
            {!scopes?.includes('associate-client') && (
                <BottomViewWithButton
                    text={STRINGS.reviewQuote.request_contract_quote}
                    shouldShowBottomLabels={true}
                    onPress={goToMyTrips}
                    bottomLeftOnPress={modifyItenary}
                    appButtonProps={{
                        shouldShowProgressBar: shouldShowProgressBar,
                    }}
                    bottomRightOnPress={closeReviewQuoteScreen}
                />
            )}
        </Screen>
    )
}

export default ReviewQuoteView

const styles = StyleSheet.create({
    container: {
        flex: 1,
    },
    list: {
        flex: 1,
    },
    contentContainerStyle: { flexGrow: 1 },
    innerContainer: {
        flex: 1,
        paddingHorizontal: SPACE.lg,
        paddingVertical: SPACE.lg,
    },
    imageAndAircraftNameContainer: {
        backgroundColor: COLORS.white,
        borderRadius: 6,
        overflow: 'hidden',
        aspectRatio: 1.4,
        ...shadowStyleProps,
    },
    airCraftImage: {
        aspectRatio: 1.8,
        borderTopRightRadius: 6,
        borderTopLeftRadius: 6,
        resizeMode: 'cover',
    },
    aircraftLabel: {
        alignSelf: 'center',
        paddingVertical: SPACE.xs,
        fontSize: FONT_SIZE.lg,
    },

    ticketContainer: { marginTop: SPACE.lg },
    itemSeparator: {
        width: '100%',
        height: 0.5,
        paddingTop: SPACE.lg,
    },
})
