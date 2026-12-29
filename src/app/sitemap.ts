import {site} from '@/config/site'
export default function sitemap(){return ['/','/docs'].map(path=>({url:new URL(path,site.origin).href}))}
