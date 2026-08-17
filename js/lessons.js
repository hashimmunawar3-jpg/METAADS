/* =========================================================
   lessons.js — All course content lives here.
   Edit this file to change day titles, lesson text, tasks,
   and quiz questions.
========================================================= */

const COURSE_DAYS = [
  {
    day: 1,
    title: "Understanding Meta Ads",
    time: "25 min",
    what: "Meta Ads are paid advertisements that run on Facebook and Instagram. A business pays Meta (the company that owns Facebook and Instagram) to show its message to a chosen group of people.",
    why: "Meta Ads let a business reach exactly the people who are likely to buy — something free posting (organic reach) usually cannot do at scale.",
    how: [
      "A business decides what result it wants (a sale, an enquiry, a follower).",
      "It opens Meta Ads Manager, the control panel for running ads.",
      "It builds an ad — an image or video with text and a button.",
      "It picks who should see it and how much to spend.",
      "Meta shows the ad to that audience and reports the results."
    ],
    tamil: "Meta Ads = பணம் செலவு செய்து சரியான people-க்கு Facebook / Instagram-la advertisement காட்டுவது.",
    example: "A Chennai bakery spends ₹300 to show a cake-ordering ad to people within 5 km who like desserts — instead of hoping their normal Instagram post reaches the right people.",
    tryIt: {
      type: "compare",
      title: "Organic vs Paid",
      left: {label:"Organic Post", points:["Free to post","Reaches only existing followers","Slow, unpredictable growth"]},
      right: {label:"Paid Ad", points:["Costs money per view/click","Reaches a chosen new audience","Fast, measurable, scalable"]}
    },
    task: "Open Facebook or Instagram and find 5 advertisements in your feed. For each one, write down: the Hook (first line), the Creative (image/video), the Offer, the CTA (button text), and who you think the Target Audience is.",
    quiz: [
      {q:"What is a Meta Ad?", options:["A free Instagram post","A paid advertisement shown on Facebook/Instagram","A type of email","A website domain"], a:1},
      {q:"True or False: Organic reach guarantees the ad is seen by everyone.", options:["True","False"], a:1},
      {q:"Which tool is used to create and manage Meta Ads?", options:["Google Sheets","Ads Manager","Photoshop","Canva"], a:1},
      {q:"Why do businesses prefer paid ads over only organic posts?", options:["Paid ads are always free","Paid ads can target a specific chosen audience","Paid ads never need a budget","Organic posts always sell more"], a:1},
      {q:"Scenario: A shop wants fast, predictable reach to new customers. What should they use?", options:["Wait for organic growth","Run a Meta Ad","Delete their page","Only post once a month"], a:1}
    ]
  },
  {
    day: 2,
    title: "Meta Business & Ads Manager",
    time: "30 min",
    what: "Meta Business Portfolio is the account that holds everything a business needs to advertise: its Facebook Page, Instagram account, Ads Manager, and payment method.",
    why: "Understanding the structure — Campaign → Ad Set → Ad — is the foundation for building every future ad correctly.",
    how: [
      "Campaign = the top level. It answers: what is the goal?",
      "Ad Set = sits inside a Campaign. It answers: who should see it, and with what budget/schedule?",
      "Ad = sits inside an Ad Set. It answers: what will people actually see (image, text, button)?"
    ],
    flow: ["CAMPAIGN","AD SET","AD"],
    tamil: "Campaign = Goal என்ன? Ad Set = யாருக்கு காட்டணும்? Ad = என்ன காட்டப்படும்?",
    example: "Campaign: 'Get Course Enquiries'. Ad Set: 'Chennai, 18-30, interested in Digital Marketing'. Ad: 'Learn Meta Ads in 10 Days — Enquire Now' with a course photo.",
    tryIt: {
      type:"structure-builder",
      title:"Build a Campaign Structure"
    },
    task: "Create a fictional campaign structure for a gym: write one Campaign goal, one Ad Set (audience), and one Ad (what it shows).",
    quiz: [
      {q:"What sits inside a Campaign?", options:["Ad Set","Facebook Page","Payment Method","Business Portfolio"], a:0},
      {q:"What does an Ad Set control?", options:["The overall goal","Who sees the ad and the budget","The company logo","The website homepage"], a:1},
      {q:"What does an Ad actually show to people?", options:["The billing details","The image/video, text, and button people see","The audience list","The campaign objective"], a:1},
      {q:"True or False: Ads Manager is where campaigns are created and tracked.", options:["True","False"], a:0},
      {q:"Scenario: You want to change WHO sees your ad. Which level do you edit?", options:["Campaign","Ad Set","Ad","Business Portfolio"], a:1}
    ]
  },
  {
    day: 3,
    title: "Choose the Right Objective",
    time: "25 min",
    what: "The Campaign Objective tells Meta what result you actually want — awareness, traffic, engagement, leads, app promotion, or sales.",
    why: "Choosing the wrong objective wastes budget. Meta optimizes delivery toward whatever objective you pick, so it must match your real goal.",
    how: [
      "Awareness — get your brand seen by as many relevant people as possible.",
      "Traffic — send people to a website or link.",
      "Engagement — get likes, comments, shares, or messages.",
      "Leads — collect contact details (phone/email) from interested people.",
      "App Promotion — get people to install or use an app.",
      "Sales — get people to purchase a product."
    ],
    tryIt: {type:"objective-selector", title:"Objective Selector",
      cases:[
        {text:"I want students to submit their phone number.", answer:"Leads"},
        {text:"I want people to purchase my product.", answer:"Sales"},
        {text:"I want more people to know my brand.", answer:"Awareness"},
        {text:"I want people to visit my website.", answer:"Traffic"},
        {text:"I want more comments and shares on my post.", answer:"Engagement"}
      ]
    },
    example: "Aura Institute wants students to enquire about the Meta Ads course → the correct objective is Leads, not Awareness.",
    task: "For 5 business scenarios in the Objective Selector above, choose the correct objective and check your score.",
    quiz: [
      {q:"Which objective is best for collecting phone numbers?", options:["Awareness","Leads","Traffic","Engagement"], a:1},
      {q:"Which objective is best for driving direct purchases?", options:["Sales","Awareness","App Promotion","Engagement"], a:0},
      {q:"True or False: You should always choose Awareness, no matter your goal.", options:["True","False"], a:1},
      {q:"A restaurant wants more people to know their new outlet exists. Best objective?", options:["Leads","Sales","Awareness","App Promotion"], a:2},
      {q:"Why does choosing the correct objective matter?", options:["It changes the logo color","Meta optimizes delivery toward that goal, saving budget","It is not important","It only affects fonts"], a:1}
    ]
  },
  {
    day: 4,
    title: "Find Your Perfect Audience",
    time: "30 min",
    what: "Audience targeting decides exactly who sees your ad — based on location, age, gender, language, interests, demographics, and behaviors.",
    why: "The best ad creative fails if it's shown to the wrong people. A well-built audience is often more powerful than the ad itself.",
    how: [
      "Broad Audience — minimal targeting, Meta's system finds people.",
      "Custom Audience — built from your own data (website visitors, customer list).",
      "Lookalike Audience — new people who resemble your existing customers.",
      "Retargeting — re-showing ads to people who already showed interest."
    ],
    tamil: "Audience = யாருக்கு நம்ம advertisement காட்டணும்?",
    example: "Chennai | 18–30 | Students | Digital Marketing Interest",
    tryIt: {type:"audience-builder", title:"Audience Builder"},
    task: "Using the Audience Builder above, create 3 different audiences for a fictional training institute — for example, a student audience, a working-professional audience, and a retargeting audience.",
    quiz: [
      {q:"What is a Lookalike Audience?", options:["People identical to your competitors","New people who resemble your existing customers","A random group of users","Only your current customers"], a:1},
      {q:"What is Retargeting?", options:["Showing ads to brand-new people only","Re-showing ads to people who already showed interest","Deleting your ad account","Changing your logo"], a:1},
      {q:"True or False: A Custom Audience is built from your own business data.", options:["True","False"], a:0},
      {q:"Which of these is NOT a targeting option?", options:["Location","Age","Font size","Interests"], a:2},
      {q:"Scenario: You want to re-engage website visitors who didn't purchase. Which audience type fits?", options:["Broad Audience","Retargeting","Lookalike","None"], a:1}
    ]
  },
  {
    day: 5,
    title: "Create Ads That Get Attention",
    time: "35 min",
    what: "Ad Creative is everything people see and read: the image or video, the Hook, Primary Text, Headline, and Call-To-Action (CTA).",
    why: "People scroll fast. A strong Hook and clear Offer are what stop the scroll and drive action.",
    how: [
      "Hook — the first line that grabs attention.",
      "Problem — name the pain point your audience feels.",
      "Solution — show how your product/service solves it.",
      "Offer — make the deal clear (discount, free trial, limited seats).",
      "CTA — tell people exactly what to do next (Enquire Now, Learn More)."
    ],
    flow: ["HOOK","PROBLEM","SOLUTION","OFFER","CTA"],
    example: "Hook: 'Struggling to get students for your institute?' → Problem: low enquiries → Solution: Meta Ads training → Offer: Free demo class → CTA: 'Book Your Seat'.",
    tryIt: {type:"ad-copy-builder", title:"Ad Copy Builder"},
    task: "Using the Ad Copy Builder above, create one complete advertisement concept for Aura Institute & Technology's Meta Ads course.",
    quiz: [
      {q:"What is the purpose of the Hook?", options:["To end the ad","To grab attention in the first line","To show pricing only","To list company history"], a:1},
      {q:"Which formula order is correct?", options:["CTA → Hook → Offer","Hook → Problem → Solution → Offer → CTA","Offer → Hook → CTA","Solution → CTA → Hook"], a:1},
      {q:"True or False: CTA tells people exactly what action to take.", options:["True","False"], a:0},
      {q:"Which ad format shows multiple images/cards a user can swipe?", options:["Image Ad","Carousel Ad","Video Ad","Reels Ad"], a:1},
      {q:"Why is Social Proof useful in an ad?", options:["It slows the ad down","It builds trust using reviews/testimonials","It hides the CTA","It is not useful"], a:1}
    ]
  },
  {
    day: 6,
    title: "Generate Quality Leads",
    time: "25 min",
    what: "Lead Ads let people submit their contact details (name, phone, email) directly inside Facebook/Instagram using Instant Forms — without leaving the app.",
    why: "Lead Ads reduce friction, but more leads doesn't always mean better leads — the goal is quality enquiries who genuinely want your product.",
    how: [
      "Choose the Lead objective.",
      "Design the Instant Form with the fields you need.",
      "Add custom qualifying questions if needed.",
      "Set up a Thank You Screen after submission.",
      "Follow up quickly — lead quality drops if contacted late."
    ],
    tamil: "Lead = Business-க்கு enquiry கொடுக்கிற person.",
    example: "A course lead form asking Name, Phone, Course Interest, and City — with a Thank You screen saying 'Our team will call you within 24 hours.'",
    tryIt: {type:"lead-form-simulator", title:"Lead Form Simulator"},
    task: "Using the simulator above, design a lead form for a fictional business of your choice.",
    quiz: [
      {q:"What is a Thank You Screen for?", options:["To ask for payment","To confirm submission and set expectations","To close the ad account","To delete the lead"], a:1},
      {q:"True or False: More leads always means better leads.", options:["True","False"], a:1},
      {q:"What are Instant Forms used for?", options:["Deleting ads","Collecting contact info within the app","Editing images","Setting budgets"], a:1},
      {q:"Why add custom qualifying questions to a lead form?", options:["To confuse users","To filter for higher-intent leads","To slow down submissions","They are required by law"], a:1},
      {q:"Scenario: Leads come in but many don't respond to calls. What likely needs improving?", options:["The logo","Lead quality/targeting","The font","The header"], a:1}
    ]
  },
  {
    day: 7,
    title: "Budget, Cost & Performance",
    time: "30 min",
    what: "Budget settings decide how much you spend, while metrics like CPM, CPC, CTR, and CPL tell you how efficiently that money is being used.",
    why: "Understanding cost metrics lets you judge if a campaign is actually working — not just guess.",
    how: [
      "Daily Budget — average amount spent per day.",
      "Lifetime Budget — total amount spent over the campaign's full run.",
      "CPM — Cost per 1,000 impressions.",
      "CPC — Cost per click.",
      "CTR — Click-through rate (clicks ÷ impressions).",
      "CPL — Cost per lead (spend ÷ leads).",
      "ROAS — Return on ad spend (revenue ÷ spend)."
    ],
    example: "Budget = ₹200, Leads = 5 → CPL = ₹200 ÷ 5 = ₹40 per lead.",
    tryIt: {type:"budget-calculator", title:"Meta Ads Calculator"},
    task: "Use the calculator above with your own numbers and note down what CPL, CPC, CTR, and CPM you get.",
    quiz: [
      {q:"How is CPL calculated?", options:["Spend ÷ Leads","Leads ÷ Spend","Clicks ÷ Impressions","Spend ÷ Clicks"], a:0},
      {q:"What does CTR measure?", options:["Cost per lead","Click-through rate (clicks ÷ impressions)","Total budget","Number of ad sets"], a:1},
      {q:"True or False: CPM stands for Cost Per Mille (cost per 1,000 impressions).", options:["True","False"], a:0},
      {q:"If Budget = ₹200 and Leads = 5, what is the CPL?", options:["₹10","₹40","₹100","₹5"], a:1},
      {q:"What does ROAS measure?", options:["Reach only","Return on ad spend (revenue vs spend)","Number of comments","Ad account age"], a:1}
    ]
  },
  {
    day: 8,
    title: "Read Your Ad Results",
    time: "30 min",
    what: "Analytics turns raw numbers — Reach, Impressions, Frequency, Clicks, Leads — into a clear picture of how a campaign is really performing.",
    why: "Without reading results correctly, you can't tell whether to scale a campaign, fix it, or stop it.",
    how: [
      "Reach — unique people who saw the ad.",
      "Impressions — total times the ad was shown (can repeat per person).",
      "Frequency — average times each person saw the ad (Impressions ÷ Reach).",
      "Compare Leads against Spend to judge overall efficiency.",
      "Watch for rising Frequency with falling CTR — a sign of ad fatigue."
    ],
    example: "SAMPLE CAMPAIGN DATA — Spend: ₹2,000, Impressions: 25,000, Reach: 18,000, Clicks: 750, Leads: 50.",
    tryIt: {type:"analytics-report", title:"Sample Campaign Report",
      data:{spend:2000, impressions:25000, reach:18000, clicks:750, leads:50}},
    task: "Look at the sample campaign report above. Write down whether you think this campaign is performing well, and why.",
    quiz: [
      {q:"What does Reach measure?", options:["Total impressions","Unique people who saw the ad","Total budget","Number of leads"], a:1},
      {q:"How is Frequency calculated?", options:["Reach ÷ Impressions","Impressions ÷ Reach","Leads ÷ Clicks","Spend ÷ Reach"], a:1},
      {q:"True or False: Impressions can be higher than Reach.", options:["True","False"], a:0},
      {q:"A rising Frequency with falling CTR usually signals what?", options:["Excellent performance","Ad fatigue","A billing error","Nothing important"], a:1},
      {q:"In the sample report, are Impressions greater than Reach?", options:["Yes, that's normal","No, that's impossible","They must always be equal","Only on Instagram"], a:0}
    ]
  },
  {
    day: 9,
    title: "Improve Your Campaign",
    time: "30 min",
    what: "Optimization means diagnosing what's underperforming (low CTR, high CPC, high CPL, poor lead quality) and testing fixes.",
    why: "No campaign is perfect on day one — the skill of a good marketer is noticing problems early and correcting them.",
    how: [
      "Low CTR → often a weak Hook, poor creative, or wrong audience.",
      "High CPC → too much competition, weak relevance, or narrow audience.",
      "High CPL → weak offer, wrong audience, or unclear form questions.",
      "Run A/B tests — change one variable at a time (creative, audience, or budget).",
      "Refresh creative regularly to avoid audience fatigue."
    ],
    tryIt: {type:"diagnosis-tool", title:"Campaign Diagnosis Tool",
      scenarios:[
        {problem:"CTR is very low.", causes:["Weak Hook","Poor Creative","Wrong Audience","Weak Offer"], fixes:["Rewrite the hook to lead with the biggest benefit","Test a new image or video","Rebuild the audience with tighter interests","Add a stronger, clearer offer"]},
        {problem:"CPL is too high.", causes:["Wrong Audience","Weak Offer","Too many form questions","Weak Creative"], fixes:["Narrow the audience to higher-intent users","Sharpen the offer (discount/free trial)","Shorten the lead form","Refresh the ad creative"]}
      ]},
    task: "Using a sample campaign report, identify 3 problems and 3 possible solutions.",
    quiz: [
      {q:"What usually causes low CTR?", options:["Strong hook and great creative","Weak hook, poor creative, or wrong audience","High budget only","Too many leads"], a:1},
      {q:"What is A/B Testing?", options:["Testing two versions to see which performs better","Deleting an ad account","Doubling the budget blindly","Changing the logo"], a:0},
      {q:"True or False: You should change many variables at once during a test.", options:["True","False"], a:1},
      {q:"What is 'creative fatigue'?", options:["When the ad account is new","When an audience gets tired of seeing the same ad repeatedly","A billing issue","A targeting error"], a:1},
      {q:"High CPL is most likely linked to which issues?", options:["Weak offer or wrong audience","Perfect targeting","Excellent creative","None of these"], a:0}
    ]
  },
  {
    day: 10,
    title: "Build Your First Meta Ad Campaign",
    time: "40 min",
    what: "Today you combine everything — Objective, Audience, Budget, Creative, and Lead Form — into one complete campaign using the simulator.",
    why: "Building a full campaign end-to-end is the real skill. Everything from Day 1–9 comes together here.",
    how: [
      "Define your business goal.",
      "Choose the campaign objective.",
      "Select your audience.",
      "Set your budget.",
      "Create the ad creative and copy.",
      "Choose your CTA.",
      "Build your lead form.",
      "Review the full campaign before 'launching' it in the simulator."
    ],
    tryIt: {type:"campaign-builder", title:"Meta Ads Campaign Builder Simulator"},
    task: "Complete every step of the Campaign Builder Simulator above to generate your first full campaign.",
    quiz: [
      {q:"What is the first step of building a campaign?", options:["Choosing a CTA","Defining the business goal","Setting the budget","Writing the lead form"], a:1},
      {q:"True or False: This simulator connects directly to real Meta Ads Manager.", options:["True","False"], a:1},
      {q:"Which comes first in the workflow?", options:["Audience selection","Reviewing the finished campaign","Objective selection","Monitoring results"], a:2},
      {q:"Why review a campaign before publishing?", options:["It's not necessary","To catch mistakes in targeting, budget, or creative before spending money","To change the logo","To increase CPC on purpose"], a:1},
      {q:"After 'launching', what should a marketer continue to do?", options:["Nothing further","Monitor and optimize the campaign","Delete the ad account","Ignore the results"], a:1}
    ]
  }
];

function getDay(n){ return COURSE_DAYS.find(d => d.day === n); }
