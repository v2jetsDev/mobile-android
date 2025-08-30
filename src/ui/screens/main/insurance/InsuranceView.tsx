import React, { FC, useRef, useState } from 'react'
import { ScrollView, View, StyleSheet, useWindowDimensions, Image } from 'react-native'
import Dash from 'react-native-dash'
import Screen from 'ui/components/atoms/Screen'
import BlackLogo from 'assets/images/logo_black.svg'
import { AppLabel, TEXT_TYPE } from 'ui/components/atoms/app_label/AppLabel'
import { COLORS, FONT_SIZE, SPACE, STRINGS } from 'config'
import { FlightDetails } from 'models/api_responses/GetTripsResponseModel'

import {
    DIRECTION_TYPE,
    RadioGroup,
} from 'ui/components/atoms/radio_group/RadioGroup'
import BottomViewWithButton from 'ui/components/atoms/bottom_view_with_button/BottomViewWithButton'
import RenderHtml from 'react-native-render-html'
import EIntBoolean from 'models/enums/EIntBoolean'
import { usePreventDoubleTap } from 'hooks'

type Props = {
    booking: FlightDetails
    onSubmitInsurancePolicy?: (insuranceStatus: string) => void
    isOpenForView?: boolean
}

const InsuranceView: FC<Props> = ({
    booking,
    onSubmitInsurancePolicy,
    isOpenForView,
}) => {
    const { width } = useWindowDimensions()
    const scrollRef = useRef<any>()
    const [insuranceStatus, setInsuranceStatus] = useState<string>()
    const [shouldHighlight, setShouldHighLight] = useState<boolean>(false)
    const source = {
        html: `${booking.insuranceTemplate}`,
    }
    const insuranceConditions = [
        {
            value: `I accept the Mechanical Insurance in the amount of $${(
                (booking?.insuranceFee! * booking?.total!) /
                100
            ).toFixed(2)}.`,
            text: 'Accept',
        },
        {
            value: 'I decline the Mechanical Insurance, understanding a mechanical issue may result in an increased cost of the trip booked. (V2 Jets will always do everything in their power to honor the original price if the circumstances allow).',
            text: 'Decline',
        },
    ]
    const getChildren = () => {
        return (
            <>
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
                {isOpenForView && (
                    <AppLabel
                        text={'Insurance Policy'}
                        textType={TEXT_TYPE.BOLD}
                        style={{ fontSize: FONT_SIZE.xl }}
                    />
                )}
                <RenderHtml
                    contentWidth={width}
                    source={source}
                    tagsStyles={styleDesc}
                />
                <Dash
                    style={[styles.itemSeparator, { paddingTop: SPACE.md }]}
                    dashThickness={1}
                    dashGap={0}
                    dashLength={4}
                    dashColor={COLORS.theme?.interface[200]}
                />
                {isOpenForView && <>{renderRadioGroup()}</>}
            </>
        )
    }

    const validateTouch = () => {
        if (isOpenForView) {
            if (booking.applyInsurance) {
                return 0
            } else {
                return 1
            }
        } else {
            return -1
        }
    }

    const renderRadioGroup = () => {
        return (
            <>
                <AppLabel
                    text={STRINGS.insurance.insurance_accept_head.toUpperCase()}
                    numberOfLines={0}
                    textType={TEXT_TYPE.BOLD}
                    style={{ fontSize: FONT_SIZE._2xs }}
                />

                <RadioGroup
                    values={insuranceConditions}
                    onChange={(item) => {
                        setInsuranceStatus(item.text)
                    }}
                    direction={DIRECTION_TYPE.VERTICAL}
                    byDefaultSelected={validateTouch()}
                    style={{ marginTop: SPACE.md }}
                    isLocked={
                        isOpenForView ? EIntBoolean.TRUE : EIntBoolean.FALSE
                    }
                />
            </>
        )
    }

    const onPressContinue = usePreventDoubleTap(() => {
        if (insuranceStatus === undefined) {
            scrollRef.current.scrollToEnd({
                animated: true,
            })
            setShouldHighLight(true)
            setTimeout(() => {
                setShouldHighLight(false)
            }, 1000)
        } else {
            onSubmitInsurancePolicy?.(insuranceStatus!)
        }
    })

    return (
        <>
            {isOpenForView ? (
                <>{getChildren()}</>
            ) : (
                <Screen style={[styles.container]}>
                    <ScrollView
                        ref={scrollRef}
                        showsVerticalScrollIndicator={false}
                        contentContainerStyle={styles.contentContainerStyle}
                    >
                        <View style={styles.innerContainer}>
                            <View style={styles.logoAndAddressContainer}>
                                {/* <BlackLogo height={70} width={70} /> */}
                                <Image source={require('assets/images/logo_black.png')} style={{width: 40, height: 40}} />
                            </View>
                            {getChildren()}
                        </View>
                        {!isOpenForView && (
                            <View
                                style={[
                                    styles.childContainer,
                                    {
                                        borderColor: shouldHighlight
                                            ? COLORS.red2
                                            : COLORS.transparent,
                                    },
                                ]}
                            >
                                <View style={{ paddingHorizontal: SPACE.sm }}>
                                    {renderRadioGroup()}
                                </View>
                            </View>
                        )}
                    </ScrollView>
                    <BottomViewWithButton
                        text={STRINGS.common.continue.toUpperCase()}
                        onPress={onPressContinue}
                        isCustomDisabled={insuranceStatus === undefined}
                    />
                </Screen>
            )}
        </>
    )
}
export default InsuranceView

const styleDesc = StyleSheet.create({
    h1: {
        fontWeight: 'bold',
        color: 'black',
    },
    p: {
        color: 'black',
    },
    i: {
        fontStyle: 'italic',
        color: 'black',
    },
    strong: {
        fontWeight: 'bold',
        color: 'black',
    },
    ul: {
        color: 'black',
    },
    li: {
        color: 'black',
    },
    ol: {
        color: 'black',
    },
})
const styles = StyleSheet.create({
    container: {
        flex: 1,
    },
    contentContainerStyle: { flexGrow: 1 },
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
    itemSeparator: {
        width: '100%',
        height: 0.5,
        paddingTop: SPACE.lg,
    },

    itemVerticalSeparator: {
        height: 20,
        width: 1.5,
        backgroundColor: COLORS.theme?.interface['300'],
    },
    leftContainer: {
        marginTop: SPACE.xs,
        flexDirection: 'row',
        paddingVertical: SPACE._2xs,
        alignItems: 'center',
        alignContent: 'center',
    },
    childContainer: {
        paddingVertical: SPACE.lg,
        borderWidth: 1,
        marginHorizontal: SPACE.sm,
        marginBottom: SPACE.lg,
        borderRadius: 6,
    },
})
