import Svg, { Path } from 'react-native-svg';
import React, { FC } from 'react'
import { SvgProps } from 'react-native-svg';

type props = SvgProps;
 
const IcnLanding: FC<props> = ({height, width, fill}) => {
  return (
    <Svg width={width ?? 20}  height={height ?? 19}  fill={fill ?? "none"}
     viewBox="0 0 20 19"  xmlns="http://www.w3.org/2000/svg">
<Path d="M3.53 9.84331L18.1988 15.0833V12.9858C18.1988 11.1858 17.1188 9.59206 15.4488 8.92331L5.69876 5.02331V2.55956L2.245 0.833313L0.938754 4.09956C0.493754 5.21331 0.520004 6.42956 1.01375 7.52331C1.50625 8.61706 2.4 9.44081 3.53 9.84331ZM2.1 4.56331L2.90125 2.55831L4.44876 3.33331V5.86956L14.9838 10.0833C16.1775 10.5608 16.9475 11.6996 16.9475 12.9846V13.3083L3.95001 8.66706C3.14376 8.37956 2.505 7.78956 2.1525 7.00956C1.8 6.22831 1.78125 5.35956 2.1 4.56331Z" />
<Path d="M5 17.3209H0V18.5709H5V17.3209Z" />
<Path d="M20 17.3209H6.25V18.5709H20V17.3209Z"/>
</Svg>

  );
}
 
export default IcnLanding