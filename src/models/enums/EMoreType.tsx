import React from 'react'
import { Image } from 'react-native'
import UpdateProfile from 'ui/components/svgassets/UpdateProfile'
import ChangePassword from 'ui/components/svgassets/ChangePassword'
import ManageFrequent from 'ui/components/svgassets/ManageFrequent'
import ManageCredit from 'ui/components/svgassets/ManageCredit'
import MeetFleet from 'ui/components/svgassets/MeetTheFleet'
import ContactUs from 'ui/components/svgassets/ContactUs'
import PrivacyPolicy from 'ui/components/svgassets/PrivacyPolicy'
import AssociatesIcon from 'ui/components/svgassets/ManageAssociates'
import Support from 'ui/components/svgassets/Support'
import DeleteIcon from 'ui/components/svgassets/DeleteIcon'
import RemoveUser from '../../ui/components/svgassets/RemoveUser'
import Secure from 'ui/components/svgassets/Secure'
import InSecure from 'ui/components/svgassets/InSecure'
import ExistingTrip from 'ui/components/svgassets/ExistingTrip'
import SwitchAccount from 'ui/components/svgassets/SwitchAccount'
import { NumberProp } from 'react-native-svg'
import Color from 'react-native-svg'
import { SvgProp } from 'utils/Util'

enum EMoreType {
    UPDATE_PROFILE = 'Update Profile',
    CHANGE_PASSWORD = 'Change Password',
    ADD_AN_EXISTING_TRIP = 'Add An Existing Trip',
    MANAGE_FREQUENT_FLIERS = 'Manage Frequent Fliers',
    MANAGE_CREDIT_CARDS = 'Manage Credit Cards',
    MANAGE_ASSOCIATES = 'Manage Sub Accounts',
    SWITCH_ACCOUNT = 'Switch Account',
    MEET_THE_FLEET = 'Meet The Fleet',
    CONTACT_US = 'Contact Us',
    PRIVACY_POLICY = 'Privacy Policy',
    DELETE_ACCOUNT = 'Delete Account',
    SUPPORT = 'Support',
    ENABLE_BIOMETRIC = 'Enable Biometric',
    DISABLE_BIOMETRIC = 'Disable Biometric',
    SIGN_OUT = 'Sign out',
}

export type MoreProperty = {
    icon: SvgProp
    displayText: EMoreType
    requiredUser: boolean
}

export const moreProperties: MoreProperty[] = [
    {
        icon: (color?: Color, width?: NumberProp, height?: NumberProp) => (
            <UpdateProfile fill={color} width={width} height={height} />
        ),
        displayText: EMoreType.UPDATE_PROFILE,
        requiredUser: true,
    },
    {
        icon: (color?: Color, width?: NumberProp, height?: NumberProp) => (
             <ChangePassword fill={color} width={width} height={height} />
           
        ),
        displayText: EMoreType.CHANGE_PASSWORD,
        requiredUser: true,
    },
    {
        icon: (color?: Color, width?: NumberProp, height?: NumberProp) => (
             <ExistingTrip fill={color} width={width} height={height} />  
        ),
        displayText: EMoreType.ADD_AN_EXISTING_TRIP,
        requiredUser: true,
    },
    {
        icon: (color?: Color, width?: NumberProp, height?: NumberProp) => (
            <ManageFrequent fill={color} width={width} height={height} />
        ),
        displayText: EMoreType.MANAGE_FREQUENT_FLIERS,
        requiredUser: true,
    },
    {
        icon: (color?: Color, width?: NumberProp, height?: NumberProp) => (
            <ManageCredit fill={color} width={width} height={height} />
        ),
        displayText: EMoreType.MANAGE_CREDIT_CARDS,
        requiredUser: true,
    },
    {
        icon: (color?: Color, width?: NumberProp, height?: NumberProp) => (
            <AssociatesIcon
                fill={color}
                color={color}
                width={width}
                height={height}
            />
        ),
        displayText: EMoreType.MANAGE_ASSOCIATES,
        requiredUser: true,
    },
    {
        icon: (color?: Color, width?: NumberProp, height?: NumberProp) => (
            <SwitchAccount fill={color} width={width} height={height} />
        ),
        displayText: EMoreType.SWITCH_ACCOUNT,
        requiredUser: true,
    },
    {
        icon: (color?: Color, width?: NumberProp, height?: NumberProp) => (
             <MeetFleet fill={color} width={width} height={height} />
        ),
        displayText: EMoreType.MEET_THE_FLEET,
        requiredUser: false,
    },
    {
        icon: (color?: Color, width?: NumberProp, height?: NumberProp) => (
            <ContactUs fill={color} width={width} height={height} />
            
        ),
        displayText: EMoreType.CONTACT_US,
        requiredUser: false,
    },
    {
        icon: (color?: Color, width?: NumberProp, height?: NumberProp) => (
            <PrivacyPolicy fill={color} width={width} height={height} />
        ),
        displayText: EMoreType.PRIVACY_POLICY,
        requiredUser: false,
    },
    {
        icon: (color?: Color, width?: NumberProp, height?: NumberProp) => (
            <RemoveUser fill={color} width={width} height={height} />
        ),
        displayText: EMoreType.DELETE_ACCOUNT,
        requiredUser: true,
    },
    // {
    //     icon: (color?: Color, width?: NumberProp, height?: NumberProp) => (
    //         // <Support fill={color} width={width} height={height} />
    //         <Image source={require('assets/images/Support.png')} style={{ width: 21, height: 22 }} />
    //     ),
    //     displayText: EMoreType.SUPPORT,
    //     requiredUser: true,
    // },
    /*
    {
        icon: (color?: Color, width?: NumberProp, height?: NumberProp) => (
            <InSecure fill={color} width={width} height={height} />
        ),
        displayText: EMoreType.ENABLE_BIOMETRIC,
        requiredUser: true,
    },
    {
        icon: (color?: Color, width?: NumberProp, height?: NumberProp) => (
            <Secure fill={color} width={width} height={height} />
        ),
        displayText: EMoreType.DISABLE_BIOMETRIC,
        requiredUser: true,
    },
    */
]

export default EMoreType
