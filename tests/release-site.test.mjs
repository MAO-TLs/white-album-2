import { readFileSync } from "node:fs";
import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { readFile, stat } from "node:fs/promises";
import test from "node:test";
import { gzipSync } from "node:zlib";

const exportRoot = new URL("../dist/client/", import.meta.url);
const sha256 = (value) =>
  createHash("sha256").update(value, "utf8").digest("hex");
const primaryNav = (document) => {
  const match = document.match(
    /<nav\b[^>]*aria-label="Primary navigation"[^>]*>[\s\S]*?<\/nav>/i,
  );
  assert.ok(match, "expected a rendered primary navigation");
  return match[0];
};

test("exports the release, script, and audit pages", async () => {
  const [home, script, audit, notFound, sourceCss] = await Promise.all([
    readFile(new URL("index.html", exportRoot), "utf8"),
    readFile(new URL("script/index.html", exportRoot), "utf8"),
    readFile(new URL("audit/index.html", exportRoot), "utf8"),
    readFile(new URL("404.html", exportRoot), "utf8"),
    readFile(new URL("../app/globals.css", import.meta.url), "utf8"),
  ]);

  assert.ok(home.includes("<h1>WHITE<br/>ALBUM 2</h1>"));
  assert.match(home, /release-label">Patch version/i);
  assert.match(home, /v3\.0\.0/i);
  assert.match(home, /WHITE ALBUM 2 Special Contents/i);
  assert.doesNotMatch(home, /Mini After Story|Coming soon/i);
  assert.match(home, /Project Lead/i);
  assert.match(home, /Complete/i);
  assert.match(home, /Back up the originals/i);
  assert.doesNotMatch(home, /Special Contents movie/i);
  assert.doesNotMatch(home, /Special Contents mv000\.pak/i);
  assert.match(home, /Download English patch/i);
  assert.match(home, /716 MB/i);
  assert.match(home, /Release notes/i);
  assert.match(home, /two translated digital novels/i);
  assert.match(home, /all fifteen main-game movies/i);
  assert.match(home, /Generate the translated movies/i);
  assert.match(home, /generates all thirty high- and low-resolution movie assets/i);
  assert.match(home, /pinned 106 MB FFmpeg build/i);
  assert.match(home, /Read the digital novels/i);
  assert.match(home, /tested and confirmed working by users on[\s\S]*Windows and Mac via Wine\/CrossOver/i);
  assert.match(
    home,
    /White_Album_2_Complete_English_Release_v3\.0\.0\.zip/i,
  );
  assert.match(
    home,
    /<p>A legally obtained Japanese copy of <em>WHITE ALBUM 2 Extended Edition<\/em> is required\.<\/p>/,
  );
  assert.doesNotMatch(home, /native Windows gameplay has not been locally/i);
  assert.match(home, /Launch WHITE ALBUM 2\.command/i);
  assert.match(home, /Launch WHITE ALBUM 2 \(Sikarugir\)\.command/);
  assert.match(home, /Movie playback errors on macOS\?/);
  assert.doesNotMatch(home, /blurry movies|Movie Settings → High Quality/);
  assert.match(home, /missing Wine media/);
  assert.match(home, /DirectX End-User Runtimes/i);
  assert.match(
    home,
    /Black screen at startup on Windows/i,
  );
  assert.match(home, /Cutscenes stay black on Windows/i);
  assert.match(home, /href="https:\/\/github\.com\/MAO-TLs\/white-album-2\/releases\/tag\/v2\.1\.1-movie-rc1"/);
  assert.match(home, /Repair Movies \(Windows\)\.cmd/);
  assert.match(home, /GPT-6.3 Astra/i);
  assert.match(home, /The People/i);
  assert.match(home, /href=["']\.\/script\/\?route=intro&amp;script=1001/i);
  assert.match(home, /href=["']\.\/script\/\?route=closing&amp;script=2001/i);
  assert.match(home, /href=["']\.\/script\/\?route=coda&amp;script=3001/i);
  assert.match(home, /href=["']\.\/script\/\?route=special&amp;script=6001/i);
  assert.match(home, /wa2-strasbourg-960\.webp/i);
  assert.match(home, /wa2-strasbourg\.webp/i);
  assert.match(script, /Script browser/i);
  assert.match(script, /Script Version v3\.0\.0/i);
  assert.match(script, /77,198/i);
  assert.doesNotMatch(script, /including every Special Contents script/i);
  assert.match(audit, /Todokanai TL translation audit/i);
  assert.match(audit, /Source-only editorial audit/i);
  assert.match(audit, /Confirmed findings/i);
  assert.match(audit, /Borderline calls withheld/i);
  assert.match(audit, /Counterexamples recorded/i);
  const [homeNav, scriptNav, auditNav, notFoundNav] = [
    home,
    script,
    audit,
    notFound,
  ].map(primaryNav);
  for (const nav of [homeNav, scriptNav, auditNav, notFoundNav]) {
    assert.match(nav, />Release</i);
    assert.match(nav, />Script</i);
    assert.match(nav, />Audit</i);
    assert.match(nav, />GitHub</i);
    assert.match(
      nav,
      /class="wordmark" href="https:\/\/mao-tls\.github\.io\/"[\s\S]*?>MAO Translations</i,
    );
    assert.doesNotMatch(nav, /class="wordmark"[^>]*aria-current/i);
    assert.doesNotMatch(nav, />Install</i);
    assert.doesNotMatch(nav, /snow-mark|❄/i);
  }
  assert.match(homeNav, /href=["']\.\/["'] aria-current="page"[^>]*>Release</i);
  assert.match(scriptNav, /href=["']\.\.\/["'][^>]*>Release</i);
  assert.match(
    scriptNav,
    /href=["']\.\/["'] aria-current="page"[^>]*>Script/i,
  );
  assert.match(auditNav, /href=["']\.\.[/]script\/["'][^>]*>Script/i);
  assert.match(
    auditNav,
    /href=["']\.\/["'] aria-current="page"[^>]*>Audit/i,
  );
  assert.match(
    notFoundNav,
    /href=["']\/white-album-2\/["'][^>]*>Release/i,
  );
  assert.match(
    notFoundNav,
    /href=["']\/white-album-2\/script\/["'][^>]*>Script/i,
  );
  assert.match(
    notFoundNav,
    /href=["']\/white-album-2\/audit\/["'][^>]*>Audit/i,
  );
  assert.doesNotMatch(sourceCss, /scroll-behavior:\s*smooth/i);
  assert.doesNotMatch(sourceCss, /\.snow-mark/);
  assert.match(sourceCss, /\.nav\s*\{[\s\S]*?min-height: 92px/);
  assert.match(
    sourceCss,
    /@media \(max-width: 640px\)[\s\S]*?\.nav\s*\{[\s\S]*?min-height: 74px/,
  );
  assert.match(script, /Compare with Todokanai TL/i);
  assert.match(script, /Search scope/i);
  assert.match(script, /All scripts/i);
  assert.match(script, /Current script/i);
  assert.match(script, /<label for="search">Search<\/label>/);
  assert.match(script, /English, Japanese, speaker, ref…/);
  assert.doesNotMatch(script, /<label for="route">Section<\/label>/);
  assert.match(script, /77,198-line corpus/i);
  assert.match(script, /Todokanai TL/i);
  assert.match(script, /not used to create or revise the MAO translation/i);
  assert.match(script, /THIRD_PARTY_NOTICES\.md/i);
  assert.match(
    home,
    /<link rel="canonical" href="https:\/\/mao-tls\.github\.io\/white-album-2\/"/i,
  );
  assert.match(
    script,
    /<link rel="canonical" href="https:\/\/mao-tls\.github\.io\/white-album-2\/script\/"/i,
  );
  assert.match(
    script,
    /property="og:url" content="https:\/\/mao-tls\.github\.io\/white-album-2\/script\/"/i,
  );
  assert.match(
    audit,
    /<link rel="canonical" href="https:\/\/mao-tls\.github\.io\/white-album-2\/audit\/"/i,
  );
  assert.match(home, /\/white-album-2\/assets\//);
  assert.match(script, /\/white-album-2\/assets\//);
  assert.match(audit, /\/white-album-2\/assets\//);
  assert.doesNotMatch(home, /(?:href|src)=["']\/assets\//);
  assert.doesNotMatch(script, /(?:href|src)=["']\/assets\//);
  assert.doesNotMatch(audit, /(?:href|src)=["']\/assets\//);
  assert.match(notFound, /Nothing here/i);
  assert.match(notFound, /content="noindex" name="robots"/i);
  assert.match(notFound, /href=["']\/white-album-2\/["']/i);
  assert.match(notFound, /href=["']\/white-album-2\/script\/["']/i);
  assert.match(notFound, /href=["']\/white-album-2\/audit\/["']/i);
});

test("publishes the v3.0.0 readings of previously corrected passages", async () => {
  const payloads = await Promise.all(
    ["intro-1006", "closing-2005", "closing-2012", "closing-2507", "coda-3210"].map(
      (name) =>
        readFile(new URL(`script-data/${name}.json`, exportRoot), "utf8").then(
          JSON.parse,
        ),
    ),
  );
  const lines = new Map(
    payloads.flatMap((payload) => payload.lines).map((line) => [line.ref, line.english]),
  );

  assert.equal(lines.get("wa2:ic:1006:27"), "Ogiso had called last night at almost twenty-five hundred hours… one in the morning, that is.");
  assert.equal(lines.get("wa2:cc:2012:512"), "It was already three in the morning. …In other words, the twenty-seventh hour of Wednesday.");
  assert.equal(lines.get("wa2:cc:2507:4"), "It was a quarter past one on Saturday night. Also known as Sunday morning…");
  assert.equal(lines.get("wa2:coda:3210:736"), "It was February 29, 25:30.");
  assert.equal(
    lines.get("wa2:cc:2005:91"),
    "“Mr. Satou! What is going on here?!”",
  );
  assert.equal(lines.get("wa2:cc:2005:95"), "“Thank you for waiting. The hamburger steak combo with cheese and the mixed pizza. …Careful, please. The iron plate’s hot.”");
  assert.equal(lines.get("wa2:cc:2005:149"), "“…What is it, boss?”");

  const intro = JSON.parse(
    await readFile(new URL("script-data/intro-1003.json", exportRoot), "utf8"),
  );
  const introLines = new Map(intro.lines.map((line) => [line.ref, line.english]));
  assert.equal(
    introLines.get("wa2:ic:1003:57"),
    "“You’re really sure about this? You’ve got a lead?”",
  );
  assert.equal(introLines.get("wa2:ic:1003:58"), "“…Not sure.”");
  assert.equal(
    introLines.get("wa2:ic:1003:59"),
    "“Don’t just slip a ‘not’ in there! Now I’m seriously worried!”",
  );

  const v131Payloads = await Promise.all(
    ["intro-1009", "intro-1011_030", "closing-2033", "coda-5002", "coda-5102"].map(
      (name) =>
        readFile(new URL(`script-data/${name}.json`, exportRoot), "utf8").then(
          JSON.parse,
        ),
    ),
  );
  const v131Lines = new Map(
    v131Payloads.flatMap((payload) => payload.lines).map((line) => [line.ref, line.english]),
  );
  assert.equal(v131Lines.get("wa2:ic:1009:208"), "Who at school could’ve seen that coming? I doubt anyone could have… anyone at all, including me two days ago.");
  assert.equal(v131Lines.get("wa2:ic:1011_030:162"), "I wanted to go back two days and point and laugh at myself for saying, “I’ll take this one”… and then actually saying, “And could you engrave her name in it?”");
  assert.equal(v131Lines.get("wa2:cc:2033:76"), "‘Hope you’re holding up. Hamada here.’");
  assert.equal(v131Lines.get("wa2:cc:2033:77"), "Barely.");
  assert.equal(v131Lines.get("wa2:coda:5002:5"), "Even so, Kazusa now had a brand-new driver’s license.\n\n…A week later, after practicing and studying on her own, she’d passed the test on her first try.\n\nNever mind the driving. What would that class rep, always so eager to teach her something, say if he knew she’d scored a ninety on the written test first time out? Even then, that ridiculous little fantasy had given her a certain satisfaction.\n\nKazusa knew.\n\nShe could do anything she set her mind to.\n\nExcept at the piano, where her mother had given up on her.");
  assert.equal(v131Lines.get("wa2:coda:5102:105"), "“Ah, aha…”\n\nSnow began to fall.\n\nHere, where there was no one left but Setsuna.\n\n“Ahaha… haha…”\n\nIn the freezing air.\n\nShe looked up. Falling from the sky, just as it had two years ago today, the white mark of betrayal…\n\n…This time it was real.\n\nThat time, Haruki hadn’t come.\n\nAnd now Haruki had gone.\n\nThat time, he’d betrayed Setsuna.");

  const v132Payloads = await Promise.all(
    [
      "closing-2007",
      "closing-2313",
      "closing-2408",
      "closing-2516",
      "coda-3012",
      "coda-3013",
      "special-5205",
    ].map((name) =>
      readFile(new URL(`script-data/${name}.json`, exportRoot), "utf8").then(
        JSON.parse,
      ),
    ),
  );
  const v132Lines = new Map(
    v132Payloads.flatMap((payload) => payload.lines).map((line) => [line.ref, line.english]),
  );
  assert.equal(v132Lines.get("wa2:cc:2007:8"), "It turns out a demon woman saves the samurai’s life, the two of them fall in love, her own big sister has her put to death as a traitor…");
  assert.equal(v132Lines.get("wa2:cc:2408:188"), "“Don’t be so cold. …Not after all those times we slept together.”");
  assert.equal(
    v132Lines.get("wa2:cc:2516:910"),
    "You moaned with such pleasure when we made love…",
  );
  assert.equal(v132Lines.get("wa2:coda:3012:559"), "All I don’t know is how to get at that weak point. How to win when somebody uses it against me.");
  assert.equal(v132Lines.get("wa2:coda:3013:1096"), "“The first to kiss him. The first to lie in his arms.\n…The first to fall in love with him.”");
  assert.equal(v132Lines.get("wa2:coda:3013:1225"), "‘The first to kiss him. The first to lie in his arms.\n…The first to fall in love with him.’");
  assert.equal(v132Lines.get("wa2:cc:2313:974"), "‘＞I think the roast beef turned out all right.\n＞It’s not dry at all. I may have done a pretty good job, if I do say so myself.’");
  assert.match(v132Lines.get("wa2mas:digital_novel_5205:5205:2"), /＞Sorry, I’m at home/);

  const v133Payloads = await Promise.all(
    [
      "closing-2029",
      "closing-2312",
      "closing-2402",
      "closing-2410",
      "coda-3010",
      "coda-5003",
      "coda-5101",
      "special-5003",
      "special-5102",
    ].map((name) =>
      readFile(new URL(`script-data/${name}.json`, exportRoot), "utf8").then(
        JSON.parse,
      ),
    ),
  );
  const v133Lines = new Map(
    v133Payloads.flatMap((payload) => payload.lines).map((line) => [line.ref, line.english]),
  );
  assert.equal(v133Lines.get("wa2:cc:2402:43"), "“Come on, wake up. Feeding time.”");
  assert.equal(v133Lines.get("wa2:cc:2402:45"), "How many buttons did I have to put through the wrong buttonholes to end up here?");
  assert.equal(v133Lines.get("wa2:cc:2402:52"), "Have I got them wrong now? Or did I have them wrong all along…?");
  assert.equal(v133Lines.get("wa2:coda:5003:109"), "The finished toy sat a little crooked.\n\nYet that very awkwardness tugged at her heartstrings.\n\nIt looked like a faithful little dog that kept wagging its tail and wagging it, never quite managing to get its master to understand how it felt.\n\nSo Kazusa checked how long she had before she had to leave for school and slept with the dog in her arms for the half hour she had left.\n\nIn her arms, it felt strangely warm.");
  assert.equal(v133Lines.get("wa2:cc:2312:293"), "Her sweet breath brushed my face. In her glistening eyes I saw my own face. The face of a beast.");
  assert.equal(
    v133Lines.get("wa2:cc:2029:346"),
    "“I told you, it’s okay. I know. I’m only reaping what I sowed.”",
  );
  assert.equal(v133Lines.get("wa2:coda:5101:57"), "“I know today could cut both ways for you.”\n\n“Io…”\n\nIo was looking straight at her, and Setsuna looked right back.\n\nOr rather, she looked at herself reflected in Io’s eyes.\n\n“But sooner or later you’ve got to go through it, right? Keep running away and you’ll never get over it. You’ll never get back to the way things were, either.”\n\nThere it all was, written so plainly on her own face. Anxiety, desperation, loneliness, fear.\n\n“…What do you say we take a chance?”");
  assert.equal(v133Lines.get("wa2:coda:5003:13"), "…The more she thought about it, the more she could hear the class rep lecturing her for making it all up as she went along. “Come on, how was that ever going to work?”\n\n“God, what an amateur… Would it kill you to worry a little…?”\n\nShe was so worried she muttered things she didn’t mean. Then she got scared that deep down she did mean them. Which gave her one more thing to worry about. And so it went.\n\nOf course, Kazusa didn’t notice.\n\nShe didn’t notice the first stirrings of a tremendous change in herself.\n\nShe didn’t notice that what had her so worried, so irritated, so angry was something she hadn’t given a second thought in years. Someone else’s problem.");
  assert.equal(v133Lines.get("wa2:cc:2410:476"), "For her to lash out at me like that and barely scratch the surface… An actress that good should’ve been able to cut me to the heart.");
  assert.equal(
    v133Lines.get("wa2:cc:2402:868"),
    "“Ahaha, you do look like the type. I couldn’t do the little-girl thing, though. Well, I could probably act my way through it…”",
  );
  assert.equal(v133Lines.get("wa2:coda:3010:111"), "She’d had years to learn that the hard way. And now here she was, pouting and arguing like a kid.");
  assert.equal(v133Lines.get("wa2mas:digital_novel_5000:5003:109"), "The finished toy sat a little crooked.\n\nYet that very awkwardness tugged at her heartstrings.\n\nIt looked like a faithful little dog that kept wagging its tail and wagging it, never quite managing to get its master to understand how it felt.\n\nSo Kazusa checked how long she had before she had to leave for school and slept with the dog in her arms for the half hour she had left.\n\nIn her arms, it felt strangely warm.");
  assert.equal(v133Lines.get("wa2mas:digital_novel_5100:5102:46"), "“Setsuna makes no secret of it. She’s so crazy about Haruki it’s almost embarrassing…”\n\nIn fact, since starting college, Takeya and Io had been seeing a lot more of each other, just the two of them.\n\n“But Haruki… Does he really still love Setsuna?”\n\n“I… I don’t know.”\n\n“Even you don’t know?”\n\nAnd yet, try as they might, they could hardly remember a time they’d talked about themselves.\n\n“He still feels so damn guilty about what happened.”\n\n“Well… considering what he did, he ought to.”\n\n“And he knows that better than anybody.”\n\nThey always started in without so much as a toast. Instead of blossoming, the conversation would wither on the vine over the same old question. When they both agreed there was a limit to how fruitless a discussion could get, they’d call it a night.");

  const v135Payloads = await Promise.all(
    [
      "closing-2411",
      "closing-2412",
      "coda-3001",
      "coda-3901",
      "coda-3901_2",
      "special-4009",
    ].map((name) =>
      readFile(new URL(`script-data/${name}.json`, exportRoot), "utf8").then(
        JSON.parse,
      ),
    ),
  );
  const v135Lines = new Map(
    v135Payloads.flatMap((payload) => payload.lines).map((line) => [line.ref, line.english]),
  );
  const expectedV135 = {
    "wa2:coda:3001:54": "Where once I’d had ‘a mountain of work, all neatly organized,’ I now had ‘a mountain of work in utter chaos.’",
    "wa2:cc:2411:1070": "Even talking about the weather isn’t boring.\nNo. What’s fun is that we can have a boring conversation.",
    "wa2:cc:2411:1071": "It’s been three hours now since I met Setsuna a little after noon. Three hours, and by some miracle the time’s still slipping by just as easily.",
    "wa2:cc:2411:1123": "By now, who could tell whether that red liquid came from Setsuna or from me?",
    "wa2:cc:2412:31": "She hasn’t been doing much with Watos lately.\nInstead, Chiaki seems to be auditioning\nfor every major theater company she can find.",
    "wa2:cc:2412:41": "That’s the trouble with her. She’s talented.\nAnd there goes my whole argument for being practical.",
    "wa2:cc:2412:51": "…with both palms pressed flat against my chest.",
    "wa2:cc:2412:52": "When she calls in our “promise” like that, I can’t even dodge the question.",
    "wa2:cc:2412:56": "Even so, our “promise” is still going strong.",
    "wa2:cc:2412:64": "But look what’s become of our “promise” since “that day.” It’s Chiaki’s secret weapon now.",
    "wa2:cc:2412:65": "Because in this kind of game,\nI never stand a chance against her…",
    "wa2:cc:2412:70": "Besides, those words… All I’ve done is leave them unsaid…",
    "wa2:cc:2412:73": "And just like that, now that she knows I won’t abandon her, my house cat lets me see who she really is.",
    "wa2:coda:3901:27": "So much for all that big talk about stealing me away, about making me sleep with her.",
    "wa2:coda:3901:33": "She’d say outrageous things like that and act on them, too. Her looks, her standing, the way she carried herself… Nothing about her was ordinary.",
    "wa2:coda:3901:37": "When it came right down to it, she’d always chicken out at the last second. There was something about how easily she scared that made me want to smile.",
    "wa2:coda:3901:38": "I knew her so well it made me want to cry.",
    "wa2:coda:3901:48": "Letting go of Kazusa’s hands had freed my right hand, too. Before I knew it, it was resting on her cheek.",
    "wa2:coda:3901:49": "But that was a feint… While she was watching my right hand, my left had somehow found its way to the back of her head and held it there…",
    "wa2:coda:3901:193": "Just as the tip brushed against her opening…",
    "wa2:coda:3901_2:27": "So much for all that big talk about stealing me away, about making me sleep with her.",
    "wa2:coda:3901_2:33": "She’d say outrageous things like that and act on them, too. Her looks, her standing, the way she carried herself… Nothing about her was ordinary.",
    "wa2:coda:3901_2:37": "When it came right down to it, she’d always chicken out at the last second. There was something about how easily she scared that made me want to smile.",
    "wa2:coda:3901_2:38": "I knew her so well it made me want to cry.",
    "wa2:coda:3901_2:48": "Letting go of Kazusa’s hands had freed my right hand, too. Before I knew it, it was resting on her cheek.",
    "wa2:coda:3901_2:49": "But that was a feint… While she was watching my right hand, my left had somehow found its way to the back of her head and held it there…",
    "wa2:coda:3901_2:193": "Just as the tip brushed against her opening…",
    "wa2mas:kazusa_normal_extra:4009:303": "And here I am lying to her. Who’s doing well? Who’s fine…?",
  };
  assert.equal(Object.keys(expectedV135).length, 28);
  for (const [ref, expected] of Object.entries(expectedV135)) {
    assert.equal(v135Lines.get(ref), expected, ref);
  }
});

test("publishes representative v3.0.0 source-adjudicated passages", async () => {
  const payloads = await Promise.all(
    [
      "intro-1002",
      "intro-1006",
      "closing-2031",
      "coda-5001",
      "special-5002",
      "special-5101",
    ].map((name) =>
      readFile(new URL(`script-data/${name}.json`, exportRoot), "utf8").then(
        JSON.parse,
      ),
    ),
  );
  const lines = new Map(
    payloads.flatMap((payload) => payload.lines).map((line) => [line.ref, line.english]),
  );

  assert.equal(lines.get("wa2:ic:1002:232"), "“There they are, hard at work.”");
  assert.equal(
    lines.get("wa2:ic:1006:1355"),
    "“Um, this is Kitahara. Is Setsuna home…?”",
  );
  assert.equal(lines.get("wa2:cc:2031:647"), "“Would you… mind?”");
  assert.equal(lines.get("wa2:cc:2031:651"), "“No.”");
  assert.equal(lines.get("wa2:coda:5001:58"), "“If you don’t want people giving you points, you’d be a lot better off blending in with everybody else.”\n\n“What does that mean?”\n\n—Then again, maybe he was just a little above average.\n\nMaybe seven guys. Eight, tops.\n\n“You know how it goes. ‘Look, the class troublemaker’s feeding a cat!’ People give you extra credit just because it’s such a surprise. Blend in and they’ll judge you like anybody else.”\n\n“I don’t want anyone judging me.”\n\n—Well, there was the proof. She might not be lost in admiration, but here she was, looking at him from this close for this long, and she didn’t mind a bit.\n\nShe could probably go right on looking at him like this…");
  assert.equal(lines.get("wa2mas:digital_novel_5000:5002:4"), "The middle-aged man who took her place made Kazusa do the same thing over and over, no matter how quickly she got it right. And he wouldn’t let her out of the car until her time was up.\n\nIf anything, that was playing by the rules. As a student she had no grounds to complain about that. It was everything else about him that got on her nerves.\n\nThe way he kept finding fault with her driving when as far as she could tell there was nothing wrong with it. His tone every time he took her to task for the way she answered him. Worst of all, the way he kept putting his hands on her shoulders, her waist, her hands…\n\nIt all reminded her of a certain teacher in charge of her year. On her third lesson with him, with ten minutes still on the clock, Kazusa got out of the car.\n\nThere may or may not have been an instructor left writhing in the passenger seat, clutching a certain part of his anatomy. Be that as it may, Kazusa didn’t get her stamp for the lesson, of course. And she never went back.");
  assert.equal(lines.get("wa2mas:digital_novel_5100:5101:12"), "“Lay off her, Io. Look, Setsuna’s trying to be considerate when she says things like that. Sure, to any other girl it sounds like she’s rubbing it in, but she honestly means about half of it. Which is the really awful part.”\n\n“U-um, Takeya? I think you’re picking on me quite a bit yourself, don’t you?”\n\nYou could hardly blame them for teasing her. Setsuna was as popular as ever in college.\n\nRight from the start, a steady stream of students from one club after another had come to recruit her, even barging into the classroom during freshman orientation. Within days even the staff knew her name.\n\nNo sooner had things quieted down, right after Golden Week, than the Miss Houjou University committee started coming by every day to ask her to enter the first round of preliminaries in June. Every day she politely showed them the door.");
});

test("releases the one-time install fragment after navigation", async () => {
  const source = await readFile(
    new URL("../app/InstallAnchorRelease.tsx", import.meta.url),
    "utf8",
  );

  assert.match(source, /window\.location\.hash === "#install"/);
  assert.match(source, /target\.scrollIntoView/);
  assert.match(source, /window\.history\.replaceState/);
  assert.match(source, /window\.location\.pathname/);
  assert.match(source, /window\.location\.search/);
  assert.match(source, /addEventListener\("hashchange"/);
  assert.match(source, /removeEventListener\("hashchange"/);
  assert.match(source, /a\[href="#install"\]/);
  assert.match(source, /event\.preventDefault\(\)/);
  assert.match(source, /document\.addEventListener\("click"/);
  assert.match(source, /document\.removeEventListener\("click"/);
  assert.doesNotMatch(source, /pushState/);
});

test("keeps full-corpus search lazy, shareable, and navigable", async () => {
  const source = await readFile(
    new URL("../app/script/ScriptBrowser.tsx", import.meta.url),
    "utf8",
  );

  assert.match(source, /All sections/);
  assert.match(source, /Filter concordance results by section/);
  assert.doesNotMatch(source, /All chapters|by chapter|this chapter/);

  assert.match(source, /id="reader-controls"/);
  assert.match(
    source,
    /className="back-to-controls" href="#reader-controls"/,
  );

  assert.match(source, /url\.searchParams\.get\("q"\)/);
  assert.match(source, /url\.searchParams\.set\("q", corpusQuery\)/);
  assert.match(source, /url\.searchParams\.get\("section"\)/);
  assert.match(source, /url\.searchParams\.set\("section", corpusRouteId\)/);

  assert.match(
    source,
    /searchScope !== "corpus" \|\|\s+!hasCorpusQuery \|\|\s+concordance/,
  );
  assert.doesNotMatch(
    source,
    /PreparedConcordanceLine|PreparedTodokanaiLine|compactHaystack/,
  );
  assert.match(source, /setTodokanaiConcordance\(null\)/);
  assert.match(source, /Show errors/i);
  assert.doesNotMatch(source, /Off by default/i);
  assert.match(source, /lines available in this script/i);
  assert.match(source, /adjudicated error/);
  assert.match(source, /className="reader-shell shell compact"/);
  assert.doesNotMatch(source, /Compact line spacing|compactMode/);
  assert.match(source, /function JapaneseRubyText/);
  assert.match(source, /<ruby key=/);
  assert.match(source, /<span>\{match\[1\]\}<\/span>/);
  assert.match(source, /<rt>\{match\[2\]\.trim\(\)\}<\/rt>/);
  assert.match(source, /url\.searchParams\.get\("errors"\)/);
  assert.match(
    source,
    /url\.searchParams\.set\("errors", "todokanai"\)/,
  );
  assert.match(source, /event\.key === "Escape"/);
  assert.match(source, /TodokanaiErrorText/);
  assert.doesNotMatch(source, /Browse the work-wide dossiers/);
  assert.doesNotMatch(source, /className="todokanai-audit-link"/);
  assert.match(source, /todokanaiErrorIndex\?\.dossierMemberships\?\.\[ref\]/);
  assert.match(source, /\.\.\/audit\/#dossier-/);
  assert.match(source, /setActiveTodokanaiErrorId\(linkedFindings\[0\]\.id\)/);
  assert.doesNotMatch(source, /function TodokanaiDossiers/);
  assert.doesNotMatch(source, /todokanaiDossiers/);
  assert.doesNotMatch(source, /todokanaiErrorIndex\.dossierFile/);
  assert.match(
    source,
    /!activePayload[\s\S]*?"Loading script…"/,
  );
});

test("keeps all concordance section filters in one desktop row", async () => {
  const css = await readFile(
    new URL("../app/globals.css", import.meta.url),
    "utf8",
  );

  assert.match(css, /\.compact \.script-line \.line-cell/);
  assert.match(css, /\.compact \.line-ref/);

  assert.match(
    css,
    /\.concordance-route-filter\s*\{[^}]*grid-template-columns:\s*repeat\(5,\s*minmax\(0,\s*1fr\)\);/,
  );
  assert.match(
    css,
    /@media \(max-width: 900px\)[\s\S]*?\.concordance-route-filter\s*\{[^}]*grid-template-columns:\s*1fr 1fr;/,
  );
  assert.match(
    css,
    /@media \(max-width: 640px\)[\s\S]*?\.concordance-route-filter\s*\{[^}]*grid-template-columns:\s*1fr;/,
  );
});

test("ships a source-only adjudicated Todokanai TL error layer", async () => {
  const [scriptIndex, errorIndex, errorConcordance, dossiers, sourceCss] =
    await Promise.all([
      readFile(new URL("script-data/index.json", exportRoot), "utf8").then(
        JSON.parse,
      ),
      readFile(new URL("todokanai-errors/index.json", exportRoot), "utf8").then(
        JSON.parse,
      ),
      readFile(
        new URL("todokanai-errors/concordance.json", exportRoot),
        "utf8",
      ).then(JSON.parse),
      readFile(
        new URL("todokanai-errors/dossiers.json", exportRoot),
        "utf8",
      ).then(JSON.parse),
      readFile(new URL("../app/globals.css", import.meta.url), "utf8"),
    ]);

  assert.equal(
    errorIndex.schema,
    "wa2-todokanai-editorial-error-index/1",
  );
  assert.equal(errorIndex.totalLines, scriptIndex.totalLines);
  assert.equal(errorIndex.totalPacketCount, 492);
  assert.ok(errorIndex.completedPacketCount > 0);
  assert.ok(errorIndex.completedPacketCount <= errorIndex.totalPacketCount);
  assert.ok(errorIndex.auditedLineCount > 0);
  assert.ok(errorIndex.auditedLineCount <= errorIndex.totalLines);
  assert.equal(
    errorIndex.reviewComplete,
    errorIndex.completedPacketCount === errorIndex.totalPacketCount,
  );
  assert.equal(errorIndex.totalFindings, 3160);
  assert.equal(errorIndex.uniqueAffectedLineCount, 3160);
  assert.equal(errorIndex.withheldBorderlineCount, 2542);
  assert.equal(errorIndex.recordedCounterexampleCount, 194);
  assert.equal(typeof errorIndex.dossierMemberships, "object");
  assert.equal(typeof errorIndex.dossierLabels, "object");
  assert.equal(
    errorConcordance.schema,
    "wa2-todokanai-editorial-error-concordance/1",
  );
  assert.equal(errorConcordance.totalFindings, errorIndex.totalFindings);
  assert.equal(errorIndex.dossierFile, "dossiers.json");
  assert.equal(dossiers.schema, "wa2-todokanai-editorial-dossiers/1");
  assert.equal(dossiers.totalLines, errorIndex.totalLines);
  assert.equal(dossiers.auditedLineCount, errorIndex.auditedLineCount);
  assert.equal(dossiers.reviewComplete, errorIndex.reviewComplete);
  assert.ok(Array.isArray(dossiers.groups));
  assert.equal(dossiers.totalFindings, errorIndex.totalFindings);
  assert.equal(
    dossiers.uniqueAffectedLineCount,
    errorIndex.uniqueAffectedLineCount,
  );
  assert.equal(
    dossiers.withheldBorderlineCount,
    errorIndex.withheldBorderlineCount,
  );
  assert.equal(
    dossiers.recordedCounterexampleCount,
    errorIndex.recordedCounterexampleCount,
  );
  assert.equal(
    dossiers.groups.reduce(
      (sum, group) => sum + group.dossiers.length,
      0,
    ),
    errorIndex.dossierCount,
  );
  assert.equal(dossiers.dossierCount, errorIndex.dossierCount);
  assert.equal(
    dossiers.dossierEvidenceEntryCount,
    dossiers.groups.reduce(
      (sum, group) =>
        sum +
        group.dossiers.reduce(
          (dossierSum, dossier) => dossierSum + dossier.examples.length,
          0,
        ),
      0,
    ),
  );
  assert.equal(
    dossiers.uniqueDossierEvidenceLineCount,
    new Set(
      dossiers.groups.flatMap((group) =>
        group.dossiers.flatMap((dossier) =>
          dossier.examples.map((example) => example.ref),
        ),
      ),
    ).size,
  );
  assert.equal(
    errorIndex.dossierEvidenceEntryCount,
    dossiers.dossierEvidenceEntryCount,
  );
  assert.equal(
    errorIndex.uniqueDossierEvidenceLineCount,
    dossiers.uniqueDossierEvidenceLineCount,
  );
  assert.equal(errorIndex.dossierCount, 24);
  assert.equal(Object.keys(errorIndex.dossierLabels).length, 24);

  dossiers.groups.forEach((group) => {
    group.dossiers.forEach((dossier) => {
      assert.equal(
        dossier.findingExampleCount,
        dossier.examples.filter((example) => example.kind === "finding").length,
      );
      assert.equal(
        dossier.supportExampleCount,
        dossier.examples.filter((example) => example.kind === "pattern_support")
          .length,
      );
      assert.equal(
        dossier.counterexampleCount,
        dossier.examples.filter((example) => example.kind === "counterexample")
          .length,
      );
      dossier.examples.forEach((example) => {
        const memberships = errorIndex.dossierMemberships[example.ref] ?? [];
        if (example.kind === "finding") {
          assert.ok(memberships.includes(dossier.id));
          assert.ok(example.findingIds.length > 0);
        } else {
          assert.ok(!memberships.includes(dossier.id));
          assert.equal(example.findingIds.length, 0);
        }
      });
    });
  });

  const scriptSummaries = errorIndex.routes.flatMap((route) => route.scripts);
  assert.equal(scriptSummaries.length, 254);
  const payloads = await Promise.all(
    scriptSummaries.map((script) =>
      readFile(
        new URL(`todokanai-errors/${script.file}`, exportRoot),
        "utf8",
      ).then(JSON.parse),
    ),
  );
  const findings = payloads.flatMap((payload) => payload.findings);
  assert.equal(findings.length, errorIndex.totalFindings);
  assert.deepEqual(findings, errorConcordance.findings);
  assert.equal(new Set(findings.map((finding) => finding.id)).size, findings.length);

  const primaryByRef = new Map();
  const comparisonByRef = new Map();
  await Promise.all(
    scriptIndex.routes.flatMap((route) =>
      route.scripts.map(async (script) => {
        const [primary, comparison] = await Promise.all([
          readFile(new URL(`script-data/${script.file}`, exportRoot), "utf8").then(
            JSON.parse,
          ),
          readFile(
            new URL(`todokanai-data/${script.comparisonFile}`, exportRoot),
            "utf8",
          ).then(JSON.parse),
        ]);
        primary.lines.forEach((line) => primaryByRef.set(line.ref, line));
        comparison.lines.forEach((line) => comparisonByRef.set(line.ref, line));
      }),
    ),
  );

  findings.forEach((finding) => {
    const primary = primaryByRef.get(finding.ref);
    const comparison = comparisonByRef.get(finding.ref);
    assert.ok(primary, `missing source for ${finding.ref}`);
    assert.ok(comparison, `missing comparison for ${finding.ref}`);
    assert.equal(finding.japanese, primary.japanese);
    assert.equal(finding.todokanai, comparison.english);
    assert.ok(comparison.english.includes(finding.highlight));
    assert.ok(
      primary.japanese.replace(/\s+/g, "").includes(
        finding.evidenceJa.replace(/\s+/g, ""),
      ),
    );
  });
  assert.ok(findings.some((finding) => finding.ref === "wa2:ic:1001:59"));
  assert.ok(findings.some((finding) => finding.ref === "wa2:ic:1002:336"));
  assert.ok(!findings.some((finding) => finding.ref === "wa2:ic:1001:3"));
  assert.ok(!findings.some((finding) => finding.ref === "wa2:ic:1001:49"));
  assert.doesNotMatch(
    JSON.stringify({ errorIndex, errorConcordance, dossiers, payloads }),
    /MAO English|our translation|v1\.2|\/Users\/|\/private\/tmp\//i,
  );
  assert.match(sourceCss, /\.script-line-error/);
  assert.match(sourceCss, /\.todokanai-error-trigger/);
  assert.match(sourceCss, /\.todokanai-error-preview/);
  assert.match(sourceCss, /\.todokanai-error-note/);
  assert.doesNotMatch(sourceCss, /\.todokanai-audit-link/);
  assert.match(sourceCss, /\.audit-dossiers/);
  assert.match(sourceCss, /\.audit-example-finding/);
  assert.match(sourceCss, /\.audit-example-pattern_support/);
});

test("renders a stable, source-linked work-wide dossier index", async () => {
  const source = await readFile(
    new URL("../app/audit/page.tsx", import.meta.url),
    "utf8",
  );
  const hashOpener = await readFile(
    new URL("../app/audit/AuditHashOpener.tsx", import.meta.url),
    "utf8",
  );

  assert.match(source, /dossiers\.groups\.map/);
  assert.match(source, /className="audit-group"/);
  assert.match(source, /<details[\s\S]*?open>/);
  assert.match(
    source,
    /<details\s+className="audit-dossier"\s+id=\{`dossier-\$\{dossier\.id\}`\}/,
  );
  assert.doesNotMatch(
    source,
    /<details\s+className="audit-dossier"[\s\S]{0,180}\bopen\b/,
  );
  assert.match(source, /id=\{`dossier-\$\{dossier\.id\}`\}/);
  assert.match(source, /example\.kind === "finding"/);
  assert.match(source, /"&errors=todokanai"/);
  assert.match(source, /compare=todokanai\$\{errorQuery\}#/);
  assert.match(source, /example\.japanese/);
  assert.match(source, /example\.todokanai/);
  assert.match(source, /errorIndex\.totalFindings/);
  assert.match(source, /Confirmed findings \/ affected lines/);
  assert.doesNotMatch(source, /errorIndex\.uniqueAffectedLineCount/);
  assert.match(source, /errorIndex\.withheldBorderlineCount/);
  assert.match(source, /errorIndex\.recordedCounterexampleCount/);
  assert.match(source, /errorIndex\.dossierCount/);
  assert.match(source, /example\.kind === "pattern_support"/);
  assert.match(source, /dossier\.supportExampleCount/);
  assert.match(source, /dossier\.diagnostic/);
  assert.match(source, /example\.section/);
  assert.match(source, /dossiers\.dossierEvidenceEntryCount/);
  assert.match(source, /dossiers\.uniqueDossierEvidenceLineCount/);
  assert.match(hashOpener, /targetId\.startsWith\("dossier-"\)/);
  assert.match(hashOpener, /target instanceof HTMLDetailsElement/);
  assert.match(hashOpener, /target\.open = true/);
  assert.match(hashOpener, /ancestor instanceof HTMLDetailsElement/);
  assert.match(hashOpener, /ancestor\.open = true/);
});

test("ships the full clean public script index", async () => {
  const indexPath = new URL("script-data/index.json", exportRoot);
  const index = JSON.parse(await readFile(indexPath, "utf8"));

  assert.equal(index.version, "3.0.0");
  assert.equal(index.totalLines, 77198);
  assert.equal(index.routes.length, 4);
  assert.equal(
    index.routes.reduce((sum, route) => sum + route.scripts.length, 0),
    254,
  );
  assert.equal(
    index.routes.reduce((sum, route) => sum + route.lineCount, 0),
    77198,
  );
  const special = index.routes.find((route) => route.id === "special");
  assert.equal(special.label, "Special Contents");
  assert.equal(special.lineCount, 6002);
  assert.equal(special.scripts.length, 49);

  const firstScript = index.routes[0].scripts[0];
  const payload = JSON.parse(
    await readFile(
      new URL(`script-data/${firstScript.file}`, exportRoot),
      "utf8",
    ),
  );
  assert.equal(payload.lines[0].ref, "wa2:ic:1001:1");
  assert.equal(payload.lines[0].japanese, "「あ…」");
  assert.equal(payload.lines[0].english, "“Ah…”");
  assert.equal(payload.lines[0].speakerEn, "Haruki");
  assert.equal(
    payload.lines[2].japaneseRuby,
    "[R空港^ここ]に着いたときから、\nいつ泣き出すかもしれなかった空は、\nちょっとだけ意地を張り、その涙を冷たい風で凍らせた。",
  );
  assert.doesNotMatch(JSON.stringify(payload), /todokanai|wiki_en|source.*file/i);

  const specialPayloads = await Promise.all(
    special.scripts.map(async (script) =>
      JSON.parse(
        await readFile(
          new URL(`script-data/${script.file}`, exportRoot),
          "utf8",
        ),
      ),
    ),
  );
  const specialPayload = specialPayloads[0];
  assert.equal(specialPayload.lines[0].ref, "wa2mas:kazusa_true:6001:1");
  assert.equal(specialPayload.lines[0].speakerEn, "Miyoko");
  assert.equal(
    specialPayload.lines[0].english,
    '“Yes, they should be coming through the gate any minute now.”',
  );
  const specialLines = specialPayloads.flatMap((payload) => payload.lines);
  assert.equal(specialLines.length, 6002);
  const specialText = specialLines.flatMap((line) => [
    line.ref,
    line.speakerJa,
    line.speakerEn,
    line.japanese,
    line.english,
  ]);
  assert.ok(
    specialText.every((value) => !/\\[kn]|\[W\d+\]/i.test(value)),
    "Special Contents text must not expose literal engine control codes",
  );
  assert.doesNotMatch(
    JSON.stringify(specialPayloads),
    /\/Users\/|\/private\/tmp\/|source_file/i,
  );

  const main = index.routes
    .filter((route) => route.id !== "special")
    .flatMap((route) => route.scripts);
  const mainPayloads = await Promise.all(
    main.map(async (script) =>
      JSON.parse(
        await readFile(
          new URL(`script-data/${script.file}`, exportRoot),
          "utf8",
        ),
      ),
    ),
  );
  const mainText = mainPayloads
    .flatMap((payload) => payload.lines)
    .flatMap((line) => [line.japanese, line.english]);
  assert.ok(
    mainText.every((value) => !/\[(?:[Ww]\d+\]|[FfSs]\d+)/.test(value)),
    "Main-game text must not expose literal engine control codes",
  );

  const allLines = [...mainPayloads, ...specialPayloads].flatMap(
    (payload) => payload.lines,
  );
  const markerLines = allLines.filter((line) => line.japanese.includes("＞"));
  assert.equal(markerLines.length, 11);
  for (const line of allLines) {
    assert.doesNotMatch(line.english.replaceAll("<br>", ""), />/);
    assert.equal(
      line.english.split("＞").length - 1,
      line.japanese.split("＞").length - 1,
      `message marker count differs at ${line.ref}`,
    );
  }
});

test("ships a complete lazy-loaded corpus concordance", async () => {
  const index = JSON.parse(
    await readFile(new URL("script-data/index.json", exportRoot), "utf8"),
  );
  const primaryRaw = await readFile(
    new URL(`script-data/${index.concordance.file}`, exportRoot),
  );
  const comparisonRaw = await readFile(
    new URL(
      `todokanai-data/${index.comparison.concordanceFile}`,
      exportRoot,
    ),
  );
  const primary = JSON.parse(primaryRaw.toString("utf8"));
  const comparison = JSON.parse(comparisonRaw.toString("utf8"));

  assert.equal(index.concordance.schema, "wa2-public-concordance/1");
  assert.equal(index.concordance.totalLines, 77198);
  assert.equal(primary.schema, "wa2-public-concordance/1");
  assert.equal(primary.version, "3.0.0");
  assert.equal(primary.totalLines, 77198);
  assert.deepEqual(primary.fields, [
    "ref",
    "line",
    "speakerJa",
    "speakerEn",
    "japanese",
    "english",
    "japaneseRuby",
    "whispers",
    "audioJapanese",
    "audioAdditions",
  ]);
  assert.equal(comparison.schema, "wa2-todokanai-concordance/1");
  assert.equal(comparison.totalLines, 77198);
  assert.deepEqual(comparison.fields, [
    "ref",
    "english",
    "status",
    "sourceId",
    "whispers",
  ]);
  assert.ok(primaryRaw.byteLength < 17 * 1024 * 1024);
  assert.ok(comparisonRaw.byteLength < 9 * 1024 * 1024);
  assert.ok(gzipSync(primaryRaw).byteLength < 5.5 * 1024 * 1024);
  assert.ok(gzipSync(comparisonRaw).byteLength < 2.5 * 1024 * 1024);

  assert.deepEqual(
    primary.routes.map(({ id, label, lineCount, scripts }) => ({
      id,
      label,
      lineCount,
      scriptCount: scripts.length,
    })),
    index.routes.map(({ id, label, lineCount, scripts }) => ({
      id,
      label,
      lineCount,
      scriptCount: scripts.length,
    })),
  );

  const expectedPrimary = (
    await Promise.all(
      index.routes.flatMap((route) =>
        route.scripts.map(async (script) => {
          const payload = JSON.parse(
            await readFile(
              new URL(`script-data/${script.file}`, exportRoot),
              "utf8",
            ),
          );
          return payload.lines.map((line) => [
            line.ref,
            line.line,
            line.speakerJa,
            line.speakerEn,
            line.japanese,
            line.english,
            line.japaneseRuby ?? "",
            line.whispers ?? [],
            line.audioJapanese ?? "",
            line.audioAdditions ?? [],
          ]);
        }),
      ),
    )
  ).flat();
  const primaryRows = primary.routes.flatMap((route) =>
    route.scripts.flatMap((script) => script.lines),
  );
  const comparisonRows = comparison.routes.flatMap((route) =>
    route.scripts.flatMap((script) => script.lines),
  );

  assert.equal(primaryRows.length, 77198);
  assert.equal(comparisonRows.length, 77198);
  assert.deepEqual(primaryRows, expectedPrimary);
  assert.equal(new Set(primaryRows.map((row) => row[0])).size, 77198);
  assert.deepEqual(
    comparisonRows.map((row) => row[0]),
    primaryRows.map((row) => row[0]),
  );
  assert.equal(
    comparisonRows.filter(
      (row) => row[2] === "mapped_high" && row[1] !== "",
    ).length,
    76557,
  );

  const spiderThreadRefs = primaryRows
    .filter((row) => row[4].includes("蜘蛛の糸"))
    .map((row) => row[0]);
  assert.deepEqual(spiderThreadRefs, [
    "wa2:ic:1004:256",
    "wa2:cc:2303:130",
    "wa2:coda:3016:188",
  ]);

  const meddlingRows = primaryRows.filter(
    (row) => row[0].startsWith("wa2:") && row[4].includes("お節介"),
  );
  const meddlingRouteCounts = meddlingRows.reduce(
    (counts, row) => {
      const route = row[0].split(":")[1];
      counts[route] += 1;
      return counts;
    },
    { ic: 0, cc: 0, coda: 0 },
  );
  assert.equal(meddlingRows.length, 82);
  assert.equal(
    new Set(
      meddlingRows.map((row) => row[0].split(":").slice(1, 3).join(":")),
    ).size,
    47,
  );
  assert.deepEqual(meddlingRouteCounts, { ic: 9, cc: 52, coda: 21 });
  assert.equal(
    primaryRows.filter(
      (row) => row[0].startsWith("wa2mas:") && row[4].includes("お節介"),
    ).length,
    21,
  );
  assert.ok(
    primaryRows.some(
      (row) => row[0] === "wa2:ic:1001:1" && row[3] === "Haruki",
    ),
  );

  const primaryObstinanceRefs = primaryRows
    .filter((row) =>
      [row[0], row[2], row[3], row[4], row[5]].some((value) =>
        value.toLocaleLowerCase().includes("obstinance"),
      ),
    )
    .map((row) => row[0]);
  const comparisonObstinanceRefs = comparisonRows
    .filter((row) => row[1].toLocaleLowerCase().includes("obstinance"))
    .map((row) => row[0]);
  assert.deepEqual(primaryObstinanceRefs, []);
  assert.deepEqual(comparisonObstinanceRefs, [
    "wa2:ic:1001:3",
    "wa2:ic:1013:252",
    "wa2:coda:3909:84",
    "wa2mas:digital_novel_5000:5003:76",
  ]);
});

test("ships the optional aligned Todokanai TL comparison separately", async () => {
  const index = JSON.parse(
    await readFile(new URL("script-data/index.json", exportRoot), "utf8"),
  );
  const comparisonIndex = JSON.parse(
    await readFile(new URL("todokanai-data/index.json", exportRoot), "utf8"),
  );

  assert.equal(index.comparison.label, "Todokanai TL");
  assert.equal(index.comparison.totalLines, 77198);
  assert.equal(index.comparison.availableEnglishLines, 76557);
  assert.equal(
    index.comparison.sourceArchiveSha256,
    "671408427341185c1331731e4cdc0e3d793b9754beb8e4c1e77e89d3db21ddf3",
  );
  assert.equal(comparisonIndex.totalLines, 77198);
  assert.equal(comparisonIndex.availableEnglishLines, 76557);
  assert.equal(comparisonIndex.scriptCount, 254);
  assert.deepEqual(comparisonIndex.statusCounts, {
    mapped_high: 76557,
    unmapped: 18,
    supplement_external: 609,
    source_only: 14,
  });
  assert.deepEqual(comparisonIndex.sources, [
    {
      id: "todokanai_main",
      label: "Todokanai TL",
      sourceUrl: "https://github.com/TodokanaiTL/WA2EnglishPatch",
      archiveSha256:
        "671408427341185c1331731e4cdc0e3d793b9754beb8e4c1e77e89d3db21ddf3",
      note: "Main-game English distributed by Todokanai TL.",
    },
    {
      id: "todokanai_special_runtime",
      label: "Todokanai TL",
      sourceUrl:
        "https://drive.google.com/file/d/1AS1v0hceMsYYKEz8l1yTKhu8f3dKAhbu/view?usp=sharing",
      archiveSha256:
        "9b01dbb986801dc444b614ed18bbcac245a933b5e9231d1ead55a1cbd2db1ead",
      note: "Special Contents scenario English embedded in Todokanai TL's v1.0 archive.",
    },
    {
      id: "wa2analysis_todokanai_edited",
      label: "WA2Analysis / Todokanai TL",
      sourceUrl:
        "https://drive.google.com/file/d/1AS1v0hceMsYYKEz8l1yTKhu8f3dKAhbu/view?usp=sharing",
      archiveSha256:
        "9b01dbb986801dc444b614ed18bbcac245a933b5e9231d1ead55a1cbd2db1ead",
      note: "WA2Analysis translation with editing and translation quality control by Todokanai TL.",
    },
    {
      id: "wa2analysis",
      label: "WA2Analysis",
      sourceUrl: "https://wa2analysis.com/",
      archiveSha256:
        "9b01dbb986801dc444b614ed18bbcac245a933b5e9231d1ead55a1cbd2db1ead",
      note: "Unchanged WA2Analysis prose bundled with Todokanai TL's Special Contents release.",
    },
  ]);
  assert.deepEqual(index.comparison.sources, comparisonIndex.sources);

  const scriptPairs = index.routes.flatMap((route) =>
    route.scripts.map(async (script) => {
      const [primaryText, comparisonText] = await Promise.all([
        readFile(
          new URL(`script-data/${script.file}`, exportRoot),
          "utf8",
        ),
        readFile(
          new URL(
            `todokanai-data/${script.comparisonFile}`,
            exportRoot,
          ),
          "utf8",
        ),
      ]);
      assert.doesNotMatch(
        comparisonText,
        /\/Users\/|\/private\/tmp\/|source_file|manifest_path/i,
      );
      return {
        script,
        primary: JSON.parse(primaryText),
        comparison: JSON.parse(comparisonText),
      };
    }),
  );
  const payloads = await Promise.all(scriptPairs);
  const statusCounts = {
    mapped_high: 0,
    unmapped: 0,
    supplement_external: 0,
    source_only: 0,
  };
  const sourceOnlyRefs = [];
  const fixtures = new Map();
  const specialFixtureRefs = new Set([
    "wa2mas:kazusa_true:6001:1",
    "wa2mas:kazusa_normal_extra:4009:1253",
    "wa2mas:digital_novel_5000:5000:1",
    "wa2mas:digital_novel_5000:5001:22",
    "wa2mas:digital_novel_5000:5001:23",
    "wa2mas:digital_novel_5000:5002:34",
    "wa2mas:digital_novel_5000:5002:35",
    "wa2mas:digital_novel_5000:5002:36",
    "wa2mas:digital_novel_5000:5004:1",
    "wa2mas:digital_novel_5000:5004:2",
    "wa2mas:digital_novel_5000:5004:3",
    "wa2mas:digital_novel_5100:5104:14",
    "wa2mas:digital_novel_5200:5200:1",
    "wa2mas:short_story_7300:7300:60",
    "wa2mas:digital_novel_5200:5204:17",
    "wa2mas:digital_novel_5205:5205:2",
    "wa2mas:short_story_7300:7300:10",
    "wa2mas:short_story_7300:7300:11",
  ]);
  const specialFixtures = new Map();
  const specialSourceCounts = {
    todokanai_special_runtime: 0,
    wa2analysis_todokanai_edited: 0,
    wa2analysis: 0,
  };
  const specialStatusCounts = {
    mapped_high: 0,
    source_only: 0,
    unmapped: 0,
  };
  let lineCount = 0;

  for (const { script, primary, comparison } of payloads) {
    assert.equal(comparison.route, primary.route);
    assert.equal(comparison.scriptId, primary.scriptId);
    assert.equal(comparison.lineCount, primary.lineCount);
    assert.equal(comparison.lines.length, primary.lines.length);
    assert.equal(
      comparison.availableCount,
      comparison.lines.filter((line) => line.status === "mapped_high").length,
    );
    assert.equal(script.comparisonAvailableCount, comparison.availableCount);

    comparison.lines.forEach((line, lineIndex) => {
      assert.equal(line.ref, primary.lines[lineIndex].ref);
      assert.ok(line.status in statusCounts);
      statusCounts[line.status] += 1;
      lineCount += 1;
      if (line.ref.startsWith("wa2mas:")) {
        assert.deepEqual(Object.keys(line).sort(), [
          "english",
          "ref",
          "sourceId",
          "status",
          ...(line.whispers ? ["whispers"] : []),
        ]);
        assert.ok(line.status in specialStatusCounts);
        specialStatusCounts[line.status] += 1;
        assert.ok(line.sourceId in specialSourceCounts);
        specialSourceCounts[line.sourceId] += 1;
        if (specialFixtureRefs.has(line.ref)) {
          specialFixtures.set(line.ref, {
            englishSha256: sha256(line.english),
            sourceId: line.sourceId,
            status: line.status,
          });
        }
      } else {
        assert.deepEqual(Object.keys(line).sort(), [
          "english",
          "ref",
          "status",
          ...(line.whispers ? ["whispers"] : []),
        ]);
      }

      assert.doesNotMatch(primary.lines[lineIndex].japanese, /\\[nk]/);
      assert.doesNotMatch(primary.lines[lineIndex].english, /\\[nk]/);
      if (
        line.sourceId === "wa2analysis" ||
        line.sourceId === "wa2analysis_todokanai_edited"
      ) {
        assert.doesNotMatch(line.english, /<|\\[A-Za-z]|\[W\d+\]/);
        assert.ok(
          line.english
            .split(/\n+/)
            .every((paragraph) => !paragraph.includes(">") || paragraph.startsWith(">")),
        );
      } else {
        assert.doesNotMatch(line.english, /[<>]|\\[A-Za-z]|\[W\d+\]|~/);
      }
      assert.doesNotMatch(line.english, /(^|[^\n])\n([^\n]|$)/);
      if (line.status === "mapped_high") {
        assert.notEqual(line.english, "");
      } else {
        assert.equal(line.english, "");
      }
      if (
        line.status === "source_only" &&
        !line.ref.startsWith("wa2mas:")
      ) {
        sourceOnlyRefs.push(line.ref);
      }
      if (
        line.ref === "wa2:cc:2404:137" ||
        line.ref === "wa2:coda:3209:376" ||
        line.ref === "wa2:coda:3001:2" ||
        line.ref === "wa2:ic:1002:54" ||
        line.ref === "wa2:ic:1002:119" ||
        line.ref === "wa2:cc:2001:203" ||
        line.ref === "wa2:cc:2010:130" ||
        line.ref === "wa2:cc:2403:336" ||
        line.ref === "wa2:ic:1013:318"
      ) {
        fixtures.set(line.ref, line.english);
      }
    });
  }

  assert.equal(lineCount, 77198);
  assert.deepEqual(statusCounts, {
    mapped_high: 76557,
    unmapped: 18,
    supplement_external: 609,
    source_only: 14,
  });
  assert.deepEqual(specialSourceCounts, {
    todokanai_special_runtime: 4787,
    wa2analysis_todokanai_edited: 623,
    wa2analysis: 592,
  });
  assert.deepEqual(specialStatusCounts, {
    mapped_high: 6001,
    source_only: 0,
    unmapped: 1,
  });
  assert.equal(specialFixtures.size, specialFixtureRefs.size);
  assert.deepEqual(Object.fromEntries(specialFixtures), {
    "wa2mas:kazusa_true:6001:1": {
      englishSha256:
        "40c9dc712daca04380c4188b9d4bb7760fb304e128bde77581ddc85952187ecc",
      sourceId: "todokanai_special_runtime",
      status: "mapped_high",
    },
    "wa2mas:kazusa_normal_extra:4009:1253": {
      englishSha256:
        "88efff55580f588ea481e8da23fe9c68d05a91e79e35dbf8aba56d6535f5a0b5",
      sourceId: "todokanai_special_runtime",
      status: "mapped_high",
    },
    "wa2mas:digital_novel_5000:5000:1": {
      englishSha256:
        "1e02736c32dfc801a31c155f42364c5ba04bea9df34219ba7fb822f4b4290f9f",
      sourceId: "wa2analysis_todokanai_edited",
      status: "mapped_high",
    },
    "wa2mas:digital_novel_5000:5001:22": {
      englishSha256:
        "f6473ebbbea120ad91340ae860310d7136b0cc4eb4cce252e66c080e9e221c72",
      sourceId: "wa2analysis_todokanai_edited",
      status: "mapped_high",
    },
    "wa2mas:digital_novel_5000:5001:23": {
      englishSha256:
        "eb3fa27a91da49ca3d4923f65d270c97f614d4d5f0a7fcbbb017584e38f8a491",
      sourceId: "wa2analysis_todokanai_edited",
      status: "mapped_high",
    },
    "wa2mas:digital_novel_5000:5002:34": {
      englishSha256:
        "ea2fd110ffc00d6815a4031940d16c44e78feb944b31584e5ebc51aa36e76c9c",
      sourceId: "wa2analysis_todokanai_edited",
      status: "mapped_high",
    },
    "wa2mas:digital_novel_5000:5002:35": {
      englishSha256:
        "e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855",
      sourceId: "wa2analysis_todokanai_edited",
      status: "unmapped",
    },
    "wa2mas:digital_novel_5000:5002:36": {
      englishSha256:
        "0654156d1f48421e435e6a463becbe7d3dc6c4f6a52b9917657d736cab9b0b61",
      sourceId: "wa2analysis_todokanai_edited",
      status: "mapped_high",
    },
    "wa2mas:digital_novel_5000:5004:1": {
      englishSha256:
        "3cb4c89d40a68d630f6cd7a1e81bae34ee5162e7c2c61b00469a6d87ae984c65",
      sourceId: "wa2analysis_todokanai_edited",
      status: "mapped_high",
    },
    "wa2mas:digital_novel_5000:5004:2": {
      englishSha256:
        "e12af235dbcb73c0ce26d4ddee0400608b16a2fa869bf0c2fd17cef1ad83a6b5",
      sourceId: "wa2analysis_todokanai_edited",
      status: "mapped_high",
    },
    "wa2mas:digital_novel_5000:5004:3": {
      englishSha256:
        "8b69051d131a61343f2b020175d10b20b57b829c71463cfb7b90cfa3beefbe7b",
      sourceId: "wa2analysis_todokanai_edited",
      status: "mapped_high",
    },
    "wa2mas:digital_novel_5100:5104:14": {
      englishSha256:
        "f10449e2f348f9c6a73f518aa870852f58c5b05b1387a5c61cf9f80309ccf8bd",
      sourceId: "wa2analysis_todokanai_edited",
      status: "mapped_high",
    },
    "wa2mas:digital_novel_5200:5200:1": {
      englishSha256:
        "f6309503436140065b93fbf4cbf2e41413b1c00b67d4a94a71c0085c1a76b983",
      sourceId: "wa2analysis",
      status: "mapped_high",
    },
    "wa2mas:digital_novel_5200:5204:17": {
      englishSha256:
        "300beddfa04b58d8497fcdfd8049bdae782d2d34e46f9f9fb542c2eab60e0d0d",
      sourceId: "wa2analysis",
      status: "mapped_high",
    },
    "wa2mas:digital_novel_5205:5205:2": {
      englishSha256:
        "b5b84316783404cf9269b6d803598b19b0b5895a68a0e2bdd0b913a34c60dcad",
      sourceId: "wa2analysis",
      status: "mapped_high",
    },
    "wa2mas:short_story_7300:7300:10": {
      englishSha256:
        "d6e1d77dcda2afc5b9604c1be421f1b03d111608704f332ca527783a2ffa52ae",
      sourceId: "wa2analysis",
      status: "mapped_high",
    },
    "wa2mas:short_story_7300:7300:11": {
      englishSha256:
        "3b909282c9e1eeb54e39879970934fd2ee29ad8bb60c86d6ed2d7e4be37dfea5",
      sourceId: "wa2analysis",
      status: "mapped_high",
    },
    "wa2mas:short_story_7300:7300:60": {
      englishSha256:
        "878777ae9410f12621e26bf1a5505758c56394371d340ca5cb80bf8a3e60bc16",
      sourceId: "wa2analysis",
      status: "mapped_high",
    },
  });
  assert.deepEqual(sourceOnlyRefs.sort(), [
    "wa2:coda:5000:1",
    "wa2:coda:5000:10",
    "wa2:coda:5000:11",
    "wa2:coda:5000:12",
    "wa2:coda:5000:2",
    "wa2:coda:5000:3",
    "wa2:coda:5000:4",
    "wa2:coda:5000:5",
    "wa2:coda:5000:6",
    "wa2:coda:5000:7",
    "wa2:coda:5000:8",
    "wa2:coda:5000:9",
    "wa2:coda:5100:1",
    "wa2:coda:5100:2",
  ]);
  assert.equal(
    fixtures.get("wa2:cc:2404:137"),
    '"Stop joking. You\'re being too strong."',
  );
  assert.equal(
    fixtures.get("wa2:coda:3209:376"),
    '"Why didn\'t you say that sooner!?"\n\n"Why didn\'t you say that sooner!?"',
  );
  assert.equal(
    fixtures.get("wa2:coda:3001:2"),
    "Another day begins with my habitual hot morning shower, which, as always, washes my sleepiness away and gives my body its sensation and warmth back.",
  );
  assert.equal(
    fixtures.get("wa2:ic:1002:54"),
    "Simply put, it looked like she wanted to promote herself by going on stage during this year's festival…",
  );
  assert.equal(
    fixtures.get("wa2:ic:1002:119"),
    "Among other things, there are some cunningly placed signboards within the university, and in a sense, the enthusiasm surrounding the Miss Houjou High contest is greater than anything on the university campus. For us, anyway.",
  );
  assert.equal(
    fixtures.get("wa2:cc:2001:203"),
    "At any rate, by showing up three to four times a week,\n\nI gain the reward of earning enough money to pay my rent with some to spare and a workload that's more than enough to kill someone.",
  );
  assert.equal(
    fixtures.get("wa2:cc:2010:130"),
    '"He\'s always removed, looking at others from a distance as if he were a complete stranger, absolutely terrified of getting close… A cold-blooded animal…"',
  );
  assert.equal(
    fixtures.get("wa2:cc:2403:336"),
    '"Who says you have to wait obediently until the person turns around to look at you again? Is there any guarantee that it will even happen in the first place?"',
  );
  assert.equal(
    fixtures.get("wa2:ic:1013:318"),
    '"Its title is… Todokanai Koi."',
  );

  const firstComparison = payloads[0].comparison;
  assert.equal(firstComparison.lines[0].english, '"Ah…"');
  assert.equal(
    firstComparison.lines[1].english,
    "At last, it started falling.",
  );
  assert.equal(
    firstComparison.lines[2].english,
    "The sky had been on the brink of breaking down ever since we arrived at the airport, but in a moment's obstinance, it allowed the cold wind to freeze its tears into ice.",
  );
});

test("reader edition labels follow the shared two-column and comparison contract", async () => {
  const [reader, readerStyles] = await Promise.all([
    readFile(new URL("../app/script/ScriptBrowser.tsx", import.meta.url), "utf8"),
    readFile(new URL("../app/globals.css", import.meta.url), "utf8"),
  ]);

  assert.match(reader, /comparisonVisible \? \([\s\S]*?Japanese[\s\S]*?\) : null/);
  assert.match(reader, /comparisonVisible \? \([\s\S]*?MAO English[\s\S]*?\) : null/);
  assert.match(reader, /<span className="edition-label">Todokanai TL<\/span>/);
  assert.doesNotMatch(reader, /comparisonLabel\(/);
  assert.doesNotMatch(reader, /Japanese source|MAO English v\d/i);
  assert.match(readerStyles, /\.edition-label \{[\s\S]*?margin-left: auto;/);
});

test("includes GitHub Pages metadata assets", async () => {
  await Promise.all([
    stat(new URL(".nojekyll", exportRoot)),
    stat(new URL("favicon.png", exportRoot)),
    stat(new URL("wa2-strasbourg.png", exportRoot)),
    stat(new URL("wa2-strasbourg.webp", exportRoot)),
    stat(new URL("wa2-strasbourg-960.webp", exportRoot)),
  ]);
  const [robots, sitemap] = await Promise.all([
    readFile(new URL("robots.txt", exportRoot), "utf8"),
    readFile(new URL("sitemap.xml", exportRoot), "utf8"),
  ]);
  assert.match(robots, /Allow: \//);
  assert.match(
    robots,
    /Sitemap: https:\/\/mao-tls\.github\.io\/white-album-2\/sitemap\.xml/,
  );
  assert.match(
    sitemap,
    /https:\/\/mao-tls\.github\.io\/white-album-2\/script\//,
  );
});

test("retains the complete Todokanai TL license notice", async () => {
  const notice = await readFile(
    new URL("../THIRD_PARTY_NOTICES.md", import.meta.url),
    "utf8",
  );
  assert.match(notice, /Copyright \(c\) 2017-2022, Todokanai TL/);
  assert.match(notice, /Redistributions of source code must retain/);
  assert.match(notice, /Redistributions in binary form must reproduce/);
  assert.match(notice, /Neither the name of the copyright holder/);
  assert.match(notice, /THIS SOFTWARE IS PROVIDED.*"AS IS"/s);
});

test("whisper spans preserve partial dialogue and audio source evidence", () => {
  const mao = JSON.parse(readFileSync(new URL('../public/script-data/coda-3003.json', import.meta.url), 'utf8'));
  const todo = JSON.parse(readFileSync(new URL('../public/todokanai-data/coda-3003.json', import.meta.url), 'utf8'));
  for (const ref of ['wa2:coda:3003:616', 'wa2:coda:3003:618']) {
    const m = mao.lines.find(l => l.ref === ref), t = todo.lines.find(l => l.ref === ref);
    assert.equal(m.whispers.length, 1);
    assert.equal(t.whispers.length, 1);
    assert.ok(m.whispers[0][0] > 0);
    assert.ok(m.audioJapanese.length > m.japanese.length);
    assert.ok(!m.english.includes('[F16'));
    assert.ok(!t.english.includes('<F16'));
  }
  const m = mao.lines.find(l => l.ref === 'wa2:coda:3003:616');
  assert.ok(m.audioAdditions[0][0] > 0);
  assert.equal(m.audioJapanese.slice(...m.audioAdditions[0]), 'お前の…あたしのしたことを許すなんて。');
  assert.equal(m.english.slice(...m.whispers[0]).trim(), 'To forgive what you… what I did…”');
});

test("Japanese source endings stay outside audio-added spans", () => {
  for (const [script, ref, ending] of [
    ['3201', 'wa2:coda:3201:209', 'だな。'],
    ['3203', 'wa2:coda:3203:67', 'のか。'],
  ]) {
    const data = JSON.parse(readFileSync(new URL(`../public/script-data/coda-${script}.json`, import.meta.url), 'utf8'));
    const line = data.lines.find(l => l.ref === ref);
    assert.equal(line.audioJapanese.slice(line.audioAdditions[0][1]), ending);
  }
});

test('audited whispers keep the spoken sense and word boundaries', () => {
  for (const [script, n, fragment] of [
    ['closing-2027', 164, 'I don’t want to sit here'],
    ['closing-2317', 137, 'isn’t it? …If'],
    ['coda-3012', 164, 'be… I knew'],
    ['coda-3012', 165, 'this, it’ll'],
    ['coda-3209', 60, 'worse than amateur'],
  ]) {
    const {lines} = JSON.parse(readFileSync(new URL(`../public/script-data/${script}.json`, import.meta.url)));
    const line = lines.find(l => l.line === n);
    assert.ok(line.english.includes(fragment));
    assert.equal(line.whispers.map(span => line.english.slice(...span)).join(''), line.english);
  }
});

test('Setsuna drops her voice only for the two questions during the introduction', () => {
  const {lines} = JSON.parse(readFileSync(new URL('../public/script-data/closing-2031.json', import.meta.url)));
  for (const [n, text] of [[347, 'What are we calling you?'], [348, 'Are you sure you’re okay with that, Haruki?']]) {
    const line = lines.find(l => l.ref === 'wa2:cc:2031:' + n);
    assert.equal(line.whispers.length, 1);
    assert.equal(line.english.slice(...line.whispers[0]), text);
    assert.ok(!line.audioJapanese);
  }
});
