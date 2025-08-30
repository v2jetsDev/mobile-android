import { View, Pressable, StyleSheet } from 'react-native'
import React, { FC, useState } from 'react'
import RadioOn from 'assets/images/radio_box_on.svg'
import RadioOff from 'assets/images/radio_box_off.svg'
// import ChevronDown from 'assets/images/chevron-down.svg'
import ChevronDown from 'ui/components/svgassets/ChevronDown'
// import ChevronUp from 'assets/images/chevron-up.svg'
import ChevronUp from 'ui/components/svgassets/ChevronUp'
import { AppLabel, TEXT_TYPE } from 'ui/components/atoms/app_label/AppLabel'
import { CateringSubMenu } from 'models/api_responses/CateringInfoResponseModel'
import { COLORS, FONT_SIZE, SPACE } from 'config'
import { Stepper } from '../stepper/Stepper'

type props = {
    subMenu: CateringSubMenu
}

const ItemCateringSubMenu: FC<props> = ({ subMenu }) => {
    const [isSelected, setIsSelected] = useState<boolean>(false)
    return (
        <>
            <Pressable
                style={[styles.container]}
                onPress={() => setIsSelected((prev) => !prev)}
            >
                <View style={[styles.leftContainer]}>
                    {isSelected ? <></> // <RadioOn />
                    : <></>
                    // <RadioOff />
                    }
                    <AppLabel
                        text={subMenu.title}
                        textType={TEXT_TYPE.BOLD}
                        style={[styles.title]}
                    />
                </View>
                {isSelected ?  <ChevronUp />
                :  <ChevronDown />
                }
            </Pressable>
            {isSelected && (
                <View style={[styles.bottomView]}>
                    <AppLabel
                        text={subMenu.description}
                        style={[styles.desc]}
                        numberOfLines={0}
                    />
                    <Stepper
                        initialValue={1}
                        min={1}
                        containerStyle={{ marginTop: SPACE.xs }}
                    />
                </View>
            )}
        </>
    )
}

export default ItemCateringSubMenu

const styles = StyleSheet.create({
    container: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingHorizontal: SPACE.lg,
        paddingVertical: SPACE.md,
    },
    leftContainer: {
        flexDirection: 'row',
        justifyContent: 'space-between',
    },
    title: {
        fontSize: FONT_SIZE._2xs,
        marginLeft: SPACE.sm,
    },
    bottomView: {
        paddingHorizontal: 40,
    },
    desc: {
        color: COLORS.theme?.interface[600],
        fontSize: FONT_SIZE._2xs,
    },
})
