# Share images (1200x630) for every page, English and Spanish.
# Needs fonts/ with DM Sans 400/700 and Source Serif 4 600/700 TTFs (from
# @fontsource; the serif files are saved under the old fraunces-* names).
# Pages with an open-door picture (ART below) get a night card with that
# picture and need source-serif-4-latin-600-normal.ttf as well.
# Writes into public/og/ and public/og/es/. Re-run when a need or guide is added.
# To redo only some pages: python3 scripts/generate_og_images.py food hard-hours
# FONTS=/some/folder/ points it at fonts kept elsewhere.
from PIL import Image, ImageDraw, ImageFont
import textwrap, os, sys
F=os.environ.get("FONTS","fonts/")
def font(n,s): return ImageFont.truetype(F+n,s)
COL={"green":("#e3f0db","#3b6d11"),"blue":("#ddeaf7","#185fa5"),"sienna":("#f6e1d3","#8a3f17"),"rose":("#f7e2eb","#993556"),
"amber":("#f5e9d0","#854f0b"),"teal":("#d8f0e8","#0f6e56"),"indigo":("#e2e5f5","#3d4a91"),"slate":("#e3e8ec","#3c4f5e"),
"purple":("#e8e6fb","#534ab7"),"brown":("#efe6da","#7a5230"),"olive":("#e8ecd2","#56601a"),"sky":("#dcecf5","#1f5f86"),
"plum":("#f0e0ee","#7a2f6e"),"gray":("#e8e8e4","#4a4a44"),"cyan":("#d6eff2","#17646f"),"honey":("#f4e4c8","#845d25"),"rust":("#f4d8c8","#8a3a1a"),"sage":("#d8e5cf","#3a5a2a")}
def card(path, title, sub, color, lang):
    W,H=1200,630; im=Image.new("RGB",(W,H),"#f4f1ea"); d=ImageDraw.Draw(im)
    d.rectangle([0,0,W,14],fill="#c08a3e")
    bg,fg=COL[color]
    # wordmark
    # Dec 2026 logo: the open door with the Peaks roofline
    mark=Image.open(os.path.join(os.path.dirname(os.path.abspath(__file__)),"og-mark.png")).convert("RGBA")
    im.paste(mark,(64,36),mark)
    d.text((128,44),"Shepherd",font=font("fraunces-latin-500-normal.ttf",40),fill="#1a1a1a")
    w=d.textlength("Shepherd ",font=font("fraunces-latin-500-normal.ttf",40))
    d.text((128+w,44),"Flagstaff",font=font("fraunces-latin-600-normal.ttf",40),fill="#845d25")
    # color chip
    d.rounded_rectangle([72,150,72+18,150+300],radius=9,fill=fg)
    # title
    tf=font("fraunces-latin-600-normal.ttf",84); size=84
    lines=textwrap.wrap(title,22)
    if len(lines)>2: tf=font("fraunces-latin-600-normal.ttf",66); lines=textwrap.wrap(title,28)
    y=150
    for ln in lines[:3]:
        d.text((120,y),ln,font=tf,fill="#1a1a1a"); y+=tf.size+12
    sf=font("dm-sans-latin-400-normal.ttf",38)
    y+=14
    for ln in textwrap.wrap(sub,46)[:2]:
        d.text((120,y),ln,font=sf,fill="#3d4f44"); y+=50
    # footer band
    d.rectangle([0,H-96,W,H],fill=bg)
    ff=font("dm-sans-latin-700-normal.ttf",32)
    foot = "Ayuda gratis en Flagstaff, Arizona" if lang=="es" else "Free help in Flagstaff, Arizona"
    d.text((72,H-66),foot,font=ff,fill=fg)
    tag = "Sin cuenta · Sin anuncios" if lang=="es" else "No account · No ads"
    tw=d.textlength(tag,font=font("dm-sans-latin-400-normal.ttf",30))
    d.text((W-72-tw,H-64),tag,font=font("dm-sans-latin-400-normal.ttf",30),fill=fg)
    im.save(path, optimize=True)
# page: (picture in public/img/art/, left edge of the picture on the card, focus down the picture 0 to 1)
ART={"home":("open-door-cabin-flagstaff",560,.5),"food":("free-food-flagstaff",640,.5),"shelter":("place-to-sleep-flagstaff",600,.5),
"money":("help-with-bills-flagstaff",620,.8),"health":("free-clinic-flagstaff",620,.75),"talk":("someone-to-talk-to-flagstaff",620,.75),
"safety":("fire-flood-snow-flagstaff",560,.6),"safety-fire":("wildfire-flagstaff",698,.15),"safety-flood":("flood-sandbags-flagstaff",700,.2),"safety-winter":("snow-road-flagstaff",698,.3),
"quiet":("hard-hours-lantern",600,.6),"hard-hours":("hard-hours-lantern",600,.6),"kids-corner":("kids-blanket-fort",600,.6),"free":("downtown-flagstaff-street",620,.5),
"free-meals":("free-meals-flagstaff",560,.5),"warm-tonight":("warm-tonight-flagstaff",560,.5),"outside":("sleeping-outside-flagstaff",560,.5),"transport":("bus-stop-flagstaff",560,.5),"veterans":("veterans-help-flagstaff",560,.5),"disability":("disability-help-flagstaff",560,.5),"pets":("pet-help-flagstaff",560,.5),"phone":("free-wifi-flagstaff",560,.5),"legal":("free-legal-help-flagstaff",560,.5),"work":("jobs-and-school-flagstaff",560,.5),"elders":("older-adults-flagstaff",560,.5),"safety-power-and-water":("power-outage-flagstaff",560,.5)}
def art_card(path, title, sub, art, lang):
    W,H=1200,630; night=(0x16,0x18,0x1a); im=Image.new("RGB",(W,H),night)
    name,x0,fy=art; pic=Image.open(f"public/img/art/{name}.webp").convert("RGB")
    w=W-x0; h=round(w*pic.height/pic.width)
    if pic.width/pic.height>1.25: pass  # wide pictures sit in the middle, uncropped
    elif h<H: h=H; w=round(h*pic.width/pic.height)
    pic=pic.resize((w,h),Image.LANCZOS); y=round((H-h)*fy)
    m=Image.new("L",(w,1)); m.putdata([min(255,round(255*i/110)) for i in range(w)])
    im.paste(pic,(W-w,y),m.resize((w,h)))
    d=ImageDraw.Draw(im); d.rectangle([0,H-10,W,H],fill="#d9a75c")
    mark=Image.open(os.path.join(os.path.dirname(os.path.abspath(__file__)),"og-mark.png")).convert("RGBA")
    im.paste(mark,(64,52),mark)
    serif="source-serif-4-latin-600-normal.ttf"; wf=font(serif,36)
    d.text((128,60),"Shepherd",font=wf,fill="#f1eee7"); d.text((128+d.textlength("Shepherd ",font=wf),60),"Flagstaff",font=wf,fill="#e2b876")
    def fit(text,fnt,maxw):
        lines=[""]
        for word in text.split():
            t=(lines[-1]+" "+word).strip()
            if d.textlength(t,font=fnt)<=maxw or not lines[-1]: lines[-1]=t
            else: lines.append(word)
        return lines
    maxw=max(520,W-w-40)
    for size in (76,68,60,52,46):
        tf=font(serif,size); lines=fit(title,tf,maxw)
        if len(lines)<=3 and max(d.textlength(l,font=tf) for l in lines)<=maxw: break
    sf=font("dm-sans-latin-400-normal.ttf",32); subs=fit(sub,sf,maxw)[:3]
    y=(H-(len(lines)*(size+8)+16+len(subs)*42))//2+20
    for l in lines: d.text((64,y),l,font=tf,fill="#f1eee7"); y+=size+8
    y+=16
    for l in subs: d.text((64,y),l,font=sf,fill="#d9d5cc"); y+=42
    foot="Ayuda gratis en Flagstaff, Arizona" if lang=="es" else "Free help in Flagstaff, Arizona"
    d.text((64,H-72),foot,font=font("dm-sans-latin-700-normal.ttf",26),fill="#d9a75c")
    im.quantize(256,method=Image.Quantize.MEDIANCUT,dither=Image.Dither.NONE).save(path, optimize=True)
EN={
"home":("What do you need?","Free food, shelter, bills help, clinics, legal aid and crisis lines","sage"),
"food":("Food","Free meals today, food boxes, groceries","green"),
"shelter":("A place to sleep","Shelters tonight, housing help","blue"),
"outside":("Outside or on the road","Warm places, meals, outreach, your rights","sienna"),
"talk":("Someone to talk to","Crisis lines, counseling, prayer","rose"),
"money":("Money and bills","Rent, utilities, benefits, free tax help","amber"),
"health":("Health and recovery","Clinics, dental, mental health, recovery","teal"),
"legal":("Legal help and your rights","Free lawyers, tenant help, know your rights","indigo"),
"work":("Jobs and school","Job search, training, help for students","slate"),
"kids":("Kids and families","Babies, school, parenting, free fun","purple"),
"elders":("Older adults","Meals, caregiving, Medicare help","brown"),
"disability":("Disability and neurodivergent","Autism, ADHD, disability services","olive"),
"veterans":("Veterans","VA care, benefits, housing","sky"),
"native":("Native American families","Native-led and tribal services","plum"),
"transport":("Getting around","Buses, rides to appointments","gray"),
"phone":("Phone, wifi and computers","Free wifi, computers, phone discounts","cyan"),
"pets":("Pets","Pet food and low-cost vet care","honey"),
"emergency":("Emergency numbers","911, 988, crisis lines, county call center","rust"),
"safety":("Fire, flood and snow","What to do, alerts, sandbags, who to call","rust"),
"safety-flood":("Flood","Flash floods, burn scars, sandbags","blue"),
"safety-fire":("Wildfire and smoke","Evacuation levels, smoke, fire rules","rust"),
"safety-winter":("Snow and cold","Staying warm, roads, shelter","sky"),
"safety-power-and-water":("Power, gas and water","Outages, gas leaks, water problems","amber"),
"quiet":("Prayer and quiet","Short prayers for a hard moment, any hour","rose"),
"kids-corner":("For kids and families","Calm games and stories, on any phone","purple"),
"free":("Around Flagstaff","Free things to do, local art, trails","green"),
"free-meals":("Free meals, by day","A hot dinner every day in Flagstaff","green"),
"warm-tonight":("Where to get warm tonight","A shelter open 24 hours, beds, warm places","sky"),
"hard-hours":("For the hard hours","Grief, illness, caring for someone","rose"),
}
ES={
"home":("¿Qué necesita?","Comida gratis, refugio, ayuda con cuentas, clínicas, ayuda legal y crisis","sage"),
"food":("Comida","Comidas gratis hoy, despensas, mandado","green"),
"shelter":("Un lugar para dormir","Refugios esta noche, ayuda con vivienda","blue"),
"outside":("En la calle o de paso","Lugares cálidos, comidas, ayuda, sus derechos","sienna"),
"talk":("Alguien con quien hablar","Líneas de crisis, consejería, oración","rose"),
"money":("Dinero y cuentas","Renta, servicios, beneficios, impuestos gratis","amber"),
"health":("Salud y recuperación","Clínicas, dentista, salud mental, recuperación","teal"),
"legal":("Ayuda legal y sus derechos","Abogados gratis, inquilinos, sus derechos","indigo"),
"work":("Trabajo y escuela","Buscar trabajo, capacitación, estudiantes","slate"),
"kids":("Niños y familias","Bebés, escuela, crianza, diversión gratis","purple"),
"elders":("Adultos mayores","Comidas, cuidadores, ayuda con Medicare","brown"),
"disability":("Discapacidad y neurodivergencia","Autismo, TDAH, servicios de discapacidad","olive"),
"veterans":("Veteranos","Atención del VA, beneficios, vivienda","sky"),
"native":("Familias nativas americanas","Servicios nativos y tribales","plum"),
"transport":("Transporte","Autobús, viajes a citas médicas","gray"),
"phone":("Teléfono, wifi y computadoras","Wifi gratis, computadoras, descuento en teléfono","cyan"),
"pets":("Mascotas","Comida para mascotas y veterinario barato","honey"),
"emergency":("Números de emergencia","911, 988, líneas de crisis, línea del condado","rust"),
"safety":("Incendios, inundaciones y nieve","Qué hacer, alertas, sacos de arena","rust"),
"safety-flood":("Inundación","Inundaciones repentinas, zonas quemadas, sacos de arena","blue"),
"safety-fire":("Incendios y humo","Niveles de evacuación, humo, reglas de fuego","rust"),
"safety-winter":("Nieve y frío","Mantenerse caliente, carreteras, refugio","sky"),
"safety-power-and-water":("Luz, gas y agua","Apagones, fugas de gas, problemas de agua","amber"),
"quiet":("Oración y calma","Oraciones cortas para un momento difícil","rose"),
"kids-corner":("Para niños y familias","Juegos y cuentos, en cualquier teléfono","purple"),
"free":("Por Flagstaff","Cosas gratis para hacer, arte, senderos","green"),
"free-meals":("Comidas gratis, día por día","Cena caliente todos los días en Flagstaff","green"),
"warm-tonight":("Dónde calentarse esta noche","Refugio abierto las 24 horas, camas y calor","sky"),
"hard-hours":("Para las horas difíciles","Duelo, enfermedad, cuidar a alguien","rose"),
}
out="public/og"; only=set(sys.argv[1:])
for lang,pages,folder in (("en",EN,out),("es",ES,f"{out}/es")):
    for k,(t,s,c) in pages.items():
        if only and k not in only: continue
        if k in ART: art_card(f"{folder}/{k}.png",t,s,ART[k],lang)
        else: card(f"{folder}/{k}.png",t,s,c,lang)
if not only or "home" in only: art_card("public/og-image.png",*EN["home"][:2],ART["home"],"en")
print(len(os.listdir(out))-1, len(os.listdir(out+"/es")))
