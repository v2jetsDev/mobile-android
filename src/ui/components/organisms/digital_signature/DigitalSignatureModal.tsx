import React, {
    FC,
    useCallback,
    useEffect,
    useLayoutEffect,
    useState,
} from 'react'
import { StyleSheet, View } from 'react-native'
import { COLORS, EVENT, FONT_SIZE, SPACE, STRINGS } from 'config'
import Strings from 'config/Strings'
import {
    Choice,
    SegmentedControl,
} from 'ui/components/molecules/segmented_control/SegmentedControl'
import { SignatureTabRoutes } from 'routes/DigitalSignatureRoutes'
import { StackNavigationProp } from '@react-navigation/stack'
import { useNavigation } from '@react-navigation/native'
import HeaderTitle from 'ui/components/headers/header_title/HeaderTitle'
import HeaderLeftTextWithIcon from 'ui/components/headers/header_left_text_with_icon/HeaderLeftTextWithIcon'
// import Left from 'assets/images/left.svg'
import Left from 'ui/components/svgassets/Left'
import { DigitalSignatureTabParamsList } from 'routes/DigitalSignatureStack'
import EventBus from 'react-native-event-bus'
import { AppLog } from 'utils/Util'

type props = {}

export const sourceTabs: Choice[] = [
    { label: 'Draw', value: 'draw' },
    { label: 'Type', value: 'type' },
    { label: 'Photo', value: 'photo' },
]
type HomeNavigationProps = StackNavigationProp<
    DigitalSignatureTabParamsList,
    'SignatureDraw'
>

const DigitalSignatureController: FC<props> = ({}) => {
    const navigation = useNavigation<HomeNavigationProps>()
    const [selectedIndex, setSelectedIndex] = useState(0)
    const onTabChanged = useCallback(
        (tab: Choice) => {
            console.log("ENTERRRRRR    ", tab)
            switch (tab.value) {
                case 'draw':
                    navigation.navigate('DigitalSignature', { screen: 'SignatureDraw' })
                    return
                case 'type':
                    navigation.navigate('DigitalSignature', { screen: 'SignatureType' })
                    return
                case 'photo':
                    navigation.navigate('DigitalSignature', { screen: 'SignatureImage' })
                    return
                default:
                    return
            }
        },
        [navigation]
    )

    useLayoutEffect(() => {
        navigation.setOptions({
            headerTitle: () => (
                <HeaderTitle text={Strings.digitalSignature.addSignature} />
            ),
            headerLeft: () => (
                <HeaderLeftTextWithIcon
                    icon={() =>  <Left width={12} height={12} />}
                    text={STRINGS.common.back_btn}
                    onPress={() => {
                        navigation.goBack()
                    }}
                />
            ),
            headerStyle: {
                backgroundColor: COLORS.black,
            },
        })
    }, [navigation])

    const didConfirmSign = useCallback(
        (sign: string) => {
            AppLog.log(() => 'sign => ' + sign)
            navigation.goBack()
        },
        [navigation]
    )

    useEffect(() => {
        EventBus.getInstance().addListener(
            EVENT.CONFIRM_SIGNATURE,
            didConfirmSign
        )

        return () => EventBus.getInstance().removeListener(didConfirmSign)
    }, [didConfirmSign])

    return (
        <View style={[styles.rootContainer]}>
            <View style={styles.topView}>
                <SegmentedControl
                    onChange={(value, index) => {
                        setSelectedIndex(index)
                        onTabChanged(value)
                    }}
                    values={sourceTabs}
                    selectedIndex={selectedIndex}
                />
            </View>
            <SignatureTabRoutes />
        </View>
    )
}

export default DigitalSignatureController

const styles = StyleSheet.create({
    rootContainer: {
        flex: 1,
        backgroundColor: COLORS.white,
    },
    topView: {
        paddingTop: SPACE._3xl,
        paddingHorizontal: SPACE._2xl,
    },
    titleContainer: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: SPACE._2md,
    },
    title: {
        fontSize: FONT_SIZE.sm,
    },
})
