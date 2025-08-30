import Svg, { Path } from 'react-native-svg';
import React, { FC } from 'react'
import { SvgProps } from 'react-native-svg';

type props = SvgProps;
 
const IcMultiLeg: FC<props> = ({height, width, fill}) => {
  return (
    <Svg width={width ?? 16}  height={height ?? 9}  fill={fill ?? "none"} 
     viewBox="0 0 16 9"  xmlns="http://www.w3.org/2000/svg">
<Path d="M2.77507 0.0632324L2.05345 0.782815L5.25385 3.99036H0.202637V5.0096H5.25385L2.05345 8.21714L2.77507 8.93672L7.20264 4.49998L2.77507 0.0632324Z" />
<Path d="M11.2751 0.0632324L10.5534 0.782815L13.7539 3.99036H8.70264V5.0096H13.7539L10.5534 8.21714L11.2751 8.93672L15.7026 4.49998L11.2751 0.0632324Z" />
</Svg>

  );
}
 
export default IcMultiLeg