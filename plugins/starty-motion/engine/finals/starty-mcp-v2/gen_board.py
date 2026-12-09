# Builds board.html: the v2 storyboard key frames (1920x1080 each), reusing v1's real components and CSS.
import re, os, html as H
HERE = os.path.dirname(os.path.abspath(__file__))
v1 = open(os.path.join(HERE, '../../films/starty-mcp/scene.html') if os.path.exists(os.path.join(HERE, '../../films/starty-mcp/scene.html')) else os.path.join(HERE, '../starty-mcp/scene.html')).read()
css = v1[v1.index('<style>') + 7:v1.index('</style>')]
apps = v1[v1.index('<div id="codex"'):v1.index('<div id="cw"')]
apps = apps.replace('class="aw', 'class="aw stat')
PANEL = v1[v1.index('<div id="panel"'):v1.index('<div id="brks"')]
PANEL = PANEL[PANEL.index('>')+1:PANEL.rindex('</div>')]

MK = '../../assets/brand/starty-mark.svg'
WM = '../../kits/starty/brand/logo/starty-wordmark.svg'
L = '../../kits/starty/ai-brands/'
ICONS = [L + 'claude/svg/claude.svg', L + 'codex/svg/codex-color.svg', L + 'hermes-agent/svg/hermesagent.svg', L + 'openclaw/svg/openclaw-color.svg']
NAMES = ['Claude', 'Codex', 'Hermes', 'OpenClaw']
PILL = '<span class="mention"><i class="mk"></i>Starty</span>'
PILLD = '<span class="mention dk"><i class="mk"></i>Starty</span>'
PROMPT = 'Build me an agentic video editor, like CapCut, using '
CUR = '<svg class="cur" viewBox="0 0 24 24" style="{}"><path d="M4 2l16 11-7 1.5 4 7.5-3 1.5-4-7.5L4 21z" fill="#0f0f0f" stroke="#c9f04f" stroke-width="1.2"/></svg>'

def mark(h, col='#fff'): return f'<i class="mmk" style="width:{h}px;height:{h}px;background:{col}"></i>'
def word(h, col='#fff'): return f'<i class="mwm" style="height:{h}px;width:{h*3.177:.0f}px;background:{col}"></i>'
def tile(i, s=150):
    inner = f'<i class="mask" style="--m:url({ICONS[0]});width:{s*.62:.0f}px;height:{s*.62:.0f}px;color:#fff"></i>' if i == 0 else f'<img src="{ICONS[i]}" style="width:{s*.62:.0f}px;height:{s*.62:.0f}px">'
    bg = '#d97757' if i == 0 else '#fff'
    return f'<div class="vt" style="width:{s}px;height:{s}px;background:{bg}">{inner}</div>'
def tool(n, state='done'):
    st = '<span class="chk"><svg viewBox="0 0 24 24" width="12" height="12"><path d="M20 6 9 17l-5-5" stroke="#0f0f0f" stroke-width="3" fill="none"/></svg></span>' if state == 'done' else '<span class="spin"></span>'
    return f'<div class="tool"><span class="sm"><img src="{MK}"></span><span class="nm">starty · {n}</span><span class="st">{st}</span></div>'
def claude_win(w, h, body, extra=''):
    return f'''<div id="cw" class="stat" style="width:{w}px;height:{h}px;position:absolute;{extra}">
  <div class="tb"><span class="tl"><i></i><i></i><i></i></span><span class="mask spark" style="--m:url({ICONS[0]});width:14px;height:14px;display:inline-block"></span>Claude</div>
  <div style="padding:26px 40px;display:flex;flex-direction:column;gap:12px">{body}</div></div>'''
def ub(t): return f'<div style="overflow:hidden"><div class="ub">{t}</div></div>'
def asay(t): return f'<div class="as"><span class="mask spark" style="--m:url({ICONS[0]})"></span><span>{t}</span></div>'
def bubble(t): return f'<div class="qb">{t}</div>'

F = []  # (html, time, title, notes)

F.append((f'''<div class="f dark"><div class="hzd" style="height:34%"></div>
<div class="ctr"><div class="disp" style="font-size:250px;color:#fff">{''.join(f'<span style="filter:blur({max(0,(i-5))*3}px);opacity:{1 if i<6 else .9-(i-6)*.15}">{c}</span>' for i,c in enumerate('Introducing'))}</div></div></div>''',
'0.0–1.6', 'Hook: "Introducing"', 'Black canvas, dark-key horizon. Huge white type blurs in letter by letter, left to right (storyboard s1). Hard cut on the last letter.'))

F.append((f'''<div class="f dark"><div class="hzd" style="height:46%"></div>
<div class="ctr" style="flex-direction:column;gap:56px"><div style="display:flex;align-items:center;gap:34px">{mark(150)}{word(150)}<span class="tag">MCP SERVER</span></div>
<div style="display:flex;align-items:center;gap:22px;color:#9a9a9a;font-size:34px;letter-spacing:-.02em">for {''.join(tile(i,72) for i in range(4))}</div></div></div>''',
'1.6–3.6', 'Lockup: Starty + MCP SERVER tag', 'Mark builds up step by step, the wordmark wipes in, then a mono lime-outlined "MCP SERVER" tag clicks on (MCP launch convention). The four agent tiles pop in a row under "for".'))

F.append((f'''<div class="f dark"><div class="hzd" style="height:22%"></div>
<div class="lbl">BUILD ANYTHING</div>
<div class="ctr"><div class="disp" style="font-size:170px;color:#fff;white-space:nowrap">Build an agentic vid<span class="gt">eo edi</span><span class="bcar"></span></div></div></div>''',
'3.6–5.6', 'Type the prompt at headline size', 'The prompt types at 170 px; the newest letters glow lime, fading to olive, then white (storyboard s8). Lime caret.'))

opts = ['a calorie tracker that scans meals', 'a study buddy', 'an interior designer', 'an agentic video editor', 'a meal planner', 'a fitness coach']
F.append((f'''<div class="f dark"><div class="hzd" style="height:30%"></div>
<div class="ctr" style="flex-direction:column;gap:6px;align-items:flex-start;left:300px;right:auto;width:1500px">
<div class="disp" style="font-size:150px;color:#fff">Build</div>
<div class="slot">{''.join(f'<div class="{"on" if o.startswith("an agentic") else ""}">{o}</div>' for o in opts)}</div>
<div class="disp" style="font-size:150px;color:#c9f04f">anything.</div></div></div>''',
'5.6–8.0', 'Slot machine: Build ___ anything', '"Build" stays fixed while ideas roll through a vertical slot (calorie tracker, study buddy, interior designer…). It locks on "an agentic video editor", then "anything." lands in lime.'))

F.append((f'''<div class="f dark"><div class="hzd" style="height:40%"></div>
<div class="ctr"><div class="sc starty" style="zoom:2.1;width:620px"><div class="txt" style="height:48px">Build me an agentic video editor, like CapCut<span class="caret"></span></div>
<div class="bar"><div class="btn plus"><svg class="l" viewBox="0 0 24 24"><path d="M5 12h14"/><path d="M12 5v14"/></svg></div><div style="display:flex;gap:6px;align-items:center"><div class="btn mic"><svg class="l" style="width:17px;height:17px" viewBox="0 0 24 24"><path d="M12 19v3"/><path d="M19 10v2a7 7 0 0 1-14 0v-2"/><rect x="9" y="2" width="6" height="13" rx="3"/></svg></div><div class="btn send"><svg class="l" viewBox="0 0 24 24" style="stroke-width:2"><path d="m5 12 7-7 7 7"/><path d="M12 19V5"/></svg></div></div></div></div></div></div>''',
'8.0–8.8', 'Pull back into the real Starty composer', 'The headline text shrinks into the real starty-web composer (home-prompt, 20 px radius), floating on the dark horizon (storyboard s9).'))

F.append((f'''<div class="f" style="background:linear-gradient(#f6f6f4 0%,#f3f3ef 18%,#dce9a6 38%,#c3dd48 52%,#93a83a 68%,#4f5b25 82%,#16160f 100%)">
<div style="position:absolute;left:-40px;top:-40px;width:1583px;height:908px;border-bottom-right-radius:390px;background:linear-gradient(#eef2dc 0%,#e6eec4 30%,#d6e690 48%,#c2dc45 60%,#a3b83e 74%,#869836 86%,#849635 100%)"></div>
<div style="position:absolute;left:-40px;top:-40px;width:1506px;height:829px;border-bottom-right-radius:325px;background:#fdfdfd"></div>
<div style="position:absolute;left:365px;top:223px;width:432px;height:432px;border-radius:50%;background:#fdfdfd;border:12px solid #ebebeb;box-sizing:border-box;display:grid;place-items:center"><svg viewBox="0 0 24 24" style="width:226px;height:226px;fill:none;stroke:#111;stroke-width:1.9;stroke-linecap:round"><path d="M12 19v3"/><path d="M19 10v2a7 7 0 0 1-14 0v-2"/><rect x="9" y="2" width="6" height="13" rx="3"/></svg></div>
<div style="position:absolute;left:854px;top:223px;width:432px;height:432px;border-radius:50%;background:#1e1e1e;border:12px solid #e3e3e3;box-sizing:border-box;display:grid;place-items:center"><svg viewBox="0 0 24 24" style="width:190px;height:190px;fill:none;stroke:#b5d334;stroke-width:1.9;stroke-linecap:round;stroke-linejoin:round"><path d="m5 12 7-7 7 7"/><path d="M12 19V5"/></svg></div>
<svg viewBox="0 0 12 19" style="position:absolute;left:1133px;top:491px;width:202px;height:320px;overflow:visible"><path d="M0 0V16L4 12.2L6.6 18.6L9.3 17.4L6.7 11.2H12Z" fill="#000" stroke="#fff" stroke-width=".85" stroke-linejoin="miter"/></svg>
</div>''',
'8.8–9.5', 'Macro click on Send', 'Extreme close-up of the composer corner (exactly your reference): white card with a big rounded corner, a band lime at the top and olive below, and the background fading to near-black. Outlined mic; Send is a dark circle with a lime arrow. The cursor presses, Send squashes 6%, and the lime band floods the frame into the next beat.'))

F.append((f'''<div class="f" style="background:linear-gradient(#c9f04f 55%,#a9cc2c 80%,#3f4a12)">
<div class="ctr" style="flex-direction:column;gap:70px"><div class="disp" style="font-size:160px;color:#0f0f0f">Build anything inside</div>
<div style="display:flex;gap:40px">{''.join(tile(i,190) for i in range(4))}</div></div></div>''',
'9.5–10.8', 'Full-bleed lime: "Build anything inside"', 'The frame is all lime: ink headline, then the four agent tiles slam in one by one with a spring and a soft shadow. The only full-lime beat in the film.'))

tabs = ''.join(f'<span class="stab{" on" if i==0 else ""}">{tile(i,30).replace("vt","vt sm")}{n}</span>' for i, n in enumerate(NAMES))
F.append((f'''<div class="f dark"><div class="hzd" style="height:30%"></div>
<div class="setup"><div style="display:flex;align-items:center;gap:14px;font-size:30px;font-weight:500">{mark(34,"#0f0f0f")}Connect Starty to your agent</div>
<div style="color:#73726c;font-size:19px;margin-top:6px">One key, every agent. Pick yours:</div>
<div class="stabs">{tabs}</div>
<div class="step"><b>1</b><div>Run this once<div class="code">$ npx starty-mcp --key YOUR_KEY</div></div></div>
<div class="step"><b>2</b><div>Restart Claude. Starty shows up in its tools.</div></div>
<div class="step"><b>3</b><div>Ask for anything, using {PILL}</div></div></div>
{CUR.format("position:absolute;left:880px;top:356px;width:46px;height:46px")}</div>''',
'10.8–12.4', 'Setup card: one key, every agent', 'From the MCP launch references: a Starty setup card with agent tabs. The cursor flips Claude → Codex → Hermes → OpenClaw and the steps stay the same. Shows *how* you connect.'))

# 2x2 grid of all four agents
claude_small = claude_win(1280, 800, ub(PROMPT + PILL) + asay("I'll build it with Starty.") + tool('create_app') + tool('add_ai_video') + tool('add_ai_images', 'run'))
F.append((f'''<div class="f dark"><div class="hzd" style="height:26%"></div>
<div class="g4"><div class="cell" style="left:70px;top:40px">{claude_small}</div>
<div class="cell" style="left:990px;top:40px" data-app="codex"></div>
<div class="cell" style="left:70px;top:560px" data-app="hermes"></div>
<div class="cell" style="left:990px;top:560px" data-app="oclaw"></div></div>
<div class="brk4" style="left:58px;top:28px"></div></div>''',
'12.4–14.4', 'All four agents at once', 'A 2×2 grid of the real desktop apps (Claude, Codex, Hermes, OpenClaw). The same prompt with the @Starty mention runs in all four at once, and tool calls tick in sync. Lime brackets then lock on Claude and the camera pushes in.'))

F.append((f'''<div class="f" style="background:#faf9f5">
<div style="position:absolute;left:0;right:0;top:170px;text-align:center;font-family:'Anthropic Serif';font-size:92px;color:#141413;filter:blur(6px);opacity:.5"><span class="mask spark" style="--m:url({ICONS[0]});width:80px;height:80px;display:inline-block;vertical-align:-8px;margin-right:20px"></span>Good evening</div>
<div class="cc" style="position:absolute;left:210px;top:420px;width:750px;transform:scale(2);transform-origin:0 0;font-family:'Anthropic Sans'"><div class="txt">{PROMPT + PILL}</div>
<div class="bar"><div class="ib"><svg class="l" viewBox="0 0 24 24"><path d="M5 12h14"/><path d="M12 5v14"/></svg></div><div class="ib"><svg class="l" viewBox="0 0 24 24"><path d="M4 7h10M18 7h2M4 17h4M12 17h8"/><circle cx="16" cy="7" r="2"/><circle cx="10" cy="17" r="2"/></svg></div><span class="model">Opus 5.5 ⌄</span><div class="send"><svg class="l" viewBox="0 0 24 24" style="stroke-width:2.2"><path d="m5 12 7-7 7 7"/><path d="M12 19V5"/></svg></div></div></div>
{CUR.format("position:absolute;left:1690px;top:660px;width:80px;height:80px")}</div>''',
'14.4–16.0', 'Macro on Claude\'s composer', 'Pushed in on Claude\'s real composer at 2×, with the greeting blurred behind. The @Starty pill is crisp; the cursor clicks the orange send.'))

rows = [('Created the app', 'create_app', 'done'), ('Added AI video', 'add_ai_video', 'done'), ('Added AI images', 'add_ai_images', 'done'), ('Added AI captions', 'add_ai_captions', 'done'), ('Adding billing', 'add_billing', 'run'), ('Deploy', 'deploy', 'todo')]
def row(a, b, s):
    ic = '<span class="bchk">✓</span>' if s == 'done' else ('<span class="bspin"></span>' if s == 'run' else '<span class="bemp"></span>')
    return f'<div class="brow {s}">{ic}<span>{a}</span><span class="mono" style="margin-left:auto;font-size:22px;color:#9a9a9a">{b}</span></div>'
F.append((f'''<div class="f light"><div class="hzl" style="height:24%"></div>
<div style="position:absolute;left:360px;top:120px;width:1200px">
<div style="display:flex;align-items:center;gap:16px;font-size:34px">{mark(40,"#0f0f0f")}<b style="font-weight:600;letter-spacing:-.02em">Starty</b><span class="bspin" style="width:26px;height:26px"></span><span style="color:#9a9a9a">Building · 34s</span><span class="inc"><span class="mask spark" style="--m:url({ICONS[0]});width:18px;height:18px;display:inline-block"></span>in Claude</span></div>
<div style="display:flex;justify-content:space-between;font-size:44px;margin-top:46px;letter-spacing:-.02em"><b style="font-weight:500">Building AgentCut</b><span style="color:#9a9a9a">4 of 6</span></div>
<div class="pbar"><i style="width:66%"></i></div>
{''.join(row(*r) for r in rows)}</div></div>''',
'16.0–20.0', 'The build as the hero', 'Claude\'s tool calls shown as Starty\'s own build view (storyboard 17): a "Building · 34s" row, a lime progress bar and large checklist rows ticking about 0.65 s apart. Each row has its human label plus the MCP tool name.'))

F.append((f'''<div class="f light"><div class="hzl" style="height:34%"></div>
<div style="position:absolute;left:150px;top:330px"><div class="disp" style="font-size:130px;color:#0f0f0f">AgentCut<br>is <span class="gtl">live.</span></div>
<div class="mono" style="font-size:28px;margin-top:40px;color:#3d3d3a"><span style="display:inline-block;width:14px;height:14px;border-radius:50%;background:#7ac70c;margin-right:12px"></span>agentcut.starty.app</div></div>
<div style="position:absolute;left:820px;top:150px;perspective:1800px"><div id="panel" style="width:1654px;height:1080px;zoom:.665;transform:rotateY(-16deg) rotateX(4deg);transform-origin:0 50%;border-radius:24px;overflow:hidden;box-shadow:0 50px 100px rgba(0,0,0,.22);position:relative">{PANEL}</div></div></div>''',
'20.0–23.5', 'AgentCut is live', 'The built app rises out of the horizon on a 3D tilt and settles. The headline lands on the left with "live." in lime-to-olive gradient text, plus a mono URL with a green live dot.'))

def stat(q, t, n, lab, chip, extra=''):
    return f'''<div class="f light"><div class="hzl" style="height:26%"></div>
<div class="chipv">{chip}</div>
<div style="position:absolute;left:0;right:0;top:120px;display:flex;flex-direction:column;align-items:center;gap:18px">{bubble(q)}<div style="transform:scale(1.4);transform-origin:50% 0;margin-top:10px">{tool(t)}</div></div>
<div style="position:absolute;left:0;right:0;top:400px;text-align:center"><div class="disp num" style="font-size:300px;color:#0f0f0f">{n}</div><div style="font-size:50px;color:#73726c;letter-spacing:-.02em;margin-top:10px">{lab}</div>{extra}</div></div>'''
F.append((stat('How many users do I have?', 'get_users', '3,412', 'users', 'User management'),
'23.5–26.5', 'Answer as a giant number: users', 'The question appears as a Claude bubble and get_users ticks. The answer counts up to 3,412 at 300 px. A "User management" chip tags the beat.'))
F.append((stat('How many of them are paying users?', 'get_subscriptions', '486', 'of 3,412 are paying', 'Payments', '<div class="ratio"><i style="width:14.2%"></i></div>'),
'26.5–29.5', 'Answer: paying users', 'Same frame grammar: get_subscriptions, then the number counts to 486 and a lime ratio bar fills to 14%. Chip "Payments".'))
F.append((stat('Roll out emails to all free users and give them a 50% discount on our AI features.', 'send_campaign', '2,926', 'emails sent · 50% off AI features', 'Email marketing',
 '<div class="mail"><div style="color:#9a9a9a;font-size:18px">From hello@agentcut.starty.app</div><b>50% off AI features, just for you</b><div style="color:#73726c;font-size:18px">Your free plan now gets half-price AI video, images and captions.</div></div>'),
'29.5–33.5', 'Answer: the campaign', 'send_campaign runs, the counter climbs to 2,926 and email cards fan out behind the number. Chip "Email marketing". The three chips then stack into a bento recap.'))

F.append((f'''<div class="f dark"><div class="hzd" style="height:58%"></div>
<div class="ctr" style="flex-direction:column;gap:48px"><div style="display:flex;align-items:center;gap:30px">{mark(130)}{word(130)}<span class="tag">MCP SERVER</span></div>
<div style="display:flex;align-items:center;gap:22px;color:#fff;font-size:60px;letter-spacing:-.045em">for {''.join(tile(i,90) for i in range(4))}</div>
<div id="term" class="mono" style="font-size:40px"><span style="color:var(--lime)">$</span><span>npx starty-mcp --key YOUR_KEY</span><span class="blk"></span></div></div></div>''',
'33.5–38.0', 'End: lockup + install command', 'Cut back to black. The lockup rebuilds as the opening did, so the film ends where it started. Agent tiles line up after "for", and the install command types in a terminal block with a lime caret. Hold 1.5 s.'))

extra_css = '''
body{margin:0;background:#222}
.f{position:relative;width:1920px;height:1080px;overflow:hidden;font-family:"Google Sans Flex";margin-bottom:20px}
.dark{background:#0b0b0b}.light{background:#fff}
.hzd{position:absolute;left:-10%;right:-10%;bottom:0;background:radial-gradient(70% 100% at 50% 100%,#c9f04f 0%,#7d9a1e 22%,#3f4a12 45%,rgba(11,11,11,0) 78%)}
.hzl{position:absolute;left:-10%;right:-10%;bottom:0;background:radial-gradient(70% 100% at 50% 100%,#3f4a12 0%,#7d9a1e 16%,#c9f04f 34%,#e6f7a8 50%,#f6fde4 64%,rgba(255,255,255,0) 80%)}
.ctr{position:absolute;inset:0;display:flex;align-items:center;justify-content:center}
.disp{font-weight:400;letter-spacing:-.045em;line-height:1}
.mmk{display:inline-block;-webkit-mask:url(../../assets/brand/starty-mark.svg) center/contain no-repeat}
.mwm{display:inline-block;-webkit-mask:url(../../kits/starty/brand/logo/starty-wordmark.svg) center/contain no-repeat}
.tag{font-family:"Plex Mono";font-size:56px;color:#c9f04f;border:3px solid #c9f04f;padding:6px 22px;border-radius:10px;letter-spacing:.02em}
.vt{border-radius:24%;display:grid;place-items:center;box-shadow:0 10px 30px rgba(0,0,0,.25)}
.vt.sm{border-radius:8px;box-shadow:none}
.lbl{position:absolute;left:120px;top:100px;font-family:"Plex Mono";font-size:26px;color:#c9f04f;letter-spacing:.12em}
.gt{background:linear-gradient(90deg,#fff,#c9f04f 40%,#7d9a1e);-webkit-background-clip:text;color:transparent}
.gtl{background:linear-gradient(90deg,#9cc31a,#3f4a12);-webkit-background-clip:text;color:transparent}
.bcar{display:inline-block;width:8px;height:150px;background:#c9f04f;vertical-align:-20px;margin-left:8px}
.slot{font-size:64px;letter-spacing:-.03em;line-height:1.25;color:rgba(255,255,255,.18);margin:20px 0 26px 8px;-webkit-mask:linear-gradient(transparent,#000 25%,#000 75%,transparent);height:480px}
.slot .on{color:#fff}
.cur{filter:drop-shadow(0 4px 10px rgba(0,0,0,.35))}
.setup{position:absolute;left:460px;top:150px;width:1000px;background:#fff;border-radius:28px;padding:44px 52px;box-shadow:0 40px 100px rgba(0,0,0,.5);color:#0f0f0f}
.stabs{display:flex;gap:10px;margin:28px 0 30px}
.stab{display:flex;align-items:center;gap:10px;padding:10px 18px 10px 10px;border-radius:14px;border:1px solid #ededed;font-size:20px}
.stab.on{background:#0f0f0f;color:#fff;border-color:#0f0f0f}
.step{display:flex;gap:20px;font-size:22px;padding:16px 0;border-top:1px solid #f0f0f0;align-items:flex-start}
.step b{width:34px;height:34px;border-radius:50%;background:#c9f04f;display:grid;place-items:center;font-size:17px;flex:none}
.code{font-family:"Plex Mono";background:#0f0f0f;color:#fff;border-radius:10px;padding:12px 18px;margin-top:12px;font-size:20px}
.cell{position:absolute;width:860px;height:500px;overflow:hidden;border-radius:14px}
.cell>*{transform:scale(.672);transform-origin:0 0}
.aw.stat,#cw.stat{position:absolute;left:0;top:0}
.brk4{position:absolute;width:884px;height:524px;border:3px solid #c9f04f;border-radius:18px;box-shadow:0 0 40px rgba(201,240,79,.35)}
.spin{width:14px;height:14px;border-radius:50%;border:2px solid #d6d4cc;border-top-color:#73726c;display:inline-block}
.inc{margin-left:auto;display:flex;align-items:center;gap:8px;font-size:20px;border:1px solid #ededed;border-radius:30px;padding:6px 14px;color:#3d3d3a}
.pbar{height:12px;background:#f0f0f0;border-radius:6px;margin:22px 0 30px}.pbar i{display:block;height:100%;background:#9cd320;border-radius:6px}
.brow{display:flex;align-items:center;gap:22px;font-size:40px;letter-spacing:-.02em;padding:15px 0}
.brow.todo{color:#bdbdbd}
.bchk{width:44px;height:44px;border-radius:50%;background:#9cd320;color:#fff;display:grid;place-items:center;font-size:26px}
.bspin{width:40px;height:40px;border-radius:50%;border:4px solid #e3e3e3;border-top-color:#0f0f0f;display:inline-block;box-sizing:border-box}
.bemp{width:40px;height:40px;border-radius:50%;border:3px solid #e3e3e3}
.qb{background:#f0eee6;border-radius:16px;padding:14px 24px;font-family:"Anthropic Sans";font-size:28px;max-width:1100px;text-align:center}
.num{font-feature-settings:"tnum"}
.chipv{position:absolute;left:80px;top:70px;border:2px solid #0f0f0f;border-radius:10px;padding:8px 16px;font-size:24px;box-shadow:4px 4px 0 #c9f04f}
.ratio{width:700px;height:16px;border-radius:8px;background:#f0f0f0;margin:30px auto 0}.ratio i{display:block;height:100%;background:#9cd320;border-radius:8px}
.mail{position:absolute;right:70px;top:-40px;width:420px;background:#fff;border:1px solid #ededed;border-radius:16px;padding:20px 24px;box-shadow:0 20px 50px rgba(0,0,0,.12);text-align:left;font-size:22px;display:flex;flex-direction:column;gap:8px;transform:rotate(4deg)}
.blk{display:inline-block;width:22px;height:44px;background:#c9f04f}
'''

frames = []
for i, (h, t, title, notes) in enumerate(F):
    frames.append(f'<section data-i="{i+1}" data-t="{t}" data-title="{H.escape(title)}" data-notes="{H.escape(notes)}">{h}</section>')
html = f'''<!doctype html><html><head><meta charset="utf-8"><style>{css}{extra_css}</style></head><body>
<template id="apps">{apps}</template>
{''.join(frames)}
<script>
const tpl = document.getElementById('apps').content;
document.querySelectorAll('[data-app]').forEach(c => c.appendChild(tpl.getElementById(c.dataset.app).cloneNode(true)));
</script></body></html>'''
open(os.path.join(HERE, 'board.html'), 'w').write(html)
print(len(F), 'frames')
