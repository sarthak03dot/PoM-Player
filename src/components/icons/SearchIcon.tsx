import React from 'react';
import Svg, { Path, Circle } from 'react-native-svg';

export const SearchIcon = ({ color = "white", size = 24 }) => (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
        <Circle cx="11" cy="11" r="7" stroke={color} strokeWidth="2" />
        <Path d="M20 20L17 17" stroke={color} strokeWidth="2" strokeLinecap="round" />
    </Svg>
);
