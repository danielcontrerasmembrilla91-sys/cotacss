function guide(){
  const id=location.hash.slice(1);
  const target=document.getElementById(id);
  if(target?.tagName==="DETAILS"){
    target.open=true;
    target.scrollIntoView({block:"start"});
  } else if(!id||id==="prueba"){
    const ua=navigator.userAgent;
    const browser=/Firefox\//.test(ua)?"firefox":/Edg\//.test(ua)?"edge":
      /OPR\/|Vivaldi|Brave/.test(ua)?"otros":/Chrome\//.test(ua)?"chrome":/Safari\//.test(ua)?"safari":"chrome";
    document.getElementById(browser).open=true;
  }
}
addEventListener("hashchange",guide);
guide();
