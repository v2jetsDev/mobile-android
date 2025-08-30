import Svg, { Path } from 'react-native-svg';
import React, { FC } from 'react'
import { SvgProps } from 'react-native-svg';

type props = SvgProps;

const Left: FC<props> = ({ height, width ,stroke,...rest }) => {
  return (
    <Svg width={width ?? 10} height={height ?? 18} fill="none" stroke={stroke} {...rest}
      viewBox="0 0 10 18" xmlns="http://www.w3.org/2000/svg">
      <Path d="M9 16.5L1.5 9L9 1.5" stroke="#fff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />
    </Svg>

  );
}

export default Left