import Svg, { Path } from 'react-native-svg';
import React, { FC } from 'react'
import { SvgProps } from 'react-native-svg';

type props = SvgProps;

const IcnTakeOff: FC<props> = ({ height, width, fill }) => {
  return (
    <Svg width={width ?? 20} height={height ?? 14} fill={fill ?? "none"}
      viewBox="0 0 20 14" xmlns="http://www.w3.org/2000/svg">
      <Path d="M5.23626 8.73014C5.77126 8.73014 6.31626 8.61764 6.83626 8.38139L18.58 3.04389L17.1488 1.61264C15.94 0.403891 14.125 0.0101409 12.5188 0.610141L5.15751 3.37139L3.87376 2.08764L0.411255 3.81889L1.80126 6.60014C2.47626 7.94889 3.82501 8.73014 5.23626 8.73014ZM3.62626 3.60889L4.84251 4.82514L12.9588 1.78139C14.1013 1.35014 15.4 1.63139 16.265 2.49764L16.42 2.65264L6.31876 7.24389C5.04251 7.82764 3.54751 7.29639 2.92001 6.04139L2.08876 4.37764L3.62626 3.60889Z" />
      <Path d="M13.75 12.2227H0V13.4727H13.75V12.2227Z" />
      <Path d="M20 12.2227H15V13.4727H20V12.2227Z" />
    </Svg>

  );
}

export default IcnTakeOff