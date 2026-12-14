const fs=require('fs'),vm=require('vm');const c={window:{}};vm.createContext(c);
['content/basics.js','content/python.js','content/security.js','content/projects.js'].forEach(f=>vm.runInContext(fs.readFileSync(f,'utf8'),c));
const L=[].concat(c.window.PYSEC_BASICS.lessons,c.window.PYSEC_PYTHON.lessons,c.window.PYSEC_SECURITY.lessons,c.window.PYSEC_PROJECTS.lessons);
const topics={
 'المتغيرات':['متغير','variable'],'الشروط':['شرط'],'الحلقات':['حلق'],'الدوال':['دال'],
 'القوائم':['قائم'],'القواميس':['قاموس'],'المجموعات set':['set('],
 'الملفات':['ملف'],'الأخطاء':['استثناء'],'modules':['مديول'],
 'venv و pip':['venv'],'الكائنية':['كلاس'],'comprehension':['comprehension'],
 'generators':['yield'],'decorators':['ديكوريتور'],'type hints':['type hint'],
 'asyncio':['asyncio'],'threading':['threading'],'pytest':['pytest'],'debugging':['pdb','تصحيح الأخطاء'],
 'logging':['logging'],'Git':['git '],'sqlite3':['sqlite'],'APIs':['API'],
 'argparse':['argparse'],'socket':['socket'],'hashlib':['hashlib'],'secrets':['secrets.'],
 'regex':['regex','re.findall'],'تحليل اللوجات':['لوج'],'كود آمن':['كود آمن']
};
for(const t of Object.keys(topics)){
  const keys=topics[t];
  const hits=L.filter(l=>{const txt=JSON.stringify(l).toLowerCase();return keys.some(k=>txt.includes(k.toLowerCase()));}).map(l=>l.id);
  console.log(t+' | '+(hits.length?hits.slice(0,4).join(','):'ناقص'));
}
