import Svg, { Path } from 'react-native-svg';
import React, { FC } from 'react'
 
type props = {}
 
const Add: FC<props> = ({height, width, fill}) => {
  return (
    <Svg width={width ?? 12}  height={height ?? 12}  fill={fill ?? "none"}  viewBox="0 0 12 12" xmlns="http://www.w3.org/2000/svg">
<Path fill-rule="evenodd" clip-rule="evenodd" d="M6.50002 0.93335C6.50002 0.657207 6.27616 0.43335 6.00002 0.43335C5.72387 0.43335 5.50002 0.657207 5.50002 0.93335V5.50002H0.93335C0.657207 5.50002 0.43335 5.72387 0.43335 6.00002C0.43335 6.27616 0.657207 6.50002 0.93335 6.50002H5.50002V11.0667C5.50002 11.3428 5.72387 11.5667 6.00002 11.5667C6.27616 11.5667 6.50002 11.3428 6.50002 11.0667V6.50002H11.0667C11.3428 6.50002 11.5667 6.27616 11.5667 6.00002C11.5667 5.72387 11.3428 5.50002 11.0667 5.50002H6.50002V0.93335Z" fill="#000000"/>
</Svg>

  );
}
 
export default Add