# Share images (1200x630) for every page, English and Spanish.
# Needs fonts/ with DM Sans 400/700 and Source Serif 4 600/700 TTFs (from
# @fontsource; the serif files are saved under the old fraunces-* names).
# Writes into public/og/ and public/og/es/. Re-run when a need or guide is added.
from PIL import Image, ImageDraw, ImageFont
import textwrap, os
F="fonts/"
def font(n,s): return ImageFont.truetype(F+n,s)
COL={"green":("#e3f0db","#3b6d11"),"blue":("#ddeaf7","#185fa5"),"sienna":("#f6e1d3","#8a3f17"),"rose":("#f7e2eb","#993556"),
"amber":("#f5e9d0","#854f0b"),"teal":("#d8f0e8","#0f6e56"),"indigo":("#e2e5f5","#3d4a91"),"slate":("#e3e8ec","#3c4f5e"),
"purple":("#e8e6fb","#534ab7"),"brown":("#efe6da","#7a5230"),"olive":("#e8ecd2","#56601a"),"sky":("#dcecf5","#1f5f86"),
"plum":("#f0e0ee","#7a2f6e"),"gray":("#e8e8e4","#4a4a44"),"cyan":("#d6eff2","#17646f"),"honey":("#f4e4c8","#845d25"),"rust":("#f4d8c8","#8a3a1a"),"sage":("#d8e5cf","#3a5a2a")}
def card(path, title, sub, color, lang):
    W,H=1200,630; im=Image.new("RGB",(W,H),"#f4f1ea"); d=ImageDraw.Draw(im)
    d.rectangle([0,0,W,14],fill="#4f6f42")
    bg,fg=COL[color]
    # wordmark
    # shepherd's crook: a staff with a hook curling left, like the site logo
    d.rounded_rectangle([64,36,116,88],radius=15,fill="#4f6f42")
    d.line([(97,80),(97,55)],fill="#f4f1ea",width=5); d.arc([81,46,99,64],180,360,fill="#f4f1ea",width=5)
    d.line([(83,55),(83,60)],fill="#f4f1ea",width=5)
    d.text((128,44),"Shepherd",font=font("fraunces-latin-500-normal.ttf",40),fill="#1a1a1a")
    w=d.textlength("Shepherd ",font=font("fraunces-latin-500-normal.ttf",40))
    d.text((128+w,44),"Flagstaff",font=font("fraunces-latin-600-normal.ttf",40),fill="#4f6f42")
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
"kids-corner":("Free games for kids","No download, no ads. For the wait.","purple"),
"free":("Free things to do","Events, trails, parks, the library","green"),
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
"kids-corner":("Juegos gratis para niños","Sin descargar, sin anuncios. Para la espera.","purple"),
"free":("Cosas gratis para hacer","Eventos, senderos, parques, la biblioteca","green"),
}
out="public/og"
for k,(t,s,c) in EN.items(): card(f"{out}/{k}.png",t,s,c,"en")
for k,(t,s,c) in ES.items(): card(f"{out}/es/{k}.png",t,s,c,"es")
print(len(os.listdir(out))-1, len(os.listdir(out+"/es")))
