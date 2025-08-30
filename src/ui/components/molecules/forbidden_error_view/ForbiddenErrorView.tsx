import React, { FC } from 'react'
import { StyleSheet, View } from 'react-native'
import Map from 'assets/images/map.svg'
import { COLORS, FONT_SIZE, SPACE, STRINGS } from 'config'
import { AppLabel, TEXT_TYPE } from 'ui/components/atoms/app_label/AppLabel'
import { AppButton } from '../app_button/AppButton'

type props = {
    title: string
    message: string
    onPress: () => void
}

const ForbiddenErrorView: FC<props> = ({ title, message, onPress }) => {
    return (
        <View style={[styles.errorView, { paddingHorizontal: SPACE.lg }]}>
            {/* <Map height={'100%'} width={'100%'} /> */}
            <View style={[styles.forbiddenContainer]}>
                <AppLabel
                    text={title}
                    style={[styles.forbiddenText]}
                    textType={TEXT_TYPE.SEMI_BOLD}
                />
                <AppLabel
                    text={message}
                    style={[styles.forbiddenDesc]}
                    textType={TEXT_TYPE.SEMI_BOLD}
                    numberOfLines={0}
                />
                <AppButton
                    text={STRINGS.reviewContract.backToHome}
                    buttonStyle={[styles.bottomButton]}
                    textType={TEXT_TYPE.SEMI_BOLD}
                    textStyle={[styles.buttonText]}
                    onPress={onPress}
                />
            </View>
        </View>
    )
}

export default ForbiddenErrorView

const styles = StyleSheet.create({
    forbiddenText: {
        fontSize: FONT_SIZE._3xl,
        color: COLORS.red2,
    },
    forbiddenDesc: {
        fontSize: FONT_SIZE.lg,
        textAlign: 'center',
    },
    forbiddenContainer: {
        position: 'absolute',
        justifyContent: 'center',
        alignItems: 'center',
        flexDirection: 'column',
    },
    errorView: {
        width: '100%',
        height: '100%',
        justifyContent: 'center',
        alignItems: 'center',
    },
    bottomButton: {
        marginTop: SPACE.xl,
        borderRadius: 6,
        width: 150,
    },
    buttonText: {
        fontSize: FONT_SIZE.lg,
    },
})
