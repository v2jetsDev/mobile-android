import { FlatList, StyleSheet, View } from 'react-native'
import React, { FC, useCallback, useState } from 'react'
import Screen from 'ui/components/atoms/Screen'
import EMoreType, { moreProperties, MoreProperty } from 'models/enums/EMoreType'
import { ItemMore } from 'ui/components/organisms/item_more/ItemMore'
import { CardView } from 'ui/components/atoms/CardView'
import { COLORS, FONT_SIZE, SPACE, STRINGS } from 'config'
import { AppLabel, TEXT_TYPE } from 'ui/components/atoms/app_label/AppLabel'
import Signout from 'ui/components/svgassets/Signout'
import { useAppSelector } from 'hooks/redux'
import { RootState } from 'stores/store'
import Dash from 'react-native-dash'
import SignUpController from 'ui/screens/auth/sign-up/SignUpController'
import Profile from 'assets/images/user_placeholder.svg'
import LoginController from 'ui/screens/auth/login/LoginController'
import { getUserFullName } from 'models/api_responses/GetUserApiResponseModel'
import ForgotPasswordController from 'ui/screens/auth/forgot_password/ForgotPasswordController'

type props = {
    moveToRequiredScreen: (moreType: EMoreType) => void
}

const MoreView: FC<props> = ({ moveToRequiredScreen }) => {
    const { user } = useAppSelector((state: RootState) => state.auth)
    const { isGuest } = useAppSelector((state: RootState) => state.general)
    const [shouldShowSignUp, setShouldShowSignUp] = useState(false)
    const [shouldShowSignIn, setShouldShowSignIn] = useState(false)
    const [showForgotPasswordModal, setShowForgotPasswordModal] =
        useState(false)
    const listItem = useCallback(
        ({ item }: { item: MoreProperty }) => {
            return (
                <ItemMore moreType={item} itemOnPress={moveToRequiredScreen} />
            )
        },
        [moveToRequiredScreen]
    )
    const listHeaderComponent = () => {
        return (
            <>
                <View style={styles.listHeader}>
                    {/* <Profile width={45} height={45} /> */}
                    <></>
                    <View style={styles.userAndEmailContainer}>
                        <AppLabel
                            text={
                                isGuest
                                    ? STRINGS.more.anonymous_user
                                    : getUserFullName(
                                          user?.firstName!,
                                          user?.lastName!
                                      )
                            }
                            style={styles.userNameLabel}
                            textType={TEXT_TYPE.SEMI_BOLD}
                        />
                        <AppLabel
                            text={
                                isGuest ? STRINGS.more.signInNow : user?.email
                            }
                            textType={TEXT_TYPE.NORMAL}
                            style={[
                                styles.userEmailLabel,
                                {
                                    color: isGuest
                                        ? COLORS.red2
                                        : COLORS.theme?.interface['600'],
                                },
                            ]}
                            onPress={() => {
                                if (isGuest) {
                                    setShouldShowSignIn(true)
                                }
                            }}
                        />
                    </View>
                </View>
                <Dash
                    style={styles.itemSeparator}
                    dashThickness={0.5}
                    dashGap={2}
                    dashLength={4}
                    dashColor={COLORS.theme?.interface[200]}
                />
            </>
        )
    }

    const listFooterComponent = () => {
        return (
            <View style={styles.listFooter}>
                <Dash
                    style={styles.itemSeparator}
                    dashThickness={0.5}
                    dashGap={2}
                    dashLength={4}
                    dashColor={COLORS.theme?.interface[200]}
                />
                <ItemMore
                    moreType={{
                        icon: (color) => (
                            <Signout fill={color} width={20} height={20} />
                        ),
                        displayText: EMoreType.SIGN_OUT,
                        requiredUser: true,
                    }}
                    itemOnPress={moveToRequiredScreen}
                />
            </View>
        )
    }

    return (
        <>
            <Screen style={[styles.container]} requiresSafeArea={false}>
                <CardView>
                    <FlatList
                        showsVerticalScrollIndicator={false}
                        data={moreProperties}
                        renderItem={listItem}
                        style={{
                            paddingHorizontal: SPACE.lg,
                        }}
                        contentContainerStyle={{ paddingTop: SPACE.xl }}
                        ListHeaderComponent={listHeaderComponent}
                        ListFooterComponent={listFooterComponent}
                    />
                </CardView>
            </Screen>

            <LoginController
                onModalClose={(screenName?: string) => {
                    if (screenName === 'signUp') {
                        setShouldShowSignUp(true)
                    }
                    if (screenName === 'forgotPassword') {
                        setShowForgotPasswordModal(true)
                    }
                    setShouldShowSignIn(false)
                }}
                showModal={shouldShowSignIn}
            />

            <SignUpController
                onModalClose={(screenName?: string) => {
                    if (screenName === 'signIn') {
                        setShouldShowSignIn(true)
                    }
                    setShouldShowSignUp(false)
                }}
                showModal={shouldShowSignUp}
            />

            {showForgotPasswordModal && (
                <ForgotPasswordController
                    showModal={showForgotPasswordModal}
                    onModalClose={(screenName?: string) => {
                        if (screenName === 'signIn') {
                            setShouldShowSignIn(true)
                        }
                        setShowForgotPasswordModal(false)
                    }}
                />
            )}
        </>
    )
}

export default MoreView

const styles = StyleSheet.create({
    container: {
        flex: 1,
        paddingVertical: SPACE.lg,
        paddingHorizontal: SPACE.lg,
    },
    userAndEmailContainer: {
        marginLeft: SPACE.md,
    },
    userNameLabel: {
        fontSize: FONT_SIZE.sm,
    },
    userEmailLabel: {
        fontSize: FONT_SIZE._2xs,
        color: COLORS.theme?.interface['600'],
        paddingRight: SPACE.sm,
        paddingBottom: SPACE._2xs,
    },
    userImage: {
        height: 40,
        width: 40,
    },
    listHeader: {
        flexDirection: 'row',
        paddingBottom: SPACE.lg,
        alignItems: 'center',
    },
    listFooter: {
        flex: 1,
        paddingHorizontal: 2,
    },
    itemSeparator: {
        width: '100%',
        height: 0.5,
    },
    requestButtonText: {
        fontSize: FONT_SIZE.sm,
        color: COLORS.theme?.primaryBackground,
        textTransform: 'uppercase',
    },
    requestButtonContainer: {
        borderRadius: 6,
        backgroundColor: COLORS.theme?.primaryColor,
    },
    notLoggedInText: {
        fontSize: FONT_SIZE._2xl,
        paddingBottom: SPACE._2xs,
    },
    pleaseLoginText: {
        fontSize: FONT_SIZE.sm,
        marginBottom: SPACE.lg,
    },
    registerButtonContainer: {
        borderRadius: 6,
        backgroundColor: COLORS.theme?.primaryColor,
        marginTop: SPACE.lg,
    },
    airCraftImage: {
        borderRadius: 6,
        alignSelf: 'center',
        marginBottom: SPACE.lg,
        width: '100%',
    },
    guestUserView: { flex: 1, justifyContent: 'center' },
})
