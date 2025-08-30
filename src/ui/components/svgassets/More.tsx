import Svg, { Path } from 'react-native-svg';
import React, { FC } from 'react'
import { SvgProps } from 'react-native-svg';

type props = SvgProps;

const More: FC<props> = ({ height, width, fill }) => {
  return (
    <Svg width={width ?? 25} height={height ?? 24} fill={fill ?? "none"}
      viewBox="0 0 25 24">
      <Path fill={fill ?? "none"} fill-rule="evenodd" clip-rule="evenodd" d="M3.15002 5.09998C2.87388 5.09998 2.65002 5.32383 2.65002 5.59998C2.65002 5.87612 2.87388 6.09998 3.15002 6.09998H22.35C22.6262 6.09998 22.85 5.87612 22.85 5.59998C22.85 5.32383 22.6262 5.09998 22.35 5.09998H3.15002ZM2.65002 12C2.65002 11.7238 2.87388 11.5 3.15002 11.5H22.35C22.6262 11.5 22.85 11.7238 22.85 12C22.85 12.2761 22.6262 12.5 22.35 12.5H3.15002C2.87388 12.5 2.65002 12.2761 2.65002 12ZM2.65002 18.4C2.65002 18.1238 2.87388 17.9 3.15002 17.9H22.35C22.6262 17.9 22.85 18.1238 22.85 18.4C22.85 18.6761 22.6262 18.9 22.35 18.9H3.15002C2.87388 18.9 2.65002 18.6761 2.65002 18.4Z" />
    </Svg>

  );
}

export default More