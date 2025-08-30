import React, { FC } from 'react'
import { Modal, Pressable, StyleSheet, View } from 'react-native'

// import Cross from 'assets/images/cross.svg'
import Cross from 'ui/components/svgassets/Cross'

import { COLORS, FONT_SIZE, SPACE, STRINGS } from 'config'
import {
    // AppLabelProps,
    AppLabel,
    TEXT_TYPE,
} from 'ui/components/atoms/app_label/AppLabel'
import { shadowStyleProps } from 'utils/Util'
import { Flier } from 'models/api_responses/GetFliersResponseModel'

type Props = {
    crossIconPress: () => void
    shouldShowCrossIcon?: boolean
    isVisible: boolean
    passengerRef: Flier | undefined
}
type Item = {
    title: string
    value: string | undefined
}
const RowItem: FC<Item> = ({ title, value }) => {
    return (
        <View
            style={{
                paddingVertical: SPACE._2xs,
            }}
        >
            <View style={styles.rowItemCont}>
                <AppLabel text={title} style={styles.textFeild} />
                <AppLabel text={value} style={styles.valueFeild} />
            </View>
        </View>
    )
}
const PassengerAlert: FC<Props> = React.memo(
    ({ crossIconPress, shouldShowCrossIcon, isVisible, passengerRef }) => {
        return (
            <Modal
                testID="popup-modal"
                visible={isVisible}
                animationType="fade"
                transparent={true}
            >
                <View style={styles.root}>
                    <View style={[styles.content]}>
                        <View style={styles.textContainer}>
                            <AppLabel
                                style={[styles.titleStyle]}
                                textType={TEXT_TYPE.BOLD}
                                text={STRINGS.AddFrequentFlier.passengerDetail}
                                numberOfLines={0}
                            />

                            {shouldShowCrossIcon && (
                                <Pressable
                                    onPress={crossIconPress}
                                    style={[styles.crossContainer]}
                                >
                                    <Cross
                                        width={22}
                                        height={22}
                                        fill={COLORS.black}
                                    />
                                </Pressable>
                            )}
                            <View style={{ marginTop: 5 }}>
                                <RowItem
                                    title={'Full Name'}
                                    value={`${passengerRef?.firstName}${
                                        passengerRef?.middleName
                                            ? ' ' + passengerRef?.middleName
                                            : ''
                                    } ${passengerRef?.lastName}`}
                                />
                                {passengerRef?.gender !== null && (
                                    <RowItem
                                        title={'Gender'}
                                        value={passengerRef?.gender?.toString()}
                                    />
                                )}
                                {passengerRef?.dateOfBirth !== null && (
                                    <RowItem
                                        title={'Date of birth'}
                                        value={passengerRef?.dateOfBirth?.toString()}
                                    />
                                )}
                                {passengerRef?.weight !== null && (
                                    <RowItem
                                        title={'Estimated weight'}
                                        value={passengerRef?.weight}
                                    />
                                )}
                                {passengerRef?.passportNumber !== null && (
                                    <RowItem
                                        title={'Passport number'}
                                        value={passengerRef?.passportNumber}
                                    />
                                )}
                                {passengerRef?.email !== '' && (
                                    <RowItem
                                        title={'Email'}
                                        value={passengerRef?.email}
                                    />
                                )}
                                {passengerRef?.mobileNumber !== '' && (
                                    <RowItem
                                        title={'Phone number'}
                                        value={passengerRef?.mobileNumber}
                                    />
                                )}
                            </View>
                        </View>
                    </View>
                </View>
            </Modal>
        )
    }
)

const styles = StyleSheet.create({
    root: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: 'rgba(90,94,94,0.6)',
    },
    content: {
        width: '100%',
        maxWidth: 300,
        borderRadius: 12,
        overflow: 'hidden',
        ...shadowStyleProps,
        paddingBottom: SPACE.md,
        backgroundColor: COLORS.theme?.interface['100'],
    },
    textContainer: {
        padding: SPACE.lg,
    },
    titleStyle: {
        fontSize: FONT_SIZE.base,
        textAlign: 'center',
    },
    crossContainer: {
        paddingVertical: SPACE.md,
        paddingRight: SPACE.md,
        paddingLeft: SPACE.md,
        position: 'absolute',
        zIndex: 1,
        alignSelf: 'flex-end',
    },
    rowItemCont: {
        justifyContent: 'flex-start',
        alignItems: 'flex-start',
    },
    textFeild: {
        fontSize: FONT_SIZE.xs,
        fontWeight: '600',
        marginVertical: 5,
    },
    valueFeild: {
        fontSize: FONT_SIZE._2xs,
        width: '100%',
        textAlign: 'left',
        padding: 8,
        borderWidth: 0.3,
        borderRadius: 5,
    },
})

export default PassengerAlert
