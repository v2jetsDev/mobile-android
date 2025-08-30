import Svg, { Path } from 'react-native-svg';
import React, { FC } from 'react'
import { ViewStyle, StyleProp } from 'react-native';
 
type props = {
  height?: number;
  width?: number;
  fill?: string;
  style?: StyleProp<ViewStyle>; //  allows single style or an array of styles
}

const ChevronDown: FC<props> = ({height, width, fill,style }) => {
  return (
   <Svg
   width={width ?? 20}  height={height ?? 20}  fill={fill ?? "none"} style={style}   
   viewBox="0 0 20 20"  xmlns="http://www.w3.org/2000/svg">
<Path fill-rule="evenodd" clip-rule="evenodd" d="M5.68185 8.3485C5.85759 8.17276 6.14251 8.17276 6.31825 8.3485L10 12.0303L13.6819 8.3485C13.8576 8.17276 14.1425 8.17276 14.3182 8.3485C14.494 8.52424 14.494 8.80916 14.3182 8.9849L10.3182 12.9849C10.2339 13.0693 10.1194 13.1167 10 13.1167C9.8807 13.1167 9.76624 13.0693 9.68185 12.9849L5.68185 8.9849C5.50611 8.80916 5.50611 8.52424 5.68185 8.3485Z" fill="#555E6E"/>
</Svg>

  );
}
 
export default ChevronDown