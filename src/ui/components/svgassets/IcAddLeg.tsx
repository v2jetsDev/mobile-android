import Svg, { Path } from 'react-native-svg';
import React, { FC } from 'react'
 
type props = {}
 
const IcAddLeg: FC<props> = ({height, width, fill}) => {
  return (
   <Svg width={width ?? 12}  height={height ?? 13}  fill={fill ?? "none"} viewBox="0 0 12 13" xmlns="http://www.w3.org/2000/svg">
<Path fill-rule="evenodd" clip-rule="evenodd" d="M6.50002 1.43335C6.50002 1.15721 6.27616 0.93335 6.00002 0.93335C5.72387 0.93335 5.50002 1.15721 5.50002 1.43335V6.00002H0.93335C0.657207 6.00002 0.43335 6.22387 0.43335 6.50002C0.43335 6.77616 0.657207 7.00002 0.93335 7.00002H5.50002V11.5667C5.50002 11.8428 5.72387 12.0667 6.00002 12.0667C6.27616 12.0667 6.50002 11.8428 6.50002 11.5667V7.00002H11.0667C11.3428 7.00002 11.5667 6.77616 11.5667 6.50002C11.5667 6.22387 11.3428 6.00002 11.0667 6.00002H6.50002V1.43335Z" fill="#BB0000"/>
</Svg>

  );
}
 
export default IcAddLeg