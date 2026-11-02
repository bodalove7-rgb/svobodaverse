import {env} from 'cloudflare:workers';
import {linkedService} from '../../../lib/linked-service.mjs';
export const dynamic='force-dynamic';
export async function GET(request:Request){return linkedService(request,env);}
export async function POST(request:Request){return linkedService(request,env);}
