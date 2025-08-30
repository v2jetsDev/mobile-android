import { COLORS, FONT_SIZE, SPACE } from 'config'
import BottomSheetItem from 'models/BottomSheetItem'
import React, { FC, useCallback, useEffect, useMemo, useRef } from 'react'
import {
    Modal,
    Pressable,
    StyleSheet,
    TouchableOpacity,
    View,
    Image,
    Button,
    Text
} from 'react-native'
// import BottomSheet from 'reanimated-bottom-sheet'
import BottomSheet, { BottomSheetModal, BottomSheetModalProvider, BottomSheetView } from '@gorhom/bottom-sheet';
import { AppLabel, TEXT_TYPE } from 'ui/components/atoms/app_label/AppLabel'
import Separator from 'ui/components/atoms/separator/Separator'
import { shadowStyleProps } from 'utils/Util'
import Animated, { withDecay } from 'react-native-reanimated'
import { useSafeAreaInsets } from 'react-native-safe-area-context'
import { GestureHandlerRootView } from 'react-native-gesture-handler';

const AnimatedView = Animated.View

type Props = {
    isVisible: Boolean
    onItemClicked: (item: BottomSheetItem) => void
    items: BottomSheetItem[]
    onClosed?: (isClose: boolean) => void
    title: string
}

const AppBottomSheet: FC<Props> = ({
    isVisible,
    onItemClicked,
    items,
    onClosed,
    title,
}) => {
    // const bottomSheetRef = useRef<any>()

    // useEffect(() => {
    //     bottomSheetRef?.current?.snapToIndex(1)
    // })
    const renderContent = () => (
        <View>
            <View
                style={[
                    styles.sheetContainer,
                    {
                        backgroundColor: COLORS.white,
                        width: "100%",
                    },
                ]}
            >
                <View style={[styles.topView]}>
                    <AppLabel text={title} style={[styles.title]} />
                </View>
                {items.map((status) => {
                    return (
                        <>
                            <Separator
                                color={COLORS.theme?.interface[300]}
                                thickness={0.5}
                            />
                            <TouchableOpacity
                                style={[styles.option]}
                                onPress={() => onItemClicked(status)}
                            >
                                <AppLabel
                                    style={[styles.optionText]}
                                    text={status.title!}
                                    textType={TEXT_TYPE.SEMI_BOLD}
                                />
                            </TouchableOpacity>
                            <View style={[styles.statusOptionBottomHeight]} />
                        </>
                    )
                })}
            </View>
            <View style={{flex: 1, justifyContent: "center", alignItems: "center"}}>
            <TouchableOpacity
                style={[styles.bottomButton]}
                onPress={() => onClosed?.(true)}
            >
                <AppLabel
                    text={'Cancel'}
                    style={[styles.bottomButtonText]}
                    textType={TEXT_TYPE.SEMI_BOLD}
                />
            </TouchableOpacity>
            </View>
        </View>
    )

    const renderShadow = () => {
        return (
            <AnimatedView
                pointerEvents="none"
                style={[
                    styles.shadowContainer,
                    {
                        opacity: 0.5,
                    },
                ]}
            />
        )
    }

// ref
  const bottomSheetModalRef = useRef<BottomSheetModal>(null);

  // callbacks
  const handlePresentModalPress = useCallback(() => {
    bottomSheetModalRef.current?.present();
  }, []);
  const handleSheetChanges = useCallback((index: number) => {
    console.log('handleSheetChanges', index);
  }, []);

  useEffect(() => {
    if (isVisible) {
        handlePresentModalPress();
    }
  }, [isVisible]);

    return (
        <>
            {isVisible && (
        <BottomSheetModalProvider>
          <BottomSheetModal
            ref={bottomSheetModalRef}
            onChange={handleSheetChanges}
          >
            <BottomSheetView style={styles.contentContainer}>
                <View style={{ flex: 1, backgroundColor: 'white' }}>
                    {renderContent()}
                </View>
            </BottomSheetView>
        </BottomSheetModal>
        </BottomSheetModalProvider>
            )}
        </>
    )
}

const styles = StyleSheet.create({
  contentContainer: {
    flex: 1,
    alignItems: 'center',
    width: "90%"
  },
  sheetContainer: {
        // padding: 16,
        marginHorizontal: SPACE._2xl,
        borderRadius: 6,
        overflow: 'hidden',
        ...shadowStyleProps,
    },
    // Shadow
    shadowContainer: {
        ...StyleSheet.absoluteFillObject,
        backgroundColor: '#000',
    },
    option: {
        height: 40,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: COLORS.white,
        marginTop: SPACE.xs,
    },
    optionText: {
        color: COLORS.theme?.primaryColor,
        fontSize: FONT_SIZE.sm,
        textTransform: 'capitalize',
    },
    statusOptionBottomHeight: {
        height: 10,
    },
    topView: {
        width: '100%',
        backgroundColor: COLORS.black,
        alignItems: 'center',
        paddingVertical: SPACE.md,
    },
    title: {
        color: COLORS.white,
        fontSize: FONT_SIZE.sm,
    },
    bottomButton: {
        alignItems: 'center',
        justifyContent: 'center' ,
        backgroundColor: COLORS.white,
        borderRadius: 6,
        marginHorizontal: SPACE._2xl,
        paddingVertical: SPACE._2md,
        marginBottom: SPACE._2xl,
        ...shadowStyleProps,
        flex: 1,
        width: "80%",
        marginLeft: "25%",
        marginTop: SPACE._2xl
    },
    bottomButtonText: {
        fontSize: FONT_SIZE.sm,
    }
});

export default AppBottomSheet
