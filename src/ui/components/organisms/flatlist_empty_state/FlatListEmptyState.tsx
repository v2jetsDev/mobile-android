import { View, StyleSheet, ScrollView, RefreshControl } from 'react-native'
import React, { FC } from 'react'
import { COLORS, FONT_SIZE, SPACE } from 'config'
import {
    AppButton,
    BUTTON_TYPES,
} from 'ui/components/molecules/app_button/AppButton'
import { AppLabel, TEXT_TYPE } from 'ui/components/atoms/app_label/AppLabel'
import { SvgProp } from 'utils/Util'

type props = {
    image?: SvgProp
    onPress?: () => void
    shouldShowButton?: boolean
    buttonText?: string
    title?: string
    description?: string
    onRefresh?: () => void
    isRefreshing?: boolean
    disable?: boolean
}

const FlatListEmptyState: FC<props> = ({
    image,
    onPress,
    shouldShowButton,
    buttonText,
    title,
    children,
    description,
    onRefresh,
    isRefreshing,
    disable,
}) => {
    return (
        <ScrollView
            contentContainerStyle={styles.scrollContainer}
            showsVerticalScrollIndicator={false}
            refreshControl={
                onRefresh ? (
                    <RefreshControl
                        refreshing={isRefreshing ?? false}
                        onRefresh={onRefresh}
                    />
                ) : undefined
            }
        >
            <View style={styles.container}>
                {image?.(undefined, 20, 20)}
                <AppLabel
                    text={title}
                    textType={TEXT_TYPE.SEMI_BOLD}
                    style={styles.title}
                    numberOfLines={0}
                />
                <AppLabel
                    text={description}
                    numberOfLines={0}
                    style={styles.desc}
                />
                {shouldShowButton && (
                    <AppButton
                        text={buttonText}
                        buttonType={BUTTON_TYPES.NORMAL}
                        textType={TEXT_TYPE.SEMI_BOLD}
                        textStyle={[styles.buttonText]}
                        buttonStyle={styles.buttonContainer}
                        onPress={onPress}
                        isDisable={disable}
                    />
                )}
                {children}
            </View>
        </ScrollView>
    )
}

export default FlatListEmptyState

const styles = StyleSheet.create({
    container: {
        justifyContent: 'center',
        alignItems: 'center',
        paddingHorizontal: SPACE._2xl,
    },
    scrollContainer: {
        flex: 1,
        justifyContent: 'center',
    },
    title: {
        fontSize: FONT_SIZE.lg,
        paddingTop: SPACE._2xl,
        textAlign: 'center',
    },
    desc: {
        paddingTop: SPACE.sm,
        fontSize: FONT_SIZE._2xs,
        textAlign: 'center',
        paddingHorizontal: SPACE._3xl,
    },
    buttonText: {
        fontSize: FONT_SIZE.sm,
        color: COLORS.theme?.primaryBackground,
        textTransform: 'uppercase',
    },
    buttonContainer: {
        marginTop: SPACE._2xl,
        borderRadius: 6,
        backgroundColor: COLORS.theme?.primaryColor,
    },
})
