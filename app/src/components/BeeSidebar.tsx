import { NavLink, useLocation } from 'react-router-dom'
import { LayoutGrid, Home, Star, Clock, Workflow, Settings, Download, FileText, Image, Code2, Database, Video, Music, Type, Palette, Archive, Shield, Box, Calculator, Layers } from 'lucide-react'
import { CATEGORIES, TOOLS } from '@/tools/registry'
export const BEE_COLORS: Record<string,string> = {pdf:'#d65c64',image:'#15987d',dev:'#625acb',data:'#2c84cb',text:'#9568c8',video:'#df8840',audio:'#df8840',privacy:'#15987d',design:'#c45c9b',archive:'#df8840',finance:'#625acb',creator:'#c45c9b',office:'#2c84cb'}
export const BEE_ICONS: Record<string,typeof FileText> = {pdf:FileText,image:Image,dev:Code2,data:Database,video:Video,audio:Music,text:Type,design:Palette,archive:Archive,privacy:Shield,'3d':Box,finance:Calculator}
export function BeeSidebar(){
 const loc=useLocation()
 const links=[['/','Overview',Home],['/tools','All tools',LayoutGrid],['/?view=favorites','Favorites',Star],['/?view=recent','Recent tools',Clock],['/workspace','Workspace',Workflow],['/install','Install app',Download],['/settings','Settings',Settings]] as const
 return <aside className="bee-sidebar" aria-label="Tool navigation"><div className="bee-label">WORKSPACE</div>{links.map(([to,name,Icon])=><NavLink key={to} to={to} end={to.startsWith('/?')||to==='/'} className={({isActive})=>'bee-nav '+((to.startsWith('/?')||to==='/')?(loc.pathname+loc.search===to?'bee-active':''):(isActive?'bee-active':''))}><Icon size={16}/><span>{name}</span></NavLink>)}<div className="bee-label">CATEGORIES</div>{CATEGORIES.map(c=>{const Icon=BEE_ICONS[c.id]||Layers;return <NavLink key={c.id} to={'/category/'+c.id} className={({isActive})=>'bee-nav '+(isActive?'bee-active':'')}><Icon size={16} style={{color:BEE_COLORS[c.id]||c.color}}/><span>{c.name}</span><small>{TOOLS.filter(t=>t.category===c.id).length}</small></NavLink>})}<div className="bee-label">LOCAL-FIRST · BEESKYBASE</div></aside>
}
