export async function onRequestPost({request,env}){
 const {subject,message,name,email}=await request.json();
 const r=await fetch('https://api.resend.com/emails',{method:'POST',headers:{Authorization:`Bearer ${env.RESEND_API_KEY}`,'Content-Type':'application/json'},body:JSON.stringify({from:'Portfolio <onboarding@resend.dev>',to:['mogulla.ajay@gmail.com'],subject:subject||'Portfolio message',text:`From: ${name||''} ${email||''}\n\n${message||''}`})});
 return Response.json({ok:r.ok},{status:r.ok?200:500});
}
