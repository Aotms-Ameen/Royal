// Shopping actions are driven by the customer's words and the storefront,
// never by generated text. Only the most recent offer can be confirmed.
export const greeting = "నేను నారి. మీకు ఏం సహాయం కావాలి?";
export function command(text) {
  return String(text).toLowerCase().trim().replace(/[.,!?。，।]+/g, " ")
    .replace(/\s+/g," ").trim().replace(/^(?:hey |హే )?(?:naari garu|naari|nari garu|nari|నారి|నారీ)\s+/,"")
    .replace(/^please /,"").replace(/ (please|naari|nari|నారి)$/,"").trim();
}
export function closeIntent(text) {
  const q = command(text);
  if (/^(?:close (?:my |the |this |current |this browser |browser )?tab|(?:ఈ |ee |ఈ బ్రౌజర్ |this )?(?:ట్యాబ్|టాబ్|ట్యాబు|ట్యాబ్‌ని|ట్యాబ్‌ను|టాబ్‌ను|టాబ్‌ని|tab)(?: ని| ను)? (?:క్లోజ్ |క్లోస్ |close )?(?:చేయి|చెయ్యి|చేయండి|చెయ్యండి|chey|cheyyi|cheyi|cheyandi|cheyyandi|మూసేయి|మూసేయండి|మూసివేయి))$/.test(q)) return "tab";
  return /^(close (?:the |this )?(?:chat|assistant)|చాట్ మూసేయి|చాట్ క్లోజ్ చేయి)$/.test(q) ? "chat" : "";
}
export function shortSpeech(data) {
  const text = String(data.speech || data.reply || "").trim();
  if (text.length <= 96) return text;
  const first = text.match(/^.{3,95}?[.!?।](?=\s|$)/u);
  return first ? first[0] : data.language === "te" ? "వివరాలు స్క్రీన్‌పై చూడండి." : "Details are on screen.";
}

export function createShop({store, model, select, selected, refresh, now = Date.now}) {
  let pending = null;
  const clear = () => { pending = null; };
  function answer(text, language) {
    const q = command(text);
    const previous = pending;
    clear();
    const te = language === "te" || /[\u0C00-\u0C7F]/.test(q) || (previous?.te && /^[123]$/.test(q));
    const say = (en, local) => te ? local : en;
    const response = (reply, suggestions = [], products = [], speech = reply) =>
      ({ reply, language: te ? "te" : "en", suggestions, products, speech });
    const api = store();
    const yes = /^(yes|yes add it|add it|add to cart|yes add to cart|ok|okay|sure|అవును|సరే|ఓకే|యెస్|యాడ్ చేయి|యాడ్ చెయ్యి|కార్ట్‌లో వేయండి|కార్ట్‌లో వేయి|avunu|sare|add chey|add cheyyi|add cheyandi)$/.test(q);
    if (/^(no|no thanks|cancel|not now|వద్దు|కాదు|వద్దండి|vaddu|లేదు|నో)$/.test(q))
      return response(say("Nothing added.", "ఏదీ జోడించలేదు."));
    const current = previous && previous.until > now() && previous.car === selected();
    if (yes && !current) return response(say("Which item?", "ఏ వస్తువు కావాలి?"));
    function present(list) {
      const choices = list.slice(0, 3);
      if (!choices.length) return response(say("No matching item in stock.", "ప్రస్తుతం స్టాక్‌లో లేదు."));
      pending = { te, items: choices.map(p => ({id:p.id, price:p.pricePaise, name:p.name})),
        until: now()+90000, car:selected() };
      const cards = choices.map((p,i)=>({slug:p.slug, name:(choices.length>1 ? (i+1)+". " : "")+p.name,
        priceLabel:api.formatINR(p.pricePaise), image:p.image, availabilityState:"in_stock",
        availabilityLabel:say("In stock","స్టాక్‌లో ఉంది")}));
      if (choices.length > 1) return response(say("Which one?", "ఏది కావాలి?"),
        choices.map((_,i)=>String(i+1)), cards);
      const question = say("Add to cart?", "కార్ట్‌లో వేయనా?");
      return response(question, te ? ["అవును","వద్దు"] : ["Yes","No"], cards);
    }
    const available = p => p && p.stock > 0 && p.status === "PUBLISHED" && p.pricePaise > 0;
    if (current) {
      const index = [/^(1|one|first|first one|ఒకటి|మొదటిది|ఫస్ట్)$/, /^(2|two|second|second one|రెండు|రెండోది|సెకండ్)$/, /^(3|three|third|third one|మూడు|మూడోది|థర్డ్)$/].findIndex(r=>r.test(q));
      if (yes || index >= 0) {
        if (yes && previous.items.length>1) {
          pending=previous;
          return response(say("Choose a number.", "నంబర్ చెప్పండి."), previous.items.map((_,i)=>String(i+1)));
        }
        const item = previous.items[yes ? 0 : index];
        const live = item && api?.getProduct(item.id);
        if (!available(live) || live.id !== item.id || live.name !== item.name)
          return response(say("Please select again.", "మళ్లీ ఎంచుకోండి."));
        if (!yes || live.pricePaise !== item.price) return present([live]);
        const count = () => api.getCart().find(p=>p.id===live.id)?.qty || 0;
        const before = count();
        const result = api.addToCart(live.id,1);
        if (!result.ok || count() !== before+1)
          return response(say("Couldn't add. Check your cart.", "కార్ట్ చెక్ చేయండి."));
        refresh();
        return response(say("Added to cart.", "కార్ట్‌లో వేశాను."));
      }
    }
    if (/^(hi|hello|hey|హలో|హాయ్|నమస్కారం|who are you|your name|మీ పేరేంటి|నీ పేరేంటి)( naari| nari| నారి)?$/.test(q))
      return response(say("I'm Naari. How can I help?", greeting));
    const seat = /seat[ -]*cover|సీటు?\s*కవర్|సీట్\s*కవర్/.test(q);
    const lamp = /head[ -]*(?:light|lamp)|హెడ్\s*లైట్|హెడ్\s*ల్యాంప్/.test(q);
    const kinds = te ? ["సీట్ కవర్లు","హెడ్ లైట్లు"] : ["Seat covers","Headlights"];
    if (seat && lamp) return response(say("Which accessory first?", "ముందు ఏది కావాలి?"),kinds);
    const car = model(q);
    if (!seat && !lamp) {
      if (car && !/color|colour|show|view|open|paint|price|stock|cost|accessor|ధర|చూపించ|రంగు/.test(q) &&
          (/^(?:my car is |i have |i drive |నా కారు |నా )?[\w\s-]+$/.test(q) || /కారు|మోడల్|స్విఫ్ట్|క్రెటా|క్రేటా|బ్రెజా|బ్రెజ్జా|బలెనో|ఇన్నోవా|నెక్సాన్|విటారా|పంచ్/.test(q)) &&
          q.split(" ").length<=5 && !/\b(?:blue|red|grey|gray|black|white|silver|gold|green|bronze)\b/.test(q)) {
        select(car.id);
        const prompt=say("Seat covers or headlights?", "సీట్ కవర్లా, హెడ్ లైట్లా?");
        return response(car.name+" · "+prompt,kinds,[],prompt);
      }
      if (/^(car models?|which cars|కార్ మోడల్స్|కారు మోడల్స్)$/.test(q))
        return response(say("Which car?", "మీ కారు ఏది?"),["Swift","Creta","Brezza"]);
      return null;
    }
    if (/don't|do not|remove|cancel|వద్దు|తీసేయి|vaddu/.test(q))
      return response(say("Nothing added.", "ఏదీ జోడించలేదు."));
    if (car) select(car.id);
    if (!api || !api.getProducts().length) return response(say("Catalogue loading. Try again.", "కాసేపటికి మళ్లీ అడగండి."));
    const pattern = seat ? /seat\s*covers?/i : /head\s*(lights?|lamps?)/i;
    const temp = lamp && q.match(/\b(\d{4,5})\s*k\b/i);
    const options = api.getProducts().filter(p=>available(p) && pattern.test(p.name+" "+p.category)
      && (!temp || p.name.toLowerCase().includes(temp[1]+"k"))
      && (!p.vehicleModels?.length || !car || p.vehicleModels.some(v=>String(v).toLowerCase().includes(car.name.toLowerCase()))));
    return present(options);
  }
  return {answer, clear};
}
