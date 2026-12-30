// SPDX-License-Identifier: AGPL-3.0-only
import React,{useState,useRef,useEffect,useSyncExternalStore} from 'react';
import {Pressable,StyleSheet,ViewStyle,StyleProp,Platform} from 'react-native';
import {nativeFocus,type NativeHandle} from '../platform/native/focus';
import {tileFocusTransform} from '../model/tile-focus';
import Animated,{useReducedMotion} from 'react-native-reanimated';

const AnimatedPressable=Animated.createAnimatedComponent(Pressable);
type Props={
  id:string;children:React.ReactNode|((focused:boolean)=>React.ReactNode);
  onPress:()=>void;onSelect?:()=>void;onDeselect?:()=>void;onLongPress?:()=>void;
  style?:StyleProp<ViewStyle>;label:string;group?:string;selected?:boolean;disabled?:boolean;
  sway?:boolean;appearance?:'row'|'tile';checked?:boolean;
};

export function FocusButton({id,children,onPress,onSelect,onLongPress,onDeselect,style,label,group='main',
  selected=false,disabled=false,sway=false,appearance='tile',checked}:Props){
  const reference=useRef<React.ComponentRef<typeof AnimatedPressable>>(null);
  const callbacks=useRef({onPress,onLongPress});callbacks.current={onPress,onLongPress};
  const allowed=useSyncExternalStore(nativeFocus.subscribe,()=>Platform.OS==='web'||nativeFocus.allowed(group),()=>true);
  useEffect(()=>{
    if(Platform.OS==='web'||disabled)return;
    return nativeFocus.register({id,group,target:()=>reference.current as NativeHandle|null,
      press:()=>callbacks.current.onPress(),hold:()=>callbacks.current.onLongPress?.()});
  },[id,group,disabled]);
  const [focus,setFocus]=useState(false);
  const [pressed,setPressed]=useState(false);
  const reduced=useReducedMotion();
  const row=appearance==='row';
  return <AnimatedPressable ref={reference} onLayout={()=>{if(Platform.OS!=='web')nativeFocus.measure(id);}}
    focusable={allowed&&!disabled} accessibilityRole={checked===undefined?'button':'switch'} accessibilityLabel={label}
    accessibilityState={{selected,disabled,checked}} disabled={disabled} tabIndex={allowed&&!disabled?0:-1}
    {...(Platform.OS==='web'?{dataSet:{nav:id,group}}:{})}
    onFocus={()=>{if(Platform.OS!=='web')nativeFocus.focused(id);setFocus(true);onSelect?.();}}
    onBlur={()=>{setFocus(false);setPressed(false);onDeselect?.();}}
    onHoverOut={onDeselect} onHoverIn={onSelect} onPress={onPress} onLongPress={onLongPress} delayLongPress={550}
    onPressIn={()=>setPressed(true)} onPressOut={()=>setPressed(false)}
    style={[styles.base,style,focus&&(row?styles.rowFocus:styles.focus),{
      opacity:disabled?.45:1,outlineWidth:0,
      transform:row?[{scale:reduced?1:pressed?.98:focus?1.014:1}]:tileFocusTransform(focus,pressed,reduced,sway),
      transitionProperty:row?['transform']:['transform','backgroundColor','borderColor'],
      transitionDuration:reduced?0:120,
    }]}>
    {typeof children==='function'?children(focus):children}
  </AnimatedPressable>;
}
const styles=StyleSheet.create({
  base:{borderWidth:2,borderColor:'transparent',borderRadius:16,justifyContent:'center',alignItems:'center',minHeight:44,minWidth:44},
  focus:{borderColor:'#fff',boxShadow:'0 0 0 4px rgba(255,255,255,.10), 0 12px 30px rgba(0,0,0,.20)'},
  rowFocus:{borderColor:'#fff',backgroundColor:'#f6f8fe',boxShadow:'0 5px 14px #0003'},
});
