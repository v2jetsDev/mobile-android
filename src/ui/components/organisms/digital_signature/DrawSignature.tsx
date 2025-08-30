import { COLORS, EVENT, FONT_SIZE, SPACE } from 'config'
import Strings from 'config/Strings'
import React, { FC, useRef, useState } from 'react'
import { StyleSheet, View } from 'react-native'
import Signature, { SignatureViewRef } from 'react-native-signature-canvas'
import { AppLabel, TEXT_TYPE } from 'ui/components/atoms/app_label/AppLabel'
import { AppButton } from 'ui/components/molecules/app_button/AppButton'
import { AppLog } from 'utils/Util'
import EventBus from 'react-native-event-bus'
import SimpleToast from 'react-native-simple-toast'

type props = {}

const webStyle = `
        .m-signature-pad--body {
            position: absolute;
            bottom: 0px;
            top: 0px;
            left: 0px;
            right: 0px;
            border: none;
            background-color: #F9FAFB;
        }
        .m-signature-pad--footer
            .button.clear {
                display: none
            }
            .button.save {
                display: none
            }
        .m-signature-pad--footer {
            display: none
        }
      
    `

const DrawSignature: FC<props> = ({}) => {
    const [digitalsignature, setDigitalSignature] = useState<string>('')
    const ref = useRef<SignatureViewRef>(null)
    const handleEmpty = () => {}

    const handleClear = () => {
        ref.current?.clearSignature()
        setDigitalSignature('')
    }

    const handleEnd = () => {
        ref.current?.readSignature()
    }

    const handleData = (data: any) => {
        AppLog.log(() => 'handleData' + JSON.stringify(data))
    }

    const handleOK = (signature: string) => {
        setDigitalSignature(signature)
        ref.current?.readSignature()
    }

    const handleConfirm = () => {
        if (digitalsignature !== '') {
            const signature = {
                value: digitalsignature,
                type: 'draw',
            }
            EventBus.getInstance().fireEvent(EVENT.CONFIRM_SIGNATURE, signature)
        } else {
            SimpleToast.show('Please sign the contract')
        }
    }

    return (
        <View style={[styles.container]}>
            <View style={[styles.signatureContainer]}>
                <Signature
                    ref={ref}
                    onEnd={handleEnd}
                    onOK={handleOK}
                    onEmpty={handleEmpty}
                    webStyle={webStyle}
                    onGetData={handleData}
                    autoClear={false}
                    descriptionText={'Digital Signature Pad'}
                    clearText={'CLEAR'}
                    backgroundColor={COLORS.transparent}
                    trimWhitespace={false}
                    style={{ flex: 1 }}
                />
            </View>
            <AppLabel
                text={Strings.digitalSignature.drawYourSiganture}
                style={[styles.bottomText]}
                textType={TEXT_TYPE.SEMI_BOLD}
            />
            <View style={[styles.bottomView]}>
                <View style={[styles.buttonContainer]}>
                    <AppButton
                        text="Clear"
                        onPress={() => handleClear()}
                        buttonStyle={[styles.buttonStyle]}
                    />
                    <AppButton
                        text="Done"
                        onPress={() => handleConfirm()}
                        buttonStyle={[styles.buttonStyle]}
                    />
                </View>
            </View>
        </View>
    )
}

export default DrawSignature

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
    buttonContainer: {
        marginTop: SPACE._2md,
        flexDirection: 'row',
        justifyContent: 'space-between',
    },
    buttonStyle: {
        borderRadius: 6,
        flex: 0.45,
    },
    bottomView: {
        paddingBottom: SPACE._3xl,
        paddingHorizontal: SPACE._2xl,
        bottom: 0,
        position: 'absolute',
        width: '100%',
    },
    bottomText: {
        color: COLORS.theme?.interface[600],
        alignSelf: 'center',
        fontSize: FONT_SIZE._2xs,
    },
})
