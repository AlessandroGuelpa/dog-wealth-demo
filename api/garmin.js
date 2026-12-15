export default function handler(req,res) {
res.setHeader('Cache-Control','no-store');
if(req.method!=='GET')return res.status(405).json({error:'Metodo non supportato'});
const toDay=s=>typeof s==='string'&&/^20\d\d-\d\d-\d\d$/.test(s)&&Number.isFinite(Date.parse(s))&&new Date(s).toISOString().slice(0,10)===s?Date.parse(s)/86400000:NaN;
const start=toDay(req.query.start),end=toDay(req.query.end),today=Math.floor(Date.now()/86400000),pivot=today-57;
if(!Number.isFinite(start)||!Number.isFinite(end)||end<start||end-start>112||start>=today)return res.status(400).json({error:'Intervallo non valido'});
const rows=[];for(let d=start;d<=Math.min(end,today-1);d++){const n=((d*619)%2417)/2417,after=d>pivot?1:0;rows.push({calendarDate:new Date(d*86400000).toISOString().slice(0,10),totalSteps:Math.round(4550+n*2800+after*2680+([0,6].includes(new Date(d*86400000).getUTCDay())?1350:0)),stepGoal:8500,sleepMinutes:Math.round(395+n*90+after*13),restingHeartRate:Math.round(54+n*7-after),hrvMs:Math.round(49+n*20+after*2),sleepScore:Math.round(70+n*18),stressAvg:Math.round(22+n*25),bodyBatteryEnd:Math.round(18+n*31),deepSleepMinutes:Math.round(50+n*30),remSleepMinutes:Math.round(59+n*38)});}
return res.json({rows,partialMetrics:[],demo:true});}