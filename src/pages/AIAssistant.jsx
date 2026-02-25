import { useState, useRef, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Bot, Send, User, Sparkles, BookOpen, HelpCircle, Scale, Lightbulb } from 'lucide-react';
import PageTransition from '../components/PageTransition';

const suggestedQueries = [
    { icon: BookOpen, text: 'Explain Article 21 in simple terms' },
    { icon: HelpCircle, text: 'What are my fundamental rights?' },
    { icon: Scale, text: 'Difference between fundamental rights and DPSP?' },
    { icon: Lightbulb, text: 'Can police arrest me without a warrant?' },
    { icon: Scale, text: 'What is a PIL?' },
    { icon: BookOpen, text: 'How many amendments does the Constitution have?' },
];

// ─── Comprehensive Knowledge Base ───
const knowledgeBase = [
    {
        tags: ['article 14', 'equality before law', 'equal protection', 'equality', 'right to equality', 'article14'],
        summary: 'Article 14 ensures equality before law — no discrimination, no special privileges for anyone.',
        response: `**Article 14 — Equality Before Law**\n\nArticle 14 states: *"The State shall not deny to any person equality before the law or the equal protection of the laws within the territory of India."*\n\n**What it means:**\n• Every person — citizen or non-citizen — is equal in the eyes of the law\n• No one is above the law, including government officials\n• "Equality before law" (British concept) = absence of special privileges\n• "Equal protection of laws" (American concept) = equal treatment in similar circumstances\n\n**Key Cases:**\n- E.P. Royappa v. State of T.N. (1974): Equality is antithetic to arbitrariness\n- Indra Sawhney v. Union of India (1992): Mandal Commission case on reservations\n\n**Exceptions:** Reasonable classification is allowed if it has:\n1. An intelligible differentia (clear distinction)\n2. A rational nexus with the objective of the law`
    },
    {
        tags: ['article 15', 'discrimination', 'prohibition of discrimination', 'caste discrimination', 'gender discrimination', 'article15'],
        summary: 'Article 15 prohibits discrimination based on religion, race, caste, sex, or place of birth.',
        response: `**Article 15 — Prohibition of Discrimination**\n\nArticle 15 prohibits discrimination on grounds of:\n• Religion\n• Race\n• Caste\n• Sex\n• Place of birth\n\n**Key Provisions:**\n(1) State shall not discriminate against any citizen on the above grounds\n(2) No citizen can be denied access to shops, public restaurants, hotels, wells, roads, and public places\n(3) State can make special provisions for women and children\n(4) State can make special provisions for socially and educationally backward classes, SC/ST\n(5) Added by 93rd Amendment — special provisions for admission to educational institutions\n\n**Landmark Case:** Naz Foundation v. Govt. of NCT (2009) — privacy and non-discrimination`
    },
    {
        tags: ['article 19', 'freedom of speech', 'six freedoms', 'freedom', 'free speech', 'expression', 'press', 'article19'],
        summary: 'Article 19 grants six freedoms: speech, assembly, association, movement, residence, and profession.',
        response: `**Article 19 — Protection of Six Freedoms**\n\nAvailable only to Indian citizens:\n\n1. **Freedom of speech and expression** (19(1)(a))\n   - Includes freedom of press, right to information\n   - Restrictions: sovereignty, public order, decency, defamation\n\n2. **Freedom to assemble peaceably** (19(1)(b))\n   - Without arms, subject to public order\n\n3. **Freedom to form associations/unions** (19(1)(c))\n   - Includes political parties, trade unions\n\n4. **Freedom to move freely throughout India** (19(1)(d))\n\n5. **Freedom to reside and settle** (19(1)(e))\n   - In any part of India\n\n6. **Freedom to practice any profession** (19(1)(g))\n\n**Note:** All freedoms are subject to "reasonable restrictions" by the State.`
    },
    {
        tags: ['article 21', 'right to life', 'personal liberty', 'life and liberty', 'dignity', 'privacy', 'article21', 'right to live'],
        summary: 'Article 21 protects right to life and personal liberty — the most expanded right by the Supreme Court.',
        response: `**Article 21 — Right to Life and Personal Liberty**\n\nArticle 21 states: *"No person shall be deprived of his life or personal liberty except according to procedure established by law."*\n\n**Expanded Scope (by Supreme Court):**\n• Right to live with dignity\n• Right to privacy (Puttaswamy case, 2017)\n• Right to clean environment\n• Right to education (later Article 21A)\n• Right to shelter and housing\n• Right to health and medical care\n• Right to livelihood\n• Right to speedy trial\n• Right to legal aid\n• Right to travel abroad\n\n**Landmark Cases:**\n- Maneka Gandhi v. Union of India (1978): Law must be just, fair, and reasonable\n- K.S. Puttaswamy v. Union of India (2017): Right to Privacy\n- Vishaka v. State of Rajasthan (1997): Right against sexual harassment\n- Olga Tellis v. BMC (1985): Right to livelihood`
    },
    {
        tags: ['article 32', 'constitutional remedies', 'writ', 'writs', 'habeas corpus', 'mandamus', 'article32', 'heart and soul'],
        summary: 'Article 32 is the "heart and soul" of the Constitution — allows citizens to approach Supreme Court for fundamental rights.',
        response: `**Article 32 — Right to Constitutional Remedies**\n\nDr. B.R. Ambedkar called this the **"heart and soul"** of the Constitution.\n\n**Five Types of Writs:**\n\n1. **Habeas Corpus** ("produce the body") — against illegal detention\n2. **Mandamus** ("we command") — orders public official to do their duty\n3. **Prohibition** — stops lower court from exceeding jurisdiction\n4. **Certiorari** ("to be certified") — transfers case to higher court\n5. **Quo Warranto** ("by what authority") — challenges unauthorized public office holding\n\n**Key Point:** Article 226 gives similar power to High Courts, but Article 32 is itself a fundamental right.`
    },
    {
        tags: ['fundamental rights', 'part iii', 'part 3', 'basic rights', 'rights', 'what are my rights', 'citizen rights', 'constitutional rights', 'how many rights'],
        summary: 'The Constitution guarantees 6 Fundamental Rights: Equality, Freedom, Against Exploitation, Religion, Cultural/Educational, and Remedies.',
        response: `**Fundamental Rights (Part III, Articles 12-35)**\n\nThe Indian Constitution guarantees **6 Fundamental Rights:**\n\n1. **Right to Equality** (Articles 14-18)\n   - Equality before law, no discrimination, equal opportunity, abolition of untouchability & titles\n\n2. **Right to Freedom** (Articles 19-22)\n   - Six freedoms, right to life & personal liberty, right to education, protection against arrest\n\n3. **Right against Exploitation** (Articles 23-24)\n   - No human trafficking, no child labor under 14\n\n4. **Right to Freedom of Religion** (Articles 25-28)\n   - Freedom of conscience & religion\n\n5. **Cultural & Educational Rights** (Articles 29-30)\n   - Protection of minorities' interests\n\n6. **Right to Constitutional Remedies** (Article 32)\n   - "Heart and soul" of Constitution — Dr. Ambedkar\n\n*Note: Right to Property was removed as Fundamental Right by 44th Amendment (1978), now a legal right under Article 300A.*`
    },
    {
        tags: ['dpsp', 'directive principles', 'part iv', 'part 4', 'difference between fundamental rights and dpsp', 'dpsp vs fundamental', 'directive vs fundamental'],
        summary: 'DPSPs are non-enforceable guidelines for government, unlike enforceable Fundamental Rights.',
        response: `**Directive Principles of State Policy (Part IV, Articles 36-51)**\n\nGuidelines for the government to follow while making laws.\n\n**Key Differences from Fundamental Rights:**\n• Fundamental Rights are enforceable by courts; DPSPs are not\n• FR restrict the state (negative); DPSP guide the state (positive)\n• FR from US Constitution; DPSP from Irish Constitution\n\n**Important DPSPs:**\n• Art 38: Promote welfare • Art 39: Equal pay • Art 39A: Free legal aid\n• Art 40: Panchayats • Art 44: Uniform Civil Code • Art 48A: Environment\n\n**Relationship:** Minerva Mills v. UOI (1980) — balance between FR and DPSP, neither can destroy the other.`
    },
    {
        tags: ['fundamental duties', 'part iv-a', 'article 51a', 'duties', 'citizen duties', 'how many duties', '11 duties'],
        summary: 'There are 11 Fundamental Duties for citizens, added by the 42nd Amendment, but they are non-enforceable.',
        response: `**Fundamental Duties (Part IV-A, Article 51A)**\n\nAdded by the **42nd Amendment (1976)**, originally 10, now **11 duties:**\n\n1. Respect the Constitution, National Flag, and Anthem\n2. Cherish ideals of freedom struggle\n3. Uphold sovereignty, unity, and integrity of India\n4. Defend the country\n5. Promote harmony among citizens\n6. Preserve rich heritage\n7. Protect natural environment\n8. Develop scientific temper\n9. Safeguard public property\n10. Strive for excellence\n11. Provide education to children aged 6-14 (added by 86th Amendment)\n\n**Key Points:** Non-justiciable, applicable only to citizens, inspired by USSR Constitution.`
    },
    {
        tags: ['preamble', 'we the people', 'sovereign', 'socialist', 'secular', 'democratic', 'republic'],
        summary: 'The Preamble declares India as a Sovereign Socialist Secular Democratic Republic securing justice, liberty, equality, and fraternity.',
        response: `**The Preamble of India**\n\n*"WE, THE PEOPLE OF INDIA, having solemnly resolved to constitute India into a SOVEREIGN SOCIALIST SECULAR DEMOCRATIC REPUBLIC..."*\n\n**Key Words:**\n• **Sovereign** — India is independent\n• **Socialist** — Added by 42nd Amendment; mixed economy\n• **Secular** — Added by 42nd Amendment; State treats all religions equally\n• **Democratic** — Government by the people\n• **Republic** — Head of State is elected\n\nIt secures: JUSTICE (social, economic, political), LIBERTY, EQUALITY, and FRATERNITY.\n\n**Is it part of the Constitution?** Yes (Kesavananda Bharati, 1973), but non-justiciable.`
    },
    {
        tags: ['pil', 'public interest litigation', 'file a case', 'public interest', 'how to file'],
        summary: 'PIL lets any citizen file a case in Supreme Court or High Court for public welfare — even through a letter.',
        response: `**Public Interest Litigation (PIL)**\n\nA PIL is a legal action for protecting public interest.\n\n**Key Features:**\n• Any citizen can file it, not just the aggrieved party\n• Can be filed in Supreme Court (Art 32) or High Courts (Art 226)\n• Even a letter or postcard can be treated as PIL\n• Minimal or no court fees\n\n**Pioneered by:** Justice P.N. Bhagwati and Justice V.R. Krishna Iyer\n\n**Landmark PILs:**\n- Hussainara Khatoon (1979) — undertrial prisoners' rights\n- M.C. Mehta (1986) — environmental protection\n- Vishaka (1997) — sexual harassment guidelines\n\n**How to file:** Draft petition with facts → file in SC/HC → court examines public interest.`
    },
    {
        tags: ['police', 'arrest', 'without warrant', 'fir', 'rights during arrest', 'detained', 'custody', 'jail', 'arrested'],
        summary: 'You have the right to know why you are arrested, consult a lawyer, and be produced before a magistrate within 24 hours.',
        response: `**Your Rights During Police Arrest**\n\n**Can police arrest without warrant?** Yes, BUT only for cognizable offenses (serious crimes). For non-cognizable offenses, they need a warrant.\n\n**Your Rights (Article 22):**\n1. Right to know grounds of arrest\n2. Right to consult a lawyer immediately\n3. Must be produced before magistrate within 24 hours\n4. Right against self-incrimination (Art 20(3))\n\n**D.K. Basu Guidelines (1997):**\n• Police must wear name tags\n• Arrest memo must be signed by witness\n• Right to inform family member\n• Medical examination every 48 hours\n\n**If illegally detained:** File Habeas Corpus writ under Art 32/226, or contact Human Rights Commission.`
    },
    {
        tags: ['amendment', 'how many amendments', 'constitutional amendment', 'amend', 'amendments', '106', '368', 'article 368'],
        summary: 'The Constitution has been amended 106 times. Amendments can be done through 3 methods under Article 368.',
        response: `**Constitutional Amendments**\n\nAs of 2024, the Indian Constitution has been amended **106 times.**\n\n**How? (Article 368) — Three methods:**\n1. **Simple Majority** — e.g., creating new states\n2. **Special Majority** — 2/3rd present + majority total — e.g., Fundamental Rights\n3. **Special Majority + State Ratification** — e.g., election of President\n\n**Key Amendments:**\n• 1st (1951) — Land reforms • 42nd (1976) — "Mini Constitution"\n• 44th (1978) — Reversed 42nd • 73rd/74th (1992) — Panchayati Raj\n• 86th (2002) — Right to Education • 101st (2016) — GST\n• 106th (2023) — Women's Reservation\n\n**Basic Structure Doctrine (1973):** Parliament cannot destroy Constitution's basic structure.`
    },
    {
        tags: ['president', 'president of india', 'head of state', 'article 52', 'rashtrapati', 'presidential powers', 'pardoning power'],
        summary: 'The President is the head of state, elected by an Electoral College, with executive, legislative, judicial, and emergency powers.',
        response: `**President of India (Articles 52-62)**\n\n**Election:** By Electoral College (MPs + MLAs), 5-year term\n\n**Key Powers:**\n1. **Executive** — All executive actions in President's name\n2. **Legislative** — Summons/prorogues Parliament, assents to bills\n3. **Financial** — Money bills need President's recommendation\n4. **Judicial** — Appoints judges; pardoning power (Art 72)\n5. **Emergency** — Art 352 (National), Art 356 (State), Art 360 (Financial)\n\n**Pardoning Power (Art 72):** Pardon, Commutation, Remission, Respite, Reprieve\n\n**Impeachment:** For "violation of the Constitution" under Article 61.`
    },
    {
        tags: ['parliament', 'lok sabha', 'rajya sabha', 'legislature', 'house of people', 'council of states', 'mp', 'member of parliament', 'how bill becomes law'],
        summary: 'Indian Parliament has two houses — Lok Sabha (directly elected, max 552) and Rajya Sabha (indirectly elected, max 250).',
        response: `**Parliament of India**\n\n**1. Lok Sabha (House of the People)**\n• Max 552 members, directly elected\n• Term: 5 years, Speaker presides\n• Money bills introduced only here\n\n**2. Rajya Sabha (Council of States)**\n• Max 250 members (238 elected by MLAs + 12 nominated)\n• Permanent body, 1/3 retire every 2 years, VP is Chairman\n\n**How a Bill Becomes Law:**\n1. Introduction → 2. Debate & voting → 3. Sent to other house → 4. Joint Sitting if disagreement (Art 108) → 5. President's Assent`
    },
    {
        tags: ['supreme court', 'judiciary', 'article 124', 'chief justice', 'cji', 'court', 'high court', 'judicial review', 'collegium'],
        summary: 'The Supreme Court has 34 judges, exercises judicial review, and is the guardian of the Constitution.',
        response: `**Supreme Court of India (Articles 124-147)**\n\n**Composition:** CJI + 33 judges (34 total), appointed via Collegium\n\n**Jurisdiction:**\n1. Original (Art 131) — Centre vs State disputes\n2. Appellate (Art 132-134) — Appeals from High Courts\n3. Advisory (Art 143) — President seeks opinion\n4. Writ (Art 32) — Fundamental Rights\n\n**Key Powers:** Judicial Review, Guardian of Constitution, Court of Record\n\n**Landmark Cases:** Kesavananda Bharati (1973), Minerva Mills (1980), Maneka Gandhi (1978), Navtej Johar (2018)`
    },
    {
        tags: ['schedule', 'schedules', 'how many schedules', '12 schedules', 'seventh schedule', 'union list', 'state list', 'concurrent list'],
        summary: 'The Constitution has 12 Schedules covering states, salaries, oaths, languages, powers of Panchayats, and more.',
        response: `**12 Schedules of the Indian Constitution**\n\n1. List of States and UTs\n2. Salaries of President, Governors, Judges\n3. Forms of oaths and affirmations\n4. Rajya Sabha seat allocation\n5. Scheduled Areas and Tribes\n6. Tribal Areas (NE states)\n7. **Division of powers:** Union List (100), State List (61), Concurrent List (52)\n8. 22 Recognized Languages\n9. Laws protected from judicial review (1st Amendment)\n10. Anti-defection (52nd Amendment)\n11. Panchayat powers (73rd Amendment)\n12. Municipality powers (74th Amendment)`
    },
    {
        tags: ['reservation', 'sc', 'st', 'obc', 'caste reservation', 'quota', 'backward classes', 'ews', 'mandal'],
        summary: 'Reservation: SC 15%, ST 7.5%, OBC 27%, EWS 10% — total 59.5%, capped at 50% by Indra Sawhney case.',
        response: `**Reservation in India**\n\n**Constitutional Basis:** Art 15(4), 16(4), 46, 330-332, 335\n\n**Current Structure:**\n• SC — 15% • ST — 7.5% • OBC — 27% • EWS — 10% • Total — 59.5%\n\n**Key Judgments:**\n- Indra Sawhney (1992) — 50% cap, creamy layer for OBCs\n- M. Nagaraj (2006) — Reservation in promotions permissible\n- EWS case (2022) — Upheld 10% EWS reservation`
    },
    {
        tags: ['ambedkar', 'father of constitution', 'who wrote', 'who drafted', 'constituent assembly', 'babasaheb', 'bhimrao'],
        summary: 'Dr. B.R. Ambedkar was Chairman of the Drafting Committee. The Constitution was adopted on Nov 26, 1949.',
        response: `**Dr. B.R. Ambedkar — Father of the Indian Constitution**\n\nChairman of the Drafting Committee.\n\n**Constituent Assembly:**\n• Formed 1946, 299 members\n• Constitution adopted: November 26, 1949 (Constitution Day)\n• Came into effect: January 26, 1950 (Republic Day)\n• Took 2 years, 11 months, 18 days\n\n**Famous Quotes:**\n• "The Constitution is not a mere lawyer's document, it is a vehicle of Life."\n• "I measure the progress of a community by the degree of progress which women have achieved."`
    },
    {
        tags: ['emergency', 'national emergency', 'article 352', 'article 356', 'article 360', 'president rule', 'financial emergency'],
        summary: 'Three types of emergencies: National (Art 352), State/President\'s Rule (Art 356), and Financial (Art 360).',
        response: `**Emergency Provisions**\n\n**1. National Emergency (Art 352)**\n• Grounds: War, external aggression, armed rebellion\n• Fundamental Rights (except Art 20 & 21) can be suspended\n• Used in 1962, 1971, 1975\n\n**2. President's Rule (Art 356)**\n• When state constitutional machinery fails\n• Max 3 years with Parliament approval\n• S.R. Bommai (1994): Subject to judicial review\n\n**3. Financial Emergency (Art 360)**\n• Never declared so far\n• President can reduce government salaries\n\n**44th Amendment (1978):** "Internal disturbance" replaced with "armed rebellion" to prevent misuse.`
    },
    {
        tags: ['article 16', 'equal opportunity', 'employment', 'government job', 'public employment', 'article16'],
        summary: 'Article 16 guarantees equality of opportunity in public employment — no discrimination in government jobs.',
        response: `**Article 16 — Equality of Opportunity in Public Employment**\n\nNo citizen shall be discriminated against in government employment on grounds of religion, race, caste, sex, descent, place of birth, or residence.\n\n**Key Provisions:**\n• Art 16(1): Equal opportunity for all citizens\n• Art 16(2): No discrimination in public employment\n• Art 16(3): Parliament can prescribe residence requirements\n• Art 16(4): State can make reservation provisions for backward classes\n• Art 16(4A): Reservation in promotions for SC/ST\n• Art 16(4B): Carry-forward of unfilled reserved vacancies`
    },
    {
        tags: ['article 17', 'untouchability', 'abolition of untouchability', 'article17'],
        summary: 'Article 17 abolishes untouchability — practicing it is a punishable offense.',
        response: `**Article 17 — Abolition of Untouchability**\n\nUntouchability is abolished and its practice in any form is forbidden.\n\nThe enforcement of any disability arising out of untouchability shall be an offense punishable in accordance with law.\n\n**Protection of Civil Rights Act, 1955** makes untouchability an offense punishable with imprisonment up to 6 months and/or fine.\n\n**Scheduled Castes and Tribes (Prevention of Atrocities) Act, 1989** provides further protection.`
    },
    {
        tags: ['article 18', 'titles', 'abolition of titles', 'article18'],
        summary: 'Article 18 abolishes titles — the state cannot confer titles except military or academic distinctions.',
        response: `**Article 18 — Abolition of Titles**\n\n• No title (not being military or academic) shall be conferred by the State\n• No Indian citizen shall accept any title from a foreign State\n• No person holding an office of profit shall accept any foreign title without President's consent\n\n**Note:** Awards like Bharat Ratna and Padma awards are NOT considered titles — they are national awards and don't violate Article 18 (Balaji Raghavan v. UOI, 1996).`
    },
    {
        tags: ['article 20', 'protection against conviction', 'ex post facto', 'double jeopardy', 'self incrimination', 'article20'],
        summary: 'Article 20 protects against ex-post facto laws, double jeopardy, and self-incrimination.',
        response: `**Article 20 — Protection in Respect of Conviction**\n\n3 protections:\n\n1. **No ex-post facto law** (20(1)) — Cannot be punished under a law that didn't exist when the act was committed\n2. **No double jeopardy** (20(2)) — Cannot be punished twice for the same offense\n3. **No self-incrimination** (20(3)) — Cannot be compelled to be a witness against yourself\n\n**Cannot be suspended even during National Emergency.** This is one of only two rights (along with Art 21) that remain active during emergency.`
    },
    {
        tags: ['article 22', 'protection against arrest', 'preventive detention', 'article22', 'arrested rights'],
        summary: 'Article 22 protects against arrest — right to know grounds, consult lawyer, and be produced before magistrate in 24 hours.',
        response: `**Article 22 — Protection Against Arrest and Detention**\n\n**Rights of arrested person:**\n• Right to be informed of grounds of arrest\n• Right to consult and be defended by a lawyer\n• Must be produced before magistrate within 24 hours\n\n**Preventive Detention:**\n• Person can be detained without trial\n• Maximum 3 months without Advisory Board approval\n• Advisory Board must consist of High Court judges\n• Detainee must be told grounds of detention "as soon as may be"`
    },
    {
        tags: ['article 44', 'uniform civil code', 'ucc', 'common law', 'personal law'],
        summary: 'Article 44 (DPSP) directs the State to secure a Uniform Civil Code throughout India.',
        response: `**Article 44 — Uniform Civil Code (UCC)**\n\nArticle 44 states: *"The State shall endeavour to secure for the citizens a uniform civil code throughout the territory of India."*\n\n**What is UCC?**\nA single set of laws governing personal matters (marriage, divorce, inheritance, adoption) for all citizens regardless of religion.\n\n**Current Status:**\n• Currently, different religions follow different personal laws\n• Goa is the only state with a uniform civil code\n• It's a Directive Principle — non-enforceable but the government should strive toward it\n\n**Key Cases:**\n- Shah Bano case (1985) — SC favored UCC\n- Sarla Mudgal (1995) — SC reiterated need for UCC\n- Shayara Bano (2017) — Triple talaq struck down`
    },
    {
        tags: ['governor', 'state governor', 'article 153', 'state head', 'rajyapal'],
        summary: 'The Governor is the constitutional head of a state, appointed by the President for a 5-year term.',
        response: `**Governor of a State (Articles 153-167)**\n\n• Appointed by the President (not elected)\n• Term: 5 years (serves at pleasure of President)\n• Must be Indian citizen and at least 35 years old\n\n**Powers:**\n• Executive: All state executive actions in Governor's name\n• Legislative: Summons/prorogues State Legislature, assents to bills\n• Financial: State Budget presented with Governor's recommendation\n• Judicial: Can grant pardons for state offenses (Art 161)\n• Discretionary: Can recommend President's Rule (Art 356)\n\n**Key Point:** Governor acts on the aid and advice of the Council of Ministers headed by the Chief Minister.`
    },
    {
        tags: ['indian constitution', 'constitution of india', 'about constitution', 'what is constitution', 'how many articles', 'how many parts', 'structure', 'constitution overview'],
        summary: 'The Indian Constitution has 448 articles, 25 parts, 12 schedules — the longest written constitution in the world.',
        response: `**The Indian Constitution — Overview**\n\nThe Indian Constitution is the **longest written constitution** in the world.\n\n**Structure:**\n• **448 Articles** in 25 Parts\n• **12 Schedules**\n• Originally had 395 Articles, 8 Schedules, 22 Parts\n\n**Key Features:**\n• Written and detailed constitution\n• Blend of rigidity and flexibility\n• Federal system with unitary features\n• Parliamentary form of government\n• Independent judiciary\n• Fundamental Rights and Duties\n• Directive Principles of State Policy\n• Universal adult suffrage\n• Secular state\n• Single citizenship\n\n**Sources:** UK (Parliamentary system), US (Fundamental Rights), Ireland (DPSP), Canada (Federal structure), Australia (Concurrent List), Germany (Emergency provisions), USSR (Fundamental Duties)`
    },
    {
        tags: ['voting', 'vote', 'election', 'election commission', 'article 324', 'right to vote', 'eci', 'suffrage'],
        summary: 'Every Indian citizen 18+ has the right to vote. The Election Commission of India (Art 324) conducts elections.',
        response: `**Right to Vote and Elections**\n\n**Who can vote?** Every Indian citizen aged 18 and above (61st Amendment, 1989 — reduced from 21 to 18).\n\n**Election Commission of India (Article 324):**\n• Independent constitutional body\n• Headed by Chief Election Commissioner (CEC) + 2 Election Commissioners\n• Conducts elections to Parliament, State Legislatures, President, VP\n• CEC can only be removed through impeachment-like process\n\n**Types of Elections:**\n• General Elections (Lok Sabha)\n• State Assembly Elections\n• By-elections (to fill casual vacancies)\n• Local body elections (Panchayat/Municipality)\n\n**NOTA:** "None of the Above" option available since 2013 (PUCL v. UOI).`
    },
    {
        tags: ['citizenship', 'citizen', 'article 5', 'article 11', 'who is citizen', 'indian citizen', 'dual citizenship'],
        summary: 'Citizenship is covered under Articles 5-11 and the Citizenship Act, 1955. India does not allow dual citizenship.',
        response: `**Citizenship (Articles 5-11)**\n\nCitizenship can be acquired by:\n1. **Birth** — Born in India (with conditions)\n2. **Descent** — Born outside India to Indian parent\n3. **Registration** — After residing in India for specified period\n4. **Naturalization** — Foreign national after 12 years in India\n5. **Incorporation of territory** — When new territory becomes part of India\n\n**Key Points:**\n• India has **single citizenship** (unlike US federal/state)\n• **No dual citizenship** allowed\n• Parliament has power to regulate citizenship (Art 11)\n• Overseas Citizenship of India (OCI) is NOT actual citizenship — limited rights\n• Citizenship can be lost by renunciation, termination, or deprivation`
    },
    {
        tags: ['federalism', 'federal', 'centre state', 'union', 'central government', 'state government', 'division of power'],
        summary: 'India has a federal system with a strong centre — powers divided between Union, State, and Concurrent lists.',
        response: `**Indian Federalism**\n\nIndia is described as "quasi-federal" — a Union of States with a strong central government.\n\n**Division of Powers (Seventh Schedule):**\n• **Union List** (100 subjects) — Defence, foreign affairs, banking, railways\n• **State List** (61 subjects) — Police, public health, agriculture, land\n• **Concurrent List** (52 subjects) — Education, forests, marriage, labour\n\n**Federal Features:** Written Constitution, division of powers, independent judiciary, bicameral legislature\n\n**Unitary Features:** Strong centre, single citizenship, All-India services, emergency powers, Governor appointed by Centre\n\n**Key Article:** Art 1 — "India, that is Bharat, shall be a Union of States."`
    },
    {
        tags: ['hello', 'hi', 'hey', 'good morning', 'good afternoon', 'good evening', 'namaste', 'namaskar'],
        summary: null,
        response: `🙏 **Namaste! Welcome to Vidhi Mitra**\n\nI'm your AI-powered Constitutional Guide. I can help you with:\n\n📖 **Understanding Articles** — Ask about any article (e.g., "What is Article 21?")\n⚖️ **Know Your Rights** — Learn about your fundamental rights\n🏛️ **Constitutional Bodies** — Parliament, Supreme Court, President\n📋 **Amendments** — History and impact of amendments\n🗳️ **Governance** — How the government works\n👮 **Legal Rights** — Rights during arrest, PIL, legal procedures\n\nTry asking me questions like:\n• "What are my fundamental rights?"\n• "Explain Article 19 in simple terms"\n• "How does the President get elected?"\n• "Can police arrest without a warrant?"\n\nI'm here to help you become a more informed citizen! 🇮🇳`
    },
    {
        tags: ['thank', 'thanks', 'bye', 'goodbye', 'see you', 'thank you'],
        summary: null,
        response: `You're welcome! 🙏 Remember — knowing your Constitution is the first step to being an empowered citizen. Come back anytime!\n\n*"The Constitution is not a mere lawyer's document, it is a vehicle of Life."* — Dr. B.R. Ambedkar 🇮🇳`
    },
];

// ─── Smart Matching Engine ───
function tokenize(text) {
    return text.toLowerCase().replace(/[^a-z0-9\s]/g, ' ').split(/\s+/).filter(w => w.length > 1);
}

function findResponse(userText) {
    const lower = userText.toLowerCase().trim();
    const words = tokenize(userText);
    const wantsSummary = /\b(summar|brief|short|quick|simple|explain simply|in short|overview|gist|tldr)\b/i.test(lower);

    // Check for article number pattern first
    const articleMatch = lower.match(/article\s*(\d+[a-z]?)/i);

    // Score each knowledge base entry
    let bestScore = 0;
    let bestEntry = null;

    for (const entry of knowledgeBase) {
        let score = 0;

        for (const tag of entry.tags) {
            const tagLower = tag.toLowerCase();

            // Exact substring match in user text — strong signal
            if (lower.includes(tagLower)) {
                score += tagLower.split(/\s+/).length * 10;
            }

            // Word-level matching — for partial/natural language
            const tagWords = tokenize(tag);
            let wordMatches = 0;
            for (const tw of tagWords) {
                for (const uw of words) {
                    if (uw === tw) {
                        wordMatches += 3;
                    } else if (uw.includes(tw) || tw.includes(uw)) {
                        wordMatches += 1.5;
                    }
                }
            }
            score += wordMatches;
        }

        // Bonus for article number match
        if (articleMatch) {
            const artNum = articleMatch[1];
            for (const tag of entry.tags) {
                if (tag.includes(`article ${artNum}`) || tag.includes(`article${artNum}`)) {
                    score += 50;
                }
            }
        }

        if (score > bestScore) {
            bestScore = score;
            bestEntry = entry;
        }
    }

    // Threshold: if score is too low, it's an irrelevant question
    if (bestScore < 3 || !bestEntry) {
        return `⚠️ **This question seems to be outside my area of expertise.**\n\nI specialize in the **Indian Constitution** and related topics. I may not be able to help with general knowledge, science, math, or other non-constitutional questions.\n\n**Here are some topics I can help you with:**\n\n📖 **Articles** — "What is Article 21?", "Explain Article 14"\n⚖️ **Rights** — "What are fundamental rights?", "Rights during arrest"\n🏛️ **Institutions** — "Supreme Court", "Parliament", "President powers"\n📋 **Concepts** — "What is PIL?", "Preamble", "Amendments"\n🗳️ **Governance** — "How elections work", "Federalism", "UCC"\n📜 **History** — "Who wrote the Constitution?", "Constituent Assembly"\n\nPlease ask a question related to the Indian Constitution and I'll be happy to help! 🇮🇳`;
    }

    // Return summary or full response
    if (wantsSummary && bestEntry.summary) {
        return `📝 **Quick Summary:**\n\n${bestEntry.summary}\n\n_Type the topic name for a detailed explanation._`;
    }

    return bestEntry.response;
}

// Fallback for any article number not in knowledge base
function findArticleFallback(userText) {
    const lower = userText.toLowerCase().trim();
    const articleMatch = lower.match(/article\s*(\d+[a-z]?)/i);
    if (articleMatch) {
        const artNum = articleMatch[1];
        return `**Article ${artNum} of the Indian Constitution**\n\nI don't have a detailed entry for Article ${artNum} yet, but here's what I know:\n\n• The Indian Constitution has **448 articles** in 25 parts and 12 schedules\n• For the official text, visit [India Code](https://www.indiacode.nic.in)\n\n**I can explain in detail:** Articles 14, 15, 16, 17, 18, 19, 20, 21, 22, 32, 44, 51A, 52-62, 124-147, 153-167, 324, 352, 356, 360, 368\n\nTry asking about any of these articles! 📚`;
    }
    return null;
}

export default function AIAssistant() {
    const [messages, setMessages] = useState([
        {
            role: 'ai',
            content: `🙏 **Namaste! I'm Vidhi Mitra — Your Constitutional Guide**\n\nI'm here to help you understand the Indian Constitution, your fundamental rights, duties, and how the government works.\n\n**Ask me anything about:**\n📖 Constitutional Articles\n⚖️ Fundamental Rights & Duties\n🏛️ Parliament, President, Supreme Court\n📋 Amendments & Emergency Provisions\n👮 Your legal rights\n\nType your question below or try one of the suggestions! 🇮🇳`,
            time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
        },
    ]);
    const [input, setInput] = useState('');
    const [isTyping, setIsTyping] = useState(false);
    const chatRef = useRef(null);

    useEffect(() => {
        if (chatRef.current) chatRef.current.scrollTop = chatRef.current.scrollHeight;
    }, [messages]);

    const sendMessage = (text = input) => {
        if (!text.trim()) return;
        const userMsg = {
            role: 'user',
            content: text.trim(),
            time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
        };
        setMessages(prev => [...prev, userMsg]);
        setInput('');
        setIsTyping(true);

        setTimeout(() => {
            let response = findResponse(text);
            // If no good match but has article number, use fallback
            if (response.includes('outside my area') && findArticleFallback(text)) {
                response = findArticleFallback(text);
            }
            const aiMsg = {
                role: 'ai',
                content: response,
                time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
            };
            setMessages(prev => [...prev, aiMsg]);
            setIsTyping(false);
        }, 800 + Math.random() * 700);
    };

    return (
        <PageTransition>
            <div className="max-w-4xl mx-auto">
                <div className="glass-card overflow-hidden" style={{ height: 'calc(100vh - 160px)' }}>
                    {/* Header */}
                    <div className="p-4 bg-gradient-to-r from-saffron-500 via-navy-600 to-tricolor-green-500 text-white">
                        <div className="flex items-center gap-3">
                            <div className="w-10 h-10 bg-white/20 rounded-xl flex items-center justify-center">
                                <Sparkles size={20} />
                            </div>
                            <div>
                                <h2 className="font-display font-semibold">Vidhi Mitra</h2>
                                <p className="text-sm text-white/80">Your Constitutional AI Guide 🇮🇳</p>
                            </div>
                            <div className="ml-auto flex gap-1">
                                <span className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
                                <span className="text-xs text-white/70">Online</span>
                            </div>
                        </div>
                    </div>

                    {/* Chat area */}
                    <div ref={chatRef} className="flex-1 overflow-y-auto p-6 space-y-6" style={{ height: 'calc(100% - 160px)' }}>
                        {messages.map((msg, i) => (
                            <motion.div
                                key={i}
                                initial={{ opacity: 0, y: 10 }}
                                animate={{ opacity: 1, y: 0 }}
                                className={`flex gap-3 ${msg.role === 'user' ? 'flex-row-reverse' : ''}`}
                            >
                                <div className={`w-8 h-8 rounded-lg flex-shrink-0 flex items-center justify-center ${msg.role === 'ai'
                                        ? 'bg-gradient-to-br from-saffron-400 to-tricolor-green-500 text-white'
                                        : 'bg-navy-500 text-white'
                                    }`}>
                                    {msg.role === 'ai' ? <Bot size={16} /> : <User size={16} />}
                                </div>
                                <div className={`max-w-[80%] rounded-2xl p-4 ${msg.role === 'ai' ? 'bg-gray-50 text-gray-800' : 'bg-gradient-to-r from-saffron-500 to-saffron-600 text-white'
                                    }`}>
                                    <div className="text-sm whitespace-pre-wrap leading-relaxed"
                                        dangerouslySetInnerHTML={{
                                            __html: msg.content
                                                .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
                                                .replace(/\*(.*?)\*/g, '<em>$1</em>')
                                                .replace(/\n/g, '<br/>')
                                        }}
                                    />
                                    <p className={`text-[10px] mt-2 ${msg.role === 'ai' ? 'text-gray-400' : 'text-white/60'}`}>{msg.time}</p>
                                </div>
                            </motion.div>
                        ))}
                        {isTyping && (
                            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex gap-3">
                                <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-saffron-400 to-tricolor-green-500 flex items-center justify-center text-white">
                                    <Bot size={16} />
                                </div>
                                <div className="bg-gray-50 rounded-2xl p-4">
                                    <div className="flex gap-1">
                                        <div className="w-2 h-2 bg-saffron-400 rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
                                        <div className="w-2 h-2 bg-navy-400 rounded-full animate-bounce" style={{ animationDelay: '150ms' }} />
                                        <div className="w-2 h-2 bg-tricolor-green-400 rounded-full animate-bounce" style={{ animationDelay: '300ms' }} />
                                    </div>
                                </div>
                            </motion.div>
                        )}
                    </div>

                    {/* Suggestions + Input */}
                    <div className="border-t border-gray-100 p-4 bg-gradient-to-r from-saffron-50/30 via-white to-tricolor-green-50/30">
                        {messages.length <= 1 && (
                            <div className="flex gap-2 mb-3 overflow-x-auto pb-2">
                                {suggestedQueries.map((q) => (
                                    <button key={q.text} onClick={() => sendMessage(q.text)}
                                        className="flex items-center gap-2 px-3 py-2 bg-white rounded-xl text-xs text-gray-600 hover:bg-saffron-50 hover:text-saffron-600 transition whitespace-nowrap border border-gray-200 shadow-sm">
                                        <q.icon size={12} /> {q.text}
                                    </button>
                                ))}
                            </div>
                        )}
                        <div className="flex gap-3">
                            <input
                                type="text"
                                value={input}
                                onChange={(e) => setInput(e.target.value)}
                                onKeyDown={(e) => e.key === 'Enter' && sendMessage()}
                                placeholder="Ask Vidhi Mitra about any constitutional topic..."
                                className="input-field flex-1"
                            />
                            <button onClick={() => sendMessage()} disabled={!input.trim()}
                                className="btn-primary !px-4 disabled:opacity-50">
                                <Send size={18} />
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </PageTransition>
    );
}
