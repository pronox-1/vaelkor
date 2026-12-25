const added=new Set(['machine','crystal','mist']);module.exports=s=>({...s,habitats:s.habitats?.filter(k=>!added.has(k))});
