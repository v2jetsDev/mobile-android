import Svg, { Path } from 'react-native-svg';
import React, { FC } from 'react'
import { SvgProps } from 'react-native-svg';

type props = SvgProps;
 
const IcMinus: FC<props> = ({height, width, fill}) => {
  return (
    <Svg
    width={width ?? 14}  height={height ?? 2}  fill={fill ?? "none"}    
    viewBox="0 0 14 2"  xmlns="http://www.w3.org/2000/svg">
<Path fill-rule="evenodd" clip-rule="evenodd" d="M0.166504 1C0.166504 0.723858 0.390362 0.5 0.666504 0.5L13.3332 0.5C13.6093 0.5 13.8332 0.723858 13.8332 1C13.8332 1.27614 13.6093 1.5 13.3332 1.5L0.666504 1.5C0.390362 1.5 0.166504 1.27614 0.166504 1Z" />
</Svg>

  );
}
 
export default IcMinus