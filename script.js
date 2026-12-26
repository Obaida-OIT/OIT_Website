/* =====================================================================
   0. إعدادات Tailwind CSS المخصصة
   ===================================================================== */
if (typeof window.tailwind !== 'undefined') {
    window.tailwind.config = {
        darkMode: 'class',
        theme: {
            extend: {
                fontFamily: {
                    sans: ['Cairo', 'sans-serif'],
                    mono: ['JetBrains Mono', 'monospace'],
                },
                colors: {
                    cyber: {
                        bg: '#050811',
                        surface: '#0b1120',
                        cyan: '#00f3ff',
                        purple: '#9d00ff',
                        emerald: '#00ff9d',
                        amber: '#ffb800',
                        rose: '#ff2a6d'
                    }
                },
                animation: {
                    'pulse-slow': 'pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite',
                    'float': 'float 6s ease-in-out infinite',
                },
                keyframes: {
                    float: {
                        '0%, 100%': { transform: 'translateY(0px)' },
                        '50%': { transform: 'translateY(-10px)' },
                    }
                }
            }
        }
    };
}

/* =====================================================================
   1. البيانات الرسمية للفيديوهات والبرامج
   ===================================================================== */
const FEATURED_HOME_VIDEOS = [
    {
        id: 'X6CR-XvuF60',
        badge: 'GOOGLE CHROME • QR CODE',
        title: 'طريقة إنشاء رمز QR لأي حساب تواصل اجتماعي أو موقع بضغطة زر في جوجل كروم!',
        url: 'https://www.youtube.com/watch?v=X6CR-XvuF60'
    },
    {
        id: 'aDbDYoiVwKA',
        badge: 'WINDOWS 10 & 11 • EMULATOR',
        title: 'طريقة تحميل وتثبيت محاكي 5 BlueStacks على ويندوز 10 و 11 (شرح كامل خطوة بخطوة)',
        url: 'https://youtu.be/aDbDYoiVwKA'
    },
    {
        id: 'k71-zaVZm74',
        badge: 'ADKAR OIT • OFFICIAL RELEASE',
        title: 'رسميًا إطلاق برنامج ADKAR OIT 🚀 | شرح البرنامج ومميزاته ( قناة OIT) 🔥',
        url: 'https://youtu.be/k71-zaVZm74'
    }
];

const ALL_CHANNEL_VIDEOS = [
    { id: 'X6CR-XvuF60', badge: 'فيديو تعليمي #01 • Obaida Information Technology', title: 'طريقة إنشاء رمز QR لأي حساب تواصل اجتماعي أو موقع بضغطة زر في جوجل كروم!', url: 'https://www.youtube.com/watch?v=X6CR-XvuF60' },
    { id: '-8EyFACAczk', badge: 'فيديو تعليمي #02 • Obaida Information Technology', title: 'حلقة تعليمية من قناة OIT (-8EyFACAczk)', url: 'https://www.youtube.com/watch?v=-8EyFACAczk' },
    { id: 'PLb0TV1urAc', badge: 'فيديو تعليمي #03 • Obaida Information Technology', title: 'حلقة تعليمية من قناة OIT (PLb0TV1urAc)', url: 'https://www.youtube.com/watch?v=PLb0TV1urAc' },
    { id: 'k71-zaVZm74', badge: 'فيديو تعليمي #04 • Obaida Information Technology', title: 'رسميًا إطلاق برنامج ADKAR OIT 🚀 | شرح البرنامج ومميزاته ( قناة OIT) 🔥', url: 'https://youtu.be/k71-zaVZm74' },
    { id: 'tc9oTPOAxes', badge: 'فيديو تعليمي #05 • Obaida Information Technology', title: 'حلقة تعليمية من قناة OIT (tc9oTPOAxes)', url: 'https://www.youtube.com/watch?v=tc9oTPOAxes' },
    { id: 'i4aARzjDbMQ', badge: 'فيديو تعليمي #06 • Obaida Information Technology', title: 'حلقة تعليمية من قناة OIT (i4aARzjDbMQ)', url: 'https://www.youtube.com/watch?v=i4aARzjDbMQ' },
    { id: 'JLxMEO7NjOY', badge: 'فيديو تعليمي #07 • Obaida Information Technology', title: 'حلقة تعليمية من قناة OIT (JLxMEO7NjOY)', url: 'https://www.youtube.com/watch?v=JLxMEO7NjOY' },
    { id: 'aDbDYoiVwKA', badge: 'فيديو تعليمي #08 • Obaida Information Technology', title: 'طريقة تحميل وتثبيت محاكي 5 BlueStacks على ويندوز 10 و 11 (شرح كامل خطوة بخطوة)', url: 'https://www.youtube.com/watch?v=aDbDYoiVwKA' },
    { id: 'n5dOEHr0q0U', badge: 'فيديو تعليمي #09 • Obaida Information Technology', title: 'حلقة تعليمية من قناة OIT (n5dOEHr0q0U)', url: 'https://www.youtube.com/watch?v=n5dOEHr0q0U' },
    { id: 'TuT3Ddjdx0E', badge: 'فيديو تعليمي #10 • Obaida Information Technology', title: 'حلقة تعليمية من قناة OIT (TuT3Ddjdx0E)', url: 'https://www.youtube.com/watch?v=TuT3Ddjdx0E' },
    { id: 'Q9hWJXFMrrE', badge: 'فيديو تعليمي #11 • Obaida Information Technology', title: 'حلقة تعليمية من قناة OIT (Q9hWJXFMrrE)', url: 'https://www.youtube.com/watch?v=Q9hWJXFMrrE' },
    { id: 'lCh9def5PVI', badge: 'فيديو تعليمي #12 • Obaida Information Technology', title: 'حلقة تعليمية من قناة OIT (lCh9def5PVI)', url: 'https://www.youtube.com/watch?v=lCh9def5PVI' },
    { id: 'kVaKT1uyqAc', badge: 'فيديو تعليمي #13 • Obaida Information Technology', title: 'حلقة تعليمية من قناة OIT (kVaKT1uyqAc)', url: 'https://www.youtube.com/watch?v=kVaKT1uyqAc' },
    { id: 'zPdYrH8uK34', badge: 'فيديو تعليمي #14 • Obaida Information Technology', title: 'حلقة تعليمية من قناة OIT (zPdYrH8uK34)', url: 'https://www.youtube.com/watch?v=zPdYrH8uK34' },
    { id: 'Q0ynXPf5XSs', badge: 'فيديو تعليمي #15 • Obaida Information Technology', title: 'حلقة تعليمية من قناة OIT (Q0ynXPf5XSs)', url: 'https://www.youtube.com/watch?v=Q0ynXPf5XSs' },
    { id: 'MFlqPelEVGI', badge: 'فيديو تعليمي #16 • Obaida Information Technology', title: 'حلقة تعليمية من قناة OIT (MFlqPelEVGI)', url: 'https://www.youtube.com/watch?v=MFlqPelEVGI' },
    { id: 'grbyQmyd1Qo', badge: 'فيديو تعليمي #17 • Obaida Information Technology', title: 'حلقة تعليمية من قناة OIT (grbyQmyd1Qo)', url: 'https://www.youtube.com/watch?v=grbyQmyd1Qo' },
    { id: 'KbuCzH_I76Y', badge: 'فيديو تعليمي #18 • Obaida Information Technology', title: 'حلقة تعليمية من قناة OIT (KbuCzH_I76Y)', url: 'https://www.youtube.com/watch?v=KbuCzH_I76Y' },
    { id: 'klxx48FAiVg', badge: 'فيديو تعليمي #19 • Obaida Information Technology', title: 'حلقة تعليمية من قناة OIT (klxx48FAiVg)', url: 'https://www.youtube.com/watch?v=klxx48FAiVg' },
    { id: 'dNEefQV-UBU', badge: 'فيديو تعليمي #20 • Obaida Information Technology', title: 'حلقة تعليمية من قناة OIT (dNEefQV-UBU)', url: 'https://www.youtube.com/watch?v=dNEefQV-UBU' },
    { id: '2mI5Wkman7Y', badge: 'فيديو تعليمي #21 • Obaida Information Technology', title: 'حلقة تعليمية من قناة OIT (2mI5Wkman7Y)', url: 'https://www.youtube.com/watch?v=2mI5Wkman7Y' },
    { id: 'Yhv51j8Slto', badge: 'فيديو تعليمي #22 • Obaida Information Technology', title: 'حلقة تعليمية من قناة OIT (Yhv51j8Slto)', url: 'https://www.youtube.com/watch?v=Yhv51j8Slto' },
    { id: 'GS8NNkhqVSY', badge: 'فيديو تعليمي #23 • Obaida Information Technology', title: 'حلقة تعليمية من قناة OIT (GS8NNkhqVSY)', url: 'https://www.youtube.com/watch?v=GS8NNkhqVSY' },
    { id: 'Hnbpg-JMRtU', badge: 'فيديو تعليمي #24 • Obaida Information Technology', title: 'حلقة تعليمية من قناة OIT (Hnbpg-JMRtU)', url: 'https://www.youtube.com/watch?v=Hnbpg-JMRtU' },
    { id: 'GF5gIIhuU-0', badge: 'فيديو تعليمي #25 • Obaida Information Technology', title: 'حلقة تعليمية من قناة OIT (GF5gIIhuU-0)', url: 'https://www.youtube.com/watch?v=GF5gIIhuU-0' },
    { id: '7VQqMCP2Zes', badge: 'فيديو تعليمي #26 • Obaida Information Technology', title: 'حلقة تعليمية من قناة OIT (7VQqMCP2Zes)', url: 'https://www.youtube.com/watch?v=7VQqMCP2Zes' },
    { id: 'XuBiauA4Lqo', badge: 'فيديو تعليمي #27 • Obaida Information Technology', title: 'حلقة تعليمية من قناة OIT (XuBiauA4Lqo)', url: 'https://www.youtube.com/watch?v=XuBiauA4Lqo' },
    { id: '_DTcovM7e_c', badge: 'فيديو تعليمي #28 • Obaida Information Technology', title: 'حلقة تعليمية من قناة OIT (_DTcovM7e_c)', url: 'https://www.youtube.com/watch?v=_DTcovM7e_c' },
    { id: '_tZaIsrOTcE', badge: 'فيديو تعليمي #29 • Obaida Information Technology', title: 'حلقة تعليمية من قناة OIT (_tZaIsrOTcE)', url: 'https://www.youtube.com/watch?v=_tZaIsrOTcE' },
    { id: 'DkkKCDUdzJA', badge: 'فيديو تعليمي #30 • Obaida Information Technology', title: 'حلقة تعليمية من قناة OIT (DkkKCDUdzJA)', url: 'https://www.youtube.com/watch?v=DkkKCDUdzJA' },
    { id: 'I3eDD9w-_tc', badge: 'فيديو تعليمي #31 • Obaida Information Technology', title: 'حلقة تعليمية من قناة OIT (I3eDD9w-_tc)', url: 'https://www.youtube.com/watch?v=I3eDD9w-_tc' },
    { id: 'VqGKWKGAsbI', badge: 'فيديو تعليمي #32 • Obaida Information Technology', title: 'حلقة تعليمية من قناة OIT (VqGKWKGAsbI)', url: 'https://www.youtube.com/watch?v=VqGKWKGAsbI' },
    { id: 'RYwK-7CuGXQ', badge: 'فيديو تعليمي #33 • Obaida Information Technology', title: 'حلقة تعليمية من قناة OIT (RYwK-7CuGXQ)', url: 'https://www.youtube.com/watch?v=RYwK-7CuGXQ' },
    { id: '8sUHIOcLjRc', badge: 'فيديو تعليمي #34 • Obaida Information Technology', title: 'حلقة تعليمية من قناة OIT (8sUHIOcLjRc)', url: 'https://www.youtube.com/watch?v=8sUHIOcLjRc' },
    { id: '6DD__x0raNM', badge: 'فيديو تعليمي #35 • Obaida Information Technology', title: 'حلقة تعليمية من قناة OIT (6DD__x0raNM)', url: 'https://www.youtube.com/watch?v=6DD__x0raNM' },
    { id: 'aUjpqMThe0M', badge: 'فيديو تعليمي #36 • Obaida Information Technology', title: 'حلقة تعليمية من قناة OIT (aUjpqMThe0M)', url: 'https://www.youtube.com/watch?v=aUjpqMThe0M' },
    { id: 'yxcCfkqE_Jo', badge: 'فيديو تعليمي #37 • Obaida Information Technology', title: 'حلقة تعليمية من قناة OIT (yxcCfkqE_Jo)', url: 'https://www.youtube.com/watch?v=yxcCfkqE_Jo' },
    { id: 'rUyEo9i_frg', badge: 'فيديو تعليمي #38 • Obaida Information Technology', title: 'حلقة تعليمية من قناة OIT (rUyEo9i_frg)', url: 'https://www.youtube.com/watch?v=rUyEo9i_frg' },
    { id: 'Fvwwz8Ibggg', badge: 'فيديو تعليمي #39 • Obaida Information Technology', title: 'حلقة تعليمية من قناة OIT (Fvwwz8Ibggg)', url: 'https://www.youtube.com/watch?v=Fvwwz8Ibggg' }
];

const STORAGE_PROGRAMS_KEY = 'obaida_oit_programs_v2';
let activeProgramCategory = 'all';

const DEFAULT_PROGRAMS = [
    {
        id: 'premiere-pro',
        name: 'Adobe Premiere Pro',
        category: 'برامج المونتاج',
        iconClass: 'fa-solid fa-film',
        iconStyle: 'from-purple-600/35 to-indigo-900/40 border-purple-400/50 text-purple-200',
        description: 'برنامج احترافي لتحرير الفيديو وصناعة المحتوى المرئي والمونتاج المتكامل.',
        officialUrl: 'https://www.adobe.com/products/premiere.html',
        downloadUrl: 'https://www.adobe.com/products/premiere/free-trial-download.html'
    },
    {
        id: 'capcut-desktop',
        name: 'CapCut Desktop',
        category: 'برامج المونتاج',
        iconClass: 'fa-solid fa-scissors',
        iconStyle: 'from-cyan-500/30 to-slate-900 border-cyan-400/50 text-cyan-200',
        description: 'محرر فيديو سريع وسهل للمونتاج اليومي، المؤثرات، والانتقالات لليوتيوب والسوشيال ميديا.',
        officialUrl: 'https://www.capcut.com/',
        downloadUrl: 'https://www.capcut.com/tools/desktop-video-editor'
    },
    {
        id: 'davinci-resolve',
        name: 'DaVinci Resolve',
        category: 'برامج المونتاج',
        iconClass: 'fa-solid fa-clapperboard',
        iconStyle: 'from-rose-600/30 to-slate-900 border-rose-400/50 text-rose-200',
        description: 'منظومة متكاملة للمونتاج، تلوين الفيديو، هندسة الصوت، والمؤثرات البصرية.',
        officialUrl: 'https://www.blackmagicdesign.com/products/davinciresolve',
        downloadUrl: 'https://www.blackmagicdesign.com/products/davinciresolve'
    },
    {
        id: 'after-effects',
        name: 'Adobe After Effects',
        category: 'برامج المونتاج',
        iconClass: 'fa-solid fa-wand-magic-sparkles',
        iconStyle: 'from-indigo-600/35 to-slate-900 border-indigo-400/50 text-indigo-200',
        description: 'برنامج الموشن جرافيك والمؤثرات البصرية والتحريك الاحترافي للفيديو.',
        officialUrl: 'https://www.adobe.com/products/aftereffects.html',
        downloadUrl: 'https://www.adobe.com/products/aftereffects/free-trial-download.html'
    },
    {
        id: 'filmora',
        name: 'Wondershare Filmora',
        category: 'برامج المونتاج',
        iconClass: 'fa-solid fa-video',
        iconStyle: 'from-emerald-600/30 to-slate-900 border-emerald-400/50 text-emerald-200',
        description: 'أداة مونتاج مرنة بواجهة واضحة ومكتبة قوالب وتأثيرات جاهزة.',
        officialUrl: 'https://filmora.wondershare.com/',
        downloadUrl: 'https://filmora.wondershare.com/video-editor-download.html'
    },
    {
        id: 'obs-studio',
        name: 'OBS Studio',
        category: 'برامج المونتاج',
        iconClass: 'fa-solid fa-record-vinyl',
        iconStyle: 'from-slate-700/50 to-slate-950 border-cyan-400/40 text-cyan-300',
        description: 'برنامج مجاني ومفتوح المصدر لتسجيل الشاشة والبث المباشر بجودة عالية.',
        officialUrl: 'https://obsproject.com/',
        downloadUrl: 'https://obsproject.com/download'
    },
    {
        id: 'shotcut',
        name: 'Shotcut',
        category: 'برامج المونتاج',
        iconClass: 'fa-solid fa-photo-film',
        iconStyle: 'from-teal-600/30 to-slate-900 border-teal-400/50 text-teal-200',
        description: 'محرر فيديو مجاني ومفتوح المصدر يدعم صيغ متعددة وأدوات تحرير متنوعة.',
        officialUrl: 'https://shotcut.org/',
        downloadUrl: 'https://shotcut.org/download/'
    },
    {
        id: 'kdenlive',
        name: 'Kdenlive',
        category: 'برامج المونتاج',
        iconClass: 'fa-solid fa-sliders',
        iconStyle: 'from-blue-600/30 to-slate-900 border-blue-400/50 text-blue-200',
        description: 'برنامج مونتاج متعدد المسارات مجاني ومفتوح المصدر مع أدوات تحرير دقيقة.',
        officialUrl: 'https://kdenlive.org/',
        downloadUrl: 'https://kdenlive.org/download/'
    },
    {
        id: 'camtasia',
        name: 'TechSmith Camtasia',
        category: 'برامج المونتاج',
        iconClass: 'fa-solid fa-display',
        iconStyle: 'from-amber-600/30 to-slate-900 border-amber-400/50 text-amber-200',
        description: 'برنامج متخصص في تسجيل شروحات الحاسوب ومونتاج الدروس التعليمية.',
        officialUrl: 'https://www.techsmith.com/video-editor.html',
        downloadUrl: 'https://www.techsmith.com/download/camtasia/'
    },
    {
        id: 'handbrake',
        name: 'HandBrake',
        category: 'برامج المونتاج',
        iconClass: 'fa-solid fa-compress',
        iconStyle: 'from-emerald-600/30 to-slate-900 border-emerald-400/50 text-emerald-200',
        description: 'محول وضغط ملفات الفيديو المجاني لتقليل الحجم مع الحفاظ على الجودة.',
        officialUrl: 'https://handbrake.fr/',
        downloadUrl: 'https://handbrake.fr/downloads.php'
    },
    {
        id: 'microsoft-office',
        name: 'Microsoft 365 / Office',
        category: 'برامج المكتب',
        iconClass: 'fa-solid fa-file-word',
        iconStyle: 'from-blue-600/35 to-slate-900 border-blue-400/50 text-blue-200',
        description: 'حزمة التطبيقات المكتبية الشهيرة Word و Excel و PowerPoint لإدارة المستندات والجداول والعروض.',
        officialUrl: 'https://www.microsoft.com/microsoft-365',
        downloadUrl: 'https://www.microsoft.com/microsoft-365/download'
    },
    {
        id: 'libreoffice',
        name: 'LibreOffice',
        category: 'برامج المكتب',
        iconClass: 'fa-solid fa-file-lines',
        iconStyle: 'from-emerald-600/30 to-slate-900 border-emerald-400/50 text-emerald-200',
        description: 'مجموعة برامج مكتبية مجانية ومفتوحة المصدر لمعالجة النصوص والجداول والعروض التقديمية.',
        officialUrl: 'https://www.libreoffice.org/',
        downloadUrl: 'https://www.libreoffice.org/download/download-libreoffice/'
    },
    {
        id: 'wps-office',
        name: 'WPS Office',
        category: 'برامج المكتب',
        iconClass: 'fa-solid fa-file-pen',
        iconStyle: 'from-rose-600/30 to-slate-900 border-rose-400/50 text-rose-200',
        description: 'حزمة مكتبية خفيفة تدعم ملفات المستندات والعروض وجداول البيانات وملفات PDF.',
        officialUrl: 'https://www.wps.com/',
        downloadUrl: 'https://www.wps.com/download/'
    },
    {
        id: 'adobe-acrobat-reader',
        name: 'Adobe Acrobat Reader',
        category: 'برامج المكتب',
        iconClass: 'fa-solid fa-file-pdf',
        iconStyle: 'from-red-600/35 to-slate-900 border-red-400/50 text-red-200',
        description: 'البرنامج الرسمي لاستعراض وقراءة والتعليق على ملفات PDF بوضوح وسرعة.',
        officialUrl: 'https://www.adobe.com/acrobat/pdf-reader.html',
        downloadUrl: 'https://get.adobe.com/reader/'
    },
    {
        id: 'notion-app',
        name: 'Notion',
        category: 'برامج المكتب',
        iconClass: 'fa-solid fa-note-sticky',
        iconStyle: 'from-slate-700/50 to-slate-950 border-slate-300/40 text-white',
        description: 'مساحة عمل رقمية لتدوين الملاحظات، تنظيم المهام، وإدارة المشاريع والمستندات.',
        officialUrl: 'https://www.notion.so/',
        downloadUrl: 'https://www.notion.so/desktop'
    },
    {
        id: 'obsidian-app',
        name: 'Obsidian',
        category: 'برامج المكتب',
        iconClass: 'fa-solid fa-diagram-project',
        iconStyle: 'from-purple-600/35 to-slate-900 border-purple-400/50 text-purple-200',
        description: 'تطبيق لتدوين الملاحظات وربط الأفكار محلياً على جهازك باستخدام ملفات Markdown.',
        officialUrl: 'https://obsidian.md/',
        downloadUrl: 'https://obsidian.md/download'
    },
    {
        id: 'sumatra-pdf',
        name: 'Sumatra PDF',
        category: 'برامج المكتب',
        iconClass: 'fa-solid fa-book',
        iconStyle: 'from-cyan-600/30 to-slate-900 border-cyan-400/50 text-cyan-200',
        description: 'قارئ خفيف وسريع جداً لملفات PDF و ePub و CBZ على نظام ويندوز.',
        officialUrl: 'https://www.sumatrapdfreader.org/',
        downloadUrl: 'https://www.sumatrapdfreader.org/download-free-pdf-viewer'
    },
    {
        id: 'foxit-pdf-reader',
        name: 'Foxit PDF Reader',
        category: 'برامج المكتب',
        iconClass: 'fa-solid fa-file-contract',
        iconStyle: 'from-amber-600/30 to-slate-900 border-amber-400/50 text-amber-200',
        description: 'أداة عملية لقراءة ملفات PDF وإضافة الملاحظات والتوقيعات بسهولة.',
        officialUrl: 'https://www.foxit.com/pdf-reader/',
        downloadUrl: 'https://www.foxit.com/downloads/'
    },
    {
        id: 'photoshop',
        name: 'Adobe Photoshop',
        category: 'التصميم والرسوميات',
        iconClass: 'fa-solid fa-paintbrush',
        iconStyle: 'from-blue-600/35 to-slate-900 border-blue-400/50 text-blue-200',
        description: 'البرنامج الأشهر لتحرير الصور وتصميم الأغلفة والملصقات والصور المصغرة.',
        officialUrl: 'https://www.adobe.com/products/photoshop.html',
        downloadUrl: 'https://www.adobe.com/products/photoshop/free-trial-download.html'
    },
    {
        id: 'illustrator',
        name: 'Adobe Illustrator',
        category: 'التصميم والرسوميات',
        iconClass: 'fa-solid fa-pen-nib',
        iconStyle: 'from-amber-600/35 to-slate-900 border-amber-400/50 text-amber-200',
        description: 'برنامج تصميم الرسوم المتجهية Vector والشعارات والهويات البصرية.',
        officialUrl: 'https://www.adobe.com/products/illustrator.html',
        downloadUrl: 'https://www.adobe.com/products/illustrator/free-trial-download.html'
    },
    {
        id: 'gimp',
        name: 'GIMP',
        category: 'التصميم والرسوميات',
        iconClass: 'fa-solid fa-palette',
        iconStyle: 'from-slate-600/40 to-slate-900 border-amber-400/40 text-amber-200',
        description: 'محرر صور مجاني ومفتوح المصدر لتعديل الصور وإنشاء التصاميم.',
        officialUrl: 'https://www.gimp.org/',
        downloadUrl: 'https://www.gimp.org/downloads/'
    },
    {
        id: 'inkscape',
        name: 'Inkscape',
        category: 'التصميم والرسوميات',
        iconClass: 'fa-solid fa-bezier-curve',
        iconStyle: 'from-emerald-600/30 to-slate-900 border-emerald-400/50 text-emerald-200',
        description: 'برنامج مجاني ومفتوح المصدر لتحرير الرسوم المتجهية بصيغة SVG.',
        officialUrl: 'https://inkscape.org/',
        downloadUrl: 'https://inkscape.org/release/'
    },
    {
        id: 'krita',
        name: 'Krita',
        category: 'التصميم والرسوميات',
        iconClass: 'fa-solid fa-brush',
        iconStyle: 'from-cyan-600/30 to-slate-900 border-cyan-400/50 text-cyan-200',
        description: 'برنامج رسم رقمي وتحريك مجاني ومفتوح المصدر للفنانين والمصممين.',
        officialUrl: 'https://krita.org/',
        downloadUrl: 'https://krita.org/en/download/krita-desktop/'
    },
    {
        id: 'blender',
        name: 'Blender',
        category: 'التصميم والرسوميات',
        iconClass: 'fa-solid fa-cube',
        iconStyle: 'from-orange-600/35 to-slate-900 border-orange-400/50 text-orange-200',
        description: 'منصة شاملة مجانية ومفتوحة المصدر للنمذجة ثلاثية الأبعاد والتحريك والإخراج.',
        officialUrl: 'https://www.blender.org/',
        downloadUrl: 'https://www.blender.org/download/'
    },
    {
        id: 'figma-desktop',
        name: 'Figma Desktop',
        category: 'التصميم والرسوميات',
        iconClass: 'fa-solid fa-object-group',
        iconStyle: 'from-purple-600/35 to-slate-900 border-purple-400/50 text-purple-200',
        description: 'أداة تصميم واجهات المستخدم والنماذج التفاعلية للتطبيقات والمواقع.',
        officialUrl: 'https://www.figma.com/',
        downloadUrl: 'https://www.figma.com/downloads/'
    },
    {
        id: 'canva-desktop',
        name: 'Canva Desktop',
        category: 'التصميم والرسوميات',
        iconClass: 'fa-solid fa-sparkles',
        iconStyle: 'from-teal-600/30 to-slate-900 border-teal-400/50 text-teal-200',
        description: 'تطبيق تصميم سريع بقوالب جاهزة للعروض، المنشورات، والبطاقات.',
        officialUrl: 'https://www.canva.com/',
        downloadUrl: 'https://www.canva.com/download/windows/'
    },
    {
        id: 'google-chrome',
        name: 'Google Chrome',
        category: 'المتصفحات والإنترنت',
        iconClass: 'fa-brands fa-chrome',
        iconStyle: 'from-blue-600/35 to-slate-900 border-cyan-400/50 text-cyan-200',
        description: 'متصفح الويب السريع من جوجل مع دعم واسع للإضافات وأدوات المطورين وتوليد QR.',
        officialUrl: 'https://www.google.com/chrome/',
        downloadUrl: 'https://www.google.com/chrome/'
    },
    {
        id: 'mozilla-firefox',
        name: 'Mozilla Firefox',
        category: 'المتصفحات والإنترنت',
        iconClass: 'fa-brands fa-firefox-browser',
        iconStyle: 'from-orange-600/35 to-slate-900 border-orange-400/50 text-orange-200',
        description: 'متصفح مفتوح المصدر يركز على الخصوصية وسرعة التصفح.',
        officialUrl: 'https://www.mozilla.org/firefox/',
        downloadUrl: 'https://www.mozilla.org/firefox/new/'
    },
    {
        id: 'microsoft-edge',
        name: 'Microsoft Edge',
        category: 'المتصفحات والإنترنت',
        iconClass: 'fa-brands fa-edge',
        iconStyle: 'from-cyan-600/35 to-slate-900 border-cyan-400/50 text-cyan-200',
        description: 'متصفح مايكروسوفت المدمج بنظام ويندوز مع أدوات تنظيم التبويبات والقراءة.',
        officialUrl: 'https://www.microsoft.com/edge',
        downloadUrl: 'https://www.microsoft.com/edge/download'
    },
    {
        id: 'brave-browser',
        name: 'Brave Browser',
        category: 'المتصفحات والإنترنت',
        iconClass: 'fa-solid fa-shield-cat',
        iconStyle: 'from-orange-600/30 to-slate-900 border-amber-400/50 text-amber-200',
        description: 'متصفح يركز على حجب المتتبعات والإعلانات المزعجة تلقائياً.',
        officialUrl: 'https://brave.com/',
        downloadUrl: 'https://brave.com/download/'
    },
    {
        id: 'opera-browser',
        name: 'Opera Browser',
        category: 'المتصفحات والإنترنت',
        iconClass: 'fa-brands fa-opera',
        iconStyle: 'from-rose-600/35 to-slate-900 border-rose-400/50 text-rose-200',
        description: 'متصفح يضم أدوات مدمجة للعمل الجانبي والمراسلة وتخصيص الواجهة.',
        officialUrl: 'https://www.opera.com/',
        downloadUrl: 'https://www.opera.com/download'
    },
    {
        id: 'filezilla',
        name: 'FileZilla',
        category: 'المتصفحات والإنترنت',
        iconClass: 'fa-solid fa-server',
        iconStyle: 'from-red-600/30 to-slate-900 border-red-400/50 text-red-200',
        description: 'عميل مجاني ومفتوح المصدر لنقل الملفات عبر بروتوكولي FTP و SFTP.',
        officialUrl: 'https://filezilla-project.org/',
        downloadUrl: 'https://filezilla-project.org/download.php?type=client'
    },
    {
        id: 'qbittorrent',
        name: 'qBittorrent',
        category: 'المتصفحات والإنترنت',
        iconClass: 'fa-solid fa-cloud-arrow-down',
        iconStyle: 'from-blue-600/30 to-slate-900 border-blue-400/50 text-blue-200',
        description: 'عميل تورنت مجاني ومفتوح المصدر بواجهة نظيفة وخالية من الإعلانات.',
        officialUrl: 'https://www.qbittorrent.org/',
        downloadUrl: 'https://www.qbittorrent.org/download'
    },
    {
        id: 'vscode',
        name: 'Visual Studio Code',
        category: 'البرمجة والتطوير',
        iconClass: 'fa-solid fa-code',
        iconStyle: 'from-blue-600/35 to-slate-900 border-cyan-400/50 text-cyan-200',
        description: 'محرر أكواد برمجية خفيف وقوي يدعم لغات متعددة وإضافات التطوير.',
        officialUrl: 'https://code.visualstudio.com/',
        downloadUrl: 'https://code.visualstudio.com/Download'
    },
    {
        id: 'git-scm',
        name: 'Git',
        category: 'البرمجة والتطوير',
        iconClass: 'fa-brands fa-git-alt',
        iconStyle: 'from-orange-600/35 to-slate-900 border-orange-400/50 text-orange-200',
        description: 'نظام التحكم في الإصدارات الأساسي لإدارة المشاريع البرمجية ورفعها على GitHub.',
        officialUrl: 'https://git-scm.com/',
        downloadUrl: 'https://git-scm.com/downloads'
    },
    {
        id: 'python-lang',
        name: 'Python',
        category: 'البرمجة والتطوير',
        iconClass: 'fa-brands fa-python',
        iconStyle: 'from-yellow-500/30 to-blue-900/40 border-yellow-400/50 text-yellow-200',
        description: 'لغة برمجة سهلة وواسعة الاستخدام في الأتمتة، الويب، والذكاء الاصطناعي.',
        officialUrl: 'https://www.python.org/',
        downloadUrl: 'https://www.python.org/downloads/'
    },
    {
        id: 'nodejs',
        name: 'Node.js',
        category: 'البرمجة والتطوير',
        iconClass: 'fa-brands fa-node-js',
        iconStyle: 'from-emerald-600/35 to-slate-900 border-emerald-400/50 text-emerald-200',
        description: 'بيئة تشغيل JavaScript لتطوير تطبيقات الويب والأدوات البرمجية.',
        officialUrl: 'https://nodejs.org/',
        downloadUrl: 'https://nodejs.org/en/download'
    },
    {
        id: 'github-desktop',
        name: 'GitHub Desktop',
        category: 'البرمجة والتطوير',
        iconClass: 'fa-brands fa-github',
        iconStyle: 'from-purple-600/35 to-slate-900 border-purple-400/50 text-purple-200',
        description: 'واجهة رسومية لإدارة مستودعات GitHub والالتزامات البرمجية بسهولة.',
        officialUrl: 'https://desktop.github.com/',
        downloadUrl: 'https://desktop.github.com/'
    },
    {
        id: 'notepad-plus-plus',
        name: 'Notepad++',
        category: 'البرمجة والتطوير',
        iconClass: 'fa-solid fa-file-code',
        iconStyle: 'from-emerald-600/30 to-slate-900 border-emerald-400/50 text-emerald-200',
        description: 'محرر نصوص وأكواد سريع وخفيف لنظام ويندوز يدعم عشرات اللغات.',
        officialUrl: 'https://notepad-plus-plus.org/',
        downloadUrl: 'https://notepad-plus-plus.org/downloads/'
    },
    {
        id: 'docker-desktop',
        name: 'Docker Desktop',
        category: 'البرمجة والتطوير',
        iconClass: 'fa-brands fa-docker',
        iconStyle: 'from-sky-600/35 to-slate-900 border-sky-400/50 text-sky-200',
        description: 'أداة إدارة الحاويات لتشغيل واختبار التطبيقات والبيئات البرمجية.',
        officialUrl: 'https://www.docker.com/products/docker-desktop/',
        downloadUrl: 'https://www.docker.com/products/docker-desktop/'
    },
    {
        id: '7-zip',
        name: '7-Zip',
        category: 'الأمن والصيانة والملفات',
        iconClass: 'fa-solid fa-file-zipper',
        iconStyle: 'from-slate-600/45 to-slate-900 border-cyan-400/40 text-cyan-200',
        description: 'أداة مجانية وخفيفة لضغط وفك ضغط الملفات بصيغ متعددة مثل 7z و ZIP و RAR.',
        officialUrl: 'https://www.7-zip.org/',
        downloadUrl: 'https://www.7-zip.org/download.html'
    },
    {
        id: 'winrar',
        name: 'WinRAR',
        category: 'الأمن والصيانة والملفات',
        iconClass: 'fa-solid fa-box-archive',
        iconStyle: 'from-purple-600/30 to-slate-900 border-purple-400/50 text-purple-200',
        description: 'برنامج معروف لضغط وفك ضغط الأرشيفات وإدارة الملفات المضغوطة.',
        officialUrl: 'https://www.win-rar.com/',
        downloadUrl: 'https://www.win-rar.com/download.html'
    },
    {
        id: 'rufus',
        name: 'Rufus',
        category: 'الأمن والصيانة والملفات',
        iconClass: 'fa-solid fa-usb',
        iconStyle: 'from-blue-600/35 to-slate-900 border-blue-400/50 text-blue-200',
        description: 'أداة صغيرة وسريعة لإنشاء فلاشات USB قابلة للإقلاع لتثبيت أنظمة التشغيل.',
        officialUrl: 'https://rufus.ie/',
        downloadUrl: 'https://rufus.ie/en/'
    },
    {
        id: 'cpu-z',
        name: 'CPUID CPU-Z',
        category: 'الأمن والصيانة والملفات',
        iconClass: 'fa-solid fa-microchip',
        iconStyle: 'from-amber-600/35 to-slate-900 border-amber-400/50 text-amber-200',
        description: 'أداة فحص وعرض معلومات المعالج، الذاكرة، واللوحة الأم للجهاز.',
        officialUrl: 'https://www.cpuid.com/softwares/cpu-z.html',
        downloadUrl: 'https://www.cpuid.com/softwares/cpu-z.html'
    },
    {
        id: 'anydesk',
        name: 'AnyDesk',
        category: 'الأمن والصيانة والملفات',
        iconClass: 'fa-solid fa-arrow-pointer',
        iconStyle: 'from-rose-600/35 to-slate-900 border-rose-400/50 text-rose-200',
        description: 'أداة للتحكم والدعم الفني عن بُعد بين أجهزة الحاسوب بسرعة عالية.',
        officialUrl: 'https://anydesk.com/',
        downloadUrl: 'https://anydesk.com/en/downloads'
    },
    {
        id: 'bleachbit',
        name: 'BleachBit',
        category: 'الأمن والصيانة والملفات',
        iconClass: 'fa-solid fa-broom',
        iconStyle: 'from-emerald-600/30 to-slate-900 border-emerald-400/50 text-emerald-200',
        description: 'أداة مفتوحة المصدر لتنظيف الملفات المؤقتة وتحرير المساحة على النظام.',
        officialUrl: 'https://www.bleachbit.org/',
        downloadUrl: 'https://www.bleachbit.org/download'
    },
    {
        id: 'vlc-player',
        name: 'VLC Media Player',
        category: 'الصوتيات والمحاكيات',
        iconClass: 'fa-solid fa-play-circle',
        iconStyle: 'from-orange-600/35 to-slate-900 border-orange-400/50 text-orange-200',
        description: 'مشغل وسائط مجاني ومفتوح المصدر يشغل معظم صيغ الفيديو والصوت دون مشاكل.',
        officialUrl: 'https://www.videolan.org/vlc/',
        downloadUrl: 'https://www.videolan.org/vlc/'
    },
    {
        id: 'audacity',
        name: 'Audacity',
        category: 'الصوتيات والمحاكيات',
        iconClass: 'fa-solid fa-waveform-lines',
        iconStyle: 'from-blue-600/35 to-slate-900 border-blue-400/50 text-blue-200',
        description: 'برنامج مجاني ومفتوح المصدر لتسجيل وتحرير وتنقية المقاطع الصوتية.',
        officialUrl: 'https://www.audacityteam.org/',
        downloadUrl: 'https://www.audacityteam.org/download/'
    },
    {
        id: 'bluestacks-5',
        name: 'BlueStacks 5',
        category: 'الصوتيات والمحاكيات',
        iconClass: 'fa-solid fa-mobile-screen-button',
        iconStyle: 'from-indigo-600/35 to-slate-900 border-indigo-400/50 text-indigo-200',
        description: 'محاكي أندرويد لتشغيل التطبيقات والألعاب على ويندوز 10 و11 (له شرح كامل على القناة).',
        officialUrl: 'https://www.bluestacks.com/',
        downloadUrl: 'https://www.bluestacks.com/download.html'
    },
    {
        id: 'virtualbox',
        name: 'Oracle VirtualBox',
        category: 'الصوتيات والمحاكيات',
        iconClass: 'fa-solid fa-server',
        iconStyle: 'from-cyan-600/35 to-slate-900 border-cyan-400/50 text-cyan-200',
        description: 'برنامج تشغيل الأنظمة الوهمية لتجربة أنظمة التشغيل بأمان داخل حاسوبك.',
        officialUrl: 'https://www.virtualbox.org/',
        downloadUrl: 'https://www.virtualbox.org/wiki/Downloads'
    },
    {
        id: 'foobar2000',
        name: 'foobar2000',
        category: 'الصوتيات والمحاكيات',
        iconClass: 'fa-solid fa-music',
        iconStyle: 'from-purple-600/35 to-slate-900 border-purple-400/50 text-purple-200',
        description: 'مشغل صوتيات خفيف للغاية وقابل للتخصيص للملفات الصوتية عالية الجودة.',
        officialUrl: 'https://www.foobar2000.org/',
        downloadUrl: 'https://www.foobar2000.org/download'
    },
    {
        id: 'ldplayer',
        name: 'LDPlayer',
        category: 'الصوتيات والمحاكيات',
        iconClass: 'fa-solid fa-gamepad',
        iconStyle: 'from-emerald-600/30 to-slate-900 border-emerald-400/50 text-emerald-200',
        description: 'محاكي أندرويد خفيف لأجهزة الكمبيوتر لتشغيل الألعاب والتطبيقات.',
        officialUrl: 'https://www.ldplayer.net/',
        downloadUrl: 'https://www.ldplayer.net/'
    }
];

function getProgramsList() {
    try {
        const saved = localStorage.getItem(STORAGE_PROGRAMS_KEY);
        if (!saved) return [...DEFAULT_PROGRAMS];
        const parsed = JSON.parse(saved);
        return Array.isArray(parsed) && parsed.length > 0 ? parsed : [...DEFAULT_PROGRAMS];
    } catch (err) {
        return [...DEFAULT_PROGRAMS];
    }
}

function saveProgramsList(list) {
    try {
        localStorage.setItem(STORAGE_PROGRAMS_KEY, JSON.stringify(list));
    } catch (err) {
        console.error('تعذر حفظ قائمة البرامج:', err);
    }
}

function selectProgramCategory(category) {
    playClick();
    activeProgramCategory = category;
    document.querySelectorAll('.prog-filter-btn').forEach((btn) => {
        const isSelected = btn.dataset.category === category;
        btn.classList.toggle('active', isSelected);
        btn.classList.toggle('bg-cyan-500/20', isSelected);
        btn.classList.toggle('border-cyan-400/50', isSelected);
        btn.classList.toggle('text-white', isSelected);
        btn.classList.toggle('bg-slate-900/80', !isSelected);
        btn.classList.toggle('border-slate-700/80', !isSelected);
        btn.classList.toggle('text-slate-300', !isSelected);
    });
    renderProgramsGrid();
}

/* =====================================================================
   2. عرض الفيديوهات والبرامج في الواجهة
   ===================================================================== */
function buildVideoCardHTML(video) {
    const safeTitle = video.title.replace(/'/g, "\\'");
    const safeUrl = video.url.replace(/'/g, "\\'");
    return `
        <div class="cyber-glass rounded-3xl overflow-hidden flex flex-col justify-between hud-card">
            <div>
                <div class="relative aspect-video bg-slate-950 overflow-hidden group cursor-pointer" onclick="openVideoModalById('${video.id}', '${safeTitle}', '${safeUrl}')">
                    <img src="https://img.youtube.com/vi/${video.id}/hqdefault.jpg"
                         onerror="this.src='https://placehold.co/640x360/090e1a/00f3ff?text=Obaida+OIT+Video'"
                         alt="${video.title}"
                         class="w-full h-full object-cover opacity-85 group-hover:scale-105 transition duration-500">
                    <div class="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-transparent"></div>
                    <div class="absolute inset-0 flex items-center justify-center">
                        <div class="w-14 h-14 rounded-full bg-rose-600/95 text-white flex items-center justify-center text-xl shadow-[0_0_25px_rgba(225,29,72,0.7)] group-hover:scale-110 transition">
                            <i class="fa-solid fa-play ml-0.5"></i>
                        </div>
                    </div>
                </div>
                <div class="p-5">
                    <span class="text-[11px] font-mono text-cyan-400 font-bold">${video.badge}</span>
                    <h3 class="text-base font-black text-white mt-1.5 leading-snug">${video.title}</h3>
                </div>
            </div>
            <div class="px-5 pb-5 pt-3 border-t border-slate-800/80 flex items-center justify-between gap-2">
                <button type="button" onclick="openVideoModalById('${video.id}', '${safeTitle}', '${safeUrl}')" class="px-3.5 py-2 rounded-xl bg-cyan-500/15 hover:bg-cyan-500 text-cyan-300 hover:text-slate-950 text-xs font-extrabold transition cursor-pointer">
                    معاينة الفيديو
                </button>
                <a href="${video.url}" target="_blank" rel="noopener noreferrer" onclick="playClick()" class="px-3.5 py-2 rounded-xl bg-rose-600 hover:bg-rose-500 text-white text-xs font-extrabold flex items-center gap-1.5 transition">
                    <i class="fa-brands fa-youtube"></i>
                    <span>فتح على يوتيوب</span>
                </a>
            </div>
        </div>
    `;
}

function renderVideosSections() {
    const homeContainer = document.getElementById('home-featured-videos');
    const allContainer = document.getElementById('all-videos-grid');
    if (homeContainer) {
        homeContainer.innerHTML = FEATURED_HOME_VIDEOS.map(buildVideoCardHTML).join('');
    }
    if (allContainer) {
        allContainer.innerHTML = ALL_CHANNEL_VIDEOS.map(buildVideoCardHTML).join('');
    }
}

function renderProgramsGrid() {
    const grid = document.getElementById('programs-grid');
    const countBadge = document.getElementById('programs-count-badge');
    const searchInput = document.getElementById('program-search-input');
    if (!grid) return;

    const allPrograms = getProgramsList();
    const query = searchInput ? searchInput.value.trim().toLowerCase() : '';

    const filtered = allPrograms.filter((prog) => {
        const matchesCat = activeProgramCategory === 'all' || (prog.category || 'برامج المكتب') === activeProgramCategory;
        const matchesQuery = !query ||
            (prog.name && prog.name.toLowerCase().includes(query)) ||
            (prog.category && prog.category.toLowerCase().includes(query)) ||
            (prog.description && prog.description.toLowerCase().includes(query));
        return matchesCat && matchesQuery;
    });

    if (countBadge) {
        countBadge.innerHTML = `<i class="fa-solid fa-layer-group"></i><span>عرض ${filtered.length} من أصل ${allPrograms.length} برنامج</span>`;
    }

    if (filtered.length === 0) {
        grid.innerHTML = `
            <div class="col-span-full cyber-glass rounded-3xl p-8 text-center space-y-2">
                <p class="text-white font-black text-base">لا توجد برامج مطابقة للبحث أو القسم المحدد</p>
                <p class="text-xs text-slate-400">جرّب اختيار "الكل" أو البحث بكلمة أخرى.</p>
            </div>
        `;
        return;
    }

    grid.innerHTML = filtered.map((prog) => {
        const iconClass = prog.iconClass || 'fa-solid fa-cube';
        const iconStyle = prog.iconStyle || 'from-cyan-500/25 to-purple-600/25 border-cyan-400/40 text-cyan-300';
        const categoryLabel = prog.category || 'برامج عامة';
        const officialLink = prog.officialUrl || prog.downloadUrl;

        return `
            <div class="cyber-glass rounded-3xl p-6 flex flex-col justify-between space-y-5 hud-card">
                <div class="space-y-4">
                    <div class="flex items-center justify-between gap-3">
                        <div class="w-14 h-14 rounded-2xl bg-gradient-to-br ${iconStyle} border flex items-center justify-center text-xl shrink-0 shadow-lg">
                            <i class="${iconClass}"></i>
                        </div>
                        <span class="text-[11px] font-bold px-3 py-1 rounded-full bg-slate-900/90 border border-cyan-500/25 text-cyan-300">
                            ${categoryLabel}
                        </span>
                    </div>

                    <div>
                        <h3 class="text-lg font-black text-white">${prog.name}</h3>
                        <p class="text-xs sm:text-sm text-slate-300 mt-1.5 leading-relaxed">${prog.description}</p>
                    </div>
                </div>

                <div class="pt-4 border-t border-slate-800/80 flex flex-wrap items-center justify-between gap-2">
                    <a href="${officialLink}" target="_blank" rel="noopener noreferrer" onclick="playClick()" class="px-3.5 py-2.5 rounded-xl bg-slate-900/95 hover:bg-slate-800 border border-slate-700 text-slate-200 text-xs font-extrabold flex items-center gap-1.5 transition">
                        <i class="fa-solid fa-globe text-cyan-400"></i>
                        <span>الموقع الرسمي</span>
                    </a>
                    <a href="${prog.downloadUrl}" target="_blank" rel="noopener noreferrer" onclick="playClick(); showToast('جاري الانتقال لصفحة تحميل ${prog.name.replace(/'/g, "\\'")}...', 'success')" class="flex-1 text-center px-4 py-2.5 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-slate-950 font-black text-xs sm:text-sm transition">
                        <i class="fa-solid fa-download ml-1"></i>
                        <span>تحميل</span>
                    </a>
                </div>
            </div>
        `;
    }).join('');
}

/* =====================================================================
   3. التنقل بين التبويبات والنوافذ والإشعارات
   ===================================================================== */
function switchTab(tabId) {
    playClick();
    const sections = document.querySelectorAll('.tab-content');
    sections.forEach((sec) => {
        sec.classList.toggle('hidden', sec.id !== `tab-${tabId}`);
    });

    const buttons = document.querySelectorAll('.nav-tab-btn');
    buttons.forEach((btn) => {
        btn.classList.toggle('active', btn.dataset.tab === tabId);
    });

    update3DCameraForTab(tabId);
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

function openVideoModalById(videoId, title, watchUrl) {
    playClick();
    const modal = document.getElementById('video-modal');
    const titleEl = document.getElementById('modal-vid-title');
    const subEl = document.getElementById('modal-vid-subtitle');
    const ytLink = document.getElementById('modal-vid-yt-link');

    if (titleEl) titleEl.textContent = title;
    if (subEl) subEl.textContent = `رابط الفيديو الرسمي على قناة OIT: ${watchUrl}`;
    if (ytLink) {
        ytLink.href = watchUrl || (videoId ? `https://www.youtube.com/watch?v=${videoId}` : 'https://www.youtube.com/@Obaida_OIT?sub_confirmation=1');
    }
    if (modal) {
        modal.classList.remove('hidden');
        modal.classList.add('flex');
    }
}

function closeVideoModal() {
    playClick();
    const modal = document.getElementById('video-modal');
    if (modal) {
        modal.classList.add('hidden');
        modal.classList.remove('flex');
    }
}

async function handleContactSubmit(event) {
    event.preventDefault();
    const form = event.currentTarget;
    const submitButton = form.querySelector('button[type="submit"]');
    const buttonLabel = submitButton ? submitButton.querySelector('span') : null;

    if (!form.reportValidity()) return;

    playClick();
    if (submitButton) submitButton.disabled = true;
    if (buttonLabel) buttonLabel.textContent = 'جارٍ إرسال الرسالة...';

    try {
        const formData = new FormData(form);
        const response = await fetch(form.action, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Accept': 'application/json'
            },
            body: JSON.stringify(Object.fromEntries(formData.entries()))
        });

        const result = await response.json();
        if (!response.ok || String(result.success) !== 'true') {
            throw new Error(result.message || 'لم تتمكن خدمة البريد من استلام الرسالة.');
        }

        form.reset();
        showToast('تم إرسال رسالتك بنجاح! شكراً لتواصلك مع OIT.', 'success');
    } catch (error) {
        console.error('Contact form submission failed:', error);
        const reason = error && error.message ? error.message : 'تحقق من اتصال الإنترنت ثم حاول مجدداً.';
        showToast('تعذر إرسال الرسالة: ' + reason, 'info');
    } finally {
        if (submitButton) submitButton.disabled = false;
        if (buttonLabel) buttonLabel.textContent = 'إرسال الرسالة';
    }
}

function copyLink(url) {
    playClick();
    try {
        const tempInput = document.createElement('input');
        tempInput.value = url;
        document.body.appendChild(tempInput);
        tempInput.select();
        document.execCommand('copy');
        document.body.removeChild(tempInput);
        showToast('تم نسخ الرابط إلى الحافظة بنجاح!', 'info');
    } catch (err) {
        showToast('تعذر النسخ التلقائي، يمكنك فتح الرابط مباشرة.', 'info');
    }
}

function showToast(message, type = 'info') {
    const container = document.getElementById('toast-container');
    if (!container) return;

    const colorClasses = {
        success: 'border-emerald-400/50 bg-slate-950/95 text-emerald-200',
        info: 'border-cyan-400/50 bg-slate-950/95 text-cyan-200'
    };

    const toast = document.createElement('div');
    toast.className = `px-4 py-3 rounded-2xl border backdrop-blur-md shadow-xl text-xs sm:text-sm font-bold transition-all duration-300 ${colorClasses[type] || colorClasses.info}`;
    toast.textContent = message;

    container.appendChild(toast);
    setTimeout(() => {
        toast.style.opacity = '0';
        toast.style.transform = 'translateY(8px)';
        setTimeout(() => toast.remove(), 300);
    }, 3200);
}

/* =====================================================================
   4. الطرفية العربية التفاعلية والمؤثرات الصوتية
   ===================================================================== */
let audioCtx = null;
let audioEnabled = false;

function toggleAudio() {
    if (!audioCtx) {
        const AudioContextClass = window.AudioContext || window.webkitAudioContext;
        if (AudioContextClass) {
            audioCtx = new AudioContextClass();
        }
    }
    audioEnabled = !audioEnabled;
    if (audioCtx && audioEnabled && audioCtx.state === 'suspended') {
        audioCtx.resume();
    }
    const icon = document.getElementById('audio-icon');
    const label = document.getElementById('audio-label');
    if (icon) {
        icon.className = audioEnabled ? 'fa-solid fa-volume-high text-cyan-400' : 'fa-solid fa-volume-xmark text-slate-400';
    }
    if (label) {
        label.textContent = audioEnabled ? 'الصوت مفعل' : 'الصوت متوقف';
    }
    playClick();
    showToast(audioEnabled ? 'تم تفعيل المؤثرات الصوتية' : 'تم كتم المؤثرات الصوتية', 'info');
}

function playTone(freq = 520, duration = 0.08) {
    if (!audioEnabled || !audioCtx) return;
    try {
        const osc = audioCtx.createOscillator();
        const gain = audioCtx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(freq, audioCtx.currentTime);
        gain.gain.setValueAtTime(0.06, audioCtx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + duration);
        osc.connect(gain);
        gain.connect(audioCtx.destination);
        osc.start();
        osc.stop(audioCtx.currentTime + duration);
    } catch (err) {
        // تجاهل أخطاء الصوت في المتصفحات المقيدة
    }
}

function playClick() {
    playTone(640, 0.05);
}

function appendTerminalLine(text, colorClass = 'text-slate-200') {
    const output = document.getElementById('terminal-output');
    if (!output) return;
    const line = document.createElement('div');
    line.className = colorClass;
    line.textContent = text;
    output.appendChild(line);
    output.scrollTop = output.scrollHeight;
}

function handleTerminalCommand(event) {
    event.preventDefault();
    const input = document.getElementById('terminal-input');
    if (!input) return;
    const cmd = input.value.trim();
    if (!cmd) return;

    playClick();
    appendTerminalLine(`$ ${cmd}`, 'text-emerald-400 font-bold');

    const normalized = cmd.toLowerCase();
    if (normalized.includes('مساعدة') || normalized.includes('help')) {
        appendTerminalLine('[الأوامر المتاحة] برامج ، اذكار ، العاب ، تسريع ، طيف ، فحص ، تنظيف', 'text-cyan-300');
    } else if (normalized.includes('اذكار') || normalized.includes('adkar')) {
        appendTerminalLine('[برنامج ADKAR OIT] متوفر في قسم "برامج OIT" وجاهز للتحميل المباشر.', 'text-emerald-300');
        switchTab('oit-programs');
    } else if (normalized.includes('العاب') || normalized.includes('tic')) {
        appendTerminalLine('[لعبة Tic Tac OIT] متوفرة في قسم "برامج OIT" بنسخة V1.0.', 'text-purple-300');
        switchTab('oit-programs');
    } else if (normalized.includes('برامج') || normalized.includes('programs')) {
        appendTerminalLine('[قائمة البرامج] جاري فتح مكتبة البرامج الشاملة...', 'text-purple-300');
        switchTab('programs');
    } else if (normalized.includes('تسريع') || normalized.includes('boost')) {
        boostCore3D();
    } else if (normalized.includes('طيف') || normalized.includes('color')) {
        cycleSpectrum3D();
    } else if (normalized.includes('فحص') || normalized.includes('scan')) {
        runSystemDiagnostic();
    } else if (normalized.includes('تنظيف') || normalized.includes('clear')) {
        const output = document.getElementById('terminal-output');
        if (output) output.innerHTML = '';
        appendTerminalLine('[موافق] تم تنظيف شاشة الطرفية.', 'text-cyan-300');
    } else {
        appendTerminalLine(`[تنبيه] الأمر "${cmd}" غير معروف. اكتب "مساعدة" لعرض الأوامر.`, 'text-amber-300');
    }

    input.value = '';
}

/* =====================================================================
   5. المشهد الخلفي ثلاثي الأبعاد التفاعلي (Three.js) مع كواكب دائرية
   ===================================================================== */
let scene, camera, renderer, coreMesh, outerRing, particleSystem, gridHelper;
let shootingPlanets = [];
let nextPlanetSpawnTime = 0;
let boostMultiplier = 1;
let paletteIndex = 0;
let targetCamZ = 14;
let isDragging3D = false;
let prevPointer = { x: 0, y: 0 };
let manualRot = { x: 0, y: 0 };

const PALETTES = [
    { core: 0x00f3ff, ring: 0x9d00ff, particles: 0x00ff9d },
    { core: 0x9d00ff, ring: 0x00f3ff, particles: 0xff2a6d },
    { core: 0x00ff9d, ring: 0x00f3ff, particles: 0xffb800 }
];

function createCirclePlanetTexture() {
    const size = 64;
    const c = document.createElement('canvas');
    c.width = size;
    c.height = size;
    const ctx = c.getContext('2d');
    const grad = ctx.createRadialGradient(size / 2, size / 2, 2, size / 2, size / 2, size / 2);
    grad.addColorStop(0, 'rgba(255, 255, 255, 1)');
    grad.addColorStop(0.55, 'rgba(255, 255, 255, 0.85)');
    grad.addColorStop(1, 'rgba(255, 255, 255, 0)');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, size, size);
    return new THREE.CanvasTexture(c);
}

function spawnPassingPlanet() {
    if (!scene) return;
    const colors = [0x00f3ff, 0x9d00ff, 0x00ff9d, 0xffb800, 0x38bdf8];
    const color = colors[Math.floor(Math.random() * colors.length)];
    const radius = 0.28 + Math.random() * 0.45;

    const geo = new THREE.SphereGeometry(radius, 24, 24);
    const mat = new THREE.MeshBasicMaterial({
        color,
        transparent: true,
        opacity: 0.85
    });
    const mesh = new THREE.Mesh(geo, mat);

    const fromRight = Math.random() > 0.5;
    const startX = fromRight ? 18 : -18;
    const endX = fromRight ? -18 : 18;
    const startY = (Math.random() - 0.5) * 11;
    const endY = startY + (Math.random() - 0.5) * 5;
    const zPos = -1 + (Math.random() - 0.5) * 6;

    mesh.position.set(startX, startY, zPos);
    scene.add(mesh);

    shootingPlanets.push({
        mesh,
        startX,
        endX,
        startY,
        endY,
        progress: 0,
        speed: 0.0022 + Math.random() * 0.0022
    });
}

function initThreeJS() {
    const canvas = document.getElementById('bg-canvas');
    if (!canvas || typeof THREE === 'undefined') return;

    try {
        scene = new THREE.Scene();
        camera = new THREE.PerspectiveCamera(60, window.innerWidth / window.innerHeight, 0.1, 1000);
        camera.position.set(0, 2, targetCamZ);

        renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true });
        renderer.setSize(window.innerWidth, window.innerHeight);
        renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));

        // النواة الهندسية الرئيسية ثلاثية الأبعاد
        const coreGeo = new THREE.IcosahedronGeometry(3.2, 1);
        const coreMat = new THREE.MeshBasicMaterial({
            color: PALETTES[0].core,
            wireframe: true,
            transparent: true,
            opacity: 0.45
        });
        coreMesh = new THREE.Mesh(coreGeo, coreMat);
        coreMesh.position.set(3.5, 0.5, -2);
        scene.add(coreMesh);

        // الحلقة المدارية المحيطة
        const ringGeo = new THREE.TorusGeometry(4.8, 0.04, 16, 100);
        const ringMat = new THREE.MeshBasicMaterial({
            color: PALETTES[0].ring,
            transparent: true,
            opacity: 0.55
        });
        outerRing = new THREE.Mesh(ringGeo, ringMat);
        outerRing.position.set(3.5, 0.5, -2);
        outerRing.rotation.x = Math.PI / 3;
        scene.add(outerRing);

        // جسيمات كوكبية دائرية ناعمة
        const count = 750;
        const positions = new Float32Array(count * 3);
        for (let i = 0; i < count * 3; i += 3) {
            positions[i] = (Math.random() - 0.5) * 45;
            positions[i + 1] = (Math.random() - 0.5) * 30;
            positions[i + 2] = (Math.random() - 0.5) * 35;
        }
        const partGeo = new THREE.BufferGeometry();
        partGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
        const circleTex = createCirclePlanetTexture();
        const partMat = new THREE.PointsMaterial({
            color: PALETTES[0].particles,
            size: 0.24,
            map: circleTex,
            alphaTest: 0.05,
            transparent: true,
            opacity: 0.85,
            depthWrite: false
        });
        particleSystem = new THREE.Points(partGeo, partMat);
        scene.add(particleSystem);

        // أرضية شبكية خفيفة في الأسفل
        gridHelper = new THREE.GridHelper(60, 40, 0x00f3ff, 0x1e293b);
        gridHelper.position.y = -7;
        gridHelper.material.transparent = true;
        gridHelper.material.opacity = 0.22;
        scene.add(gridHelper);

        // التفاعل مع حركة وسحب الفأرة واللمس
        window.addEventListener('pointerdown', (e) => {
            isDragging3D = true;
            prevPointer = { x: e.clientX, y: e.clientY };
        });

        window.addEventListener('pointermove', (e) => {
            const nx = (e.clientX / window.innerWidth) * 2 - 1;
            const ny = -(e.clientY / window.innerHeight) * 2 + 1;
            if (coreMesh) {
                coreMesh.rotation.y += nx * 0.004;
                coreMesh.rotation.x += ny * 0.003;
            }
            if (isDragging3D) {
                const dx = e.clientX - prevPointer.x;
                const dy = e.clientY - prevPointer.y;
                manualRot.y += dx * 0.006;
                manualRot.x += dy * 0.006;
                prevPointer = { x: e.clientX, y: e.clientY };
            }
        });

        window.addEventListener('pointerup', () => {
            isDragging3D = false;
        });

        window.addEventListener('resize', () => {
            if (!camera || !renderer) return;
            camera.aspect = window.innerWidth / window.innerHeight;
            camera.updateProjectionMatrix();
            renderer.setSize(window.innerWidth, window.innerHeight);
        });
    } catch (err) {
        console.warn('تعذر تهيئة مشهد Three.js:', err);
    }
}

function update3DCameraForTab(tabId) {
    const zoomMap = {
        'home': 14,
        'oit-programs': 12.5,
        'programs': 13.5,
        'articles': 15,
        'videos': 14.5,
        'about': 13,
        'contact': 13.5
    };
    targetCamZ = zoomMap[tabId] || 14;
}

function boostCore3D() {
    playTone(780, 0.12);
    boostMultiplier = 3.2;
    appendTerminalLine('[تسريع النواة] تم رفع سرعة دوران النواة والحلقات ثلاثية الأبعاد!', 'text-cyan-300');
    showToast('تم تسريع النواة ثلاثية الأبعاد!', 'info');
    setTimeout(() => {
        boostMultiplier = 1;
    }, 3500);
}

function cycleSpectrum3D() {
    playTone(620, 0.1);
    paletteIndex = (paletteIndex + 1) % PALETTES.length;
    const pal = PALETTES[paletteIndex];
    if (coreMesh && coreMesh.material) coreMesh.material.color.setHex(pal.core);
    if (outerRing && outerRing.material) outerRing.material.color.setHex(pal.ring);
    if (particleSystem && particleSystem.material) particleSystem.material.color.setHex(pal.particles);
    appendTerminalLine(`[تغيير الطيف] تم التبديل إلى الطيف اللوني رقم #${paletteIndex + 1}.`, 'text-purple-300');
    showToast(`تم تغيير الطيف اللوني (#${paletteIndex + 1})`, 'info');
}

function runSystemDiagnostic() {
    playTone(540, 0.1);
    appendTerminalLine('[فحص النظام] جميع روابط برامج OIT والفيديوهات التعليمية نشطة وجاهزة.', 'text-emerald-300');
    showToast('فحص النظام مكتمل: جميع الخدمات تعمل بنجاح.', 'success');
}

function animateLoop() {
    requestAnimationFrame(animateLoop);
    if (!renderer || !scene || !camera) return;

    camera.position.z += (targetCamZ - camera.position.z) * 0.06;

    if (coreMesh) {
        coreMesh.rotation.y += 0.005 * boostMultiplier;
        coreMesh.rotation.x += 0.0025 * boostMultiplier + manualRot.x * 0.05;
        coreMesh.rotation.z += manualRot.y * 0.05;
    }
    if (outerRing) {
        outerRing.rotation.z -= 0.006 * boostMultiplier;
        outerRing.rotation.y += 0.003 * boostMultiplier;
    }
    if (particleSystem) {
        particleSystem.rotation.y += 0.0008 * boostMultiplier;
    }

    const now = performance.now();
    if (now > nextPlanetSpawnTime && shootingPlanets.length < 2) {
        spawnPassingPlanet();
        nextPlanetSpawnTime = now + 4500 + Math.random() * 6500;
    }

    for (let i = shootingPlanets.length - 1; i >= 0; i--) {
        const p = shootingPlanets[i];
        p.progress += p.speed * boostMultiplier;
        p.mesh.position.x = p.startX + (p.endX - p.startX) * p.progress;
        p.mesh.position.y = p.startY + (p.endY - p.startY) * p.progress + Math.sin(p.progress * Math.PI) * 0.8;
        p.mesh.rotation.y += 0.02;

        if (p.progress >= 1) {
            scene.remove(p.mesh);
            p.mesh.geometry.dispose();
            p.mesh.material.dispose();
            shootingPlanets.splice(i, 1);
        }
    }

    manualRot.x *= 0.9;
    manualRot.y *= 0.9;

    renderer.render(scene, camera);
}

/* =====================================================================
   6. بدء التشغيل عند جاهزية الصفحة
   ===================================================================== */
window.addEventListener('DOMContentLoaded', () => {
    renderVideosSections();
    renderProgramsGrid();
    initThreeJS();
    animateLoop();
});
