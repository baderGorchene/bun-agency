# Manga chapter: copy

The words for every scene, in English, French and Arabic. Prices are written as the tokens from `src/data/prices.ts`, so they stay correct when a price changes.

## The cover (website hero)

| Element | English | French | Arabic |
|---|---|---|---|
| Magazine name | AAPIT | AAPIT | AAPIT |
| Chapter line | Chapter 1: The shop nobody could find | Chapitre 1 : La boutique introuvable | الفصل 1: المتجر الذي لم يجده أحد |
| **Title, line 1** | **Too good** | **Trop bien** | **عملك أفضل** |
| **Title, line 2** | **to stay** | **pour rester** | **من أن يبقى** |
| **Title, line 3, highlighted** | **invisible.** | **invisible.** | **مخفيًا.** |
| Under the title | You do great work. We help people find it, with websites, videos, marketing and automation for small businesses. | Vous faites du bon travail. Nous aidons les gens à le trouver : sites web, vidéos, marketing et automatisations pour petites entreprises. | أنت تتقن عملك، ونحن نساعد الناس على إيجاده: مواقع ويب وفيديوهات وتسويق وأتمتة للمؤسسات الصغرى. |
| Cover price sticker | Websites from {{p.websites}} | Sites web dès {{p.websites}} | مواقع ابتداءً من {{q.websites}} |
| Main button | Make me visible | Rendez-moi visible | أريد أن يجدني الناس |
| Second button | Read the chapter | Lire le chapitre | اقرأ الفصل |

**Title approved on 26 December 2026.** Other titles considered:

- "The best shop nobody knows." Clear, but it leaves the reader inside the problem.
- "Best-kept secret? Not anymore." Catchy, but the joke gets weaker in Arabic.

## Scene 2: the problem

| Element | English | French | Arabic |
|---|---|---|---|
| Caption | Best coffee on the street. Nowhere online. | Le meilleur café de la rue. Introuvable en ligne. | أفضل قهوة في الشارع. ولا أثر لها على الإنترنت. |
| Passer-by | Is there a good café near here? | Il y a un bon café dans le coin ? | هل يوجد مقهى جيد قريب من هنا؟ |
| Owner | ...I'm right here. | ...Je suis juste là. | ...أنا هنا. |
| Heroine, bursting in | Found you. | Trouvé. | وجدتك. |

## Scene 3: the website

| Element | English | French | Arabic |
|---|---|---|---|
| Title | Your new front door. | Votre nouvelle vitrine. | واجهتك الجديدة. |
| Text | A 5-page website people can find, understand and use to contact you. From {{p.websites}}, ready in 7 working days once we have your content. | Un site de 5 pages qu'on trouve, qu'on comprend et qui permet de vous contacter. Dès {{p.websites}}, prêt en 7 jours ouvrés après réception de vos contenus. | موقع من 5 صفحات يسهل إيجاده وفهمه والتواصل معك من خلاله. ابتداءً من {{q.websites}}، جاهز خلال 7 أيام عمل بعد استلام محتواك. |

## Scene 4: the techniques

The normal service name always sits beside the line, so visitors and Google know what is being sold.

| Service | English | French | Arabic |
|---|---|---|---|
| Short videos | Stop the scroll. | Le pouce s'arrête ici. | أوقف التمرير. |
| Marketing strategy | Know your next move. | Toujours un coup d'avance. | اعرف خطوتك التالية. |
| Automation | Reply in your sleep. | Répondez même en dormant. | ردّ على حرفائك وأنت نائم. |
| SEO | Get on the map. | Existez sur la carte. | ضع متجرك على الخريطة. |
| AI visibility | Introduce yourself to AI. | Présentez-vous aux IA. | عرّف الذكاء الاصطناعي بنفسك. |
| Logo and identity | One look. It's you. | Un regard. C'est vous. | نظرة واحدة. هذا أنت. |
| Print design | Put it in their hands. | À prendre en main. | ضعه بين أيديهم. |

## Scene 5: concepts, method and price

| Element | English | French | Arabic |
|---|---|---|---|
| Concept projects title | Side stories | Histoires parallèles | قصص جانبية |
| Concept projects note | Fictional brands. Real craft. | Marques fictives. Vrai savoir-faire. | علامات خيالية. وعمل حقيقي. |
| Discovery | You talk. We take notes. | Vous parlez. Nous notons. | أنت تتكلم ونحن ندوّن. |
| Direction | We agree before we draw. | On s'accorde avant de dessiner. | نتفق قبل أن نرسم. |
| Production | You watch it take shape. | Vous voyez le projet prendre forme. | ترى مشروعك يتشكّل. |
| Go live | Doors open. | Ouverture des portes. | نفتح الأبواب. |
| Pricing | No plot twist on the price. | Un prix sans rebondissement. | سعر بلا مفاجآت. |

## Scene 6: questions and the last page

| Element | English | French | Arabic |
|---|---|---|---|
| Questions title | Before you turn the page | Avant de tourner la page | قبل أن تقلب الصفحة |
| Last page title | Chapter 2 is yours. | Le chapitre 2 est le vôtre. | الفصل الثاني لك. |
| Last page text | Tell us what you do. Within 24 hours, you'll have a first opinion, a price and a timeline. | Dites-nous ce que vous faites. Sous 24 heures, vous recevez un premier avis, un prix et un délai. | قل لنا ماذا تفعل. خلال 24 ساعة يصلك رأي أولي وسعر ومدة. |
| Button | Make me visible | Rendez-moi visible | أريد أن يجدني الناس |

## On the site now

The homepage text as built on 26 December 2026. Where it differs from the scenes above, this table is right. `{{p.…}}` and `{{q.…}}` are prices from `src/data/prices.ts`.

| Key | English | French | Arabic |
|---|---|---|---|
| `home.cover.chapter` | Chapter 1: The shop nobody could find | Chapitre 1 : La boutique introuvable | الفصل 1: المتجر الذي لم يجده أحد |
| `home.cover.credit` | Story and art by | Scénario et dessin | قصة ورسوم |
| `home.cover.cta` | Make me visible | Rendez-moi visible | أريد أن يجدني الناس |
| `home.cover.price` | Websites from {{p.websites}} | Sites web dès {{p.websites}} | مواقع ابتداءً من {{q.websites}} |
| `home.cover.read` | Read the chapter | Lire le chapitre | اقرأ الفصل |
| `home.hero.line1` | Too good | Trop bien | عملك أفضل |
| `home.hero.line2` | to stay | pour rester | من أن يبقى |
| `home.hero.line3` | invisible. | invisible. | مخفيًا. |
| `home.hero.valueProp` | You do great work. We help people find it, with websites, videos, marketing and automation for small businesses. | Vous faites du bon travail. Nous aidons les gens à le trouver : sites web, vidéos, marketing et automatisations pour petites entreprises. | أنت تتقن عملك، ونحن نساعد الناس على إيجاده: مواقع ويب وفيديوهات وتسويق وأتمتة للمؤسسات الصغرى. |
| `home.story.caption` | Best coffee on the street. Nowhere online. | Le meilleur café de la rue. Introuvable en ligne. | أفضل قهوة في الشارع. ولا أثر لها على الإنترنت. |
| `home.story.found` | Found you. | Trouvé. | وجدتك. |
| `home.story.owner` | ...I'm right here. | ...Je suis juste là. | ...أنا هنا. |
| `home.story.passer` | Is there a good café near here? | Il y a un bon café dans le coin ? | هل يوجد مقهى جيد قريب من هنا؟ |
| `home.end.text` | Tell us what you do. Within 24 hours, you'll have a first opinion, a price and a timeline. | Dites-nous ce que vous faites. Sous 24 heures, vous recevez un premier avis, un prix et un délai. | قل لنا ماذا تفعل. خلال 24 ساعة يصلك رأي أولي وسعر ومدة. |
| `home.end.title` | Chapter 2 is yours. | Le chapitre 2 est le vôtre. | الفصل الثاني لك. |
| `home.method.1` | You talk. We take notes. | Vous parlez. Nous notons. | أنت تتكلم ونحن ندوّن. |
| `home.method.2` | We agree before we draw. | On s'accorde avant de dessiner. | نتفق قبل أن نرسم. |
| `home.method.3` | You watch it take shape. | Vous voyez le projet prendre forme. | ترى مشروعك يتشكّل. |
| `home.method.4` | Doors open. | Ouverture des portes. | نفتح الأبواب. |
| `home.price.title` | No plot twist on the price. | Un prix sans rebondissement. | سعر بلا مفاجآت. |
| `home.reader.next` | Next page | Page suivante | الصفحة التالية |
| `home.reader.previous` | Previous page | Page précédente | الصفحة السابقة |
| `home.reader.problem` | The problem | Le problème | المشكلة |
| `home.side.title` | Side stories | Histoires parallèles | قصص جانبية |
| `home.site.text` | A 5-page website people can find, understand and use to contact you. From {{p.websites}}, ready in 7 working days once we have your content. | Un site de 5 pages qu'on trouve, qu'on comprend et qui permet de vous contacter. Dès {{p.websites}}, prêt en 7 jours ouvrés après réception de vos contenus. | موقع من 5 صفحات يسهل إيجاده وفهمه والتواصل معك من خلاله. ابتداءً من {{q.websites}}، جاهز خلال 7 أيام عمل بعد استلام محتواك. |
| `home.site.title` | Your new front door. | Votre nouvelle vitrine. | واجهتك الجديدة. |
| `home.tech.ai-search-aeo` | Introduce yourself to AI. | Présentez-vous aux IA. | عرّف الذكاء الاصطناعي بنفسك. |
| `home.tech.automation` | Reply in your sleep. | Répondez même en dormant. | ردّ على حرفائك وأنت نائم. |
| `home.tech.graphic-design` | One look. It's you. | Un regard. C'est vous. | نظرة واحدة. هذا أنت. |
| `home.tech.marketing-strategy` | Know your next move. | Toujours un coup d'avance. | اعرف خطوتك التالية. |
| `home.tech.printing` | Put it in their hands. | À prendre en main. | ضعه بين أيديهم. |
| `home.tech.seo` | Get on the map. | Existez sur la carte. | ضع متجرك على الخريطة. |
| `home.tech.video-creation` | Stop the scroll. | Le pouce s'arrête ici. | أوقف التمرير. |
