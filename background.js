importScripts('schema.js','page.js');
chrome.storage.local.setAccessLevel({accessLevel:'TRUSTED_CONTEXTS'}).catch(()=>{});
async function menu(){let s=await loadState();await chrome.contextMenus.removeAll();chrome.contextMenus.create({id:'tamm-manual',title:s.language==='ar'?'تَمّ — تعبئة من بياناتي':'TAMM — Fill from my details',contexts:['editable'],documentUrlPatterns:['http://*/*','https://*/*']});}
chrome.runtime.onInstalled.addListener(()=>{menu().catch(console.error);});
chrome.runtime.onStartup.addListener(()=>{menu().catch(console.error);});
chrome.storage.onChanged.addListener((changes,area)=>{if(area==='local'&&changes.state?.oldValue?.language!==changes.state?.newValue?.language)menu().catch(console.error);});
chrome.contextMenus.onClicked.addListener(async(info,tab)=>{if(info.menuItemId!=='tamm-manual'||!tab?.id)return;let id=crypto.randomUUID();let request={tabId:tab.id,frameId:info.frameId||0,created:Date.now()};try{let r=await chrome.scripting.executeScript({target:{tabId:tab.id,frameIds:[request.frameId]},func:pageScan,args:[true]});request.scan=r[0]?.result;}catch{}await chrome.storage.session.set({['manual:'+id]:request});await chrome.windows.create({url:chrome.runtime.getURL('manual.html#'+id),type:'popup',width:440,height:620});});
