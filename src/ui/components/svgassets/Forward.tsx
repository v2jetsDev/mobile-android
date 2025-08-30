import Svg, { Path } from 'react-native-svg';
import React, { FC } from 'react'
 
type props = {}
 
const Forward: FC<props> = ({height, width, fill}) => {
  return (
<Svg width={width ?? 8}  height={height ?? 12}  fill={fill ?? "none"} viewBox="0 0 8 12" xmlns="http://www.w3.org/2000/svg">
<Path d="M0.590088 10.58L5.17009 6L0.590088 1.41L2.00009 0L8.00009 6L2.00009 12L0.590088 10.58Z" fill="#009BF3"/>
</Svg>

  );
}
 
export default Forward