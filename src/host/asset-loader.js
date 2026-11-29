// Single runtime asset resolver. Missing keys are build errors, not placeholder images.
const kwTraceEntries=[];
function kwTrace(event,details={}){kwTraceEntries.push({event,ms:Math.round(performance.now()),...details});if(kwTraceEntries.length>100)kwTraceEntries.shift();}
window.kwDiagnostics=()=>kwTraceEntries.map(entry=>({...entry}));
function kwDirectAsset(key){
 if(!Object.hasOwn(KW_ASSET_FILES,key))throw Error('Unbekanntes Grafik-Asset: '+key);
 const [path,version]=KW_ASSET_FILES[key];
 const url=new URL('./'+path,document.baseURI);
 url.searchParams.set('v',version.slice(0,16));
 return url.href;
}
