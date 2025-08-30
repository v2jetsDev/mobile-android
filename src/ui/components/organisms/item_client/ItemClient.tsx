import { COLORS, SPACE } from 'config'
import { useAppDispatch, useAppSelector } from 'hooks/redux'
import {
    Associate,
    getClientFullName,
} from 'models/api_responses/GetAssociatesResponseModel'
import React, { FC } from 'react'
import { Pressable, StyleSheet } from 'react-native'
import { setClient } from 'stores/generalSlice'
import { RootState } from 'stores/store'
import { AppLabel } from 'ui/components/atoms/app_label/AppLabel'
import { shadowStyleProps } from 'utils/Util'

type Props = {
    item: Associate
    onSwitchClient: (_item: Associate) => void
}
const ItemClient: FC<Props> = ({ item, onSwitchClient }) => {
    const { client } = useAppSelector((state: RootState) => state.general)
    const dispatch = useAppDispatch()
    const setClientAndUpdate = async (_item: Associate) => {
        await dispatch(setClient(_item))
        onSwitchClient(_item)
    }
    return (
        <>
            <Pressable
                onPress={() => {
                    setClientAndUpdate(item)
                }}
                style={[
                    styles.flexContainer,
                    {
                        backgroundColor:
                            client?.clientId === item?.clientId
                                ? COLORS.theme?.primaryColor
                                : COLORS.theme?.primaryBackground,
                    },
                ]}
            >
                <AppLabel
                    text={getClientFullName(item)}
                    style={{
                        color:
                            client?.clientId === item?.clientId
                                ? COLORS.white
                                : COLORS.black,
                    }}
                />
            </Pressable>
        </>
    )
}
export default ItemClient
const styles = StyleSheet.create({
    flexContainer: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        flex: 1,
        paddingHorizontal: SPACE.lg,
        paddingVertical: SPACE.md,
        ...shadowStyleProps,
    },
})
