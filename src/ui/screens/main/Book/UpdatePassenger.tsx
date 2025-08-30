import React, { FC, useEffect, useState } from 'react'
import {
    AppImageBackground,
    CONTAINER_TYPES,
} from 'ui/components/atoms/image_background/AppImageBackground'
// import Minus from 'assets/images/ic_minus.svg'
import Minus from 'ui/components/svgassets/IcMinus'
import Plus from 'ui/components/svgassets/Plus'
import { StyleSheet, View } from 'react-native'
import { COLORS, SPACE } from 'config'

type props = {
    onChange?: (value: number) => void
    count: number
}

const UpdatePassenger: FC<props> = ({ onChange, count }) => {
    const [_count, setCount] = useState<number>(count)

    useEffect(() => {
        onChange?.(_count)
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [])

    return (
        <View style={styles.container}>
            <AppImageBackground
                onPress={() => {
                    if (_count !== 0) {
                        const newCount = count - 1
                        setCount(newCount)
                        onChange?.(newCount)
                    }
                }}
                icon={() => (
                    <Minus width={13} height={13} fill={COLORS.white} />
                )}
                containerShape={CONTAINER_TYPES.SQUARE}
                containerStyle={styles.minus}
            />
            <AppImageBackground
                onPress={() => {
                    const newCount = _count + 1
                    setCount(newCount)
                    onChange?.(newCount)
                }}
                icon={() => <Plus width={13} height={13} fill={COLORS.white} />
                    }
                containerShape={CONTAINER_TYPES.SQUARE}
                containerStyle={styles.plus}
            />
        </View>
    )
}

const styles = StyleSheet.create({
    container: { flexDirection: 'row' },
    plus: {
        backgroundColor: COLORS.theme?.primaryColor,
        width: 30,
        height: 30,
    },
    minus: {
        marginRight: SPACE._2md,
        backgroundColor: COLORS.theme?.primaryColor,
        width: 30,
        height: 30,
    },
})

export default UpdatePassenger
