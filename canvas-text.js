// Preserve selection across animation frames that repeat or update readouts.
export function setCanvasText(element,text){
 const value=String(text),selection=window.getSelection();
 if(element.textContent===value||selection?.type==='Range'&&selection.containsNode(element,true))return;
 element.textContent=value;
}
