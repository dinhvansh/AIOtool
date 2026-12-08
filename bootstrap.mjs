import { execFileSync } from 'node:child_process';
import { existsSync, mkdirSync, readFileSync, writeFileSync, cpSync, renameSync } from 'node:fs';
import { resolve, join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
const here=dirname(fileURLToPath(import.meta.url));
const dest=resolve(here,'app'), upstream='https://github.com/aniruddhaadak80/OpenFile.git', sha='bc8064615069ac24a324ee1a07bb9a35b586ea26';
const git=(args,cwd=dest)=>execFileSync('git',args,{cwd,stdio:'inherit'});
const read=p=>readFileSync(join(dest,p),'utf8');
const write=(p,s)=>{mkdirSync(dirname(join(dest,p)),{recursive:true});writeFileSync(join(dest,p),s)};
const rep=(s,a,b)=>{if(!s.includes(a))throw Error('Missing pinned upstream anchor: '+a.slice(0,100));return s.replace(a,b)};
const patch=(p,f)=>write(p,f(read(p)));
if(existsSync(dest))throw Error('app/ exists; refusing to overwrite');
git(['clone','--no-tags',upstream,dest],here);
git(['checkout','--detach',sha]);git(['status','--short']);
if(existsSync(join(dest,'.github/workflows'))){mkdirSync(join(dest,'docs/beesky'),{recursive:true});renameSync(join(dest,'.github/workflows'),join(dest,'docs/beesky/upstream-workflows'));}
cpSync(join(here,'overlay'),dest,{recursive:true});
patch('src/App.tsx',s=>rep(s,"import Home from '@/pages/Home'","import Home from '@/pages/BeeHome'"));
patch('src/main.tsx',s=>rep(s,"import './index.css'","import './index.css'\nimport './beesky.css'"));
patch('src/components/Layout.tsx',s=>{s=rep(s,"import { ThemeSwitcher } from './ThemeSwitcher'","import { ThemeSwitcher } from './ThemeSwitcher'\nimport { BeeSidebar } from './BeeSidebar'");s=rep(s,'</span> OpenFile <span','</span> BeeSky Tools <span');s=rep(s,'      <main id="main"','      <div className="bee-shell"><BeeSidebar />\n      <main id="main"');return rep(s,'</main>\n      <Footer />','</main></div>\n      <Footer />')});
patch('src/lib/prefs.ts',s=>{s=rep(s,"main: '#F5A524', glow: '#FFB224'","main: '#FACC15', glow: '#FDE047'");s=rep(s,"DEFAULT_PREFS: Prefs = { theme: 'system'","DEFAULT_PREFS: Prefs = { theme: 'light'");return rep(s,"t === 'black' ? t : 'system'","t === 'black' ? t : 'light'")});
patch('src/tools/registry.ts',s=>{const colors={pdf:'#d65c64',image:'#15987d',dev:'#625acb',data:'#2c84cb',text:'#9568c8',video:'#df8840',audio:'#df8840',privacy:'#15987d',design:'#c45c9b',archive:'#df8840',finance:'#625acb',creator:'#c45c9b',office:'#2c84cb'};for(const [id,c] of Object.entries(colors))s=s.replace(new RegExp("(\\{ id: '"+id+"', name: [^\\n]+?color: ')#[0-9a-fA-F]{6}(')",'g'),'$1'+c+'$2');return s});
patch('src/components/Logo.tsx',s=>{const i=s.indexOf('export function Github');if(i<0)throw Error('Logo anchor missing');return 'export function Logo({size=32}:{size?:number}) {return <svg width={size} height={size} viewBox="0 0 32 32" aria-label="BeeSky Tools" role="img"><rect width="32" height="32" rx="8" fill="#FACC15"/><g stroke="#171717" strokeWidth="1.5" fill="none"><path d="m16 3 11 6.5v13L16 29 5 22.5v-13Z"/><path d="m16 10 5.2 3v6L16 22l-5.2-3v-6Z" fill="#171717"/><path d="M16 3v7m11 12.5-5.8-3.3M5 22.5l5.8-3.3"/></g></svg>}\n\n'+s.slice(i)});
patch('desktop/src-tauri/src/main.rs',s=>{s=rep(s,'const HOSTED_HOST: &str = "aniruddhaadak80.github.io";','const HOSTED_HOST: &str = "beesky-tools-offline.invalid";');s=rep(s,"async fn of_update_check(app: AppHandle, state: State<'_, Updates>, endpoint: Option<String>) -> Result<Option<UpdateMeta>, String> {","async fn of_update_check(app: AppHandle, state: State<'_, Updates>, endpoint: Option<String>) -> Result<Option<UpdateMeta>, String> {\n    return Ok(None); // preview: upstream updates disabled");return rep(s,"async fn rollback(app: &AppHandle, state: &Updates) -> Result<(), String> {","async fn rollback(app: &AppHandle, state: &Updates) -> Result<(), String> {\n    return Err(\"BeeSky preview: rollback disabled\".into());")});
patch('desktop/src-tauri/tauri.conf.json',s=>{const j=JSON.parse(s);j.productName='BeeSky Tools';j.identifier='com.beeskybase.tools';j.app.windows[0].title='BeeSky Tools';j.app.windows[0].backgroundColor='#FFFFFF';j.bundle.publisher='BeeSkybase';j.bundle.homepage='https://tools.beeskybase.com';j.bundle.shortDescription='BeeSky Tools — local-first toolkit';j.bundle.longDescription='BeeSky Tools, based on OpenFile (MIT).';j.bundle.targets=['nsis','msi'];j.bundle.createUpdaterArtifacts=false;return JSON.stringify(j,null,2)+'\n'});
// music-metadata v13 compatibility; preserve track/disc totals.
patch('src/tools/audio/audio-tag-editor.tsx',s=>{
  s=rep(s,"c.albumartist","c.albumArtist");
  s=rep(s,"c.track?.no ? `${c.track.no}${c.track.of ? '/' + c.track.of : ''}` : ''","c.trackNumber != null ? String(c.trackNumber) + (c.trackTotal != null ? '/' + c.trackTotal : '') : ''");
  s=rep(s,"c.disk?.no ? `${c.disk.no}${c.disk.of ? '/' + c.disk.of : ''}` : ''","c.discNumber != null ? String(c.discNumber) + (c.discTotal != null ? '/' + c.discTotal : '') : ''");
  s=rep(s,"(c.genre ?? [])","(c.genres ?? [])");
  s=rep(s,"(c.composer ?? [])","(c.composers ?? [])");
  s=rep(s,"(c.comment ?? [])","(c.comments ?? [])");
  return s;
});
write('docs/beesky/UPSTREAM.md','# Upstream\n\n'+upstream+'\n\nCommit: '+sha+'\n\nPreserve original MIT license. Development preview; upstream release workflows archived.\n');
git(['diff','--check']);git(['status','--short']);
console.log('Generated app from '+sha+'; cd app && npm ci && npm run dev');
