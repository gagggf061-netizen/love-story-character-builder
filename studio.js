// Love Story Video Studio — Template mode, AI Story/Script/Voice Wizard, and MP4 Exporter.
// Uses window.LoveCharacterBuilder so the exact 3D style, outfits, scenes, and camera framing stay intact.

const root = document.getElementById('videoStudioRoot');
if (!root) {
  throw new Error('videoStudioRoot missing');
}

const SCENE_LABELS = {
  wedding: 'Хуримын нар жаргах',
  beach: 'Далайн эрэг',
  night: 'Одтой шөнө',
  sakura: 'Сакура цэцэг',
  garden: 'Цэцэрлэг',
  snow: 'Өвлийн цас',
  city: 'Хотын үдэш',
  purple: 'Ягаан тайз',
  tree: 'Гацууртай сцен',
};

const POSE_LABELS = {
  bench: 'Сандал дээр суух',
  proposal: 'Бөгж барих',
  hug: 'Тэврэх',
  holding: 'Хөтлөлцөх',
  dance: 'Бүжиглэх',
  wave: 'Гар даллах',
  titanic: 'Титаник',
  gift: 'Бэлэг өгөх',
  family: 'Гэр бүл',
  armsup: 'Гараа өргөх',
};

const CAMERA_LABELS = {
  wide: 'Өргөн план',
  closeupA: 'Ойрхон · 1-р дүр',
  closeupB: 'Ойрхон · 2-р дүр',
  overShoulder: 'Мөр давуулсан',
  orbit: 'Тойрох камер',
  lowHero: 'Доороос харсан',
  topRomantic: 'Дээрээс харсан',
  sideProfile: 'Хажуугийн өнцөг',
  zoomIn: 'Аажим ойртох',
};

const CAMERA_SHOTS = {
  wide: {
    from: [0, 2.55, 8.6],
    to: [0, 2.45, 7.9],
    look: [0, 1.72, 0],
    rotFrom: -0.06,
    rotTo: 0.06,
  },
  closeupA: {
    from: [-0.85, 2.18, 4.45],
    to: [-0.58, 2.12, 3.85],
    look: [-0.52, 1.92, 0],
    rotFrom: -0.08,
    rotTo: 0.02,
  },
  closeupB: {
    from: [0.85, 2.18, 4.45],
    to: [0.58, 2.12, 3.85],
    look: [0.52, 1.92, 0],
    rotFrom: 0.08,
    rotTo: -0.02,
  },
  overShoulder: {
    from: [1.45, 2.35, 5.2],
    to: [1.05, 2.2, 4.55],
    look: [-0.45, 1.85, 0],
    rotFrom: 0.14,
    rotTo: 0.24,
  },
  orbit: {
    from: [0, 2.55, 7.7],
    to: [0, 2.35, 7.1],
    look: [0, 1.75, 0],
    rotFrom: -0.48,
    rotTo: 0.48,
  },
  lowHero: {
    from: [0, 1.45, 7.2],
    to: [0, 1.75, 6.4],
    look: [0, 2.02, 0],
    rotFrom: -0.05,
    rotTo: 0.05,
  },
  topRomantic: {
    from: [0, 4.6, 7.5],
    to: [0, 3.65, 6.9],
    look: [0, 1.4, 0],
    rotFrom: -0.18,
    rotTo: 0.18,
  },
  sideProfile: {
    from: [0.1, 2.15, 6.4],
    to: [0.0, 2.1, 5.75],
    look: [0, 1.82, 0],
    rotFrom: 0.72,
    rotTo: 0.92,
  },
  zoomIn: {
    from: [0, 2.45, 8.2],
    to: [0, 2.05, 4.9],
    look: [0, 1.86, 0],
    rotFrom: 0,
    rotTo: 0.04,
  },
};

const TOPIC_PRESETS = [
  'Анхны болзоо ба ичимхий инээмсэглэл',
  'Одтой шөнө хайраа илчилсэн түүх',
  'Хуримын санал ба амлалт',
  'Өвлийн цасан дундах гэнэтийн учрал',
  'Сакура цэцгийн дор дахин уулзсан нь',
  'Бидний нэг жилийн ойн дурсамж',
];

const BUILTIN_TEMPLATES = [
  {
    id: 'tpl_winter_love',
    title: 'Дурлачихсан',
    subtitle: 'Цастай болзоо',
    badge: '★ 5.0',
    scene: 'snow',
    image: '/assets/cards/winter_love.jpg',
    durationLabel: '~20 сек',
    charsSummary: '2 дүр · Охин, Хүү (куртик, ороолттой)',
    voiceSummary: 'Эмэгтэй зөөлөн · Эрэгтэй найрсаг · Өгүүлэгч',
    effectSummary: 'Цас, зүрхэн гэрэл · Ойрхон камер · Шар хадмал',
    desc: 'Гэрлэн зүүлттэй цастай гудамжинд санаандгүй таарч, сэтгэлээ илчлэх хөөрхөн богино reel загвар.',
    stories: [
      {
        id: 'wl_tea',
        topic: 'Сэдэв: Анхны учрал',
        title: 'Халуун цайны болзоо',
        mood: 'Хөөрхөн · Дулаан',
        summary: 'Даарч зогссон {{NAME_0}}-д {{NAME_1}} дуртай халуун цайг нь авчирч сэтгэлээ илчилнэ.',
        lines: [
          { speakerId: 'narrator', emotion: 'warm', text: 'Цас зөөлөн хаялсан тэр орой {{NAME_0}} ба {{NAME_1}} дахин тааралдлаа.', scene: 'snow', pose: 'wave', cameraAngle: 'wide', durationSec: 4.0 },
          { speakerId: 'char1', emotion: 'shy', text: '{{NAME_0}}! Чиний хацар бүр улайчихжээ, халуун цай авах уу?', scene: 'snow', pose: 'gift', cameraAngle: 'closeupB', durationSec: 4.0 },
          { speakerId: 'char0', emotion: 'excited', text: 'Хөөх, чи яаж миний дуртай цайг мэдээд авчирсан юм бэ?', scene: 'snow', pose: 'gift', cameraAngle: 'closeupA', durationSec: 3.8 },
          { speakerId: 'char1', emotion: 'romantic', text: 'Учир нь би чамд бүр эхнээсээ… дурлачихсан юм аа!', scene: 'snow', pose: 'holding', cameraAngle: 'zoomIn', durationSec: 4.2 },
          { speakerId: 'char0', emotion: 'happy', text: 'Би ч бас! Одоо гарыг минь битгий тавиарай!', scene: 'snow', pose: 'hug', cameraAngle: 'orbit', durationSec: 3.8 },
        ],
      },
      {
        id: 'wl_scarf',
        topic: 'Сэдэв: Халамж ба хайр',
        title: 'Ороолтны амлалт',
        mood: 'Романтик · Ичимхий',
        summary: 'Хүйтэн салхинд өөрийнхөө ороолтыг зүүж өгөөд өвөл бүр хамт байхаа амлана.',
        lines: [
          { speakerId: 'narrator', emotion: 'whisper', text: 'Өвлийн анхны цас будрахад гудамжны гэрлүүд алтан өнгөөр гялалзаж байлаа.', scene: 'snow', pose: 'holding', cameraAngle: 'wide', durationSec: 4.0 },
          { speakerId: 'char0', emotion: 'shy', text: 'Яагаад өнөөдөр ийм их даараад байгаа юм бол оо…', scene: 'snow', pose: 'wave', cameraAngle: 'closeupA', durationSec: 3.6 },
          { speakerId: 'char1', emotion: 'warm', text: 'Май, миний ороолтыг зүүчих. Чамайг дааруулмааргүй байна, {{NAME_0}}.', scene: 'snow', pose: 'gift', cameraAngle: 'closeupB', durationSec: 4.2 },
          { speakerId: 'char0', emotion: 'romantic', text: 'Чи минь ийм дулаахан байхад өвөл ч зун шиг санагдах юм.', scene: 'snow', pose: 'hug', cameraAngle: 'zoomIn', durationSec: 4.2 },
        ],
      },
      {
        id: 'wl_first_snow',
        topic: 'Сэдэв: Хүсэл биелэх нь',
        title: 'Анхны цасан дээрх хүсэл',
        mood: 'Үлгэр мэт · Баяртай',
        summary: 'Анхны цаснаар хамт зогсохдоо хэлсэн нууц хүсэл нь яг тэр мөчид биелнэ.',
        lines: [
          { speakerId: 'char0', emotion: 'happy', text: '{{NAME_1}}, хараач! Анхны цас орж байна, хурдан хүслээ шивнэе!', scene: 'snow', pose: 'armsup', cameraAngle: 'lowHero', durationSec: 4.0 },
          { speakerId: 'char1', emotion: 'playful', text: 'Миний хүсэл аль хэдийн биелчихсэн юм чинь.', scene: 'snow', pose: 'wave', cameraAngle: 'closeupB', durationSec: 3.8 },
          { speakerId: 'char0', emotion: 'shy', text: 'Тийм үү? Ямар хүсэл байсан юм бэ?', scene: 'snow', pose: 'holding', cameraAngle: 'closeupA', durationSec: 3.6 },
          { speakerId: 'char1', emotion: 'romantic', text: 'Жил бүрийн анхны цасыг яг чамтай хамт харахыг хүссэн юм аа.', scene: 'snow', pose: 'hug', cameraAngle: 'orbit', durationSec: 4.4 },
        ],
      },
    ],
    lines: [],
  },
  {
    id: 'tpl_wedding',
    title: 'Хурим',
    subtitle: 'Нар жаргах амлалт',
    badge: '★ 4.9',
    scene: 'wedding',
    image: '/assets/cards/wedding.jpg',
    durationLabel: '~21 сек',
    charsSummary: '2 дүр · Сүйт бүсгүй, Сүйт залуу',
    voiceSummary: 'Эмэгтэй зөөлөн · Эрэгтэй гүн · Өгүүлэгч',
    effectSummary: 'Нар жаргах гэрэл · Бөгж барих · Тойрох камер',
    desc: 'Нар жаргах хуримын арк дор бөгж барьж, насан туршийн амлалт өгөх романтик видео загвар.',
    stories: [
      {
        id: 'wd_proposal',
        topic: 'Сэдэв: Хуримын санал',
        title: 'Нар жаргах амлалт',
        mood: 'Романтик · Драматик',
        summary: 'Алтан нар жаргах арк дор өвдөг сөгдөж бөгж барин амлалт өгөх сонгодог түүх.',
        lines: [
          { speakerId: 'narrator', emotion: 'warm', text: '{{NAME_0}} болон {{NAME_1}} хоёрын хамгийн гэрэлтэй өдөр ингэж эхэлсэн юм.', scene: 'wedding', pose: 'holding', cameraAngle: 'wide', durationSec: 4.2 },
          { speakerId: 'char1', emotion: 'romantic', text: '{{NAME_0}}, чамтай учирснаас хойш миний өдөр бүр нар шиг дулаахан болсон.', scene: 'wedding', pose: 'holding', cameraAngle: 'closeupB', durationSec: 4.4 },
          { speakerId: 'char0', emotion: 'shy', text: 'Чи минь ийм үг хэлэхээр зүрх бүр хурдан цохилоод байна шүү…', scene: 'wedding', pose: 'holding', cameraAngle: 'closeupA', durationSec: 4.0 },
          { speakerId: 'char1', emotion: 'dramatic', text: 'Надад үлдсэн бүх амьдралаа чамтай хамт туулахыг зөвшөөрөх үү?', scene: 'wedding', pose: 'proposal', cameraAngle: 'sideProfile', durationSec: 4.5 },
          { speakerId: 'char0', emotion: 'happy', text: 'Тэгье ээ, мянган удаа тийм! Би чамд маш их хайртай!', scene: 'wedding', pose: 'hug', cameraAngle: 'orbit', durationSec: 4.2 },
        ],
      },
      {
        id: 'wd_vows',
        topic: 'Сэдэв: Тангараг өргөх',
        title: 'Бидний үүрдийн тангараг',
        mood: 'Сэтгэл хөдөлгөм · Дулаан',
        summary: 'Инээд, нулимс дүүрэн өнгөрсөн дурсамжаа дурсаад нэг нэгэндээ тангараг өргөнө.',
        lines: [
          { speakerId: 'narrator', emotion: 'warm', text: 'Өнөөдөр тэдний хайрын түүх шинэ бүлгээр эхэлж байна.', scene: 'wedding', pose: 'holding', cameraAngle: 'topRomantic', durationSec: 4.0 },
          { speakerId: 'char0', emotion: 'warm', text: 'Өдөр бүрийн инээмсэглэл, жижигхэн маргаан бүхэнд чи миний талд байсанд баярлалаа.', scene: 'wedding', pose: 'holding', cameraAngle: 'closeupA', durationSec: 4.5 },
          { speakerId: 'char1', emotion: 'romantic', text: 'Насаараа чиний гарыг атгаж, чамайг хамгаалж явна гэдгээ амлая.', scene: 'wedding', pose: 'gift', cameraAngle: 'closeupB', durationSec: 4.3 },
          { speakerId: 'char0', emotion: 'happy', text: 'Одоо бид нэг гэр бүл боллоо, {{NAME_1}}!', scene: 'wedding', pose: 'hug', cameraAngle: 'zoomIn', durationSec: 3.9 },
        ],
      },
      {
        id: 'wd_dance',
        topic: 'Сэдэв: Анхны бүжиг',
        title: 'Сүйт бүсгүйн бүжиг',
        mood: 'Баяртай · Хөнгөн',
        summary: 'Хуримын гэрлэн чимэглэл дор хоёр дүр анхны бүжгээ хийн баяр хөөрөө хуваалцана.',
        lines: [
          { speakerId: 'char1', emotion: 'playful', text: 'Энэ оройны хамгийн үзэсгэлэнтэй бүсгүйтэй бүжиглэж болох уу?', scene: 'wedding', pose: 'dance', cameraAngle: 'wide', durationSec: 4.0 },
          { speakerId: 'char0', emotion: 'happy', text: 'Мэдээж! Гэхдээ хөл дээр минь битгий гишгээрэй шүү!', scene: 'wedding', pose: 'dance', cameraAngle: 'closeupA', durationSec: 3.8 },
          { speakerId: 'char1', emotion: 'romantic', text: 'Чамтай бүжиглэх бүрд дэлхий зогсох шиг санагддаг.', scene: 'wedding', pose: 'hug', cameraAngle: 'orbit', durationSec: 4.2 },
          { speakerId: 'narrator', emotion: 'warm', text: 'Тэдний инээд нар жаргатал цуурайтаж байлаа.', scene: 'wedding', pose: 'holding', cameraAngle: 'lowHero', durationSec: 3.8 },
        ],
      },
    ],
    lines: [],
  },
  {
    id: 'tpl_night',
    title: 'Одтой шөнө',
    subtitle: 'Сарны гэрэлт болзоо',
    badge: '★ 4.9',
    scene: 'night',
    image: '/assets/cards/starry_night.jpg',
    durationLabel: '~21 сек',
    charsSummary: '2 дүр · Охин, Хүү (болзооны хувцастай)',
    voiceSummary: 'Эмэгтэй уянгын · Эрэгтэй найрсаг · Шивнээ',
    effectSummary: 'Одны гялалзаа · Сарны туяа · Дээрээс камер',
    desc: 'Сарны гэрэл, оддын дор хоёр дүр хөтлөлцөн сэтгэлээ нээх зөөлөн романтик загвар.',
    stories: [
      {
        id: 'nt_stars',
        topic: 'Сэдэв: Оддын дорх шивнээ',
        title: 'Хамгийн тод од',
        mood: 'Уянгын · Романтик',
        summary: 'Шөнийн тэнгэр ширтэн суухдаа {{NAME_1}} хамгийн тод од нь чи гэж хэлнэ.',
        lines: [
          { speakerId: 'narrator', emotion: 'whisper', text: 'Оддоор дүүрэн тэр шөнө тэд юу ч яриагүй ч бүхнийг ойлгосон.', scene: 'night', pose: 'bench', cameraAngle: 'topRomantic', durationSec: 4.4 },
          { speakerId: 'char0', emotion: 'warm', text: '{{NAME_1}}, тэнгэрийн одыг хар даа, бүгд бидэнд зориулж гэрэлтэх шиг.', scene: 'night', pose: 'bench', cameraAngle: 'closeupA', durationSec: 4.3 },
          { speakerId: 'char1', emotion: 'romantic', text: 'Харин миний хувьд хамгийн тод од нь яг хажууд минь сууж байгаа чи, {{NAME_0}}.', scene: 'night', pose: 'holding', cameraAngle: 'closeupB', durationSec: 4.6 },
          { speakerId: 'char0', emotion: 'playful', text: 'Өө чи бүр ийм уянгын болчихсон юм уу? Дахиад хэл дээ!', scene: 'night', pose: 'wave', cameraAngle: 'overShoulder', durationSec: 4.0 },
          { speakerId: 'narrator', emotion: 'warm', text: 'Тэр шөнөөс хойш тэдний түүх хэзээ ч тасраагүй.', scene: 'night', pose: 'hug', cameraAngle: 'zoomIn', durationSec: 4.0 },
        ],
      },
      {
        id: 'nt_confess',
        topic: 'Сэдэв: Сэтгэлээ илчлэх',
        title: 'Сарны гэрэл дэх захидал',
        mood: 'Ичимхий · Драматик',
        summary: 'Удаан нуусан мэдрэмжээ сарны гэрэл дор анх удаа зориглон хэлэх мөч.',
        lines: [
          { speakerId: 'char1', emotion: 'shy', text: '{{NAME_0}}, чамд нэг чухал зүйл хэлэх гээд удаан бэлдсэн юм…', scene: 'night', pose: 'wave', cameraAngle: 'closeupB', durationSec: 4.2 },
          { speakerId: 'char0', emotion: 'warm', text: 'Сонсож байна аа, тайван хэлээрэй.', scene: 'night', pose: 'bench', cameraAngle: 'closeupA', durationSec: 3.6 },
          { speakerId: 'char1', emotion: 'dramatic', text: 'Чи миний өдөр бүрийн бодол, орой бүрийн тайвшрал болчихсон.', scene: 'night', pose: 'gift', cameraAngle: 'zoomIn', durationSec: 4.3 },
          { speakerId: 'char0', emotion: 'happy', text: 'Би яг энэ үгийг сонсохыг хүлээж байсан юм шүү дээ!', scene: 'night', pose: 'hug', cameraAngle: 'orbit', durationSec: 4.0 },
        ],
      },
      {
        id: 'nt_wish',
        topic: 'Сэдэв: Харвах од',
        title: 'Хамтдаа хүссэн шөнө',
        mood: 'Үлгэр мэт · Зөөлөн',
        summary: 'Харвах одыг хамт хараад ирээдүйн гэрэлтэй өдрүүдээ мөрөөднө.',
        lines: [
          { speakerId: 'char0', emotion: 'excited', text: 'Хараач! Харвах од! Хурдан нүдээ ань!', scene: 'night', pose: 'armsup', cameraAngle: 'wide', durationSec: 3.7 },
          { speakerId: 'char1', emotion: 'warm', text: 'Би хэзээ ч чамаас холдохгүй байхыг хүслээ.', scene: 'night', pose: 'holding', cameraAngle: 'closeupB', durationSec: 4.0 },
          { speakerId: 'char0', emotion: 'romantic', text: 'Сонин юм аа… би ч бас яг адилхан хүсэл шивнэлээ.', scene: 'night', pose: 'hug', cameraAngle: 'sideProfile', durationSec: 4.2 },
        ],
      },
    ],
    lines: [],
  },
  {
    id: 'tpl_sakura',
    title: 'Сакура',
    subtitle: 'Хаврын бэлэг',
    badge: '3D',
    scene: 'sakura',
    image: '/assets/cards/sakura.jpg',
    durationLabel: '~20 сек',
    charsSummary: '2 дүр · Охин, Хүү (хаврын гоёлтой)',
    voiceSummary: 'Эмэгтэй цовоо · Эрэгтэй залуу · Өгүүлэгч',
    effectSummary: 'Ягаан дэлбээ · Бэлэг өгөх · Бүжгийн камер',
    desc: 'Ягаан дэлбээнүүд хийсэх сакура моддын дор гэнэтийн бэлэг, бүжигтэй уулзалт.',
    stories: [
      {
        id: 'sk_gift',
        topic: 'Сэдэв: Гэнэтийн бэлэг',
        title: 'Дэлбээ дундах бэлэг',
        mood: 'Догдолсон · Баяртай',
        summary: 'Хаврын анхны уулзалт дээр {{NAME_1}} гэнэтийн бэлэг өгөөд хамт бүжиглэнэ.',
        lines: [
          { speakerId: 'narrator', emotion: 'happy', text: 'Хаврын зөөлөн салхинд сакура дэлбээлэх тэр мөчид тэд дахин уулзлаа.', scene: 'sakura', pose: 'wave', cameraAngle: 'wide', durationSec: 4.2 },
          { speakerId: 'char1', emotion: 'excited', text: '{{NAME_0}}! Чамд зориулж жижигхэн бэлэг авчирлаа!', scene: 'sakura', pose: 'gift', cameraAngle: 'lowHero', durationSec: 3.8 },
          { speakerId: 'char0', emotion: 'excited', text: 'Хөөх, үнэхээр хөөрхөн юм аа! Баярлалаа, {{NAME_1}}!', scene: 'sakura', pose: 'gift', cameraAngle: 'closeupA', durationSec: 3.8 },
          { speakerId: 'char1', emotion: 'playful', text: 'Одоо энэ дэлбээнүүдийн дор хамтдаа бүжиглэх үү?', scene: 'sakura', pose: 'dance', cameraAngle: 'orbit', durationSec: 4.0 },
          { speakerId: 'char0', emotion: 'romantic', text: 'Тийм ээ, цаг хугацаа яг энд зогсоосой…', scene: 'sakura', pose: 'hug', cameraAngle: 'zoomIn', durationSec: 4.0 },
        ],
      },
      {
        id: 'sk_reunion',
        topic: 'Сэдэв: Дахин уулзалт',
        title: 'Жилийн дараах хавар',
        mood: 'Уянгын · Дулаан',
        summary: 'Өнгөрсөн хаврын болзоогоо амлалт ёсоор яг сакура моддын дор давтана.',
        lines: [
          { speakerId: 'narrator', emotion: 'warm', text: 'Яг нэг жилийн өмнө тэд энд дахин уулзана гэж амласан юм.', scene: 'sakura', pose: 'wave', cameraAngle: 'topRomantic', durationSec: 4.0 },
          { speakerId: 'char0', emotion: 'happy', text: 'Чи үнэхээр ирсэн байна шүү, {{NAME_1}}!', scene: 'sakura', pose: 'armsup', cameraAngle: 'closeupA', durationSec: 3.6 },
          { speakerId: 'char1', emotion: 'romantic', text: 'Чамд өгсөн амлалтаа би хэзээ ч мартахгүй ээ.', scene: 'sakura', pose: 'hug', cameraAngle: 'closeupB', durationSec: 4.0 },
        ],
      },
      {
        id: 'sk_photo',
        topic: 'Сэдэв: Дурсамж хадгалах',
        title: 'Хаврын инээмсэглэл',
        mood: 'Тоглоомтой · Хөөрхөн',
        summary: 'Дэлбээнүүд хийсэх хооронд хөөрхөн тоглож, хамтдаа инээлдэх богино түүх.',
        lines: [
          { speakerId: 'char0', emotion: 'playful', text: '{{NAME_1}}, үсэнд чинь сакурагийн дэлбээ наалдчихжээ!', scene: 'sakura', pose: 'wave', cameraAngle: 'closeupA', durationSec: 3.9 },
          { speakerId: 'char1', emotion: 'happy', text: 'Тэгвэл чи л авч өг дөө, өөрөө олохгүй байна.', scene: 'sakura', pose: 'holding', cameraAngle: 'closeupB', durationSec: 3.8 },
          { speakerId: 'char0', emotion: 'romantic', text: 'Бүр илүү хөөрхөн харагдаад байх чинь ээ.', scene: 'sakura', pose: 'hug', cameraAngle: 'zoomIn', durationSec: 3.9 },
        ],
      },
    ],
    lines: [],
  },
  {
    id: 'tpl_beach',
    title: 'Далайн эрэг',
    subtitle: 'Зуны дулаахан',
    badge: '3D',
    scene: 'beach',
    image: '/assets/cards/beach.jpg',
    durationLabel: '~19 сек',
    charsSummary: '2 дүр · Охин, Хүү (зуны гоёлтой)',
    voiceSummary: 'Эмэгтэй цовоо · Эрэгтэй найрсаг · Өгүүлэгч',
    effectSummary: 'Нарны туяа · Далайн салхи · Өргөн камер',
    desc: 'Алтан элс, цэнхэр далайн давалгааны дэргэд зуны дулаан мэдрэмжтэй богино видео.',
    stories: [
      {
        id: 'bc_sunset',
        topic: 'Сэдэв: Зуны амралт',
        title: 'Далайн эрэг дээрх орой',
        mood: 'Дулаан · Баяртай',
        summary: 'Давалгааны чимээ сонсон алхах зуураа зуны хамгийн гоё дурсамжаа бүтээнэ.',
        lines: [
          { speakerId: 'narrator', emotion: 'happy', text: 'Зуны наран жаргах мөчид {{NAME_0}}, {{NAME_1}} хоёр далайн эргээр алхаж байлаа.', scene: 'beach', pose: 'holding', cameraAngle: 'wide', durationSec: 4.2 },
          { speakerId: 'char0', emotion: 'excited', text: 'Далайн салхи ямар гоё сэрүүхэн юм бэ! Зун битгий дуусаасай!', scene: 'beach', pose: 'armsup', cameraAngle: 'lowHero', durationSec: 4.0 },
          { speakerId: 'char1', emotion: 'warm', text: 'Чамтай хамт байвал улирал бүхэн зун шиг дулаахан шүү, {{NAME_0}}.', scene: 'beach', pose: 'holding', cameraAngle: 'closeupB', durationSec: 4.2 },
          { speakerId: 'char0', emotion: 'romantic', text: 'Тэгвэл дараа зун ч бас заавал энд ирнэ шүү!', scene: 'beach', pose: 'hug', cameraAngle: 'orbit', durationSec: 3.9 },
        ],
      },
      {
        id: 'bc_shell',
        topic: 'Сэдэв: Аяллын бэлэг',
        title: 'Хөөрхөн хясаа',
        mood: 'Хөнгөн · Тоглоомтой',
        summary: 'Элсэн дээрээс олсон хамгийн гоё хясаагаа дурсгал болгон бэлэглэх түүх.',
        lines: [
          { speakerId: 'char1', emotion: 'excited', text: '{{NAME_0}}, нааш ир! Чамд зориулж зүрхэн хэлбэртэй хясаа оллоо!', scene: 'beach', pose: 'gift', cameraAngle: 'closeupB', durationSec: 4.1 },
          { speakerId: 'char0', emotion: 'happy', text: 'Яасан хөөрхөн юм бэ! Үүнийг би нандигнаж хадгална аа.', scene: 'beach', pose: 'gift', cameraAngle: 'closeupA', durationSec: 3.9 },
          { speakerId: 'char1', emotion: 'romantic', text: 'Харах бүртээ энэ өдрийг бодож инээмсэглээрэй.', scene: 'beach', pose: 'hug', cameraAngle: 'zoomIn', durationSec: 3.9 },
        ],
      },
      {
        id: 'bc_promise',
        topic: 'Сэдэв: Аяллын мөрөөдөл',
        title: 'Далайн чимээ ба бид',
        mood: 'Романтик · Тайван',
        summary: 'Хамтдаа дэлхийгээр аялах тухай мөрөөдлөө ярилцах зөөлөн түүх.',
        lines: [
          { speakerId: 'char0', emotion: 'warm', text: 'Ирээдүйд хоёулаа хамтдаа олон гоё газраар аялах уу?', scene: 'beach', pose: 'holding', cameraAngle: 'sideProfile', durationSec: 4.0 },
          { speakerId: 'char1', emotion: 'romantic', text: 'Мэдээж! Хаана ч очсон чи миний хамгийн дуртай газар байх болно.', scene: 'beach', pose: 'titanic', cameraAngle: 'orbit', durationSec: 4.3 },
          { speakerId: 'narrator', emotion: 'warm', text: 'Давалгаа тэдний амлалтыг даган зөөлөн цохилж байлаа.', scene: 'beach', pose: 'hug', cameraAngle: 'wide', durationSec: 3.9 },
        ],
      },
    ],
    lines: [],
  },
];

// Keep .lines synced to the first story for backwards compatibility
BUILTIN_TEMPLATES.forEach((t) => {
  if (!t.lines.length && t.stories && t.stories.length) {
    t.lines = t.stories[0].lines;
  }
});

// Fallback catalog until /api/voices responds
let voices = [
  { id: 'female_warm', voice: 'Kore', gender: 'female', label: 'Эмэгтэй · Зөөлөн дулаан' },
  { id: 'female_bright', voice: 'Zephyr', gender: 'female', label: 'Эмэгтэй · Цовоо гэрэлтэй' },
  { id: 'male_friendly', voice: 'Puck', gender: 'male', label: 'Эрэгтэй · Залуу найрсаг' },
  { id: 'male_calm', voice: 'Charon', gender: 'male', label: 'Эрэгтэй · Тайван гүн' },
  { id: 'male_dramatic', voice: 'Fenrir', gender: 'male', label: 'Эрэгтэй · Хүчтэй өгүүлэгч' },
  { id: 'narrator_female', voice: 'Kore', gender: 'narrator', label: 'Өгүүлэгч · Эмэгтэй уянгын' },
  { id: 'narrator_male', voice: 'Charon', gender: 'narrator', label: 'Өгүүлэгч · Эрэгтэй уянгын' },
];

let emotions = [
  { id: 'romantic', label: 'Хайрласан' },
  { id: 'happy', label: 'Баяртай' },
  { id: 'excited', label: 'Догдолсон' },
  { id: 'warm', label: 'Дулаахан' },
  { id: 'playful', label: 'Тоглоомтой' },
  { id: 'shy', label: 'Ичимхий' },
  { id: 'sad', label: 'Гунигтай' },
  { id: 'dramatic', label: 'Драматик' },
  { id: 'whisper', label: 'Шивнээ' },
  { id: 'neutral', label: 'Энгийн' },
];

let aiConfigured = true;

const state = {
  open: false,
  view: 'hub', // 'hub' | 'wizard' | 'template'
  wizardStep: 1, // 1 topic | 2 stories | 3 script+voice | 4 characters | 5 export
  returnView: 'landing',
  aspect: '9:16', // '9:16' | '16:9'
  busy: '',
  notice: null, // { type: 'err'|'warn'|'ok', text: '' }

  // Wizard
  topic: '',
  tone: 'романтик, дулаан',
  lineCount: 8,
  stories: [],
  avoidTitles: [],
  selectedStoryId: null,
  scriptTitle: '',
  scriptNote: '',
  lines: [],

  // Character voice defaults
  voiceMap: {
    char0: 'female_warm',
    char1: 'male_friendly',
    narrator: 'narrator_female',
  },

  // Audio cache: line.id -> { base64, mimeType, objectUrl, audioBuffer, durationSec }
  audioByLine: new Map(),
  musicFile: null,
  musicUrl: '',
  musicBuffer: null,
  musicVolume: 0.25,

  // Template mode
  tplStep: 1, // 1 pick/upload | 2 chars & voices | 3 lines | 4 preview & mp4
  tplSource: 'builtin', // 'builtin' | 'upload'
  tplId: 'tpl_winter_love',
  tplStoryId: 'wl_tea',
  tplExpanded: false,
  tplRawHtml: '',
  tplFileName: '',
  tplOldName0: 'Батаа',
  tplOldName1: 'Цолмон',
  tplPreviewMode: '3d', // '3d' | 'iframe'
  tplDetectedInfo: '',

  // Export result
  mp4Url: '',
  mp4Blob: null,
  mp4Progress: 0,
  mp4Status: '',
  isExporting: false,
  isPreviewing: false,
};

let audioCtx = null;
let activePreviewAudio = null;
let previewCancel = false;
let exportCancel = false;
let activeBlobUrls = [];

function getAudioCtx() {
  if (!audioCtx) {
    const AC = window.AudioContext || window.webkitAudioContext;
    if (AC) audioCtx = new AC();
  }
  if (audioCtx && audioCtx.state === 'suspended') {
    audioCtx.resume().catch(() => {});
  }
  return audioCtx;
}

function escapeHtml(s) {
  return String(s ?? '').replace(/[&<>"']/g, (m) => ({
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#39;',
  }[m]));
}

function getBuilder() {
  return window.LoveCharacterBuilder;
}

function getConfig() {
  const b = getBuilder();
  return b ? b.getConfig() : { scene: 'night', pose: 'holding', characters: [{ name: 'Сарнай', gender: 'female' }, { name: 'Тэнгэр', gender: 'male' }] };
}

function updateConfig(mutator) {
  const b = getBuilder();
  if (!b) return;
  const cfg = b.getConfig();
  mutator(cfg);
  b.setConfig(cfg);
}

function defaultVoiceForGender(gender) {
  if (gender === 'male') return 'male_friendly';
  if (gender === 'narrator') return 'narrator_female';
  return 'female_warm';
}

function setNotice(type, text) {
  state.notice = text ? { type, text } : null;
  render();
}

async function fetchMeta() {
  try {
    const [hRes, vRes] = await Promise.all([fetch('/api/health'), fetch('/api/voices')]);
    if (hRes.ok) {
      const h = await hRes.json();
      aiConfigured = Boolean(h.aiConfigured);
    }
    if (vRes.ok) {
      const v = await vRes.json();
      if (Array.isArray(v.voices) && v.voices.length) voices = v.voices;
      if (Array.isArray(v.emotions) && v.emotions.length) emotions = v.emotions;
    }
  } catch {
    // Ignore transient startup network errors
  }
}

fetchMeta();

function voiceOptionsHtml(selectedId) {
  return voices
    .map((v) => `<option value="${escapeHtml(v.id)}" ${v.id === selectedId ? 'selected' : ''}>${escapeHtml(v.label)}</option>`)
    .join('');
}

function emotionOptionsHtml(selectedId) {
  return emotions
    .map((e) => `<option value="${escapeHtml(e.id)}" ${e.id === selectedId ? 'selected' : ''}>${escapeHtml(e.label)}</option>`)
    .join('');
}

function mapOptionsHtml(map, selectedId) {
  return Object.entries(map)
    .map(([k, label]) => `<option value="${escapeHtml(k)}" ${k === selectedId ? 'selected' : ''}>${escapeHtml(label)}</option>`)
    .join('');
}

function replaceTemplateTokens(text, name0, name1) {
  let out = String(text ?? '');
  out = out.replace(/\{\{\s*NAME_0\s*\}\}/g, name0).replace(/\{\{\s*NAME_1\s*\}\}/g, name1);
  if (state.tplOldName0 && state.tplOldName0 !== name0) {
    out = out.split(state.tplOldName0).join(name0);
  }
  if (state.tplOldName1 && state.tplOldName1 !== name1) {
    out = out.split(state.tplOldName1).join(name1);
  }
  return out;
}

function makeLineFromTemplate(ln, idx, cfg) {
  const name0 = cfg.characters[0]?.name || 'Сарнай';
  const name1 = cfg.characters[1]?.name || 'Тэнгэр';
  const sp = ln.speakerId === 'char0' || ln.speakerId === 'char1' ? ln.speakerId : 'narrator';
  return {
    id: `tpl_ln_${Date.now()}_${idx}`,
    speakerId: sp,
    speakerName: sp === 'char0' ? name0 : sp === 'char1' ? name1 : 'Өгүүлэгч',
    emotion: ln.emotion || 'warm',
    text: replaceTemplateTokens(ln.text, name0, name1),
    scene: SCENE_LABELS[ln.scene] ? ln.scene : (cfg.scene || 'wedding'),
    pose: POSE_LABELS[ln.pose] ? ln.pose : 'holding',
    cameraAngle: CAMERA_SHOTS[ln.cameraAngle] ? ln.cameraAngle : 'wide',
    durationSec: Math.min(12, Math.max(2.2, Number(ln.durationSec) || 4.0)),
  };
}

function loadBuiltinTemplate(id, storyId) {
  const tpl = BUILTIN_TEMPLATES.find((t) => t.id === id) || BUILTIN_TEMPLATES[0];
  const story =
    (storyId && tpl.stories?.find((s) => s.id === storyId)) ||
    (tpl.stories && tpl.stories[0]) ||
    null;
  const chosenLines = story ? story.lines : tpl.lines;
  const cfg = getConfig();
  state.tplSource = 'builtin';
  state.tplId = tpl.id;
  state.tplStoryId = story ? story.id : '';
  state.tplRawHtml = '';
  state.tplFileName = '';
  state.tplPreviewMode = '3d';
  state.tplOldName0 = '';
  state.tplOldName1 = '';
  state.scriptTitle = story ? `${tpl.title} · ${story.title}` : tpl.title;
  state.lines = chosenLines.map((ln, i) => makeLineFromTemplate(ln, i, cfg));
  state.audioByLine.clear();
  state.mp4Url = '';
  state.mp4Blob = null;
  state.tplDetectedInfo = story
    ? `Сонгосон түүх: «${story.title}» (${story.topic}) · ${chosenLines.length} мөр яриа.`
    : `Бэлэн загвар ачаалагдлаа: ${chosenLines.length} мөр яриа, ${SCENE_LABELS[tpl.scene] || tpl.scene} орчин.`;
  updateConfig((c) => { c.scene = tpl.scene; });
}

function analyzeUploadedHtml(htmlText, fileName) {
  const cfg = getConfig();
  const detectedNotes = [];
  let parsedCharConfig = null;
  let parsedScript = null;

  // 1. Look for <script id="character-config">
  const cfgMatch = htmlText.match(/<script[^>]*id=["']character-config["'][^>]*>([\s\S]*?)<\/script>/i);
  if (cfgMatch) {
    try {
      parsedCharConfig = JSON.parse(cfgMatch[1].trim());
      if (Array.isArray(parsedCharConfig.characters) && parsedCharConfig.characters.length >= 2) {
        state.tplOldName0 = String(parsedCharConfig.characters[0].name || 'Батаа');
        state.tplOldName1 = String(parsedCharConfig.characters[1].name || 'Цолмон');
        detectedNotes.push(`character-config олдлоо (${state.tplOldName0}, ${state.tplOldName1})`);
      }
    } catch {
      detectedNotes.push('character-config JSON уншихад алдаа гарлаа');
    }
  }

  // 2. Look for <script id="video-script">
  const scriptMatch = htmlText.match(/<script[^>]*id=["']video-script["'][^>]*>([\s\S]*?)<\/script>/i);
  if (scriptMatch) {
    try {
      parsedScript = JSON.parse(scriptMatch[1].trim());
      if (Array.isArray(parsedScript.lines)) {
        state.lines = parsedScript.lines.map((ln, i) => makeLineFromTemplate(ln, i, cfg));
        detectedNotes.push(`${parsedScript.lines.length} мөр видео скрипт олдлоо`);
      }
      if (parsedScript.title) state.scriptTitle = String(parsedScript.title);
    } catch {
      // Ignore malformed script block
    }
  }

  // 3. Look for {{NAME_0}} / {{NAME_1}} tokens
  if (/\{\{\s*NAME_0\s*\}\}/i.test(htmlText) || /\{\{\s*NAME_1\s*\}\}/i.test(htmlText)) {
    detectedNotes.push('{{NAME_0}} / {{NAME_1}} солигдох тэмдэглэгээ олдлоо');
  }

  // 4. Fallback: try parsing data-dialogue attributes or plain lines if none extracted
  if (!parsedScript) {
    const parser = new DOMParser();
    const doc = parser.parseFromString(htmlText, 'text/html');
    const dataLines = [...doc.querySelectorAll('[data-dialogue],[data-line]')];
    if (dataLines.length) {
      state.lines = dataLines.map((el, i) => ({
        id: `tpl_dl_${Date.now()}_${i}`,
        speakerId: el.dataset.speaker === 'char1' ? 'char1' : el.dataset.speaker === 'narrator' ? 'narrator' : 'char0',
        speakerName: el.dataset.speaker === 'char1' ? cfg.characters[1].name : el.dataset.speaker === 'narrator' ? 'Өгүүлэгч' : cfg.characters[0].name,
        emotion: el.dataset.emotion || 'warm',
        text: replaceTemplateTokens(el.textContent.trim(), cfg.characters[0].name, cfg.characters[1].name),
        scene: SCENE_LABELS[el.dataset.scene] ? el.dataset.scene : (cfg.scene || 'night'),
        pose: POSE_LABELS[el.dataset.pose] ? el.dataset.pose : 'holding',
        cameraAngle: CAMERA_SHOTS[el.dataset.camera] ? el.dataset.camera : (i % 2 === 0 ? 'closeupA' : 'closeupB'),
        durationSec: 4.0,
      }));
      detectedNotes.push(`${dataLines.length} data-dialogue мөр олдлоо`);
    } else if (!state.lines.length) {
      state.lines = BUILTIN_TEMPLATES[0].lines.map((ln, i) => makeLineFromTemplate(ln, i, cfg));
      detectedNotes.push('Тусгай скрипт блок олдсонгүй тул доорх ярианы мөрүүдийг засаж ашиглаарай');
    }
    const titleEl = doc.querySelector('title');
    if (titleEl?.textContent?.trim()) state.scriptTitle = titleEl.textContent.trim();
  }

  state.tplSource = 'upload';
  state.tplRawHtml = htmlText;
  state.tplFileName = fileName || 'template.html';
  state.tplPreviewMode = 'iframe';
  state.audioByLine.clear();
  state.mp4Url = '';
  state.mp4Blob = null;
  state.tplDetectedInfo = detectedNotes.length
    ? `Шалгагдлаа (${state.tplFileName}): ${detectedNotes.join(' · ')}`
    : `Загвар файл ачаалагдлаа: ${state.tplFileName}`;
}

function buildPatchedTemplateHtml() {
  const cfg = getConfig();
  const name0 = cfg.characters[0]?.name || 'Сарнай';
  const name1 = cfg.characters[1]?.name || 'Тэнгэр';
  const scriptPayload = {
    title: state.scriptTitle || 'Хайрын түүх',
    voices: state.voiceMap,
    lines: state.lines.map((ln) => {
      const aud = state.audioByLine.get(ln.id);
      return {
        speakerId: ln.speakerId,
        speakerName: ln.speakerId === 'char0' ? name0 : ln.speakerId === 'char1' ? name1 : 'Өгүүлэгч',
        gender: ln.speakerId === 'char0' ? cfg.characters[0].gender : ln.speakerId === 'char1' ? cfg.characters[1].gender : 'narrator',
        emotion: ln.emotion,
        text: ln.text,
        scene: ln.scene,
        pose: ln.pose,
        cameraAngle: ln.cameraAngle,
        durationSec: aud?.durationSec || ln.durationSec || 4.0,
        audioDataUrl: aud?.base64 ? `data:${aud.mimeType || 'audio/wav'};base64,${aud.base64}` : null,
      };
    }),
  };

  if (state.tplSource === 'upload' && state.tplRawHtml) {
    let out = state.tplRawHtml;
    const safeCfgJson = JSON.stringify(cfg, null, 2).replace(/<\//g, '<\\/');
    const safeScriptJson = JSON.stringify(scriptPayload, null, 2).replace(/<\//g, '<\\/');

    if (/<script[^>]*id=["']character-config["'][^>]*>[\s\S]*?<\/script>/i.test(out)) {
      out = out.replace(
        /(<script[^>]*id=["']character-config["'][^>]*>)[\s\S]*?(<\/script>)/i,
        `$1\n${safeCfgJson}\n$2`
      );
    } else if (/<\/head>/i.test(out)) {
      out = out.replace(/<\/head>/i, `<script type="application/json" id="character-config">\n${safeCfgJson}\n</script>\n</head>`);
    }

    if (/<script[^>]*id=["']video-script["'][^>]*>[\s\S]*?<\/script>/i.test(out)) {
      out = out.replace(
        /(<script[^>]*id=["']video-script["'][^>]*>)[\s\S]*?(<\/script>)/i,
        `$1\n${safeScriptJson}\n$2`
      );
    } else if (/<\/body>/i.test(out)) {
      out = out.replace(/<\/body>/i, `<script type="application/json" id="video-script">\n${safeScriptJson}\n</script>\n</body>`);
    }

    out = out
      .replace(/\{\{\s*NAME_0\s*\}\}/g, escapeHtml(name0))
      .replace(/\{\{\s*NAME_1\s*\}\}/g, escapeHtml(name1))
      .replace(/\{\{\s*TITLE\s*\}\}/g, escapeHtml(state.scriptTitle || 'Хайрын түүх'))
      .replace(/\{\{\s*VOICE_0\s*\}\}/g, escapeHtml(state.voiceMap.char0))
      .replace(/\{\{\s*VOICE_1\s*\}\}/g, escapeHtml(state.voiceMap.char1))
      .replace(/\{\{\s*CHAR_0\s*\}\}/g, safeCfgJson)
      .replace(/\{\{\s*CHAR_1\s*\}\}/g, safeCfgJson);

    if (state.tplOldName0 && state.tplOldName0 !== name0) {
      out = out.split(state.tplOldName0).join(name0);
    }
    if (state.tplOldName1 && state.tplOldName1 !== name1) {
      out = out.split(state.tplOldName1).join(name1);
    }
    return out;
  }

  // Generate clean reusable standalone HTML package
  const safeCfgJson = JSON.stringify(cfg, null, 2).replace(/<\//g, '<\\/');
  const safeScriptJson = JSON.stringify(scriptPayload, null, 2).replace(/<\//g, '<\\/');
  return `<!doctype html>
<html lang="mn">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>${escapeHtml(state.scriptTitle || 'Хайрын түүх')}</title>
<style>
  *{box-sizing:border-box}body{margin:0;min-height:100vh;display:grid;place-items:center;background:#120b1d;color:#f7f3fc;font-family:system-ui,-apple-system,sans-serif;padding:20px}
  .card{width:min(420px,100%);background:#1b122b;border:1px solid rgba(255,255,255,.14);border-radius:24px;padding:24px;text-align:center}
  h1{margin:0 0 8px;font-size:22px}.names{color:#ffd84d;font-weight:800;margin-bottom:16px}
  .sub{min-height:84px;background:#241838;border-radius:16px;padding:16px;line-height:1.5;font-size:15px;margin-bottom:16px;display:flex;flex-direction:column;justify-content:center;gap:6px}
  .spk{font-size:12px;font-weight:800;color:#ff6fae;text-transform:uppercase}
  button{border:0;border-radius:12px;padding:12px 22px;background:#ffd84d;color:#1a1026;font-weight:900;cursor:pointer;font-size:15px}
</style>
<script type="application/json" id="character-config">
${safeCfgJson}
</script>
</head>
<body>
<div class="card">
  <h1>${escapeHtml(state.scriptTitle || 'Хайрын түүх')}</h1>
  <div class="names">${escapeHtml(name0)} · ${escapeHtml(name1)}</div>
  <div class="sub"><span class="spk" id="spk">Бэлэн</span><span id="txt">Тоглуулах товч дарж сонсоно уу.</span></div>
  <button id="playBtn">▶ Тоглуулах</button>
</div>
<script type="application/json" id="video-script">
${safeScriptJson}
</script>
<script>
const data = JSON.parse(document.getElementById('video-script').textContent);
let playing = false;
document.getElementById('playBtn').onclick = async () => {
  if (playing) return; playing = true;
  for (const ln of data.lines) {
    document.getElementById('spk').textContent = ln.speakerName || 'Өгүүлэгч';
    document.getElementById('txt').textContent = ln.text;
    if (ln.audioDataUrl) {
      await new Promise((res) => { const a = new Audio(ln.audioDataUrl); a.onended = res; a.onerror = res; a.play().catch(res); });
    } else {
      await new Promise((res) => setTimeout(res, (ln.durationSec || 4) * 1000));
    }
  }
  playing = false;
};
</script>
</body>
</html>`;
}

function downloadBlob(fileName, blob) {
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = fileName;
  a.click();
  setTimeout(() => URL.revokeObjectURL(url), 1800);
}

// ---------- API Calls ----------
async function generateStories(isRegen = false) {
  const topic = state.topic.trim();
  if (!topic) {
    setNotice('warn', 'Эхлээд видеоны сэдвээ бичээрэй.');
    return;
  }
  if (!(await spendCoins(1))) return;
  const cfg = getConfig();
  state.busy = 'stories';
  state.notice = null;
  render();
  try {
    if (isRegen) {
      state.stories.forEach((s) => {
        if (!state.avoidTitles.includes(s.title)) state.avoidTitles.push(s.title);
      });
    }
    const res = await fetch('/api/ai/stories', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        topic,
        tone: state.tone,
        names: [cfg.characters[0]?.name || 'Сарнай', cfg.characters[1]?.name || 'Тэнгэр'],
        count: 3,
        avoidTitles: isRegen ? state.avoidTitles.slice(-10) : [],
      }),
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.error || 'Түүх үүсгэж чадсангүй.');
    state.stories = data.stories || [];
    state.selectedStoryId = state.stories[0]?.id || null;
    state.wizardStep = 2;
    state.notice = { type: 'ok', text: 'Шинэ түүхийн санаанууд бэлэн боллоо. Таалагдсанаа сонгоорой.' };
  } catch (err) {
    state.notice = { type: 'err', text: String(err.message || err) };
  } finally {
    state.busy = '';
    render();
  }
}

async function generateScript(note = '') {
  const story = state.stories.find((s) => s.id === state.selectedStoryId) || state.stories[0];
  if (!story) {
    setNotice('warn', 'Эхлээд түүхээ сонгоорой.');
    return;
  }
  if (!(await spendCoins(2))) return;
  const cfg = getConfig();
  state.busy = 'script';
  state.notice = null;
  render();
  try {
    const res = await fetch('/api/ai/script', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        topic: state.topic,
        story,
        lineCount: state.lineCount,
        regenerateNote: note,
        characters: cfg.characters.slice(0, 2).map((c, i) => ({
          id: i === 0 ? 'char0' : 'char1',
          name: c.name,
          gender: c.gender,
        })),
      }),
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.error || 'Скрипт үүсгэж чадсангүй.');
    state.scriptTitle = data.title || story.title;
    state.lines = (data.lines || []).map((ln) => ({
      ...ln,
      emotion: ln.emotion || 'warm',
    }));
    state.audioByLine.clear();
    state.mp4Url = '';
    state.mp4Blob = null;
    state.wizardStep = 3;
    updateConfig((c) => {
      if (SCENE_LABELS[data.defaultScene]) c.scene = data.defaultScene;
    });
    state.notice = { type: 'ok', text: `${state.lines.length} мөр скрипт, камерын өнцөг ба сэтгэл хөдлөлтэй бэлэн боллоо.` };
  } catch (err) {
    state.notice = { type: 'err', text: String(err.message || err) };
  } finally {
    state.busy = '';
    render();
  }
}

async function base64ToAudioEntry(base64, mimeType) {
  const binStr = atob(base64);
  const bytes = new Uint8Array(binStr.length);
  for (let i = 0; i < binStr.length; i++) bytes[i] = binStr.charCodeAt(i);
  const blob = new Blob([bytes], { type: mimeType || 'audio/wav' });
  const objectUrl = URL.createObjectURL(blob);
  activeBlobUrls.push(objectUrl);
  let audioBuffer = null;
  let durationSec = 4.0;
  try {
    const ctx = getAudioCtx();
    if (ctx) {
      audioBuffer = await ctx.decodeAudioData(bytes.buffer.slice(0));
      durationSec = Math.max(1.2, audioBuffer.duration);
    }
  } catch {
    // Keep estimated duration
  }
  return { base64, mimeType: mimeType || 'audio/wav', objectUrl, audioBuffer, durationSec };
}

async function generateVoiceForLine(line, silentRender = false) {
  const cfg = getConfig();
  const speakerName =
    line.speakerId === 'char0'
      ? cfg.characters[0]?.name || 'Сарнай'
      : line.speakerId === 'char1'
        ? cfg.characters[1]?.name || 'Тэнгэр'
        : 'Өгүүлэгч';
  const voiceId = state.voiceMap[line.speakerId] || defaultVoiceForGender(line.speakerId === 'char1' ? 'male' : 'female');

  const res = await fetch('/api/ai/tts', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      text: line.text,
      voiceId,
      emotion: line.emotion || 'warm',
      speakerName,
    }),
  });
  const data = await res.json();
  if (!res.ok) throw new Error(data.error || 'Дуу хоолой үүсгэж чадсангүй.');
  if (data.fallback === 'browser' || !data.audioBase64) {
    const entry = { browserText: line.text, voiceId, gender: data.gender || (voiceId.startsWith('male') ? 'male' : 'female'),
      objectUrl: '', audioBuffer: null, durationSec: Math.max(2.2, line.text.length / 13) };
    state.audioByLine.set(line.id, entry);
    if (!silentRender) render();
    return entry;
  }
  const entry = await base64ToAudioEntry(data.audioBase64, data.mimeType || 'audio/wav');
  state.audioByLine.set(line.id, entry);
  if (!silentRender) render();
  return entry;
}

async function generateAllVoices() {
  if (!state.lines.length) {
    setNotice('warn', 'Дуу оруулах мөр алга байна.');
    return;
  }
  if (!(await spendCoins(3))) return;
  state.busy = 'tts_all';
  state.notice = null;
  render();
  let okCount = 0;
  try {
    for (let i = 0; i < state.lines.length; i++) {
      const ln = state.lines[i];
      state.mp4Status = `Дуу хоолой үүсгэж байна (${i + 1}/${state.lines.length})…`;
      const btn = root.querySelector('[data-action="tts-all"]');
      if (btn) btn.textContent = state.mp4Status;
      await generateVoiceForLine(ln, true);
      okCount++;
    }
    state.notice = { type: 'ok', text: `Бүх ${okCount} мөрийн дуу хоолой бэлэн боллоо!` };
  } catch (err) {
    state.notice = {
      type: 'err',
      text: `${okCount} мөр бэлэн болсны дараа алдаа гарлаа: ${err.message || err}`,
    };
  } finally {
    state.busy = '';
    state.mp4Status = '';
    render();
  }
}

function playLineAudio(lineId) {
  const entry = state.audioByLine.get(lineId);
  if (entry?.browserText && 'speechSynthesis' in window) {
    speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(entry.browserText);
    u.lang = 'mn-MN';
    u.pitch = entry.gender === 'male' ? 0.75 : entry.gender === 'narrator' ? 0.95 : 1.15;
    u.rate = 0.95;
    const vs = speechSynthesis.getVoices();
    u.voice = vs.find((v) => v.lang?.toLowerCase().startsWith('mn')) || vs[0] || null;
    speechSynthesis.speak(u);
    return;
  }
  if (!entry?.objectUrl) return;
  if (activePreviewAudio) {
    activePreviewAudio.pause();
    activePreviewAudio = null;
  }
  const a = new Audio(entry.objectUrl);
  activePreviewAudio = a;
  a.play().catch(() => {});
}

// ---------- Composite 3D Video Renderer & MP4 Export ----------
function getRenderDims() {
  return state.aspect === '16:9' ? { w: 1280, h: 720 } : { w: 720, h: 1280 };
}

function lerp(a, b, k) {
  return a + (b - a) * k;
}

function easeInOut(x) {
  const t = Math.max(0, Math.min(1, x));
  return t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2;
}

function wrapText(ctx, text, maxWidth) {
  const words = String(text || '').split(/\s+/).filter(Boolean);
  const lines = [];
  let current = '';
  for (const w of words) {
    const test = current ? `${current} ${w}` : w;
    if (ctx.measureText(test).width > maxWidth && current) {
      lines.push(current);
      current = w;
    } else {
      current = test;
    }
  }
  if (current) lines.push(current);
  return lines;
}

function buildTimeline() {
  const cfg = getConfig();
  const segments = [];
  let cursor = 0;

  // Brief opening title card over wide shot (1.8s)
  if (state.scriptTitle) {
    segments.push({
      kind: 'title',
      title: state.scriptTitle,
      subtitle: `${cfg.characters[0]?.name || 'Сарнай'} · ${cfg.characters[1]?.name || 'Тэнгэр'}`,
      scene: state.lines[0]?.scene || cfg.scene || 'night',
      pose: state.lines[0]?.pose || 'holding',
      cameraAngle: 'wide',
      start: cursor,
      end: cursor + 1.8,
      duration: 1.8,
    });
    cursor += 1.8;
  }

  for (const ln of state.lines) {
    const aud = state.audioByLine.get(ln.id);
    const dur = Math.max(2.0, (aud?.durationSec ? aud.durationSec + 0.45 : Number(ln.durationSec) || 4.0));
    const speakerName =
      ln.speakerId === 'char0'
        ? cfg.characters[0]?.name || 'Сарнай'
        : ln.speakerId === 'char1'
          ? cfg.characters[1]?.name || 'Тэнгэр'
          : 'Өгүүлэгч';
    segments.push({
      kind: 'line',
      line: ln,
      speakerName,
      audio: aud || null,
      scene: ln.scene || cfg.scene || 'night',
      pose: ln.pose || 'holding',
      cameraAngle: ln.cameraAngle || 'wide',
      start: cursor,
      end: cursor + dur,
      duration: dur,
    });
    cursor += dur;
  }

  return { segments, totalDuration: Math.max(cursor, 2.0) };
}

function drawCompositeFrame(compCtx, compW, compH, timeline, elapsedSec) {
  const b = getBuilder();
  if (!b) return;
  const seg =
    timeline.segments.find((s) => elapsedSec >= s.start && elapsedSec < s.end) ||
    timeline.segments[timeline.segments.length - 1];
  if (!seg) return;

  const localT = Math.max(0, elapsedSec - seg.start);
  const prog = easeInOut(localT / Math.max(0.01, seg.duration));
  const shot = CAMERA_SHOTS[seg.cameraAngle] || CAMERA_SHOTS.wide;

  const camPos = [
    lerp(shot.from[0], shot.to[0], prog),
    lerp(shot.from[1], shot.to[1], prog),
    lerp(shot.from[2], shot.to[2], prog),
  ];
  const worldRotY = lerp(shot.rotFrom, shot.rotTo, prog);

  const glCanvas = b.renderVideoFrame({
    width: compW,
    height: compH,
    t: elapsedSec,
    sceneId: seg.scene,
    poseId: seg.pose,
    camPos,
    camLook: shot.look,
    worldRotY,
    speakerId: seg.line?.speakerId,
    isTalking: seg.kind === 'line',
  });

  // Vibrant pastel-twilight backdrop gradient + 3D frame
  const bgGrad = compCtx.createLinearGradient(0, 0, 0, compH);
  bgGrad.addColorStop(0, '#442c6b');
  bgGrad.addColorStop(0.55, '#2b1c48');
  bgGrad.addColorStop(1, '#1a122e');
  compCtx.fillStyle = bgGrad;
  compCtx.fillRect(0, 0, compW, compH);
  compCtx.drawImage(glCanvas, 0, 0, compW, compH);

  // Warm soft glow + subtle bottom scrim for high-contrast reel captions
  const scrim = compCtx.createLinearGradient(0, compH * 0.62, 0, compH);
  scrim.addColorStop(0, 'rgba(20,12,34,0)');
  scrim.addColorStop(1, 'rgba(18,10,28,0.62)');
  compCtx.fillStyle = scrim;
  compCtx.fillRect(0, compH * 0.62, compW, compH * 0.38);

  // Gentle floating heart/sparkle accents for emotional lines
  const em = seg.line?.emotion || '';
  if (seg.kind === 'line' && (em === 'romantic' || em === 'happy' || em === 'excited' || em === 'shy')) {
    compCtx.save();
    for (let i = 0; i < 4; i++) {
      const hx = compW * (0.14 + i * 0.24) + Math.sin(elapsedSec * 1.4 + i * 1.9) * 18;
      const hy = compH * (0.18 + ((i * 0.13) % 0.24)) - ((elapsedSec * 22 + i * 40) % 60);
      const pulse = 0.78 + Math.sin(elapsedSec * 3.8 + i) * 0.22;
      compCtx.globalAlpha = 0.72 * pulse;
      compCtx.font = `${Math.round(compW * 0.044 * pulse)}px sans-serif`;
      compCtx.textAlign = 'center';
      compCtx.fillText(em === 'romantic' || em === 'shy' ? '💗' : '✨', hx, hy);
    }
    compCtx.restore();
  }

  if (seg.kind === 'title') {
    const fade = Math.min(1, localT * 2.5) * Math.min(1, (seg.duration - localT) * 2.2);
    compCtx.save();
    compCtx.globalAlpha = Math.max(0, fade);
    compCtx.textAlign = 'center';
    compCtx.lineJoin = 'round';
    const titleSize = Math.round(compW * (state.aspect === '16:9' ? 0.04 : 0.072));
    compCtx.font = `900 ${titleSize}px "Rubik","Manrope","Noto Sans",sans-serif`;
    const tLines = wrapText(compCtx, seg.title, compW * 0.84);
    const startY = compH * 0.72;
    tLines.forEach((l, i) => {
      const y = startY + i * (titleSize * 1.2);
      compCtx.lineWidth = Math.max(5, Math.round(titleSize * 0.18));
      compCtx.strokeStyle = '#1f130a';
      compCtx.strokeText(l, compW / 2, y);
      compCtx.fillStyle = '#ffe54d';
      compCtx.fillText(l, compW / 2, y);
    });
    const subSize = Math.round(compW * (state.aspect === '16:9' ? 0.022 : 0.038));
    compCtx.font = `800 ${subSize}px "Rubik","Manrope","Noto Sans",sans-serif`;
    const pillW = compCtx.measureText(seg.subtitle).width + 36;
    const pillH = subSize + 18;
    const py = startY + tLines.length * (titleSize * 1.22) - 4;
    compCtx.fillStyle = '#fff4d6';
    compCtx.strokeStyle = '#24170f';
    compCtx.lineWidth = 4;
    compCtx.beginPath();
    compCtx.roundRect(compW / 2 - pillW / 2, py, pillW, pillH, pillH / 2);
    compCtx.fill();
    compCtx.stroke();
    compCtx.fillStyle = '#24170f';
    compCtx.textBaseline = 'middle';
    compCtx.fillText(seg.subtitle, compW / 2, py + pillH / 2 + 1);
    compCtx.restore();
  } else if (seg.kind === 'line') {
    const padX = Math.round(compW * 0.075);
    const fontSize = Math.round(compW * (state.aspect === '16:9' ? 0.03 : 0.05));
    const badgeSize = Math.round(compW * (state.aspect === '16:9' ? 0.02 : 0.034));

    compCtx.save();
    compCtx.lineJoin = 'round';
    compCtx.textAlign = 'center';

    // Cream outlined speaker badge near top (matching reference reel style)
    const tagText = seg.speakerName;
    compCtx.font = `800 ${badgeSize}px "Rubik","Manrope","Noto Sans",sans-serif`;
    const tw = compCtx.measureText(tagText).width + 34;
    const th = badgeSize + 18;
    const tagX = compW / 2 - tw / 2;
    const tagY = Math.round(compH * 0.065);
    compCtx.fillStyle = seg.line.speakerId === 'narrator' ? '#ffeaf2' : '#fff4d6';
    compCtx.strokeStyle = '#24170f';
    compCtx.lineWidth = Math.max(3, Math.round(badgeSize * 0.14));
    compCtx.shadowColor = 'rgba(0,0,0,0.28)';
    compCtx.shadowBlur = 10;
    compCtx.beginPath();
    compCtx.roundRect(tagX, tagY, tw, th, th / 2);
    compCtx.fill();
    compCtx.shadowBlur = 0;
    compCtx.stroke();
    compCtx.fillStyle = '#24170f';
    compCtx.textBaseline = 'middle';
    compCtx.fillText(tagText, compW / 2, tagY + th / 2 + 1);

    // Bold punchy yellow outlined captions (matching reference reel style)
    compCtx.font = `900 ${fontSize}px "Rubik","Manrope","Noto Sans",sans-serif`;
    const subLines = wrapText(compCtx, seg.line.text, compW - padX * 2);
    const lineH = fontSize * 1.3;
    const blockH = subLines.length * lineH;
    const baseBottom = compH - Math.round(compH * 0.085);
    const firstLineY = baseBottom - blockH + lineH * 0.82;
    compCtx.textBaseline = 'alphabetic';
    subLines.forEach((l, i) => {
      const y = firstLineY + i * lineH;
      compCtx.lineWidth = Math.max(5, Math.round(fontSize * 0.22));
      compCtx.strokeStyle = '#1b1109';
      compCtx.shadowColor = 'rgba(0,0,0,0.45)';
      compCtx.shadowBlur = 10;
      compCtx.strokeText(l, compW / 2, y);
      compCtx.shadowBlur = 0;
      compCtx.fillStyle = '#ffe54d';
      compCtx.fillText(l, compW / 2, y);
    });
    compCtx.restore();
  }

  // Soft pastel flash fade on segment entry
  if (localT < 0.24) {
    const k = (1 - localT / 0.24) * 0.42;
    compCtx.save();
    compCtx.fillStyle = `rgba(255, 224, 238, ${k.toFixed(3)})`;
    compCtx.fillRect(0, 0, compW, compH);
    compCtx.restore();
  }
}

function stopPlayback() {
  previewCancel = true;
  exportCancel = true;
  state.isPreviewing = false;
  if (activePreviewAudio) {
    activePreviewAudio.pause();
    activePreviewAudio = null;
  }
}

async function ensureAllMusicBuffer() {
  if (!state.musicFile || state.musicBuffer) return state.musicBuffer;
  try {
    const ctx = getAudioCtx();
    if (!ctx) return null;
    const arr = await state.musicFile.arrayBuffer();
    state.musicBuffer = await ctx.decodeAudioData(arr);
  } catch {
    state.musicBuffer = null;
  }
  return state.musicBuffer;
}

function scheduleAudioMix(ctx, destinationNode, timeline) {
  const sources = [];
  const startAt = ctx.currentTime + 0.08;

  for (const seg of timeline.segments) {
    if (seg.audio?.audioBuffer) {
      const src = ctx.createBufferSource();
      src.buffer = seg.audio.audioBuffer;
      const gain = ctx.createGain();
      gain.gain.value = 1.0;
      src.connect(gain);
      gain.connect(destinationNode);
      src.start(startAt + seg.start);
      sources.push(src);
    }
  }

  if (state.musicBuffer && state.musicVolume > 0) {
    const mSrc = ctx.createBufferSource();
    mSrc.buffer = state.musicBuffer;
    mSrc.loop = true;
    const mGain = ctx.createGain();
    mGain.gain.value = state.musicVolume;
    mSrc.connect(mGain);
    mGain.connect(destinationNode);
    mSrc.start(startAt);
    mSrc.stop(startAt + timeline.totalDuration + 0.2);
    sources.push(mSrc);
  }

  return () => {
    sources.forEach((s) => {
      try { s.stop(); } catch {}
    });
  };
}

async function startLivePreview() {
  const canvas = root.querySelector('#vsComposite');
  if (!canvas) return;
  if (state.isPreviewing) {
    stopPlayback();
    render();
    return;
  }
  const b = getBuilder();
  if (b) b.pauseMainLoop();

  const { w, h } = getRenderDims();
  canvas.width = w;
  canvas.height = h;
  const compCtx = canvas.getContext('2d');
  const timeline = buildTimeline();
  await ensureAllMusicBuffer();

  previewCancel = false;
  state.isPreviewing = true;
  const btn = root.querySelector('[data-action="preview"]');
  if (btn) btn.textContent = '⏹ Зогсоох';

  const ctx = getAudioCtx();
  let stopAudio = () => {};
  if (ctx) stopAudio = scheduleAudioMix(ctx, ctx.destination, timeline);

  const t0 = performance.now();
  const loop = () => {
    if (previewCancel) {
      stopAudio();
      state.isPreviewing = false;
      if (btn) btn.textContent = '▶ Урьдчилан үзэх';
      return;
    }
    const elapsed = (performance.now() - t0) / 1000;
    if (elapsed >= timeline.totalDuration) {
      stopAudio();
      state.isPreviewing = false;
      drawCompositeFrame(compCtx, w, h, timeline, timeline.totalDuration - 0.05);
      if (btn) btn.textContent = '▶ Урьдчилан үзэх';
      return;
    }
    drawCompositeFrame(compCtx, w, h, timeline, elapsed);
    requestAnimationFrame(loop);
  };
  loop();
}

async function exportMp4Video() {
  if (state.isExporting) return;
  if (!state.lines.length) {
    setNotice('warn', 'Видео болгох ярианы мөр алга байна.');
    return;
  }
  stopPlayback();
  const b = getBuilder();
  if (b) b.pauseMainLoop();

  state.isExporting = true;
  state.mp4Progress = 0;
  state.mp4Status = 'Бэлдэж байна…';
  state.mp4Url = '';
  state.mp4Blob = null;
  state.notice = null;
  exportCancel = false;
  render();

  const canvas = root.querySelector('#vsComposite');
  const { w, h } = getRenderDims();
  canvas.width = w;
  canvas.height = h;
  const compCtx = canvas.getContext('2d');
  const timeline = buildTimeline();
  await ensureAllMusicBuffer();

  const updateProg = (pct, msg) => {
    state.mp4Progress = Math.min(100, Math.max(0, Math.round(pct)));
    state.mp4Status = msg;
    const fill = root.querySelector('#vsProgFill');
    const lbl = root.querySelector('#vsProgText');
    if (fill) fill.style.width = `${state.mp4Progress}%`;
    if (lbl) lbl.textContent = `${state.mp4Status} (${state.mp4Progress}%)`;
  };

  let stopAudio = () => {};
  try {
    // Prepare stream = canvas video + WebAudio destination (mixed voices + music)
    const videoStream = canvas.captureStream(24);
    const ctx = getAudioCtx();
    let combinedStream = videoStream;
    if (ctx && typeof ctx.createMediaStreamDestination === 'function') {
      const dest = ctx.createMediaStreamDestination();
      combinedStream = new MediaStream([
        ...videoStream.getVideoTracks(),
        ...dest.stream.getAudioTracks(),
      ]);
      stopAudio = scheduleAudioMix(ctx, dest, timeline);
    }

    const mimeCandidates = [
      'video/webm;codecs=vp9,opus',
      'video/webm;codecs=vp8,opus',
      'video/webm',
    ];
    const chosenMime = mimeCandidates.find((m) => window.MediaRecorder?.isTypeSupported?.(m)) || '';
    const recorder = new MediaRecorder(
      combinedStream,
      chosenMime ? { mimeType: chosenMime, videoBitsPerSecond: 3200000 } : undefined
    );
    const chunks = [];
    recorder.ondataavailable = (ev) => {
      if (ev.data && ev.data.size > 0) chunks.push(ev.data);
    };

    const donePromise = new Promise((resolve) => {
      recorder.onstop = () => resolve(new Blob(chunks, { type: chosenMime || 'video/webm' }));
    });

    // Draw initial frame before starting recorder
    drawCompositeFrame(compCtx, w, h, timeline, 0);
    recorder.start(250);

    const t0 = performance.now();
    await new Promise((resolve) => {
      const step = () => {
        if (exportCancel) {
          resolve();
          return;
        }
        const elapsed = (performance.now() - t0) / 1000;
        if (elapsed >= timeline.totalDuration) {
          drawCompositeFrame(compCtx, w, h, timeline, timeline.totalDuration - 0.05);
          updateProg(72, 'Бичлэг дууслаа, MP4 руу илгээж байна…');
          resolve();
          return;
        }
        drawCompositeFrame(compCtx, w, h, timeline, elapsed);
        updateProg((elapsed / timeline.totalDuration) * 70, 'Видео бичиж байна…');
        requestAnimationFrame(step);
      };
      step();
    });

    stopAudio();
    if (recorder.state !== 'inactive') recorder.stop();
    const webmBlob = await donePromise;
    if (exportCancel) {
      state.isExporting = false;
      state.mp4Status = 'Цуцлагдлаа.';
      render();
      return;
    }

    updateProg(80, 'Сервер дээр MP4 (H.264/AAC) хөрвүүлж байна…');
    const mp4Res = await fetch('/api/export/mp4', {
      method: 'POST',
      headers: { 'Content-Type': webmBlob.type || 'video/webm' },
      body: webmBlob,
    });
    if (!mp4Res.ok) {
      const errData = await mp4Res.json().catch(() => ({}));
      throw new Error(errData.error || 'MP4 хөрвүүлэхэд алдаа гарлаа.');
    }
    const mp4Blob = await mp4Res.blob();
    const mp4Url = URL.createObjectURL(mp4Blob);
    activeBlobUrls.push(mp4Url);
    state.mp4Blob = mp4Blob;
    state.mp4Url = mp4Url;
    updateProg(100, 'MP4 видео бэлэн боллоо!');
    state.notice = { type: 'ok', text: 'Таны MP4 видео бэлэн боллоо! Доороос шууд тоглуулж эсвэл татаж аваарай.' };
  } catch (err) {
    stopAudio();
    state.notice = { type: 'err', text: String(err.message || err) };
  } finally {
    state.isExporting = false;
    render();
  }
}

// ---------- Rendering ----------
function renderHeader(title, sub, onBackLabel = 'Буцах') {
  return `
    <header class="vs-header">
      <div class="vs-header-left">
        <button class="iconbtn" data-action="back" aria-label="${escapeHtml(onBackLabel)}" title="${escapeHtml(onBackLabel)}">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="m15 18-6-6 6-6"/></svg>
        </button>
        <h2 class="vs-title">${escapeHtml(title)}</h2>
      </div>
      <div class="vs-sub">${escapeHtml(sub)}</div>
    </header>
  `;
}

function renderNotice() {
  if (!state.notice) return '';
  const cls = state.notice.type === 'ok' ? 'ok' : state.notice.type === 'warn' ? 'warn' : '';
  return `<div class="vs-alert ${cls}">${escapeHtml(state.notice.text)}</div>`;
}

function renderHub() {
  return `
    <div class="vs-shell">
      ${renderHeader('Видео бүтээх', '3D хайрын түүх студи', 'Нүүр хуудас')}
      <div class="vs-hub-intro">
        <div class="vs-hub-kicker">3D хайрын видео студи</div>
        <h2>Бэлэн загвараар эхлэх үү, эсвэл цоо шинэ видео үүсгэх үү?</h2>
        <p>Таны 3D дүрийн хэв маяг, орчин, камерын өнцөг бүгдийг хадгалаад дуу хоолойтой MP4 видео болгон гаргана.</p>
      </div>
      <div class="vs-hub-grid">
        <button class="vs-hub-card featured" data-action="go-wizard">
          <div class="vs-hub-icon">
            <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3v3"/><path d="M18.36 5.64l-2.12 2.12"/><path d="M21 12h-3"/><path d="M5.64 5.64l2.12 2.12"/><path d="M3 12h3"/><path d="m12 8 3 6-3 7-3-7 3-6Z"/></svg>
          </div>
          <h3>Шинээр видео үүсгэх</h3>
          <p>Сэдэв бичээд AI түүх, сэтгэл хөдлөлтэй скрипт, эр/эм дуу хоолой үүсгээд дүрүүдээ зохиож MP4 болгоно.</p>
          <span class="vs-hub-cta">Эхлэх →</span>
        </button>

        <button class="vs-hub-card" data-action="go-template">
          <div class="vs-hub-icon">
            <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="16" rx="3"/><path d="M8 9h8"/><path d="M8 13h5"/></svg>
          </div>
          <h3>Бэлэн загвар</h3>
          <p>Бэлэн видео загвараас сонгож түүх, дүрүүд, нэр, эрэгтэй/эмэгтэй дуу хоолойг шууд солиод MP4 татна.</p>
          <span class="vs-hub-cta">Загвар нээх →</span>
        </button>

        <button class="vs-hub-card" data-action="go-coins">
          <div class="vs-hub-icon">🪙</div>
          <h3>Зоос авах ${coinState.coins !== null ? `· ${coinState.coins} байна` : ''}</h3>
          <p>Зоосны багц сонгож, шилжүүлгийн мэдээллээ илгээнэ. Admin баталгаажуулмагц зоос орно.</p>
          <span class="vs-hub-cta">Зоос авах →</span>
        </button>
        <button class="vs-hub-card" data-action="go-admin">
          <div class="vs-hub-icon">📊</div>
          <h3>Admin</h3>
          <p>Борлуулалт, захиалга, төлбөр баталгаажуулалт, багцын үнэ.</p>
          <span class="vs-hub-cta">Admin нээх →</span>
        </button>
        <button class="vs-hub-card" data-action="go-builder">
          <div class="vs-hub-icon">
            <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><circle cx="9" cy="8" r="3"/><circle cx="16" cy="9" r="2.5"/><path d="M3 20c0-3.3 2.7-6 6-6s6 2.7 6 6"/><path d="M14 14.5c2.8 0 5 2.2 5 5"/></svg>
          </div>
          <h3>Дүр бүтээх</h3>
          <p>3D дүрүүдийн үс, хувцас, царай, поз, орчноо эхлээд тусад нь өөрийнхөөрөө зохиож хадгална.</p>
          <span class="vs-hub-cta">3D студи нээх →</span>
        </button>
      </div>
    </div>
  `;
}

function renderLinesEditor() {
  const cfg = getConfig();
  const n0 = cfg.characters[0]?.name || 'Сарнай';
  const n1 = cfg.characters[1]?.name || 'Тэнгэр';

  const voiceDefaultsHtml = `
    <div class="vs-grid-3">
      <div class="vs-field">
        <label>${escapeHtml(n0)} — дуу хоолой</label>
        <select class="vs-select" data-voice-map="char0">${voiceOptionsHtml(state.voiceMap.char0)}</select>
      </div>
      <div class="vs-field">
        <label>${escapeHtml(n1)} — дуу хоолой</label>
        <select class="vs-select" data-voice-map="char1">${voiceOptionsHtml(state.voiceMap.char1)}</select>
      </div>
      <div class="vs-field">
        <label>Өгүүлэгч — дуу хоолой</label>
        <select class="vs-select" data-voice-map="narrator">${voiceOptionsHtml(state.voiceMap.narrator)}</select>
      </div>
    </div>
  `;

  const linesHtml = state.lines
    .map((ln, idx) => {
      const hasAud = state.audioByLine.has(ln.id);
      const aud = state.audioByLine.get(ln.id);
      return `
        <div class="vs-line ${hasAud ? 'has-audio' : ''}" data-line-id="${escapeHtml(ln.id)}">
          <div class="vs-line-top">
            <span class="vs-line-idx">${idx + 1}</span>
            <select class="vs-select" data-lf="speakerId" title="Хэлэгч">
              <option value="char0" ${ln.speakerId === 'char0' ? 'selected' : ''}>${escapeHtml(n0)}</option>
              <option value="char1" ${ln.speakerId === 'char1' ? 'selected' : ''}>${escapeHtml(n1)}</option>
              <option value="narrator" ${ln.speakerId === 'narrator' ? 'selected' : ''}>Өгүүлэгч</option>
            </select>
            <select class="vs-select" data-lf="emotion" title="Сэтгэл хөдлөл">${emotionOptionsHtml(ln.emotion)}</select>
            <select class="vs-select" data-lf="cameraAngle" title="Камерын өнцөг">${mapOptionsHtml(CAMERA_LABELS, ln.cameraAngle)}</select>
            <select class="vs-select" data-lf="pose" title="Поз">${mapOptionsHtml(POSE_LABELS, ln.pose)}</select>
            <button class="vs-btn sm ghost" data-action="del-line" data-idx="${idx}" title="Устгах">✕</button>
          </div>
          <textarea class="vs-line-text" data-lf="text" placeholder="Ярианы текст…">${escapeHtml(ln.text)}</textarea>
          <div class="vs-line-bottom">
            <div class="vs-row">
              <select class="vs-select" style="width:auto;min-height:36px;padding:4px 10px;font-size:12.5px" data-lf="scene" title="Орчин">${mapOptionsHtml(SCENE_LABELS, ln.scene)}</select>
              ${hasAud ? `<span class="vs-tag gold">Дуу бэлэн · ${(aud.durationSec || 4).toFixed(1)}с</span>` : `<span class="vs-tag">Дуу үүсгээгүй</span>`}
            </div>
            <div class="vs-row">
              ${hasAud ? `<button class="vs-btn sm" data-action="play-line" data-id="${escapeHtml(ln.id)}">▶ Сонсох</button>` : ''}
              <button class="vs-btn sm rose" data-action="tts-line" data-id="${escapeHtml(ln.id)}" ${state.busy ? 'disabled' : ''}>${hasAud ? 'Дахин дуу оруулах' : 'AI дуу үүсгэх'}</button>
            </div>
          </div>
        </div>
      `;
    })
    .join('');

  return `
    ${voiceDefaultsHtml}
    <div class="vs-row between">
      <div class="vs-row">
        <button class="vs-btn rose" data-action="tts-all" ${state.busy ? 'disabled' : ''}>
          ${state.busy === 'tts_all' ? `<span class="vs-spinner"></span> ${escapeHtml(state.mp4Status || 'Үүсгэж байна…')}` : 'Бүх дуу хоолойг үүсгэх'}
        </button>
        <button class="vs-btn sm" data-action="add-line">+ Мөр нэмэх</button>
      </div>
      <span class="vs-muted">Нийт ${state.lines.length} мөр</span>
    </div>
    <div class="vs-lines">${linesHtml}</div>
  `;
}

function renderCharacterSlots() {
  const cfg = getConfig();
  return `
    <div class="vs-char-slots">
      ${[0, 1]
        .map((i) => {
          const ch = cfg.characters[i] || {};
          const vKey = i === 0 ? 'char0' : 'char1';
          return `
            <div class="vs-char-slot">
              <div class="vs-char-slot-head">
                <h4>${i === 0 ? '1-р дүр' : '2-р дүр'}</h4>
                <span class="vs-tag rose">${ch.gender === 'male' ? 'Эрэгтэй' : 'Эмэгтэй'}</span>
              </div>
              <div class="vs-grid-2">
                <div class="vs-field">
                  <label>Нэр</label>
                  <input class="vs-input" data-char-name="${i}" value="${escapeHtml(ch.name || '')}" maxlength="20">
                </div>
                <div class="vs-field">
                  <label>Хүйс</label>
                  <select class="vs-select" data-char-gender="${i}">
                    <option value="female" ${ch.gender !== 'male' ? 'selected' : ''}>Эмэгтэй</option>
                    <option value="male" ${ch.gender === 'male' ? 'selected' : ''}>Эрэгтэй</option>
                  </select>
                </div>
              </div>
              <div class="vs-field">
                <label>Дуу хоолой</label>
                <select class="vs-select" data-voice-map="${vKey}">${voiceOptionsHtml(state.voiceMap[vKey])}</select>
              </div>
              <div class="vs-row">
                <button class="vs-btn primary sm" data-action="edit-chars">3D дүр бүтээх / солих</button>
                <button class="vs-btn sm" data-action="rand-char" data-idx="${i}">Санамсаргүй</button>
              </div>
            </div>
          `;
        })
        .join('')}
    </div>
  `;
}

function renderExportSection() {
  const { w, h } = getRenderDims();
  const timeline = buildTimeline();
  const readyVoices = state.lines.filter((l) => state.audioByLine.has(l.id)).length;
  const isWide = state.aspect === '16:9';

  return `
    <div class="vs-render-layout ${isWide ? 'wide' : ''}">
      <div class="vs-stage-box ${isWide ? 'wide' : ''}">
        <canvas id="vsComposite" width="${w}" height="${h}" style="${state.mp4Url ? 'display:none' : 'display:block'}"></canvas>
        ${state.mp4Url ? `<video id="vsMp4Player" src="${state.mp4Url}" controls playsinline></video>` : ''}
      </div>

      <div class="vs-card">
        <h3>MP4 видео гаргах</h3>
        <p class="vs-muted">Урт: ойролцоогоор ${timeline.totalDuration.toFixed(1)} сек · Дуу хоолой бэлэн: ${readyVoices}/${state.lines.length} мөр · Камерын өнцөг ба 3D хэв маяг автоматаар орно.</p>

        <div class="vs-field">
          <label>Хэмжээ / формат</label>
          <select class="vs-select" data-field="aspect">
            <option value="9:16" ${state.aspect === '9:16' ? 'selected' : ''}>9:16 Босоо · Reels (720×1280)</option>
            <option value="16:9" ${state.aspect === '16:9' ? 'selected' : ''}>16:9 Хэвтээ · YouTube (1280×720)</option>
          </select>
        </div>

        <div class="vs-field">
          <label>Арын хөгжим (заавал биш)</label>
          <label class="vs-file-pill" for="vsMusicFile">
            <span>${state.musicFile ? `♪ ${escapeHtml(state.musicFile.name)}` : '♪ Хөгжим сонгох (MP3, WAV)'}</span>
          </label>
          <input type="file" id="vsMusicFile" accept="audio/*" style="position:absolute;opacity:0;width:1px;height:1px;overflow:hidden">
        </div>

        ${state.musicFile ? `
          <div class="vs-field">
            <label>Арын хөгжмийн дуу: ${Math.round(state.musicVolume * 100)}%</label>
            <input type="range" min="0" max="0.8" step="0.05" value="${state.musicVolume}" data-field="musicVolume">
          </div>
        ` : ''}

        ${state.isExporting ? `
          <div class="vs-progress-wrap">
            <div class="vs-progress-track"><div class="vs-progress-fill" id="vsProgFill" style="width:${state.mp4Progress}%"></div></div>
            <div class="vs-muted" id="vsProgText">${escapeHtml(state.mp4Status)} (${state.mp4Progress}%)</div>
          </div>
        ` : ''}

        <div class="vs-row">
          ${state.mp4Url ? `
            <button class="vs-btn primary" data-action="download-mp4">⬇ MP4 татах</button>
            <button class="vs-btn" data-action="reset-preview">Дахин засах / үзэх</button>
          ` : `
            <button class="vs-btn primary" data-action="export-mp4" ${state.isExporting ? 'disabled' : ''}>
              ${state.isExporting ? '<span class="vs-spinner"></span> MP4 хийж байна…' : 'MP4 болгох'}
            </button>
            <button class="vs-btn" data-action="preview" ${state.isExporting ? 'disabled' : ''}>
              ${state.isPreviewing ? '⏹ Зогсоох' : '▶ Урьдчилан үзэх'}
            </button>
          `}
          <button class="vs-btn" data-action="download-html">Загвар татах</button>
        </div>
        ${state.isExporting ? `<button class="vs-btn sm ghost" data-action="cancel-export">Цуцлах</button>` : ''}
      </div>
    </div>
  `;
}

function renderWizard() {
  const steps = [
    [1, 'Сэдэв'],
    [2, 'Түүх'],
    [3, 'Скрипт & Дуу'],
    [4, 'Дүрүүд'],
    [5, 'MP4 Видео'],
  ];

  let bodyHtml = '';
  if (state.wizardStep === 1) {
    const cfg = getConfig();
    bodyHtml = `
      <div class="vs-card">
        <h3>Ямар сэдвээр видео хийх вэ?</h3>
        <p class="vs-muted">Сэдвээ бичмэгц AI хэд хэдэн түүх санал болгоно. Таалагдахгүй бол дахиад шинийг үүсгэж болно.</p>
        <div class="vs-field">
          <label>Сэдэв</label>
          <textarea class="vs-textarea" data-field="topic" placeholder="Ж: Бид хоёр бороотой өдөр кафед анх танилцаад хайртай болсон түүх…">${escapeHtml(state.topic)}</textarea>
        </div>
        <div class="vs-chips">
          ${TOPIC_PRESETS.map((t) => `<button class="vs-btn sm" data-topic-preset="${escapeHtml(t)}">${escapeHtml(t)}</button>`).join('')}
        </div>
        <div class="vs-grid-2">
          <div class="vs-field">
            <label>Уур амьсгал</label>
            <select class="vs-select" data-field="tone">
              <option value="романтик, дулаан" ${state.tone === 'романтик, дулаан' ? 'selected' : ''}>Романтик</option>
              <option value="хөгжилтэй, тоглоомтой" ${state.tone === 'хөгжилтэй, тоглоомтой' ? 'selected' : ''}>Хөгжилтэй</option>
              <option value="сэтгэл хөдөлгөм, драматик" ${state.tone === 'сэтгэл хөдөлгөм, драматик' ? 'selected' : ''}>Драматик</option>
              <option value="үлгэр мэт зөөлөн" ${state.tone === 'үлгэр мэт зөөлөн' ? 'selected' : ''}>Үлгэр мэт</option>
            </select>
          </div>
          <div class="vs-field">
            <label>Урт</label>
            <select class="vs-select" data-field="lineCount">
              <option value="6" ${Number(state.lineCount) === 6 ? 'selected' : ''}>Богино (~25с)</option>
              <option value="8" ${Number(state.lineCount) === 8 ? 'selected' : ''}>Дунд (~35с)</option>
              <option value="10" ${Number(state.lineCount) === 10 ? 'selected' : ''}>Урт (~45с)</option>
            </select>
          </div>
        </div>
        <div class="vs-grid-2">
          <div class="vs-field">
            <label>1-р дүрийн нэр</label>
            <input class="vs-input" data-char-name="0" value="${escapeHtml(cfg.characters[0]?.name || '')}" maxlength="20">
          </div>
          <div class="vs-field">
            <label>2-р дүрийн нэр</label>
            <input class="vs-input" data-char-name="1" value="${escapeHtml(cfg.characters[1]?.name || '')}" maxlength="20">
          </div>
        </div>
        <div class="vs-footer-nav">
          <button class="vs-btn ghost" data-action="back">Буцах</button>
          <button class="vs-btn primary" data-action="gen-stories" ${state.busy ? 'disabled' : ''}>
            ${state.busy === 'stories' ? '<span class="vs-spinner"></span> Үүсгэж байна…' : 'Түүх үүсгэх →'}
          </button>
        </div>
      </div>
    `;
  } else if (state.wizardStep === 2) {
    bodyHtml = `
      <div class="vs-card">
        <div class="vs-row between">
          <div>
            <h3>Түүхээ сонгоорой</h3>
            <p class="vs-muted">Сэдэв: ${escapeHtml(state.topic)}</p>
          </div>
          <button class="vs-btn" data-action="regen-stories" ${state.busy ? 'disabled' : ''}>
            ${state.busy === 'stories' ? '<span class="vs-spinner"></span> Шинээр үүсгэж байна…' : '↻ Дахиад шинийг үүсгэх'}
          </button>
        </div>
        <div class="vs-story-list">
          ${state.stories
            .map(
              (s) => `
              <button class="vs-story-card ${s.id === state.selectedStoryId ? 'selected' : ''}" data-select-story="${escapeHtml(s.id)}">
                <div class="vs-story-meta">
                  <span class="vs-kicker rose">${escapeHtml(SCENE_LABELS[s.scene] || s.scene)}</span>
                  <span>· ${escapeHtml(s.mood)}</span>
                </div>
                <h4>${escapeHtml(s.title)}</h4>
                <p>${escapeHtml(s.logline)}</p>
                <p style="font-size:12px;color:#ffd84d">Төгсгөл: ${escapeHtml(s.ending)}</p>
              </button>
            `
            )
            .join('')}
        </div>
        <div class="vs-footer-nav">
          <button class="vs-btn ghost" data-step="1">← Сэдэв рүү</button>
          <button class="vs-btn primary" data-action="gen-script" ${state.busy || !state.selectedStoryId ? 'disabled' : ''}>
            ${state.busy === 'script' ? '<span class="vs-spinner"></span> Скрипт бичиж байна…' : 'Энэ түүхээр скрипт үүсгэх →'}
          </button>
        </div>
      </div>
    `;
  } else if (state.wizardStep === 3) {
    bodyHtml = `
      <div class="vs-card">
        <div class="vs-row between">
          <div>
            <h3>Скрипт ба дуу хоолой</h3>
            <p class="vs-muted">Дүр бүрийн дуу хоолой (эмэгтэй/эрэгтэй/өгүүлэгч) болон сэтгэл хөдлөлийг сонгоод дуу үүсгээрэй.</p>
          </div>
          <button class="vs-btn" data-action="regen-script" ${state.busy ? 'disabled' : ''}>
            ${state.busy === 'script' ? '<span class="vs-spinner"></span> Дахин бичиж байна…' : '↻ Скрипт дахин үүсгэх'}
          </button>
        </div>
        <div class="vs-field">
          <label>Гарчиг</label>
          <input class="vs-input" data-field="scriptTitle" value="${escapeHtml(state.scriptTitle)}">
        </div>
        <div class="vs-field">
          <label>Скриптэд өөрчлөлт хүсвэл энд бичээд “Скрипт дахин үүсгэх” дарна уу</label>
          <input class="vs-input" data-field="scriptNote" value="${escapeHtml(state.scriptNote)}" placeholder="Ж: Илүү хөгжилтэй, богино, эсвэл төгсгөлд нь бөгж өгдөг болго…">
        </div>
        ${renderLinesEditor()}
        <div class="vs-footer-nav">
          <button class="vs-btn ghost" data-step="2">← Түүх рүү</button>
          <button class="vs-btn primary" data-step="4">Дүрүүдээ зохиох →</button>
        </div>
      </div>
    `;
  } else if (state.wizardStep === 4) {
    bodyHtml = `
      <div class="vs-card">
        <h3>Видеонд гарах дүрүүдээ зохиогоорой</h3>
        <p class="vs-muted">“3D дүр бүтээх / солих” дээр дараад үс, хувцас, царай, малгай, өнгийг өөрийнхөөрөө өөрчлөөд буцаж ирээрэй. Таны өмнөх 3D хэв маяг ба камерын өнцөг бүрэн хадгалагдана.</p>
        ${renderCharacterSlots()}
        <div class="vs-footer-nav">
          <button class="vs-btn ghost" data-step="3">← Скрипт рүү</button>
          <button class="vs-btn primary" data-step="5">Видео preview &amp; MP4 →</button>
        </div>
      </div>
    `;
  } else {
    bodyHtml = `
      ${renderExportSection()}
      <div class="vs-footer-nav">
        <button class="vs-btn ghost" data-step="4">← Дүрүүд рүү</button>
        <button class="vs-btn" data-action="go-template">Загвар болгон засах</button>
      </div>
    `;
  }

  return `
    <div class="vs-shell">
      ${renderHeader('Шинээр видео үүсгэх', `Алхам ${state.wizardStep} / 5`, 'Буцах')}
      <nav class="vs-steps">
        ${steps
          .map(
            ([n, label]) => `
            <button class="vs-step-btn ${state.wizardStep === n ? 'active' : state.wizardStep > n ? 'done' : ''}" data-step="${n}" ${n > 1 && state.stories.length === 0 && n === 2 ? 'disabled' : ''}>
              <span class="vs-step-num">${n}</span>
              <span>${escapeHtml(label)}</span>
            </button>
          `
          )
          .join('')}
      </nav>
      ${renderNotice()}
      ${bodyHtml}
    </div>
  `;
}

function renderTemplate() {
  const isWide = state.aspect === '16:9';
  const showIframe = state.tplSource === 'upload' && state.tplRawHtml && state.tplPreviewMode === 'iframe';
  const steps = [
    [1, 'Загвар'],
    [2, 'Дүр & Дуу'],
    [3, 'Яриа'],
    [4, 'MP4'],
  ];

  const totalTpls = BUILTIN_TEMPLATES.length;
  const activeIdx = Math.max(0, BUILTIN_TEMPLATES.findIndex((t) => t.id === state.tplId));
  const activeTpl = BUILTIN_TEMPLATES[activeIdx] || BUILTIN_TEMPLATES[0];
  const activeStory =
    activeTpl.stories?.find((s) => s.id === state.tplStoryId) ||
    (activeTpl.stories && activeTpl.stories[0]) ||
    null;

  const getFanOffset = (idx) => {
    let diff = idx - activeIdx;
    if (diff > totalTpls / 2) diff -= totalTpls;
    if (diff < -totalTpls / 2) diff += totalTpls;
    if (diff >= -2 && diff <= 2) return String(diff);
    return 'hidden';
  };

  let bodyHtml = '';
  if (state.tplStep === 1) {
    bodyHtml = `
      <div class="vs-card">
        <div class="vs-row between">
          <div>
            <h3>Бэлэн загвар сонгох</h3>
            <p class="vs-muted">${state.tplExpanded ? 'Хажуу тийш гүйлгэж эсвэл карт дээр дарж загвараа солино уу. Доор нь бүх мэдээлэл харагдана.' : 'Голын карт дээр дармагц хажуу тийш дэлгэгдэж, доор нь мэдээллүүд нь гарч ирнэ.'}</p>
          </div>
        </div>

        ${state.tplExpanded ? `
          <div class="vs-tpl-wide-wrap" id="vsTplWideWrap">
            <div class="vs-tpl-wide-strip" id="vsTplWideStrip" aria-label="Дэлгэгдсэн загварууд">
              ${BUILTIN_TEMPLATES.map((t) => {
                const isAct = t.id === activeTpl.id;
                const lineCount = (t.stories?.[0]?.lines || t.lines || []).length;
                return `
                  <button type="button" class="vs-wide-card ${isAct ? 'active' : ''}" data-wide-card="${escapeHtml(t.id)}" aria-label="${escapeHtml(t.title)} — ${escapeHtml(t.subtitle || '')}">
                    <img src="${escapeHtml(t.image)}" alt="${escapeHtml(t.title)}" loading="eager" referrerpolicy="no-referrer">
                    <div class="vs-wide-card-top">
                      <div>
                        <h4 class="vs-fan-title">${escapeHtml(t.title)}</h4>
                        <p class="vs-fan-sub">${escapeHtml(t.subtitle || SCENE_LABELS[t.scene] || '')}</p>
                      </div>
                      <span class="vs-fan-badge">${escapeHtml(t.badge || '3D')}</span>
                    </div>
                    <div class="vs-wide-card-bottom">
                      <span>${escapeHtml(SCENE_LABELS[t.scene] || t.scene)}</span>
                      <span>${escapeHtml(t.durationLabel || '~20 сек')} · ${lineCount} мөр</span>
                    </div>
                  </button>
                `;
              }).join('')}
            </div>

            <div class="vs-tpl-controls">
              <button type="button" class="vs-fan-arrow" data-fan-move="-1" aria-label="Өмнөх загвар">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="m15 18-6-6 6-6"/></svg>
              </button>
              <div class="vs-fan-dots" role="tablist" aria-label="Загварууд">
                ${BUILTIN_TEMPLATES.map(
                  (t, idx) => `<button type="button" class="vs-fan-dot ${idx === activeIdx ? 'active' : ''}" data-fan-idx="${idx}" aria-label="${escapeHtml(t.title)}"></button>`
                ).join('')}
              </div>
              <button type="button" class="vs-fan-arrow" data-fan-move="1" aria-label="Дараах загвар">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="m9 18 6-6-6-6"/></svg>
              </button>
            </div>

            <div class="vs-tpl-info-panel" id="vsTplInfoPanel">
              <div class="vs-tpl-info-top">
                <span class="vs-tpl-meta-line">${escapeHtml(SCENE_LABELS[activeTpl.scene] || activeTpl.scene)} · ${escapeHtml(activeTpl.durationLabel || '~20 сек')} · ${(activeTpl.stories?.[0]?.lines || activeTpl.lines || []).length} мөр яриа</span>
                <button type="button" class="vs-btn sm ghost" data-action="close-tpl-detail">← Хураах</button>
              </div>
              <h4>${escapeHtml(activeTpl.title)} — ${escapeHtml(activeTpl.subtitle || '')}</h4>
              <p class="vs-tpl-info-desc">${escapeHtml(activeTpl.desc)}</p>

              <div class="vs-tpl-specs-grid">
                <div class="vs-tpl-spec-item">
                  <span>Дүр</span>
                  <strong>${escapeHtml(activeTpl.charsSummary || '2 дүр')}</strong>
                </div>
                <div class="vs-tpl-spec-item">
                  <span>Дуу хоолой</span>
                  <strong>${escapeHtml(activeTpl.voiceSummary || 'Эрэгтэй / Эмэгтэй')}</strong>
                </div>
                <div class="vs-tpl-spec-item">
                  <span>Эффект ба камер</span>
                  <strong>${escapeHtml(activeTpl.effectSummary || '3D камер & шар хадмал')}</strong>
                </div>
              </div>

              <div class="vs-tpl-info-actions">
                <button class="vs-btn ghost" type="button" data-action="close-tpl-detail">← Карт руу буцах</button>
                <button class="vs-btn primary" type="button" data-use-tpl="${escapeHtml(activeTpl.id)}">Энэ загварыг ашиглах →</button>
              </div>
            </div>
          </div>
        ` : `
          <div class="vs-tpl-deck-wrap">
            <div class="vs-tpl-fan" id="vsTplFan" aria-label="Бэлэн видео загваруудын карт">
              ${BUILTIN_TEMPLATES.map((t, idx) => {
                const offset = getFanOffset(idx);
                return `
                  <button type="button" class="vs-fan-card" data-fan-card="${escapeHtml(t.id)}" data-offset="${offset}" aria-label="${escapeHtml(t.title)} — ${escapeHtml(t.subtitle || '')}">
                    <img src="${escapeHtml(t.image)}" alt="${escapeHtml(t.title)}" loading="eager" referrerpolicy="no-referrer">
                    <div class="vs-fan-card-top">
                      <div>
                        <h4 class="vs-fan-title">${escapeHtml(t.title)}</h4>
                        <p class="vs-fan-sub">${escapeHtml(t.subtitle || SCENE_LABELS[t.scene] || '')}</p>
                      </div>
                      <span class="vs-fan-badge">${escapeHtml(t.badge || '3D')}</span>
                    </div>
                    <div class="vs-fan-card-bottom">
                      <span>${escapeHtml(t.durationLabel || '~20 сек')}</span>
                      <span class="vs-fan-open-cue">Дэлгэх →</span>
                    </div>
                  </button>
                `;
              }).join('')}
            </div>

            <div class="vs-tpl-controls">
              <button type="button" class="vs-fan-arrow" data-fan-move="-1" aria-label="Өмнөх загвар">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="m15 18-6-6 6-6"/></svg>
              </button>
              <div class="vs-fan-dots" role="tablist" aria-label="Загварууд">
                ${BUILTIN_TEMPLATES.map(
                  (t, idx) => `<button type="button" class="vs-fan-dot ${idx === activeIdx ? 'active' : ''}" data-fan-idx="${idx}" aria-label="${escapeHtml(t.title)}"></button>`
                ).join('')}
              </div>
              <button type="button" class="vs-fan-arrow" data-fan-move="1" aria-label="Дараах загвар">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="m9 18 6-6-6-6"/></svg>
              </button>
            </div>
          </div>

          <div class="vs-row" style="justify-content:center">
            <button type="button" class="vs-btn primary" data-action="open-tpl-detail">«${escapeHtml(activeTpl.title)}» дэлгэж үзэх →</button>
          </div>
        `}

        <div class="vs-dropzone">
          <strong>Өөрийн бэлэн загвар файлаа оруулах</strong>
          <span class="vs-muted">Дүрийн тохиргоо, {{NAME_0}}, {{NAME_1}} болон ярианы скрипт автоматаар танигдаж солигдоно.</span>
          <label class="vs-btn rose sm" for="vsHtmlUpload">Загвар файл сонгох</label>
          <input type="file" id="vsHtmlUpload" accept=".html,.htm,text/html" style="position:absolute;opacity:0;width:1px;height:1px;overflow:hidden">
        </div>
        ${state.tplDetectedInfo ? `<div class="vs-alert ok">${escapeHtml(state.tplDetectedInfo)}</div>` : ''}
        ${state.tplSource === 'upload' ? `
          <div class="vs-grid-2">
            <div class="vs-field">
              <label>Хуучин нэр (1-р дүр)</label>
              <input class="vs-input" data-field="tplOldName0" value="${escapeHtml(state.tplOldName0)}" placeholder="Ж: Батаа">
            </div>
            <div class="vs-field">
              <label>Хуучин нэр (2-р дүр)</label>
              <input class="vs-input" data-field="tplOldName1" value="${escapeHtml(state.tplOldName1)}" placeholder="Ж: Цолмон">
            </div>
          </div>
        ` : ''}
        <div class="vs-footer-nav">
          <button class="vs-btn ghost" data-action="back">Буцах</button>
          <button class="vs-btn primary" data-tpl-step="2">Дүр &amp; Дуу солих →</button>
        </div>
      </div>
    `;
  } else if (state.tplStep === 2) {
    bodyHtml = `
      <div class="vs-card">
        <h3>Дүрүүдээ орлуулж, дуу хоолойгоо солих</h3>
        <p class="vs-muted">Загварын дүрүүдийн оронд өөрийн 3D дүр, нэр, эр/эм дуу хоолойг тохируулаад шууд MP4 болгоно.</p>
        <div class="vs-field">
          <label>Видеоны гарчиг</label>
          <input class="vs-input" data-field="scriptTitle" value="${escapeHtml(state.scriptTitle)}">
        </div>
        ${renderCharacterSlots()}
        <div class="vs-footer-nav">
          <button class="vs-btn ghost" data-tpl-step="1">← Загвар</button>
          <div class="vs-row">
            <button class="vs-btn sm" data-tpl-step="3">Яриа засах</button>
            <button class="vs-btn primary" data-tpl-step="4">Шууд MP4 хийх →</button>
          </div>
        </div>
      </div>
    `;
  } else if (state.tplStep === 3) {
    bodyHtml = `
      <div class="vs-card">
        <h3>Яриа ба дуу хоолой</h3>
        ${renderLinesEditor()}
        <div class="vs-footer-nav">
          <button class="vs-btn ghost" data-tpl-step="2">← Дүр &amp; Дуу</button>
          <button class="vs-btn primary" data-tpl-step="4">Preview &amp; MP4 →</button>
        </div>
      </div>
    `;
  } else {
    bodyHtml = `
      ${state.tplSource === 'upload' ? `
        <div class="vs-row">
          <button class="vs-btn sm ${!showIframe ? 'rose' : ''}" data-tpl-view="3d">3D Видео тайз</button>
          <button class="vs-btn sm ${showIframe ? 'rose' : ''}" data-tpl-view="iframe">Загвар preview</button>
        </div>
      ` : ''}
      ${showIframe ? `
        <div class="vs-render-layout ${isWide ? 'wide' : ''}">
          <div class="vs-stage-box ${isWide ? 'wide' : ''}">
            <iframe id="vsTplIframe" sandbox="allow-scripts" title="Загварын урьдчилсан харагдац"></iframe>
          </div>
          <div class="vs-card">
            <h3>Загварын урьдчилсан харагдац</h3>
            <p class="vs-muted">Шинэ дүр, нэр, дуу хоолойгоо оруулж харуулж байна.</p>
            <div class="vs-row">
              <button class="vs-btn primary" data-action="download-html">⬇ Загвар татах</button>
              <button class="vs-btn rose" data-tpl-view="3d">3D тайзнаас MP4 →</button>
            </div>
          </div>
        </div>
      ` : renderExportSection()}
      <div class="vs-footer-nav">
        <button class="vs-btn ghost" data-tpl-step="3">← Яриа</button>
        <button class="vs-btn" data-tpl-step="1">Загвар солих</button>
      </div>
    `;
  }

  return `
    <div class="vs-shell">
      ${renderHeader('Бэлэн загвар', `Алхам ${state.tplStep} / 4`, 'Буцах')}
      <nav class="vs-steps">
        ${steps
          .map(
            ([n, label]) => `
            <button class="vs-step-btn ${state.tplStep === n ? 'active' : state.tplStep > n ? 'done' : ''}" data-tpl-step="${n}">
              <span class="vs-step-num">${n}</span>
              <span>${escapeHtml(label)}</span>
            </button>
          `
          )
          .join('')}
      </nav>
      ${renderNotice()}
      ${bodyHtml}
    </div>
  `;
}


// ---------- Зоос / төлбөр / Admin ----------
const coinState = {
  phone: localStorage.getItem('lsPhone') || '',
  name: localStorage.getItem('lsName') || '',
  coins: null,
  packages: [],
  selectedPkg: 'p30',
  note: '',
  lastOrder: null,
  adminPin: sessionStorage.getItem('lsAdminPin') || '',
  admin: null,
};
function saveCoinIdentity() {
  localStorage.setItem('lsPhone', coinState.phone);
  localStorage.setItem('lsName', coinState.name);
}
async function fetchPackages() {
  try {
    const r = await fetch('/api/packages');
    if (r.ok) { const d = await r.json(); coinState.packages = d.packages || []; }
  } catch {}
  if (!coinState.packages.length) coinState.packages = [
    { id: 'p10', coins: 10, price: 2900, label: 'Эхлэл' },
    { id: 'p30', coins: 30, price: 7900, label: 'Хамгийн их авдаг' },
    { id: 'p100', coins: 100, price: 19900, label: 'Хамгийн хэмнэлттэй' },
  ];
}
async function checkBalance(showNotice = true) {
  if (!coinState.phone) { setNotice('warn', 'Утасны дугаараа оруулна уу.'); return; }
  saveCoinIdentity();
  try {
    const r = await fetch(`/api/balance?phone=${encodeURIComponent(coinState.phone)}`);
    const d = await r.json();
    if (!r.ok) throw new Error(d.error || 'Шалгаж чадсангүй.');
    coinState.coins = d.coins;
    if (showNotice) state.notice = { type: 'ok', text: `Таны үлдэгдэл: ${d.coins} зоос` };
  } catch (e) { state.notice = { type: 'err', text: String(e.message || e) }; }
  render();
}
async function spendCoins(amount) {
  if (!coinState.phone) {
    state.view = 'coins';
    state.notice = { type: 'warn', text: `Энэ үйлдэл ${amount} зоос. Эхлээд утасны дугаараа оруулаарай (шинэ хэрэглэгчид 5 зоос үнэгүй).` };
    fetchPackages().then(render); render();
    return false;
  }
  try {
    const r = await fetch('/api/spend', { method: 'POST', headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ phone: coinState.phone, name: coinState.name, amount }) });
    const d = await r.json();
    if (!r.ok) {
      coinState.coins = d.coins ?? coinState.coins;
      state.view = 'coins';
      state.notice = { type: 'warn', text: d.error || 'Зоос хүрэхгүй байна.' };
      fetchPackages().then(render); render();
      return false;
    }
    coinState.coins = d.coins;
    return true;
  } catch { return true; }
}
async function submitOrder() {
  if (!coinState.name || !coinState.phone) { setNotice('warn', 'Нэр, утасны дугаараа бүрэн оруулна уу.'); return; }
  saveCoinIdentity();
  try {
    const r = await fetch('/api/orders', { method: 'POST', headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name: coinState.name, phone: coinState.phone, packageId: coinState.selectedPkg, note: coinState.note }) });
    const d = await r.json();
    if (!r.ok) throw new Error(d.error || 'Захиалга үүсгэж чадсангүй.');
    coinState.lastOrder = { ...d.order, instruction: d.instruction };
    state.notice = { type: 'ok', text: `Захиалга ${d.order.code} үүслээ. Шилжүүлгээ хийгээд admin баталгаажуулахыг хүлээнэ үү.` };
  } catch (e) { state.notice = { type: 'err', text: String(e.message || e) }; }
  render();
}
async function adminFetch(path, opts = {}) {
  const r = await fetch(path, { ...opts, headers: { 'Content-Type': 'application/json', 'x-admin-pin': coinState.adminPin, ...(opts.headers || {}) } });
  const d = await r.json().catch(() => ({}));
  if (!r.ok) throw new Error(d.error || 'Admin алдаа.');
  return d;
}
async function loadAdmin() {
  try {
    coinState.admin = await adminFetch('/api/admin/summary');
    sessionStorage.setItem('lsAdminPin', coinState.adminPin);
    state.notice = null;
  } catch (e) { coinState.admin = null; state.notice = { type: 'err', text: String(e.message || e) }; }
  render();
}
function fmtMnt(n) { return `${Number(n || 0).toLocaleString('mn-MN')}₮`; }
function renderCoins() {
  return `
    <div class="vs-shell">
      ${renderHeader('Зоос худалдаж авах', coinState.coins === null ? 'Үлдэгдэл шалгах' : `${coinState.coins} зоос байна`, 'Буцах')}
      ${renderNotice()}
      <div class="vs-card">
        <h3>🪙 Зоосны багц</h3>
        <p class="vs-muted">Түүх үүсгэх 1 зоос · Скрипт 2 зоос · Дуу хоолой (бүгд) 3 зоос. Шинэ хэрэглэгчид 5 зоос үнэгүй.</p>
        <div class="coin-grid">
          ${coinState.packages.map((p) => `
            <button class="coin-pkg ${coinState.selectedPkg === p.id ? 'selected' : ''}" data-pkg="${escapeHtml(p.id)}">
              <span class="coin-pkg-label">${escapeHtml(p.label || '')}</span>
              <strong>${p.coins} зоос</strong>
              <span>${fmtMnt(p.price)}</span>
            </button>`).join('')}
        </div>
        <div class="vs-grid-2">
          <div class="vs-field"><label>Нэр</label><input class="vs-input" data-coin-field="name" value="${escapeHtml(coinState.name)}" placeholder="Таны нэр"></div>
          <div class="vs-field"><label>Утасны дугаар</label><input class="vs-input" data-coin-field="phone" inputmode="tel" value="${escapeHtml(coinState.phone)}" placeholder="88xxxxxx"></div>
        </div>
        <div class="vs-field"><label>Шилжүүлгийн тэмдэглэл (заавал биш)</label>
          <input class="vs-input" data-coin-field="note" value="${escapeHtml(coinState.note)}" placeholder="Банк, шилжүүлсэн цаг г.м."></div>
        ${coinState.lastOrder ? `<div class="vs-alert ok">Захиалгын код: <b>${escapeHtml(coinState.lastOrder.code)}</b><br>${escapeHtml(coinState.lastOrder.instruction || '')}<br>Төлөв: хүлээгдэж байна — admin «төлөгдсөн» гэж баталгаажуулмагц зоос орно.</div>` : ''}
        <div class="vs-row">
          <button class="vs-btn primary" data-action="submit-order">Захиалга үүсгэх</button>
          <button class="vs-btn" data-action="check-balance">Үлдэгдэл шалгах</button>
        </div>
      </div>
    </div>`;
}
function renderAdmin() {
  const a = coinState.admin;
  if (!a) return `
    <div class="vs-shell admin-shell">
      ${renderHeader('Admin', 'Нэвтрэх', 'Буцах')}
      ${renderNotice()}
      <div class="admin-card">
        <h3>🔐 Admin PIN</h3>
        <div class="vs-field"><input class="vs-input admin-input" type="password" inputmode="numeric" data-coin-field="adminPin" value="${escapeHtml(coinState.adminPin)}" placeholder="PIN"></div>
        <button class="vs-btn primary" data-action="admin-login">Нэвтрэх</button>
      </div>
    </div>`;
  const statusLabel = { pending: 'Хүлээгдэж байна', paid: 'Төлөгдсөн', rejected: 'Татгалзсан' };
  return `
    <div class="vs-shell admin-shell">
      ${renderHeader('Admin', 'Love Story dashboard', 'Буцах')}
      ${renderNotice()}
      <div class="admin-hero">
        <div class="admin-hero-label">Нийт борлуулалт</div>
        <div class="admin-hero-num">${fmtMnt(a.totalSales)}</div>
        <div class="admin-stats">
          <div><span>Хүлээгдэж буй</span><strong>${a.pendingCount}</strong></div>
          <div><span>Төлөгдсөн захиалга</span><strong>${a.paidCount}</strong></div>
          <div><span>Хэрэглэгчдийн зоос</span><strong>${a.totalCoins}</strong></div>
        </div>
      </div>
      <div class="admin-card">
        <h3>Захиалгууд</h3>
        ${a.orders.length ? a.orders.map((o) => `
          <div class="admin-order">
            <div>
              <b>${escapeHtml(o.code)}</b> · ${escapeHtml(o.name)} · ${escapeHtml(o.phone)}<br>
              <span>${o.coins} зоос · ${fmtMnt(o.amount)} · ${statusLabel[o.status] || o.status}${o.note ? ` · ${escapeHtml(o.note)}` : ''}</span><br>
              <small>${new Date(o.createdAt).toLocaleString('mn-MN')}</small>
            </div>
            ${o.status === 'pending' ? `<div class="vs-row">
              <button class="vs-btn primary sm" data-action="admin-confirm" data-code="${escapeHtml(o.code)}">Төлөгдсөн ✓</button>
              <button class="vs-btn sm" data-action="admin-reject" data-code="${escapeHtml(o.code)}">Татгалзах</button>
            </div>` : ''}
          </div>`).join('') : '<p class="vs-muted">Захиалга алга.</p>'}
      </div>
      <div class="admin-card">
        <h3>Багцын үнэ засах</h3>
        ${a.packages.map((p) => `
          <div class="admin-price-row">
            <span>${escapeHtml(p.label || p.id)}</span>
            <label>Зоос <input class="vs-input admin-input" type="number" data-admin-coins="${escapeHtml(p.id)}" value="${p.coins}"></label>
            <label>Үнэ ₮ <input class="vs-input admin-input" type="number" data-admin-price="${escapeHtml(p.id)}" value="${p.price}"></label>
          </div>`).join('')}
        <button class="vs-btn primary" data-action="admin-save-prices">Үнэ хадгалах</button>
        <button class="vs-btn" data-action="admin-refresh">↻ Шинэчлэх</button>
      </div>
    </div>`;
}

function render() {
  if (!state.open) {
    root.innerHTML = '';
    return;
  }
  const html =
    state.view === 'wizard'
      ? renderWizard()
      : state.view === 'template'
        ? renderTemplate()
        : state.view === 'coins'
          ? renderCoins()
          : state.view === 'admin'
            ? renderAdmin()
            : renderHub();

  root.innerHTML = `<div class="vs-overlay">${html}</div>`;
  bindEvents();

  // Mount initial preview frame when composite canvas is visible
  const comp = root.querySelector('#vsComposite');
  if (comp && !state.mp4Url && !state.isPreviewing && !state.isExporting) {
    const { w, h } = getRenderDims();
    comp.width = w;
    comp.height = h;
    const timeline = buildTimeline();
    drawCompositeFrame(comp.getContext('2d'), w, h, timeline, state.scriptTitle ? 0.5 : 0.2);
  }

  // Safely load patched HTML inside sandboxed iframe
  const iframe = root.querySelector('#vsTplIframe');
  if (iframe) {
    iframe.srcdoc = buildPatchedTemplateHtml();
  }
}

function bindEvents() {
  // Navigation & actions
  root.querySelectorAll('[data-action]').forEach((el) => {
    el.onclick = () => handleAction(el.dataset.action, el);
  });

  root.querySelectorAll('[data-coin-field]').forEach((el) => {
    el.addEventListener('input', () => { coinState[el.dataset.coinField] = el.value; });
  });
  root.querySelectorAll('[data-pkg]').forEach((el) => {
    el.onclick = () => { coinState.selectedPkg = el.dataset.pkg; render(); };
  });
  root.querySelectorAll('[data-step]').forEach((el) => {
    el.onclick = () => {
      const next = Number(el.dataset.step);
      if (next >= 1 && next <= 5) {
        stopPlayback();
        state.wizardStep = next;
        state.notice = null;
        render();
      }
    };
  });

  root.querySelectorAll('[data-tpl-step]').forEach((el) => {
    el.onclick = () => {
      const next = Number(el.dataset.tplStep);
      if (next >= 1 && next <= 4) {
        stopPlayback();
        state.tplStep = next;
        state.notice = null;
        render();
      }
    };
  });

  root.querySelectorAll('[data-topic-preset]').forEach((el) => {
    el.onclick = () => {
      state.topic = el.dataset.topicPreset;
      const ta = root.querySelector('[data-field="topic"]');
      if (ta) ta.value = state.topic;
    };
  });

  root.querySelectorAll('[data-select-story]').forEach((el) => {
    el.onclick = () => {
      state.selectedStoryId = el.dataset.selectStory;
      render();
    };
  });

  // Fanned Template Deck interactions
  const fanEl = root.querySelector('#vsTplFan');
  if (fanEl) {
    let startX = 0;
    let moved = false;
    fanEl.addEventListener('touchstart', (e) => {
      startX = e.touches[0]?.clientX || 0;
      moved = false;
    }, { passive: true });
    fanEl.addEventListener('touchmove', (e) => {
      if (Math.abs((e.touches[0]?.clientX || 0) - startX) > 12) moved = true;
    }, { passive: true });
    fanEl.addEventListener('touchend', (e) => {
      if (!moved) return;
      const dx = (e.changedTouches[0]?.clientX || 0) - startX;
      if (Math.abs(dx) > 42) {
        const cur = Math.max(0, BUILTIN_TEMPLATES.findIndex((t) => t.id === state.tplId));
        const dir = dx < 0 ? 1 : -1;
        const nextIdx = (cur + dir + BUILTIN_TEMPLATES.length) % BUILTIN_TEMPLATES.length;
        selectTemplateInPlace(BUILTIN_TEMPLATES[nextIdx].id, dir);
      }
    }, { passive: true });
  }

  // Smooth in-place template switcher — never re-renders overlay or flashes background
  function updateTplInfoPanel(tpl, dir = 1) {
    const panel = root.querySelector('#vsTplInfoPanel');
    if (!tpl || !panel) return;
    const lineCount = (tpl.stories?.[0]?.lines || tpl.lines || []).length;
    panel.innerHTML = `
      <div class="vs-tpl-info-top">
        <span class="vs-tpl-meta-line">${escapeHtml(SCENE_LABELS[tpl.scene] || tpl.scene)} · ${escapeHtml(tpl.durationLabel || '~20 сек')} · ${lineCount} мөр яриа</span>
        <button type="button" class="vs-btn sm ghost" data-action="close-tpl-detail">← Хураах</button>
      </div>
      <h4>${escapeHtml(tpl.title)} — ${escapeHtml(tpl.subtitle || '')}</h4>
      <p class="vs-tpl-info-desc">${escapeHtml(tpl.desc)}</p>
      <div class="vs-tpl-specs-grid">
        <div class="vs-tpl-spec-item"><span>Дүр</span><strong>${escapeHtml(tpl.charsSummary || '2 дүр')}</strong></div>
        <div class="vs-tpl-spec-item"><span>Дуу хоолой</span><strong>${escapeHtml(tpl.voiceSummary || 'Эрэгтэй / Эмэгтэй')}</strong></div>
        <div class="vs-tpl-spec-item"><span>Эффект ба камер</span><strong>${escapeHtml(tpl.effectSummary || '3D камер & шар хадмал')}</strong></div>
      </div>
      <div class="vs-tpl-info-actions">
        <button class="vs-btn ghost" type="button" data-action="close-tpl-detail">← Карт руу буцах</button>
        <button class="vs-btn primary" type="button" data-use-tpl="${escapeHtml(tpl.id)}">Энэ загварыг ашиглах →</button>
      </div>
    `;
    panel.classList.remove('vs-slide-next', 'vs-slide-prev');
    void panel.offsetWidth; // trigger directional slide cleanly
    panel.classList.add(dir >= 0 ? 'vs-slide-next' : 'vs-slide-prev');
    panel.querySelectorAll('[data-action]').forEach((b) => {
      b.onclick = () => handleAction(b.dataset.action, b);
    });
    panel.querySelectorAll('[data-use-tpl]').forEach((b) => {
      b.onclick = (e) => {
        e.stopPropagation();
        stopPlayback();
        loadBuiltinTemplate(b.getAttribute('data-use-tpl') || state.tplId);
        state.tplStep = 2;
        state.notice = { type: 'ok', text: 'Загвар сонгогдлоо! Одоо өөрийн 3D дүр, нэр, дуу хоолойг орлуулаад MP4 болгоорой.' };
        render();
      };
    });
  }

  function centerWideCard(strip, card, instant = false) {
    if (!strip || !card) return;
    const targetLeft = card.offsetLeft - (strip.clientWidth - card.offsetWidth) / 2;
    strip.scrollTo({ left: Math.max(0, targetLeft), behavior: instant ? 'instant' : 'smooth' });
  }

  let suppressScrollSyncUntil = 0;

  function selectTemplateInPlace(targetId, dirHint = 0, skipScroll = false) {
    const oldIdx = Math.max(0, BUILTIN_TEMPLATES.findIndex((t) => t.id === state.tplId));
    const newIdx = Math.max(0, BUILTIN_TEMPLATES.findIndex((t) => t.id === targetId));
    const tpl = BUILTIN_TEMPLATES[newIdx];
    if (!tpl || tpl.id === state.tplId) return;

    const dir = dirHint || (newIdx >= oldIdx ? 1 : -1);
    stopPlayback();
    loadBuiltinTemplate(tpl.id);

    // Update dot indicators in place
    root.querySelectorAll('.vs-fan-dot').forEach((dot, i) => {
      dot.classList.toggle('active', i === newIdx);
    });

    // If fanned deck is mounted, smoothly rotate cards via data-offset CSS spring
    const fanDom = root.querySelector('#vsTplFan');
    if (fanDom) {
      const total = BUILTIN_TEMPLATES.length;
      fanDom.querySelectorAll('[data-fan-card]').forEach((card, idx) => {
        let diff = idx - newIdx;
        if (diff > total / 2) diff -= total;
        if (diff < -total / 2) diff += total;
        card.setAttribute('data-offset', diff >= -2 && diff <= 2 ? String(diff) : 'hidden');
      });
      const openBtn = root.querySelector('[data-action="open-tpl-detail"]');
      if (openBtn) openBtn.textContent = `«${tpl.title}» дэлгэж үзэх →`;
    }

    // If expanded sideways strip is mounted, smoothly slide horizontally + update info panel
    const stripDom = root.querySelector('#vsTplWideStrip');
    if (stripDom) {
      let targetCard = null;
      stripDom.querySelectorAll('.vs-wide-card').forEach((c) => {
        const isMatch = c.getAttribute('data-wide-card') === tpl.id;
        c.classList.toggle('active', isMatch);
        if (isMatch) targetCard = c;
      });
      if (!skipScroll && targetCard) {
        suppressScrollSyncUntil = Date.now() + 480;
        centerWideCard(stripDom, targetCard, false);
      }
      updateTplInfoPanel(tpl, dir);
    }
  }

  // Center active card automatically inside expanded sideways strip & sync info panel on swipe
  const wideStrip = root.querySelector('#vsTplWideStrip');
  if (wideStrip) {
    const activeWideCard = wideStrip.querySelector('.vs-wide-card.active');
    if (activeWideCard) {
      requestAnimationFrame(() => {
        centerWideCard(wideStrip, activeWideCard, true);
      });
    }
    wideStrip.querySelectorAll('[data-wide-card]').forEach((el) => {
      el.onclick = () => {
        const targetId = el.getAttribute('data-wide-card');
        if (targetId && targetId !== state.tplId) {
          selectTemplateInPlace(targetId);
        }
      };
    });
    let scrollTimer = null;
    wideStrip.addEventListener('scroll', () => {
      if (Date.now() < suppressScrollSyncUntil) return;
      if (scrollTimer) clearTimeout(scrollTimer);
      scrollTimer = setTimeout(() => {
        if (Date.now() < suppressScrollSyncUntil) return;
        const stripRect = wideStrip.getBoundingClientRect();
        const centerX = stripRect.left + stripRect.width / 2;
        let bestId = state.tplId;
        let bestDist = Infinity;
        wideStrip.querySelectorAll('.vs-wide-card').forEach((card) => {
          const r = card.getBoundingClientRect();
          const d = Math.abs(r.left + r.width / 2 - centerX);
          if (d < bestDist) {
            bestDist = d;
            bestId = card.getAttribute('data-wide-card');
          }
        });
        if (bestId && bestId !== state.tplId) {
          selectTemplateInPlace(bestId, 0, true);
        }
      }, 95);
    }, { passive: true });
  }

  root.querySelectorAll('[data-fan-card]').forEach((el) => {
    el.onclick = () => {
      const targetId = el.getAttribute('data-fan-card');
      const offset = el.getAttribute('data-offset');
      if (offset === '0') {
        stopPlayback();
        state.tplExpanded = true;
        loadBuiltinTemplate(targetId);
        render();
      } else {
        selectTemplateInPlace(targetId);
      }
    };
  });

  root.querySelectorAll('[data-fan-move]').forEach((el) => {
    el.onclick = () => {
      const delta = Number(el.getAttribute('data-fan-move')) || 1;
      const cur = Math.max(0, BUILTIN_TEMPLATES.findIndex((t) => t.id === state.tplId));
      const nextIdx = (cur + delta + BUILTIN_TEMPLATES.length) % BUILTIN_TEMPLATES.length;
      selectTemplateInPlace(BUILTIN_TEMPLATES[nextIdx].id, delta);
    };
  });

  root.querySelectorAll('[data-fan-idx]').forEach((el) => {
    el.onclick = () => {
      const nextIdx = Number(el.getAttribute('data-fan-idx')) || 0;
      const tpl = BUILTIN_TEMPLATES[nextIdx];
      if (!tpl) return;
      selectTemplateInPlace(tpl.id);
    };
  });

  root.querySelectorAll('[data-use-tpl]').forEach((el) => {
    el.onclick = (e) => {
      e.stopPropagation();
      stopPlayback();
      loadBuiltinTemplate(el.getAttribute('data-use-tpl') || state.tplId);
      state.tplStep = 2;
      state.notice = { type: 'ok', text: 'Загвар сонгогдлоо! Одоо өөрийн 3D дүр, нэр, дуу хоолойг орлуулаад MP4 болгоорой.' };
      render();
    };
  });

  root.querySelectorAll('[data-tpl-view]').forEach((el) => {
    el.onclick = () => {
      stopPlayback();
      state.tplPreviewMode = el.dataset.tplView;
      render();
    };
  });

  // Generic state fields
  root.querySelectorAll('[data-field]').forEach((el) => {
    const key = el.dataset.field;
    const ev = el.tagName === 'SELECT' || el.type === 'range' ? 'change' : 'input';
    el.addEventListener(ev, () => {
      if (key === 'musicVolume') {
        state.musicVolume = Number(el.value);
        const lbl = el.previousElementSibling;
        if (lbl) lbl.textContent = `Арын хөгжмийн дуу: ${Math.round(state.musicVolume * 100)}%`;
        return;
      }
      state[key] = key === 'lineCount' ? Number(el.value) : el.value;
      if (key === 'aspect') render();
    });
  });

  // Character name/gender sync directly with LoveCharacterBuilder
  root.querySelectorAll('[data-char-name]').forEach((el) => {
    const idx = Number(el.dataset.charName);
    el.addEventListener('input', () => {
      updateConfig((c) => {
        if (c.characters[idx]) c.characters[idx].name = el.value;
      });
    });
  });

  root.querySelectorAll('[data-char-gender]').forEach((el) => {
    const idx = Number(el.dataset.charGender);
    el.addEventListener('change', () => {
      const gender = el.value === 'male' ? 'male' : 'female';
      updateConfig((c) => {
        if (c.characters[idx]) c.characters[idx].gender = gender;
      });
      const vKey = idx === 0 ? 'char0' : 'char1';
      state.voiceMap[vKey] = defaultVoiceForGender(gender);
      render();
    });
  });

  root.querySelectorAll('[data-voice-map]').forEach((el) => {
    el.addEventListener('change', () => {
      state.voiceMap[el.dataset.voiceMap] = el.value;
    });
  });

  // Line edits
  root.querySelectorAll('.vs-line').forEach((row) => {
    const lineId = row.dataset.lineId;
    const ln = state.lines.find((l) => l.id === lineId);
    if (!ln) return;
    row.querySelectorAll('[data-lf]').forEach((el) => {
      const f = el.dataset.lf;
      const ev = el.tagName === 'SELECT' ? 'change' : 'input';
      el.addEventListener(ev, () => {
        ln[f] = el.value;
        if (f === 'text' || f === 'emotion' || f === 'speakerId') {
          state.audioByLine.delete(ln.id);
          row.classList.remove('has-audio');
        }
      });
    });
  });

  // HTML Template Upload
  const htmlInput = root.querySelector('#vsHtmlUpload');
  if (htmlInput) {
    htmlInput.addEventListener('change', async (e) => {
      const f = e.target.files?.[0];
      if (!f) return;
      const text = await f.text();
      analyzeUploadedHtml(text, f.name);
      render();
    });
  }

  // Background Music Upload
  const musicInput = root.querySelector('#vsMusicFile');
  if (musicInput) {
    musicInput.addEventListener('change', (e) => {
      const f = e.target.files?.[0];
      if (!f) return;
      state.musicFile = f;
      state.musicBuffer = null;
      state.musicUrl = URL.createObjectURL(f);
      render();
    });
  }
}

async function handleAction(action, el) {
  const b = getBuilder();
  switch (action) {
    case 'back':
      stopPlayback();
      if (state.view === 'hub') {
        closeStudio();
      } else {
        state.view = 'hub';
        state.notice = null;
        render();
      }
      break;
    case 'go-coins':
      state.view = 'coins'; state.notice = null;
      await fetchPackages(); render();
      if (coinState.phone) checkBalance(false);
      break;
    case 'go-admin':
      state.view = 'admin'; state.notice = null; render();
      if (coinState.adminPin) loadAdmin();
      break;
    case 'check-balance': await checkBalance(true); break;
    case 'submit-order': await submitOrder(); break;
    case 'admin-login': await loadAdmin(); break;
    case 'admin-refresh': await loadAdmin(); break;
    case 'admin-confirm':
    case 'admin-reject': {
      try {
        await adminFetch(`/api/admin/orders/${el.dataset.code}/${action === 'admin-confirm' ? 'confirm' : 'reject'}`, { method: 'POST', body: '{}' });
        state.notice = { type: 'ok', text: action === 'admin-confirm' ? 'Төлөгдсөн гэж баталгаажлаа, зоос орлоо.' : 'Захиалга татгалзлаа.' };
      } catch (e) { state.notice = { type: 'err', text: String(e.message || e) }; }
      await loadAdmin();
      break;
    }
    case 'admin-save-prices': {
      const packages = coinState.admin.packages.map((pkg) => ({
        id: pkg.id,
        coins: Number(root.querySelector(`[data-admin-coins="${pkg.id}"]`)?.value) || pkg.coins,
        price: Number(root.querySelector(`[data-admin-price="${pkg.id}"]`)?.value) || pkg.price,
      }));
      try {
        await adminFetch('/api/admin/packages', { method: 'POST', body: JSON.stringify({ packages }) });
        state.notice = { type: 'ok', text: 'Багцын үнэ хадгалагдлаа.' };
      } catch (e) { state.notice = { type: 'err', text: String(e.message || e) }; }
      await loadAdmin();
      break;
    }
    case 'go-wizard':
      state.view = 'wizard';
      state.notice = null;
      render();
      break;
    case 'go-template':
      if (!state.lines.length) loadBuiltinTemplate(state.tplId);
      state.view = 'template';
      state.tplExpanded = false;
      state.notice = null;
      render();
      break;
    case 'open-tpl-detail':
      state.tplExpanded = true;
      loadBuiltinTemplate(state.tplId);
      render();
      break;
    case 'close-tpl-detail':
      state.tplExpanded = false;
      render();
      break;
    case 'go-builder':
      closeStudio(true);
      if (b) {
        b.openBuilder(
          () => openHub('builder'),
          'Видео бүтээх →'
        );
      }
      break;
    case 'edit-chars': {
      const returnToView = state.view;
      const returnStep = state.wizardStep;
      const returnTplStep = state.tplStep;
      state.open = false;
      render();
      if (b) {
        b.openBuilder(() => {
          state.open = true;
          state.view = returnToView;
          state.wizardStep = returnStep;
          state.tplStep = returnTplStep;
          state.mp4Url = '';
          state.mp4Blob = null;
          b.pauseMainLoop();
          render();
        }, 'Видео руу буцах ✓');
      }
      break;
    }
    case 'rand-char':
      if (b) {
        b.randomize(Number(el.dataset.idx));
        render();
      }
      break;
    case 'gen-stories':
      await generateStories(false);
      break;
    case 'regen-stories':
      await generateStories(true);
      break;
    case 'gen-script':
      await generateScript('');
      break;
    case 'regen-script':
      await generateScript(state.scriptNote);
      break;
    case 'tts-line': {
      const ln = state.lines.find((l) => l.id === el.dataset.id);
      if (!ln) return;
      state.busy = ln.id;
      el.disabled = true;
      el.textContent = 'Үүсгэж байна…';
      try {
        await generateVoiceForLine(ln, true);
        state.notice = { type: 'ok', text: 'Дуу хоолой бэлэн боллоо! “Сонсох” дарж шалгаарай.' };
      } catch (err) {
        state.notice = { type: 'err', text: String(err.message || err) };
      } finally {
        state.busy = '';
        render();
      }
      break;
    }
    case 'play-line':
      playLineAudio(el.dataset.id);
      break;
    case 'tts-all':
      await generateAllVoices();
      break;
    case 'add-line': {
      const cfg = getConfig();
      state.lines.push({
        id: `ln_${Date.now()}_${state.lines.length}`,
        speakerId: state.lines.length % 2 === 0 ? 'char0' : 'char1',
        speakerName: state.lines.length % 2 === 0 ? cfg.characters[0]?.name || 'Сарнай' : cfg.characters[1]?.name || 'Тэнгэр',
        emotion: 'warm',
        text: '',
        scene: cfg.scene || 'night',
        pose: 'holding',
        cameraAngle: 'wide',
        durationSec: 4.0,
      });
      render();
      break;
    }
    case 'del-line': {
      const idx = Number(el.dataset.idx);
      const removed = state.lines.splice(idx, 1)[0];
      if (removed) state.audioByLine.delete(removed.id);
      render();
      break;
    }
    case 'preview':
      await startLivePreview();
      break;
    case 'export-mp4':
      await exportMp4Video();
      break;
    case 'cancel-export':
      exportCancel = true;
      break;
    case 'reset-preview':
      state.mp4Url = '';
      state.mp4Blob = null;
      render();
      break;
    case 'download-mp4':
      if (state.mp4Blob) {
        const safeName = (state.scriptTitle || 'love-story-video').replace(/[^a-zA-Z0-9а-яА-ЯөүӨҮ_-]+/g, '-').slice(0, 40) || 'love-story-video';
        downloadBlob(`${safeName}.mp4`, state.mp4Blob);
      }
      break;
    case 'download-html': {
      const html = buildPatchedTemplateHtml();
      const safeName = (state.scriptTitle || 'love-story-template').replace(/[^a-zA-Z0-9а-яА-ЯөүӨҮ_-]+/g, '-').slice(0, 40) || 'love-story-template';
      downloadBlob(`${safeName}.html`, new Blob([html], { type: 'text/html;charset=utf-8' }));
      break;
    }
  }
}

function openHub(source = 'landing') {
  const b = getBuilder();
  if (b) b.pauseMainLoop();
  state.returnView = source;
  state.open = true;
  state.view = 'hub';
  state.notice = null;
  fetchMeta();
  render();
}

function closeStudio(skipRestore = false) {
  stopPlayback();
  state.open = false;
  render();
  if (!skipRestore) {
    const b = getBuilder();
    if (state.returnView === 'builder' && b) {
      b.restoreInteractiveView();
      b.resumeMainLoop();
    } else {
      const land = document.getElementById('landing');
      if (land) land.style.display = 'block';
    }
  }
}

if (location.pathname === '/admin') {
  setTimeout(() => { openHub('landing'); state.view = 'admin'; render(); if (coinState.adminPin) loadAdmin(); }, 300);
}
window.LoveVideoStudio = {
  openHub,
  openWizard: () => {
    openHub('landing');
    state.view = 'wizard';
    render();
  },
  openTemplate: (tplId, expandStories = false) => {
    openHub('landing');
    if (tplId) {
      loadBuiltinTemplate(tplId);
      state.tplStep = 1;
      state.tplExpanded = Boolean(expandStories);
    } else {
      if (!state.lines.length) loadBuiltinTemplate(state.tplId);
      state.tplStep = 1;
      state.tplExpanded = false;
    }
    state.view = 'template';
    render();
    if (state.tplExpanded) {
      setTimeout(() => {
        root.querySelector('#vsTplWideWrap')?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      }, 80);
    }
  },
};

// Landing showcase motion (scroll reveals + fanned deck spring burst) & interactive bindings
(function initLandingMotion() {
  const land = document.getElementById('landing');
  if (!land) return;

  // Fan out the 5-card hero deck smoothly from center stack
  const deck = land.querySelector('.deck-stage');
  if (deck) {
    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        deck.classList.add('ready');
        setTimeout(() => deck.classList.add('settled'), 900);
      });
    });
  }

  // Scroll-reveal observer scoped to #landing scroll container
  const reveals = land.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('in');
            io.unobserve(entry.target);
          }
        });
      },
      { root: land, threshold: 0.14 }
    );
    reveals.forEach((el) => io.observe(el));
  } else {
    reveals.forEach((el) => el.classList.add('in'));
  }

  // Interactive quick-launch buttons on landing (nav, bento cards, finale cards)
  land.querySelectorAll('[data-quick-open]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const target = btn.getAttribute('data-quick-open');
      if (target === 'wizard') {
        window.LoveVideoStudio.openWizard();
      } else if (target === 'template') {
        window.LoveVideoStudio.openTemplate();
      } else if (target === 'builder') {
        const b = getBuilder();
        if (b) b.openBuilder(() => openHub('builder'), 'Видео бүтээх →');
      } else {
        openHub('landing');
      }
    });
  });

  // Fanned deck cards open that exact template with its stories & topics expanded
  land.querySelectorAll('[data-quick-tpl]').forEach((card) => {
    card.addEventListener('click', () => {
      const tplId = card.getAttribute('data-quick-tpl');
      window.LoveVideoStudio.openTemplate(tplId, true);
    });
  });
})();
