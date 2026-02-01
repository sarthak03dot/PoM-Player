import React from 'react';
import Svg, { Path } from 'react-native-svg';

export const LibraryIcon = ({ color = "white", size = 24, focused = false }) => (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill={focused ? color : "none"}>
        <Path d="M4 6H2V20C2 21.1 2.9 22 4 22H18V20H4V6ZM20 2H8C6.9 2 6 2.9 6 4V16C6 17.1 6.9 18 8 18H20C21.1 18 22 17.1 22 16V4C22 2.9 21.1 2 20 2ZM12 14.5V5.5L18 10L12 14.5Z" fill={color} />
    </Svg>
);
