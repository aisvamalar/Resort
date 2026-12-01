import {createFileRoute,redirect} from '@tanstack/react-router';
import {supabase} from '@/integrations/supabase/client';
import {Home} from '@/features/resort/app';
import {pageHead} from '@/features/resort/head';
export const Route=createFileRoute('/')({ssr:false,head:()=>pageHead('Dashboard','Green Valley Resort room occupancy, booking calendar, sales, expenses and physical cash in your private owner workspace.'),beforeLoad:async()=>{const {data:{user}}=await supabase.auth.getUser();if(!user)throw redirect({to:'/auth'});},component:Home});
