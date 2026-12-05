(() => {
  "use strict";

  const $ = (id) => document.getElementById(id);
  const fallbackLanguages = [
    ["ar","العربية","ar-SA"],["en","English","en-US"],["fr","Français","fr-FR"],["es","Español","es-ES"],
    ["de","Deutsch","de-DE"],["it","Italiano","it-IT"],["pt","Português","pt-PT"],["ru","Русский","ru-RU"],
    ["zh","中文","zh-CN"],["ja","日本語","ja-JP"],["ko","한국어","ko-KR"],["tr","Türkçe","tr-TR"],
    ["nl","Nederlands","nl-NL"],["pl","Polski","pl-PL"],["uk","Українська","uk-UA"],["hi","हिन्दी","hi-IN"],
    ["id","Bahasa Indonesia","id-ID"],["vi","Tiếng Việt","vi-VN"],["th","ไทย","th-TH"],["sv","Svenska","sv-SE"],
    ["da","Dansk","da-DK"],["fi","Suomi","fi-FI"],["el","Ελληνικά","el-GR"],["he","עברית","he-IL"],
    ["fa","فارسی","fa-IR"],["ur","اردو","ur-PK"],["bn","বাংলা","bn-BD"],["sw","Kiswahili","sw-KE"],
    ["ro","Română","ro-RO"],["cs","Čeština","cs-CZ"],["hu","Magyar","hu-HU"],["ms","Bahasa Melayu","ms-MY"]
  ];
  const localeMap = Object.fromEntries(fallbackLanguages.map(([code,,locale]) => [code,locale]));
  const messages = {
    ar: {
      browserProcessing:"معالجة من المتصفح",settings:"إعدادات الترجمة",eyebrow:"ترجمة صوتية ونصية",
      headline:'تحدث بلغتك.<br><span>ودع Tradu يتولى الباقي.</span>',
      subheadline:"اكتب أو تحدث، ترجم بين اللغات، ثم استمع إلى النتيجة بصوت واضح.",
      from:"من",to:"إلى",sourceText:"النص الأصلي",sourcePlaceholder:"اكتب النص هنا أو استخدم الميكروفون…",
      translation:"الترجمة",translationPlaceholder:"ستظهر الترجمة هنا",clear:"مسح",speak:"تحدث",copy:"نسخ",listen:"استمع",
      ready:"جاهز للترجمة",translate:"ترجم الآن",privacyCaption:"لا نحتفظ بنصوصك على خوادم Tradu.",
      featureVoice:"إدخال صوتي",featureVoiceDesc:"تحدث مباشرة عبر ميكروفون جهازك.",
      featureTranslate:"ترجمة فورية",featureTranslateDesc:"ترجم النصوص إلى اللغة التي تختارها.",
      featureSpeech:"نطق الترجمة",featureSpeechDesc:"استمع إلى النص المترجم بصوت الجهاز.",
      footerNote:"تعمل ميزات الصوت وفق دعم المتصفح والجهاز.",preferences:"التفضيلات",
      providerDescription:"يمكن استخدام واجهة Translator المدمجة في بعض المتصفحات، أو ربط خادم LibreTranslate متوافق.",
      endpoint:"عنوان خدمة الترجمة (LibreTranslate)",apiKey:"مفتاح API (اختياري)",
      keyNote:"لا يتم حفظ مفتاح API في المتصفح. استخدم خدمة تثق بها وتحقق من سياسة الخصوصية الخاصة بها.",
      save:"حفظ الإعدادات",test:"اختبار الاتصال",listening:"جارٍ الاستماع…",processing:"جارٍ التعرف على الكلام…",
      translating:"جارٍ الترجمة…",done:"اكتملت الترجمة",error:"تعذرت الترجمة",noSpeech:"لم يتم التعرف على كلام.",
      micUnsupported:"التعرف الصوتي غير مدعوم في هذا المتصفح. جرّب Chrome أو Edge.",
      micDenied:"لم يُسمح باستخدام الميكروفون. تحقق من أذونات الموقع.",empty:"أدخل نصاً أولاً.",
      sameLanguage:"اختر لغتين مختلفتين.",copied:"تم نسخ الترجمة.",copyFailed:"تعذر النسخ.",
      voiceUnavailable:"لا يوجد صوت مناسب لهذه اللغة على جهازك.",speechUnavailable:"النطق غير مدعوم في هذا المتصفح.",
      endpointMissing:"أدخل عنوان خدمة الترجمة في الإعدادات أولاً.",connectionOk:"تم الاتصال بالخدمة.",
      connectionFailed:"تعذر الاتصال. تحقق من العنوان وCORS ومفتاح API.",
      saved:"تم حفظ الإعدادات.",source:"المصدر",target:"الهدف",networkError:"حدث خطأ في الاتصال بخدمة الترجمة.",
      tooLong:"النص أطول من الحد المسموح (5000 حرف)."
    },
    en: {
      browserProcessing:"Browser-based processing",settings:"Translation settings",eyebrow:"VOICE & TEXT TRANSLATION",
      headline:'Speak your language.<br><span>Let Tradu handle the rest.</span>',
      subheadline:"Type or speak, translate between languages, then listen to the result.",
      from:"From",to:"To",sourceText:"Original text",sourcePlaceholder:"Type here or use your microphone…",
      translation:"Translation",translationPlaceholder:"Your translation will appear here",clear:"Clear",speak:"Speak",copy:"Copy",listen:"Listen",
      ready:"Ready to translate",translate:"Translate now",privacyCaption:"Tradu does not store your text on its servers.",
      featureVoice:"Voice input",featureVoiceDesc:"Speak directly through your device microphone.",
      featureTranslate:"Instant translation",featureTranslateDesc:"Translate text into your selected language.",
      featureSpeech:"Speech playback",featureSpeechDesc:"Listen to translated text using your device voice.",
      footerNote:"Speech features depend on browser and device support.",preferences:"PREFERENCES",
      providerDescription:"Use the built-in Translator API where available, or connect a compatible LibreTranslate server.",
      endpoint:"Translation service URL (LibreTranslate)",apiKey:"API key (optional)",
      keyNote:"Your API key is not saved in the browser. Use a provider you trust and review its privacy policy.",
      save:"Save settings",test:"Test connection",listening:"Listening…",processing:"Recognizing speech…",
      translating:"Translating…",done:"Translation complete",error:"Translation failed",noSpeech:"No speech was recognized.",
      micUnsupported:"Speech recognition is not supported in this browser. Try Chrome or Edge.",
      micDenied:"Microphone permission was denied. Check this site's permissions.",empty:"Enter some text first.",
      sameLanguage:"Choose two different languages.",copied:"Translation copied.",copyFailed:"Could not copy.",
      voiceUnavailable:"No suitable voice is available for this language on your device.",speechUnavailable:"Speech synthesis is not supported in this browser.",
      endpointMissing:"Add a translation service URL in Settings first.",connectionOk:"The service connection succeeded.",
      connectionFailed:"Could not connect. Check the URL, CORS, and API key.",
      saved:"Settings saved.",source:"Source",target:"Target",networkError:"The translation service request failed.",
      tooLong:"Text exceeds the 5,000-character limit."
    }
  };

  const state = { language:"ar", languages:fallbackLanguages, recognition:null, listening:false, busy:false, result:"", apiKey:"", voices:[] };
  const t = (key) => messages[state.language][key] || messages.en[key] || key;
  const endpointInput = $("translationEndpoint");
  const apiKeyInput = $("translationApiKey");

  function toast(message) {
    const node=$("toast"); node.textContent=message; node.classList.add("show");
    clearTimeout(toast.timer); toast.timer=setTimeout(()=>node.classList.remove("show"),3200);
  }
  function setStatus(message, isError=false) {
    $("resultState").textContent=message;
    $("resultState").style.color=isError?"var(--danger)":"";
  }
  function getLanguage(code) { return state.languages.find(item=>item.code===code) || fallbackLanguages.find(item=>item[0]===code); }
  function localeFor(code) { return localeMap[code] || code; }
  function renderLanguageOptions() {
    const previousSource=$("sourceLanguage").value || "ar";
    const previousTarget=$("targetLanguage").value || "en";
    for (const select of [$("sourceLanguage"),$("targetLanguage")]) {
      select.replaceChildren();
      state.languages.forEach(([code,label])=>{
        const option=document.createElement("option"); option.value=code; option.textContent=label; select.append(option);
      });
    }
    const sourceFallback=state.languages.some(x=>x[0]==="ar")?"ar":state.languages[0]?.[0];
    const targetFallback=state.languages.some(x=>x[0]==="en")?"en":state.languages[Math.min(1,state.languages.length-1)]?.[0];
    $("sourceLanguage").value=state.languages.some(x=>x[0]===previousSource)?previousSource:(sourceFallback || "");
    $("targetLanguage").value=state.languages.some(x=>x[0]===previousTarget)?previousTarget:(targetFallback || sourceFallback || "");
    updateLanguageHints();
  }
  function updateLanguageHints() {
    $("sourceLanguageHint").textContent=getLanguage($("sourceLanguage").value)?.[1] || "";
    $("targetLanguageHint").textContent=getLanguage($("targetLanguage").value)?.[1] || "";
  }
  function updateCopyState() {
    const hasResult=Boolean(state.result.trim());
    $("copyTranslation").disabled=!hasResult; $("listenButton").disabled=!hasResult;
  }
  function updateCount() { $("charCount").textContent=$("sourceText").value.length+" / 5000"; }
  function setBusy(busy) {
    state.busy=busy; $("translateButton").disabled=busy;
    $("translateButton").querySelector("[data-i18n]").textContent=busy?t("translating"):t("translate");
  }

  async function loadRemoteLanguages() {
    const endpoint=localStorage.getItem("tradu.endpoint") || "";
    if (!endpoint) return;
    try {
      const url=new URL(endpoint);
      url.pathname=url.pathname.replace(/\/$/,"").replace(/\/translate$/,"")+"/languages";
      const response=await fetch(url,{headers:{"Accept":"application/json"}});
      if (!response.ok) return;
      const rows=await response.json();
      if (!Array.isArray(rows)) return;
      const supported=rows.filter(row=>row&&typeof row.code==="string"&&typeof row.name==="string")
        .map(row=>[row.code,row.name]);
      if (supported.length>1) {
        const merged=new Map(supported.map(item=>[item[0],item]));
        state.languages=[...merged.values()].sort((a,b)=>a[1].localeCompare(b[1]));
        renderLanguageOptions();
      }
    } catch { /* Keep the built-in language fallback list. */ }
  }

  async function translateWithLibre(text, source, target) {
    const endpoint=localStorage.getItem("tradu.endpoint") || "";
    if (!endpoint) throw new Error(t("endpointMissing"));
    const url=new URL(endpoint);
    if (url.protocol!=="https:" && url.hostname!=="localhost" && url.hostname!=="127.0.0.1") {
      throw new Error("HTTPS is required for the translation endpoint.");
    }
    const payload={q:text,source,target,format:"text"};
    if (state.apiKey) payload.api_key=state.apiKey;
    const response=await fetch(url,{method:"POST",headers:{"Content-Type":"application/json","Accept":"application/json"},body:JSON.stringify(payload)});
    if (!response.ok) throw new Error(t("networkError")+" ("+response.status+")");
    const data=await response.json();
    if (typeof data.translatedText!=="string") throw new Error(t("networkError"));
    return data.translatedText;
  }

  async function translateText() {
    const text=$("sourceText").value.trim();
    const source=$("sourceLanguage").value, target=$("targetLanguage").value;
    if (!text) { toast(t("empty")); $("sourceText").focus(); return; }
    if (text.length>5000) { toast(t("tooLong")); return; }
    if (source===target) { toast(t("sameLanguage")); return; }
    if (state.busy) return;
    setBusy(true); setStatus(t("translating"));
    try {
      let result;
      if ("Translator" in window && typeof window.Translator.create==="function") {
        try {
          const availability=await window.Translator.availability({sourceLanguage:source,targetLanguage:target});
          if (availability!=="unavailable") {
            const translator=await window.Translator.create({sourceLanguage:source,targetLanguage:target});
            try { result=await translator.translate(text); } finally { translator.destroy?.(); }
          }
        } catch { result=undefined; }
      }
      if (typeof result!=="string" || !result) result=await translateWithLibre(text,source,target);
      state.result=result; $("translatedText").textContent=result; setStatus(t("done")); updateCopyState();
    } catch (error) {
      setStatus(error.message || t("error"),true);
    } finally { setBusy(false); }
  }

  function stopRecognition() {
    try { state.recognition?.stop(); } catch {}
    state.listening=false; $("microphoneButton").classList.remove("is-listening"); $("micLabel").textContent=t("speak");
  }
  function startRecognition() {
    const Recognition=window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!Recognition) { toast(t("micUnsupported")); return; }
    if (state.listening) { stopRecognition(); return; }
    const recognition=new Recognition(); state.recognition=recognition;
    recognition.lang=localeFor($("sourceLanguage").value); recognition.interimResults=true; recognition.continuous=false; recognition.maxAlternatives=1;
    recognition.onstart=()=>{state.listening=true;$("microphoneButton").classList.add("is-listening");$("micLabel").textContent=t("listening");setStatus(t("listening"));};
    recognition.onresult=(event)=>{
      let finalText="", interim="";
      for(let i=event.resultIndex;i<event.results.length;i++){
        const part=event.results[i][0].transcript;
        if(event.results[i].isFinal) finalText+=part; else interim+=part;
      }
      if(finalText) $("sourceText").value=($("sourceText").value+" "+finalText).trim();
      else if(interim) $("sourceText").placeholder=interim;
      updateCount();
    };
    recognition.onerror=(event)=>{
      stopRecognition();
      if(event.error==="not-allowed"||event.error==="service-not-allowed") toast(t("micDenied"));
      else if(event.error!=="no-speech"&&event.error!=="aborted") toast("Speech recognition: "+event.error);
    };
    recognition.onend=()=>{stopRecognition();$("sourceText").placeholder=t("sourcePlaceholder");if($("sourceText").value.trim()) setStatus(t("ready"));};
    try { recognition.start(); } catch { stopRecognition(); toast(t("micUnsupported")); }
  }

  function speakResult() {
    if (!("speechSynthesis" in window)) { toast(t("speechUnavailable")); return; }
    const text=state.result.trim(); if(!text)return;
    window.speechSynthesis.cancel();
    const utterance=new SpeechSynthesisUtterance(text);
    utterance.lang=localeFor($("targetLanguage").value);
    const prefix=utterance.lang.toLowerCase().split("-")[0];
    const voice=state.voices.find(item=>item.lang.toLowerCase()===utterance.lang.toLowerCase()) ||
      state.voices.find(item=>item.lang.toLowerCase().startsWith(prefix));
    if(voice) utterance.voice=voice;
    utterance.onerror=()=>toast(t("voiceUnavailable"));
    window.speechSynthesis.speak(utterance);
  }

  async function copyResult() {
    if(!state.result)return;
    try { await navigator.clipboard.writeText(state.result); toast(t("copied")); }
    catch { toast(t("copyFailed")); }
  }
  function swapLanguages() {
    const source=$("sourceLanguage"),target=$("targetLanguage"),old=source.value;
    source.value=target.value;target.value=old;
    const translated=state.result;
    if(translated){$("sourceText").value=translated;state.result="";$("translatedText").textContent=t("translationPlaceholder");updateCopyState();}
    updateLanguageHints();
  }
  function setLanguage(language) {
    state.language=language;document.documentElement.lang=language;document.documentElement.dir=language==="ar"?"rtl":"ltr";
    document.querySelectorAll("[data-i18n]").forEach(node=>{
      const key=node.dataset.i18n, value=t(key);
      if(key==="headline") node.innerHTML=value; else node.textContent=value;
    });
    document.querySelectorAll("[data-i18n-placeholder]").forEach(node=>node.placeholder=t(node.dataset.i18nPlaceholder));
    $("languageToggle").textContent=language==="ar"?"EN":"ع";
    $("micLabel").textContent=state.listening?t("listening"):t("speak");
    $("translatedText").textContent=state.result || t("translationPlaceholder");
    $("settingsTitle").textContent=t("settings");$("year").textContent=new Date().getFullYear();
    updateLanguageHints();updateCount();setStatus(t("ready"));updateCopyState();
  }
  async function testEndpoint() {
    const endpoint=endpointInput.value.trim();
    if(!endpoint){$("settingsStatus").textContent=t("endpointMissing");return;}
    try {
      const url=new URL(endpoint);
      url.pathname=url.pathname.replace(/\/$/,"").replace(/\/translate$/,"")+"/languages";
      const response=await fetch(url,{headers:{"Accept":"application/json"}});
      if(!response.ok)throw new Error("HTTP "+response.status);
      const data=await response.json();if(!Array.isArray(data))throw new Error("Invalid response");
      $("settingsStatus").textContent=t("connectionOk");
    } catch(error) {$("settingsStatus").textContent=t("connectionFailed")+" "+(error.message||"");}
  }

  $("translateButton").addEventListener("click",translateText);
  $("microphoneButton").addEventListener("click",startRecognition);
  $("listenButton").addEventListener("click",speakResult);
  $("copyTranslation").addEventListener("click",copyResult);
  $("swapLanguages").addEventListener("click",swapLanguages);
  $("sourceLanguage").addEventListener("change",updateLanguageHints);
  $("targetLanguage").addEventListener("change",()=>{updateLanguageHints();});
  $("sourceText").addEventListener("input",updateCount);
  $("clearSource").addEventListener("click",()=>{$("sourceText").value="";updateCount();$("sourceText").focus();});
  $("languageToggle").addEventListener("click",()=>setLanguage(state.language==="ar"?"en":"ar"));
  $("settingsButton").addEventListener("click",()=>{$("settingsStatus").textContent="";endpointInput.value=localStorage.getItem("tradu.endpoint")||"";$("settingsDialog").showModal();});
  $("saveSettings").addEventListener("click",()=>{
    const endpoint=endpointInput.value.trim();
    if(endpoint){try{const url=new URL(endpoint);if(url.protocol!=="https:")throw new Error();localStorage.setItem("tradu.endpoint",endpoint);}catch{$("settingsStatus").textContent=t("connectionFailed");return;}}
    else localStorage.removeItem("tradu.endpoint");
    state.apiKey=apiKeyInput.value.trim();$("settingsStatus").textContent=t("saved");loadRemoteLanguages();
  });
  $("testConnection").addEventListener("click",testEndpoint);
  $("settingsDialog").addEventListener("click",event=>{if(event.target===$("settingsDialog"))$("settingsDialog").close();});
  window.addEventListener("beforeunload",()=>{stopRecognition();window.speechSynthesis?.cancel();});

  if("speechSynthesis" in window){state.voices=window.speechSynthesis.getVoices();window.speechSynthesis.onvoiceschanged=()=>{state.voices=window.speechSynthesis.getVoices();};}
  renderLanguageOptions();setLanguage("ar");loadRemoteLanguages();
})();
