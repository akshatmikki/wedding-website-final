/* ============ YAHAN APNI DETAILS BADLEIN ============
   Saara text yahin se aata hai. Hindi (Devanagari) mukhya bhasha hai. */
export const WEDDING = {
  bride:"Somya", groom:"Aman",               // English naam (monogram, calendar, page title)
  brideHi:"सौम्या", groomHi:"अमन",           // Hindi naam (page par dikhte hain)
  dateHi:{d:"21", m:"फ़रवरी 2027", w:"रविवार"},
  countdownTo:"2027-02-21T18:30:00+05:30",
  /* Intro video (public/ folder mein file daalein). Bina sound ke chalega, music "निमंत्रण खोलें" ke baad shuru hota hai.
     video: landscape (1920x1080), videoMobile: vertical (1080x1920). Khali "" = sirf haveli ke darwaze.
     loop:false = video ek baar chale, phir darwaze. loop:true = video chalta rahe, card showAfter second baad aaye. */
  intro:{video:"", videoMobile:"", loop:false, showAfter:3},   // e.g. video:"/intro.mp4", videoMobile:"/intro-mobile.mp4"
  venue:{
    name:"द रोज़ पैलेस", nameEn:"The Rose Palace",
    addr:"आमेर रोड, जयपुर, राजस्थान 302002", addrEn:"Amer Road, Jaipur, Rajasthan 302002",
    city:"जयपुर",
    map:"https://www.google.com/maps/search/?api=1&query=Jaipur+Rajasthan"
  },
  families:{
    bride:{names:"श्री राजेश एवं श्रीमती सुनीता शर्मा", text:"की सुपुत्री सौम्या"},
    groom:{names:"श्री विक्रम एवं श्रीमती अनीता मल्होत्रा", text:"के सुपुत्र अमन"}
  },
  familySign:"शर्मा एवं मल्होत्रा परिवार",
  /* Har rasam: name = Hindi naam (bada), en = English naam (chhota), tag = ek line, ras = rasam ka matlab.
     day = "19 Feb" (calendar ke liye), dayHi = vaar, time = "10:00 AM" format. */
  events:[
    {key:"haldi", name:"हल्दी", en:"Haldi", tag:"पीले रंग की रौनक", day:"19 Feb", dayHi:"शुक्रवार", time:"10:00 AM",
      where:"गार्डन लॉन", colors:["#F5C518","#FFFFFF"], dress:"पीला या सफ़ेद, जिस पर हल्दी लग जाए तो ग़म न हो",
      ras:"दूल्हा-दुल्हन को हल्दी और चंदन का उबटन लगाया जाता है, ताकि शादी के दिन चेहरे पर निखार रहे। घर के सभी लोग बारी-बारी से हल्दी लगाते हैं, और मेहमान भी बचते नहीं।"},
    {key:"mehendi", name:"मेहंदी", en:"Mehendi", tag:"हथेलियों पर प्यार", day:"19 Feb", dayHi:"शुक्रवार", time:"4:00 PM",
      where:"आँगन", colors:["#2E7D4F","#F4A6B8"], dress:"हरा या हल्के पेस्टल रंग",
      ras:"दुल्हन के हाथों-पैरों पर मेहंदी रचती है, और डिज़ाइन में कहीं दूल्हे का नाम छिपा होता है। साथ में ढोलक, लोकगीत और चाट।"},
    {key:"sangeet", name:"संगीत", en:"Sangeet", tag:"नाच-गाने की शाम", day:"20 Feb", dayHi:"शनिवार", time:"7:30 PM",
      where:"ग्रैंड बॉलरूम", colors:["#C2185B","#0B7A75","#F5A00F"], dress:"इंडो-वेस्टर्न या लहंगा, नाचने में आरामदायक",
      ras:"दोनों परिवार एक मंच पर: फ़ैमिली परफ़ॉर्मेंस, ढोल और बॉलीवुड गाने। देर रात तक चलने वाली महफ़िल।"},
    {key:"baraat", name:"बारात एवं मिलनी", en:"Baraat & Milni", tag:"घोड़ी, ढोल और नाचते बाराती", day:"21 Feb", dayHi:"रविवार", time:"6:30 PM",
      where:"मुख्य द्वार", colors:["#F5A00F","#C2185B","#FFFFFF"], dress:"चटक रंग: साफ़ा, शेरवानी, लहंगा या साड़ी",
      ras:"दूल्हा घोड़ी पर, आगे ढोल और नाचते बाराती। द्वार पर मिलनी में दोनों परिवारों के बड़े एक-दूसरे को माला पहनाकर गले मिलते हैं।"},
    {key:"phere", name:"जयमाला एवं फेरे", en:"Jaimala & Phere", tag:"सात फेरे, सात वचन", day:"21 Feb", dayHi:"रविवार", time:"9:00 PM",
      where:"मंडप लॉन", colors:["#B3122B","#D4A017"], dress:"पारंपरिक: साड़ी, लहंगा, शेरवानी या कुर्ता",
      ras:"जयमाला के बाद अग्नि को साक्षी मानकर सात फेरे और सात वचन। सिंदूर और मंगलसूत्र के साथ नए जीवन की शुरुआत।"},
    {key:"reception", name:"प्रीतिभोज", en:"Reception", tag:"दावत और दुआएँ", day:"22 Feb", dayHi:"सोमवार", time:"8:00 PM",
      where:"ग्रैंड बॉलरूम", colors:["#0F3A5C","#D4A017","#C2185B"], dress:"फ़ॉर्मल या उत्सव के भारतीय परिधान",
      ras:"नव-दंपती को शुभकामनाएँ देने और साथ बैठकर भोजन करने की शाम। जोड़ी के साथ एक तस्वीर ज़रूर लीजिए।"}
  ],
  contacts:[{name:"रोहित", rel:"दुल्हन के भाई", tel:"+91 98XXX XXXXX"},{name:"मीरा", rel:"दूल्हे की बहन", tel:"+91 97XXX XXXXX"}],
  stay:"मेहमानों के लिए वेन्यू के पास होटल गुलाब विला में कमरे आरक्षित हैं। बुकिंग के लिए नीचे दिए नंबरों पर संपर्क करें।",
  parking:"वेन्यू पर निःशुल्क वैले पार्किंग उपलब्ध है।",
  travel:"जयपुर एयरपोर्ट से लगभग 40 मिनट और रेलवे स्टेशन से 25 मिनट। Ola और Uber आसानी से मिल जाती हैं।"
};

/* Hero arch: Ganesh ji ki tasveer. "Shri Mangalmurti", Ravi Varma Press (c. 1910), public domain, Wikimedia Commons.
   Khali "" chhodne par Om emblem dikhega. */
WEDDING.photo = "/ganesh-ji.webp";

/* Jodi: photo ka path daalein (e.g. "/somya.jpg"), khali = monogram frame */
WEDDING.people={
  bride:{role:"दुल्हन", photo:"", line:"किताबों और चाय की शौक़ीन, पुराने गानों की दीवानी। जयपुर की बेटी, दिल से पूरी फ़िल्मी।"},
  groom:{role:"दूल्हा", photo:"", line:"क्रिकेट और कैमरे के शौक़ीन, माँ के हाथ के परांठों के फ़ैन। काम में संजीदा, प्यार में उससे भी ज़्यादा।"}
};
