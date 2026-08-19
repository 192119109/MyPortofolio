"use client";
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Keyboard } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/navigation';
import { 
    Mail, 
    Linkedin, 
    Instagram, 
    Phone, 
    MapPin, 
    Calendar, 
    Briefcase, 
    GraduationCap, 
    Award, 
    Code2, 
    Sparkles, 
    CheckCircle2, 
    Globe, 
    Activity,
    ChevronLeft,
    ChevronRight,
    Download,
    Eye,
    X,
    User
} from "lucide-react";
import { useState, useRef } from "react";

export default function HeroSlider() {
    const prevRef = useRef<HTMLButtonElement>(null);
    const nextRef = useRef<HTMLButtonElement>(null);
    
    // Swiper instance state to enable custom programmatic tab navigation
    /* eslint-disable-next-line @typescript-eslint/no-explicit-any */
    const [swiper, setSwiper] = useState<any>(null);
    
    // Active slide state to trigger staggered animations on slide entry
    const [activeSlideIndex, setActiveSlideIndex] = useState(0);
    
    // Active company state for Slide 2
    const [activeCompany, setActiveCompany] = useState<"praisindo" | "bca" | "olagafood">("praisindo");

    // Fullscreen image preview lightbox state
    const [selectedImage, setSelectedImage] = useState<{ src: string; title: string } | null>(null);

    // Language state: 'en' for English, 'jp' for Japanese
    const [lang, setLang] = useState<"en" | "jp">("en");


    // Comprehensive Translation Dictionary
    const t = {
        en: {
            welcome: "Welcome to my portfolio",
            available: "Available for Work",
            title: "David Steven",
            role: "IT Developer",
            bio: "A passionate and detail-oriented developer with nearly 4 years of experience in system development using the .NET Framework, C# and SQL Server. Strong focus on backend development and database design and optimization. Highly motivated to explore new technologies, continuously learn, and experiment to improve development efficiency and software quality.",
            swipe: "Swipe left to see Experience",
            downloadCv: "CV (EN)",
            downloadRir: "Rirekisho (JP)",
            downloadSho: "Shokumu (JP)",
            workHistory: "Work History",
            workSub: "Nearly 4 years of solid experience in software engineering, handling core banking modules, microservices, and AI integrations.",
            latest: "Latest",
            years: "2.5 Years",
            admin: "Administrative",
            activeDuty: "Active Duty",
            devEnv: "Development Environment",
            keyResp: "Key Responsibilities",
            projectsHeader: "Projects & System Modules Portfolio",
            education: "Education",
            bachDegree: "Bachelor Degree",
            isMajor: "IS Major",
            majorStudy: "Major Study",
            isMajorName: "Information System",
            highlights: "Key Highlights & Honors",
            gpaSchol: "GPA Scholarship: Awarded scholarship for maintaining the highest GPA (2017/2018).",
            bestChamp: "Best Champion: Web Programming Competition by Methodist University 2018.",
            credentials: "Credentials",
            techExp: "Technical Expertise",
            languages: "Languages",
            native: "Native",
            intermediate: "Intermediate",
            creedTitle: "Development Creed",
            creedBody: "\"Focus on developing secure, optimized, and highly reliable software solutions. Continually learning and integrating AI and advanced architectures to keep software performance at its absolute peak.\"",
            awardsGallery: "Awards Gallery",
            gallerySub: "Interactive credentials library. Click any image below to open a high-resolution, full-screen interactive preview.",
            praisindoEnv: "ASP.NET (Console, Web, Desktop) using ASPX and Razor Pages (MVC), integration services such as APIs, Web Services, Kafka (Microservices), and WSDL, as well as MS SQL Server.",
            praisindoResp1: "Maintained the Wealth Management System application by identifying and resolving bugs to ensure optimal system performance and stability.",
            praisindoResp2: "Performed root cause analysis on application issues, documented findings thoroughly, and communicated solutions clearly to stakeholders.",
            praisindoResp3: "Developed internal productivity tools (e.g. Attribute Finder, Document Summarizer) using Local AI (Meta Llama) to streamline daily tasks.",
            praisindoResp4: "Developed and enhanced systems based on client requirements, utilizing available technologies and existing architectures.",
            olagafoodResp1: "Made receipts and processed invoices for key suppliers.",
            olagafoodResp2: "Checked and verified current accounts for regular suppliers.",
            olagafoodResp3: "Legalized administrative export documents for global distribution.",
            olagafoodResp4: "Compiled, organized, and archived strict business compliance documents."
        },
        jp: {
            welcome: "ポートフォリオへようこそ",
            available: "お仕事募集中",
            title: "デビッド・スティーブン",
            role: "ITデベロッパー",
            bio: ".NET Framework、C#、SQL Serverを使用したシステム開発で約4年の経験を持つ、情熱的で細部にこだわるデベロッパーです。C# .NETによるバックエンド開発とSQL Serverを使用したデータベース設計・最適化に強みを持っています。新しい技術の探求、継続的な学習、および開発効率とソフトウェア品質の向上のための実験に強い意欲を持っています。",
            swipe: "左へスワイプして経歴を見る",
            downloadCv: "CV",
            downloadRir: "履歴書",
            downloadSho: "職務経歴書",
            workHistory: "職務経歴",
            workSub: "ソフトウェアエンジニアリングにおける約4年の経験。勘定系システムモジュール、マイクロサービス、AI統合を担当。",
            latest: "最新",
            years: "2.5年",
            admin: "事務管理",
            activeDuty: "現職",
            devEnv: "開発環境",
            keyResp: "主な担当業務",
            projectsHeader: "プロジェクト・システムモジュールポートフォリオ",
            education: "学歴",
            bachDegree: "学士課程",
            isMajor: "情報システム専攻",
            majorStudy: "専攻",
            isMajorName: "情報システム科",
            highlights: "受賞歴・奨学金",
            gpaSchol: "GPA奨学金：最高GPAを維持したことによる奨学金の授与（2017/2018）。",
            bestChamp: "最優秀賞：メソジスト大学主催ウェブプログラミングコンテスト 2018。",
            credentials: "資格・証明書",
            techExp: "技術的専門知識",
            languages: "対応言語",
            native: "ネイティブ",
            intermediate: "中級",
            creedTitle: "開発信条",
            creedBody: "「安全で最適化された、信頼性の高いソフトウェアソリューションの開発に焦点を当てています。継続的に学習し、AIや高度なアーキテクチャを統合して、ソフトウェアのパフォーマンスを絶対的なピークに維持します。」",
            awardsGallery: "アワードギャラリー",
            gallerySub: "インタラクティブな資格・証明書ライブラリ。画像をクリックすると、高解像度のフルスクリーンプレビューが開きます。",
            praisindoEnv: "ASPXおよびRazor Pages（MVC）を使用したASP.NET（コンソール、Web、デスクトップ）、API、Webサービス、Kafka（マイクロサービス）、WSDLなどの統合サービス、およびMS SQL Server。",
            praisindoResp1: "資産管理システムアプリケーション of 保守を行い、バグの特定と解決を通じてシステムパフォーマンスと安定性を最適化しました。",
            praisindoResp2: "アプリケーションの問題に対する根本原因分析を実行し、調査結果を詳細に文書化して利害関係者に明確に解決策を伝えました。",
            praisindoResp3: "ローカルAI（Meta Llama）を使用した社内生産性向上ツール（Attribute Finder、Document Summarizerなど）を開発し、日常業務を効率化しました。",
            praisindoResp4: "クライアントの要件に基づいて、利用可能な技術と既存のアーキテクチャを活用してシステムを開発および強化しました。",
            olagafoodResp1: "主要仕入先向けの領収書作成およびインボイス処理を行いました。",
            olagafoodResp2: "定期仕入先用の経常勘定の点検および検証を行いました。",
            olagafoodResp3: "グローバル配信用の行政輸出書類の公認手続きを行いました。",
            olagafoodResp4: "厳格なビジネスコンプライアンス文書の編纂、整理、およびアーカイブを行いました。"
        }
    };

    // BCA experience data (with dynamic translation support)
    const bcaExperience = [
        { 
            title: "Otomasi Rekon - RRP VA", 
            desc: lang === "en" 
                ? "Develop reader raw data and compare module R5139 series to get difference in transaction amount with console base and SQL Stored Procedure." 
                : "コンソールベースおよびSQLストアドプロシージャを使用して、生データを読み取りR5139シリーズモジュールと比較して取引金額の差分を取得する機能を開発。" 
        },
        { 
            title: "VEBS - Fee Tunai", 
            desc: lang === "en" 
                ? "Develop all module. Separate transaction with fee tunai and creating VLJ Journal using Outsystems and SQL Server." 
                : "全モジュールの開発。OutsystemsとSQL Serverを使用し、現金手数料取引の分離およびVLJジャーナルの作成を担当。" 
        },
        { 
            title: "Neonbox - Integration With PEMDA", 
            desc: lang === "en" 
                ? "Develop approval system for direct tax payment and automatic systems generator for tax payment result using C# MVC, C# ADO.NET, and SQL Server." 
                : "C# MVC、C# ADO.NET、SQL Serverを使用し、地方税直接支払いの承認システムおよび支払結果の自動システムジェネレーターを開発。" 
        },
        { 
            title: "APPV2 - Encrypting Documents", 
            desc: lang === "en" 
                ? "Encrypting documents containing withholding tax information, Develop mail with encrypted attachment with C# .NET." 
                : "源泉徴収税情報を含むドキュメントの暗号化。C# .NETを使用し、暗号化添付ファイル付きのメール送信機能を開発。" 
        },
        { 
            title: "APPV2 - Urgent Changes OCR & PKS", 
            desc: lang === "en" 
                ? "Develop all changes JSON Structure and API Request For OCR and PKS Structure using C# MVC." 
                : "C# MVCを使用し、OCRおよびPKS構造用のすべてのJSON構造変更およびAPIリクエストを開発。" 
        },
        { 
            title: "VEBS - MCA", 
            desc: lang === "en" 
                ? "Develop manual correction module with new transaction code, currency, and EBS Text Structure using C# ASPX and SQL Server." 
                : "C# ASPXおよびSQL Serverを使用し、新しい取引コード、通貨、およびEBSテキスト構造を備えた手動修正モジュールを開発。" 
        },
        { 
            title: "VEBS - QRIS & Manual Correction", 
            desc: lang === "en" 
                ? "Develop QRIS Manual Correction Modules, QRIS Correction Modules with raw data reference (EAIACQQR3, EAITXNUnsettle, InquirySettlement) , and Generating GMS Journal and EBS Text for mainframe using C# ASPX and SQL Server." 
                : "C# ASPXおよびSQL Serverを使用し、QRIS手動修正モジュール、生データ参照QRIS修正モジュール、およびメインフレーム用のGMSジャーナルとEBSテキストの生成を開発。" 
        },
        { 
            title: "Frozen Mirror Development Tools", 
            desc: lang === "en" 
                ? "Develop all development tools ex: PCSecure Unlocker, Find UID, Find Link, Query Killer and Monitoring, Link Server, Showing all application role, group and users using C# ADO.NET and SQL Server." 
                : "C# ADO.NETおよびSQL Serverを使用し、PCSecure Unlocker、UID検索、リンク検索、クエリキラーおよび監視、リンクサーバー、役割/グループ/ユーザー表示などの開発ツール全般を開発。" 
        },
        { 
            title: "VEBS - KKPD", 
            desc: lang === "en" 
                ? "Develop debit correction module with KKPD rules and generating GMS KKPD Journal using C# ASPX and SQL Server." 
                : "C# ASPXおよびSQL Serverを使用し、KKPD規則に準拠したデビット修正モジュールおよびGMS KKPDジャーナル生成機能を開発。" 
        },
        { 
            title: "CRM CTV", 
            desc: lang === "en" 
                ? "Develop automatic system based on inserting all customer complaints from CRM using C# ADO.NET and SQL Server." 
                : "C# ADO.NETおよびSQL Serverを使用し、CRMからの顧客苦情入力を処理する自動化システムを開発。" 
        },
        { 
            title: "APPV2 - Esign Migration", 
            desc: lang === "en" 
                ? "Moved all E-Sign application modules to APPV2 using C# MVC and SQL Server." 
                : "C# MVCおよびSQL Serverを使用し、すべての電子署名アプリケーションモジュールをAPPV2に移行。" 
        },
        { 
            title: "APPV2 - Dashboard Qlicksense", 
            desc: lang === "en" 
                ? "Develop excel generator for qicksense datasource using C# ADO.NET and SQL Server." 
                : "C# ADO.NETおよびSQL Serverを使用し、Qlicksenseデータソース用のExcelジェネレーターを開発。" 
        },
        { 
            title: "APPV2 - Enhancement", 
            desc: lang === "en" 
                ? "Develop all modules for invoice verification, dashboard, deposit, alocation, etc using C# MVC and SQL Server." 
                : "C# MVCおよびSQL Serverを使用し、請求書検証、ダッシュボード、預金、割り当てなどの全モジュールを開発。" 
        },
        { 
            title: "APPV2 - EFaktur", 
            desc: lang === "en" 
                ? "Develop document management, mastering, and generate mail using C# MVC, AJAX, and SQL Server." 
                : "C# MVC、AJAX、SQL Serverを使用し、ドキュメント管理、マスタリング、およびメール生成機能を開発。" 
        },
        { 
            title: "APPV2 - Neonbox", 
            desc: lang === "en" 
                ? "Develop all module, ex: History, Documenting, Master, Tax Payment, etc using C# MVC and SQL Server." 
                : "C# MVCおよびSQL Serverを使用し、履歴、文書化、マスタ、税金支払いなどの全モジュールを開発。" 
        }
    ];

    // Certificates data (with dynamic translation support)
    const certificates = [
        { 
            title: lang === "en" ? "Intro To Data Analytics" : "データ分析入門", 
            issuer: "RevoU", 
            date: "05/2022 - Present", 
            color: "from-blue-500/20 to-indigo-500/20" 
        },
        { 
            title: lang === "en" ? "Japanese Level Basic" : "日本語基礎レベル", 
            issuer: "One Third Consulting & Abroad", 
            date: "03/2022 - Present", 
            color: "from-red-500/20 to-pink-500/20" 
        },
        { 
            title: lang === "en" ? "Mikroskil Mobile Application Competition" : "ミクロスキルモバイルアプリコンペ", 
            issuer: "Mikroskil", 
            date: "07/2020 - Present", 
            color: "from-purple-500/20 to-indigo-500/20" 
        },
        { 
            title: lang === "en" ? "Japanese Language Proficiency Test Level N4" : "日本語能力試験 N4", 
            issuer: "The Japan Foundation", 
            date: "01/2018 - Present", 
            color: "from-amber-500/20 to-orange-500/20" 
        },
        { 
            title: lang === "en" ? "Mikroskil Powerful Training Rise Of The iGeneration" : "ミクロスキルパワフルトレーニング iGenerationの台頭", 
            issuer: "Mikroskil", 
            date: "09/2017 - Present", 
            color: "from-emerald-500/20 to-teal-500/20" 
        },
        { 
            title: lang === "en" ? "Japanese Language Proficiency Test Level N5" : "日本語能力試験 N5", 
            issuer: "The Japan Foundation", 
            date: "01/2017 - Present", 
            color: "from-rose-500/20 to-red-500/20" 
        }
    ];

    // Awards Gallery Images Data (with dynamic translation support)
    const galleryItems = [
        { 
            src: "/Scholarship.jpeg", 
            title: lang === "en" ? "Highest GPA Scholarship (Mikroskil)" : "最高GPA奨学金（ミクロスキル大学）", 
            issuer: "Mikroskil University",
            color: "from-amber-500/20 to-yellow-500/20" 
        },
        { 
            src: "/Web Programming Winner.jpeg", 
            title: lang === "en" ? "Best Champion Web Programming" : "ウェブプログラミング最優秀賞", 
            issuer: "Methodist University",
            color: "from-blue-500/20 to-indigo-500/20" 
        },
        { 
            src: "/Mobile Application Competition.jpeg", 
            title: lang === "en" ? "Mobile App Competition Finalist" : "モバイルアプリコンペティションファイナリスト", 
            issuer: "Mikroskil University",
            color: "from-purple-500/20 to-pink-500/20" 
        },
        { 
            src: "/JLPT N4.jpeg", 
            title: lang === "en" ? "JLPT N4 Proficiency Certificate" : "日本語能力試験 N4 合格証明書", 
            issuer: "The Japan Foundation",
            color: "from-rose-500/20 to-red-500/20" 
        },
        { 
            src: "/JLPT N5.jpeg", 
            title: lang === "en" ? "JLPT N5 Proficiency Certificate" : "日本語能力試験 N5 合格証明書", 
            issuer: "The Japan Foundation",
            color: "from-emerald-500/20 to-teal-500/20" 
        }
    ];

    // Skills data
    const skills = [
        { name: ".NET C# (ASPX, ASP, MVC, ADO.NET, .NET Core)", level: 90, type: "Advanced" },
        { name: "SQL (SQL Server)", level: 90, type: "Advanced" },
        { name: "Razor Pages", level: 85, type: "Advanced" },
        { name: "JavaScript", level: 70, type: "Intermediate" },
        { name: "Ajax", level: 75, type: "Intermediate" },
        { name: "AI Integration (Local AI, Llama)", level: 75, type: "Intermediate" },
        { name: "Kafka (Microservices)", level: 55, type: "Basic" }
    ];

    return (
        <section className="h-full w-full bg-gradient-to-br from-neutral-950 via-neutral-900 to-neutral-950 overflow-hidden relative">
            <style>{`
                /* Premium apple-style cubic-bezier transitions for Swiper sliding */
                .swiper-wrapper {
                    transition-timing-function: cubic-bezier(0.16, 1, 0.3, 1) !important;
                }
                
                /* Advanced Keyframe Animations */
                .animate-fade-in-up {
                    opacity: 0;
                    animation: fadeInUp 0.8s cubic-bezier(0.16, 1, 0.3, 1) forwards;
                }
                .animate-scale-up {
                    opacity: 0;
                    animation: scaleUp 0.8s cubic-bezier(0.16, 1, 0.3, 1) forwards;
                }
                .animate-fade-in-left {
                    opacity: 0;
                    animation: fadeInLeft 0.8s cubic-bezier(0.16, 1, 0.3, 1) forwards;
                }
                .animate-fade-in-right {
                    opacity: 0;
                    animation: fadeInRight 0.8s cubic-bezier(0.16, 1, 0.3, 1) forwards;
                }
                
                @keyframes fadeInUp {
                    from { opacity: 0; transform: translateY(30px); }
                    to { opacity: 1; transform: translateY(0); }
                }
                @keyframes scaleUp {
                    from { opacity: 0; transform: scale(0.94); }
                    to { opacity: 1; transform: scale(1); }
                }
                @keyframes fadeInLeft {
                    from { opacity: 0; transform: translateX(-40px); }
                    to { opacity: 1; transform: translateX(0); }
                }
                @keyframes fadeInRight {
                    from { opacity: 0; transform: translateX(40px); }
                    to { opacity: 1; transform: translateX(0); }
                }

                /* Custom Premium Swiper Bullet styles */
                .swiper-pagination-bullet {
                    background: rgba(255, 255, 255, 0.3) !important;
                    width: 12px !important;
                    height: 12px !important;
                    transition: all 0.4s ease;
                }
                .swiper-pagination-bullet-active {
                    background: #3b82f6 !important;
                    width: 32px !important;
                    border-radius: 6px !important;
                }
            `}</style>
            
            {/* FLOATING PREMIUM LANGUAGE SWITCHER (EN | JP - Repositioned cleanly for mobile) */}
            <div 
                className="absolute top-4 lg:top-6 right-4 lg:right-20 z-20 flex items-center gap-1 bg-white/5 border border-white/10 rounded-full p-1.5 backdrop-blur-md shadow-2xl animate-fade-in-up"
                style={{ animationDelay: "150ms" }}
            >
                <button 
                    onClick={() => setLang("en")}
                    className={`px-2.5 py-0.5 lg:px-3 lg:py-1 rounded-full text-[10px] lg:text-xs font-black tracking-wider transition-all duration-300 active:scale-95 ${
                        lang === "en" 
                            ? "bg-blue-600 text-white shadow-md" 
                            : "text-neutral-400 hover:text-white"
                    }`}
                >
                    EN
                </button>
                <button 
                    onClick={() => setLang("jp")}
                    className={`px-2.5 py-0.5 lg:px-3 lg:py-1 rounded-full text-[10px] lg:text-xs font-black tracking-wider transition-all duration-300 active:scale-95 ${
                        lang === "jp" 
                            ? "bg-indigo-600 text-white shadow-md" 
                            : "text-neutral-400 hover:text-white"
                    }`}
                >
                    JP
                </button>
            </div>

            <div className="w-full h-full relative">
                {/* Custom Navigation Buttons - Hidden on tiny mobile viewports to prevent clutter */}
                <button
                    ref={prevRef}
                    className="absolute z-10 top-1/2 -translate-y-1/2 left-6 bg-white/5 hover:bg-white/15 text-white rounded-full p-4 shadow-xl transition-all duration-300 border border-white/10 backdrop-blur-md group hover:scale-105 active:scale-95 hidden sm:block"
                    aria-label="Previous Slide"
                >
                    <ChevronLeft size={32} className="group-hover:scale-110 transition-transform" />
                </button>
                <button
                    ref={nextRef}
                    className="absolute z-10 top-1/2 -translate-y-1/2 right-6 bg-white/5 hover:bg-white/15 text-white rounded-full p-4 shadow-xl transition-all duration-300 border border-white/10 backdrop-blur-md group hover:scale-105 active:scale-95 hidden sm:block"
                    aria-label="Next Slide"
                >
                    <ChevronRight size={32} className="group-hover:scale-110 transition-transform" />
                </button>

                <Swiper
                    spaceBetween={30}
                    slidesPerView={1}
                    centeredSlides
                    loop={false}
                    speed={850} // Apple-style cinematic smooth sliding duration
                    pagination={false}
                    navigation={{
                        prevEl: prevRef.current,
                        nextEl: nextRef.current,
                    }}
                    keyboard={{ enabled: true }}
                    modules={[Navigation, Keyboard]}
                    className="h-full w-full" 
                    onSwiper={(s) => setSwiper(s)}
                    onInit={(swiperInstance) => {
                        setSwiper(swiperInstance);
                        // @ts-expect-error swiper navigation elements are readonly or optional in typings
                        swiperInstance.params.navigation.prevEl = prevRef.current;
                        // @ts-expect-error swiper navigation elements are readonly or optional in typings
                        swiperInstance.params.navigation.nextEl = nextRef.current;
                        swiperInstance.navigation.init();
                        swiperInstance.navigation.update();
                    }}
                    onSlideChange={(swiperInstance) => setActiveSlideIndex(swiperInstance.activeIndex)}
                >
                    {/* SLIDE 1: HOME & ABOUT */}
                    <SwiperSlide>
                        <div className="text-white pt-20 pb-36 lg:pb-28 xl:pb-32 px-5 sm:p-10 lg:p-14 xl:p-16 flex flex-col lg:flex-row gap-6 sm:gap-10 lg:gap-14 xl:gap-20 items-center justify-start lg:justify-center h-full w-full scroll-container custom-scrollbar">
                            {/* Left: Avatar Card (Highly responsive sizing) */}
                            <div 
                                className="avatar-card w-[200px] h-[200px] sm:w-[240px] sm:h-[240px] lg:w-[380px] lg:h-[380px] xl:w-[440px] xl:h-[440px] flex-shrink-0 bg-white/5 rounded-[1.8rem] lg:rounded-[2.5rem] p-3 lg:p-4 border border-white/10 shadow-2xl relative group animate-scale-up"
                                style={{ animationDelay: "150ms" }}
                            >
                                <div className="absolute top-4 left-4 lg:top-8 lg:left-8 z-10 bg-green-500/90 backdrop-blur-md text-white text-[10px] lg:text-sm font-semibold px-2.5 py-1 lg:px-4 lg:py-1.5 rounded-full animate-pulse border border-green-400/30 shadow-md">
                                    {t[lang].available}
                                </div>
                                <div className="w-full h-full rounded-[1.2rem] lg:rounded-[1.8rem] overflow-hidden relative">
                                    <img
                                        src="/profile.jpeg"
                                        alt="David Steven"
                                        className="w-full h-full object-cover scale-100 group-hover:scale-105 transition-transform duration-500"
                                    />
                                    <div className="absolute inset-0 bg-gradient-to-t from-neutral-950/80 via-transparent to-transparent opacity-60 group-hover:opacity-40 transition-opacity duration-300" />
                                </div>
                            </div>
                            
                            {/* Right: Intro Details */}
                            <div className="slide-in-right flex-1 max-w-3xl text-left flex flex-col justify-center h-auto lg:h-full py-2">
                                <span 
                                    className="text-blue-400 font-mono text-xs sm:text-base tracking-widest font-semibold uppercase block mb-1 animate-fade-in-up"
                                    style={{ animationDelay: "100ms" }}
                                >
                                    {t[lang].welcome}
                                </span>
                                <h1 
                                    className="slide-title text-3xl sm:text-5xl lg:text-7xl font-extrabold tracking-tight mb-1 lg:mb-2 font-sans bg-gradient-to-r from-blue-400 via-indigo-300 to-purple-400 text-transparent bg-clip-text animate-fade-in-up animate-pulse-once"
                                    style={{ animationDelay: "200ms" }}
                                >
                                    {t[lang].title}
                                </h1>
                                <p 
                                    className="slide-subtitle text-base sm:text-xl lg:text-2xl text-neutral-400 mb-4 lg:mb-5 font-mono font-medium flex items-center gap-2 lg:gap-3 animate-fade-in-up"
                                    style={{ animationDelay: "300ms" }}
                                >
                                    <span className="w-2.5 h-2.5 lg:w-3.5 lg:h-3.5 bg-blue-500 rounded-full animate-ping" />
                                    {t[lang].role}
                                </p>
                                
                                <div 
                                    className="bio-card glass-panel rounded-[1.5rem] lg:rounded-[2rem] p-5 sm:p-6 lg:p-8 mb-5 lg:mb-6 border border-white/10 shadow-xl relative overflow-hidden transition-all duration-300 hover:scale-[1.01] hover:border-white/20 flex flex-col justify-center animate-fade-in-up"
                                    style={{ animationDelay: "450ms" }}
                                >
                                    <p className="text-sm sm:text-base lg:text-lg xl:text-xl text-neutral-200 leading-relaxed font-sans mb-4 lg:mb-6">
                                        {t[lang].bio}
                                    </p>
                                    
                                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4 text-xs sm:text-base xl:text-lg text-neutral-300 border-t border-white/5 pt-4 lg:pt-6">
                                        <a href="tel:+6287770178512" className="flex items-center gap-2.5 hover:text-blue-400 transition-colors w-fit">
                                            <Phone size={18} className="text-blue-400 flex-shrink-0" />
                                            <span>+62 8777 0178 512</span>
                                        </a>
                                        <a href="mailto:stev3ndavid@gmail.com" className="flex items-center gap-2.5 hover:text-indigo-400 transition-colors w-fit">
                                            <Mail size={18} className="text-indigo-400 flex-shrink-0" />
                                            <span>stev3ndavid@gmail.com</span>
                                        </a>
                                        <div className="flex items-center gap-2.5">
                                            <MapPin size={18} className="text-rose-400 flex-shrink-0" />
                                            <span>{lang === "en" ? "Jakarta, Indonesia" : "インドネシア、ジャカルタ"}</span>
                                        </div>
                                        <div className="flex items-center gap-2.5">
                                            <Calendar size={18} className="text-purple-400 flex-shrink-0" />
                                            <span>{lang === "en" ? "19 July 2000 (25 y.o.)" : "2000年7月19日（25歳）"}</span>
                                        </div>
                                    </div>
                                </div>
                                
                                {/* Social / Link Icons & PDF Downloads */}
                                <div 
                                    className="bio-actions flex flex-col sm:flex-row gap-4 items-center justify-between mt-1 animate-fade-in-up"
                                    style={{ animationDelay: "600ms" }}
                                >
                                    <div className="flex gap-4 items-center justify-center w-full sm:w-auto">
                                        <a
                                            href="mailto:stev3ndavid@gmail.com"
                                            className="text-neutral-400 hover:text-white transition-all bg-white/5 hover:bg-blue-500/20 p-3 lg:p-4 rounded-full border border-white/10 hover:border-blue-500/30 hover:-translate-y-1 shadow-md"
                                            aria-label="Email"
                                        >
                                            <Mail size={22} />
                                        </a>
                                        <a
                                            href="https://www.linkedin.com/in/stev3ndavid/"
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="text-neutral-400 hover:text-white transition-all bg-white/5 hover:bg-indigo-500/20 p-3 lg:p-4 rounded-full border border-white/10 hover:border-indigo-500/30 hover:-translate-y-1 shadow-md"
                                            aria-label="LinkedIn"
                                        >
                                            <Linkedin size={22} />
                                        </a>
                                        <a
                                            href="https://www.instagram.com/hidavids_"
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="text-neutral-400 hover:text-white transition-all bg-white/5 hover:bg-pink-500/20 p-3 lg:p-4 rounded-full border border-white/10 hover:border-pink-500/30 hover:-translate-y-1 shadow-md"
                                            aria-label="Instagram"
                                        >
                                            <Instagram size={22} />
                                        </a>
                                    </div>

                                    {/* Glowing Download PDF Buttons (Responsive full width on mobile) */}
                                    <div className="flex flex-col sm:flex-row gap-2 items-center w-full sm:w-auto">
                                        <a
                                            href="/David Steven - CV.pdf"
                                            download="David Steven - CV.pdf"
                                            className="flex items-center gap-1.5 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white font-bold text-[10px] lg:text-xs xl:text-sm px-3 py-2 lg:px-4 lg:py-2.5 rounded-xl lg:rounded-2xl shadow-lg transition-all duration-300 hover:-translate-y-0.5 active:translate-y-0 border border-blue-400/20 group hover:shadow-blue-500/10 w-full sm:w-auto justify-center"
                                        >
                                            <Download size={15} className="group-hover:translate-y-0.5 transition-transform" />
                                            <span className="whitespace-nowrap">{t[lang].downloadCv}</span>
                                        </a>
                                        <a
                                            href="/履歴書_David Steven.pdf"
                                            download="David Steven - Rirekisho V2.pdf"
                                            className="flex items-center gap-1.5 bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-500 hover:to-pink-500 text-white font-bold text-[10px] lg:text-xs xl:text-sm px-3 py-2 lg:px-4 lg:py-2.5 rounded-xl lg:rounded-2xl shadow-lg transition-all duration-300 hover:-translate-y-0.5 active:translate-y-0 border border-purple-400/20 group hover:shadow-purple-500/10 w-full sm:w-auto justify-center"
                                        >
                                            <Download size={15} className="group-hover:translate-y-0.5 transition-transform" />
                                            <span className="whitespace-nowrap">{t[lang].downloadRir}</span>
                                        </a>
                                        <a
                                            href="/職務経歴書_David Steven.pdf"
                                            download="職務経歴書_David Steven.pdf"
                                            className="flex items-center gap-1.5 bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-white font-bold text-[10px] lg:text-xs xl:text-sm px-3 py-2 lg:px-4 lg:py-2.5 rounded-xl lg:rounded-2xl shadow-lg transition-all duration-300 hover:-translate-y-0.5 active:translate-y-0 border border-emerald-400/20 group hover:shadow-emerald-500/10 w-full sm:w-auto justify-center"
                                        >
                                            <Download size={15} className="group-hover:translate-y-0.5 transition-transform" />
                                            <span className="whitespace-nowrap">{t[lang].downloadSho}</span>
                                        </a>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </SwiperSlide>

                    {/* SLIDE 2: WORK EXPERIENCE */}
                    <SwiperSlide>
                        <div className="text-white pt-20 pb-36 lg:pb-28 xl:pb-32 px-5 sm:p-10 lg:p-14 flex flex-col lg:flex-row gap-6 sm:gap-10 lg:gap-14 xl:gap-16 items-stretch justify-start lg:justify-center h-full w-full scroll-container custom-scrollbar">
                            {/* Left Side: Navigation Tabs (Responsive layout: flex-row with scrollbar on mobile) */}
                            <div className="company-sidebar w-full lg:w-[380px] flex flex-col gap-4 sm:gap-6 lg:gap-8 justify-start lg:justify-center lg:h-full py-2 flex-shrink-0">
                                <div className={`flex flex-col gap-2 ${activeSlideIndex === 1 ? 'animate-fade-in-left' : 'opacity-0'}`}>
                                    <div className="flex items-center gap-2.5">
                                        <Briefcase className="text-blue-400 flex-shrink-0 w-[26px] h-[26px] sm:w-[30px] sm:h-[30px]" />
                                        <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold font-sans">
                                            {t[lang].workHistory}
                                        </h2>
                                    </div>
                                    <p className="text-xs sm:text-sm lg:text-base text-neutral-400 leading-relaxed hidden sm:block">
                                        {t[lang].workSub}
                                    </p>
                                </div>
                                
                                {/* Company Tabs (Horizontal sliding on mobile, vertical stacked on desktop) */}
                                <div className="flex flex-row lg:flex-col gap-3 overflow-x-auto lg:overflow-visible custom-scrollbar pb-2 lg:pb-0 flex-shrink-0 w-full">
                                    {/* Praisindo Tab */}
                                    <button
                                        onClick={() => setActiveCompany("praisindo")}
                                        className={`flex-shrink-0 min-w-[150px] lg:min-w-0 text-left p-4 lg:p-5 rounded-2xl lg:rounded-2.5xl border transition-all duration-300 flex items-center gap-3.5 group relative overflow-hidden active:scale-95 ${
                                            activeSlideIndex === 1 ? 'animate-fade-in-left' : 'opacity-0'
                                        } ${
                                            activeCompany === "praisindo"
                                                ? "bg-blue-600/15 border-blue-500/40 text-white shadow-lg"
                                                : "bg-white/3 border-white/5 text-neutral-400 hover:bg-white/5 hover:border-white/10 hover:text-neutral-200"
                                        }`}
                                        style={{ animationDelay: "150ms" }}
                                    >
                                        <div className="w-9 h-9 lg:w-12 lg:h-12 rounded-lg lg:rounded-xl overflow-hidden bg-white p-1 flex-shrink-0 flex items-center justify-center shadow-inner">
                                            <img src="/praisindo.png" alt="Praisindo" className="w-full h-full object-contain" />
                                        </div>
                                        <div>
                                            <div className="text-[10px] font-mono text-blue-400 font-semibold uppercase tracking-wider">{t[lang].latest}</div>
                                            <div className="font-semibold text-sm lg:text-base xl:text-lg">Praisindo Teknologi</div>
                                        </div>
                                    </button>

                                    {/* BCA Tab */}
                                    <button
                                        onClick={() => setActiveCompany("bca")}
                                        className={`flex-shrink-0 min-w-[150px] lg:min-w-0 text-left p-4 lg:p-5 rounded-2xl lg:rounded-2.5xl border transition-all duration-300 flex items-center gap-3.5 group relative overflow-hidden active:scale-95 ${
                                            activeSlideIndex === 1 ? 'animate-fade-in-left' : 'opacity-0'
                                        } ${
                                            activeCompany === "bca"
                                                ? "bg-indigo-600/15 border-indigo-500/40 text-white shadow-lg"
                                                : "bg-white/3 border-white/5 text-neutral-400 hover:bg-white/5 hover:border-white/10 hover:text-neutral-200"
                                        }`}
                                        style={{ animationDelay: "250ms" }}
                                    >
                                        <div className="w-9 h-9 lg:w-12 lg:h-12 rounded-lg lg:rounded-xl overflow-hidden bg-white p-1 flex-shrink-0 flex items-center justify-center shadow-inner">
                                            <img src="/bca.png" alt="BCA" className="w-full h-full object-contain" />
                                        </div>
                                        <div>
                                            <div className="text-[10px] font-mono text-indigo-400 font-semibold uppercase tracking-wider">{t[lang].years}</div>
                                            <div className="font-semibold text-sm lg:text-base xl:text-lg">Bank Central Asia</div>
                                        </div>
                                    </button>

                                    {/* Olagafood Tab */}
                                    <button
                                        onClick={() => setActiveCompany("olagafood")}
                                        className={`flex-shrink-0 min-w-[150px] lg:min-w-0 text-left p-4 lg:p-5 rounded-2xl lg:rounded-2.5xl border transition-all duration-300 flex items-center gap-3.5 group relative overflow-hidden active:scale-95 ${
                                            activeSlideIndex === 1 ? 'animate-fade-in-left' : 'opacity-0'
                                        } ${
                                            activeCompany === "olagafood"
                                                ? "bg-rose-600/15 border-rose-500/40 text-white shadow-lg"
                                                : "bg-white/3 border-white/5 text-neutral-400 hover:bg-white/5 hover:border-white/10 hover:text-neutral-200"
                                        }`}
                                        style={{ animationDelay: "350ms" }}
                                    >
                                        <div className="w-9 h-9 lg:w-12 lg:h-12 rounded-lg lg:rounded-xl overflow-hidden bg-white p-1 flex-shrink-0 flex items-center justify-center shadow-inner">
                                            <img src="/olagafood.jpeg" alt="Olagafood" className="w-full h-full object-contain" />
                                        </div>
                                        <div>
                                            <div className="text-[10px] font-mono text-rose-400 font-semibold uppercase tracking-wider">{t[lang].admin}</div>
                                            <div className="font-semibold text-sm lg:text-base xl:text-lg">Olagafood Industry</div>
                                        </div>
                                    </button>
                                </div>
                            </div>

                            {/* Right Side: Tab Panel Content */}
                            <div 
                                className={`flex-none lg:flex-1 glass-panel rounded-[1.8rem] lg:rounded-[2.5rem] p-5 sm:p-8 lg:p-10 border border-white/10 flex flex-col justify-between relative overflow-hidden h-auto lg:h-full ${
                                    activeSlideIndex === 1 ? 'animate-scale-up' : 'opacity-0'
                                }`}
                                style={{ animationDelay: "200ms" }}
                            >
                                {/* Background glow decoration */}
                                <div className="absolute -right-20 -top-20 w-52 h-52 bg-blue-500/10 rounded-full blur-3xl pointer-events-none" />
                                
                                {activeCompany === "praisindo" && (
                                    <div className="flex flex-col justify-between gap-4 lg:gap-8 animate-scale-up">
                                        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-white/5 pb-3">
                                            <div>
                                                <span className="bg-blue-500/20 text-blue-300 text-xs font-mono font-semibold px-3 py-1 rounded-full uppercase border border-blue-500/20">
                                                    {t[lang].role}
                                                </span>
                                                <h3 className="text-xl sm:text-2xl lg:text-3xl font-bold mt-2.5">Praisindo Teknologi</h3>
                                            </div>
                                            <div className="text-left sm:text-right font-mono text-xs sm:text-base text-neutral-400">
                                                <span>11/2024 - {lang === "en" ? "Present" : "現在"}</span>
                                                <span className="block text-[10px] sm:text-xs text-green-400 font-semibold mt-0.5">{t[lang].activeDuty}</span>
                                            </div>
                                        </div>

                                        <div className="flex-1 flex flex-col justify-around gap-3.5 lg:gap-6 py-1.5">
                                            <div>
                                                <span className="text-[10px] lg:text-xs font-mono text-neutral-500 uppercase block mb-1 tracking-wider">{t[lang].devEnv}</span>
                                                <p className="text-xs sm:text-sm lg:text-base text-neutral-300 bg-white/3 border border-white/5 rounded-xl p-3 leading-relaxed shadow-sm">
                                                    {t[lang].praisindoEnv}
                                                </p>
                                            </div>

                                            <div>
                                                <span className="text-[10px] lg:text-xs font-mono text-neutral-500 uppercase block mb-1.5 tracking-wider">{t[lang].keyResp}</span>
                                                <ul className="space-y-2 lg:space-y-3.5 text-xs sm:text-sm lg:text-base text-neutral-200">
                                                    <li className="flex items-start gap-2.5">
                                                        <CheckCircle2 size={16} className="text-blue-400 mt-0.5 flex-shrink-0" />
                                                        <span>{t[lang].praisindoResp1}</span>
                                                    </li>
                                                    <li className="flex items-start gap-2.5">
                                                        <CheckCircle2 size={16} className="text-blue-400 mt-0.5 flex-shrink-0" />
                                                        <span>{t[lang].praisindoResp2}</span>
                                                    </li>
                                                    <li className="flex items-start gap-2.5">
                                                        <Sparkles size={16} className="text-amber-400 mt-0.5 flex-shrink-0 animate-pulse" />
                                                        <span>{t[lang].praisindoResp3}</span>
                                                    </li>
                                                    <li className="flex items-start gap-2.5">
                                                        <CheckCircle2 size={16} className="text-blue-400 mt-0.5 flex-shrink-0" />
                                                        <span>{t[lang].praisindoResp4}</span>
                                                    </li>
                                                </ul>
                                            </div>
                                        </div>
                                    </div>
                                )}

                                {activeCompany === "bca" && (
                                    <div className="flex flex-col justify-between gap-4 animate-scale-up">
                                        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-white/5 pb-3">
                                            <div>
                                                <span className="bg-indigo-500/20 text-indigo-300 text-xs font-mono font-semibold px-3 py-1 rounded-full uppercase border border-indigo-500/20">
                                                    {t[lang].role}
                                                </span>
                                                <h3 className="text-xl sm:text-2xl lg:text-3xl font-bold mt-2.5">PT. Bank Central Asia, Tbk</h3>
                                            </div>
                                            <div className="text-left sm:text-right font-mono text-xs sm:text-base text-neutral-400">
                                                <span>06/2022 - 11/2024</span>
                                                <span className="block text-[10px] sm:text-xs text-neutral-500 mt-0.5">{lang === "en" ? "2 Years 5 Mos" : "2年5ヶ月"}</span>
                                            </div>
                                        </div>

                                        <div className="flex flex-col min-h-0">
                                            <span className="text-[10px] lg:text-xs font-mono text-neutral-500 uppercase block mb-1.5 tracking-wider flex-shrink-0">{t[lang].projectsHeader} ({bcaExperience.length})</span>
                                            
                                            <div className="scroll-container custom-scrollbar pr-2 space-y-3 min-h-0 max-h-[350px] sm:max-h-[450px] lg:max-h-[500px] xl:max-h-[550px]">
                                                {bcaExperience.map((item, index) => (
                                                    <div 
                                                        key={index} 
                                                        className="bg-white/3 border border-white/5 hover:border-white/10 rounded-2xl p-3.5 transition-all duration-200 hover:bg-white/5"
                                                    >
                                                        <div className="flex items-center gap-2 mb-1">
                                                            <div className="w-1.5 h-1.5 bg-indigo-400 rounded-full" />
                                                            <h4 className="text-xs sm:text-sm lg:text-base font-bold text-neutral-100">{item.title}</h4>
                                                        </div>
                                                        <p className="text-[11px] sm:text-xs lg:text-sm text-neutral-400 leading-relaxed pl-3.5">{item.desc}</p>
                                                    </div>
                                                ))}
                                            </div>
                                        </div>
                                    </div>
                                )}

                                {activeCompany === "olagafood" && (
                                    <div className="flex flex-col justify-between gap-4 lg:gap-6 animate-scale-up">
                                        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-white/5 pb-3">
                                            <div>
                                                <span className="bg-rose-500/20 text-rose-300 text-xs font-mono font-semibold px-3 py-1 rounded-full uppercase border border-rose-500/20">
                                                    {lang === "en" ? "Frontliner Admin" : "フロントライナー管理者"}
                                                    </span>
                                                <h3 className="text-xl sm:text-2xl lg:text-3xl font-bold mt-2.5">Olagafood Industry</h3>
                                            </div>
                                            <div className="text-left sm:text-right font-mono text-xs sm:text-base text-neutral-400">
                                                <span>06/2021 - 02/2022</span>
                                                <span className="block text-[10px] sm:text-xs text-neutral-500 mt-0.5">{lang === "en" ? "8 Mos" : "8ヶ月"}</span>
                                            </div>
                                        </div>

                                        <div className="flex-1 flex flex-col justify-center gap-4 lg:gap-6">
                                            <span className="text-[10px] lg:text-xs font-mono text-neutral-500 uppercase block tracking-wider">{t[lang].keyResp}</span>
                                            <ul className="space-y-3 lg:space-y-5 text-sm sm:text-base lg:text-lg text-neutral-200">
                                                <li className="flex items-center gap-3.5">
                                                    <CheckCircle2 size={20} className="text-rose-400 flex-shrink-0 animate-pulse" />
                                                    <span>{t[lang].olagafoodResp1}</span>
                                                </li>
                                                <li className="flex items-center gap-3.5">
                                                    <CheckCircle2 size={20} className="text-rose-400 flex-shrink-0 animate-pulse" />
                                                    <span>{t[lang].olagafoodResp2}</span>
                                                </li>
                                                <li className="flex items-center gap-3.5">
                                                    <CheckCircle2 size={20} className="text-rose-400 flex-shrink-0 animate-pulse" />
                                                    <span>{t[lang].olagafoodResp3}</span>
                                                </li>
                                                <li className="flex items-center gap-3.5">
                                                    <CheckCircle2 size={20} className="text-rose-400 flex-shrink-0 animate-pulse" />
                                                    <span>{t[lang].olagafoodResp4}</span>
                                                </li>
                                            </ul>
                                        </div>
                                    </div>
                                )}
                            </div>
                        </div>
                    </SwiperSlide>

                    {/* SLIDE 3: EDUCATION & CERTIFICATES */}
                    <SwiperSlide>
                        <div className="text-white pt-20 pb-36 lg:pb-28 xl:pb-32 px-5 sm:p-10 lg:p-14 xl:p-16 flex flex-col lg:flex-row gap-6 sm:gap-10 lg:gap-14 xl:gap-16 items-stretch justify-start lg:justify-center h-full w-full scroll-container custom-scrollbar">
                            
                            {/* Left Column: Education Info */}
                            <div className="education-sidebar w-full lg:w-[400px] flex flex-col gap-4 sm:gap-6 lg:gap-8 justify-start lg:justify-center lg:h-full py-2 flex-shrink-0">
                                <div className={`flex items-center gap-2.5 ${activeSlideIndex === 2 ? 'animate-fade-in-left' : 'opacity-0'}`}>
                                    <GraduationCap className="text-blue-400 flex-shrink-0 w-[26px] h-[26px] sm:w-[30px] sm:h-[30px]" />
                                    <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold font-sans">
                                        {t[lang].education}
                                    </h2>
                                </div>
                                
                                <div 
                                    className={`university-card glass-panel rounded-[1.5rem] lg:rounded-[2rem] p-6 lg:p-8 border border-white/10 shadow-lg relative overflow-hidden flex flex-col justify-between lg:flex-1 gap-4 sm:gap-6 ${
                                        activeSlideIndex === 2 ? 'animate-scale-up' : 'opacity-0'
                                    }`}
                                    style={{ animationDelay: "150ms" }}
                                >
                                    <div className="absolute -left-10 -bottom-10 w-32 h-32 bg-blue-500/5 rounded-full blur-2xl pointer-events-none" />
                                    
                                    <div className="flex justify-between items-start gap-3">
                                        <div>
                                            <h3 className="text-lg sm:text-2xl xl:text-3xl font-bold text-neutral-100">{lang === "en" ? "Mikroskil University" : "ミクロスキル大学"}</h3>
                                            <p className="text-xs text-neutral-400 font-mono mt-1">{t[lang].bachDegree}</p>
                                        </div>
                                        <span className="bg-blue-600/20 text-blue-300 text-[10px] lg:text-xs font-mono font-semibold px-2.5 py-0.5 rounded-full border border-blue-500/20 flex-shrink-0">
                                            {t[lang].isMajor}
                                        </span>
                                    </div>
                                    
                                    <div>
                                        <span className="text-[10px] lg:text-xs font-mono text-neutral-500 uppercase block mb-0.5 tracking-wider">{t[lang].majorStudy}</span>
                                        <p className="text-sm sm:text-lg xl:text-xl font-bold text-neutral-200">{t[lang].isMajorName}</p>
                                        <p className="text-[10px] lg:text-xs text-neutral-400 font-mono mt-0.5">01/2017 - 07/2021</p>
                                    </div>
                                    <div>
                                        <span className="text-[10px] lg:text-xs font-mono text-neutral-500 uppercase block mb-2 tracking-wider">{t[lang].highlights}</span>
                                        <div className="university-highlights space-y-2.5 lg:space-y-4">
                                            <div className="flex items-start gap-2.5">
                                                <Award size={18} className="text-amber-400 mt-0.5 flex-shrink-0" />
                                                <p className="text-xs sm:text-sm lg:text-base text-neutral-200 leading-relaxed">
                                                    <strong>{lang === "en" ? "GPA Scholarship:" : "GPA奨学金："}</strong> {lang === "en" ? "Awarded scholarship for maintaining the highest GPA (2017/2018)." : "最高GPAを維持したことによる奨学金の授与（2017/2018）。"}
                                                </p>
                                            </div>
                                            <div className="flex items-start gap-2.5">
                                                <Award size={18} className="text-amber-400 mt-0.5 flex-shrink-0" />
                                                <p className="text-xs sm:text-sm lg:text-base text-neutral-200 leading-relaxed">
                                                    <strong>{lang === "en" ? "Best Champion:" : "最優秀賞："}</strong> {lang === "en" ? "Web Programming Competition by Methodist University 2018." : "メソジスト大学主催ウェブプログラミングコンテスト 2018。"}
                                                </p>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            
                            {/* Right Column: Credentials */}
                            <div className="credentials-main flex-1 flex flex-col gap-4 sm:gap-6 lg:gap-8 justify-start lg:justify-center h-auto lg:h-full py-2 slide-in-right lg:overflow-hidden">
                                <div className={`flex items-center gap-2.5 ${activeSlideIndex === 2 ? 'animate-fade-in-right' : 'opacity-0'}`}>
                                    <Award className="text-indigo-400 flex-shrink-0 w-[26px] h-[26px] sm:w-[30px] sm:h-[30px]" />
                                    <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold font-sans">
                                        {t[lang].credentials}
                                    </h2>
                                </div>
                                
                                <div className="credentials-grid grid grid-cols-1 sm:grid-cols-2 lg:grid-rows-3 gap-3.5 lg:gap-5 mt-4 overflow-visible lg:overflow-y-auto custom-scrollbar lg:pr-2 lg:flex-1">
                                    {certificates.map((cert, index) => (
                                        <div 
                                            key={index} 
                                            className={`cert-card glass-panel glass-panel-hover rounded-xl lg:rounded-[1.5rem] p-4 lg:p-6 lg:h-full border border-white/5 transition-all duration-300 relative group overflow-hidden flex flex-col justify-center ${
                                                activeSlideIndex === 2 ? 'animate-fade-in-up' : 'opacity-0'
                                            }`}
                                            style={{ animationDelay: `${250 + index * 100}ms` }}
                                        >
                                            {/* Colored ambient corner glow */}
                                            <div className={`absolute -right-12 -top-12 w-24 h-24 bg-gradient-to-br ${cert.color} rounded-full blur-xl pointer-events-none group-hover:scale-125 transition-transform duration-500`} />
                                            
                                            <span className="text-[10px] lg:text-xs font-mono font-semibold text-neutral-500 uppercase tracking-wider block mb-1">
                                                {cert.date}
                                            </span>
                                            <h4 className="text-xs sm:text-sm lg:text-base lg:text-lg font-bold text-neutral-100 group-hover:text-blue-400 transition-colors mb-1 pr-8 animate-pulse-once">
                                                {cert.title}
                                            </h4>
                                            <p className="text-[10px] lg:text-xs lg:text-sm text-neutral-400 font-mono">
                                                {cert.issuer}
                                            </p>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </SwiperSlide>

                    {/* SLIDE 4: SKILLS & LANGUAGES */}
                    <SwiperSlide>
                        <div className="text-white pt-20 pb-36 lg:pb-28 xl:pb-32 px-5 sm:p-10 lg:p-14 xl:p-16 flex flex-col lg:flex-row gap-6 sm:gap-10 lg:gap-14 xl:gap-16 items-stretch justify-start lg:justify-center h-full w-full scroll-container custom-scrollbar">
                            
                            {/* Left: Technical Skills Bars */}
                            <div className="flex-1 flex flex-col gap-4 sm:gap-6 lg:gap-8 justify-start lg:justify-center h-auto lg:h-full py-2 slide-in-left">
                                <div className={`flex items-center gap-2.5 ${activeSlideIndex === 3 ? 'animate-fade-in-left' : 'opacity-0'}`}>
                                    <Code2 className="text-blue-400 flex-shrink-0 w-[26px] h-[26px] sm:w-[30px] sm:h-[30px]" />
                                    <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold font-sans">
                                        {t[lang].techExp}
                                    </h2>
                                </div>
                                
                                {/* Dynamic Skills Panel */}
                                <div 
                                    className={`glass-panel rounded-[1.5rem] lg:rounded-[2.5rem] p-5 sm:p-8 lg:p-10 border border-white/10 flex flex-col gap-3.5 lg:gap-5.5 mt-4 overflow-visible lg:overflow-y-auto custom-scrollbar max-h-none lg:max-h-[480px] xl:max-h-[580px] ${
                                        activeSlideIndex === 3 ? 'animate-scale-up' : 'opacity-0'
                                    }`}
                                    style={{ animationDelay: "150ms" }}
                                >
                                    {skills.map((skill, index) => (
                                        <div key={index} className="space-y-1">
                                            <div className="flex justify-between items-center text-xs sm:text-sm lg:text-base">
                                                <span className="font-bold text-neutral-200">{skill.name}</span>
                                                <div className="flex items-center gap-2">
                                                    <span className={`text-[9px] lg:text-xs font-mono px-2 py-0.5 rounded-full font-medium ${
                                                        skill.type === "Advanced" 
                                                            ? "bg-blue-900/40 text-blue-300 border border-blue-500/20"
                                                            : skill.type === "Intermediate"
                                                                ? "bg-indigo-900/40 text-indigo-300 border border-indigo-500/20"
                                                                : "bg-neutral-800 text-neutral-400"
                                                    }`}>
                                                        {skill.type === "Advanced" ? (lang === "en" ? "Advanced" : "上級") : (lang === "en" ? "Intermediate" : "中級")}
                                                    </span>
                                                    <span className="font-mono text-neutral-400 font-bold">{skill.level}%</span>
                                                </div>
                                            </div>
                                            
                                            {/* Thicker Skill Bar */}
                                            <div className="skill-progress-bg w-full h-2.5 lg:h-3.5 bg-white/5 rounded-full overflow-hidden border border-white/5 relative">
                                                <div 
                                                    className="h-full bg-gradient-to-r from-blue-500 via-indigo-500 to-purple-500 rounded-full transition-all duration-1000 cubic-bezier(0.16, 1, 0.3, 1)"
                                                    style={{ 
                                                        width: activeSlideIndex === 3 ? `${skill.level}%` : '0%',
                                                        transitionDelay: `${250 + index * 100}ms`
                                                    }}
                                                />
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                            
                            {/* Right: Languages & Philosophy */}
                            <div className="languages-sidebar w-full lg:w-[420px] flex flex-col gap-4 sm:gap-6 lg:gap-8 justify-start lg:justify-center h-auto lg:h-full py-2 slide-in-right flex-shrink-0">
                                <div className={`flex items-center gap-2.5 ${activeSlideIndex === 3 ? 'animate-fade-in-right' : 'opacity-0'}`}>
                                    <Globe className="text-indigo-400 flex-shrink-0" size={26} />
                                    <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold font-sans">
                                        {t[lang].languages}
                                    </h2>
                                </div>
                                
                                <div className="flex flex-col gap-4 lg:gap-6 mt-4 lg:flex-1 lg:justify-between">
                                    {/* Languages Card */}
                                    <div 
                                        className={`languages-card glass-panel rounded-[1.5rem] lg:rounded-[2rem] p-5 lg:p-7 border border-white/10 flex flex-col lg:flex-1 justify-center gap-2.5 sm:gap-3.5 ${
                                            activeSlideIndex === 3 ? 'animate-fade-in-up' : 'opacity-0'
                                        }`}
                                        style={{ animationDelay: "250ms" }}
                                    >
                                        {/* Indonesian */}
                                        <div className="flex justify-between items-center bg-white/3 border border-white/5 p-3 sm:p-4 rounded-xl">
                                            <span className="text-sm sm:text-base lg:text-lg font-bold">{lang === "en" ? "Bahasa Indonesia" : "インドネシア語"}</span>
                                            <span className="lang-badge bg-emerald-600/20 text-emerald-300 text-[10px] lg:text-xs font-mono font-semibold px-3 py-1 rounded-full uppercase border border-emerald-500/20 shadow">
                                                {lang === "en" ? "Native" : "ネイティブ"}
                                            </span>
                                        </div>
                                        {/* English */}
                                        <div className="flex justify-between items-center bg-white/3 border border-white/5 p-3 sm:p-4 rounded-xl">
                                            <span className="text-sm sm:text-base lg:text-lg font-bold">{lang === "en" ? "English" : "英語"}</span>
                                            <span className="lang-badge bg-indigo-600/20 text-indigo-300 text-[10px] lg:text-xs font-mono font-semibold px-3 py-1 rounded-full uppercase border border-indigo-500/20 shadow">
                                                {t[lang].intermediate}
                                            </span>
                                        </div>
                                        {/* Japanese */}
                                        <div className="flex justify-between items-center bg-white/3 border border-white/5 p-3 sm:p-4 rounded-xl">
                                            <span className="text-sm sm:text-base lg:text-lg font-bold">{lang === "en" ? "Japanese" : "日本語"}</span>
                                            <span className="lang-badge bg-pink-600/20 text-pink-300 text-[10px] lg:text-xs font-mono font-semibold px-3 py-1 rounded-full uppercase border border-pink-500/20 shadow">
                                                {t[lang].intermediate}
                                            </span>
                                        </div>
                                    </div>
                                    
                                    {/* Personal philosophy */}
                                    <div 
                                        className={`creed-card glass-panel rounded-[1.5rem] lg:rounded-[2rem] p-5 lg:p-6.5 border border-white/10 relative overflow-hidden shadow-lg flex flex-col justify-center lg:flex-1 ${
                                            activeSlideIndex === 3 ? 'animate-fade-in-up' : 'opacity-0'
                                        }`}
                                        style={{ animationDelay: "450ms" }}
                                    >
                                        <div className="absolute -right-8 -bottom-8 w-24 h-24 bg-purple-500/10 rounded-full blur-xl pointer-events-none" />
                                        <div className="flex items-center gap-2 mb-2 text-[10px] lg:text-xs lg:text-sm font-mono text-purple-400 font-semibold uppercase tracking-wider">
                                            <Activity size={16} />
                                            <span>{t[lang].creedTitle}</span>
                                        </div>
                                        <p className="text-xs sm:text-sm lg:text-base text-neutral-300 leading-relaxed italic font-serif">
                                            {t[lang].creedBody}
                                        </p>
                                    </div>
                                </div>
                            </div>
                            
                        </div>
                    </SwiperSlide>

                    {/* SLIDE 5: AWARDS GALLERY */}
                    <SwiperSlide>
                        <div className="text-white pt-20 pb-36 lg:pb-28 xl:pb-32 px-5 sm:p-10 lg:p-14 xl:p-16 flex flex-col items-stretch justify-start lg:justify-center h-full w-full scroll-container custom-scrollbar">
                            <div className={`flex items-center gap-2.5 mb-1.5 flex-shrink-0 ${activeSlideIndex === 4 ? 'animate-fade-in-left' : 'opacity-0'}`}>
                                <Award className="text-amber-400 animate-pulse flex-shrink-0 w-[26px] h-[26px] sm:w-[30px] sm:h-[30px]" />
                                <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold font-sans">
                                    {t[lang].awardsGallery}
                                </h2>
                            </div>
                            
                            <p 
                                className={`text-xs sm:text-sm lg:text-base text-neutral-400 mb-5 leading-relaxed max-w-3xl flex-shrink-0 ${
                                    activeSlideIndex === 4 ? 'animate-fade-in-left' : 'opacity-0'
                                }`} 
                                style={{ animationDelay: "100ms" }}
                            >
                                {t[lang].gallerySub}
                            </p>
                            
                            {/* Certificate thumbnail grid */}
                            <div className="gallery-grid grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3.5 sm:gap-5 mt-4 overflow-visible lg:overflow-y-auto custom-scrollbar lg:pr-2 py-2">
                                {galleryItems.map((item, index) => (
                                    <div 
                                        key={index}
                                        onClick={() => setSelectedImage({ src: item.src, title: item.title })}
                                        className={`gallery-item glass-panel glass-panel-hover rounded-2xl lg:rounded-3xl p-2.5 lg:p-3 border border-white/5 transition-all duration-300 relative group overflow-hidden cursor-pointer flex flex-col justify-between h-[190px] sm:h-[230px] xl:h-[280px] ${
                                            activeSlideIndex === 4 ? 'animate-fade-in-up' : 'opacity-0'
                                        }`}
                                        style={{ animationDelay: `${200 + index * 100}ms` }}
                                    >
                                        {/* Colored Ambient Corner Glow */}
                                        <div className={`absolute -right-12 -top-12 w-24 h-24 bg-gradient-to-br ${item.color} rounded-full blur-xl pointer-events-none group-hover:scale-125 transition-transform duration-500`} />
                                        
                                        {/* Certificate Thumbnail Box */}
                                        <div className="w-full h-[100px] sm:h-[130px] xl:h-[180px] rounded-xl lg:rounded-2xl overflow-hidden relative border border-white/5 bg-neutral-950 flex items-center justify-center shadow-inner">
                                            <img 
                                                src={item.src} 
                                                alt={item.title} 
                                                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                                            />
                                            {/* Eye Hover Glass Effect */}
                                            <div className="absolute inset-0 bg-neutral-950/40 opacity-0 group-hover:opacity-100 flex items-center justify-center transition-all duration-300 backdrop-blur-[2px]">
                                                <div className="bg-white/10 rounded-full p-2.5 border border-white/20 transform scale-75 group-hover:scale-100 transition-transform duration-300 shadow-lg">
                                                    <Eye size={18} className="text-white" />
                                                </div>
                                            </div>
                                        </div>
                                        
                                        {/* Certificate details */}
                                        <div className="mt-2 lg:mt-3.5 px-0.5 pb-0.5">
                                            <h4 className="text-[10px] sm:text-xs lg:text-sm font-bold text-neutral-100 group-hover:text-blue-400 transition-colors line-clamp-2 leading-snug">
                                                {item.title}
                                            </h4>
                                            <p className="text-[8px] sm:text-[10px] lg:text-xs text-neutral-500 font-mono mt-0.5 lg:mt-1">
                                                {item.issuer === "Mikroskil University" ? (lang === "en" ? "Mikroskil University" : "ミクロスキル大学") : item.issuer === "Methodist University" ? (lang === "en" ? "Methodist University" : "メソジスト大学") : item.issuer === "The Japan Foundation" ? (lang === "en" ? "The Japan Foundation" : "国際交流基金") : item.issuer}
                                            </p>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </SwiperSlide>
                </Swiper>
            </div>

            {/* iOS-STYLE FLOATING NAVIGATION DOCK */}
            <div 
                className="fixed bottom-6 left-1/2 -translate-x-1/2 z-40 bg-neutral-950/60 backdrop-blur-xl border border-white/10 px-4 py-2.5 rounded-full flex gap-3.5 sm:gap-6 shadow-2xl items-center animate-fade-in-up"
                style={{ animationDelay: "300ms" }}
            >
                {[
                    { icon: User, label: lang === "en" ? "About" : "自己紹介", index: 0, color: "text-blue-400" },
                    { icon: Briefcase, label: lang === "en" ? "Experience" : "経歴", index: 1, color: "text-indigo-400" },
                    { icon: GraduationCap, label: lang === "en" ? "Education" : "学歴", index: 2, color: "text-purple-400" },
                    { icon: Code2, label: lang === "en" ? "Skills" : "スキル", index: 3, color: "text-teal-400" },
                    { icon: Award, label: lang === "en" ? "Awards" : "受賞歴", index: 4, color: "text-amber-400" }
                ].map((item) => {
                    const Icon = item.icon;
                    const isActive = activeSlideIndex === item.index;
                    return (
                        <button
                            key={item.index}
                            onClick={() => swiper?.slideTo(item.index)}
                            className={`flex flex-col items-center gap-1 px-3 py-1.5 rounded-full transition-all duration-300 active:scale-95 group relative ${
                                isActive 
                                    ? "bg-white/10 text-white scale-110 shadow-lg border border-white/5" 
                                    : "text-neutral-500 hover:text-neutral-200"
                            }`}
                        >
                            <Icon className={`w-5 h-5 sm:w-[23px] sm:h-[23px] ${isActive ? item.color : "group-hover:text-neutral-300"} transition-colors`} />
                            <span className={`text-[9px] sm:text-[11px] font-medium tracking-wide font-sans hidden sm:block ${isActive ? "opacity-100 font-bold" : "opacity-60 group-hover:opacity-100"}`}>
                                {item.label}
                            </span>
                            {/* Glowing Active Underline Indicator */}
                            {isActive && (
                                <span className={`absolute -bottom-1 left-1/2 -translate-x-1/2 w-1.5 h-1.5 rounded-full bg-gradient-to-r from-blue-400 to-indigo-500 animate-pulse`} />
                            )}
                        </button>
                    );
                })}
            </div>

            {/* FULLSCREEN IMAGE LIGHTBOX MODAL */}
            {selectedImage && (
                <div 
                    className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 backdrop-blur-xl transition-all duration-300 animate-scale-up"
                    onClick={() => setSelectedImage(null)}
                >
                    {/* Floating Premium Close Button */}
                    <button 
                        className="absolute top-4 lg:top-6 right-4 lg:right-6 text-neutral-400 hover:text-white bg-white/5 hover:bg-white/15 p-3 lg:p-4 rounded-full border border-white/10 transition-colors shadow-2xl active:scale-95 group"
                        onClick={() => setSelectedImage(null)}
                        aria-label="Close Preview"
                    >
                        <X size={22} className="group-hover:scale-105 transition-transform" />
                    </button>
                    
                    <div 
                        className="max-w-[90%] max-h-[85vh] flex flex-col items-center gap-4 animate-scale-up"
                        onClick={(e) => e.stopPropagation()} // Prevent clicking image background from closing
                    >
                        <div className="relative rounded-[1.5rem] lg:rounded-[2rem] overflow-hidden border border-white/15 shadow-2xl bg-neutral-900/40 p-2.5 max-w-full max-h-[75vh] flex items-center justify-center glass-panel">
                            <img 
                                src={selectedImage.src} 
                                alt={selectedImage.title} 
                                className="max-w-full max-h-[71vh] object-contain rounded-xl lg:rounded-2xl shadow-lg border border-white/5"
                            />
                        </div>
                        <h3 className="text-sm lg:text-2xl font-extrabold text-white tracking-wide font-sans text-center px-4 bg-black/40 px-6 py-2 rounded-full border border-white/5 backdrop-blur shadow-md">
                            {selectedImage.title}
                        </h3>
                    </div>
                </div>
            )}
        </section>
    );
}
