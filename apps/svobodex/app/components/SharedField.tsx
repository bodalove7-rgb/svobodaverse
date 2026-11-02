"use client";
import {useEffect} from "react";
export function SharedField(){useEffect(()=>{if(document.querySelector('[data-svo-shared-script]'))return;const s=document.createElement('script');s.type='module';s.src='/shared-field/shared-field.js';s.dataset.svoSharedScript='';document.head.append(s);},[]);return null;}
