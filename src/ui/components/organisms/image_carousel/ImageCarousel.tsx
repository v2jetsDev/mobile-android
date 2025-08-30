import { Dimensions, Image, ImageStyle, StyleSheet } from 'react-native'
import React, { FC } from 'react'
import { ViewPager } from 'ui/components/organisms/view_pager/ViewPager'
import { StoredFile } from 'models/api_responses/GetTripsResponseModel'
import { SPACE } from 'config'
import { scaleWithThreshold } from 'config/Dimens'

type props = {
    carouselImages: StoredFile[] | undefined
    sliderImageStyle?: ImageStyle
}
const ImageCarousel: FC<props> = ({ carouselImages, sliderImageStyle }) => {
    console.log("PROPPPPPPCARRR  ", carouselImages)
    console.log("STYYYYY  ", sliderImageStyle);
    const imageView = ({ item }: { item: StoredFile }) => {
        const window = Dimensions.get('window')
            if (sliderImageStyle) {
                return (<Image
                source={{ uri: item.url }}
                style={{
                    aspectRatio: 1.37,
                    width: window.width,
                    ...sliderImageStyle,
                }}
            />)
            } else {
                return (
                    <Image
                source={{ uri: item.url }}
                style={{
                    aspectRatio: 1.37,
                    width: window.width
                }}
            />
                )
            }
    }
    return (
        <ViewPager<StoredFile>
            autoPlayDelay={2000}
            snapView={imageView}
            data={carouselImages}
            itemWidthRatio={1}
            containerStyle={styles.viewPagerContainer}
            paginationContainerStyle={styles.imagesIndicatorContainer}
        />
    )
}

export default ImageCarousel

const styles = StyleSheet.create({
    viewPagerContainer: {
        paddingVertical: 0,
        height: scaleWithThreshold(140),
    },
    imagesIndicatorContainer: {
        position: 'absolute',
        alignSelf: 'center',
        justifyContent: 'center',
        bottom: SPACE._2md,
    },
})
