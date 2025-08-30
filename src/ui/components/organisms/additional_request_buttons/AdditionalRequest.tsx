import {
    ActivityIndicator,
    StyleProp,
    StyleSheet,
    View,
    ViewStyle,
} from 'react-native'
import React, { FC } from 'react'
import { AppLabel, TEXT_TYPE } from '../../atoms/app_label/AppLabel'
import { AppButton, BUTTON_TYPES } from '../../molecules/app_button/AppButton'
import { COLORS, FONT_SIZE, SPACE, STRINGS } from 'config'
import { useAppSelector } from 'hooks/redux'
import { RootState } from 'stores/store'

type props = {
    bookingStatus?: string
    onPressCatering?: () => void
    onPressGroundTransport?: () => void
    onPressAdditionalRequest?: () => void
    additionRequestViewStyle?: StyleProp<ViewStyle>
    index?: number
    additionalRequestAsLeg?: (index: number) => void
    addCateringApiLoading: boolean
    isSubscribeBooking?: boolean
}

const AdditionalRequest: FC<props> = ({
    bookingStatus,
    onPressAdditionalRequest,
    onPressCatering,
    onPressGroundTransport,
    additionRequestViewStyle,
    index,
    additionalRequestAsLeg,
    addCateringApiLoading,
    isSubscribeBooking,
}) => {
    const { scopes } = useAppSelector((state: RootState) => state.general)
    return (
        <View style={[additionRequestViewStyle, styles.container]}>
            <View style={styles.additionalRequestAndsameLegContainer}>
                <AppLabel
                    text={STRINGS.flightDetails.additional_request + ' '}
                    textType={TEXT_TYPE.SEMI_BOLD}
                    style={{ fontSize: FONT_SIZE.lg }}
                />

                {(index ?? 0) > 0 && (
                    <>
                        {!addCateringApiLoading && (
                            <AppLabel
                                text={`Use same as Leg ${index}`}
                                style={[
                                    styles.useSameLegLabel,
                                    bookingStatus === 'completed' ||
                                    bookingStatus !== 'confirmed' ||
                                    scopes?.includes('associate-client')
                                        ? {
                                              color: COLORS.theme?.interface[
                                                  '400'
                                              ],
                                          }
                                        : {},
                                ]}
                                onPress={
                                    bookingStatus === 'confirmed'
                                        ? () => {
                                              additionalRequestAsLeg?.(
                                                  index! - 1
                                              )
                                          }
                                        : undefined
                                }
                                disabled={
                                    isSubscribeBooking ||
                                    scopes?.includes('associate-client')
                                }
                            />
                        )}

                        {addCateringApiLoading && (
                            <ActivityIndicator
                                testID="initial-loader"
                                size="small"
                                color={COLORS.black}
                                style={[
                                    styles.initialPb,
                                    {
                                        backgroundColor: COLORS.transparent,
                                    },
                                ]}
                            />
                        )}
                    </>
                )}
            </View>

            <AppButton
                text={STRINGS.flightDetails.catering_request}
                buttonType={BUTTON_TYPES.NORMAL}
                textType={TEXT_TYPE.SEMI_BOLD}
                textStyle={[styles.requestButtonText]}
                buttonStyle={styles.requestButtonContainer}
                onPress={onPressCatering}
                isDisable={
                    bookingStatus === 'completed' ||
                    bookingStatus !== 'confirmed' ||
                    scopes?.includes('associate-client') ||
                    isSubscribeBooking
                }
            />

            <AppButton
                text={STRINGS.flightDetails.ground_transport_request}
                buttonType={BUTTON_TYPES.NORMAL}
                textType={TEXT_TYPE.SEMI_BOLD}
                textStyle={[styles.requestButtonText]}
                buttonStyle={styles.requestButtonContainer}
                onPress={onPressGroundTransport}
                isDisable={
                    bookingStatus === 'completed' ||
                    bookingStatus !== 'confirmed' ||
                    scopes?.includes('associate-client') ||
                    isSubscribeBooking
                }
            />

            <AppButton
                text={STRINGS.flightDetails.additionalRequest}
                buttonType={BUTTON_TYPES.NORMAL}
                textType={TEXT_TYPE.SEMI_BOLD}
                textStyle={[styles.requestButtonText]}
                buttonStyle={styles.requestButtonContainer}
                onPress={onPressAdditionalRequest}
                isDisable={
                    bookingStatus === 'completed' ||
                    bookingStatus !== 'confirmed' ||
                    scopes?.includes('associate-client') ||
                    isSubscribeBooking
                }
            />
        </View>
    )
}

export default AdditionalRequest

const styles = StyleSheet.create({
    container: { paddingTop: SPACE.sm },
    requestButtonText: {
        fontSize: FONT_SIZE.sm,
        color: COLORS.theme?.primaryBackground,
        textTransform: 'uppercase',
    },
    additionalRequestAndsameLegContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
    },
    useSameLegLabel: {
        fontSize: FONT_SIZE._2xs,
        color: COLORS.red2,
        textDecorationLine: 'underline',
    },
    requestButtonContainer: {
        marginTop: SPACE.lg,
        borderRadius: 6,
        backgroundColor: COLORS.theme?.primaryColor,
    },
    initialPb: {
        width: 25,
        height: 25,
        justifyContent: 'center',
        alignItems: 'center',
        position: 'absolute',
        right: 0,
    },
})
