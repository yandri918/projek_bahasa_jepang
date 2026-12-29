import {expect,it,vi} from "vitest";
import {currentUser} from "@clerk/nextjs/server";
import {lpkSession} from "@/lib/lpkServer";

vi.mock("@clerk/nextjs/server",()=>({
  auth:async()=>({userId:"A",orgId:"class",orgRole:"org:sensei"}),
  currentUser:vi.fn(async()=>({fullName:"Guru"}))
}));

it("checks class membership without fetching a profile for each report page",async()=>{
  const request=new Request("https://example.test",{headers:{"x-lpk-user":"A","x-lpk-org":"class"}});
  expect(await lpkSession(request,{skipProfile:true})).toMatchObject({userId:"A",orgId:"class",isSenseiOrAdmin:true});
  request.headers.set("x-lpk-org","other");
  expect(await lpkSession(request,{skipProfile:true})).toBeNull();
  expect(currentUser).not.toHaveBeenCalled();
  request.headers.set("x-lpk-org","class");
  expect(await lpkSession(request)).toMatchObject({name:"Guru"});
});
