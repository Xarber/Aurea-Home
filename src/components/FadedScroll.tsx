// SPDX-License-Identifier: AGPL-3.0-only
import React, { useRef, useState, useCallback, useEffect } from 'react';
import { View, ScrollView, StyleSheet, Platform } from 'react-native';
import { nativeFocus } from '../platform/native/focus';
import { revealFocus } from '../platform/focus';
import {useReducedMotion} from 'react-native-reanimated';
import { LinearGradient } from 'expo-linear-gradient';
/** Edge hints change only when crossing boundaries, never one React render per frame. */
export function FadedScroll({ children }: { children: React.ReactNode }) {
  const reduced=useReducedMotion();
  const scroll = useRef<React.ComponentRef<typeof ScrollView>>(null);
  const container = useRef<React.ComponentRef<typeof View>>(null);
  const measurements = useRef({ height: 0, content: 0, offset: 0 });
  const last = useRef({ top: false, bottom: false });
  const [edges, setEdges] = useState(last.current);
  const update = useCallback(() => {
    const { height, content, offset } = measurements.current;
    const next = {
      top: offset > 8,
      bottom: height > 0 && content - offset - height > 8,
    };
    if (next.top !== last.current.top || next.bottom !== last.current.bottom) {
      last.current = next;
      setEdges(next);
    }
  }, []);
  useEffect(() => {
    if (Platform.OS !== 'web')
      return nativeFocus.onFocus((id) => {
        const node = nativeFocus.node(id);
        if (node?.group !== 'modal'||id==='panel-close') return;
        requestAnimationFrame(() => {
          container.current?.measureInWindow((x, y, w, height) => {
            node.target()?.measureInWindow?.((nx, ny, nw, nh) => {
              if(nativeFocus.current!==id)return;
              let delta = 0;
              if (ny < y + 24) delta = ny - y - 24;
              else if (ny + nh > y + height - 24)
                delta = ny + nh - y - height + 24;
              if (delta)
                scroll.current?.scrollTo({
                  y: Math.max(
                    0,
                    measurements.current.offset +
                      delta / nativeFocus.coordinateScale,
                  ),
                  animated: !reduced,
                });
            });
          });
        });
      });
    if (!container.current) return;
    const node = container.current as unknown as HTMLElement;
    let frame = 0;
    const reveal = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const active = document.activeElement;
        if (active instanceof HTMLElement && node.contains(active))
          revealFocus(active);
      });
    };
    const observer = new ResizeObserver(reveal);
    observer.observe(node);
    node.addEventListener('focusin', reveal);
    return () => {
      observer.disconnect();
      node.removeEventListener('focusin', reveal);
      cancelAnimationFrame(frame);
    };
  }, [reduced]);
  return (
    <View ref={container} style={{ flexShrink: 1, minHeight: 0 }}>
      <ScrollView
        ref={scroll}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
        removeClippedSubviews={false}
        style={{ flexShrink: 1 }}
        contentContainerStyle={{
          paddingHorizontal: 12,
          paddingTop: 8,
          paddingBottom: 12,
        }}
        onLayout={(e) => {
          measurements.current.height = e.nativeEvent.layout.height;
          update();
        }}
        onContentSizeChange={(_, height) => {
          measurements.current.content = height;
          update();
        }}
        onScroll={(e) => {
          if (Platform.OS !== 'web')
            nativeFocus.shiftSpace(
              'modal',
              0,
              -(e.nativeEvent.contentOffset.y - measurements.current.offset) *
                nativeFocus.coordinateScale,
            );
          measurements.current.offset = e.nativeEvent.contentOffset.y;
          update();
        }}
        scrollEventThrottle={48}
      >
        {children}
      </ScrollView>
      {edges.top && (
        <View pointerEvents="none" style={[s.fade, { top: 0 }]}>
          <LinearGradient
            colors={['#0b0e16', 'transparent']}
            style={StyleSheet.absoluteFill}
          />
        </View>
      )}
      {edges.bottom && (
        <View pointerEvents="none" style={[s.fade, { bottom: 0 }]}>
          <LinearGradient
            colors={['transparent', '#0b0e16']}
            style={StyleSheet.absoluteFill}
          />
        </View>
      )}
    </View>
  );
}
const s = StyleSheet.create({
  fade: {
    position: 'absolute',
    left: 0,
    right: 0,
    height: 22,
    ...Platform.select({ web: { backdropFilter: 'blur(1px)' } as object }),
  },
});
