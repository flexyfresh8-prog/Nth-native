export interface SourceLocation { offset:number; line:number; column:number }
export interface Diagnostic { severity:"error"|"warning"|"info"; code:string; message:string; location?:SourceLocation; subject?:string }
export interface HtmlAttribute { name:string; value:string; location:SourceLocation }
export interface HtmlNode { kind:"element"|"text"; tag:string; text:string; attributes:HtmlAttribute[]; children:HtmlNode[]; parent?:HtmlNode; location:SourceLocation; sourceIndex:number }
export interface SelectorSimple { kind:"tag"|"universal"|"class"|"id"|"attribute"|"pseudo"|"pseudo-element"; name:string; operator?:string; value?:string; argument?:string; insensitive?:boolean }
export interface SelectorPart { simples:SelectorSimple[]; combinatorToLeft?:" "|">"|"+"|"~" }
export interface SelectorAst { parts:SelectorPart[]; specificity:[number,number,number]; source:string }
export interface Declaration { property:string; value:string; important:boolean; location:SourceLocation; order:number }
export interface StyleRule { selectors:SelectorAst[]; declarations:Declaration[]; location:SourceLocation; media?:string }
export interface ComputedStyle { values:Map<string,string>; hover:Map<string,string>; active:Map<string,string>; focus:Map<string,string>; sourceRules:Set<string> }
export interface Box { x:number; y:number; width:number; height:number }
export interface RenderNode { id:number; tag:string; text:string; attributes:Record<string,string>; style:ComputedStyle; box:Box; children:RenderNode[]; parent?:RenderNode; hidden:boolean }
export interface CompatibilityEntry { feature:string; status:"full"|"partial"|"experimental"|"unsupported"; note:string }
export interface CompileOptions { width?:number; height?:number; fileName?:string; assets?:Record<string,string>; stylesheets?:string[] }
export interface CompileResult { viewport:{width:number;height:number}; ir:RenderNode[]; root:HtmlNode; cssRules:StyleRule[]; cpp:string; diagnostics:Diagnostic[]; compatibility:CompatibilityEntry[]; assets:{source:string;target:string}[]; statistics:{htmlBytes:number;cssBytes:number;nodes:number;visibleNodes:number;rules:number;compileMilliseconds:number} }
