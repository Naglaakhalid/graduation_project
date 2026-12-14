import React, { forwardRef } from 'react';
import { Text as RNText, TextProps } from 'react-native';

/**
 * في الفيجما الخط "Microsoft Yi Baiti" مافيهوش حروف عربي، فالحروف بتترسم بخط بديل
 * (Noto Sans Arabic) لكن المسافة بين الكلمات بتفضل بمقاس Yi Baiti ≈ نص em.
 * عشان الكلام يبقى بنفس العرض اللي في التصميم بالظبط، بنبدّل المسافة العادية
 * بـ EN SPACE (U+2002) اللي عرضها نص em، وهي برضه مسافة بيتكسر عندها السطر عادي.
 */
export const WIDE_SPACE = ' ';
export const widen = (s: string) => s.replace(/ /g, WIDE_SPACE);

const mapChildren = (children: React.ReactNode): React.ReactNode =>
  React.Children.map(children, (c) => (typeof c === 'string' ? widen(c) : c));

export const Text = forwardRef<React.ComponentRef<typeof RNText>, TextProps>(function Text(props, ref) {
  return <RNText ref={ref} {...props}>{mapChildren(props.children)}</RNText>;
});
