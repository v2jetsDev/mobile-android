import Svg, { Path, Rect } from 'react-native-svg';
import React, { FC } from 'react'
import { Image } from 'react-native'
 
type props = {
  height?: number;
  width?: number;
  fill?: string;
  stroke?: string; 
};


 
const CheckedButton: FC<props> = ({height, width, fill, stroke}) => {
  return (
   <Image source={require('assets/images/checked.png')} />
  );
}
 
export default CheckedButton