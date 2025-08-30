import React, { FC } from 'react'
import { View, StyleSheet, Pressable, Image, Platform } from 'react-native'
import { AppLabel, TEXT_TYPE } from 'ui/components/atoms/app_label/AppLabel'
import { GenericModal } from 'ui/components/templates/modal/GenericModal'
// import Cross from 'assets/images/cross.svg'
import Cross from 'ui/components/svgassets/Cross'
import { COLORS, FONT_SIZE, SPACE } from 'config'
import Strings from 'config/Strings'
import Pdf from 'react-native-pdf'
import { DocumentPicker } from '../More/FrequentFliers/AddFrequentFliers/AddFrequentFliersView'
import { AppLog } from 'utils/Util'

type props = {
    onModalClose: () => void
    showModal: boolean
    document: DocumentPicker | undefined
}

const ViewDocumentView: FC<props> = ({ onModalClose, showModal, document }) => {
    const viewDocument = () => {
        let _document = document?.original
            ? document.original
            : document.data[0].original

        if (!_document) {
            return
        }

        return (
            <View style={{ flex: 1 }}>
                {_document.originalName.includes('.png') ||
                _document.originalName.includes('.jpg') ? (
                    <Image
                        source={{ uri: _document.fileURL }}
                        style={{
                            height: '100%',
                            width: '100%',
                        }}
                        resizeMode={'contain'}
                    />
                ) : (
                    <View style={styles.container}>
                        <Pdf
                            trustAllCerts={Platform.OS === 'ios'}
                            source={{
                                uri: _document.fileURL,
                                cache: true,
                            }}
                            onLoadComplete={(numberOfPages, filePath) => {
                                AppLog.log(
                                    () =>
                                        `Number of pages: ${numberOfPages} ${filePath}`
                                )
                            }}
                            onPageChanged={(page, numberOfPages) => {
                                AppLog.log(
                                    () =>
                                        `Current page: ${page} no # of pages  ${numberOfPages}`
                                )
                            }}
                            onError={(_error) => {}}
                            onPressLink={(uri) => {
                                AppLog.log(() => `Link pressed: ${uri}`)
                            }}
                            style={styles.pdf}
                        />
                    </View>
                )}
            </View>
        )
    }

    return (
        <GenericModal visibility={showModal} hideSelf={onModalClose}>
            <View style={styles.topView}>
                <View style={[styles.titleContainer]}>
                    <AppLabel
                        style={styles.title}
                        text={Strings.selectedFiles.selectedFiles}
                        textType={TEXT_TYPE.SEMI_BOLD}
                    />
                    <Pressable
                        style={[styles.crossContainer]}
                        onPress={onModalClose}
                    >
                        <Cross
                            width={22}
                            height={22}
                            fill={COLORS.black}
                            onPress={onModalClose}
                        />
                    </Pressable>
                </View>
            </View>
            {viewDocument()}
        </GenericModal>
    )
}

export default ViewDocumentView

const styles = StyleSheet.create({
    topView: {
        paddingTop: SPACE._3xl,
        paddingHorizontal: SPACE._2xl,
    },
    titleContainer: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
    },
    title: {
        fontSize: FONT_SIZE.sm,
    },
    crossContainer: {
        paddingVertical: SPACE.sm,
        paddingLeft: SPACE.sm,
    },
    container: {
        flex: 1,
    },
    pdf: {
        flex: 1,
        justifyContent: 'flex-start',
    },
})
