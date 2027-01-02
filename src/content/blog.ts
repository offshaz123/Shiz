export type BlogSection = {
  heading?: string;
  paragraphs: string[];
  bullets?: string[];
};

export type BlogPost = {
  slug: string;
  title: string;
  description: string;
  publishedAt: string; // ISO date, e.g. "2026-07-31"
  keywords: string[];
  sections: BlogSection[];
};

// Newest first. Add new posts to the top of this array.
export const blogPosts: BlogPost[] = [
  {
    slug: "phone-text-or-whatsapp-where-should-enquiries-land",
    title: "Phone, Text or WhatsApp: Where Should Your Enquiries Land?",
    description:
      "Every way a customer can reach you is a way an enquiry can go missing. How to choose the channels you offer, set them up on Google, and keep them answered.",
    publishedAt: "2027-01-02",
    keywords: [
      "WhatsApp for business enquiries UK",
      "best way to receive customer enquiries",
      "add WhatsApp to Google Business Profile",
      "text message button Google Business Profile",
    ],
    sections: [
      {
        paragraphs: [
          "Customers like choice about how they get in touch. Some want to ring, some would rather send a message at eleven at night, and some want to fill in a form and wait. The temptation is to offer every option going.",
          "The problem is that every way in is also a place an enquiry can sit unanswered. A WhatsApp nobody checks, a Facebook inbox that only gets opened on Fridays, an email form that goes to an address nobody reads. The right number of channels is the number you will actually answer.",
        ],
      },
      {
        heading: "What each one is good at",
        bullets: [
          "The phone. Best for urgent jobs and for customers who want to talk to a person before they decide. Worst when you are on a job all day and cannot pick up, because a missed call often goes straight to the next business on the list.",
          "Text or WhatsApp. Best for customers who cannot call during the day, and for anything that needs a photo, which for a trade is most things. A picture of the problem often replaces a site visit. Worst when replies are slow, because a message that sits for a day feels ignored in a way an unanswered form does not.",
          "A web form. Best when you need particular details before you can quote, and for people who want to ask without committing. Worst as the only option, because it is the slowest and least personal.",
          "Social media messages. Useful if your customers genuinely find you there, but it is the channel most often forgotten.",
        ],
        paragraphs: [
          "Each option suits a different kind of customer and a different kind of job.",
        ],
      },
      {
        heading: "How many to offer",
        paragraphs: [
          "Most local service businesses are well served by two or three of these: the phone, one messaging option, and a form. Pick the ones that suit how you work, not the ones that feel most modern.",
        ],
      },
      {
        heading: "Putting a message button on your Google listing",
        paragraphs: [
          "A lot of enquiries start on your Google Business Profile rather than your website. Google now lets some businesses add a chat option to the contact details: a WhatsApp link or a phone number that can receive text messages, and in some places Facebook Messenger.",
          "Google's own help page is clear about the limits. You need a claimed and verified profile, and chat options are only available in select regions, so the option may simply not be there for your business yet. If you add both WhatsApp and text, Google says only the text option will be shown to customers.",
          "If the option is there, it is worth considering, especially for customers who search on their phone in the evening. If it is not, your phone number and website link are still doing the job.",
        ],
      },
      {
        heading: "The rule that matters more than the channel",
        paragraphs: [
          "Whatever you offer, someone has to answer it, quickly and every time. We have written about how fast to reply, and about why speed so often decides who gets the job. The short version is that the first business to reply properly has a real advantage.",
          "So for every channel you offer, decide three things: who checks it, how often, and what happens when they are on holiday or up a ladder. If the honest answer for any channel is nobody or rarely, take it off your website and your listing until you can answer it. A channel you do not offer loses you nothing. One you offer and ignore costs you the customer and their opinion of you.",
        ],
      },
      {
        heading: "Make it easy to keep up",
        paragraphs: [
          "If messages are arriving in four different places, it helps to bring them together. Use the WhatsApp Business app rather than your personal WhatsApp, so business messages are kept apart and you can set an away message. Send form enquiries to a phone you actually carry. And if volume grows, a shared inbox that gathers every channel in one place stops things falling through the gaps.",
          "Then keep a note of where each enquiry came from. After a few months you will know which channels your customers actually use, and you can drop the ones that bring nothing.",
          "If you would like help setting up your enquiry channels so nothing gets missed, get in touch.",
        ],
      },
    ],
  },
  {
    slug: "instagram-reels-for-local-businesses-judge-them-on-enquiries",
    title: "Instagram Reels for Local Businesses: Judge Them on Enquiries, Not Views",
    description:
      "A reel with ten thousand views and no enquiries has not worked. How a local business should make reels, read the numbers Instagram gives, and judge them.",
    publishedAt: "2027-01-01",
    keywords: [
      "Instagram reels for local business UK",
      "do reels work for small business",
      "Instagram reels insights small business",
      "Instagram trial reels",
    ],
    sections: [
      {
        paragraphs: [
          "Reels are where Instagram shows your content to people who do not already follow you, which is why every guide tells small businesses to make them. What most of those guides measure is views. For a business that serves one town, views are the wrong thing to count.",
          "A reel that goes round the world and brings in nothing has cost you an afternoon. A reel seen by four hundred people in your area, three of whom message you, has done its job. This post is about making and judging reels for the second outcome.",
        ],
      },
      {
        heading: "Why views mislead a local business",
        paragraphs: [
          "Instagram's insights count views as the number of times your reel was played or displayed. That includes people scrolling past in another country, people who watched for a second, and the same person watching twice. None of that is bad, but none of it tells you whether anyone nearby wants your service.",
          "The more a reel is built to chase views, with a trending sound, a joke, something unrelated to what you sell, the less likely the people watching are to be customers. It is entirely possible for your most-viewed reel to be your least useful one.",
        ],
      },
      {
        heading: "The numbers worth looking at instead",
        paragraphs: [
          "Instagram gives every reel its own insights, and a few of them say far more about intent than views do.",
        ],
        bullets: [
          "Shares. Someone sending your reel to a friend or partner is often the first step of a decision: look at this, shall we get this done?",
          "Saves. Someone keeping it to come back to later, which for a service is often someone planning a job.",
          "Watch time. Instagram shows how long your reel was played in total and on average. A reel people watch to the end is one that held the right attention.",
          "Messages and profile visits after it went up. Not always shown against the reel itself, but worth noting in the days after you post.",
        ],
      },
      {
        heading: "The only number that settles it",
        paragraphs: [
          "All of those are signals. The result is an enquiry. When someone messages or rings, ask what made them get in touch, and if it was a reel, ask which one. Write it down alongside the date.",
          "After a couple of months you will know which kinds of reel bring in work for your business. It will not always be the ones with the biggest numbers.",
        ],
      },
      {
        heading: "What tends to work for a local service",
        paragraphs: [
          "The reels that bring in local work are usually plain and specific. A job from start to finish in thirty seconds. The one question customers always ask, answered properly. What a first visit actually involves. You, on site, in your own words.",
          "Say where you are, early. A reel that mentions the town or the area in the first few seconds, or shows somewhere people will recognise, is the quickest way to tell a local viewer that this is someone they could actually book.",
          "If you are unsure whether an idea will land, Instagram has a trial reels feature that shows a reel to people who do not follow you first, before your followers see it, with insights within a day. It is a cheap way to try something different without it sitting at the top of your profile.",
        ],
      },
      {
        heading: "How often",
        paragraphs: [
          "Regularly enough that it becomes a habit, and not so often that it stops you doing the work you are filming. For most local businesses that is somewhere between one a week and one a fortnight. Consistency over months beats a burst of daily posting that stops in February.",
          "If you want to put money behind the reels that work, that is where organic and paid meet: a reel that already brings in enquiries is usually a strong candidate for an advert. Get in touch if you would like help with either.",
        ],
      },
    ],
  },
  {
    slug: "what-google-postmaster-tools-tells-you-about-your-email",
    title: "What Google Postmaster Tools Tells You About Your Email",
    description:
      "Google's free tool shows how Gmail sees the email your business sends: whether it is set up correctly and how often people mark it as spam. How to read it.",
    publishedAt: "2026-12-31",
    keywords: [
      "Google Postmaster Tools small business",
      "check email domain reputation",
      "Gmail spam rate check",
      "is my business email going to spam Gmail",
    ],
    sections: [
      {
        paragraphs: [
          "We wrote last week about why business email ends up in spam, and the three records that prove an email is really yours. The obvious next question is how you find out whether any of it is working without waiting for a customer to tell you they never got your quote.",
          "For email going to Gmail addresses, Google gives you a direct answer, free, in a tool called Postmaster Tools. It shows how Gmail sees the email sent from your domain. It is not hard to set up, and the main screen is short.",
        ],
      },
      {
        heading: "Setting it up",
        paragraphs: [
          "Sign in with a Google account, add the domain your business email comes from, and prove you own it by adding a short text record to the domain's DNS, the same place your email records live. Once Google has seen that record, the domain shows as verified.",
          "Two things to know before you look for results. Postmaster Tools only reports on email sent to personal Gmail accounts, not to Outlook, Yahoo or anyone else. And it reports by main domain, so email from a subdomain is counted together with the main one.",
        ],
      },
      {
        heading: "The compliance status screen",
        paragraphs: [
          "This is the part worth checking. Google's help page says it covers whether your email meets Gmail's requirements for all senders, including:",
        ],
        bullets: [
          "Authentication: whether your email passes SPF and DKIM.",
          "DNS records: whether the records Gmail expects are in place.",
          "Message formatting: whether your emails are built the way the standards require.",
          "Encryption: whether your email is sent over an encrypted connection.",
          "User-reported spam rate: how often Gmail users mark your email as spam.",
        ],
      },
      {
        heading: "The number that matters most",
        paragraphs: [
          "Of all of those, the spam rate is the one to watch, because it is the one that reflects how people feel about what you send. Google's guidance is to keep it below 0.1% and never let it reach 0.3%. To put that in proportion, 0.3% is three complaints in every thousand emails.",
          "If it does climb, Google says it can take up to seven days for the rate to come back to a normal level once the cause has stopped. That is a week of your quotes and invoices being treated with more suspicion than they deserve, which is why it is worth knowing early.",
          "The data is not live. Google says the dashboard is typically updated within 24 hours, and sometimes takes longer, so a problem today shows up tomorrow at the earliest.",
        ],
      },
      {
        heading: "If it says there is not enough data",
        paragraphs: [
          "Plenty of small businesses set it up and find the screens mostly empty. That usually means Gmail has not seen enough email from your domain to say anything with confidence, not that something has failed. A business sending a handful of quotes a day may never see much here, and that is fine.",
          "In that case the setup checks are still worth doing another way: send yourself an email to a Gmail address, open it, and use the option to show the original message, which tells you whether SPF, DKIM and DMARC passed for that email.",
        ],
      },
      {
        heading: "A once-a-month habit",
        paragraphs: [
          "If you send any volume at all to customers, such as newsletters, reminders or booking confirmations, add Postmaster Tools to the monthly check of your numbers. A clean compliance status and a spam rate near zero means your email is reaching people. Anything else is worth fixing before it affects the emails your customers are waiting for.",
          "If you would like a hand setting it up or reading what it shows, get in touch.",
        ],
      },
    ],
  },
  {
    slug: "is-your-meta-pixel-actually-connected-a-setup-check",
    title: "Is Your Meta Pixel Actually Connected? A Setup Check",
    description:
      "A pixel that is installed is not the same as a pixel that works. A twenty-minute check, using Meta's own tools, for the faults that quietly waste ad spend.",
    publishedAt: "2026-12-30",
    keywords: [
      "Facebook pixel not tracking leads",
      "Meta pixel setup check small business",
      "how to check Meta pixel is working",
      "Meta Events Manager test events",
    ],
    sections: [
      {
        paragraphs: [
          "We have explained before why the Meta Pixel matters: it is how Meta learns which of your adverts produced real enquiries, and without it the system optimises for clicks. This post is the practical follow-up. Plenty of businesses have a pixel installed. Far fewer have one that reports the right thing, once, at the right moment.",
          "None of the faults below stop your ads running, which is why they go unnoticed. They just make every pound work less hard. You can check all of them in about twenty minutes.",
        ],
      },
      {
        heading: "Two tools, both free",
        paragraphs: [
          "Meta gives you two ways to see what your pixel is doing.",
        ],
        bullets: [
          "A Chrome extension that lists the pixels it finds on whatever page you are looking at, whether they loaded, and which events fired. It was long called the Meta Pixel Helper; Meta's developer documentation now calls it Meta Ads Data Advisor. Turn off any ad blocker on your own site while you use it, or it will see nothing.",
          "The Test Events tab in Events Manager, which shows events arriving as you use your own website. Meta itself recommends this one for thorough troubleshooting, because the extension can miss some kinds of event.",
        ],
      },
      {
        heading: "Check one: does the enquiry actually register?",
        paragraphs: [
          "Open Test Events, then go to your website and fill in your own enquiry form as if you were a customer. Watch what arrives.",
          "You are looking for a Lead event, or whichever event you have chosen to mean a new enquiry, appearing once, when the form is successfully submitted. Not when the page with the form on it loads, which counts every visitor as a lead and teaches Meta to find people who look at forms. Not twice, which inflates your results and muddles the learning.",
          "Do the same for any other way people contact you that you want counted, such as tapping your phone number or opening WhatsApp.",
        ],
      },
      {
        heading: "Check two: is there more than one pixel?",
        paragraphs: [
          "A common fault is two pixels on one site, or one pixel added twice. It usually happens when a website platform or plugin adds the pixel automatically and someone has also pasted the code in by hand, or when a previous agency set up their own.",
          "The extension will show every pixel it finds on a page. You want exactly one, and you want it to be the one your adverts are using. If you see an ID you do not recognise, find out whose it is before you remove anything.",
        ],
      },
      {
        heading: "Check three: is it on every page, and is it yours?",
        paragraphs: [
          "Click through your main pages with the extension on: the home page, each service page, the contact page and the thank-you page. A pixel missing from the page people land on after enquiring is the classic reason an account shows clicks and no results.",
          "Then check who owns it. In Meta's business settings, the pixel should belong to your own business account, not to a freelancer's or an agency's. If it belongs to someone else and you part ways, the history and the audiences it has built can go with them.",
        ],
      },
      {
        heading: "Check four: are the adverts using it?",
        paragraphs: [
          "A working pixel helps nobody if the campaign is not told to use it. In Ads Manager, open the campaign and check two things at ad set level: that it is set to optimise for the event that means an enquiry, and that the right pixel is selected.",
          "Finally, look at Events Manager's overview for the last week. Meta says events normally appear there within about twenty minutes of being sent, so if your Lead count is zero while your inbox says otherwise, one of the checks above has failed.",
          "And remember your cookie banner. If it is working properly, the pixel should not fire until a visitor agrees, so testing as a visitor who has declined will rightly show nothing.",
          "If you would like us to run these checks on your account, get in touch.",
        ],
      },
    ],
  },
  {
    slug: "google-local-services-ads-uk-trades",
    title: "Google Local Services Ads for UK Trades: What They Are and Who Qualifies",
    description:
      "You pay for enquiries, not clicks, and your business is checked first. How Google Local Services Ads work in the UK, which trades qualify and what to expect.",
    publishedAt: "2026-12-29",
    keywords: [
      "Google Local Services Ads UK",
      "Google Verified badge UK",
      "Google Guaranteed UK",
      "pay per lead Google ads tradesmen",
    ],
    sections: [
      {
        paragraphs: [
          "Search for a plumber or an electrician on Google and you will sometimes see a block of local businesses with a badge next to their name, separate from the normal adverts. Those are Local Services Ads, and they work differently from ordinary Google Ads in two ways that matter to a trade: Google checks the business before it can show, and you pay when a customer gets in touch rather than when someone clicks.",
          "Nothing about them appears anywhere else on our blog, so this is the plain explanation, based on what Google's UK help pages say today.",
        ],
      },
      {
        heading: "How you pay",
        paragraphs: [
          "Ordinary Google Ads charge for clicks, whether or not the person ever contacts you. Local Services Ads charge for leads. Google's wording is that you pay only for leads related to your business and the services you offer, and that a lead is a phone call or a message sent through the advert, or a booking where that is switched on.",
          "That changes what you are buying. You are not paying to send people to your website and hoping some of them get in touch. You are paying for the contact itself. It does not make every lead a good one, and you still set a budget, but it removes the cost of browsers who look and leave.",
          "Google's UK pages do not set out how disputes over a bad lead are handled. If that matters to you, ask before you start rather than assuming it works as it does elsewhere.",
        ],
      },
      {
        heading: "Which trades can use them",
        paragraphs: [
          "They are only available for certain kinds of business. Google's UK help page lists the home service categories it supports, including electricians, plumbers, roofers, heating and air conditioning, carpenters, cleaning and carpet cleaning, fencing, flooring, landscaping and lawn care, handymen, pest control, removals, tree services, window cleaning and repair, and appliance repair, among others.",
          "Separately, Google is piloting some professional services, such as solicitors and estate agents, in Greater London only. If your trade is not on the list, Local Services Ads are not open to you yet, and normal Google Ads are the route.",
        ],
      },
      {
        heading: "The checks",
        paragraphs: [
          "Before a home service business can show with the badge, Google checks it. For the UK the list is short and sensible:",
        ],
        bullets: [
          "A business check, to confirm the business is real and registered.",
          "Public liability insurance.",
          "A licence, where the law requires one for that trade.",
          "A public, verified Google Business Profile linked to the account.",
        ],
      },
      {
        heading: "The badge, and how long it takes",
        paragraphs: [
          "Google says the process takes three to four weeks on average after you submit the documents. Once through, your listing carries what Google's UK help page currently calls the Google Verified badge. You may see it called Google Guaranteed or Google Screened in older articles and on some of Google's own pages; the names have changed over time and differ between countries.",
          "Google also offers what it calls pre-badge ads, which let you start receiving leads before onboarding is finished. The catch is that those listings appear below businesses that have completed everything and have the badge.",
        ],
      },
      {
        heading: "What decides whether they work for you",
        paragraphs: [
          "Answering the phone. Google says plainly that if you regularly fail to answer calls or respond to messages, your ad ranking may be affected. A trade that is on a roof all day and returns calls in the evening will struggle here more than with almost any other kind of advertising, because the system notices.",
          "Your Google Business Profile. It has to be verified to take part, and since the whole thing runs through it, the reviews and details on it are what the customer sees next to your name.",
          "Being able to switch it off. You can pause the advert when you are too busy to take on new work, which is more useful than it sounds for a trade with a full diary.",
        ],
      },
      {
        heading: "Worth trying?",
        paragraphs: [
          "If your trade is on the list, you have the insurance and paperwork in order, and someone reliably answers the phone in working hours, they are worth setting up and testing alongside whatever else you run. Judge them as you would anything else: what each lead costs, and how many of those leads turn into paid work.",
          "If any of those three is missing, fix that first. It will improve every other kind of advertising you do as well.",
          "If you would like help working out whether they suit your business, get in touch.",
        ],
      },
    ],
  },
  {
    slug: "testing-a-new-advert-without-breaking-the-one-that-works",
    title: "Testing a New Advert Without Breaking the One That Works",
    description:
      "Editing a working Meta ad to try something new can reset it. How to test a new idea properly on a small budget, and how to tell whether it actually won.",
    publishedAt: "2026-12-28",
    keywords: [
      "how to test Facebook ad creative small budget",
      "A/B test Facebook ads small business",
      "Meta ads A/B test",
      "testing new Facebook ads without resetting learning",
    ],
    sections: [
      {
        paragraphs: [
          "You have an advert that works. Enquiries come in at a cost you are happy with. Then you have an idea for a better headline, or a newer photo, and the obvious thing to do is open the advert and change it.",
          "That is the most common way a working campaign gets broken. The idea might be good. The way it was tested was not.",
        ],
      },
      {
        heading: "Why editing the winner is the wrong move",
        paragraphs: [
          "Meta treats a change to an advert's creative as a significant edit, and a significant edit can send the ad set back into the learning phase. We have written about the learning phase separately, but the short version is that the system starts finding its feet again, and results are usually less steady while it does.",
          "There is a second problem. If you change the winner and results get worse, you do not know whether the new version is weaker, whether the learning reset caused it, or whether it was just a slow week. You have swapped something that worked for something you cannot read.",
          "So leave the working advert alone. Test the new idea next to it, not instead of it.",
        ],
      },
      {
        heading: "Meta's own tool for this",
        paragraphs: [
          "Ads Manager has a built-in A/B test. You duplicate a campaign, ad set or advert, change one thing, and Meta splits the audience into groups that do not overlap, so each person only sees one version. At the end it picks a winner by comparing the cost per result of each, and tells you how confident it is.",
          "Meta's own advice is to run a test for at least two weeks and up to thirty days, and to wait for the final result before picking a winner. Early results tend to swing about.",
          "The one catch for small accounts: splitting the audience also splits the delivery, and Meta notes that ad sets in a test can under-deliver if the audience is small. If your area is tight and your budget modest, keep the test to two versions rather than five.",
        ],
      },
      {
        heading: "Change one thing at a time",
        paragraphs: [
          "A test only tells you something if the two versions differ in one way. If the new advert has a different photo, a different headline and a different offer, and it wins, you have no idea which of the three did it, and you cannot use what you learned next time.",
          "Pick the thing you are most curious about and change only that.",
        ],
        bullets: [
          "The image or video. Usually the biggest lever, because it is what stops the scroll.",
          "The opening line. The first sentence people see before they tap to read more.",
          "The offer. A free quote, a fixed price, a seasonal deal, or nothing at all.",
          "Where it sends people. A form, your website, or a message.",
        ],
      },
      {
        heading: "Judge it on the thing you pay for",
        paragraphs: [
          "It is tempting to call a winner on clicks or likes, because those numbers move first. They are not what you are buying. An advert that gets twice the clicks and the same number of enquiries has not won anything.",
          "Judge on cost per enquiry, or whatever result the campaign is set to produce, and if you can, follow it one step further: which version's enquiries actually turned into work. A test that ends with a clear winner on paper but no difference in booked jobs is a tie.",
          "And accept that many tests end with no clear winner. That is a result too. It tells you the thing you changed does not matter much, and the next test should change something bigger.",
        ],
      },
      {
        heading: "When there is a winner",
        paragraphs: [
          "Move the budget to the winning version and let the losing one go. Then write down what you tested and what happened, so that six months from now you are not testing the same idea again.",
          "Keep a test running most of the time if the budget allows it. Every advert tires eventually, and the time to find its replacement is while it is still working, not after the enquiries have dried up.",
          "If you would like a second opinion on what to test next, get in touch.",
        ],
      },
    ],
  },
  {
    slug: "meta-instagram-ads-for-dentists-and-private-clinics",
    title: "Meta & Instagram Ads for Dentists and Private Clinics",
    description:
      "Dental ads answer to Meta's health rules and to the GDC. What the rules actually allow, what every ad and practice website needs, and what tends to work.",
    publishedAt: "2026-12-27",
    keywords: [
      "Facebook ads for dentists UK",
      "private clinic marketing UK",
      "dental practice advertising rules UK",
      "Instagram ads for dental practices",
    ],
    sections: [
      {
        paragraphs: [
          "Most advice about advertising a dental practice is either far too timid or quietly reckless. The timid version says healthcare is too regulated to bother. The reckless version shows you before-and-after smiles and urgent questions about the reader's teeth, and leaves you to find out which rules that breaks.",
          "The truth is in between. There are two sets of rules to follow, Meta's and the General Dental Council's, and once you know them there is plenty of room to advertise well. This guide is for UK dental practices and similar private clinics. It is not legal advice, and the GDC's own guidance is the thing to check before anything goes live.",
        ],
      },
      {
        heading: "Meta's rules: talk about the treatment, not the person",
        paragraphs: [
          "Meta does not allow adverts that assert or imply anything about the viewer's health. That is the rule that catches most healthcare ads, and it turns on wording. An advert about a treatment is fine. An advert that asks the reader about their own teeth is not.",
          "So \"Clear aligners now available in Leeds\" works, and \"Embarrassed by your crooked teeth?\" does not. The same goes for anything that suggests the reader should feel bad about how they look. We cover the detail, and the before-and-after problem, in our health and beauty guide, and it applies to dentistry in full.",
          "One more that catches practices out: Meta does not let you ask for health information in its lead forms without its permission. A form that asks which treatment someone is interested in is one thing. A form that asks about their symptoms or medical history is another, and that conversation belongs on the phone or in the surgery.",
        ],
      },
      {
        heading: "The GDC's rules: what every advert and website needs",
        paragraphs: [
          "The GDC publishes guidance on advertising for dental professionals, and it is short and practical. The parts that matter most for adverts and websites:",
        ],
        bullets: [
          "Your GDC registration number goes in your advertising material.",
          "Anyone named on the website as providing care should have their professional qualification, the country it was gained in, and their GDC number shown.",
          "The practice website should show the practice name and address, contact details, the GDC's contact details or a link to its site, your complaints procedure, and the date the site was last updated.",
          "Information has to be accurate and current, and claims have to be backed up. Nothing that sets unrealistic expectations of results.",
          "Do not call anyone a specialist unless they are on the GDC's specialist list for that field. Made-up titles like smile specialist are exactly the kind of thing the guidance warns against.",
        ],
      },
      {
        heading: "What actually works within the rules",
        paragraphs: [
          "The adverts that do well for practices are usually the plainest ones, because what patients want to know is plain. Are you taking new patients? What do you offer? Roughly what does it cost? How soon can I be seen?",
          "If you have availability for new patients, that is often the strongest message you have, and it needs no claims at all. Say it clearly, say where you are, and make booking easy.",
          "For treatments people research before they commit, such as implants, aligners or whitening, explain the process rather than promising the result. What happens at the consultation, how many visits it usually takes, what it costs or how pricing works, and whether finance is available. If you advertise finance, the consumer credit advertising rules apply too, so check those before mentioning it.",
          "Show the practice and the people. Photos of the surgery, the team and the reception area do a lot to reassure an anxious patient, and they sit comfortably inside every rule above.",
        ],
      },
      {
        heading: "The bit that decides whether the ads pay",
        paragraphs: [
          "Practices often blame the adverts when the real gap is what happens after someone enquires. A message that waits until the next day for a reply, or a phone that rings out at lunchtime, loses patients the adverts have already paid for.",
          "Decide who answers enquiries, how fast, and what they say. Track which enquiries become booked consultations and which consultations become treatment. That tells you which adverts are worth keeping far more reliably than anything in Ads Manager.",
          "If you would like help putting a compliant campaign together for your practice, get in touch.",
        ],
      },
    ],
  },
  {
    slug: "marketing-when-you-have-no-time-the-one-hour-week",
    title: "Marketing When You Have No Time: The One-Hour Week",
    description:
      "No time is one of the commonest reasons marketing gets left. One hour a week, split four ways, covers what actually brings in work. Here is how to spend it.",
    publishedAt: "2026-12-26",
    keywords: [
      "small business marketing no time",
      "simple marketing routine small business",
      "marketing plan for busy business owners",
      "how much time to spend on marketing",
    ],
    sections: [
      {
        paragraphs: [
          "For a lot of small businesses, the reason the marketing does not get done is not money. It is time. The work itself fills the week, the admin fills the evenings, and marketing becomes something that happens in a burst every few months when the diary looks thin.",
          "The bursts are the problem. A quiet month is usually the result of marketing that stopped two months earlier, and by the time you notice, you are starting from cold. A small amount done every week beats a lot done occasionally, and an hour is enough if it goes on the right things.",
        ],
      },
      {
        heading: "Fifteen minutes: reviews",
        paragraphs: [
          "Start with the things other people are already reading. Reply to any new reviews on your Google listing and anywhere else customers leave them, good and bad. A short, specific thank-you is enough for a good one. We have written separately about how to answer a bad one.",
          "Then ask. Think of the customers whose jobs went well this week and send each one a short message with a direct link to leave a review. Asking within a few days of the job, while they still remember it, is the single habit that does most to keep a listing looking alive.",
        ],
      },
      {
        heading: "Fifteen minutes: one good photo, posted twice",
        paragraphs: [
          "Pick the best piece of work you did this week and post one photograph of it, with a sentence about what the job was and where. Put it on your Google listing and on whichever social account your customers actually use.",
          "One real photo of real work beats a week of filler posts. It does not need editing or a clever caption. It needs to be yours, recent, and clear enough that someone can see what you do. If you never remember to take the photo, that is the habit to fix first: one picture at the end of every job, before you pack up.",
        ],
      },
      {
        heading: "Fifteen minutes: follow up",
        paragraphs: [
          "This is where most of the money is, and it is the part most often skipped. Go through every quote you sent in the last fortnight that has not had an answer, and send a short, friendly follow-up. Plenty of people mean to reply and simply forget, and a polite nudge reaches them before a competitor does.",
          "Then look further back. Who did you do work for six or twelve months ago that will need it again: a service, an inspection, a seasonal job? A short message to say you have availability coming up costs nothing and goes to people who already trust you.",
        ],
      },
      {
        heading: "Fifteen minutes: check the numbers",
        paragraphs: [
          "Finish by looking at what came in. How many enquiries this week, where they came from, and how many turned into work. If you are running adverts, check what they spent and whether that spend matches the enquiries you can actually trace to them.",
          "You are not trying to produce a report. You are trying to notice early when something changes, so that a quiet spell shows up as a dip in enquiries this week rather than an empty diary next month.",
        ],
      },
      {
        heading: "What to drop to make room",
        paragraphs: [
          "An hour only works if it replaces things, not if it is piled on top. The usual candidates are the jobs that feel like marketing but rarely bring in work: posting every day because someone said you should, chasing followers, redesigning the logo, and answering every sales call from people offering to do your marketing for you.",
          "Do the hour every week, at the same time if you can, and let the rest go. It will not feel like much on any given week. Over a year it is fifty-odd weeks of reviews answered, work shown, quotes chased and numbers watched, which is more than most of your competitors will manage.",
          "If you would rather hand some of it over, we can help. Get in touch.",
        ],
      },
    ],
  },
  {
    slug: "where-did-that-customer-come-from",
    title: "Where Did That Customer Come From? Tracking Enquiries Without Software",
    description:
      "Most small businesses cannot say which marketing brings in the work, so the budget follows whatever feels busiest. A simple way to find out, starting this week.",
    publishedAt: "2026-12-25",
    keywords: [
      "how to track where customers come from",
      "lead source tracking small business",
      "where did you hear about us",
      "track enquiries small business UK",
    ],
    sections: [
      {
        paragraphs: [
          "Ask most small business owners where their work comes from and you get a confident answer that turns out to be a feeling. Facebook feels busy because the notifications never stop. The website feels quiet because nobody mentions it. Word of mouth gets the credit for everything else.",
          "Then the marketing budget follows the feeling, and nobody knows whether it should. You do not need software to fix this. You need to write one thing down for every enquiry, and to make it easier to get the answer right.",
        ],
      },
      {
        heading: "Ask, but do not rely on the answer alone",
        paragraphs: [
          "The obvious starting point is to ask every new enquiry how they found you. Do it, every time, and write the answer down straight away rather than trying to remember it at the end of the week.",
          "But treat the answer with some caution. People genuinely do not remember. \"Google\" can mean a search ad, your free Google listing, a review, or the map. \"Facebook\" can mean your advert, a friend sharing your post, or a local group where someone recommended you. And plenty of people saw you in two places before they rang, and will name whichever one comes to mind.",
          "So ask a slightly better question. Instead of how did you hear about us, try what made you get in touch today. The answer is usually more specific, and the thing that tipped them over is the thing worth knowing.",
        ],
      },
      {
        heading: "Give each channel its own front door",
        paragraphs: [
          "The more reliable answer comes from making each channel arrive in a different way, so you can tell them apart without asking anyone anything.",
        ],
        bullets: [
          "Tag your links. Add UTM tags to the end of every link you put in an advert, a social profile or an email, so your website analytics can show which one a visitor came through. Meta and Google both let you add these to an advert's link when you set it up.",
          "Use a separate form or landing page for paid adverts, so an enquiry through it can only have come from the advert.",
          "If phone calls matter, a tracking number for each channel tells you which one made the phone ring. We have covered how that works for Google Ads separately.",
          "Use an offer or a name that only appears in one place. If the leaflet says to mention the leaflet, you will know.",
        ],
      },
      {
        heading: "One sheet, five columns",
        paragraphs: [
          "None of this is any use unless it ends up in one place. A spreadsheet is fine, as long as everyone who takes enquiries fills it in.",
        ],
        bullets: [
          "The date the enquiry came in.",
          "Who it was, and what they wanted.",
          "Where they came from: what they said, and what the tag, form or number showed, if those disagree.",
          "Whether it turned into a job.",
          "What the job was worth.",
        ],
      },
      {
        heading: "What to do with it at the end of the month",
        paragraphs: [
          "Once a month, add up each channel: how many enquiries, how many became work, and what that work was worth. Put what you spent on each one next to it. This is the point where the feeling usually meets the numbers, and the two do not always agree.",
          "Be patient with what it shows. One month is a small sample, and a channel that brings fewer enquiries can still be the one bringing the best jobs. The second and third months are where it gets useful, because a pattern that holds for three months is worth acting on.",
          "And keep it going. The point is not one tidy report. It is being able to answer, at any time, which of the things you pay for is actually paying for itself.",
        ],
      },
      {
        heading: "Start with the next enquiry",
        paragraphs: [
          "You do not need to set all of this up before you begin. Start a sheet today, ask the question on the next call, and add the link tags the next time you change an advert. Within a few weeks you will know more about where your work comes from than most businesses ever find out.",
          "If you would like help setting up the tracking properly on your adverts and website, get in touch.",
        ],
      },
    ],
  },
  {
    slug: "why-your-business-emails-land-in-spam",
    title: "Why Your Business Emails Land in Spam",
    description:
      "SPF, DKIM and DMARC in plain English, what Gmail now expects from senders, and the habits that quietly get a good business mailbox treated as a spammer.",
    publishedAt: "2026-12-24",
    keywords: [
      "business emails going to spam",
      "SPF DKIM DMARC explained small business",
      "why are my emails going to junk",
      "email deliverability small business UK",
    ],
    sections: [
      {
        paragraphs: [
          "A customer says they never got your quote. You check, and it went: it is sitting in their spam folder. It happens to perfectly legitimate businesses all the time, and it is rarely about the words in the email. It is usually about whether the receiving server can prove the email really came from you, and what your address has been doing lately.",
          "Both of those are fixable, and neither needs a technical background.",
        ],
      },
      {
        heading: "Three records that prove an email is yours",
        paragraphs: [
          "Anyone can type your address into the From line of an email. The receiving server has no way of knowing it was really you unless your domain publishes some proof. That proof is three small text records in your domain's DNS settings.",
        ],
        bullets: [
          "SPF lists which servers are allowed to send email for your domain. If your email comes from your email provider's servers and they are on the list, it passes.",
          "DKIM adds a signature to each email that only your provider can create. The receiving server checks it against a public key on your domain, which proves the email was not altered on the way.",
          "DMARC tells receiving servers what to do when an email claiming to be from you fails those checks, and where to send reports about it. Even the gentlest setting, which only asks for reports, counts as having one.",
        ],
      },
      {
        heading: "What Gmail now expects",
        paragraphs: [
          "Google publishes its rules for anyone sending to Gmail addresses, and they have got stricter. Every sender is expected to have SPF or DKIM set up. Anyone sending close to 5,000 messages a day to personal Gmail accounts counts as a bulk sender, and needs all three, a one-click unsubscribe on marketing email, and a spam complaint rate kept below 0.3%. Google's own advice is to aim for under 0.1%.",
          "Most small businesses are nowhere near the bulk threshold, but the direction is clear. Email without authentication is increasingly treated as suspect, and Google has said it is stepping up enforcement against email that does not follow its guidelines.",
          "The practical step is simple: ask whoever provides your email, or look in its help pages, for the exact SPF, DKIM and DMARC records it wants you to add, and add them where your domain's DNS is managed. Then send a test to a Gmail address and use the option to show the original message, which says whether each check passed.",
        ],
      },
      {
        heading: "The habits that get a good address marked as spam",
        paragraphs: [
          "Records prove who you are. They do not make people want your email. A mailbox can be perfectly set up and still get flagged because of how it is used.",
        ],
        bullets: [
          "Sending to addresses that do not exist. Lists scraped or bought, old addresses that have closed, typos nobody corrected. Every bounce tells the receiving servers you do not know who you are writing to.",
          "Sending to people who never asked. If enough recipients press the spam button, it does not matter how good the email was. A small number of complaints goes a long way.",
          "Sending a lot more than usual, very quickly. A mailbox that normally sends twenty emails a day and suddenly sends five hundred looks exactly like a mailbox that has been hacked.",
          "Retrying addresses that have already refused. A server that keeps knocking after being told no gets treated worse, not better.",
        ],
      },
      {
        heading: "Keep the address your customers rely on safe",
        paragraphs: [
          "Your main business address carries your quotes, invoices and replies to enquiries. If your email provider restricts it, all of those stop at once, and getting it switched back on can take days.",
          "So keep that address for the email people expect from you. Anything sent in volume, whether that is a newsletter to customers who signed up or any kind of outreach, is better sent through a separate domain or a service built for that kind of email, so that a problem there never reaches the mailbox your customers are waiting to hear from.",
        ],
      },
      {
        heading: "A ten-minute check",
        paragraphs: [
          "Look up your domain's DNS records and confirm SPF, DKIM and DMARC are all there. Send yourself a test to a Gmail account and check the original message says all three passed. Then think about what your address actually sends in a normal week, and whether any of it could be the reason a quote ended up in someone's junk folder.",
          "If you would like a hand checking your setup, get in touch.",
        ],
      },
    ],
  },
  {
    slug: "meta-instagram-ads-for-electricians",
    title: "Meta & Instagram Ads for Electricians",
    description:
      "Emergencies belong on Google. Meta is for the planned work: EV chargers, consumer units, rewires and landlord certificates. How to advertise each one properly.",
    publishedAt: "2026-12-23",
    keywords: [
      "Facebook ads for electricians UK",
      "how to get electrical work leads",
      "Instagram ads for electricians",
      "EV charger installer marketing",
    ],
    sections: [
      {
        paragraphs: [
          "Most electricians who try Facebook ads start with the emergency callout, because that is the work that feels urgent. It is also the work Meta is worst at. Somebody whose lights have just gone out is not scrolling Instagram, they are searching on Google or ringing whoever a neighbour recommends.",
          "Meta is good at something else: putting a job in front of people before they knew they wanted it. For an electrician that means the planned work, and there is more of it than most adverts suggest.",
        ],
      },
      {
        heading: "Three customers, three different adverts",
        paragraphs: [
          "An electrician's customers broadly split three ways, and each one needs a different message.",
        ],
        bullets: [
          "The homeowner planning something: an EV charger, a new consumer unit, a rewire, outside lights, extra sockets in a kitchen. They have time to think, they compare, and they want to see your work before they ring.",
          "The landlord: they need the electrics inspected on a schedule, they want it done without fuss, and they will come back every time if you make it easy.",
          "The emergency: no power, a tripping circuit, a burning smell. They need someone now, and they will mostly find you on Google rather than on Meta.",
        ],
      },
      {
        heading: "Planned work is where Meta earns its money",
        paragraphs: [
          "Planned jobs suit social adverts because the decision is visual and unhurried. Someone who has just bought an electric car is already wondering where a charger would go, whether their supply can take it, and what it will look like on the front of the house. An advert that shows a tidy install, with the cable run neatly and the unit placed sensibly, answers half of that before they have asked.",
          "So build the advert around real photographs of your own work. A clean consumer unit with every circuit labelled says more about how you work than any line of copy. Before-and-after shots of a rewire, with the walls made good, deal with the fear most people have about rewires, which is the mess.",
          "Pick one job per advert. An advert for EV chargers and an advert for consumer units will both do better than one advert listing everything you do, because each person only cares about their own job.",
        ],
      },
      {
        heading: "Landlords are the work that repeats",
        paragraphs: [
          "In England, private landlords have to have the electrical installation in their properties inspected and tested at least every five years. That makes landlords the closest thing an electrician has to a subscription: the same customer, the same job, on a timetable.",
          "There is no reliable way to target only landlords on Meta, so do not build a campaign that pretends there is. What works better is an advert aimed at your local area that speaks to landlords directly, with a clear promise about the things they actually care about: getting access arranged with the tenant, a report sent promptly, and any remedial work quoted clearly.",
          "Then keep the record. Every landlord job is a date, and four and a half years later it is a reminder. A simple email or text to a landlord before the next inspection is due will usually do more than any advert, because you are the person who did it last time.",
        ],
      },
      {
        heading: "What to put in every electrical advert",
        paragraphs: [
          "People are rightly cautious about who they let near their wiring, so the advert has to answer the question of trust before it asks for anything.",
        ],
        bullets: [
          "Your registration. If you are registered with a competent person scheme, say so, and say which one. Customers increasingly know to ask.",
          "Your area, named. A town or a list of postcodes stops you paying for clicks from people you will never drive to.",
          "Real photos of your own work, not stock images of a stranger holding a screwdriver.",
          "An honest idea of price. You do not have to quote, but saying what a job usually involves, or that you give a fixed price after a visit, filters out people expecting something impossible.",
          "One clear next step: a call, a message, or a short form. Not all three competing for attention.",
        ],
      },
      {
        heading: "Leave the emergencies to Google",
        paragraphs: [
          "None of this means ignoring emergency work. It means putting it where those customers look. Keep your Google Business Profile complete and current, make sure your hours and phone number are right, and if you want to pay for emergency calls, Google Ads is the place to do it.",
          "Then let Meta do the slower, steadier job: building the pipeline of planned installs and repeat landlord work that keeps the diary full in the weeks when nothing breaks.",
          "If you would like help setting that up properly for your area, get in touch.",
        ],
      },
    ],
  },
  {
    slug: "google-ads-for-trades-whats-different-from-meta",
    title: "Google Ads for Trades: What's Different From Meta",
    description:
      "On Meta you choose who sees you. On Google you choose which jobs you bid on. What that changes for a plumber, electrician or roofer setting up their first campaign.",
    publishedAt: "2026-12-22",
    keywords: [
      "Google Ads for tradesmen UK",
      "should a plumber use Google Ads",
      "Google Ads for trades",
      "Google Ads for electricians and plumbers",
    ],
    sections: [
      {
        paragraphs: [
          "Most of what we have written for trades is about Meta and Instagram, because that is where most trades start. But the person whose boiler has stopped is not scrolling Instagram. They are typing into Google, and a trade that only advertises on Meta is missing the customer who has already decided to buy.",
          "We have covered which platform suits which business elsewhere. This post assumes you have decided to try Google, and looks at what you have to think about differently once you are there.",
        ],
      },
      {
        heading: "Your keywords are a price list",
        paragraphs: [
          "On Meta you describe a person and Meta finds people like them. On Google you pick the words, and every word is effectively a type of job you are offering to pay for.",
          "That makes the first decision a commercial one, not a marketing one. A search for a boiler installation and a search for a dripping tap both come from homeowners in your area, but one job is worth many times the other. If they sit in the same campaign with the same budget, Google will happily spend most of it on whichever gets more searches, and that is usually not the one you want.",
          "So split them. Put the jobs you most want in their own campaign with their own budget, and decide deliberately how much, if anything, you will spend on the small ones. Many trades find the small jobs are worth having only because they lead to the big ones, and that is a fine reason, as long as it is a decision and not an accident.",
        ],
      },
      {
        heading: "The jobs you do not want cost the same per click",
        paragraphs: [
          "Every trade has searches that look right and are not: people looking for a course, a job, a part, a manual, or how to do it themselves. On Meta that kind of person mostly never sees you. On Google they type something close to your keywords and you pay when they click.",
          "This is what negative keywords are for, and the list is worth writing before the campaign goes live, not after the first month's bill. Then read the search terms report regularly, because it shows the actual words people typed, and it is the only honest record of what you bought.",
        ],
      },
      {
        heading: "Your area matters more than your audience",
        paragraphs: [
          "Meta targeting is mostly about the person. Google targeting for a trade is mostly about the map, and the default settings are looser than most people assume.",
          "Out of the box, Google can show your ad to people who are interested in your area as well as people who are in it. For a holiday cottage that makes sense. For an electrician it can mean paying for clicks from someone two counties away who will never book you. Check the location option, set the radius to the area you will actually drive to, and remember that a tighter area means fewer searches, so do not draw it so small that there is nothing left to bid on.",
        ],
      },
      {
        heading: "The conversion is a phone call",
        paragraphs: [
          "On Meta a trade usually collects a form. On Google, especially for anything urgent, the customer wants to ring, and a lot of them will do it straight from the ad without ever seeing your website.",
          "That changes two things. First, the number on the ad has to be answered. If calls go to voicemail during working hours, the ad is paying to generate missed calls. Second, you need to count calls properly, or the account will look as if it is producing nothing while your phone is ringing. Google can track calls from the ad itself and from your website, but each one needs setting up, and deciding what counts as a real call is part of that job.",
          "Then match the ad schedule to when someone can pick up. If nobody answers at night, either turn the bids down overnight or have a plan for the calls that come in.",
        ],
      },
      {
        heading: "Send each job to its own page",
        paragraphs: [
          "A Meta ad often sends people to a general page or a form. On Google, the person searched for one specific thing, and they want to land on a page about exactly that thing.",
          "Someone searching for an emergency electrician should land on a page that says emergency electrician, your area, and a phone number they can tap, all without scrolling. Someone searching for an EV charger installation wants to see that you do them, roughly what is involved, and some photos of ones you have fitted. Sending both to your home page makes each of them hunt, and on a phone most will not bother.",
        ],
      },
      {
        heading: "Where to start",
        paragraphs: [
          "Keep the first campaign small and specific. One or two job types you genuinely want more of, a realistic area, a phone number that gets answered, calls tracked from day one, a negative keyword list, and a page for each job.",
          "Then give it a few weeks before judging it, read the search terms every week, and judge it on booked jobs rather than clicks. A campaign that gets fewer clicks but more of the right phone calls is the one that is working.",
          "If you would like a second pair of eyes on an account you already run, or help setting one up properly, get in touch.",
        ],
      },
    ],
  },
  {
    slug: "how-to-answer-a-bad-review",
    title: "How to Answer a Bad Review",
    description:
      "The reply is not for the person who wrote the review. It is for the next customer reading it. What to write, what never to write, and when to stay out of it.",
    publishedAt: "2026-12-21",
    keywords: [
      "how to respond to a bad review UK",
      "replying to negative Google reviews",
      "how to answer a one star review",
      "responding to bad reviews small business",
    ],
    sections: [
      {
        paragraphs: [
          "A one-star review lands and the instinct is to answer it immediately, to the person who wrote it, explaining exactly why they are wrong. That reply almost always does more damage than the review did.",
          "We have written before about why a bad review is not the disaster it feels like, and why a profile of nothing but five stars reads as suspicious. This is the practical half: what to actually type in the box.",
        ],
      },
      {
        heading: "You are not writing to them",
        paragraphs: [
          "Get this one thing right and most of the rest follows. The person who left the review has, usually, already decided what they think of you. Your reply is very unlikely to change their mind.",
          "The people your reply is actually for are the dozens who will read it over the next two years while deciding whether to ring you. They are not checking whether you were right. They are checking how you behave when something goes wrong, because one day the thing going wrong might be their job.",
          "So write every reply for that reader. Calm, specific, brief, and slightly more generous than the review was.",
        ],
      },
      {
        heading: "Wait before you write anything",
        paragraphs: [
          "Leave it a few hours, or until the next morning. A reply written while you are still annoyed reads as annoyed, however carefully you think you have worded it.",
          "Use the time to find out what actually happened. Check the job, the dates, the messages, and ask whoever was there. A surprising number of bad reviews turn out to be partly right, and you want to know that before you write a reply that confidently says otherwise.",
        ],
      },
      {
        heading: "The shape of a good reply",
        paragraphs: [
          "Most good replies are four or five sentences and follow roughly the same pattern.",
        ],
        bullets: [
          "Thank them for taking the time, and mean it. It costs nothing and it sets the tone for everyone reading.",
          "Acknowledge the specific thing that went wrong, in plain words. Not a general apology for any inconvenience — the actual thing.",
          "Say what you have done about it, or what you are going to do. This is the part that sells, because it shows the next customer the problem gets fixed.",
          "Offer to put it right directly, with a real way to reach you, and invite them to get in touch.",
          "Sign it with a name. A reply from Dan reads like a person; a reply from The Management reads like a policy.",
        ],
      },
      {
        heading: "What never to write",
        paragraphs: [
          "Some replies turn a bad review into a worse one.",
        ],
        bullets: [
          "Anything about the customer personally. Their address, what they were charged, what was said on a call, anything about their circumstances. Apart from looking spiteful, putting a customer's details in a public reply can be a data protection problem in its own right.",
          "Sarcasm, or anything that would read badly if it were screenshotted. Assume it will be.",
          "A line-by-line rebuttal. Even when you are right on every point, a long argument in public reads as defensive, and the reader stops caring who was right.",
          "The same pasted reply on every review. People read several, and a copied apology looks like nobody read the complaint.",
          "Promising something you will not do. \"We will be in touch\" followed by silence is worse than no reply at all, because now it is on the record.",
        ],
      },
      {
        heading: "When the review is unfair, or not a customer at all",
        paragraphs: [
          "Sometimes the review is from somebody you have never served, or from a competitor, or it is about a completely different business with a similar name.",
          "Google lets you flag a review that breaks its policies — fake engagement, off-topic content, conflicts of interest and the like. Flag it, and accept that Google decides. A genuine customer's honest bad experience is not against the rules, however much it stings, and will almost certainly stay up.",
          "Reply to it anyway while you wait, and keep it short and factual: you cannot find a record of them as a customer, and you would like them to get in touch so you can look into it. That reads as reasonable to every other reader, and it does not depend on anyone believing your side of an argument.",
        ],
      },
      {
        heading: "The short version",
        paragraphs: [
          "Wait. Find out what happened. Then write four calm sentences for the stranger reading it next year: thanks, the specific thing, what you did about it, how to reach you.",
          "Do that consistently and the bad reviews stop being the worst thing on your profile. They become the clearest evidence that when something goes wrong, you deal with it — which is the thing most customers are actually trying to find out.",
        ],
      },
    ],
  },
  {
    slug: "meta-instagram-ads-for-roofers",
    title: "Meta & Instagram Ads for Roofers",
    description:
      "Roofing has a trust problem it did not create, and every advert has to get past it. What to show, when to spend, and why the photographs matter more here.",
    publishedAt: "2026-12-15",
    keywords: [
      "Facebook ads for roofers UK",
      "roofing leads UK",
      "how to get roofing work",
      "marketing for roofing companies",
    ],
    sections: [
      {
        paragraphs: [
          "Roofing advertising has a problem that most trades do not, and pretending otherwise wastes money: a good number of the people seeing your advert have been warned about roofers.",
          "Not about you. About the man who knocked on their mother's door, said he had noticed some slipped tiles from the road, and took eight hundred pounds for an afternoon's work nobody can see. Every advert you run is read through that, and the ones that work are the ones that answer it before it is asked.",
        ],
      },
      {
        heading: "Advertise against the suspicion, not around it",
        paragraphs: [
          "The instinct is to sound as confident as possible. That is the wrong instinct, because confidence is exactly what the doorstep caller sounds like too.",
          "What separates you is checkable detail. A company name somebody can look up. A real address, not just a town. How long you have been going. Who you are registered or vetted with. A landline alongside the mobile. Photographs of the van with the name on it.",
          "None of that is exciting and all of it is the point. You are not trying to look impressive. You are trying to look like a business that could be found again in two years, which is the single thing the doorstep caller cannot fake.",
        ],
      },
      {
        heading: "The photographs are worth more here than in any other trade",
        paragraphs: [
          "Most customers have never seen their own roof. They cannot see the work before it happens, they cannot inspect it afterwards, and they are being asked to take an expensive problem on trust.",
          "Which makes a photograph from up there the most valuable thing in your advertising. Pictures from the ladder or a drone, of the actual defect and the actual repair, do a job no amount of copy can. They prove you went up, they prove there was a problem, and they show somebody what their own roof might look like.",
          "Film the survey as well as the finish. A thirty-second clip of someone walking the roof, pointing at the cracked flashing and explaining what it will do if it is left, is worth more than a polished advert — because it is the thing the customer cannot do themselves.",
        ],
      },
      {
        heading: "Storms are a spike, not a strategy",
        paragraphs: [
          "After a bad blow the phone rings on its own, and every roofer in the county is suddenly advertising to the same anxious people at the same time. Costs rise, and so does the competition from firms that only exist in the fortnight after a storm.",
          "So treat the storm weeks as the moment you are already busy, and spend your advertising attention on the rest of the year: the planned work, the flat roof that needs replacing before next winter, the moss, the gutters, the full re-roof somebody is saving for.",
          "If you do advertise during a storm, be specific about what you can actually do and when. \"Emergency repairs, usually within 48 hours\" is believable. \"Same day callout\" during the worst week of the year usually is not, and a missed promise in a week like that is how reviews go wrong.",
        ],
      },
      {
        heading: "Be specific about the money",
        paragraphs: [
          "Roofing prices vary enormously by job, which is the usual reason given for saying nothing at all. Say something anyway, because silence is where the suspicion lives.",
          "A free survey with no obligation. A written, itemised quote rather than a figure over the phone. A fixed price before any work starts. No deposit until materials are ordered, or whatever your actual terms are. If you offer a workmanship guarantee, say how long it runs and what it covers, because a guarantee nobody explains sounds like a sales line.",
          "These cost you nothing to say and they are precisely the reassurances the doorstep caller will not give.",
        ],
      },
      {
        heading: "What to run, and where it should land",
        paragraphs: [
          "Paid social suits the planned work: the person who has noticed a damp patch and is thinking about it rather than searching yet. Emergency work mostly comes through search and through your Google listing, so make sure that side is in order before you spend heavily here — we have written separately about advertising for urgent jobs and about trade businesses generally.",
          "Wherever the advert points, the page it lands on should carry the same proof the advert did. Real photographs of real roofs in recognisable streets, the credentials, the written-quote promise, and a number that somebody answers. A roofing advert pointing at a thin page undoes its own work.",
        ],
      },
      {
        heading: "After the job is where the next one comes from",
        paragraphs: [
          "Roofing is not repeat business in the way servicing is. Somebody who has had a roof done does not need another for twenty years. What they do have is neighbours, and a street where the scaffolding was up for a week and everybody noticed.",
          "So ask for the review while the scaffolding is still there and the relief is fresh. Photograph the finished job from the street, not just the roof. And if the work is visible from the road, that house is now your best advert on that street for the next decade — which is worth more than most of what you could buy.",
        ],
      },
    ],
  },
  {
    slug: "should-you-bother-with-microsoft-ads",
    title: "Should You Bother With Microsoft Ads?",
    description:
      "The search network nobody mentions. Whether it is worth your time, the tool that makes testing it cheap, and the setting that quietly raises your budget.",
    publishedAt: "2026-12-14",
    keywords: [
      "Microsoft Ads worth it UK",
      "Bing ads for small business",
      "Microsoft Advertising UK small business",
      "import Google Ads to Microsoft Advertising",
    ],
    sections: [
      {
        paragraphs: [
          "Every so often somebody suggests you should be on Microsoft Ads, usually in a tone that implies you are missing something obvious. It is the network behind Bing, and it reaches people who never touch Google.",
          "The honest answer for most small businesses is: not yet, and here is the test that settles it in a fortnight for almost no effort.",
        ],
      },
      {
        heading: "What it actually is",
        paragraphs: [
          "Microsoft Advertising is search advertising on Bing, plus a few other places Microsoft supplies results to. It works much the way Google Ads does — keywords, ad groups, a search terms report, the lot — so if you can run one you can run the other.",
          "The audience is a great deal smaller than Google's, and it skews in a predictable direction, because Bing is the default search engine in Edge and on a freshly set up Windows machine. The people using it are disproportionately on a desktop, often a work computer, often with no strong opinion about which search engine they are using.",
          "That shapes who it suits, which we will come to.",
        ],
      },
      {
        heading: "The reason it is worth a look at all",
        paragraphs: [
          "Testing it is unusually cheap, because Microsoft will copy your Google campaigns across for you.",
          "There is a built-in import tool — Import, then Import from Google Ads — which signs into your Google account and brings the campaigns over. You can do a quick import on default settings, or use the advanced version to pick exactly which campaigns come, and you can set it to re-import on a schedule so the two stay roughly in step.",
          "So the work is not \"build a second advertising account\". It is twenty minutes and a budget decision. That changes the maths on whether it is worth finding out.",
        ],
      },
      {
        heading: "Four things the import does that you need to know",
        paragraphs: [
          "These are from Microsoft's own documentation, and the second one is the one that catches people.",
        ],
        bullets: [
          "Bids and budgets below Microsoft's minimums get raised. If a campaign sits under their floor the import lifts it by default, and campaigns below the minimum are not imported at all. Check what actually came across, and at what daily budget, before you walk away from it.",
          "Broad match negative keywords arrive as phrase match negatives, because Microsoft does not use broad match negatives. If your negative list is doing heavy lifting on Google — and it should be — some of it lands weaker than it left, so re-read it rather than assuming it transferred intact.",
          "Video campaigns do not bring their video files with them. YouTube's terms do not allow it, so the campaign structure arrives and the video does not. You upload that yourself.",
          "Conversion tracking is a separate job. Microsoft uses its own tag, and importing campaigns does not bring your Google conversion setup with them. An imported account with no tag is exactly as blind as a Google account with no tag, which is to say pointless.",
        ],
      },
      {
        heading: "Who it actually suits",
        paragraphs: [
          "Given who is on it, Microsoft Ads tends to be worth more to some businesses than others.",
          "It suits work-hours, desktop, business-to-business searching — commercial services, trade suppliers, professional services, anything somebody looks up from an office. It suits an older customer base. And it suits anybody whose Google campaigns are already profitable and capped by how many people are searching, rather than by budget.",
          "It suits you a great deal less if your customers are overwhelmingly on a phone, in the evening, or if you are a local trade in a small town where the total search volume on Bing may be a handful of people a month. There is a real floor below which a second platform is not worth the attention it takes, even at twenty minutes to set up.",
        ],
      },
      {
        heading: "How to judge it after a fortnight",
        paragraphs: [
          "Set a small daily budget — genuinely small, a fraction of what Google gets — make sure the conversion tag is in and firing, and leave it alone for two weeks.",
          "Then look at one number: cost per enquiry, against what Google is giving you over the same period. Not clicks, not impressions, not the click price, which tells you nothing on its own. If enquiries are coming in at a comparable cost, it is a free bit of extra reach and you should keep it. If there is not enough volume to produce enquiries at all, you have your answer and it cost you very little to get.",
          "Do not judge it on the first week. A new account on any platform spends its early days working out who to show the ad to.",
        ],
      },
      {
        heading: "The honest order",
        paragraphs: [
          "Get Google working first. Proper conversion tracking, a landing page that converts, negatives doing their job, campaigns built around what you actually sell. A second platform does not fix a first platform that is not set up right — it just doubles the places where the same problem is costing you money.",
          "Once Google is genuinely working and you have run out of people to show the ad to, Microsoft Ads is a sensible next twenty minutes. Before that, it is a distraction wearing the costume of a growth opportunity.",
        ],
      },
    ],
  },
  {
    slug: "an-email-list-is-the-only-audience-you-own",
    title: "An Email List Is the Only Audience You Own",
    description:
      "Followers, rankings and ad accounts are all rented, and the rent goes up. A list of your past customers is the one audience that nobody else can take away.",
    publishedAt: "2026-12-13",
    keywords: [
      "email marketing small business UK",
      "should a small business do email marketing",
      "customer list marketing local business",
      "email past customers UK",
    ],
    sections: [
      {
        paragraphs: [
          "Everything a small business uses to reach people is rented. Your followers belong to a platform that decides how many of them see you. Your search position belongs to Google and changes when Google feels like it. Your ad account belongs to Meta and can be switched off on a Tuesday with no warning and no number to ring.",
          "An email list is the exception. It is a file of people who have said you can contact them, it sits with you, and nobody can adjust it, throttle it or disable it.",
          "That is the entire argument, and it is a strong one. What follows is the much less glamorous question of what a plumber or a barber or a garage should actually do about it.",
        ],
      },
      {
        heading: "You already have a list. It is just not written down.",
        paragraphs: [
          "Most small businesses think building a list means a pop-up offering ten per cent off. It does not. It means writing down the people who have already paid you.",
          "They are in your phone, in your WhatsApp, on paper invoices, in the booking system, in a spreadsheet somebody started in 2023. Every one of them is a person who has already decided you are worth paying, which makes them worth more than any stranger an advert could reach.",
          "Getting them into one place is a boring afternoon, and it is the highest-value boring afternoon available to most businesses. If you run a CRM, it does this as you go, which is most of the point of having one.",
        ],
      },
      {
        heading: "Do not send a newsletter",
        paragraphs: [
          "The reason most small business email marketing dies is that somebody decides to produce a monthly newsletter. Three go out, the fourth is late, the fifth never happens, and the conclusion drawn is that email does not work.",
          "Nobody wants a newsletter from a garage. What they want is to be told something that affects them.",
        ],
        bullets: [
          "Your MOT is due next month — here are the slots we have left.",
          "It has been six months since your last cut and I have had a cancellation on Thursday.",
          "Your boiler service is due. Same price as last year.",
          "We are closed from the 24th, so if you need anything before Christmas it is this week.",
          "We have started doing X. You had Y done last year and this goes with it.",
        ],
      },
      {
        heading: "The one that actually makes money",
        paragraphs: [
          "Of all of those, the reminder is the one that pays for everything else.",
          "Any business with work that recurs on a predictable clock has money sitting in its own records. MOTs, services, gas safety certificates, boiler servicing, trims, treatments, annual checks. The customer is not refusing to come back. They have simply forgotten, and they will go to whoever reminds them first.",
          "A reminder is not a marketing email in any sense the recipient resents. It is a useful message about a thing they need to do, from the person who did it last time. The open rates on these are not comparable to anything else you will send, because they are not really advertising.",
          "If you do nothing else in this entire article, go through last year's jobs, find the ones that recur, and put the reminders in a calendar."
        ],
      },
      {
        heading: "The permission bit, briefly",
        paragraphs: [
          "UK rules treat two groups differently: people who have bought from you, and people who have not. The rules for contacting your own customers about similar work are more relaxed than the rules for emailing strangers, but there are conditions attached and getting them wrong is not a small thing.",
          "The practical version: every message needs an obvious way to unsubscribe, you honour it immediately, and you do not buy lists. Beyond that, read our piece on consent wording, and if you are doing anything at scale take ten minutes of proper advice rather than guessing from a blog post, including this one.",
        ],
      },
      {
        heading: "How to actually get it going",
        paragraphs: [
          "Start with the people you already have, not with growing the list.",
        ],
        bullets: [
          "Put every past customer in one place, with what they had done and when.",
          "Find the jobs that recur and set the reminders. That is the whole system for a lot of businesses.",
          "Add an email field to your enquiry form if it is not there, and ask for it at the point of booking, where people give it willingly.",
          "Send plain text that looks like it came from a person, because it did. A designed template with a header image reads as a marketing email and gets treated as one.",
          "Send from your own name and address, not info@, and let people reply. Some of them will, and a reply is a booking.",
        ],
      },
      {
        heading: "When it is not worth it",
        paragraphs: [
          "If your work genuinely never recurs and never gets recommended — a one-off job somebody has once in a lifetime — then a list will not do much for you, and you are better off putting the time into reviews and into being found when the next person needs you.",
          "For everyone else, the list is the asset that keeps working when the ad account is off, the rankings slip or the algorithm changes its mind. It costs nothing to own and it is the only part of your marketing that nobody else controls.",
        ],
      },
    ],
  },
  {
    slug: "meta-instagram-ads-for-plumbers-and-heating-engineers",
    title: "Meta & Instagram Ads for Plumbers and Heating Engineers",
    description:
      "A boiler breakdown and a new boiler are two different customers who will never answer the same advert. How to advertise both without wasting the budget.",
    publishedAt: "2026-12-12",
    keywords: [
      "Facebook ads for plumbers UK",
      "marketing for heating engineers",
      "how to get boiler installation leads",
      "plumber advertising ideas UK",
    ],
    sections: [
      {
        paragraphs: [
          "Most plumbing and heating businesses are really two businesses sharing a van. There is the emergency work — no hot water, a leak under the sink, a boiler that has gone out on the coldest night of the year. And there is the planned work: a new boiler, a bathroom, a system flush, a landlord certificate.",
          "They are different customers wanting different things on different timescales, and the single most common mistake is running one advert at both of them.",
        ],
      },
      {
        heading: "The two customers, and why one advert cannot do both",
        paragraphs: [
          "The emergency customer is not browsing. They have a problem right now, they are going to ring somebody in the next ten minutes, and they will ring whoever looks available and local. They are not going to read anything. Paid social is honestly not where most of them are — they are searching — but retargeting and a well-maintained Google listing will catch some of them.",
          "The planned customer is the opposite. Somebody thinking about replacing a fifteen-year-old boiler will take weeks over it, get two or three quotes and talk to their partner about it. That person is absolutely on Facebook and Instagram, and they can be reached long before they start searching, which is the whole advantage of paid social for this trade.",
          "So the honest split is: let search handle the emergencies, and use Meta for the work people think about first.",
        ],
      },
      {
        heading: "Where the money actually is",
        paragraphs: [
          "A blocked sink and a full boiler installation are both plumbing, and one of them is worth perhaps twenty times the other. If you advertise \"plumbing services\" you will get the cheap jobs, because the cheap jobs are the ones people go looking for casually.",
          "Advertise the specific expensive thing. Boiler installations. Full bathroom fits. Heating system upgrades. Landlord gas safety certificates, which are legally required and recur every year. Name the job in the advert and you filter the enquiries before they arrive.",
          "That also means fewer leads, and that is the point. Ten enquiries about blocked drains is a worse month than two boiler enquiries.",
        ],
      },
      {
        heading: "Advertise before the cold snap, not during it",
        paragraphs: [
          "The first properly cold week of the year is when every boiler in the country gets switched on and the broken ones announce themselves. It is also when every heating engineer in your town is flat out and nobody is answering the phone.",
          "Which means the worst time to start advertising is the moment you want the work. Campaigns take time to settle, and you will be bidding against every competitor at once.",
          "Start earlier, in the mild weeks, with the planned work — services, upgrades, the boiler that is limping. People who get their boiler serviced in September are people who did not want to be ringing round in December. That is also exactly the customer who buys a new boiler from you later.",
        ],
      },
      {
        heading: "What to put in the advert",
        paragraphs: [
          "This is a trade where trust is most of the decision, because you are asking to be let into someone's house.",
        ],
        bullets: [
          "Your Gas Safe registration. If you are on the register, say so and show the number. It is the single strongest credential in the trade and a surprising number of adverts leave it out.",
          "You, or your engineers, actually in shot. A face in a branded polo does more than a stock photo of a boiler ever will.",
          "The van. A clean sign-written van outside a normal house says local, real and established in about half a second.",
          "Real jobs. The old boiler out, the new one in, the pipework tidy. Take the photo before you pack up — nobody ever goes back for it.",
          "How long it takes. \"Most boiler swaps done in a day\" answers the thing they are actually worried about, which is not the price, it is the disruption.",
        ],
      },
      {
        heading: "Say something about price",
        paragraphs: [
          "Nobody expects a fixed figure for a boiler installation, and you cannot give one without seeing the house. But total silence sends people to whoever will give them a number.",
          "A genuine starting price works. So does the thing that costs nothing: say that the quote is free, that it is a fixed price before any work starts, and that there is no charge if they decide against it. Most people's real fear is not the cost of the boiler, it is being ambushed by the bill.",
        ],
      },
      {
        heading: "If you advertise finance, you have to declare it",
        paragraphs: [
          "Plenty of heating firms offer finance on a new boiler, and it is a genuinely useful thing to advertise. But an advert that mentions credit falls under Meta's special ad categories, which have to be declared and which restrict how precisely you can target.",
          "Get this wrong and the advert gets rejected, or worse, the account gets a mark against it. Declare it properly, and read our piece on special ad categories before you write anything that mentions monthly payments.",
        ],
      },
      {
        heading: "The part most plumbers skip",
        paragraphs: [
          "Every boiler you fit is a service due in twelve months and a customer who already trusts you. Most of that work is never asked for, because nobody wrote it down anywhere.",
          "A list of past customers and a reminder in the calendar is worth more than any advertising budget, and it costs nothing. The advertising is for finding the first job. Keeping the customer afterwards is where a plumbing business actually gets built.",
        ],
      },
    ],
  },
  {
    slug: "cost-per-click-is-the-number-everyone-quotes",
    title: "Cost Per Click Is the Number Everyone Quotes",
    description:
      "Ask what Facebook ads cost and you get a cost-per-click range. Here is why published ranges disagree so wildly, and which number to judge your ads on instead.",
    publishedAt: "2026-12-11",
    keywords: [
      "Facebook ads cost UK",
      "average cost per click Facebook UK",
      "what does a click cost Meta ads",
      "how to read advertising benchmarks",
    ],
    sections: [
      {
        paragraphs: [
          "Ask the internet what Facebook advertising costs in the UK and you will be handed a cost-per-click range within about four seconds. Ask three different sources and you will get three different ranges, often disagreeing by a factor of two or three, for the same country in the same year.",
          "That is not because some of them are lying. It is because a cost-per-click average is a number with almost nothing in it, and averaging it across every advertiser in a country produces a figure that describes nobody.",
          "Which does not make benchmarks useless. It makes them a thing you have to know how to read.",
        ],
      },
      {
        heading: "What is actually inside the average",
        paragraphs: [
          "A national CPC average is pooling a national clothing brand running retargeting at enormous volume with a plumber in Wakefield spending twelve pounds a day. It is pooling January with Black Friday. It is pooling a brilliant video against a stock photo with text on it.",
          "Every one of those changes the number by more than the difference between the quoted ranges. So the average is real arithmetic over a real population, and it still tells you nothing about what your next click will cost, because you are not the population.",
          "This is also why the sources disagree. Each one is averaging a different set of accounts — their own clients, their own platform's users, whoever answered a survey — and those sets are not comparable. When you see two ranges that do not overlap, neither is wrong. They are measuring different rooms.",
        ],
      },
      {
        heading: "What a click leaves out",
        paragraphs: [
          "The bigger problem is that a click is not the thing you are buying.",
          "Two campaigns can have identical cost per click and be worlds apart. One sends people to a fast page that answers the question and has a form at the top; the other sends them to a slow homepage where they have to go hunting. Same click price, completely different business outcome.",
          "Cheap clicks can even be a warning. A very low CPC often means the ad is being shown to people who will tap anything, in placements nobody is paying attention to. You can buy clicks very cheaply indeed. Buying enquiries is harder.",
          "So a cost-per-click target is the wrong target. The metric that answers \"is this working\" is cost per enquiry, and behind that, cost per customer.",
        ],
      },
      {
        heading: "So why publish benchmarks at all",
        paragraphs: [
          "We publish cost-per-lead figures by industry, so it would be odd to argue nobody should quote numbers. The point is what a published range is for.",
          "A benchmark is a sanity check, not a target. It answers one question: am I in a completely different world from everybody else doing this? If a comparable business is seeing enquiries at a few pounds and yours are costing fifty, something is wrong and it is worth finding out what. If you are broadly in the same territory, the benchmark has done its job and you should stop looking at it.",
          "What a benchmark cannot do is tell you whether your advertising is working. Only your own numbers can do that, because only you know what a customer is worth to you.",
        ],
      },
      {
        heading: "When cost per click is worth looking at",
        paragraphs: [
          "It is a useful diagnostic, which is a different job from being a target.",
          "If your cost per enquiry has gone up, CPC tells you where to look. If clicks cost the same and fewer of them are turning into enquiries, the problem is after the click — the page, the form, the offer. If clicks have got more expensive and the same proportion still convert, the problem is before the click — the audience, the creative, the competition, the time of year.",
          "That is the whole of its value, and it is genuinely valuable. It splits the problem in half. It just does not tell you whether you have a problem in the first place.",
        ],
      },
      {
        heading: "How to read any published figure",
        paragraphs: [
          "Four questions, which take about a minute and disqualify most of what you will find.",
        ],
        bullets: [
          "Whose accounts is this averaging? An agency's own clients, in your sector, is useful. \"The industry\" is not a population anybody can measure.",
          "When is it from? Advertising costs move with the season and with how many people are bidding. A figure with no date on it is not a figure.",
          "Which market? A number pulled from US accounts says very little about a UK auction.",
          "Is it a click, a lead, or a sale? These get quoted interchangeably by people who should know better, and they differ by an order of magnitude.",
        ],
      },
      {
        heading: "Your own number, after about a month",
        paragraphs: [
          "Once a campaign has been running long enough to have real data, your own cost per enquiry replaces every benchmark on the internet. It is measured on your audience, your creative, your page and your market, which no average can be.",
          "From then on the only comparison that matters is against yourself last month, and against what a customer is worth to you. If enquiries cost twenty pounds and one in four becomes a job worth six hundred, you do not need to know what anybody else is paying.",
          "Benchmarks are for the first month, when you have nothing of your own. After that they are trivia.",
        ],
      },
    ],
  },
  {
    slug: "the-cold-email-selling-you-seo",
    title: "The Cold Email Selling You SEO: How to Read It",
    description:
      "Everyone with a website gets these. Here is how to tell a real piece of work from a template with your domain pasted in, and a one-minute test that settles it.",
    publishedAt: "2026-12-10",
    keywords: [
      "SEO cold email scam",
      "is this SEO audit email real",
      "unsolicited SEO emails UK",
      "SEO agency cold outreach",
    ],
    sections: [
      {
        paragraphs: [
          "You know the one. The subject line is your domain name. It has noticed some errors on your website. It mentions that you are not ranking for several important keywords. There is an offer of a free audit, and a note that the sender has already prepared a report.",
          "Most of them are worth nothing. A few are from somebody who has actually looked at your site. Telling them apart takes about a minute once you know what you are looking at, and it is worth knowing because the good ones are genuinely useful and the bad ones can cost you real money.",
          "We send emails to businesses we have not spoken to, so this is not a complaint about the practice. It is about how to tell whether anyone did any work before pressing send.",
        ],
      },
      {
        heading: "What the email is actually doing",
        paragraphs: [
          "The economics explain the content. A template sent to twenty thousand addresses needs a reply rate of almost nothing to pay for itself, so there is no reason to look at any individual website and every reason to write something that could be true of all of them.",
          "That is why these emails are vague in a very particular way. \"Errors\" with no error named. \"Important keywords\" with no keyword named. \"Your competitors are ahead of you\" with no competitor named. Every one of those is a sentence that fits any website on earth, which is the point — and it is also the tell.",
        ],
      },
      {
        heading: "The tells, in order of reliability",
        paragraphs: [
          "None of these is proof on its own. Three or four together and you can stop reading.",
        ],
        bullets: [
          "Nothing specific about your site. No page named, no actual error, no actual search term. If somebody had really looked, the easiest way to prove it would be to say what they found.",
          "No company, or one you cannot find. A real business puts its name, its website and where it is in the footer. Look for a company that exists, with people attached to it.",
          "A promise about rankings. Nobody controls Google's results, so nobody can promise a position in them. A guarantee of page one is a guarantee of nothing.",
          "Urgency that has no cause. A price that expires on Friday, a slot being held for you. Real work gets quoted and the quote stays valid.",
          "No way to say no. A legitimate marketing email has an unsubscribe link, because in the UK it has to.",
          "Reply-to does not match the sender, or the whole thing came from a free email address with a business signature underneath it.",
        ],
      },
      {
        heading: "The harder one: an audit that looks real",
        paragraphs: [
          "The more convincing version attaches an actual report, usually a PDF full of red warnings, scores out of a hundred and phrases like \"critical issues found\".",
          "That report was almost certainly generated by a tool in about four seconds, and the tool flags things it is designed to flag whether or not they matter to you. Image files without alt text. A missing meta description on a page nobody visits. A speed score taken on a simulated phone. Some of it will be real, and none of it has been weighed up by a person who knows what your business needs.",
          "The way to check is to pick the scariest item on the list and ask one question: what would fixing this actually change for my business? A person who did the work can answer it in a sentence. A person who did not will send you back more of the report.",
        ],
      },
      {
        heading: "The one-minute test",
        paragraphs: [
          "If you are not sure, reply with something specific that only applies to you. Ask which page they looked at. Ask which search they expected you to show up for. Ask what the most valuable fix would be and why.",
          "What comes back separates them immediately. Somebody who has looked at your site will answer plainly and will often be slightly more honest than you expected, because the real finding is usually smaller and duller than the email implied. A sender who has not will either go quiet or send another template.",
          "You can also just put the sender's company name into a search and see whether there is a business behind it. Thirty seconds, and it settles most of them.",
        ],
      },
      {
        heading: "What separates a real approach",
        paragraphs: [
          "Since we do this ourselves, it is only fair to say what we think the line is.",
          "A real approach names the business and the person sending it. It says something that is only true of you, which means somebody looked. It shows the thing rather than describing it. It gives a price or a range rather than requiring a call to find out. It makes no promise about rankings, because there is none to make. And it is easy to ignore, with no second and third chasing email pretending to be a reply to a conversation that never happened.",
          "That is a harder way to do outreach and it reaches far fewer people, which is exactly why the inbox is full of the other kind.",
        ],
      },
      {
        heading: "And the ones that are real",
        paragraphs: [
          "Do not bin all of them on principle. Every so often one of these emails is from somebody local who has genuinely noticed that your site has been down for two days, or that you have two Google listings, or that your contact form has been broken since the spring.",
          "That email is doing you a favour whether or not you ever hire them. Read it, check the specific thing it mentions, and fix it yourself if you can.",
          "The test was never whether somebody emailed you out of the blue. It is whether there is a real person behind it who looked at your business first.",
        ],
      },
    ],
  },
  {
    slug: "writing-for-the-emergency-search",
    title: "Writing for the Emergency Search",
    description:
      "Somebody locked out at 11pm is not comparing suppliers. Here is what has to be on the screen for an urgent job, and why the usual advice gets it wrong.",
    publishedAt: "2026-12-09",
    keywords: [
      "emergency callout marketing",
      "same day service advertising UK",
      "emergency trade website",
      "out of hours enquiries small business",
    ],
    sections: [
      {
        paragraphs: [
          "Most marketing advice assumes a customer who is thinking it over. They read a bit, they compare, they come back next week, they fill in a form. Almost every page ever written about websites is written for that person.",
          "The emergency customer is not that person. They are standing outside their own front door at eleven at night, or watching water come through a ceiling, or stuck on a hard shoulder with the hazards on. They will make a decision in about ninety seconds and they will make it from whatever is visible without scrolling.",
          "If part of your work is urgent work, that visitor deserves a page built for them rather than a page built for the considered buyer with the urgent bits added.",
        ],
      },
      {
        heading: "What they are actually doing",
        paragraphs: [
          "Picture it properly, because the details decide the design. They are on a phone, one-handed. They are possibly outside, in the dark, in the cold. They may be on mobile data with one bar. They are stressed, which makes reading harder, and they have three search results open because the first two did not answer.",
          "They are not reading your About page. They are not watching a video. They are looking for three facts, and if they cannot find them in a few seconds they go back and tap the next result.",
        ],
      },
      {
        heading: "The three things, above the fold",
        paragraphs: [
          "Everything else on the page is secondary to these.",
        ],
        bullets: [
          "Are you available right now? Not \"24/7 service\" as a slogan — whether somebody will answer this call, tonight. \"Phones answered 24 hours\" says it. A banner saying \"open now\" says it better.",
          "Do you cover where I am? Named towns, not \"and surrounding areas\". Somebody in a panic will not work out whether they count as surrounding.",
          "How fast can you get here? An honest window beats silence and beats a promise you cannot keep. \"Usually within the hour across central Leeds, longer further out\" is more reassuring than \"rapid response\", because it sounds like somebody who has actually driven it.",
        ],
      },
      {
        heading: "The phone number is the call to action",
        paragraphs: [
          "On an emergency page the number is not in the header, it is the main event: large, tappable, repeated down the page, and the first thing under the headline.",
          "A contact form is the wrong instrument here. Not because forms are bad — they are right for most things — but because a form asks somebody in trouble to compose a message and then wait, with no idea whether anyone has read it. They will not wait. They will go back and ring the next result while your notification is still loading.",
          "If you genuinely cannot take calls at certain hours, say so in those words and give the thing that does work, whether that is a WhatsApp number or a text. The failure to avoid is silence, because silence reads as closed.",
        ],
      },
      {
        heading: "Most of them never reach your website",
        paragraphs: [
          "This is the part that gets missed. A lot of emergency searching happens on a map, and the decision is made inside the search results without anyone visiting a site at all.",
          "So the Google Business Profile has to carry the same three facts. Hours that say you are open — including the special hours over Christmas and bank holidays, which is exactly when these searches spike. The right category. A call button that goes to a phone somebody answers. Service areas listed. And reviews that mention the urgent jobs specifically, because \"came out at midnight\" from a real customer does more than any wording of your own.",
          "If your listing says you close at five and your website says 24 hours, the listing wins, and you will never know what it cost you.",
        ],
      },
      {
        heading: "Be straight about the callout charge",
        paragraphs: [
          "There is a temptation to keep the night rate quiet until somebody is committed. It is a bad trade.",
          "People in an emergency are expecting it to cost more; what they are afraid of is being taken advantage of while they have no choice. A stated callout fee, or an honest range, removes the fear that is making them hesitate — and it is the single most common thing an anxious customer rings to ask before agreeing to anything.",
          "Saying it on the page also saves you the calls from people who were never going to pay it, at the hour when your time is worth the most.",
        ],
      },
      {
        heading: "Keep it separate from the rest",
        paragraphs: [
          "If you do both urgent and planned work, do not try to serve both on one page. The tone that reassures somebody at eleven at night is wrong for somebody pricing up a job in March, and the page that does both does neither well.",
          "Give the emergency work its own page, written for the ninety-second decision, and point the urgent searches and any urgent ads at that. Let the main site carry on being the considered one.",
          "It is one extra page. For a business where a chunk of the work arrives as a crisis, it is usually the hardest-working page on the site.",
        ],
      },
    ],
  },
  {
    slug: "should-you-take-online-bookings",
    title: "Should You Take Online Bookings?",
    description:
      "Online booking wins you the customer who will not ring, and costs you the one who needs to explain the job first. Which matters more depends on what you sell.",
    publishedAt: "2026-12-08",
    keywords: [
      "online booking small business UK",
      "should my business take online bookings",
      "online booking system garage salon",
      "booking form vs phone number",
    ],
    sections: [
      {
        paragraphs: [
          "There are two firm camps on this and both of them are right about their own business.",
          "One says a booking link is the easiest money they ever made: the diary fills overnight, nobody rings during a job, and the no-shows went down once people got a reminder text. The other says they tried it, spent a fortnight untangling a diary full of wrong appointments, and went back to the phone.",
          "The difference between them is not attitude to technology. It is what they sell.",
        ],
      },
      {
        heading: "Who it wins you",
        paragraphs: [
          "The honest case for online booking is one specific customer: the person who will not ring.",
          "They exist in far greater numbers than most owners believe, because by definition you never hear from them. They are the ones deciding at half past ten at night. The ones who would rather do almost anything than have a conversation about a price. The ones at work who cannot take a personal call. The ones who rang once, got voicemail, and did not try again.",
          "None of those people show up as a lost enquiry in any system you own. They show up as nothing at all, which is why the camp that has never tried online booking is quite genuinely unaware of them.",
        ],
      },
      {
        heading: "What it costs you",
        paragraphs: [
          "The case against is just as real, and it is about the conversation you no longer have.",
          "On the phone you find out, in about ninety seconds, what the job actually is. Whether that \"quick service\" is a car that has not been looked at in four years. Whether the bathroom is upstairs. Whether they want the appointment this week or are ringing round for prices. You price it properly, you book the right length of slot, and you have spoken to a human being who now half-knows you.",
          "A booking form gets none of that. It gets a name, a service picked off a list, and a time. And if the service they picked is not the one they need, you find out when they arrive, with the next customer due in forty minutes.",
          "That is the real cost, and it is not a technology problem. Any amount of extra form fields will not fix it, because the person filling it in does not know which answer matters.",
        ],
      },
      {
        heading: "The question that settles it",
        paragraphs: [
          "Is the thing you are booking a known quantity?",
          "A haircut is. A forty-minute massage is. An MOT is. A nail infill is. The slot is the same length whoever books it, the price is the price, and nothing the customer could tell you in advance would change either. For those, a booking link is almost pure gain, and the phone call it replaces was never doing any work.",
          "A full respray is not. A leaking roof is not. A house move is not. Those need a conversation before anything goes in a diary, and the booking link that promises otherwise is setting up a disappointment.",
          "Most businesses are a mix, which is why the all-or-nothing version of this argument never resolves.",
        ],
      },
      {
        heading: "The version that suits a mixed business",
        paragraphs: [
          "Put your fixed, known-quantity services on the booking system and nothing else.",
          "An MOT, a service, a cut, a standard valet, a check-up — those go online with real prices and real slot lengths. Everything variable gets a different button: request a callback, send a photo, get a quote. Two routes, clearly labelled, and the customer sorts themselves into the right one because they already know which kind of job they have.",
          "The other half-measure worth knowing is request-based booking, where a slot is asked for rather than confirmed. You see it, you check it is sensible, you confirm or you ring. It keeps the out-of-hours customer and keeps your diary under your control, at the cost of not being instant. For a lot of trades that is the right trade.",
        ],
      },
      {
        heading: "If you do it, get these right",
        paragraphs: [
          "Most online booking that goes wrong goes wrong in the same few places.",
        ],
        bullets: [
          "Slot lengths that match reality, including the clean-up and the paperwork. A diary that assumes everything takes the advertised time will be an hour behind by eleven.",
          "Real availability. Nothing damages it faster than a customer booking a slot you cannot honour, so it has to be connected to the calendar you actually use.",
          "A confirmation and a reminder. The reminder is the part that reduces no-shows, and it is usually a setting somebody never switched on.",
          "An obvious phone number next to it. The booking link is an extra door, not a replacement for the one that works.",
          "A way to cancel. If cancelling is hard, people do not cancel, they just do not come — and you lose the slot instead of refilling it.",
        ],
      },
      {
        heading: "The short version",
        paragraphs: [
          "Online booking is not modernisation and it is not a gimmick. It is a second door, and it suits the jobs where there is nothing to discuss.",
          "If most of what you sell is a fixed thing at a fixed price, you are almost certainly losing the late-night, won't-ring customer every week and have no way of knowing it. If most of what you sell needs a conversation first, a booking link will cost you more in sorted-out diaries than it brings in.",
          "And if you are somewhere in the middle, which most people are, put the simple half online and leave the rest on the phone.",
        ],
      },
    ],
  },
  {
    slug: "putting-prices-on-your-website",
    title: "Putting Prices on Your Website: The Argument Both Ways",
    description:
      "Every job is different, so most businesses publish no prices at all. Here is what that actually costs you, and how to put a number up without boxing yourself in.",
    publishedAt: "2026-12-07",
    keywords: [
      "should I put prices on my website",
      "how much does it cost page small business",
      "publishing prices website UK",
      "from prices small business website",
    ],
    sections: [
      {
        paragraphs: [
          "Ask most business owners why there are no prices on their website and you get the same answer, usually within about four words: every job is different.",
          "Which is true. It is also true of solicitors, builders, accountants, garages and wedding photographers, and some of each of those publish numbers anyway. So the real question is not whether your work varies. It is what the silence is doing for you, and whether it is doing enough to be worth it.",
          "We publish ours, which makes this a position rather than a neutral survey. The argument against is still a real one, so here is both halves.",
        ],
      },
      {
        heading: "What hiding the price is meant to do",
        paragraphs: [
          "The case for keeping it off the site is not silly. It usually comes down to three things.",
        ],
        bullets: [
          "You want to explain the value before the number lands, rather than being judged on a figure with no context.",
          "You do not want competitors reading your price list on a Tuesday afternoon.",
          "A published number becomes a promise, and the one job where it does not apply is the argument you will have later.",
        ],
      },
      {
        heading: "What it actually does",
        paragraphs: [
          "The trouble is that the people it protects you from and the people it filters out are not the same group.",
          "A competitor who wants your pricing will get it in an afternoon by ringing you as a customer. The silence does not stop them. What it stops is the person who is nearly ready to enquire, has three tabs open, and is trying to work out whether you are in their world at all. They are not going to fill in a form to find out, because they have two other tabs where they do not have to.",
          "So the number is kept secret from the one audience it was never a risk with, and withheld from the audience it would have helped. That is the whole of the case against, and it is a fairly strong one.",
          "What it is not is a volume argument. Publishing a price usually means fewer enquiries, not more. The point is which ones go missing: the ones that were never going to proceed once they heard the figure.",
        ],
      },
      {
        heading: "The honest use of a \"from\" price",
        paragraphs: [
          "A \"from\" price solves most of the objection, as long as it is a real one.",
          "A real \"from\" price is the genuine lowest thing you do, for a job you would actually be happy to take, at a price you would actually honour. If your smallest job is £400 and the website says from £150, the number is not pricing, it is bait, and the conversation it produces starts with somebody feeling misled.",
          "Done properly it does two things at once. It tells the person on a £200 budget to look elsewhere, which saves both of you a call. And it tells the person on a £2,000 budget that you are not too small for them, which is the enquiry you actually wanted.",
          "Pair it with the thing that makes the range make sense. Not a disclaimer — an example. \"A typical three-bedroom semi comes out around X\" does more work than any amount of \"prices vary depending on requirements\".",
        ],
      },
      {
        heading: "When not to publish",
        paragraphs: [
          "There are real cases where a number does not belong on the page.",
          "Where the price genuinely is negotiated per client and varies by an order of magnitude rather than a margin. Where you are in a sector with rules about how fees must be presented, in which case follow the rules and not this article. Where your pricing is changing often enough that the page would be wrong more than it is right — although that is usually an argument for a simpler price, not a hidden one.",
          "Outside those, the question is normally not whether you can publish a number but whether you are willing to.",
        ],
      },
      {
        heading: "How to write the page",
        paragraphs: [
          "If you do it, do it plainly. A page that takes four paragraphs to approach the subject reads as reluctant, and reluctance is what the visitor remembers.",
          "Put the number near the top. Say what is included and, more importantly, what is not — the extras that catch people out are the ones that cause the argument. Give one or two worked examples of real-shaped jobs. Say what makes a job cost more. And give a clear next step that is not \"contact us for a bespoke quotation\", which is where a pricing page goes to die.",
          "Then put the same number everywhere else it comes up, and update it everywhere on the day it changes.",
        ],
      },
      {
        heading: "The short version",
        paragraphs: [
          "Publishing a price is not about transparency as a virtue. It is a filter, and filters cut both ways by design.",
          "You will hear from fewer people. The ones you hear from will already know roughly what this costs and will have decided to carry on anyway, which is a materially different conversation from the one that starts with somebody discovering the figure for the first time while you are on the phone to them.",
          "If that trade sounds bad, keep the prices off. If it sounds like the enquiries you wish you were getting, put a real number up.",
        ],
      },
    ],
  },
  {
    slug: "keeping-a-google-listing-active",
    title: "Keeping a Google Listing Active: What Counts and What Doesn't",
    description:
      "There is a lot of anxious advice about posting weekly to keep a Google listing alive. Here is what keeping one current actually involves, and what is just noise.",
    publishedAt: "2026-12-06",
    keywords: [
      "Google Business Profile activity",
      "how often to post Google Business Profile",
      "keeping Google Business Profile updated",
      "Google Business Profile maintenance UK",
    ],
    sections: [
      {
        paragraphs: [
          "Somewhere between setting a Google Business Profile up and forgetting about it, most owners pick up a vague worry that it needs feeding. Post every week or it goes quiet. Add a photo or you slip down. Miss a month and Google decides you have shut.",
          "Some of that advice is sensible and some of it is invented, and the two are repeated in the same tone of voice, which is the problem. So it is worth separating what is actually worth your time from what is somebody's guess.",
        ],
      },
      {
        heading: "First, the honest bit",
        paragraphs: [
          "Google does not publish a rule saying an unposted profile loses visibility. You will find plenty of articles asserting it, usually tracing back to one agency's observation about a handful of listings. That is not nothing, but it is not a rule either, and you should not reorganise your week around it.",
          "What is clear is simpler and duller. A profile is a set of facts about your business. Search works better when the facts are right. Facts go out of date on their own. That is the whole of the case for maintenance, and it is enough of one — you do not need a penalty to justify keeping your own opening hours correct.",
        ],
      },
      {
        heading: "What actually counts as keeping it current",
        paragraphs: [
          "Here is the real list, roughly in order of how much it matters.",
        ],
        bullets: [
          "Opening hours, including the special ones. Bank holidays, the Christmas fortnight, the week you close in August. Google prompts you for these and most people dismiss the prompt.",
          "Services. Listed individually, named the way a customer would say them, not grouped into one line that says \"all aspects of\".",
          "Replies to reviews. Every one, good and bad. This is public, it is read by the next customer, and it is the single most visible sign that somebody is home.",
          "Photographs. New ones occasionally, of real work and the real premises. The outside of the building matters more than people expect — it is what someone looks for when they are trying to find you.",
          "The description, the category, the phone number, the address. Checked once in a while rather than maintained, because they rarely change — but when one of them does change and nobody updates it, it stays wrong for years.",
        ],
      },
      {
        heading: "What posts are actually for",
        paragraphs: [
          "Google lets you publish short updates to the profile. They are genuinely useful for things that are true now and not later: you have appointments free this week, the new tyre bay is open, you are closed on the 27th.",
          "They are far less useful as a weekly ritual. A post that exists because it is Tuesday says nothing to anybody, and writing it costs you the twenty minutes you could have spent replying to a review.",
          "If you want a rule of thumb, post when you have something a customer would be glad to know. For most businesses that lands somewhere between fortnightly and monthly on its own, with a cluster around seasonal changes. That is a perfectly healthy pattern and you do not need to force it into a schedule.",
        ],
      },
      {
        heading: "A routine that survives a busy month",
        paragraphs: [
          "The maintenance that works is the maintenance that still happens in a week when the van breaks down. So keep it small.",
          "Once a week, reply to any new reviews. That is the only genuinely weekly item, and it takes minutes. Once a month, open the profile and read it as a stranger would — check the hours are right for the month ahead, add a photograph if you took a good one, and fix anything that has drifted. Once a quarter, go through the whole thing properly: categories, services, description, and whether the details match your website and your other listings.",
          "That is about twenty minutes a month. Anything more elaborate tends to get abandoned by March.",
        ],
      },
      {
        heading: "The changes worth doing immediately",
        paragraphs: [
          "Some updates should not wait for the monthly check, because the cost of being wrong is a customer who turned up to a locked door or rang a dead number.",
          "A change of phone number, a change of address, a change to your regular hours, a service you have stopped offering, or a temporary closure. Do those the day they happen. Everything else can wait for the monthly pass.",
          "It is also worth knowing that edits can take a little while to appear, and that Google occasionally applies suggested changes from the public. Reading your own listing once a month catches both.",
        ],
      },
      {
        heading: "The summary",
        paragraphs: [
          "Keeping a listing active is not a content schedule. It is making sure the facts are true, answering the people who took the trouble to write about you, and showing what the place actually looks like.",
          "Do that at a pace you can keep up, and ignore anybody telling you there is a weekly quota. The businesses that get the most out of a Google listing are not the ones posting constantly. They are the ones whose details have been right for three years running.",
        ],
      },
    ],
  },
  {
    slug: "is-a-paid-directory-listing-worth-it",
    title: "Is a Paid Directory Listing Worth It?",
    description:
      "The sales call always makes the same promise. Here is what you are actually buying, the one number that settles it, and how to test a listing properly.",
    publishedAt: "2026-12-05",
    keywords: [
      "are paid directory listings worth it UK",
      "paid business directory listing cost",
      "should I pay for a directory listing",
      "business directory advertising small business",
    ],
    sections: [
      {
        paragraphs: [
          "Somebody rings. They have noticed your business is not featured, there is a slot available in your area and your category, and a competitor has already taken the one next to it. There is a monthly figure, usually a twelve-month term, and a sense that you should decide today.",
          "It is a good sales call, which is why it has survived the entire internet era more or less unchanged. Whether the listing is worth buying is a separate question, and it is answerable — just not in the three minutes you are given on the phone.",
        ],
      },
      {
        heading: "What you are actually buying",
        paragraphs: [
          "Paid directory listings bundle three different things together and sell them as one. Separating them is most of the work.",
        ],
        bullets: [
          "A place in their results. You appear higher, or with a badge, or above the businesses that have not paid. This is the bit being sold.",
          "A link to your website. Historically the reason agencies cared. It matters far less than it did, and it is not worth a monthly fee on its own.",
          "Enquiries. Calls or forms that come from the listing. This is the only one that pays a bill.",
        ],
      },
      {
        heading: "The number that settles it",
        paragraphs: [
          "Everything turns on cost per enquiry, and then on what an enquiry is worth to you.",
          "Take the monthly fee and divide it by the number of enquiries the listing actually produced. If you pay £150 a month and it brings four, that is £37.50 each. Whether £37.50 is good or terrible depends entirely on your business. A letting agent would take that without blinking. A takeaway would not.",
          "So work out the other half before you judge it. Roughly what proportion of enquiries turn into customers, and roughly what a customer is worth to you over the time they stay. If one in four enquiries becomes a job worth £400, a £37.50 enquiry is obviously worth having. If one in ten becomes a job worth £60, it never was.",
          "Most businesses have never done this arithmetic for any of their marketing, which is the real reason the sales call works.",
        ],
      },
      {
        heading: "Ask what happens to the enquiry",
        paragraphs: [
          "There is a meaningful difference between a listing that sends someone to you and a platform that keeps the relationship.",
          "Worth establishing before you sign: does the enquiry come to you directly, or through their system? Is it sent to you alone, or to several businesses at once? Do you get the customer's actual contact details, or only a way to reply inside their app? If the customer comes back next year, do they come back to you or to the platform?",
          "None of those answers automatically disqualifies anything. But a listing that hands you a name and a number is a different product from one where you are renting access to someone else's customer, and they are frequently priced as though they are the same.",
        ],
      },
      {
        heading: "You already have the free version",
        paragraphs: [
          "Before paying for visibility anywhere, it is worth checking you have taken the free visibility that already exists.",
          "A complete Google Business Profile — right category, real opening hours, services listed individually, recent photographs, reviews being answered — is the single highest-return piece of free marketing available to a local business, and a great many are half-finished. The same details, spelled the same way, on the free tier of the main directories. Your own website saying plainly which jobs you do and which towns you cover.",
          "That is not an argument against ever paying for anything. It is an argument against paying for reach while the free reach is sitting there unclaimed, which is a surprisingly common position to be in.",
        ],
      },
      {
        heading: "When a paid listing does earn its place",
        paragraphs: [
          "There are real cases. Some trades have a directory that customers in that trade genuinely use as a starting point, and being absent from it is noticeable. Some categories are hard to advertise on social platforms because of category rules, and a directory is one of the few places left. Some businesses are new enough that they have no reviews, no search presence and no referrals, and renting someone else's audience for a few months is a reasonable bridge.",
          "The test is whether your customers actually use it. Not whether it ranks, not whether it has traffic nationally — whether the people who buy from you, in your town, look there. Ask the next five customers how they found you. It is a crude survey and it is more useful than any figure in the sales deck.",
        ],
      },
      {
        heading: "How to test one without committing",
        paragraphs: [
          "If you want to find out properly, make it measurable before it starts.",
          "Ask for a shorter term, or a rolling monthly one. Sales teams have more room than the first offer suggests, particularly towards the end of a month. Use a separate phone number for the listing if you can, so calls from it are unmistakable; if not, ask every enquiry where they found you and write the answer down. Put a reminder in the calendar for a date before the renewal, because an unnoticed renewal is how a bad listing becomes a three-year habit.",
          "Then after three months, do the division. Cost per enquiry, against what an enquiry is worth. If it works, keep it and stop wondering. If it does not, you will have an actual number to say so with, which is a far easier conversation than the one you are currently having with yourself.",
        ],
      },
      {
        heading: "The honest summary",
        paragraphs: [
          "A paid directory listing is not a scam and it is not a shortcut. It is a channel, like any other, and the only thing that distinguishes a good one from a bad one is what it costs you per enquiry compared with what an enquiry is worth.",
          "The businesses that get burned are not the ones who paid. They are the ones who paid for twelve months without ever finding out, and renewed because nobody stopped to check.",
        ],
      },
    ],
  },
  {
    slug: "what-ai-search-can-find-about-your-business",
    title: "What AI Search Can Find About Your Business, and Where It Got It",
    description:
      "When someone asks an AI assistant about a business like yours, the answer is built from sources you already control. Here is what those sources are and how to tidy them.",
    publishedAt: "2026-12-04",
    keywords: [
      "AI overviews local business UK",
      "how AI finds business information",
      "AI search local business",
      "what does AI say about my business",
    ],
    sections: [
      {
        paragraphs: [
          "A growing number of people now ask an assistant before they ask Google, and quite a few never click through to anything. They type something like \"best plumber in Romford who does emergency callouts\" and read whatever comes back.",
          "That is unsettling if you think of it as a new thing to game. It is much less unsettling once you know where the answer comes from, because it is almost entirely made of things you already own and can edit this afternoon.",
          "Nobody outside those companies knows how the ranking works, and anybody who tells you they do is guessing. What is knowable is the raw material. That is what this is about.",
        ],
      },
      {
        heading: "Where the answer actually comes from",
        paragraphs: [
          "An AI answer about a local business is assembled from public sources. For a business like yours that usually means four of them, and you control all four.",
        ],
        bullets: [
          "Your Google Business Profile. The name, the category, the address, the hours, the services list, the description, the photos. This is the single densest block of structured fact about you anywhere on the internet.",
          "Your own website. What you say you do, where you say you do it, and whether a machine can read it without guessing.",
          "Your reviews. Not just the star number — the words. Review text is where the specific jobs get named.",
          "Directories and listings that carry your details. Useful when they agree with each other and actively unhelpful when they do not.",
        ],
      },
      {
        heading: "The one that trips most businesses up",
        paragraphs: [
          "Disagreement between sources. If your Google listing says you close at five, your website footer says six, and an old directory entry has a phone number you stopped using in 2022, something has to pick one. You will not get to see which, and you will not get told it happened.",
          "The fix is boring and it works: decide what the right details are, write them down, and go and make every place say exactly that. Same business name, same spelling, same address format, same number. It is an hour of tidying rather than a project.",
          "While you are there, check the places you forgot you were listed. Old directory entries outlive the person who created them.",
        ],
      },
      {
        heading: "Say the specific thing, in the words customers use",
        paragraphs: [
          "An assistant answering \"who does emergency boiler repairs on a Sunday in Leeds\" is looking for text that matches that question. A website that says \"comprehensive heating solutions\" matches nothing, because nobody has ever typed that.",
          "Write the plain version. Which jobs you do, named the way a customer names them. Which towns, named individually rather than as \"the surrounding areas\". Whether you work weekends. Whether there is a callout charge. Whether you do the small jobs or only the big ones.",
          "This is the same advice as writing a good service page, which is not a coincidence. Material that is clear enough for a person is clear enough for a machine, and the reverse has never been true.",
        ],
      },
      {
        heading: "Make the facts machine-readable",
        paragraphs: [
          "There is a standard way to label business details in a page's code so a machine does not have to infer them. It is called structured data, and for a local business it covers name, address, phone, opening hours, services and reviews.",
          "Without it, a machine reading your site has to find your opening hours in a sentence and hope it understood. With it, the hours are labelled as hours and there is nothing to get wrong.",
          "It is a one-off job on a website and it is worth doing properly. We wrote a plainer explanation of it in our post on schema markup, if you want the detail.",
        ],
      },
      {
        heading: "Go and look at what it says now",
        paragraphs: [
          "The most useful thing you can do this week takes five minutes. Open two or three assistants and ask them about your own business, the way a customer would — not by name, but by what you do and where.",
          "Then ask directly: what do you know about [your business name]? Read the answer carefully. Most of the mistakes you find will be traceable to one of the four sources above, and most of them will be your own out-of-date information rather than anything mysterious.",
          "Do it again in three months. That is the whole discipline.",
        ],
      },
      {
        heading: "What not to spend money on",
        paragraphs: [
          "There is already a market in services promising to get you into AI answers. Be careful. Nobody has a published ranking formula to optimise against, and anybody selling certainty about one is selling something they cannot deliver.",
          "What demonstrably helps is unglamorous: a complete and accurate listing, a site that says plainly what you do and where, reviews that mention real jobs, and the same details everywhere. That is also the list that helps ordinary search, and it helps the customer who finds you either way.",
          "If AI search turns out to matter enormously, you are ready. If it stays a minor channel, you have spent your time on the fundamentals instead. There is no version of this where tidying your own information was the wrong call.",
        ],
      },
    ],
  },
  {
    slug: "what-to-do-with-an-enquiry-you-cant-help",
    title: "What to Do With an Enquiry You Can't Help",
    description:
      "Wrong job, wrong area, wrong month. The enquiries you turn down are still worth something, and how you handle them decides whether they come back or tell people you never replied.",
    publishedAt: "2026-12-03",
    keywords: [
      "turning down work professionally",
      "referring enquiries you cannot take",
      "how to say no to a customer politely",
      "what to do with leads outside your area",
    ],
    sections: [
      {
        paragraphs: [
          "Every business gets them. Somebody rings about a job you do not do, or a town you do not cover, or a date you are already booked solid through. There is no money in it, so the enquiry goes to the bottom of the pile and usually nowhere.",
          "That is the wrong instinct, and not for sentimental reasons. You paid for that enquiry. If it came through an ad, you paid in cash. If it came through your listing or your website, you paid in the months of work that got you found. The person on the other end does not know any of that. All they know is whether you got back to them.",
          "What you do with a no is a small thing that compounds.",
        ],
      },
      {
        heading: "Silence is the only genuinely bad option",
        paragraphs: [
          "People forgive being turned down. They remember being ignored. The customer who never hears back does not conclude that you were busy or that the job was not a fit — they conclude that you do not answer, and that is the version they repeat when somebody asks them for a recommendation.",
          "It is also the version that ends up in a review, occasionally, and a one-star review from a job you never did is a particularly annoying thing to carry.",
          "A reply that takes thirty seconds removes all of that. You are not obliged to help. You are obliged to answer.",
        ],
      },
      {
        heading: "There are three different nos, and they need different replies",
        paragraphs: [
          "Lumping them together is why most turn-downs read badly. Work out which one you are dealing with before you reply.",
        ],
        bullets: [
          "Wrong job. They want something you genuinely do not do. This is the clean one — say so plainly and point them at somebody who does.",
          "Wrong area. You could do it, but the travel makes it not worth either of your while. Say that it is the distance rather than the job, because that is a different message about you.",
          "Wrong time. You want this work, you just cannot start when they need you. This is the one people get wrong most often, because it is treated like a no when it is really a not yet.",
        ],
      },
      {
        heading: "Build the referral list before you need it",
        paragraphs: [
          "The useful version of \"I can't help\" is \"I can't, but try these people.\" That requires you to have a list, and almost nobody does until the third time they wish they had one.",
          "Write down two or three names for each of the things you regularly get asked for and cannot do. The tiler you trust. The electrician who is good with older properties. The firm two towns over who covers the postcodes you do not. Keep it somewhere you can get at it from your phone, because the moment you need it is always the moment you are standing on somebody's drive.",
          "Only put people on it you would actually be happy to have your name attached to. A referral is a small loan of your reputation. Send somebody to a firm that lets them down and you own part of that.",
          "The reason to do this is not charity. Trades and small firms refer work to each other constantly, and the people who send work out are the ones who get sent work back. You do not need to keep score for that to be true over a couple of years.",
        ],
      },
      {
        heading: "What to actually say",
        paragraphs: [
          "Short is fine. Two or three lines, sent the same day, will do more for you than a long apologetic message sent a week later.",
        ],
        bullets: [
          "Wrong job: \"Thanks for getting in touch. That one is outside what we do, but Dave at [firm] does this sort of work and I would be comfortable sending my own mother to him. His number is [X].\"",
          "Wrong area: \"We would take this on but we are the wrong side of [town] for it and you would be paying for the travel. [Firm] is local to you and does the same work.\"",
          "Wrong time: \"We are booked until [month]. If that works for you I will pencil you in now. If it does not, I completely understand, and do come back to us next time.\"",
          "Nobody to refer them to: \"Not something we do, I am afraid, and I do not know anybody local I would confidently recommend. Worth asking on the [town] community page — people usually have strong opinions.\"",
        ],
      },
      {
        heading: "Keep a note of the not-yets",
        paragraphs: [
          "The wrong-time enquiries are the ones worth recording properly. Somebody who wanted work doing in February and could not have it is a warm lead in March, and you already know what they want.",
          "Put them wherever you keep your enquiries, with the month they were after and one line about the job, and set yourself something that will actually make you look at it again. A note in a system you check beats a note in a notebook you do not.",
          "That is the quiet argument for having anywhere at all to put an enquiry that is not your inbox. The ones you can act on today look after themselves. It is the ones with a date on them that disappear.",
        ],
      },
      {
        heading: "The point of all this",
        paragraphs: [
          "None of it generates work this week. That is why it gets skipped.",
          "What it generates is a reputation as somebody who answers, which is a lower bar than most people assume and still clears half the market. The person you turned down politely in March is the person who gives your number to their neighbour in September, and the firm you sent a job to is the one who sends you two back when they are flat out.",
          "It costs thirty seconds and a list of names you could write this afternoon.",
        ],
      },
    ],
  },
  {
    slug: "writing-service-page-content-when-youve-never-written-anything",
    title: "Writing a Service Page When You've Never Written Anything",
    description:
      "You know the job better than any copywriter does. Here is a structure that turns what you already know into a service page, without sounding like everyone else.",
    publishedAt: "2026-12-02",
    keywords: [
      "how to write a service page",
      "what to put on a service page small business",
      "service page content trades",
      "writing website copy small business",
    ],
    sections: [
      {
        paragraphs: [
          "The blank page is where most website projects stall. Not the design, not the photographs — the moment somebody has to write what goes on the bathroom fitting page, and nothing comes out that does not sound like every other bathroom fitting page.",
          "The good news is that you are not short of material. You answer these questions on the phone every week. The problem is that nobody has ever asked you to write the answers down, so when you try, you reach for the language you think a website is supposed to use.",
          "Here is a way through it that does not require you to become a writer.",
        ],
      },
      {
        heading: "Start by writing down a real conversation",
        paragraphs: [
          "Before you write a word of the page, write down the last enquiry you took for that service. Not a summary — what they actually asked.",
          "What did they want done? What were they worried about? What did they ask the price of? What did they not know that you had to explain? What made them decide?",
          "That list is your page. Everything on it is something the next person will want to know, and it is already in your own words. Most bad service pages are bad because they answer questions nobody asked while skipping the four that everybody asks.",
        ],
      },
      {
        heading: "The order that works",
        paragraphs: [
          "Somebody landing on a service page is deciding two things, in this order: are you the right people for this job, and what happens if I get in touch. Write to that.",
        ],
        bullets: [
          "What the service is, in the words a customer would use. If people ring you asking about \"damp\", do not call the page \"moisture ingress remediation\".",
          "Who it is for and where you do it. Named towns, not \"the surrounding areas\".",
          "What actually happens, step by step. First we come and look, then you get a price in writing, then we book a date. This is the part people quietly want most and almost nobody writes down.",
          "What it costs, or how the cost is worked out. A range with the reasons, if a single number is impossible.",
          "Proof. Photographs of your own work and a couple of real reviews beat any amount of description.",
          "The questions you get asked every time. Write them as questions, answer them in two sentences.",
          "What to do next, and what happens when they do it. \"Ring us and we will usually come and look within a week\" is better than \"contact us today\".",
        ],
      },
      {
        heading: "Say the specific thing",
        paragraphs: [
          "Almost every page on the internet claims quality work, reliable service and competitive prices. Those words have stopped meaning anything because everybody uses them, including the firms that are none of those things.",
          "The things that are actually persuasive are the ones your competitors cannot copy without lying. How long you have done it. How many of your jobs are repeats or referrals. What you do that costs you money and saves the customer hassle — taking the rubbish away, working around their kids being home, cleaning up properly at the end of each day.",
          "A good test for any sentence on the page: could the firm down the road put their name on it unchanged? If yes, it is doing no work. Cut it or make it specific.",
        ],
      },
      {
        heading: "Write it badly first",
        paragraphs: [
          "The fastest way to write a page is to stop trying to write well. Open a voice note and talk through the job as if a customer had rung you. Say it the way you would say it. Then type out what you said and tidy up the obvious repetitions.",
          "What comes out of that is almost always better than what people produce by staring at a screen, because it sounds like a person who does the work rather than a business describing itself.",
          "Do not worry about length. A page that answers every real question in four hundred words is better than one that takes a thousand to say nothing. Write what needs saying and stop.",
        ],
      },
      {
        heading: "One page per thing you sell",
        paragraphs: [
          "The common mistake is one page listing everything. It feels efficient and it works badly, because somebody searching for one specific job lands on a page that is mostly about other jobs, and because the page cannot rank clearly for anything.",
          "If you fit bathrooms and kitchens, that is two pages. If you do emergency callouts as well as planned work, that is a third, and the emergency one should read completely differently — somebody with water coming through the ceiling is not browsing.",
          "Then do the unglamorous bit: read each page back and ask what a person would still have to ring you to find out. Whatever that is, add it. The page is finished when the phone call it produces starts with \"I'd like to book\" rather than with five questions you have already answered somewhere.",
        ],
      },
    ],
  },
  {
    slug: "duplicate-google-listings-and-how-to-get-rid-of-them",
    title: "Duplicate Google Listings, and How to Get Rid of Them",
    description:
      "Two listings for one business splits your reviews and your ranking. Here is how duplicates happen, how to check, and what Google actually says about fixing it.",
    publishedAt: "2026-12-01",
    keywords: [
      "duplicate Google Business Profile",
      "merge Google listings UK",
      "two Google listings same business",
      "remove duplicate Google listing",
    ],
    sections: [
      {
        paragraphs: [
          "Search your own business name and you find yourself twice. Same trade, same town, slightly different address or phone number, and one of them has reviews you have never seen.",
          "This is more common than people expect, and it quietly costs you. Reviews land on whichever listing the customer happened to find, so neither one builds up properly. Google is deciding which of the two to show for a search, and it may well pick the one you do not control and have never updated.",
          "The fix is usually straightforward. The part people get wrong is which fix applies to them.",
        ],
      },
      {
        heading: "Where the second one came from",
        paragraphs: [
          "You rarely create it on purpose. The common causes are all mundane.",
        ],
        bullets: [
          "You moved premises and set up a new listing instead of changing the address on the old one.",
          "Somebody else in the business created one without knowing there was already one.",
          "A listing was generated from other sources before you ever claimed anything, and has been sitting there since.",
          "You changed the business name or the trading style and started again rather than editing.",
          "You set up a second profile deliberately, for a second town or a second service. This is the one worth knowing about: it is not how Google wants local listings used, and it tends to produce exactly the split you are now trying to undo.",
        ],
      },
      {
        heading: "Checking properly",
        paragraphs: [
          "Search your business name in Google Maps rather than ordinary search, and look at the map rather than the first result. A duplicate often sits a street or two away from the real one.",
          "Then search your phone number on its own, and your old address if you have moved. Both will surface listings that do not carry the exact business name.",
          "Write down what each one has on it before you touch anything: the reviews, the photographs, the opening hours, and whether you can actually sign in and manage it. Which of those two you can manage decides which route you take.",
        ],
      },
      {
        heading: "If you created it by mistake and you manage both",
        paragraphs: [
          "This is the simple case. Google's position is that a duplicate profile you created by mistake can be removed without affecting your verified listing.",
          "The thing to be careful about is what goes with it. Google is explicit that when you remove a duplicate profile, all of its content and its linked managers are removed too. So check first whether the one you are about to delete is holding anything you want — reviews in particular, which do not come across by deleting.",
          "Make absolutely sure which profile you are in before you remove anything. Two listings with near-identical names are very easy to mix up, and this is not a step with an undo button.",
        ],
      },
      {
        heading: "If the two need merging rather than deleting",
        paragraphs: [
          "Where both listings carry something worth keeping, deleting one throws away whatever is on it. Merging is the route, and it works differently.",
          "Google's own route is to report a suggestion on Google Maps, and every merge request is reviewed rather than applied automatically. For it to go through, the profiles have to represent the same business and should carry the same information — so getting the name, address and phone number matching across both before you ask is worth the ten minutes.",
          "One consequence worth knowing in advance: Google says that when two profiles are merged the reviews are combined, but replies to reviews may be lost. If you have written thoughtful replies to twenty reviews, save them somewhere first.",
          "There are a lot of third-party guides describing other routes through support, and they contradict each other on the detail. We are not going to repeat steps we cannot verify — start from Google's own help pages, because the procedure changes and the unofficial versions go stale quietly.",
        ],
      },
      {
        heading: "After it is sorted",
        paragraphs: [
          "Put the surviving listing in order while you are in there. Correct opening hours, including whatever you are doing over Christmas. Recent photographs of real work. The services you actually offer.",
          "Then make sure the same name, address and phone number appear identically on your website, because inconsistency between them is part of what produces duplicates in the first place.",
          "And resist the urge to create another one next time something changes. If you move, change the address on the listing you have. The listing that has your reviews on it is worth more than a tidy fresh start.",
        ],
      },
    ],
  },
  {
    slug: "the-quiet-months-what-to-cut-and-what-to-keep",
    title: "The Quiet Months: What to Cut and What to Keep",
    description:
      "Trade slows down, so the marketing gets switched off. Here is what that actually costs you in January, and what is genuinely worth cutting instead.",
    publishedAt: "2026-11-30",
    keywords: [
      "marketing in quiet months small business",
      "should I pause ads when business is quiet",
      "winter marketing small business UK",
      "cutting marketing costs seasonal",
    ],
    sections: [
      {
        paragraphs: [
          "Every year, around now, a lot of small businesses have the same thought: it is going quiet, so let us turn the marketing off until it picks up.",
          "It is a reasonable instinct. Money going out, less coming in, and marketing is one of the few costs you can stop with a button. Rent and vans and wages are not.",
          "The problem is that switching it off is not free, and the bill does not arrive until the month you most need the work.",
        ],
      },
      {
        heading: "What a pause actually costs",
        paragraphs: [
          "Three things happen when you stop, and none of them is obvious at the time.",
          "Your ads lose what they learned. A campaign that has been running a while has built up a picture of who actually enquires. Stop it for six weeks and you are largely starting that again — we have written about the learning phase before, and the short version is that the restart is the expensive part, not the running.",
          "Your enquiry pipeline empties before your diary does. There is a gap between somebody finding you and somebody booking. If you stop in December, the hole does not appear in December. It appears in late January, when you want the phone going.",
          "And your competitors get cheaper access to the same people. Advertising is an auction. When several local firms pull out at once, whoever is left is bidding against fewer people for the same attention.",
        ],
      },
      {
        heading: "What is genuinely worth cutting",
        paragraphs: [
          "This is not an argument for spending the same all winter. Some things really are worth stopping, and they are rarely the things people stop first.",
        ],
        bullets: [
          "Anything you cannot trace. If you cannot say what came from a line on the invoice, that is the first candidate, in any month.",
          "Campaigns aimed at work you cannot do right now. If your fitters are off for two weeks, advertising installations is buying enquiries you will annoy.",
          "Broad brand awareness, before anything that catches people already looking. Someone searching for your trade today is worth more than someone who might think of you in spring.",
          "Directory and listing subscriptions you have never checked. Renewal season is a good time to work out whether any work has ever come from them.",
        ],
      },
      {
        heading: "What is worth keeping, even on a small budget",
        paragraphs: [
          "If the budget has to come down, bring it down rather than off. A smaller campaign that keeps running holds what it has learned; a stopped one does not.",
          "Keep whatever catches people who are already looking. Search advertising and your Google listing are the two cheapest things to leave on, because they only cost you when somebody is actively looking for what you sell.",
          "Keep the listing itself alive. Photographs of recent work, correct opening hours over Christmas, and answering the questions people leave. It costs nothing and it is the first thing a lot of people see.",
          "And keep answering quickly. Enquiries are scarcer in a quiet month, which makes each one worth more, not less. A missed call in January costs you more than a missed call in June.",
        ],
      },
      {
        heading: "What the quiet weeks are actually good for",
        paragraphs: [
          "The work you never have time for in summer is sitting there, and most of it is free.",
          "Photograph the jobs you finished this year properly. Write the service page you have been meaning to write. Ask the customers who were pleased with you to leave a review, while they still remember. Go through the enquiries you lost and work out where they went.",
          "Fix the things that leak. The form that does not work on a phone. The voicemail that still says last year's opening hours. The page that takes nine seconds to load. None of it is exciting and all of it is cheaper than buying more traffic to push through a broken funnel.",
        ],
      },
      {
        heading: "The honest version",
        paragraphs: [
          "Nobody can tell you that keeping your marketing on through a quiet month will pay for itself by February. It depends on the trade, the town, and how far ahead people book you.",
          "What can be said plainly is that stopping and starting is the most expensive way to run it. If the money genuinely is not there, reduce it, keep the cheapest things that catch active demand, and spend the quiet weeks on the jobs that cost time instead of money.",
          "The businesses that come out of a slow winter well are usually not the ones that spent the most through it. They are the ones that did not have to rebuild from nothing in February.",
        ],
      },
    ],
  },
  {
    slug: "what-happens-in-the-first-thirty-days-of-a-new-ad-account",
    title: "What Happens in the First Thirty Days of a New Ad Account",
    description:
      "Ads rarely work properly in week one, and that is normal rather than a warning sign. Here is what the first month actually looks like and what to judge it on.",
    publishedAt: "2026-11-28",
    keywords: [
      "new Facebook ad account first month",
      "how long before Facebook ads work",
      "new ad account learning phase",
      "Meta ads first 30 days",
    ],
    sections: [
      {
        paragraphs: [
          "The first week of a new ad account is the week most people decide whether advertising works. It is the worst possible week to decide it.",
          "Nothing is wrong with you, your budget or the agency if day three is quiet. A brand new account is a stranger to the platform: it has no history, no data about who bought, and no idea which of the people it can reach are worth showing your ad to. It spends the first stretch finding out, and finding out costs money before it saves any.",
          "Here is what is actually happening, week by week, so you can tell a slow start from a real problem.",
        ],
      },
      {
        heading: "Week one: the platform is guessing",
        paragraphs: [
          "Meta decides who sees your ad by predicting who is likely to do the thing you asked for. On a new account it has nothing to predict from, so it shows the ad widely and watches what happens.",
          "This is usually called the learning phase, and it is not a marketing euphemism — it is a real state the platform puts a campaign in. While it lasts, results swing about. One day looks promising, the next looks dead, and neither is the truth.",
          "The temptation in week one is to fiddle. Change the audience, change the image, change the budget. Every one of those restarts the guessing, which is why a campaign that gets adjusted daily can stay in its expensive opening stretch for a month.",
        ],
        bullets: [
          "Expect enquiries to be lumpy rather than steady.",
          "Expect the cost of a result to look bad, because it is averaging in everyone the platform tried and got wrong.",
          "Do not switch anything off on day two. There is not enough there to switch off.",
        ],
      },
      {
        heading: "Week two: the first real signal",
        paragraphs: [
          "By the second week there is usually enough to see a shape. Not a result — a shape. Which advert people stopped scrolling for. Which audience clicked. Which landing page they left immediately.",
          "This is the first point where changing something is sensible rather than nervous, and the change should be one thing at a time. If you swap the picture and the headline and the audience in the same afternoon and it improves, you have learned nothing about why.",
          "It is also the week the unglamorous problems show up. The form that does not work on an iPhone. The phone number nobody answers after five. The enquiry that sat unread for two days. Advertising is very good at finding the weak link in a business, and it is rarely the advert.",
        ],
      },
      {
        heading: "Weeks three and four: it starts to settle",
        paragraphs: [
          "Somewhere in here, if the offer is sound and the tracking is right, the cost of a result usually starts to come down and stay down. The platform has enough examples of people who actually enquired to go looking for more of them.",
          "This is the point at which the numbers mean something. Before this they are noise with decimal places.",
          "What you should have by the end of the month is not a verdict on advertising. It is a short list of things that are now known: which message works, which audience responds, roughly what an enquiry costs, and where enquiries are being lost after they arrive.",
        ],
      },
      {
        heading: "The things that genuinely are warning signs",
        paragraphs: [
          "A slow start is normal. These are not, and they are worth raising in week one rather than week six.",
        ],
        bullets: [
          "No tracking on the website. If nothing records what happened after the click, nobody will ever be able to tell you which half of the spend worked.",
          "Ads pointing at a homepage. Someone who clicked an advert about guttering should land on guttering, not on a page about everything you do.",
          "Nobody can tell you what the campaign is optimising for. \"Clicks\" and \"enquiries\" are different instructions and produce very different results.",
          "The account was rejected or restricted and nobody mentioned it. This happens, it is usually fixable, and it should be told to you the day it happens.",
          "You cannot see the account. You should have access to it in your own name, whoever is running it.",
        ],
      },
      {
        heading: "What to judge the first month on",
        paragraphs: [
          "Not revenue. A month is rarely long enough for that, particularly for anything people think about before buying.",
          "Judge it on whether you know more than you did. Can whoever runs it tell you which advert did best and why they think so? Can they show you what happened after the click, not just how many clicks there were? Did they change one thing at a time, and can they say what each change did?",
          "An honest answer to those is worth more at thirty days than a good-looking cost per lead, because the answers are what the second month is built on. If nobody can answer them, the problem is not that the ads need longer.",
          "And a last thing worth being blunt about: nobody can tell you in advance what your enquiries will cost. It depends on the trade, the town, the time of year and what you are asking people to do. Anybody who gives you that number before the account has spent anything is guessing, and the guess is not in your favour.",
        ],
      },
    ],
  },
  {
    slug: "the-photos-that-actually-get-a-trade-hired",
    title: "The Photos That Actually Get a Trade Hired",
    description:
      "Most trade sites have stock photos or none, and both cost work. What a customer is really looking for in a picture, and how to get those shots on a phone.",
    publishedAt: "2026-11-27",
    keywords: [
      "business photos that win work",
      "before and after photos small business marketing",
      "photos for a trade website",
      "what photos to put on a tradesman website",
    ],
    sections: [
      {
        paragraphs: [
          "Someone is deciding whether to ring you. They have your website open and two others. All three say the same things about quality and reliability, because everybody says those things.",
          "So they scroll, and they look at the pictures. That is the part of the page doing the actual work, and on most trade sites it is either a stock photo of a smiling man in a hard hat or nothing at all.",
          "Both are a problem. The stock photo is worse, because it tells them something true: this business could not show one job of its own.",
        ],
      },
      {
        heading: "What they are actually looking for",
        paragraphs: [
          "Not art. They are not judging your composition. They are trying to answer three questions quickly, and good photos answer all three without a word of text.",
          "Is this real? A photograph of your own work, in a recognisable British house, with your tools in it, proves you exist in a way no paragraph can.",
          "Do you do my kind of job? Somebody with a leaking flat roof is looking for a flat roof. A gallery of bathrooms tells them nothing, however good the bathrooms are.",
          "Would I be happy with that finish? This is the one people underestimate. They are looking at the edges, the silicone line, the way the last tile meets the wall. Close-ups of finished detail do more than a wide shot of the whole room.",
        ],
      },
      {
        heading: "Before and after, done properly",
        paragraphs: [
          "Before and after pairs work because they show the thing people are buying, which is the change rather than the object.",
          "They only work when the two photographs are comparable, and this is where most attempts fall down. A dark, crooked phone snap of a tatty kitchen next to a bright, straight, wide shot of a new one does not read as a transformation. It reads as two unrelated pictures, and people notice.",
          "The rule is simple enough to do on a busy day: same spot, same height, same direction. Stand in the doorway for the before. Stand in the same doorway for the after. If you have to, take a photo of your own feet on the floor so you can find the spot again.",
        ],
        bullets: [
          "Take the before shot before you move anything. The temptation is to tidy up first, and tidying up is half the after.",
          "Get the whole thing in, then take a second closer one of the worst bit.",
          "Do not use a flash for one and not the other.",
          "Take more befores than you think you need. You cannot go back for them.",
        ],
      },
      {
        heading: "The pictures nobody takes",
        paragraphs: [
          "Most trades have a folder of finished-job photos and nothing else. The ones that are missing are often the ones that do the persuading.",
          "The van, clean, outside a normal house. It says you turn up in something that looks like a business.",
          "You, or your lads, actually working. Faces beat buildings for trust. It does not need to be posed, and a posed one usually looks worse.",
          "The tidy-up. A photograph of a clean floor and the dust sheets coming off is, to anyone who has had a bad experience with a trade, close to the most reassuring thing on the page.",
          "The bit that is hidden afterwards. The pipework before it is boxed in, the membrane before the tiles go on. Nobody else will ever see that work, which is exactly why showing it is worth something.",
        ],
      },
      {
        heading: "A phone is fine. These are the bits that matter",
        paragraphs: [
          "You do not need a photographer and you do not need a camera. Modern phones are genuinely good. What lets people down is almost always light, lens and clutter, in that order.",
          "Wipe the lens. A phone that lives in a work pocket has a film on it, and it turns every photo slightly foggy. This one change improves more trade photos than anything else on this list.",
          "Use the light that is there. Open the curtains, put the lights on, and stand so the window is behind you rather than in front of you. Avoid the flash indoors — it flattens everything and makes a nice finish look cheap.",
          "Move the rubbish out of the shot. Your bag, the kettle, the empty cups. It takes ten seconds and it is the difference between a professional photo and a snap.",
          "Get closer than feels natural. Most people stand too far back and end up with a small subject in a big room. If the job is the tiling, fill the frame with the tiling.",
          "Hold it straight. Vertical lines that lean make a good job look wonky. Most phones will show you a grid if you turn it on in the camera settings.",
        ],
      },
      {
        heading: "Permission, and what not to put up",
        paragraphs: [
          "This matters more than people assume, and getting it wrong is the kind of thing that turns a happy customer into an unhappy one.",
          "Ask before you photograph somebody's home, and ask again before you put it on the internet. A verbal yes at the time is worth having in a text message afterwards. Most people say yes and are pleased to be asked.",
          "Keep other people's children and other people's faces out of it unless you have asked them directly. Blur number plates and house numbers where they are readable. Do not tag the street or post the address.",
          "If a customer says no, that is the end of it, even for a job you are proud of. There will be another one.",
        ],
      },
      {
        heading: "Where they need to end up",
        paragraphs: [
          "Photographs stuck in a gallery page nobody opens are worth very little. The useful place for them is beside the thing they prove.",
          "Put the bathroom photos on the bathroom page, the roofing photos on the roofing page. Somebody reading about flat roofs should be looking at your flat roofs while they read, not clicking through to a mixed folder and hunting.",
          "The same goes for your Google listing. Photos there are seen by people who have not reached your website at all, and a listing with recent pictures of real work is a different proposition from one with a logo and nothing else.",
          "And keep taking them. The hardest part of this is not the photography, it is remembering on a Tuesday afternoon when you are behind and just want to get home. One good job a month, photographed properly, is a year of material.",
        ],
      },
    ],
  },
  {
    slug: "why-two-agencies-quote-different-prices-for-the-same-job",
    title: "Why Two Agencies Quote Wildly Different Prices for the Same Job",
    description:
      "You asked three people for the same thing and got three numbers that are nowhere near each other. Here is what is actually different between them, and the questions that make the quotes comparable.",
    publishedAt: "2026-11-26",
    keywords: [
      "why marketing quotes differ",
      "how much should marketing cost small business UK",
      "comparing marketing agency quotes",
      "marketing agency pricing UK",
    ],
    sections: [
      {
        paragraphs: [
          "You describe the same job to three people. One comes back with a few hundred pounds, one with a few thousand, and one wants a monthly fee with no end date on it.",
          "The natural conclusion is that somebody is trying it on. Usually nobody is. They have quoted three different jobs, because you asked a question that has three reasonable answers and none of them said which one they were giving you.",
          "Here is what is actually moving underneath those numbers.",
        ],
      },
      {
        heading: "The word covers more than one job",
        paragraphs: [
          "Ask for \"a website\" and you could be asking for any of these: a template with your text in it, a site designed around how your particular business wins work, or a site with something behind it that does a job, like bookings or an online shop.",
          "Those are weeks apart in work. All three are honestly a website.",
          "Same with ads. \"Run my Facebook ads\" might mean pointing an existing campaign at a new budget, or it might mean writing the adverts, shooting the pictures, building the audiences, setting up the tracking so you can tell what worked, and watching it weekly. One of those is an afternoon. The other is a job that never finishes.",
          "So the first reason the numbers differ is that the quotes are not for the same amount of work, and the brief did not make anybody say so.",
        ],
      },
      {
        heading: "Who does the work, and where",
        paragraphs: [
          "A one-person freelancer, an agency with a team, and an overseas studio all have different costs to cover, and that lands in the price before anybody has done anything.",
          "None of those is automatically the right answer. A good freelancer will beat a bad agency every time. But they are buying you different things, and the difference shows up when something goes wrong rather than while everything is fine.",
          "What a team buys you is cover: somebody is still there when one person is ill or busy. What a freelancer buys you is that the person you spoke to is the person doing it. What distance costs you is usually time zones and the small misunderstandings that come from not knowing the place you are selling into.",
          "Work out which of those matters for your job, because you are paying for one of them either way.",
        ],
      },
      {
        heading: "What happens the day after it goes live",
        paragraphs: [
          "This is where the gap between two quotes is often hiding entirely.",
          "The cheaper one frequently ends at launch. The site goes up, the invoice is paid, and the relationship is over. Everything after that is a new conversation: changing a price, adding a service, fixing something that broke when the host updated, renewing the thing nobody told you renews.",
          "The dearer one often includes some of that. Not always, and it is worth checking rather than assuming, because \"support\" means anything from a real monthly block of work to somebody answering an email eventually.",
          "The question that separates them is simple: in six months, when I want to change the prices on one page, what happens and what does it cost?",
        ],
      },
      {
        heading: "With ads, the fee and the spend are two different numbers",
        paragraphs: [
          "This one causes more confusion than anything else on the list, and it is worth being blunt about.",
          "There is what you pay Meta or Google, which goes to them and buys the clicks. And there is what you pay whoever manages it, which goes to them and buys the work. They are separate, they come out of different budgets, and a quote that mentions one number without saying which it is cannot be compared to anything.",
          "Management is usually charged as a flat monthly fee, a percentage of the spend, or sometimes both. A percentage looks cheap while you are spending little and stops looking cheap as you grow. A flat fee is the reverse. Neither is a trick, but they are not the same deal twelve months in, so ask which one you are being offered.",
          "Be careful with anything quoted per lead or per result as well. It can be perfectly fair. It can also mean the incentive is volume rather than quality, and you are the one who has to ring all of them.",
        ],
      },
      {
        heading: "The questions that make three quotes comparable",
        paragraphs: [
          "You do not need to become an expert to compare these properly. You need everybody answering the same questions, in writing.",
        ],
        bullets: [
          "What exactly is included, listed as things, not as a package name?",
          "Who owns it at the end — the site, the domain, the ad account, the content? If the answer is not plainly you, that is the whole conversation.",
          "What happens after it goes live, what is included for how long, and what a change costs once it is not?",
          "For ads: is this your fee, the spend, or both together, and how is the fee worked out?",
          "What do you need from me, and when? A cheap quote that quietly depends on you writing all the text is not cheap.",
          "What would make this take longer or cost more than quoted?",
        ],
      },
      {
        heading: "A cheap quote is not a bad quote",
        paragraphs: [
          "It is worth saying plainly, because the whole industry has an interest in you believing otherwise. Sometimes the cheap quote is the right one. If you need a tidy five-page site and somebody good will build it for a fair price, paying four times that for a bigger process buys you nothing you asked for.",
          "What a cheap quote cannot be is cheap and the same job. If one number is a fraction of the others, something is different, and it is better to find out what before you choose than after.",
          "The useful question is never which is cheapest. It is which of these is quoting the job I actually need, and the only way to know is to make all three describe it in the same words.",
        ],
      },
    ],
  },
  {
    slug: "how-many-pages-does-a-small-business-website-need",
    title: "How Many Pages Does a Small Business Website Really Need?",
    description:
      "Nobody can answer this with a number, and the ones who try are guessing. Here is the question to ask instead, and the handful of pages almost every local business turns out to need.",
    publishedAt: "2026-11-25",
    keywords: [
      "how many pages should a small business website have",
      "small business website structure",
      "service pages vs location pages",
      "how many pages does a website need UK",
    ],
    sections: [
      {
        paragraphs: [
          "It is one of the first questions anybody asks when they are getting a website built, usually because somebody has quoted them per page.",
          "The answers come back fast and they contradict each other. Five. Seven to ten. As many as you can manage. None of them can be right, because none of them asked what the business does.",
          "The number is not the thing to decide. What the pages are for is.",
        ],
      },
      {
        heading: "Count the jobs, not the pages",
        paragraphs: [
          "A page earns its place by doing one of two jobs, and a good website has no pages doing neither.",
          "The first job is being found. Somebody types something into Google and there is a page on your site that answers exactly that. If you fit tyres and you repair alloys, those are two different searches by two different people with two different problems, and one page trying to be both is weaker at both.",
          "The second job is moving somebody closer to getting in touch. Proof that you have done this before. What it costs, or at least how pricing works. Who you are. How to reach you without hunting. These pages rarely rank for anything and they are not supposed to — they do their work on somebody who has already landed.",
          "So the real question is: how many distinct things do people search for, and how many questions do they need answered before they will ring? Count those, and you have your number.",
        ],
      },
      {
        heading: "The set almost everybody ends up with",
        paragraphs: [
          "Across most local service businesses, the same shape appears. Not because it is a rule, but because these are the jobs that keep coming up.",
        ],
        bullets: [
          "A home page that says what you do and where, in the first line, without making anybody scroll to find out.",
          "One page per service you actually want more of. Not one per service you are capable of.",
          "Somewhere to see the work — photos, jobs, before and afters. For a trade this is often the page that does the convincing.",
          "An about page, which matters more for a small business than for a big one, because people are deciding whether to let you into their house.",
          "A contact page that a person can act on in ten seconds.",
          "The dull legal ones: privacy, and terms if you take payment or bookings online.",
        ],
      },
      {
        heading: "Where more pages genuinely help",
        paragraphs: [
          "That is roughly six to twelve pages for most businesses, and it lands there by counting rather than by picking a package. There are then two places where adding more is the right call rather than padding.",
          "Splitting a service that has become two. If one page is trying to cover emergency call-outs and planned installations, the people searching for each want completely different things — one wants to know you can come today, the other wants to know what it costs and how long it takes. Two pages, each honest about one job, beats one page hedging.",
          "Covering the places you work. If you genuinely serve five towns, a page about the work you do in each can make sense, because somebody searching with a town name in it is asking a slightly different question.",
          "But that second one comes with a catch big enough to have ruined plenty of small sites.",
        ],
      },
      {
        heading: "Where more pages cost you",
        paragraphs: [
          "Twenty town pages made by copying one page and swapping the place name is the most common way a small website gets worse by getting bigger.",
          "They read as filler because they are filler, and Google has been consistent for years that it wants pages made for people rather than pages made to catch a search. A visitor who lands on one can tell immediately — the text does not mention anything about their area that you could only know by having worked there.",
          "The same goes for a page about a town you have never had a job in. If somebody rings from it, you will either turn down the work or drive an hour for it, and neither was worth the page.",
          "There is a quieter cost too. Every page is something to keep current. A site with thirty pages where eleven have an old phone number, a service you dropped and a price from two years ago is doing you more harm than a tidy site with eight.",
        ],
      },
      {
        heading: "The test to put any new page through",
        paragraphs: [
          "Before a page goes on the site, one question sorts it: what would somebody have typed, or what would they have wanted to know, for this page to be the answer?",
          "If that can be said in a sentence, build the page. If the honest answer is \"nothing, but we wanted more pages\", it is not a page, it is a paragraph on a page that already exists.",
          "And if two pages would have the same answer to that question, they are one page that has been split in half, and both halves are weaker for it.",
        ],
      },
      {
        heading: "Start smaller than you think",
        paragraphs: [
          "A six-page site where every page is specific, current and written by somebody who does the work beats a twenty-page site assembled to look substantial. It is also far more likely to still be accurate next year.",
          "Pages are easy to add once you know what people actually ask you. They are much harder to maintain once you have fifty you never needed.",
          "If you are being quoted per page, that is worth remembering: the right number is the number of jobs to be done, and it is usually smaller at the start than anybody selling pages will tell you.",
        ],
      },
    ],
  },
  {
    slug: "what-happens-when-you-change-your-ad-budget-mid-flight",
    title: "What Happens to Your Ads When You Change the Budget Mid-Flight",
    description:
      "You have something working and you want more of it. Here is what a budget change actually does to a running ad set, and why nobody can honestly give you a safe percentage.",
    publishedAt: "2026-11-24",
    keywords: [
      "changing Facebook ad budget resets learning",
      "Meta ads budget change learning phase",
      "how to increase Facebook ad budget safely",
      "Facebook ads significant edit",
    ],
    sections: [
      {
        paragraphs: [
          "Something is finally working. The enquiries are coming in at a price you are happy with, and the obvious thought is the right one: spend more.",
          "Then you read a forum post saying that touching the budget resets everything and you will be back to square one. So the budget stays where it is, and the thing that works carries on working at a size that is not worth very much.",
          "It is a fair worry and it is not nonsense. But the advice around it is worse than the problem.",
        ],
      },
      {
        heading: "What a change actually does",
        paragraphs: [
          "Meta's delivery system learns who to show an ad to by showing it to people and watching what happens. While it is working that out, the ad set is in what Meta calls the learning phase, and results during it are less stable and often more expensive.",
          "The ad set leaves that phase after roughly fifty optimisation events in the week following its last significant edit. If you are optimising for leads, that is about fifty leads in seven days — which a lot of small local budgets never reach, and that is its own conversation.",
          "The important words are \"significant edit\". Certain changes restart that clock. A budget change can be one of them. Which is where the trouble starts.",
        ],
      },
      {
        heading: "The number nobody can give you",
        paragraphs: [
          "Search for a safe percentage and you will find one. You will also find a different one.",
          "Some sources say a change of more than 20% restarts the learning. Others say 30%, stated just as confidently. A widely read Meta ads commentator argues it is not a fixed percentage at all, and that the size of the jump is what matters — going from £100 a day to £101 is unlikely to do anything, going from £100 to £1,000 might.",
          "What none of them have is Meta saying so. The help page on significant edits has been there for years and does not give a threshold for budget changes, and the people quoting 20% and 30% are not citing it, because there is nothing there to cite.",
          "We would rather tell you that than pick one of the numbers and sound certain. If somebody hands you a percentage as fact, ask where it came from.",
        ],
      },
      {
        heading: "What is actually agreed",
        paragraphs: [
          "Three things are consistent across every source, including Meta's own wording.",
        ],
        bullets: [
          "The learning phase ends at roughly fifty optimisation events in seven days, counted from the last significant edit.",
          "Some edits restart it and some do not, and budget changes are in the group that can.",
          "A bigger change is more likely to restart it than a smaller one.",
        ],
      },
      {
        heading: "What to do instead of chasing a threshold",
        paragraphs: [
          "Since the exact rule is not published, the sensible approach is one that works whatever the rule turns out to be.",
          "Raise it in steps rather than in one jump. If you want to double the budget, get there over a week or two instead of on a Tuesday afternoon. A series of small rises gives the system less to re-learn each time, and if performance falls apart you know roughly where it started.",
          "Leave it alone in between. Changing the budget every day is not a gradual increase, it is a permanent state of change — the ad set never gets a settled week to learn from. Give each rise several days before deciding whether it worked.",
          "Change one thing at a time. If you raise the budget and swap the creative and widen the audience on the same afternoon, then whatever happens next, you have no idea which of the three did it.",
          "And judge it over a sensible window. The day after a budget change is the worst possible moment to decide whether a budget change was a mistake.",
        ],
      },
      {
        heading: "The bit that catches people out",
        paragraphs: [
          "If your budget is set at campaign level rather than on each ad set — Advantage campaign budget, previously called CBO — then changing it is a change to every ad set underneath it at once.",
          "So one edit can put several ad sets back into learning together, including the ones that were doing fine and that you had no intention of touching. Worth knowing before you adjust a campaign that contains the one ad set earning its keep.",
        ],
      },
      {
        heading: "When to accept the reset and move on",
        paragraphs: [
          "Sometimes the right change is a big one. A budget that is far too small to ever reach fifty events a week is not going to escape the learning phase by being nudged politely, and protecting a learning phase you were never going to exit is protecting nothing.",
          "The same goes for a genuine opportunity. If December is your month, the cost of a few unsettled days is small against three weeks of being too quiet to matter.",
          "The real mistake is not changing the budget. It is changing it, panicking two days later, changing it back, and doing that every week until nothing has ever had a settled fortnight to be judged on.",
        ],
      },
    ],
  },
  {
    slug: "why-two-businesses-on-the-same-street-rank-differently",
    title: "Why Two Businesses on the Same Street Rank Differently",
    description:
      "Same trade, same street, and one of you is third in the map results while the other is nowhere. Distance cannot be the reason, so here is what actually separates them.",
    publishedAt: "2026-11-23",
    keywords: [
      "local SEO ranking factors small business",
      "why competitor ranks higher Google Maps",
      "same street different ranking Google",
      "local pack ranking UK",
    ],
    sections: [
      {
        paragraphs: [
          "Two salons, forty yards apart. Somebody searches for a salon in that town and one of them is in the three results on the map and the other is not in the first ten.",
          "This is the version of the question that is actually worth asking, because it strips out the excuse. You cannot blame distance when you are both on the same street. Whatever is separating you is something one of you has done and the other has not.",
        ],
      },
      {
        heading: "Distance has gone from being the answer to being a tie",
        paragraphs: [
          "Google has said for years that it weighs three things in local results: how relevant the business is to what was typed, how far it is from the searcher, and how prominent it is.",
          "On the same street, distance is a draw. So the whole decision falls on the other two, and relevance and prominence are both things you can see and change.",
          "Worth saying before anything else: there is no single ranking to be in. The order shifts with the exact words typed and with where the person is standing when they type them. Checking from your own shop, on your own phone, logged into your own account, tells you very little. Ask somebody three streets away to search the same thing and you will often get a different three.",
        ],
      },
      {
        heading: "Categories: the first real difference, and the most ignored",
        paragraphs: [
          "Your primary category is the strongest single statement you make about what you are. If one of you is set to \"hair salon\" and the other is set to \"beauty salon\", you are competing for different searches whether you meant to or not.",
          "Open both profiles and compare. The one ranking for the term you want is usually set to the category that matches that term, with the rest added as secondary categories. The one that is not is often set to something broader, or something it chose on the day it signed up and has never looked at since.",
          "Then look at the services listed underneath. A profile with its actual services written out, in the words customers use, is giving Google far more to match against than one with an empty list.",
        ],
      },
      {
        heading: "Reviews, and particularly what the recent ones say",
        paragraphs: [
          "Reviews feed prominence, and the business with more of them, arriving steadily, generally has the advantage. Nobody outside Google can tell you how many you need or what the gap is worth, and anybody quoting you a number has made it up.",
          "What you can compare honestly is the shape of it. How many each of you has. Whether the newest one is from this month or from 2023. Whether the owner has replied to any of them.",
          "The wording matters too. Reviews that mention the actual service — the thing you want to rank for, in the customer's own words — are describing you to Google as well as to the next reader. You cannot script that and should not try, but you can ask in a way that invites it: \"if you have a minute, it helps if you mention what we did\" gets you specifics, where \"please leave us five stars\" gets you nothing to work with.",
        ],
      },
      {
        heading: "How finished the profile is",
        paragraphs: [
          "Go through both, line by line. Opening hours, including the bank holidays. Phone number. Website link. Photos, and when the last one went up. The description. The attributes. Whether messaging is switched on.",
          "Individually none of these looks like it would decide anything. Together they are the difference between a profile that is clearly being run by somebody and one that was set up and abandoned, and the second one is competing with one hand behind its back.",
          "The cheapest half hour in local marketing is opening your listing and your competitor's side by side and filling in every box they have filled in and you have not.",
        ],
      },
      {
        heading: "The website behind the listing",
        paragraphs: [
          "The listing does not stand alone. The page it links to is part of how Google judges what you do and whether you are the real thing in that town.",
          "If one of you links to a home page that mentions the service once and the town not at all, and the other links to a page about that service with the area written into it properly, that is a difference in relevance that has nothing to do with the profile itself.",
          "Same for the basics: name, address and phone number matching across your site and the listings you appear in elsewhere. It is dull work and it is one of the few bits of local SEO where the right answer is not in dispute.",
        ],
      },
      {
        heading: "And some of it you cannot fix this week",
        paragraphs: [
          "Some of the gap is time. A business that has been verified for nine years, mentioned on local sites, written about in the paper, linked to from the trade body it belongs to, has accumulated something you cannot buy back in a fortnight.",
          "That is worth knowing because it changes what success looks like. Overtaking a long-established neighbour on the single most competitive search term in your town may not be the move. Being first for the specific thing you actually do, which they only mention in passing, usually is.",
        ],
        bullets: [
          "Check your ranking from somewhere other than your own premises, on a device that is not signed in as you.",
          "Compare primary categories first. It explains more of these cases than anything else.",
          "Write out your services, in customer words, and keep photos going up.",
          "Fill in every field your competitor has filled in and you have not.",
          "Point the listing at a page about that service and that area, not just your home page.",
          "Ask for reviews in a way that gets the service mentioned, and reply to them.",
        ],
      },
    ],
  },
  {
    slug: "does-a-small-business-need-a-blog-if-nobody-reads-it",
    title: "Does a Small Business Need a Blog If Nobody Reads It?",
    description:
      "Almost nobody reads a small business blog the way they read a newspaper. That is not what it is for. Here is the honest case for having one, and the honest case for not bothering.",
    publishedAt: "2026-11-22",
    keywords: [
      "does a small business need a blog",
      "blogging worth it small business UK",
      "small business blog ideas",
      "business blog SEO UK",
    ],
    sections: [
      {
        paragraphs: [
          "Somebody set you up with a blog when they built your website. There are two posts on it, both from the week it launched, and the second one is called \"Welcome to Our New Website\". Nobody has looked at either since.",
          "So the question is fair: is this worth any of your time, or is it a box that web designers tick?",
          "The honest answer is that the question is usually asked the wrong way round. Almost nobody reads a small business blog in the way you read a newspaper. They never did. That is not the job.",
        ],
      },
      {
        heading: "What a post is actually for",
        paragraphs: [
          "A blog post is a page on your website that answers one question, and it goes on existing after you have written it.",
          "Somebody types that question into Google at eleven at night. If you have a page that answers it properly, you are in the running to be the page they land on. They were not looking for your blog and they do not care that it is a blog. They had a question and your page had the answer.",
          "That is the whole mechanism. Not readership, not subscribers, not anybody coming back next week to see what else you have written. One page, one question, found by the person asking it.",
        ],
      },
      {
        heading: "The second job: something to send people",
        paragraphs: [
          "The use that gets overlooked is the one that has nothing to do with search at all.",
          "When a customer asks how your pricing works, or why you need access to the loft, or what the difference is between the two options you quoted — you can either explain it again on the phone or send them a link to the page where you have already explained it well, once.",
          "That page gets read by exactly the people who need it, at the moment they need it. It saves you the same conversation forty times, and it makes you look like somebody who has thought about the work. Nobody browsing your site would ever find it. That does not make it a wasted page.",
        ],
      },
      {
        heading: "A third one, newer: AI answers",
        paragraphs: [
          "Increasingly people ask a question and get an answer written for them rather than a list of links. Those answers are assembled from pages that explain things clearly.",
          "A site that is five pages of service descriptions gives a system very little to work with. A site that explains, in plain words, what the job involves and what it costs and what goes wrong, is far easier to pull an answer out of — and the answer tends to name the source.",
          "Nobody can tell you exactly how that gets decided, and anybody claiming to has made it up. But the ingredient is the same as it has always been: pages that actually answer something.",
        ],
      },
      {
        heading: "The test before you write anything",
        paragraphs: [
          "One question: would somebody type this into Google?",
          "\"How much does it cost to rewire a three-bed house\" — yes. \"What to check before you book a cleaner\" — yes. \"Our team had a lovely day at the trade show\" — no. \"Five reasons to choose us\" — no, nobody in the history of the internet has searched for that.",
          "The two kinds of page that pass the test are the question somebody asks before they buy, and the question your customers ask you after they have. If a post is not one of those, it is a diary entry, and a diary entry is the thing that gives blogs their reputation.",
        ],
      },
      {
        heading: "Why most of them fail",
        paragraphs: [
          "Not because blogging does not work. Because of how it gets started.",
          "Somebody decides to post weekly, writes four posts in a fortnight, runs out of things to say, and stops. The blog now sits there with its newest item dated eighteen months ago, which is worse than having nothing, because it tells every visitor the site is abandoned.",
          "The other failure is writing for the sake of the word count. Six hundred words that circle round a topic without answering it will not rank and will not help the one customer who reads it. One page that genuinely answers one question beats ten that gesture at ten.",
          "And it is slow. A page published today is not doing anything this month. That is not a flaw to fix, it is the nature of it — which is exactly why it is a bad answer to \"I need work in by Friday\" and a good answer to \"I would like to stop paying for every single enquiry\".",
        ],
      },
      {
        heading: "When the answer is no",
        paragraphs: [
          "If your website has no proper service pages yet, write those first. A blog post sending traffic to a site with nothing solid behind it wastes the visit.",
          "If your Google Business Profile is half filled in, do that first too. For most local businesses it brings in more than the website does, and it takes an afternoon rather than a year.",
          "If nobody in the business will ever write anything and the budget does not stretch to paying somebody who will, then no — do not start one. An empty blog in the navigation is worse than no blog at all, and deleting the link is a two-minute job.",
        ],
      },
      {
        heading: "If you do start",
        paragraphs: [
          "Forget frequency. Nobody is waiting for Thursday's post. One good page a month, or one good page when you have something worth saying, is a blog that works.",
        ],
        bullets: [
          "Write down the ten questions you get asked most. That is your first ten posts, already researched.",
          "Answer one question per page, in the words customers use rather than the words your trade uses.",
          "Put a way to contact you on every post. A page that answers the question and then stops is a page that sends them back to Google.",
          "Link posts to the service page they relate to, and the service page back to them.",
          "Leave the dates on. A page dated last month looks current; the fix for a page dated 2023 is to update it, not to hide when it was written.",
          "If a post stops being true, change it. These pages are assets, not a chronological record.",
        ],
      },
    ],
  },
  {
    slug: "what-a-contact-page-should-actually-have-on-it",
    title: "What a Contact Page Should Actually Have on It",
    description:
      "The contact page is where people land once they have decided. Here is what belongs on it, in what order, and the small things that quietly lose the enquiry.",
    publishedAt: "2026-11-21",
    keywords: [
      "contact page best practices small business",
      "what to put on a contact page",
      "small business contact page",
      "website enquiry form UK",
    ],
    sections: [
      {
        paragraphs: [
          "Most pages on a website are trying to persuade somebody. The contact page is not. By the time anyone opens it they have already decided — they want to get hold of you and they are looking for the quickest way to do it.",
          "Which makes it the easiest page on the site to get right and a surprisingly easy one to get wrong, because the usual mistake is treating it like another page to design rather than a door to open.",
        ],
      },
      {
        heading: "The phone number, as text, near the top",
        paragraphs: [
          "Written out, tappable on a phone, and not inside an image or a graphic. A number somebody has to retype from a picture is a number half of them will not retype.",
          "Put it above the form rather than below it. A good proportion of people on your contact page would rather ring than type, and making them scroll past a form to find out whether they can is a strange thing to do to somebody who is trying to give you money.",
          "If you have a WhatsApp number people actually use, put that next to it. For a lot of trades it is now the first choice, particularly for sending a photo of whatever the problem is.",
        ],
      },
      {
        heading: "Say when you will get back to them",
        paragraphs: [
          "One line: \"we usually reply the same working day\" or \"we answer the phone between 8 and 6, Monday to Saturday\".",
          "This does two things. It stops somebody wondering at nine in the evening whether the form worked, and it quietly tells them you are the kind of business that answers — which is the thing they are actually weighing up while they look at three different websites.",
          "Only write what is true. A page promising a reply within the hour, attached to a business that answers on Tuesday, does more harm than saying nothing at all.",
        ],
      },
      {
        heading: "Where you are, or where you go",
        paragraphs: [
          "If people come to you, the full address and an embedded map. Add the bits that are not on the map and that everybody asks on the phone: where to park, which entrance, what the building looks like from the road.",
          "If you go to them, say the area you cover in the words people use for it. Towns and districts, not \"the North West\". Somebody in Didsbury wants to see Didsbury, or at least Manchester, and will not work out whether they are inside your vague region.",
          "Either way, put the opening hours on the page. They are on your Google listing, they should be here too, and they should match.",
        ],
      },
      {
        heading: "The form: every field costs you",
        paragraphs: [
          "Name, a way to reach them, and a box for what they need. That is usually the whole thing.",
          "Every extra field is another chance for somebody to decide it is too much effort on a phone in a van. Dropdowns asking them to categorise their own job, questions about budget, \"how did you hear about us\" — all of it is useful to you and friction for them, and the enquiry you do not get is worth less than the data you wanted.",
          "If you genuinely need something extra to quote, ask for it in your reply. You will get an answer, because by then they are in a conversation rather than filling in a form.",
          "Make the email and phone fields optional-but-one-required if you can. Plenty of people will give you a number and not an address, or the other way round, and refusing the enquiry because they skipped one is the most avoidable loss on the page.",
        ],
      },
      {
        heading: "What happens after they press send",
        paragraphs: [
          "The thing most contact pages get wrong, and the cheapest to fix.",
          "Pressing send should visibly do something: the form goes away and a real sentence appears saying what happens next and roughly when. Not a flash of green, not a page that looks like it reloaded for no reason.",
          "An automatic email straight afterwards is better still. Two lines, in your name, saying you have got it and will come back shortly. It costs nothing, it goes out in seconds, and it means nobody is sat there wondering whether to fill it in again or ring somebody else.",
        ],
      },
      {
        heading: "It should not be the only way through",
        paragraphs: [
          "A phone number in the header on every page, so nobody has to find the contact page to find you. The same number in the footer. On a service page, a way to enquire about that service without going anywhere else.",
          "The contact page is a destination for people who went looking for it. Most people do not go looking — they decide while reading about the thing they want, and whatever is in front of them at that moment is what they use.",
        ],
        bullets: [
          "Phone number as text, tappable, above the form.",
          "One honest line about when you reply.",
          "Address and parking, or the towns you cover.",
          "Three fields, not nine.",
          "A real confirmation, and an email that follows it.",
        ],
      },
    ],
  },
  {
    slug: "can-you-run-instagram-ads-without-a-facebook-page",
    title: "Can You Run Instagram Ads Without a Facebook Page?",
    description:
      "Technically yes, once. After that you need a Page. Here is exactly where the line falls, and why a Page you never post on is the usual answer.",
    publishedAt: "2026-11-20",
    keywords: [
      "Instagram ads without Facebook",
      "do I need a Facebook page for Instagram ads",
      "Instagram professional account ads",
      "Instagram advertising UK",
    ],
    sections: [
      {
        paragraphs: [
          "This comes up constantly, usually from somebody who has built a real following on Instagram and has no interest in Facebook whatsoever. They do not want a Page, they do not want to maintain one, and they want to know whether they can advertise without it.",
          "The short answer is: once. After that, no.",
        ],
      },
      {
        heading: "What you can do without a Page",
        paragraphs: [
          "If you have an Instagram professional account — a business or creator account rather than a personal one — you can boost a post from the app itself, and the first time you do that Meta does not insist on a Facebook Page or a separate ad account.",
          "That is the whole of the exception. It is designed to get somebody from \"I have never advertised\" to \"I have spent twenty pounds\" without a form in the way, and for that it works.",
          "What it is not is a way to run advertising. You get the Boost button and very little else: no proper audience building, no control over placements, no comparing one version against another, and no useful reporting afterwards.",
        ],
      },
      {
        heading: "Where the Page becomes unavoidable",
        paragraphs: [
          "Every boost after the first one needs a Facebook Page attached. So does anything built in Meta Ads Manager, which is where all the actual controls live.",
          "That is worth knowing before you start rather than after. A business that boosts one post, likes the result and decides to do it properly hits the requirement at exactly the moment it has decided to spend money, which is an annoying place to find a blocker.",
          "There is also a smaller requirement people trip on first: a personal Instagram account cannot advertise at all. If the Promote button is not there, that is usually why. Switching to a professional account is free, takes about a minute in settings, and does not change how your profile looks to anybody.",
        ],
      },
      {
        heading: "A Page you never post on is fine",
        paragraphs: [
          "This is the bit that resolves it for most people, and it gets missed because nobody says it out loud.",
          "The Facebook Page is an identity for the advertising system. It is the thing your ad appears to be from, it is where somebody lands if they tap the name, and it is what Meta hangs the permissions off. Nothing requires you to post on it.",
          "Plenty of businesses advertising on Instagram have a Facebook Page with a logo, a cover image, correct contact details and opening hours, and nothing else. It is not neglect, it is a deliberate decision about where the audience actually is.",
          "If you do set one up, spend twenty minutes making it look intentional rather than abandoned — the name matching your Instagram handle, a decent profile picture, the address and phone number filled in, and a link to your website. Somebody will tap it eventually and it should not look like a dead end.",
        ],
      },
      {
        heading: "Placements are a separate question",
        paragraphs: [
          "Having a Page does not mean your ads run on Facebook. Those are two different things and people conflate them constantly.",
          "In Ads Manager you choose where ads appear, and you can restrict that to Instagram placements only — feed, stories, reels, explore — with nothing at all showing on Facebook. The Page sits behind it as the identity and never sees a penny of the budget.",
          "Whether that is a good idea is a separate argument. Leaving Facebook placements on sometimes brings cheaper results than expected, particularly for trades and local services, and it costs nothing to find out and turn them off again if the quality is poor.",
        ],
      },
      {
        heading: "Check it before you plan around it",
        paragraphs: [
          "Meta changes the edges of this periodically, and guides written a year ago describe rules that no longer hold. What is written above matches Meta's own help pages at the time of writing, but if the answer matters to how you are planning to spend, look at their current documentation rather than taking anybody's word for it, including ours.",
          "The practical position has been stable for a while, though: a professional account is required, a Page is required for anything beyond a first boost, and the Page does not have to be a Facebook strategy. It has to exist.",
        ],
      },
    ],
  },
  {
    slug: "writing-a-google-business-profile-description-that-does-something",
    title: "Writing a Google Business Profile Description That Does Something",
    description:
      "The description box on your Google listing is usually empty or stuffed with keywords. Here is what Google will not allow in it, and what to write instead.",
    publishedAt: "2026-11-19",
    keywords: [
      "Google Business Profile description tips",
      "business description examples local",
      "Google Business Profile description",
      "local SEO Google listing",
    ],
    sections: [
      {
        paragraphs: [
          "Most Google Business Profile descriptions fall into one of two piles. Either the box is empty, because nobody got round to it, or it reads like this: \"We are the leading provider of professional, affordable, high-quality services in Manchester, Stockport, Oldham, Bolton and surrounding areas.\"",
          "The second one is worse than the first. The empty box at least does not actively put anybody off.",
        ],
      },
      {
        heading: "It is not where your ranking comes from",
        paragraphs: [
          "This is the thing worth knowing before you write a word, because it changes what you write.",
          "Where you appear in the map results is driven mostly by how close you are to the person searching, what your business categories say, and the general strength and consistency of your business information across the web. The description is not doing that work.",
          "Which means the keyword-stuffed version is paying a real cost for nothing. It reads badly to the one audience it does reach, and that audience is people who have already found you and are deciding whether to ring.",
          "So write it for them. The person reading your description is not browsing. They have searched for something, seen your name, and tapped it. The only question in their head is whether you are the right place to call.",
        ],
      },
      {
        heading: "What Google will not let you put in it",
        paragraphs: [
          "Descriptions go through a review, and a surprising number get quietly rejected or stripped. The rules are not obscure, they are just not advertised:",
        ],
        bullets: [
          "No URLs or links of any kind.",
          "No phone numbers or email addresses.",
          "No offers, discounts or sales language — no \"20% off this month\", no \"call now for a free quote\".",
          "No ALL CAPS beyond normal use, and no strings of special characters.",
          "Nothing misleading about what you do or where you do it.",
        ],
      },
      {
        heading: "Say what you do, where, and who for",
        paragraphs: [
          "You get 750 characters. That sounds like a lot and is about a short paragraph.",
          "Only the first couple of lines are visible before it collapses behind a \"more\" link, and exactly where that falls depends on the device somebody is holding. So the first sentence has to work on its own.",
          "Put three things in it: what you actually do, the area you actually cover, and who you are for. Plain nouns beat adjectives every time. \"Professional, reliable service\" tells somebody nothing — every business on the page claims it. \"MOT, servicing and diagnostics for cars and vans\" tells them whether to ring.",
          "After the first line, use the room for the things people genuinely want to know before calling: whether you do the specific thing they need, whether you cover their area, how long you have been going, and anything about you that is actually unusual.",
        ],
      },
      {
        heading: "A shape that works",
        paragraphs: [
          "Hypothetically, say you fit and repair tyres in Oldham. Something along these lines does the job:",
          "\"Tyre fitting, puncture repairs and wheel alignment for cars and vans in Oldham and the surrounding area. We stock budget through to premium brands and can usually fit the same day. Family run since 2011, working from a two-bay unit off Chadderton Way, with free parking while you wait. We also come out to you for mobile fitting across Greater Manchester.\"",
          "No adjectives doing the work. No list of twelve towns. It answers the questions somebody is actually holding: do you do my thing, can you do it soon, where are you, and can I park.",
          "The things that make it useful are the specifics — same day, two bays, free parking, mobile fitting. Those are the bits a competitor cannot copy by writing \"professional\" harder.",
        ],
      },
      {
        heading: "What to do once it is written",
        paragraphs: [
          "Read it out loud. If any sentence would sound strange said to a customer on the phone, rewrite it. That one test removes most of the keyword stuffing on its own.",
          "Then check it against your categories and your services list, because those are doing the ranking work the description is not. A description mentioning something you have not added as a service is a sign your profile is incomplete somewhere more important.",
          "And leave it alone afterwards. The description is not something to rewrite monthly. Get it right, then spend the attention on the parts of the listing that do move things: photos, reviews, and keeping your opening hours honest.",
        ],
      },
    ],
  },
  {
    slug: "the-four-numbers-a-small-business-actually-needs-from-its-marketing",
    title: "The Four Numbers a Small Business Actually Needs From Its Marketing",
    description:
      "Most marketing reports are twelve pages of numbers that change nothing. Here are the four worth knowing, and the popular ones quietly wasting your attention.",
    publishedAt: "2026-11-18",
    keywords: [
      "marketing metrics for small business",
      "what to measure marketing small business",
      "cost per lead UK",
      "marketing report small business",
    ],
    sections: [
      {
        paragraphs: [
          "Ask most agencies for a report and you get twelve pages. Impressions, reach, click-through rate, engagement, a graph that goes up and to the right, and somewhere near the back, if you are lucky, how many people actually got in touch.",
          "Almost none of it changes what anybody does on Monday. Four numbers do.",
        ],
      },
      {
        heading: "1. How many enquiries, and from where",
        paragraphs: [
          "Not clicks. Not visits. People who rang, filled something in, or messaged you, counted separately by where they came from.",
          "The \"from where\" is the part that gets skipped and it is the part that matters. Forty enquiries is a nice number and a useless one. Forty enquiries of which twenty-eight came from Google Ads, nine from the map listing and three from Instagram is a number you can act on, because now you know which one to put more into.",
          "If nobody can tell you the split, nobody can tell you what is working, and every decision after that is a guess wearing a chart.",
        ],
      },
      {
        heading: "2. What each enquiry cost",
        paragraphs: [
          "Advertising spend divided by enquiries. That is the whole calculation, and it is the single most useful figure in small business marketing.",
          "It is useful because it is comparable. It tells you whether this month beat last month, and whether the thing you changed helped. It also sets a ceiling: once you know an enquiry costs you a certain amount and you know how many enquiries become customers, you know what you can afford to spend before the maths stops working.",
          "Be careful comparing it to anybody else's. Cost per enquiry varies enormously between trades, towns and seasons, so a figure that is excellent in one market is poor in another. The only comparison that means much is against your own last three months.",
        ],
      },
      {
        heading: "3. How many became customers",
        paragraphs: [
          "The number that stops you optimising the wrong thing.",
          "Cheap enquiries are easy to manufacture. Widen the targeting, loosen the wording, ask for less on the form, and the cost per enquiry falls while the quality falls faster. The only way to catch that is to track what happens after the enquiry arrives.",
          "This one usually has to come from you rather than from the ad account, because the sale happens in your diary and not on a platform. A column in a spreadsheet is enough to start. Without it, a report can show everything improving while the business gets quieter, which happens more often than anyone admits.",
        ],
      },
      {
        heading: "4. How fast you answer",
        paragraphs: [
          "The one nobody measures and most people lose work to.",
          "An enquiry that sits for a day is competing with every other business the person contacted that afternoon. You do not need a study to know how that ends, because you have been the customer in that situation yourself.",
          "Measuring it is simple: the time between the enquiry arriving and a real human responding. Watch it for a fortnight and most businesses find a pattern they did not know about, usually involving evenings, weekends, or whoever covers the phone on a Thursday.",
          "It is also the cheapest of the four to fix. No budget, no new campaign, just answering faster.",
        ],
      },
      {
        heading: "What to stop looking at",
        paragraphs: [
          "Impressions and reach tell you a number was dialled, not that anybody picked up. Click-through rate matters to the person managing the ads and should not be the headline on a report to a business owner. Follower count has never in itself paid for a van.",
          "None of these are fake numbers and none are useless to a specialist. They are just the wrong altitude for the person deciding whether to keep spending.",
          "A reasonable test for any figure in a marketing report: if it went up by half, would you do anything differently? If not, it is decoration.",
        ],
        bullets: [
          "Enquiries, split by where they came from.",
          "Cost per enquiry, compared only to your own history.",
          "How many became customers.",
          "How long they waited for an answer.",
        ],
      },
      {
        heading: "Where the numbers come from",
        paragraphs: [
          "Enquiries and cost per enquiry come out of the ad platforms, provided conversion tracking is actually set up, which on a surprising number of accounts it is not. Customers and response time come from you.",
          "That split is worth knowing when you read a report. An agency can hand you the first two honestly; the last two only exist if someone is writing them down. If nobody is, that is the first thing to fix, and it costs nothing but the habit.",
        ],
      },
    ],
  },
  {
    slug: "why-pausing-the-wrong-thing-resets-your-campaign",
    title: "Why Pausing the Wrong Thing Resets Your Campaign",
    description:
      "Meta's learning phase sits on the ad set, not the campaign or the ad. Knowing that changes which switch you are allowed to touch, and which costs you a week.",
    publishedAt: "2026-11-17",
    keywords: [
      "Facebook ads learning phase reset",
      "pausing ad vs ad set",
      "Meta ads significant edit",
      "why did my Facebook campaign restart learning",
    ],
    sections: [
      {
        paragraphs: [
          "Somebody tells you a Meta ad is underperforming, so you pause it. A week later the whole thing is spending worse than it was before you touched anything, and nobody can tell you why.",
          "Usually it is because the switch that got flicked was not the one that was meant to be flicked. Meta's three levels look like a tidy hierarchy and behave like nothing of the sort.",
        ],
      },
      {
        heading: "The learning phase lives on the ad set",
        paragraphs: [
          "This is the fact everything else hangs off, and it is worth being precise about it. Meta's own help page is titled \"About the learning phase for ad sets in Meta Ads Manager\". Not campaigns. Not ads. Ad sets.",
          "An ad set is the middle layer: the budget, the audience, the placements, the thing you are optimising for. When Meta talks about an ad set \"learning\", it means the delivery system is working out who to show your ads to and what a result costs, and it is doing that per ad set.",
          "So the question to ask before changing anything is not \"is this a big change\". It is \"does this change land on an ad set\".",
        ],
      },
      {
        heading: "Pausing an ad is not the same as pausing an ad set",
        paragraphs: [
          "Turning off one ad inside an ad set that has three of them leaves the ad set running. The budget stays where it is, the audience stays where it is, and the other two ads carry on.",
          "Pausing the ad set stops all of it. The budget stops spending, and when you switch it back on you may not get back the delivery you had — Meta has been learning on that ad set, and a long enough gap means it starts that work again.",
          "The same logic applies to editing. Rewording one ad's text is a change to an ad. Changing the audience, the budget, the placements or the optimisation event is a change to the ad set, which is the layer that is learning.",
        ],
        bullets: [
          "Pausing one ad of several: the ad set keeps running.",
          "Pausing the ad set: everything under it stops, and you risk the learning with it.",
          "Pausing the campaign: everything under that stops, across every ad set in it.",
        ],
      },
      {
        heading: "The thresholds nobody can actually pin down",
        paragraphs: [
          "Here is where most advice gets confident and should not. Search for how much you can change a budget before learning resets and you will be told twenty per cent, with no source. Search for how long an ad set can be paused before it loses its learning and you will be told seven days, also with no source.",
          "Those numbers may well be right. We could not confirm either from Meta's own documentation — its help pages are built in a way that does not hand their text over to anything but a browser — and the third-party guides that state them do not agree with each other on whether bid changes count, or whether adding a new ad to a working ad set resets anything.",
          "So treat them as rules of thumb held loosely. The direction is reliable even where the number is not: small, infrequent changes are safer than large, frequent ones, and changes to an ad set are riskier than changes to an ad.",
        ],
      },
      {
        heading: "What the learning phase is actually waiting for",
        paragraphs: [
          "The widely cited figure, and the one Meta has published guidance around, is roughly fifty optimisation events in the seven days after the last significant edit. An optimisation event is whatever you told the ad set to go and get: a lead, a purchase, a message.",
          "Read that back and the real problem appears. If your ad set is getting eight leads a week, it does not matter how carefully you avoid resetting anything, because it was never going to reach fifty in seven days in the first place.",
          "A lot of small accounts are permanently in learning, and no amount of leaving it alone fixes that. The fix is fewer ad sets sharing the same budget, or optimising for an event that happens more often, not more patience.",
        ],
      },
      {
        heading: "A workable rule",
        paragraphs: [
          "Decide what you are testing before you touch anything, then change one thing at the ad set level and leave it alone for a week. If the thing you want to change is an ad, change the ad and stop worrying about it.",
          "Resist the daily tidy-up. Pausing an ad set on Tuesday because Monday looked bad, then turning it back on Wednesday, is two significant events in a window where there should have been none, and you will never know what the ad set would have done because it never got to find out either.",
          "And check which level you are on before you click. In Ads Manager the three tabs look almost identical, the toggles look identical, and the one that costs you a week looks exactly like the one that costs you nothing.",
        ],
      },
    ],
  },
  {
    slug: "your-title-tag-the-sixty-characters-that-decide-the-click",
    title: "Your Title Tag: The Sixty Characters That Decide the Click",
    description:
      "The title tag is the blue line people click in Google. Here is how long it can actually be, what belongs in it, and the mistake nearly every small business site makes.",
    publishedAt: "2026-11-16",
    keywords: [
      "title tag length SEO",
      "page title for local business",
      "how long should a page title be",
      "title tag best practice UK",
    ],
    sections: [
      {
        paragraphs: [
          "The title tag is the blue line in Google. It is not the heading on your page, and on most sites it is not the same text — it is a separate field, set in the page's code, and it is the single thing that decides whether somebody clicks you or the business below you.",
          "It gets less attention than almost anything else on a website, usually because nobody can see it while they are building the page.",
        ],
      },
      {
        heading: "Sixty characters, give or take",
        paragraphs: [
          "Google does not count characters, it measures pixel width, which is why there is no exact number anyone can give you. In practice titles start getting cut off somewhere around 580 pixels, which lands at roughly 55 to 60 characters in the font Google uses.",
          "Past that you get an ellipsis. The page still ranks exactly as well — truncation is not a penalty — but the end of your sentence is gone, and if that is where you put the useful part, you have wasted it.",
          "The practical rule: write the title so it still makes sense if the last third disappears.",
        ],
      },
      {
        heading: "The mistake nearly everyone makes",
        paragraphs: [
          "Most small business sites put the company name first. \"Smith & Sons Plumbing — Emergency Plumber, Leeds\" spends its first twenty characters on something the searcher has never heard of, and pushes what they actually typed to the end, where it may get cut.",
          "Turn it round. The thing they searched for goes first; your name goes last, where it is still visible on most results and does no harm if it is not.",
          "\"Emergency Plumber in Leeds — Smith & Sons\" is the same information in the order that matters.",
        ],
        bullets: [
          "What the page is about, in the words a customer would use.",
          "Where you are, if you serve a place — this is doing a lot of work in local search.",
          "Your business name, last.",
        ],
      },
      {
        heading: "One per page, and no two the same",
        paragraphs: [
          "Every page needs its own title. Sites built in a hurry often ship with the same one on every page, or with the template's default still sitting there, and that tells Google the pages are interchangeable.",
          "Duplicate titles also make your own search results unreadable. If somebody sees four identical blue lines from your site, they have no way to pick the right one, so they pick somebody else's.",
          "This is worth actually checking rather than assuming. View the page source and look for the title element, or search Google for your domain and read what comes back.",
        ],
      },
      {
        heading: "Write it for the click, not the robot",
        paragraphs: [
          "Stuffing a title with keywords used to work and now mostly reads as spam to the person deciding whether to click. \"Plumber Leeds | Plumbing Leeds | Emergency Plumbing Leeds | Boiler Repair Leeds\" is a title that nobody clicks.",
          "A plain, specific, human sentence beats a list of search terms. Google is also perfectly willing to rewrite a title it thinks is unhelpful, and when it rewrites one it usually pulls from your page heading instead — so a bad title is not just ignored, it hands the decision to an algorithm.",
          "Where you genuinely have something a competitor does not, put it in. Open 24 hours. No call-out fee. Same-day. Those earn their characters.",
        ],
      },
      {
        heading: "Worth half an hour",
        paragraphs: [
          "Go through your main pages — home, each service, each location — and read the titles out loud as if you were the customer. Does each one say what the page is, where it is, and why click this one?",
          "It is one of the few changes you can make in an afternoon that affects every search result you already appear in. You are not trying to rank higher. You are trying to get clicked by the people who already found you, which is a much shorter distance to travel.",
        ],
      },
    ],
  },
  {
    slug: "why-your-enquiry-form-gets-spam-and-what-actually-stops-it",
    title: "Why Your Enquiry Form Gets Spam, and What Actually Stops It",
    description:
      "Form spam is almost never a person. It is a script that found your form the same way Google did. Here is what actually stops it, and what only makes the form harder for real customers.",
    publishedAt: "2026-11-13",
    keywords: [
      "stop contact form spam UK",
      "contact form spam small business",
      "why do I get spam through my website form",
      "honeypot field contact form",
    ],
    sections: [
      {
        paragraphs: [
          "You put a form on your website so customers could reach you. What arrives instead is three messages a day offering SEO services, a few in alphabets you do not read, and the occasional one that is just a link.",
          "The real enquiries are still in there. They are just buried, and after a fortnight of deleting rubbish you stop opening the notifications properly — which is the actual cost. The spam does not waste your time. It teaches you to ignore the inbox the customers use.",
        ],
      },
      {
        heading: "It is not a person, and you were not targeted",
        paragraphs: [
          "Almost none of this is typed by anybody. It is a script working through a list of websites, filling in whatever fields it finds and pressing submit. Your form was found the same way Google found it: it is on a public page.",
          "That matters because it tells you what will and will not work. There is nobody to block. Changing your email address does nothing. The script does not care what your business does, where you are, or how big you are — a plumber in Dudley and a law firm in Leeds get the same volume from the same sources.",
          "It also means the fix is mechanical. You are not outwitting a human. You are making your form marginally more expensive to submit than the thousand other forms on the list.",
        ],
      },
      {
        heading: "The honeypot: one hidden field, most of the problem gone",
        paragraphs: [
          "Add a field to the form that nobody can see. Hide it with CSS, label it something a script would want to fill in, and tell real browsers to skip it. A human never knows it exists. A script fills in every field it can find, because that is all it does.",
          "Then throw away any submission where that field has something in it.",
          "It costs nothing, it loads nothing, and it removes a large share of automated submissions on its own. It is the first thing to do and most sites never do it.",
        ],
      },
      {
        heading: "Timing, which catches most of the rest",
        paragraphs: [
          "Record when the form was loaded and check how long it took to submit. A person reading a page, deciding to make contact and typing their details takes several seconds at the very least. A script does it instantly.",
          "Reject anything that comes back faster than about three seconds and you catch most of what the honeypot missed, again without a real customer ever noticing.",
          "Between those two, a small business form usually goes from a daily nuisance to the occasional stray.",
        ],
      },
      {
        heading: "What to be careful with",
        paragraphs: [
          "The instinct is to reach for a CAPTCHA, and it does work. The trade is that you have put a puzzle between a customer and contacting you, and some of them will not finish it — the ones on a bad connection, the ones using a screen reader, the ones who simply cannot be bothered. On a form that generates enquiries you are paying to receive, that is a real cost.",
          "If you do add one, use an invisible or score-based version that only challenges the suspicious, rather than making everybody identify traffic lights.",
          "Two other things worth knowing:",
        ],
        bullets: [
          "Required fields and minimum lengths stop almost nothing. Scripts fill in every field, and they are happy to type two hundred characters.",
          "Never put a bare email address in the page's HTML as a link. It will be harvested. Use a form, or write the address in a way a script cannot read as one.",
          "If your form sends from your own domain, make sure SPF and DKIM are set up. Otherwise your enquiry notifications land in your own spam folder, which looks exactly like having no enquiries.",
        ],
      },
      {
        heading: "The part people skip",
        paragraphs: [
          "Whatever you do, some will get through. The thing that keeps it manageable is not the filter — it is making sure a real enquiry cannot be lost among the ones that are not.",
          "That means enquiries landing somewhere with a status, rather than in an inbox with everything else. A form submission that becomes a row you can mark as answered is one you cannot accidentally delete at eight in the morning along with four pieces of rubbish.",
          "Spam is annoying. Spam plus an inbox with no system behind it is how businesses lose work they already paid to generate.",
        ],
      },
    ],
  },
  {
    slug: "what-happens-to-a-lead-when-nobody-answers-the-phone",
    title: "What Happens to a Lead When Nobody Answers the Phone",
    description:
      "A missed call is not a lead waiting patiently for you to ring back. Here is what the caller actually does in the next few minutes, and the cheapest ways to stop losing them.",
    publishedAt: "2026-11-12",
    keywords: [
      "missed calls losing business",
      "responding to enquiries fast",
      "missed call text back small business",
      "why customers don't leave voicemails",
    ],
    sections: [
      {
        paragraphs: [
          "You are under a car, on a roof, mid-treatment, or driving. The phone rings and you cannot get to it. By the time you are free it is two hours later, there is a missed call from a number you do not recognise, and no voicemail.",
          "Most people treat that as a job to do later. Ring them back this evening, see what they wanted.",
          "The problem is that the person on the other end did not experience it as a pause. They experienced it as an answer.",
        ],
      },
      {
        heading: "What the caller does in the next four minutes",
        paragraphs: [
          "Somebody ringing a local business about a problem is almost never ringing one local business. They are working down a list, and your number happened to be at the top of it.",
          "When you do not pick up, they do not sit and wonder about you. They press back and ring the next one. If that one answers, your enquiry is over before you have even seen that it existed. You will ring back later and get a polite \"sorry, I\'ve already booked someone in\" — and you will never know whether it was price, timing, or simply that you were second to the phone.",
          "This is the part that makes missed calls so expensive and so invisible. A lost quote leaves a trace. A missed call leaves nothing but a number.",
        ],
      },
      {
        heading: "Voicemail is not the safety net you think it is",
        paragraphs: [
          "The instinct is to point people at voicemail and assume that catches the serious ones. In practice very few people leave one. Leaving a voicemail means saying your problem out loud to a machine, giving your number slowly and clearly, and then waiting an unknown length of time to be rung back by somebody who may be about to tell you they cannot help anyway.",
          "Pressing back and ringing the next listing takes four seconds and gets a human. Most people choose the four seconds.",
          "Voicemail does still earn its place for the callers who genuinely want you specifically — an existing customer, a referral who was given your name. It just does not catch the cold enquiry, and the cold enquiry is the one your advertising paid for.",
        ],
      },
      {
        heading: "The cheapest fix is an automatic text",
        paragraphs: [
          "If a missed call triggers an immediate text message, the dynamic changes completely. The caller gets something back within seconds, from you, while they still have your name on the screen.",
          "It works because it costs them nothing. They do not have to explain themselves to a machine or hold a slot in their day open. They can reply with a sentence about what they need and get on with their morning, and the conversation is now in writing where you can pick it up between jobs.",
          "The message does not need to be clever. It needs to say who you are, that you have seen the call, and what happens next:",
        ],
        bullets: [
          "Name the business, so it is obvious who is texting.",
          "Say plainly that you missed the call and are on a job.",
          "Give a realistic time you will ring back — and make it one you will actually hit.",
          "Invite them to text what they need, so you have something to work with before you call.",
        ],
      },
      {
        heading: "If you have no system at all, do these two things",
        paragraphs: [
          "Not everybody is ready to put software behind their phone, and you do not need to in order to stop the worst of the bleeding.",
          "First, change the voicemail greeting. Most are the network default or a mumbled line recorded in a car park years ago. Record one that names the business, says you are likely on a job, and tells people they will get a faster answer by texting the same number. That one change turns a dead end into a route.",
          "Second, decide who the phone belongs to when you cannot hold it. For a lot of one and two person businesses the honest answer is nobody, which is how calls go unanswered all day. Diverting to a family member, a part-time answering service, or even a second handset in the office is not glamorous, but a human voice beats every piece of automation ever built.",
        ],
      },
      {
        heading: "The number worth actually knowing",
        paragraphs: [
          "Almost nobody running a small business knows how many calls they miss in a week. They know the feeling of a busy phone, and they know roughly what they booked, and the gap between those two things never gets counted.",
          "It is worth counting, because it reframes the whole conversation about advertising. If you are paying for ads to make the phone ring and a meaningful share of those rings go unanswered, the problem is not the campaign and more budget will not fix it. You are paying to generate enquiries and then losing them at the last step, which is the most expensive place to lose anything.",
          "Count the missed calls for two weeks. Not an estimate — the actual log on the handset. Then decide whether the next bit of money goes on more leads, or on making sure you answer the ones you already get.",
        ],
      },
    ],
  },
  {
    slug: "why-your-business-doesnt-show-on-google-maps-from-across-town",
    title: "Why Your Business Doesn't Show on Google Maps From Across Town",
    description:
      "You search your own business and it's right there. Your mate two miles away searches the same thing and you're nowhere. Here is why that happens, and which parts of it you can actually change.",
    publishedAt: "2026-11-11",
    keywords: [
      "why isn't my business showing on Google Maps",
      "Google Maps ranking distance",
      "business not showing in local search UK",
      "Google Business Profile not appearing",
    ],
    sections: [
      {
        paragraphs: [
          "You type your trade and your town into your phone and there you are, second in the map pack, looking exactly as you should.",
          "Then somebody who lives on the other side of town tries the same search and cannot find you at all. They scroll, they give up, they ring the place that did come up.",
          "Nothing is broken. Nobody has hidden your listing. You are both getting the right answer to a slightly different question.",
        ],
      },
      {
        heading: "The map moves with the person searching, not with you",
        paragraphs: [
          "A normal Google search is roughly the same for everybody. Local results are not. They are assembled around wherever the phone is standing when the search is typed.",
          "So there is no single position you hold. You rank differently on the high street than you do in the estate at the edge of town, and differently again two streets from that. One business can be first in the map pack for somebody outside their unit and invisible to somebody four miles away looking for exactly the same thing.",
          "This is why checking your own ranking from your own premises is close to useless as a measurement. You are standing on the single best spot on earth for your listing, logged into the account that owns it, with a search history full of your own name. Of course you come first.",
        ],
      },
      {
        heading: "The three things Google says it is weighing",
        paragraphs: [
          "Google has been consistent for years about what decides local results, and it is worth knowing because two of the three are things you can genuinely work on.",
        ],
        bullets: [
          "Relevance — how well what your listing says matches what was typed. Your primary category is doing most of this work.",
          "Distance — how far you are from the searcher, or from the area they named if they named one.",
          "Prominence — how well known the business is, which pulls on reviews, your wider presence online, and what your website says about you.",
        ],
      },
      {
        heading: "What \"service area\" does and does not do",
        paragraphs: [
          "Distance is the one you cannot argue with. You cannot move your unit, and no amount of optimising makes you nearer to somebody than you are. What you can do is make the other two strong enough that distance has to work harder to rule you out.",
          "Most people, told they are not showing across town, go into their listing and add every town within thirty miles to the service area. It feels like it should fix it. It does not.",
          "Setting a service area tells Google where you are willing to travel. It does not move the pin, and it does not make you a local business in a town you have no presence in. A mobile valeter in Barking who lists Watford is still, as far as the map is concerned, in Barking.",
          "That is not a reason to leave it blank if you genuinely travel. It is a reason not to expect it to do something it was never built to do, and a reason not to list half of England in the hope that one sticks.",
        ],
      },
      {
        heading: "The parts that are actually yours to fix",
        paragraphs: [
          "Before you conclude that distance has beaten you, go through the things that have nothing to do with where you are standing.",
        ],
        bullets: [
          "Primary category. Not the most impressive one, the most accurate one — it does more for relevance than any other single field.",
          "Reviews, and recent ones. A listing with thirty reviews spread across three years reads differently to one with thirty in the last six months.",
          "Your actual opening hours, kept true. A business shown as closed when somebody is looking is a business they scroll past.",
          "Photos that are yours, of your work and your premises, rather than stock pictures of a generic shop front.",
          "A website that says where you are, in text, on the page — not only in an image of a letterhead in the footer.",
        ],
      },
      {
        heading: "When distance really has beaten you",
        paragraphs: [
          "None of those are tricks and none of them work overnight. They are the difference between being ruled out at four miles and being worth showing at six.",
          "Sometimes, though, the honest answer is that you are too far away, and no amount of profile work changes it. If you are twelve miles out and somebody in the town centre is surrounded by competitors doing the same job, you are not going to appear in their map pack. That is the system working as intended, not a fault.",
          "That is the point at which paid search earns its place, because an advert is not bound by the same proximity rules in the same way. It is also the point to be honest with yourself about whether that town is a market you actually want, or just one you would like to appear in.",
          "There is a cheaper answer too, and it is the one most businesses skip: get properly dominant in the three or four miles you really do own before spending anything trying to be visible in a town you have never worked in.",
        ],
      },
      {
        heading: "The short version",
        paragraphs: [
          "You do not have a ranking. You have a different ranking for every place a person might be standing, and the one you see from your own doorstep is the most flattering of all of them.",
          "Check it the way a customer would — someone else's phone, somewhere else in town, not logged into anything. Then spend your effort on category, reviews and what your site actually says, because those are the levers that exist. The distance one does not.",
        ],
      },
    ],
  },
  {
    slug: "what-to-do-in-your-first-week-with-a-new-ad-account",
    title: "What to Do in Your First Week With a New Ad Account",
    description:
      "Most of the damage done to a small ad account happens in the first seven days, and almost all of it comes from the owner trying to help. Here is what to do instead.",
    publishedAt: "2026-11-10",
    keywords: [
      "new Facebook ad account warm up",
      "first week running Meta ads",
      "new ad account no results",
      "Facebook ads learning phase reset",
    ],
    sections: [
      {
        paragraphs: [
          "The account is live. The card is on it. You have spent money for four days and had two enquiries, one of which was somebody asking if you sell tyres.",
          "This is the week where most small accounts get broken rather than built, and almost always by the person paying for them. Not through neglect. Through helping.",
        ],
      },
      {
        heading: "Start on the budget you intend to keep",
        paragraphs: [
          "The common pattern is to start high to “give it a proper test”, panic at the spend on day three, and cut it in half. Or the reverse, start at a fiver to be safe, see nothing happen, and jump to fifty.",
          "Both are worse than picking one number and staying on it. Changes to budget are not free, and we will come to why in a moment.",
          "Pick the figure you could still be spending in week four without flinching. If that is twenty pounds a day, start at twenty pounds a day. A smaller budget held steady beats a larger one you keep yanking about.",
        ],
      },
      {
        heading: "The hardest instruction: leave it alone",
        paragraphs: [
          "Meta's delivery system has a learning phase. It is real, it is documented, and while an ad set is in it the results you see are not yet representative of anything.",
          "Here is where we have to be straight with you, because this is the part every blog states with total confidence. The figure usually quoted is fifty optimisation events per ad set within seven days. Meta's own help pages were not readable when this was written, and the third party guides do not agree with each other: some report ten events in three days for certain campaign types, others say accounts are now leaving the phase on twenty or thirty. We are not going to print a number we cannot check against Meta's own documentation.",
          "What matters for your first week is not the threshold anyway. It is that the clock restarts when you make significant edits. Changing the optimisation goal, changing targeting, and making large budget changes are all widely reported to reset it.",
          "So every time you log in and adjust something because today looked quiet, you are not tuning the account. You are putting it back to the start of the week.",
        ],
      },
      {
        heading: "Spend the week on the parts that are actually yours",
        paragraphs: [
          "There is plenty to do. None of it is in the ads manager.",
          "Check your tracking yourself, properly. Fill in your own enquiry form from your phone, on mobile data rather than the office wifi, and confirm the conversion registers. A first week spent optimising against a pixel that is not firing is a week thrown away, and it is more common than anyone admits.",
          "Then test the path a customer takes. Click your own advert. Does the page load quickly on a phone. Is the price or a price range visible. Is there a phone number you can press. Most ads that “do not work” are fine, and the page behind them is the problem.",
          "And decide now who answers. Enquiries from paid ads go cold faster than anything else, because the person filling in your form has usually filled in two others. If an enquiry at 10am is answered at 6pm, the advertising is not what failed.",
        ],
      },
      {
        heading: "What a first week can and cannot tell you",
        paragraphs: [
          "It cannot tell you your cost per lead. Five or six conversions is not a number, it is a handful of coincidences, and dividing your spend by it produces a figure that feels precise and means nothing.",
          "What it can tell you is whether the machinery works.",
        ],
        bullets: [
          "Did the ads get approved, or are they sitting in review or rejected",
          "Is the pixel or conversion action firing when you test it yourself",
          "Are enquiries arriving at all, and arriving somewhere you actually look",
          "Are they the right kind of enquiry, or are people asking for something you do not do",
          "Is the landing page quick and clear on a phone",
        ],
      },
      {
        heading: "The one thing worth changing mid week",
        paragraphs: [
          "If the enquiries coming through are consistently for work you do not want, that is worth acting on, and quickly. Wrong-fit leads do not improve with time, because the targeting and the advert copy are doing exactly what you asked them to.",
          "Everything else, the cost per click that looks high, the quiet Tuesday, the day that spent more than the daily budget, can wait. Those are normal and they settle.",
        ],
      },
      {
        heading: "The short version",
        paragraphs: [
          "Set the budget you can live with, then do not touch the campaign for seven days. Use that week to test your own form, your own page and your own response time, because those are the three things that are entirely within your control and they are usually where the money is leaking.",
          "Judge the account at the end of week two, not the end of week one. And when you do judge it, look at whether the phone rang and who was on the other end, not at the cost per click.",
        ],
      },
    ],
  },
  {
    slug: "ad-scheduling-should-your-ads-run-at-3am",
    title: "Ad Scheduling: Should Your Ads Run at 3am?",
    description:
      "Switching your ads off overnight feels like the obvious saving. Google changed how budgets pace in 2026, and for days of the week it no longer saves you anything.",
    publishedAt: "2026-11-09",
    keywords: [
      "ad scheduling Google Ads",
      "dayparting small business",
      "should I turn ads off at night",
      "Google Ads schedule hours",
    ],
    sections: [
      {
        paragraphs: [
          "Nobody is ringing a garage at three in the morning, so why pay for clicks then. It is one of the first things people want to change in a new account, and on a twenty pound a day budget it feels like free money.",
          "It is a reasonable instinct. It is also, for one of the two ways you can do it, now completely pointless, and Google has published why.",
        ],
      },
      {
        heading: "Turning off whole days no longer saves you anything",
        paragraphs: [
          "This is the part most people have not caught up with.",
          "Google's pacing works to a monthly figure, not a daily one. Their wording: \u201cyour campaigns pace toward a monthly spend of 30.4 times your average daily budget\u201d, and that applies \u201cregardless of how many days your campaign is active in a given month\u201d.",
          "So if you switch Sundays off, you have not cut your spend by a seventh. You have told the same monthly budget to fit into fewer days.",
          "Google published a change to pacing dated 1 June 2026 which says it plainly: \u201cGoogle's pacing system will now attempt to spend up to this amount regardless of ad scheduling usage.\u201d The page is still written in future tense, so it is worth glancing at your own account rather than taking a blog's word for it, this one included.",
          "The practical upshot: switching off a slow day does not reduce what you spend. It concentrates it.",
        ],
      },
      {
        heading: "Hours within a day are a different thing",
        paragraphs: [
          "Here is the distinction that matters, and Google draws it explicitly on the same page.",
          "\u201cThese changes impact ad schedules that turn off campaigns on specific days of the week.\u201d",
          "And then: \u201cThese changes do not impact ad schedules that turn off campaigns for specific hours within a day.\u201d",
          "So turning Sunday off is now a redistribution. Turning midnight to 6am off is still a restriction on when you can be seen. Two very different decisions that look identical in the interface.",
        ],
      },
      {
        heading: "The timezone trap",
        paragraphs: [
          "Before touching any of this, check one setting.",
          "Google is clear that \u201cad schedules are set based on your account's time zone\u201d, not the customer's. They go further and tell you to \u201cadjust your ad schedule to account for any difference in your target customers' time zone\u201d.",
          "If an account was set up by somebody abroad, or set to the wrong zone at creation, your carefully planned nine to five is running at a time nobody in your town is awake. Account timezone is also one of the settings you cannot change freely later, so it is worth knowing what yours says.",
        ],
      },
      {
        heading: "Turn the bid down instead of going dark",
        paragraphs: [
          "There is a middle option that most small accounts never use, and it is almost always the better one.",
          "Rather than switching off, you can change what you are willing to pay at particular times. Google's words: \u201cyou can adjust your bids for specific days and times\u201d, with their own example being \u201c+10% on Tuesdays between 8 a.m. and 10 a.m.\u201d",
          "And the bit that makes it safe: \u201cby setting bid adjustments, your spending on individual clicks may vary, but your average daily budget won't change\u201d.",
          "So you can bid less at 3am rather than disappearing at 3am. You stay eligible for the cheap overnight click, you just stop paying a premium for it.",
          "One limitation to know before you plan around it: Google states that ad scheduling bid adjustments are available for campaigns using the Maximize clicks bid strategy. If you are on a different strategy, that option may not be there.",
        ],
      },
      {
        heading: "So should they run at 3am?",
        paragraphs: [
          "For most local service businesses, yes, and the reason is about behaviour rather than budgets.",
          "The person who finds you at 11pm is not going to ring you at 11pm. They are going to read your page, decide you look right, and call in the morning. If your ads were off, they never saw you and they found somebody else instead. Google is blunt about what being off means: \u201cyour ad won't show during the dates and times that aren't listed on your ad schedule.\u201d",
          "That is especially true for anything people research before they buy. Tinting, wrapping, PPF, a new kitchen. The looking happens on the sofa in the evening. The phone call happens the next day.",
          "The exception is a business where the only thing that converts is a phone call answered immediately. Emergency plumbing, locksmiths, recovery. If nobody is picking up at 3am and the customer will simply ring the next firm, paying for that click is genuinely wasted.",
        ],
      },
      {
        heading: "Before you schedule anything",
        paragraphs: [
          "Three things in order.",
          "Check your account timezone first. Everything else is built on it.",
          "Then look at the actual numbers before deciding anything. Google's own reports break performance down by day and by hour, and a hunch about when your customers are about is usually wrong. You need enough weeks of data for those rows to mean something, and on a small budget that takes longer than you would like.",
          "And when you do act, reach for a bid adjustment before you reach for the off switch. Being cheap at 3am costs you nothing. Being invisible at 3am costs you the people who were going to ring at nine.",
        ],
      },
    ],
  },
  {
    slug: "why-your-ad-account-spends-unevenly-across-the-week",
    title: "Why Your Ad Account Spends Unevenly Across the Week",
    description:
      "You set twenty pounds a day and it spent twenty-seven yesterday and nine today. Nothing is broken. Here is what a daily budget actually is, and the number to watch instead.",
    publishedAt: "2026-11-08",
    keywords: [
      "Facebook ads daily budget not spending",
      "ad spend uneven daily budget",
      "why did Facebook spend more than my budget",
      "Meta daily budget average",
    ],
    sections: [
      {
        paragraphs: [
          "You set a twenty pound daily budget. You open the account on Tuesday and it spent twenty-seven quid yesterday. You open it on Thursday and it spent nine.",
          "The first reaction is usually that something has gone wrong, or that you are being overcharged. Neither is true, and the misunderstanding behind it causes people to make changes that genuinely do cost them money.",
        ],
      },
      {
        heading: "A daily budget is an average, not a ceiling",
        paragraphs: [
          "This is the whole thing in one sentence, and it is the bit nobody tells you when you type the number in.",
          "When you set twenty pounds a day, you are not telling the platform \u201cnever spend more than twenty pounds in a day\u201d. You are telling it \u201cover time, average about twenty pounds a day\u201d. Those are very different instructions.",
          "So on a day when the system sees a lot of people who look likely to convert, it leans in and spends more. On a quiet day it holds back. The daily figure moves around deliberately, because spending evenly across good days and bad days would be worse for you.",
          "Google Ads and Meta both work this way. If you have come from a world where a budget is a hard stop, it feels wrong the first few times you see it.",
        ],
      },
      {
        heading: "The week is the unit that matters",
        paragraphs: [
          "The figure that is actually held to is the weekly one. Across a week, spend works out to roughly seven times your daily budget. That is the consistent rule across both platforms and across every source we checked.",
          "So on twenty pounds a day you are looking at around a hundred and forty pounds a week, however lumpy the individual days look.",
          "That is the number to put in your head, and the only one worth reporting on. Checking the daily figure is like weighing yourself three times a day: the reading moves for reasons that have nothing to do with anything you did.",
        ],
      },
      {
        heading: "The percentage everyone quotes, and why we are not going to",
        paragraphs: [
          "There is a well-known figure for how far over your daily budget a single day can go. You will see it quoted confidently in a lot of places.",
          "We went looking for it and the sources disagree. The number most people remember is lower than the number more recent write-ups give, the two differ by a wide margin, and at least one of the figures in circulation appears to have come from a different advertising platform altogether and got attached to this one.",
          "We could not get to the platform's own help documentation to settle it, so we are not going to print a number. A made-up precision is worse than none.",
          "It does not change what you should do anyway. Whether a given day can run twenty-five per cent over or considerably more, the answer is the same: stop reading the daily figure and read the weekly one.",
        ],
      },
      {
        heading: "What this means in practice",
        paragraphs: ["Three things follow, and they will save you money."],
        bullets: [
          "Judge a campaign on at least a week. Not on Monday, not on a bad Thursday. A single day tells you almost nothing",
          "Do not change the budget because of one expensive day. A budget edit is a structural change, and on most platforms it sends the campaign back into learning, which costs you more than the overspend did",
          "When you report to yourself, report the week. Spend, enquiries, cost per enquiry, all weekly. The daily view exists to be checked, not acted on",
        ],
      },
      {
        heading: "When uneven spend is a real problem",
        paragraphs: [
          "All of the above is about a budget that moves around but broadly gets spent. There is a different problem that looks similar and is not: a budget that never gets spent at all.",
          "If you set twenty pounds a day and it is quietly spending four, week after week, that is not pacing. That is the system telling you it cannot find enough people to show your ads to at the price you have set. Usually one of:",
        ],
        bullets: [
          "The audience is too small \u2014 a tight radius and a narrow interest stack can leave almost nobody to reach",
          "Your bid or target cost is too low to win anything in the auction",
          "An ad or the whole ad set has been rejected and you have not noticed",
          "Your schedule is restricting delivery to hours with almost no traffic",
        ],
      },
      {
        heading: "The short version",
        paragraphs: [
          "Spending more than your daily budget on a given day is normal and usually a good sign. It means the system found something worth buying.",
          "Spending nothing like your daily budget, consistently, is the one to look into.",
          "And either way, the week is the number. Set it, leave it alone for seven days, then judge it on what the seven days did.",
        ],
      },
    ],
  },
  {
    slug: "should-a-small-business-use-performance-max",
    title: "Should a Small Business Use Performance Max?",
    description:
      "Google will push you towards Performance Max the moment you open an account. Here is what you give up by taking it, and what Google does and does not publish about budgets.",
    publishedAt: "2026-11-07",
    keywords: [
      "Performance Max small budget",
      "PMax vs search campaigns UK",
      "Performance Max for local business",
      "should I use Performance Max",
    ],
    sections: [
      {
        paragraphs: [
          "Open a new Google Ads account and you will be steered towards Performance Max within about three clicks. It is the campaign type Google wants you in, and for a lot of advertisers it is the right answer.",
          "For a local business spending twenty or thirty pounds a day, it is a harder call than the setup wizard makes it look. Here is what you are actually choosing between.",
        ],
      },
      {
        heading: "What it actually is",
        paragraphs: [
          "Performance Max is one campaign that runs everywhere. Google's own description: it lets you access all of Google's channels \u201cincluding YouTube, Display, Search, Discover, Gmail, and Maps, from a single campaign\u201d.",
          "You give it your budget, your goal, some images, some text and a few headlines. It decides who sees what, where and when.",
          "That is the pitch and it is a real one. One campaign instead of five, and it will find people in places you would never have thought to buy.",
        ],
      },
      {
        heading: "You don't pick the keywords",
        paragraphs: [
          "This is the part that catches people out, and it is the single biggest difference from a normal Search campaign.",
          "In a Search campaign you choose the keywords. You decide you want \u201cwindow tinting [your town]\u201d and not \u201cwindow tint film roll\u201d, and you can read a search terms report afterwards that shows you exactly which phrases took your money.",
          "Performance Max does not work that way. Google lists what you get instead: \u201ckeywordless targeting\u201d, \u201csearch themes\u201d, \u201cnegative keywords\u201d and \u201cbrand exclusions\u201d. Search themes are a steer, not a list \u2014 you tell it roughly what you are about and it works out the rest.",
          "You do still get reporting. Google names placement reports, channel performance, asset group reporting and asset-level metrics. What is not on that list is a search terms report of the kind a Search campaign gives you.",
          "If you are the sort of person who wants to open the account and see the exact phrases that spent your money last week, that difference will bother you. If you are not, it genuinely may not matter.",
        ],
      },
      {
        heading: "Your Search campaign still wins the exact match",
        paragraphs: [
          "A common worry is that running both means Performance Max will eat your Search campaign. Google is clear about the order, and it is worth knowing.",
          "Their wording: \u201cSearch campaigns containing an exact match keyword are prioritized to serve over Performance Max when a query hits an exact match keyword.\u201d",
          "So if you have \u201cwindow tinting romford\u201d as an exact match keyword in a Search campaign, and somebody searches exactly that, your Search campaign takes it. Performance Max picks up what is left.",
          "That is the argument for running a tight Search campaign alongside, rather than instead. Your best-known, highest-intent phrases stay under your control, and Performance Max works the edges.",
        ],
      },
      {
        heading: "Google publishes no minimum budget",
        paragraphs: [
          "You will find plenty of figures online for what Performance Max needs to work. A hundred a day. Fifty conversions a month. Pick one.",
          "We went looking for Google's own number and there isn't one. No minimum budget, no recommended figure, no required conversion count on any of their Performance Max pages.",
          "What Google does have is a budget panel that works a figure out for your specific campaign: \u201cthe lower level is the minimum recommended budget for your campaign, and selecting a higher budget level may further increase its overall effectiveness\u201d. That number is calculated for you, in your account, and it is the only one worth paying attention to.",
          "So anyone quoting you a universal minimum is quoting a blog, not Google. Open the account, set the campaign up, and read what the panel tells you before deciding whether the budget is there.",
        ],
      },
      {
        heading: "Give it time to settle",
        paragraphs: [
          "One more thing that applies whichever type you pick.",
          "Google says that \u201cmajor structural changes, like creating a new campaign or bid strategy, may display a temporary \u2018Learning\u2019 status for up to 7 days\u201d. That is about Smart Bidding rather than Performance Max specifically, but it applies the moment you launch either.",
          "The practical version: a week of poking at it every day is a week of learning thrown away. Build it, let it run, then change things.",
        ],
      },
      {
        heading: "So which one",
        paragraphs: [
          "A rough rule for a local service business.",
          "Start with Search if you can name the ten phrases a customer would type. A tinter, a plumber, a garage \u2014 you already know them. On a small budget, spending it only on those phrases is the most efficient thing you can do, and the search terms report shows you where every pound went, which matters a lot more when the budget is twenty pounds a day than when it is two hundred.",
          "Performance Max makes more sense once you have conversion tracking recording real enquiries, a decent set of images and video to feed it, and enough budget that you can afford it to explore. It is a campaign type that gets better the more you give it.",
          "The order most local businesses should go in: get Search working and measurable first, then add Performance Max alongside it. Not instead of it \u2014 your exact match keywords are the ones you least want to hand over.",
        ],
      },
    ],
  },
  {
    slug: "schema-markup-for-a-local-business-in-plain-english",
    title: "Schema Markup for a Local Business, in Plain English",
    description:
      "Google asks for two things and most sites get sold ten. Here is what structured data actually does, what it requires, and the star-rating rule almost everybody gets wrong.",
    publishedAt: "2026-11-06",
    keywords: [
      "local business schema UK",
      "structured data for tradesmen",
      "LocalBusiness schema markup",
      "does schema markup help ranking",
    ],
    sections: [
      {
        paragraphs: [
          "Somebody has probably offered to add schema markup to your website. It usually comes with a price and a vague promise about Google.",
          "It is a real thing and it is worth having. It is also far smaller and far cheaper than it is usually made to sound, and the main claim made for it is not one Google makes.",
        ],
      },
      {
        heading: "What it actually is",
        paragraphs: [
          "Structured data is a block of invisible code on your page that spells out, in a format Google reads directly, what the page is about. For a local business: this is the name, this is the address, this is the phone number, these are the opening hours.",
          "A human reading your contact page works that out from the layout. A search engine is guessing. Structured data stops it guessing.",
          "Nobody visiting your site ever sees it. It sits in the source code.",
        ],
      },
      {
        heading: "It is not a ranking trick",
        paragraphs: [
          "This is where the selling usually overstates things, so it is worth quoting Google rather than paraphrasing anyone.",
          "Google's own introduction to structured data says what it is for: \u201cAdding structured data can enable search results that are more engaging to users and might encourage them to interact more with your website, which are called rich results.\u201d",
          "Rich results are the extra bits \u2014 the stars, the opening hours, the FAQ dropdowns. Not position. Google's page on structured data does not claim it lifts rankings, and the word does not appear on it.",
          "And they are explicit that even the rich results are not promised: \u201cGoogle does not guarantee that features that consume structured data will show up in search results.\u201d",
          "So: worth doing, cheap to do, and anyone quoting you four figures for it on a ranking promise is selling something Google has not offered.",
        ],
      },
      {
        heading: "Google asks for two things",
        paragraphs: [
          "For a local business, the required properties are shorter than most people expect. Google's documentation lists exactly two.",
          "Name, and address. That is the requirement.",
          "Everything else is on the recommended list \u2014 worth adding, not required: telephone, url, geo coordinates, price range, and openingHoursSpecification, which is the structured version of your opening hours.",
          "If your current markup has the name and the address right, the expensive part is already done. The rest is filling in fields.",
        ],
      },
      {
        heading: "The stars thing, which almost everybody gets wrong",
        paragraphs: [
          "Here is the one worth knowing before you pay anyone to add review markup to your site.",
          "People add aggregateRating to their own website hoping for gold stars under their listing in Google. It does not work, and Google says so plainly.",
          "Their wording: \u201cIf the entity that's being reviewed controls the reviews about itself, their pages that use LocalBusiness or any other type of Organization structured data are ineligible for star review feature.\u201d",
          "They give the example directly \u2014 a review about a business, placed on that business's own website, \u201ceither directly in their structured data or through an embedded third-party widget (for example, Google Business reviews or Facebook reviews widget)\u201d.",
          "The documentation is consistent about it: on the local business page, aggregateRating and review are each marked as \u201conly recommended for sites that capture reviews about other local businesses\u201d. Directories, in other words. Not you reviewing yourself.",
          "This is not a reason to take reviews off your website. Reviews on your own site do a great deal of work convincing the person reading them. Just do not pay extra for markup sold on the promise of stars in the search results, because that specific outcome is ruled out.",
        ],
      },
      {
        heading: "Only mark up what is on the page",
        paragraphs: [
          "The rule that gets sites in trouble, and it is one sentence.",
          "Google: \u201cdon't add structured data about information that is not visible to the user, even if the information is accurate.\u201d",
          "So no marking up opening hours the page does not display, and no aggregate rating the visitor cannot see. Accuracy is not the test. Visibility is.",
          "The consequence is not nothing. Google says a site that breaks the guidelines may get a manual action, and that where one is issued \u201cthe structured data on the page will be ignored\u201d. The page still appears in search; the markup stops counting. You would have paid for something switched off.",
        ],
      },
      {
        heading: "How to check what you already have",
        paragraphs: [
          "Before buying this from anyone, find out whether your site already does it. Plenty of platforms and SEO plugins output business markup on their own, and people pay to have added what they already had.",
          "Google runs a free Rich Results Test. Put your homepage and your contact page through it. It tells you what structured data it found, what type, and what is missing or malformed.",
          "If it reports a LocalBusiness block with your name and address in it, you have the required part. Fill in the phone number, the URL and the opening hours, make sure they match what the page shows, and you are finished.",
          "If it finds nothing at all, that is a genuine gap \u2014 and a small, one-off job, not a monthly retainer.",
        ],
      },
    ],
  },
  {
    slug: "lead-forms-vs-sending-people-to-your-website",
    title: "Lead Forms vs Sending People to Your Website",
    description:
      "Instant forms get you more leads for less money. That is exactly why they are not always the right answer, and the difference shows up weeks later.",
    publishedAt: "2026-11-05",
    keywords: [
      "Meta lead ads vs website",
      "instant forms vs landing page",
      "Facebook lead form quality",
      "where should Facebook ads send people",
    ],
    sections: [
      {
        paragraphs: [
          "When you build a campaign to get enquiries, Meta asks where they should land. An instant form that opens inside the app, or your own website.",
          "The form will almost always produce more leads at a lower cost per lead. Whoever is reporting on the campaign will prefer it. That is not the same as it being the right choice, and the difference does not show up in the first week.",
        ],
      },
      {
        heading: "What each one actually is",
        paragraphs: [
          "An instant form opens inside Facebook or Instagram. The person never leaves the app. Name, email and phone come pre-filled from their account, so finishing it can take two taps.",
          "Sending them to your site means a tap, a page load, and a form they have to type into themselves. More steps, every one of which loses somebody.",
          "That is the entire trade-off, and both halves of it are real.",
        ],
      },
      {
        heading: "Forms win on volume, and that is not a compliment",
        paragraphs: [
          "A form that takes two taps gets filled in by people who would never have typed their number into a website. Some of those are customers you would otherwise have missed, which is the honest case for instant forms.",
          "But low effort cuts both ways. Somebody half-watching the telly taps through a pre-filled form in four seconds, and by the time you ring they have no memory of doing it. Nothing was wrong with the targeting. They just did not have to want it very much.",
          "The pre-filled numbers are their own problem. Pre-filled means whatever is on their Facebook account, which might be a number they stopped using in 2019. They are not fake, they are stale, and you cannot tell the difference until you have rung forty of them.",
          "So the cost per lead is lower and the cost per booked job may not be. Those are different numbers and only one of them pays you.",
        ],
      },
      {
        heading: "What you give up by never sending anyone to your site",
        paragraphs: [
          "This is the part that is easy to miss, because none of it shows up in the campaign report.",
          "If nobody lands on your website, your pixel never sees them. You build no audience of people who looked and did not enquire, which means no retargeting \u2014 and retargeting people who already visited is usually the cheapest advertising you have access to.",
          "You also never get to sell. A form shows them a headline and an image. A page can show the work, the prices, the before-and-afters, the reviews, and the answer to whatever is actually stopping them. Somebody who reads all that and then enquires is a different person to one who tapped twice.",
          "And your website stops earning anything. If every campaign routes around it, it is a brochure nobody opens, and you will eventually and reasonably conclude it was not worth building.",
        ],
      },
      {
        heading: "What you give up by sending them to your site",
        paragraphs: [
          "The honest other side: every extra step loses people, and on a phone the losses are brutal.",
          "A page that takes five seconds to appear has already lost a chunk of the people who tapped. A form below three scrolls of text loses more. A form asking for a postcode, a vehicle registration and a preferred date loses nearly everyone.",
          "If your site is slow or your form is long, instant forms will beat it and they will deserve to. Fix the page before you blame the channel.",
        ],
      },
      {
        heading: "Make the form harder, on purpose",
        paragraphs: [
          "If you do run instant forms, the useful instinct is the counter-intuitive one: add friction deliberately.",
          "Meta lets you add a review step before submitting, so the person confirms what they are sending rather than tapping straight past it. It lets you add your own questions. Both reduce how many leads you get. Both improve what arrives.",
          "The questions worth adding are the ones a time-waster will not bother answering:",
        ],
        bullets: [
          "What they actually want \u2014 a free-text box beats a dropdown, because somebody typing a sentence has thought about it",
          "When they want it done, which separates this month from someday",
          "Their postcode, if you only cover a radius \u2014 better to lose them here than after a forty-minute drive",
          "Anything your quote depends on, so the first phone call can be about price rather than about facts",
        ],
      },
      {
        heading: "Know where the leads live",
        paragraphs: [
          "One practical trap, worth sorting on day one rather than discovering later.",
          "Leads from instant forms sit inside Meta, and they are not stored there forever \u2014 the figure widely quoted is ninety days, though we could not confirm it on Meta's own documentation. Either way, Ads Manager is not your database and should not be treated as one.",
          "Connect the form to an inbox, a spreadsheet or a CRM on the day you launch it, so leads arrive somewhere you own while they are still warm. Downloading a CSV once a fortnight is how enquiries go cold.",
          "Worth knowing too: access to the ad account is not necessarily access to the leads. They belong to the Page. If an agency runs your ads, check who can actually download them before you need to.",
        ],
      },
      {
        heading: "How to choose",
        paragraphs: [
          "A rough rule that holds up for most local businesses.",
          "Use your website when the decision needs selling \u2014 higher value, longer consideration, or something people want to see proof of before they call. Detailing, extensions, anything over a few hundred pounds.",
          "Use instant forms when the offer is simple and the person already knows if they want it, or when your website genuinely is not ready yet. A form is a reasonable stopgap while a proper page is being built. It is a poor permanent answer.",
          "And if you only change one thing, change how fast you answer. A mediocre lead rung in five minutes beats an excellent one rung tomorrow, whichever box it came from.",
        ],
      },
    ],
  },
  {
    slug: "how-recent-do-your-google-reviews-need-to-be",
    title: "How Recent Do Your Google Reviews Need to Be?",
    description:
      "Google documents how many reviews you have and says nothing at all about how old they are. Here is what that means, and the question that matters more anyway.",
    publishedAt: "2026-11-04",
    keywords: [
      "do old Google reviews still count",
      "review recency local SEO",
      "Google reviews ranking UK",
      "how often should you get Google reviews",
    ],
    sections: [
      {
        paragraphs: [
          "You have forty reviews and a 4.8 average. Good numbers. The newest one is from eighteen months ago.",
          "Does that still count? It is a fair question and it gets asked a lot, usually by somebody who did a push for reviews once, hit a number they were happy with, and stopped.",
        ],
      },
      {
        heading: "What Google actually says",
        paragraphs: [
          "Google publishes a page on local ranking, and it is worth reading rather than taking anyone's summary of it.",
          "Local results, in Google's wording, are \u201cmainly based on relevance, distance, and popularity\u201d. Reviews sit under the third one, which the page then calls prominence: \u201cProminence means how well-known a business is.\u201d",
          "The sentence everybody quotes is this: \u201cMore reviews and positive ratings can help your business's local ranking.\u201d",
          "Read it closely. More reviews. Positive ratings. Count and score. There is nothing there about when they were left.",
        ],
      },
      {
        heading: "On recency, the page is silent",
        paragraphs: [
          "We went through Google's local ranking page and its page on managing reviews looking for anything about review age, recency, or how recently a review was written. There is nothing. Not a sentence.",
          "Plenty of local SEO blogs will give you a number \u2014 reviews lose a share of their value after thirty days, after six months, pick one. Those numbers are not from Google. They come from third-party case studies and from surveys of other SEOs, and the sources disagree with each other.",
          "That does not make them worthless. The industry consensus does lean towards a steady flow of new reviews helping, and the people saying it are not fools. But it is correlation and informed opinion, and anyone presenting it to you as a documented Google rule is overstating what they know.",
          "Google is also explicit about why you will not get a straight answer: \u201cThere's no way to request or pay for a better local ranking on Google. We do our best to keep the search algorithm details confidential.\u201d",
        ],
      },
      {
        heading: "The question that matters more",
        paragraphs: [
          "Here is the thing, though. Ranking is the wrong thing to be worrying about with this one.",
          "Forget the algorithm for a second and picture the actual customer. They have your listing open and a competitor's open in the next tab. They are deciding which one to ring.",
          "Your newest review is from eighteen months ago. Theirs is from last week.",
          "Nothing about that is subtle. An old newest-review reads as a business that has gone quiet \u2014 maybe they are not taking work, maybe the good staff left, maybe something went wrong. None of that may be true. It does not need to be true to cost you the call.",
          "You do not need Google to confirm anything for that effect to be real. It is happening on a screen in front of a person who is about to choose.",
        ],
      },
      {
        heading: "A trickle beats a burst",
        paragraphs: [
          "The common pattern is a push. A business decides to sort its reviews out, asks forty customers over a fortnight, gets twenty-five, and never asks again.",
          "Two years later the profile looks exactly like what it is: somebody who cared about this once.",
          "A handful a month, forever, beats a burst and a silence. It also looks more natural, which matters \u2014 a sudden spike of reviews after years of nothing is the sort of thing that gets a listing looked at.",
          "The practical version for most small businesses:",
        ],
        bullets: [
          "Ask at the moment the customer is happiest, which is usually when they are looking at the finished work, not three days later by email",
          "Ask every time, not in campaigns \u2014 build it into how a job finishes rather than running it as a project",
          "Give them the direct link. Nobody is navigating to your listing from scratch to do you a favour",
          "Reply to every one. Google's own wording is that \u201cpositive reviews and helpful replies can help your business stand out\u201d, and a reply is the one part of this entirely within your control",
        ],
      },
      {
        heading: "Two things not to do",
        paragraphs: [
          "Do not buy them. Beyond the obvious, bought reviews arrive in patterns that are not hard to spot, and the downside is losing the listing rather than a ranking position.",
          "Do not filter who you ask. Sending happy customers to Google and unhappy ones to a private form is review gating, it breaks Google's policies, and it is one of the more reliable ways to get a profile suspended.",
          "One quirk worth knowing while you are in there: if a customer edits their review after reading your reply, Google says the date on it changes to show when the update was made. So a reply that actually resolves something can refresh the date on a review you already had.",
        ],
      },
      {
        heading: "How to tell where you stand",
        paragraphs: [
          "Open your profile and your three nearest competitors' profiles. Ignore the totals and the averages. Look only at the date on the newest review on each.",
          "If theirs are from this month and yours is from last year, you have your answer, and it has nothing to do with what Google does or does not document.",
          "That is the gap worth closing, and it does not take a campaign. It takes asking the next customer.",
        ],
      },
    ],
  },
  {
    slug: "call-tracking-google-ads-which-ad-made-the-phone-ring",
    title: "Call Tracking for Google Ads: Knowing Which Ad Made the Phone Ring",
    description:
      "Half your enquiries arrive by phone and you have no idea which ad caused them. Google tracks this for free, and most accounts never switch it on.",
    publishedAt: "2026-11-03",
    keywords: [
      "call tracking Google Ads UK",
      "which ad made the phone ring",
      "Google forwarding number",
      "call conversion tracking",
    ],
    sections: [
      {
        paragraphs: [
          "The phone goes, you book the job, and you have no idea where it came from. Ask the customer and they say they found you on Google, which could mean five different things.",
          "For a trade, a garage or anything else people ring rather than fill in a form, that gap is most of your reporting. Google closes it, and it does not charge you for it.",
        ],
      },
      {
        heading: "How it works: a number that is not yours",
        paragraphs: [
          "When you turn call reporting on, Google assigns what it calls a Google forwarding number to your ad. The customer sees that number instead of yours, rings it, and the call routes through to you.",
          "Because the call passes through Google first, they can record what happened to it. Their own wording is that this lets you track \u201ccall duration, call start time, caller phone number for calls over 15 seconds\u201d, and whether the call was connected.",
          "Your caller ID still works. Google says that caller ID works for calls routed through forwarding numbers, with exceptions for some calls in India and Japan. From your end it rings like any other call.",
          "The UK is on Google's list of countries where forwarding numbers are available, so none of this is a US-only feature.",
        ],
      },
      {
        heading: "It does not cost anything",
        paragraphs: [
          "This is the part that surprises people, and it is worth being precise about.",
          "Google states that it does not charge advertisers when a user manually dials a forwarding number. You are only charged when the number shown in the ad is clicked, and that click costs the same as any other click on your ad.",
          "The website version is free too. Google's wording is that you can use dynamically generated forwarding numbers that replace your business number on your site \u201cwithout any cost to you\u201d.",
          "So this is not a product you buy. It is a setting in an account you are already paying for, and most accounts have it switched off.",
        ],
      },
      {
        heading: "Five different things, and they are not the same",
        paragraphs: [
          "Google lists several kinds of call tracking and people tend to assume they have all of them. They are quite different.",
        ],
        bullets: [
          "Calls from call-only ads and call assets — tracked properly, through a forwarding number",
          "Calls to the number on your website, after someone clicked your ad — also tracked, but this one needs work on the site",
          "Clicks on a phone number on your mobile site — Google is explicit that it can only track the click, not whether a call happened",
          "Clicks on call ads without a forwarding number — counted as a conversion based on Google's estimate of whether a meaningful call followed",
          "Imported call conversions — calls recorded in another system, such as a CRM, and uploaded back into Google Ads",
        ],
      },
      {
        heading: "A click on your number is not a call",
        paragraphs: [
          "The third one in that list is where reporting quietly goes wrong.",
          "Somebody on a phone taps your number. That is a click. Whether they went through with the call, whether it connected, whether they hung up after two seconds — Google says plainly it cannot see that, only the click.",
          "If your conversions are built on taps rather than calls, your numbers are flattering. Everyone who tapped and changed their mind is in there as a success.",
        ],
      },
      {
        heading: "The website bit needs installing",
        paragraphs: [
          "Tracking calls from your own site is the most useful of these for a business people ring, and it is the only one that is not just a switch.",
          "Google's own requirements: the Google tag plus a specific event snippet for website call conversions, and a JavaScript snippet that swaps your number for a forwarding number when the visitor arrived from an ad. The phone snippet goes on every page where your number appears.",
          "One limitation worth knowing before you plan around it: Google states that only one number can be tracked on a single page using the default JavaScript tag. If you show a different number per branch on the same page, that is a problem to solve first.",
        ],
      },
      {
        heading: "Decide what counts as a call",
        paragraphs: [
          "You set a minimum call length, and calls that reach it count as a conversion. Google does not publish a default, so this is your decision rather than something to leave alone.",
          "Think about what a real enquiry sounds like in your trade. For a plumber, thirty seconds is somebody describing a leak. For a business where the first question is always the price, a genuine enquiry might take two minutes.",
          "Set it too low and wrong numbers count as conversions. Set it too high and real enquiries do not, and you end up moving budget away from something that was working.",
        ],
      },
      {
        heading: "Do not put the forwarding number on your van",
        paragraphs: [
          "A practical warning, straight from Google's documentation and easy to walk into.",
          "The forwarding numbers belong to Google. They say so directly: the numbers are Google's property, they can change or be reassigned, and you cannot use them outside call reporting and website call conversion tracking.",
          "So it does not go on your signwriting, your business cards, your letterheads or your Google Business Profile. It exists inside your ads and on your site while somebody is there from an ad. Print it anywhere permanent and one day it will ring somebody else.",
        ],
      },
    ],
  },
  {
    slug: "what-youre-actually-buying-from-a-shared-lead-platform",
    title: "What You're Actually Buying From a Shared Lead Platform",
    description:
      "Four other trades got the same enquiry. That is not a fault, it is the product. How to work out what a shared lead really costs you, using your own numbers.",
    publishedAt: "2026-11-02",
    keywords: [
      "are shared leads worth it",
      "shared leads tradesmen",
      "cost per lead vs cost per job",
      "buying leads UK trades",
    ],
    sections: [
      {
        paragraphs: [
          "You pay for a lead, ring within the hour, and the customer says they have already had three quotes.",
          "That is not the platform letting you down. That is the thing you bought.",
        ],
      },
      {
        heading: "Shared means shared",
        paragraphs: [
          "A shared lead is one enquiry sold to several trades at once. Everybody who buys it gets the same name and the same job, and the customer gets a handful of calls.",
          "An exclusive lead goes to one buyer. It costs more, for the obvious reason.",
          "Neither is dishonest and both have their place. The mistake is paying for the first and expecting the second — treating a shared lead as a customer when what you have bought is a place in a queue.",
        ],
      },
      {
        heading: "Cost per lead is the wrong number",
        paragraphs: [
          "The price on the screen is per lead. The number that decides whether this works is per job won, and the gap between them is larger than most people expect.",
          "Work it through with your own figures. Say you pay thirty pounds a lead and you win one in five. That is five leads, a hundred and fifty pounds, for one job. Win one in ten and the same job cost you three hundred.",
          "Now put your own average job value next to it. On a two-thousand-pound job, three hundred is fine. On a ninety-pound call-out it is not a business.",
          "That is the whole calculation, and it only works with your own numbers in it.",
        ],
      },
      {
        heading: "Be careful whose maths you are reading",
        paragraphs: [
          "Search for whether shared leads are worth it and you will find confident figures. Shared leads convert at eight per cent. Your real cost per job is five to seven times the lead price. Exclusive leads close three times as often.",
          "Look at who published them. Almost every one of those comparisons is written by a company that sells exclusive leads. They may well be right, but a figure produced by somebody selling the alternative is a sales argument, not evidence, and it should not be the thing you plan around.",
          "The only conversion rate worth trusting is the one from your own account, which means writing it down.",
        ],
      },
      {
        heading: "What to track, starting with the next one",
        paragraphs: [
          "You need four columns and a month. Anything will do — a notebook is fine.",
        ],
        bullets: [
          "What the lead cost",
          "Whether you got hold of them at all",
          "Whether you quoted",
          "Whether you won it, and what it was worth",
        ],
      },
      {
        paragraphs: [
          "After a month you will know your real cost per job, and the argument stops being a matter of opinion. Most people who do this are surprised in one direction or the other, which is the point of doing it.",
        ],
      },
      {
        heading: "Questions worth asking before you buy",
        paragraphs: [
          "These are the things that change the maths and are easy not to ask.",
        ],
        bullets: [
          "How many other trades get the same lead",
          "What happens when a lead is dead — wrong number, wrong trade, already booked. Is there a refund or a credit, and how long do you have to claim it",
          "If you are buying credits, do they expire, and are unused ones refundable",
          "Is there a minimum term, and what does cancelling involve",
          "Can you turn it off for a fortnight when you are already full",
        ],
      },
      {
        heading: "With a shared lead you are in a race",
        paragraphs: [
          "The one thing that genuinely moves the numbers is how fast you answer. Everybody buying that lead got it at the same moment, and the customer is forming an opinion from whoever speaks to them first.",
          "An hour is too slow. If you cannot ring within a few minutes while you are on a job, the realistic options are a text straight away saying when you will call, or somebody answering for you.",
          "This is the part people try to fix by buying more leads, when the same spend would go further by answering the ones they already have.",
        ],
      },
      {
        heading: "A bridge, not a foundation",
        paragraphs: [
          "Buying leads does one thing well: it produces work this week. When the diary is empty that is worth real money and there is no shame in it.",
          "What it does not do is accumulate. Stop paying and it stops, and you are back where you started, because none of it built anything of yours — no profile, no reviews, no site that ranks for your town.",
          "The sensible position for most trades is both at once. Buy leads while you need the work, and put some of what they earn into the things that keep producing after you stop paying.",
        ],
      },
    ],
  },
  {
    slug: "how-to-tell-if-your-website-is-actually-slow",
    title: "How to Tell If Your Website Is Actually Slow",
    description:
      "Your site loads fine on your laptop. That proves nothing. Three published numbers decide it, and one detail in how they're measured catches everyone out.",
    publishedAt: "2026-11-01",
    keywords: [
      "website speed test small business",
      "Core Web Vitals for local business",
      "LCP INP CLS explained",
      "is my website slow",
    ],
    sections: [
      {
        paragraphs: [
          "Somebody tells you your website is slow. You open it, it appears straight away, and you decide they were on bad signal.",
          "You might both be right. Speed is not one number and it is certainly not the number you get on your own laptop, on your own wifi, on a page your browser has already cached.",
        ],
      },
      {
        heading: "There are three numbers, and they are published",
        paragraphs: [
          "Google calls them the Core Web Vitals. There are exactly three, they measure different things, and the thresholds are written down rather than being a matter of opinion.",
        ],
        bullets: [
          "Largest Contentful Paint (LCP) — loading. Should happen within 2.5 seconds of the page starting to load",
          "Interaction to Next Paint (INP) — responsiveness. Should be 200 milliseconds or less",
          "Cumulative Layout Shift (CLS) — visual stability. Should be 0.1 or less",
        ],
      },
      {
        paragraphs: [
          "Worth knowing that one of these is newer than people assume. Interaction to Next Paint replaced an older metric called First Input Delay, becoming a stable Core Web Vital in 2024. If you are reading a guide that still talks about FID, it is out of date.",
        ],
      },
      {
        heading: "The detail that catches everybody out",
        paragraphs: [
          "You do not pass on your average visitor. You pass on your worst quarter of them.",
          "The guidance is to measure at the 75th percentile of page loads, segmented across mobile and desktop. A page counts as passing only if it hits all three targets at that 75th percentile.",
          "In plain terms: take every visit to a page, line them up slowest to fastest, and look at the one a quarter of the way down. That is the one being judged. Three quarters of your visitors have to be having a good time, not half of them.",
          "This is why a site can feel quick to the person who owns it and still fail. The owner is in the fastest few per cent — modern phone, good connection, everything already cached from the last visit.",
        ],
      },
      {
        heading: "What each one actually means",
        paragraphs: [
          "The names are jargon. The things they describe are not.",
          "LCP is how long until the main thing appears — usually the big image or heading at the top. On a local business site it is almost always an image that has not been resized, uploaded at whatever size the camera produced.",
          "INP is what happens when somebody taps something. They press the menu, nothing happens for half a second, they press it again. That gap is what this measures, and on phones it is usually too much script running at once.",
          "CLS is the one everybody has experienced and nobody has a name for. You go to tap a button, an advert or a late-loading image pushes the page down, and you tap the wrong thing. On a quote form that is a lost enquiry.",
        ],
      },
      {
        heading: "Three more numbers that help you find the cause",
        paragraphs: [
          "These are not Core Web Vitals, and no thresholds are published for them, but they are what you look at once you know something is wrong.",
          "Time to First Byte and First Contentful Paint are both parts of the loading experience and are used to work out why LCP is poor — whether the server was slow to answer at all, or answered quickly and then took a while to show anything.",
          "Total Blocking Time is a lab measurement rather than something collected from real visitors, and it is the usual way of catching the problem behind a bad INP before anyone complains.",
        ],
      },
      {
        heading: "How to actually test it",
        paragraphs: [
          "Not by loading it yourself. Two things make your own impression useless: your browser has the page cached, and you are almost certainly on better hardware and a better connection than your customers.",
          "Use a tool that reports the real figures. PageSpeed Insights gives you the three numbers, and Search Console has a Core Web Vitals report built from what actual visitors experienced rather than from one test run.",
          "Then test the pages that matter rather than the homepage. Whichever page your ads land on, and whichever page has your contact form, are worth more attention than the front door.",
        ],
      },
      {
        heading: "The usual culprits on a small business site",
        paragraphs: [
          "In practice it is nearly always the same short list, and the first one is nearly always the answer.",
        ],
        bullets: [
          "Images straight off a phone or camera, several megabytes each, where a properly sized one would be a few hundred kilobytes",
          "A page builder or theme loading scripts for features the page does not use",
          "Too many third-party tags — chat widgets, review badges, tracking pixels — each one fetching from somebody else's server",
          "No set height on images or embeds, so everything below them jumps when they finally arrive",
        ],
      },
    ],
  },
  {
    slug: "your-google-reviews-wont-put-stars-on-your-google-ads",
    title: "Your Google Reviews Won't Put Stars on Your Google Ads",
    description:
      "Everyone says collect 100 Google reviews and stars appear on your ads. Google's own page lists the sources that count, and your Business Profile is not one of them.",
    publishedAt: "2026-10-31",
    keywords: [
      "store ratings Google Ads",
      "stars on Google Ads reviews",
      "how to get review stars in Google Ads",
      "Google seller ratings UK",
    ],
    sections: [
      {
        paragraphs: [
          "The advice goes round every trade group. Get to a hundred Google reviews and the star rating starts showing on your Google Ads, which lifts your click rate for nothing.",
          "The first half of that is roughly right. The second half is about the wrong reviews.",
        ],
      },
      {
        heading: "There are two review systems, and they are not connected",
        paragraphs: [
          "The stars you are thinking of are called store ratings. They have their own Google help page, and that page lists exactly where the reviews come from.",
          "Google Customer Reviews, which is a free programme run through Merchant Center. Shopping reviews for your domain. Aggregated data from Google's own shopping research. And a list of twenty-nine named third-party partners — Trustpilot, Feefo, Reviews.io, Bazaarvoice, Yotpo and the rest.",
          "Your Google Business Profile is not on that list. The page does not mention Business Profile anywhere at all.",
          "So the reviews a plumber spends a year collecting, the ones that show under the business on Maps, are not the reviews that put a star on a search ad. They are a different system doing a different job.",
        ],
      },
      {
        heading: "The hundred is not a rule either",
        paragraphs: [
          "Google's wording on the number is deliberately loose, and the version that gets repeated has hardened it into something it is not.",
          "What the page says is that the number needed can vary from business to business, but that most merchants are able to obtain a rating after collecting a hundred or more eligible reviews.",
          "Most. Able to. Not a threshold you cross and a switch flips.",
          "The window is also longer than people think. Google counts reviews from the last twenty-four months, not twelve. That matters if you are working out whether an old pile of reviews still counts — two years, not one.",
        ],
      },
      {
        heading: "The rule that is a rule",
        paragraphs: [
          "One number on that page is firm, and it is the one nobody mentions.",
          "A rating of 3.5 or above is required to display a store rating on text ads. Below that, the stars simply do not appear on your ads.",
          "There is a quiet asymmetry here worth knowing. The same page notes that unpaid listings can show store ratings when the average is under 3.5. So a middling score can follow you around the free listings while being withheld from the thing you are paying for.",
        ],
      },
      {
        heading: "So should a local trade chase this at all?",
        paragraphs: [
          "Honestly, for most of them, no.",
          "Getting store ratings means collecting reviews through Merchant Center or signing up to one of the named partners, which is a system built around shops that ship orders. For a business that quotes, attends and invoices, that is a lot of machinery for a star.",
          "The exception is if you already use one of those partners for something else. If your reviews are going into Trustpilot or Feefo anyway, you are already feeding the right system and it is worth checking whether the ratings are eligible to show.",
        ],
      },
      {
        heading: "What your Google reviews actually do",
        paragraphs: [
          "None of this makes Business Profile reviews less important. It makes them important for a different reason, and the more valuable one for a local business.",
          "They are what gets you into the map pack, the three businesses Google shows above the ordinary results when somebody searches for a trade near them. That placement is free, it sits above the paid ads on a phone screen, and reviews are one of the main things that decide who appears in it.",
          "A plumber with fifty recent reviews showing in the map pack is in a better position than one with a star on a paid click. One is a standing asset; the other is rented.",
        ],
      },
      {
        heading: "The useful version of the advice",
        paragraphs: [
          "Keep asking for Google reviews. Keep them recent, because recency matters to the thing they actually feed.",
          "Just stop expecting them to show up on your ads, and do not let somebody sell you a review-collection service on the promise that they will. If stars on paid search are genuinely what you want, the route is a review partner Google names, and it is worth being clear-eyed that it is a separate job rather than a side effect of the one you are already doing.",
        ],
      },
    ],
  },
  {
    slug: "should-you-bid-on-your-own-business-name",
    title: "Should You Bid on Your Own Business Name?",
    description:
      "Paying for people who already searched for you feels wrong. But Google will not stop a competitor bidding on your name, and that changes the maths.",
    publishedAt: "2026-10-30",
    keywords: [
      "bidding on your own brand name Google Ads",
      "branded search PPC worth it",
      "competitor bidding on my business name",
      "Google Ads trademark complaint",
    ],
    sections: [
      {
        paragraphs: [
          "It is the first thing most business owners object to. Somebody has typed your name into Google. They already know who you are. Why would you pay for that click when you are the first result anyway?",
          "It is a fair question, and the answer turns on something most people have never checked.",
        ],
      },
      {
        heading: "You cannot stop a competitor bidding on your name",
        paragraphs: [
          "This is the part that surprises people, and it comes straight from Google's own advertising policy rather than from anyone's opinion.",
          "The policy sets out what Google will and will not restrict after a trademark complaint. Sitting plainly in the will-not-restrict list is \u201cusing trademarks as keywords\u201d.",
          "So a competitor can buy your business name as a keyword and have their ad appear when somebody searches for you. Complaining to Google does not change that. It is allowed, it is common, and in some trades it is the first thing a new competitor does.",
          "That reframes the question. You are not deciding whether to pay for a click you would get free. You are deciding whether to leave the top of your own name to whoever wants it.",
        ],
      },
      {
        heading: "What you can stop is them using your name in the ad",
        paragraphs: [
          "The keyword and the words in the advert are treated differently, and the difference is worth knowing.",
          "Google's policy says it will restrict \u201cusing trademarks in an ad from a direct competitor\u201d, and ads that use a trademark \u201cin a confusing, deceptive, or misleading way\u201d. It also specifies that the trademark has to appear in the ad itself, not only on the landing page.",
          "That happens after a complaint. Google's wording is that if a trademark owner submits a complaint, they will review it and may restrict use of the trademark. The route is the Report Content On Google form, and complaints are only accepted against specific advertisers identified by their URL, in the countries and industries where the owner has demonstrated trademark rights.",
          "So the practical position is this: a rival may bid on your name, but if they write your name into their advert, you have something to do about it.",
        ],
      },
      {
        heading: "First, go and look",
        paragraphs: [
          "Before deciding anything, open a private browsing window and search your own business name.",
          "What you see decides it for you.",
        ],
        bullets: [
          "Nothing above your listing — nobody is bidding on you, and the case for spending here is weak",
          "A competitor's ad sitting above you — somebody is already taking calls that were meant for you",
          "A directory or lead-generation site above you — the same problem wearing a different hat, and often harder to shift",
        ],
      },
      {
        paragraphs: [
          "Do it from a phone as well as a computer. The screen is smaller, the ads take up proportionally more of it, and a lot of people never scroll past them.",
        ],
      },
      {
        heading: "The honest case against",
        paragraphs: [
          "If nothing is appearing above you, there is a real argument for not bothering.",
          "You already hold the top organic result for your own name. Running an ad there means some of the people who would have clicked the free listing click the paid one instead, and you pay for a visit you were getting anyway. That is not nothing, and anyone who tells you brand bidding is always worth it is selling you something.",
          "The honest version is that it depends entirely on who else is there, which is why the search above matters more than any general rule.",
        ],
      },
      {
        heading: "If you do run it, keep it tight",
        paragraphs: [
          "A campaign on your own name should be small and separate from everything else, so you can see what it costs on its own rather than hiding it inside your main budget.",
          "Use your business name and the obvious variations people actually type — with and without Ltd, common misspellings, your name plus your town. Keep it in its own campaign with its own budget so the reporting stays clean.",
          "Then add negatives. Somebody searching your name plus \u201cjobs\u201d, \u201ccareers\u201d, \u201ccomplaints\u201d or \u201creviews\u201d is not about to buy from you, and those are easy clicks to stop paying for.",
        ],
      },
      {
        heading: "Then prove it, with your own account",
        paragraphs: [
          "There is no benchmark worth trusting here, because the answer depends on your market and who is bidding against you this month.",
          "The test is simple enough. Run it for a month and write down what it cost and how many enquiries came through it. Then turn it off for a month and look at whether your total enquiries dropped by less than you were spending.",
          "If they held steady, you were paying for clicks you had anyway. If they fell, somebody else was catching them. Either way you will know, which beats arguing about it.",
        ],
      },
    ],
  },
  {
    slug: "how-long-google-business-profile-verification-takes",
    title: "How Long Google Business Profile Verification Actually Takes",
    description:
      "Google publishes the timings and most guides ignore them. The real numbers, why you can't pick your method, and the postcard mistake that restarts the clock.",
    publishedAt: "2026-10-29",
    keywords: [
      "Google Business Profile verification time UK",
      "video verification Google",
      "how long does Google Business Profile verification take",
      "Google Business Profile postcard code",
    ],
    sections: [
      {
        paragraphs: [
          "You have filled everything in, recorded the video, and now you are refreshing the page wondering whether it went through at all.",
          "Most of what gets written about this is guesswork. Google does publish timings, and they are worth knowing before you start worrying.",
        ],
      },
      {
        heading: "The numbers Google actually gives",
        paragraphs: [
          "Three figures, from Google's own help pages rather than anyone's estimate.",
        ],
        bullets: [
          "Video verification review: \u201ccan take up to 5 business days\u201d after you upload",
          "Verification reviews generally: \u201cup to 5 business days\u201d, and Google adds that \u201con rare occasions, reviews may take longer\u201d",
          "Postcard: \u201cmost codes arrive within 14 days\u201d, and the code expires after 30",
        ],
      },
      {
        paragraphs: [
          "Five business days is a week and a bit once a weekend lands in the middle. If you are two days in, nothing has gone wrong.",
          "The postcard is the one that catches people out. Fourteen days for the card, thirty before the code dies — so you have a fortnight of waiting and then a fortnight of grace, and plenty of businesses lose the window by not opening the post.",
        ],
      },
      {
        heading: "You do not get to choose how you verify",
        paragraphs: [
          "This surprises people who have read a guide listing eight methods as if they were a menu.",
          "Google's wording is flat: verification methods \u201care automatically determined by Google and can't be changed\u201d. What you are offered depends on your business type, your public information, your region and your opening hours. Sometimes you are asked for more than one.",
          "So if you were hoping for a text message and you have been handed a video, there is no setting to change. Google does say that where video is offered, it is the one they recommend.",
          "Worth knowing too: a business that operates purely online is not eligible for a profile at all.",
        ],
      },
      {
        heading: "What the video has to be",
        paragraphs: [
          "The requirements are specific, and this is where most rejections come from rather than from anything about the business itself.",
        ],
        bullets: [
          "At least 30 seconds, unedited, and in one take with no breaks",
          "Recorded and uploaded live from a mobile device through your Business Profile",
          "Not pre-recorded — Google states you cannot film it offline and upload it later",
          "No bank, tax or ID numbers on screen, no private information, and no other people's faces",
        ],
      },
      {
        paragraphs: [
          "That fourth one is worth planning around. Filming during opening hours in a busy shop means someone will walk through the shot.",
          "Google does not publish a maximum length, a file size or a resolution for this, whatever you may read elsewhere. The stated minimum is thirty seconds.",
        ],
      },
      {
        heading: "What has to be in it",
        paragraphs: [
          "Three things, and the third is the one people forget.",
          "Where you are: street signs, building numbers, nearby businesses or recognisable places around you.",
          "That the business exists: for a shop or premises, signage with your business name on something permanent — a board, a wall, a window — matching the name on the profile. Google is direct that a business without permanent signage on site should be listed as a service-area business instead.",
          "That you run it: this is the step that gets missed. Google wants footage of something only someone who works there could do. Opening the till, getting into the kitchen or the stockroom, using the point-of-sale system.",
        ],
      },
      {
        paragraphs: [
          "If you are a trade without a shopfront, the same three apply in a different shape. Your tools and equipment, branded workwear or business cards, and unlocking a signwritten van. Google also accepts a permit, invoice or utility bill in the business name.",
        ],
      },
      {
        heading: "Two postcard mistakes that cost you weeks",
        paragraphs: [
          "Both are in Google's own guidance and both are easy to walk into while you are waiting.",
          "Do not edit your business name, address or category while the card is in the post. Google says plainly that if you do, the code they sent will not work.",
          "Do not request a second card because the first is taking a while. Requesting a new code invalidates the one already in the mail, so the card that was about to land becomes useless and you start the fourteen days again.",
        ],
      },
      {
        heading: "If it comes back rejected",
        paragraphs: [
          "A rejected video is not the end of it. You can record another, and Google tells you what was missing.",
          "The part worth getting right: the replacement has to contain everything that was in the first video plus whatever was missing. People re-film only the bit that failed and get rejected again for leaving out the parts that had already passed.",
          "Google does not state a limit on attempts, and does not describe an appeal process. If one method keeps failing and your profile offers others, trying a different one is the route it points you to.",
        ],
      },
    ],
  },
  {
    slug: "writing-a-quote-that-gets-accepted",
    title: "Writing a Quote That Gets Accepted",
    description:
      "Most quotes are just a number in an email. What to put around that number so it gets a yes, and the one word that changes what you're legally on the hook for.",
    publishedAt: "2026-10-28",
    keywords: [
      "how to write a quote small business",
      "quote follow up template",
      "quote vs estimate UK",
      "why customers do not reply to quotes",
    ],
    sections: [
      {
        paragraphs: [
          "You did the visit, worked out the job, and sent the price. Then nothing. No reply, no no, just silence.",
          "It is tempting to read that as too expensive. Usually it is not. It is that the quote gave them a number and nothing to weigh it against, so comparing you to the next person came down to which figure was smaller.",
        ],
      },
      {
        heading: "Say which one it is, and mean it",
        paragraphs: [
          "The words quote and estimate get used as if they mean the same thing. They do not, and the difference is about who carries the risk if the job runs over.",
          "The common reading is that a quote is a fixed price you will honour once it is accepted, and an estimate is an informed guess that can move. Worth being careful here: what actually binds you is the wording of what you sent, not the heading at the top. Calling something an estimate while writing \u201cthe price for this work is £2,400\u201d underneath is not the protection people think it is.",
          "So pick deliberately. If you have seen the job and you are confident, quote it, say it is fixed, and name what would change it. If there are genuine unknowns — what is under the floor, what the walls are made of — say estimate, say plainly what you have assumed, and say what happens if the assumption is wrong.",
          "Customers do not mind unknowns. They mind finding out about them at the end.",
        ],
      },
      {
        heading: "Agreeing no price at all is the worst option",
        paragraphs: [
          "Sometimes a job starts on a handshake and the price is never pinned down. It is worth knowing what the law does with that.",
          "The Consumer Rights Act 2015 covers it directly. Where a contract does not fix a price and does not say how it is to be fixed, the contract is treated as including a term that the consumer must pay a reasonable price for the service, and no more. Whether a price is reasonable is, in the Act's words, a question of fact.",
          "In plain terms: if you never agreed a number, you do not get to decide the number afterwards. Somebody else decides what reasonable looks like, and you are arguing about it after the work is done and the goodwill is gone.",
          "A written price, agreed before you start, is worth more than any clause you could add later.",
        ],
      },
      {
        heading: "Put the number last",
        paragraphs: [
          "Most quotes open with the total. The customer reads the figure, feels it, and reads everything after it through that feeling.",
          "Turn it round. Before the number, remind them what you are solving — a short paragraph in their words, not yours. What you saw, what is causing it, what it will be like when it is done.",
          "By the time they reach the price they are judging it against a job they understand, rather than against the other figure in their inbox.",
        ],
      },
      {
        heading: "Break the total up",
        paragraphs: [
          "One number invites one question: why so much? A short breakdown answers it before it is asked.",
          "It does not need to be a spreadsheet. Three or four lines is enough.",
        ],
        bullets: [
          "Labour, with roughly how long it will take",
          "Materials, named — not just \u201cmaterials\u201d",
          "Anything that is included that a cheaper quote probably leaves out: making good, taking the rubbish away, the certificate at the end",
          "VAT, stated plainly, so nobody gets a surprise at the bottom",
        ],
      },
      {
        paragraphs: [
          "That last group matters more than people realise. When someone is holding two quotes and one is cheaper, the cheaper one usually left something out. If you do not list what you include, they cannot see that.",
        ],
      },
      {
        heading: "Tell them what happens next",
        paragraphs: [
          "Almost every quote ends at the price. The customer is then left to work out what they are supposed to do, which for a lot of people means doing nothing.",
          "Write the next step down. Reply to this email, or ring me, and I will book you in. Say how long the price holds for, and say when you could start — a real date is worth more than any amount of persuading. Somebody choosing between two trades will often pick the one who can be there on Tuesday.",
        ],
      },
      {
        heading: "Then follow it up once, properly",
        paragraphs: [
          "Silence after a quote is not usually a no. It is a maybe that nobody got back to.",
          "One follow-up, three or four days later, catches more work than anything else you could change about the document. Not a chase — a short message that adds something. Confirming the price still stands, mentioning you have had a cancellation that week, asking whether anything in it was unclear.",
          "If you have a quote sat unanswered from a fortnight ago, that is the cheapest piece of marketing available to you today. You have already done the hard part.",
        ],
      },
    ],
  },
  {
    slug: "creative-fatigue-how-to-tell-an-ad-has-stopped-working",
    title: "Creative Fatigue: How to Tell an Ad Has Stopped Working",
    description:
      "Everyone quotes a frequency number and they all quote a different one. What actually tells you an ad is finished, and why Meta's own warning arrives too late to help.",
    publishedAt: "2026-10-27",
    keywords: [
      "Facebook ad creative fatigue",
      "ad frequency too high",
      "when to refresh Facebook ad creative",
      "Meta ads stopped working",
    ],
    sections: [
      {
        paragraphs: [
          "An ad runs well for three weeks. Then the enquiries thin out, the cost per lead creeps up, and nothing in the account has changed. Same budget, same audience, same targeting.",
          "The usual diagnosis is creative fatigue: the people you are reaching have seen it enough times to stop noticing. The usual advice is to watch your frequency and refresh at a certain number. That advice is where it falls apart.",
        ],
      },
      {
        heading: "Nobody agrees what the number is",
        paragraphs: [
          "Go looking for the frequency at which an ad is finished and you will be given one. You will be given several.",
          "Across the guides written on this you will find 2.5 given as an early warning, 3.0 as the point broad prospecting wears out, 3.5 as the refresh point for cold audiences, and anywhere from four to eight for retargeting. Each is stated with confidence. They cannot all be right.",
          "The reason they vary is that Meta does not publish a threshold, so every number you read is somebody's house rule from their own accounts. A figure that held up across one agency's clients is not a law, and it was never meant to be read as one.",
          "Which is less useful than a number, but more useful than the wrong number.",
        ],
      },
      {
        heading: "Meta does warn you, just late",
        paragraphs: [
          "There is a Delivery column in Ads Manager, and it carries two statuses worth knowing.",
        ],
        bullets: [
          "Creative Limited — your cost per result has risen against your previous ads, but has not doubled",
          "Creative Fatigue — your cost per result has roughly doubled",
        ],
      },
      {
        paragraphs: [
          "Worth saying plainly: those definitions come from third-party guides rather than Meta's own documentation, which we could not get to. Treat them as the shape of the thing rather than exact wording.",
          "The shape is the point though. By the time an ad is flagged as fatigued, the damage has already happened — you are paying roughly twice what you were. It is a death certificate, not a diagnosis.",
          "So the column is worth checking, but it is not an early warning system. If you only act when Meta tells you to, you have already spent a few weeks of budget finding out.",
        ],
      },
      {
        heading: "Watch three things together, not one",
        paragraphs: [
          "The honest version of this is less tidy than a threshold. You are looking for several things moving the same way at once.",
        ],
        bullets: [
          "Frequency climbing, whatever your own normal turns out to be",
          "Click-through rate falling week on week, on the same audience",
          "Cost per result rising while your budget and audience have not changed",
        ],
      },
      {
        paragraphs: [
          "One of those on its own means very little. Together they are the pattern.",
          "The trap is acting on frequency alone. A high frequency with a click-through rate that has not moved does not mean fatigue — it means you are showing a small, tightly targeted audience an ad they still respond to. Refreshing that is solving a problem you do not have.",
          "The opposite case matters more. Click-through falling while frequency is still low is not fatigue at all. That is the ad, or the audience, being wrong from the start.",
        ],
      },
      {
        heading: "Your own numbers are the only baseline",
        paragraphs: [
          "The reason the published figures conflict is that the right number depends on things nobody else can see.",
          "A retargeting audience of a few thousand people will reach a frequency of four in days. A broad prospecting audience in a city will take weeks to get there. Same number, completely different situation.",
          "So before you can tell that something has gone wrong, you need to know what normal looks like in your account. Three months of your own data beats any benchmark, because it is measuring your audience, your market and your creative rather than somebody else's.",
          "If you have been running for less than that, the practical move is to write down your cost per result and click-through rate each week. In a month you will have the baseline you are currently missing.",
        ],
      },
      {
        heading: "What to do when it is genuinely tired",
        paragraphs: [
          "The instinct is to tinker: change the headline, swap a word, adjust the targeting. That rarely does much, because the thing people have stopped noticing is the image or the video, not the third line of text.",
          "New creative means a genuinely different visual. A different person, a different setting, a different format — a video where there was a photo. Something the eye reads as new in the half-second it gets while someone scrolls.",
          "The better habit is not to wait. Running a few creatives at once and adding one or two each month means you are never relying on a single ad that is quietly wearing out. It also tells you something: when a new one beats an old one, you have learned what your audience actually responds to, and that is worth more than the refresh itself.",
        ],
      },
    ],
  },
  {
    slug: "negative-keywords-the-list-you-build-before-you-launch",
    title: "Negative Keywords: The List You Build Before You Launch",
    description:
      "Negative keywords do not behave like normal ones, and the difference costs people money. What Google blocks for you, what it does not, and the list to write first.",
    publishedAt: "2026-10-26",
    keywords: [
      "negative keyword list Google Ads",
      "stop irrelevant clicks Google Ads",
      "Google Ads negative keyword match types",
      "wasted Google Ads spend UK",
    ],
    sections: [
      {
        paragraphs: [
          "A plumber runs Google Ads for a week and gets clicks from people searching how to fix a leaking tap themselves, what plumbers earn, and plumbing courses near them. None of them were ever going to ring. All of them cost money.",
          "Negative keywords are how you stop that, and they are worth setting up before the campaign goes live rather than after you have paid to learn what you needed to block.",
        ],
      },
      {
        heading: "The rule almost everybody gets wrong",
        paragraphs: [
          "Normal keywords expand. Put in a term and Google will match searches it considers close enough, including plurals and related phrasings, and there is no way to switch that off.",
          "Negative keywords do not do this. Google's own documentation is blunt about it: negative keywords will not match to close variants or other expansions.",
          "Their example is the one to remember. Exclude the broad negative \u201cflowers\u201d and your ad will not show for \u201cred flowers\u201d, but it can still show for \u201cred flower\u201d. One letter, and the block stops working.",
          "So if you want the singular and the plural both excluded, you add both. Same for synonyms. Google says plainly that you will need to add synonyms and singular or plural versions yourself if you want them excluded.",
        ],
      },
      {
        heading: "The one thing it does handle for you",
        paragraphs: [
          "There is no need to sit there typing out every way somebody might misspell a word. Google states that negative keywords automatically account for casing and misspellings.",
          "So \u201cFree\u201d, \u201cfree\u201d and \u201cfre\u201d are covered by one entry. \u201cfreebie\u201d is not, because that is a different word rather than a misspelling of the same one.",
        ],
      },
      {
        heading: "Three types, and what each actually blocks",
        paragraphs: [
          "Negatives come in the same three flavours as regular keywords, and they behave differently enough to matter.",
        ],
        bullets: [
          "Broad, the default: your ad will not show if the search contains all your negative terms, even in a different order. It may still show if the search contains only some of them",
          "Phrase: your ad will not show if the search contains the exact terms in the same order",
          "Exact: your ad will not show only if the search is the exact terms, in that order, with no extra words. Add words and your ad can show again",
        ],
      },
      {
        paragraphs: [
          "For a single word, broad and phrase come to the same thing. The distinction starts to matter with multi-word negatives.",
          "Most of the time broad is what you want. Exact is for the narrow case where one specific search is a problem and everything around it is fine.",
        ],
      },
      {
        heading: "The list worth writing before you spend anything",
        paragraphs: [
          "You will not guess every one of these, and that is fine. The point is to catch the obvious money-burners before they run, not to be exhaustive.",
          "For most local service businesses the waste falls into the same handful of groups.",
        ],
        bullets: [
          "People wanting it free or cheap: free, cheap, discount, bargain",
          "People wanting to do it themselves: DIY, how to, tutorial, guide, yourself",
          "People wanting your job rather than your service: jobs, job, vacancy, vacancies, salary, salaries, wage, career, careers, apprenticeship",
          "People wanting to learn the trade: course, courses, training, qualification, college, NVQ",
          "People shopping for parts rather than labour: wholesale, supplier, suppliers, trade price, buy, for sale",
          "The wrong end of the market, if that applies: commercial, industrial, or domestic, depending which way round you work",
        ],
      },
      {
        paragraphs: [
          "Note how many of those are listed twice, singular and plural. That is the close-variant rule doing its work. \u201cjob\u201d does not block \u201cjobs\u201d.",
          "Build it once as a negative keyword list at account level and it applies everywhere, rather than being rebuilt campaign by campaign.",
        ],
      },
      {
        heading: "Two limits worth knowing about",
        paragraphs: [
          "The first is odd but real. Google says an ad might still show for a phrase longer than sixteen words, and that the block does not apply when your negative keyword is the sixteenth word in the phrase. Very long searches can slip through, which is nobody's biggest problem but explains the occasional strange one in your report.",
          "The second matters more. Google warns that if you use too many negative keywords, your ads might reach fewer customers.",
          "That is the trap on the other side. It is possible to block so thoroughly that you also block people who would have bought from you. Somebody searching \u201chow much does a new boiler cost\u201d is using the words of a researcher and the intent of a buyer, and a blanket \u201chow\u201d negative loses them.",
        ],
      },
      {
        heading: "The list is never finished",
        paragraphs: [
          "Whatever you write before launch is a starting position. The real list comes from the search terms report, which shows what people actually typed rather than what you imagined they would.",
          "Check it weekly at first. Every entry in it that was never going to become a customer is a negative keyword you have just been shown for free, and adding it means you do not pay for that search twice.",
          "That loop, rather than the list you start with, is what brings the wasted spend down over time.",
        ],
      },
    ],
  },
  {
    slug: "how-many-fields-should-your-enquiry-form-have",
    title: "How Many Fields Should Your Enquiry Form Have?",
    description:
      "The figures everyone quotes about form length do not survive checking. Here is what is actually true, and the better question to ask about every field you add.",
    publishedAt: "2026-10-25",
    keywords: [
      "how many form fields",
      "contact form conversion rate",
      "enquiry form best practice UK",
      "reduce form fields leads",
    ],
    sections: [
      {
        paragraphs: [
          "Someone will tell you three fields is the magic number. Someone else will say five. Both will have a percentage to back it up, and neither will tell you where it came from.",
          "It is worth knowing what is behind those numbers before you redesign your form around them.",
        ],
      },
      {
        heading: "The figures everyone quotes do not survive checking",
        paragraphs: [
          "Go looking for data on form length and the same handful of statistics come back at you from a dozen different pages. Conversion peaks at three fields. Each extra field costs you four per cent. Cutting a form from eleven fields to four lifted conversions by a hundred and twenty per cent.",
          "Follow them back and they mostly lead to one software company's own blog, or to a single before-and-after test on one website some years ago. The hundred-and-twenty-per-cent figure is one company, one form, one change, a long time ago. It is not a law of nature and it was never presented as one.",
          "We are not saying the direction is wrong. Across everything written on this, longer forms do get fewer submissions, and that is consistent enough to plan around. What is missing is a trustworthy number, and a number you cannot trace is not a reason to change anything.",
        ],
      },
      {
        heading: "Every field is a small decision",
        paragraphs: [
          "The mechanism is simpler than the statistics make it sound. Each box is a moment where someone can stop.",
          "Some of those moments are harmless. Typing a name costs nothing. Others are not. A box asking for a budget makes someone work out whether they are about to be judged for their answer. A phone number makes them decide whether they want to be rung.",
          "So the useful way to look at a form is not to count the boxes. It is to go through them one at a time and ask what each one is costing in hesitation.",
        ],
      },
      {
        heading: "The real question is what you will do with it",
        paragraphs: [
          "Here is the test that settles most arguments about a field: what would you do differently if you had the answer?",
          "If someone tells you their budget and it changes which package you quote, that field is earning its place. If you are going to ask again on the phone anyway, it is costing you enquiries for information you were always going to get free.",
          "Run every field through that. Most forms have two or three that nobody has ever used.",
        ],
        bullets: [
          "Name — keep it, you need something to open the call with",
          "Phone or email — keep at least one, and be honest with yourself about which one you actually use",
          "What they need — keep it, usually as one open box rather than three dropdowns",
          "Company name — only if you sell differently to businesses than to households",
          "Budget — only if it changes what you quote, not because it would be nice to know",
          "How did you hear about us — this belongs in the follow-up call, not the form",
        ],
      },
      {
        heading: "More submissions is not the same as more customers",
        paragraphs: [
          "This is the part the short-form advice skips over.",
          "Strip a form back to an email address and you will get more submissions. You will also get more people who were idly curious, and you will spend your week chasing them. A longer form does filter, and sometimes filtering is exactly what you want.",
          "If you are a two-person outfit who can handle four jobs a month, a form that produces thirty vague enquiries is worse than one that produces eight serious ones. If you have the capacity to work a bigger list, the opposite is true.",
          "So the right length depends on something nobody writing about form fields can know: how much of your time an unqualified enquiry costs you.",
        ],
      },
      {
        heading: "Ask for more only when you are giving something back",
        paragraphs: [
          "Asking for four fields in exchange for nothing is a cheek. Asking for four fields in exchange for something specific is a fair trade, and people treat it as one.",
          "That is the difference between a bare contact form and a form in front of a report, a quote or a sample. The second one tells the person what they are getting for the effort, which makes the effort feel worth it.",
          "Whatever you promise there, the thing has to actually arrive, and quickly. A form that collects details for something that never comes does more damage than no form at all.",
        ],
      },
      {
        heading: "Two things that matter more than the count",
        paragraphs: [
          "Both of these are worth fixing before you argue about how many boxes to have.",
          "The first is how it behaves on a phone. Most of your enquiries arrive on one. A form that needs pinching to read, or that fires the wrong keyboard for a phone number, loses people regardless of length.",
          "The second is what happens after they press send. Pressing a button and getting a blank page is the point where someone starts to wonder whether it went anywhere. A clear confirmation, and a reply that arrives the same day, does more for your enquiry numbers than removing a field ever will.",
        ],
      },
      {
        heading: "The only data worth trusting is your own",
        paragraphs: [
          "You do not need a study. You need to know how many people land on your contact page and how many of them send something.",
          "Once you can see that, change one thing and watch it for a month. Remove a field, or move one, and compare. Your own form on your own traffic beats any benchmark, because it is measuring the actual people you are trying to reach.",
          "If you cannot see that number at all, that is the thing to fix first. A form you are not measuring cannot be improved, only guessed at.",
        ],
      },
    ],
  },
  {
    slug: "google-business-profile-photos-which-ones-get-used",
    title: "Google Business Profile Photos: Which Ones Actually Get Used",
    description:
      "You choose a cover photo and Google may show a customer's instead. The specs, the rules, and why uploading more is not the same as uploading better.",
    publishedAt: "2026-10-24",
    keywords: [
      "Google Business Profile photos",
      "best photos for Google listing",
      "Google Business Profile cover photo",
      "GBP photo size requirements",
    ],
    sections: [
      {
        paragraphs: [
          "You set a cover photo. A week later you search your own business and something else is showing, usually a customer's blurry one taken at an angle you would not have chosen.",
          "This is not a bug, and it is written into Google's own guidance in a line most people have never read.",
        ],
      },
      {
        heading: "Google gets the final say",
        paragraphs: [
          "Their help page says that if your chosen cover photo is low quality or is not the best representation, a user-submitted photo may be selected instead.",
          "They also note plainly that the cover photo may not always appear as the first image.",
          "So the setting is a preference, not an instruction. Which changes the job: it is not enough to upload a photo you like, it has to be good enough that Google prefers it to the ones your customers took.",
        ],
      },
      {
        heading: "The three kinds, and what each is for",
        paragraphs: [
          "Worth separating, because people upload everything into one pile.",
        ],
        bullets: [
          "The logo, which Google says helps customers recognise your business, and which gets highlighted alongside your basic information like phone number and hours",
          "The cover photo, which sits at the top of the profile and is the one Google may overrule",
          "Business photos, the rest, which show features of the business and do the actual persuading",
        ],
      },
      {
        heading: "The specifications, so nothing gets rejected",
        paragraphs: ["These are the ones worth having written down somewhere."],
        bullets: [
          "Format: JPG or PNG",
          "File size: between 10 KB and 5 MB",
          "Recommended resolution: 720 pixels tall by 720 wide",
          "Minimum resolution: 250 by 250",
          "Video: up to 30 seconds, up to 75 MB, 720p or higher",
        ],
      },
      {
        paragraphs: [
          "A modern phone clears all of this without trying. The usual failure is the opposite problem: a photo that has been through three apps and arrives over 5 MB, or a logo exported at 180 pixels from an old email signature.",
        ],
      },
      {
        heading: "What Google asks for, and the bit trades get wrong",
        paragraphs: [
          "The guidance is short. Photos should be in focus and well lit, and they should represent reality. Google warns specifically against significant alterations and excessive use of filters.",
          "That last part catches people. The temptation with a finished kitchen or a valeted car is to push the saturation until it looks like a brochure, and the result is both against the guidance and worse at its job.",
          "A customer comparing three builders is trying to work out what you would actually deliver. A photo that looks edited reads as a photo hiding something. Well lit and honest beats processed every time, and it is also the thing Google asks for.",
        ],
      },
      {
        heading: "Customer photos are not your enemy",
        paragraphs: [
          "You can request the removal of customer-added photos, and businesses occasionally go looking for that option the moment an unflattering one appears.",
          "Usually the better answer is to drown it rather than fight it. A profile with four owner photos and one bad customer shot has a problem. A profile with forty good owner photos has a customer photo somewhere in it.",
          "Removal is worth pursuing for something genuinely wrong, a photo of the wrong business or something that breaches the content policy. For a merely unflattering one, more and better of your own does more.",
        ],
      },
      {
        heading: "What to actually photograph",
        paragraphs: [
          "For a trade or a local service, the useful list is shorter than people expect and it is mostly not the finished job.",
        ],
        bullets: [
          "Finished work, obviously, several angles, in daylight",
          "The van, clean, with the signwriting legible. It is the thing turning up outside their house",
          "You and the team, faces visible. People are letting you into their home",
          "The work actually happening, with dust sheets down and the place tidy",
          "Certificates, accreditations and insurance documents, photographed straight",
          "The premises if you have any, including the sign, which also helps with the storefront question",
        ],
      },
      {
        heading: "Then wait",
        paragraphs: [
          "One practical thing that saves a panic. Uploads do not appear instantly. Google says media shows to customers once it is live, that pending media does not show, and that this can take 24 to 48 hours.",
          "If something is flagged as violating policy it is marked not approved and will not appear on Search or Maps at all, which is a different situation from simply waiting.",
          "So upload, leave it two days, then look. Re-uploading the same photo three times because it has not appeared yet is the most common way people end up with a profile full of duplicates.",
        ],
      },
    ],
  },
  {
    slug: "what-to-do-with-the-leads-that-said-no",
    title: "What to Do With the Leads That Said No",
    description:
      "Most of them never said no, they said not now. What you are actually allowed to do about that in the UK, and the one kind of message that gets a reply.",
    publishedAt: "2026-10-23",
    keywords: [
      "following up old leads",
      "re-engaging cold leads small business",
      "what to do with lost leads",
      "lead follow up UK",
    ],
    sections: [
      {
        paragraphs: [
          "Every business has this list, usually by accident. People who enquired, got a price, went quiet, and were never heard from again.",
          "It is the cheapest asset in the building. You already paid to find these people, and most of them did not actually reject you.",
        ],
      },
      {
        heading: "Why they went quiet",
        paragraphs: [
          "The assumption is always price. Sometimes it is. Far more often it is one of these:",
        ],
        bullets: [
          "The timing moved. The money went on something else, or the job was pushed to next year",
          "They were gathering quotes before they were ready to commit to any of them",
          "Somebody else answered first, and speed decided it rather than merit",
          "They got overwhelmed by three quotes that were hard to compare and did nothing",
          "They are waiting on something out of your hands: planning, a sale completing, a partner agreeing",
        ],
      },
      {
        paragraphs: [
          "Only the first of those is permanent, and even then only for this year. The rest are people who still want the job done.",
        ],
      },
      {
        heading: "The bit most advice skips",
        paragraphs: [
          "You will read a lot of content telling you to email your old leads. In the UK that advice is incomplete, and the gap matters.",
          "Marketing email and text to individuals needs specific consent, and the soft opt-in exemption that covers existing customers does not extend to people who only ever enquired. The ICO is explicit that it does not apply to prospective customers. Sole traders are treated as individuals too, which catches anyone selling to trades.",
          "So the question is not whether these people are warm. It is what you are allowed to send them.",
          "Replying to their enquiry is fine. Following up a quote you actually gave them is part of the same conversation. Sending them your monthly offer eighteen months later, with no consent box ever ticked, is marketing, and that is a different thing.",
        ],
      },
      {
        heading: "What you can do instead",
        paragraphs: [
          "Three routes, and they are not equally easy.",
          "The quote follow-up. If you quoted and never heard back, chasing that specific quote is the natural continuation of what they started. This is the strongest and least complicated option, and most businesses use it once and stop.",
          "The phone. Calling somebody who gave you their number about a job you quoted is not the same as cold calling a stranger, but phone marketing has its own rules under the TPS and CTPS, so it is worth knowing where your call sits before you make a list of two hundred.",
          "Advertising. This is the underused one. People who visited your site and did not enquire, or enquired and did not book, are the cheapest audience you will ever advertise to, and showing them an advert is not sending them a message. For most small businesses this is the practical answer to the whole problem.",
        ],
      },
      {
        heading: "Collect the consent at the start",
        paragraphs: [
          "The permanent fix costs nothing and almost nobody does it.",
          "Put one unticked box on the enquiry form, naming your business, asking whether they would like occasional emails from you. Record who ticked it and when.",
          "Do that from today and in twelve months you will have a list you can actually use, rather than a spreadsheet of people you are not allowed to contact. The businesses that find this frustrating are always the ones who did not ask at the time.",
        ],
      },
      {
        heading: "The message that works",
        paragraphs: [
          "Where you can make contact, the thing that gets a reply is specific rather than general.",
          'A chase is "just following up to see if you had any thoughts". It is about you, it asks the person to do the work of remembering, and it is easy to ignore twice.',
          "What works is a reason that belongs to them. Their date. Their job. Something that changed.",
          "A cancellation has opened the week they wanted. The price they were quoted is about to change. You have just finished a job like theirs two streets away. Their kitchen was going to be done before Christmas and Christmas is nine weeks off.",
          "Remembering what they told you, months later, is the single most impressive thing a small business can do, and it is not a talent. It is a note in the CRM that most people never write down.",
        ],
      },
      {
        heading: "Knowing when to stop",
        paragraphs: [
          "Two sensible limits.",
          "If somebody has ignored three genuinely useful messages, they are not a lead. Mark them closed and stop spending attention on them. Continuing is how a follow-up system turns into the thing people complain about.",
          "And if anyone asks to be left alone, that is the end of it, immediately and permanently, across every channel. It is both the law and the only decent way to run it.",
          "Done properly, this is quiet work. A handful of notes, a reason to get in touch that is actually about them, and a box on a form you should have added a year ago.",
        ],
      },
    ],
  },
  {
    slug: "why-your-google-ads-show-for-the-wrong-town",
    title: "Why Your Google Ads Are Showing for the Wrong Town",
    description:
      "Google's default setting reaches people merely interested in your area, not only people in it. Here is the setting to change, and why exclusions do not fix it.",
    publishedAt: "2026-10-22",
    keywords: [
      "Google Ads location targeting",
      "presence or interest location settings",
      "Google Ads showing wrong area",
      "leads from outside my area Google Ads",
    ],
    sections: [
      {
        paragraphs: [
          "You set the campaign to your town. A fortnight later you are getting calls from ninety miles away, and the obvious conclusion is that the targeting is broken or Google is helping itself to your budget.",
          "Neither. The default setting is doing exactly what it says it does, and almost nobody reads what it says.",
        ],
      },
      {
        heading: "Presence or Interest",
        paragraphs: [
          "Google gives you two options for who counts as being in your targeted area.",
          "The default, which Google calls Presence or Interest, reaches people who are likely to be in or regularly present in your targeted location, as well as people who have shown interest in it.",
          "The other, Presence, reaches people likely to be located or regularly located in the places you targeted. Physical location only.",
          "Google is upfront that the default includes both physical locations and locations of interest. So targeting St Albans does not mean people in St Albans. It means people in St Albans, plus people anywhere who Google thinks are interested in St Albans.",
          "Their own example is a bakery in Paris, where the ads can reach people in Paris or people who have expressed interest in Paris bakeries, now or in the past.",
        ],
      },
      {
        heading: "What counts as interest",
        paragraphs: [
          "Broader than you would guess, and it is not limited to what somebody just typed.",
        ],
        bullets: [
          "Terms used in searches that indicate a location",
          "Past searches that indicated a location of interest",
          "A person's past physical locations",
          "The content and context of a website where the ad appears",
          "Searches on Google Maps",
          "A custom location set in their search settings",
        ],
      },
      {
        paragraphs: [
          "Google also notes that location of interest is not restricted to somebody's country. Their example is a person in Paris searching for a Los Angeles taxi on the French Google, who may still be identified as interested in Los Angeles.",
          "Applied to a trade, somebody who looked at houses in your town two years ago and now lives elsewhere can qualify. They are not a bad lead because they lied. They are a bad lead because the setting invited them.",
        ],
      },
      {
        heading: "The exclusion trap",
        paragraphs: [
          "The obvious fix is to exclude the places you do not want. That half-works, and the reason is worth knowing.",
          "Exclusions only operate on presence. Google's wording is that by default you exclude people likely to be located in your excluded locations, and that people located outside those areas may still receive your ads.",
          "So you can exclude a city you keep getting calls from, and still reach somebody sitting two counties away who merely looks interested in it. The exclusion filters where people are, while your targeting is still inviting people based on where they are curious about. The two settings are not mirror images.",
          "Useful related rule: where an area is both included and excluded, exclusion wins.",
        ],
      },
      {
        heading: "Nearby places, as well",
        paragraphs: [
          "One more reason the edges blur. Google says that when you target an area it may also show ads to people in nearby, closely related areas that could not normally be targeted, because of low population, insufficient data, or because that level of targeting is not available.",
          "They put it plainly elsewhere: location targeting does not determine geographic borders. And across several pages they state that because the signals vary, 100% accuracy is not guaranteed in every situation.",
          "Which means some bleed is expected rather than a fault. The job is reducing it, not eliminating it.",
        ],
      },
      {
        heading: "What to change",
        paragraphs: ["For a local business, almost always this:"],
        bullets: [
          "Switch the targeting option from Presence or Interest to Presence",
          "Add exclusions for the places you genuinely will not travel to, knowing they only catch people physically there",
          "Use radius targeting where your patch is a drive time rather than a set of towns. Google supports it, with a minimum of 1 km",
          "Or target postcodes directly, which works in the UK, down to entries like RM17",
          "Then watch the search terms report for place names you do not cover, because that tells you what is still getting through",
        ],
      },
      {
        paragraphs: [
          "Be ready for the trade-off, because it is real and Google states it: most campaigns see a drop in impressions when moving off the default. Fewer people, more of them reachable. For a business that can only work within half an hour of the van, that is the correct direction.",
        ],
      },
      {
        heading: "Do not go too small",
        paragraphs: [
          "One limit in the other direction. Google only permits targeting for locations that meet minimum privacy thresholds, covering both minimum area and minimum user counts, and says very small targets might show only intermittently or not at all.",
          "So a single residential postcode is not a strategy. If a campaign targeted that tightly is barely spending, that is usually why, and the answer is a slightly wider area rather than a bigger bid.",
          "Worth noting one thing that confuses people who have done both jobs. Google Ads lets you set a radius. Your Google Business Profile does not, where service areas have to be real places rather than a distance. Same company, different products, opposite rules.",
        ],
      },
    ],
  },
  {
    slug: "consent-wording-on-your-enquiry-form-uk-law",
    title: "Consent Wording on Your Enquiry Form: What UK Law Actually Needs",
    description:
      "Somebody filling in your form is not consent to market to them later. What the ICO actually requires, and why sole traders count as individuals.",
    publishedAt: "2026-10-21",
    keywords: [
      "GDPR contact form UK",
      "PECR marketing consent small business",
      "enquiry form consent wording",
      "can I email someone who filled in my form",
    ],
    sections: [
      {
        paragraphs: [
          "Somebody fills in the form on your website asking about a job. Six weeks later they have gone quiet, so you add them to the list that gets your monthly offer.",
          "Most businesses assume that is fine, because the person gave you their email. The ICO's position is that it usually is not, and the reasoning is worth understanding rather than memorising.",
        ],
      },
      {
        heading: "The form covers the form",
        paragraphs: [
          "The ICO's guidance on consent uses an online survey as its example, and the line that matters is that submitting the form is not by itself enough to show valid consent for any further uses of the information.",
          "In other words, filling in your enquiry form is consent to the thing the form was for, which is answering the enquiry. It is not consent to be marketed to next month. A prize draw entry gets the same treatment in their guidance: the details were given for the draw, and using them for marketing needs a different basis.",
          "Replying to the enquiry is fine. Quoting for the job is fine. Chasing a quote you sent is a reasonable part of the same conversation. It is the newsletter and the monthly offer that are a different purpose.",
        ],
      },
      {
        heading: "What the rule says",
        paragraphs: [
          "Marketing by email and text is governed by PECR, and the ICO states it plainly: you must not send marketing emails or texts to individuals without specific consent.",
          "The scope is wider than people expect. The same rule covers emails, texts, picture and video messages, voicemails, and direct messages via social media. An Instagram DM promoting your services is electronic mail marketing in exactly the way an email is.",
          "Two more requirements sit alongside it. You must not disguise or conceal your identity, and you must give a valid contact address so people can opt out.",
        ],
      },
      {
        heading: "The soft opt-in, and all four of its conditions",
        paragraphs: [
          "There is an exemption, and it is narrower than the way most people use it. All of the following have to be true:",
        ],
        bullets: [
          "They are an existing customer who bought, or negotiated to buy, something from you",
          "What you are now marketing is a similar product or service",
          "You gave them a simple way to opt out at the point you first collected their details",
          "You have given them that opt-out in every message since",
        ],
      },
      {
        paragraphs: [
          "The ICO is explicit that it does not apply to prospective customers or new contacts, and not to bought-in lists. So the enquiry that never became a job is not covered, because no purchase or negotiation to purchase happened.",
          "Whether a serious quote conversation counts as having negotiated to buy is not something the guidance settles, which is a reason to get the opt-in box right rather than to rely on an argument.",
        ],
      },
      {
        heading: "Sole traders count as individuals",
        paragraphs: [
          "This is the one that catches people selling to trades, and it catches us as much as anyone.",
          "The ICO says sole traders and some partnerships are treated as individuals. So the same consent rule applies to them as to a consumer. Emailing a one-man plumbing firm about your services is not B2B marketing in PECR's eyes.",
          "Corporate bodies are different. A limited company, an LLP, a Scottish partnership or a government body can be emailed without that consent, though the ICO describes keeping a do-not-email list of any that object as good practice and good business sense.",
          "Given how much of the UK trades sector is sole traders, assuming the business rules apply because the recipient is a business is the single most common mistake in this area.",
        ],
      },
      {
        heading: "What makes the box itself valid",
        paragraphs: [
          "Consent under UK GDPR has to be a clear affirmative action. The guidance rules out several things most forms still do.",
        ],
        bullets: [
          "No pre-ticked boxes. Silence, inactivity and default settings do not count either",
          "No bundling it into your terms and conditions. The request has to be separate, prominent, concise and in plain language",
          "No opt-out consent. The ICO says there is no such thing",
          "Name yourself. Consent is invalid where your organisation was not specifically named, and any third party relying on it has to be named too",
          "Keep it granular. Separate purposes get separate options rather than one box covering everything",
          "Say how to withdraw it, and make that as easy as giving it",
        ],
      },
      {
        heading: "What to actually put on the form",
        paragraphs: [
          "In practice this is one unticked checkbox and one sentence, sitting apart from the submit button's own wording.",
          "Something along the lines of: tick here if you would like occasional emails from [your business name] about our services. You can unsubscribe at any time. Plus a link to your privacy policy nearby, and nothing pre-selected.",
          "And then the part that actually matters, which is honouring it. Keep a record of who ticked and when, because consent you cannot evidence is consent you do not have. Most CRMs will store this if you set the field up; almost nobody does.",
        ],
      },
      {
        heading: "One caveat on timing",
        paragraphs: [
          "The ICO's direct marketing guidance currently carries a notice that it is under review and may change, following the Data (Use and Access) Act and its phased commencement.",
          "So the principles above are what the regulator says today, and the detail may move. Nothing in this post is legal advice, and if you are building a list of any size it is worth a proper look at the current guidance rather than taking a blog's word for it.",
          "The practical version does not really change, though. Ask properly, name yourself, keep the record, and make leaving easy.",
        ],
      },
    ],
  },
  {
    slug: "google-ads-search-terms-report-where-your-money-goes",
    title: "The Search Terms Report: Where Your Google Ads Money Actually Goes",
    description:
      "The gap between what you told Google to target and what people actually typed. It is the first place to look when the spend is high and the enquiries are not.",
    publishedAt: "2026-10-20",
    keywords: [
      "Google Ads search terms report",
      "wasted ad spend Google Ads",
      "negative keywords Google Ads",
      "search terms vs keywords",
    ],
    sections: [
      {
        paragraphs: [
          "If you only ever learn one thing about Google Ads, make it this report. It is the difference between knowing what you asked Google to do and knowing what Google actually did.",
          "Most small advertisers have never opened it, which is why so many of them conclude Google Ads does not work for their business.",
        ],
      },
      {
        heading: "Keywords and search terms are not the same thing",
        paragraphs: [
          "Google's own definitions are worth being precise about, because the whole problem lives in the gap between them.",
          "A keyword is text you add to an ad group to target the right audience. A search term is the word or set of words a person actually entered on Google.",
          "You control the first. You do not control the second. You pay for the second.",
          'So you add "loft conversion" as a keyword, and Google decides that is close enough to "loft conversion jobs", "loft ladder screwfix" and "loft conversion gone wrong". Those are three clicks you paid for from three people who were never going to call you, and nothing on the main screen tells you it happened.',
        ],
      },
      {
        heading: "The column almost nobody turns on",
        paragraphs: [
          "The report sits under the keywords section of your account, and Google describes its job plainly: use it to know how your ads performed when triggered by actual searches within the Search Network.",
          'There is one setting worth changing the moment you open it. There is a "Keyword" column that tells you which of your keywords matched someone\'s search term and triggered your ad, and it is hidden by default. You turn it on through the column settings.',
          "Without it you can see that you paid for a bad search term but not which of your keywords let it in, which means you can block the one term and the same keyword will keep doing it tomorrow with a slightly different phrase. With it on, you can see the leak rather than the drip.",
        ],
      },
      {
        heading: "What you are looking for",
        paragraphs: [
          "Sort by cost, highest first, and read down. The waste usually falls into the same handful of groups.",
        ],
        bullets: [
          "People looking for work. Anything with jobs, salary, apprenticeship, vacancy or careers in it. Common and expensive for trades",
          "People doing it themselves. Free, DIY, how to, cheapest, tutorial, second hand",
          "Students and researchers. Definitions, courses, qualifications, what is",
          "Competitor names, which may be deliberate but usually is not",
          "The wrong service entirely. The plumber paying for boiler manuals, the groomer paying for dog food",
          "The wrong place. Towns you do not cover turning up despite your location settings",
        ],
      },
      {
        paragraphs: [
          "That last one is worth pausing on, because it is usually a settings problem rather than a keyword problem, and adding negatives will not fix it.",
        ],
      },
      {
        heading: "Not everything is in there",
        paragraphs: [
          "An honest limitation, and one that trips people up when the numbers do not add up.",
          "The report shows search terms a significant number of people used, and Google states that some search terms without enough query activity are omitted. So the costs in the report will not reconcile exactly with your total spend, and the gap is not an error.",
          "Low-volume queries are instead grouped into themes in search terms insights, without showing the individual searches. That is less useful for building a negative list, but it still tells you roughly what kinds of searches you are picking up.",
          "Which means you cannot block every bad term one at a time. The ones you can see are a sample, and the pattern they show you is more useful than the individual entries.",
        ],
      },
      {
        heading: "What to do with what you find",
        paragraphs: [
          "Two actions, and they are different.",
          'Add negative keywords for the terms that are simply wrong. Not one negative per bad search term, which is a treadmill, but the word that explains the whole group. A single negative for "jobs" removes a category rather than an entry.',
          "Then look at the keyword that let them in. If one keyword is generating most of the rubbish, the problem is that keyword rather than the searches. Broader matching brings in more loosely related terms than tighter matching does, and if a keyword is bringing in far more noise than work, tightening it is the fix.",
          "And when a search term in the list is genuinely good, add it as its own keyword. The report is as useful for finding what works as for blocking what does not, and people only ever use it for the second.",
        ],
      },
      {
        heading: "How often to look",
        paragraphs: [
          "Often at the start, rarely later.",
          "A new campaign should have this checked every few days for the first fortnight, because that is when the money is leaking fastest and the negative list is still thin. After that, monthly is usually enough unless something changes.",
          "The one thing that resets this is any significant change: new keywords, a new campaign type, a budget increase. Each of those opens the door to a fresh set of search terms, and they deserve the same early attention as a launch.",
          "None of this is advanced. It is a report, read in order of cost, with the keyword column switched on. The reason it is worth writing about is that it is the single biggest difference between an account that wastes a third of its budget and one that does not.",
        ],
      },
    ],
  },
  {
    slug: "meta-instagram-ads-for-dog-groomers-and-pet-services",
    title: "Meta & Instagram Ads for Dog Groomers and Pet Services",
    description:
      "Pet businesses have the best content of any trade and the hardest sale. What to advertise when the product is trust and the diary is already the bottleneck.",
    publishedAt: "2026-10-19",
    keywords: [
      "Facebook ads pet business UK",
      "marketing for dog groomers",
      "how to get more grooming clients",
      "Instagram for dog groomers",
    ],
    sections: [
      {
        paragraphs: [
          "Pet businesses start with an advantage nobody else has. The content makes itself, it is genuinely charming, and people stop scrolling for it without being asked.",
          "Which is also the trap. A grooming page can rack up views for months without filling a single slot, because the people watching are enjoying the dogs rather than looking for a groomer.",
          "Attention is easy in this trade. Bookings are not, and they are a different job.",
        ],
      },
      {
        heading: "The sale is trust, not grooming",
        paragraphs: [
          "Somebody is handing over an animal they love to a stranger, leaving, and coming back hours later hoping it went well. They cannot ask the dog how it was.",
          "That is the actual decision, and it explains why price barely moves it. The questions underneath are:",
        ],
        bullets: [
          "Will my dog be frightened",
          "What happens if it will not stay still, or snaps",
          "Will somebody be with it the whole time, or is it in a crate for four hours",
          "Do you know what you are doing with this breed",
          "What if it has a bad hip, or is fifteen, or has had a bad experience before",
        ],
      },
      {
        paragraphs: [
          "An advert that answers one of those directly will out-perform a lovely before-and-after that answers none of them.",
        ],
      },
      {
        heading: "Breed is the targeting",
        paragraphs: [
          "This is the most useful specific thing in this trade. Owners do not search for a groomer in the abstract, they search as the owner of a particular kind of dog, and the problems are completely different.",
          "A doodle owner has one problem and it is matting. They have usually been told off by a previous groomer, or had a dog shaved down when they wanted it kept long, and they are braced for it happening again. An advert about coat maintenance between appointments, written plainly and without scolding, speaks directly to a large and anxious market.",
          "A spaniel owner is thinking about ears and feathering. A double-coated breed owner has been told never to clip and wants to know what you will actually do. A puppy owner is nervous about the first groom full stop.",
          "Write for one of those at a time. A general advert about dog grooming is competing with every other general advert, while a specific one arrives like it was meant for them.",
        ],
      },
      {
        heading: "If you are already full",
        paragraphs: [
          "Most working groomers are, which makes the usual pitch about more enquiries fairly useless.",
          "What advertising is for when the diary is full is the same as it is for driving instructors. Filling the gaps a cancellation leaves. Choosing clients you want rather than taking whatever rings. Raising your prices with a waiting list behind you rather than hoping. And keeping the name in front of people for the quieter stretch, because it always comes.",
          "The waiting list itself is worth saying out loud rather than hiding. Currently booking four weeks ahead is not an apology, it is the only proof in this trade that cannot be faked.",
        ],
      },
      {
        heading: "The no-show problem advertising cannot fix",
        paragraphs: [
          "Worth saying plainly, because groomers lose more money to this than to any shortage of enquiries.",
          "A missed appointment is an empty chair you cannot refill at two hours' notice, and the slot is gone. Advertising into that is pouring more people into a bucket with a hole in it.",
          "The fixes are unglamorous and they are not marketing. A deposit at booking. A reminder a few days before and again the night before. A clear, written cancellation policy that you actually apply. A waiting list you can message when a slot opens.",
          "Get that right before spending on reach, or the advertising just buys you more people to be let down by.",
        ],
      },
      {
        heading: "What to show",
        paragraphs: ["The material is already on your phone."],
        bullets: [
          "Before and after, obviously, and it works",
          "The handling. A nervous dog being talked to gently does more for a worried owner than any finished groom",
          "Your setup. Clean table, good lighting, where the dogs wait, whether they are crated and for how long",
          "You, explaining something. Why a matted coat has to come off, what a puppy's first visit involves, how often a breed needs doing",
          "Your qualifications and insurance, stated plainly rather than assumed",
          "The old and the awkward dogs, because the owners of those dogs are the ones struggling to find anyone",
        ],
      },
      {
        heading: "One thing to be careful about",
        paragraphs: [
          "Keep off anything that reads as a health or veterinary claim. Treating a skin condition, curing itching, diagnosing anything.",
          "Groomers often spot problems first and that is genuinely valuable, but there is a real line between noticing something and saying you can treat it. Say you will tell the owner if you see something that looks like it needs a vet. That is useful, true, and reassuring, and it stays well clear of claims you are not qualified to make.",
          "The same goes for any product you sell alongside the grooming. Describing what it is for is fine, promising what it cures is not.",
        ],
      },
    ],
  },
  {
    slug: "service-area-businesses-should-you-hide-your-address",
    title: "Service Area Businesses: Should You Hide Your Address?",
    description:
      "If customers never come to you, Google's answer is yes, take it off. Here is what that changes, and the service area rules most tradespeople get wrong.",
    publishedAt: "2026-10-18",
    keywords: [
      "service area business Google",
      "hide address Google Business Profile",
      "Google Business Profile no storefront",
      "service area business vs storefront",
    ],
    sections: [
      {
        paragraphs: [
          "Nearly every tradesperson works from home, and nearly every one of them worries that taking the home address off their Google listing will make them disappear.",
          "So the address stays up, the listing shows a residential street, and strangers now know where the van is parked overnight.",
          "Google's own guidance on this is short and not remotely ambiguous.",
        ],
      },
      {
        heading: "The rule, in their words",
        paragraphs: [
          "If you don't serve customers at your business address, remove your address from your Business Profile.",
          "A service area business is defined as one that visits or delivers to customers directly but doesn't serve customers at their business address. That is a builder, a plumber, a mobile valeter, a dog groomer who comes to the house, a driving instructor.",
          "It is not a judgement call or an optimisation choice. If nobody knocks on your door for the service, the address comes off and you list the areas you cover instead.",
        ],
      },
      {
        heading: "You cannot set a radius",
        paragraphs: [
          "This is the one that catches most people, because a radius is how every trade describes their own patch. Twenty miles of the yard, anything within the M25, half an hour's drive.",
          "Google is explicit that you can't set your service area as a radius distance around your business. You list actual places: cities, towns, postal codes.",
          "You can add up to twenty of them, and the guidance is to keep the whole area within about two hours' driving time from your base, and to make the areas as specific and accurate as you can.",
          "Which means the list is a real decision rather than a formality. Twenty vague entries covering half a county is worse than eight accurate ones covering where you genuinely go.",
        ],
      },
      {
        heading: "One profile, not one per town",
        paragraphs: [
          "The other persistent idea is that if you cover eight towns you should have eight listings, one per town, each with a local-sounding address.",
          "Google's position is that a service area business can have only one profile for the whole area it serves. One business, one listing, however many places you drive to.",
          "Extra listings built on virtual offices or a friend's address are among the quickest ways to lose the profile you actually rely on. It is the same instinct behind stuffing keywords into a business name, and it fails the same way: it works for a while, then a competitor reports it.",
        ],
      },
      {
        heading: "The hybrid test is signage",
        paragraphs: [
          "Some businesses genuinely are both. A tile shop with a showroom that also fits bathrooms. A groomer with a salon who also does home visits. Those can keep the address and set service areas too.",
          "The test Google applies is simple and physical: if there is no permanent on-site signage, the business isn't eligible as a storefront and should be listed as a service area business.",
          "So a converted garage with no sign is not a storefront, whatever you would like it to be. A unit with your name above the door is.",
          "Worth knowing too that some trades have no choice. Businesses selling alcohol, cannabis or weapons need to have a storefront, so the service area route is not available to them at all.",
        ],
      },
      {
        heading: "What hiding it actually costs you",
        paragraphs: [
          "Here is the honest part, because the fear is not completely unfounded.",
          "Removing the address does not remove your location from the equation. Google still knows where you are based, and how near you are to the person searching remains a large factor in local results. Listing twenty service areas does not make you appear in twenty towns, any more than writing twenty location pages does.",
          "So you will show up more strongly near your base and more weakly at the edges of your patch, and that is simply how it works. The thing to understand is that keeping the address up does not fix this. The address being visible or hidden is not what is driving it.",
          "What you get in exchange is a compliant listing, your home address off the internet, and no risk of the whole profile being pulled over something that was never helping.",
        ],
      },
      {
        heading: "What to do this week",
        paragraphs: ["Four things, and none of them takes long."],
        bullets: [
          "If customers never visit you, take the address off and set your service areas instead",
          "Replace any radius thinking with a real list of towns and postcodes you actually travel to",
          "Delete any extra listings you created for other towns, rather than leaving them running",
          "Check the areas still match where you work now, because most people set them once years ago and have since stopped going that far",
        ],
      },
      {
        paragraphs: [
          "The last one is worth a diary note. Service areas drift. People take on a bigger patch, or quietly stop crossing the city, and the listing goes on advertising a version of the business that stopped being true two years ago.",
        ],
      },
    ],
  },
  {
    slug: "meta-instagram-ads-for-wedding-and-event-businesses",
    title: "Meta & Instagram Ads for Wedding and Event Businesses",
    description:
      "You are advertising to people who will pay you in eighteen months. That changes what you measure, when you spend, and what your follow-up has to survive.",
    publishedAt: "2026-10-17",
    keywords: [
      "Facebook ads for wedding venues UK",
      "Instagram ads event planners",
      "marketing for wedding suppliers",
      "how to get wedding bookings",
    ],
    sections: [
      {
        paragraphs: [
          "Weddings break most of the normal rules of local advertising, and the reason is time.",
          "Somebody enquires in February about a date eighteen months away. They will not decide this week. They are comparing you against six others, half of whom they found the same day, and the money does not arrive for over a year.",
          "Almost everything that makes advertising measurable falls apart over that distance, which is why so many wedding suppliers conclude it does not work.",
        ],
      },
      {
        heading: "Your booking season is not your wedding season",
        paragraphs: [
          "The most common mistake is spending in the summer, because that is when you are busy and weddings are on your mind.",
          "By then the couples getting married that year booked you long ago. The people worth reaching in August are the ones getting married the summer after next.",
          "Proposals cluster around Christmas and New Year, and the newly engaged start looking almost immediately. The weeks after the festive period are when a large share of the year's enquiries get made, which means the budget should be heaviest at exactly the point your diary looks quiet.",
          "Spending while you are run off your feet in July and going quiet in January is backwards, and it is what most of the industry does.",
        ],
      },
      {
        heading: "What you measure has to change",
        paragraphs: [
          "If your reporting only counts bookings, an advert that generated forty enquiries this month looks like it failed, because none of them have paid yet. Some of them will pay next year.",
          "So the honest measure for this trade is cost per enquiry now, and cost per booking tracked separately over a much longer window. You need both, and you need to resist judging the first by the second too early.",
          "This is also why the tracking has to be right from the start. If an enquiry arrives in February and books in November, nothing will connect the two unless you set it up deliberately. Most wedding suppliers genuinely do not know which adverts produced their bookings, because by the time the money arrived the trail was cold.",
        ],
      },
      {
        heading: "The follow-up is the whole business",
        paragraphs: [
          "A couple enquires with eight suppliers in one evening. Most will hear back from four, and two of those will be a price list with no name on it.",
          "What happens over the following eighteen months decides this, not the advert. Which means the thing worth building before you spend anything is the system that keeps the conversation alive.",
        ],
        bullets: [
          "A reply the same day, ideally within the hour, because the comparison is happening right now",
          "A diary note for every enquiry that did not book, with the date they are planning for",
          "Something to send them months later that is not a chase. An availability update, a gallery from a wedding like theirs, a genuine deadline",
          "A record of what they told you. Remembering their date and their venue a year later is the most impressive thing you can do, and it is a database field, not a talent",
        ],
      },
      {
        paragraphs: [
          "Suppliers lose most of their money in the gap between enquiry and decision, not in the advertising.",
        ],
      },
      {
        heading: "Say what you cost",
        paragraphs: [
          "The industry is unusually coy about price and it costs everyone time.",
          "A couple with a six thousand pound budget who cannot find out whether you start at two thousand or twelve will enquire anyway, because they have to. Then you spend an hour writing a quote for somebody who was never going to afford it, and they feel awkward and stop replying.",
          "A starting price, or a typical range, filters that out before it starts. You will get fewer enquiries and more of them will be real. For a business where every enquiry costs you an hour of correspondence, that trade is overwhelmingly worth it.",
        ],
      },
      {
        heading: "What to show, and the permission part",
        paragraphs: [
          "Real weddings, obviously. The thing that sells here is a couple seeing themselves in what you have already done, which is why styled shoots convert less well than a real Saturday with real people enjoying it.",
          "But this is the trade with the most serious consent question in it, and it gets skated over constantly.",
          "Wedding photographs contain identifiable people who are not your customer. Guests, children, the other half of the couple. Get written permission from the couple before using their photographs in advertising, be clear that advertising is what you mean rather than a post on your own feed, and honour it if somebody later asks you to take an image down.",
          "Your contract is the place to handle this, with a clear opt-in rather than a line buried in the terms. Couples who are happy usually say yes. Assuming they would have is where the trouble starts.",
        ],
      },
      {
        heading: "Venues and suppliers are not the same business",
        paragraphs: [
          "Worth separating, because the advertising looks different.",
          "A venue sells dates, and a date is finite. That gives you something no other supplier has: a real, honest scarcity. Naming the dates actually left for next year is the strongest advert a venue can run, and it requires no persuasion technique at all because it is simply true.",
          "A supplier sells themselves, and is usually one of several the couple will book. The job is being memorable and easy rather than scarce, and the best route in is often the venues and the other suppliers rather than the couple directly. A photographer recommended by the venue has skipped the whole comparison.",
          "Which is a reminder that the advertising is not the only channel here, and for some suppliers it is not even the main one. It is what you do while the relationships build.",
        ],
      },
    ],
  },
  {
    slug: "how-many-ad-creatives-do-you-need-each-month",
    title: "How Many Ad Creatives Do You Actually Need Each Month?",
    description:
      "The honest answer depends on your budget, not on a number from a blog post. Here is the arithmetic that tells you how many ads you can genuinely test.",
    publishedAt: "2026-10-16",
    keywords: [
      "how many Facebook ads to run at once",
      "creative refresh cadence",
      "how many ad creatives do I need",
      "testing Facebook ad creative small budget",
    ],
    sections: [
      {
        paragraphs: [
          "Everybody asks this and everybody gets given a number. Three a week. Five a month. Fifteen, if whoever is answering sells creative production.",
          "None of those answers can be right, because the question has a missing variable. How many creatives you need depends almost entirely on how much you are spending, and the arithmetic takes about ten seconds.",
        ],
      },
      {
        heading: "The sum nobody does",
        paragraphs: [
          "Take your monthly ad budget and divide it by the number of adverts you are running. That is roughly what each one gets.",
          "On £500 a month with five adverts live, each gets about £100 over a month, which is three pounds a day. Three pounds a day does not buy enough clicks and enquiries to tell you anything. At the end of the month one of them will have two enquiries and another will have none, and you will not know whether that is a better advert or a coin landing heads twice.",
          "The same £500 behind two adverts gives each £250. Still not lavish, but now the difference between them might mean something.",
          "So the real constraint is not how many creatives you can make. It is how many you can afford to give enough spend to produce a readable answer. Running more than that does not test faster, it just makes the results noisier.",
        ],
      },
      {
        heading: "What actually counts as a different creative",
        paragraphs: [
          "This is where most testing goes wrong, and it is why people conclude testing does not work.",
          "Changing the headline font, swapping the button colour, moving the logo. These are not tests. They are near-identical adverts, and the difference between them is smaller than the random variation in who happens to see them.",
          "A real test changes the argument.",
        ],
        bullets: [
          "A finished job versus a person talking to camera",
          "Leading on price versus leading on speed versus leading on not making a mess",
          "A before-and-after versus a customer saying why they called you",
          "A specific service versus a general one",
          "A problem the customer recognises versus an offer",
        ],
      },
      {
        paragraphs: [
          "Two adverts making genuinely different arguments will separate on a small budget. Five near-identical ones will not separate on any budget, because there is nothing there to find.",
        ],
      },
      {
        heading: "So, a number",
        paragraphs: [
          "With that said, here is a working rule rather than a law. For a local business on a few hundred pounds a month, two or three genuinely different concepts live at once, and one or two new ones introduced a month, is a sensible rhythm.",
          "Spending more buys the room to run more at once. Spending less means fewer, not the same number spread thinner.",
          "And if you are at the very bottom of the range, the honest answer is that you are not really in a position to test at all. Put everything behind the one advert you believe in most, get it working, and start testing when there is budget to learn from.",
        ],
      },
      {
        heading: "Making them without a studio",
        paragraphs: [
          "The reason people run near-identical adverts is that making genuinely different ones sounds like work. It is less than it sounds if you batch it.",
          "One afternoon on site with a phone produces more than a month of posting. The finished job from three angles, thirty seconds of you explaining what was involved, a clip of the work happening, the van and the kit, the customer saying one sentence if they are willing.",
          "That is five or six distinct starting points from one visit, and they are different in the way that matters, because they make different arguments rather than restyling the same one.",
          "Film it as you go rather than setting aside a day for it. The day never happens.",
        ],
      },
      {
        heading: "When to replace one",
        paragraphs: [
          "Refresh on evidence, not on a calendar. Swapping out an advert because it has been four weeks is how people kill the one thing that was working.",
          "What you are looking for is a clear, sustained rise in what each enquiry is costing you, over enough days that it is not just a quiet week. Not one bad Tuesday. Not a single day's figures.",
          "And be careful about the diagnosis. Cost per enquiry rising is sometimes the advert tiring, and sometimes it is a seasonal shift, a competitor arriving, or something broken on the page it sends people to. Replacing the creative does not fix any of those, and you will have thrown away a good advert for nothing.",
        ],
      },
      {
        heading: "Leave the one that works alone",
        paragraphs: [
          "The last thing, and the one people find hardest.",
          "When an advert is working, the urge is to improve it. Make a nicer version. Tidy the copy. Recut the video with better music. Then the new version does not perform as well as the one you replaced, and the original is gone or has lost its history.",
          "If you want to try a better version, run it alongside rather than instead of. Most businesses do not have a creative problem, they have a problem leaving things alone long enough to find out whether they worked.",
        ],
      },
    ],
  },
  {
    slug: "choosing-the-right-primary-category-google-business-profile",
    title: "Choosing the Right Primary Category on Google Business Profile",
    description:
      "It is the fastest fix in local search and most businesses pick it once at signup and never look again. Google's own test for getting it right is one sentence.",
    publishedAt: "2026-10-15",
    keywords: [
      "Google Business Profile primary category",
      "which category should I choose Google",
      "GBP category list",
      "local SEO categories",
    ],
    sections: [
      {
        paragraphs: [
          "You set it in about four seconds when you first claimed the listing, picked whatever was closest in the dropdown, and have not looked at it since.",
          "For a lot of local businesses that one field is doing more to decide whether they appear in the map results than anything else on the profile, and it takes under a minute to change.",
        ],
      },
      {
        heading: "Google's test is one sentence",
        paragraphs: [
          'Their guidelines put it better than any SEO blog manages. Choose categories that complete the sentence "this business IS a", rather than "this business HAS a".',
          "That one distinction clears up most of the confusion. A garden centre with a coffee shop in it IS a garden centre, it HAS a cafe. A builder who also fits kitchens IS a builder. A gym with a sauna IS a gym.",
          "Google says the point is to describe the business holistically, not to list every service, product or amenity you offer. The temptation is always the opposite, because every service feels like a chance to be found for something. The services list exists for that. Categories are for what you are.",
        ],
      },
      {
        heading: "Specific beats broad",
        paragraphs: [
          "The guidance is to focus primarily on the most specific categories for your business, and this is where people reach for the safe general option instead.",
          'If "roofing contractor" exists, that beats "contractor". If there is a category for your exact trade, take it rather than the parent.',
          "The reason it costs you nothing is that Google adds the broader categories automatically. Picking the specific one gets you the general one as well, so you can skip anything that is redundant with something more specific you already chose. Choosing broad to be safe just throws away the precision and gains you nothing.",
        ],
      },
      {
        heading: "Then use as few as you can",
        paragraphs: [
          "This is the instruction that goes against everyone's instinct. Google asks you to use as few categories as possible to describe your overall core business.",
          "Not as many as the limit allows. As few as describe what you actually are.",
          "A profile with nine categories is telling Google it is nine things, which usually means it ranks convincingly as none of them. Your primary plus two or three genuinely accurate others is almost always a stronger profile than one with the list filled to the top.",
          "And one more line from the same guidance that catches people: do not use categories solely as keywords, or to describe attributes of your business. A category is not a place to put a search term you want to rank for, which is the same mistake as putting one in your business name.",
        ],
      },
      {
        heading: "Finding out what actually works in your area",
        paragraphs: [
          "You do not have to guess. The businesses already ranking where you want to rank have made this decision, and their primary category is visible on their profile.",
          "Search the term you want to show up for, look at the three businesses in the map pack, and look at the category printed on each listing. If all three say the same thing and you say something else, that is your answer and it took two minutes to find.",
          "Worth doing for each of the main things you do, because the answer is sometimes different from what you would have picked. Trades in particular often find the obvious category is not the one that ranks.",
        ],
      },
      {
        heading: "Changing it",
        paragraphs: [
          "Change one thing at a time and leave it alone afterwards.",
          "The usual mistake is to rewrite the primary category, add four secondaries, rewrite the description and change the service area all in one sitting, then have no idea which change caused what. A profile that suddenly changes in several ways at once also invites a closer look, and rapid repeated edits are a known trigger for a profile being flagged.",
          "So pick the one category that is most obviously wrong, change it, and give it a few weeks before touching anything else. Note the date somewhere, because you will not remember when you changed it and that is the only way to tell whether it worked.",
        ],
      },
      {
        heading: "Two things that are not category problems",
        paragraphs: [
          "Before you spend a morning on this, worth knowing what categories cannot fix.",
          "They will not get you ranking in a town you have no presence in. Proximity to the searcher is a large part of how local results work, and no category choice overrides geography.",
          "And they will not rescue a profile with four reviews and half the fields empty. The category decides which races you are entered in. What decides whether you place is everything else: the reviews, the photos, the completed services list, the hours being right, and whether the business genuinely looks active.",
          "Get the category right because it is the cheapest thing on the list, then go and do the slower work.",
        ],
      },
    ],
  },
  {
    slug: "meta-instagram-ads-for-landscapers-and-garden-services",
    title: "Meta & Instagram Ads for Landscapers and Garden Services",
    description:
      "Nobody is thinking about their garden in January, and everybody is in April. How to advertise a seasonal business, and why the real money is in the contracts.",
    publishedAt: "2026-10-14",
    keywords: [
      "Facebook ads landscaping UK",
      "marketing for gardeners",
      "how to get landscaping clients",
      "garden maintenance contracts advertising",
    ],
    sections: [
      {
        paragraphs: [
          "Landscaping has a problem most trades don't. The work does not arrive evenly, it arrives in a wave, and the wave is the same week for everybody in your area.",
          "The first warm weekend comes, the whole country looks at its garden at once, and every landscaper within thirty miles is suddenly quoting. Then October arrives and the phone stops.",
          "Which means the advertising question for this trade is not really how to get enquiries. It is when, and for what.",
        ],
      },
      {
        heading: "Advertise before the season, not during it",
        paragraphs: [
          "The instinct is to spend when demand is high, because that is when people are looking. The problem is that everybody else has the same instinct, so you are bidding against every competitor at once for attention that was going to be plentiful anyway.",
          "The weeks before the rush are cheaper and emptier, and the person who books in February has already decided by the time the warm weekend arrives. By April you are not competing for their attention, you are on their calendar.",
          "The practical version: start advertising while it still feels too early, take bookings for work that happens later, and treat the spring rush as the thing you have already captured rather than the thing you are chasing.",
        ],
      },
      {
        heading: "The quiet months are not dead, they are different",
        paragraphs: [
          "Winter kills the mow-and-go work. It does not kill everything, and the jobs that survive are often the bigger ones.",
        ],
        bullets: [
          "Hard landscaping. Patios, paths, walls, drainage, decking. None of it needs the grass to be growing",
          "Tree work and heavy pruning, much of which is better done in the dormant season anyway",
          "Clearances and overgrown gardens, which people tackle when the leaves are off and they can see the state of it",
          "Design and planning for work starting in spring, which is a sale you can make in January",
          "Fencing, usually right after the first storm takes a panel out",
        ],
      },
      {
        paragraphs: [
          'So the advert changes with the calendar rather than stopping. Running the same "garden maintenance" creative in December is why people conclude advertising does not work in winter.',
        ],
      },
      {
        heading: "One-off jobs are a treadmill. Contracts are a business.",
        paragraphs: [
          "This is the one worth thinking hardest about, because it changes what the advertising is for.",
          "A one-off patio is good money once. A fortnightly maintenance round is money every fortnight, through the season, year after year, with no selling attached. One of those is a job and the other is an asset, and the advertising that produces them is not the same advertising.",
          "A landscaper with a full maintenance round has a predictable income and can be choosy about the big jobs. One living entirely on one-offs starts every January at zero and takes whatever comes.",
          "If you are spending money on advertising, it is worth deciding deliberately which of the two you are buying. Both is fine, but drifting into whichever enquiry arrives is how people end up busy and broke.",
        ],
      },
      {
        heading: "What to show",
        paragraphs: [
          "This trade is unusually lucky on creative, because the work is visual and the change is dramatic.",
        ],
        bullets: [
          "Before and after, which is the strongest thing you own. An overgrown mess becoming a finished garden sells with no copy at all, and Meta allows it for landscaping",
          "Time-lapse of a day's work, filmed on a phone propped against a wheelbarrow",
          "The kit. A proper mini digger and a tipper say something a laminated van sticker cannot",
          "The crew working, tidily, with sheets down and the path swept",
          "The job finished and cleared up, because the fear is being left with a mess",
          "Plants you actually like, in flower, in gardens you built",
        ],
      },
      {
        paragraphs: [
          "The last one matters more than it sounds. People hire a landscaper partly on taste, and a feed showing gardens you have genuinely made attracts the clients who want gardens like that. It filters as much as it sells.",
        ],
      },
      {
        heading: "Say what you cost, roughly",
        paragraphs: [
          "Quoting is where this trade loses most of its time. A landscaper can spend a Saturday driving to five gardens, measuring up, writing quotes, and win one.",
          "An advert that gives a sense of scale cuts most of that out before it starts. Not a fixed price, which is impossible when every garden is different, but a floor. Something like typical patios starting from a figure, or a minimum visit charge, or that you do not take maintenance rounds under a certain size.",
          "You will get fewer enquiries. The ones you get will be from people who have already accepted roughly what this costs, which is the only kind worth driving to.",
        ],
      },
      {
        heading: "The weather problem nobody mentions",
        paragraphs: [
          "One practical thing. A week of rain can leave you with a full diary you cannot work and a quiet week you did not plan for.",
          "That is a good argument for keeping a warm list rather than relying on fresh advertising. People who enquired and did not book, past customers due another job, anyone who asked about maintenance in the spring. A message to that list fills a wet-week gap faster and cheaper than switching a campaign on and waiting for it to learn.",
          "Which is the same lesson as everywhere else in this trade. The advertising brings people in once. What you do with the ones who did not book the first time is where the money actually is.",
        ],
      },
    ],
  },
  {
    slug: "review-gating-the-shortcut-that-gets-your-listing-suspended",
    title: "Review Gating: The Shortcut That Gets Your Listing Suspended",
    description:
      "Sending unhappy customers to a private form instead of Google breaks Google's rules and, since April 2025, UK law. What you can and can't do when asking.",
    publishedAt: "2026-10-13",
    keywords: [
      "review gating Google policy",
      "asking only happy customers for reviews",
      "fake reviews law UK",
      "how to ask for Google reviews legally",
    ],
    sections: [
      {
        paragraphs: [
          "Somebody sells you a review system. It texts every customer after the job and asks how it went. Happy ones get a link straight to your Google listing. Unhappy ones get a private feedback form that goes to your inbox instead.",
          "It sounds sensible. Catch the complaint, fix it quietly, only the good ones end up public. Plenty of software is sold on exactly this, and plenty of businesses are running it without knowing it's a problem.",
          "It is called review gating, and it breaks Google's rules and UK law at the same time.",
        ],
      },
      {
        heading: "Google's position, in their words",
        paragraphs: [
          "Their contribution policies are specific about this. Merchants may not discourage or prohibit negative reviews, and may not selectively solicit positive reviews from customers.",
          "That second phrase is the whole thing. A system that routes people down two different paths based on how they rated you is selective solicitation by design. It isn't a grey area that depends how you word the text message.",
          "A few others on the same list that catch people out:",
        ],
        bullets: [
          "Offering incentives, meaning payment, discounts, free goods or services, in exchange for reviews, revisions, or the removal of a negative one",
          "Asking staff to hit a quota of reviews",
          "Pressuring customers to leave a rating while they're still on the premises",
        ],
      },
      {
        paragraphs: [
          "The consequence is that the reviews get removed, and a pattern of it puts the profile itself at risk. Losing reviews you did earn, because of how you asked for them, is a bad trade.",
        ],
      },
      {
        heading: "Since April 2025 it is also illegal",
        paragraphs: [
          "This is the part most businesses have not caught up with. The Digital Markets, Competition and Consumers Act 2024 brought in consumer rules that have been in force since 6 April 2025, and several review practices are now banned outright, meaning automatically unfair with no argument about context.",
          "The banned list includes posting fake reviews, commissioning somebody else to write them, publishing incentivised reviews without disclosing the incentive, presenting misleading star ratings, and concealing negative reviews.",
          "Concealing negative reviews is what gating is. The quiet private feedback form was the point of the exercise.",
          'The CMA can now enforce consumer law directly rather than going to court first, with fines reaching up to 10% of global turnover. That ceiling is aimed at large companies, and a sole trader is not the target of the enforcement programme. But the rule applies to you the same way it applies to everyone, and "the software did it" is not a defence when you bought the software.',
        ],
      },
      {
        heading: "The incentive trap",
        paragraphs: [
          "The other common one is a discount for leaving a review. Ten percent off your next service, a free coffee, entry into a prize draw.",
          "Google prohibits it. UK law bans undisclosed incentivised reviews specifically, which means if an incentive exists it has to be disclosed in the review itself, and in practice almost nobody does that, so the review ends up non-compliant either way.",
          "There's also a quieter problem. A review bought with a discount is worth less than a review somebody wrote because the job went well, because the person reading it can usually tell. Enthusiasm doesn't read the same as obligation.",
        ],
      },
      {
        heading: "What you are actually allowed to do",
        paragraphs: [
          "Quite a lot, which is the frustrating bit, because the compliant version works better anyway.",
        ],
        bullets: [
          "Ask every customer, not a filtered subset. Google explicitly permits soliciting content that represents a genuine experience",
          "Ask at the right moment, which is when the job is finished and they're pleased, not a fortnight later",
          "Make it easy. One link straight to the review box, not instructions involving searching for you",
          "Ask in person and follow up with the link, which works better than either alone",
          "Ask again, once, if they said they would and forgot",
          "Reply to every review you get, good and bad",
        ],
      },
      {
        paragraphs: [
          "You can also absolutely ask for private feedback. What you cannot do is use the answer to decide who gets shown the public link. Send everyone the review link and offer a way to raise a problem directly, in the same message, to everybody. That is a feedback route, not a filter.",
        ],
      },
      {
        heading: "What to do with a bad review instead",
        paragraphs: [
          "Gating exists because business owners are frightened of one-star reviews, and that fear is worse than the reality.",
          "A profile with nothing but five stars reads as suspicious to anybody who has shopped online in the last decade. A handful of fours and the occasional three, with a measured reply underneath, reads as a real business.",
          "The reply is the part that does the work, and it isn't written for the person complaining. It's written for the next customer, who is reading the argument to see how you behave when something goes wrong. A calm, specific, non-defensive reply to a bad review sells better than the five stars above it.",
          "Which is the honest summary: the thing gating was built to prevent is an asset, handled properly. And the system that does it legally is the same system, minus the branch in the middle.",
        ],
      },
    ],
  },
  {
    slug: "location-pages-that-arent-just-the-town-name-swapped",
    title: "Writing Location Pages That Aren't Just the Town Name Swapped",
    description:
      "Twenty pages with the town name changed is a doorway page by Google's own definition. What actually belongs on a location page, and how many you need.",
    publishedAt: "2026-10-12",
    keywords: [
      "location pages SEO",
      "service area pages thin content",
      "doorway pages Google",
      "local landing pages for service businesses",
    ],
    sections: [
      {
        paragraphs: [
          "Somebody tells you that to rank in the towns you cover, you need a page for each one. That part is true.",
          "So you write one page, duplicate it twenty times, and change the town name in the heading, the first paragraph and the title tag. Twenty pages in an afternoon. Then nothing happens, or something worse does.",
        ],
      },
      {
        heading: "Google has a name for this, and it isn't flattering",
        paragraphs: [
          "Their spam policies define doorway abuse as pages created to rank for specific, similar search queries, which lead users to intermediate pages that aren't as useful as the final destination.",
          "One of the examples given is creating multiple domains or pages aimed at specific regions or cities that all funnel users to one page. That is the template approach described exactly. It isn't a grey area or a risk somebody invented to sell you something, it is written down as an example of the thing not to do.",
          "There's a second policy worth knowing if you had the pages generated rather than written. Scaled content abuse covers many pages generated for the primary purpose of manipulating search rankings, and it names using generative AI or similar tools to produce many pages that add nothing for users. A folder of near-identical town pages spun out in one go sits squarely in both.",
        ],
      },
      {
        heading: "Why it stops working anyway",
        paragraphs: [
          "Leave the policy aside for a second, because there's a simpler problem.",
          "Twenty pages that say the same thing compete with each other. Google has to pick one to show for your business, and you have given it twenty equally weak candidates instead of one strong one. You have split whatever authority the site had across pages that each say nothing.",
          "And the person who lands on it can tell. They searched for a builder in their town, arrived at a page that mentions their town four times and says nothing about it, and left. That bounce is information too.",
        ],
      },
      {
        heading: "What actually belongs on one",
        paragraphs: [
          "The test is whether somebody who lives there would believe you had worked there. Which means the page has to contain things only true of that place.",
        ],
        bullets: [
          "Jobs you've actually done there, with photos and the street or area named where the customer is happy for it to be",
          "Reviews from customers in that town, quoted properly",
          "What the housing stock is actually like. Victorian terraces with no rear access, 1930s semis, a new estate where everyone wants the same extension. A builder knows this and nobody else writing the page does",
          "Local constraints that affect the job: conservation areas, a council with a reputation for slow planning, parking restrictions that change how you quote",
          "How long it takes you to get there, and whether there's a call-out difference",
          "The neighbourhoods and postcodes within that town, because that's how people describe where they live",
        ],
      },
      {
        paragraphs: [
          "None of that can be templated, which is the point. The pages that work are the ones that couldn't have been written by somebody who'd never been.",
        ],
      },
      {
        heading: "How many you actually need",
        paragraphs: [
          "Fewer than you think, and far fewer than an agency selling location pages by the dozen will tell you.",
          "Start with the places you genuinely want more work in and could write three hundred honest words about today. For most trades that's three to six towns, not twenty. A handful of real pages will out-rank twenty hollow ones, and they'll convert the visitor when they arrive, which the hollow ones never do.",
          "Add one when you've done enough work somewhere to have something to say. That's a slower schedule and it's the one that compounds.",
        ],
      },
      {
        heading: "The service-area problem",
        paragraphs: [
          "There's an honest tension here for anyone who covers a wide area. You might genuinely work across thirty towns and want to be found in all of them, and you can't write thirty substantial pages.",
          "The way through is to stop treating every place as a page. Write proper pages for the places that matter most, and cover the rest in one honest coverage page that lists the full area, with a map, travel times and a line about where you'll go. That page is useful, it's true, and it isn't pretending to be thirty things.",
          "You'll rank less well in a town you've written forty words about than one you've written four hundred about. That's the correct outcome, and the fix is doing work there rather than publishing another page.",
        ],
      },
      {
        heading: "If you already have twenty of them",
        paragraphs: [
          "Don't panic and don't delete the lot in an afternoon.",
          "Work out which towns actually bring you enquiries. Build those pages out properly with real jobs, real reviews and real local detail. For the rest, either merge them into one coverage page and redirect, or leave them while you improve them one at a time.",
          "What you shouldn't do is add more. If the twenty aren't working, twenty-five won't be the answer, and the direction of travel on Google's side has been consistently against this for years.",
        ],
      },
    ],
  },
  {
    slug: "meta-instagram-ads-for-driving-instructors",
    title: "Meta & Instagram Ads for Driving Instructors and Driving Schools",
    description:
      "Most instructors don't need more enquiries, they need better ones. How to advertise when you are already booked and the waiting list is the real problem.",
    publishedAt: "2026-10-10",
    keywords: [
      "Facebook ads driving school UK",
      "marketing for driving instructors",
      "how to get more pupils driving instructor",
      "driving school advertising",
    ],
    sections: [
      {
        paragraphs: [
          "Driving instruction is an odd one to advertise, because most instructors we speak to are not short of enquiries. They are short of hours.",
          "That makes the usual pitch useless. Telling somebody with a six-week waiting list that you will bring them more leads is not an offer, it is a nuisance.",
        ],
      },
      {
        heading: "So why advertise at all",
        paragraphs: [
          "Four reasons, and none of them is volume for its own sake.",
        ],
        bullets: [
          "Filling the gaps. A cancellation at two on a Tuesday is an hour you never get back. A warm list you can message is worth more than a cold advert",
          "Choosing better pupils. When more people want you than you have slots for, you can take the ones who turn up, pay on time and live on a sensible route",
          "Charging what you are worth. It is a lot easier to raise your hourly rate when the list is full than when you are hoping the phone rings",
          "Cover for the quiet stretch. Demand is not flat across the year, and a name people already recognise fills up faster when it dips",
        ],
      },
      {
        heading: "Nobody is choosing you on price",
        paragraphs: [
          "Worth being honest about what the decision actually turns on, because it is not your hourly rate and it is rarely your pass rate either.",
          "A seventeen-year-old is nervous and does not want to look stupid. Their parent is paying and wants to know this is a safe adult who will turn up. Both of them are choosing on whether you seem patient.",
          "So an advert built around pounds per hour is competing on the one thing people care least about, against every other instructor in town doing the same.",
        ],
      },
      {
        heading: "What to actually show",
        paragraphs: [
          "The material that works here is the material instructors already have and think is unremarkable.",
        ],
        bullets: [
          "Pass photos, with the pupil holding the certificate by your car. This is the single strongest thing you own, and you get a new one every week",
          "You, talking. Thirty seconds on what the first lesson involves settles more nerves than any amount of copy",
          "The car itself, clean, with the dual controls visible",
          "The areas and test centres you cover, named. People search for the test centre they are dreading",
          "Something genuinely useful: how to pass a parallel park, what the examiner actually marks, what happens on the day",
        ],
      },
      {
        paragraphs: [
          "One thing to get right before you post any of it. Get written permission to use a pupil's photo, and if they are under eighteen get it from a parent or guardian. Most will happily say yes on the day they pass. Asking afterwards, or not asking at all, is the kind of mistake that is easy to avoid and unpleasant to fix.",
        ],
      },
      {
        heading: "The waiting list is not an apology",
        paragraphs: [
          "Instructors tend to bury the wait, as if it were bad news. It is the opposite, and saying it plainly does three useful things at once.",
          "It filters out the people who wanted to start tomorrow and would have messaged you and vanished. It tells everyone else you are in demand, which is the only social proof in this trade that cannot be faked. And it sets the expectation honestly, so nobody books in feeling misled.",
          '"Currently booking from mid-January, three slots left" is a better advert than anything about competitive rates.',
        ],
      },
      {
        heading: "Where the enquiry lands matters more than usual here",
        paragraphs: [
          "This trade has a problem most do not. You are in a car with a learner for most of the working day, which means you genuinely cannot answer the phone, and the enquiries arrive while you are teaching.",
          "People ring three instructors. The first to answer usually gets the pupil, and if all three are mid-lesson it comes down to who replies first that evening, by which point two of them have forgotten.",
          "Which is why the thing worth fixing before the advertising is where the message lands. Enquiries from your advert, your Instagram, your website and your missed calls arriving in one place, with an automatic reply that says you are teaching and will come back tonight. That alone keeps pupils who would otherwise have booked with somebody who picked up.",
        ],
      },
      {
        heading: "Two things not to do",
        paragraphs: [
          "Do not invent a pass rate. The DVSA holds this data and parents do look it up. A number you made up is both a false claim and a trivially checkable one, which is the worst combination.",
          "Do not promise a test date. You do not control DVSA availability, waits vary enormously from one test centre to the next, and an advert implying you can jump the queue will produce angry pupils who were told something untrue.",
          "Neither is necessary. A full diary, real pass photos and a plain description of what the first lesson is like will out-convert any claim you would have to be careful about.",
        ],
      },
      {
        heading: "If you are a school rather than a sole instructor",
        paragraphs: [
          "The maths changes. You are advertising for two audiences at once and the second one is usually the bottleneck.",
          "Pupils, obviously. But also instructors, because a school with pupils and nobody to teach them has a recruitment problem wearing a marketing costume. Those are different adverts with different creative, and running them as one campaign serves neither.",
          "Worth working out which of the two is actually holding you back before spending anything, because the answer decides the whole campaign.",
        ],
      },
    ],
  },
  {
    slug: "advantage-plus-audience-what-happened-to-interest-targeting",
    title: "Advantage+ Audience: What Happened to Interest Targeting",
    description:
      "Meta turned most of your targeting into suggestions it is free to ignore. Here is which settings are still hard limits, and what that changes for a local business.",
    publishedAt: "2026-10-09",
    keywords: [
      "Advantage+ audience explained",
      "Meta detailed targeting removed",
      "Facebook interest targeting not working",
      "Meta audience controls vs suggestions",
    ],
    sections: [
      {
        paragraphs: [
          "You set the audience to women aged 30 to 45 interested in home improvement. A week later you look at the breakdown and half the spend went to men in their fifties.",
          "Nothing is broken. Meta did what it now does by default, which is treat most of what you typed as a hint rather than an instruction.",
        ],
      },
      {
        heading: "Controls and suggestions",
        paragraphs: [
          "Meta now splits the audience settings into two kinds, and the difference is the whole thing. Some are controls, which are hard limits your ads cannot go outside. The rest are suggestions, which are a starting point the system is free to move past when it thinks it will do better elsewhere.",
          "Controls, the ones Meta will honour:",
        ],
        bullets: [
          "Locations",
          "Minimum age",
          "Languages",
          "Custom audiences you exclude",
        ],
      },
      {
        paragraphs: ["Suggestions, the ones it treats as a hint:"],
        bullets: [
          "Age range",
          "Gender",
          "Detailed targeting, meaning interests, demographics and behaviours",
          "Custom audiences you include",
          "Lookalike audiences",
        ],
      },
      {
        paragraphs: [
          "So the delivery starts with roughly who you described, and then widens as the system finds people it expects to convert more cheaply. That is why you suggested women and men saw the advert. It is working as designed.",
        ],
      },
      {
        heading: "You can still pin things down",
        paragraphs: [
          "This is the part people miss. If precise reach genuinely matters more than cost per result, you can convert age, gender, detailed targeting or your included custom audiences into controls rather than suggestions, inside the same interface. The setting is there.",
          "The honest caveat is that pinning everything down usually costs you. Narrowing hard on a small local audience tends to push the cost per result up, because you have taken away most of the room the system had to find somebody cheaper. For a builder covering five postcodes that room was never very large to begin with.",
          "The exception worth defending is anything where showing the advert to the wrong person is a real problem rather than just inefficient.",
        ],
      },
      {
        heading: "The exclusion trap",
        paragraphs: [
          "Here is the one that actually costs people money, and it is easy to get wrong because both boxes look similar.",
          "If you are excluding a list, for example your existing customers, it has to go in the audience controls section. Putting a list in as a suggestion does not exclude anybody. Your exclusion becomes a hint, and a hint to avoid someone is not an instruction to avoid them.",
          "Worth going and checking on any campaign you set up before you understood the split, because an exclusion sitting in the wrong half has been quietly doing nothing.",
        ],
      },
      {
        heading: "If you are in a special ad category",
        paragraphs: [
          "Campaigns declared in a special ad category, which covers housing, employment, credit and financial products, and social and political issues, cannot use Advantage+ audience at all.",
          "That is not a loophole or an oversight. Those categories have restricted targeting precisely so that advertising cannot be aimed at or away from particular groups, and an automated system that widens the audience on its own does not fit that. If your business is in one of them, you are on the older targeting with its own restrictions, and the right thing to do is declare the category properly rather than look for a way around it.",
        ],
      },
      {
        heading: "What this means for a local business",
        paragraphs: [
          "Two practical consequences.",
          "First, location is still a hard limit, and for most local businesses that was always the targeting that mattered. A roofer does not really need to reach a particular age bracket. They need to reach people within half an hour of the van, and that part still works exactly as it did.",
          "Second, your creative is now doing the job your interest targeting used to do. If the advert shows a loft conversion, people who have been thinking about a loft conversion are the ones who stop scrolling, and the system learns from who responds. The picture and the first line are the filter now, not a checkbox.",
          "Which also means running five ad sets built on overlapping interests is worse than pointless. They compete against each other for the same people and split your budget across five learning phases instead of one. One ad set, a sensible radius, several pieces of creative tested against each other, and let the system do the part it is now going to do regardless.",
        ],
      },
      {
        heading: "What to go and check",
        paragraphs: ["Three things, and none of them take long."],
        bullets: [
          "Open any campaign with an exclusion list and confirm the list is in the controls section, not the suggestions section",
          "Check your location radius is what you think it is, since that is the setting with real teeth",
          "Stop reading the age and gender breakdown as a mistake, and start reading it as information about who actually responds",
        ],
      },
      {
        paragraphs: [
          "The last one is a genuine shift in habit. That breakdown used to tell you whether your targeting was set up right. Now it tells you who your creative appeals to, which is more useful once you stop being annoyed by it.",
        ],
      },
    ],
  },
  {
    slug: "keyword-stuffing-your-business-name-will-cost-you",
    title: "Keyword Stuffing Your Business Name Will Cost You",
    description:
      "Putting \"Builder Manchester\" in your Google listing name works, right up until it doesn't. Here is what Google's rules actually say and what happens when you break them.",
    publishedAt: "2026-10-08",
    keywords: [
      "Google Business Profile name rules",
      "adding keywords to business name Google",
      "Google Business Profile suspended name",
      "business name guidelines Google",
    ],
    sections: [
      {
        paragraphs: [
          'Somebody tells you that putting your trade and your town in your Google listing name helps you rank. You change "Mahee Builders" to "Mahee Builders | Extensions & Loft Conversions Manchester", and for a while the map rankings do move.',
          "That is the problem. It works often enough that people keep recommending it, and the bill arrives later.",
        ],
      },
      {
        heading: "What the rule actually says",
        paragraphs: [
          "Google's guidelines are short and not ambiguous: your name should reflect your business's real-world name, the one on your signage, your website and your paperwork.",
          "Then there's a list of what isn't allowed in it. Including unnecessary information in your business name isn't permitted, and the examples given are:",
        ],
        bullets: [
          "Marketing taglines and slogans",
          "Store or branch codes",
          "Trademark and registered symbols",
          "Fully capitalised words, unless that's genuinely how the brand is styled",
          "Opening hours, or whether you're open now",
          "Phone numbers and website addresses",
          "Product or service descriptions, which is the one that catches most trades",
          'Location details such as landmarks, exit numbers or "near" phrases',
          '"Inside" or "at" another business',
          "The same name repeated in more than one language or script",
        ],
      },
      {
        heading: "The bits people get wrong in both directions",
        paragraphs: [
          "A town in your name is fine when it's genuinely part of the brand. Google's own example is Holiday Inn Salem. If your company is actually called Salford Roofing Co, that is your name and nobody is going to argue. What isn't allowed is bolting a town on to a name that doesn't have one.",
          "Ltd, LLC and similar need real-world proof that they're consistently part of the name, so you can't add one for authority if it isn't on your paperwork.",
          "And there's a trap on the way out. If you change the name to something that isn't a genuine rebrand, Google treats it as a different business, which means the existing profile should be marked closed. That is not what you want happening to a listing carrying years of reviews.",
        ],
      },
      {
        heading: "What happens when you break it",
        paragraphs: [
          "The consequence written into the guidelines is plain: a non-compliant name could result in the suspension of your Business Profile, and Google reserves the right to suspend access for guideline violations generally. In some cases it goes as far as removing your business information from Google altogether.",
          "In practice it usually starts smaller. The name gets quietly edited back. You might be asked to verify again. Visibility slips without an announcement.",
          "The reason this is worse than it sounds is what a suspension takes with it. While a profile is suspended it is not in search and not on Maps, and for a local business that is most of the phone calls. Reviews, photos and the years of history sitting on that listing are all attached to the thing that just disappeared, over a few words you added to the name.",
        ],
      },
      {
        heading: "You're more likely to be reported than caught",
        paragraphs: [
          "People assume Google is scanning for this. Sometimes it is, but the usual route is simpler and more reliable: anyone can suggest an edit to your listing, and your competitors can see exactly what you've done.",
          'If you\'re the only roofer in town with the word "roofer" in your name, you have not found a loophole, you have made yourself the obvious one to report. The businesses most likely to do it are the ones directly beneath you in the map pack.',
          "Which means the risk isn't spread evenly. It rises the better the trick works.",
        ],
      },
      {
        heading: "Where the keywords are supposed to go",
        paragraphs: [
          "The irritating part is that the thing people are reaching for is available elsewhere on the same profile, through fields built for it.",
        ],
        bullets: [
          "Your primary category. This carries real weight and takes about thirty seconds to change. Picking the wrong one is a far more common problem than a boring name",
          "Secondary categories, for the other things you genuinely do",
          "The services list, where you can name every job type in your own words",
          "The business description",
          "Your products, where they apply",
          "Posts, which almost nobody uses and which let you write about specific work in specific places",
        ],
      },
      {
        heading: "If you've already done it",
        paragraphs: [
          "Change it back before somebody else decides for you. A name you corrected yourself is a non-event. A name Google corrected, or suspended you over, is a month of your phone not ringing.",
          "One thing worth knowing if you're already suspended: don't carry on making edits while an appeal is open. A flurry of changes to a flagged profile reads as working around the problem rather than fixing it.",
          "Then do the unglamorous version. Right category, services filled in, description written, a page on your site for each area you cover that says something real about working there. It is slower than a name change and it is not at risk of vanishing on a Tuesday because a competitor filled in a form.",
        ],
      },
    ],
  },
  {
    slug: "why-your-meta-ads-invoice-is-higher-than-your-budget",
    title: "Why Your Meta Ads Invoice Is Higher Than the Budget You Set",
    description:
      "Four separate things sit between the budget you type in and the money that leaves your account: averaging, VAT, the location fee and billing thresholds.",
    publishedAt: "2026-10-07",
    keywords: [
      "Facebook ads VAT UK",
      "why is my Facebook ads bill higher than my budget",
      "Meta ads billing threshold",
      "VAT on Meta ads UK",
    ],
    sections: [
      {
        paragraphs: [
          "You set £20 a day, expected to pay somewhere near £600 for the month, and the invoice says £812. Nothing has gone wrong and you haven't been overcharged.",
          "There are four separate things sitting between the number you type into Ads Manager and the number that leaves your bank account, and most people have never had any of them explained. Worth going through them in order, because the fix is different for each one.",
        ],
      },
      {
        heading: "Your daily budget is an average, not a ceiling",
        paragraphs: [
          "This is the one that causes the most panic, usually on about day three.",
          "When you set a daily budget, Meta treats it as an average rather than a hard cap. If it sees a day where your audience is cheap to reach or converting well, it can spend up to 75% more than your daily number on that day.",
          "It balances that out across the week. Your total spend over a calendar week won't exceed seven times your daily budget, assuming you haven't changed the budget partway through. So £20 a day can produce a £35 Tuesday, followed by quieter days to compensate.",
          "Two practical consequences. A single day's spend tells you almost nothing, so don't judge anything by it. And if you change the budget mid-week, the weekly maths resets around the new number, which is one reason accounts that get fiddled with daily behave unpredictably.",
          "If you genuinely need a hard ceiling rather than an average, that's what an account spending limit is for. It's a separate setting from your campaign budget and it does stop delivery when it's reached.",
        ],
      },
      {
        heading: "VAT, and the box nobody filled in",
        paragraphs: [
          "If there's 20% on top of your invoice that you weren't expecting, this is almost always why.",
          "Where Meta doesn't have a valid UK VAT number on file for your ad account, it's generally required to charge UK VAT at the standard rate on your advertising. That's 20% straight onto the bill.",
          "Add a valid UK VAT number in your billing settings and Meta will typically bill you net instead, with you accounting for the VAT yourself through the reverse charge on your return. For a VAT-registered business the end position is usually neutral, but the cash flow is completely different: you're not handing over an extra fifth every month and waiting to reclaim it.",
          "Two things worth saying plainly. If you aren't VAT registered you can't do this, and that 20% is simply a real cost you need to build into your planning. And the exact treatment depends on which Meta entity invoices you and on your own VAT position, so confirm the detail with your accountant rather than taking a blog's word for it.",
          "What we would say is go and look at whether that field is filled in. A lot of accounts have been running for years with it empty.",
        ],
      },
      {
        heading: "The location fee sits outside your budget too",
        paragraphs: [
          "Since 1 July, Meta adds a 2% location fee on ads delivered to UK audiences. It's based on where the ads are shown rather than where your business is, and it appears as its own line rather than coming out of the budget you set.",
          "It's small next to VAT, but it stacks with everything else here. We've written about it separately if you want the detail on how it works and who it applies to.",
        ],
      },
      {
        heading: "Billing thresholds make the timing look wrong",
        paragraphs: [
          "This one doesn't change what you pay. It changes when, and it's behind most of the \"why have I been charged twice this month\" messages we get.",
          "Meta charges you when your spend reaches your billing threshold, or on your monthly billing date, whichever comes first. New accounts start on a low threshold, and it rises as you spend more and build up a payment history.",
          "So a month where you increase spend can trigger a threshold charge partway through, then the normal monthly bill on top. Two charges, same month, nothing wrong with either. It looks alarming on a bank statement when you're expecting one payment.",
          "Before you worry, check the date range rather than the amount. Compare like for like inside the billing section of Ads Manager instead of comparing a single bank charge against your monthly budget.",
        ],
      },
      {
        heading: "Working out which one is hitting you",
        paragraphs: [
          "Open the billing section in Ads Manager and look at an actual invoice, not the campaign view. The invoice breaks out spend, fees and tax as separate lines. The campaign dashboard doesn't, which is why it never explains the gap.",
          "From there it's usually obvious:",
        ],
        bullets: [
          "Spend line higher than budget × days — budget averaging, or a budget you changed mid-flight",
          "A 20% tax line — VAT, and probably a missing VAT number in your settings",
          "A small separate fee line — the UK location fee",
          "Total looks right but the dates don't — a billing threshold charge landing early",
        ],
      },
      {
        heading: "What this means for planning a budget",
        paragraphs: [
          "The upshot is that the number you type into Ads Manager is not your marketing cost, and planning as though it is will leave you short every month.",
          "If you're VAT registered with your number on file, your real cost is roughly your budget plus the location fee. If you're not VAT registered, it's your budget plus 20% plus the fee, so a £500 budget is nearer £610 leaving the account.",
          "Work backwards from what you can genuinely afford to leave your account, rather than forwards from the budget field. And if you're tracking cost per lead, decide once whether you're using gross or net spend and then stay consistent. The two numbers can differ by a fifth, which is more than enough to make a campaign look like it's failing when it isn't.",
        ],
      },
    ],
  },
  {
    slug: "meta-instagram-ads-for-removals-man-and-van",
    title: "Meta & Instagram Ads for Removals and Man-and-Van Businesses",
    description:
      "Nobody picks a removals firm on price alone. They're handing strangers everything they own. Here's how to advertise that, and what to show them.",
    publishedAt: "2026-10-06",
    keywords: [
      "Facebook ads removals company UK",
      "marketing for man and van",
      "how to get more removal jobs",
      "advertising a removals business",
    ],
    sections: [
      {
        paragraphs: [
          "Removals is an unusual thing to sell. Most people buy it once every few years, they're stressed when they do, and the decision isn't really about money.",
          "They are letting two people they've never met into their house, watching them carry everything they own down a flight of stairs, and then following a van containing their entire life across a city. The cheapest quote does not win that. The one that looks careful does.",
          "Which changes what you advertise, because most removals advertising leads with a price and that's the weakest thing you've got.",
        ],
      },
      {
        heading: "What people are actually worried about",
        paragraphs: [
          "Worth naming, because every one of these is something you can answer in an advert:",
        ],
        bullets: [
          "Will they break something, and what happens if they do",
          "Will they turn up at all, and turn up on time, on a day that cannot move",
          "Is the van big enough, or will this turn into two trips and a longer bill",
          "Are these actual employees or whoever was available that morning",
          "Will the quote I was given be the price I end up paying",
        ],
      },
      {
        heading: "Show the things that answer it",
        paragraphs: [
          "This is where most removals firms are sitting on their best material without realising it.",
          "The branded van. Lads in hi-vis with ID badges. Furniture being wrapped properly in blankets rather than thrown in. A sofa coming down a tight staircase without touching the wall. Boxes stacked and labelled. The van packed tight and tidy at the end.",
          "None of that is a marketing idea, it's just Tuesday. But it answers every single worry on that list without a word of copy, and the firms that look like two blokes and a hire van can't copy any of it.",
          "If you've got insurance, say so plainly and say what it covers. Most people assume you don't.",
        ],
      },
      {
        heading: "Qualify in the ad, not on the phone",
        paragraphs: [
          "You cannot quote a removal without knowing what's being moved, from where, to where, and when. Four things, and until you have them an enquiry is just a question.",
          'So get them in the first message. Run the ads into WhatsApp and write the pre-filled text so it starts the job: "Hi, moving from [postcode] to [postcode] on" and people finish it without thinking about it.',
          "Now every enquiry arrives with the information you need, you can price it properly, and you can see instantly whether it's a job worth doing. Someone moving a studio flat two streets away and someone moving a four-bed across the country are completely different businesses, and you want to know which one you're talking to before you ring back.",
          "Stairs and parking are the two that catch people out. Ask about both early or you'll quote a job and lose money on it.",
        ],
      },
      {
        heading: "Man-and-van and full removals are different customers",
        paragraphs: [
          "Worth separating if you do both, because they want opposite things.",
          "Man-and-van is price led and decided quickly. A few items, a single room, a student move, something bought off Facebook Marketplace that won't fit in a car. Those people want a rate and availability, and they're comparing you on both.",
          "A full house move is planned weeks ahead, costs ten times as much, and is bought on confidence. Somebody choosing a firm for that is reading reviews and looking at photographs, not hunting for the cheapest hourly rate.",
          "Advertise them separately. The copy that wins a £60 job will actively lose you a £700 one, because it makes you look like the cheap option at the exact moment somebody wants reassurance.",
        ],
      },
      {
        heading: "Office moves are worth a campaign of their own",
        paragraphs: [
          "Commercial work is a different buyer again, and it's usually the better margin.",
          "An office manager isn't worried about the price in the same way. They're worried about downtime, working evenings and weekends, insurance, and whether the IT kit arrives in one piece. Sell on that and the price conversation gets much easier.",
          "It's a longer sell and fewer enquiries, but one office contract is worth a lot of house moves, and they tend to come back when they expand.",
        ],
      },
      {
        heading: "Don't generate more work than you can carry",
        paragraphs: [
          "This is the one that catches small firms out, and it's worth thinking about before you spend anything.",
          "One van and a two-man crew can do one or two jobs a day. If the advertising works properly you'll be booked out within a fortnight, and then you're turning work away. Which sounds like a good problem until you notice you're turning away the good jobs because the cheap ones filled the diary first.",
          "At that point the answer is not more advertising. It's putting your prices up, or taking on a second van, and knowing which one you want before it happens.",
          "That's also why the quote questions matter so much. When you can only do twenty jobs a month, the ones you take should be the twenty worth taking.",
        ],
      },
    ],
  },
  {
    slug: "showing-up-in-ai-answers",
    title: "Showing Up in AI Answers, Not Just Google Results",
    description:
      "People increasingly get an answer without clicking anything. Here's how businesses end up named in those answers, and why it's work you should do anyway.",
    publishedAt: "2026-10-05",
    keywords: [
      "AI Overviews local business",
      "how to appear in AI search results UK",
      "AI search optimisation small business",
      "getting recommended by AI assistants",
    ],
    sections: [
      {
        paragraphs: [
          "Search has changed shape. Somebody types a question and gets an answer written for them at the top of the page, often naming a handful of businesses, and a decent share of people never scroll past it.",
          "On top of that, a growing number of people skip the search engine entirely and ask an assistant to recommend somebody. Either way the question has shifted. It used to be whether you rank. Increasingly it's whether you get mentioned.",
        ],
      },
      {
        heading: "What's actually different",
        paragraphs: [
          "The uncomfortable part first. Appearing in an AI answer often produces fewer clicks than a traditional listing, because the person got what they needed without visiting anyone's website.",
          "That sounds like bad news and partly it is. But the people who do act after reading one of these answers tend to be further along, because they've already been given a shortlist and a reason. A named recommendation does more work than a blue link ever did.",
          "What it means practically is that you can no longer judge visibility purely by traffic. A business can be more visible than ever and see flat website numbers, which is confusing if nobody explains it.",
        ],
      },
      {
        heading: "How these systems decide who to name",
        paragraphs: [
          "There's no secret setting, and anyone offering to put you into AI answers for a monthly fee is guessing at best.",
          "What these systems do is draw on what's consistently said about a business across lots of different places. Your own website, your Google listing, directories, industry bodies, local press, round-up articles, and the actual wording inside your reviews.",
          "So the thing being rewarded is consistency and corroboration. A business described the same way in fifteen places, by other people as well as itself, is easy to summarise confidently. A business that only describes itself, on one website, is not.",
          "That's why so much of this comes back to fundamentals rather than anything new.",
        ],
      },
      {
        heading: "What actually helps",
        paragraphs: [
          "Most of it is unglamorous and you should be doing it anyway:",
        ],
        bullets: [
          'Say what you do in plain words. "We fit acoustic wall panels in homes across South London" is usable. "Transforming spaces with innovative solutions" is not, by a machine or a human',
          "Keep your name, address and phone number identical everywhere. Inconsistency makes you harder to identify as one business",
          "Fill in every field on your Google Business Profile, including the services and the attributes people skip",
          "Get listed where your trade genuinely gets listed. Trade bodies, accreditation registers, local directories that real people use",
          "Answer the actual questions customers ask, on your own site, in the words they'd use. A page that plainly answers a question is the kind of thing these systems quote",
          "Add structured data to your site so the basics are machine readable rather than inferred from a design",
        ],
      },
      {
        heading: "Your reviews are being read, not counted",
        paragraphs: [
          "This is the part most businesses haven't adjusted to. A star rating is a number, but the sentences inside the reviews are text, and text is what these systems actually work with.",
          "If several customers independently mention that you turned up on time, explained the job, and cleaned up afterwards, that's now part of how your business gets described to other people. Nobody at your end wrote it, which is exactly why it carries weight.",
          "You can't and mustn't script that. Fake and incentivised reviews are illegal in the UK and enforceable directly by the CMA, so this is not an area to get clever in. But you can ask more customers, more often, and you can do the things you'd want mentioned.",
        ],
      },
      {
        heading: "What doesn't work",
        paragraphs: [
          "The shortcuts are the same shortcuts as always, and they fail the same way.",
          "Stuffing keywords anywhere, including your business name, which risks your Google listing entirely. Publishing volumes of thin AI-written pages, which adds nothing a system would want to quote. Paying for links from places nobody reads.",
          "And be wary of anyone selling AI search optimisation as a separate product with its own monthly fee. There isn't a lever to pull. What there is, is being clear about what you do, being described consistently in places that matter, and having genuine evidence that you're any good. Which is what good marketing was before any of this.",
        ],
      },
      {
        heading: "What to actually do about it",
        paragraphs: [
          "Don't panic and don't rebuild anything. Go and look yourself first. Search the things your customers would search, and ask an assistant to recommend a business like yours in your area. See whether you come up, and see who does.",
          "If competitors are named and you aren't, look at what's different. It's usually that they're mentioned in more places than their own website, or that their listing is complete and yours has four empty fields.",
          "Then fix the fundamentals, keep publishing things that genuinely answer questions, and keep asking for reviews. That's the whole strategy. It's less exciting than it sounds, and it's the same work that would have served you five years ago, which is rather the point.",
        ],
      },
    ],
  },
  {
    slug: "reviews-or-ads-which-brings-more-work",
    title: "Reviews or Ads: Which Brings a Local Business More Work?",
    description:
      "They do completely different jobs, and doing them in the wrong order wastes money. Here's which one to fix first depending on where your business actually is.",
    publishedAt: "2026-10-04",
    keywords: [
      "do online reviews bring customers",
      "reviews vs advertising local business UK",
      "are Google reviews worth it",
      "should I spend on ads or reviews",
    ],
    sections: [
      {
        paragraphs: [
          "It gets framed as a choice, usually by somebody selling one of them. Reviews are free so do those, or reviews are slow so pay for ads instead.",
          "They aren't alternatives. They do different jobs at different points, and the order you do them in makes a genuine difference to what you get back.",
        ],
      },
      {
        heading: "Reviews don't create demand",
        paragraphs: [
          "This is the bit that gets overstated. A wall of five star reviews will not make somebody want a new driveway. Nothing you do on a review platform reaches a person who isn't already looking.",
          "What reviews do is close people who are already deciding. Somebody has three quotes, or three names in front of them, and they're choosing. At that moment your reviews are doing all the work, and they're doing it while you're asleep.",
          "They also change who bothers contacting you at all. A business with eleven reviews and a business with two hundred get a very different share of the people comparing them, without either one spending anything that week.",
        ],
      },
      {
        heading: "Ads don't close anyone",
        paragraphs: [
          "The mirror image is also true, and it's the more expensive mistake.",
          "Advertising reaches people who weren't looking for you, and some who weren't looking at all. That's genuinely valuable and it's the only reliable way to create demand rather than wait for it.",
          "But an advert doesn't convince anybody on its own. It gets them interested, and then they go and check you out. They search your name, they look at your Google listing, they read what other people said. That check happens on almost every enquiry, even when people don't mention it.",
          "So your ads deliver people to your reviews. Which is why the order matters.",
        ],
      },
      {
        heading: "Advertising into a bad first impression",
        paragraphs: [
          "Here's the expensive version of getting it wrong. You spend six hundred pounds a month sending interested people to look you up, and what they find is four reviews, the most recent from 2023, and one complaint nobody replied to.",
          "You have paid to introduce yourself and then paid for them to be put off. The ads worked exactly as intended. The thing after the ad is what failed.",
          "This is the single most common reason a campaign underperforms for a local business, and it never shows up in the ad reports, because the report only knows they clicked. It doesn't know what they found next.",
        ],
      },
      {
        heading: "So which first?",
        paragraphs: [
          "It depends entirely on which problem you've actually got, and it's usually obvious once you ask:",
        ],
        bullets: [
          "Few or no reviews, and the phone rings sometimes. Fix the reviews first. It costs nothing but asking, and it makes everything you do afterwards work better",
          "Good reviews and a quiet phone. That's an advertising problem. People who find you are convinced, there just aren't enough of them. Spend the money",
          "Few reviews and a silent phone. Reviews first anyway, because you can start this afternoon and it's free, then advertise once there's something worth finding",
          "Plenty of both and still quiet. Something else is wrong, usually the offer, the pricing or how quickly enquiries get answered",
        ],
      },
      {
        heading: "Getting reviews without getting in trouble",
        paragraphs: [
          "Asking is nearly all of it. Most happy customers would leave one and simply never think to, so the businesses with hundreds of reviews are usually just the ones that ask every single time.",
          "Ask when the job is finished and they're pleased, not a fortnight later. Send a direct link rather than instructions. Make it take ten seconds.",
          "One thing to be careful about. Since the Digital Markets, Competition and Consumers Act came into force, fake reviews and incentivised reviews are specifically illegal in the UK and enforceable by the CMA directly. Offering a discount for a review is not a grey area any more. Neither is writing them yourself, or getting friends to. Ask, make it easy, and leave it there.",
          "Reply to the bad ones too, calmly and in public. People read those more carefully than the good ones, and a measured reply to an unfair review persuades better than another five star rating.",
        ],
      },
      {
        heading: "The short version",
        paragraphs: [
          "Reviews convert the demand you already have. Advertising creates demand you don't. A business that only does reviews waits to be found. A business that only advertises pays to send people to an empty profile.",
          "If you're choosing where to start, start with the free one, because it also makes the paid one work harder. Then advertise into a profile that's actually worth landing on.",
        ],
      },
    ],
  },
  {
    slug: "why-rough-videos-often-beat-polished-ones",
    title: "Why Rough Videos Often Beat Polished Ones",
    description:
      "The video you filmed in two minutes usually outperforms the one that cost four figures. Not because rough is better, but because polished looks like an advert.",
    publishedAt: "2026-10-03",
    keywords: [
      "UGC style ads",
      "authentic video ads small business",
      "do professional videos work on Facebook",
      "phone video vs professional video ads",
    ],
    sections: [
      {
        paragraphs: [
          "Plenty of businesses never post anything because they're waiting until they can afford to do it properly. Then they spend money on a proper shoot, run it, and it does worse than the clip somebody filmed on their phone in the car park.",
          "That happens often enough that it's worth understanding why, because the reason isn't what most people assume.",
        ],
      },
      {
        heading: "The distinction that actually matters",
        paragraphs: [
          "There are two different things people mean by a video looking rough, and only one of them helps you.",
          "Technically poor is bad. Backlit so you can't see a face, wind roaring over the audio, shaking so much it's uncomfortable to watch. None of that is charming, and people scroll past it because it's unpleasant rather than because it's authentic. We've written about fixing that separately and it's worth doing.",
          "Unproduced is different, and that's the one that works. Good light, clear sound, steady enough, and otherwise completely ordinary. One take, no script, no music swelling, no drone shot of the industrial estate.",
          "So the advice isn't film badly. It's stop producing.",
        ],
      },
      {
        heading: "Polished looks like an advert, and people skip adverts",
        paragraphs: [
          "Everyone has spent their whole life learning to ignore advertising. The colour grade, the music, the voiceover, the logo at the end. Those are signals, and people recognise them in well under a second.",
          "The moment somebody's brain registers advert, the decision is already made and the thumb is already moving. It doesn't matter how good the thing you made is, because they stopped watching before it had a chance.",
          "A clip that looks like a person filming something interesting doesn't set that off. It reads as content rather than as a message from a company, which buys you the two or three seconds you need.",
          "This is also why the polished version can test well with your friends and badly in the feed. Your friends watched it deliberately. Nobody in the feed watches anything deliberately.",
        ],
      },
      {
        heading: "What makes the rough one work",
        paragraphs: [
          "It's not the lack of production value doing the work, it's what tends to come with it:",
        ],
        bullets: [
          "A real person, usually the one who does the job, talking like they talk rather than reading something",
          "The actual place. Your workshop with the mess in it is more convincing than a studio with nothing in it",
          "Specific details that nobody would script. Mentioning the make of a car, the street, the thing that went wrong on Tuesday",
          "Imperfections that prove it's real. A stumble over a word, a bit of background noise, somebody walking past",
          "Speed. It was filmed this week, about something that happened this week, which is a thing a produced video can never be",
        ],
      },
      {
        heading: "The argument that settles it",
        paragraphs: [
          "Even if a produced video performed better, which it often doesn't, there's a practical problem with it.",
          "Ad creative wears out. The same video in front of the same audience stops working after a few weeks, and then you need another one. If each one takes a shoot, a schedule and a budget, you'll run the same thing for six months because the alternative is too much hassle.",
          "Filming it yourself means you can replace it on Thursday because you noticed it had gone stale on Wednesday. That ability to keep swapping is worth more over a year than any single video being slightly better.",
          "The businesses that do well here aren't the ones with the best footage. They're the ones with the most of it.",
        ],
      },
      {
        heading: "When polished is the right call",
        paragraphs: [
          "This isn't an argument that production is always wrong. There are places it earns its money.",
          "Anything where the product has to look beautiful, so high-end interiors, jewellery, food, a car that's just been finished to a standard worth showing off. Make that look as good as it genuinely is.",
          "Anything selling at a price where people expect polish. If somebody is spending twenty thousand pounds, a video that looks like it cost nothing can undermine you rather than help.",
          "And the handful of permanent pieces. The video on your homepage, the one explaining what you do, the thing people watch after they've already decided to look you up properly. Those get watched deliberately, so the rules are different.",
          "Everything else, the week-to-week material that keeps the advertising fresh, should be filmed by you on a phone. Not because it's cheaper, although it is. Because it works better, and because you'll actually do it.",
        ],
      },
    ],
  },
  {
    slug: "meta-instagram-ads-for-bodyshops-accident-repair",
    title: "Meta & Instagram Ads for Bodyshops and Accident Repair Centres",
    description:
      "Insurance work arrives when it arrives. The private jobs are the ones advertising can actually bring you, and they're usually the better margin anyway.",
    publishedAt: "2026-10-02",
    keywords: [
      "marketing for bodyshop UK",
      "Facebook ads accident repair",
      "how to get more private work bodyshop",
      "advertising for car body repair",
    ],
    sections: [
      {
        paragraphs: [
          "Most bodyshops have the same shape of problem. Some weeks the ramps are full and some weeks they aren't, and almost none of it feels like something you control.",
          "That's because the biggest slice of the work depends on people crashing, which no amount of advertising will arrange. But there's a whole category of work sitting next to it that nobody is advertising for properly, and that's the part worth going after.",
        ],
      },
      {
        heading: "Separate the two halves of your business",
        paragraphs: [
          "Insurance work comes through approved repairer arrangements, work providers and engineers. It's relationship and accreditation driven, and an advert on Instagram will not get you onto a network.",
          "Private work is different. Somebody has scuffed a bumper, kerbed an alloy, caught a gatepost, or wants the car tidied up before they sell it. They're paying out of their own pocket, they're choosing who does it, and they're almost always searching or scrolling to find somebody.",
          "That second group is who advertising reaches, and the margin on it is usually better than scheduled insurance work because you're not working to somebody else's rates.",
        ],
      },
      {
        heading: "Why people pay privately when they're insured",
        paragraphs: [
          "Worth understanding because it's the whole pitch, and it's more common than people assume:",
        ],
        bullets: [
          "The excess is more than the repair. A £450 bumper repair on a £500 excess is never going through insurance",
          "Protecting a no-claims discount that's worth more over five years than the job costs today",
          "Lease and PCP returns, where the end-of-contract damage charges are usually far higher than getting it put right beforehand",
          "Selling the car, where a tidy panel is worth more than it costs to fix",
          "Older vehicles the owner would rather not involve an insurer in at all",
        ],
      },
      {
        heading: "The photo estimate is your best offer",
        paragraphs: [
          "If you offer a free estimate from a photo, that should be the thing you advertise, not your company name.",
          "It works because it removes everything that stops people enquiring. They don't have to drive over, book anything, take time off or speak to anyone. They take a picture of the damage and get a number back.",
          'Run it into WhatsApp rather than a form and it gets easier again, because sending a photo in WhatsApp is something people do twenty times a day without thinking. Write the pre-filled message so it starts the job for you, something like "Hi, photo attached, my car is a" and they finish the sentence.',
          "You'll get more enquiries this way and some will be people who were never serious. That's the trade, and a quick glance at a photo costs you far less than an empty ramp.",
        ],
      },
      {
        heading: "Show the work, because here you're allowed to",
        paragraphs: [
          "Before and after is the most persuasive thing this trade owns. A kerbed alloy next to a refinished one, a creased wing next to a straight panel. The advert argues for itself and no copy comes close.",
          "Worth knowing that Meta's restriction on before-and-after imagery applies to the human body, so weight, skin and cosmetic procedures. It has nothing to do with vehicles. You can run it freely.",
          "Film the process too, not just the outcome. Masking up, the paint going on, the polish coming off. People will watch that far longer than they'll watch a finished car sitting still, and it quietly makes the case that you know what you're doing.",
        ],
      },
      {
        heading: "Fleet is a different campaign entirely",
        paragraphs: [
          "If you want commercial and fleet work, don't try to get it from the same adverts as retail customers. It's a different buyer with a different timescale.",
          "A fleet manager isn't booking today. They're looking for a shop that can turn vehicles around quickly, deal with paperwork properly and keep their vans moving. The pitch is downtime, not price, and the enquiry is a conversation rather than a booking.",
          "Run it separately, talk about turnaround and collection, and expect it to take longer to land. One fleet contract is worth a lot of bumpers, so it's worth the patience.",
        ],
      },
      {
        heading: "Answer quickly or don't bother",
        paragraphs: [
          "People with a damaged car ring round. They are not waiting for you specifically, and the shop that replies first is usually the one that gets the job.",
          "If photos land in the evening and get looked at on Thursday, you've paid to generate work that somebody else booked. That's the single most expensive habit in this trade.",
          "So before spending anything on advertising, decide who looks at the enquiries and how often. If nobody can, missed-call text-back and an automatic first reply will hold the gap, but somebody still has to pick it up. The advertising is the easy part. Answering it properly is what decides whether it was worth doing.",
        ],
      },
    ],
  },
  {
    slug: "google-business-profile-suspended",
    title: "Why Google Suspended Your Business Profile, and How to Get It Back",
    description:
      "No warning, no email, and suddenly you've vanished from Maps. Here's what triggers a suspension, what to do first, and how to get reinstated without making it worse.",
    publishedAt: "2026-10-01",
    keywords: [
      "Google Business Profile suspended UK",
      "GBP reinstatement",
      "Google business listing removed",
      "how to appeal Google Business Profile suspension",
    ],
    sections: [
      {
        paragraphs: [
          "One morning your listing is there and the next it isn't. No warning, often no explanation, and for a local business that gets most of its calls through Google, it's the worst notification you can get.",
          "It is usually fixable. But what you do in the first hour matters, and the instinct most people have makes it harder rather than easier.",
        ],
      },
      {
        heading: "The two kinds of suspension",
        paragraphs: [
          "Worth working out which one you've got, because they're not the same problem.",
          "A soft suspension means your listing is still out there and still showing to the public, but you've lost the ability to manage it. Annoying, lower stakes, usually quicker to resolve.",
          "A hard suspension means the listing has been removed entirely. It's gone from Maps and from search, and your reviews have gone with it. That's the one that costs you money every day it's down, and it's the one worth acting on immediately.",
        ],
      },
      {
        heading: "What actually triggers it",
        paragraphs: [
          "Google rarely tells you which rule you broke, so you're left working it out. In practice it's nearly always one of these:",
        ],
        bullets: [
          'Keywords stuffed into the business name. Listing yourself as "Smith Plumbing Emergency Plumber London 24 Hour" when your actual registered name is Smith Plumbing. This is the most common cause by a distance',
          "Changing several important things at once. Name, address and category all edited in the same week looks like somebody taking over a listing rather than a business updating its details",
          "An address that isn't really yours. Virtual offices, mailboxes, a coworking desk you don't have exclusive use of, or an address shared with several other listed businesses",
          "A service-area business displaying an address. If you travel to customers and don't serve them at your premises, the address is supposed to be hidden. Showing it can get you pulled",
          "More than one listing for the same business at the same address, which happens accidentally far more than people realise",
          "A website that redirects somewhere else, or a category that doesn't match what the site says you do",
        ],
      },
      {
        heading: "The first hour: do nothing clever",
        paragraphs: [
          "The instinct is to start editing. Change the name back, update the address, tidy up the categories. Resist it.",
          "Editing during a suspension muddies the picture and can slow a review down or get the appeal rejected. Leave the listing alone.",
          "Instead, take screenshots of everything as it currently stands, and work out honestly what changed recently. Did somebody add a keyword to the name? Did you move? Did an agency or a web designer touch it? Nine times out of ten there's an answer, and knowing it makes the appeal much stronger.",
          "If it was keyword stuffing in the name, that is the one thing worth correcting before you appeal, because appealing while still in breach gets you nowhere.",
        ],
      },
      {
        heading: "Making the appeal",
        paragraphs: [
          "There's a reinstatement form in the Google Business Profile help section. The process moves around, so find it from the help pages rather than an old link somebody sent you.",
          "What matters is the evidence. Gather it before you submit:",
        ],
        bullets: [
          "Proof the business exists at that address. A utility bill, a lease, a rates bill, something with the name and address together",
          "Your registration details if you're a limited company, or whatever documentation applies if you're a sole trader",
          "Photographs of signage, the premises, the van. Exterior shots showing the name are particularly useful",
          "Business insurance documents, or a licence or accreditation if your trade requires one",
          "A short, plain explanation of what you think happened and what you've corrected",
        ],
      },
      {
        heading: "Then wait, and keep working",
        paragraphs: [
          "Timescales vary from a few days to several weeks, and chasing it repeatedly doesn't speed it up. Submitting multiple appeals can actively slow things down, so send one good one rather than three rushed ones.",
          "In the meantime your phone will be quieter, so lean on everything else. Your website, your ads, your social profiles, your existing customers. A business that only has Google is a business with a single point of failure, and this is the week you find that out.",
          "If a hard suspension is reinstated, your reviews normally come back with the listing. That's the main reason not to give up and start a fresh listing, which looks like exactly the behaviour that got you suspended and loses years of reviews permanently.",
        ],
      },
      {
        heading: "How not to end up here",
        paragraphs: [
          "Most of this is avoidable, and the rules are duller than people hope.",
          "Use your real business name, exactly as it appears on your signage and your paperwork. No keywords, no location bolted on, no matter who tells you it helps rankings. It might briefly, and then it costs you the listing.",
          "Make changes one at a time with a few weeks between them. Keep your name, address and phone number identical everywhere they appear online. If you're a service-area business, set it up as one properly and hide the address.",
          "And be careful who you hand access to. Plenty of suspensions are caused by somebody being helpful with a listing they didn't understand. If an agency wants to add keywords to your business name, that tells you something useful about the agency.",
        ],
      },
    ],
  },
  {
    slug: "server-side-tracking-explained",
    title: "Server-Side Tracking Explained Without the Jargon",
    description:
      "Your Pixel is missing conversions and it's making your ads more expensive. Here's what server-side tracking actually is and why it stopped being optional.",
    publishedAt: "2026-09-30",
    keywords: [
      "Conversions API small business",
      "server side tracking explained UK",
      "Meta Conversions API setup",
      "why is my Facebook pixel not tracking",
    ],
    sections: [
      {
        paragraphs: [
          "If somebody has told you that you need the Conversions API, or server-side tracking, or CAPI, and you nodded along without knowing what they meant, this is for you.",
          "It sounds like a technical detail for large businesses. It isn't. It's the difference between your advertising getting better over time and your advertising quietly getting more expensive while nobody can work out why.",
        ],
      },
      {
        heading: "How tracking used to work",
        paragraphs: [
          "The Meta Pixel is a small piece of code that sits on your website. Somebody buys something, and the code running in their browser sends a message to Meta saying a purchase happened.",
          "That worked well for years. It doesn't any more, and not because of anything you did.",
          "Ad blockers stop it. Browsers block it on their own now, without the user asking. Apple's privacy settings interfere with it. And anybody who declines your cookie banner has switched it off themselves. All of that is entirely reasonable from the customer's point of view, and it means a meaningful share of your sales and enquiries never reach Meta at all.",
        ],
      },
      {
        heading: "What server-side means",
        paragraphs: [
          "Instead of relying on the customer's browser to send the message, your website's server sends it directly to Meta. Server to server, with nothing in between that can block it.",
          "That's genuinely the whole idea. The event takes a different road, and it's a road that isn't closed.",
          "In practice you run both at once. The browser sends what it can, the server sends everything, and they're matched up using a shared event ID so one purchase doesn't get counted as two. If you've heard the word deduplication, that's all it means.",
        ],
      },
      {
        heading: "Why it costs you money, not just data",
        paragraphs: [
          "This is the part that gets misunderstood. People treat missing conversions as a reporting annoyance. It's worse than that.",
          "Meta's system learns from the conversions it can see. It looks at who bought and goes and finds more people like them. If a third of your buyers are invisible to it, it's learning from a partial and slightly random sample of your customers.",
          "So it isn't just that your report understates results. The campaign is genuinely worse, because the system is optimising towards an incomplete picture of who your customer is. You pay more per sale and the report also tells you you're getting fewer of them, which is the worst of both worlds.",
          "It also affects retargeting. Audiences built from browser tracking alone are smaller than they should be, so you're not reaching people who visited your site and would have been cheap to reach again.",
        ],
      },
      {
        heading: "What it takes to set up",
        paragraphs: [
          "Less than you'd expect, and it depends on what your site runs on:",
        ],
        bullets: [
          "Shopify. There's an official app built by Meta. Install it, connect your account, and it handles the Pixel, the Conversions API and your product catalogue together. Close to a non-job",
          "WooCommerce. Meta's official plugin does the same thing, with a bit more configuration",
          "WordPress without a shop. A plugin or Google Tag Manager, depending on what you're recording",
          "A custom-built site. This is the one that needs a developer, because the events have to be sent from your own code",
          "Meta also offer a hosted gateway option for businesses that can't do any of the above, which sits between your site and Meta and handles it for you",
        ],
      },
      {
        heading: "Do it properly or don't bother",
        paragraphs: [
          "Two things separate a setup that works from one that looks like it works.",
          "Send the value with the event. A purchase event that says a sale happened is far less useful than one that says a sale happened and it was £340. Without values, the system optimises for the number of orders, which means it hunts for whatever is cheapest to sell rather than whatever makes you money.",
          "And send the matching information. Server-side events can include an email address or phone number, hashed so it's unreadable, which lets Meta match the purchase to the person who saw the ad. Skip that and you've built the pipe without putting much through it.",
        ],
      },
      {
        heading: "What you'll notice, and what it won't fix",
        paragraphs: [
          "The first thing you'll see is that your numbers go up. Not because you're selling more that week, but because you're finally counting what was already happening. That's worth knowing in advance, because otherwise it looks like a miracle that then plateaus.",
          "After that it's slower and more useful. Costs come down over a few weeks as the system gets a fuller picture. Your retargeting audiences grow. Your reports start matching what your accountant sees, which is a good day when it happens.",
          "What it won't do is rescue a campaign that isn't working for other reasons. Tracking tells the system who your customers are. It doesn't make a weak offer compelling or a bad landing page convert. If the ads are wrong, better measurement just tells you that faster, which is still worth having, but it's not the same as a fix.",
        ],
      },
    ],
  },
  {
    slug: "meta-uk-location-fee-explained",
    title: "Meta's 2% UK Location Fee: What It Means for Your Ad Budget",
    description:
      "Since July, Meta adds a 2% fee on ads shown to UK audiences. It sits on top of your budget, not inside it. Here's what it costs and what to do about it.",
    publishedAt: "2026-09-29",
    keywords: [
      "Meta location fee UK",
      "Meta digital services tax advertisers",
      "Facebook ads location fee 2026",
      "why is my Facebook ads bill higher",
    ],
    sections: [
      {
        paragraphs: [
          "If you've looked at a Meta invoice since the summer and found a line you didn't recognise, this is probably it.",
          "From 1 July 2026, Meta began adding a location fee to ads delivered to UK audiences. It's 2% here, and it isn't optional. Plenty of business owners have noticed the bill creeping up without ever finding out why, so it's worth understanding properly.",
        ],
      },
      {
        heading: "What it actually is",
        paragraphs: [
          "The UK has a Digital Services Tax, a levy on the revenue large digital platforms earn from UK users. It has been in place since 2020.",
          "Until this summer Meta absorbed that cost. Now it passes it on to advertisers instead, which brings it in line with Google, who have been doing exactly the same since late 2020. So this isn't Meta inventing a charge. It's Meta stopping the practice of swallowing one.",
          "The UK rate is 2%. Several other countries are affected at different rates, with France, Italy and Spain higher again, so if you advertise beyond the UK it's worth checking what applies where you're delivering.",
        ],
      },
      {
        heading: "The part that catches people out",
        paragraphs: [
          "It is charged on top of your budget, not taken out of it.",
          "If you set a campaign to spend £1,000, Meta still spends £1,000 on reaching people. The fee is added afterwards, so the amount leaving your account is higher than the number you typed in.",
          "It's also worked out on where your ads are shown rather than where your business is registered. A UK business advertising to people abroad is charged according to where those impressions land. A business registered elsewhere advertising into the UK still pays the UK fee.",
          "And it applies across the board. Facebook, Instagram, every ad format, and click-to-WhatsApp campaigns too.",
        ],
      },
      {
        heading: "What it actually costs you",
        paragraphs: [
          "Two percent sounds like nothing, and on its own it nearly is. On a £500 monthly budget it's ten pounds.",
          "The reason it feels worse is that it lands on top of VAT, which was already there. UK advertisers pay 20% VAT on ad spend, so a £1,000 budget was already billing at £1,200 before any of this. Now there's another layer on top of that.",
          "If you're VAT registered you'll reclaim the VAT, so the fee is the only genuinely new cost. If you're not VAT registered, you're feeling both, and the gap between what you budgeted and what actually left your bank is bigger than most people realise.",
        ],
      },
      {
        heading: "What to do about it",
        paragraphs: [
          "There's no way to avoid the fee, so the useful responses are all about accounting for it properly:",
        ],
        bullets: [
          "Check your own invoice rather than taking anyone's word for it, including ours. Meta's billing section itemises the fees, and it's worth seeing the real numbers on your own account",
          "Budget from the total, not the campaign figure. If £600 a month is genuinely your ceiling, the campaign budget needs to be lower than £600, not equal to it",
          "Rework your cost per customer using what actually leaves your account. Every calculation you've made about what a lead is worth is now slightly optimistic",
          "If you're not VAT registered and you're spending meaningfully, it's worth a conversation with your accountant about whether registering makes sense. That's their call, not a marketing decision",
          "Don't let it change the strategy. Two percent doesn't turn a campaign that works into one that doesn't. If your advertising was profitable in June it almost certainly still is",
        ],
      },
      {
        heading: "Why this keeps happening",
        paragraphs: [
          "This won't be the last change of this kind, and it's worth understanding the pattern rather than being surprised each time.",
          "Governments tax large platforms. Platforms pass the cost to advertisers. It happened with Google years ago, it's happening with Meta now, and something similar will happen again.",
          "The businesses that handle it well are the ones who know what a customer is worth to them. If you know a customer is worth £400 and currently costs you £45 to get, a 2% movement in costs is genuinely irrelevant and you can carry on. If you have no idea what either number is, every change feels alarming because you have nothing to measure it against.",
          "That's the real lesson here. The fee is small. Not knowing whether you can absorb it is the actual problem, and that one is fixable.",
        ],
      },
    ],
  },
  {
    slug: "video-ads-vs-image-ads-for-local-business",
    title: "Video Ads vs Image Ads: Which Works Better for a Local Business?",
    description:
      "Everyone says video wins. It depends entirely on what you're selling and what you've actually got. Here's when each one is the right call.",
    publishedAt: "2026-09-28",
    keywords: [
      "video vs image Facebook ads",
      "do video ads perform better",
      "best ad format local business",
      "Meta ads creative format",
    ],
    sections: [
      {
        paragraphs: [
          "Ask around and you'll be told video wins. Every platform pushes it, every agency recommends it, and there's a general sense that an image ad is what you run when you couldn't be bothered.",
          "It's not that simple. Video is better at some jobs and worse at others, and for a lot of local businesses the honest answer is that the format matters far less than whether the thing is any good.",
        ],
      },
      {
        heading: "What video is genuinely better at",
        paragraphs: [
          "There are jobs an image cannot do, and if yours is one of them the decision is already made.",
          "Anything involving a change over time. A transformation, a process, a before and after. A picture of a finished driveway is fine. Watching the old one come up and the new one go down is a different thing entirely, because it shows the work rather than the result.",
          "Anything where trust is the obstacle. Somebody letting a stranger into their house, or handing over a car they care about, is buying the person as much as the service. Ten seconds of you working is more reassuring than any photo, because it's harder to fake.",
          "And anything that needs explaining. If people don't understand what you do until you've talked them through it, video does that work while they scroll rather than after they enquire.",
        ],
      },
      {
        heading: "What images are genuinely better at",
        paragraphs: [
          "Images get written off too easily, and they hold two real advantages.",
          "The first is speed. An image lands immediately. There's nothing to wait for, nothing to load, no point three seconds in where somebody decides not to bother. If your message is one clear thing, an image delivers it faster than video ever will.",
          "The second is that a striking photograph of a finished job is often simply better than mediocre footage of the same job. A well-shot picture of a gleaming car will outperform a shaky, badly-lit video of it every time. Format doesn't rescue bad execution.",
          "Images also suit anything where the offer is the message. A price, a date, a limited availability. Those want to be read, not watched.",
        ],
      },
      {
        heading: "The variable that actually matters",
        paragraphs: [
          "Neither format wins on its own. What decides it is whether the thing stops somebody scrolling, and that comes down to the first moment either way.",
          "For video that's the opening second. For an image it's the whole thing at a glance. In both cases the question is identical: is there something here worth stopping for? A video that opens on a logo and an image that's mostly white space fail for the same reason.",
          "Which is why comparing formats in the abstract is a waste of time. A good image beats a bad video. A good video beats a good image at some jobs and not others. The format is a long way down the list of things that decide how a campaign performs.",
        ],
      },
      {
        heading: "The argument nobody makes for images",
        paragraphs: [
          "Here's the practical case, and it's about quantity rather than quality.",
          "Ad creative wears out. The same thing in front of the same audience stops working after a while, and the only defence is having more to swap in. In the time it takes to shoot and cut one decent video, you could have photographed six finished jobs.",
          "For a small business with limited time, that matters more than any performance difference between the formats. Six images you can rotate through beat one video you're still running in March because there's nothing to replace it with.",
          "The sensible version is both. Photograph everything, because it costs nothing. Film the handful of things that genuinely need movement to make sense.",
        ],
      },
      {
        heading: "Test it properly, or don't bother testing",
        paragraphs: [
          "If you want to know which works for your business, run them against each other in the same campaign, at the same time, to the same audience. Anything else isn't a comparison.",
          "Running video in March and images in April tells you nothing, because the weather changed, the auction changed and so did the people. Neither does judging it on views or likes. Video will always win on engagement because watching is easier than enquiring. Judge both on cost per enquiry and nothing else.",
          "And give it long enough to mean something. A format that spent £8 and produced nothing hasn't told you anything yet.",
        ],
      },
      {
        heading: "If you want a straight answer",
        paragraphs: [
          "For most local service businesses: photograph every job you finish, because it's free and it builds the library you'll need. Film the things where the change is the point, and film yourself doing the skilled part occasionally so people can see who they're dealing with.",
          "Then run both and let the numbers decide rather than the received wisdom. You'll probably find that what actually matters is whether the work looks good, which is a far more useful thing to worry about than which format it arrived in.",
        ],
      },
    ],
  },
  {
    slug: "meta-instagram-ads-for-mobile-businesses",
    title: "Meta & Instagram Ads for Mobile Businesses",
    description:
      "When you go to the customer, your service area is the campaign. Here's how to advertise a mobile business without filling your day with driving instead of working.",
    publishedAt: "2026-09-27",
    keywords: [
      "marketing for mobile businesses UK",
      "advertising a mobile service",
      "Facebook ads mobile valeting",
      "how to get more customers mobile business",
    ],
    sections: [
      {
        paragraphs: [
          "Mobile valeters, mobile mechanics, mobile hairdressers, mobile dog groomers, mobile physios. Different trades, same model, and the same two problems.",
          "The first is good news. Going to the customer is genuinely easier to sell than asking them to come to you, and it's an advantage a fixed premises can't match. The second is the one that catches people out: the wrong job in the wrong place can cost you more in driving than the work pays.",
          "Advertising a mobile business well is mostly about solving the second problem without giving up the first.",
        ],
      },
      {
        heading: "Your service area is the campaign",
        paragraphs: [
          "For a business with premises, targeting is roughly about who lives near enough to travel. For you it's about where you're willing to drive, which is a much sharper question and one you should answer honestly before spending anything.",
          "Draw the radius around where you actually start your day, not around the middle of the nearest city. Then be realistic about it. A ten mile radius that includes a river with one bridge, or a stretch of motorway that's stationary at half four, is not really ten miles.",
          "It's usually better to start tighter than feels comfortable. A small, dense area you can cover properly produces jobs that sit close together. A wide one produces a diary that looks busy and a day that's mostly driving.",
        ],
      },
      {
        heading: "The travel time problem",
        paragraphs: [
          "This is the number that decides whether a mobile business makes money, and almost nobody puts it in the maths.",
          "Work out what a job is actually worth after the drive there, the drive back and the time you couldn't be working. A £45 job forty minutes away is not a £45 job. Done twice a day it's a full day's work for a fraction of a day's money.",
          "Once you have that number, you know two things. What your minimum job value needs to be at different distances, and how far it's worth going at all. Both of those should shape the advertising rather than being discovered afterwards, one disappointing Thursday at a time.",
        ],
      },
      {
        heading: "Lead with the thing they can't get elsewhere",
        paragraphs: [
          "The advert almost writes itself, and most mobile businesses bury the best part of it.",
          "You come to them. They don't have to drive anywhere, wait anywhere, take time off or arrange anything. For plenty of people that's the entire reason they'd choose you, and it should be the first line rather than something mentioned halfway down.",
          'Name the areas you cover in the ad copy too. Someone seeing their own town written down believes it in a way they don\'t believe "covering the local area", and it saves you fielding enquiries from people thirty miles outside.',
          "Show the van or the kit if it looks the part. It answers the quiet question people have about whether a mobile service is a proper business or somebody with a bucket.",
        ],
      },
      {
        heading: "Qualify by postcode before you book",
        paragraphs: [
          "Ask for the postcode in the enquiry. Not the town, the postcode.",
          "If you're using a lead form, make it a required question. If you're running click-to-WhatsApp ads, write the pre-filled message so it starts the job for you, something like \"Hi, I'd like a quote, my postcode is\". People fill in the gap without thinking about it, and you know instantly whether it's a job worth doing.",
          "It's also how you say no properly. Telling somebody they're outside your area in the first reply is much better than realising it after you've quoted, and people generally respect a straight answer more than a business that quietly never gets back to them.",
        ],
      },
      {
        heading: "Cluster the work",
        paragraphs: [
          "A mobile business gets more profitable when jobs sit near each other, and advertising can help with that in ways people rarely use.",
          "Run tighter campaigns aimed at specific areas rather than one wide one, so you can push harder wherever you already have work booked. If you've got three jobs in one town on Wednesday, that's the week to be advertising there, because a fourth in the same postcode is almost pure profit.",
          "It's also worth mentioning to the customer while you're there. Somebody happy with the work will often tell a neighbour, and a line as simple as saying you're back in the area next week does more than any advert.",
        ],
      },
      {
        heading: "Don't skip the Google side",
        paragraphs: [
          "A lot of mobile businesses assume a Google Business Profile isn't for them because they've no shopfront. It is, and it's set up differently.",
          "Google lets you register as a service-area business, which means you list the areas you cover instead of publishing an address, and your home address stays hidden. That option exists precisely for businesses like yours.",
          "Worth doing, because people searching for a mobile service near them are the warmest enquiries you'll get. They've already decided they want somebody to come to them and they're looking for who. That's a much shorter conversation than persuading somebody scrolling through Instagram, and it costs nothing but the time to set it up.",
        ],
      },
    ],
  },
  {
    slug: "planning-a-marketing-budget-for-the-year-ahead",
    title: "Planning a Marketing Budget for the Year Ahead",
    description:
      "Most small businesses don't have a marketing budget, they have a reaction to how the month went. Here's how to set a real one and split it across the year.",
    publishedAt: "2026-09-26",
    keywords: [
      "small business marketing budget UK",
      "how much should I spend on marketing",
      "annual marketing budget planning",
      "marketing budget allocation small business",
    ],
    sections: [
      {
        paragraphs: [
          "Ask most small business owners what their marketing budget is and the honest answer is that it depends how last month went. Busy month, spend a bit more. Quiet month, switch things off.",
          "Which is understandable and completely backwards. You cut the thing that fills the diary at precisely the moment the diary is empty, then wonder why the following month is also quiet.",
          "A real budget isn't a bigger number. It's a decision made in advance so that a slow February doesn't make it for you.",
        ],
      },
      {
        heading: "Start with what a customer is worth",
        paragraphs: [
          "Before any percentages or benchmarks, work out two numbers.",
          "What do you make on an average job, after the cost of doing it? Not the invoice value, what's actually left. And how many times does a typical customer come back, if they do at all?",
          "Multiply those together and you have what a customer is genuinely worth to you. That number decides everything else. A business making £60 a customer and a business making £900 a customer should not be planning the same way, and most budget advice ignores that completely.",
          "If a customer is worth £900 over two years, spending £120 to get one is obviously sensible. If a customer is worth £60, it obviously isn't. You cannot have the budget conversation until you know which business you are.",
        ],
      },
      {
        heading: "The percentage rule is a sanity check, not a plan",
        paragraphs: [
          "You'll see a rule of thumb that a business should spend somewhere around five to ten percent of revenue on marketing, more if it's trying to grow quickly.",
          "It's a reasonable sense check and a terrible plan. It tells you whether your number is wildly out, and nothing else. Plenty of businesses sit well outside that range for good reasons, and a percentage of revenue says nothing about whether the money you're spending is working.",
          "Use it once, to see whether you're an order of magnitude off. Then go back to the customer value maths, which is the one that actually decides anything.",
        ],
      },
      {
        heading: "Splitting it across what you're buying",
        paragraphs: [
          "The second question is what the money is spread across, and the common mistake is putting all of it into advertising because that's the part that feels like marketing.",
          "A workable shape for most small businesses looks roughly like this. The largest share goes to whatever brings enquiries in now, usually paid advertising, because it's the part that produces results this month. A meaningful second slice goes to the things that compound, so SEO, your Google listing, content, the work that costs the same whether it produces one enquiry or fifty. A smaller amount covers the foundations, meaning your website, tracking and the system that holds your leads. And something is held back for testing.",
          "The exact percentages matter less than making sure the second category isn't zero. Businesses that put everything into ads are renting their customers, and the day they stop paying, it all stops. The compounding work is slow and dull and it's what makes you less dependent on the advertising over time.",
        ],
      },
      {
        heading: "What people forget to budget for",
        paragraphs: [
          "These are the ones that turn up unplanned and get taken out of the ad budget, which is the worst place to take them from:",
        ],
        bullets: [
          "Your website not lasting forever. Something needs rebuilding or seriously updating every few years, and it's cheaper to plan for than to panic about",
          "Photography and video. Even if you film it yourself, there's time in it, and the creative wears out and needs replacing",
          "The software. CRM, email, scheduling, call tracking. Individually small, collectively not",
          "Your own time, or somebody's. Unanswered enquiries cost more than any line on this list",
          "The quiet season, which is when you need the advertising most and have the least appetite for it",
        ],
      },
      {
        heading: "Plan by month, not by year",
        paragraphs: [
          "A budget divided evenly by twelve ignores two things that are entirely predictable.",
          "The first is your own seasonality. Most businesses have months where the work arrives on its own and months where the phone doesn't ring. Spending the same in both is a waste at one end and a missed opportunity at the other. Generally you want to spend ahead of your busy period rather than during it, because there's a gap between somebody seeing an advert and booking.",
          "The second is that advertising isn't the same price all year. Costs climb through November as retail budgets flood the auction, and late January is usually among the cheapest weeks there are. If you have any flexibility about when you push, that's worth planning around rather than discovering.",
        ],
      },
      {
        heading: "Keep something back for testing",
        paragraphs: [
          "Set aside a slice, maybe a tenth, for things you're not sure about. A channel you haven't tried, a different offer, a new format.",
          "The point isn't that these will work. Most won't. The point is that a business spending one hundred percent of its budget on what worked last year is one algorithm change away from a problem, and will have no idea what to do next because it hasn't tried anything in eighteen months.",
          "Treat that slice as the cost of finding out, and judge it over a year rather than a month.",
        ],
      },
      {
        heading: "Then actually review it",
        paragraphs: [
          "Put three dates in the diary to look at the numbers properly. Not to panic in a quiet month, but to ask whether what you assumed at the start is still true.",
          "Has the cost of getting a customer moved? Is a channel that was working still working? Has what a customer is worth changed, because if it has, everything downstream of it changes too.",
          "A budget you set in September and never look at again is only slightly better than not having one. The value is in the decision being deliberate, and in being able to see, at the end of the year, what the money actually bought you.",
        ],
      },
    ],
  },
  {
    slug: "what-to-actually-film-video-ideas-local-business",
    title: "What to Actually Film: Video Ideas for a Local Business",
    description:
      "Knowing how to film is the easy part. Here are the things worth pointing a camera at, the ones that always work, and the ones nobody watches.",
    publishedAt: "2026-09-25",
    keywords: [
      "video content ideas small business UK",
      "what to post on Instagram for business",
      "content ideas for local business",
      "social media video ideas trades",
    ],
    sections: [
      {
        paragraphs: [
          "Getting decent footage out of a phone is mostly solved. Light from the right direction, hold it still, watch the sound, film vertically.",
          "The harder question is what to point it at. Most businesses that stop posting don't stop because the videos looked bad. They stop because they opened the camera, couldn't think of anything, and put the phone back in their pocket.",
        ],
      },
      {
        heading: "The principle everything else follows from",
        paragraphs: [
          "Film the work, not yourself talking about the work.",
          "Anyone can say they're thorough. Nobody can fake ninety seconds of the actual job being done properly. The footage is the proof, and it's the one thing a competitor can't copy from your website.",
          "This is also why the desk-and-chair video underperforms. You sitting in an office explaining your values looks exactly like every other business doing the same thing. You doing the skilled part of your job, with your hands, in your actual workshop, does not.",
        ],
      },
      {
        heading: "Things worth filming, in rough order of usefulness",
        paragraphs: [
          "None of these need a plan. Most of them are twenty seconds long:",
        ],
        bullets: [
          "The finished job, filmed properly. Walk around it slowly, get close on the detail you're proud of. This is the single most reusable thing you own",
          "The moment something changes. Paint going on, a machine starting, the dirt lifting, the piece fitting. People will watch a satisfying process far longer than they'll watch a person",
          "The bit customers never see. The prep, the masking, the measuring, the checks. Half your value is in the work nobody's aware you do, and filming it is how they find out",
          "Answering a question you get asked every week. Film yourself saying it once and you've got a video plus something useful for your website",
          'The mistake you keep fixing for other people. Anything that starts with "this is what happens when" holds attention, and it quietly makes the case for using someone who knows what they\'re doing',
          "The tools or kit, if yours are better than average. Specialist equipment is a credibility argument that doesn't sound like boasting",
          "The team doing normal things. Not a staged team photo. Someone concentrating, someone laughing at something, the place looking busy",
          "A customer reacting, with their permission. Nothing you write about your service is worth as much as ten seconds of somebody's face when they see it finished",
        ],
      },
      {
        heading: "Before and after, and the one rule to know",
        paragraphs: [
          "For most trades this is the best format there is. Cars, kitchens, driveways, gardens, bodywork, upholstery. Split screen or a straight cut, and the video makes its own argument.",
          "One rule worth knowing before you run it as an advert. Meta prohibits before-and-after imagery for body and health outcomes, so weight, skin, cosmetic procedures and similar are out, and ads using them get rejected. That restriction is about the human body. A filthy kitchen becoming a clean one, or a scratched panel becoming a straight one, is entirely fine.",
          "If you are in a sector where the restriction applies, film the process and the environment instead. The clinic, the equipment, the care taken. It's slower to convince people but it doesn't get your account in trouble.",
        ],
      },
      {
        heading: "What nobody watches",
        paragraphs: ["Worth knowing so you don't waste the effort:"],
        bullets: [
          "Logo animations. Nobody has ever stayed for one",
          "Long introductions. If the first eight seconds are you saying hello and explaining who you are, most people are gone before the content starts",
          "National days and generic calendar posts. Unless it's genuinely relevant to what you sell, it's filler and it reads as filler",
          "Stock footage of someone else's business. People can tell immediately, and it makes everything around it less believable",
          "Anything longer than it needs to be. If it's a thirty second idea, thirty seconds is the right length",
        ],
      },
      {
        heading: "Make it a habit rather than a project",
        paragraphs: [
          "The businesses that end up with a decent library don't schedule filming days. They take fifteen seconds of whatever they're doing, most days, and sort through it later.",
          "Keep a folder on your phone and drop everything in it. You won't use most of it and that's fine. A week where you shot six clips and two are usable is a good week.",
          "The reason it matters is that ad creative wears out. The same image in front of the same audience for three months stops working, and the only real defence is having more to swap in. A business with forty clips sat in a folder can keep testing. A business with two has to keep paying more for the same result.",
        ],
      },
      {
        heading: "If you only do one thing",
        paragraphs: [
          "Film the next job you finish that you're genuinely pleased with. Walk around it, get close on the good bit, keep it under thirty seconds.",
          "That single clip will outperform anything you could write, and you'll be able to use it in an advert, on your website, on your Google profile and in a reply to a customer asking what you do. One piece of footage, four jobs.",
        ],
      },
    ],
  },
  {
    slug: "google-posts-the-free-feature-nobody-uses",
    title: "Google Posts: The Free Feature Almost Nobody Uses",
    description:
      "Your Google Business Profile lets you publish updates that show up in search results. It costs nothing, takes five minutes, and most local businesses ignore it.",
    publishedAt: "2026-09-24",
    keywords: [
      "Google Business Profile posts",
      "how to use Google Posts",
      "Google Business Profile updates UK",
      "local business Google listing tips",
    ],
    sections: [
      {
        paragraphs: [
          "For most local businesses, the Google Business Profile gets seen more often than the website does. Somebody searches, the panel appears with the phone number and the opening hours, and they ring. They never visit the site at all.",
          "Inside that profile is a posting feature. You can publish short updates with a photo and a button, and they appear on your profile in Search and Maps. It is free, it takes a few minutes, and the overwhelming majority of local businesses have never used it once.",
        ],
      },
      {
        heading: "What they actually are",
        paragraphs: [
          "A post is a short update attached to your profile. A photo, a bit of text, and usually a button that sends people somewhere useful.",
          "They show up in the Updates section of your profile when somebody looks you up, and depending on how Google is displaying things that week, sometimes higher up than that. They are designed to be recent, so older posts drop back over time rather than sitting there forever.",
          "You write them in the Google Business Profile app or through the profile management screen in Search. There's no approval queue for most things, so a post goes live within minutes.",
        ],
      },
      {
        heading: "The three kinds, and when each is right",
        paragraphs: [
          "Google gives you a few post types and they behave differently:",
        ],
        bullets: [
          "Update, the general one. New work, a change in what you offer, something you've finished. Use this for most things",
          "Offer, which carries a start and end date and displays the deal more prominently. Use it for anything genuinely time-limited, and only when it really is",
          "Event, also with dates attached. Useful if you run open days, demo days, or anything people can turn up to",
        ],
      },
      {
        heading: "Do they help you rank? An honest answer",
        paragraphs: [
          "You'll find plenty of articles claiming posting weekly lifts you up the map pack. Google has never confirmed that posts are a ranking factor, and anybody stating it as fact is guessing.",
          "What is true is more useful anyway. Posts take up space on your profile, and a profile with recent activity looks like a business that's open and busy rather than one that might have closed. If somebody is deciding between you and two competitors while looking at three profiles side by side, the one showing work from last week has an advantage that has nothing to do with algorithms.",
          "So post because it helps the person deciding, not because you've been promised a ranking. If there's a ranking benefit as well, that's a bonus you didn't pay for.",
        ],
      },
      {
        heading: "What to actually post",
        paragraphs: [
          "The blank box is where most people give up. It doesn't need to be clever:",
        ],
        bullets: [
          "A job you've just finished, with a photo. This is the easiest and the best one, and you could do it every week for a year without running out",
          "A question customers ask constantly, answered in three sentences. It's useful, and it's the sort of thing people are searching for anyway",
          "Something genuinely seasonal. Winter checks, Christmas closing dates, availability before a busy period",
          "A new service, a new piece of kit, or an area you've started covering",
          "An award, an accreditation or a qualification somebody on the team has earned",
          "Your actual opening hours over a bank holiday, which people search for and rarely find",
        ],
      },
      {
        heading: "Use the button",
        paragraphs: [
          "Most posts you'll see have no button on them at all, which wastes the most valuable part.",
          "You can attach a call to action: Call now, Book, Learn more, Order online, Sign up. Pick the one that matches what you actually want to happen. For a trade or a garage that's usually Call now. For anything with a diary, Book.",
          "If you're sending people to the website, send them to the specific page rather than the homepage. Somebody reading about a respray should land on the respray page, not be asked to go and find it.",
        ],
      },
      {
        heading: "Keep it realistic",
        paragraphs: [
          "Once a week is plenty and once a fortnight is fine. A business posting every day on here is solving a problem nobody has.",
          "The thing that actually kills it is starting enthusiastically, posting four times in a fortnight and then stopping for eight months. A profile whose most recent update is from last spring looks worse than one that never posted at all.",
          "The practical version is to take a photo whenever you finish something you're pleased with, and write two lines about it while you're stood there. Five minutes, no editing, no planning. Do that most weeks and your profile will be better maintained than almost every competitor you have.",
        ],
      },
    ],
  },
  {
    slug: "setting-up-click-to-whatsapp-ads",
    title: "Setting Up Click-to-WhatsApp Ads: A Walkthrough",
    description:
      "No form, no landing page, just a conversation. Here's what you need before you start, how to set the campaign up, and the tracking problem nobody warns you about.",
    publishedAt: "2026-09-23",
    keywords: [
      "how to set up WhatsApp ads Meta",
      "click to WhatsApp campaign",
      "WhatsApp Business ads UK",
      "click to message ads setup",
    ],
    sections: [
      {
        paragraphs: [
          "A click-to-WhatsApp ad does what it says. Somebody taps it and WhatsApp opens with a message already typed out, ready to send to you.",
          "No form to fill in, no landing page to load, no waiting for a callback. For a lot of local businesses it produces more enquiries than anything else, because it removes almost every reason somebody might not bother. It also creates a problem most people don't see coming, which we'll get to.",
        ],
      },
      {
        heading: "What you need before you start",
        paragraphs: [
          "Get these in place first. Half the frustration with these campaigns comes from trying to set the ad up before the plumbing exists.",
        ],
        bullets: [
          "A WhatsApp Business account, which is a free app and separate from normal WhatsApp",
          "A phone number that isn't already on a personal WhatsApp. A number can only live on one WhatsApp account at a time, so a lot of people need a second SIM",
          "A Facebook Page for the business, with the WhatsApp account connected to it",
          "The WhatsApp account added to your Business Manager so the ad account can actually use it",
          "Someone who will genuinely answer messages during the working day",
        ],
      },
      {
        heading: "Setting the campaign up",
        paragraphs: [
          "Meta moves this interface around regularly, so treat the exact wording as a guide rather than gospel. The shape of it stays the same.",
          "Create a campaign and choose an objective that allows messaging as a destination. In the ad set, set the destination to WhatsApp rather than your website, and pick the WhatsApp account you connected earlier. If it isn't in the list, the connection between the Page and the WhatsApp account hasn't been made properly, and that's what to go and fix.",
          "The rest is a normal campaign. Audience, budget, placements left on automatic, creative. The only real difference is where the button sends people.",
        ],
      },
      {
        heading: "The pre-filled message does the qualifying",
        paragraphs: [
          'You get to write the message that appears in the chat box before someone sends it. This is the most useful part of the whole setup and most businesses waste it on something like "Hi, I\'d like more information."',
          "Because it's lower friction than a form, these ads get you more enquiries, and some of them will be people who weren't really thinking. The pre-filled message is your filter.",
          "Write it so sending it tells you something useful. Something like \"Hi, I'm interested in a respray, my car is a\" makes people finish the sentence, and the ones who can't be bothered are the ones you didn't want. You can also use it to sort enquiries, so a message starting with the service name means you can tell at a glance what somebody wants.",
          "Keep it short and keep it natural. People can edit it before sending, and they will if it reads like a robot wrote it.",
        ],
      },
      {
        heading: "The tracking problem nobody warns you about",
        paragraphs: [
          "Here's the part that catches businesses out. The conversation happens inside WhatsApp, which means your website tracking never sees it. Your Pixel isn't there. Analytics isn't there.",
          "Meta will tell you how many conversations started, and that's genuinely useful, but a started conversation is not a customer. Some of those people asked a price and vanished. You will have no automatic record of which ones booked.",
          "So you have to create the record yourself. At the simplest level that means writing down, every week, how many of those conversations turned into paid work. It's tedious but it beats guessing.",
          "The better answer is routing WhatsApp into a CRM, so every conversation becomes a record you can move through stages and report on. That's the difference between knowing you got forty messages and knowing you got nine jobs worth eleven hundred pounds. Without it, you're optimising a campaign on a number that doesn't mean what you want it to mean.",
        ],
      },
      {
        heading: "Answering them is the whole game",
        paragraphs: [
          "These ads create an expectation of a quick reply. It's a messaging app, so people assume they're messaging a person who's there.",
          "An enquiry answered in ten minutes and the same enquiry answered the next morning are not the same enquiry. By the morning they've messaged two of your competitors, and the one who replied first is already quoting.",
          "Set up the away message and the greeting in the WhatsApp Business app so nobody is met with silence outside hours. Save some quick replies for the questions you answer constantly. And be realistic before you launch: if there's genuinely nobody to answer messages during the day, a form and a callback might serve you better than a channel that promises immediacy you can't deliver.",
        ],
      },
      {
        heading: "When not to bother",
        paragraphs: [
          "These aren't right for everything, and it's worth being honest about it up front.",
          "If you need a lot of detail before you can quote, a form that asks the questions properly will save everyone time. If several people need to see and answer the same enquiries, the basic WhatsApp Business app will start creaking and you'll want the API with something sitting on top of it. And if your sales process genuinely needs a phone call, sending people to a chat just adds a step before the call happens anyway.",
          "But for a business where somebody has their phone in their hand all day and the work is quoted quickly, it's hard to beat. It puts the enquiry in the place people already spend their time, and it asks almost nothing of them to get started.",
        ],
      },
    ],
  },
  {
    slug: "reels-feed-or-stories-where-should-your-ad-run",
    title: "Reels, Feed or Stories: Where Should Your Ad Actually Run?",
    description:
      "Most businesses pick placements by guessing which one they like best. Here's what each one actually is, and why choosing manually usually costs you more.",
    publishedAt: "2026-09-22",
    keywords: [
      "Instagram Reels ads vs feed",
      "Meta ad placements explained",
      "automatic placements Facebook ads",
      "where to run Instagram ads",
    ],
    sections: [
      {
        paragraphs: [
          "When you build a campaign, Meta asks where you want the ad to appear. Feed, Reels, Stories, Explore, Messenger, and a few places you've probably never heard of.",
          "Most people answer this by thinking about where they personally spend their time. That's the wrong question, and answering it usually makes the campaign more expensive than leaving it alone would have.",
        ],
      },
      {
        heading: "What the placements actually are",
        paragraphs: [
          "Worth being clear on the main ones before deciding anything:",
        ],
        bullets: [
          "Feed, the scrolling posts on Facebook and Instagram. Square or slightly tall, and the most familiar format to almost everyone",
          "Reels, full-screen vertical video that plays automatically as people swipe. The fastest-growing place attention has moved to",
          "Stories, full-screen vertical between people's story updates. Tapped through quickly, so it rewards getting to the point",
          "Explore, the Instagram discovery grid, where people are actively browsing rather than catching up with people they follow",
          "Messenger and Inbox, ads that appear inside the messaging apps rather than in a feed",
          "Audience Network, which isn't Meta at all. These are ads placed on third-party apps and websites, which is where most of the complaints about junk clicks come from",
        ],
      },
      {
        heading: "Why picking manually usually costs more",
        paragraphs: [
          "Meta's system is running an auction across every placement at once, in real time, for every single person. It knows that reaching one person is cheap on Reels this afternoon and that reaching another is cheaper in the feed.",
          "When you switch placements off, you take those options away. The system still has to find your customers, but now it has to find them in a smaller, more contested space. In practice that tends to raise the price rather than improve the quality.",
          "So the default answer, for most small businesses most of the time, is to leave placements on automatic and spend your energy on the creative instead. The exception is worth knowing about, though.",
        ],
      },
      {
        heading: "When it is worth restricting",
        paragraphs: [
          "There are a few real reasons to turn something off, and they're specific rather than a matter of taste.",
          "Audience Network is the one most often worth excluding, at least while you're testing. Because those ads appear inside other people's apps, a share of the clicks are accidental, particularly from games. If your reports show a placement producing plenty of clicks and almost no enquiries, that's usually where it's coming from.",
          "The other honest reason is creative you can't make work everywhere. If all you have is one landscape video, forcing it into Reels will look bad, and a bad ad in a good placement is still a bad ad. But the right fix there is better creative, not a narrower campaign.",
          "What isn't a good reason is disliking a placement personally. Your customers are not you, and the data will tell you far more than your instinct does.",
        ],
      },
      {
        heading: "Make one piece of creative work in all of them",
        paragraphs: [
          "This is where the effort should go, because it lets you leave everything switched on without anything looking wrong.",
          "Film vertically at 9:16, which covers Reels and Stories, and keep the important content in the middle of the frame so a square or 4:5 crop for the feed doesn't cut anything off. Assume the top and bottom fifth of a vertical ad will have buttons over it, so no text, no logo and no phone number down there.",
          "Meta will let you upload a different version for different placements, and it's worth doing for anything you're spending real money behind. A vertical cut for Reels and Stories, a 4:5 cut for the feed. Ten minutes of work that stops your ad looking like it was made for somewhere else.",
        ],
      },
      {
        heading: "Read the report before you change anything",
        paragraphs: [
          "Your ads report can be broken down by placement, and this is the only thing that should drive the decision. It shows what each one cost you and what each one produced.",
          "Be careful reading it too early, though. A placement that spent £4 and got no enquiries hasn't told you anything yet. Give it enough spend that the number means something before you act on it, and judge it on cost per enquiry rather than cost per click.",
          "One thing that surprises people: the placement that gets the most engagement is often not the one that produces the most customers. Reels can rack up views that go nowhere while a quieter feed placement books the work. Views are not the point, and the report will show you that if you look at the right column.",
        ],
      },
      {
        heading: "The short version",
        paragraphs: [
          "Leave placements on automatic. Make creative that works vertically and crops safely. Check the placement breakdown after it's had enough budget to be meaningful, exclude Audience Network if the numbers say so, and otherwise let the system do the job it's better at than you are.",
          "The time you'd spend agonising over where the ad runs is much better spent on what the ad actually says and shows.",
        ],
      },
    ],
  },
  {
    slug: "meta-instagram-ads-for-retail-ecommerce",
    title: "Meta & Instagram Ads for Retail and E-commerce",
    description:
      "Selling a product is a different job to selling a service. Here's what changes when the advert is the product, and why most small stores get retargeting wrong.",
    publishedAt: "2026-09-21",
    keywords: [
      "Instagram shopping ads UK",
      "Facebook ads for online store",
      "ecommerce ads agency UK",
      "retargeting for small online shop",
    ],
    sections: [
      {
        paragraphs: [
          "Most advertising advice is written for service businesses. Generate an enquiry, answer it quickly, book the job. Retail doesn't work like that.",
          "There's no enquiry to answer. There's a product, a price, and a decision that happens in about four seconds. Which changes what you advertise, how you measure it, and where the money actually goes.",
        ],
      },
      {
        heading: "The product is the advert",
        paragraphs: [
          "In a service business you're selling something nobody can see, so the words do the persuading. In retail the opposite is true. People can see exactly what they're buying, and no amount of copy will rescue a bad photograph.",
          "Which means the budget that would go on clever writing should go on getting the product photographed properly. Clean, well lit, and ideally in use rather than floating on a white background. A jumper on a person outdoors sells better than the same jumper laid flat, because one shows you what owning it looks like and the other shows you a jumper.",
          "The written part still matters, but its job is narrower. Answer the questions that stop the purchase. What does it cost to deliver, how long does it take, and what happens if it's wrong.",
        ],
      },
      {
        heading: "Retargeting is where the money is",
        paragraphs: [
          "Almost nobody buys the first time they see a product from a shop they've never heard of. They look, they think about it, they get distracted, and that's the end of it unless you show up again.",
          "Advertising to people who have already visited your site or viewed a product is the cheapest traffic you will ever buy. They already know who you are, so you're not paying to introduce yourself twice.",
          "The mistake small stores make is treating retargeting as something to switch on later once the main campaigns are working. It should be the first thing running, because it's the part that turns browsing into buying. If your budget is tight, being seen by a hundred people who already looked is worth more than being seen by a thousand who haven't.",
        ],
      },
      {
        heading: "Your tracking has to carry purchase values",
        paragraphs: [
          "This is where retail differs most, and where a lot of small stores are quietly losing money.",
          "A service business can get away with counting enquiries. All enquiries are roughly equal. In retail they are not. A £12 order and a £400 order are completely different outcomes, and if your tracking only records that a purchase happened, the system optimises towards whatever is easiest to sell rather than whatever is most profitable.",
          "So the purchase value needs to be sent through with the event, and the Conversions API needs to be set up alongside the pixel rather than instead of it. Browser tracking alone loses a meaningful share of purchases to ad blockers and privacy settings, and every purchase it loses is one the system never learns from.",
          "If you're on Shopify or WooCommerce this is mostly configuration rather than development. It's worth doing properly before you scale the spend, not after.",
        ],
      },
      {
        heading: "What to actually advertise",
        paragraphs: [
          "Not everything in the catalogue deserves budget. A few things reliably work better than the rest:",
        ],
        bullets: [
          "Your best seller, not your favourite. The thing that already sells without help is the easiest thing to sell with help",
          "A first purchase that leads somewhere. If someone who buys once usually comes back, you can afford to be far more aggressive on the first order",
          "Bundles and sets, which raise the order value without raising what it costs you to get the sale",
          "Anything with a genuine deadline, like a seasonal line or limited stock. Real scarcity works and invented scarcity gets noticed",
          "New arrivals to people who already bought from you, which is close to free money and most shops never do it",
        ],
      },
      {
        heading: "The Q4 problem",
        paragraphs: [
          "Retail feels the November cost rise harder than anyone, because retail is what causes it. Every store in the country turns their budget up at once and the auction gets expensive.",
          "The practical answer is to build your audiences in September and October while they're cheap. Get people onto your site, into your video view audiences, onto your customer list. Then in November you are advertising to people who already know you, at a point when reaching strangers costs the most it will all year.",
          "Businesses that start thinking about Christmas in November pay the most for the worst results. It is genuinely a planning problem rather than a budget one.",
        ],
      },
      {
        heading: "Be honest about the maths",
        paragraphs: [
          "Retail lives or dies on margin, and advertising only works if there's room in the price for it.",
          "Work out what you actually make on an order after the cost of the goods, the payment fees, the packaging and the postage. That number, not the order value, is what you have to spend acquiring a customer. Plenty of small stores discover the sum doesn't work at their current price, and the fix is the pricing or the average order value rather than the advertising.",
          "The exception is when customers come back. If a first order regularly turns into three, you can spend everything you make on the first one and still be well ahead. But that's a decision to make deliberately with numbers in front of you, not a hope to run on.",
        ],
      },
    ],
  },
  {
    slug: "how-to-film-ad-videos-on-your-phone",
    title: "How to Film Ad Videos on Your Phone Without Them Looking Cheap",
    description:
      "You don't need a videographer. You need light, a steady phone and clean audio. Here's what separates phone footage that sells from phone footage that doesn't.",
    publishedAt: "2026-09-20",
    keywords: [
      "how to film Reels for business",
      "phone video ads small business",
      "filming video ads on iPhone",
      "video content tips small business UK",
    ],
    sections: [
      {
        paragraphs: [
          "The phone in your pocket shoots better video than a professional camera did fifteen years ago. That part is settled. What isn't settled is whether the footage you get out of it looks like a business that knows what it's doing, or a business that filmed something in a hurry.",
          "The difference has almost nothing to do with the phone. It comes down to four or five things that cost nothing and take a few minutes to get right.",
        ],
      },
      {
        heading: "Light does most of the work",
        paragraphs: [
          "If you fix one thing, fix this. Nearly every video that looks cheap looks cheap because of lighting, not because of the camera.",
          "The rule is simple: the light goes behind the camera, not behind the subject. Stand facing a window, not with your back to it. Film outdoors in the shade rather than in direct sun, because direct sun makes people squint and throws hard shadows across faces.",
          "Overhead strip lighting in a workshop or salon is the usual culprit. It puts shadows under the eyes and turns skin an odd colour. If that's all you've got, move nearer a door or a window and film there instead.",
          "Early morning and the hour before sunset are genuinely better outdoors, and it's not a myth or a photography affectation. The light is softer and everything looks more expensive.",
        ],
      },
      {
        heading: "Sound is what people actually judge",
        paragraphs: [
          "People will forgive footage that's slightly soft. They will not sit through audio with wind roaring over it or an echo bouncing off a tiled wall.",
          "Assume a fair number of people will watch with the sound off, so caption anything important. But assume the rest have it on, and make it bearable for them.",
          "Get the phone closer to whoever is speaking, or use the wired earphones you already own as a microphone. Film indoors when it's windy. Avoid big empty rooms with hard floors, which is where echo comes from. A cheap clip-on microphone costs less than a single day of ad spend and it is the best value thing you can buy for this.",
        ],
      },
      {
        heading: "Hold it still, and hold it upright",
        paragraphs: [
          "Shaky footage reads as amateur faster than almost anything else. You don't need a gimbal. Brace your elbows against your body, or rest the phone on something. If you're walking, walk slowly and keep your knees soft.",
          "Film vertically. Reels, Stories and most of the feed are vertical, and a horizontal video shown in a vertical space either gets cropped badly or sits in the middle of the screen with black bars, which looks like it was made for somewhere else and reposted.",
          "If you think you might want the footage for a website or a horizontal placement too, film the same thing twice rather than trying to get one clip to work everywhere.",
        ],
      },
      {
        heading: "Five settings worth fixing once",
        paragraphs: [
          "Most of these you change once and never think about again:",
        ],
        bullets: [
          "Clean the lens. Phones live in pockets and the lens is usually smeared. This single wipe fixes more footage than any setting",
          "Lock the exposure and focus by pressing and holding on your subject before you start. Otherwise the picture brightens and darkens every time something moves",
          "Never use the digital zoom. Walk closer instead — zooming on a phone just crops and degrades the image",
          "Use the rear camera, not the selfie one. It's the better lens on every phone, so use a tripod or hand it to someone rather than filming yourself front-facing",
          "Film in short takes rather than one long one. Ten usable seconds from six attempts beats two minutes you have to hunt through",
        ],
      },
      {
        heading: "Point it at the right thing",
        paragraphs: [
          "Technical quality only matters once you're filming something worth watching. The most common mistake isn't bad footage, it's footage of nothing in particular.",
          "Film the work itself. The before and after of a job, the thing being made, the hands doing the skilled part. Film the moment a customer's face changes when they see the finished result, with their permission. That material is specific to you and nobody else can copy it.",
          "Avoid filming yourself sitting at a desk talking about your values. It's the easiest thing to film and the least interesting thing to watch.",
        ],
      },
      {
        heading: "The first second decides everything",
        paragraphs: [
          "Someone scrolling gives you about a second before they decide. Which means the good bit cannot be at the end.",
          "Start with the most interesting frame you have. Not a logo, not a slow pan into the shot, not you saying hi and introducing yourself. If the best moment is the finished car or the transformation, open on it and explain afterwards.",
          "Whatever you've filmed, watch the first second on your phone with the sound off and ask whether you'd stop. If the answer is no, re-cut it before you pay to put it in front of anyone.",
        ],
      },
      {
        heading: "Good enough, consistently, beats perfect once",
        paragraphs: [
          "A business that films something usable every week ends up with a library of material to test with. A business waiting until it can afford a proper shoot ends up running the same two images for a year and wondering why performance drops off.",
          "Ad creative wears out. The only real defence is having more of it, and the only affordable way to have more of it is to film it yourself. Get the light right, get the sound right, hold it still, and you're most of the way there.",
        ],
      },
    ],
  },
  {
    slug: "q4-advertising-why-costs-rise-in-november",
    title:
      "Q4 Advertising: Why Your Costs Rise in November and What to Do About It",
    description:
      "Meta ad costs climb every year from November as retail budgets flood the auction. Here's why it happens, who it hits hardest, and what to do about it.",
    publishedAt: "2026-09-19",
    keywords: [
      "Facebook ads Christmas costs",
      "Q4 CPM increase UK",
      "Black Friday advertising costs",
      "Meta ads November December budget",
    ],
    sections: [
      {
        paragraphs: [
          "Every year the same message arrives in November. My ads were working fine and now they cost more. Did something break?",
          "Usually nothing broke. You are advertising in the most expensive quarter of the year, and it happens on schedule. Knowing that in September is worth a great deal more than discovering it on the second week of November.",
        ],
      },
      {
        heading: "Why it happens",
        paragraphs: [
          "Meta sells attention at auction. There is a roughly fixed amount of it — people only scroll so much — and the price is set by how many advertisers are bidding for it.",
          "From late October onwards, every retailer in the country turns their budget up. Black Friday, Cyber Monday, Christmas, then the January sales. Businesses that advertise lightly all year suddenly spend heavily for eight weeks, and some of them are willing to lose money on the first sale because they expect to make it back over the following year.",
          "More bidders, same attention, higher price. That's the whole mechanism. It isn't Meta charging more, and it isn't your account being penalised.",
        ],
      },
      {
        heading: "Who it actually hits",
        paragraphs: [
          "The instinct is to think this only matters if you sell products. It doesn't.",
          "A plumber in Leeds is not competing with a national retailer for customers, but they are competing for the same three seconds of the same person's scroll. The auction doesn't care that your businesses are unrelated. If a clothing brand is willing to pay more to reach a 34-year-old woman in Leeds than you are, they get the placement.",
          "That said, the effect isn't even. Businesses selling gifts, hospitality and anything people buy for Christmas usually find demand rises enough to cover the higher cost. Businesses selling something nobody buys in December — commercial contracts, house moves, anything B2B — can face higher prices without the matching lift in interest.",
        ],
      },
      {
        heading:
          "A higher cost per thousand is not the same as a worse campaign",
        paragraphs: [
          "This is the part most people get wrong, and it leads to campaigns being switched off that were doing fine.",
          "Cost per thousand impressions going up only tells you what it costs to be seen. It says nothing about what happens next. In December people are often in more of a buying mood than they are in February, so the percentage who act on an ad can rise at the same time the price does.",
          "Which means your cost per enquiry might stay flat, or even improve, while the headline cost looks alarming. Judge the campaign on what a customer costs you, not on what an impression costs you. If you don't know what a customer costs you, that is the problem to fix before November, not the CPM.",
        ],
      },
      {
        heading: "What to do about it",
        paragraphs: [
          "None of this is a reason to panic. It is a reason to plan:",
        ],
        bullets: [
          "Get your tracking right now, not in November. Going into the most expensive quarter of the year unable to tell which ads produce customers is an expensive way to learn",
          "Build your retargeting audiences early. Reaching somebody who already visited your site is far cheaper than reaching a stranger, and October is when you should be filling that pool",
          "Decide your ceiling in advance. Work out the most you can pay for a customer and still be happy, write it down, and hold to it when costs move",
          "Expect to pay more per enquiry and budget for it rather than being surprised. A plan that only works at October prices isn't a plan",
          "Refresh your creative before the rush. Ad fatigue arrives faster when everybody's feed is busier, and running the same image for eight weeks will cost you",
          "Shift some weight to the channels where demand is already there. Search and your Google listing don't work on the same auction, and people looking for you directly are less affected by any of this",
        ],
      },
      {
        heading: "The case for not going quiet",
        paragraphs: [
          "Plenty of small businesses respond by switching everything off until January. Sometimes that's the right call, particularly if you sell something nobody is thinking about in December.",
          "But there's a cost to it that doesn't appear on any report. Campaigns that stop and restart go back through a period of finding their feet, so you pay twice — once in the quiet months for the pause, and again in January while the system relearns who to show your ads to.",
          "A common middle ground is to keep something running at a reduced budget through the expensive weeks, so the account stays warm and your audiences stay current, then scale back up when prices fall. What actually suits you depends on your margins and your seasonality, which is a conversation worth having in October rather than a decision made in a panic.",
        ],
      },
      {
        heading: "And then January",
        paragraphs: [
          "The flip side of all this is that the retail budgets go away as quickly as they arrived. Late January and February are usually among the cheapest weeks of the year to advertise, because half the businesses that were bidding against you have spent their money and gone quiet.",
          "If you have flexibility about when you push, that's when to push. Planning for it now means you have budget left to take advantage of it, rather than having spent everything competing in the one quarter where the competition was fiercest.",
        ],
      },
    ],
  },
  {
    slug: "why-your-website-needs-a-thank-you-page",
    title: "Why Your Website Needs a Proper Thank You Page",
    description:
      "A message saying \"thanks, we'll be in touch\" isn't a thank you page. The difference matters for your tracking and for whether the lead goes cold.",
    publishedAt: "2026-09-18",
    keywords: [
      "thank you page conversion tracking",
      "what to put on a thank you page",
      "lead form thank you page",
      "track form submissions Meta Pixel",
    ],
    sections: [
      {
        paragraphs: [
          "Most enquiry forms do the same thing when someone submits them. The form disappears, a line of green text appears saying thanks, and that's the end of it.",
          "It works, in the sense that nothing breaks. But it wastes the single most valuable moment on your entire website, and it makes your advertising harder to measure than it needs to be.",
        ],
      },
      {
        heading: "Tracking needs somewhere to point",
        paragraphs: [
          "The cleanest way to record a conversion is a page that only ever loads after a successful submission. Its own address, reached no other way.",
          "Without one you're relying on an event firing in JavaScript at the moment of submission, which works until something changes on the page and quietly stops. A dedicated page is much harder to break — if someone is on that URL, they submitted the form.",
          "It also gives you a straightforward check. Look at how many people reached the thank you page this month and compare it to how many enquiries actually arrived. If those numbers disagree, your tracking is wrong, and you'd rather find that out now than after three months of decisions based on it.",
          "The common mistake worth avoiding is counting clicks on the submit button instead. That records people who tried, including everyone whose submission failed validation, so it always overstates.",
        ],
      },
      {
        heading: "The moment you're throwing away",
        paragraphs: [
          "Someone who has just submitted an enquiry is more interested in you than they will be at any other point. They've decided, they've typed their details, and they're sitting there with your website open.",
          "Then most businesses show them a line of text and let them leave.",
          "That's the moment to do something useful with. Not to sell harder — they've already said yes to talking — but to make the next step easier and to stop them drifting.",
        ],
      },
      {
        heading: "What to actually put on it",
        paragraphs: [
          "Keep it short. This is a page people read for fifteen seconds:",
        ],
        bullets: [
          'Confirmation it worked, and what happens next in plain words. "We\'ve got it. Someone will call you within the hour" beats "thank you for your enquiry"',
          "A realistic timeframe, and then beat it. Saying within 24 hours and ringing in ten minutes is a very good first impression",
          "A way to reach you immediately for anyone impatient — a phone number or a WhatsApp link, because some people will want to talk now",
          "Something to read while they wait. A relevant article or a short guide keeps you in their attention instead of them moving on",
          "A booking link, if you take appointments. Someone willing to book straight away shouldn't have to wait for a call to do it",
        ],
      },
      {
        heading: "It reduces the drift",
        paragraphs: [
          "There's a gap between someone enquiring and someone hearing from you, and things happen in that gap. They enquire with two more businesses. They forget which one they contacted. They change their mind.",
          "A thank you page that sets an expectation narrows that gap. Someone told they'll get a call within the hour is far less likely to fire off three more enquiries in the meantime.",
          "It also cuts the number of people who don't recognise your name when you ring. \"Who's this?\" is a bad start to a conversation, and it happens less when the page told them who would be calling.",
        ],
      },
      {
        heading: "Two technical points",
        paragraphs: [
          "Give it its own address — something like /thank-you — and make sure it can't be reached by wandering around the site. If people can land on it directly, your conversion numbers become fiction.",
          "And keep it out of search results. A thank you page ranking on Google is both useless to searchers and a source of phantom conversions from people who never filled in anything. Marking it noindex takes a minute.",
          "If your site runs on a builder that only offers an inline message, most of them also support redirecting to a page instead. It's usually a setting rather than a rebuild, and it's one of the cheapest improvements you can make to how well you can measure your advertising.",
        ],
      },
    ],
  },
  {
    slug: "meta-instagram-ads-for-barbers-hairdressers",
    title: "Meta & Instagram Ads for Barbers and Hairdressers",
    description:
      "The problem is rarely awareness. It's Tuesday afternoons, empty chairs and clients who don't rebook. Here's what advertising can and can't fix.",
    publishedAt: "2026-09-17",
    keywords: [
      "Facebook ads for barbers UK",
      "Instagram marketing for hairdressers",
      "how to get more clients as a barber",
      "salon advertising ideas UK",
    ],
    sections: [
      {
        paragraphs: [
          "Barbers and salons are among the most natural fits for Instagram there is. The work photographs well, clients genuinely enjoy following the people who cut their hair, and nobody has to be persuaded that the platform is relevant.",
          "Which is why the advertising usually fails for a different reason than in other trades. It isn't that people don't know you exist. It's that the specific problem — a quiet Tuesday, a chair sitting empty at three o'clock — isn't the problem generic advertising solves.",
        ],
      },
      {
        heading: "Advertise the gap, not the shop",
        paragraphs: [
          'Most salon ads say some version of "book now" with a photo of a nice fade. It\'s pleasant and it achieves very little, because it gives nobody a reason to act today rather than whenever they next think about it.',
          "The useful version is specific about the gap you're actually trying to fill. Midweek daytime appointments. A new stylist with availability this month. Late openings on a Thursday.",
          "That's a different message to the same audience, and it converts because it answers a question the person already has — when can I get in — rather than announcing something they already knew.",
        ],
      },
      {
        heading: "People follow the person, not the shop",
        paragraphs: [
          "In this trade the individual is the product. Clients follow their barber between shops, and a salon that advertises only its interior is hiding the thing people actually choose.",
          "So put the staff in the advertising. Someone talking to camera about what they specialise in outperforms a carousel of finished cuts, because the decision being made is whether to trust a stranger with your appearance.",
          "It also helps with the real objection for anyone switching, which isn't price. It's the awkwardness of explaining what you want to someone new. An ad where the stylist explains how a first consultation works removes more hesitation than any discount.",
        ],
      },
      {
        heading: "What the rules allow here",
        paragraphs: [
          "Hair styling sits in a comfortable position. Before-and-after photographs of a haircut or a colour are fine, because the prohibition on before-and-after imagery applies to body and health transformations rather than to a fringe.",
          "Two things do move you into stricter territory. Anything to do with hair loss, scalp conditions or restoration treatments is health, and the rules on unrealistic outcomes and personal attributes apply properly.",
          'And copy aimed at how someone feels about their appearance breaks the personal attributes rule regardless of trade. "Hate your hair?" will get pulled. "Restyles and colour corrections in Leeds" says the same thing to the same people and runs without trouble.',
        ],
      },
      {
        heading: "The discount trap",
        paragraphs: [
          "Half price first cut fills chairs with people who came for half price. A proportion never return at full price, and you've paid twice — once for the advert and once in the discount.",
          "A smaller offer usually works better than a large one. Something modest is enough to prompt a first booking without attracting people whose only interest is the saving.",
          "Better still, offer something that isn't money off. A consultation, a longer first appointment, a product included. It lowers the barrier without teaching anyone that your normal price is negotiable.",
        ],
      },
      {
        heading: "Rebooking decides whether any of it pays",
        paragraphs: [
          "A client who comes once is worth one haircut. The same client every six weeks is worth several hundred pounds a year, and the difference between those two outcomes is almost entirely decided in the shop rather than in the ad account.",
          "The single highest-return habit in this trade is asking people to book their next appointment before they leave the chair. It costs nothing, and it changes what you can afford to spend acquiring someone.",
          "It's also why advertising works better for salons than the numbers first suggest. If a new client is worth twenty pounds you can't spend much finding them. If they're worth four hundred a year, you can spend properly — which is why the businesses that fix rebooking end up advertising more, and the ones that don't conclude advertising doesn't work.",
        ],
      },
    ],
  },
  {
    slug: "retainer-or-per-campaign-how-agencies-charge",
    title: "Retainer or Per Campaign? How Marketing Agencies Charge",
    description:
      "Monthly fee, project price or a percentage of ad spend. Each one changes what the agency is motivated to do, which matters more than the number itself.",
    publishedAt: "2026-09-16",
    keywords: [
      "marketing agency retainer vs project UK",
      "how do marketing agencies charge",
      "Facebook ads management cost UK",
      "percentage of ad spend agency fee",
    ],
    sections: [
      {
        paragraphs: [
          "Ask three agencies what they charge and you'll get three different structures, which makes comparing them almost impossible. One quotes a monthly fee, one quotes per project, one takes a percentage of what you spend.",
          "The number matters less than the structure, because each one points the agency's incentives somewhere different. Worth understanding before you sign anything, and worth asking about directly.",
        ],
      },
      {
        heading: "Monthly retainer",
        paragraphs: [
          "A fixed fee each month for ongoing management. The most common arrangement for paid advertising, and usually the right one.",
          "It fits because advertising isn't a job that finishes. Campaigns need watching, creative fatigues, costs drift, and the work of keeping something running well is continuous rather than a task with an end.",
          "The risk is paying for attention you're not getting. A retainer can quietly become a subscription to monthly reports nobody reads. The protection is simple — ask what actually happens in a normal month, and check the arrangement is rolling rather than a twelve-month tie.",
        ],
      },
      {
        heading: "Per project",
        paragraphs: [
          "A fixed price for a defined piece of work — a website, a campaign built and handed over, a set of creative.",
          "Good when the work genuinely has an end. You know the cost up front and there's nothing ongoing to justify.",
          "It works badly for advertising management, because someone paid to build a campaign and leave has no stake in what it produces afterwards. If a project quote includes running ads, ask what happens in week three when the numbers need acting on.",
        ],
      },
      {
        heading: "Percentage of ad spend",
        paragraphs: [
          "The agency takes a cut of what you spend, often somewhere between ten and twenty percent.",
          "It's common, and it has an obvious problem: the agency earns more when you spend more, whether or not spending more is right for you. The advice to increase budget will always be available and you'll never quite know how disinterested it is.",
          "It can be reasonable at larger budgets where the workload genuinely scales with spend. At small business level it tends to align the wrong things, and a fixed fee is easier to trust — you both want the same outcome, which is more customers rather than more spending.",
        ],
      },
      {
        heading: "Ad spend is not the fee",
        paragraphs: [
          "The thing to be absolutely clear on before agreeing anything: the management fee and the money going to Meta are separate, and the ad spend should go directly from your own account.",
          "That matters for more than accounting. If the ads run through the agency's account you can't see the real numbers, you don't own the campaign history or the audiences you've built, and leaving means starting from nothing.",
          "Your ad account, your payment method, agency given access. Anything else and you're renting something you should own.",
          "So when comparing quotes, establish whether the number includes ad spend. Two quotes of £500 mean completely different things if one is fee-only and the other is everything.",
        ],
      },
      {
        heading: "Questions worth asking",
        paragraphs: [
          "Structure aside, a handful of questions tell you most of what you need to know:",
        ],
        bullets: [
          "Whose ad account does this run in, and who owns it if we part ways?",
          "Is there a minimum term, or is it monthly?",
          "What happens in a normal month, specifically?",
          "Who writes the ads, and how often do they get changed?",
          "What do you report on, and does it include what happened after the lead came in?",
        ],
      },
      {
        heading: "What we do, and why",
        paragraphs: [
          "We charge a fixed monthly fee and take nothing from ad spend, which goes directly to Meta from the client's own account. Plans run monthly with no long-term contract.",
          "The reason is straightforward. A percentage of spend would mean we earn more by recommending you spend more, and that's a conversation neither side can have honestly. A fixed fee means the only way we do better is by you staying, and you only stay if it works.",
          "That's not a claim to be more virtuous than anyone else. It's just a structure where our interests and yours point the same way, which is worth more than any promise about intentions.",
        ],
      },
    ],
  },
  {
    slug: "whatsapp-business-app-vs-api",
    title:
      "WhatsApp Business App vs API: Which Does a Small Business Actually Need?",
    description:
      "Most businesses need the free app and are told they need the API. Here's what each one does, what the API really costs, and when the switch is worth making.",
    publishedAt: "2026-09-14",
    keywords: [
      "WhatsApp Business API small business UK",
      "WhatsApp Business app vs API",
      "WhatsApp for business UK",
      "do I need WhatsApp API",
    ],
    sections: [
      {
        paragraphs: [
          "WhatsApp is how a great many UK customers prefer to contact a business, which makes it worth setting up properly. There are three ways to do it and the differences are badly explained, usually by people selling the most expensive one.",
          "For most small businesses the free option is the right answer for longer than they're led to believe.",
        ],
      },
      {
        heading: "Don't run a business on personal WhatsApp",
        paragraphs: [
          "Plenty do, and it works until it doesn't. There's no business profile, so customers see a personal account. There's no way to hand it to someone else without handing over your phone. And work conversations sit in the same list as your family group.",
          "The bigger issue is that it's not yours in any transferable sense. If the person holding that phone leaves, the customer relationships go with them.",
          "The Business app is free and takes ten minutes. There's no good reason to stay on a personal account.",
        ],
      },
      {
        heading: "What the free Business app gives you",
        paragraphs: ["More than most people realise:"],
        bullets: [
          "A proper business profile with your address, hours, website and a description",
          "Away messages and a greeting for first-time contacts, so nobody is met with silence out of hours",
          "Quick replies — saved answers to the questions you type forty times a week",
          "Labels to sort conversations into new enquiry, quoted, booked and so on",
          "A catalogue for services or products, and linking to your Facebook and Instagram pages",
        ],
      },
      {
        heading: "Where the app runs out",
        paragraphs: [
          "It's built around one business with one number, and that assumption is where the limits come from.",
          "Several people can't work the inbox properly as a team. It doesn't connect to a CRM, so conversations live in the app and nowhere else — no record of what was said when someone leaves, and no way to see that a WhatsApp enquiry became a customer.",
          "Automation stops at away messages and quick replies. You can't trigger a follow-up sequence, or have an enquiry create a record automatically, or send a reminder the day before an appointment.",
          "None of that matters when it's you and your phone. All of it matters when there are three of you and a hundred conversations a month.",
        ],
      },
      {
        heading: "What the API adds, and what it costs",
        paragraphs: [
          "The API isn't an app — it's a connection between WhatsApp and other software, which means you need a platform on top of it. That's usually the real cost rather than WhatsApp itself.",
          "What you get is a shared inbox several people can work, conversations recorded against a contact in your CRM, automated follow-ups and reminders, and the ability to message customers first using approved templates rather than only replying.",
          "Charging is per conversation or message depending on the category, and rates change often enough that anything quoted here would be out of date — check the current rates rather than trusting a figure in an article. The platform sitting on top usually has a monthly fee too.",
          "One practical warning: moving a number from the app to the API isn't casual. Chat history doesn't carry over, and it isn't something to trial on your main business number without planning.",
        ],
      },
      {
        heading: "How to decide",
        paragraphs: [
          "Stay on the app if it's you or one other person answering, you can keep up with the volume, and you're content tracking enquiries elsewhere. This covers most sole traders and small teams, and there's no prize for outgrowing it early.",
          "Move to the API when several people need the same inbox, when enquiries are getting lost because nothing is recorded, or when you genuinely need automated follow-up rather than just wanting it. Volume alone isn't the trigger — disorganisation is.",
          "Worth knowing: click-to-WhatsApp ads work with both. You don't need the API to advertise into WhatsApp, which is the upgrade most often suggested unnecessarily.",
          "The honest test is whether you're losing money to the app's limits. If enquiries are slipping through and nobody can tell you what happened to last month's, the API pays for itself. If you're keeping up fine, it's an expense that solves a problem you haven't got yet.",
        ],
      },
    ],
  },
  {
    slug: "how-to-get-more-google-reviews",
    title: "How to Get More Google Reviews Without Being Annoying",
    description:
      "Most customers will leave a review if asked properly and at the right moment. Here's how to ask, and which shortcuts are actually illegal in the UK.",
    publishedAt: "2026-09-13",
    keywords: [
      "how to ask for Google reviews UK",
      "get more Google reviews small business",
      "asking customers for reviews",
      "Google review strategy local business",
    ],
    sections: [
      {
        paragraphs: [
          "Almost every business owner knows reviews matter and almost none ask for them consistently. It feels like begging, there's never a good moment, and the customer's already paid and gone.",
          "But most people will happily leave one if asked at the right time in the right way. The businesses with two hundred reviews aren't better than the ones with six — they just ask, every time, and have made it take ten seconds.",
        ],
      },
      {
        heading: "Ask at the peak, not later",
        paragraphs: [
          "There's a narrow window where someone is most pleased with you, and it's usually the moment the job finishes. The drive is clean, the hair looks right, the boiler's working again.",
          "By the following Tuesday that feeling has faded into the background and your email is one of forty. The request hasn't got worse — the moment has.",
          "So ask face to face, at the end, while you're still there. A text or email straight after works too, provided it's genuinely straight after rather than whenever someone gets round to it.",
        ],
      },
      {
        heading: "Make it one tap",
        paragraphs: [
          'Every extra step loses people. "Find us on Google and leave a review" means opening Maps, searching, picking the right listing, scrolling — and by step three they\'ve given up, with no bad feeling at all. They just stopped.',
          "Google Business Profile gives you a short link that opens the review box directly. Put it everywhere: in the text you send after a job, in your email signature, on a QR code at the counter, on the invoice.",
          "The ask itself should be plain and short. \"If you've got a minute, a quick Google review really helps us — here's the link\" outperforms anything more elaborate, because it sounds like a person rather than a campaign.",
        ],
      },
      {
        heading: "Three shortcuts to avoid",
        paragraphs: [
          "This is where businesses get themselves into genuine trouble, and two of these are now against the law rather than merely frowned upon:",
        ],
        bullets: [
          "Fake reviews — writing them, buying them, or getting friends to post them is illegal in the UK under the Digital Markets, Competition and Consumers Act 2024, and the CMA can act on it directly",
          "Paying or incentivising without disclosure — offering a discount for a review breaches Google's policies, and undisclosed incentivised reviews fall foul of the same legislation",
          "Review gating — asking customers privately how it went and only sending the Google link to the happy ones. It's explicitly against Google's rules, and it's the one most businesses don't realise is a problem because a lot of software used to do it automatically",
        ],
      },
      {
        heading: "Steady beats bursts",
        paragraphs: [
          "Recency counts. Twenty reviews arriving across the past year says more about a working business than sixty that stopped in 2023, and a sudden cluster after a long silence looks exactly like what it often is.",
          "So a couple a month, continuously, is worth more than thirty in a fortnight followed by nothing. It's also far easier to sustain, because it becomes part of finishing a job rather than a campaign someone has to run.",
          "The practical version: decide who asks and when, and make it a step in the job rather than an extra task. Anything that depends on remembering will stop within a month.",
        ],
      },
      {
        heading: "Reply to everything, especially the bad ones",
        paragraphs: [
          "Replies are visible to every future reader, and they're read more carefully than the reviews themselves.",
          "A measured reply to a poor review does more good than the review does harm. Acknowledge it, give the correction briefly if there is one, and offer to sort it out. Anyone reading is judging how you handle a problem, because that's what they're worried about happening to them.",
          "Arguing does the opposite, however justified you are. The reader has no way to judge who's right and will side with the calmer party every time.",
          "And a perfect five-star average with no dissent at all reads as suspicious to a lot of people. A handful of four-star reviews and a well-handled complaint make the good ones more believable, not less.",
        ],
      },
    ],
  },
  {
    slug: "nap-consistency-local-seo",
    title: "NAP Consistency: The Boring Local SEO Job That Actually Matters",
    description:
      "Your business details are scattered across dozens of sites, and where they disagree Google trusts you less. Fixing it is dull, cheap and genuinely effective.",
    publishedAt: "2026-09-12",
    keywords: [
      "NAP citations UK local SEO",
      "business listings consistency",
      "local SEO citations small business",
      "inconsistent business details Google",
    ],
    sections: [
      {
        paragraphs: [
          "NAP stands for name, address and phone number. It's the least interesting thing in local search and one of the few jobs where an afternoon of dull work produces a genuine improvement.",
          "The problem it solves is simple. Your business details appear on dozens of sites — your own, Google, directories you signed up to years ago, listings you never created at all. Where those details disagree, Google has less confidence it's looking at one real business, and confidence is what local rankings are built on.",
        ],
      },
      {
        heading: "Why the details drift",
        paragraphs: [
          "Almost nobody creates inconsistency deliberately. It accumulates.",
          'You moved premises and updated your website but not the twelve directories. You changed phone provider. Someone wrote "Ltd" on one listing and left it off another. A directory scraped your details from an old source and published a version you\'ve never seen.',
          "None of these feel like a problem individually, and collectively they're why a business that should rank locally quietly doesn't.",
        ],
      },
      {
        heading: "Pick one version and stick to it",
        paragraphs: [
          "Before changing anything, decide the exact format you'll use everywhere. Write it down — this is the reference you'll check every listing against:",
        ],
        bullets: [
          "The trading name exactly as customers know it, and be consistent about whether Ltd is included",
          "The address in one fixed format, including whether it's Street or St, Road or Rd, and how the unit number is written",
          "One phone number. Not the mobile on some listings and the landline on others",
          "The website with or without www, matching whichever your site actually resolves to",
          "The same opening hours, updated in one place when they change",
        ],
      },
      {
        heading: "Where to fix it, in order",
        paragraphs: [
          "Start with Google Business Profile, since it matters most, then your own website — the contact page and the footer, which often disagree with each other on the same site.",
          "After that, work through the big directories, the trade bodies you belong to, your social profiles, and anywhere your business is listed as part of a membership or accreditation. Searching your phone number in quotation marks turns up listings you'd forgotten, and often some you never made.",
          "Old listings from a previous address cause the most damage and are the easiest to miss, because nobody thinks to look for something they don't remember creating. Most directories have a claim or report process for exactly this.",
        ],
      },
      {
        heading: "The trap that catches agencies",
        paragraphs: [
          "Call tracking numbers are worth a specific warning. Putting a different tracking number on your website, your ads and your Google listing tells you which channel produced the call — useful — while quietly destroying the consistency you've just spent an afternoon building.",
          "It's solvable. Most call tracking systems support dynamic insertion, which shows the tracking number to visitors while leaving the real number in the page for anything reading it automatically. Google's own listing has a field for a secondary number, so the primary can stay as your real one.",
          "The point isn't to avoid call tracking — knowing where calls come from is genuinely valuable. It's to set it up so it doesn't undo your local search work, which is what happens when nobody thinks about the two together.",
        ],
      },
      {
        heading: "What to expect from it",
        paragraphs: [
          "Be realistic. Consistent details won't put you top of the local results on their own — categories, reviews and proximity all matter more.",
          "What it does is remove a handicap. It's foundational rather than transformative: the sort of thing that quietly holds a business back without ever announcing itself, and which no amount of work elsewhere fully compensates for.",
          "It's also one of the few marketing jobs that stays done. Reviews need asking for continually and ads need paying for every month. Fix your business details once, remember to update them when something changes, and that's the job finished — which makes an afternoon of tedium a reasonable trade.",
        ],
      },
    ],
  },
  {
    slug: "meta-instagram-ads-for-estate-agents-property",
    title: "Meta & Instagram Ads for Estate Agents and Property Businesses",
    description:
      "Property sits in Meta's housing category, which removes the targeting most agencies reach for first. Here's what actually works inside those rules.",
    publishedAt: "2026-09-11",
    keywords: [
      "Facebook ads for estate agents",
      "Instagram lead ads property UK",
      "property marketing Facebook ads",
      "estate agent social media advertising",
    ],
    sections: [
      {
        paragraphs: [
          "Property is one of the most visual things anyone advertises, which makes social media an obvious fit. It's also one of the few categories where the platform deliberately takes your best targeting tools away.",
          "Most campaigns in this sector fail for that reason rather than anything to do with the properties. The plan was built as though normal targeting rules applied, and they don't.",
        ],
      },
      {
        heading: "Housing is a special ad category",
        paragraphs: [
          "Adverts for property for sale or rent fall into Meta's housing category and have to be declared when you build the campaign. This isn't optional and it isn't a grey area.",
          "Declaring removes a great deal: no age or gender targeting, detailed interest and behaviour targeting heavily restricted, and a wider minimum location radius than a local campaign would normally use.",
          "The rule exists because targeted property advertising has been used to exclude people from neighbourhoods — that's unlawful discrimination under the Equality Act, and the restriction is there to prevent it rather than to inconvenience advertisers.",
          "Running housing ads undeclared is one of the more reliable routes to a restricted ad account. Anyone offering to target first-time buyers by age or investors by interest is either unaware of the category or planning to ignore it, and both end the same way.",
        ],
      },
      {
        heading: "The creative has to do the qualifying",
        paragraphs: [
          "If the targeting can't narrow the audience, the advert must. That sounds like a handicap and mostly isn't — it just moves the work somewhere more useful.",
          'An ad that opens with the town, the property type and the price is invisible to everyone it doesn\'t apply to. "Three-bed semi in Consett, £145,000" needs no interest targeting to find the right person, because the wrong people scroll past without registering it.',
          'This is why specificity matters more in property than almost anywhere. Vague brand advertising — "your local property experts" — has no filtering power at all, and inside a restricted category that\'s fatal.',
        ],
      },
      {
        heading: "Vendors are worth more than buyers",
        paragraphs: [
          "For estate agencies, buyer enquiries are plentiful and cheap. Instructions are scarce and valuable, and most agency advertising spends its budget on the wrong one because listings are easier to post.",
          "Campaigns aimed at people thinking of selling behave differently. The offer isn't a property, it's a valuation, and the honest version works better than the pushy one — what a house like yours recently sold for, how long things are taking locally, what to do before photographs.",
          "Bear in mind the personal attributes rule still applies. Copy that implies knowledge about someone's circumstances — that they're downsizing, divorcing, or struggling — will get pulled. Describe the service, not the situation you imagine they're in.",
        ],
      },
      {
        heading: "If you're advertising investment property",
        paragraphs: [
          "Sourcing businesses and investment-property sellers face everything above plus a second layer, and it's the one that causes real trouble.",
          "Returns figures need a clear basis and appropriate risk warnings. Anything suggesting capital is safe, or that a yield is assured, is a problem under advertising rules and under Meta's prohibition on implying unrealistic economic outcomes — property values fall and tenants leave, and an advert that implies otherwise is a genuine liability rather than a stylistic choice.",
          "It's also worth being clear about what's being sold. A straightforward sale of a physical property is different from anything structured as a managed or fractional arrangement, and the second can bring regulatory obligations that sit well outside a marketing conversation. If there's any doubt, that needs proper advice before a campaign runs, not after.",
        ],
      },
      {
        heading: "The decision takes months, so the follow-up matters more",
        paragraphs: [
          "Nobody buys a house, or an investment property, the week they first enquire. Someone requesting a valuation may sell in nine months. Someone downloading a guide may buy next year.",
          "That makes the follow-up the whole business. A lead that gets one call and then nothing is worth very little; the same lead kept warm for six months is worth a great deal. Guides, market updates and new listings all give you a reason to stay in contact without chasing.",
          "And it doesn't contradict replying quickly. Speed wins the first conversation — property enquiries go to several agents at once, and the first to respond usually gets the viewing. Patience wins the second half. Businesses in this sector need both, and most manage neither.",
        ],
      },
    ],
  },
  {
    slug: "why-your-cost-per-lead-went-up",
    title: "Why Your Cost Per Lead Went Up (and When to Worry)",
    description:
      "Rising lead costs are usually one of five things, and most of them aren't a problem. Here's how to tell a bad fortnight from a campaign that's genuinely failing.",
    publishedAt: "2026-09-10",
    keywords: [
      "Facebook ads cost per lead increasing",
      "why are my Facebook ads more expensive",
      "rising cost per lead Meta",
      "Meta ads performance dropped",
    ],
    sections: [
      {
        paragraphs: [
          "The campaign was producing leads at £8. This week they're £14. Nothing was changed, and the obvious conclusion is that something has broken.",
          "Usually it hasn't. Lead costs move around constantly, and the difference between a normal fluctuation and a genuine problem is mostly a question of how long you look before reacting.",
        ],
      },
      {
        heading: "Check the timeframe before anything else",
        paragraphs: [
          "A single bad week means very little. Small budgets produce small numbers, and small numbers swing wildly — if you get eight leads a week, two quiet days can double your apparent cost per lead without anything having changed.",
          "Compare a month against the previous month rather than this week against last. If the monthly figure is broadly flat, there's nothing to fix and the temptation to intervene is the actual risk. Changing an ad set sends it back into the learning phase, so a knee-jerk reaction to a bad week frequently causes the very problem it was meant to solve.",
          "Only when a rise holds across several weeks is it worth investigating properly.",
        ],
      },
      {
        heading: "The five usual causes",
        paragraphs: [
          "Once it's a real trend rather than noise, it's almost always one of these:",
        ],
        bullets: [
          "Audience fatigue — check frequency. If people have seen the ad many times, you've exhausted the pool. This hits local businesses hardest, because a tight radius means a small audience",
          "Creative fatigue — the ad itself has stopped being interesting. Click-through rate falling while frequency stays flat points here",
          "Seasonal competition — costs rise when more advertisers bid. The run-up to Christmas and January are both expensive, and you're paying for everyone else's budget as much as your own",
          "You changed something — a new budget, new targeting or new creative resets learning, and costs usually rise for several days afterwards before settling",
          "Tracking has broken — if conversions stopped being recorded properly, the leads may still be arriving while the report says otherwise. Worth ruling out first, because it's the one that isn't real",
        ],
      },
      {
        heading: "The fix depends on which one it is",
        paragraphs: [
          "Fatigue of either kind needs new creative — genuinely different, not the same photo with different words. This is the most common cause and the most commonly misdiagnosed one, because rising costs feel like a targeting problem.",
          "Seasonal competition needs patience or a wider audience. There's no clever way to bid against a market that's temporarily more expensive, and campaigns that get switched off in December often cost more to restart in February than staying on would have.",
          "If you made a change, wait. Give it a fortnight before judging, and resist making a second change on top of the first — that's how campaigns end up permanently unsettled.",
          "And if it's tracking, fix the tracking. Nothing else you do will be based on real numbers until you have.",
        ],
      },
      {
        heading: "When rising costs don't matter",
        paragraphs: [
          "Here's the part that catches people out: cost per lead going up is sometimes the sign of an improvement.",
          "Tighten your form to filter out accidental submissions, add a qualifying question, or put your price in the ad, and your cost per lead will rise. You're buying fewer, better enquiries on purpose. Every report will show the change as negative and your business will be doing better.",
          "So before reacting, check what happened after the leads arrived. If cost per lead rose from £8 to £14 but the proportion who answered the phone doubled, that's not a problem — that's the campaign getting more useful.",
          "This is why cost per lead should never be looked at alone. The number that decides anything is what a customer costs you, and that can fall while cost per lead rises.",
        ],
      },
      {
        heading: "When it is genuinely worth worrying",
        paragraphs: [
          "Sustained increases across two months, with no change at your end and no improvement in lead quality, are worth taking seriously — particularly if click-through rate is falling at the same time.",
          "The other real warning sign is cost per customer rising rather than cost per lead. That means something in the chain after the ad has changed, and no amount of work in the ad account will address it.",
          "Everything short of that is usually a fortnight that looked worse than it was. The most expensive habit in paid advertising isn't overspending — it's reacting to noise.",
        ],
      },
    ],
  },
  {
    slug: "google-business-profile-vs-paid-ads",
    title:
      "Google Business Profile vs Paid Ads: Where Should a Local Business Start?",
    description:
      "One is free and captures people already looking. The other costs money and reaches people who aren't. Which you need first depends on your trade.",
    publishedAt: "2026-09-09",
    keywords: [
      "Google Business Profile vs Facebook ads",
      "local business marketing priorities",
      "should I do SEO or paid ads first",
      "free vs paid marketing local business",
    ],
    sections: [
      {
        paragraphs: [
          "With limited time and money, most local business owners face the same question: put the effort into being found on Google, or pay to appear in front of people on Facebook and Instagram?",
          "They do genuinely different jobs, and which one you need first depends on something specific about your trade — whether people go looking for what you sell, or whether they need reminding it exists.",
        ],
      },
      {
        heading: "Existing demand versus created demand",
        paragraphs: [
          "Search captures demand that already exists. Someone's boiler has failed, so they search for a plumber. Your Google listing puts you in front of them at the exact moment they've decided to buy. Intent doesn't get higher than that.",
          "Paid social works the other way. Nobody opens Instagram intending to book a cleaner. But show the right person the right offer and a proportion of them realise they've been meaning to sort it for months. You're creating the demand rather than catching it.",
          "So the first question isn't which channel is better. It's whether people in your trade actively search for what you do.",
        ],
      },
      {
        heading: "Where each one wins",
        paragraphs: [
          "It splits fairly cleanly by how urgent and how considered the purchase is:",
        ],
        bullets: [
          "Urgent, problem-driven work — emergency plumbing, locksmiths, car recovery, breakdowns — is search-first, almost entirely. Nobody browses social media for a locksmith at midnight",
          "Discretionary, nice-to-have services — beauty treatments, personal training, regular cleaning, home improvements — are where paid social earns its keep, because people rarely search for things they haven't decided to buy yet",
          "Considered purchases people research — a used car, a kitchen, a wedding venue — usually need both: social to get on the list, search to be found once they're comparing",
          "Anything genuinely new or unusual has to be paid social first, because people can't search for a thing they don't know exists",
        ],
      },
      {
        heading: "The practical differences",
        paragraphs: [
          "Cost is the obvious one. A Google Business Profile is free, and for most local businesses it's the single highest-return use of an afternoon available.",
          "Speed goes the other way. Ads can be running by lunchtime and producing enquiries the same week. Building visibility in local search takes weeks to months, and the timeline isn't within your control.",
          "The bigger difference is the ceiling. Search is capped by how many people are looking — if only forty people a month search for your service in your town, that's the whole market and no amount of effort creates a forty-first. Paid social has no such limit, which is why businesses that outgrow their local search demand end up advertising whether they planned to or not.",
        ],
      },
      {
        heading: "The order that usually makes sense",
        paragraphs: [
          "Do the free thing first. Claim and complete the Google listing, get the categories right, start asking customers for reviews. It costs nothing but time, and it keeps working after you stop.",
          "Then advertise, once you know what you can afford to spend to get a customer. Starting with paid ads while your listing is half-finished means paying for attention you'd have got free, and a chunk of people who see your ad will search your name before enquiring — landing on a neglected listing with two old reviews.",
          "The exception is when you need customers this week rather than this quarter. Then it's ads, because search won't move fast enough, and you sort the listing out in parallel.",
        ],
      },
      {
        heading: "They work better together than apart",
        paragraphs: [
          "The two channels aren't really rivals. Someone who sees your advert two or three times and then searches your name converts better than either channel would manage alone, because the ad created the interest and the listing supplied the reassurance.",
          "That's also why advertising tends to improve your search performance in practice — more people searching your business by name, more visits, more reviews arriving.",
          "So the honest answer to which one first is: the free one, immediately, because there's no reason not to. Then paid, as soon as you can answer the question of what a customer is worth to you. The businesses that struggle are usually the ones that picked one and treated the other as optional.",
        ],
      },
    ],
  },
  {
    slug: "follow-up-sequence-that-doesnt-feel-like-nagging",
    title: "Writing a Follow-Up Sequence That Doesn't Feel Like Nagging",
    description:
      "Most enquiries are lost after one unanswered call. Here's how many times to follow up, how far apart, and what to say so it doesn't read as pestering.",
    publishedAt: "2026-09-08",
    keywords: [
      "lead follow up sequence",
      "how many times to follow up with a lead",
      "sales follow up template UK",
      "following up on enquiries",
    ],
    sections: [
      {
        paragraphs: [
          "Someone enquires, you ring, they don't answer. You make a mental note to try again, the day fills up, and that's the last anyone thinks about it.",
          "This is where most advertising budgets actually go. Not on bad targeting or weak creative — on enquiries that were followed up once and then quietly abandoned.",
          "The reason people stop is rarely laziness. It's that a second and third attempt feels like pestering. It doesn't have to.",
        ],
      },
      {
        heading: "Why one attempt is never enough",
        paragraphs: [
          "Think about how you behave with an unknown number. You're driving, you're with a customer, you assume it's a scam. Not answering means almost nothing about whether you're interested.",
          "Someone who filled in a form ten minutes ago wants to hear from you. They just weren't holding the phone when you rang. Treating that first missed call as a rejection is the single most expensive assumption in small business marketing.",
          "The businesses that do well here aren't more persuasive. They're just still there on attempt four, when everyone else has stopped.",
        ],
      },
      {
        heading: "A sequence that works",
        paragraphs: [
          "Spread over about ten days, mixing channels rather than repeating the same one:",
        ],
        bullets: [
          "Within 5 minutes — call. Speed matters more than anything else in this list",
          "Immediately after, if no answer — a short WhatsApp or text, so they know who rang and can reply in their own time",
          "Same day, a few hours later — call again, at a different time of day",
          "Day 2 — call at a genuinely different hour. Someone who never answers at 2pm may always answer at 9am",
          "Day 4 — a message with something useful in it rather than another chase",
          "Day 8 — a final short message that makes it easy to say no",
        ],
      },
      {
        heading: "The rule that stops it feeling like nagging",
        paragraphs: [
          'Every message should contain something other than a request for their attention. "Just checking in" and "following up on my last message" are pure asking — the third one of those is when a person starts feeling hounded.',
          "Give something instead. The price they'd have asked about. Your earliest availability. A photo of similar work. An answer to the question everyone in your trade gets asked.",
          'Compare "just checking you got my message" with "we\'ve got a slot on Thursday morning if that\'s any use — £180 for the job as you described it." Both are follow-ups. Only one is worth receiving.',
        ],
      },
      {
        heading: "The last message matters most",
        paragraphs: [
          "Counter-intuitively, the message that explicitly ends the conversation gets more replies than any of the ones before it.",
          "Something like: \"I'll leave it there so I'm not filling up your phone. If the timing's wrong just say and I'll close it off — and if you'd rather pick it up in a few weeks, that's no problem either.\"",
          "It works because it releases the pressure. People who've been avoiding replying out of awkwardness will often respond to this one, and a meaningful share turn into customers. The rest tell you no, which is genuinely useful — you stop spending time on them.",
        ],
      },
      {
        heading: "Automate the reminders, not the words",
        paragraphs: [
          "The sequence fails when it depends on someone remembering. Day four is exactly the day a busy week swallows, and nobody notices it happened.",
          "So the timing should be automatic — a CRM, a task list, a calendar reminder, whatever survives a bad week. That's what a follow-up system actually is.",
          "But keep the messages human. A sequence of obviously templated messages performs worse than three genuinely written ones, because people can tell, and a template says you're processing them rather than talking to them. Automate when you're prompted; write the message yourself.",
          "One legal note: someone who enquired has invited you to reply, so following up is fine. Adding them to a marketing list afterwards is a separate permission under PECR, and worth asking for rather than assuming.",
        ],
      },
      {
        heading: "What this is worth",
        paragraphs: [
          "Take a hypothetical business getting 40 leads a month and reaching 24 of them. If a proper sequence lifts that to 32, they've gained eight conversations without spending another penny on advertising.",
          "At any realistic conversion rate that's more customers than most targeting changes would produce, from work that costs nothing but discipline.",
          "It's also the cheapest improvement available to almost every business we speak to — and the one most likely to be dismissed as too obvious to bother with.",
        ],
      },
    ],
  },
  {
    slug: "meta-instagram-ads-for-cleaning-companies",
    title: "Meta & Instagram Ads for Cleaning Companies",
    description:
      "Cleaning is a recurring-revenue business, which changes what a customer is worth and what you can afford to pay for one. Here's how that shapes the advertising.",
    publishedAt: "2026-09-07",
    keywords: [
      "Facebook ads for cleaning business UK",
      "domestic cleaning marketing",
      "Instagram ads cleaning company",
      "how to get cleaning clients UK",
    ],
    sections: [
      {
        paragraphs: [
          "Most advertising advice treats every business the same: get the lead, close the sale, count the profit. Cleaning doesn't work like that, and the difference is the whole reason it's such a good fit for paid advertising.",
          "A cleaning customer isn't a sale. They're a standing arrangement that either lasts two visits or two years, and almost everything about how you should advertise follows from that.",
        ],
      },
      {
        heading: "The number that changes the decision",
        paragraphs: [
          "Take a hypothetical regular customer paying £70 a fortnight. Over a year that's around £1,800, and there's no reason it stops at twelve months — regular cleaning arrangements often run for years.",
          "Now consider what you could sensibly pay to acquire one. If a customer is worth £1,800 in the first year, spending £80 or £100 to get them isn't a marketing cost worth agonising over — it's buying an income stream at a heavy discount.",
          "This is why cleaning companies who work out their real numbers usually end up advertising more, not less. The businesses that struggle are the ones judging campaigns on cost per lead, panicking at £15 a lead, and never calculating what the customer behind it is actually worth.",
        ],
      },
      {
        heading: "The barrier is trust, not price",
        paragraphs: [
          "You're asking someone to let a stranger into their home, often when they're not there, sometimes with a key. That's a bigger ask than most trades make, and it's the real obstacle in the way of an enquiry.",
          "Which means advertising that leads on price is answering a question nobody was stuck on. The useful things to show are the ones that address being trusted:",
        ],
        bullets: [
          "The cleaners themselves, on camera. A face does more for trust than any amount of copy about reliability",
          "Insurance and vetting stated plainly — public liability cover and whatever checks you run on staff",
          "Same cleaner each visit, if you offer it. It's one of the strongest things a domestic cleaning business can say, because the alternative is a rotating cast of strangers",
          "What happens on a first visit — how long it takes, whether you need to be in, how keys are handled",
          "Real homes you've cleaned, with permission. Not stock photography of a show kitchen nobody lives in",
        ],
      },
      {
        heading: "Advertise the regular slot, not the one-off",
        paragraphs: [
          "One-off deep cleans and end-of-tenancy jobs are easier to sell and worth far less. They convert well, which makes them tempting to lead with, and then the customer disappears.",
          "The advertising should point at the recurring arrangement, because that's where the value is. A first-clean discount is a good way in — it lowers the barrier without pretending the ongoing price is lower than it is.",
          "If you do take one-off work, treat it as a route to regular work rather than the product. The conversation at the end of a deep clean is the best chance you'll ever get to convert someone to fortnightly, and it costs nothing.",
        ],
      },
      {
        heading: "Keep the radius tight",
        paragraphs: [
          "Travel time is unpaid, and in this trade it's the quiet killer of margin. A customer forty minutes away costs you most of another job.",
          "So target tightly — the specific towns and postcodes you can actually route efficiently, not a broad radius that looks better on a map. A wide area produces enquiries you'll either turn down or regret accepting.",
          "Clustering matters too. Ten customers in one town are worth considerably more than ten scattered across a county, because your cleaners spend the day working rather than driving. It's worth advertising area by area for that reason alone.",
        ],
      },
      {
        heading: "Speed decides who gets the customer",
        paragraphs: [
          "People enquire about cleaning at the point they've had enough, and they usually message more than one company. Whoever comes back first with an actual answer — yes we cover your postcode, here's the price, here's when we could start — tends to get the booking.",
          "It rarely comes down to who was cheapest. It comes down to who replied while the person was still thinking about it.",
          "This is worth more attention than the ads themselves. If enquiries arrive in the evening and get answered two days later, no amount of budget fixes that — you're paying to generate customers for whoever answers their phone faster than you do.",
        ],
      },
    ],
  },
  {
    slug: "facebook-ad-account-disabled-what-to-do",
    title: "What to Do If Your Facebook Ad Account Gets Disabled",
    description:
      "An account restriction is alarming and usually recoverable. Here's what actually causes it, how the appeal works, and the reaction that makes it permanent.",
    publishedAt: "2026-09-06",
    keywords: [
      "Facebook ad account disabled UK",
      "Meta ad account restricted appeal",
      "ad account disabled what to do",
      "how to get Facebook ads account back",
    ],
    sections: [
      {
        paragraphs: [
          "You log in and everything has stopped. A banner says your ad account has been disabled, there's a policy name you don't recognise, and no explanation of what you actually did.",
          "It's a horrible moment, particularly if advertising is where your enquiries come from. It's also usually recoverable — provided you don't do the thing most people's instincts tell them to do.",
        ],
      },
      {
        heading: "Don't start a new account",
        paragraphs: [
          "The immediate temptation is to set up a fresh ad account, or a new business profile, and carry on. Don't.",
          "Meta links accounts by payment method, device, browser, IP address and profile connections. A replacement account usually gets caught quickly, and at that point you've turned a single restriction into a pattern of evasion — which is treated far more seriously than whatever triggered the original problem.",
          "This is the single decision that separates a fortnight of inconvenience from losing access permanently. Appeal the account you have.",
        ],
      },
      {
        heading: "What usually causes it",
        paragraphs: [
          "The stated reason is often generic, but the underlying cause is normally one of a handful of things:",
        ],
        bullets: [
          "Policy breaches in the ads themselves — most often the personal attributes rule, or claims about results that read as unrealistic",
          "Running credit, employment or housing ads without declaring the special ad category",
          "Payment problems, including a failed charge or a card that doesn't match the account details",
          "Unusual account activity — logging in from a new country, a sudden large spend increase, or several people accessing it from different places",
          "Being new. Brand new accounts that start spending immediately get more scrutiny than established ones, and sometimes get caught by automated checks with nothing actually wrong",
        ],
      },
      {
        heading: "How to appeal",
        paragraphs: [
          "There's a request review option in the notification and in Account Quality, which is worth finding — it shows what's been flagged across your account, adverts and page rather than just the headline.",
          "Appeal once and wait. Submitting repeatedly doesn't escalate anything and can look like automated behaviour. Most reviews come back within a few days.",
          "Keep the appeal short and factual. Say what your business does, what you advertise, and that you believe the restriction is a mistake — or, if you can see what went wrong, say what it was and what you've changed. Admitting a genuine error and describing the fix tends to work better than insisting nothing happened.",
          "What doesn't help is arguing, writing at length about the impact on your business, or repeating the appeal in different words. The review is largely mechanical.",
        ],
      },
      {
        heading: "If it isn't reinstated",
        paragraphs: [
          "Sometimes it stays disabled and no further explanation arrives. That's genuinely frustrating and there's no route around it, but a few things are still worth knowing.",
          "The restriction may apply to the ad account rather than everything you own — your page and your business portfolio can survive it. Check what's actually restricted before assuming the worst.",
          "And if the account is gone for good, the honest position is that the business needs a route to customers that doesn't depend on a platform that can switch you off without notice. Which is the real lesson here.",
        ],
      },
      {
        heading: "Reducing the odds it happens",
        paragraphs: [
          "Set the account up properly. Run advertising through a business portfolio rather than off a personal profile, use a consistent payment method in the business's name, and give people their own access rather than sharing one login.",
          "Warm a new account up. Starting at a modest daily budget and increasing gradually attracts less scrutiny than launching straight into significant spend on day one.",
          "Learn the two rules that cause most avoidable trouble — don't write copy that implies you know something personal about the reader, and declare special ad categories when they apply. Between them they account for a large share of preventable restrictions.",
          "And build something you own alongside it. A website that ranks, a Google listing, a list of past customers you can contact directly. Advertising is rented attention, and this is what renting means.",
        ],
      },
    ],
  },
  {
    slug: "google-business-profile-does-more-than-your-website",
    title: "Your Google Business Profile Is Doing More Work Than Your Website",
    description:
      "For most local businesses, the free Google listing gets seen far more than the website does — and it's usually the least maintained thing they own.",
    publishedAt: "2026-09-05",
    keywords: [
      "Google Business Profile optimisation UK",
      "local map pack ranking",
      "Google Maps ranking small business",
      "local SEO for small business UK",
    ],
    sections: [
      {
        paragraphs: [
          "Search for a plumber, a barber or a garage near you and look at what actually fills the screen. Before any website appears, there's a map with three businesses on it — names, star ratings, opening hours, a call button.",
          "That's the local pack, and for a business serving a specific area it's usually where the customers come from. The listings behind it are Google Business Profiles: free, quick to set up, and for most small businesses the least maintained thing they own.",
        ],
      },
      {
        heading: "Why it beats your website for local searches",
        paragraphs: [
          "Someone searching for a local service isn't researching. They want a phone number, a location, an indication other people were happy, and confidence you're open now.",
          "The listing answers all four without anyone clicking anything. Your website answers them too, but only after someone has chosen to visit it — and for a large share of local searches, nobody gets that far.",
          "This is why a business with a modest website and a well-kept listing routinely out-performs one with an expensive site and a neglected listing. It isn't fair, but it's how the results are laid out.",
        ],
      },
      {
        heading: "What actually moves it",
        paragraphs: [
          "Google weighs relevance, distance and prominence. Distance you can't change — you are where you are. The other two you can work on:",
        ],
        bullets: [
          'Complete every field, particularly the primary category, which does more than almost anything else. "Emergency plumber" and "plumber" are different categories and surface for different searches',
          "List services and areas explicitly rather than assuming Google infers them from your website",
          "Add photos regularly — recent ones. A listing whose newest photo is three years old reads as a business that may not exist any more",
          "Use Google Posts. Few small businesses bother, which is precisely why it's worth doing",
          "Answer the questions people ask in the Q&A section, and add the obvious ones yourself. Do you take card? Is there parking? Do you cover my postcode?",
        ],
      },
      {
        heading: "Reviews: recency matters as much as the total",
        paragraphs: [
          "Review count is the number everyone watches. Recency and pace matter at least as much — twenty reviews spread across the past year signals a working business far more strongly than sixty that stopped arriving in 2023.",
          "So the useful habit isn't a one-off push to reach a round number. It's asking steadily. A couple a month, forever, beats thirty in a fortnight and then silence.",
          "Ask at the point the customer is happiest, which is usually immediately after the job rather than in an email the following week. And reply to all of them, including the bad ones — a measured reply to a poor review does more for the next reader than the review itself does against you.",
          "One thing to be plain about: writing or buying fake reviews is illegal in the UK under the Digital Markets, Competition and Consumers Act 2024, and the CMA can act directly on it. Beyond the legal exposure, it's obvious to anyone reading carefully. Don't.",
        ],
      },
      {
        heading: "Get your details identical everywhere",
        paragraphs: [
          "Your business name, address and phone number appear across dozens of directories, some of which you never created. Where those disagree, Google has less confidence it's dealing with one real business.",
          "It's dull work and it's genuinely worth an afternoon. Pick the exact format you'll use — including whether it's \"Street\" or \"St\", and which phone number is the real one — then make your website, your Google listing and every directory you can find match it character for character.",
          "Old listings from a previous address cause the most trouble, because they're the ones nobody remembers to update.",
        ],
      },
      {
        heading: "Where it fits alongside advertising",
        paragraphs: [
          "The two do different jobs and neither replaces the other. Search captures people already looking for what you sell. Paid social reaches people who aren't looking yet but would be interested — which is most of your potential customers most of the time.",
          "A business relying only on search is limited to existing demand. One relying only on ads is paying for attention it could be getting free.",
          "If you're starting from nothing, the listing comes first simply because it costs nothing but time. Then advertise, and the improved listing makes the advertising work better too — because a good share of people who see your ad will search your name before they enquire, and what they find decides whether they do.",
        ],
      },
    ],
  },
  {
    slug: "what-does-it-cost-to-get-a-customer",
    title: "What Does It Cost to Get a Customer? Working Out Your Real Number",
    description:
      "Cost per lead tells you almost nothing on its own. The number that decides whether advertising works is what a paying customer costs you to acquire.",
    publishedAt: "2026-09-04",
    keywords: [
      "customer acquisition cost small business UK",
      "how much to spend to get a customer",
      "cost per customer marketing",
      "is my advertising profitable",
    ],
    sections: [
      {
        paragraphs: [
          "Ask a business owner what a lead costs them and plenty can answer. Ask what a customer costs and the room usually goes quiet.",
          "It's the more important number by some distance. Cost per lead measures how cheaply you can get someone's phone number. Cost per customer measures whether the advertising is actually making you money, and those two things come apart more often than people expect.",
        ],
      },
      {
        heading: "The chain, and where it breaks",
        paragraphs: [
          "Getting a customer through advertising involves four steps, and each one loses people:",
        ],
        bullets: [
          "Money spent on ads produces leads",
          "Leads that you manage to actually reach become conversations",
          "Conversations become quotes, appointments or viewings",
          "Some of those become paying customers",
        ],
      },
      {
        heading: "Do the sum with your own figures",
        paragraphs: [
          "Take a hypothetical business spending £400 a month on ads and getting 40 leads. That's £10 a lead, which sounds respectable.",
          "Of those 40, they reach 24 — the rest never answer. Of the 24, 10 book something in. Of the 10, 4 become customers.",
          "So £400 produced four customers. That's £100 per customer, not £10. The advertising didn't get ten times worse; the number simply measures something different, and it's the one that decides whether to keep going.",
          "Run that with your own numbers before reading any further. Most people find the answer is considerably higher than they assumed, and that's useful rather than depressing — it's the first honest figure they've had.",
        ],
      },
      {
        heading: "£100 a customer is meaningless without the other half",
        paragraphs: [
          "Whether £100 is excellent or ruinous depends entirely on what a customer is worth to you, and that's where most of the judgement lives.",
          "For a one-off £80 job, £100 a customer means losing money on every sale. For a kitchen fitter averaging £9,000, it's an extraordinary return that they should be spending far more to get.",
          "Recurring work changes it again. A cleaner charging £70 a fortnight has a customer worth roughly £1,800 over a year if they stay. Spending £100 to acquire that is not a marketing expense in any meaningful sense — it's buying an income stream at a discount.",
          "This is why comparing your cost per lead to an industry average is close to worthless. Two businesses with identical ad costs can have completely different outcomes, because what they're buying is worth different amounts.",
        ],
      },
      {
        heading: "The ratio to aim at",
        paragraphs: [
          "A rough working rule: what a customer is worth to you over the whole relationship, divided by what they cost to acquire. Around three to one is generally healthy for a small business — enough margin to cover delivering the work and running everything else.",
          "Below one to one you're paying for the privilege of doing the job. Somewhere near one to one and it's marginal, which is fine while you're learning but not somewhere to settle.",
          "Comfortably above three and the sensible response is usually to spend more, not to congratulate yourself. If every £100 reliably returns £600, the constraint on your business isn't marketing — it's how much work you can take on.",
        ],
      },
      {
        heading: "Where to fix it when the number is bad",
        paragraphs: [
          "A high cost per customer is rarely an advertising problem, because the biggest losses usually happen after the lead arrives.",
          "In the example above, 16 of 40 leads were never reached at all. That's 40% of the ad budget spent on people nobody spoke to. Improving that costs nothing and lifts every other number in the chain — no change to targeting or creative comes close.",
          "So work backwards through the four steps. Are you reaching people? Are conversations turning into appointments? Are appointments turning into customers? Fix whichever leaks hardest, and only then look at the ads.",
        ],
      },
      {
        heading: "You need to write it down",
        paragraphs: [
          "None of this works from memory, and none of it is in Ads Manager — Meta knows a form was submitted and nothing about what happened afterwards.",
          "Four columns will do: leads received, leads reached, appointments booked, customers won. A spreadsheet is enough, and a month of it tells you more about your marketing than a year of platform reports.",
          "Once you have it, decisions get much easier. You'll know what you can afford to pay for a customer, whether to increase spend, and — most usefully — whether the problem is the advertising or what happens after it.",
        ],
      },
    ],
  },
  {
    slug: "click-to-whatsapp-ads-vs-lead-forms",
    title: "Click-to-WhatsApp Ads vs Lead Forms: Which Gets Better Enquiries?",
    description:
      "One gives you volume, the other gives you conversations. The right choice depends less on the ads than on who's around to answer them.",
    publishedAt: "2026-09-03",
    keywords: [
      "click to WhatsApp ads UK",
      "WhatsApp ads vs lead forms",
      "Meta lead ads alternatives",
      "WhatsApp advertising small business",
    ],
    sections: [
      {
        paragraphs: [
          "When you set up a campaign to generate enquiries, Meta offers a choice of where those enquiries land. Two options dominate for small businesses: an instant lead form that opens inside the app, or a click-to-WhatsApp ad that drops the person straight into a chat with you.",
          "They produce genuinely different results, and the better one depends far more on how your business operates than on anything about the ads themselves.",
        ],
      },
      {
        heading: "What each one actually does",
        paragraphs: [
          "A lead form opens a small form inside Facebook or Instagram. Name, email and phone are usually pre-filled from the person's account, so submitting takes two taps. You receive a lead record.",
          "A click-to-WhatsApp ad opens a WhatsApp conversation with a message already typed. There's no form. What you receive is a person talking to you, from the number they actually use, because WhatsApp is tied to a working phone number.",
          "That last detail matters more than it sounds. The most common complaint about lead forms is unreachable phone numbers — not fake ones, just the number someone entered when they signed up years ago and hasn't checked since. WhatsApp doesn't have that problem by construction.",
        ],
      },
      {
        heading: "Volume versus intent",
        paragraphs: [
          "Lead forms almost always produce more leads for the same money. They're designed to remove friction, and they succeed — sometimes to the point where people complete them without consciously deciding to contact anyone.",
          "WhatsApp asks for more. Opening a chat means starting a conversation with a stranger, which a certain kind of person won't do. You'll get fewer enquiries.",
          "The ones you get, though, have chosen to talk to you. In our experience that trade — fewer, warmer — is the right one for most service businesses, because the cost of chasing twenty unreachable leads is your time, and your time is the scarcest thing you have.",
        ],
      },
      {
        heading: "The catch nobody mentions",
        paragraphs: [
          "WhatsApp only works if someone answers it. A form sits in your inbox until you get to it. A WhatsApp message is a conversation someone has started and is waiting in.",
          "Leave it four hours and you haven't just delayed a callback — you've been visibly ignored, in an app where people can see the message was delivered. That reads worse than a slow email reply, and people say so.",
          "So the honest test is: is somebody able to reply within the hour during working hours? If the answer's no, WhatsApp will actively work against you, and a lead form with a disciplined callback routine is the better setup.",
        ],
      },
      {
        heading: "What each suits",
        paragraphs: [
          "Broadly, it splits along how the business already communicates:",
        ],
        bullets: [
          "WhatsApp suits trades, cleaners, garages, salons and anyone whose customers already message rather than call — and businesses where the owner has their phone on them all day",
          "Lead forms suit businesses with someone whose job is to work through a call list, and anything with a longer sales process where you want structured details before speaking",
          "WhatsApp is stronger where the enquiry needs a back-and-forth — availability, a quote, a photo of the job",
          "Lead forms are stronger where you need the same four fields from everyone and want them in a spreadsheet",
          "If you're rarely at a desk but always have your phone, that alone points at WhatsApp",
        ],
      },
      {
        heading: "Two practical points",
        paragraphs: [
          "Tracking is harder with WhatsApp. A form creates a tidy record automatically; a conversation doesn't, unless WhatsApp is connected to a CRM that logs it. Without that you'll struggle to say how many enquiries became customers, which is the number that matters most. It's solvable, but it needs setting up rather than assuming.",
          "And be careful about what happens after. Someone messaging you from an ad has plainly consented to that conversation. That is not consent to be added to a marketing list and messaged weeks later — under PECR that's a separate permission, and WhatsApp itself is unforgiving about unsolicited messaging. Reply to the enquiry freely; ask before you market to them.",
        ],
      },
      {
        heading: "The answer for most people",
        paragraphs: [
          "If you can answer messages quickly, run click-to-WhatsApp. The enquiries are warmer, the numbers are real, and the conversation starts immediately rather than after a game of phone tag.",
          "If you can't, run lead forms with the higher-intent setting and a proper callback routine, and fix the response problem before switching.",
          "And if you're already running one, the other is worth testing rather than debating. Two weeks of each, same budget, same offer, then compare how many became customers — not how many leads arrived. That comparison answers it for your business in a way no general advice can.",
        ],
      },
    ],
  },
  {
    slug: "how-to-write-meta-ad-copy-that-gets-replies",
    title: "How to Write Meta Ad Copy That Actually Gets Replies",
    description:
      "Good ad copy isn't clever writing. It's saying something specific enough that the right person stops and the wrong person doesn't bother.",
    publishedAt: "2026-09-02",
    keywords: [
      "Facebook ad copy tips UK",
      "how to write Facebook ads",
      "Meta ad copy examples",
      "writing ads that convert",
    ],
    sections: [
      {
        paragraphs: [
          "Most small business ad copy reads like the back of a business card. Established since 2004, fully insured, competitive rates, family run. All true, all completely interchangeable with every competitor, and none of it gives anyone a reason to stop scrolling.",
          "Good ad copy isn't clever writing. It's being specific enough that the right person recognises themselves and the wrong person keeps going.",
        ],
      },
      {
        heading: "The first line is nearly the whole job",
        paragraphs: [
          'Meta cuts your text off after roughly 125 characters and hides the rest behind "See more." Most people never tap it. So the first line isn\'t an introduction to your ad — for the majority of people who see it, the first line is the entire ad.',
          'Which means it can\'t be a warm-up. "At [business name], we pride ourselves on..." has spent the whole budget saying nothing.',
          "Open with the thing that would make someone stop. A price, a specific problem, a plain statement of what you're offering. The rest of the copy is for the minority who are already interested.",
        ],
      },
      {
        heading: "Write to one person, not an audience",
        paragraphs: [
          'Copy addressed to everyone lands on nobody. "We help businesses grow" is technically true of thousands of companies and describes none of them.',
          'The fix is uncomfortable but simple: narrow it until it feels too narrow. "Domestic cleaning in Luton, weekly or fortnightly, same cleaner each time" excludes almost everybody — and that\'s why the people it does describe pay attention.',
          "You're not trying to appeal to the maximum number of people. You're trying to be unmistakable to a small number of them.",
        ],
      },
      {
        heading: "Specifics beat adjectives",
        paragraphs: [
          "Adjectives are what people write when they don't have details. Reliable, professional, high quality — nobody advertises being unreliable, so these words carry no information at all.",
          "Details do the work adjectives can't:",
        ],
        bullets: [
          'Prices — "from £21 an hour" says more about your positioning than "affordable" ever will',
          'Timeframes — "we\'ll call you back within the hour" is a promise; "fast response" is a hope',
          "Numbers — how many years, how many jobs, how long a typical job takes",
          "The awkward bits — what you don't do, who you're not for. Nothing builds trust faster than a business ruling itself out of something",
          'Location, named properly — the town, not "your local area", which reads as a template because it is one',
        ],
      },
      {
        heading: "Say what happens next",
        paragraphs: [
          "A surprising number of ads never tell anyone what to do. They describe the business, then stop, and hope.",
          'Be plain about the next step and what it involves. "Tap below, fill in four boxes, and we\'ll ring you today" tells someone exactly what they\'re signing up for. "Get in touch to discuss your requirements" makes it sound like effort.',
          "Reducing the perceived commitment matters more than persuading. Most people who don't enquire aren't unconvinced — they just don't want to be trapped in a sales conversation. Say how long it takes and that there's no obligation, and you'll remove more hesitation than any amount of persuasion adds.",
        ],
      },
      {
        heading: "The rule this industry gets wrong",
        paragraphs: [
          "Ad copy must not imply you know something personal about the reader. That means questions aimed at their situation — their health, weight, finances or age — will get the ad rejected, however sympathetically they're phrased.",
          '"Struggling with debt?" and "Unhappy with your skin?" both break it. Describing the service instead — "debt advice appointments in Leeds" — says the same thing to the same audience and runs without trouble.',
          "It's worth internalising, because the rejected version is usually the one that feels most natural to write.",
        ],
      },
      {
        heading: "A test that takes ten seconds",
        paragraphs: [
          "Read your ad and ask whether a competitor could put their name at the bottom of it without changing a word. If they could, it isn't an advert for your business — it's an advert for your industry, and you're paying to run it.",
          "Then read the first line on its own. If it doesn't work by itself, rewrite it, because for most of the people who see your ad that line is all there is.",
          "And write two versions, always. Not five — two, properly different from each other, so the answer is clear rather than a set of near-identical results you can't tell apart.",
        ],
      },
    ],
  },
  {
    slug: "meta-instagram-ads-for-gyms-personal-trainers",
    title: "Meta & Instagram Ads for Gyms and Personal Trainers",
    description:
      "Fitness is made for Instagram and governed by some of its strictest ad rules. Here's what you can run, what gets rejected, and why retention beats sign-ups.",
    publishedAt: "2026-09-01",
    keywords: [
      "Facebook ads for gyms UK",
      "Instagram ads personal trainer",
      "gym marketing ideas UK",
      "personal trainer advertising",
    ],
    sections: [
      {
        paragraphs: [
          "Fitness looks like the easiest thing in the world to advertise. It's visual, people follow it voluntarily, and the results are the product.",
          "In practice it's one of the trickier categories to run ads in, because the most persuasive material — the transformation photo, the line that names someone's insecurity — is exactly what the platform prohibits. Plenty of gyms find this out through a run of rejected adverts rather than by reading the rules first.",
        ],
      },
      {
        heading: "The two rules that catch everyone",
        paragraphs: [
          "Before-and-after images are prohibited for body transformations. Not discouraged — prohibited. This surprises people every time, because it's usually the single strongest asset a trainer owns.",
          'The second is personal attributes. Your ad must not imply you know something about the person seeing it, and body copy in this industry breaks that constantly. "Struggling to lose weight?" implies you know they are. "Weight loss coaching in Leeds" says the same thing about your service without making a claim about the reader.',
          "It's a small change in phrasing with a large effect on whether your ads run. Describe what you do, not who you think is reading.",
        ],
      },
      {
        heading: "What to advertise instead",
        paragraphs: [
          "The thing stopping most people joining a gym isn't doubt about whether training works. It's not knowing what walking in will be like — whether they'll be the least fit person there, whether anyone will show them how the machines work, whether they'll look stupid.",
          "Advertising that answers that outperforms transformation content, and it's entirely compliant:",
        ],
        bullets: [
          "The space, filmed when it's quiet — people are deciding whether they'd feel comfortable there before they decide anything else",
          "You, talking to camera. In personal training the trainer is the product, and nobody signs up to a logo",
          "What a first session actually involves, start to finish. It removes the main reason people put off booking",
          "Real members training normally, with permission — ordinary people mid-session beat stock footage of models every time",
          "Straight pricing. Fitness is a category where prices are often hidden, so publishing yours is a genuine differentiator and it filters out the enquiries you'd have wasted a call on",
        ],
      },
      {
        heading: "January isn't the only season",
        paragraphs: [
          "Everyone in this industry advertises in January, which makes January the most expensive month of the year to buy attention. You're bidding against every gym in the country for the same audience.",
          "September is the quieter opportunity — the back-to-routine month, when people return from holidays and the year restarts in a way it doesn't in April. Competition is lower and so are costs.",
          "Both matter less than running all year. A gym that only advertises in January builds an audience once and then goes quiet for eleven months, which means starting from nothing every time. Steady spend beats a seasonal spike.",
        ],
      },
      {
        heading: "The offer problem",
        paragraphs: [
          "Free trials and heavy discounts fill a gym with people who came for the discount. They use it for a fortnight, don't convert to full price, and you've paid to acquire someone who was never going to stay.",
          "A trial that costs something small tends to work better than a free one. It's a lower barrier than a full membership but high enough that the person turning up has actually decided something.",
          "For personal trainers, the strongest offer is usually a consultation rather than a session — it's a conversation, not a workout, so it doesn't require the person to already feel fit enough to show up.",
        ],
      },
      {
        heading: "Retention is the number that decides everything",
        paragraphs: [
          "This is a membership business, so what a new member is worth depends almost entirely on how long they stay. Someone paying £40 a month is worth £120 if they leave after three months and £480 if they stay a year.",
          "That changes what you can afford to spend acquiring them, which is why two gyms with identical ad costs can have completely different outcomes. The one that keeps people can outbid the one that doesn't, indefinitely.",
          "It also means the highest-return work often isn't in the ad account at all. If members leave at month three, more advertising just fills a bucket with a hole in it — and the first thirty days after someone joins do more for the numbers than any change to targeting.",
        ],
      },
    ],
  },
  {
    slug: "meta-special-ad-categories-explained",
    title: "Meta's Special Ad Categories: What You Have to Declare",
    description:
      "Credit, employment and housing ads must be declared before you run them. Here's what counts, what it costs you in targeting, and why declaring is the only option.",
    publishedAt: "2026-08-31",
    keywords: [
      "Facebook ads special ad category",
      "restricted ad categories Meta UK",
      "special ad category housing employment credit",
      "do I need to declare special ad category",
    ],
    sections: [
      {
        paragraphs: [
          "When you build a campaign, Meta asks whether your ads fall into a special ad category. It's easy to click past, and plenty of businesses do — either because they don't recognise the terms or because declaring visibly costs them targeting.",
          "It's worth understanding properly, because getting it wrong is one of the faster ways to lose an ad account rather than just an advert.",
        ],
      },
      {
        heading: "What counts",
        paragraphs: [
          "Four areas, and they're broader than most people assume:",
        ],
        bullets: [
          "Credit — loans, finance, credit cards, buy now pay later, and car or equipment finance. If your ad mentions monthly payments or finance availability, you're in this category",
          "Employment — job adverts, recruitment, apprenticeships, and anything promoting work opportunities",
          "Housing — property for sale or rent, estate and letting agency services, mortgages and related insurance",
          "Social issues, elections and politics — campaigning content, and this one catches charities and community groups more often than they expect",
        ],
      },
      {
        heading: "Why the rule exists",
        paragraphs: [
          "These aren't arbitrary. They're the areas where targeted advertising has historically been used to exclude people — showing housing only to certain groups, or job adverts only to a particular age range.",
          "That's unlawful discrimination in the UK under the Equality Act, and it's the reason the platform now restricts targeting in these categories by default rather than trusting each advertiser to behave.",
          "Understanding that helps, because it explains why the restrictions are what they are and why there's no legitimate way around them.",
        ],
      },
      {
        heading: "What declaring actually costs you",
        paragraphs: [
          "The restrictions are real and worth planning for. Once declared, you lose the ability to target by age or gender, detailed interest and behaviour targeting is heavily limited, and location targeting has to cover a wider area than a normal local campaign would.",
          "Lookalike audiences work differently too — you can still build them, but not in the usual form.",
          "For a local estate agent or a garage advertising finance, that's a genuine constraint. You're paying to reach a broader audience than you'd choose, and your costs will usually reflect that.",
        ],
      },
      {
        heading: "Working within it rather than around it",
        paragraphs: [
          "The productive response is to change what you advertise rather than trying to dodge the declaration.",
          "A car dealer can advertise the car — the specification, the price, the mileage — without mentioning finance at all, and discuss payment options once someone has enquired. That's a normal ad with normal targeting, and it usually performs better anyway because the car is the interesting part.",
          "An estate agent can advertise the valuation service to homeowners rather than listing properties. A recruiter can build brand presence rather than running job adverts through paid social.",
          "None of that is a loophole. If the ad genuinely doesn't promote credit, housing or employment, it isn't in the category. What matters is that the advert reflects what you're actually promoting — an ad about finance with the word finance removed is still a finance ad, and it will be treated as one.",
        ],
      },
      {
        heading: "What happens if you don't declare",
        paragraphs: [
          "Usually the advert gets rejected. Sometimes it runs for a while and then gets pulled retrospectively, which is worse because you've built up a pattern by then.",
          "Repeated undeclared ads in these categories put the ad account itself at risk, and account restrictions are considerably harder to resolve than a rejected advert. You lose the campaign history, the audiences and the learning along with the access.",
          "Given the choice between broader targeting and no account at all, the decision makes itself.",
        ],
      },
      {
        heading: "One that isn't on the list",
        paragraphs: [
          "Health and beauty businesses often assume they're a special ad category. They aren't — a clinic doesn't declare anything.",
          "But the rules on personal attributes and unrealistic outcomes apply with more force in that sector, and before-and-after imagery is prohibited outright. Different rules, same requirement to know them before spending money.",
          "If you're unsure which side of a line your business sits on, it's a ten minute conversation before you build the campaign rather than an appeal afterwards.",
        ],
      },
    ],
  },
  {
    slug: "reading-your-meta-ads-report",
    title: "Reading Your Meta Ads Report: The Only Five Numbers That Matter",
    description:
      "Ads Manager shows hundreds of columns and most of them are noise. Here are the five worth looking at, and the one that isn't in there at all.",
    publishedAt: "2026-08-30",
    keywords: [
      "Facebook ads metrics explained",
      "Meta ads reporting for beginners",
      "how to read Facebook ads results",
      "which Facebook ad metrics matter",
    ],
    sections: [
      {
        paragraphs: [
          "Ads Manager will show you hundreds of columns if you let it. Reach, impressions, engagement, video plays at three seconds, cost per thousand — an enormous amount of measurement, most of which has no bearing on whether your advertising is working.",
          "It's also why agency reports are often so long. A twelve-page document full of graphs looks like value for money. It's usually easier to produce than a straight answer about whether the money came back.",
          "Five numbers will tell you almost everything you need.",
        ],
      },
      {
        heading: "1. Results",
        paragraphs: [
          "How many of the thing you actually wanted. Leads, messages, bookings — whatever the campaign was set up to produce.",
          "Check the column header says what you think it says. A campaign optimised for link clicks will happily report a healthy number of results that are just clicks, and it's an easy mistake to celebrate for a fortnight before noticing.",
        ],
      },
      {
        heading: "2. Cost per result",
        paragraphs: [
          "Amount spent divided by results. The number most people look at first, and the one most likely to mislead them.",
          "It's genuinely useful for comparing two ads in the same campaign — same audience, same offer, same week. It's close to meaningless compared against another business, another industry, or an average you read somewhere.",
          "It also moves in the wrong direction when you do the right thing. Tighten your form to filter out accidental submissions and your cost per result rises, while your actual business improves. Judge it against your own history, not anyone else's, and never on its own.",
        ],
      },
      {
        heading: "3. Amount spent",
        paragraphs: [
          "Obvious, but worth checking rather than assuming. It tells you whether the budget you set is actually being delivered.",
          "If you set £10 a day and it's spending £4, something is limiting delivery — usually an audience too small, a bid cap that's too tight, or a campaign still stuck in learning. That underspend is the real problem, and it won't show up anywhere else.",
        ],
      },
      {
        heading: "4. Click-through rate",
        paragraphs: [
          "The percentage of people who saw the ad and clicked it. This is your read on the creative specifically.",
          "A low click-through rate means the ad isn't interesting to the people seeing it — either the wrong people, or the wrong ad. A healthy click-through rate combined with few results points somewhere else entirely: the landing page or the form, not the ad.",
          "That distinction is the single most useful thing in the whole report, because it tells you which half of the problem to work on. Without it you end up rewriting perfectly good ads to fix a page that's letting people down.",
        ],
      },
      {
        heading: "5. Frequency",
        paragraphs: [
          "The average number of times each person has seen your ad. Quietly one of the most important numbers, and one most people never look at.",
          "Climbing frequency with falling results means the audience has seen enough. This happens fastest to local businesses, because a tight radius means a small pool of people to show ads to — the same faces, over and over.",
          "When it climbs, the fix is new creative or a wider audience, not more budget. Spending more against a fatigued audience just shows the same ad to the same people more often, and irritation is not a marketing strategy.",
        ],
      },
      {
        heading: "What to ignore",
        paragraphs: [
          "Reach, impressions, engagement, likes, shares and video views are all things you can point at when the results aren't there. None of them pays wages.",
          "Cost per thousand impressions has a use for diagnosing sudden cost changes, but it isn't a performance measure and shouldn't lead a report.",
          "If a monthly update leads with reach and engagement rather than enquiries and what they cost, it's worth asking why those were the numbers chosen.",
        ],
      },
      {
        heading: "The number that isn't in Ads Manager",
        paragraphs: [
          "The one that actually decides everything is how many of those leads became paying customers, and Meta cannot tell you. It knows someone submitted a form. It has no idea whether they answered the phone, turned up, or spent anything.",
          "Which means the most important reporting job isn't in the ad account at all. Keep a simple record: leads received, leads reached, appointments booked, customers won. A spreadsheet is enough to start.",
          "Once you have that, everything else becomes straightforward. Forty leads at £4 that produce two customers is worse than twelve at £15 that produce four — and every metric in Ads Manager will tell you the opposite until you're tracking what happened afterwards.",
        ],
      },
    ],
  },
  {
    slug: "used-car-dealer-meta-ads-strategy",
    title: "Used Car Dealers vs Franchise Dealers: Different Meta Ads Strategy",
    description:
      "Independent dealers advertise stock, franchises advertise a brand. Getting that the wrong way round is why most dealership social ads quietly do nothing.",
    publishedAt: "2026-08-29",
    keywords: [
      "used car dealer marketing",
      "Facebook ads for car dealerships UK",
      "independent car dealer advertising",
      "Instagram ads used cars",
    ],
    sections: [
      {
        paragraphs: [
          "Walk past a franchise showroom and the advertising is doing one job: reminding you the brand exists and is nearby. It's paid for centrally, it runs constantly, and nobody expects a single advert to sell a car on its own.",
          "Independent dealers copy that style all the time, and it's the wrong model entirely. The budget isn't there for it, and it isn't how people find an independent forecourt in the first place.",
        ],
      },
      {
        heading: "Franchises sell a brand, independents sell stock",
        paragraphs: [
          "A franchise dealer benefits from years of manufacturer advertising. Someone already wants that badge before they start looking, so the dealer's job is mostly to be the nearest option when the decision is made.",
          "An independent has none of that. Nobody wakes up wanting to buy from your forecourt specifically — they want a particular car at a particular price, within a sensible drive.",
          "So the advertising has to lead with the car, not the business. A specific vehicle, the year, the mileage, the price. That's what people are actually shopping for, and it's what makes someone stop scrolling.",
        ],
      },
      {
        heading: "Advertise cars, not the dealership",
        paragraphs: [
          'The most common mistake is an ad that says something like "quality used cars, finance available, family run since 1998." It\'s all true and it gives nobody a reason to tap.',
          "Compare that with a specific car, priced, filmed on the forecourt, with the mileage and MOT stated plainly. One is a business card. The other is something a person in the market can act on.",
          "This also solves the creative problem that stops most dealers advertising consistently. You don't need to invent content — your stock changes every week and each arrival is a new ad. A ninety second walkaround filmed on a phone will usually outperform anything more polished, because it looks like what it is.",
        ],
      },
      {
        heading: "What tends to work on a forecourt budget",
        paragraphs: [
          "A few things behave differently in this trade than in most:",
        ],
        bullets: [
          "Lead with your most interesting car, not your cheapest — an unusual or well-specced vehicle earns attention that a beige hatchback never will, and the enquiries it brings look at everything else too",
          "Say the price. Ads without a price get more clicks and far fewer buyers, and you'll spend the difference answering the same question forty times",
          "Keep the radius realistic — people will travel further for a car than for a haircut, but not indefinitely. Somewhere around an hour is usually the sensible ceiling",
          "Film the walkaround yourself, including the bits people worry about, because a dealer willing to show a stone chip reads as more trustworthy than one showing only glamour shots",
          "Retarget anyone who viewed a specific vehicle on your site — that's the warmest audience an independent dealer will ever have",
        ],
      },
      {
        heading: "Finance advertising has rules you can't ignore",
        paragraphs: [
          "This is where dealerships get into trouble. Anything promoting credit falls under Meta's special ad category rules and has to be declared as such when the campaign is built. Declaring it restricts your targeting, which is exactly the point of the rule.",
          "Running finance ads without declaring them is the kind of breach that escalates from a rejected advert to a restricted ad account, and getting an account back is a considerably worse week than losing some targeting precision.",
          "Beyond Meta's rules, consumer credit advertising is regulated in its own right in the UK, and representative examples and APR disclosures have to be correct. If you're advertising finance, that copy needs signing off by someone who knows those rules rather than being written to sound appealing. The simpler route, and often the more effective one, is to advertise the car and discuss finance once someone's enquired.",
        ],
      },
      {
        heading: "The enquiry is where deals are lost",
        paragraphs: [
          "Car buyers enquire on several vehicles at several dealers on the same evening. It's a considered purchase made in a distinctly unconsidered way — a few messages fired off from the sofa.",
          'Whoever replies first, with the actual answer rather than "is this still available?", tends to get the viewing. And the viewing is where the car sells itself.',
          "That's why speed matters more here than almost anywhere else. An independent competing against a franchise with a full sales floor can't win on stock levels or opening hours, but can absolutely win on replying to a nine o'clock message before the following afternoon.",
        ],
      },
    ],
  },
  {
    slug: "what-300-a-month-on-meta-ads-buys-you",
    title: "What £300 a Month on Meta Ads Actually Buys You",
    description:
      "A small budget isn't automatically a wasted one, but it does change what's realistic. Here's what £10 a day genuinely gets you and where it falls short.",
    publishedAt: "2026-08-28",
    keywords: [
      "small Facebook ads budget UK",
      "£10 a day Facebook ads",
      "minimum budget Meta ads",
      "low budget Instagram advertising",
    ],
    sections: [
      {
        paragraphs: [
          "£300 a month is roughly £10 a day, and it's where a lot of small businesses start. It's a sensible amount to risk on something unproven — big enough to be a real test, small enough that a bad month doesn't hurt.",
          "What it isn't is a version of a larger budget that simply takes longer. A small budget behaves differently, and knowing how changes what you should expect and what you should do with it.",
        ],
      },
      {
        heading: "What it realistically produces",
        paragraphs: [
          "The honest answer is that it depends almost entirely on what you sell and where. Cost per lead varies enormously between a £40 haircut and a £4,000 loft conversion, and any agency quoting you a specific number before looking at your business is guessing.",
          "But the arithmetic is easy enough to do yourself. If leads come in around £5, £300 buys roughly sixty a month. At £15 a lead, it's twenty. At £40 — plausible for high-value trades and professional services — it's about seven.",
          "Seven leads a month sounds thin until you attach a value. If two of those become customers worth £2,000 each, £300 was an extremely good month's work. That's the sum that matters, not the lead count in isolation.",
        ],
      },
      {
        heading: "The constraint nobody mentions",
        paragraphs: [
          "Meta's system needs a certain volume of conversions to optimise properly — its own guidance points at roughly fifty per week before an ad set settles out of the learning phase.",
          "At £10 a day you're very unlikely to reach that. The practical consequence is that your campaign stays noisier for longer. Results swing about more week to week, and it takes longer before the numbers mean anything.",
          "That's not a reason to avoid starting. It is a reason to be patient, and a strong reason not to make changes every few days because a bad Tuesday looked alarming.",
        ],
      },
      {
        heading: "How to make a small budget work harder",
        paragraphs: [
          "Small budgets punish anything that spreads them thin. A few things matter far more at this level than they would at ten times the spend:",
        ],
        bullets: [
          "One campaign, not three — three at £3.33 a day each gather almost no signal, and none of them will ever settle",
          "One offer, one audience — resist testing five things at once, because you'll never get a clear answer on any of them",
          "Keep the radius tight, since a wide area spreads a small budget across people who were never going to travel to you",
          "Two ad creatives maximum, so each gets enough delivery to tell you something",
          "Leave placements on automatic — restricting them shrinks the auction and pushes your costs up, which a small budget can least afford",
        ],
      },
      {
        heading: "Where the money actually leaks",
        paragraphs: [
          "At £300 a month, the biggest risk isn't the ads underperforming. It's losing the enquiries you paid for.",
          "If £300 buys twenty leads and half never get a reply within the day, you effectively spent £150 on nothing. No change to targeting or creative recovers that — it's lost after the ad has done its job.",
          "This is why we'd always rather a business sorted out how enquiries get answered before increasing spend. Doubling the budget doubles the leads and doubles what leaks. Fixing the follow-up costs nothing and improves every pound you've already spent.",
        ],
      },
      {
        heading: "When to spend more, and when not to",
        paragraphs: [
          "Increase the budget when you know what a lead costs and what proportion become customers. At that point more spend is arithmetic rather than hope.",
          "Don't increase it because a month was disappointing. If £300 produced nothing usable, £600 will most likely produce nothing usable twice as fast. Something else is wrong — the offer, the audience, the page they land on, or the follow-up.",
          "And be realistic about the floor. Below about £5 a day, campaigns struggle to gather enough data to be worth analysing at all. If £150 a month is genuinely the ceiling, the honest advice is usually to wait, save up, and run a proper three-month test rather than dribble it away across six months of noise.",
        ],
      },
    ],
  },
  {
    slug: "why-meta-ads-get-low-quality-leads",
    title:
      "Why Your Meta Ads Are Getting Low-Quality Leads (and How to Fix It)",
    description:
      "Wrong numbers, people who don't remember enquiring, nobody answering the phone. Poor lead quality is usually a settings problem, and it's fixable.",
    publishedAt: "2026-08-27",
    keywords: [
      "poor quality Facebook leads",
      "fake leads Facebook ads",
      "improve Meta lead quality",
      "instant form lead quality UK",
    ],
    sections: [
      {
        paragraphs: [
          "The campaign looks like it's working. Leads are arriving, the cost per lead is low, the graph in Ads Manager points the right way. Then you start ringing them.",
          "Numbers that don't connect. People who don't recall filling anything in. Someone who thought they were entering a competition. It's a specific kind of frustrating, because on paper you're winning.",
          "This is one of the most common complaints about Meta lead ads, and it's rarely a sign the platform doesn't work. It's usually a handful of settings doing exactly what they were configured to do.",
        ],
      },
      {
        heading: "Instant Forms are designed to be easy — that's the problem",
        paragraphs: [
          "Instant Forms exist to remove friction. They open inside the app, they pre-fill name, email and phone from the person's account, and submitting takes two taps.",
          "That's brilliant for volume and terrible for intent. Someone can complete your form almost accidentally, while half-watching something else, without ever consciously deciding to contact your business. The details are real — they came from a real account — but the interest often isn't.",
          "Pre-filling also means the phone number is whatever they entered when they signed up years ago. It's not a fake number, it's an abandoned one. They never check it.",
        ],
      },
      {
        heading: "The settings that make the biggest difference",
        paragraphs: [
          "Most lead quality problems are solved in the form itself rather than in the targeting:",
        ],
        bullets: [
          "Choose the higher intent form type — it adds a review step before submission, so people confirm rather than tapping straight through. Fewer leads, noticeably better ones",
          "Add one qualifying question with real options, so completing the form requires an actual decision rather than reflex",
          "Turn off automatic field completion where you can, since typing a number means you get one the person actually uses",
          "Optimise for leads rather than link clicks, or you're paying the system to find people who like tapping adverts",
          "Keep the form to four fields — every extra question loses completions without improving quality, and you can qualify properly on the call",
        ],
      },
      {
        heading: "Say the price in the ad",
        paragraphs: [
          "The most effective quality filter isn't a setting at all. It's putting something in the ad copy that makes unsuitable people scroll past.",
          'A starting price does this better than anything. "From £400 a month" costs you a good number of enquiries and almost none of them were going to buy. What\'s left is people who saw the number and enquired anyway, which is a far more useful conversation.',
          "The same applies to eligibility. If you only serve a certain area, only take certain jobs, or have a minimum, say so plainly. Every ad you write is either filtering or it isn't, and vague copy filters nothing.",
        ],
      },
      {
        heading: "Some of it isn't the leads",
        paragraphs: [
          "It's worth checking one uncomfortable possibility before blaming the campaign: how long is it taking to ring these people?",
          "Instant Form leads go cold faster than almost any other kind, precisely because they took so little effort. Someone who tapped through in five seconds has minimal investment in remembering it. Call them three days later and of course they sound confused — they've genuinely forgotten, and that reads exactly like a bad lead.",
          "The same enquiry called within the hour behaves completely differently. Before concluding the leads are junk, check how quickly they're being contacted, and how many attempts are being made. One unanswered call at two in the afternoon is not a fair test of anything.",
        ],
      },
      {
        heading: "The trade-off nobody mentions",
        paragraphs: [
          "Every one of these changes will make your cost per lead look worse. That's not a side effect, it's the mechanism — you're deliberately buying fewer, more considered enquiries.",
          "Which means cost per lead stops being a useful measure the moment you start optimising for quality. If forty leads at £4 produce two customers and twelve leads at £15 produce four, the expensive campaign is comfortably the better one, and any report based on cost per lead will tell you the opposite.",
          "So track what happened after the call — how many were reachable, how many booked. Without that, you're optimising toward the cheapest possible way of generating people who never answer the phone.",
        ],
      },
    ],
  },
  {
    slug: "do-you-need-a-big-following-to-run-meta-ads",
    title: "Do You Need a Big Following to Run Meta Ads?",
    description:
      "A common reason businesses delay advertising is having barely any followers. It's the wrong thing to wait for, and here's why the two are largely unrelated.",
    publishedAt: "2026-08-26",
    keywords: [
      "do I need followers to run Facebook ads",
      "Facebook ads without followers",
      "how many followers to run Instagram ads",
      "Instagram ads new business UK",
    ],
    sections: [
      {
        paragraphs: [
          "It comes up in almost every first conversation. Someone wants to advertise but feels they should wait — build the page up a bit first, get to a thousand followers, make the profile look established. Advertising to nobody feels premature.",
          "It's an understandable instinct and it's the wrong sequence. Paid reach and organic reach are two largely separate systems, and waiting for one before starting the other usually costs a business months it didn't need to spend.",
        ],
      },
      {
        heading: "Paid reach doesn't come from your followers",
        paragraphs: [
          "When you post organically, Meta shows it to some portion of the people who already follow you. Your follower count is the ceiling on that, which is why growing it feels so important.",
          "Paid reach works differently. You're buying access to Meta's entire user base, filtered by location, age and behaviour. The system shows your ad to people chosen by targeting, not by whether they've heard of you. An account with eleven followers and an account with eleven thousand are bidding into the same auction for the same strangers.",
          "This is why a brand new business can run a campaign on day one and generate enquiries in the first week. The audience was never yours to build — you're renting access to it.",
        ],
      },
      {
        heading: "Where the follower count does matter",
        paragraphs: [
          "It isn't entirely irrelevant, just misunderstood. Followers don't affect delivery or cost. What they affect is what happens after someone taps your name.",
          "A proportion of people who see your ad will check the profile before enquiring, particularly for anything involving trust, money or their body. What they're looking for isn't a follower number — it's evidence that the business is real and currently operating.",
          "A profile with nine posts and forty followers reads as a small business. A profile with two posts from last year and no bio reads as abandoned, and that's the one that costs you enquiries. The fix takes an afternoon, not six months.",
        ],
      },
      {
        heading: "What's actually worth having before you spend",
        paragraphs: [
          "There's a short list of things that genuinely affect results, and none of them is a follower count:",
        ],
        bullets: [
          "A profile that looks live — a clear bio saying what you do and where, a handful of recent posts, contact details that work",
          "Somewhere for the enquiry to land — a landing page or an instant form, not just a link to your homepage",
          "A way to be contacted that suits the customer, which for most local businesses means WhatsApp or a phone number, not only email",
          "Someone able to reply quickly, because response speed changes outcomes far more than anything on your profile",
          "The Pixel installed, so the campaign can learn from day one rather than starting blind",
        ],
      },
      {
        heading: "The cost of waiting",
        paragraphs: [
          "Building a following organically from a standing start is slow, unpredictable work, and for most local service businesses it isn't where the customers come from anyway. A plumber does not need an audience. They need to appear in front of people whose boiler has stopped working.",
          "There's also a compounding cost to delay. The Pixel only records visitors from the day it's installed, campaigns need weeks to settle before their numbers mean anything, and the audiences you'll eventually want to retarget can only be built by having traffic in the first place. Six months of waiting isn't neutral — it's six months of data you never collected.",
          "Meanwhile the ads themselves tend to grow the following as a side effect. People who see your ads and aren't ready to buy often follow instead, which means the audience you were waiting to build arrives as a by-product of advertising rather than a prerequisite for it.",
        ],
      },
      {
        heading: "The honest version",
        paragraphs: [
          "If your profile is genuinely empty, spend an afternoon on it before you spend money. Write the bio, post a few pieces of real work, make sure someone tapping your name finds a business that clearly exists. That's worth doing and it's a day's work.",
          "But don't confuse that with needing an audience. The number under your name has almost no bearing on whether your ads reach the right people or what they cost.",
          "The businesses that struggle with paid advertising are rarely the ones with small followings. They're the ones sending traffic somewhere weak, or letting enquiries sit unanswered until the person has booked elsewhere.",
        ],
      },
    ],
  },
  {
    slug: "what-the-meta-pixel-actually-does",
    title:
      "What the Meta Pixel Actually Does, and Why It Matters More Than It Used To",
    description:
      "The Pixel isn't just analytics. It's what tells Meta which of your ads produced real customers, and without it the system is optimising half blind.",
    publishedAt: "2026-08-25",
    keywords: [
      "Meta Pixel explained",
      "Facebook pixel small business",
      "what does the Meta Pixel do",
      "Conversions API small business UK",
    ],
    sections: [
      {
        paragraphs: [
          "The Meta Pixel gets explained as a tracking tool, which makes it sound like analytics — a way of counting visitors that you could reasonably put off until you've got time.",
          "That undersells what it does. The Pixel isn't primarily there so you can look at numbers. It's there so Meta can learn which people are worth showing your ads to. Without it you're not just missing reporting, you're running campaigns that can't improve.",
        ],
      },
      {
        heading: "The feedback loop is the point",
        paragraphs: [
          "When you run a campaign, Meta makes a series of guesses about who might respond. What turns guessing into targeting is finding out what happened next.",
          "The Pixel is what closes that loop. It reports back that this particular person, from this particular ad, went on to fill in your form. Meta then goes looking for more people who resemble the ones who converted, rather than the ones who merely clicked.",
          "That distinction matters enormously. Without conversion data, the system optimises toward clicks — and the people most likely to click an advert are not reliably the people most likely to become customers. You end up paying for attention rather than enquiries.",
        ],
      },
      {
        heading: "What it actually records",
        paragraphs: [
          "By default the Pixel records page views. The useful part is the events you define on top of that — the specific actions that matter to your business:",
        ],
        bullets: [
          "Lead — someone submitted your enquiry form. For most service businesses this is the only event that really matters",
          "Contact — a phone tap or a click through to WhatsApp, which often captures people who'd never fill in a form",
          "ViewContent — someone looked at a specific service or pricing page, a useful signal of genuine interest",
          "CompleteRegistration or Schedule — a booking made, where you take appointments online",
          "Purchase — for anything sold directly on the site, with the value attached so return can be calculated properly",
        ],
      },
      {
        heading: "Why browser tracking alone stopped being enough",
        paragraphs: [
          "The Pixel runs in the visitor's browser, and browsers have become considerably less accommodating. Privacy settings, tracking prevention and ad blockers all interfere with it, and a meaningful share of conversions simply never get reported.",
          "The consequence isn't only inaccurate reporting. Every missing conversion is a piece of learning the system never receives, so campaigns optimise on a partial picture and costs drift upward.",
          "This is what the Conversions API addresses. Instead of relying solely on the visitor's browser, your server sends the same events directly to Meta. Both methods run together, each event carries a shared identifier so the same conversion isn't counted twice, and between them they recover a good deal of what the Pixel alone loses.",
          "Setting both up is more work than pasting in a snippet, and it's genuinely worth it once you're spending real money.",
        ],
      },
      {
        heading: "It only counts from the day you install it",
        paragraphs: [
          "This is the part people regret. The Pixel has no memory of anything before it existed. It cannot be pointed at last year's traffic, and there's no way to reconstruct the audience you'd have built.",
          "So the sensible move is to install it now, even if advertising is months away. It costs nothing to run, it quietly accumulates the audience you'll later want to retarget, and by the time you launch you're starting with history rather than from zero.",
          "The reverse is a genuinely expensive mistake — running ads for months with no Pixel, then installing one and effectively starting the learning process again from nothing.",
        ],
      },
      {
        heading: "The obligations that come with it",
        paragraphs: [
          "Tracking visitors brings responsibilities under UK GDPR and PECR. Non-essential tracking needs consent, which means a cookie banner that genuinely works — one that doesn't fire the Pixel until someone agrees, rather than one that announces tracking has already started.",
          "Your privacy policy should say plainly what you collect and why. None of this is onerous, but it is the sort of thing that gets skipped and then becomes a problem later.",
          "Take particular care with sensitive categories. Never send event data that reveals health conditions, financial circumstances or anything similar — a treatment name in a URL passed back as a conversion event is exactly the kind of detail that shouldn't be leaving your site.",
        ],
      },
    ],
  },
  {
    slug: "retargeting-for-small-businesses",
    title: "How to Set Up Retargeting When You're a Small Business",
    description:
      "Most people who visit your website leave without contacting you. Retargeting is how you get a second attempt, and it's usually the cheapest advertising you'll run.",
    publishedAt: "2026-08-24",
    keywords: [
      "Facebook retargeting small business",
      "warm audience ads UK",
      "how to set up retargeting ads",
      "Meta remarketing for small business",
    ],
    sections: [
      {
        paragraphs: [
          "The overwhelming majority of people who land on your website leave without doing anything. They read a bit, maybe check your prices, and then something interrupts them — a phone call, a train stop, a child. They meant to come back. They didn't.",
          "Retargeting is simply showing an ad to those people afterwards. It's one of the few pieces of advertising where the audience already knows who you are, and for most small businesses it's the cheapest source of enquiries available.",
        ],
      },
      {
        heading: "Why it costs so much less",
        paragraphs: [
          "A cold audience ad has to do three jobs at once: get attention, explain who you are, and persuade someone to act. A retargeting ad only has to do the third, because the first two already happened.",
          "That difference shows up in the numbers. Retargeting audiences are small, so they won't carry your whole campaign — but the cost per enquiry is usually a fraction of what cold traffic costs, because you're talking to people who already showed interest.",
          "It's the closest thing in advertising to picking up money you've already spent to earn. You paid to get those visitors once. Retargeting is what stops that spend evaporating when they don't convert on the first visit.",
        ],
      },
      {
        heading: "You need the Pixel installed first",
        paragraphs: [
          "Retargeting depends on Meta knowing who visited your site, and that requires the Meta Pixel — a small piece of tracking code on every page. Without it there's no audience to retarget, and no way to build one retrospectively.",
          "This is the part worth doing today even if you're not advertising yet. The Pixel only records people who visit after it's installed. Every week it isn't there is a week of visitors you can never reach again.",
          "It's also worth setting up the Conversions API alongside it if you can. Browser-based tracking gets blocked by privacy settings and ad blockers fairly often, and sending the same events server-side fills in a meaningful share of what the Pixel alone misses.",
        ],
      },
      {
        heading: "The audiences actually worth building",
        paragraphs: [
          "Resist the urge to retarget everyone who ever touched your business. Intent varies enormously between someone who watched three seconds of a video and someone who started filling in your contact form. Separate them:",
        ],
        bullets: [
          "Visited your pricing or services page — the highest intent group on your site, and the one to spend most of your retargeting budget on",
          "Started your enquiry form but didn't submit it — small, but usually the best-converting audience you'll ever build",
          "Visited any page in the last 30 days — a broader catch-all for when the sharper audiences are too small to deliver",
          "Engaged with your Instagram or Facebook page — useful when your website traffic is still low, since it doesn't depend on the Pixel",
          "Watched most of a video — worth separating by how much they watched; someone who finished it is a different prospect from someone who scrolled past at two seconds",
        ],
      },
      {
        heading: "What the ad should actually say",
        paragraphs: [
          "The most common mistake is showing retargeted people the same ad they've already seen. They didn't act on it the first time, so repeating it mostly just annoys them.",
          "Assume they know who you are and answer whatever stopped them instead. If price was the hesitation, be direct about pricing. If it's trust, show a real result or the people behind the business. If it's simply that they got distracted, a plain reminder with an easy next step often does the job on its own.",
          "Keep the frequency sensible. These audiences are small, so a normal budget can end up showing the same person your ad several times a day, which turns a useful reminder into an irritation. Capping how often it appears, and refreshing the creative every few weeks, keeps it working.",
        ],
      },
      {
        heading: "When it's worth turning on",
        paragraphs: [
          "Retargeting needs traffic to retarget. If your site gets a handful of visitors a week, the audience will be too small for Meta to deliver against, and you're better off putting everything into reaching new people first.",
          "The sensible sequence is: install the Pixel now, run cold campaigns to build traffic, and switch retargeting on once there's a real audience to work with. By then you'll have weeks of visitors already collected, waiting.",
          "One caveat worth knowing: if your business falls under a special ad category — credit, employment or housing — website custom audiences aren't available to you in the usual way. Worth checking before you build a plan around it.",
        ],
      },
    ],
  },
  {
    slug: "meta-instagram-ads-health-beauty-wellness",
    title: "Meta & Instagram Ads for Health, Beauty & Wellness",
    description:
      "Salons and clinics are a natural fit for Instagram ads, but they face the strictest rules on the platform. Here's what you can advertise, and what works instead.",
    publishedAt: "2026-08-23",
    keywords: [
      "Instagram ads for salons",
      "Facebook ads for beauty clinics UK",
      "Instagram advertising for aesthetics clinics",
      "social media ads for wellness businesses",
    ],
    sections: [
      {
        paragraphs: [
          "Few sectors are better suited to Instagram than this one. The work is visual, the results are the product, and people genuinely enjoy following salons and clinics they like the look of. On paper it's the easiest advertising job there is.",
          "In practice it's one of the hardest, because health, beauty and wellness sit under the strictest advertising rules on the platform. The most persuasive assets these businesses own — the transformation photo, the message that speaks directly to someone's insecurity — are the exact things Meta prohibits.",
          "That's worth understanding properly rather than discovering through a string of rejected ads.",
        ],
      },
      {
        heading: "Why the rules are tighter here",
        paragraphs: [
          "Meta's position is that people shouldn't feel identified by an advert. An ad implying you know something about someone's body, health or appearance crosses that line, and it's enforced more strictly in this category than anywhere else.",
          'This catches ordinary, well-meaning copy constantly. "Struggling with acne?" and "Unhappy with your smile?" both imply knowledge about the reader. "Book an acne consultation" and "Cosmetic dentistry in Manchester" describe the same service to the same audience without making any claim about who\'s reading.',
          "The distinction feels pedantic until you realise it's the difference between an account running smoothly and an account under review.",
        ],
      },
      {
        heading: "The two things you can't do",
        paragraphs: [
          "Before-and-after imagery is prohibited for body and health transformations. This is the one that hurts most, because it's usually the single most convincing asset a clinic has.",
          "Promising outcomes is the second. Ads must not suggest results that can't reasonably be expected, and specific claims about how much someone will change make it worse rather than more credible.",
          "There's no clever workaround for either, and anyone offering you one is putting your ad account at risk to win your business. The productive question isn't how to get transformation photos approved — it's what to run instead, because the alternatives are genuinely effective.",
        ],
      },
      {
        heading: "What works instead",
        paragraphs: [
          "The thing actually stopping most people booking isn't doubt about whether the treatment works. It's not knowing what they're walking into — whether it hurts, how long it takes, what it costs, and whether they'll feel judged when they arrive.",
          "Advertising that answers those questions tends to outperform transformation photos anyway, and it happens to be entirely compliant:",
        ],
        bullets: [
          "The room — clean, calm, well lit. People are deciding whether they'd feel comfortable there, and they decide fast",
          "The practitioner talking to camera, explaining what a first appointment involves. Faces build trust in a way interiors can't",
          "Process footage — the tools, the preparation, the steps. It reads as competence without claiming anything",
          "Plain pricing. In a sector where prices are often hidden, publishing yours is a genuine differentiator and it filters out enquiries you'd have wasted time on",
          "Practical detail — parking, opening hours, how long to allow, whether there's downtime afterwards",
        ],
      },
      {
        heading: "The booking gap matters more than the ads",
        paragraphs: [
          "Appointment-led businesses share a specific problem: enquiries arrive at the worst possible time. Someone sees your ad at nine in the evening, sends a message asking about availability, and nobody sees it until the following afternoon because the team was with clients all day.",
          "By then a good proportion have booked elsewhere. Not because the other place was better — because it replied.",
          "This is why we'd usually push a clinic to sort out how enquiries get answered before increasing ad spend. If messages sit overnight, more advertising just produces more people who go somewhere else. Getting every channel into one place, so evening enquiries are seen and answered, tends to change the numbers more than any change to the ads.",
        ],
      },
      {
        heading: "Where to put the budget",
        paragraphs: [
          'Advertise a specific treatment rather than the business in general. "Book a facial" gives someone a decision to make; "award-winning salon in Leeds" doesn\'t. Pick the treatment with a good margin and reasonable repeat potential, and build the campaign around that one thing.',
          "Keep the radius tight. People travel a long way for a wedding venue and almost no distance for a regular appointment, so a wide radius mostly buys you enquiries that will never convert into a standing booking.",
          "And be realistic about the first month. New campaigns need time to settle before the numbers mean anything, and this is a sector where the strongest results usually come from the second visit onwards rather than the first.",
        ],
      },
    ],
  },
  {
    slug: "how-long-before-meta-ads-work-learning-phase",
    title:
      "How Long Before Meta Ads Start Working? The Learning Phase Explained",
    description:
      "Meta ads rarely perform properly in week one, and there's a mechanical reason for it. Here's what the learning phase is and what a realistic timeline looks like.",
    publishedAt: "2026-08-22",
    keywords: [
      "Facebook ads learning phase",
      "how long for Facebook ads to work",
      "Meta ads results timeline",
      "why are my Facebook ads not working yet",
    ],
    sections: [
      {
        paragraphs: [
          "The first few days of a new campaign are almost always disappointing. Costs look high, the leads are thin, and the obvious conclusion is that the ads don't work and the money is being wasted.",
          "Sometimes that's true. Far more often the campaign is doing exactly what it's supposed to be doing at that stage, and switching it off is the single most expensive mistake a business can make with paid advertising.",
        ],
      },
      {
        heading: "What the learning phase actually is",
        paragraphs: [
          "When you launch an ad set, Meta doesn't yet know which people respond to it. It has your targeting, your budget and your creative, but no evidence about who actually converts.",
          "So it experiments. It shows your ad across different segments of your audience, at different times, in different placements, and watches what happens. This is the learning phase, and Meta labels it as such in Ads Manager — it isn't something agencies invented to buy themselves time.",
          "During this period performance is genuinely unstable, and deliberately so. The system is spending some of your budget on finding out what doesn't work, because that's the only way to establish what does.",
        ],
      },
      {
        heading: "Why it takes as long as it does",
        paragraphs: [
          "Meta's own guidance is that an ad set generally leaves the learning phase after roughly 50 optimisation events within a seven-day window. If you're optimising for leads, that means about 50 leads a week before delivery settles.",
          "That threshold is where small budgets run into arithmetic. Take a hypothetical business paying around £5 per lead. Fifty leads a week is roughly £250 a week in ad spend — about £35 a day — before the system has enough signal to stabilise properly.",
          "Most small businesses start well below that, and that's a perfectly reasonable decision. But it's worth understanding the consequence: at £10 a day, you're not going to hit 50 events in a week, so the ad set may sit in learning for longer, or never fully exit it. Results still come, they're just noisier and take longer to settle.",
          "This is also the honest argument against splitting a small budget across several campaigns. Three campaigns at £5 a day each gather a third of the signal apiece. One campaign at £15 concentrates it, and concentrated signal is what the system needs.",
        ],
      },
      {
        heading: "The mistake that quietly restarts the clock",
        paragraphs: [
          "Significant edits to an ad set — changing the budget substantially, swapping the targeting, altering the optimisation event, replacing the creative — send it back into the learning phase. The progress it made is gone and it starts gathering evidence again.",
          "This creates a trap that catches a lot of people. Performance looks poor, so you make a change. That resets learning, so performance looks poor again, so you make another change. The campaign never gets far enough to stabilise, and the conclusion drawn at the end of the month is that Meta ads don't work for this business.",
          "The practical rule is to decide your changes in advance and make them deliberately, rather than reacting to a bad afternoon. Small budget adjustments are usually tolerated; wholesale changes are not.",
        ],
      },
      {
        heading: "A realistic timeline",
        paragraphs: [
          "What follows is a general shape rather than a promise — every business, budget and market behaves differently:",
        ],
        bullets: [
          "Days 1 to 4 — expect volatility and a cost per lead that looks alarming. Nothing meaningful can be concluded here. Leave it alone",
          "Days 5 to 14 — delivery usually begins to settle and a genuine cost per lead starts to emerge. This is the earliest point worth forming an opinion",
          "Weeks 3 to 4 — enough data to judge the creative properly and see which version is carrying the campaign. First sensible point to make real changes",
          "Months 2 to 3 — the campaign should be reasonably predictable, and the useful work shifts from the ads to what happens after the enquiry arrives",
        ],
      },
      {
        heading: "What to judge, and when",
        paragraphs: [
          "In the first fortnight, judge the mechanics rather than the outcome. Are the ads being delivered? Is anyone clicking? Are leads arriving with real contact details? Those tell you the campaign is functioning, which is all you can reasonably ask early on.",
          "From the third week, cost per lead becomes a fair measure. By the second month, the question worth asking is a different one entirely — not what a lead costs, but how many of them turn into paying customers. That number is usually determined by how quickly enquiries get answered rather than by anything in the ad account.",
          "The one thing worth committing to before you start is a minimum run. Give a campaign at least a month before deciding, and budget for that month up front. Advertising switched off in week two costs you the whole spend and teaches you nothing, which is genuinely the worst of both outcomes.",
        ],
      },
    ],
  },
  {
    slug: "why-meta-ads-get-rejected",
    title: "Why Meta Ads Get Rejected — and How to Get Them Approved",
    description:
      "Most ad rejections come down to a handful of predictable causes. Here's what actually triggers them, and how to write copy that gets approved first time.",
    publishedAt: "2026-08-21",
    keywords: [
      "Facebook ad rejected",
      "why was my Facebook ad rejected",
      "Meta ad policy UK",
      "Facebook ads approval process",
    ],
    sections: [
      {
        paragraphs: [
          "You write the ad, you pick the photo, you set the budget, and a few hours later there's an email saying your ad wasn't approved. No explanation you can make sense of, just a policy name and a link.",
          "It feels arbitrary, and the first assumption is usually that you've done something seriously wrong. Almost always you haven't. Rejections cluster around a small number of predictable causes, and once you know what they are, writing an ad that clears review first time stops being guesswork.",
        ],
      },
      {
        heading: "The review is automated, and it isn't personal",
        paragraphs: [
          "Ads are reviewed at a scale no human team could handle, so the first pass is done by automated systems reading your text, your image and the page you're sending people to. Those systems are pattern-matching, not reasoning about your intent.",
          "This has two practical consequences. The first is that a perfectly honest ad can be rejected because a phrase resembles one used by advertisers who weren't honest. The second is that appealing genuinely works, because a human review often overturns it.",
          "So treat a rejection as information rather than a verdict. What matters is reading the specific policy cited, because the fix is usually a single sentence.",
        ],
      },
      {
        heading: "Personal attributes: the rule that catches almost everyone",
        paragraphs: [
          "This is the single most common reason a legitimate small business ad gets pulled, and it surprises people every time because the copy sounds completely reasonable when you read it aloud.",
          "The rule is that your ad must not imply you know something personal about the person seeing it — their health, their finances, their age, their religion, their relationship status. Meta's concern is that people shouldn't feel identified or singled out by an advert.",
          'The tell is the second-person question. "Struggling with back pain?" implies you know the reader has back pain. "Book a back pain assessment in Birmingham" says the same thing about your service without making a claim about the reader. Same offer, same audience, completely different outcome at review.',
          'It applies far more widely than health. "In debt?", "Overweight?", "Recently divorced?" and "Are you over 50?" all trip the same rule. The fix is nearly always to describe what you do rather than who you think is reading.',
        ],
      },
      {
        heading: "Unrealistic outcomes and before-and-after images",
        paragraphs: [
          "The second big cluster is promises. Ads must not suggest outcomes that can't reasonably be expected, particularly around health, weight loss and money. Specific numbers make this worse, not better — a guaranteed figure attached to a result is one of the more reliable ways to get rejected.",
          "Before-and-after imagery is the visual version of the same rule, and it's prohibited outright for body and health transformations. This catches a lot of genuinely good businesses off guard, because before-and-afters are the most persuasive asset a clinic, gym or aesthetics practice owns.",
          "The workable alternative is to show the process and the place rather than the transformation. The room, the equipment, the practitioner explaining what happens in a first appointment. It converts better than people expect, because the thing stopping most people booking isn't doubt about the result — it's not knowing what they're walking into.",
        ],
      },
      {
        heading: "Special ad categories, and why declaring them matters",
        paragraphs: [
          "Some sectors sit in a separate regime entirely. If your ad relates to credit, employment, housing, social issues or politics, you're required to declare it as a special ad category when you build the campaign.",
          "Declaring it restricts your targeting — you lose detailed interest targeting, tight postcode radiuses and lookalike audiences in the usual form. That's the point of the rule, which exists to prevent discriminatory targeting in areas where it does real harm.",
          "The temptation is to skip the declaration to keep better targeting. Don't. Running an undeclared credit or housing ad is the kind of breach that escalates from a rejected ad to a restricted account, and getting an account reinstated is a far worse week than losing some targeting precision.",
          "Health and beauty work differently again — it isn't a special ad category, but the personal attribute and outcome rules apply with more force. If you run a clinic, assume your copy gets read more strictly than a plumber's, because it does.",
        ],
      },
      {
        heading: "What to do when an ad is rejected",
        paragraphs: [
          "Work through it in order rather than deleting the ad and starting again, which loses whatever learning the campaign has accumulated:",
        ],
        bullets: [
          "Read the actual policy named in the email — not the generic help page, the specific one linked, which usually contains examples close to what you wrote",
          "Look at your copy for anything addressed to the reader personally, and rewrite it to describe your service instead",
          "Check the landing page too — ads are reviewed alongside the page they point to, and a compliant ad sending traffic to a non-compliant page still fails",
          "Request a review if you believe it's wrong, and do it once rather than resubmitting repeatedly, which looks like evasion",
          "Edit the existing ad rather than creating a duplicate, so you keep the campaign's history",
        ],
      },
      {
        heading: "Getting approved first time",
        paragraphs: [
          "Most of this reduces to one habit: write about what you do, not about the person reading it. Describe the service, name the location, state the price if you have one, and let the targeting do the job of finding the right person.",
          "It's a small change in phrasing and it costs you nothing in persuasiveness. Ads written that way clear review more often, and in our experience they tend to read as more confident too — a business describing its work plainly sounds more sure of itself than one opening with a question about your problems.",
          "If you're in one of the stricter sectors, it's worth having someone check your copy against the policies before you spend anything. A rejection costs you a day. A restricted account can cost you the advertising channel altogether.",
        ],
      },
    ],
  },
  {
    slug: "crm-pipelines-explained-for-business-owners",
    title: "CRM Pipelines Explained for Business Owners Who Aren't Techy",
    description:
      "A pipeline is just the stages an enquiry passes through on its way to becoming a customer. Here's what that means in practice, and why most attempts fail.",
    publishedAt: "2026-08-20",
    keywords: [
      "simple CRM for small business UK",
      "what is a sales pipeline",
      "CRM explained for small business",
      "track enquiries small business",
    ],
    sections: [
      {
        paragraphs: [
          '"CRM" and "pipeline" are two of those words that make perfectly capable business owners assume the topic isn\'t for them. They sound like software problems — something with a dashboard, a monthly fee and a training video nobody watches.',
          "Underneath the jargon it's much simpler than that. A pipeline is just the list of stages an enquiry goes through between someone first contacting you and them becoming a paying customer. That's genuinely all it is.",
        ],
      },
      {
        heading: "What a pipeline actually is",
        paragraphs: [
          "Write down what happens to an enquiry in your business. For most, it looks something like: someone gets in touch, you speak to them, you send a price, they think about it, they book. Five steps.",
          "Those steps are your pipeline. A CRM is just a place where every enquiry sits visibly in whichever step it's currently at, instead of living in your head, a notebook, and four different apps.",
          "The value isn't in the software. It's that at any moment you can see how many people are waiting on a quote, how many said they'd think about it, and which ones haven't been contacted yet.",
        ],
      },
      {
        heading: "Why the notebook stops working",
        paragraphs: [
          "Tracking enquiries mentally works perfectly well at five a week. You remember who's who, you know who owes you a call, nothing slips.",
          "It stops working somewhere around fifteen or twenty, and the failure is gradual rather than dramatic. You don't forget the enquiry that came in an hour ago, and you don't forget the customer booked in tomorrow. What you forget is everyone in the middle — the person you quoted eight days ago who said they'd get back to you, and then didn't.",
          "That middle group is the most valuable and most neglected part of any small business. They've spoken to you, they know your price, they haven't said no. They're just waiting for a nudge nobody remembers to give them.",
        ],
      },
      {
        heading: "The stage that quietly loses you money",
        paragraphs: [
          'If you only ever fix one thing, make it this: know exactly who is sitting in the "quoted, waiting to hear back" stage, and have a habit of following up with them.',
          "Most businesses lose more revenue here than anywhere else in their marketing. Not to competitors, and not because the price was wrong — simply because the conversation stopped and nobody restarted it. A single follow-up message a week later recovers a meaningful share of those.",
          "This is also why a pipeline and paid advertising belong together. If you're spending money to generate enquiries and then losing a chunk of them in the middle stage, more ad budget just pushes more people into the same leak.",
        ],
      },
      {
        heading: "Keeping it simple enough to actually use",
        paragraphs: [
          "Most CRM attempts fail for one reason: someone builds something far too complicated, it becomes a chore to update, and within a month it's abandoned and quietly out of date — which is worse than no system at all, because now you don't trust what it says.",
          "A few things keep it usable:",
        ],
        bullets: [
          "Four to six stages, maximum — if you can't say them out loud from memory, it's too complex",
          'Name them after what actually happens, not sales jargon — "Quoted" and "Waiting to hear back" beat "Qualified opportunity"',
          "Everyone who touches an enquiry uses it, or it drifts out of date within a fortnight",
          "Every enquiry has one clear owner, so nobody assumes someone else is handling it",
          "It updates itself where possible — enquiries arriving from your ads, inbox or website should land in it automatically rather than needing typing in",
        ],
      },
      {
        heading: "What it won't do",
        paragraphs: [
          "A pipeline doesn't sell anything. It won't make a bad offer attractive or turn a slow reply into a fast one — it just makes visible what's already happening, which is often uncomfortable the first time you look at it properly.",
          "It also isn't free of effort. Something has to keep it current, whether that's a person or automation. A CRM nobody updates is just a more expensive notebook.",
        ],
      },
      {
        heading: "Getting started",
        paragraphs: [
          "You don't need software to begin. Write down your five stages on paper, then list every open enquiry under the right one. Most people find several they'd completely forgotten, and following those up is usually worth more than the next month of ad spend.",
          "When you want it running properly — enquiries flowing in automatically from your ads and inbox, follow-up happening without anyone remembering — that's what we build for clients from the Growth plan up. Get in touch for a free strategy call.",
        ],
      },
    ],
  },
  {
    slug: "checklist-before-first-meta-ad-campaign",
    title: "A Simple Checklist Before You Launch Your First Meta Ad Campaign",
    description:
      "Most first campaigns fail on something set up before launch, not on the ads themselves. Fifteen things worth checking while it's still cheap to fix them.",
    publishedAt: "2026-08-19",
    keywords: [
      "how to start Facebook ads checklist",
      "Meta ads setup checklist",
      "launching first Instagram ad campaign",
      "what to do before running Facebook ads",
    ],
    sections: [
      {
        paragraphs: [
          "The frustrating thing about a first campaign going badly is that the cause is usually decided before it ever goes live. The targeting was fine, the creative was fine — but the Pixel wasn't firing, or the objective was set to traffic, or the page the clicks landed on took six seconds to load on a phone.",
          "None of that is difficult to fix. It's just far cheaper to fix beforehand than to discover three weeks and several hundred pounds later. Here's what's worth checking first, roughly in the order you'll meet it.",
        ],
      },
      {
        heading: "Before you spend anything: the account setup",
        paragraphs: ["Dull, and the source of most launch-day problems:"],
        bullets: [
          "The ad account is in your name, not your agency's — this matters more than it sounds, because campaign history and accumulated Pixel data stay with whoever owns the account when you part ways",
          "Currency is set correctly — Meta will not let you change it afterwards, and fixing it means creating a whole new ad account from scratch",
          "A working payment method that won't decline — a card being refused is one of the most common reasons a first campaign fails to publish, and the error message rarely says so clearly",
          "The correct Facebook Page and Instagram account are connected — if you run more than one business, check this carefully, because ads defaulting to the wrong brand is easy to miss until someone points it out",
          "The Meta Pixel is installed and actually firing, verified in Test Events rather than assumed — without it Meta has no idea which clicks turned into enquiries, and cannot optimise toward the ones that do",
        ],
      },
      {
        heading: "The campaign settings that matter most",
        paragraphs: [
          "A handful of choices here account for most of the difference between a campaign that works and one that quietly wastes money:",
        ],
        bullets: [
          "The objective is leads or conversions, not traffic or engagement — this is the single most consequential setting, because it tells Meta what kind of person to go and find",
          "The budget is enough to gather data — a campaign fed too little sits in its learning phase, optimising badly, and the poor results get blamed on the platform rather than the budget",
          "Placements are left open unless you have a specific reason to restrict them, since narrowing them shrinks the pool Meta can buy from and usually raises costs",
          "Location targeting matches your realistic service area — a radius wider than you'd actually travel spends money on enquiries you'll turn down",
          "If your business touches credit, employment or housing, the Special Ad Category is declared — running restricted ads without declaring risks your ads and eventually your account",
        ],
      },
      {
        heading: "Where the click lands",
        paragraphs: [
          "You've now paid for the click. Everything from here decides whether it was worth anything.",
        ],
        bullets: [
          "The page loads quickly on a phone over mobile data, not just on your office wifi",
          "The first thing on the page says what the ad said, in recognisably the same words — sending a specific ad to a generic homepage is the most expensive mismatch there is",
          "There's one obvious next action rather than four competing ones",
          "The form asks only for what you genuinely need to have a first conversation — every extra field costs completions",
          "Something on the page proves you're a real business: real photos, an address, genuine reviews",
        ],
      },
      {
        heading: "What happens after the enquiry arrives",
        paragraphs: [
          "This is the part almost nobody checks before launching, and it's where good campaigns most often come apart. An ad that generates enquiries nobody answers has cost you money and produced nothing.",
        ],
        bullets: [
          "Someone is actually responsible for watching for new enquiries, and knows they are",
          "Notifications are switched on for whichever channel the leads arrive through — enquiries sitting unread in an app nobody checks is depressingly common",
          "There's a plan for enquiries arriving outside working hours, even if it's only an acknowledgement until morning",
          "You know what you'll say — a couple of prepared replies to common questions turns a five-minute response into a thirty-second one",
        ],
      },
      {
        heading: "One last thing before you press publish",
        paragraphs: [
          "Decide in advance what you'll judge the campaign on, and give it long enough to be judged fairly. Meta needs a couple of weeks of consistent spend before performance settles, so a decision made on day three is being made on noise.",
          "Write down the number that matters — cost per enquiry, or better, cost per booked customer — and the date you'll review it. Doing that beforehand stops you turning a campaign off during the normal early wobble, which is the most common way a first campaign gets abandoned just before it starts working.",
        ],
      },
      {
        heading: "Getting started",
        paragraphs: [
          "If you'd rather someone went through this with you before you spend anything, that's what a strategy call is for. Get in touch and we'll look at your setup, your budget and what's realistic for your business — even if the answer is that you're not quite ready to start yet.",
        ],
      },
    ],
  },
  {
    slug: "organic-social-vs-paid-ads",
    title: "Organic Social vs Paid Ads: Why You Probably Need Both",
    description:
      "They do genuinely different jobs, and the handover between them decides whether an interested person enquires or quietly moves on. Here's how they fit together.",
    publishedAt: "2026-08-18",
    keywords: [
      "organic vs paid social media",
      "do I need to post on social media if I run ads",
      "organic social media for small business",
      "social media strategy small business UK",
    ],
    sections: [
      {
        paragraphs: [
          "It's usually framed as a choice: should we be posting consistently, or should we put that effort and money into ads? For most small businesses it isn't really a choice, because the two aren't alternatives — they do different jobs, and each one is noticeably weaker without the other.",
          "The interesting part isn't the comparison. It's what happens in the handover between them, which is where most businesses quietly lose enquiries they'd already paid for.",
        ],
      },
      {
        heading: "They're doing two different jobs",
        paragraphs: [
          "Paid ads buy reach among people who don't know you exist. That's their entire function, and nothing else does it as quickly or as predictably. You decide who sees you, roughly how many of them, and when.",
          "Organic posting does almost the opposite. Its reach is mostly limited to people who already follow you or have already come across you — which sounds like a weakness until you consider that those are exactly the people closest to buying. Organic isn't a discovery channel for most small businesses; it's a credibility and depth channel for people already circling.",
          "Judging one by the other's yardstick is where the confusion starts. Organic posts that reach a few hundred people look like a failure next to an ad reaching thousands. But if those few hundred include people currently deciding whether to trust you, the comparison isn't measuring anything useful.",
        ],
      },
      {
        heading: "The moment they check your profile",
        paragraphs: [
          "Here's the interaction that gets overlooked, and it's the strongest practical argument for doing both.",
          "Someone sees your ad. It lands, they're interested — and before enquiring, a large share of people will tap through to your profile to see who you actually are. That check takes about four seconds, and what they find decides a lot.",
          "A profile with recent posts, real work, and some evidence the business is active reassures them and they carry on. A profile whose last post was eighteen months ago raises a quiet doubt — are these people still trading, are they any good, is this worth the risk? They rarely articulate it. They just don't enquire, and nothing in your ad reporting will ever tell you that's why.",
          "This is what makes the two genuinely interdependent. Paid does the work of getting someone interested; organic is the credibility check that happens immediately afterwards. Spending well on ads while your profile sits dormant means paying to send people to something that undermines the ad.",
        ],
      },
      {
        heading: "What each one genuinely can't do",
        paragraphs: [
          "Being honest about the limits on both sides makes the split easier to reason about:",
        ],
        bullets: [
          "Organic can't be scaled on demand — if you need enquiries next week, posting more won't reliably produce them, and there's no dial to turn",
          "Organic can't be targeted — you reach whoever the platform shows it to, largely people already connected to you",
          "Paid can't build trust on its own — an ad is a claim about your business; a profile full of real work is evidence for it",
          "Paid stops the moment you stop paying — the reach ends with the budget, whereas posts and the credibility they build stay put",
          "Neither fixes a weak offer — both simply get more people to the same decision faster",
        ],
      },
      {
        heading: "A realistic split when you're short on time",
        paragraphs: [
          "The usual failure isn't choosing wrongly — it's committing to an organic schedule nobody can sustain, posting daily for three weeks, then stopping entirely. A dormant profile with a burst of activity last spring reads worse than a modest but current one.",
          "For most small businesses, a sustainable rhythm beats an ambitious one. A couple of genuinely useful posts a week, kept up indefinitely, does the credibility job perfectly well. Real work, finished jobs, the team, answers to questions customers actually ask — none of which needs to be polished to count.",
          "Put the money into paid, because that's what buys reach and it's the part that scales. Put the time into keeping the profile current and credible, because that's the part that decides whether the reach converts. And bear in mind that the organic post which gets the most likes isn't necessarily the best ad creative — engagement and enquiries are different outcomes, and the crossover is less direct than it looks.",
        ],
      },
      {
        heading: "Getting started",
        paragraphs: [
          "If you're running ads while your profile sits mostly untouched, that gap is worth closing before increasing budget — it's cheaper to fix than more spend is to buy. Get in touch for a free strategy call and we'll look at both sides of it together.",
        ],
      },
    ],
  },
  {
    slug: "meta-instagram-ads-for-professional-services",
    title: "Meta & Instagram Ads for Professional Services: What's Different",
    description:
      "Accountants, solicitors and consultants can't advertise like a takeaway. Longer decisions, higher lead values, and platform rules most firms don't know about.",
    publishedAt: "2026-08-17",
    keywords: [
      "Facebook ads for professional services",
      "lead gen ads for consultants",
      "Instagram ads for accountants",
      "digital marketing for solicitors UK",
    ],
    sections: [
      {
        paragraphs: [
          "Professional services sit awkwardly with most advertising advice. The standard playbook assumes a fairly quick decision, a visual product, and a customer who can be nudged into acting today. Nobody impulse-hires a solicitor at eleven at night because the creative was compelling.",
          "That doesn't mean Meta and Instagram ads don't work for accountants, consultants, solicitors and similar firms — it means the campaign has to be built around a longer, more considered decision, and around a set of platform rules that catch a lot of professional firms out.",
        ],
      },
      {
        heading: "The economics are different, and that changes the maths",
        paragraphs: [
          "A single professional services client can be worth thousands of pounds, often recurring over years. That changes what a sensible cost per lead looks like entirely. A figure that would be alarming for a restaurant filling midweek tables can be perfectly rational when the resulting client stays for five years.",
          "The flip side is that lead volume is usually lower and the proportion that convert is smaller, because people shop around more carefully for something they'll be trusting with their accounts, their legal position or their business strategy. Judging these campaigns on cost per lead alone tends to mislead — cost per signed client is the number that actually reflects whether it's working, even though it takes longer to establish.",
        ],
      },
      {
        heading: "Special Ad Categories — check this before you spend anything",
        paragraphs: [
          "This is the part that catches professional firms out most often, and it's worth understanding before your first campaign rather than after it gets rejected.",
          "Meta requires certain kinds of advertising to be declared as a Special Ad Category — credit, employment, housing, and social or political issues. If your firm advertises anything touching credit or lending, or roles you're recruiting for, that declaration is mandatory. Declaring it restricts your targeting significantly: age and gender targeting are removed, detailed targeting options are reduced, and location targeting is limited to a wider minimum radius than you'd otherwise use.",
          "Two practical consequences. First, if this applies to you, plan for it — a campaign designed around tight local targeting may need rethinking. Second, declare it honestly. Running restricted-category ads without the declaration risks having ads rejected and, repeated, your ad account restricted. Getting this wrong is a far more expensive problem than the targeting limitation you were avoiding.",
          "Separately, your own professional body's advertising rules still apply — the SRA, ICAEW, FCA and equivalents each have their own requirements about how services can be promoted. Meta approving an ad says nothing about whether your regulator would. That check is the firm's responsibility and worth doing properly.",
        ],
      },
      {
        heading: "Trust does most of the selling",
        paragraphs: [
          "For a considered, high-value service, credibility carries more weight than cleverness. People are choosing who to trust with something that matters, and the creative that works reflects that.",
        ],
        bullets: [
          "The actual professional on camera — a partner explaining a common problem in plain language consistently outperforms stock imagery, because clients are hiring a person rather than a firm in the abstract",
          "Genuine credentials, stated plainly — qualifications, accreditations and years in practice do quiet, unglamorous work here",
          'Real specifics about who you serve — "accountants for owner-managed construction firms" pulls harder than "accountancy services," because the right person recognises themselves immediately',
          "Careful language about outcomes — never promise a result you can't guarantee. Beyond the regulatory problem, outcome promises tend to attract exactly the enquiries you'd rather not have",
        ],
      },
      {
        heading: "Offer a smaller first step, then follow up properly",
        paragraphs: [
          "Asking a stranger to instruct your firm straight from an ad is a large leap. A smaller commitment converts far better as an opening move: a genuinely useful guide, a short review of their current position, or simply a no-obligation conversation with a real person.",
          "What matters more is what happens next, because this is where professional services campaigns most often fall down. Someone who downloads a guide about business structure in August might not be ready to move until their year end. If the enquiry sits in an inbox and nobody follows up in the meantime, you've paid to generate a lead and then handed it to whoever does stay in touch.",
          "That makes structured follow-up — a record of every enquiry, a sensible sequence of contact over weeks rather than hours, and a clear owner for each conversation — more important in this sector than in almost any other. The ads open the door; the follow-up decides whether anyone walks through it.",
        ],
      },
      {
        heading: "Getting started",
        paragraphs: [
          "If you run a professional services firm and want Meta & Instagram ads built around a longer decision cycle — with the category rules handled properly and follow-up that survives a sales cycle measured in months — get in touch for a free strategy call.",
        ],
      },
    ],
  },
  {
    slug: "what-is-a-unified-inbox-lead-generation",
    title:
      "What Is a Unified Inbox, and Why Does It Matter for Lead Generation?",
    description:
      "Enquiries arrive across six different apps and half get missed. Here's what a unified inbox actually changes, what it doesn't, and when you genuinely need one.",
    publishedAt: "2026-08-16",
    keywords: [
      "social media inbox software UK",
      "unified inbox for business",
      "manage Instagram and Facebook messages in one place",
      "shared team inbox for enquiries",
    ],
    sections: [
      {
        paragraphs: [
          "Count the places a new enquiry can reach your business. Instagram DMs. Facebook Messenger. WhatsApp. Text messages. Email. The contact form on your website. Missed calls. For most small businesses that's seven separate channels, each with its own app, its own notifications, and sometimes its own device or member of staff.",
          "A unified inbox pulls all of them into one place. That sounds like a convenience feature — a bit of tidying up — and it's routinely underestimated for that reason. In practice it's usually the difference between knowing what enquiries you've had and guessing.",
        ],
      },
      {
        heading: "The problem it's actually solving",
        paragraphs: [
          "The obvious issue is missed messages, and that's real: an enquiry sitting unread in an app nobody thought to check is simply lost. But the less obvious problems tend to cost more over time.",
        ],
        bullets: [
          "Nobody knows what's already been handled — two people reply to the same person, or everyone assumes someone else did and nobody does",
          "The business owner has no visibility — you can't manage, measure or improve a flow of enquiries you can't actually see in one place",
          "Context disappears at handover — someone covering a shift has no idea what was already discussed, so the customer repeats themselves",
          'There\'s no record to look back on — "did we ever follow up with that person from last month?" becomes unanswerable',
          "Enquiries land on personal accounts — DMs arriving on a staff member's own phone leave with them when they go on holiday, or leave the business entirely",
        ],
      },
      {
        heading: "What changes when everything lands in one place",
        paragraphs: [
          "The immediate change is that every enquiry becomes visible in a single queue, whichever channel it arrived through. From there, several things become possible that simply weren't before: assigning conversations so there's always one clear owner, seeing a person's full history even if they messaged on WhatsApp last month and Instagram today, and using saved replies for the questions you answer constantly.",
          "The part that surprises people most is the reporting. Once every enquiry passes through one system, you can finally see how many you're actually getting, how quickly they're being answered, and which channels produce the ones that turn into customers. Most businesses running ads have a rough sense of their ad metrics and almost no data on what happens after the click — this is the gap that closes.",
          "That matters more when you're paying for the enquiries. A missed message from someone who found you organically is unfortunate. A missed message from someone you paid to bring in is money spent and thrown away, and it's happening in a channel you're not watching.",
        ],
      },
      {
        heading: "What it doesn't do",
        paragraphs: [
          "A unified inbox organises conversations. It doesn't have them for you. If nobody has time to reply, consolidating the enquiries just gives you a tidier view of the ones you're missing — the automation and AI answering sit on top of it as separate things, not as features you get automatically by consolidating.",
          "It also isn't quite the seamless picture the marketing usually paints. Messaging platforms each impose their own rules about what can be accessed through their APIs and how long you have to respond, so a few things behave slightly differently than they would in the native app. It's a real limitation, though a minor one next to not seeing the message at all.",
          "And there's genuine setup involved — connecting accounts, sorting out permissions, agreeing who handles what. It's a couple of hours of faff, not a switch you flip.",
        ],
      },
      {
        heading: "Do you actually need one yet?",
        paragraphs: [
          "Not every business does, and it's worth being honest about that. If you're a sole trader getting a handful of enquiries a week, all by phone, answering them yourself as they come in, a unified inbox is solving a problem you don't have.",
          "It starts genuinely earning its place when any of these are true:",
        ],
        bullets: [
          "Enquiries are arriving on three or more channels and you're checking them separately",
          "More than one person handles enquiries, so ownership and context matter",
          "You're running paid ads, and every unanswered message is money already spent",
          "Messages arrive outside working hours and you have no reliable way of catching them",
          "You genuinely don't know how many enquiries you got last month",
        ],
      },
      {
        heading: "Getting started",
        paragraphs: [
          "A unified inbox is part of what we set up for clients from the Growth plan upwards, alongside the automated follow-up that runs on top of it. If enquiries are scattered across half a dozen apps and you suspect some are being missed, get in touch for a free strategy call and we'll map out where they're actually arriving.",
        ],
      },
    ],
  },
  {
    slug: "signs-your-landing-page-is-losing-leads",
    title: "7 Signs Your Landing Page Is Losing You Leads",
    description:
      "Your ads can do everything right and still produce nothing if the page they land on leaks. Seven specific problems to check, and how to spot them yourself.",
    publishedAt: "2026-08-15",
    keywords: [
      "landing page conversion tips",
      "why is my landing page not converting",
      "landing page mistakes lead generation",
      "improve landing page conversion rate UK",
    ],
    sections: [
      {
        paragraphs: [
          "It's a particularly frustrating way to waste money: the campaign is well built, the creative is stopping people mid-scroll, the clicks are coming in at a sensible cost — and almost nobody enquires. The instinct is to go back and change the ads, when the ads have already done their job.",
          "Everything after the click is the landing page's responsibility, and a page that leaks will quietly undo good advertising. Here are seven specific things that cause it, grouped by where in the journey they lose people.",
        ],
      },
      {
        heading: "Before they've read a word: speed and mobile",
        paragraphs: [
          "The first two problems cost you visitors who never saw your offer at all.",
        ],
        bullets: [
          "Slow loading — someone tapping an ad on a phone, often on mobile data, will give your page a couple of seconds at most. A page heavy with large uncompressed images or unnecessary scripts loses a meaningful share of visitors before anything appears, and you've already paid for every one of those clicks",
          "Not genuinely built for mobile — most ad traffic arrives on a phone. If text needs pinching to read, the page scrolls sideways, or buttons are too small to tap confidently, you're asking people to work for the privilege of enquiring. Open your own page on your phone rather than judging it on a desktop screen",
        ],
      },
      {
        heading: "The moment they land: does the page keep the ad's promise?",
        paragraphs: [
          "The next three are about continuity — whether the page delivers what the ad set up.",
        ],
        bullets: [
          "A page that doesn't match the ad — the most common and most expensive fault of the seven. An ad promoting a specific service or offer that lands on a generic homepage forces the visitor to go looking for what they were promised, and most won't bother. Whatever the ad said should be the first thing on the page, in recognisably the same words",
          "No single obvious action — pages offering four competing options (call, email, book, download, follow) spread attention instead of directing it. One primary action, repeated, converts better than five presented as equals",
          "The main action buried below the fold — if someone has to scroll to work out what you want them to do, a portion never will. The offer and the way to take it should be visible immediately, then repeated further down for people who read on",
        ],
      },
      {
        heading: "At the point of enquiring: friction and doubt",
        paragraphs: [
          "The last two lose people who were genuinely ready — which makes them the most painful of the seven.",
        ],
        bullets: [
          "A form asking for too much — every additional field costs you completions. Ask only for what you genuinely need to have a useful first conversation, and collect the rest once you're talking. A form demanding postcode, budget, company size and preferred contact time is doing your qualification at the expense of your conversion rate",
          "Nothing proving you're a real business — a stranger who arrived thirty seconds ago is being asked for their phone number. Real photos of your work, genuine reviews, a company address, a named person: these do quiet, unglamorous work. A page that could belong to anyone gets treated with the caution that deserves",
        ],
      },
      {
        heading: "A ten-minute self-check",
        paragraphs: [
          "You don't need analytics tooling to catch most of this. Click your own ad on your own phone, as though you'd never seen it before, and ask:",
          "Did the page appear quickly? Does the first thing on screen say what the ad said? Is it immediately obvious what I'm meant to do next? Could I complete the form one-handed, standing up, in under a minute? Is there anything here proving this is a real business?",
          "If you hesitate on any of those, you've found something worth fixing — and fixing the page is usually faster and cheaper than rebuilding the campaign that's pointing at it.",
        ],
      },
      {
        heading: "Getting started",
        paragraphs: [
          "Landing pages are part of what we build for every client, precisely because the campaign and the page it points to have to be designed as one thing rather than handed off between two. If your ads are generating clicks that aren't turning into enquiries, get in touch for a free strategy call and we'll look at where the drop-off is actually happening.",
        ],
      },
    ],
  },
  {
    slug: "facebook-ads-vs-instagram-ads-budget",
    title: "Facebook Ads vs Instagram Ads: Where Should Your Budget Go?",
    description:
      "Most businesses ask which platform to pick. It's usually the wrong question — here's why, and when restricting placements genuinely does make sense.",
    publishedAt: "2026-08-14",
    keywords: [
      "Instagram ads vs Facebook ads",
      "should I advertise on Facebook or Instagram",
      "Meta ads placements explained",
      "Advantage+ placements",
    ],
    sections: [
      {
        paragraphs: [
          "\"We only want to be on Instagram — our customers aren't really on Facebook.\" It's one of the most common things business owners say when setting up their first campaign, and it's usually a decision made on instinct rather than on anything from their own account.",
          "It's also, more often than not, a decision that quietly costs money. Here's why the question is framed wrongly, and when choosing between them is genuinely the right call.",
        ],
      },
      {
        heading: "They're not two platforms — they're placements in one",
        paragraphs: [
          "Facebook and Instagram ads are bought through the same system. You're not choosing between two advertising products; you're choosing which surfaces within Meta's network your ads are eligible to appear on — Facebook Feed, Instagram Feed, Stories, Reels, Marketplace, and several others.",
          "That distinction matters because of how the auction works. Meta distributes your budget toward wherever it can get you results most cheaply at any given moment. Restricting placements doesn't redirect that budget to better opportunities — it removes options from the system, leaving it to buy from a smaller pool. Less competition to win on your behalf usually means paying more, not less.",
        ],
      },
      {
        heading: '"My customers aren\'t on Facebook" — worth actually checking',
        paragraphs: [
          'This assumption is usually rooted in something real: Facebook\'s user base does skew somewhat older than Instagram\'s in the UK. But "skews older" is not the same as "absent," and the platform remains enormous across every age group that has money to spend.',
          "There's also a mismatch worth noticing between where people *post* and where they *see ads*. Someone might not have published anything to Facebook in five years while still scrolling it daily, checking Marketplace, or using Messenger constantly. Ad delivery follows attention, not posting activity — and plenty of people who'd describe themselves as \"not really on Facebook\" are reachable there.",
          "The honest answer is that you don't need to guess. Run both, let a few weeks of data accumulate, then look at the placement breakdown in Ads Manager. Your own account will tell you where your enquiries actually came from, and it fairly regularly surprises people.",
        ],
      },
      {
        heading: "Why letting Meta choose usually beats picking",
        paragraphs: [
          "Meta's automatic placement setting (Advantage+ placements) exists because the system optimises placement allocation faster and more granularly than manual selection realistically can. It's shifting delivery continuously based on live cost signals, not on a decision someone made at setup and never revisited.",
          "For most advertisers — particularly those working with modest budgets — leaving placements open is the higher-performing default. It gives the algorithm more room to find cheap conversions, and it means you're not paying a premium for a restriction you chose on a hunch. There's also a practical benefit: broader placement eligibility helps a campaign gather results faster, which matters for getting out of the learning phase.",
        ],
      },
      {
        heading: "When restricting placements genuinely makes sense",
        paragraphs: [
          "There are real cases for narrowing placements — they're just narrower than most people assume:",
        ],
        bullets: [
          "Your creative only works in one format — a vertical video built for Reels will look cropped and awkward squeezed into a right-column placement",
          "Your own placement data, over a meaningful period, shows one surface consistently generating cost-per-result well outside the others",
          "There's a specific brand or context reason a particular placement isn't appropriate for what you're advertising",
          "You're deliberately testing one placement in isolation, with a plan to reopen once you've learned what you needed",
        ],
      },
      {
        heading: "The real difference is format, not platform",
        paragraphs: [
          "If there's a practical decision to make here, it isn't Facebook versus Instagram — it's making sure your creative suits the surfaces it lands on. A Story or Reel is full-screen, vertical, fast, and expected to feel native to the feed around it. An in-feed placement is square or portrait, sits among static posts, and can carry more text before it stops being read.",
          "The advertisers who get the most out of leaving placements open are the ones who supply creative in more than one aspect ratio, so whichever surface Meta chooses, the ad actually looks like it belongs there. That's a far better use of effort than agonising over which platform to switch off.",
        ],
      },
      {
        heading: "Getting started",
        paragraphs: [
          "If you're running Instagram-only because it felt like the obvious choice, it's worth opening things up and letting a few weeks of real data settle the question. Get in touch for a free strategy call and we'll look at where your results are genuinely coming from, rather than where anyone assumed they would.",
        ],
      },
    ],
  },
  {
    slug: "ad-spend-vs-management-fees",
    title: "Ad Spend vs Management Fees: What You're Actually Paying For",
    description:
      "Two separate costs that get confused constantly — and the confusion is expensive. Here's what each one buys and what to ask before you sign with any agency.",
    publishedAt: "2026-08-13",
    keywords: [
      "Facebook ads management fees UK",
      "ad spend vs management fee",
      "how much do agencies charge for Facebook ads",
      "Meta ads agency pricing explained",
    ],
    sections: [
      {
        paragraphs: [
          "\"I've got about £1,000 a month for marketing.\" It's a completely reasonable thing to say, and it's also the point at which two very different costs get quietly merged into one — usually without anyone noticing until it causes a problem.",
          "Does that £1,000 mean £1,000 going to Meta to actually run ads, with a management fee on top? Or £1,000 total, split between the agency and the ads? Those are wildly different arrangements, and getting the answer straight before anything starts saves an awkward conversation later.",
        ],
      },
      {
        heading: "Two different things, paid to two different places",
        paragraphs: [
          "Ad spend is money that goes to Meta. It buys distribution — impressions, clicks, the actual showing of your ad to people. It's paid from your ad account on your card, and it scales directly with how much volume you want.",
          "The management fee is money that goes to whoever runs the campaigns. It buys strategy, creative, setup, ongoing optimisation and reporting. It doesn't buy a single impression.",
          "The distinction matters because they don't substitute for one another. Doubling your management fee doesn't put your ad in front of more people. Doubling your ad spend doesn't make the campaign better structured. A business that spends heavily on ads with nobody managing them wastes money slowly; a business paying a large fee with almost nothing left for ad spend has an expertly optimised campaign that barely anyone sees.",
        ],
      },
      {
        heading: "What the management fee actually buys",
        paragraphs: [
          "It's a fair question, and \"we manage your ads\" isn't much of an answer. In practice, the work sits in a few distinct areas:",
        ],
        bullets: [
          "Campaign structure — objectives, audiences, and how ad sets are organised so the platform optimises toward the outcome you actually want",
          "Creative — producing and testing the images, video and copy, then replacing them as they fatigue",
          "Tracking setup — the Pixel, Conversions API and event configuration that let Meta learn which clicks became real enquiries",
          "Ongoing optimisation — cutting what isn't working, shifting budget toward what is, and adjusting as costs move",
          "Reporting and interpretation — not just numbers, but what they mean and what changes next",
          "Judgement — knowing when a bad week is normal variance and when it's a genuine problem worth acting on",
        ],
      },
      {
        heading: "How agencies charge, and what each model rewards",
        paragraphs: [
          "There are two common structures, and neither is inherently right or wrong — but they do pull in different directions, which is worth understanding before you pick one.",
          "A percentage of ad spend, typically somewhere in the region of 10–20%, scales with your budget. It can work out cheaper at low spend levels, and it means the agency earns more as you grow. The trade-off is the incentive it creates: the agency's income rises when your ad budget rises, whether or not increasing it was the right call for you.",
          "A flat monthly fee is predictable and doesn't move with your budget. You know the cost regardless of whether you spend £500 or £5,000 with Meta that month, which makes forecasting straightforward and removes any incentive to push your budget upward. The trade-off runs the other way — at very high spend, a flat fee can end up cheaper than a percentage would have been, and at very low spend it can represent a large share of your total marketing cost.",
          "For transparency: we charge a flat monthly fee, starting at £400, with ad spend paid separately and directly to Meta. That's a deliberate choice, but it isn't the only defensible one.",
        ],
      },
      {
        heading: "Getting the split right at smaller budgets",
        paragraphs: [
          "This is where the distinction stops being academic. If your total marketing budget is modest, how you divide it genuinely affects whether the campaign can work at all.",
          "Meta's delivery system needs a consistent flow of data before it optimises well — it has to gather enough results to move out of its learning phase. A campaign starved of ad spend takes far longer to get there, or never quite does, which means poor performance that gets blamed on the platform when the real cause was a budget spread too thin.",
          "As a rough sanity check: if the management fee is consuming most of your total budget, something needs to change — either the budget goes up, or you start with a simpler, cheaper level of management and scale it as results come in. An honest agency will tell you when your budget isn't yet at a level where their full service makes sense.",
        ],
      },
      {
        heading: "What to ask before you sign with anyone",
        paragraphs: [
          "Whoever you end up working with, these questions are worth asking plainly at the start:",
        ],
        bullets: [
          "Is your fee separate from ad spend, or does it come out of the same budget?",
          "Whose name is the ad account in? You want to own it — if the agency owns the account, you can lose your campaign history and accumulated Pixel data when you leave, and that data has real value",
          "Who owns the creative and the landing pages if we part ways?",
          "Is there a minimum contract, and what's the notice period?",
          "What reporting will I get, how often, and will it show cost per lead rather than just reach and impressions?",
        ],
      },
      {
        heading: "Getting started",
        paragraphs: [
          "If you're weighing up quotes and struggling to compare them because everyone presents their pricing differently, it's usually because the split between fee and spend is being described inconsistently. Get in touch for a free strategy call — we'll break down what your budget realistically supports, and tell you straight if it isn't there yet.",
        ],
      },
    ],
  },
  {
    slug: "what-an-ai-receptionist-actually-does",
    title: "What an AI Receptionist Actually Does (and What It Doesn't)",
    description:
      "An honest look at what an AI receptionist handles well, where it genuinely falls short, and which businesses get the most out of one.",
    publishedAt: "2026-08-12",
    keywords: [
      "AI receptionist for small business UK",
      "what does an AI receptionist do",
      "AI chatbot for customer enquiries",
      "automated appointment booking small business",
    ],
    sections: [
      {
        paragraphs: [
          "\"AI receptionist\" is a term that gets used to describe everything from a basic auto-reply to something close to a full virtual employee, which makes it hard to know what you'd actually be buying. It's worth being specific — both about what these systems genuinely do well, and about where they fall short.",
          "Here's an honest breakdown, including the parts that don't tend to feature in the sales pitch.",
        ],
      },
      {
        heading: "What it actually does well",
        paragraphs: [
          "The core value is simple: it responds immediately, at any hour, to every enquiry. Not eventually, not when someone gets a moment between jobs — immediately, including at eleven o'clock on a Sunday night when the alternative is silence until Monday.",
          "Within that, the things it handles reliably are the repetitive ones:",
        ],
        bullets: [
          "Answering the same common questions it gets asked constantly — opening hours, rough pricing, which areas you cover, whether you offer a particular service",
          "Qualifying an enquiry by asking the questions you'd ask anyway, so what reaches you is already useful rather than just a name",
          "Booking appointments straight into your calendar, without the back-and-forth of proposing times",
          "Handling several conversations at once, so nobody sits in a queue during a busy spell",
          "Capturing the enquiry in writing, so even the ones that don't convert leave a record you can look back at",
        ],
      },
      {
        heading: "What it doesn't do — and shouldn't pretend to",
        paragraphs: [
          "This is the part worth being clear-eyed about, because expecting the wrong things is how businesses end up disappointed.",
          "It won't replace a salesperson on anything complex or high-value. Reading hesitation in someone's voice, sensing when to push and when to back off, negotiating a bespoke job — that's still human work, and it's usually the difference on the deals that matter most. What the AI does is make sure the conversation exists at all, so a human can pick it up warm rather than never knowing it happened.",
          "It also can't rescue a weak offer. If your pricing isn't competitive or your service isn't what people are looking for, replying in four seconds rather than four hours simply gets you to the same answer faster. Fast follow-up amplifies a good offer — it doesn't substitute for one.",
          "And it isn't set-and-forget. It answers based on what it's been given about your business, which means it needs proper setup and periodic review as your prices, services and availability change. An AI receptionist working from last year's pricing is worse than no AI receptionist at all.",
          "Finally, it should hand over quickly when a conversation turns complicated — an upset customer or a genuine complaint needs a person, and fast. A well-configured system knows its own limits and escalates rather than looping.",
        ],
      },
      {
        heading: "Should it tell people it's AI?",
        paragraphs: [
          "This comes up almost every time, and the answer is yes — be upfront about it.",
          'In practice, most people are entirely comfortable dealing with an automated assistant to book an appointment or ask a straightforward question. What they react badly to is discovering they were misled about it. Presenting the system as a human and being found out costs you far more trust than simply saying "I\'m the virtual assistant, I can get you booked in or pass you to the team" ever would.',
          "There's a practical argument too: when people know they're talking to an assistant, they tend to ask clearer, simpler questions — which is exactly the sort the system answers well.",
        ],
      },
      {
        heading: "Which businesses get the most out of one",
        paragraphs: [
          "An AI receptionist isn't equally valuable everywhere. The businesses that benefit most tend to share one of a few characteristics:",
        ],
        bullets: [
          "A high volume of similar, repetitive enquiries — the same handful of questions, over and over",
          "Real demand outside working hours, particularly evenings and weekends, that currently goes unanswered until the next working day",
          "A team that's physically unavailable exactly when enquiries peak — a restaurant mid-service, a tradesperson on a job, a workshop with everyone on the tools",
          "Paid advertising driving the enquiries, where every unanswered message is money already spent and wasted",
        ],
      },
      {
        heading: "Getting started",
        paragraphs: [
          "If your enquiries mostly arrive during working hours and you're already answering them within minutes, an AI receptionist probably isn't the first thing your business needs — a unified inbox or better follow-up might matter more. If enquiries are piling up overnight or during your busiest hours, it's solving a problem you actually have.",
          "It's included from our Scale plan, and we'd rather tell you honestly whether it fits before you pay for it. Get in touch for a free strategy call and we'll look at where your enquiries are actually coming from and when.",
        ],
      },
    ],
  },
  {
    slug: "what-makes-ad-creative-actually-convert",
    title: "What Makes Ad Creative Actually Convert (Not Just Get Likes)",
    description:
      "Creative is the biggest lever you control on Meta ad performance. Here's what separates an ad that collects likes from one that generates real enquiries.",
    publishedAt: "2026-08-11",
    keywords: [
      "Facebook ad creative best practices",
      "Meta ad creative that converts",
      "Instagram ad design tips",
      "why are my Facebook ads not converting",
    ],
    sections: [
      {
        paragraphs: [
          "It's a frustrating and surprisingly common situation: an ad performs beautifully by every visible measure — plenty of likes, a few shares, some nice comments — and generates almost no enquiries. Meanwhile a plainer ad nobody engaged with quietly brings in a steady stream of leads.",
          "This isn't bad luck. Engagement and conversion are two different outcomes, and the creative that produces one often isn't the creative that produces the other. Understanding that difference matters more than it used to, because as Meta's targeting has become increasingly automated, creative has become the main lever an advertiser actually controls.",
        ],
      },
      {
        heading: "Likes are a signal, not a goal",
        paragraphs: [
          "A like costs the viewer nothing. Filling in a form, sending a message, or picking up the phone costs them time and a small amount of commitment. Those are different psychological acts, and an ad optimised to earn the first often doesn't earn the second.",
          "Entertaining, relatable or funny creative tends to collect engagement broadly — including from people who will never be customers. Creative that converts tends to be narrower: it speaks directly to someone with a specific problem, and it's perfectly happy to be ignored by everyone else. A lower engagement rate with a lower cost per enquiry is a better ad, even though it looks worse on the surface.",
        ],
      },
      {
        heading: "The first two seconds do most of the work",
        paragraphs: [
          "Almost all of the decision to keep watching or keep scrolling happens before your ad has said anything meaningful. That makes the opening frame the single highest-leverage part of the whole creative — and it's the part most often wasted on a logo animation or a slow establishing shot.",
          "Open on the thing that's actually interesting: the finished result, the problem being solved, a face talking directly to camera, or movement of some kind. Save the branding for later in the ad, where it reinforces something the viewer already cares about rather than acting as a toll gate before they get to the point.",
        ],
      },
      {
        heading: "Design for sound off, and for the feed it lives in",
        paragraphs: [
          "A large share of people watch with the sound off, which means any ad that depends on audio to make sense is losing a substantial chunk of its audience before it starts. Captions and clear text overlays aren't an accessibility afterthought — they're a performance requirement.",
          "It's also worth being honest about production values. Highly polished, obviously corporate creative frequently underperforms simpler content that looks like it belongs in the feed around it. This is one of the few areas where a smaller business has a genuine advantage: a real phone-shot video of your actual work, your actual premises, or you actually speaking often outperforms something that looks like a television commercial, because it reads as authentic rather than as an interruption.",
        ],
      },
      {
        heading: "Specific beats clever, every time",
        paragraphs: [
          'Clever headlines win awards. Specific headlines win enquiries. "Elevate your everyday drive" tells the viewer nothing; "Ceramic coating from £395, booked in this week" tells them exactly what\'s on offer, roughly what it costs, and when they can have it.',
          "A few habits that consistently separate specific creative from vague creative:",
        ],
        bullets: [
          "Name the actual service and the actual area, so the right person immediately recognises the ad is for them",
          "Say one thing per ad — an ad trying to communicate five benefits usually communicates none of them",
          "Make the next step unmistakable and low-friction, so there's no ambiguity about what happens if they tap",
          "Match the creative to the destination — an ad promising a quote should land on a page about getting a quote, not a generic homepage",
          "Write for the person with the problem, not for your industry peers",
        ],
      },
      {
        heading: "Creative fatigue is real — plan for it",
        paragraphs: [
          "No creative works forever. Show the same image or video to the same audience often enough and performance declines — cost per result creeps up, and the temptation is to blame the targeting or the budget when the actual problem is that people have simply seen it too many times.",
          "The practical answer is to treat creative as something you refresh on a schedule rather than something you finish. Keep several variations running so the platform has options to distribute between, watch for the point where cost per result starts drifting upward, and have the next batch ready before you need it. This is also why testing creative is usually more productive than endlessly testing audiences — it's the variable with the most room to move.",
        ],
      },
      {
        heading: "Getting started",
        paragraphs: [
          "If your ads are getting attention but not enquiries, the campaign settings usually aren't the problem — the creative is doing the wrong job. Get in touch for a free strategy call and we'll look at what you're running now and where the gap between engagement and enquiries is opening up.",
        ],
      },
    ],
  },
  {
    slug: "meta-ads-vs-google-ads-which-is-right",
    title: "Meta Ads vs Google Ads: Which Is Right for Your Business?",
    description:
      "Google captures demand that already exists. Meta creates it. Here's how to tell which one your business needs first — and when running both actually makes sense.",
    publishedAt: "2026-08-10",
    keywords: [
      "Facebook ads vs Google ads",
      "Meta ads vs Google ads small business",
      "should I use Google or Facebook ads",
      "paid advertising channel comparison UK",
    ],
    sections: [
      {
        paragraphs: [
          "It's one of the first questions most business owners ask when they start thinking seriously about paid advertising, and the honest answer isn't a preference — it's a diagnosis. The two platforms do genuinely different jobs, and which one works better for you depends less on your budget than on how your customers actually go looking for what you sell.",
          "Here's the distinction that matters, and how to work out which side of it your business falls on.",
        ],
      },
      {
        heading: "The real difference: capturing demand vs creating it",
        paragraphs: [
          "Google Ads captures demand that already exists. Someone has a problem, they type it into a search bar, and you pay to appear in front of them at that exact moment. The intent is already there — you're competing to be the answer to a question they've already asked.",
          "Meta and Instagram ads work the other way round. Nobody opens Instagram intending to hire a builder or book a table. You're interrupting a scroll and creating interest that wasn't there thirty seconds earlier. That sounds like a disadvantage, and for some businesses it is — but it also means you're not limited to the number of people already searching, which for a lot of categories is a very small pool.",
          "Almost everything else — cost, creative, campaign structure, how you measure success — follows from that one difference.",
        ],
      },
      {
        heading: "When Google Ads is usually the better first move",
        paragraphs: [
          "Google tends to be the stronger starting point when the demand for what you sell is urgent, specific, and already being searched for:",
        ],
        bullets: [
          "Emergency or time-critical services — a burst pipe, a lockout, an urgent repair. Nobody scrolls Instagram looking for an emergency plumber; they search, and they call the first credible result",
          "Established categories people know how to search for, where the search volume genuinely exists in your area",
          'High-intent "near me" and location-based searching, which is a large share of local service demand',
          "Businesses where the customer already knows exactly what they want and is comparing providers rather than deciding whether to buy at all",
        ],
      },
      {
        heading: "When Meta & Instagram ads usually win",
        paragraphs: [
          "Meta tends to be stronger when what you sell is visual, discretionary, or simply not something people think to search for:",
        ],
        bullets: [
          "Visual products and experiences — food, vehicles, interiors, anything where seeing it is most of the sell",
          "Services people don't know they want until they see them, where there's little or no existing search volume to capture",
          "Retargeting people who visited your site or engaged with previous content but never enquired, which is typically far cheaper than reaching cold audiences on any platform",
          "Businesses that need volume — you can reach far more people for the same money than you can by bidding on a handful of competitive keywords",
          "Building an audience over time rather than paying afresh for every single click",
        ],
      },
      {
        heading: "What about cost?",
        paragraphs: [
          "This is where comparisons often get muddled, because the two platforms sell you different things. Google largely sells clicks from people actively searching, and in competitive categories that intent is expensive — you're bidding against everyone else who wants to be the answer to the same question. Meta largely sells reach, which is usually cheaper per person, but a far smaller proportion of those people are ready to act right now.",
          "That means a raw cost-per-click comparison between the two tells you very little. What matters is cost per booked customer, and that depends on your conversion rate, your follow-up speed, and how well the ad matches what the person was doing when they saw it. For context on the Meta side, our own live client campaigns are currently generating leads from around £4.49 — though those are specific accounts with specific targeting and creative, and results vary considerably by industry.",
        ],
      },
      {
        heading: "Why the answer is often both — in a specific order",
        paragraphs: [
          "For most established businesses, the mature answer is both. Google captures the people already looking; Meta creates awareness among people who weren't, then retargets everyone who showed interest but didn't convert. They compound rather than compete.",
          'But "both" is rarely the right place to start. Splitting a modest budget across two platforms usually means neither gets enough spend or data to perform properly — Meta in particular needs consistent, sustained budget to get out of its learning phase and start optimising. Picking one, running it properly for a few weeks, and adding the second once the first is working reliably will nearly always beat launching both at half strength.',
          "One thing worth saying plainly: if your customers genuinely are searching for what you sell in meaningful volume, Google may well be the better first pound spent — even though Meta & Instagram ads are what we do. Recommending the wrong channel because it's the one we sell would be a short-sighted way to run an agency.",
        ],
      },
      {
        heading: "Getting started",
        paragraphs: [
          "If you're not sure which side your business falls on, that's exactly the kind of thing worth talking through before spending anything. Get in touch for a free strategy call and we'll give you an honest read on whether Meta & Instagram ads are the right first move for you — or whether something else should come first.",
        ],
      },
    ],
  },
  {
    slug: "meta-instagram-ads-for-restaurants-hospitality",
    title:
      "Meta & Instagram Ads for Restaurants & Hospitality: What Actually Fills Tables",
    description:
      "Restaurant ads aren't lead generation — the goal is a booked table. Here's how to structure Meta & Instagram campaigns around covers, radius and timing.",
    publishedAt: "2026-08-09",
    keywords: [
      "Instagram ads for restaurants UK",
      "Facebook ads for cafes",
      "restaurant social media advertising",
      "how to get more restaurant bookings",
    ],
    sections: [
      {
        paragraphs: [
          "Food is one of the most naturally suited categories on Instagram — it's visual, immediate, and people genuinely enjoy looking at it. That makes restaurants and cafés easy to advertise and surprisingly hard to advertise *profitably*, because attention is not the same thing as a booked table.",
          "Most restaurant campaigns that underperform aren't badly made. They're borrowed — a lead generation playbook built for a business selling a £3,000 service, applied to a business selling a £30 dinner. The economics are completely different, and so is the campaign that works.",
        ],
      },
      {
        heading: "The goal isn't a lead — it's a covered table",
        paragraphs: [
          "For most businesses we advertise for, success is a form submission: a name and number, followed up by a salesperson. Restaurants don't work that way. Nobody fills in a four-field enquiry form to book a table for Thursday — they tap through to a booking system, send a quick DM, or simply turn up.",
          "That difference should shape the whole campaign. Optimising for form fills in a restaurant campaign usually produces a list of half-interested people rather than filled tables. Sending traffic straight to a booking platform, or to a Messenger or WhatsApp conversation, matches how people actually behave when they're hungry and deciding where to eat.",
        ],
      },
      {
        heading: "Your radius is much smaller than you think",
        paragraphs: [
          "People will drive forty minutes to view a car and an hour to see a house. They will not drive forty minutes for a mid-week dinner unless you're a destination in your own right. For most independent restaurants and cafés, the realistic catchment is a few miles — and in dense city areas, it can be considerably tighter than that, because a customer three miles away has fifty alternatives between them and you.",
          "Getting this wrong is one of the most expensive mistakes in hospitality advertising, because a wide radius looks like it's working. Impressions and engagement go up. The reach numbers look healthy. But you're paying to show beautiful food photography to people who were never realistically going to visit, and none of it turns into covers.",
          "A tighter radius also tends to make retargeting far more effective, because you're re-reaching a smaller group of genuinely local people repeatedly, rather than spreading the same budget thinly across a whole city.",
        ],
      },
      {
        heading: "Timing is the lever most restaurants ignore",
        paragraphs: [
          "Hospitality has something almost no other industry has: demand that's tied to specific hours and specific days, and capacity that expires. An empty Tuesday table is revenue you can never recover — but a Saturday night ad for a restaurant that's already fully booked on Saturdays is money spent to create a queue you can't serve.",
          "This is why the sharpest restaurant campaigns are usually built around the gaps in the week rather than the whole week. If weekends fill themselves and midweek is thin, the entire budget belongs on midweek. Scheduling ads to run in the hours before people decide — late morning for lunch trade, late afternoon for dinner — puts the ad in front of someone at the moment the decision is actually being made, rather than at 9am when they're thinking about something else.",
        ],
      },
      {
        heading: "What actually works as creative",
        paragraphs: [
          "This is one category where the obvious answer is also the correct one: real footage of your own food, shot close and well-lit, outperforms almost everything else. Short video — something being plated, poured, sliced, or lifted — consistently does more work than a static image, because movement stops the scroll.",
          "A few things worth building into the creative rotation:",
        ],
        bullets: [
          "Close-up video of signature dishes being prepared or served, shot on a phone if that's what you have",
          "The room itself — atmosphere sells a booking as much as the food does, particularly for evening trade",
          'A specific, concrete offer where you\'re running one, rather than a vague "come and visit us"',
          "Text overlays that state the offer and the area clearly, since a large share of people watch with the sound off",
          "Seasonal and event-led creative refreshed regularly, because food ads fatigue faster than most — the same dish shown for three months stops working",
        ],
      },
      {
        heading: "Where restaurant ad spend quietly leaks away",
        paragraphs: [
          "The most common place hospitality budget disappears isn't the campaign — it's the twenty minutes after someone responds to it. An ad does its job, someone messages on Instagram asking whether you have a table for four on Friday, and the message sits unanswered until the evening because everyone was on the floor working service. By then they've booked somewhere else.",
          "This is a structural problem rather than a staffing failure. The people who could answer are, by definition, busiest exactly when enquiries arrive. Routing every channel — Instagram DMs, Facebook Messenger, WhatsApp and missed calls — into a single inbox, and covering the service-hours gap with automated replies or an AI receptionist that can answer common questions and take a booking, is what stops paid attention from evaporating during the dinner rush.",
          "It's also worth being realistic about measurement. Walk-in trade generated by an ad is genuinely difficult to attribute, which is one reason booking links and trackable offer codes are useful — not because they capture everything, but because they give you at least one honest signal to judge the campaign by.",
        ],
      },
      {
        heading: "Getting started",
        paragraphs: [
          "Restaurants and hospitality are one of the categories we work in, alongside automotive and finance, and the booking and enquiry side matters here more than almost anywhere else. If you want Meta & Instagram ads built around your quiet nights, your real catchment area, and a system that answers enquiries while your team is running service, get in touch for a free strategy call.",
        ],
      },
    ],
  },
  {
    slug: "cost-per-lead-meta-ads-uk-by-industry",
    title: "What's a Good Cost Per Lead for Meta Ads in the UK?",
    description:
      "\"What's a good cost per lead?\" is the wrong first question. Here's why CPL varies so much by industry, and a better way to judge your own numbers.",
    publishedAt: "2026-08-08",
    keywords: [
      "cost per lead UK",
      "average cost per lead Facebook ads",
      "Meta ads cost per lead by industry",
      "what is a good CPL Meta ads",
    ],
    sections: [
      {
        paragraphs: [
          "\"What's a good cost per lead?\" is one of the most-asked questions about Meta ads, and it rarely has a single useful answer. A cost per lead that would be a brilliant result for one business would be a disaster for another, because the number on its own doesn't tell you anything — it only means something next to what that lead is actually worth to you.",
          'Here\'s a more useful way to think about cost per lead, what actually moves it, and why comparing your number to a generic "industry average" can send you in the wrong direction entirely.',
        ],
      },
      {
        heading: "Why cost per lead varies so much by industry",
        paragraphs: [
          "A few things drive most of the difference between industries. Higher-value purchases (a kitchen extension, a car, a property) can usually justify a higher cost per lead, because one converted customer is worth far more. Competitive auction dynamics matter too — categories with a lot of advertisers bidding for the same audience tend to see higher costs, regardless of how good the campaign is.",
          "How considered the purchase is plays a part as well. An emergency call-out has almost no consideration phase, so leads can come in cheap and fast; a service someone researches for weeks before enquiring naturally involves more of Meta's ad auction working to find and re-find the right person over that longer window.",
        ],
      },
      {
        heading: 'What "a lead" even means changes the number completely',
        paragraphs: [
          'Cost per lead figures are only comparable if "a lead" means the same thing in both cases, and it rarely does. A raw form submission, a qualified enquiry that\'s actually a fit for the business, and a booked, showed-up customer are three very different numbers — often several multiples apart from each other.',
          "This is why a headline cost-per-lead figure without context can be misleading in either direction: a low number might just mean loosely qualified form-fills that go nowhere, and a higher number might reflect tightly qualified leads that convert at a much higher rate. Cost per booked customer is usually the number that actually matters to the business, even though cost per lead is the one people ask about first.",
        ],
      },
      {
        heading: "Real numbers, in context",
        paragraphs: [
          "Rather than quote generic industry benchmarks, it's more useful to look at real, current numbers. Our own live client campaigns over the last 30 days have generated leads from £4.49 for ceramic coating, up to around £10.28 for real estate — see the live figures on our results page. Those numbers reflect specific accounts, targeting and creative, not a universal rate for those industries, and they'll shift over time as campaigns are optimised — past performance isn't a guarantee of future results.",
          "The point of sharing them isn't \"this is what you should expect\" — it's to show that a single UK-wide average cost per lead isn't a meaningful benchmark, because even within one account, cost per lead varies significantly by exactly what's being advertised.",
        ],
      },
      {
        heading: "A better way to judge your own cost per lead",
        paragraphs: [
          "Instead of comparing your number to an industry average, work backwards from your own numbers. Take your average customer value and your margin, decide what you can comfortably afford to pay to acquire one customer, then work back through your typical lead-to-customer conversion rate to find your target cost per lead. That figure is specific to your business — it doesn't need to match anyone else's.",
        ],
      },
      {
        heading: "What actually moves your cost per lead",
        paragraphs: [
          "Whatever your starting point, a few levers tend to have the biggest effect on the number over time:",
        ],
        bullets: [
          "Creative quality — a scroll-stopping video or image consistently outperforms generic stock imagery",
          "Targeting and radius — a tightly defined, relevant audience wastes less spend than a broad one",
          "Landing page or lead form friction — a slow page or a long form loses people who were otherwise ready to enquire",
          "Retargeting — re-engaging people who already showed interest is typically far cheaper than reaching cold audiences",
          "Time in market — cost per lead usually improves as a campaign gathers data and Meta's delivery system learns who converts",
        ],
      },
      {
        heading: "Getting started",
        paragraphs: [
          "If you want a realistic cost-per-lead target for your specific business rather than a generic number, that's exactly what a strategy call is for — we'll work through your margins and customer value with you. Get in touch for a free strategy call.",
        ],
      },
    ],
  },
  {
    slug: "meta-instagram-ads-for-trade-home-services",
    title:
      "Meta & Instagram Ads for Trade & Home Service Businesses: A Practical Guide",
    description:
      "How plumbers, electricians, and builders can use Meta & Instagram ads to generate qualified local leads — without wasting spend on the wrong customers.",
    publishedAt: "2026-08-07",
    keywords: [
      "Instagram ads for tradesmen",
      "Facebook ads for builders UK",
      "Meta ads for trade businesses",
      "local lead generation for tradesmen",
    ],
    sections: [
      {
        paragraphs: [
          "If you run a plumbing, electrical, or building business, your customers aren't scrolling Instagram browsing brands the way they might for fashion or food. They're searching with intent — a burst pipe, a rewire that's been put off too long, an extension that needs planning. Meta & Instagram ads can put you in front of exactly those people, but only if the campaign is built around how trade businesses actually get work, not a generic playbook borrowed from retail.",
          "This guide covers what actually works for trade and home service advertising on Meta's platforms, and where campaigns for this industry tend to go wrong.",
        ],
      },
      {
        heading: "Emergency work vs planned work needs different campaigns",
        paragraphs: [
          "Trade enquiries generally fall into two very different buckets, and treating them the same is one of the most common mistakes. An emergency call-out — a burst pipe, no heating, a tripped circuit that won't reset — is an immediate-need search with almost no consideration phase; whoever responds first and looks credible usually wins the job. A planned job — a bathroom refit, a rewire, a kitchen extension — involves comparing quotes, checking reviews, and thinking it over for days or weeks.",
          "A single ad trying to serve both audiences usually serves neither well. Emergency-focused ads should lead with speed and availability — same-day callout, always answering — and drive straight to a phone call or WhatsApp message. Planned-job ads can afford a slower funnel: project photos, a lead form asking a few qualifying questions, retargeting over a longer window.",
        ],
      },
      {
        heading: "Get the radius right before anything else",
        paragraphs: [
          "Most trade businesses only serve a realistic drive-time radius, and targeting outside it wastes ad spend on leads you'll turn down anyway. Rather than defaulting to a whole city or county, set the radius around your actual service area — and be honest about it. A builder happy to travel further for a large extension might only want emergency plumbing enquiries within a much tighter radius.",
          "It's also worth excluding areas you've deliberately stopped serving, and reviewing the radius periodically as the business changes — a growing team can usually justify covering more ground than a sole trader working solo.",
        ],
      },
      {
        heading: "What creative actually works for trades",
        paragraphs: [
          "Generic stock photography of someone in a hard hat tends to perform worse than real photos and video of your own work, even when the production quality is simple. A short phone-shot video of a completed job, a quick walkthrough of a finished bathroom, or a photo of the van outside a job in progress all build more trust than a polished but obviously staged stock image — people are hiring a specific business, not a category.",
        ],
        bullets: [
          "Before-and-after photos of completed jobs, where you have them",
          "Short video clips showing the work in progress, not just the finished result",
          "Your branded van, uniform, or team — trade businesses sell trust as much as skill",
          "Clear, simple text overlays stating the service and area, since many people scroll with the sound off",
        ],
      },
      {
        heading: "Phone calls, forms, or both?",
        paragraphs: [
          "Emergency-style ads tend to convert best when they go straight to a phone call or WhatsApp message — someone with a burst pipe isn't going to fill in a form and wait for a callback. Planned-job ads, on the other hand, often do better with a short lead form, since it lets you collect the details you need — rough budget, timeline, property type — before the first conversation, saving time on unqualified calls.",
          "Whichever route you use, the same rule applies as with any lead: reply fast. And because phone enquiries are so central to trade businesses, missed-call text-back is worth pairing with any campaign that sends people to your number — a missed call during a job is one of the easiest leads to lose.",
        ],
      },
      {
        heading: "Common mistakes to avoid",
        paragraphs: [
          "A few patterns show up again and again in underperforming trade campaigns:",
        ],
        bullets: [
          "Targeting a whole city or region instead of a realistic service radius",
          "Using the same ad for emergency call-outs and planned larger jobs",
          "Relying on boosted posts instead of a properly structured campaign",
          "Sending every enquiry to a generic contact page instead of a fast-loading form or a direct call/WhatsApp option",
          "No system for missed calls or after-hours enquiries, so a chunk of demand is lost outside the 9-to-5",
        ],
      },
      {
        heading: "Getting started",
        paragraphs: [
          "If you run a trade or home service business and want Meta & Instagram ads built around how your customers actually search — emergency versus planned, the right radius, and a follow-up system that doesn't drop calls — get in touch for a free strategy call.",
        ],
      },
    ],
  },
  {
    slug: "missed-call-text-back-recovers-lost-leads",
    title:
      "Missed-Call Text-Back: How It Recovers Leads You're Already Paying For",
    description:
      "A missed call from a paid ad often means a lost customer. Here's how automatic missed-call text-back keeps that enquiry alive without you lifting a finger.",
    publishedAt: "2026-08-06",
    keywords: [
      "missed call text back",
      "automatic text back missed call",
      "missed call follow up",
      "recover lost leads phone",
    ],
    sections: [
      {
        paragraphs: [
          "You've paid to get someone to call you. They call, you're on the other line, in a meeting, or it's after hours — and it goes to voicemail. Most people don't leave one. They just move on to the next business on their list.",
          "That missed call isn't a lost cause — it's a lead you already paid for, sitting there for a few more minutes before it goes cold. Missed-call text-back is one of the simplest, highest-leverage fixes for exactly this problem.",
        ],
      },
      {
        heading: "What it actually does",
        paragraphs: [
          "It's straightforward: the moment a call to your business number goes unanswered, the caller automatically receives a text message — something like \"Sorry we missed your call, how can we help?\" — within seconds. No one has to remember to do it, and it happens whether you're mid-appointment, closed for the day, or just didn't hear the phone.",
          "The caller gets an immediate response instead of silence, and the conversation moves to text, where you (or an AI receptionist) can pick it up whenever you're free — without them having to try calling again or, more likely, ringing a competitor instead.",
        ],
      },
      {
        heading: "Why a missed call is worse than it sounds",
        paragraphs: [
          "A phone call is one of the highest-intent actions someone can take — they cared enough to actually ring rather than just browse. Losing that enquiry to a missed call is a particularly expensive kind of waste, especially if that call came from a paid ad campaign, where you've already spent money getting them to reach out in the first place.",
          "Unlike a missed Instagram DM or email, a missed call often leaves no record at all if there's no voicemail — you may not even know the enquiry existed. Text-back closes that gap by guaranteeing every missed call leaves a trace and gets a reply.",
        ],
      },
      {
        heading: "Where it fits alongside everything else",
        paragraphs: [
          "Missed-call text-back works best as one piece of a wider follow-up system, not a standalone fix. On its own, it stops the immediate silence — but the reply still needs to land somewhere you'll actually see it and follow up properly.",
        ],
        bullets: [
          "Route the resulting text conversation into the same unified inbox as your other channels, so it doesn't get missed a second time",
          "Pair it with an AI receptionist for messages that come in outside business hours, so the reply isn't just an acknowledgement but can actually answer questions and book someone in",
          "Use it alongside — not instead of — fast human follow-up during business hours, since a real reply still converts better than an automated one once someone's engaged",
        ],
      },
      {
        heading: "Getting started",
        paragraphs: [
          "If you're running Meta & Instagram ads and driving phone enquiries, missed-call text-back is one of the simplest additions that pays for itself — it's not a big strategic shift, just a gap closed. It's included as part of our unified inbox and automation setup — get in touch for a free strategy call to see it alongside the rest of the system.",
        ],
      },
    ],
  },
  {
    slug: "how-fast-should-you-reply-to-a-lead",
    title:
      "How Fast Should You Reply to a Lead? (And What It Costs You If You Don't)",
    description:
      'Why speed to lead matters more than most businesses realise, what counts as "fast" in practice, and how to close the gap without hiring a receptionist.',
    publishedAt: "2026-08-05",
    keywords: [
      "speed to lead",
      "lead response time",
      "how fast to respond to leads",
      "lead follow up time",
    ],
    sections: [
      {
        paragraphs: [
          "A great ad campaign can generate a strong flow of enquiries and still produce disappointing sales — and the reason is rarely the ads themselves. It's what happens in the minutes and hours after someone enquires.",
          "Most people looking for a service don't enquire with just one business. They message two or three, then book in with whoever replies first and sounds like they've got it together. Response speed isn't a nice-to-have on top of good marketing — it's part of the campaign.",
        ],
      },
      {
        heading: "Why the first reply usually wins",
        paragraphs: [
          "Think about the last time you enquired about something online — a quote, a booking, a callback. If one business replied within minutes and another took until the next day, which one did you end up going with? Most people default to whoever engages first, because by the time the slow reply arrives, the decision has often already been made elsewhere.",
          "This isn't about being pushy. It's simply that a fresh enquiry is a moment of genuine interest, and that interest fades fast. Someone messaging on a Friday evening has usually moved on to something else by Monday morning.",
        ],
      },
      {
        heading: 'What actually counts as "fast"',
        paragraphs: [
          "There's no single magic number, but a useful way to think about it: reply while the enquiry is still front-of-mind for the person who sent it. In practice that means minutes during business hours, not the end of the day — and ideally some kind of acknowledgement outside business hours too, even if the full reply comes later.",
          "A simple test: if you enquired with your own business right now, would you be impressed with how long it took to hear back?",
        ],
      },
      {
        heading: "Why replies end up slow in the first place",
        paragraphs: [
          "It's rarely a lack of care — it's usually a structural problem:",
        ],
        bullets: [
          "Enquiries arrive across several channels (Instagram DMs, Facebook Messenger, missed calls, a contact form) with no single place to see them all",
          "Nobody's specifically responsible for watching for new enquiries, so they sit until someone happens to check",
          "There's no cover outside business hours, so anything that comes in overnight or at the weekend waits until the next working day",
          "Manually typing a reply to every enquiry from scratch takes longer than it needs to",
        ],
      },
      {
        heading: "Closing the gap",
        paragraphs: [
          "A few changes make the biggest difference, roughly in order of effort:",
        ],
        bullets: [
          "Get every channel into one place you actually check — a unified inbox beats switching between four apps",
          "Turn on instant notifications for new enquiries rather than checking periodically",
          "Prepare a few reply templates for common questions, so a solid first response takes seconds, not minutes",
          "Add missed-call text-back, so a call you can't answer still gets an immediate reply",
          "Cover the gaps outside business hours with an AI receptionist that can answer common questions and book the enquiry in, so nothing waits until Monday",
        ],
      },
      {
        heading: "Getting started",
        paragraphs: [
          "If you're generating solid enquiries through Meta & Instagram ads but suspect some are slipping through the cracks before you get to them, that's exactly the gap our unified inbox, automated follow-up and AI receptionist are built to close. Get in touch for a free strategy call.",
        ],
      },
    ],
  },
  {
    slug: "boosting-a-post-vs-real-ad-campaign",
    title:
      "Boosting a Post vs Running a Real Ad Campaign: What's the Difference?",
    description:
      'Why the "Boost Post" button and a proper Meta Ads Manager campaign aren\'t the same tool — and which one actually generates leads for your business.',
    publishedAt: "2026-08-04",
    keywords: [
      "boost post vs ads manager",
      "should I boost my Facebook post",
      "Meta ads campaign vs boosted post",
      "Instagram boost post worth it",
    ],
    sections: [
      {
        paragraphs: [
          'That blue "Boost Post" button under your latest Instagram or Facebook post is the single biggest reason small businesses think they\'ve "tried Meta ads" and it "didn\'t work." It\'s not that boosting is useless — it\'s that it\'s a different tool solving a different problem, and using it to generate leads is a bit like using a bicycle to move house.',
          "Here's what actually separates the two, and how to tell which one your business needs.",
        ],
      },
      {
        heading: "What boosting a post actually does",
        paragraphs: [
          "Boosting takes a post you've already published and pays to show it to more people. It's built for speed and simplicity — pick a budget, pick a rough audience, hit go — which is exactly why it's the first thing most business owners try.",
          "The trade-off is that it's simplified on purpose. Boosting only optimises for a narrow set of outcomes, mainly engagement (likes, comments, shares) or, at best, a basic version of traffic or messages. It doesn't give you access to lead form ads, conversion tracking, detailed audience layering, or the ability to test multiple creatives and pause the losers. You're renting reach for a post, not running a campaign built around a business outcome.",
        ],
      },
      {
        heading: "What a real campaign gives you that boosting doesn't",
        paragraphs: [
          "Building a campaign properly in Ads Manager (rather than tapping Boost) unlocks the parts that actually drive leads and sales:",
        ],
        bullets: [
          "Objective-based optimisation — telling Meta to specifically find people likely to submit a lead form or message you, not just people likely to tap like",
          "Multiple ad sets tested against each other, so underperforming audiences or creative get cut and budget shifts to what's working",
          "Detailed targeting and exclusions — reaching the right radius, age range, and interests, and excluding people who've already enquired",
          "The Meta Pixel or Conversions API feeding real outcome data back into the campaign, which is what lets Meta's algorithm actually improve results over time",
          "Retargeting set up deliberately, rather than left to chance",
        ],
      },
      {
        heading: "When boosting is genuinely fine",
        paragraphs: [
          "Boosting isn't a mistake in every context. If the goal is simply visibility — more people seeing an announcement, a review, a behind-the-scenes post, or something building general brand awareness — a small boost can be a perfectly reasonable, low-effort way to extend reach. The problem is using it for the wrong job: expecting a tool built for engagement to reliably produce booked customers.",
        ],
      },
      {
        heading: "Signs it's time to move off the Boost button",
        paragraphs: [
          "A few reliable signs the Boost button has stopped being enough for what you actually need:",
        ],
        bullets: [
          "You're boosting posts regularly but can't point to any leads or bookings that came from it",
          "You've never seen a cost-per-lead or cost-per-result number, only reach and engagement stats",
          "You don't have a Meta Pixel installed on your website, so Meta has no idea which clicks actually turned into enquiries",
          "You're relying on the same post performing well organically first before boosting it, rather than building creative specifically to convert",
        ],
      },
      {
        heading: "Getting started",
        paragraphs: [
          "If boosting posts has felt like spending money without a clear return, that's usually not a sign Meta ads don't work for your business — it's a sign the campaign was never actually built as one. Get in touch for a free strategy call and we'll show you what a properly structured campaign looks like for your numbers.",
        ],
      },
    ],
  },
  {
    slug: "meta-instagram-ads-budget-guide-uk-small-business",
    title:
      "How Much Should You Spend on Meta & Instagram Ads? A UK Small Business Guide",
    description:
      "A practical guide to setting a realistic Meta & Instagram ads budget for UK small businesses — what ad spend actually buys, and where the money should go first.",
    publishedAt: "2026-08-02",
    keywords: [
      "Meta ads budget UK",
      "Instagram ads cost",
      "how much do Facebook ads cost",
      "small business advertising budget",
    ],
    sections: [
      {
        paragraphs: [
          "\"How much should I spend on Meta ads?\" is one of the most common questions we hear from business owners — and it's usually the wrong first question. Budget isn't a fixed number that applies to every business; it depends on your margins, your average customer value, and what you're actually trying to achieve.",
          "That said, there are some genuinely useful ways to think about it, so you're not just picking a number out of thin air.",
        ],
      },
      {
        heading: "Two separate numbers: ad spend and management",
        paragraphs: [
          "It helps to think of Meta advertising as two separate costs. Ad spend is what you pay Meta directly to actually show your ads — this scales with how much reach and volume you want. Management is the cost of the strategy, creative, targeting, and ongoing optimisation behind those ads — whether that's an in-house hire, a freelancer, or an agency.",
          "Conflating the two is where a lot of businesses go wrong, either by assuming a small management fee should come with a huge ad budget, or by spending heavily on ads with no one actually managing performance day to day.",
        ],
      },
      {
        heading: "What's a sensible starting ad spend?",
        paragraphs: [
          "Rather than picking an arbitrary figure, work backwards from your numbers. If your average customer is worth £500 and you're comfortable paying £50 to acquire one, that's your target cost per lead — everything else follows from there.",
          'Meta\'s own ad platform also performs best once an ad set has gathered enough data to exit its "learning phase" — in practice this means a campaign needs a consistent, sustained budget for several weeks rather than a small burst of spend followed by silence. A modest, steady budget run consistently for 4–6 weeks will almost always outperform a larger budget switched on and off unpredictably.',
        ],
      },
      {
        heading: "Where the budget actually goes to work",
        paragraphs: [
          "A few things determine whether a given budget performs well or gets wasted, regardless of how much you spend:",
        ],
        bullets: [
          "Creative quality — a scroll-stopping video or image matters more to cost-per-result than almost anything else",
          "Landing page or lead form quality — sending clicks to a slow or confusing page wastes spend that already did its job",
          "Speed of follow-up — a lead that gets a reply within minutes converts at a very different rate to one left for hours",
          "Retargeting — showing ads again to people who already engaged is typically far cheaper than reaching cold audiences",
        ],
      },
      {
        heading: "Getting started",
        paragraphs: [
          "If you're not sure what a realistic budget looks like for your specific business, that's exactly what a strategy call is for — we'll work through your numbers with you rather than hand you a generic figure. Our plans separate ad spend from management clearly from day one; see the pricing page for how the packages break down.",
        ],
      },
    ],
  },
  {
    slug: "instagram-ads-for-car-dealerships",
    title: "Instagram Ads for Car Dealerships: A Complete Guide",
    description:
      "How UK car dealerships and automotive businesses can use Instagram & Meta ads to generate qualified buyer leads, not just likes.",
    publishedAt: "2026-07-31",
    keywords: [
      "Instagram ads for car dealerships",
      "automotive Instagram advertising",
      "Meta ads for automotive",
      "car dealership lead generation",
    ],
    sections: [
      {
        paragraphs: [
          "Automotive is one of the most competitive categories on Instagram and Facebook — but it's also one of the most rewarding when the campaign is built correctly. Car buyers scroll, compare, and message before they ever set foot on a forecourt, which makes Meta & Instagram ads one of the highest-leverage channels available to a dealership.",
          "This guide covers what actually works for automotive advertising on Meta's platforms, and the mistakes that quietly waste ad budget.",
        ],
      },
      {
        heading: "Why Instagram works for car buyers",
        paragraphs: [
          "Instagram's visual, video-first format suits vehicles better than almost any other product category. A well-shot reel of a car's interior, a walkaround video, or a short clip of a test drive consistently outperforms static image ads for engagement — and engagement is what Meta's algorithm rewards with cheaper distribution.",
          'Just as importantly, Instagram and Facebook Messenger give buyers a low-friction way to ask a quick question — "is this still available?", "what\'s the finance option?" — without picking up the phone. Dealerships that respond fast to these messages convert a meaningfully higher share of them into showroom visits.',
        ],
      },
      {
        heading: "What a strong automotive campaign structure looks like",
        paragraphs: [
          "A campaign built for lead generation (rather than just brand awareness) typically includes:",
        ],
        bullets: [
          'Vehicle-specific ad sets for higher-margin or higher-demand stock, rather than one generic "visit our dealership" ad',
          "Video-first creative — walkarounds, feature highlights, and short customer-facing clips",
          "A lead form or landing page that captures interest without forcing a phone call",
          "Retargeting for anyone who engaged with a previous ad but didn't enquire",
          "Geographic targeting tuned to a realistic drive-time radius, not just a city-wide blast",
        ],
      },
      {
        heading: "The mistake most dealerships make",
        paragraphs: [
          "The single biggest waste of ad spend in automotive marketing is generating interest and then losing it. A buyer messages on Instagram, doesn't get a reply for six hours, and has already messaged three other dealerships by the time someone responds.",
          "This is exactly why lead generation and lead management need to be treated as one system, not two separate problems. An ad campaign that generates enquiries is only half the job — routing those enquiries into one inbox, replying fast (including with an AI receptionist outside business hours), and following up automatically is what turns interest into a sale.",
        ],
      },
      {
        heading: "Getting started",
        paragraphs: [
          "If you're running an automotive business and want Meta & Instagram ads built around your stock, your margins, and a system that makes sure no enquiry goes unanswered, get in touch for a free strategy call.",
        ],
      },
    ],
  },
];

/**
 * Posts most worth reading next, chosen by how many keywords they share with
 * the current one, then by recency. Purely so every post links out to three
 * others: with nearly fifty posts and only a CTA at the foot of each, most of
 * them sat several clicks from anywhere a crawler would start.
 */
export function relatedPosts(slug: string, limit = 3): BlogPost[] {
  const current = blogPosts.find((post) => post.slug === slug);
  if (!current) return [];

  const keywords = new Set(current.keywords.map((k) => k.toLowerCase()));

  return blogPosts
    .filter((post) => post.slug !== slug)
    .map((post) => ({
      post,
      overlap: post.keywords.filter((k) => keywords.has(k.toLowerCase()))
        .length,
    }))
    .sort(
      (a, b) =>
        b.overlap - a.overlap ||
        b.post.publishedAt.localeCompare(a.post.publishedAt),
    )
    .slice(0, limit)
    .map((entry) => entry.post);
}
