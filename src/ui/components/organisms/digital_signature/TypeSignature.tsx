import { COLORS, EVENT, FONT_SIZE, SPACE } from 'config'
import Fonts from 'config/Fonts'
import Strings from 'config/Strings'
import React, { FC, useCallback, useRef, useState } from 'react'
import {
    KeyboardAvoidingView,
    Platform,
    Pressable,
    ScrollView,
    StyleSheet,
    View,
} from 'react-native'
import { AppLabel, TEXT_TYPE } from 'ui/components/atoms/app_label/AppLabel'
import { AppInputField } from 'ui/components/molecules/appinputfield/AppInputField'
import { AppButton } from 'ui/components/molecules/app_button/AppButton'
import { FlatListWithPb } from '../flat_list/FlatListWithPb'
import { FontOptions, FontOptionsList } from './FontOptions'
import ViewShot from 'react-native-view-shot'
import EventBus from 'react-native-event-bus'
import { AppLog } from 'utils/Util'
import Screen from 'ui/components/atoms/Screen'
import SimpleToast from 'react-native-simple-toast'

type props = {}

const TypeSignature: FC<props> = ({}) => {
    const scrollViewRef = useRef<any>()
    const [selectedFont, setSelectedFont] = useState<FontOptions>(
        FontOptionsList[0]
    )
    const viewShotRef = useRef<any>()
    const [signatureText, setSignatureText] = useState<string>('')
    const renderItem = useCallback(
        ({ item, index }: { item: FontOptions; index: number }) => {
            return (
                <Pressable
                    style={[
                        selectedFont?.id === index + 1
                            ? styles.selectedView
                            : styles.unselectedView,
                    ]}
                    onPress={() => setSelectedFont(item)}
                >
                    <AppLabel
                        text="Aris"
                        style={[
                            styles.optionText,
                            { fontFamily: item.fontFamily },
                        ]}
                    />
                </Pressable>
            )
        },
        [selectedFont?.id]
    )

    const handleConfirm = () => {
        if (signatureText !== '') {
            viewShotRef.current
                .capture({ result: 'base64' })
                .then((data: string) => {
                    const signature = {
                        value: 'data:image/png;base64,' + data,
                        type: 'type',
                    }
                    EventBus.getInstance().fireEvent(
                        EVENT.CONFIRM_SIGNATURE,
                        signature
                    )
                })
                .catch((e: string) => {
                    AppLog.log(() => e)
                })
        } else {
            SimpleToast.show('Please type your signature')
        }
    }

    return (
        <KeyboardAvoidingView
            behavior={Platform.OS === 'ios' ? 'padding' : undefined}
            keyboardVerticalOffset={Platform.OS === 'ios' ? 40 : 0}
            style={styles.container}
        >
            <Screen style={[styles.container]}>
                <ScrollView
                    ref={scrollViewRef}
                    showsVerticalScrollIndicator={false}
                    contentContainerStyle={{
                        flexGrow: 1,
                        paddingBottom:
                            Platform.OS === 'ios' ? SPACE._4xl + SPACE._4xl : 0,
                    }}
                >
                    <View style={[styles.signatureContainer]}>
                        <ViewShot
                            ref={viewShotRef}
                            options={{ result: 'base64' }}
                            style={{ height: '100%', width: '100%' }}
                        >
                            <AppInputField
                                onChangeText={(value) =>
                                    setSignatureText(value)
                                }
                                style={[
                                    styles.textfield,
                                    {
                                        fontFamily: selectedFont.fontFamily,
                                    },
                                ]}
                                viewStyle={[styles.textfieldView]}
                                multiline={false}
                                valueToShowAtStart={signatureText}
                            />
                        </ViewShot>
                    </View>
                    <AppLabel
                        text={Strings.digitalSignature.selectFont}
                        style={[styles.bottomText]}
                        textType={TEXT_TYPE.SEMI_BOLD}
                    />
                    <FlatListWithPb
                        data={FontOptionsList}
                        renderItem={renderItem}
                        horizontal={true}
                        scrollEnabled={true}
                        listKey="2"
                        keyExtractor={(item) => item.id.toString()}
                        showsHorizontalScrollIndicator={false}
                        ItemSeparatorComponent={() => <View />}
                        contentContainerStyle={[
                            {
                                marginTop: SPACE.md,
                                marginBottom: SPACE._2xs,
                                paddingLeft: SPACE.lg,
                            },
                        ]}
                    />

                    <View style={[styles.bottomView]}>
                        <AppButton
                            text="Done"
                            onPress={() => handleConfirm()}
                            buttonStyle={[styles.buttonStyle]}
                        />
                    </View>
                </ScrollView>
            </Screen>
        </KeyboardAvoidingView>
    )
}

export default TypeSignature

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: COLORS.white,
    },
    signatureContainer: {
        height: 300,
        width: '100%',
        alignSelf: 'center',
        borderTopWidth: 0.5,
        borderBottomWidth: 0.5,
        backgroundColor: COLORS.theme?.interface[50],
        borderColor: COLORS.theme?.interface[300],
        overflow: 'hidden',
        marginVertical: SPACE.lg,
        justifyContent: 'center',
        alignItems: 'center',
    },
    bottomText: {
        color: COLORS.theme?.interface[600],
        alignSelf: 'center',
        fontSize: FONT_SIZE._2xs,
    },
    bottomView: {
        paddingBottom: SPACE._3xl,
        paddingHorizontal: SPACE._2xl,
        marginTop: SPACE.md,
        width: '100%',
    },
    buttonStyle: {
        borderRadius: 6,
    },
    inputField: {
        backgroundColor: 'red',
    },
    dumytext: {
        fontSize: FONT_SIZE._3xl,
        color: COLORS.theme?.interface[600],
        alignSelf: 'center',
        fontFamily: Fonts.hurricane,
    },
    selectedView: {
        backgroundColor: COLORS.white,
        paddingVertical: SPACE.xs,
        paddingHorizontal: SPACE.lg,
        borderRadius: 6,
        borderColor: COLORS.red2,
        justifyContent: 'center',
        alignItems: 'center',
        borderWidth: 0.5,
        marginRight: SPACE.lg,
    },
    unselectedView: {
        backgroundColor: COLORS.theme?.interface[50],
        paddingVertical: SPACE.xs,
        paddingHorizontal: SPACE.lg,
        borderRadius: 6,
        borderColor: COLORS.theme?.interface[300],
        justifyContent: 'center',
        alignItems: 'center',
        marginRight: SPACE.lg,
        borderWidth: 0.5,
    },
    optionText: {
        fontSize: FONT_SIZE._2xl,
    },
    textfieldView: {},
    textfield: {
        fontSize: 50,
        color: COLORS.black,
        fontFamily: Fonts.hurricane,
        textAlign: 'center',
    },
})
