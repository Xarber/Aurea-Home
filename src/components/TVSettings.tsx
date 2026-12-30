// SPDX-License-Identifier: AGPL-3.0-only
import React,{useEffect,useRef,type ReactNode} from 'react';
import {StyleSheet,Text,View,type StyleProp,type ViewStyle} from 'react-native';
import Animated,{FadeIn,useReducedMotion} from 'react-native-reanimated';
import {FocusButton} from './FocusButton';
import {Icon} from './Icon';
import type {IconName} from '../model/catalog';
import type {Launcher} from '../launcher/types';

type Props={
  id:string;label:string;icon:IconName;onPress:()=>void;
  detail?:string;value?:string;disabled?:boolean;checked?:boolean;selected?:boolean;
  disclosure?:boolean;danger?:boolean;leading?:ReactNode;style?:StyleProp<ViewStyle>;
  children?:ReactNode;onLongPress?:()=>void;
};

export function TVRow({id,label,icon,onPress,detail,value,checked,selected,disabled,
  disclosure,danger,leading,style,children,onLongPress}:Props){
  const showDetail=!!detail||!!value&&value.length>19;
  return <FocusButton id={id} group="modal" label={[label,detail,value].filter(Boolean).join(' · ')}
    disabled={disabled} selected={selected} checked={checked} onPress={onPress} onLongPress={onLongPress}
    appearance="row" style={[s.row,style]}>
    {focused=>{
      const ink=focused?'#111825':danger?'#ffb7bb':'#f6f8ff';
      const secondary=focused?'#425067':'#c6cfe0';
      return <>
        {leading??<Icon name={icon} size={23} color={danger&&!focused?'#ffb7bb':focused?ink:'#dce7fb'}/>}
        <View style={s.body}>
          <Text style={[s.label,{color:ink}]}>{label}</Text>
          {showDetail&&<Text style={[s.detail,{color:secondary}]}>{detail??value}</Text>}
          {children}
        </View>
        {!!value&&(!showDetail||!!detail)&&<Text style={[s.value,{color:secondary}]}>{value}</Text>}
        {checked!==undefined?<View accessible={false} style={[s.toggle,
          {backgroundColor:checked?'#21835a':focused?'#788192':'#596478',alignItems:checked?'flex-end':'flex-start'}]}>
          <View style={s.knob}/>
        </View>:selected?<Icon name="check" size={21} color={ink}/>:disclosure?<Icon name="right" size={17} color={secondary}/>:null}
      </>;
    }}
  </FocusButton>;
}

export function TVSection({children}:{children:ReactNode}){
  return <Text accessibilityRole="header" style={s.section}>{children}</Text>;
}

export function TVNote({children,alert=false}:{children:ReactNode;alert?:boolean}){
  return <Text accessibilityLiveRegion="polite" style={[s.note,alert&&{color:'#ffced3'}]}>{children}</Text>;
}

export function TVPage({children}:{children:ReactNode}){
  const reduced=useReducedMotion();
  return <Animated.View entering={reduced?undefined:fade} style={s.page}>{children}</Animated.View>;
}

// A form or expanded card owns Back until it closes. Keep the parent route and focus.
export function useTVStep(demo:Launcher,active:boolean,back:()=>void){
  const latest=useRef(back);
  latest.current=back;
  useEffect(()=>{
    if(active)return demo.registerBack(()=>latest.current());
  },[active,demo.registerBack]);
}
const fade=FadeIn.duration(140);
const s=StyleSheet.create({
  row:{flexDirection:'row',gap:15,paddingHorizontal:17,paddingVertical:13,
    minHeight:61,borderRadius:17,justifyContent:'flex-start',backgroundColor:'#edf4ff0d',marginBottom:5},
  page:{paddingBottom:5},
  body:{flex:1,minWidth:0,gap:3},
  label:{fontSize:19,fontWeight:'500',letterSpacing:-.18,flexShrink:1},
  value:{fontSize:16,fontWeight:'500',maxWidth:'41%',flexShrink:1,textAlign:'right',fontVariant:['tabular-nums']},
  detail:{fontSize:16,lineHeight:21,flexShrink:1},
  section:{fontSize:16,color:'#c4d2ec',fontWeight:'600',marginTop:16,marginBottom:9,paddingHorizontal:10},
  note:{fontSize:17,lineHeight:24,color:'#c9d4e6',paddingHorizontal:10,marginVertical:8},
  toggle:{width:39,height:23,padding:3,borderRadius:12},
  knob:{width:17,height:17,borderRadius:9,backgroundColor:'white'},
});
