import { RouteProp, useRoute } from '@react-navigation/native'
import React, { FC } from 'react'
import { HomeBottomBarRoutes } from 'routes/HomeBottomBarRoutes'
import { HomeStackParamList } from 'routes/HomeStack'
import { AppLog, TAG } from 'utils/Util'

type HomeBaseScreenProps = RouteProp<HomeStackParamList, 'HomeBase'>

const HomeBaseController: FC = ({}) => {
    const route = useRoute<HomeBaseScreenProps>()
    AppLog.log(
        () => 'incoming route => ' + JSON.stringify(route.params),
        TAG.NOTIFICATION
    )
    return (
        <HomeBottomBarRoutes
            initialParams={route?.params?.initialRoute ?? 'Home'}
        />
    )
}

export default HomeBaseController
