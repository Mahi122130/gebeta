import { ING } from './ingredients.js';

// Food photos stay in the cloud (Wikimedia Commons and Pexels). Each one is openly licensed and credited in the app.
export const PHOTOS = {
  juices: {"src":"https://images.pexels.com/photos/10153721/pexels-photo-10153721.jpeg?auto=compress&cs=tinysrgb&w=500","page":"https://www.pexels.com/photo/10153721/","by":"Pexels","lic":"Pexels licence"},
  greenjuice: {"src":"https://images.pexels.com/photos/28909422/pexels-photo-28909422.jpeg?auto=compress&cs=tinysrgb&w=500","page":"https://www.pexels.com/photo/28909422/","by":"Pexels","lic":"Pexels licence"},
  beetjuice: {"src":"https://images.pexels.com/photos/11868780/pexels-photo-11868780.jpeg?auto=compress&cs=tinysrgb&w=500","page":"https://www.pexels.com/photo/11868780/","by":"Pexels","lic":"Pexels licence"},
  melonjuice: {"src":"https://images.pexels.com/photos/19523851/pexels-photo-19523851.jpeg?auto=compress&cs=tinysrgb&w=500","page":"https://www.pexels.com/photo/19523851/","by":"Pexels","lic":"Pexels licence"},
  mangojuice: {"src":"https://images.pexels.com/photos/31012761/pexels-photo-31012761.jpeg?auto=compress&cs=tinysrgb&w=500","page":"https://www.pexels.com/photo/31012761/","by":"Pexels","lic":"Pexels licence"},
  mangoergo: {"src":"https://images.pexels.com/photos/8620364/pexels-photo-8620364.jpeg?auto=compress&cs=tinysrgb&w=500","page":"https://www.pexels.com/photo/8620364/","by":"Pexels","lic":"Pexels licence"},
  pourshake: {"src":"https://images.pexels.com/photos/5946800/pexels-photo-5946800.jpeg?auto=compress&cs=tinysrgb&w=500","page":"https://www.pexels.com/photo/5946800/","by":"Pexels","lic":"Pexels licence"},
  whiteshake: {"src":"https://images.pexels.com/photos/4051763/pexels-photo-4051763.jpeg?auto=compress&cs=tinysrgb&w=500","page":"https://www.pexels.com/photo/4051763/","by":"Pexels","lic":"Pexels licence"},
  platter: {"src":"https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f6/Injera_with_eight_kinds_of_stew.jpg/500px-Injera_with_eight_kinds_of_stew.jpg","page":"https://commons.wikimedia.org/wiki/File:Injera_with_eight_kinds_of_stew.jpg","by":"Artem.G","lic":"CC BY-SA 4.0"},
  greens: {"src":"https://thumb.wikimedia.org/wikipedia/commons/thumb/3/32/Veggie_combo_at_Fassil_Restaurant.jpg/500px-Veggie_combo_at_Fassil_Restaurant.jpg","page":"https://commons.wikimedia.org/wiki/File:Veggie_combo_at_Fassil_Restaurant.jpg","by":"StoppedTime","lic":"CC0"},
  kikplate: {"src":"https://thumb.wikimedia.org/wikipedia/commons/thumb/9/98/Injera%2C_Fasting_Food%2C_Ethiopia_%2811286899826%29.jpg/500px-Injera%2C_Fasting_Food%2C_Ethiopia_%2811286899826%29.jpg","page":"https://commons.wikimedia.org/wiki/File:Injera,_Fasting_Food,_Ethiopia_(11286899826).jpg","by":"Rod Waddington from Kergunyah, Australia","lic":"CC BY-SA 2.0"},
  fastplate: {"src":"https://thumb.wikimedia.org/wikipedia/commons/thumb/2/22/Ethiopian_Fasting_Food_-_%22Bayenatu%22.jpg/500px-Ethiopian_Fasting_Food_-_%22Bayenatu%22.jpg","page":"https://commons.wikimedia.org/wiki/File:Ethiopian_Fasting_Food_-_%22Bayenatu%22.jpg","by":"Jforauer","lic":"CC BY-SA 4.0"},
  shiro: {"src":"https://thumb.wikimedia.org/wikipedia/commons/thumb/5/5f/Shiro_wet.jpg/500px-Shiro_wet.jpg","page":"https://commons.wikimedia.org/wiki/File:Shiro_wet.jpg","by":"Yonihahasis","lic":"CC BY-SA 4.0"},
  stew: {"src":"https://thumb.wikimedia.org/wikipedia/commons/thumb/2/2d/Ethiopian_dish.jpg/500px-Ethiopian_dish.jpg","page":"https://commons.wikimedia.org/wiki/File:Ethiopian_dish.jpg","by":"Johnerick89","lic":"CC BY-SA 4.0"},
  doro: {"src":"https://thumb.wikimedia.org/wikipedia/commons/thumb/5/54/Ethiopian_wat.jpg/500px-Ethiopian_wat.jpg","page":"https://commons.wikimedia.org/wiki/File:Ethiopian_wat.jpg","by":"stu_spivack","lic":"CC BY-SA 2.0"},
  firfir: {"src":"https://thumb.wikimedia.org/wikipedia/commons/thumb/6/60/Taita_fit-fit.jpg/500px-Taita_fit-fit.jpg","page":"https://commons.wikimedia.org/wiki/File:Taita_fit-fit.jpg","by":"Temesgen Woldezion (edited by Merhawie Woldezion)","lic":"CC BY-SA 2.5"},
  chechebsa: {"src":"https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e4/Chipchipsa_Ethiopian_dish_2014.jpg/500px-Chipchipsa_Ethiopian_dish_2014.jpg","page":"https://commons.wikimedia.org/wiki/File:Chipchipsa_Ethiopian_dish_2014.jpg","by":"Neftalem","lic":"CC BY-SA 4.0"},
  ful: {"src":"https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e5/Ful_medames.jpg/500px-Ful_medames.jpg","page":"https://commons.wikimedia.org/wiki/File:Ful_medames.jpg","by":"Zachbe at en.wikipedia","lic":"CC BY-SA 3.0"},
  fish: {"src":"https://thumb.wikimedia.org/wikipedia/commons/thumb/8/80/Fried_fish_served_with_vegetables_and_bread_on_a_Lake_Tana_island..jpg/500px-Fried_fish_served_with_vegetables_and_bread_on_a_Lake_Tana_island..jpg","page":"https://commons.wikimedia.org/wiki/File:Fried_fish_served_with_vegetables_and_bread_on_a_Lake_Tana_island..jpg","by":"Insta sm gram","lic":"CC BY-SA 4.0"},
  kolo: {"src":"https://thumb.wikimedia.org/wikipedia/commons/thumb/1/14/ASC_Leiden_-_Dabo_kolo_-_%22Elsa_kolo_Yegbes_Kolo_Belewez%22_-_A_bowl_of_bread_chunks_with_packaging%2C_Leiden_2022.jpg/500px-ASC_Leiden_-_Dabo_kolo_-_%22Elsa_kolo_Yegbes_Kolo_Belewez%22_-_A_bowl_of_bread_chunks_with_packaging%2C_Leiden_2022.jpg","page":"https://commons.wikimedia.org/wiki/File:ASC_Leiden_-_Dabo_kolo_-_%22Elsa_kolo_Yegbes_Kolo_Belewez%22_-_A_bowl_of_bread_chunks_with_packaging,_Leiden_2022.jpg","by":"Jongenelen, R.G.L.","lic":"CC BY-SA 4.0"},
  lentilsoup: {"src":"https://images.pexels.com/photos/28902900/pexels-photo-28902900.jpeg?auto=compress&cs=tinysrgb&w=500","page":"https://www.pexels.com/photo/28902900/","by":"Pexels","lic":"Pexels licence"},
  vegsoup: {"src":"https://images.pexels.com/photos/34389369/pexels-photo-34389369.jpeg?auto=compress&cs=tinysrgb&w=500","page":"https://www.pexels.com/photo/34389369/","by":"Pexels","lic":"Pexels licence"},
  chickpot: {"src":"https://images.pexels.com/photos/10338451/pexels-photo-10338451.jpeg?auto=compress&cs=tinysrgb&w=500","page":"https://www.pexels.com/photo/10338451/","by":"Pexels","lic":"Pexels licence"},
  chickveg: {"src":"https://images.pexels.com/photos/10338448/pexels-photo-10338448.jpeg?auto=compress&cs=tinysrgb&w=500","page":"https://www.pexels.com/photo/10338448/","by":"Pexels","lic":"Pexels licence"},
  eggavo: {"src":"https://images.pexels.com/photos/35345746/pexels-photo-35345746.jpeg?auto=compress&cs=tinysrgb&w=500","page":"https://www.pexels.com/photo/35345746/","by":"Pexels","lic":"Pexels licence"},
  eggs: {"src":"https://images.pexels.com/photos/29893443/pexels-photo-29893443.jpeg?auto=compress&cs=tinysrgb&w=500","page":"https://www.pexels.com/photo/29893443/","by":"Pexels","lic":"Pexels licence"},
  oatbanana: {"src":"https://images.pexels.com/photos/6050721/pexels-photo-6050721.jpeg?auto=compress&cs=tinysrgb&w=500","page":"https://www.pexels.com/photo/6050721/","by":"Pexels","lic":"Pexels licence"},
  oatmilk: {"src":"https://images.pexels.com/photos/19870711/pexels-photo-19870711.jpeg?auto=compress&cs=tinysrgb&w=500","page":"https://www.pexels.com/photo/19870711/","by":"Pexels","lic":"Pexels licence"},
  peanuttoast: {"src":"https://images.pexels.com/photos/6823302/pexels-photo-6823302.jpeg?auto=compress&cs=tinysrgb&w=500","page":"https://www.pexels.com/photo/6823302/","by":"Pexels","lic":"Pexels licence"},
  avojuice: {"src":"https://images.pexels.com/photos/11009209/pexels-photo-11009209.jpeg?auto=compress&cs=tinysrgb&w=500","page":"https://www.pexels.com/photo/11009209/","by":"Pexels","lic":"Pexels licence"},
  boiledegg: {"src":"https://images.pexels.com/photos/806457/pexels-photo-806457.jpeg?auto=compress&cs=tinysrgb&w=500","page":"https://www.pexels.com/photo/806457/","by":"Pexels","lic":"Pexels licence"},
  yogpapaya: {"src":"https://images.pexels.com/photos/12042271/pexels-photo-12042271.jpeg?auto=compress&cs=tinysrgb&w=500","page":"https://www.pexels.com/photo/12042271/","by":"Pexels","lic":"Pexels licence"},
  chickpeas: {"src":"https://images.pexels.com/photos/23384616/pexels-photo-23384616.jpeg?auto=compress&cs=tinysrgb&w=500","page":"https://www.pexels.com/photo/23384616/","by":"Pexels","lic":"Pexels licence"},
  chickpeasalad: {"src":"https://images.pexels.com/photos/34429559/pexels-photo-34429559.jpeg?auto=compress&cs=tinysrgb&w=500","page":"https://www.pexels.com/photo/34429559/","by":"Pexels","lic":"Pexels licence"},
  banana: {"src":"https://images.pexels.com/photos/4114131/pexels-photo-4114131.jpeg?auto=compress&cs=tinysrgb&w=500","page":"https://www.pexels.com/photo/4114131/","by":"Pexels","lic":"Pexels licence"},
  orange: {"src":"https://images.pexels.com/photos/2661834/pexels-photo-2661834.jpeg?auto=compress&cs=tinysrgb&w=500","page":"https://www.pexels.com/photo/2661834/","by":"Pexels","lic":"Pexels licence"},
  papaya: {"src":"https://images.pexels.com/photos/4113826/pexels-photo-4113826.jpeg?auto=compress&cs=tinysrgb&w=500","page":"https://www.pexels.com/photo/4113826/","by":"Pexels","lic":"Pexels licence"},
  mango: {"src":"https://images.pexels.com/photos/4023132/pexels-photo-4023132.jpeg?auto=compress&cs=tinysrgb&w=500","page":"https://www.pexels.com/photo/4023132/","by":"Pexels","lic":"Pexels licence"},
  dates: {"src":"https://images.pexels.com/photos/20488301/pexels-photo-20488301.jpeg?auto=compress&cs=tinysrgb&w=500","page":"https://www.pexels.com/photo/20488301/","by":"Pexels","lic":"Pexels licence"},
  milk: {"src":"https://images.pexels.com/photos/4324359/pexels-photo-4324359.jpeg?auto=compress&cs=tinysrgb&w=500","page":"https://www.pexels.com/photo/4324359/","by":"Pexels","lic":"Pexels licence"},
  yogurt: {"src":"https://images.pexels.com/photos/10809259/pexels-photo-10809259.jpeg?auto=compress&cs=tinysrgb&w=500","page":"https://www.pexels.com/photo/10809259/","by":"Pexels","lic":"Pexels licence"},
  potatoes: {"src":"https://images.pexels.com/photos/4947359/pexels-photo-4947359.jpeg?auto=compress&cs=tinysrgb&w=500","page":"https://www.pexels.com/photo/4947359/","by":"Pexels","lic":"Pexels licence"},
  chickcurry: {"src":"https://images.pexels.com/photos/7364662/pexels-photo-7364662.jpeg?auto=compress&cs=tinysrgb&w=500","page":"https://www.pexels.com/photo/7364662/","by":"Pexels","lic":"Pexels licence"},
  shake: {"src":"https://images.pexels.com/photos/4051777/pexels-photo-4051777.jpeg?auto=compress&cs=tinysrgb&w=500","page":"https://www.pexels.com/photo/4051777/","by":"Pexels","lic":"Pexels licence"},
  tanshake: {"src":"https://images.pexels.com/photos/5946801/pexels-photo-5946801.jpeg?auto=compress&cs=tinysrgb&w=500","page":"https://www.pexels.com/photo/5946801/","by":"Pexels","lic":"Pexels licence"},
  flax: {"src":"https://images.pexels.com/photos/9974505/pexels-photo-9974505.jpeg?auto=compress&cs=tinysrgb&w=500","page":"https://www.pexels.com/photo/9974505/","by":"Pexels","lic":"Pexels licence"},
  tibs: {"src":"https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c1/Mutton_tibs_and_injera.jpg/500px-Mutton_tibs_and_injera.jpg","page":"https://commons.wikimedia.org/wiki/File:Mutton_tibs_and_injera.jpg","by":"ShanaliCT","lic":"CC BY 4.0"},
  keywot: {"src":"https://thumb.wikimedia.org/wikipedia/commons/thumb/2/24/Zigni.jpg/500px-Zigni.jpg","page":"https://commons.wikimedia.org/wiki/File:Zigni.jpg","by":"LittleT889","lic":"CC BY-SA 4.0"},
  ayibgomen: {"src":"https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8d/Ayib_and_gomen.jpg/500px-Ayib_and_gomen.jpg","page":"https://commons.wikimedia.org/wiki/File:Ayib_and_gomen.jpg","by":"stu_spivack","lic":"CC BY-SA 2.0"},
  gomen: {"src":"https://thumb.wikimedia.org/wikipedia/commons/thumb/f/fc/Misir_Wot_and_Gomen_Besiga_-_Abyssinia%2C_Brighton.jpg/500px-Misir_Wot_and_Gomen_Besiga_-_Abyssinia%2C_Brighton.jpg","page":"https://commons.wikimedia.org/wiki/File:Misir_Wot_and_Gomen_Besiga_-_Abyssinia,_Brighton.jpg","by":"Andy Li","lic":"CC0"},
  misir: {"src":"https://thumb.wikimedia.org/wikipedia/commons/thumb/3/35/KIK_ALICHA%2C_MISIR%2C_GOMEN_and_TIKIL_GOMEN.jpg/500px-KIK_ALICHA%2C_MISIR%2C_GOMEN_and_TIKIL_GOMEN.jpg","page":"https://commons.wikimedia.org/wiki/File:KIK_ALICHA,_MISIR,_GOMEN_and_TIKIL_GOMEN.jpg","by":"stu_spivack","lic":"CC BY-SA 2.0"},
  genfo: {"src":"https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d8/Ga%27at_food.jpg/500px-Ga%27at_food.jpg","page":"https://commons.wikimedia.org/wiki/File:Ga%27at_food.jpg","by":"Stefan Alfons Tzeggai","lic":"CC BY-SA 3.0"},
  sambusa: {"src":"https://thumb.wikimedia.org/wikipedia/commons/thumb/f/fc/Sambussa.jpg/500px-Sambussa.jpg","page":"https://commons.wikimedia.org/wiki/File:Sambussa.jpg","by":"stu_spivack","lic":"CC BY-SA 2.0"},
};

// r = raw grams for ONE standard serving. injera:true means injera is added by the planner (1 injera = 100 g teff flour).
// type: b breakfast, m main, s snack. cost 1 cheap .. 3 expensive.
const D = (id, type, en, am, unit, r, x = {}) => ({ id, type, en, am, unit, r, ...x });
const LADLE = ['ladle', 'ጭልፋ'], PLATE = ['plate', 'ሳህን'], BOWL = ['bowl', 'ጎድጓዳ ሳህን'], PIECE = ['piece', 'ፍሬ'], HAND = ['handful', 'እፍኝ'], GLASS = ['glass', 'ብርጭቆ'];
export const DISHES = [
  D('shiro','m','Shiro wot','ሽሮ ወጥ',LADLE,{besan:35,oil:10,onion:30,tomato:20,garlic:3,berbere:4},{injera:1,cost:1,color:'#C9792B',mild:1}),
  D('misir','m','Misir wot','ምስር ወጥ',LADLE,{redlentil:50,onion:50,oil:10,berbere:6,garlic:3},{injera:1,cost:1,color:'#B5381B',photo:'misir'}),
  D('kik','m','Kik alicha','ክክ አልጫ',LADLE,{splitpea:50,onion:40,oil:10,garlic:3},{injera:1,cost:1,color:'#E2A92E',mild:1}),
  D('gomen','m','Gomen with lentil azifa','ጎመን ከአዚፋ ጋር',LADLE,{kale:130,lentil:35,onion:35,oil:10,garlic:3,greenpepper:8},{injera:1,cost:1,color:'#3F6B2E',photo:'gomen',mild:1}),
  D('atkilt','m','Atkilt wot with kik','አትክልት ወጥ ከክክ ጋር',LADLE,{cabbage:100,carrot:50,potato:80,splitpea:25,onion:30,oil:10},{injera:1,cost:1,color:'#E8C34A',mild:1}),
  D('beyaynetu','m','Yetsom beyaynetu','የጾም በያይነቱ',PLATE,{lentil:25,splitpea:20,besan:10,kale:60,cabbage:40,carrot:20,potato:30,beet:40,onion:40,oil:14,berbere:4},{injera:1,cost:2,color:'#9C2F4F',photo:'beyaynetu'}),
  D('fosolia','m','Fosolia with misir','ፎሶሊያ ከምስር ጋር',LADLE,{greenbean:110,carrot:50,redlentil:30,onion:30,oil:9},{injera:1,cost:2,color:'#5E8C3A',mild:1}),
  D('suf','m','Suf fitfit','ሱፍ ፍትፍት',PLATE,{sunflower:28,tomato:50,onion:20,greenpepper:6},{injera:1,cost:2,color:'#D8CDB4',mild:1}),
  D('doro','m','Doro wot','ዶሮ ወጥ',LADLE,{chicken:100,egg:50,onion:120,niter:10,berbere:8,garlic:4},{injera:1,cost:3,color:'#8E2410'}),
  D('tibs','m','Beg tibs','የበግ ጥብስ',PLATE,{lamb:130,onion:50,niter:8,greenpepper:15,tomato:30},{injera:1,cost:3,color:'#7A4526',photo:'tibs',mild:1}),
  D('keywot','m','Key wot','ቀይ ወጥ',LADLE,{beef:110,onion:80,oil:8,berbere:8,garlic:3},{injera:1,cost:3,color:'#9E2B15',photo:'keywot'}),
  D('kitfo','m','Kitfo, well cooked','በደንብ የበሰለ ክትፎ',PLATE,{leanbeef:120,niter:12,ayib:40,kale:40},{injera:1,cost:3,color:'#A5462B'}),
  D('besiga','m','Gomen besiga','ጎመን በሥጋ',LADLE,{beef:90,kale:120,onion:40,niter:6,garlic:3},{injera:1,cost:3,color:'#4C6A2D',mild:1}),
  D('ayibgomen','m','Ayib be gomen','አይብ በጎመን',PLATE,{ayib:100,kale:100,niter:6,garlic:2},{injera:1,cost:2,color:'#CFD8B0',photo:'ayibgomen',mild:1}),

  D('misirshorba','m','Lentil and greens soup','የምስርና ጎመን ሾርባ',BOWL,{redlentil:45,kale:80,carrot:50,tomato:50,onion:30,oil:5,garlic:4},{injera:1,cost:1,color:'#B9772A',mild:1,fit:'lose'}),
  D('dubawot','m','Pumpkin and chickpea wot','የዱባና ሽምብራ ወጥ',LADLE,{pumpkin:180,chickpea:40,onion:40,oil:6,berbere:4,garlic:3},{injera:1,cost:1,color:'#D9782B',fit:'lose'}),
  D('asatibs','m','Fish tibs with salad','የዓሣ ጥብስ ከሰላጣ ጋር',PLATE,{tilapia:160,onion:50,tomato:80,greenpepper:15,oil:7,garlic:3},{injera:1,cost:2,color:'#D8A560',mild:1,fit:'lose'}),
  D('doroalicha','m','Chicken and vegetable alicha','ዶሮ አልጫ በአትክልት',LADLE,{chicken:130,carrot:60,greenbean:60,onion:50,oil:6,garlic:3},{injera:1,cost:3,color:'#D9B03F',mild:1,fit:'lose'}),
  D('tegabino','m','Tegabino shiro with suf','ተጋቢኖ ሽሮ በሱፍ',PLATE,{besan:55,sunflower:14,oil:13,onion:30,garlic:4,greenpepper:8,berbere:4},{injera:1,cost:1,color:'#A95F24',fit:'gain'}),
  D('dorodinich','m','Chicken and potato alicha','ዶሮ በድንች',LADLE,{chicken:140,potato:160,carrot:40,onion:60,niter:13},{injera:1,cost:3,color:'#E0B252',mild:1,fit:'gain'}),

  D('gebsshorba','b','Barley and vegetable soup','የገብስ ሾርባ',BOWL,{barley:45,lentil:20,carrot:50,kale:40,onion:20,oil:5},{cost:1,color:'#B98F52',mild:1,fit:'lose'}),
  D('eggomen','b','Eggs with gomen','እንቁላል በጎመን',PLATE,{egg:100,kale:70,tomato:50,onion:20,oil:5,bread:50},{cost:2,color:'#A9B53C',mild:1,fit:'lose'}),
  D('fulavo','b','Ful with avocado and bread','ፉል በአቮካዶ',PLATE,{fava:70,avocado:80,tomato:30,onion:15,oil:8,bread:80},{cost:2,color:'#8C7A3F',mild:1,fit:'gain'}),
  D('eggavo','b','Eggs, avocado and bread','እንቁላል በአቮካዶ',PLATE,{egg:100,avocado:80,bread:90,tomato:40,oil:5},{cost:2,color:'#C9C04A',mild:1,fit:'gain'}),
  D('firfir','b','Injera firfir','እንጀራ ፍርፍር',PLATE,{teff:85,onion:40,oil:10,berbere:6,tomato:30},{cost:1,color:'#A8431F'}),
  D('genfo','b','Genfo with telba','ገንፎ ከተልባ ጋር',BOWL,{barleyflour:80,oil:8,berbere:3,flax:8},{cost:1,color:'#C9A26B',photo:'genfo'}),
  D('genfoergo','b','Genfo with ergo','ገንፎ በእርጎ',BOWL,{barleyflour:75,niter:9,yogurt:80,berbere:3},{cost:2,color:'#D3B07A',photo:'genfo'}),
  D('chechebsa','b','Chechebsa with honey','ጨጨብሳ በማር',PLATE,{wheat:85,oil:11,berbere:2,honey:8},{cost:1,color:'#D08A35'}),
  D('ful','b','Ful with bread','ፉል በዳቦ',PLATE,{fava:60,onion:20,tomato:35,oil:8,greenpepper:5,bread:60},{cost:1,color:'#8A5A3B'}),
  D('kinche','b','Kinche','ቅንጬ',BOWL,{bulgur:80,oil:10},{cost:1,color:'#DDBB7F',mild:1}),
  D('aja','b','Oat porridge with banana','የአጃ ገንፎ በሙዝ',BOWL,{oats:55,banana:100,peanut:10},{cost:2,color:'#E4CFA4',mild:1}),
  D('ajamilk','b','Oat porridge with milk','የአጃ ገንፎ በወተት',BOWL,{oats:50,milk:200,banana:60},{cost:2,color:'#F0E2C4',mild:1}),
  D('eggs','b','Eggs with bread','እንቁላል በዳቦ',PLATE,{egg:100,onion:25,tomato:35,greenpepper:5,oil:5,bread:70},{cost:2,color:'#F1C232',mild:1}),
  D('dabopb','b','Bread with peanut butter','ዳቦ በኦቾሎኒ ቅቤ',PLATE,{bread:100,peanut:25,banana:60},{cost:2,color:'#B97A3E',mild:1}),

  D('kolo','s','Kolo','ቆሎ',HAND,{barley:25,chickpea:10,peanut:7},{cost:1,color:'#B98A4A',mild:1,hard:1}),
  D('banana','s','Banana','ሙዝ',PIECE,{banana:120},{cost:1,color:'#F4CF3F',mild:1}),
  D('orange','s','Orange','ብርቱካን',PIECE,{orange:150},{cost:1,color:'#F28C1E',mild:1}),
  D('papaya','s','Papaya','ፓፓያ',BOWL,{papaya:220},{cost:1,color:'#F2703A',mild:1}),
  D('mango','s','Mango','ማንጎ',PIECE,{mango:200},{cost:1,color:'#F7A928',mild:1}),
  D('avojuice','s','Avocado juice','የአቮካዶ ጭማቂ',GLASS,{avocado:100,lemon:10,honey:8},{cost:2,color:'#A9C25D',mild:1,drink:1}),
  D('potato','s','Boiled potato','የተቀቀለ ድንች',BOWL,{potato:180},{cost:1,color:'#E9D38F',mild:1}),
  D('shimbra','s','Soft-boiled chickpeas','የተቀቀለ ሽምብራ',HAND,{chickpea:40},{cost:1,color:'#D9A95B',mild:1}),
  D('ergo','s','Ergo','እርጎ',GLASS,{yogurt:200},{cost:1,color:'#F5F0E4',mild:1}),
  D('boiledegg','s','Boiled egg','የተቀቀለ እንቁላል',PIECE,{egg:50},{cost:1,color:'#FBE7A1',mild:1}),
  D('dates','s','Dates and water','ተምር ከውሃ ጋር',HAND,{dates:45},{cost:2,color:'#6E3B1F',mild:1}),
  D('telba','s','Telba drink','ተልባ',GLASS,{flax:20,honey:8},{cost:1,color:'#A67C52',mild:1,drink:1}),
  D('milk','s','Milk','ወተት',GLASS,{milk:220},{cost:1,color:'#FFFDF6',mild:1,drink:1}),
  D('selit','s','Selit (sesame) drink','የሰሊጥ መጠጥ',GLASS,{sesame:22,honey:8},{cost:1,color:'#E8DCC0',mild:1,drink:1}),
  D('selitdabo','s','Bread with sesame paste','ዳቦ በሰሊጥ ቅባት',PLATE,{bread:50,sesame:15},{cost:1,color:'#D6B98A',mild:1}),
  D('gomendinich','s','Potato with gomen','ድንች በጎመን',BOWL,{potato:110,kale:80,onion:15,oil:4},{cost:1,color:'#7E9E4B',mild:1}),
  D('shimbrasalad','s','Chickpea and tomato salad','የሽምብራ ሰላጣ',BOWL,{chickpea:30,tomato:80,onion:15,greenpepper:8,oil:3},{cost:1,color:'#D66A3A',mild:1,fit:'lose'}),
  D('ergopapaya','s','Ergo with papaya and telba','እርጎ በፓፓያና ተልባ',BOWL,{yogurt:170,papaya:120,flax:6},{cost:1,color:'#F2B08A',mild:1,fit:'lose'}),
  D('besso','s','Besso with honey and peanut','በሶ በማርና ኦቾሎኒ',GLASS,{barleyflour:50,honey:15,peanut:20},{cost:1,color:'#B08A55',mild:1,fit:'gain',drink:1}),
  D('ocholoni','s','Peanut, banana and date shake','የኦቾሎኒ፣ ሙዝና ተምር ጭማቂ',GLASS,{peanut:28,banana:120,dates:25},{cost:2,color:'#C79A63',mild:1,fit:'gain',drink:1}),
  D('ajashake','s','Milk, oat and peanut shake','የወተት፣ አጃና ኦቾሎኒ ጭማቂ',GLASS,{milk:250,oats:30,peanut:20,banana:80},{cost:2,color:'#E9D5AE',mild:1,fit:'gain',drink:1}),
  // Smoothies and juices. Whole fruit is blended, never strained, and no sugar is added.
  D('bessolight','s','Light besso, no sugar','ቀላል በሶ፣ ያለ ስኳር',GLASS,{barleyflour:35,lemon:10},{cost:1,color:'#C2A06B',mild:1,fit:'lose',drink:1}),
  D('bessoergo','s','Besso with ergo','በሶ በእርጎ',GLASS,{barleyflour:25,yogurt:120},{cost:1,color:'#DCC7A0',mild:1,fit:'lose',drink:1}),
  D('gomenmango','s','Gomen, mango and orange smoothie','የጎመን፣ ማንጎና ብርቱካን ጭማቂ',GLASS,{kale:50,mango:100,orange:100},{cost:1,color:'#7FA63A',mild:1,fit:'lose',drink:1}),
  D('papayatelba','s','Papaya and telba smoothie','የፓፓያና ተልባ ጭማቂ',GLASS,{papaya:200,flax:8,lemon:10},{cost:1,color:'#EE8A4C',mild:1,fit:'lose',drink:1}),
  D('beetcarrot','s','Beetroot, carrot and orange juice','የቀይ ስር፣ ካሮትና ብርቱካን ጭማቂ',GLASS,{beet:60,carrot:70,orange:150,ginger:3},{cost:1,color:'#B3243F',mild:1,fit:'lose',drink:1}),
  D('ergomango','s','Mango and ergo smoothie','የማንጎና እርጎ ጭማቂ',GLASS,{yogurt:150,mango:80},{cost:1,color:'#F6C25B',mild:1,fit:'lose',drink:1}),
  D('habhab','s','Watermelon and lemon juice','የሐብሐብና ሎሚ ጭማቂ',GLASS,{watermelon:300,lemon:15},{cost:1,color:'#E2495B',mild:1,fit:'lose',drink:1}),
  D('spris','s','Spris: avocado, mango and papaya','ስፕሪስ፦ አቮካዶ፣ ማንጎና ፓፓያ',GLASS,{avocado:100,mango:120,papaya:120,lemon:10},{cost:2,color:'#D9A93A',mild:1,fit:'gain',drink:1}),
  D('bessobanana','s','Besso, banana and date shake','የበሶ፣ ሙዝና ተምር ጭማቂ',GLASS,{barleyflour:40,banana:120,dates:25},{cost:1,color:'#B98E58',mild:1,fit:'gain',drink:1}),
  D('bessomilk','s','Besso with milk and honey','በሶ በወተትና ማር',GLASS,{barleyflour:40,milk:250,honey:10},{cost:1,color:'#E0CBA5',mild:1,fit:'gain',drink:1}),
  D('avomilk','s','Avocado and milk shake','የአቮካዶና ወተት ጭማቂ',GLASS,{avocado:100,milk:220,honey:8},{cost:2,color:'#B9CF7C',mild:1,fit:'gain',drink:1}),
  D('selitbanana','s','Sesame, banana and date shake','የሰሊጥ፣ ሙዝና ተምር ጭማቂ',GLASS,{sesame:25,banana:120,dates:20},{cost:1,color:'#DCC9A2',mild:1,fit:'gain',drink:1}),
  D('sufdrink','s','Suf (sunflower) drink','የሱፍ መጠጥ',GLASS,{sunflower:35,honey:10},{cost:1,color:'#E6DEC9',mild:1,fit:'gain',drink:1}),
  D('sambusa','s','Lentil sambusa','የምስር ሳምቡሳ',PIECE,{wheat:30,lentil:20,onion:12,oil:8},{cost:1,color:'#CB8431',photo:'sambusa'}),
];

const ANIMAL = new Set(['niter','chicken','egg','tilapia','beef','leanbeef','lamb','ayib','milk','yogurt']);
export const ALLERGEN = { peanut:['peanut'], gluten:['wheat','bulgur','bread','barley','barleyflour','oats','pasta'], milk:['niter','ayib','milk','yogurt'], egg:['egg'], sesame:['sesame'], fish:['tilapia'] };
const N = ['kcal','protein','carbs','fat','fibre','iron','calcium'];
export function nutrition(r) {
  const out = Object.fromEntries(N.map(n => [n, 0]));
  for (const [k, g] of Object.entries(r)) N.forEach((n, i) => { out[n] += ING[k][3 + i] * g / 100; });
  return out;
}
for (const d of DISHES) {
  d.n = nutrition(d.r);
  // Honey is left out by some during the Orthodox fast; the app mentions it in the dish sheet.
  d.fasting = !Object.keys(d.r).some(k => ANIMAL.has(k));
  d.allergens = Object.keys(ALLERGEN).filter(a => ALLERGEN[a].some(k => k in d.r));
}
// Which goal a dish suits, from its own numbers unless set by hand.
for (const d of DISHES) {
  const k = d.n.kcal, p = d.n.protein, f = d.n.fibre, s = d.type === 's';
  d.fits = d.fit ? [d.fit] : [(s ? k <= 165 : d.type === 'm' ? k <= 340 && (p >= 13 || f >= 9) : k <= 450 && (p >= 11 || f >= 9)) && 'lose', (s ? k >= 230 : p >= (d.type === 'm' ? 9 : 11) && k >= (d.type === 'm' ? 225 : 370)) && 'gain'].filter(Boolean);
}
// The same dish cooked for a goal: less oil and more vegetables to lose, more oil and legumes to gain.
const VEG = ['onion','tomato','cabbage','kale','carrot','greenbean','pumpkin'], PULSE = ['lentil','redlentil','splitpea','besan','chickpea','fava'], FAT = ['oil','niter'];
const tuned = new Map();
export function forGoal(d, goal) {
  if (goal !== 'lose' && goal !== 'gain') return d;
  const id = goal + d.id; if (tuned.has(id)) return tuned.get(id);
  const r = {}; let changed = false;
  for (const [k, g] of Object.entries(d.r)) { const x = d.fit ? 1 : goal === 'lose' ? (FAT.includes(k) ? .6 : VEG.includes(k) ? 1.25 : 1) : (FAT.includes(k) ? 1.25 : PULSE.includes(k) ? 1.2 : 1); r[k] = x === 1 ? g : Math.round(g * x); if (r[k] !== g) changed = true; }
  const out = changed ? { ...d, r, n: nutrition(r), tuned: goal } : d; tuned.set(id, out); return out;
}
export const DISH = Object.fromEntries(DISHES.map(d => [d.id, d]));
export const INJERA = nutrition({ teff: 100 });

// Movement library. tags decide who may see it: impact, knee, back, floor. photo = free-exercise-db id (public domain, cloud).
const X = (id, en, am, cueEn, cueAm, tags = [], photo = null, kid = null) => ({ id, en, am, cueEn, cueAm, tags, photo, kid });
const PIC = { beyaynetu: 'platter', gomen: '~greens', besiga: 'gomen', atkilt: '~fastplate', kik: '~kikplate', fosolia: '~platter', shiro: 'shiro', tegabino: '~stew', doro: 'doro', firfir: 'firfir', chechebsa: 'chechebsa', ful: 'ful', fulavo: '~ful', asatibs: '~fish', kolo: 'kolo',
  misirshorba: '~lentilsoup', gebsshorba: '~vegsoup', dorodinich: '~chickpot', doroalicha: '~chickveg', eggavo: '~eggavo', eggs: '~eggs', aja: '~oatbanana', ajamilk: '~oatmilk', dabopb: 'peanuttoast', avojuice: 'avojuice', boiledegg: 'boiledegg', ergopapaya: '~yogpapaya', shimbra: '~chickpeas', shimbrasalad: '~chickpeasalad',
  banana: 'banana', orange: 'orange', papaya: 'papaya', mango: 'mango', dates: 'dates', milk: 'milk', ergo: 'yogurt', potato: 'potatoes', dubawot: '~chickcurry', ajashake: '~shake', ocholoni: '~tanshake', telba: '~flax', selit: '~whiteshake', besso: '~tanshake', bessolight: '~tanshake', bessoergo: '~whiteshake', gomenmango: '~greenjuice', papayatelba: '~mangojuice', beetcarrot: '~beetjuice', ergomango: '~mangoergo', habhab: '~melonjuice', spris: '~juices', bessobanana: '~pourshake', bessomilk: '~shake', avomilk: '~avojuice', selitbanana: '~tanshake', sufdrink: '~whiteshake' };
const AT = { misir: '85% 90%', shiro: '50% 10%', gomen: '45% 78%', shake: '25% 35%', eggavo: '50% 68%', dates: '60% 42%', yogpapaya: '50% 60%', yogurt: '50% 70%', chickpeas: '80% 65%', peanuttoast: '50% 25%', milk: '50% 60%', juices: '50% 75%', greenjuice: '50% 60%', beetjuice: '75% 60%', melonjuice: '80% 80%', mangojuice: '50% 75%', mangoergo: '50% 60%', pourshake: '50% 70%', whiteshake: '20% 65%' }; // where the food sits in the photo
for (const k in AT) PHOTOS[k].at = AT[k];
for (const d of DISHES) if (PIC[d.id]) { d.photo = PIC[d.id].replace('~', ''); d.like = PIC[d.id][0] === '~'; }

export const EXERCISES = [
  X('march','March on the spot','በቦታ መራመድ','Lift each knee and swing your arms. Keep breathing.','ጉልበትዎን እያነሱ እጅዎን ያወዛውዙ። መተንፈስዎን አያቋርጡ።',[],null,['March like a drum band','እንደ ማርሽ ባንድ መራመድ']),
  X('armcircle','Arm circles','ክንድ ማሽከርከር','Arms out to the sides. Draw slow circles.','ክንዶችዎን ወደ ጎን ዘርግተው ቀስ ብለው ያሽከርክሩ።',[],'Arm_Circles',['Fly like an eagle','እንደ ንስር መብረር']),
  X('eskista','Eskista shoulders','እስክስታ','Shake your shoulders forward and back to the beat.','ትከሻዎን በምቱ ወደፊትና ወደኋላ ያንቀጥቅጡ።',[],null,['Eskista dance','የእስክስታ ጭፈራ']),
  X('boxing','Shadow boxing','የአየር ቦክስ','Hands up, soft knees. Punch the air and pull back fast.','እጅዎን ከፍ አድርገው አየሩን ይምቱ፣ ቶሎ ይመልሱ።',[],null),
  X('jacks','Jumping jacks','ጃምፒንግ ጃክ','Jump feet wide while arms go up. Land softly.','እግር ከፍተው እየዘለሉ እጅዎን ወደላይ ያንሱ። በቀስታ ይረፉ።',['impact','knee'],null,['Star jumps','የኮከብ ዝላይ']),
  X('highknees','High knees','ጉልበት ከፍ አድርጎ መሮጥ','Run on the spot and bring knees to hip height.','በቦታዎ እየሮጡ ጉልበትዎን እስከ ወገብ ያንሱ።',['impact','knee'],null,['Run like Haile','እንደ ኃይሌ መሮጥ']),
  X('squat','Squat','ስኳት','Sit back and down, chest up, heels on the floor.','ወደኋላ እንደመቀመጥ ዝቅ ይበሉ፣ ደረት ቀና፣ ተረከዝ መሬት ላይ።',['knee'],'Bodyweight_Squat',['Sit on the invisible stool','በማይታይ በርጩማ መቀመጥ']),
  X('chair','Sit to stand','ከወንበር መነሳት','Use a firm chair. Stand up slowly, sit down slower.','ጠንካራ ወንበር ይጠቀሙ። ቀስ ብለው ይነሱ፣ ቀስ ብለው ይቀመጡ።',[],'Sit_Squats'),
  X('lunge','Lunge','ላንጅ','Step forward and lower the back knee. Swap legs.','ወደፊት ተራምደው የኋላ ጉልበትዎን ዝቅ ያድርጉ። እግር ይቀያይሩ።',['knee','balance'],'Bodyweight_Walking_Lunge'),
  X('pushup','Push-up','ፑሽ አፕ','Body in one line. Knees on the floor makes it easier.','ሰውነትዎ ቀጥ ይበል። ለማቅለል ጉልበትዎን መሬት ያድርጉ።',['floor'],'Pushups'),
  X('wallpush','Wall push-up','በግድግዳ ፑሽ አፕ','Hands on a wall, bend elbows, push away.','እጅዎን ግድግዳ ላይ አድርገው ክርንዎን አጥፈው ይግፉ።',[],'Incline_Push-Up',['Push the mountain','ተራራውን መግፋት']),
  X('bridge','Glute bridge','ግሉት ብሪጅ','Lie on your back, lift hips, squeeze, lower slowly.','በጀርባዎ ተኝተው ዳሌዎን ያንሱ፣ ቀስ ብለው ያውርዱ።',['floor'],'Butt_Lift_Bridge',['Build a bridge','ድልድይ መሥራት']),
  X('plank','Plank','ፕላንክ','Forearms down, body straight. Hold and breathe.','በክንድዎ ተደግፈው ሰውነትዎን ቀጥ ያድርጉ። እየተነፈሱ ይቆዩ።',['floor','back'],'Plank'),
  X('climber','Mountain climbers','ተራራ መውጣት','From a push-up position, drive knees in one by one.','በፑሽ አፕ አቋም ጉልበትዎን ተራ በተራ ወደ ደረት ያምጡ።',['floor','impact','back'],'Mountain_Climbers'),
  X('superman','Superman','ሱፐርማን','Lie face down, lift arms and legs a little, lower.','በሆድዎ ተኝተው እጅና እግርዎን በትንሹ ያንሱ።',['floor','back'],'Superman',['Fly over Lalibela','በላሊበላ ላይ መብረር']),
  X('crunch','Crunch','ክራንች','Lift shoulders only. Do not pull your neck.','ትከሻዎን ብቻ ያንሱ። አንገትዎን አይጎትቱ።',['floor','back'],'Crunches'),
  X('dip','Chair dip','የወንበር ዲፕ','Hands on a firm chair behind you. Bend elbows, push up.','ጠንካራ ወንበር ከኋላዎ ይዘው ክርንዎን አጥፈው ይነሱ።',['floor'],'Bench_Dips'),
  X('kneetouch','Knee to hand touch','ጉልበት በእጅ መንካት','Stand tall. Lift one knee and touch it with the opposite hand.','ቀጥ ብለው ቆመው ጉልበትዎን አንስተው በተቃራኒ እጅ ይንኩ።',[],null,['Drum on your knees','በጉልበት ከበሮ መምታት']),
  X('legraise','Side leg raise','እግር ወደ ጎን ማንሳት','Hold a chair. Lift one leg to the side, swap halfway.','ወንበር ይዘው አንድ እግር ወደ ጎን ያንሱ፣ በመሃል ይቀይሩ።',[],'Side_Leg_Raises',['Stand like a flamingo','እንደ ፍላሚንጎ መቆም']),
  X('heel','Heel raise','ተረከዝ ማንሳት','Rise onto your toes, pause, lower slowly.','በእግር ጣትዎ ይነሱ፣ ትንሽ ቆይተው ቀስ ብለው ይውረዱ።',[],null,['Tall as a giraffe','እንደ ቀጭኔ መርዘም']),
  X('frog','Squat jump','ስኳት ዝላይ','Squat low, jump up, land softly.','ዝቅ ብለው ይዝለሉ፣ በቀስታ ይረፉ።',['impact','knee'],'Freehand_Jump_Squat',['Frog jumps','የእንቁራሪት ዝላይ']),
  X('sidebend','Side stretch','የጎን መሳሳብ','Reach one arm over your head. Change sides.','አንድ እጅ ከራስዎ በላይ ዘርግተው ወደ ጎን ያዘንብሉ። ይቀያይሩ።',[],'Standing_Lateral_Stretch',['Tree in the wind','ዛፍ በነፋስ']),
  X('overhead','Reach up','ወደላይ መዘርጋት','Link your fingers and stretch to the sky. Breathe.','ጣቶችዎን አቆላልፈው ወደ ሰማይ ይዘርጉ። ይተንፍሱ።',[],'Overhead_Stretch',['Pick the coffee cherries','ቡና መልቀም']),
  X('child','Child’s pose','የሕፃን እረፍት','Sit back on your heels, arms long, rest.','ተረከዝዎ ላይ ተቀምጠው እጅዎን ዘርግተው ይረፉ።',['floor','knee'],'Childs_Pose',['Sleeping lion','የተኛ አንበሳ']),
];
export const EX = Object.fromEntries(EXERCISES.map(e => [e.id, e]));
