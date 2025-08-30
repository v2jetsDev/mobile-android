import Svg, { Path } from 'react-native-svg';
import React, { FC } from 'react'
 
type props = {
  height?: any;
  width?: any;
  fill?: any;
}
 
const ExistingTrip: FC<props> = ({height = 'auto', width = 'auto', fill = 'none'}) => {
  return (
<Svg version="1.1" xmlns="http://www.w3.org/2000/svg" width={width ?? 32}  height={height ?? 32}  fill={fill ?? "none"} viewBox="0 0 32 32">
<Path d="M32 30.118c0 1.129-0.753 1.882-1.882 1.882h-11.106c-0.565 0-0.941-0.376-0.941-0.941s0.376-0.941 0.941-0.941h11.106v-28.235h-28.235v11.106c0 0.565-0.376 0.941-0.941 0.941s-0.941-0.376-0.941-0.941v-11.106c0-1.129 0.753-1.882 1.882-1.882h28.235c1.129 0 1.882 0.753 1.882 1.882v28.235z"></Path>
<Path d="M16 24.471h-15.059c-0.565 0-0.941-0.376-0.941-0.941s0.376-0.941 0.941-0.941h15.059c0.565 0 0.941 0.376 0.941 0.941s-0.376 0.941-0.941 0.941z"></Path>
<Path d="M8.471 32c-0.565 0-0.941-0.376-0.941-0.941v-15.059c0-0.565 0.376-0.941 0.941-0.941s0.941 0.376 0.941 0.941v15.059c0 0.565-0.376 0.941-0.941 0.941z"></Path>
</Svg>

  );
}
 
export default ExistingTrip