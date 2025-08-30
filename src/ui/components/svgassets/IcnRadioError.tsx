import Svg, { Path } from 'react-native-svg';
import React, { FC } from 'react'
import { SvgProps } from 'react-native-svg';

type props = SvgProps;

const IcnRadioError: FC<props> = ({ height, width }) => {
  return (
    <Svg width={width ?? 16} height={height ?? 20}
      viewBox="0 0 16 20" fill="none" xmlns="http://www.w3.org/2000/svg">
      <Path d="M0 10C0 5.58172 3.58172 2 8 2C12.4183 2 16 5.58172 16 10C16 14.4183 12.4183 18 8 18C3.58172 18 0 14.4183 0 10Z" fill="white" />
      <Path d="M8 17C4.13401 17 1 13.866 1 10H-1C-1 14.9706 3.02944 19 8 19V17ZM15 10C15 13.866 11.866 17 8 17V19C12.9706 19 17 14.9706 17 10H15ZM8 3C11.866 3 15 6.13401 15 10H17C17 5.02944 12.9706 1 8 1V3ZM8 1C3.02944 1 -1 5.02944 -1 10H1C1 6.13401 4.13401 3 8 3V1Z" fill="red" />
    </Svg>

  );
}

export default IcnRadioError