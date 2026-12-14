import React from 'react';
import { View } from 'react-native';
import { SvgXml } from 'react-native-svg';
import type { Illustration as Ill } from './figma-assets';

// بيرسم رسومات الفيجما طبقة طبقة: كل جزء في نفس مكانه ومقاسه ودورانه في التصميم.
export function Illustration({ data }: { data: Ill }) {
  return (
    <View style={{ width: data.width, height: data.height, overflow: 'hidden' }}>
      {data.layers.map((l, i) => {
        const [t, r, b, lf] = l.inset ?? [0, 0, 0, 0];
        const sw = l.w * (1 - lf - r);
        const sh = l.h * (1 - t - b);
        return (
          <View
            key={i}
            pointerEvents="none"
            style={{
              position: 'absolute',
              left: l.x,
              top: l.y,
              width: l.w,
              height: l.h,
              transform: l.rotate ? [{ rotate: `${l.rotate}deg` }] : undefined,
            }}
          >
            <View style={{ position: 'absolute', left: lf * l.w, top: t * l.h, width: sw, height: sh }}>
              <SvgXml xml={l.xml} width={sw} height={sh} />
            </View>
          </View>
        );
      })}
    </View>
  );
}
