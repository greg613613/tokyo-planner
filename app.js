"use strict";

const $ = id => document.getElementById(id);
const escapeHTML = value => String(value ?? "").replace(/[&<>"']/g, char => ({
  "&":"&amp;", "<":"&lt;", ">":"&gt;", '"':"&quot;", "'":"&#39;"
}[char]));
const categories = ["Food & drink","Shopping","Sightseeing","Nightlife","Travel","Break","Tips"];
const statuses = ["Planned","Booked","Optional","Check first","Tentative"];
const reservationItems = [
 {
  "group": "booked",
  "name": "Mitsui Garden Hotel Ginza Tsukiji",
  "date": "Dec 24 – Jan 2",
  "time": "Booked",
  "kind": "Hotel",
  "note": "Hotel stay includes the early Dec 25 arrival.",
  "map": "Mitsui Garden Hotel Ginza Tsukiji, Tokyo"
 },
 {
  "group": "booked",
  "name": "Flights to and from Haneda",
  "date": "Dec 25 & Jan 2",
  "time": "Booked",
  "kind": "Flights",
  "note": "Return flight departs Haneda at 6:00 PM JST on Jan 2; confirm terminal from your booking."
 },
 {
  "group": "booked",
  "name": "R Restaurant & Bar — The Gate Hotel Kaminarimon",
  "date": "Dec 28",
  "time": "2:00 PM JST",
  "kind": "Table",
  "note": "Table for two; 13th floor.",
  "map": "THE GATE HOTEL Kaminarimon by HULIC, Asakusa, Tokyo"
 },
 {
  "group": "booked",
  "name": "Sushi Jinsei",
  "date": "Dec 28",
  "time": "7:00 PM JST",
  "kind": "Table",
  "note": "Reservation recorded for Ueno; 8F, Delicious Plaza.",
  "map": "Sushi Jinsei Ueno 6-14-7 Ueno Tokyo"
 },
 {
  "group": "booked",
  "name": "Tokyo Skytree",
  "date": "Dec 30",
  "time": "7:00–7:29 PM JST",
  "kind": "Timed entry",
  "note": "Entry ticket is booked.",
  "map": "Tokyo Skytree Oshiage Tokyo"
 },
 {
  "group": "booked",
  "name": "Sky Restaurant 634",
  "date": "Dec 30",
  "time": "7:30 PM JST",
  "kind": "Table",
  "note": "Dinner for two is booked.",
  "map": "Sky Restaurant 634 Tokyo Skytree"
 },
 {
  "group": "action",
  "name": "Tokyo Christmas Market — Shiba Park",
  "date": "Dec 25",
  "time": "Around 4:30 PM",
  "kind": "Timed entry ticket",
  "note": "Buy a timed-entry ticket for the market’s final day. Same-day entry can be restricted when crowded.",
  "booking": "https://tokyochristmas.net/en/shiba/",
  "bookingLabel": "Official tickets"
 },
 {
  "group": "action",
  "name": "Ramu-chan Yurakucho",
  "date": "Dec 27",
  "time": "Around 6:30 PM",
  "kind": "Restaurant table",
  "note": "Reserve if keeping the self-pour highball and lamb dinner. Confirm the year-end schedule before booking.",
  "booking": "https://ramuchan.jp/yurakucho/",
  "bookingLabel": "Official store & reservation"
 },
 {
  "group": "action",
  "name": "Woodworks Kawagoe — chopstick workshop",
  "date": "Dec 27",
  "time": "Optional",
  "kind": "Workshop",
  "note": "Book only if you want the guided workshop. The listed Sunday booking slot is 10:30–11:00 AM; the itinerary currently has 11:30 as a placeholder. Confirm the holiday opening first.",
  "booking": "https://reserva.be/karakimokkou0143/reserve?mode=service_staff&search_evt_no=91eJwzMbEwNTYGAARaATw",
  "bookingLabel": "Workshop booking"
 },
 {
  "group": "action",
  "name": "Tsukiji Hongwanji Café Tsumugi",
  "date": "Optional breakfast",
  "time": "8:00–10:30 AM",
  "kind": "Breakfast table",
  "note": "Saved breakfast option. The café accepts reservations during its breakfast window.",
  "booking": "https://yoyaku.toreta.in/wacafetsumugi/#/",
  "bookingLabel": "Official breakfast booking"
 },
 {
  "group": "action",
  "name": "Tokyo Yakiniku Inoue Ginza",
  "date": "Dec 29 option",
  "time": "Dinner",
  "kind": "Restaurant table",
  "note": "Reserve if you choose this saved-list dinner option.",
  "booking": "https://www.tablecheck.com/en/shops/yakinikuinoue-ginza/reserve",
  "bookingLabel": "TableCheck"
 },
 {
  "group": "action",
  "name": "teamLab Borderless",
  "date": "Dec 29 option",
  "time": "Evening",
  "kind": "Timed entry ticket",
  "note": "Buy dated, timed tickets if you choose it; tickets can sell out and are not sold at the venue.",
  "booking": "https://www.teamlab.art/e/tokyo/",
  "bookingLabel": "Official tickets"
 },
 {
  "group": "action",
  "name": "Tokyo City View — Roppongi Hills",
  "date": "Dec 29 option",
  "time": "Evening",
  "kind": "Timed entry ticket",
  "note": "Advance timed tickets are recommended. Same-day entry depends on remaining slots.",
  "booking": "https://art-view.roppongihills.com/en/info/",
  "bookingLabel": "Tickets & hours"
 },
 {
  "group": "action",
  "name": "Ginza Music Bar",
  "date": "Dec 29 option",
  "time": "After 7:00 PM",
  "kind": "Bar reservation",
  "note": "Saved listening-bar option. Contact the venue if you want a reservation; a request is not confirmed until they reply.",
  "booking": "https://ginzamusicbar.com/contact",
  "bookingLabel": "Official contact form"
 },
 {
  "group": "action",
  "name": "BAR CROSSING",
  "date": "Dec 26 option",
  "time": "Around 8:30 PM",
  "kind": "Bar table",
  "note": "Saturday Shinjuku option. Reservations are available; book if you want to secure a table.",
  "booking": "https://www.tablecheck.com/en/bar-crossing",
  "bookingLabel": "TableCheck"
 },
 {
  "group": "action",
  "name": "Narukiyo",
  "date": "Dec 29 option",
  "time": "Dinner",
  "kind": "Restaurant table",
  "note": "Shibuya dinner option. Reservations are available; check holiday hours if choosing it.",
  "booking": "https://tabelog.com/en/tokyo/A1303/A130301/13022319/",
  "bookingLabel": "Restaurant details"
 },
 {
  "group": "action",
  "name": "Yakiniku Jambo Hanare",
  "date": "Unscheduled saved option",
  "time": "Dinner",
  "kind": "Restaurant table",
  "note": "Saved Tokyo Food option. The restaurant takes online reservations; book by the day before for some courses.",
  "booking": "https://www.tablecheck.com/en/shops/yakiniku-jambo-hanare/reserve",
  "bookingLabel": "TableCheck"
 },
 {
  "group": "check",
  "name": "SHIBUYA SKY",
  "date": "Dec 31 — tentative",
  "time": "If selected",
  "kind": "Timed entry ticket",
  "note": "Only if you choose this New Year’s Eve option. Adult tickets go on sale up to two weeks ahead and can sell out online; check again around Dec 17.",
  "booking": "https://www.shibuya-scramble-square.com/sky/ticket/",
  "bookingLabel": "Official tickets"
 },
 {
  "group": "check",
  "name": "Zojoji New Year’s Eve bell ringing",
  "date": "Dec 31 — tentative",
  "time": "9:45–11:00 PM",
  "kind": "Limited participation ticket",
  "note": "Only needed if you want to ring the bell. Tickets were distributed at the temple office starting Dec 1; check whether any remain. A temple visit alone does not need this ticket.",
  "booking": "https://www.zojoji.or.jp/event/ev_hatsumoude.html",
  "bookingLabel": "Official event details"
 },
 {
  "group": "check",
  "name": "New Year’s Eve dinner",
  "date": "Dec 31 — tentative",
  "time": "Evening",
  "kind": "Choose a restaurant",
  "note": "The itinerary has no restaurant selected. Pick a place with confirmed holiday hours, then reserve if it takes bookings.",
  "map": "Ginza or Yurakucho restaurants Tokyo"
 },
 {
  "group": "check",
  "name": "New Year’s Day dinner",
  "date": "Jan 1 — tentative",
  "time": "Evening",
  "kind": "Choose a restaurant",
  "note": "The itinerary has no restaurant selected. Check holiday opening and book once you decide where to eat.",
  "map": "Ginza restaurants Tokyo"
 }
];
const keyName = name => name.normalize("NFKC").trim().toLowerCase();
const todayDate = (date, options) => new Intl.DateTimeFormat("en-US", {
  timeZone:"UTC", ...options
}).format(new Date(date + "T12:00:00Z"));
const mapURL = (name, area="") => "https://www.google.com/maps/search/?api=1&query=" +
  encodeURIComponent([name,area,"Japan"].filter(Boolean).join(" "));
function directionsLink(item) {
  if (!item.origin || !item.destination) return "";
  return "https://www.google.com/maps/dir/?" + new URLSearchParams({
    api:"1", origin:item.origin, destination:item.destination, travelmode:item.mode || "transit"
  });
}
function destinationLink(item, place) {
  const directions = directionsLink(item);
  if (directions) return directions;
  if (item.type === "Tips" || item.category === "Tips") return "";
  const {name, map} = item;
  const area = place?.area ?? item.area ?? "";
  const standardMaps = [name, `${name} ${area}`, ...(legacyMapQueries[name] ?? [])];
  if (map && (map.startsWith("http://") || map.startsWith("https://"))) return map;
  if (map && !standardMaps.includes(map)) return mapURL(mapQueries[map] || map);
  if (Object.hasOwn(mapQueries,name)) return mapQueries[name] ? mapURL(mapQueries[name]) : "";
  return area === "Area to check" || item.type === "Break" || item.type === "Travel" && item.end ? "" : mapURL(name,area);
}
const anchor = (link, label) => link ?
  `<a href="${escapeHTML(link)}" target="_blank" rel="noopener noreferrer">${escapeHTML(label)}</a>` : "";

const areaByName = new Map(Object.entries(areaGroups).flatMap(([area, names]) =>
  names.split("|").map(name => [keyName(name), area])));
const places = new Map();
function register(name, category, area, source, url, note="") {
  const key = keyName(name);
  const place = places.get(key) ?? {name, category, area, note:"", sources:{}};
  if (area !== "Area to check") place.area = area;
  if (source === "TikTok") place.category = category;
  if (note && !place.note.includes(note)) place.note = [place.note, note].filter(Boolean).join(" ");
  place.sources[source] = url;
  places.set(key, place);
}
for (const [source,[url, category, names]] of Object.entries(mapLists)) {
  for (const name of names.split("|")) {
    register(name, category, areaByName.get(keyName(name)) ?? "Area to check", source, url, placeNotes[name]);
  }
}
for (const [area,category,path,entries] of tiktokPlaces) {
  for (const entry of entries.split("|")) {
    const [name,note] = entry.split("~");
    register(name,category,area,"TikTok","https://www.tiktok.com/@" + path,note);
  }
}
for (const [area,category,entries] of planIdeas) {
  for (const entry of entries.split("|")) {
    const [name,note] = entry.split("~");
    const existing = places.get(keyName(name));
    if (existing?.area && existing.area !== "Area to check") continue;
    register(name,category,area,"Trip outline",null,note);
  }
}

for (const [name,venue] of Object.entries(breakfastVenues)) {
  register(name,"Food & drink",venue.area,"Breakfast research",venue.url,venue.detail);
}

const storageKey = "tokyo-winter-planner-2026-v2";
const starters = Object.fromEntries(starterDays.map(day => [day.date, day.items.map(
  ([time,name,type,status,note,map,url,end,origin,destination,mode], index) => ({
    id:day.date+"-"+index, time, name, type, status, note, map:map || "", url:url || "", end:end || "", origin:origin || "", destination:destination || "", mode:mode || ""
  }))]));
function logisticsBlocks(dayDate) {
  return (tripTiming[dayDate]?.blocks ?? []).map(
    ([key,time,end,name,type,status,note,origin,destination,mode,url]) => ({
      id:dayDate+"-logistics-"+key, time, end, name, type, status, note, map:"",
      origin:destination ? origin || hotelBase : "", destination:destination || "", mode:mode || "",
      url:url || ""
    })
  );
}
function addTripTiming(plan) {
  if (plan.timingRevision === 1) return plan;
  const originalItems = new Map(Object.values(starters).flat().map(item => [item.id,item]));
  for (const day of starterDays) {
    const updatedItems = plan.items[day.date].map(item => {
      const original = originalItems.get(item.id);
      const update = tripTiming[item.id?.slice(0,10)]?.changes?.[original?.name];
      if (!update || item.name !== original.name) return item;
      const updated = {...item};
      for (const [field,value] of Object.entries(update)) {
        if (field === "end" && item.time !== original.time) continue;
        if (item[field] === original[field] || item[field] == null) updated[field] = value;
      }
      return updated;
    });
    plan.items[day.date] = [...updatedItems,...logisticsBlocks(day.date)];
  }
  plan.timingRevision = 1;
  return plan;
}
function updateSavedMonday(plan) {
  if (plan.mondayRevision === 1) {
    const originals = new Map(logisticsBlocks("2026-12-28").map(stop => [stop.id, stop]));
    for (const items of Object.values(plan.items)) {
      for (const item of items) {
        const stop = originals.get(item.id);
        if (!stop) continue;
        if (item.name === "Afternoon meet-up") item.name = stop.name;
        if (item.note === "Be at your meeting point by 15:15. Keep the rest of the afternoon flexible." ||
            item.note === "Allow 25–35 min to get to the riverside area, plus a buffer to reach the meeting point.") item.note = stop.note;
      }
    }
    return plan;
  }
  const monday = "2026-12-28";
  const currentStops = logisticsBlocks(monday);
  const items = plan.items[monday].filter(item => {
    const previous = previousMondayStops[item.id];
    if (!previous) return true;
    const fields = [item.time,item.name,item.note,item.status,item.map || "",item.url || "",item.end || previous[6],item.type];
    return fields.some((value,index) => value !== previous[index]);
  });
  const existingIds = new Set(items.map(item => item.id));
  plan.items[monday] = [...items,...currentStops.filter(item => !existingIds.has(item.id))];
  plan.mondayRevision = 1;
  return plan;
}
function loadPlan() {
  try {
    const stored = JSON.parse(localStorage.getItem(storageKey));
    if (stored?.items && starterDays.every(day => Array.isArray(stored.items[day.date]))) return updateSavedMonday(addTripTiming(stored));
  } catch {}
  return updateSavedMonday(addTripTiming({items:{...starters}, notes:{}}));
}
const state = loadPlan();
let date = starterDays.some(day => day.date === state.date) ? state.date : starterDays[0].date;
let editing;
let editorURL;
let toastTimer;
function save() {
  state.date = date;
  try {
    localStorage.setItem(storageKey,JSON.stringify(state));
    $("save-state").textContent = "Edits saved in this browser.";
  } catch {
    $("save-state").textContent = "Browser storage is unavailable. Export CSV to keep a copy.";
  }
}
function toast(message) {
  clearTimeout(toastTimer);
  $("toast").textContent = message;
  toastTimer = setTimeout(() => { $("toast").textContent = ""; }, 2800);
}
function chronological(items) {
  return [...items].sort((a,b) => (a.time || "99:99").localeCompare(b.time || "99:99"));
}
function renderDays() {
  $("days").innerHTML = starterDays.map(day => `<button class="date" data-date="${day.date}"
    aria-current="${day.date === date}"><span>${todayDate(day.date,{weekday:"short",month:"short",day:"numeric"})}</span><strong>${escapeHTML(day.short)}</strong></button>`).join("");
}
function timeMinutes(time) {
  const [hours,minutes] = time.split(":").map(Number);
  return hours * 60 + minutes;
}
function timingHint(item, items) {
  if (!item.end || !item.time) return "";
  const minutes = timeMinutes(item.end) - timeMinutes(item.time);
  if (minutes <= 0) return "";
  const next = items.find(other => other.id !== item.id && other.time &&
    other.time >= item.time && other.time < item.end);
  const length = minutes < 60 ? minutes + " min" :
    Math.floor(minutes / 60) + " h" + (minutes % 60 ? " " + minutes % 60 + " min" : "");
  const estimate = directionsLink(item) ? " travel allowance" : "";
  const conflict = next ? ' <span class="timing-warning">Overlaps '+escapeHTML(next.name)+'</span>' : "";
  return `<p class="timing-hint">${escapeHTML(length + estimate)}${conflict}</p>`;
}
function alternativesButton(kind,key) {
  return `<button type="button" class="alternatives-toggle" data-alternative-${kind}="${escapeHTML(key)}"
    aria-haspopup="dialog" aria-controls="alternatives">Alternatives</button>`;
}
function renderTimeline() {
  const day = starterDays.find(entry => entry.date === date);
  $("day-date").textContent = todayDate(date,{weekday:"long",month:"long",day:"numeric"});
  $("day-title").textContent = day.title;
  $("day-summary").textContent = day.summary;
  $("notes").value = state.notes?.[date] ?? "";
  const items = chronological(state.items[date]);
  const stops = items.map(item => {
    const place = places.get(keyName(item.name));
    const official = officialPlaceLinks[item.name];
    const detail = item.url ? redirectedDetailLinks[item.url] || item.url : "";
    const links = [
      anchor(official?.[0] || detail, official?.[1] || "Details"),
      anchor(place?.sources.TikTok,"Saved clip"),
      anchor(officialPlaceLinks[item.map]?.[0],officialPlaceLinks[item.map]?.[1])
    ];
    if (item.name === "Ding Zuyin at Yokohama Bazaar" && item.map !== "Yokohama Bazaar") {
      links.push(anchor(...officialPlaceLinks["Yokohama Bazaar"]));
    }
    if (!destinationLink(item,place)) {
      const original = Object.keys(mapLists).find(key => place?.sources[key]);
      if (original) links.push(anchor(place.sources[original],"Original Maps list"));
    }
    const block = item.end && (item.type === "Travel" || item.type === "Break");
    const route = directionsLink(item);
    return `<article class="stop${block ? item.type === "Break" ? " break-block" : " travel-block" : ""}"><div class="time">${escapeHTML(item.time || "Any time")}${item.end ? `<span class="end-time">to ${escapeHTML(item.end)}</span>` : ""}</div>
      <div><div class="stop-head"><h3>${escapeHTML(item.name)}</h3>
      <span class="status ${item.status.toLowerCase().replaceAll(" ","-")}">${escapeHTML(item.status)}</span></div>
      ${timingHint(item,items)}
      ${item.note ? `<p>${escapeHTML(item.note)}</p>` : ""}
      <div class="stop-actions"><button data-edit="${escapeHTML(item.id)}">Edit / move</button>
      ${alternativesButton("stop",item.id)}
      ${anchor(destinationLink(item,place),(route || item.map?.includes("/maps/dir/")) ? "Open directions" : "Search Maps")}
      ${links.join("")}</div></div></article>`;
  }).join("") || '<p class="empty">No stops yet. Add a saved place or create your own.</p>';
  $("timeline").innerHTML = breakfastPanel(date,items) + stops;
}
function renderReservations() {
  const groups = [
    ["booked","Already booked"],
    ["action","Reserve or buy if you choose it"],
    ["check","Decide or confirm"]
  ];
  $("reservation-list").innerHTML = groups.map(([key,title]) => {
    const items = reservationItems.filter(item => item.group === key);
    return `<section class="reservation-group" aria-labelledby="reservation-${key}">
      <div class="reservation-heading"><h3 id="reservation-${key}">${escapeHTML(title)}</h3><span>${items.length}</span></div>
      <div class="reservation-grid">${items.map(item => `<article class="reservation-card">
        <div class="reservation-card-head"><span class="reservation-kind">${escapeHTML(item.kind)}</span><span class="reservation-date">${escapeHTML(item.date)}</span></div>
        <h4>${escapeHTML(item.name)}</h4>
        <p class="reservation-time">${escapeHTML(item.time)}</p>
        <p>${escapeHTML(item.note)}</p>
        <div class="reservation-actions">${item.booking ? anchor(item.booking,item.bookingLabel || "Booking / details") : ""}${item.map ? anchor(mapURL(item.map),"Maps") : ""}</div>
      </article>`).join("")}</div>
    </section>`;
  }).join("");
}

function breakfastPanel(dayDate,items) {
  const choices = breakfastByDate[dayDate] ?? [];
  if (!choices.length) return "";
  const onDay = new Set(items.map(item => keyName(item.name)));
  const cards = choices.map(([name,timing]) => {
    const venue = breakfastVenues[name];
    const pickUpAhead = dayDate === "2027-01-01" && name === "Kimuraya Sohonten Ginza";
    const added = pickUpAhead ? state.items["2026-12-30"].some(item => keyName(item.name) === keyName(name)) :
      onDay.has(keyName(name));
    const buttonText = pickUpAhead ? "Add Dec 30 pickup" : "Add option";
    return `<article class="breakfast-card">
      <p class="breakfast-style">${escapeHTML(venue.style)} · ${escapeHTML(venue.area)}</p>
      <h4>${escapeHTML(name)}</h4>
      <p>${escapeHTML(venue.detail)}</p>
      <p class="breakfast-timing">${escapeHTML(timing)}</p>
      <div class="place-meta">
        <button type="button" class="add-place" data-breakfast="${escapeHTML(name)}" ${added ? "disabled" : ""}>${added ? "Added" : buttonText}</button>
        ${anchor(mapURL(venue.map),"Search Maps")}
        ${anchor(venue.url,"Menu or hours")}
      </div></article>`;
  }).join("");
  return `<section class="breakfast" aria-label="Breakfast ideas"><h3>Breakfast ideas</h3><div class="breakfast-grid">${cards}</div></section>`;
}
function renderPlaces() {
  const day = starterDays.find(entry => entry.date === date);
  const query = $("search").value.trim().toLowerCase();
  const category = $("category").value;
  const source = $("source").value;
  const nearby = $("nearby").checked;
  const currentNames = new Set(state.items[date].map(item => keyName(item.name)));
  const matches = [...places].filter(([,place]) =>
    (!nearby || day.areas.includes(place.area)) && (!category || place.category === category) &&
    (!source || Object.hasOwn(place.sources,source)) &&
    (!query || [place.name,place.area,place.note].some(value => value.toLowerCase().includes(query))));
  matches.sort(([,a],[,b]) => {
    const areaA = day.areas.indexOf(a.area), areaB = day.areas.indexOf(b.area);
    return (areaA < 0 ? 99 : areaA) - (areaB < 0 ? 99 : areaB) || a.name.localeCompare(b.name);
  });
  $("place-count").textContent = `${matches.length} of ${places.size} ideas`;
  $("place-list").innerHTML = matches.map(([key,place]) => {
    const sourceNames = Object.keys(place.sources);
    const links = sourceNames.map(sourceName => anchor(place.sources[sourceName],sourceName) || escapeHTML(sourceName));
    const official = officialPlaceLinks[place.name];
    if (official) links.unshift(anchor(...official));
    const mapLink = anchor(destinationLink(place),"Search Maps");
    if (mapLink) links.unshift(mapLink);
    const added = currentNames.has(key);
    return `<article class="place"><div class="place-top"><h3>${escapeHTML(place.name)}</h3>
      <button class="add-place" data-place="${escapeHTML(key)}" ${added ? "disabled" : ""}>${added ? "Added" : "Add"}</button></div>
      <p>${escapeHTML(place.area)} · ${escapeHTML(place.category)}</p>
      ${place.note ? `<p>${escapeHTML(place.note)}</p>` : ""}
      <div class="place-meta">${links.join(" · ")} ${alternativesButton("place",key)}</div></article>`;
  }).join("") || '<p class="empty">No matches. Try clearing a filter or searching across all neighborhoods.</p>';
}
function updateDay() {
  $("alternatives").hidePopover();
  renderDays();
  renderTimeline();
  renderPlaces();
  $("days").querySelector('[aria-current="true"]')?.scrollIntoView({block:"nearest",inline:"nearest"});
}

const editor = $("editor");
const form = $("stop-form");
const field = name => form.elements.namedItem(name);
const options = values => values.map(value => `<option>${escapeHTML(value)}</option>`).join("");
$("category").insertAdjacentHTML("beforeend",options(categories));
$("source").insertAdjacentHTML("beforeend",options([...Object.keys(mapLists),"TikTok","Trip outline","Breakfast research"]));
field("type").innerHTML = options(categories);
field("status").innerHTML = options(statuses);
field("date").innerHTML = starterDays.map(day =>
  `<option value="${day.date}">${todayDate(day.date,{weekday:"short",month:"short",day:"numeric"})}</option>`).join("");
$("source-links").innerHTML = [...Object.entries(mapLists).map(([name,[url]]) => [name,url]),["TikTok collection",tiktokCollection]]
  .map(([name,url]) => `<li>${anchor(url,name)}</li>`).join("");

function toggleRouteFields() {
  $("route-fields").hidden = field("type").value !== "Travel";
}
field("type").addEventListener("change",toggleRouteFields);
for (const name of ["time","end"]) field(name).addEventListener("input", () => field("end").setCustomValidity(""));
function openEditor(item, mode) {
  editorURL = item.url || "";
  editing = mode === "edit" ? {id:item.id, date} : null;
  $("editor-heading").textContent = editing ? "Edit stop" : "Add stop";
  $("remove").hidden = !editing;
  field("date").value = date;
  field("time").value = item.time || "";
  field("end").value = item.end || "";
  field("end").setCustomValidity("");
  field("origin").value = item.origin || "";
  field("destination").value = item.destination || "";
  field("mode").value = item.mode || "transit";
  field("name").value = item.name || "";
  field("type").value = item.type || "Sightseeing";
  toggleRouteFields();
  field("status").value = item.status || "Planned";
  field("note").value = item.note || "";
  field("map").value = item.map || "";
  editor.showModal();
}
$("new-stop").addEventListener("click", () => openEditor({}, "new"));
$("cancel").addEventListener("click", () => editor.close());
$("days").addEventListener("click", event => {
  const button = event.target.closest("[data-date]");
  if (!button) return;
  date = button.dataset.date;
  updateDay();
  $("days").querySelector('[aria-current="true"]')?.focus({preventScroll:true});
  save();
});
$("timeline").addEventListener("click", event => {
  const breakfast = event.target.closest("[data-breakfast]");
  if (breakfast) {
    const name = breakfast.dataset.breakfast;
    const venue = breakfastVenues[name];
    const [,timing] = breakfastByDate[date].find(([choice]) => choice === name);
    const pickup = date === "2027-01-01" && name === "Kimuraya Sohonten Ginza";
    openEditor({name,type:"Food & drink",status:"Optional",note:timing+" "+venue.detail,map:venue.map,url:venue.url},"new");
    if (pickup) field("date").value = "2026-12-30";
    return;
  }
  const button = event.target.closest("[data-edit]");
  if (!button) return;
  const item = state.items[date].find(candidate => candidate.id === button.dataset.edit);
  if (item) openEditor(item,"edit");
});
$("place-list").addEventListener("click", event => {
  const button = event.target.closest("[data-place]");
  if (!button) return;
  const place = places.get(button.dataset.place);
  if (place) openEditor({name:place.name,type:place.category,note:place.note},"new");
});
const alternatives = $("alternatives");
let alternativeTrigger;
function relatedPlaces(item, dayAreas) {
  const curated = (alternatePlaces[item.name] ?? [])
    .map(([name,reason]) => ({place:places.get(keyName(name)),reason}))
    .filter(({place}) => place);
  if (curated.length || Object.hasOwn(alternateNotes,item.name) ||
      ["Travel","Break","Tips"].includes(item.type) || item.status === "Booked") return curated;

  const key = keyName(item.name);
  const area = places.get(key)?.area ?? item.area;
  const areas = area && area !== "Area to check" ? [area] : dayAreas;
  const onDay = new Set(state.items[date].map(stop => keyName(stop.name)));
  return [...places.values()]
    .filter(place => place.category === item.type && areas.includes(place.area) &&
      keyName(place.name) !== key && mapQueries[place.name] !== null &&
      !onDay.has(keyName(place.name)) && !place.note.includes("seasonal and listed through"))
    .sort((a,b) => areas.indexOf(a.area) - areas.indexOf(b.area) || a.name.localeCompare(b.name))
    .slice(0,3).map(place => ({place,reason:place.note || "Another saved option in the same area and category."}));
}
function positionAlternatives() {
  if (!alternatives.matches(":popover-open") || !alternativeTrigger?.isConnected) return;
  const rect = alternativeTrigger.getBoundingClientRect();
  const width = alternatives.offsetWidth, height = alternatives.offsetHeight;
  const gap = 8, padding = 12;
  const clamp = (value,min,max) => Math.max(min,Math.min(value,max));
  let left, top;
  if (rect.right + gap + width + padding <= window.innerWidth) {
    left = rect.right + gap;
    top = clamp(rect.top,padding,window.innerHeight - height - padding);
  } else {
    left = clamp(rect.left,padding,window.innerWidth - width - padding);
    top = rect.bottom + height + gap + padding <= window.innerHeight ? rect.bottom + gap :
      Math.max(padding,rect.top - height - gap);
  }
  alternatives.style.left = left+"px";
  alternatives.style.top = top+"px";
}
function showAlternatives(item, trigger) {
  if (alternativeTrigger === trigger && alternatives.matches(":popover-open")) {
    alternatives.hidePopover();
    trigger.focus({preventScroll:true});
    return;
  }
  alternatives.hidePopover();
  alternativeTrigger = trigger;
  const areas = starterDays.find(day => day.date === date).areas;
  const recommendations = relatedPlaces(item,areas);
  const onDay = new Set(state.items[date].map(stop => keyName(stop.name)));
  const note = alternateNotes[item.name];
  $("alternatives-stop").textContent = item.name;
  const cards = recommendations.map(({place,reason}) => {
    const key = keyName(place.name);
    const official = officialPlaceLinks[place.name];
    const source = Object.keys(place.sources).find(key => place.sources[key]);
    const keepBooking = item.status === "Booked" ? " · Before your booking" : "";
    return `<article class="alternate-card"><h3>${escapeHTML(place.name)}</h3>
      <p class="alternate-meta">${escapeHTML(place.area+" · "+place.category+keepBooking)}</p>
      <p>${escapeHTML(reason)}</p>
      <div class="alternate-actions">
        ${onDay.has(key) ? '<span class="alternate-meta">Already on this day</span>' :
          `<button type="button" class="add-place" data-add-alternative="${escapeHTML(key)}">Add option</button>`}
        ${anchor(destinationLink(place),"Search Maps")}
        ${anchor(official?.[0] || place.sources[source],official?.[1] || "Saved source")}
      </div></article>`;
  });
  if (note) cards.push(`<article class="alternate-card"><h3>${escapeHTML(note[0])}</h3>
    <p>${escapeHTML(note[1])}</p>${anchor(note[2],"Route information")}</article>`);
  $("alternatives-content").innerHTML = cards.join("") || `<p>${item.type === "Break" ?
    "Keep this as downtime or use it to catch up if earlier stops run long." :
    "There’s no close match for this stop in your saved places."}</p>`;
  alternatives.showPopover();
  positionAlternatives();
}
document.querySelector("main").addEventListener("click", event => {
  const trigger = event.target.closest("[data-alternative-stop],[data-alternative-place]");
  if (!trigger) return;
  const stop = state.items[date].find(item => item.id === trigger.dataset.alternativeStop);
  const place = places.get(trigger.dataset.alternativePlace);
  const item = stop ?? (place && {...place,type:place.category});
  if (item) showAlternatives(item,trigger);
});
function closeAlternatives() {
  alternatives.hidePopover();
  alternativeTrigger?.focus({preventScroll:true});
}
$("close-alternatives").addEventListener("click",closeAlternatives);
alternatives.addEventListener("keydown", event => {
  if (event.key !== "Escape") return;
  event.preventDefault();
  closeAlternatives();
});
alternatives.addEventListener("click", event => {
  const button = event.target.closest("[data-add-alternative]");
  if (!button) return;
  const place = places.get(button.dataset.addAlternative);
  if (!place) return;
  closeAlternatives();
  openEditor({name:place.name,type:place.category,note:place.note,status:"Optional"},"new");
});
window.addEventListener("resize",positionAlternatives);
window.addEventListener("scroll",positionAlternatives,{passive:true,capture:true});
for (const id of ["search","category","source","nearby"]) $(id).addEventListener("input",() => { alternatives.hidePopover(); renderPlaces(); });
$("notes").addEventListener("input", event => {
  state.notes ??= {};
  state.notes[date] = event.target.value;
  save();
});
form.addEventListener("submit", event => {
  event.preventDefault();
  const name = field("name").value.trim();
  if (!name) { field("name").focus(); return; }
  const time = field("time").value;
  const end = field("end").value;
  if (end && (!time || end <= time)) {
    field("end").setCustomValidity("Enter a start time and an end time later on the same day.");
    field("end").reportValidity();
    return;
  }
  const target = field("date").value;
  const transit = field("type").value === "Travel";
  const prior = editing && state.items[editing.date].find(item => item.id === editing.id);
  const item = {id:prior?.id || crypto.randomUUID(), name, time,end,
    origin:transit ? field("origin").value.trim() : "",
    destination:transit ? field("destination").value.trim() : "",
    mode:transit ? field("mode").value : "",
    type:field("type").value, status:field("status").value,
    note:field("note").value.trim(), map:field("map").value.trim(), url:editorURL};
  if (prior && target === editing.date) {
    state.items[target] = state.items[target].map(candidate => candidate.id === prior.id ? item : candidate);
  } else {
    if (prior) state.items[editing.date] = state.items[editing.date].filter(candidate => candidate.id !== prior.id);
    state.items[target].push(item);
  }
  date = target;
  editor.close();
  save();
  updateDay();
  toast(prior ? "Stop updated." : "Stop added.");
});
$("remove").addEventListener("click", () => {
  if (!editing) return;
  const index = state.items[editing.date].findIndex(item => item.id === editing.id);
  if (index < 0) return;
  const [removed] = state.items[editing.date].splice(index,1);
  const originalDate = editing.date;
  editor.close();
  save();
  updateDay();
  toast("Stop removed. ");
  const undo = document.createElement("button");
  undo.className = "outline";
  undo.textContent = "Undo";
  undo.addEventListener("click", () => {
    state.items[originalDate].splice(index,0,removed);
    save();
    updateDay();
    toast("Stop restored.");
  },{once:true});
  $("toast").append(undo);
});
$("export").addEventListener("click", () => {
  const rows = [["Date (JST)","Day","Start (JST)","End (JST)","Stop","Category","Status","Stop notes","Day notes","Google Maps"]];
  for (const day of starterDays) {
    const items = chronological(state.items[day.date]);
    if (!items.length) rows.push([day.date,day.short,"","","","","","",state.notes?.[day.date] || "",""]);
    for (const item of items) {
      rows.push([day.date,day.short,item.time,item.end || "",item.name,item.type,item.status,item.note,
        state.notes?.[day.date] || "",destinationLink(item,places.get(keyName(item.name)))]);
    }
  }
  const csv = rows.map(row => row.map(value => {
    const safe = /^[=+@\-\t\r]/.test(value) ? "'"+value : value;
    return '"'+safe.replaceAll('"','""')+'"';
  }).join(",")).join("\r\n");
  const url = URL.createObjectURL(new Blob(["\ufeff",csv],{type:"text/csv;charset=utf-8"}));
  const download = document.createElement("a");
  download.href = url;
  download.download = "Tokyo-Winter-Itinerary.csv";
  download.click();
  setTimeout(() => URL.revokeObjectURL(url),2000);
  toast("Itinerary exported.");
});
const personalPacking = {
  passport: "Passport",
  wallet: "Payment card, yen and transit card or mobile pass",
  phone: "Phone, charging cable and Japan data plan",
  care: "Daily medicines, glasses or contacts as needed",
  toiletries: "Toothbrush, deodorant and personal toiletries",
  coat: "1 warm, wind-resistant coat",
  thermals: "2 thermal tops and 1 thermal bottom",
  shirts: "5 everyday tops for layering",
  knits: "2 sweaters or fleeces",
  pants: "2 pairs of comfortable pants",
  underwear: "9 pairs of underwear",
  socks: "9 pairs of socks, including 2 warm pairs",
  sleep: "1 set of sleepwear",
  shoes: "Broken-in walking shoes with good grip",
  accessories: "Gloves, scarf and a warm hat",
  skin: "Lip balm, moisturizer and sunscreen"
};

const packingLists = {
  him: {title: "For him", items: {
    ...personalPacking,
    dinner: "1 collared shirt or fine knit and tailored trousers for Dec 28 and 30",
    dressShoes: "Comfortable dress shoes or ankle boots",
    shave: "Shaving or grooming kit, if needed"
  }},
  her: {title: "For her", items: {
    ...personalPacking,
    dinner: "1 knit dress with warm tights or a blouse with tailored trousers for Dec 28 and 30",
    dressShoes: "Walkable dress boots or flats",
    bras: "2–3 bras or bralettes, if worn",
    personal: "Hair care and period supplies as needed"
  }},
  shared: {title: "Shared essentials", items: {
    travel: "Flight and hotel details saved offline on both phones",
    tickets: "Restaurant confirmations and Skytree QR codes saved offline",
    power: "Multiport charger and any plug adapters needed for Japan’s two flat pins",
    battery: "Charged power bank in your carry-on",
    cash: "Small yen bills and coin pouch for market stalls and shrines",
    bag: "Small day bag for Tsukiji and Chinatown",
    rain: "2 compact umbrellas or packable rain shells",
    feet: "Blister patches and bandages for long walks",
    hygiene: "Pocket tissues, hand towels and wipes",
    warmth: "Hand warmers for Shiba Park and New Year’s Eve",
    tote: "Foldable shopping tote for Ginza and Harajuku",
    luggage: "Laundry bag and spare suitcase room for purchases"
  }}
};

function renderPacking() {
  const lists = $("packing-lists");
  lists.innerHTML = Object.entries(packingLists).map(([person, list]) => {
    const rows = Object.entries(list.items).map(([key, label]) => {
      const id = person + "-" + key;
      const checked = state.packing?.[id] ? "checked" : "";
      return `<label><input type="checkbox" value="${id}" ${checked}><span>${escapeHTML(label)}</span></label>`;
    });
    return `<section class="packing-card">
      <div class="reservation-heading"><h3>${list.title}</h3><span></span></div>
      ${rows.join("")}
    </section>`;
  }).join("");
  updatePackingProgress();
}

function updatePackingProgress() {
  const lists = $("packing-lists");
  for (const card of lists.children) {
    const packed = card.querySelectorAll("input:checked").length;
    card.querySelector(".reservation-heading span").textContent = packed + " / " + card.querySelectorAll("input").length;
  }
  const total = lists.querySelectorAll("input").length;
  const done = lists.querySelectorAll("input:checked").length;
  $("packing-total").textContent = done + " of " + total + " checked";
  $("packing-progress").max = total;
  $("packing-progress").value = done;
}

$("packing-lists").addEventListener("change", event => {
  const box = event.target;
  state.packing ??= {};
  state.packing[box.value] = box.checked;
  updatePackingProgress();
  save();
});

function showPlannerPage() {
  const tabs = [...$("page-tabs").querySelectorAll("[data-page]")];
  const active = tabs.find(tab => tab.dataset.page === location.hash.slice(1)) || tabs[0];
  for (const tab of tabs) {
    tab.setAttribute("aria-current", String(tab === active));
    $(tab.dataset.page + "-view").hidden = tab !== active;
  }
  if (active.dataset.page === "reservations") renderReservations();
  if (active.dataset.page === "packing") renderPacking();
}

$("page-tabs").addEventListener("click", event => {
  const button = event.target.closest("[data-page]");
  if (button) location.hash = button.dataset.page;
});
window.addEventListener("hashchange", showPlannerPage);
updateDay();
showPlannerPage();
