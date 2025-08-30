import Svg, { Path } from 'react-native-svg';
import React, { FC } from 'react'
import { SvgProps } from 'react-native-svg';

type props = SvgProps;

const ManageFrequent: FC<props> = ({ height, width, fill }) => {
  return (
    <Svg width={width ?? 22} height={height ?? 22} fill={fill ?? "none"}
      viewBox="0 0 22 22" xmlns="http://www.w3.org/2000/svg">
      <Path fill-rule="evenodd" clip-rule="evenodd" d="M21.4 19.95L0.599976 19.95L0.599976 21.25L21.4 21.25L21.4 19.95ZM21.4 13.55L0.599976 13.55L0.599976 14.85L21.4 14.85L21.4 13.55ZM0.599976 7.15L21.4 7.15L21.4 8.45L0.599976 8.45L0.599976 7.15ZM21.4 0.750002L0.599976 0.750002L0.599976 2.05L21.4 2.05L21.4 0.750002Z" fill="#000000" />
    </Svg>

  );
}

export default ManageFrequent