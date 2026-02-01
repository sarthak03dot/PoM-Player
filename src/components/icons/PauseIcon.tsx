import React from 'react';
import Svg, { Path } from 'react-native-svg';

export const PauseIcon = ({ color = "white", size = 24 }) => (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill={color}>
        <Path d="M6 19H10V5H6V19ZM14 5V19H18V5H14Z" />
    </Svg>
);
