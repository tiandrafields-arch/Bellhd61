(() => {
  const prefix = 'field/';
  let unlockedKey = '';
  let briefing;

  function element(tag, text, className) {
    const node = document.createElement(tag);
    if (text) node.textContent = text;
    if (className) node.className = className;
    return node;
  }

  function links(items) {
    const group = element('div', '', 'linkline');
    for (const [title, href] of items) {
      const link = element('a', title, 'isource');
      link.href = href;
      link.target = '_blank';
      link.rel = 'noopener noreferrer';
      group.append(link);
    }
    return group;
  }

  async function unlock(keyText) {
    const keyBytes = Uint8Array.from(keyText.match(/../g), value => parseInt(value, 16));
    const key = await crypto.subtle.importKey('raw', keyBytes, 'AES-GCM', false, ['decrypt']);
    const data = Uint8Array.from(atob(window.BellBriefData), letter => letter.charCodeAt(0));
    const additionalData = new TextEncoder().encode('Bell HD61 candidate briefing v1');
    const plain = await crypto.subtle.decrypt({name: 'AES-GCM', iv: data.slice(0, 12), additionalData}, key, data.subarray(12));
    const metaLength = new DataView(plain).getUint32(0);
    const info = JSON.parse(new TextDecoder().decode(new Uint8Array(plain, 4, metaLength)));
    const pdf = new Blob([new Uint8Array(plain, 4 + metaLength)], {type: 'application/pdf'});
    return {info, pdfURL: URL.createObjectURL(pdf)};
  }

  function addBrief(host, bundle) {
    const {info, pdfURL} = bundle;
    const summary = element('section', '', 'panel panelpad');
    const download = element('a', 'Download candidate brief (PDF)', 'btn');
    download.href = pdfURL;
    download.download = 'Alfred_Bell_District_61_Candidate_Brief.pdf';
    summary.append(element('div', 'Confidential   /   December 1, 2026', 'mini'),
      element('h2', 'Can you challenge either candidate?'), element('p', info.introduction, 'wideintro'),
      download, links(info.intralinks));
    const profiles = element('div', '', 'split sectiongap');
    for (const person of info.profiles) {
      const card = element('section', '', 'panel panelpad');
      card.append(element('div', person.issue, 'mini'), element('h2', person.name),
        element('p', person.assessment, 'brief-assessment'), element('p', person.facts),
        element('p', person.decision), links(person.links));
      profiles.append(card);
    }
    const next = element('section', '', 'panel panelpad sectiongap');
    next.append(element('h2', 'Records and filing dates'));
    for (const [title, description, refs] of info.actions) {
      const item = element('details', '', 'brief-step');
      item.append(element('summary', title), element('p', description), links(refs));
      next.append(item);
    }
    host.replaceChildren(summary, profiles, next);
  }

  async function currentBrief(host,keyText,bundle){
    const card=element('section','','panel privateCard');
    host.replaceChildren(card);
    card.append(element('div','Private • December 31, 2026','mini'),element('h2','Mr. Bell, start here'));
    const msg=element('p','Opening your guide…');card.append(msg);
    try {
      const key=await crypto.subtle.importKey('raw',Uint8Array.from(keyText.match(/../g),x=>parseInt(x,16)),'AES-GCM',false,['decrypt']);
      if (!bundle.current){
        const response=await fetch('outreach.enc?v=dec31');
        if(!response.ok)throw Error('unavailable');
        const bytes=Uint8Array.from(atob(await response.text()),x=>x.charCodeAt(0));
        const plain=await crypto.subtle.decrypt({name:'AES-GCM',iv:bytes.slice(0,12),additionalData:new TextEncoder().encode('Bell outreach 2026 12 31')},key,bytes.slice(12));
        const len=new DataView(plain).getUint32(0);
        bundle.current={items:JSON.parse(new TextDecoder().decode(new Uint8Array(plain,4,len))),pdf:URL.createObjectURL(new Blob([plain.slice(4+len)],{type:'application/pdf'}))};
      }
      msg.remove();
      const read=element('a','Open the field guide (PDF)','download');read.href=bundle.current.pdf;read.target='_blank';read.rel='noopener';
      card.append(read);
      for(const [title,body] of bundle.current.items)card.append(element('h3',title),element('p',body));
      const copy=element('button','Copy private link','btn');copy.type='button';copy.onclick=async()=>{try{await navigator.clipboard.writeText(location.origin+location.pathname+'#field/'+keyText);copy.textContent='Copied. Share privately.'}catch{copy.textContent='Copy the full address from your browser.'}};card.append(copy)
    }catch{msg.textContent='The guide did not load. Refresh this page with your private link.'}
    const archive=element('details','','panel panelpad');archive.append(element('summary','December 1 archive • older dates and leads'));const body=element('div');archive.append(body);addBrief(body,bundle);host.append(archive);
  }
  async function render(host) {
    const token = location.hash.slice(1).match(/^field\/([a-f0-9]{64})$/);
    const keyText = token ? token[1] : unlockedKey;
    const message = element('section', '', 'panel panelpad');
    message.append(element('h2', 'Confidential candidate briefing'));
    const status = element('p', 'Open the private dashboard link from your candidate briefing to read the eligibility review and download the PDF.');
    status.setAttribute('role', 'status');
    message.append(status);
    host.replaceChildren(message);
    if (!keyText) return;
    status.textContent = 'Opening your candidate briefing…';
    try {
      const bundle = keyText === unlockedKey && briefing ? briefing : await unlock(keyText);
      if (!host.isConnected) {
        if (bundle !== briefing) URL.revokeObjectURL(bundle.pdfURL);
        return;
      }
      if (briefing && briefing !== bundle) URL.revokeObjectURL(briefing.pdfURL);
      briefing = bundle;
      unlockedKey = keyText;
      const fieldLink = document.querySelector('[data-tab="field"]');
      if (fieldLink) fieldLink.href = '#' + prefix + keyText;
      await currentBrief(host,keyText,bundle);
    } catch {
      status.textContent = 'This link could not open the briefing. Use the complete private dashboard link in your PDF.';
    }
  }

  window.BellCandidateBrief = {render};
})();
