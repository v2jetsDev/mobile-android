import Svg, { Path } from 'react-native-svg';
import React, { FC } from 'react'
import { ViewStyle, StyleProp } from 'react-native';

type props = {
  height?: number;
  width?: number;
  fill?: string;
  style?: StyleProp<ViewStyle>; //  allows single style or an array of styles
};

const ChevronUp: FC<props> = ({ height, width, fill, style }) => {
  return (
    <Svg width={width ?? 20} height={height ?? 20} fill={fill ?? "none"} style={style}
      viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg">
      <Path fill-rule="evenodd" clip-rule="evenodd" d="M14.3181 11.6515C14.1424 11.8272 13.8575 11.8272 13.6818 11.6515L9.99995 7.9697L6.31815 11.6515C6.14241 11.8272 5.85749 11.8272 5.68175 11.6515C5.50602 11.4758 5.50602 11.1908 5.68175 11.0151L9.68175 7.0151C9.76614 6.93071 9.8806 6.8833 9.99995 6.8833C10.1193 6.8833 10.2338 6.93071 10.3181 7.0151L14.3181 11.0151C14.4939 11.1908 14.4939 11.4758 14.3181 11.6515Z" fill="#555E6E" />
    </Svg>

  );
}

export default ChevronUp