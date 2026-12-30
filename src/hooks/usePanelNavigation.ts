// SPDX-License-Identifier: AGPL-3.0-only
import {useCallback,useRef,useState} from 'react';
import {Platform} from 'react-native';
import type {Dispatch,SetStateAction} from 'react';
import {nativeFocus} from '../platform/native/focus';

type Page={id:string;origin?:string};
function activeId(){
  return Platform.OS==='web'?(document.activeElement as HTMLElement|null)?.dataset?.nav:nativeFocus.current;
}

/** Preserve the route and the exact remote target which opened each child. */
export function usePanelNavigation(){
  const [stack,setStack]=useState<Page[]>([]);
  const handlers=useRef(new Set<()=>void>());
  const registerBack=useCallback((fn:()=>void)=>{
    handlers.current.add(fn);
    return ()=>{handlers.current.delete(fn);};
  },[]);
  const setPanel:Dispatch<SetStateAction<string|null>>=useCallback(value=>{
    const origin=activeId();
    setStack(previous=>{
      const current=previous.at(-1)?.id??null,next=typeof value==='function'?value(current):value;
      if(next===null)return [];
      if(next===current)return previous;
      const existing=previous.findIndex(item=>item.id===next);
      if(existing>=0)return previous.slice(0,existing+1);
      const parent=previous.at(-1);
      return parent?[...previous.slice(0,-1),{...parent,origin},{id:next}]:[{id:next}];
    });
  },[]);
  const back=useCallback(()=>{
    const handler=[...handlers.current].at(-1);
    if(handler){handler();return;}
    setStack(previous=>previous.slice(0,-1));
  },[]);
  const close=useCallback(()=>setStack([]),[]);
  return {panel:stack.at(-1)?.id??null,setPanel,back,close,canGoBack:stack.length>1,registerBack,
    returnFocus:stack.at(-1)?.origin};
}
