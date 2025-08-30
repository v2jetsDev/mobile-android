import {
    ActivityIndicator,
    Image,
    Platform,
    Pressable,
    ScrollView,
    StyleSheet,
    View,
    Dimensions,
} from 'react-native'
import React, { FC, useCallback } from 'react'
import Initial from 'ui/components/svgassets/IcInitial'
import DownArrow from 'assets/images/ic_down_arrow.svg'
// import Sign from 'assets/images/ic_sign.svg'
import Sign from 'ui/components/svgassets/IcSign'
import Screen from 'ui/components/atoms/Screen'
import { FlightDetails } from 'models/api_responses/GetTripsResponseModel'
import { AppLabel, TEXT_TYPE } from 'ui/components/atoms/app_label/AppLabel'
import UserInformationBox from 'ui/components/organisms/user_information/UserInformationBox'
import { SPACE, STRINGS, FONT_SIZE, COLORS } from 'config'
import Dash from 'react-native-dash'
import TicketDetails from 'ui/components/organisms/ticket_details/TicketDetails'
import { HeadingWithText } from 'ui/components/atoms/heading_with_text/HeadingWithText'
import FlightQuote from 'ui/components/organisms/flight_quote/FlightQuote'
import MultilineSpannableText from 'ui/components/atoms/multiline_spannable_text/MultilineSpannableText'
import BottomViewWithButton from 'ui/components/atoms/bottom_view_with_button/BottomViewWithButton'
import EScreen from 'models/enums/EScreen'
import { useAppSelector } from 'hooks/redux'
import { RootState } from 'stores/store'
import { getUserFullName } from 'models/api_responses/GetUserApiResponseModel'
import Strings from 'config/Strings'
import ErrorWithRetryView from 'ui/components/molecules/ErrorWithRetryView'
import { formatDate } from 'utils/Util'
import BlackLogo from 'assets/images/logo_black.svg'
import { EFlightStatus } from 'models/enums/EFlightStatus'
import InsuranceView from '../insurance/InsuranceView'

type props = {
    onSubmit: () => void
    booking?: FlightDetails | undefined
    shouldShowPb?: boolean
    viewContract?: () => void
    submitLoader: boolean
    didTapSignature: (isInitial: boolean) => void
    signatureImage: string
    initialImage: string
    isOpenForView: boolean
    retryCallback: () => void
}

const ReviewContractView: FC<props> = ({
    onSubmit,
    booking,
    shouldShowPb,
    viewContract,
    submitLoader,
    didTapSignature,
    signatureImage,
    initialImage,
    isOpenForView,
    retryCallback,
}) => {
    const { scopes } = useAppSelector((state: RootState) => state.general)
    const showInitials = useCallback(() => {
        return (
            <>
                {shouldShowPb && (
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

                {!booking && (
                    <ErrorWithRetryView
                        text={Strings.common.some_thing_bad_happened}
                        retryCallback={retryCallback}
                        style={styles.errorView}
                        appLabelProps={{
                            numberOfLines: 0,
                        }}
                    />
                )}
            </>
        )
    }, [booking, retryCallback, shouldShowPb])

    return (
        <Screen style={[styles.container]} requiresSafeArea={!isOpenForView}>
            {showInitials()}
            <ScrollView showsVerticalScrollIndicator={false}>
                <View style={styles.innerContainer}>
                    <View style={styles.logoAndAddressContainer}>
                        {/* <BlackLogo height={70} width={70} /> */}
                        <Image source={require('assets/images/logo_black.png')} style={{width: 40, height: 40}} />
                    </View>

                    <Dash
                        style={[
                            styles.itemSeparator,
                            { paddingTop: SPACE.md, paddingBottom: SPACE._2xl },
                        ]}
                        dashThickness={1}
                        dashGap={0}
                        dashLength={4}
                        dashColor={COLORS.theme?.interface[200]}
                    />

                    {booking?.bookingUser && (
                        <UserInformationBox
                            bookingUser={booking.bookingUser!}
                            booking={booking}
                        />
                    )}

                    {booking &&
                        booking?.bookingFlight!.map((item, index) => {
                            return (
                                <View style={styles.ticketContainer}>
                                    <TicketDetails
                                        data={item}
                                        showTailNumber={true}
                                    />

                                    {index <
                                        booking?.bookingFlight!.length - 1 && (
                                        <Dash
                                            style={styles.itemSeparator}
                                            dashThickness={0.5}
                                            dashGap={2}
                                            dashLength={4}
                                            dashColor={
                                                COLORS.theme?.interface[200]
                                            }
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
                        text={STRINGS.reviewContract.invoice_breakdown}
                        textType={TEXT_TYPE.BOLD}
                        style={styles.reviewContractHeading}
                    />
                    {(booking?.bookingLineItems?.length ?? 0) > 0 && (
                        <FlightQuote
                            booking={booking}
                            eScreen={EScreen.REVIEW_CONTRACT}
                            contractOpenForReview={isOpenForView}
                        />
                    )}

                    <MultilineSpannableText
                        text={[
                            STRINGS.reviewContract.note,
                            STRINGS.reviewContract.note_detail_desc,
                        ]}
                        numberOfLines={0}
                        appLabelProps={[
                            {
                                style: styles.noteLabel,
                                textType: TEXT_TYPE.BOLD,
                            },

                            { style: styles.noteLabel },
                        ]}
                        containerStyle={{ marginTop: SPACE.md }}
                    />

                    {isOpenForView && booking?.insuranceId && (
                        <InsuranceView booking={booking} isOpenForView={true} />
                    )}

                    {booking?.isTermAndConditionRequired &&
                        booking?.termsAndConditions && (
                            <>
                                <HeadingWithText
                                    headingText={
                                        STRINGS.reviewContract
                                            .additional_terms_conditions
                                    }
                                    text={booking.termsAndConditions}
                                    headingStyle={styles.additionalTermsHeading}
                                    textStyle={styles.additionalTermsDesc}
                                />

                                {initialImage === '' &&
                                booking.isTermAndConditionRequired ? (
                                    <Pressable
                                        style={styles.initialImage}
                                        onPress={() => {
                                            didTapSignature(true)
                                        }}
                                        disabled={scopes?.includes(
                                            'associate-client'
                                        )}
                                    >
                                        <Initial />
                                    </Pressable>
                                ) : (
                                    <Pressable
                                        style={{
                                            flex: 1,
                                        }}
                                        onPress={() => {
                                            didTapSignature(true)
                                        }}
                                        disabled={
                                            scopes?.includes(
                                                'associate-client'
                                            ) ||
                                            booking?.status ===
                                                EFlightStatus.CONTRACT_SIGNED ||
                                            booking?.status ===
                                                EFlightStatus.COMPLETED
                                        }
                                    >
                                        <Image
                                            source={{ uri: initialImage }}
                                            style={[styles.signature]}
                                        />
                                    </Pressable>
                                )}
                            </>
                        )}
                    <Dash
                        style={styles.itemSeparatorContactTerms}
                        dashThickness={1}
                        dashGap={0}
                        dashLength={4}
                        dashColor={COLORS.theme?.interface[200]}
                    />

                    <AppLabel
                        text={STRINGS.reviewContract.contract_terms}
                        textType={TEXT_TYPE.SEMI_BOLD}
                        style={styles.contractTermsLabel}
                    />

                    <View style={[styles.contactTermContainer]}>
                        <Pressable onPress={viewContract}>
                            <AppLabel
                                text={
                                    STRINGS.reviewContract.full_contract_terms
                                }
                                textType={TEXT_TYPE.SEMI_BOLD}
                                style={styles.contactTermTextStyle}
                            />
                        </Pressable>

                        <View
                            style={{
                                marginTop: Platform.OS === 'ios' ? 0 : 4,
                                marginLeft: SPACE.xs,
                            }}
                        >
                            {/* <DownArrow
                                width={10}
                                height={10}
                                fill={COLORS.red2}
                            /> */}
                            <Image source={require('assets/images/ic_down_red.png')} style={{width: 10, height: 10}} />
                        </View>
                    </View>

                    <AppLabel
                        text={STRINGS.reviewContract.final_accept_terms}
                        textType={TEXT_TYPE.SEMI_BOLD}
                        numberOfLines={0}
                        style={styles.finalAcceptTerms}
                    />
                    {signatureImage === '' ? (
                        <Pressable
                            disabled={scopes?.includes('associate-client')}
                            style={styles.signImage}
                            onPress={() => {
                                didTapSignature(false)
                            }}
                        >
                            {/* <Sign /> */}
                            <Image source={require('assets/images/ic_sign.png')} />
                        </Pressable>
                    ) : (
                        <Pressable
                            disabled={
                                scopes?.includes('associate-client') ||
                                booking?.status ===
                                    EFlightStatus.CONTRACT_SIGNED ||
                                booking?.status === EFlightStatus.COMPLETED
                            }
                            onPress={() => didTapSignature(false)}
                        >
                            <Image
                                source={{ uri: signatureImage }}
                                style={styles.signature}
                            />
                        </Pressable>
                    )}
                    {signatureImage !== '' && (
                        <AppLabel
                            text={'Sign'}
                            textType={TEXT_TYPE.SEMI_BOLD}
                            style={{
                                fontSize: FONT_SIZE.sm,
                                marginTop: SPACE.lg,
                            }}
                        />
                    )}

                    <AppLabel
                        text={
                            'Date: ' +
                            formatDate(
                                booking?.contractSignedAt ??
                                    new Date().toString(),
                                'MMM, DD YYYY'
                            )
                        }
                        style={styles.date}
                    />
                    <AppLabel
                        text={
                            'Print Name: ' +
                            getUserFullName(
                                booking?.bookingUser?.firstName!,
                                booking?.bookingUser?.lastName!
                            )
                        }
                        style={styles.userName}
                    />
                    <AppLabel
                        text={'Unique User ID: ' + booking?.clientId}
                        style={styles.userName}
                    />
                    <AppLabel
                        text={STRINGS.reviewContract.signingReason}
                        style={styles.userName}
                    />
                </View>
            </ScrollView>

            {!isOpenForView && !scopes?.includes('associate-client') && (
                <BottomViewWithButton
                    text={STRINGS.common.continue.toUpperCase()}
                    appButtonProps={{
                        isDisable:
                            (booking?.isTermAndConditionRequired &&
                                initialImage === '') ||
                            signatureImage === '',
                    }}
                    buttonTopText={
                        STRINGS.reviewContract.signature_contract_desc
                    }
                    shouldShowProgressBar={submitLoader}
                    onPress={onSubmit}
                />
            )}
        </Screen>
    )
}

export default ReviewContractView

const styles = StyleSheet.create({
    container: {
        flex: 1,
    },
    innerContainer: { paddingHorizontal: SPACE.lg, paddingVertical: SPACE.lg },
    logo: { width: 53, height: 50 },
    logoAndAddressContainer: { alignContent: 'center', alignItems: 'center' },
    text: {
        fontSize: FONT_SIZE._3xs,
        marginEnd: SPACE._2xs,
        textDecorationLine: 'underline',
    },
    link: {
        fontSize: FONT_SIZE._3xs,
        textDecorationLine: 'underline',
        paddingVertical: SPACE._2xs,
    },
    email: {
        fontSize: FONT_SIZE._3xs,
        textDecorationLine: 'underline',
    },
    addressContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        marginTop: SPACE.md,
        paddingHorizontal: 20,
    },
    ticketContainer: { marginTop: SPACE.lg },
    reviewContractHeading: { marginTop: SPACE.sm, fontSize: FONT_SIZE.lg },
    reviewContractDesc: { marginTop: SPACE.md },
    additionalTermsHeading: {
        marginTop: SPACE._2xl,
    },
    additionalTermsDesc: {
        marginTop: SPACE.lg,
    },
    initialImage: { marginTop: SPACE.md },
    initialLabel: {
        fontSize: 50,
        lineHeight: 47,
        paddingTop: SPACE._2xl,
        marginLeft: SPACE._2md,
    },
    itemSeparatorContactTerms: { paddingVertical: SPACE._2xl },
    contactTermTextStyle: { color: COLORS.red2, fontSize: FONT_SIZE._2xs },
    contactTermContainer: {
        marginTop: SPACE.lg,
        flexDirection: 'row',
        alignItems: 'center',
    },
    contractTermsLabel: { fontSize: FONT_SIZE.xl },
    finalAcceptTerms: {
        fontSize: FONT_SIZE._2xs,
        paddingTop: SPACE._2xl,
        textTransform: 'uppercase',
    },
    signImage: { marginTop: SPACE._2xl },
    date: { marginTop: SPACE.lg, fontSize: FONT_SIZE._2xs },
    userName: { marginTop: SPACE.sm, fontSize: FONT_SIZE._2xs },
    itemSeparator: {
        width: '100%',
        height: 0.5,
        paddingTop: SPACE.lg,
    },
    noteLabel: {
        fontSize: FONT_SIZE._2xs,
    },
    initialPb: {
        width: '100%',
        height: '100%',
        justifyContent: 'center',
        alignItems: 'center',
    },
    signImageContainer: {
        height: 300,
    },
    errorView: {
        width: '100%',
        height: '100%',
        justifyContent: 'center',
        alignItems: 'center',
    },
    iteVerticalSeparator: {
        height: 20,
        width: 1.5,
        backgroundColor: COLORS.theme?.interface['300'],
    },
    aircraftClassContainer: {
        flexDirection: 'row',
        paddingTop: SPACE._2xs,
    },
    aircraftClass: {
        fontSize: FONT_SIZE.xs,
    },
    signature: {
        width: Dimensions.get('window').width - 2 * SPACE.lg,
        height: 'auto',
        maxHeight: '100%',
        aspectRatio: 1.8,
        resizeMode: 'contain',
        backgroundColor: COLORS.grey1,
    },
})
