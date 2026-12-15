
const pages = {
    geography: {
        image: "https://images.unsplash.com/photo-1470770841072-f978cf4d019e?w=1400",
        hy: {
            title: "Աշխարհագրական դիրք",
            subtitle: "Էջմիածնի բնական պայմանները",
            heading: "Էջմիածնի աշխարհագրությունը",
            text: "Վաղարշապատը գտնվում է Հայաստանի Արմավիրի մարզում՝ Արարատյան դաշտի արևմտյան հատվածում։ Քաղաքը ծովի մակարդակից մոտ 850 մետր բարձրության վրա է։ Տարածքը հիմնականում հարթավայրային է։ Կլիման չոր ցամաքային է՝ շոգ ամառներով և համեմատաբար ցուրտ ձմեռներով։ Տարածաշրջանի բնական պայմանները նպաստում են բնակավայրերի, այգիների և գյուղատնտեսության զարգացմանը։",
            extraTitle: "Բնական առանձնահատկություններ",
            extra: "Քաղաքի աշխարհագրական դիրքը կարևոր է տրանսպորտային կապերի, գյուղատնտեսության և բնակչության կենսագործունեության համար։",
            facts: [["Մարզ", "Արմավիր"], ["Տարածք", "Արարատյան դաշտ"], ["Բարձրություն", "Մոտ 850 մ"], ["Կլիմա", "Չոր ցամաքային"]]
        },
        en: {
            title: "Geographical Location",
            subtitle: "Natural conditions of Etchmiadzin",
            heading: "Geography of Etchmiadzin",
            text: "Vagharshapat is located in Armavir Province, in the western part of the Ararat Plain. The city is approximately 850 meters above sea level. The terrain is mostly flat. The climate is dry continental, with hot summers and relatively cold winters.",
            extraTitle: "Natural Features",
            extra: "The geographical location is important for transportation, agriculture and everyday life.",
            facts: [["Province", "Armavir"], ["Area", "Ararat Plain"], ["Elevation", "About 850 m"], ["Climate", "Dry continental"]]
        },
        ru: {
            title: "Географическое положение",
            subtitle: "Природные условия Эчмиадзина",
            heading: "География Эчмиадзина",
            text: "Вагаршапат расположен в Армавирской области, в западной части Араратской равнины. Город находится примерно на высоте 850 метров над уровнем моря. Рельеф преимущественно равнинный. Климат сухой континентальный, с жарким летом и относительно холодной зимой.",
            extraTitle: "Природные особенности",
            extra: "Географическое положение имеет большое значение для транспорта, сельского хозяйства и повседневной жизни.",
            facts: [["Область", "Армавир"], ["Территория", "Араратская равнина"], ["Высота", "Около 850 м"], ["Климат", "Сухой континентальный"]]
        }
    },

    population: {
        image: "https://images.unsplash.com/photo-1529156069898-49953e39b3ac?w=1400",
        hy: {
            title: "Բնակչություն",
            subtitle: "Մարդիկ, համայնքը և քաղաքային կյանքը",
            heading: "Էջմիածնի բնակչությունը",
            text: "Էջմիածինը Արմավիրի մարզի կարևոր քաղաքային բնակավայրերից է։ Քաղաքի բնակչությունը ձևավորվել է պատմական զարգացման, բնական աճի և բնակչության տեղաշարժերի արդյունքում։ Բնակիչները զբաղված են կրթության, առևտրի, սպասարկման, արտադրության և այլ ոլորտներում։",
            extraTitle: "Համայնքային կյանք",
            extra: "Քաղաքում գործում են կրթական, առողջապահական, մշակութային և մարզական հաստատություններ։ Դրանք կարևոր դեր ունեն բնակչության առօրյա կյանքում։",
            facts: [["Բնակավայր", "Քաղաք"], ["Մարզ", "Արմավիր"], ["Հիմնական ոլորտներ", "Կրթություն, առևտուր"], ["Հաստատություններ", "Դպրոցներ և բուժհաստատություններ"]]
        },
        en: {
            title: "Population",
            subtitle: "People, community and urban life",
            heading: "Population of Etchmiadzin",
            text: "Etchmiadzin is an important urban settlement in Armavir Province. Its population has developed through historical changes, natural growth and migration. Residents work in education, trade, services, manufacturing and other sectors.",
            extraTitle: "Community Life",
            extra: "The city has educational, healthcare, cultural and sports institutions that play an important role in everyday life.",
            facts: [["Settlement", "City"], ["Province", "Armavir"], ["Main sectors", "Education, trade"], ["Institutions", "Schools and clinics"]]
        },
        ru: {
            title: "Население",
            subtitle: "Люди, община и городская жизнь",
            heading: "Население Эчмиадзина",
            text: "Эчмиадзин является важным городским населённым пунктом Армавирской области. Население города формировалось в результате исторического развития, естественного прироста и миграции. Жители работают в сфере образования, торговли, услуг и производства.",
            extraTitle: "Жизнь общины",
            extra: "В городе действуют образовательные, медицинские, культурные и спортивные учреждения.",
            facts: [["Населённый пункт", "Город"], ["Область", "Армавир"], ["Основные сферы", "Образование, торговля"], ["Учреждения", "Школы и медицинские центры"]]
        }
    },

    flora: {
        image: "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=1400",
        hy: {
            title: "Բուսական աշխարհ",
            subtitle: "Բույսերն ու կանաչ տարածքները",
            heading: "Էջմիածնի բուսական աշխարհը",
            text: "Էջմիածնի և շրջակայքի բուսական աշխարհը բնորոշ է Արարատյան դաշտի կլիմային։ Տարածքում տարածված են պտղատու ծառեր՝ ծիրանենի, դեղձենի, խնձորենի, ինչպես նաև խաղողի վազեր և բանջարաբույսեր։ Քաղաքի կանաչապատ հատվածներում հանդիպում են տարբեր ծառատեսակներ ու դեկորատիվ բույսեր։",
            extraTitle: "Կանաչ տարածքների նշանակությունը",
            extra: "Ծառերն ու բույսերը նպաստում են օդի մաքրմանը, ստվերի ստեղծմանը, հողի պահպանությանը և քաղաքի գեղեցկացմանը։",
            facts: [["Պտղատու ծառեր", "Ծիրան, դեղձ, խնձոր"], ["Այգիներ", "Խաղողի և պտղատու"], ["Բանջարեղեն", "Տարբեր մշակաբույսեր"], ["Նշանակություն", "Բնապահպանություն"]]
        },
        en: {
            title: "Flora",
            subtitle: "Plants and green spaces",
            heading: "Plant Life of Etchmiadzin",
            text: "The vegetation of Etchmiadzin and its surroundings is typical of the Ararat Plain. Fruit trees such as apricot, peach and apple trees are cultivated, along with grapevines and vegetables. Various trees and ornamental plants grow in urban green spaces.",
            extraTitle: "Importance of Green Spaces",
            extra: "Trees and plants help clean the air, provide shade, protect the soil and improve the appearance of the city.",
            facts: [["Fruit trees", "Apricot, peach, apple"], ["Orchards", "Grapevines and fruit trees"], ["Vegetables", "Various crops"], ["Importance", "Environmental protection"]]
        },
        ru: {
            title: "Растительный мир",
            subtitle: "Растения и зелёные зоны",
            heading: "Растительный мир Эчмиадзина",
            text: "Растительность Эчмиадзина и его окрестностей характерна для климата Араратской равнины. Здесь выращивают абрикосы, персики, яблоки, виноград и овощные культуры. В городских зелёных зонах растут различные деревья и декоративные растения.",
            extraTitle: "Значение зелёных зон",
            extra: "Деревья и растения очищают воздух, создают тень, защищают почву и украшают город.",
            facts: [["Плодовые деревья", "Абрикос, персик, яблоко"], ["Сады", "Виноградные и фруктовые"], ["Овощи", "Различные культуры"], ["Значение", "Защита природы"]]
        }
    },

    fauna: {
        image: "https://images.unsplash.com/photo-1474511320723-9a56873867b5?w=1400",
        hy: {
            title: "Կենդանական աշխարհ",
            subtitle: "Կենդանիներն ու թռչունները",
            heading: "Տարածաշրջանի կենդանական աշխարհը",
            text: "Էջմիածնի և հարակից տարածքների կենդանական աշխարհը ներառում է քաղաքային, դաշտային և գյուղատնտեսական միջավայրին հարմարված տեսակներ։ Տարածաշրջանում կարելի է հանդիպել տարբեր թռչունների, այդ թվում՝ ճնճղուկների, աղավնիների, ծիծեռնակների և արագիլների։",
            extraTitle: "Կենսաբազմազանության պահպանում",
            extra: "Բնական միջավայրերի պահպանումը կարևոր է կենդանիների և թռչունների բազմազանության պահպանման համար։",
            facts: [["Թռչուններ", "Արագիլ, ծիծեռնակ"], ["Միջավայր", "Քաղաքային և դաշտային"], ["Կենդանիներ", "Մանր կաթնասուններ"], ["Պահպանություն", "Կենսաբազմազանություն"]]
        },
        en: {
            title: "Fauna",
            subtitle: "Animals and birds",
            heading: "Wildlife of the Region",
            text: "The wildlife of Etchmiadzin and surrounding areas includes species adapted to urban, open-field and agricultural environments. Birds found in the region include sparrows, pigeons, swallows and storks.",
            extraTitle: "Biodiversity Conservation",
            extra: "Protecting natural habitats is important for preserving the diversity of animals and birds.",
            facts: [["Birds", "Storks, swallows"], ["Environment", "Urban and fields"], ["Animals", "Small mammals"], ["Protection", "Biodiversity"]]
        },
        ru: {
            title: "Животный мир",
            subtitle: "Животные и птицы",
            heading: "Животный мир региона",
            text: "Животный мир Эчмиадзина и его окрестностей включает виды, приспособленные к городской, полевой и сельскохозяйственной среде. Среди птиц региона встречаются воробьи, голуби, ласточки и аисты.",
            extraTitle: "Сохранение биоразнообразия",
            extra: "Сохранение природных мест обитания важно для защиты разнообразия животных и птиц.",
            facts: [["Птицы", "Аисты, ласточки"], ["Среда", "Городская и полевая"], ["Животные", "Мелкие млекопитающие"], ["Охрана", "Биоразнообразие"]]
        }
    },

    livestock: {
        image: "https://images.unsplash.com/photo-1524024973431-2ad916746881?w=1400",
        hy: {
            title: "Անասնապահություն",
            subtitle: "Գյուղատնտեսական կենդանիների խնամք",
            heading: "Անասնապահությունը տարածաշրջանում",
            text: "Անասնապահությունը Արմավիրի մարզի գյուղատնտեսության կարևոր ուղղություններից է։ Տարածաշրջանի գյուղական բնակավայրերում զբաղվում են խոշոր և մանր եղջերավոր անասունների, ինչպես նաև թռչունների բուծմամբ և խնամքով։ Ստացվող արտադրանքներից են կաթը, միսը և ձուն։",
            extraTitle: "Տնտեսական նշանակություն",
            extra: "Անասնապահությունը նպաստում է գյուղական բնակչության զբաղվածությանը և սննդամթերքի արտադրությանը։",
            facts: [["Անասուններ", "Կովեր, ոչխարներ"], ["Թռչուններ", "Հավեր և այլ թռչուններ"], ["Արտադրանք", "Կաթ, միս, ձու"], ["Նշանակություն", "Գյուղատնտեսություն"]]
        },
        en: {
            title: "Animal Husbandry",
            subtitle: "Care of farm animals",
            heading: "Animal Husbandry in the Region",
            text: "Animal husbandry is an important branch of agriculture in Armavir Province. Rural settlements raise and care for cattle, sheep, goats and poultry. Products include milk, meat and eggs.",
            extraTitle: "Economic Importance",
            extra: "Animal husbandry supports rural employment and food production.",
            facts: [["Livestock", "Cattle, sheep"], ["Poultry", "Chickens and others"], ["Products", "Milk, meat, eggs"], ["Importance", "Agriculture"]]
        },
        ru: {
            title: "Животноводство",
            subtitle: "Уход за сельскохозяйственными животными",
            heading: "Животноводство региона",
            text: "Животноводство является важной отраслью сельского хозяйства Армавирской области. В сельских населённых пунктах разводят крупный и мелкий рогатый скот, а также птицу. Основная продукция — молоко, мясо и яйца.",
            extraTitle: "Экономическое значение",
            extra: "Животноводство способствует занятости сельского населения и производству продуктов питания.",
            facts: [["Скот", "Коровы, овцы"], ["Птица", "Куры и другие"], ["Продукция", "Молоко, мясо, яйца"], ["Значение", "Сельское хозяйство"]]
        }
    },

    agriculture: {
        image: "https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=1400",
        hy: {
            title: "Գյուղատնտեսություն",
            subtitle: "Արարատյան դաշտի բերքատու հողերը",
            heading: "Գյուղատնտեսությունը Էջմիածնի շրջակայքում",
            text: "Արարատյան դաշտի բերրի հողերը և ոռոգման հնարավորությունները նպաստում են գյուղատնտեսության զարգացմանը։ Տարածաշրջանում մշակում են խաղող, ծիրան, դեղձ, խնձոր, բանջարեղեն և հացահատիկային մշակաբույսեր։",
            extraTitle: "Գյուղատնտեսության դերը",
            extra: "Գյուղատնտեսությունը կարևոր նշանակություն ունի տեղական տնտեսության, սննդամթերքի արտադրության և բնակչության զբաղվածության համար։",
            facts: [["Մշակաբույսեր", "Խաղող, ծիրան"], ["Հողեր", "Բերրի հողեր"], ["Արտադրանք", "Մրգեր և բանջարեղեն"], ["Պայմաններ", "Ոռոգում"]]
        },
        en: {
            title: "Agriculture",
            subtitle: "The fertile lands of the Ararat Plain",
            heading: "Agriculture Around Etchmiadzin",
            text: "The fertile soils of the Ararat Plain and irrigation opportunities support agriculture. Grapes, apricots, peaches, apples, vegetables and grain crops are cultivated in the region.",
            extraTitle: "The Role of Agriculture",
            extra: "Agriculture is important for the local economy, food production and employment.",
            facts: [["Crops", "Grapes, apricots"], ["Soils", "Fertile soils"], ["Products", "Fruit and vegetables"], ["Conditions", "Irrigation"]]
        },
        ru: {
            title: "Сельское хозяйство",
            subtitle: "Плодородные земли Араратской равнины",
            heading: "Сельское хозяйство вокруг Эчмиадзина",
            text: "Плодородные почвы Араратской равнины и возможности орошения способствуют развитию сельского хозяйства. В регионе выращивают виноград, абрикосы, персики, яблоки, овощи и зерновые культуры.",
            extraTitle: "Роль сельского хозяйства",
            extra: "Сельское хозяйство важно для местной экономики, производства продуктов питания и занятости.",
            facts: [["Культуры", "Виноград, абрикосы"], ["Почвы", "Плодородные"], ["Продукция", "Фрукты и овощи"], ["Условия", "Орошение"]]
        }
    },

    culture: {
        image: "https://commons.wikimedia.org/wiki/Special:FilePath/Vagharshapat%20-%20Etchmiadzin%20Cathedral.jpg",
        hy: {
            title: "Մշակույթ և պատմություն",
            subtitle: "Հայ ժողովրդի հոգևոր և մշակութային ժառանգությունը",
            heading: "Էջմիածնի պատմամշակութային ժառանգությունը",
            text: "Էջմիածինը հայ ժողովրդի հոգևոր կյանքի և պատմության կարևոր կենտրոններից է։ Այստեղ է գտնվում Մայր Աթոռ Սուրբ Էջմիածինը։ Քաղաքի պատմական հուշարձաններից են նաև Սուրբ Հռիփսիմե և Սուրբ Գայանե եկեղեցիները։ Էջմիածինը հայտնի է իր թանգարաններով, մշակութային հաստատություններով և ազգային ավանդույթներով։",
            extraTitle: "Համաշխարհային նշանակություն",
            extra: "Էջմիածնի մայր տաճարը և հարակից եկեղեցիները ներառված են ՅՈՒՆԵՍԿՕ-ի համաշխարհային ժառանգության ցանկում։",
            facts: [["Կենտրոն", "Մայր Աթոռ Սուրբ Էջմիածին"], ["Հուշարձաններ", "Հռիփսիմե և Գայանե"], ["Ժառանգություն", "ՅՈՒՆԵՍԿՕ"], ["Մշակույթ", "Հայկական ավանդույթներ"]]
        },
        en: {
            title: "Culture and History",
            subtitle: "Armenian spiritual and cultural heritage",
            heading: "Historical and Cultural Heritage of Etchmiadzin",
            text: "Etchmiadzin is one of the most important centers of Armenian spiritual life and history. It is home to the Mother See of Holy Etchmiadzin. Other historic landmarks include the churches of Saint Hripsime and Saint Gayane. The city is known for its museums, cultural institutions and national traditions.",
            extraTitle: "World Heritage Significance",
            extra: "The cathedral and nearby churches are included in the UNESCO World Heritage List.",
            facts: [["Center", "Mother See of Holy Etchmiadzin"], ["Monuments", "Saint Hripsime and Gayane"], ["Heritage", "UNESCO"], ["Culture", "Armenian traditions"]]
        },
        ru: {
            title: "Культура и история",
            subtitle: "Духовное и культурное наследие армянского народа",
            heading: "Историко-культурное наследие Эчмиадзина",
            text: "Эчмиадзин является одним из важнейших центров духовной жизни и истории армянского народа. Здесь находится Первопрестольный Святой Эчмиадзин. Среди исторических памятников — церкви Святой Рипсиме и Святой Гаяне. Город известен музеями, культурными учреждениями и национальными традициями.",
            extraTitle: "Мировое наследие",
            extra: "Кафедральный собор Эчмиадзина и близлежащие церкви включены в список Всемирного наследия ЮНЕСКО.",
            facts: [["Центр", "Первопрестольный Эчмиадзин"], ["Памятники", "Рипсиме и Гаяне"], ["Наследие", "ЮНЕСКО"], ["Культура", "Армянские традиции"]]
        }
    }
};

const labels = {
    hy: {
        home: "Գլխավոր",
        about: "Քաղաքի մասին",
        fields: "Ոլորտներ",
        authors: "Հեղինակներ",
        sidebar: "Բացահայտիր նաև",
        back: "← Վերադառնալ գլխավոր էջ",
        bottom: "← Վերադառնալ ոլորտներին",
        eyebrow: "ԷՋՄԻԱԾԻՆ",
        extra: "Կարևոր տեղեկություններ"
    },
    en: {
        home: "Home",
        about: "About",
        fields: "Fields",
        authors: "Authors",
        sidebar: "Explore also",
        back: "← Back to homepage",
        bottom: "← Back to fields",
        eyebrow: "ETCHMIADZIN",
        extra: "Important Information"
    },
    ru: {
        home: "Главная",
        about: "О городе",
        fields: "Разделы",
        authors: "Авторы",
        sidebar: "Другие разделы",
        back: "← На главную",
        bottom: "← Вернуться к разделам",
        eyebrow: "ЭЧМИАДЗИН",
        extra: "Важная информация"
    }
};

const languageButton = document.getElementById("languageButton");
const languageMenu = document.getElementById("languageMenu");

const flags = {
    hy: "🇦🇲 HY ▾",
    en: "🇬🇧 EN ▾",
    ru: "🇷🇺 RU ▾"
};

const params = new URLSearchParams(window.location.search);
const fieldId = params.get("field");
const page = pages[fieldId] || pages.geography;

let currentLang = localStorage.getItem("selectedLanguage") || "hy";

function renderPage(lang) {
    const data = page[lang];
    const text = labels[lang];

    document.documentElement.lang = lang;
    document.title = data.title + " | Էջմիածին";

    document.getElementById("pageTitle").textContent = data.title;
    document.getElementById("pageSubtitle").textContent = data.subtitle;
    document.getElementById("contentTitle").textContent = data.heading;
    document.getElementById("contentText").textContent = data.text;
    document.getElementById("extraTitle").textContent = data.extraTitle;
    document.getElementById("extraText").textContent = data.extra;

    document.getElementById("fieldImage").src = page.image;
    document.getElementById("fieldImage").alt = data.title;

    document.querySelector(".field-hero").style.backgroundImage =
        `url("${page.image}")`;

    document.querySelector(".back-button").textContent = text.back;
    document.querySelector(".field-bottom a").textContent = text.bottom;
    document.querySelectorAll(".eyebrow").forEach(el => {
        el.textContent = text.eyebrow;
    });

    document.querySelector(".field-sidebar h3").textContent = text.sidebar;

    const nav = document.querySelectorAll(".navigation a");
    nav[0].textContent = text.home;
    nav[1].textContent = text.about;
    nav[2].textContent = text.fields;
    nav[3].textContent = text.authors;

    const sidebarLinks = document.querySelectorAll(".field-sidebar a");
    const keys = ["geography", "population", "flora", "fauna", "livestock", "agriculture", "culture"];

    keys.forEach((key, i) => {
        sidebarLinks[i].textContent = pages[key][lang].title;
    });

    document.getElementById("highlights").innerHTML =
        data.facts.map(item => `
            <div class="highlight">
                <strong>${item[0]}</strong>
                <span>${item[1]}</span>
            </div>
        `).join("");

    languageButton.textContent = flags[lang];
    localStorage.setItem("selectedLanguage", lang);
}

languageButton.addEventListener("click", () => {
    languageMenu.classList.toggle("show");
});

document.querySelectorAll("[data-lang]").forEach(button => {
    button.addEventListener("click", () => {
        currentLang = button.dataset.lang;
        renderPage(currentLang);
        languageMenu.classList.remove("show");
    });
});

document.addEventListener("click", event => {
    if (!event.target.closest(".language-box")) {
        languageMenu.classList.remove("show");
    }
});

renderPage(currentLang);
