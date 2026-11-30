import type { Diagnostic, SourceLocation } from "../ir/types.js";
export interface CssToken { kind:"ident"|"at"|"hash"|"string"|"number"|"dimension"|"percentage"|"delim"|"eof"; value:string; location:SourceLocation }

export class CssLexer {
  private i=0; private line=1; private column=1;
  constructor(private readonly source:string, private readonly diagnostics:Diagnostic[]=[]){ if(source.length>1_000_000)throw Error("CSS input exceeds the 1 MB safety limit."); }
  private loc():SourceLocation{return {offset:this.i,line:this.line,column:this.column};}
  private take():string { const c=this.source[this.i++]??""; if(c==="\n"){this.line++;this.column=1;}else this.column++;return c; }
  tokenize():CssToken[]{const out:CssToken[]=[]; while(this.i<this.source.length){const c=this.source[this.i]!; if(/\s/.test(c)){this.take();continue;} if(c==="/"&&this.source[this.i+1]==="*"){const at=this.loc();this.take();this.take();while(this.i<this.source.length&&!(this.source[this.i]==="*"&&this.source[this.i+1]==="/"))this.take();if(this.i<this.source.length){this.take();this.take();}else this.diagnostics.push({severity:"warning",code:"CSS_COMMENT_UNCLOSED",message:"Unclosed CSS comment; the remainder of the source was ignored.",location:at});continue;}
      const location=this.loc();let value="",kind:CssToken["kind"]="delim";
      if(c==='"'||c==="'"){const quote=this.take();kind="string";let closed=false;while(this.i<this.source.length){const ch=this.take();if(ch==="\\"&&this.i<this.source.length){value+=ch+this.take();continue;}if(ch===quote){closed=true;break;}value+=ch;}if(!closed)this.diagnostics.push({severity:"error",code:"CSS_STRING_UNCLOSED",message:"Unclosed string in CSS.",location});out.push({kind,value,location});continue;}
      if(c==="@"){this.take();kind="at";while(/[\w-]/.test(this.source[this.i]??""))value+=this.take();}
      else if(c==="#"){this.take();kind="hash";while(/[\w-]/.test(this.source[this.i]??""))value+=this.take();}
      else if(/[a-zA-Z_\u0080-\uffff]/.test(c)||c==="\\"||(c==="-"&&!/[\d.]/.test(this.source[this.i+1]??""))){while(/[\w-\u0080-\uffff]/.test(this.source[this.i]??""))value+=this.take();kind="ident";}
      else if(/[+\-.\d]/.test(c)&&(/[\d]/.test(c)||/[\d]/.test(this.source[this.i+1]??""))){const m=/^[+-]?(?:\d*\.\d+|\d+\.?\d*)(?:e[+-]?\d+)?/i.exec(this.source.slice(this.i));if(m){value=m[0];for(let k=0;k<value.length;k++)this.take();kind="number";while(/[a-z]/i.test(this.source[this.i]??""))value+=this.take();if(this.source[this.i]==="%"){value+=this.take();kind="percentage";}else if(/[a-z]/i.test(value[value.search(/[a-z]/i)]??""))kind="dimension";}}
      if(!value&&kind==="delim")value=this.take();out.push({kind,value,location});}
    out.push({kind:"eof",value:"",location:this.loc()});return out;}
}
