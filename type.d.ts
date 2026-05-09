// typeScript don't understand the imges soowe are decleaing this on two files
// 1.image.d.ts
// 2.type.d.ts

import type { ImageSourcePropType } from "react-native";
declare global {
  interface TabIconProps {
    focused: boolean;
    icon: ImageSourcePropType;
  }
}

export {};