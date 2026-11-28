/* ============ YAHAN APNI DETAILS BADLEIN ============
   Saara text yahin se aata hai. Hindi (Devanagari) mukhya bhasha hai.
   Badlav ke baad "npm run dev" / "npm run build" dobara chalayein. */
export const WEDDING = {
  bride:"Somya", groom:"Aman",               // English naam (monogram, calendar)
  brideHi:"सौम्या", groomHi:"अमन",           // Hindi naam (page par dikhte hain)

  /* Shaadi ka din: 27 January 2027, Budhvaar */
  dateHi:{d:"27", m:"जनवरी 2027", w:"बुधवार"},
  countdownTo:"2027-01-27T20:00:00+05:30",   // vivah ka samay

  /* Intro video (public/ folder mein file daalein). Bina sound ke chalega, music "निमंत्रण खोलें" ke baad shuru hota hai.
     video: landscape (1920x1080), videoMobile: vertical (1080x1920). Khali "" = sirf haveli ke darwaze.
     loop:false = video ek baar chale, phir darwaze. loop:true = video chalta rahe, card showAfter second baad aaye. */
  intro:{video:"", videoMobile:"", loop:false, showAfter:3},   // e.g. video:"/intro.mp4", videoMobile:"/intro-mobile.mp4"

  /* Page ka title aur search/WhatsApp preview ka vivaran */
  meta:{
    title:"सौम्या संग अमन | शुभ विवाह",
    description:"सौम्या और अमन के शुभ विवाह का निमंत्रण: 26 और 27 जनवरी 2027, ओराना होटल एंड कन्वेंशन, वैशाली (गाज़ियाबाद)"
  },

  /* Page ki mukhya panktiyan */
  text:{
    lead:"दो दिलों का मिलन, दो परिवारों का संगम। सात फेरों के इस पावन बंधन में आपका आशीर्वाद ही हमारा सबसे सुंदर उपहार होगा।",
    letterTitle:"शहनाई की मधुर धुन पर सजेगा एक नया संसार",
    letterBody:"ईश्वर की असीम कृपा और बड़ों के आशीर्वाद से हमारे बच्चों का शुभ विवाह बुधवार, 27 जनवरी 2027 को होना निश्चित हुआ है। इस मंगल बेला पर आप सपरिवार पधारकर नव-दंपती को अपना स्नेह और आशीर्वाद प्रदान करें। आपकी उपस्थिति से ही यह उत्सव पूर्ण होगा।",
    coupleTitle:"एक-दूजे के लिए",
    schedKick:"दो दिन, तीन रस्में",
    schedTitle:"उत्सव के रंग",
    schedBody:"हर रस्म की अपनी कहानी, अपना रंग। समय और पहनावा देखकर तैयार रहिए, ताकि कोई पल छूट न जाए।",
    venueWelcome:"सभी रस्में ओराना होटल में ही होंगी। आपका हार्दिक स्वागत है।",
    contactBody:"किसी भी जानकारी के लिए बेझिझक परिवार से संपर्क करें।",
    blessing:"आपका आशीर्वाद ही हमारा सबसे अनमोल उपहार है।",
    await:"आपके आगमन की प्रतीक्षा में"
  },

  /* Saari rasmein isi venue par */
  venue:{
    name:"ओराना होटल एंड कन्वेंशन", nameEn:"Orana Hotel and Convention",
    addr:"सेक्टर 4, वैशाली, गाज़ियाबाद, उत्तर प्रदेश", addrEn:"Sector 4, Vaishali, Ghaziabad, Uttar Pradesh",
    city:"वैशाली, गाज़ियाबाद",
    map:"https://www.google.com/maps/place/Orana+Hotel+and+Convention,+Vaishali+%7C+Hotel+and+Banquet/@28.6500694,77.3388344,17z/data=!3m1!4b1!4m9!3m8!1s0x390cfb83e4f8efed:0xaa862e5d9cbe6de4!5m2!4m1!1i2!8m2!3d28.6500694!4d77.3414093!16s%2Fg%2F11t5y4ld8q"
  },
  /* Mehmanon ke thehrne ka hotel (26 aur 27 January) */
  hotel:{
    name:"होटल द एम्पोरियो ग्रैंड",
    addr:"हर्षवर्धन मार्ग, सेक्टर 4, वैशाली",
    map:"https://www.google.com/maps/search/?api=1&query=Hotel+The+Emporio+Grand+Vaishali+Ghaziabad"
  },
  /* names = mata-pita, text = santaan, grand = dada-dadi (स्व. = स्वर्गीय) */
  families:{
    bride:{
      names:"श्रीमती पूनम सिंघल एवं श्री अनुज कुमार सिंघल",
      text:"की सुपुत्री आयुष्मती सौम्या",
      grand:"स्व. श्रीमती ज्ञानवती सिंघल एवं स्व. श्री राम गोपाल सिंघल की पौत्री"
    },
    groom:{
      names:"स्व. श्रीमती पुष्पा वर्मा एवं श्री विनोद कुमार वर्मा",
      text:"के सुपुत्र चिरंजीव अमन",
      grand:"स्व. श्रीमती विमला देवी एवं स्व. श्री तुलसी राम के पौत्र"
    }
  },
  familySign:"सिंघल एवं वर्मा परिवार",

  /* Har rasam: name = Hindi naam (bada), en = English naam (chhota), tag = ek pankti, ras = rasam ka varnan.
     day = "26 Jan" (calendar ke liye), dayHi = vaar, time = "7:00 PM" format.
     part (optional) = samay ke neeche ka shabd, jaise "शाम से" (warna subah/dopahar/shaam/raat apne aap). */
  events:[
    {key:"mehendi-sangeet", name:"मेहंदी एवं संगीत", en:"Mehendi & Sangeet", tag:"हथेलियों पर मेहंदी, होंठों पर गीत", day:"26 Jan", dayHi:"मंगलवार", time:"6:00 PM", part:"शाम से",
      where:"एनिग्मा हॉल (Enigma Hall), तीसरी मंज़िल", colors:["#2E7D4F","#C2185B","#F5A00F"], dress:"हरा, गुलाबी या पेस्टल; लहंगा या इंडो-वेस्टर्न, नाचने में आरामदायक",
      ras:"दुल्हन के हाथों पर मेहंदी के बेल-बूटे रचेंगे, और उनमें कहीं छिपा होगा साजन का नाम। फिर सजेगी सुरों की महफ़िल: दोनों परिवारों के नृत्य, गीत और ढोल की थाप पर देर रात तक जश्न।"},
    {key:"haldi", name:"हल्दी", en:"Haldi", tag:"हल्दी का रंग, अपनों का संग", day:"27 Jan", dayHi:"बुधवार", time:"10:00 AM", part:"सुबह से",
      where:"टॉप फ़्लोर, पूलसाइड (Poolside)", colors:["#F5C518","#FFFFFF"], dress:"पीला या सफ़ेद, जिस पर हल्दी लग जाए तो ग़म न हो",
      ras:"चंदन और हल्दी के उबटन से दूल्हा-दुल्हन के रूप में निखार आता है। घर का हर सदस्य प्यार से हल्दी लगाता है, और मेहमान भी इस रंग से बच नहीं पाते। हल्दी के बाद सबके लिए दोपहर का भोजन रहेगा।"},
    {key:"vivah", name:"शुभ विवाह", en:"Wedding", tag:"सात फेरे, सात वचन, सात जन्मों का साथ", day:"27 Jan", dayHi:"बुधवार", time:"8:00 PM", part:"रात से",
      where:"एमराल्ड हॉल (Emerald Hall), तीसरी मंज़िल", colors:["#B3122B","#D4A017","#F5A00F"], dress:"पारंपरिक: साड़ी, लहंगा, शेरवानी या कुर्ता; बारातियों के लिए साफ़ा",
      ras:"ढोल की थाप पर झूमती बारात और द्वार पर मिलनी, फिर वरमाला की मधुर घड़ी। अग्नि को साक्षी मानकर सात फेरे और सात वचन, और एक नए जीवन का शुभारंभ। विवाह के साथ प्रीतिभोज भी रहेगा।"}
  ],
  contacts:[{name:"रोहित", rel:"दुल्हन के भाई", tel:"+91 98XXX XXXXX"},{name:"मीरा", rel:"दूल्हे की बहन", tel:"+91 97XXX XXXXX"}],
  stay:"26 और 27 जनवरी को सभी मेहमानों के ठहरने की व्यवस्था होटल द एम्पोरियो ग्रैंड (हर्षवर्धन मार्ग, सेक्टर 4, वैशाली) में की गई है, जो वेन्यू से बस कुछ क़दम की दूरी पर है। कमरे की जानकारी के लिए नीचे दिए नंबरों पर संपर्क करें।",
  parking:"वेन्यू पर मेहमानों के लिए पार्किंग की सुविधा उपलब्ध है।",
  travel:"वैशाली मेट्रो स्टेशन (ब्लू लाइन) से पैदल लगभग 5 मिनट। आनंद विहार रेलवे स्टेशन से लगभग 15 मिनट, और नई दिल्ली रेलवे स्टेशन या दिल्ली एयरपोर्ट से सड़क मार्ग द्वारा लगभग 1 घंटा (ट्रैफ़िक के अनुसार)।",
  weather:"जनवरी में दिल्ली-एनसीआर की सुबह और शामें काफ़ी ठंडी रहती हैं (लगभग 5 से 10°C), और कोहरा भी रहता है। गरम शॉल या जैकेट साथ रखें, और सफ़र के लिए थोड़ा अतिरिक्त समय लेकर चलें।"
};

/* Hero arch: Ganesh ji ki tasveer. "Shri Mangalmurti", Ravi Varma Press (c. 1910), public domain, Wikimedia Commons.
   Khali "" chhodne par Om emblem dikhega. */
WEDDING.photo = "/ganesh-ji.webp";

/* Jodi: photo ka path daalein (e.g. "/somya.jpg"), khali = monogram frame */
WEDDING.people={
  bride:{role:"दुल्हन", photo:"", line:"किताबों में खोई रहने वाली, चाय की चुस्कियों और पुराने गीतों की दीवानी, जिसकी मुस्कान से पूरा घर रोशन रहता है।"},
  groom:{role:"दूल्हा", photo:"", line:"क्रिकेट का शौक़, कैमरे की नज़र और माँ के हाथ के परांठों का क़ायल। काम में संजीदा, पर दिल से उतना ही सरल।"}
};
