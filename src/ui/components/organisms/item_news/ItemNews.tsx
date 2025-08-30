import {
    ActivityIndicator,
    Image,
    Pressable,
    StyleSheet,
    View,
} from 'react-native'
import React, { FC, useState } from 'react'
import { AppLabel, TEXT_TYPE } from 'ui/components/atoms/app_label/AppLabel'
import { COLORS, FONT_SIZE, SPACE } from 'config'
import NewsUpdateDetailController from 'ui/screens/main/news_update_details/NewsUpdateDetailController'
import { scaleWithThreshold } from 'config/Dimens'
import { shadowStyleProps } from 'utils/Util'
import { NewsUpdate } from 'models/api_responses/GetNewsResponseModel'

type props = {
    item: NewsUpdate
}

const ItemNews: FC<props> = ({ item }) => {
    const [showModal, setShowModal] = useState(false)
    const [isAnimating, setIsAnimating] = useState<boolean>(false)
    return (
        <>
            <Pressable
                onPress={() => setShowModal(true)}
                style={{ ...shadowStyleProps }}
            >
                <View style={[styles.container, { ...shadowStyleProps }]}>
                    <>
                        <View
                            style={{
                                backgroundColor: COLORS.theme?.interface[200],
                            }}
                        >
                            <ActivityIndicator
                                size={'small'}
                                animating={isAnimating}
                                color={COLORS.black}
                                style={[styles.activityIndicator]}
                            />
                            <Image
                                source={{
                                    uri: item.coverPhoto.length
                                        ? item.coverPhoto[0].original.fileURL
                                        : '',
                                }}
                                style={[styles.aircraftImage]}
                                onLoadStart={() => setIsAnimating(true)}
                            />
                        </View>
                    </>

                    <View style={[styles.bottomContainer]}>
                        <AppLabel
                            text={item.title}
                            textType={TEXT_TYPE.SEMI_BOLD}
                            style={[styles.name]}
                            numberOfLines={1}
                        />
                        <AppLabel
                            text={item.excerpt}
                            textType={TEXT_TYPE.NORMAL}
                            style={[styles.desc]}
                        />
                    </View>
                </View>
            </Pressable>
            {showModal && (
                <NewsUpdateDetailController
                    showModal={showModal}
                    onModalClose={() => setShowModal(false)}
                    item={item}
                />
            )}
        </>
    )
}

export default ItemNews

const styles = StyleSheet.create({
    container: {
        width: scaleWithThreshold(280),
        borderRadius: SPACE.xs,
        overflow: 'hidden',
        backgroundColor: COLORS.white,
        paddingBottom: SPACE.md,
        marginRight: SPACE._2md,
    },
    aircraftImage: {
        flex: 1,
        aspectRatio: 1.56,
        width: '100%',
        borderTopRightRadius: SPACE.xs,
        borderTopLeftRadius: SPACE.xs,
    },
    bottomContainer: {
        paddingHorizontal: SPACE.md,
    },
    name: {
        fontSize: FONT_SIZE._2xs,
        marginTop: SPACE.md,
    },
    desc: {
        marginTop: SPACE._2xs,
        fontSize: 12,
        lineHeight: 15,
        color: COLORS.theme?.interface[500],
    },
    activityIndicator: {
        position: 'absolute',
        left: 0,
        right: 0,
        top: 0,
        bottom: 0,
    },
})
