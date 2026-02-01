import React from 'react';
import Svg, { Path } from 'react-native-svg';

export const PlayIcon = ({ color = "white", size = 24 }) => (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill={color}>
        <Path d="M8 5V19L19 12L8 5Z" />
    </Svg>
);
