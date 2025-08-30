import { Pressable, StyleSheet, View } from 'react-native'
import { AppLabel, TEXT_TYPE } from 'ui/components/atoms/app_label/AppLabel'
import EMoreType, { MoreProperty } from 'models/enums/EMoreType'
import React from 'react'
import { COLORS, FONT_SIZE, SPACE } from 'config'
import { useAppSelector } from 'hooks/redux'
import { RootState } from 'stores/store'
import { EUserRoleName } from 'models/enums/EUserRoleName'

type Props = {
    moreType: MoreProperty
    itemOnPress: (moreType: EMoreType) => void
}

export const ItemMore = React.memo<Props>(({ moreType, itemOnPress }) => {
    const { scopes } = useAppSelector((state: RootState) => state.general)
    const { user } = useAppSelector((state: RootState) => state.auth)
    return (scopes?.includes('associate-client') &&
        moreType.displayText === EMoreType.ADD_AN_EXISTING_TRIP) ||
        (user?.roleName === EUserRoleName.CLIENT &&
            moreType.displayText === EMoreType.SWITCH_ACCOUNT) ? (
        <></>
    ) : (
        <Pressable
            onPress={() =>
                (!moreType.requiredUser ||
                    (moreType.requiredUser ? user : true)) &&
                itemOnPress?.(moreType.displayText)
            }
        >
            <View style={styles.container}>
                {moreType.icon?.(
                    !moreType.requiredUser ||
                        (moreType.requiredUser ? user : true)
                        ? COLORS.black
                        : COLORS.theme?.interface['400'],
                    22,
                    22
                )}
                <AppLabel
                    text={moreType.displayText}
                    textType={TEXT_TYPE.NORMAL}
                    style={[
                        styles.name,
                        {
                            color:
                                !moreType.requiredUser ||
                                (moreType.requiredUser ? user : true)
                                    ? COLORS.black
                                    : COLORS.theme?.interface['400'],
                        },
                    ]}
                    centerAlignForIos={true}
                />
            </View>
        </Pressable>
    )
})

const styles = StyleSheet.create({
    container: {
        flexDirection: 'row',
        alignContent: 'center',
        alignItems: 'center',
        paddingVertical: SPACE.lg + SPACE._2xs,
        paddingHorizontal: SPACE.sm,
    },
    name: {
        marginLeft: SPACE.md,
        fontSize: FONT_SIZE.sm,
        lineHeight: FONT_SIZE.sm,
    },
})
