import Svg, { Path } from 'react-native-svg';
import React, { FC } from 'react'
import { SvgProps } from 'react-native-svg';

type props = SvgProps;
 
const IcRoundTrip: FC<props> = ({height, width, fill}) => {
  return (
    <Svg  width={width ?? 16}  height={height ?? 16}  fill={fill ?? "none"} 
     viewBox="0 0 16 16"  xmlns="http://www.w3.org/2000/svg">
<Path d="M5.25647 8.80899L1.98793 5.54148H12.1592C13.5904 5.54148 14.7557 6.70682 14.7557 8.13804H15.7944C15.7944 6.1335 14.1637 4.50286 12.1592 4.50286H1.98793L5.25544 1.23535L4.52217 0.5L0 5.02217L4.52217 9.54434L5.25647 8.80899Z" />
<Path d="M11.4881 6.73169L10.7527 7.46496L14.014 10.7335H3.85003C2.4188 10.7335 1.25347 9.56817 1.25347 8.13695H0.214844C0.214844 10.1415 1.84548 11.7721 3.85003 11.7721H14.014L10.7527 15.0407L11.4881 15.7739L15.9998 11.2528L11.4881 6.73169Z" />
</Svg>

  );
}
 
export default IcRoundTrip