import Svg, { Path } from 'react-native-svg';
import React, { FC } from 'react'
import { Image } from 'react-native'
 
type props = {
  height?: any;
  width?: any;
  fill?: any;
}
 
const UnChecked: FC<props> = ({height, width, fill}) => {
  return (
  <Image source={require('assets/images/unchecked.png')} />
  );
}
 
export default UnChecked