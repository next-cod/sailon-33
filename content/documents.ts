import type { LocalizedDocument } from "@/components/LocalizedLegalPage";
import { legalDetails, legalRegistrationLine } from "@/config/legal-details";
import { metrikaId } from "@/config/metrika";

const operator = `${legalDetails.fullName}, ${legalRegistrationLine}`;
const revision = "17 декабря 2026 г.";
const dataRevision = "18 декабря 2026 г.";

const analyticsRu = {
  id: "analytics",
  title: "Яндекс Метрика",
  paragraphs: [
    "Только с отдельного разрешения посетителя оператор подключает сервис ООО «ЯНДЕКС», чтобы оценивать посещаемость сайта и использование его функций. Сервис получает IP-адрес, характеристики браузера и устройства, идентификаторы cookie, время посещения, адреса страниц и события, например нажатие кнопки регистрации. Вебвизор отключён. В события не включаются контакты, сообщения, файлы и значения калькулятора.",
    "Отказ не ограничивает доступ к сайту и чату. Выбор и время его подтверждения хранятся в localStorage. При следующем визите через 180 дней сайт снова запросит разрешение. В начале страницы «Политика использования файлов cookie» можно изменить выбор и остановить дальнейший сбор данных.",
    "Счётчик может сохранять в браузере идентификатор посетителя (_ym_uid) и дату первого визита (_ym_d) на срок до года. Отключение счётчика не удаляет ранее собранные сведения. Удалить cookie можно в браузере, а по вопросам доступа и удаления данных обратиться к оператору.",
  ],
};

const analyticsEn = {
  id: "analytics",
  title: "Yandex Metrica",
  paragraphs: [
    "Only with separate permission, the operator uses Yandex LLC’s Metrica to measure traffic and interactions. It receives IP, browser and device data, cookies, timestamps, page addresses and events such as registration clicks. Session replay is disabled. Goals exclude chat contents, attachments, contact details and calculator inputs.",
    "Declining has no effect on access to the site or chat. The choice and timestamp are stored in localStorage and checked for 180 days. Change your choice on the Cookie policy page. Disabling analytics stops future collection. The _ym_uid and _ym_d cookies may persist for a year. Clear cookies in your browser and contact the operator about data deletion.",
  ],
};

export const documents = {
  offer: {
    revision,
    ru: {
      title: "Публичная оферта",
      intro: "Условия предоставления доступа к сервису Сэйлон, бесплатного тестирования и дальнейшего использования платных тарифов.",
      sections: [
        {
          title: "Общие положения и акцепт",
          paragraphs: [
            `${operator}, далее — «Исполнитель», предлагает заключить договор на изложенных ниже условиях. Оферта адресована физическим лицам, индивидуальным предпринимателям и организациям, использующим Сэйлон для работы с обращениями клиентов.`,
            "Акцептом оферты считается регистрация в сервисе, начало бесплатного теста либо оплата согласованного тарифа. Нажатие кнопки на сайте без последующего подтверждения регистрации или заказа не создаёт обязанности оплатить услугу.",
          ],
        },
        {
          title: "Сервис и бесплатный тест",
          paragraphs: [
            "Сэйлон предоставляет программные функции AI-продавца для обработки входящих обращений, настройки знаний, правил, сценариев и каналов связи. Конкретный состав функций определяется выбранным тарифом и интерфейсом сервиса.",
            "Если в интерфейсе доступен бесплатный тест, его продолжительность, объём кредитов и ограничения указываются до начала тестирования. На дату этой редакции сайт сообщает о 14 днях тестирования и 10 000 бесплатных кредитов. Бесплатный тест не продлевается в платный тариф автоматически, если пользователь отдельно не подтвердил иные условия.",
          ],
        },
        {
          title: "Цена и порядок расчётов",
          paragraphs: [
            `Актуальные ориентиры стоимости размещены в разделе тарифов. Окончательные состав услуги, расчётный период и цена подтверждаются до оплаты. Все цены указаны в рублях, ${legalDetails.taxNotice.toLowerCase()}.`,
            `На дату этой редакции сайт не принимает оплату и не сохраняет платёжные данные. Для подключения платного тарифа пользователь связывается с Исполнителем по адресу ${legalDetails.email}; способ оплаты и документы направляются отдельно. Автоматические и периодические списания не производятся.`,
            "Доступ к платному тарифу активируется после подтверждения оплаты согласованным способом. Документы, подтверждающие расчёт, предоставляются в порядке, установленном законодательством.",
          ],
        },
        {
          title: "Права и обязанности сторон",
          paragraphs: [
            "Исполнитель предоставляет доступ к оплаченным функциям, обеспечивает разумные меры защиты и устраняет подтверждённые технические неисправности. Пользователь предоставляет достоверные данные, сохраняет доступ к своей учётной записи и использует сервис законно.",
            "Пользователь самостоятельно отвечает за материалы, инструкции, базы знаний и персональные данные, которые загружает в сервис, а также за законность сообщений своим клиентам. Запрещены мошенничество, спам, нарушение прав третьих лиц, попытки обойти ограничения и вмешательство в работу сервиса.",
          ],
        },
        {
          title: "Отказ, возврат и приостановление",
          paragraphs: [
            `Запрос на прекращение платного доступа, отключение будущих списаний или возврат направляется на ${legalDetails.email}. Обращение должно позволять идентифицировать заказ и плательщика.`,
            "Если к отношениям применяется законодательство о защите прав потребителей, потребитель вправе отказаться от услуги в любое время с оплатой фактических расходов Исполнителя по этому договору. В остальных случаях действуют положения закона и условия конкретного заказа.",
            "Исполнитель вправе временно ограничить доступ при нарушении оферты, угрозе безопасности или необходимости технических работ, уведомив пользователя доступным способом.",
          ],
        },
        {
          title: "Ответственность и заключительные положения",
          paragraphs: [
            "Сэйлон является программным инструментом и не гарантирует определённое количество продаж, заявок или иной коммерческий результат. Исполнитель отвечает за нарушение обязательств в пределах, установленных применимым законодательством.",
            `Претензии направляются на ${legalDetails.email} или по почтовому адресу ${legalDetails.postalAddress}. К отношениям сторон применяется законодательство Российской Федерации. Новая редакция оферты действует с момента публикации и не изменяет уже оплаченный период задним числом, если иное не предусмотрено законом.`,
          ],
        },
      ],
    },
    en: {
      title: "Public offer",
      intro: "Terms for access to Saleon, the free trial, and subsequent use of paid plans.",
      sections: [
        { title: "General terms and acceptance", paragraphs: [`${operator} (the “Provider”) offers access to Saleon on these terms.`, "The agreement is accepted when the user registers, starts a free trial, or pays for an agreed plan. Clicking a website button alone does not create a payment obligation."] },
        { title: "Service and free trial", paragraphs: ["Saleon provides AI sales-assistant functions for inbound requests, business knowledge, rules, scenarios, and communication channels.", "The interface states the current trial duration and limits. At this revision, the website describes a 14-day trial with 10,000 credits. It does not convert into a paid plan automatically unless the user separately agrees otherwise."] },
        { title: "Price and settlement", paragraphs: [`Plan prices are shown in rubles and ${legalDetails.taxNotice.toLowerCase()}. The final scope, billing period, and price are confirmed before payment.`, `The website does not currently accept payments or store payment details. The user contacts the Provider at ${legalDetails.email} to receive the agreed payment method and documents. There are no automatic or recurring charges.`] },
        { title: "Rights and responsibilities", paragraphs: ["The Provider supplies paid access and takes reasonable security measures. The user supplies accurate details, protects account access, and uses the service lawfully.", "The user is responsible for uploaded materials, instructions, knowledge bases, and the lawful processing of customer data."] },
        { title: "Cancellation and refunds", paragraphs: [`Cancellation, future-charge, and refund requests may be sent to ${legalDetails.email}. Where consumer protection law applies, the consumer may cancel at any time subject to actual expenses incurred under the contract. Other refunds follow applicable law and the individual order.`] },
        { title: "Liability and final terms", paragraphs: ["Saleon is a software tool and does not guarantee a specific sales or revenue result.", `Russian law applies. Claims may be sent to ${legalDetails.email} or ${legalDetails.postalAddress}. The Russian text prevails if translations differ.`] },
      ],
    },
  },
  terms: {
    ru: {
      title: "Пользовательское соглашение",
      intro: "Правила использования сайта, учётной записи и функций сервиса Сэйлон.",
      sections: [
        { title: "Статус соглашения", paragraphs: [`Соглашение регулирует использование сайта и сервиса Сэйлон, предоставляемого ${operator}. Используя доступные функции, пользователь подтверждает, что ознакомился с соглашением и обязуется соблюдать его.`] },
        { title: "Учётная запись", paragraphs: ["Пользователь указывает достоверные контактные данные, не передаёт доступ посторонним и незамедлительно сообщает о подозрении на компрометацию учётной записи. Действия, выполненные после корректной авторизации, считаются действиями пользователя, пока не доказано иное."] },
        { title: "Допустимое использование", paragraphs: ["Сервис можно использовать для законной автоматизации общения с клиентами. Нельзя распространять запрещённую информацию, спам, вредоносный код, нарушать права третьих лиц, выдавать ответы AI за обязательные юридические или финансовые гарантии либо пытаться получить несанкционированный доступ к системе."] },
        { title: "Материалы пользователя", paragraphs: ["Пользователь сохраняет права на загруженные материалы и предоставляет Исполнителю право обрабатывать их только в объёме, необходимом для работы сервиса. Пользователь подтверждает наличие законных оснований для загрузки таких материалов и содержащихся в них данных."] },
        { title: "Интеллектуальные права", paragraphs: ["Исключительные права на программный код, интерфейс, дизайн, товарные обозначения и иные элементы Сэйлона принадлежат их правообладателям. Оплата тарифа предоставляет ограниченное право использования функций сервиса и не передаёт исключительные права."] },
        { title: "Изменение и прекращение доступа", paragraphs: ["Исполнитель может обновлять функции и документы, сохраняя оплаченный объём услуг либо предлагая соразмерную замену. Доступ может быть ограничен при нарушении соглашения, угрозе безопасности или технических работах. Вопросы принимаются по адресу поддержки, указанному внизу страницы."] },
      ],
    },
    en: {
      title: "Terms of use",
      intro: "Rules for using the Saleon website, account, and service features.",
      sections: [
        { title: "Status of these terms", paragraphs: [`These terms govern the Saleon website and service provided by ${operator}. By using available functions, the user agrees to follow them.`] },
        { title: "Account", paragraphs: ["Users must provide accurate contact details, keep access secure, and promptly report suspected compromise."] },
        { title: "Acceptable use", paragraphs: ["Saleon may be used for lawful customer communication. Spam, prohibited content, malware, infringement, unauthorized access attempts, and misleading guarantees are prohibited."] },
        { title: "User materials", paragraphs: ["Users retain rights to uploaded materials and allow the Provider to process them only as necessary to operate the service. Users must have lawful grounds to upload those materials and data."] },
        { title: "Intellectual property", paragraphs: ["Payment grants a limited right to use the service. It does not transfer rights to Saleon code, interface, design, or branding."] },
        { title: "Changes and termination", paragraphs: ["The Provider may update functions and documents. Access may be restricted for violations, security threats, or maintenance. The Russian text prevails if translations differ."] },
      ],
    },
  },
  privacy: {
    revision: dataRevision,
    ru: {
      title: "Политика обработки персональных данных",
      intro: "Как оператор получает, использует, хранит и защищает персональные данные посетителей и пользователей Сэйлона.",
      sections: [
        { title: "Оператор", paragraphs: [`Оператор персональных данных — ${operator}. Адрес регистрации: ${legalDetails.registrationAddress}. Обращения по вопросам персональных данных принимаются по адресу ${legalDetails.email}.`] },
        { title: "Посещение сайта и безопасность", paragraphs: [
          "При запросе страницы хостинг получает IP-адрес, адрес страницы, дату и время запроса, сведения о браузере и устройстве. Для версии на sailon-33.vercel.app используется Vercel. Технические сведения нужны для доставки страниц, диагностики ошибок и защиты сайта. Основание — законные интересы оператора в обеспечении работы и безопасности сайта при соблюдении прав посетителей.",
          "Положение ползунков и результат калькулятора обрабатываются в браузере. Страница не передаёт значения из калькулятора на сервер. Для ограничения повторных показов окон используются отметки в сессионном хранилище.",
        ] },
        { title: "Чат с Сэйлоном", paragraphs: [
          "По отдельному согласию посетителя виджет Сэйлона создаёт сессию для ответа на вопрос и продолжения диалога. Для этого используются идентификаторы посетителя и сессии, технические данные соединения, время сообщений, переписка, вложения и добровольно сообщённые контакты. Ответы формирует AI-ассистент, к разговору может подключиться сотрудник.",
          "Без согласия виджет не загружается. Для связи можно воспользоваться контактами команды. Согласие на чат не разрешает рекламные рассылки.",
        ] },
        ...(metrikaId ? [analyticsRu] : []),
        { title: "Обращения, договор и поддержка", paragraphs: [
          "Чтобы ответить на запрос о подключении, оформить заказ и предоставить доступ к сервису, оператор может обрабатывать имя, данные компании, контактные данные, сведения об учётной записи, заказе, настройках бота и запросах в поддержку. Основание — заключение договора по инициативе пользователя или исполнение договора. Для иных обращений применяется соответствующее законное основание, в том числе согласие, когда оно необходимо.",
          "Сведения о расчётах и обязательные документы обрабатываются для исполнения требований налогового и бухгалтерского законодательства. Сайт не принимает оплату. Регистрация проходит на отдельном сайте crm.saleonbot.ru.",
        ] },
        { title: "Действия с данными и получатели", paragraphs: [
          "Обработка с использованием автоматизации и без неё включает сбор, запись, систематизацию, накопление, хранение, уточнение, извлечение, использование, передачу необходимым получателям, обезличивание, блокирование, удаление и уничтожение.",
          "Для работы сайта и чата могут привлекаться поставщики хостинга, CRM, связи и обработки сообщений. Для поручения обработки необходимы законное основание и условия о конфиденциальности и защите данных. Сведения предоставляются государственным органам в случаях, предусмотренных законом. При переходе в Telegram, почтовый сервис или личный кабинет действуют также правила соответствующего сервиса.",
        ] },
        { title: "Сроки, хранение и защита", paragraphs: [
          "Технические данные необходимы до завершения диагностики и устранения угроз, данные переписки — до решения вопроса или отзыва согласия, договорные сведения — до исполнения обязательств и истечения предусмотренных законом сроков хранения. При прекращении оснований данные подлежат уничтожению в установленные законом сроки.",
          "Оператор обязан разграничивать доступ к данным, обеспечивать конфиденциальность, выявлять инциденты и защищать данные от утраты и неправомерного доступа. При сборе данных граждан РФ действуют ограничения на использование иностранных баз данных по статье 18 Федерального закона № 152-ФЗ. Трансграничная передача допускается только при соблюдении требований статьи 12 того же закона.",
        ] },
        { title: "Права пользователя", paragraphs: [
          `Запросить сведения об обработке, исправление, блокирование или уничтожение данных и отозвать согласие можно по электронной почте ${legalDetails.email} или письмом по адресу ${legalDetails.postalAddress}. Укажите, как определить ваше обращение. Не присылайте пароли или коды доступа. Действия оператора можно обжаловать в Роскомнадзоре или суде.`,
        ] },
      ],
    },
    en: {
      title: "Personal data policy",
      intro: "How the operator receives, uses, stores, and protects personal data of Saleon visitors and users.",
      sections: [
        { title: "Operator", paragraphs: [`The data operator is ${operator}. Registered address: ${legalDetails.registrationAddress}. Privacy requests may be sent to ${legalDetails.email}.`] },
        { title: "Website and security", paragraphs: [
          "The host receives IP, browser, device, page and time data to serve pages, resolve errors and keep the website secure in the legitimate interests of the operator, subject to visitor rights. Vercel hosts the sailon-33.vercel.app version. Calculator inputs stay in the browser.",
        ] },
        { title: "Chat and support", paragraphs: [
          "With separate consent, the chat uses session and visitor IDs, connection details, timestamps, messages, files and any supplied contact details to respond via AI or staff. Chat consent does not cover advertising.",
        ] },
        ...(metrikaId ? [analyticsEn] : []),
        { title: "Contracts and recipients", paragraphs: [
          "Registration, requested orders and support may require name, contact, company, account, configuration and transaction details to enter into and perform an agreement or meet legal duties. Authorized hosting, CRM and communications providers may process necessary details. External services also have their own policies.",
        ] },
        { title: "Retention and rights", paragraphs: [
          `Technical records are needed for security and diagnostics, correspondence until the request is resolved or consent withdrawn and contract data for the agreement and statutory periods. Data must be protected and destroyed when legal grounds expire. Russian localization and cross-border transfer requirements apply. Contact ${legalDetails.email} for access, correction, restriction, deletion or withdrawal. Complaints may be brought to Roskomnadzor or a court. The Russian text prevails.`,
        ] },
      ],
    },
  },
  consent: {
    revision,
    ru: {
      title: "Согласие на обработку персональных данных",
      intro: "Отдельное согласие посетителя сайта на обработку данных для общения в чате Сэйлона.",
      sections: [
        { title: "Кому я даю согласие", paragraphs: [
          `Оператор — ${operator}. Адрес регистрации — ${legalDetails.registrationAddress}.`,
        ] },
        { title: "Цель и способ подтверждения", paragraphs: [
          "Я добровольно разрешаю обработку моих данных, чтобы открыть чат, получить ответ от AI-ассистента или сотрудника и продолжить переписку по моему вопросу. Согласие даю нажатием «Дать согласие и открыть чат». Оно не распространяется на рекламные рассылки.",
          "Я могу закрыть окно и пользоваться сайтом без чата. При новой загрузке страницы перед открытием виджета потребуется повторное подтверждение.",
        ] },
        { title: "Какие данные обрабатываются", paragraphs: [
          "Идентификаторы посетителя и сессии, IP-адрес, сведения о браузере и устройстве, время обращения, сообщения, вложения и указанные мной имя, телефон, электронная почта и сведения о компании. Идентификаторы диалога сохраняются в браузере.",
          "Не отправляйте пароли, банковские реквизиты, сведения о здоровье, чужие персональные данные и другие конфиденциальные сведения.",
        ] },
        { title: "Разрешённые действия", paragraphs: [
          "Разрешаю с использованием автоматизации и без неё собирать, записывать, систематизировать, накапливать, хранить, уточнять, извлекать и использовать эти сведения для работы чата, предоставлять доступ уполномоченным обработчикам в необходимом для ответа объёме, блокировать, удалять и уничтожать данные. Согласие не разрешает публикацию переписки.",
        ] },
        { title: "Срок и отзыв", paragraphs: [
          `Согласие действует до решения моего вопроса или до отзыва в зависимости от того, что наступит раньше. Для отзыва можно написать на ${legalDetails.email} или по адресу ${legalDetails.postalAddress}. Укажите дату обращения и сведения, по которым можно найти диалог. При отсутствии другого законного основания оператор прекращает обработку и уничтожает данные в предусмотренные законом сроки.`,
          "Закрытие чата и очистка хранилища браузера сами по себе не удаляют переписку на сервере.",
        ] },
      ],
    },
    en: {
      title: "Personal data consent",
      intro: "Separate consent for processing data in the Saleon website chat.",
      sections: [
        { title: "Operator", paragraphs: [
          `Consent is given to ${operator}, registered at ${legalDetails.registrationAddress}.`,
        ] },
        { title: "Purpose and scope", paragraphs: [
          "By choosing to give consent and open the chat, I authorize automated and manual processing of my IP, device and browser details, visitor and session identifiers, messages, times, files and supplied contacts to answer my request by AI or staff. This does not cover advertising. I can use the site without chat.",
        ] },
        { title: "Operations", paragraphs: [
          "The operator may collect, record, organize, store, update, retrieve, use, disclose to authorized processors as needed to reply, block, delete and destroy this data. Chat identifiers are stored in the browser.",
        ] },
        { title: "Withdrawal", paragraphs: [
          `Consent ends on resolution or withdrawal, whichever is earlier. Write to ${legalDetails.email} or ${legalDetails.postalAddress} with details identifying the chat. Processing must end and data be destroyed within legal deadlines absent other legal grounds. Clearing local records does not delete server records.`,
        ] },
      ],
    },
  },
  cookies: {
    cookieSettings: true,
    revision: dataRevision,
    ru: {
      title: "Политика использования файлов cookie",
      intro: "Как сайт Сэйлона использует cookie и аналогичные технологии браузера.",
      sections: [
        { title: "Что используется на сайте", paragraphs: [
          "Файлы cookie браузер может отправлять серверу при запросах. Веб-хранилища sessionStorage и localStorage позволяют скриптам сохранять данные на устройстве.",
          ...(metrikaId ? [] : ["На сайте нет рекламных пикселей и счётчиков аналитики."]),
        ] },
        ...(metrikaId ? [analyticsRu] : []),
        { title: "На время просмотра", paragraphs: [
          "В sessionStorage могут появиться отметки о показе предложений бесплатного теста и калькулятора. Они помогают не повторять одно и то же окно в пределах сеанса вкладки. Эти записи не содержат введённых в калькулятор значений или контактных данных. При восстановлении сеанса браузер может восстановить и отметки.",
        ] },
        { title: "После открытия чата", paragraphs: [
          "Только после нажатия «Дать согласие и открыть чат» загружается виджет с widget.saleonbot.ru. Он обращается к webapi.saleonbot.ru и сохраняет в localStorage идентификаторы посетителя, сессии и токен доступа к диалогу. Имена записей начинаются с saleon_visitor_id_, saleon_session_ и saleon_visitor_token_. Не передавайте их другим людям.",
          "Записи помогают продолжить диалог. У localStorage нет автоматического срока истечения. Записи могут сохраняться после закрытия вкладки до их замены или удаления виджетом либо пользователем. Решение открыть чат действует в памяти текущей страницы.",
        ] },
        { title: "Как управлять данными", paragraphs: [
          "Можно закрыть запрос согласия и пользоваться сайтом без виджета. Чтобы убрать уже сохранённые записи, закройте вкладки с сайтом и удалите для него файлы cookie и данные сайтов в настройках браузера. При блокировке хранилища чат может не открыться. Очистка данных браузера не удаляет серверную переписку.",
          `При переходе на сайт регистрации или в мессенджер порядок использования cookie определяется правилами соответствующего сервиса. Вопросы об обработке данных и запросы на удаление можно направить на ${legalDetails.email}.`,
        ] },
      ],
    },
    en: {
      title: "Cookie policy",
      intro: "How the Saleon website uses cookies and similar browser technologies.",
      sections: [
        { title: "Website", paragraphs: [
          "The website uses sessionStorage flags to avoid showing repeated offers and calculator prompts during a tab session.",
          ...(metrikaId ? [] : ["The website sets no advertising or analytics cookies."]),
        ] },
        ...(metrikaId ? [analyticsEn] : []),
        { title: "Optional chat", paragraphs: [
          "After explicit consent the widget uses localStorage for visitor and session identifiers and a chat access token. These records persist until replaced or removed. The choice to open chat lasts for the current page.",
        ] },
        { title: "Controls", paragraphs: [
          `Close the consent prompt to skip chat. You can delete site data in your browser settings. Blocking storage may disable chat. Clearing local records does not delete messages on the server. Linked services have their own policies. Write to ${legalDetails.email} with any questions. The Russian text prevails.`,
        ] },
      ],
    },
  },
} satisfies Record<string, LocalizedDocument>;
