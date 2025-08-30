import Svg, { Path } from 'react-native-svg';
import React, { FC } from 'react'
 
type props = {}
 
const Right: FC<props> = ({height, width, fill}) => {
  return (
    <Svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
<Path d="M8.58997 16.58L13.17 12L8.58997 7.41L9.99997 6L16 12L9.99997 18L8.58997 16.58Z" fill="#000000"/>
</Svg>

  );
}
 
export default Right