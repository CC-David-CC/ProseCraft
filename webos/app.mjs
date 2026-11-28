import {mountBinaryStudio} from './binary-studio.mjs';
export function mount(host) {
  return mountBinaryStudio(host, {
    name:'ProseCraft', extension:'.prosecraft', openExtensions:['.prosecraft'],
    multipleProjects:true, scopedStorage:true, nativeURL:'/prosecraft/index.html?webos',
    fileExport:{label:'Export Markdown', title:'Export manuscript', extension:'.md',
      mime:'text/markdown', take:'export_manuscript', direct:true},
  });
}
