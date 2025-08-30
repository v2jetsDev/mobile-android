import {
    View,
    StyleSheet,
    Pressable,
    ScrollView,
    TextInput,
    Platform,
    KeyboardAvoidingView,
} from 'react-native'
import React, { FC, useCallback, useRef, useState } from 'react'
import { GenericModal } from 'ui/components/templates/modal/GenericModal'
import { COLORS, FONT_SIZE, SPACE, STRINGS } from 'config'
import { AppLabel, TEXT_TYPE } from 'ui/components/atoms/app_label/AppLabel'
import Strings from 'config/Strings'
import Cross from 'ui/components/svgassets/Cross'

import ItemCatering from 'ui/components/organisms/item_catering/ItemCatering'
import { FlatListWithPb } from 'ui/components/organisms/flat_list/FlatListWithPb'
import {
    CateringMenu,
    CateringMenuItem,
} from 'models/api_responses/CateringInfoResponseModel'
import { shadowStyleProps } from 'utils/Util'
import BottomViewWithButton from 'ui/components/atoms/bottom_view_with_button/BottomViewWithButton'
import { useSafeAreaInsets } from 'react-native-safe-area-context'
import EmptyStateImage from 'ui/components/svgassets/IcTripsEmptyState'
import FlatListEmptyState from 'ui/components/organisms/flatlist_empty_state/FlatListEmptyState'
import useEffectWithSkipFirstTime from 'hooks/useEffectWithSkipFirstTime'

type props = {
    showModal: boolean
    onModalClose: () => void
    onSubmit: () => void
    didSelectMenu: (
        index: number,
        menu: CateringMenuItem,
        updateQuantity?: boolean
    ) => void
    didChangeText: (customOrder: string) => void
    cateringMenu: CateringMenu[] | undefined
    shouldShowProgressBar: boolean
    error: string | undefined
    onRefreshCallBack: () => void
    cateringApiLoading: boolean
    customText: string
}

const CateringInfoView: FC<props> = ({
    showModal,
    onModalClose,
    onSubmit,
    didSelectMenu,
    didChangeText,
    cateringMenu,
    shouldShowProgressBar,
    error,
    onRefreshCallBack,
    cateringApiLoading,
    customText,
}) => {
    const [message, setMessage] = useState<string>(customText)

    useEffectWithSkipFirstTime(() => {
        setMessage(customText)
    }, [])

    const scrollViewRef = useRef<any>()

    const renderItem = useCallback(
        ({ item, index }: { item: CateringMenu; index: number }) => {
            return (
                <ItemCatering
                    item={item}
                    didSelectMenu={(
                        menu: CateringMenuItem,
                        updateQuantity: boolean | undefined
                    ) => didSelectMenu(index, menu, updateQuantity)}
                />
            )
        },
        [didSelectMenu]
    )

    const safeAreaInset = useSafeAreaInsets()

    return (
        <GenericModal visibility={showModal} hideSelf={onModalClose}>
            <KeyboardAvoidingView
                behavior={Platform.OS === 'ios' ? 'padding' : undefined}
                keyboardVerticalOffset={Platform.OS === 'ios' ? 40 : 0}
                style={styles.keyboardAvoidingView}
            >
                <View style={{ flex: 1 }}>
                    <View style={[styles.titleContainer]}>
                        <AppLabel
                            style={styles.title}
                            text={Strings.cateringInfo.catering_details}
                            textType={TEXT_TYPE.BOLD}
                        />
                        <Pressable style={styles.cross} onPress={onModalClose}>
                            <Cross
                                width={22}
                                height={22}
                                fill={COLORS.black}
                                onPress={onModalClose}
                            />
                        </Pressable>
                    </View>
                    <ScrollView
                        ref={scrollViewRef}
                        showsVerticalScrollIndicator={false}
                        style={[styles.scrollView]}
                        contentContainerStyle={{ flexGrow: 1 }}
                    >
                        <FlatListWithPb
                            data={cateringMenu}
                            renderItem={renderItem}
                            shouldShowProgressBar={shouldShowProgressBar}
                            isAllDataLoaded={true}
                            scrollEnabled={false}
                            keyExtractor={(item) => item.id.toString()}
                            error={error}
                            showsVerticalScrollIndicator={false}
                            pullToRefreshCallback={onRefreshCallBack}
                            noRecordFoundImage={
                                <FlatListEmptyState
                                    image={() => (
                                        <EmptyStateImage
                                            width={180}
                                            height={78}
                                        />
                                    )}
                                    title={STRINGS.cateringInfo.empty_state}
                                    description={STRINGS.cateringInfo.empty_dec}
                                />
                            }
                            ItemSeparatorComponent={() => <View />}
                            contentContainerStyle={[
                                {
                                    marginBottom: SPACE.sm,
                                    paddingHorizontal: SPACE._2xl,
                                },
                            ]}
                        />
                        {!shouldShowProgressBar && error === undefined && (
                            <>
                                <AppLabel
                                    text={STRINGS.cateringInfo.custom_catering_order.toUpperCase()}
                                    textType={TEXT_TYPE.BOLD}
                                    style={[styles.bottomText]}
                                />
                                <TextInput
                                    placeholder={
                                        Strings.cateringInfo.placeholder
                                    }
                                    value={message}
                                    numberOfLines={6}
                                    multiline={true}
                                    onFocus={() => {
                                        scrollViewRef.current.scrollToEnd({
                                            animated: true,
                                        })
                                    }}
                                    onChangeText={(value) => {
                                        setMessage(value)
                                        didChangeText(value)
                                    }}
                                    style={[styles.textFieldStyle]}
                                    placeholderTextColor={
                                        COLORS.theme?.interface[600]
                                    }
                                />
                            </>
                        )}
                    </ScrollView>
                </View>
                {!shouldShowProgressBar &&
                    cateringMenu !== undefined &&
                    error === undefined && (
                        <BottomViewWithButton
                            text={Strings.cateringInfo.submit.toUpperCase()}
                            onPress={onSubmit}
                            containerStyle={
                                safeAreaInset.bottom <= 0
                                    ? { paddingBottom: SPACE._2xl }
                                    : undefined
                            }
                            appButtonProps={{
                                shouldShowProgressBar: cateringApiLoading,
                            }}
                        />
                    )}
            </KeyboardAvoidingView>
        </GenericModal>
    )
}

export default CateringInfoView

const styles = StyleSheet.create({
    container: {
        paddingTop: SPACE._3xl,
        paddingHorizontal: SPACE._2xl,
    },
    cross: {
        paddingVertical: SPACE._2xs,
        paddingLeft: SPACE._2xs,
    },
    keyboardAvoidingView: {
        flex: 1,
    },
    titleContainer: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 16,
        paddingTop: SPACE._3xl,
        paddingHorizontal: SPACE._2xl,
    },
    title: {
        fontSize: FONT_SIZE.sm,
    },
    bottomView: {
        bottom: 0,
        backgroundColor: COLORS.white,
        position: 'absolute',
        height: 90,
        width: '100%',
        paddingHorizontal: SPACE._2xl,
        justifyContent: 'center',
        ...shadowStyleProps,
        elevation: 5,
    },
    scrollView: {},
    buttonText: {
        color: COLORS.white,
        fontSize: FONT_SIZE.sm,
    },
    button: {
        borderRadius: 6,
    },
    bottomText: {
        color: COLORS.black,
        fontSize: FONT_SIZE._2xs,
        marginTop: -10,
        paddingHorizontal: SPACE._2xl,
    },
    textFieldStyle: {
        textAlignVertical: 'top',
        marginTop: SPACE._2md,
        borderWidth: 0.5,
        borderRadius: 6,
        height: 100,
        color: COLORS.black,
        paddingLeft: SPACE.md,
        paddingTop: Platform.OS === 'ios' ? SPACE.lg : SPACE._2md,
        borderColor: COLORS.theme?.interface[300],
        marginBottom: SPACE.lg,
        marginHorizontal: SPACE._2xl,
    },
})
