import { COLORS, FONTS, FONT_SIZE, SPACE, STRINGS } from 'config'
import React, { FC } from 'react'
import {
    Image,
    KeyboardAvoidingView,
    Platform,
    Pressable,
    ScrollView,
    StyleSheet,
    View,
    Text,
} from 'react-native'
import { GenericModal } from 'ui/components/templates/modal/GenericModal'
// import Cross from 'assets/images/cross.svg'
import Cross from 'ui/components/svgassets/Cross'
import { AppLabel, TEXT_TYPE } from 'ui/components/atoms/app_label/AppLabel'
import { NewsUpdate } from 'models/api_responses/GetNewsResponseModel'
import HTMLView, { HTMLNode, DefaultRenderer } from 'react-native-htmlview'

type Props = {
    onModalClose: () => void
    showModal: boolean
    item: NewsUpdate
}
const NewsUpdateDetailView: FC<Props> = ({ onModalClose, showModal, item }) => {
    const renderNode = (
        node: HTMLNode,
        index: number,
        siblings: HTMLNode[],
        parent: HTMLNode,
        defaultRenderer: DefaultRenderer
    ) => {
        if (node.name === 'p') {
            return (
                <Text key={index} style={styleDesc.p}>
                    {defaultRenderer(node.children, parent)}
                </Text>
            )
        } else if (node.name === 'ul') {
            const bulletPoints = node.children.map(
                (child: HTMLNode, i: number) => {
                    if (child.name === 'li') {
                        return (
                            <View key={i} style={styleDesc.liContainer}>
                                <Text style={styleDesc.bullet}>• </Text>
                                <Text style={styleDesc.liText}>
                                    {defaultRenderer(child.children, node)}
                                </Text>
                            </View>
                        )
                    }
                    return null
                }
            )
            return <View key={index}>{bulletPoints}</View>
        }
    }

    return (
        <GenericModal visibility={showModal} hideSelf={onModalClose}>
            <KeyboardAvoidingView
                behavior={Platform.OS === 'ios' ? 'padding' : undefined}
                keyboardVerticalOffset={Platform.OS === 'ios' ? 40 : 0}
                style={styles.flex}
            >
                <View style={styles.rootContainer}>
                    <View style={[styles.crossContainer]}>
                        <AppLabel
                            style={styles.title}
                            text={STRINGS.home.news}
                            textType={TEXT_TYPE.BOLD}
                        />

                        <Pressable style={styles.cross} onPress={onModalClose}>
                            <Cross width={22} height={22} fill={COLORS.black} />
                            <></>
                        </Pressable>
                    </View>
                </View>
                <ScrollView
                    style={styles.flex}
                    keyboardShouldPersistTaps={'handled'}
                    contentContainerStyle={styles.scrollViewContent}
                    showsVerticalScrollIndicator={false}
                >
                    <Image
                        source={{
                            uri: item.coverPhoto.length
                                ? item.coverPhoto[0].original.fileURL
                                : '',
                        }}
                        style={{
                            aspectRatio: 1.56,
                            width: '100%',
                        }}
                    />
                    <View style={styles.titleContainer}>
                        <AppLabel
                            style={styles.title}
                            text={item.title}
                            textType={TEXT_TYPE.BOLD}
                            numberOfLines={0}
                        />
                        <AppLabel
                            style={{
                                fontSize: FONT_SIZE.lg,
                                marginTop: SPACE.md,
                                marginBottom: SPACE.md,
                            }}
                            text={item.excerpt}
                            textType={TEXT_TYPE.SEMI_BOLD}
                            numberOfLines={0}
                        />
                        <HTMLView
                            value={item?.content}
                            renderNode={renderNode}
                            addLineBreaks={(node: HTMLNode) =>
                                node.name === 'p'
                            }
                        />
                    </View>
                </ScrollView>
            </KeyboardAvoidingView>
        </GenericModal>
    )
}
export default NewsUpdateDetailView

const styleDesc = StyleSheet.create({
    p: {
        fontSize: FONT_SIZE._2xs,
        fontFamily: FONTS.regular,
        fontWeight: '300',
        color: COLORS.black,
        marginTop: SPACE.xs,
        marginBottom: SPACE.xs,
    },
    liContainer: {
        flexDirection: 'row',
        alignItems: 'flex-start',
        marginBottom: SPACE.xs,
    },
    bullet: {
        fontSize: FONT_SIZE._2xs,
        fontFamily: FONTS.regular,
        fontWeight: '300',
        color: COLORS.black,
        marginRight: SPACE.xs,
    },
    liText: {
        fontSize: FONT_SIZE._2xs,
        fontFamily: FONTS.regular,
        fontWeight: '300',
        color: COLORS.black,
    },
})
const styles = StyleSheet.create({
    title: {
        fontSize: FONT_SIZE._2xl,
    },
    cross: {
        paddingVertical: SPACE._2xs,
        paddingLeft: SPACE._2xs,
    },
    description: {
        fontSize: FONT_SIZE._2xs,
        marginTop: SPACE.md,
    },
    titleContainer: {
        paddingHorizontal: SPACE._2xl,
        paddingVertical: SPACE.lg,
    },
    rootContainer: {
        paddingVertical: SPACE._2xl,
        paddingHorizontal: SPACE._2xl,
    },
    flex: {
        flex: 1,
    },
    crossContainer: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
    },
    scrollViewContent: {
        flexGrow: 1,
        flexDirection: 'column',
    },
})
