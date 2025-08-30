import React, { FC } from 'react'
import DrawSignature from 'ui/components/organisms/digital_signature/DrawSignature'
import ImageSignature from 'ui/components/organisms/digital_signature/ImageSignature'
import TypeSignature from 'ui/components/organisms/digital_signature/TypeSignature'
import { SignatureTabBar } from './DigitalSignatureStack'

type Props = {}

export const SignatureTabRoutes: FC<Props> = ({}) => {
    return (
        <SignatureTabBar.Navigator
            tabBar={() => null}
            screenOptions={{
                headerShown: false,
            }}
            initialRouteName="SignatureDraw"
        >
            <SignatureTabBar.Screen
                name="SignatureDraw"
                component={DrawSignature}
            />
            <SignatureTabBar.Screen
                name="SignatureType"
                component={TypeSignature}
            />
            <SignatureTabBar.Screen
                name="SignatureImage"
                component={ImageSignature}
            />
        </SignatureTabBar.Navigator>
    )
}
