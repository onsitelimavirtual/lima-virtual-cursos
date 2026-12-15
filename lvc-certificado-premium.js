/* Renderizador de certificado premium da Lima Virtual Cursos.
   Identidade visual baseada no certificado da IA Estendida: A4 horizontal, azul-marinho e dourado.
   Só renderiza dados de certificado já emitido e não revogado pelo backend. */
(function(global){
 'use strict';
 const W=1491,H=1055,NAVY='#0b2443',GOLD='#b28a43',INK='#172c47';
 function fit(ctx,text,x,y,max,size,min=16,weight='bold'){
  let s=size;ctx.textAlign='left';ctx.textBaseline='alphabetic';
  do{ctx.font=weight+' '+s+'px Georgia,"Times New Roman",serif';if(ctx.measureText(text).width<=max)break;s-=1;}while(s>min);
  ctx.fillText(text,x,y);
 }
 function render(data){
  if(!data||!data.code||!data.full_name||!data.course_title||!data.issuer_name||!data.issued_at||!Number.isFinite(Number(data.workload_hours)))throw new Error('Dados incompletos: o certificado ainda não foi emitido ou a resposta está inválida.');
  if(data.revoked_at)throw new Error('Este certificado foi revogado e não pode ser apresentado como válido.');
  const canvas=document.createElement('canvas');canvas.width=W;canvas.height=H;
  const ctx=canvas.getContext('2d',{alpha:false});
  ctx.fillStyle='#fffcf5';ctx.fillRect(0,0,W,H);
  ctx.strokeStyle=GOLD;ctx.lineWidth=10;ctx.strokeRect(22,22,W-44,H-44);
  ctx.lineWidth=2;ctx.strokeRect(39,39,W-78,H-78);
  const grad=ctx.createLinearGradient(40,0,W-40,0);grad.addColorStop(0,'#081a30');grad.addColorStop(.5,'#163d63');grad.addColorStop(1,'#081a30');
  ctx.fillStyle=grad;ctx.fillRect(42,42,W-84,172);ctx.fillStyle='#f1daa4';ctx.textAlign='center';
  ctx.font='600 24px system-ui,Arial,sans-serif';ctx.fillText('LIMA VIRTUAL CURSOS',W/2,91);
  ctx.font='bold 48px Georgia,"Times New Roman",serif';ctx.fillText('CERTIFICADO DE CONCLUSÃO',W/2,155);
  ctx.fillStyle=GOLD;ctx.fillRect(115,220,W-230,5);
  ctx.fillStyle=INK;ctx.textAlign='center';ctx.font='italic 29px Georgia,"Times New Roman",serif';ctx.fillText('Certificamos que',W/2,290);
  ctx.font='bold 58px Georgia,"Times New Roman",serif';
  let nameSize=58;while(ctx.measureText(data.full_name).width>1120&&nameSize>30){nameSize--;ctx.font='bold '+nameSize+'px Georgia,"Times New Roman",serif';}
  ctx.fillText(data.full_name,W/2,390);
  ctx.fillStyle=GOLD;ctx.fillRect(210,412,W-420,2);
  ctx.fillStyle=INK;ctx.font='25px Georgia,"Times New Roman",serif';
  ctx.fillText('concluiu com aproveitamento o curso livre de formação prática',W/2,475);
  ctx.font='bold 35px Georgia,"Times New Roman",serif';ctx.fillText(data.course_title,W/2,545);
  ctx.font='bold 28px Georgia,"Times New Roman",serif';ctx.fillText(String(data.workload_hours)+' horas',W/2,600);
  ctx.font='19px Georgia,"Times New Roman",serif';ctx.fillText('conforme critérios de conclusão e validação da instituição ofertante.',W/2,650);
  const issued=new Date(data.issued_at);if(Number.isNaN(+issued))throw new Error('Data de emissão inválida.');
  const date=new Intl.DateTimeFormat('pt-BR',{day:'2-digit',month:'long',year:'numeric',timeZone:'America/Sao_Paulo'}).format(issued);
  ctx.strokeStyle='#d0aa64';ctx.lineWidth=1.5;ctx.beginPath();ctx.moveTo(90,715);ctx.lineTo(W-90,715);ctx.stroke();
  ctx.textAlign='left';ctx.fillStyle='#634e34';ctx.font='17px system-ui,Arial,sans-serif';
  ctx.fillText('DATA DE EMISSÃO',105,760);ctx.fillText('INSTITUIÇÃO EMISSORA',390,760);ctx.fillText('CÓDIGO DE AUTENTICIDADE',840,760);
  ctx.fillStyle=NAVY;ctx.font='bold 23px Georgia,serif';ctx.fillText(date,105,800);
  fit(ctx,data.issuer_name,390,800,400,23,13);
  fit(ctx,String(data.code).toUpperCase(),840,800,470,20,12,'bold');
  const verify=new URL('../validar-certificado.html',location.href);verify.searchParams.set('code',data.code);
  if(typeof global.IAE_QR_MODEL==='function'){
   const q=global.IAE_QR_MODEL(verify.href),n=q.count,side=130,pad=4,step=(side-pad*2)/n,x=W-220,y=845;
   ctx.fillStyle='#fff';ctx.fillRect(x-12,y-12,side+24,side+24);ctx.strokeStyle=GOLD;ctx.lineWidth=2;ctx.strokeRect(x-12,y-12,side+24,side+24);ctx.fillStyle='#07162b';
   for(let r=0;r<n;r++)for(let c=0;c<n;c++)if(q.dark(r,c))ctx.fillRect(x+pad+c*step,y+pad+r*step,step+.03,step+.03);
   ctx.font='12px system-ui,Arial,sans-serif';ctx.textAlign='center';ctx.fillStyle=INK;ctx.fillText('VALIDAÇÃO ONLINE',x+side/2,y+side+24);
  }
  ctx.fillStyle='#0a294a';ctx.fillRect(42,930,W-84,82);ctx.fillStyle='#f6e8cd';ctx.textAlign='center';ctx.font='16px system-ui,Arial,sans-serif';
  ctx.fillText('Certificado verificável por código de autenticidade no portal Lima Virtual Cursos.',W/2,976);
  return {canvas,url:verify.href,code:data.code,alt:'Certificado de '+data.full_name+' no curso '+data.course_title+', '+data.workload_hours+' horas, código '+data.code};
 }
 global.LVC_CERTIFICATE_RENDER=render;
})(window);
