import { StyleSheet, View } from 'react-native'
import React from 'react'
import { AppLabel, TEXT_TYPE } from 'ui/components/atoms/app_label/AppLabel'
import { FONT_SIZE, SPACE } from 'config'

const SearchAirportCategoryHeader = React.memo(
    ({
        airportType,
        sharedDataRef,
    }: {
        airportType: string
        sharedDataRef: React.MutableRefObject<string>
    }) => {
        const skipIfTagIsSameAsPrevious = (label: string, tag: string) => {
            if (sharedDataRef.current === tag) {
                return undefined
            }
            sharedDataRef.current = tag
            return label
        }
        const getLabel = () => {
            let tag = ''
            if (airportType === 'AIRPORT') {
                tag = '1'
            } else if (airportType === 'HELIPORT') {
                tag = '2'
            } else if (airportType === 'SEAPLANE BASE') {
                tag = '3'
            }
            if (tag === '1') {
                return skipIfTagIsSameAsPrevious('AIRPORT', tag)
            } else if (tag === '2') {
                return skipIfTagIsSameAsPrevious('HELIPORT', tag)
            } else if (tag === '3') {
                return skipIfTagIsSameAsPrevious('SEAPLANE BASE', tag)
            }
        }

        let label = getLabel()
        if (label === undefined) {
            return null
        }

        return (
            <View>
                <AppLabel
                    text={label}
                    textType={TEXT_TYPE.SEMI_BOLD}
                    style={[styles.categoryName]}
                />
            </View>
        )
    }
)

export default SearchAirportCategoryHeader

const styles = StyleSheet.create({
    categoryName: {
        fontSize: FONT_SIZE._2xs,
        marginTop: SPACE._2md,
    },
})
