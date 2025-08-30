import Svg, { Path } from 'react-native-svg';
import React, { FC } from 'react'
 
type props = {
  width?: number;
  height?: number;
}
 
const SwitchActive: FC<props> = ({width = 'auto', height = 'auto'}) => {
  return (
<Svg
   width={width}
   height={height}
   viewBox="0 0 26 26"
   fill="none"
   version="1.1"
   id="svg5"
   xmlns="http://www.w3.org/2000/svg"
   xmlns:svg="http://www.w3.org/2000/svg">
  <Path
     id="circle1"
     style="fill:#ffffff;filter:url(#filter0_dd)"
     d="M 23,12 A 10,10 0 0 1 13,22 10,10 0 0 1 3,12 10,10 0 0 1 13,2 10,10 0 0 1 23,12 Z" />
  <Path
     fill-rule="evenodd"
     clip-rule="evenodd"
     d="M17.0244 9.17567C17.1369 9.28819 17.2001 9.44077 17.2001 9.59987C17.2001 9.75897 17.1369 9.91156 17.0244 10.0241L12.2244 14.8241C12.1119 14.9366 11.9593 14.9997 11.8002 14.9997C11.6411 14.9997 11.4886 14.9366 11.376 14.8241L8.97604 12.4241C8.86675 12.3109 8.80627 12.1593 8.80764 12.002C8.80901 11.8447 8.87211 11.6942 8.98335 11.583C9.0946 11.4717 9.24509 11.4086 9.4024 11.4073C9.55972 11.4059 9.71128 11.4664 9.82444 11.5757L11.8002 13.5515L16.176 9.17567C16.2886 9.06319 16.4411 9 16.6002 9C16.7593 9 16.9119 9.06319 17.0244 9.17567Z"
     fill="#005F46"
     id="path1" />
  <defs
     id="defs5">
    <filter
       id="filter0_dd"
       x="0"
       y="0"
       width="26"
       height="26"
       filterUnits="userSpaceOnUse"
       color-interpolation-filters="sRGB">
      <feFlood
         flood-opacity="0"
         result="BackgroundImageFix"
         id="feFlood1" />
      <feColorMatrix
         in="SourceAlpha"
         type="matrix"
         values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0"
         id="feColorMatrix1" />
      <feOffset
         dy="1"
         id="feOffset1" />
      <feGaussianBlur
         stdDeviation="1.5"
         id="feGaussianBlur1" />
      <feColorMatrix
         type="matrix"
         values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.1 0"
         id="feColorMatrix2" />
      <feBlend
         mode="normal"
         in2="BackgroundImageFix"
         result="effect1_dropShadow"
         id="feBlend2" />
      <feColorMatrix
         in="SourceAlpha"
         type="matrix"
         values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0"
         id="feColorMatrix3" />
      <feOffset
         dy="1"
         id="feOffset3" />
      <feGaussianBlur
         stdDeviation="1"
         id="feGaussianBlur3" />
      <feColorMatrix
         type="matrix"
         values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.06 0"
         id="feColorMatrix4" />
      <feBlend
         mode="normal"
         in2="effect1_dropShadow"
         result="effect2_dropShadow"
         id="feBlend4" />
      <feBlend
         mode="normal"
         in="SourceGraphic"
         in2="effect2_dropShadow"
         result="shape"
         id="feBlend5" />
    </filter>
  </defs>
</Svg>


  );
}
 
export default SwitchActive