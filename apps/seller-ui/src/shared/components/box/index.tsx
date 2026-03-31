"use client"

import styled from "styled-components";
import type { CSSProperties } from "react";




export interface BoxProps {
    css?: CSSProperties;
    
}
    const Box = styled.div<BoxProps>`
     box-sizing: border-box;
     ${(props) => props.css && {...props.css}}
   
    `;
    export default Box;