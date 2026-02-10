/// <reference types="expo-router/types" />

declare module '*.svg' {
  import React from 'react';
  import { SvgProps } from 'react-native-svg';
  const content: React.FC<SvgProps>;
  export default content;
}

declare module '*.glb' {
  const content: number;
  export default content;
}

declare module '*.gltf' {
  const content: number;
  export default content;
}

declare module '*.tflite' {
  const content: number;
  export default content;
}
