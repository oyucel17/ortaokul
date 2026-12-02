  /* ===================== OKUL: ZAMAN ÇİZELGESİ VE DERS PROGRAMI =====================
     Kaynak: Şehit Yarbay Raif Necdet Hoşgör İmam Hatip Ortaokulu
     "Günlük Zaman Çizelgesi" ve aSc ders programı çıktıları (13.09.2026;
     ders programı 28.11.2026 çıktısıyla yenilendi — saatler yine ZAMAN'dan).

     GÜNCELLEME: Okul saatleri ya da program değişirse yalnızca bu dosyayı
     düzenle, sonra `bash build.sh && git push`. Başka yere dokunma. */

  var OKUL_ADI = "Şehit Yarbay Raif Necdet Hoşgör İmam Hatip Ortaokulu";
  /* aSc çıktısının başlığında "2025/2026 2.DÖNEM" yazıyordu; kopyala-yapıştırdan
     kalma eski etiketmiş, doğrusu aşağıdaki. */
  var DONEM = "2026/2027 · 1. dönem";

  /* Zil saatleri. Cuma sütunu da birebir aynı saatleri veriyor; yalnızca
     Pazartesi 8. derse kadar sürüyor. Okulun kendi tablosunda Cuma öğle
     arası "65dk", 6. ders sonrası teneffüs "5dk" yazıyor ama saatler
     60dk ve 10dk veriyor — saatler esas alındı. */
  var ZAMAN = [
    {tip:"ders", no:1, b:"08:45", s:"09:25"},
    {tip:"ara",  ad:"Teneffüs",   b:"09:25", s:"09:40"},
    {tip:"ders", no:2, b:"09:40", s:"10:20"},
    {tip:"ara",  ad:"Teneffüs",   b:"10:20", s:"10:35"},
    {tip:"ders", no:3, b:"10:35", s:"11:15"},
    {tip:"ara",  ad:"Teneffüs",   b:"11:15", s:"11:25"},
    {tip:"ders", no:4, b:"11:25", s:"12:05"},
    {tip:"ara",  ad:"Teneffüs",   b:"12:05", s:"12:15"},
    {tip:"ders", no:5, b:"12:15", s:"12:55"},
    {tip:"ara",  ad:"Öğle arası", b:"12:55", s:"13:55", uzun:true},
    {tip:"ders", no:6, b:"13:55", s:"14:35"},
    {tip:"ara",  ad:"Teneffüs",   b:"14:35", s:"14:45"},
    {tip:"ders", no:7, b:"14:45", s:"15:25"},
    {tip:"ara",  ad:"Teneffüs",   b:"15:25", s:"15:35", gun:[1]},
    {tip:"ders", no:8, b:"15:35", s:"16:15", gun:[1]}
  ];

  var GUN_ADI = {1:"Pazartesi", 2:"Salı", 3:"Çarşamba", 4:"Perşembe", 5:"Cuma"};

  /* Ders adlarını panelin ders renkleriyle eşleştirme (yalnız görsel) */
  var DERS_RENK = {
    "MATEMATİK":"mat", "FEN BİLİMLERİ":"fen", "TÜRKÇE":"tur", "SOSYAL BİLGİLER":"sos",
    "İNGİLİZCE":"ing", "DİN KÜLTÜRÜ":"din", "KURAN-I KERİM":"din",
    "TEMEL DİNİ BİLGİLER":"din", "PEYGAMBERİMİZİN HAYATI":"din", "ARAPÇA":"din"
  };

  var PROGRAM = {
    g6: { sinif:"6A", ogretmen:"Sümeyye Özdemir", gunler:{
      1:[["MATEMATİK","Sümeyye Özdemir"],["MATEMATİK","Sümeyye Özdemir"],["BEDEN EĞİTİMİ","Gonca Meriç"],
         ["PEYGAMBERİMİZİN HAYATI","Ömer Aydın"],["MÜZİK","Ebru Akbulut A."],["FEN BİLİMLERİ","Fatma Oturan"],
         ["İNGİLİZCE","Aydın Başeğmez"],["İNGİLİZCE","Aydın Başeğmez"]],
      2:[["MATEMATİK","Sümeyye Özdemir"],["MATEMATİK","Sümeyye Özdemir"],["KURAN-I KERİM","Müşerref"],
         ["SOSYAL BİLGİLER","Emine Güler"],["SOSYAL BİLGİLER","Emine Güler"],["DİN KÜLTÜRÜ","Ömer Aydın"],
         ["PEYGAMBERİMİZİN HAYATI","Ömer Aydın"]],
      3:[["TÜRKÇE","Olcay Ceylan"],["TÜRKÇE","Olcay Ceylan"],["REHBERLİK VE YÖNLENDİRME","Aylin Doğan"],
         ["FEN BİLİMLERİ","Fatma Oturan"],["MATEMATİK","Sümeyye Özdemir"],["BİLİŞİM TEKNOLOJİLERİ","Aylin Doğan"],
         ["KURAN-I KERİM","Müşerref"]],
      4:[["DİN KÜLTÜRÜ","Ömer Aydın"],["GÖRSEL SANATLAR","Yasin"],["TEMEL DİNİ BİLGİLER","Müşerref"],
         ["TÜRKÇE","Olcay Ceylan"],["TÜRKÇE","Olcay Ceylan"],["SEÇ. OYUN VE OYUN ETKİNLİKLERİ","Selma Koç"],
         ["FEN BİLİMLERİ","Fatma Oturan"]],
      5:[["TÜRKÇE","Olcay Ceylan"],["TÜRKÇE","Olcay Ceylan"],["ARAPÇA","Ömer Gelmez"],
         ["ARAPÇA","Ömer Gelmez"],["SOSYAL BİLGİLER","Emine Güler"],["İNGİLİZCE","Aydın Başeğmez"],
         ["FEN BİLİMLERİ","Fatma Oturan"]]
    }},
    g7: { sinif:"7B", ogretmen:"Mehmet Kamış", gunler:{
      1:[["MATEMATİK","Hülya Yar"],["SOSYAL BİLGİLER","Bengül Ulus"],["FEN BİLİMLERİ","Şule Yüksel Bal"],
         ["BEDEN EĞİTİMİ","Gonca Meriç"],["KURAN-I KERİM","İrfan Kuru"],["KURAN-I KERİM","İrfan Kuru"],
         ["TÜRKÇE","Gülay Çayır"],["TÜRKÇE","Gülay Çayır"]],
      2:[["SOSYAL BİLGİLER","Bengül Ulus"],["DİN KÜLTÜRÜ","Şeyma Şahin"],["FEN BİLİMLERİ","Şule Yüksel Bal"],
         ["ARAPÇA","Ömer Gelmez"],["ARAPÇA","Ömer Gelmez"],["TÜRKÇE","Gülay Çayır"],["TÜRKÇE","Gülay Çayır"]],
      3:[["PEYGAMBERİMİZİN HAYATI","İrfan Kuru"],["MÜZİK","Ebru Akbulut A."],["MATEMATİK","Hülya Yar"],
         ["SEÇ. YAPAY ZEKÂ UYGULAMALARI","Aylin Doğan"],["SOSYAL BİLGİLER","Bengül Ulus"],["MATEMATİK","Hülya Yar"],
         ["GÖRSEL SANATLAR","Yasin"]],
      4:[["FEN BİLİMLERİ","Şule Yüksel Bal"],["TEMEL DİNİ BİLGİLER","Ömer Aydın"],
         ["TEKNOLOJİ TASARIM","Selma Koç"],["TÜRKÇE","Gülay Çayır"],
         ["PEYGAMBERİMİZİN HAYATI","İrfan Kuru"],["İNGİLİZCE","Birsen Yıldız"],["İNGİLİZCE","Birsen Yıldız"]],
      5:[["REHBERLİK VE YÖNLENDİRME","Bengül Ulus"],["MATEMATİK","Hülya Yar"],["MATEMATİK","Hülya Yar"],
         ["FEN BİLİMLERİ","Şule Yüksel Bal"],["DİN KÜLTÜRÜ","Şeyma Şahin"],["İNGİLİZCE","Birsen Yıldız"],
         ["İNGİLİZCE","Birsen Yıldız"]]
    }}
  };

  /* ---------- yardımcılar ---------- */

  function dk(hhmm){ var p = String(hhmm).split(":"); return parseInt(p[0],10)*60 + parseInt(p[1],10); }
  function suAnDk(){ var d = new Date(); return d.getHours()*60 + d.getMinutes(); }
  function bugunGun(){ var g = new Date().getDay(); return (g >= 1 && g <= 5) ? g : 0; }  // 0 = hafta sonu

  function gunListesi(gun){
    return ZAMAN.filter(function(z){ return !z.gun || z.gun.indexOf(gun) !== -1; });
  }
  function dersAdi(g, gun, no){
    var p = PROGRAM[g] && PROGRAM[g].gunler[gun];
    return (p && p[no-1]) ? p[no-1] : null;
  }
  function renkOf(ad){
    var k = DERS_RENK[ad];
    return k ? "var(--s-" + k + ")" : "var(--ink-faint)";
  }

  /* ---------- "şu an" kartı ---------- */

  function renderSuAn(){
    var box = el("suAnKart");
    if(!box) return;
    var gun = bugunGun();
    if(!gun){
      box.innerHTML = '<div class="suan bos"><div class="nt">Hafta sonu</div>'
        + '<p>Bugün okul yok. Pazartesi ilk ders <b>08:45</b>\'te.</p></div>';
      return;
    }
    var simdi = suAnDk(), liste = gunListesi(gun), aktif = null, sonraki = null;
    for(var i = 0; i < liste.length; i++){
      var z = liste[i];
      if(simdi >= dk(z.b) && simdi < dk(z.s)){ aktif = z; sonraki = liste[i+1] || null; break; }
      if(simdi < dk(z.b)){ sonraki = z; break; }
    }
    var h = '<div class="suan"><div class="nt">' + esc(GUN_ADI[gun]) + ' · şu an</div>';
    if(!aktif && !sonraki){
      h += '<p><b>Okul bitti.</b> Son ders 15:25\'te sona erdi'
         + (gun === 1 ? ' (Pazartesi 8. ders varsa 16:15).' : '.') + '</p>';
    } else if(!aktif){
      h += '<p><b>Henüz başlamadı.</b> İlk ders <b>' + esc(sonraki.b) + '</b>\'te.</p>';
    } else if(aktif.tip === "ara"){
      h += '<p><b>' + esc(aktif.ad) + '</b> — ' + esc(aktif.s) + '\'e kadar'
         + (sonraki && sonraki.tip === "ders" ? '. Sonra <b>' + sonraki.no + '. ders</b>' : '') + '.</p>';
      if(sonraki && sonraki.tip === "ders"){
        var d2 = dersAdi(grade, gun, sonraki.no);
        if(d2) h += '<div class="suan-ders"><i style="background:' + renkOf(d2[0]) + '"></i>'
                  + '<span>' + esc(d2[0]) + '</span><b>' + esc(d2[1]) + '</b></div>';
      }
    } else {
      var d1 = dersAdi(grade, gun, aktif.no);
      h += '<p><b>' + aktif.no + '. ders</b> — ' + esc(aktif.b) + ' – ' + esc(aktif.s)
         + ' · <b>' + (dk(aktif.s) - simdi) + ' dk</b> kaldı</p>';
      if(d1) h += '<div class="suan-ders"><i style="background:' + renkOf(d1[0]) + '"></i>'
                + '<span>' + esc(d1[0]) + '</span><b>' + esc(d1[1]) + '</b></div>';
    }
    /* Bugünün öğle arası, o an hangi ders olursa olsun kartta yazar —
       tek bakışta görülsün diye. */
    var ogle = null;
    gunListesi(gun).forEach(function(z2){ if(z2.tip === "ara" && z2.uzun) ogle = z2; });
    if(ogle) h += '<div class="suan-ogle"><span>Öğle arası</span>'
                + '<b>' + esc(ogle.b) + ' – ' + esc(ogle.s) + '</b>'
                + '<em>' + (dk(ogle.s) - dk(ogle.b)) + ' dk</em></div>';
    h += '</div>';
    box.innerHTML = h;
  }

  /* ---------- zaman çizelgesi ---------- */

  function renderZaman(){
    var box = el("zamanTablo");
    if(!box) return;
    var gun = bugunGun(), simdi = suAnDk();
    var h = '<div class="tbl"><table><thead><tr><th>Saat</th><th>Ne</th><th>Süre</th><th>Gün</th></tr></thead><tbody>';
    ZAMAN.forEach(function(z){
      var suanMi = gun && (!z.gun || z.gun.indexOf(gun) !== -1) && simdi >= dk(z.b) && simdi < dk(z.s);
      h += '<tr' + (suanMi ? ' class="satir-simdi"' : '') + '>'
         + '<td class="mono">' + esc(z.b) + ' – ' + esc(z.s) + '</td>'
         + '<td>' + (z.tip === "ders" ? '<b>' + z.no + '. ders</b>' : esc(z.ad)) + '</td>'
         + '<td class="mono">' + (dk(z.s) - dk(z.b)) + ' dk</td>'
         + '<td>' + (z.gun ? '<span class="rozet">yalnız Pazartesi</span>' : 'her gün') + '</td></tr>';
    });
    box.innerHTML = h + '</tbody></table></div>';
  }

  /* ---------- haftalık ders programı ---------- */

  function renderProgram(){
    var box = el("programKutu");
    if(!box) return;
    var P = PROGRAM[grade];
    if(!P){ box.innerHTML = ""; return; }
    var bugun = bugunGun();
    var h = '';
    [1,2,3,4,5].forEach(function(gun){
      var dersler = P.gunler[gun] || [];
      h += '<div class="prg-gun' + (gun === bugun ? ' bugun' : '') + '">'
         + '<div class="prg-baslik">' + esc(GUN_ADI[gun])
         + (gun === bugun ? ' <span class="rozet yesil">bugün</span>' : '')
         + '<span class="prg-adet">' + dersler.length + ' ders</span></div>'
         + '<div class="prg-liste">';
      var gl = gunListesi(gun);
      dersler.forEach(function(d, i){
        var no = i + 1;
        var z = null;
        gl.forEach(function(x){ if(x.tip === "ders" && x.no === no) z = x; });
        /* Öğle arası satırı. Konumu ZAMAN'dan türetilir: uzun ara hangi
           dersin hemen öncesinde bitiyorsa oraya çizilir. Saat ya da yer
           değişirse yalnız ZAMAN güncellenir, buraya dokunulmaz. */
        if(z) gl.forEach(function(x){
          if(x.tip !== "ara" || !x.uzun || x.s !== z.b) return;
          var araSimdi = gun === bugun && suAnDk() >= dk(x.b) && suAnDk() < dk(x.s);
          h += '<div class="prg-ara' + (araSimdi ? ' simdi' : '') + '">'
             + '<span class="prg-ara-saat">' + esc(x.b) + '–' + esc(x.s) + '</span>'
             + '<span class="prg-ara-ad">' + esc(x.ad) + '</span>'
             + '<span class="prg-ara-sure">' + (dk(x.s) - dk(x.b)) + ' dk</span></div>';
        });
        var simdiMi = gun === bugun && z && suAnDk() >= dk(z.b) && suAnDk() < dk(z.s);
        h += '<div class="prg-satir' + (simdiMi ? ' simdi' : '') + '">'
           + '<span class="prg-no">' + no + '</span>'
           + '<span class="prg-saat mono">' + (z ? esc(z.b) + '–' + esc(z.s) : '') + '</span>'
           + '<i style="background:' + renkOf(d[0]) + '"></i>'
           + '<span class="prg-ders">' + esc(d[0]) + '</span>'
           + '<span class="prg-ogr">' + esc(d[1]) + '</span></div>';
      });
      h += '</div></div>';
    });
    box.innerHTML = h;
  }

  function renderOkul(){
    var P = PROGRAM[grade];
    var b = el("okulBaslik");
    if(b) b.innerHTML = esc(OKUL_ADI) + ' · <b>' + esc(P ? P.sinif : "") + '</b>'
                      + (P && P.ogretmen ? ' · Sınıf öğretmeni: ' + esc(P.ogretmen) : '')
                      + ' · ' + esc(DONEM);
    renderSuAn(); renderZaman(); renderProgram();
  }

  /* Sekme listesine ekle ve dakikada bir "şu an"ı tazele */
  TABS.push("okul");
  el("tab-okul").addEventListener("click", function(){ switchTab("okul"); });

  var _renderAll = renderAll;
  renderAll = function(){ _renderAll(); renderOkul(); };

  renderOkul();
  setInterval(function(){
    if(!el("p-okul").hidden) renderOkul();
  }, 30000);
