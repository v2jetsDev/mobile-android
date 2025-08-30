import { COLORS, SPACE } from 'config'
import React, { useCallback } from 'react'
import { ActivityIndicator, Platform, StyleSheet, View } from 'react-native'
import { WebView, WebViewProps } from 'react-native-webview'

export interface AppWebViewProps extends WebViewProps {
    url?: string
    content: string
}

export enum URL_TYPES {
    LINK = 'link',
    CONTENT = 'content',
}

export const AppWebView = React.memo<AppWebViewProps>(
    ({ url, content, ...rest }) => {
        // eslint-disable-next-line @typescript-eslint/no-unused-vars
        const head =
            '<style>body{margin:0}</style><meta name="viewport" content="width=device-width, height=100%, initial-scale=1">'

        const generateAssetFontCss = ({
            fontFileName,
            extension = 'ttf',
        }: {
            fontFileName: string
            extension?: string
        }) => {
            const fileUri = Platform.select({
                ios: `${fontFileName}.${extension}`,
                android: `file:///android_asset/fonts/${fontFileName}.${extension}`,
            })

            return `@font-face {
                font-family: '${fontFileName}';
                src: local('${fontFileName}'), url('${fileUri}') ;
            }`
        }

        const getHtml = useCallback(() => {
            return `
        <html>
        <head>
            <style>
                ${generateAssetFontCss({
                    fontFileName: 'AcuminPro-Regular',
                    extension: 'ttf',
                })}
                body {
                    background-color: ${COLORS.theme?.interface['100']};
                    font-family: AcuminPro-Regular;
                }
            </style>
            <meta
                name="viewport"
                content="width=device-width, initial-scale=1"
            />
        </head>
        <body style="padding:${SPACE.lg}">
            ${content}
        </body>
        </html>
        `
        }, [content])

        // eslint-disable-next-line @typescript-eslint/no-unused-vars
        function loadingIndicatorView() {
            return (
                <View style={style.webViewContainer}>
                    <ActivityIndicator
                        color={COLORS.theme?.interface['100']}
                        size="small"
                    />
                </View>
            )
        }

        return (
            <WebView
                originWhitelist={['*']}
                useWebKit
                allowsFullscreenVideo={true}
                scalesPageToFit={true}
                source={
                    url
                        ? { uri: url }
                        : {
                              baseUrl: '',
                              html: getHtml(),
                          }
                }
                style={[
                    style.webViewContainer,
                    {
                        backgroundColor: COLORS.theme?.interface['100'],
                    },
                ]}
                textZoom={80}
                {...rest}
            />
        )
    }
)

const style = StyleSheet.create({
    webViewContainer: {
        flex: 1,
        // width: '100%',
        // height: 140,
    },
})
