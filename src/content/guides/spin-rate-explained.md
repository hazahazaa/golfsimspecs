---
title: "Spin Rate Explained: How Launch Monitors Read It (2026)"
h1: "Spin Rate Explained: Why It Matters Indoors and How Radar and Camera Launch Monitors Get It"
description: "Indoors the ball flies only about 10 ft, so spin rate drives the carry your sim shows. How radar and cameras read it, and when you need dots or RPT/RCT balls."
hub: launch-monitors
kind: guide
image:
  id: "1597369237991-5c95d1b6e0c8"
  alt: "Close-up of a white golf ball sitting in green grass"
published: 2026-11-29
updated: 2026-11-29
takeaways:
  - "Indoors your ball hits the screen about <strong>10 ft</strong> out, so the simulator never sees it land. <strong>Spin rate</strong> is one of the few inputs that decides the carry, height and roll it draws."
  - "<strong>Camera units</strong> read spin by imaging the ball's dimples or markings at launch. Trackman says its iO tracking camera runs at <strong>1,800 fps</strong>."
  - "<strong>Radar units</strong> need help indoors: FlightScope asks for <strong>metallic dots or Titleist RCT balls</strong>, and Rapsodo needs an <strong>RPT ball</strong> before the MLM2PRO shows spin at all."
  - "Ball choice alone can move spin by <strong>500–1,000 rpm</strong>, according to SkyTrak. Hit the ball you play, or at least the same ball every session."
faqs:
  - q: "What is spin rate on a launch monitor?"
    a: "Spin rate is how fast the ball rotates right after it leaves the face, shown in revolutions per minute (rpm). Most of it is backspin, which creates lift. Together with spin axis, ball speed and launch angle, it decides how high the ball climbs, how steeply it lands and how far it rolls. Indoors, the simulator uses it to model the whole flight."
  - q: "Why is spin harder to measure indoors?"
    a: "A radar unit reads the ball while it flies, and indoors it gets only the few feet before the screen. Trackman says its radar needs at least 3 to 4 m (about 10 to 13 ft) of flight indoors. Shorter flight leaves less signal to read spin from, which is why FlightScope asks for metallic dots or Titleist RCT balls on the Mevo+ indoors."
  - q: "Do camera launch monitors measure spin directly?"
    a: "Camera units photograph the ball in the first moments after impact and track how points on its surface move from frame to frame. Trackman describes this for its iO, using dimples seen across many pixels. Foresight, Bushnell and SkyTrak list total spin or backspin and sidespin among their ball data. Some still ask you to face a logo toward the lens."
  - q: "Do I need RCT or RPT golf balls?"
    a: "Only for some units. The Rapsodo MLM2PRO shows no spin unless you hit a Titleist or Callaway RPT ball, and spin also needs a paid membership. FlightScope's Mevo+ and Mevo Gen2 need RCT balls or aluminum dots for accurate indoor spin. Camera units such as the Uneekor EYE MINI work with ordinary white balls."
  - q: "What do metallic dots do on a golf ball?"
    a: "A small aluminum sticker gives a radar unit a strong, repeating reflection as the ball turns, which makes rotation easier to detect over a short flight. FlightScope tells Mevo+ owners to face the sticker forward, directly away from the unit, and says the stickers are for indoor use only. Titleist's RCT balls build a reflective layer in instead."
sources:
  - title: "FlightScope Mevo+ product page (indoor spin needs metallic dots or Titleist RCT balls)"
    url: "https://flightscope.com/products/mevo-plus"
  - title: "FlightScope Mevo+ User Manual (reflective sticker placement, indoor only)"
    url: "https://cdn.shopify.com/s/files/1/0762/9727/3632/files/Mevo-Plus-User-Manual.pdf"
  - title: "FlightScope Mevo Gen2 product page (aluminum stickers or RCT balls in limited flight)"
    url: "https://flightscope.com/products/mevo-gen2"
  - title: "Rapsodo FAQ (RPT ball required to show spin on MLM2PRO)"
    url: "https://www.rapsodo.com/faq"
  - title: "Rapsodo MLM2PRO User Manual (ball types, measured spin with RPT and Premium)"
    url: "https://cdn.shopify.com/s/files/1/0751/3040/5102/files/Rapsodo_MLM2PRO_User_Manual.pdf"
  - title: "Titleist: Pro V1 Radar Capture Technology (RCT) announcement, 2021"
    url: "https://mediacenter.titleist.com/en-GB/203551-titleist-introduces-innovative-pro-v1-radar-capture-technology/"
  - title: "Garmin blog: Approach R10 integration with Titleist golf balls (2022)"
    url: "https://www.garmin.com/en-AU/blog/?p=2674"
  - title: "Trackman blog: Radar and cameras for indoor golf accuracy"
    url: "https://www.trackman.com/blog/radar-and-cameras-for-superior-indoor-golf-accuracy"
  - title: "Trackman support: Indoor vs outdoor simulator setup"
    url: "https://support.trackmangolf.com/hc/en-us/articles/37848130975387-Simulator-Understanding-the-Difference-Between-Indoor-and-Outdoor-Setup"
  - title: "Leach et al. (2017), validity of radar and stereoscopic optical launch monitors, Measurement 112 (Loughborough repository)"
    url: "https://repository.lboro.ac.uk/articles/How_valid_and_accurate_are_measurements_of_golf_impact_parameters_obtained_using_commercially_available_radar_and_stereoscopic_optical_launch_monitors_/9562799/files/17195102.pdf"
  - title: "SkyTrak blog: Understanding golf ball data (2026)"
    url: "https://www.skytrakgolf.com/blogs/articles/understanding-golf-ball-data-what-every-metric-actually-means-for-your-game"
  - title: "SkyTrak ST MAX User Guide (face a ball marking toward the lens)"
    url: "https://resources.skytrakgolf.com/hubfs/ST%20MAX%20USER%20GUIDE.pdf?hsLang=en"
  - title: "Uneekor help center: Does the launch monitor work with unmarked golf balls?"
    url: "https://uneekor.com/en-hr/help-center/general-product-information/does-the-launch-monitor-work-with-unmarked-golf-balls"
  - title: "GOLF.com: Launch Monitor 101, Doppler or camera? (2025)"
    url: "https://golf.com/gear/launch-monitors-doppler-vs-camera-systems-explained/"
related:
  - launch-monitor-measured-vs-calculated-data
  - radar-vs-photometric-launch-monitor
  - launch-monitor-accuracy-explained
---

:::lead
Spin rate is the number that quietly decides whether your simulator shows a 7-iron landing soft on the green or bounding over it. Indoors the ball hits the screen about 10 ft from you, so the software never sees it land. It builds the flight from a handful of launch numbers, and spin is the one most launch monitors find hardest to read.
:::

::::picks
:::pick[Go camera if you want spin from any ball…]{tone="tracer" badge="For indoor-only bays"}
- Reads spin at launch, **1–2 ft beside the ball**
- Uneekor says only its **QED** needs marked balls; the EYE line reads plain white balls
- No dots to stick on, no special sleeve to buy
:::

:::pick[Go radar if you'll add dots or special balls…]{tone="turf" badge="For home plus range"}
- Mevo+ and Mevo Gen2: **metallic dots or Titleist RCT** balls for indoor spin
- MLM2PRO: **RPT ball + membership** before spin shows
- Outdoors with full flight, the radar sees far more of the ball
:::
::::

:::stats
- **~10 ft** ball flight before the screen in a typical bay
- **1,800 fps** Trackman iO tracking camera
- **3–4 m** minimum indoor flight Trackman's radar needs
- **500–1,000 rpm** spin swing from ball type alone (SkyTrak)
:::

## What is spin rate, and why does it matter so much indoors?

Spin rate is the ball's rotation right after impact, in revolutions per minute (rpm). Indoors it matters more than outdoors because the simulator has **no landing to check against**: carry, apex, descent and roll are all modeled from ball speed, launch angle, direction, spin and spin axis.

Backspin creates lift. Too little and the ball falls out of the sky early. Too much and it balloons and stops short. Titleist, explaining why it built radar-friendly balls, lists peak height, descent angle, carry, roll out and total distance as the numbers spin affects.

Outdoors, a radar can watch the real ball fly and land, so a spin error gets caught by what it sees. Indoors there is nothing to catch it. A spin read that is off by a few hundred rpm goes straight into the carry figure on your screen. Our guide to [measured vs calculated launch monitor data](/launch-monitors/launch-monitor-measured-vs-calculated-data/) walks through which other numbers get modeled the same way. Our [indoor vs outdoor launch monitor guide](/launch-monitors/launch-monitor-indoor-vs-outdoor/) covers how much ball flight each type needs inside.

## How do camera launch monitors measure spin?

Camera (photometric) units take rapid images of the ball in the first inches after impact and track how surface points move between frames. Trackman describes this for its iO: high-resolution images catch the ball's dimples across many pixels, and a **1,800 fps** camera follows how each point turns.

That method needs no flight at all, which is why camera units suit short rooms: our [launch monitor space chart](/launch-monitors/launch-monitor-space-chart/) shows most of them sit 12 to 24 in beside the ball. It does need the cameras to see texture. Uneekor says its EYE line works with any standard white ball because the cameras read dimples, while its QED model needs marked balls. SkyTrak's ST MAX guide asks for a clean white ball and suggests turning a marking, such as the logo, toward the lens for better spin. Garmin's R50 manual gives the same tip for matte balls.

Lighting is the other condition. GOLF.com notes camera systems shrug off weather but depend on good light, and Garmin warns that low sun facing the R50 can cause misreads.

## How do radar launch monitors get spin?

A Doppler radar reads the ball as it flies, by the shift in the signal bouncing back. Spin shows up as a small, repeating change in that reflection as the ball turns, and the radar needs enough flight to pick it out. Trackman says its radar needs at least **3 to 4 m (about 10 to 13 ft)** of flight indoors. To see whether your room allows that plus the unit's setback behind the ball, use our [golf simulator room size calculator](/golf-simulators/golf-simulator-room-size-calculator/).

When the signal is weak, a unit may fill the gap. A 2017 Loughborough study notes that Trackman supplies a calculated spin value when it is not confident in its reading, and that a metallic dot on the ball improves spin tracking. That's the whole logic behind dots and RCT balls: give the radar a stronger, repeating reflection over a short flight.

| Launch monitor | How it reads ball data | What it needs for good indoor spin |
|---|---|---|
| FlightScope Mevo+ | Radar with image processing | Metallic dots or Titleist RCT balls; 13 ft of ball flight recommended |
| FlightScope Mevo Gen2 | Radar with image processing | Aluminum stickers or RCT balls in limited-flight setups |
| Rapsodo MLM2PRO | Radar + 2 cameras | Titleist or Callaway RPT ball, plus a paid membership, or no spin shown |
| Garmin Approach R10 | Radar | No ball rule in the manual; Garmin says RCT balls improve spin reads |
| Trackman 4 | Dual radar | RCT balls designed with Trackman; dots improve tracking (Loughborough) |
| Uneekor EYE MINI / EYE XO2 | Cameras | Any white ball (Uneekor) |
| SkyTrak ST MAX | Camera + radar | Clean white ball, marking toward the lens |
| Garmin Approach R50 | 3 cameras | Logo or markings facing the unit, especially matte balls |

::photo{id="1632244112951-95b29c92eee1" alt="Golfer hitting a ball with an iron"}

## What are RCT and RPT balls, and do they really help?

They are ordinary-looking premium balls built to be read more easily. **RCT** (Radar Capture Technology) is Titleist's: a Pro V1 or Pro V1x with an embedded reflective layer, developed with Trackman. Titleist says testing showed **99 percent** signal capture and that the balls need no stickers or pre-shot orientation. Titleist also says they play the same as the regular Pro V1 and conform to the rules.

Garmin worked with Titleist on R10 support and says RCT balls can give **up to 30 times** more accurate spin readings and up to 50 percent better carry accuracy. Those are the maker's figures, not independent tests.

**RPT** (Rapsodo Precision Technology) is Rapsodo's version, sold as Callaway and Titleist balls with a pattern the MLM2PRO's camera reads. Rapsodo says an RPT ball is required to show spin on the MLM2PRO, and that spin within 1 percent of high-priced launch monitors is possible with it. Spin also needs a paid membership, which our [launch monitor subscription costs](/launch-monitors/launch-monitor-subscription-costs/) guide prices out.

:::tip[Use one ball model for every session]
SkyTrak says ball type alone can shift spin by 500 to 1,000 rpm. If your numbers jump week to week, check the ball before you blame your swing. Pick one model, ideally the one you play, and keep it.
:::

## Should you use metallic dots or special balls?

Use them when your unit's maker asks for them, and only indoors. Dots are cheap and come in the Mevo+ box. RCT or RPT balls cost the same as any premium ball, but you need enough of them to keep a session moving.

::::proscons
:::pros[What we like about dots]
- Included in the Mevo+ box; more sold as accessories
- Turn a range ball into a readable indoor ball
- No change to how the ball plays
:::

:::cons[Watch out for]
- You must orient each ball: sticker facing forward, away from the unit
- FlightScope says they are for indoor use only
- They wear and fall off, so you reapply
:::
::::

::::proscons
:::pros[What we like about RCT and RPT balls]
- No stickers and no lining up the ball (Titleist, for RCT)
- Same construction as the tour ball they copy
- Needed for spin on the MLM2PRO, so no guesswork there
:::

:::cons[Watch out for]
- Premium-ball price for every ball you hit into the screen
- Brand-tied: RPT for Rapsodo, RCT for radar units
- Rapsodo spin also needs a paid plan on top
:::
::::

:::warn[Don't judge a radar unit's spin on range balls indoors]
A radar unit reading a worn range ball over 10 ft of flight is working at its limit. If you're testing whether a unit suits your bay, use the ball or dots its maker specifies, or the spin numbers will tell you more about the ball than the monitor.
:::

## What should you check before you buy?

Read the ball and spin conditions before the metric count. A spec sheet that lists spin rate may only show it with a certain ball, a certain plan or a certain setup. Our [radar vs photometric guide](/launch-monitors/radar-vs-photometric-launch-monitor/) covers the room-size side of the same choice.

:::checklist[Before you buy]{tone="tracer"}
- Does the maker list spin as measured, and under what conditions?
- Marked balls, metallic dots, RCT or RPT balls required indoors?
- Is spin locked behind a membership?
- Minimum ball flight to the screen for spin (Mevo+: 13 ft recommended)
- Lighting rules for camera units (direct sun, flicker)
- Your own ball: will the unit read the model you play?
:::

## The verdict

If you want reliable spin from whatever ball is in the bucket, a **camera unit** is the cleaner path indoors: it reads spin at launch and models like Uneekor's EYE line need no marked balls. If you want one unit for the range and home, a **radar unit** works, but plan on dots or RCT balls for the Mevo+ and RPT balls plus a membership for the MLM2PRO. Either way, keep one ball model and judge spin by consistency, not one perfect shot. For how much a few hundred rpm matters to the number on screen, see [launch monitor accuracy explained](/launch-monitors/launch-monitor-accuracy-explained/). To see which units we'd shortlist with spin in mind, read our [best launch monitor for a home simulator](/launch-monitors/best-launch-monitor-for-home-simulator/).

:::next[Your next step]
See which launch monitors read spin from plain balls, and which need dots, stickers or special balls.

- [Launch monitor ball requirements](/launch-monitors/launch-monitor-ball-requirements/)
- [All launch monitor guides](/launch-monitors/)
:::
