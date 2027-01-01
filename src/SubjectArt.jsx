import {
  FaAws, FaSalesforce, FaGithub, FaJs, FaJava, FaPython, FaLinux, FaBitcoin,
  FaChessKnight, FaPersonRunning, FaTableTennisPaddleBall, FaVolleyball, FaPalette,
  FaFilm, FaScaleBalanced, FaPeopleGroup, FaBriefcase, FaBowlFood, FaPenNib,
  FaPersonMilitaryPointing, FaTowerBroadcast, FaNetworkWired, FaCoins, FaGear
} from 'react-icons/fa6'
import {SiMongodb, SiDotnet} from 'react-icons/si'
import {VscAzure} from 'react-icons/vsc'
import {FcGoogle} from 'react-icons/fc'
import {subjectFor} from './subjects'

// Source rectangles in the shared 1254 px illustration sheet.
const illustrations={
  code:[26,47,239,231], database:[287,48,214,224], tree:[510,44,234,230],
  math:[762,49,211,226], chemistry:[1000,29,222,251], physics:[33,302,220,233],
  robot:[271,293,235,239], chip:[511,301,226,229], cloud:[749,302,241,231],
  security:[994,299,235,237], language:[16,548,237,232], marketing:[269,552,239,227],
  basketball:[514,551,222,224], eco:[742,547,231,229], books:[983,549,252,227],
  desktop:[23,789,238,231], chart:[270,788,229,231], idea:[510,783,227,236],
  research:[748,783,215,236], satellite:[972,792,269,233], game:[17,1035,250,213],
  car:[272,1036,238,210], dna:[515,1028,196,214], award:[728,1031,229,213], graduate:[966,1036,269,207]
}
const icons={
  aws:[FaAws,'bg-[#202e42] text-[#ffb443]'], azure:[VscAzure,'bg-blue-50 text-[#0078d4]'],
  javascript:[FaJs,'bg-yellow-300 text-zinc-950'], salesforce:[FaSalesforce,'bg-sky-50 text-[#009bd8]'],
  google:[FcGoogle,'bg-slate-50'], github:[FaGithub,'bg-slate-900 text-white'],
  python:[FaPython,'bg-blue-50 text-blue-700'], java:[FaJava,'bg-orange-50 text-red-600'],
  dotnet:[SiDotnet,'bg-violet-700 text-white'], mongo:[SiMongodb,'bg-green-50 text-green-700'],
  linux:[FaLinux,'bg-yellow-100 text-black'], blockchain:[FaBitcoin,'bg-orange-50 text-orange-500'],
  chess:[FaChessKnight], racket:[FaTableTennisPaddleBall],volleyball:[FaVolleyball],
  sport:[FaPersonRunning],design:[FaPalette],film:[FaFilm],law:[FaScaleBalanced],
  community:[FaPeopleGroup],business:[FaBriefcase],food:[FaBowlFood],writing:[FaPenNib],
  cadet:[FaPersonMilitaryPointing],signal:[FaTowerBroadcast],network:[FaNetworkWired],
  finance:[FaCoins],gear:[FaGear]
}

export function SubjectArt({code,title}) {
  const key=subjectFor(code,title)
  const [Mark,color='bg-indigo-50 text-indigo-700']=icons[key]||[]
  const rect=illustrations[key]||illustrations.books
  const scale=56/Math.max(rect[2],rect[3])
  return <span aria-hidden="true" data-subject={key}
    className={'grid size-14 shrink-0 place-items-center overflow-hidden rounded-2xl '+(Mark?color:'bg-white')}>
    {Mark?<Mark className="size-9"/>:
      <svg viewBox={rect.join(' ')} width={rect[2]*scale} height={rect[3]*scale} overflow="hidden" preserveAspectRatio="xMidYMid meet">
        <image href="/art/subjects.webp" width="1254" height="1254"/>
      </svg>}
  </span>
}
