"use client";
import {useEffect,useState} from "react";
export function useFamilySessionVersion(){const[v,set]=useState(0);useEffect(()=>{const fn=()=>set(x=>x+1);window.addEventListener("svx-family-session",fn);return()=>window.removeEventListener("svx-family-session",fn);},[]);return v;}
