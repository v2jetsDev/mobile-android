import Svg, { Path } from 'react-native-svg';
import React, { FC } from 'react'
 
type props = {}
 
const RoundTrip: FC<props> = ({height, width, fill}) => {
  return (
    <Svg width="17" height="16" viewBox="0 0 17 16" fill="none" xmlns="http://www.w3.org/2000/svg">
<Path d="M5.75647 8.30899L2.48793 5.04148H12.6592C14.0904 5.04148 15.2557 6.20682 15.2557 7.63804H16.2944C16.2944 5.6335 14.6637 4.00286 12.6592 4.00286H2.48793L5.75544 0.735346L5.02217 0L0.5 4.52217L5.02217 9.04434L5.75647 8.30899Z" fill="black"/>
<Path d="M11.9882 6.23175L11.2528 6.96502L14.5141 10.2336H4.35015C2.91893 10.2336 1.75359 9.06823 1.75359 7.63701H0.714966C0.714966 9.64155 2.34561 11.2722 4.35015 11.2722H14.5141L11.2528 14.5407L11.9882 15.274L16.5 10.7529L11.9882 6.23175Z" fill="black"/>
</Svg>

  );
}
 
export default RoundTrip