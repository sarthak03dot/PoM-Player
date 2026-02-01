import React from 'react';
import Svg, { Path } from 'react-native-svg';

export const HomeIcon = ({ color = "white", size = 24, focused = false }) => (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill={focused ? color : "none"}>
        <Path
            d="M12 3L4 9V21H10V14H14V21H20V9L12 3Z"
            stroke={color}
            strokeWidth={focused ? "0" : "2"}
            strokeLinecap="round"
            strokeLinejoin="round"
        />
    </Svg>
);
