import Svg, { Path } from 'react-native-svg';
import React, { FC } from 'react'

type props = {
  height?: number;
  width?: number;
  fill?: string;
}

const ContactUs: FC<props> = ({ height, width, fill }) => {
  return (
    <Svg width={width ?? 23} height={height ?? 22} fill={fill ?? "none"}
      viewBox="0 0 23 22" xmlns="http://www.w3.org/2000/svg">
      <Path fill-rule="evenodd" clip-rule="evenodd" d="M0.803051 0.943141C0.604786 0.855023 0.372316 0.904827 0.227552 1.06644C0.0827883 1.22804 0.0587698 1.46457 0.168092 1.65198L5.62113 11L0.168092 20.3481C0.0587698 20.5355 0.0827883 20.7721 0.227552 20.9337C0.372316 21.0953 0.604786 21.1451 0.803051 21.057L22.4031 11.457C22.5836 11.3767 22.7 11.1976 22.7 11C22.7 10.8025 22.5836 10.6234 22.4031 10.5431L0.803051 0.943141ZM6.5455 10.6001L1.81232 2.48602L20.9689 11L1.81232 19.5141L6.5455 11.4001H13.4C13.6209 11.4001 13.8 11.221 13.8 11.0001C13.8 10.7791 13.6209 10.6001 13.4 10.6001H6.5455Z" fill="#000000" />
    </Svg>

  );
}

export default ContactUs