import { COLORS, EVENT, FONT_SIZE, SPACE } from 'config'
import Strings from 'config/Strings'
import MyImagePickerResponse from 'models/api_responses/MyImagePickerResponse'
import React, { FC, useEffect, useState } from 'react'
import { View, StyleSheet, Image } from 'react-native'
import { Asset } from 'react-native-image-picker'
import { AppLabel, TEXT_TYPE } from 'ui/components/atoms/app_label/AppLabel'
import {
    AppButton,
    BUTTON_TYPES,
} from 'ui/components/molecules/app_button/AppButton'
import { useImageUpload } from 'hooks/useImageUpload'
import { DocumentPickerResponse } from 'react-native-document-picker'
import EventBus from 'react-native-event-bus'
import SimpleToast from 'react-native-simple-toast'

type props = {}
export type DocumentPicker =
    | (Asset | DocumentPickerResponse) & MyImagePickerResponse

const ImageSignature: FC<props> = ({}) => {
    const { openCamera, fileName, openGallery } = useImageUpload(true)
    const [image, setImage] = useState<string>('')

    useEffect(() => {
        if ((Object.values(fileName ?? {})?.length ?? 0) > 0) {
            let img = `data:${fileName?.type};base64,${fileName?.base64}`
            setImage(img)
        }
    }, [fileName])

    const didConfirmSign = () => {
        if (image !== '') {
            const signature = {
                value: image,
                type: 'image',
            }
            EventBus.getInstance().fireEvent(EVENT.CONFIRM_SIGNATURE, signature)
        } else {
            SimpleToast.show('Please upload your signature')
        }
    }

    return (
        <View style={[styles.container]}>
            <View style={[styles.signatureContainer]}>
                <Image
                    source={{
                        uri: image,
                    }}
                    style={styles.imageStyle}
                    resizeMode={'contain'}
                />
            </View>
            <AppLabel
                text={Strings.digitalSignature.selectPhoto}
                style={[styles.bottomText]}
                textType={TEXT_TYPE.SEMI_BOLD}
            />
            <View style={styles.buttonWrapper}>
                <View style={{ flexDirection: 'row' }}>
                    <AppButton
                        text="Photo library"
                        buttonType={BUTTON_TYPES.NORMAL}
                        buttonStyle={[styles.whiteButtonStyle]}
                        textType={TEXT_TYPE.SEMI_BOLD}
                        textStyle={styles.buttonText}
                        onPress={() => openGallery(false)}
                    />
                    <AppButton
                        text="Capture a photo"
                        buttonType={BUTTON_TYPES.NORMAL}
                        buttonStyle={[styles.whiteButtonStyle]}
                        textType={TEXT_TYPE.SEMI_BOLD}
                        textStyle={styles.buttonText}
                        onPress={() => openCamera()}
                    />
                </View>
            </View>
            <View style={[styles.bottomView]}>
                <AppButton
                    text="Done"
                    onPress={() => didConfirmSign()}
                    buttonStyle={[styles.buttonStyle]}
                />
            </View>
        </View>
    )
}

export default ImageSignature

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
    buttonWrapper: {
        paddingHorizontal: SPACE._2xl,
        justifyContent: 'space-between',
        alignContent: 'space-between',
    },
    whiteButtonStyle: {
        flex: 1,
        marginTop: SPACE.md,
        backgroundColor: COLORS.white,
        borderColor: COLORS.grey_normal,
        borderWidth: 1,
        borderRadius: 8,
        marginHorizontal: SPACE.sm,
    },
    buttonText: { color: COLORS.black },
    imageStyle: { width: '100%', height: 300 },
    buttonStyle: {
        borderRadius: 8,
    },
    buttonContainer: {
        marginTop: SPACE._2md,
        flexDirection: 'row',
        justifyContent: 'space-between',
    },
})
