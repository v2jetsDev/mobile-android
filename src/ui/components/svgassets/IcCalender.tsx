import Svg, { Path } from 'react-native-svg';
import React, { FC } from 'react'
 
type props = {}
 
const IcCalender: FC<props> = ({height, width, fill}) => {
  return (
   <Svg width={width ?? 20}  height={height ?? 20}  fill={fill ?? "none"} viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg">
<Path d="M15.4839 1.93548V0H14.1935V1.93548H5.16129V0H3.87097V1.93548H0V9.67742V20H19.3548V9.67742V1.93548H15.4839ZM1.29032 3.22581H3.87097V5.16129H5.16129V3.22581H14.1935V5.16129H15.4839V3.22581H18.0645V8.3871H1.29032V3.22581ZM18.0645 18.7097H1.29032V9.67742H18.0645V18.7097Z" />
<Path d="M3.22559 14.8387H13.2811L11.8011 16.3174L12.7146 17.231L15.7507 14.1935L12.7146 11.1561L11.8011 12.0697L13.2811 13.5484H3.22559V14.8387Z" />
</Svg>


  );
}
 
export default IcCalender