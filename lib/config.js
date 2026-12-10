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

  /* Background gaane: mp3 files public/ folder mein daalein aur naam yahan likhein.
     intro = darwaze par (pehle tap par shuru), main = darwaze khulne ke baad.
     start = gaana kitne second se shuru ho. main.file khali "" = sirf Ganesh vandana chalti rahegi.
     holdAfterOpen = darwaze khulne ke kitne second baad badle, crossfade = kitne second mein dheere badle. */
  music:{
    intro:{file:"/audio/ganesh-vandana.mp3", start:0},   // file pehle se 60s se kati hui (chhoti file)
    main:{file:"/audio/main.mp3", start:0},         // Tujh Mein Rab Dikhta Hai (instrumental)
    holdAfterOpen:8, crossfade:6
  },

  /* Page ka title aur search/WhatsApp preview ka vivaran */
  meta:{
    title:"सौम्या संग अमन | शुभ विवाह",
    description:"सौम्या और अमन के शुभ विवाह का निमंत्रण: 26 और 27 जनवरी 2027, Orana Hotel and Convention, वैशाली (गाज़ियाबाद)"
  },

  /* Page ki mukhya panktiyan */
  text:{
    lead:"दो दिलों का मिलन, दो परिवारों का संगम। सात फेरों के इस पावन बंधन में आपका आशीर्वाद ही हमारा सबसे सुंदर उपहार होगा।",
    letterTitle:"शहनाई की मधुर धुन पर सजेगा एक नया संसार",
    letterBody:"ईश्वर की कृपा और बड़ों के आशीर्वाद से हमारी लाडली सौम्या, चिरंजीव अमन की जीवनसंगिनी बनने जा रही है। आप सपरिवार पधारकर नव-दंपती को अपना आशीर्वाद दें।",
    coupleTitle:"एक-दूजे के लिए",
    schedKick:"दो दिन, तीन रस्में",
    schedTitle:"उत्सव के रंग",
    schedBody:"हर रस्म की अपनी कहानी, अपना रंग। समय और पहनावा देखकर तैयार रहिए, ताकि कोई पल छूट न जाए।",
    venueWelcome:"सभी रस्में Orana Hotel and Convention में ही होंगी। आपका हार्दिक स्वागत है।",
    rsvpTitle:"कृपया अपने आगमन की सूचना दें (RSVP)",
    contactBody:"आगमन की पुष्टि और किसी भी जानकारी के लिए संपर्क करें।",
    blessing:"आपका आशीर्वाद ही हमारा सबसे अनमोल उपहार है।",
    await:"आपके आगमन की प्रतीक्षा में"
  },

  /* Saari rasmein isi venue par */
  venue:{
    name:"Orana Hotel and Convention", nameEn:"Orana Hotel and Convention",
    short:"Orana Hotel and Convention",   // har rasam ke "स्थान" mein dikhta hai
    addr:"सेक्टर 4, वैशाली, गाज़ियाबाद, उत्तर प्रदेश", addrEn:"Sector 4, Vaishali, Ghaziabad, Uttar Pradesh",
    city:"वैशाली, गाज़ियाबाद",
    map:"https://www.google.com/maps/place/Orana+Hotel+and+Convention,+Vaishali+%7C+Hotel+and+Banquet/@28.6500694,77.3388344,17z/data=!3m1!4b1!4m9!3m8!1s0x390cfb83e4f8efed:0xaa862e5d9cbe6de4!5m2!4m1!1i2!8m2!3d28.6500694!4d77.3414093!16s%2Fg%2F11t5y4ld8q",
    embed:"https://maps.google.com/maps?q=Orana+Hotel+and+Convention,+Vaishali,+Ghaziabad&ll=28.6500694,77.3414093&z=16&output=embed"   // chhota naksha
  },
  /* Mehmanon ke thehrne ka hotel (26 aur 27 January) */
  hotel:{
    name:"Hotel The Emporio Grand",
    addr:"हर्षवर्धन मार्ग, सेक्टर 4, वैशाली",
    map:"https://www.google.com/maps/place/Hotel+The+Emporio+Grand/@28.6504783,77.3426647,17z/data=!3m1!4b1!4m8!3m7!1s0x390ce5349e504381:0xc1454c6f506b08d5!5m2!4m1!1i2!8m2!3d28.6504783!4d77.3426647!16s%2Fg%2F11vzgjkyck",
    embed:"https://maps.google.com/maps?q=Hotel+The+Emporio+Grand,+Vaishali,+Ghaziabad&ll=28.6504783,77.3426647&z=17&output=embed"
  },
  /* Card: hon + child = bada naam, line = ek sundar pankti, names = mata-pita (text = unke upar ka label),
     grand = dada-dadi (grandText = label). स्व. = स्वर्गीय */
  families:{
    bride:{
      names:"श्रीमती पूनम सिंघल एवं श्री अनुज कुमार सिंघल",
      text:"सुपुत्री", hon:"आयुष्मती", child:"सौम्या",
      line:"माँ-पापा की परी, घर-आँगन की रौनक",
      grandText:"सुपौत्री", grand:"स्व. श्रीमती ज्ञानवती सिंघल एवं स्व. श्री राम गोपाल सिंघल"
    },
    groom:{
      names:"स्व. श्रीमती पुष्पा वर्मा एवं श्री विनोद कुमार वर्मा",
      text:"सुपुत्र", hon:"चिरंजीव", child:"अमन",
      line:"परिवार का गौरव, सबका दुलारा",
      grandText:"सुपौत्र", grand:"स्व. श्रीमती विमला देवी एवं स्व. श्री तुलसी राम"
    }
  },
  familySign:"समस्त सिंघल परिवार",

  /* Sapreem shubhkamnaon sahit (best compliments) */
  compliments:{
    title:"सप्रेम शुभकामनाओं सहित",
    names:"श्री प्रदीप सिंघल, श्री संदीप सिंघल, श्री मृदुल सिंघल एवं समस्त अग्रवाल परिवार",   // " एवं " ke pehle line tootegi
    brothersTitle:"स्वागतातुर भाई",
    brothers:"अक्षत, मुदित, अनमोल, अमृत, माधव एवं शुभम"
  },

  /* Har rasam: name = Hindi naam (bada), en = English naam (chhota), tag = ek pankti, ras = rasam ka varnan.
     day = "26 Jan" (calendar ke liye), dayHi = vaar, time = "7:00 PM" format.
     dress = ek line, ya [["पुरुष","..."],["महिलाएँ","..."]] alag-alag line.
     part (optional) = samay ke neeche ka shabd, jaise "शाम से" (warna subah/dopahar/shaam/raat apne aap). */
  events:[
    {key:"sagai-sangeet", name:"सगाई एवं संगीत", en:"Sagai & Sangeet", tag:"अंगूठी की रस्म, सुरों की शाम", day:"26 Jan", dayHi:"मंगलवार", time:"5:30 PM", part:"शाम से",
      where:"Enigma Hall, 3rd Floor",
      ras:"अंगूठियों के साथ रिश्ते पर पहली मोहर, फिर गीत, नृत्य और ढोल की थाप पर जश्न।"},
    {key:"haldi", name:"हल्दी", en:"Haldi", tag:"हल्दी का रंग, अपनों का संग", day:"27 Jan", dayHi:"बुधवार", time:"9:00 AM", part:"सुबह से",
      where:"Top Floor, Poolside", colors:["#F5C518","#C21E3A"],
      dress:[["पुरुष","पीला कुर्ता-पायजामा, बांधनी दुपट्टे के साथ"],["महिलाएँ","किसी भी रंग का बांधनी प्रिंट एथनिक परिधान"]],
      ras:"अपनों के हाथों से लगी हल्दी, और खिलखिलाहट से भरी सुबह। रस्म के बाद दोपहर का भोजन।"},
    {key:"vivah", name:"शुभ विवाह", en:"Wedding", tag:"सात फेरे, सात जन्मों का साथ", day:"27 Jan", dayHi:"बुधवार", time:"8:00 PM", part:"रात से",
      where:"Emerald Hall, 3rd Floor",
      ras:"झूमती बारात, वरमाला की मधुर घड़ी, और अग्नि के साक्षी सात फेरे। साथ में प्रीतिभोज।"}
  ],
  /* RSVP / sampark: tel mein jo number likhenge wahi dikhega; tap karne par call lagegi */
  contacts:[
    {name:"श्री अनुज कुमार सिंघल", tel:"+91 88650 51306"},
    {name:"श्रीमती पूनम सिंघल", tel:"+91 94560 36755"}
  ],
  /* Har line ek bullet point banti hai */
  stay:[
    "होटल: Hotel The Emporio Grand",
    "पता: हर्षवर्धन मार्ग, सेक्टर 4, वैशाली",
    "तिथि: 26 और 27 जनवरी",
    "वेन्यू से बस कुछ क़दम की दूरी"  ],
  parking:[
    "वेन्यू पर पार्किंग उपलब्ध"
  ],
  travel:[
    "वैशाली मेट्रो (ब्लू लाइन): पैदल ~5 मिनट",
    "आनंद विहार रेलवे स्टेशन: ~15 मिनट",
    "नई दिल्ली रेलवे स्टेशन / दिल्ली एयरपोर्ट: ~1 घंटा (ट्रैफ़िक के अनुसार)"
  ]
};

/* Hero arch: Ganesh ji ki tasveer (public/ganesh.jpeg). Khali "" chhodne par Om emblem dikhega. */
WEDDING.photo = "/ganesh.jpeg";

/* Jodi: photo ka path daalein (e.g. "/somya.jpg"), khali = monogram frame */
WEDDING.people={
  bride:{role:"दुल्हन", photo:"/img/bride.webp", size:[960,1280], zoom:1.7, focus:[.58,.5],   // zoom = kitna bada, focus = [x,y] chehre ki jagah (0-1)
 line:"किताबों में खोई रहने वाली, चाय की चुस्कियों और पुराने गीतों की दीवानी, जिसकी मुस्कान से पूरा घर रोशन रहता है।"},
  groom:{role:"दूल्हा", photo:"/img/groom.webp", line:"क्रिकेट का शौक़, कैमरे की नज़र और माँ के हाथ के परांठों का क़ायल। काम में संजीदा, पर दिल से उतना ही सरल।"}
};
