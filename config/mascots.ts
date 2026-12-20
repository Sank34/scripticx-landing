export const mascotPath = "/brand/mascots";
const builderRevision = "?v=97611069";
export const stickerPack = mascotPath + "/scripticx-stickers.zip" + builderRevision;
export const brandKit = "/brand/scripticx-brand-kit.zip" + builderRevision;

export function stickerUrl(id: string, format: "svg" | "png") {
  const revision = id === "robotrix-builder" ? builderRevision : "";
  return `${mascotPath}/${id}.${format}${revision}`;
}

export const stickers = [
  {
    id: "mousey-astronaut",
    character: "Mousey",
    ro: { title: "Mousey astronaut", story: "A luat o singură felie de cașcaval pentru drum. Acum are un satelit." },
    en: { title: "Astronaut Mousey", story: "He packed one slice of cheese for the trip. Now he has a satellite." },
  },
  {
    id: "robotrix-builder",
    character: "Robotrix",
    ro: { title: "Robotrix pe șantier", story: "I-am spus că avem de construit un site. A venit cu cască și o cheie de 13." },
    en: { title: "Builder Robotrix", story: "We told him we were building a website. He brought a hard hat and a 13 mm wrench." },
  },
  {
    id: "mousey-sleep",
    character: "Mousey",
    ro: { title: "Încă cinci minute", story: "Mousey a scris 842 de litere Z în somn. Programul încă merge." },
    en: { title: "Five more minutes", story: "Mousey typed 842 Zs in his sleep. The program still runs." },
  },
  {
    id: "robotrix-repair",
    character: "Robotrix",
    ro: { title: "Era de la cablu", story: "După două ore de depanare, Robotrix a descoperit și celălalt capăt." },
    en: { title: "It was the cable", story: "Two hours into debugging, Robotrix found the other end." },
  },
  {
    id: "mousey-halloween",
    character: "Mousey",
    ro: { title: "Halloween cu Mousey", story: "Pentru prima dată anul ăsta, nimeni nu l-a întrebat de ce poartă pălăria." },
    en: { title: "Trick or squeak", story: "For the first time all year, nobody asked about the hat." },
  },
  {
    id: "robotrix-christmas",
    character: "Robotrix",
    ro: { title: "Crăciun cu Robotrix", story: "Robotrix a împachetat cadoul de trei ori. Tot se aude cum piuie." },
    en: { title: "A very merry beep", story: "Robotrix wrapped the Christmas present three times. You can still hear it beeping." },
  },
  {
    id: "mousey-school",
    character: "Mousey",
    ro: { title: "Prima zi de școală", story: "Pe prima pagină a caietului scrie „Informatică”. Pe a doua e harta drumului spre cantină." },
    en: { title: "Back to school", story: "Page one says “Computer Science”. Page two is a map to the cafeteria." },
  },
  {
    id: "robotrix-skate",
    character: "Robotrix",
    ro: { title: "Pe patru roți", story: "Robotrix a terminat funcția de accelerare. Mousey încă lucrează la frâne." },
    en: { title: "On four wheels", story: "Robotrix finished the acceleration code. Mousey is still working on the brakes." },
  },
] as const;
