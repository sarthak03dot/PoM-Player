import React from 'react';
import Svg, { Path, Rect } from 'react-native-svg';

export const LogoIcon = () => (
    <Svg width={30} height={30} viewBox="0 0 24 24" fill="none">
        <Rect x="2" y="4" width="20" height="16" rx="4" fill="#FF0000" />
        <Path d="M10 8L16 12L10 16V8Z" fill="white" />
    </Svg>
);
