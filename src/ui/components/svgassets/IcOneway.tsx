import Svg, { Path } from 'react-native-svg';
import React, { FC } from 'react'
import { SvgProps } from 'react-native-svg';

type props = SvgProps;

const IcOneway: FC<props> = ({ height, width, fill }) => {
  return (
    <Svg width={width ?? 16} height={height ?? 9} fill={fill ?? "none"}
      viewBox="0 0 16 9" xmlns="http://www.w3.org/2000/svg">
      <Path d="M11.5724 0.0632324L10.8508 0.782815L14.0512 3.99036H0V5.0096H14.0512L10.8508 8.21714L11.5724 8.93672L16 4.49998L11.5724 0.0632324Z" />
    </Svg>

  );
}

export default IcOneway