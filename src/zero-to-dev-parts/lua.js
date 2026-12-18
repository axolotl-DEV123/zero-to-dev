/* ---------------- LUA (MINECRAFT / COMPUTERCRAFT) ---------------- */
{id:'lu',name:'Lua for Minecraft',run:null,how:'Minecraft programs are written in Lua with the <strong>CC: Tweaked</strong> (ComputerCraft) mod; docs at <a href="https://tweaked.cc" target="_blank" rel="noopener">tweaked.cc</a>. Place a Computer or Turtle, right-click it, type <code>edit hello</code>, write the code, save, then type <code>hello</code> to run it. The first six lessons are plain Lua and also run with <code>lua file.lua</code>. Lessons about <code>turtle</code>, <code>redstone</code> and events only work in the game, so each states the world it assumes.',blurb:'Program turtles that dig tunnels and computers that control redstone. Plain Lua first, then the in-game turtle, redstone and event APIs. Read the code, predict the output, then reveal it.',lessons:[
L('lu1','b','Hello, computer',
r`<p>In ComputerCraft every <strong>Computer</strong> and <strong>Turtle</strong> runs Lua. <code>print</code> writes a line to the screen. <code>local</code> creates a variable. <code>..</code> joins text (and numbers) together. <code>#</code> gives the length of a string. <code>--</code> starts a comment that the computer ignores.</p>`,
r`Predict all five lines. Why is the math line 14, not 20?`,
r`
-- print writes a line to the screen
print("Hello, world!")
local name = "Steve"
print("Hello, " .. name .. "!")
print("Blocks: " .. 64)
print(2 + 3 * 4)
print(#name)
`,r`
Hello, world!
Hello, Steve!
Blocks: 64
14
5
`,['Which operator joins two strings in Lua?',['..','+','&'],0,'<code>+</code> only adds numbers in Lua. <code>..</code> joins text, so <code>"a" .. "b"</code> is <code>"ab"</code>.']),
L('lu2','b','Numbers, strings and nil',
r`<p>Lua has <strong>numbers</strong>, <strong>strings</strong>, <strong>booleans</strong> and <strong>nil</strong> ("nothing"). A variable with no value is <code>nil</code>. Use <code>math.floor</code> to round down, <code>%</code> for the remainder, and <code>string.format</code> to build text. CC: Tweaked uses Lua 5.1 rules, so avoid <code>//</code> (it does not exist there).</p>`,
r`How many full stacks of 64 fit in 150 items, and how many items are left over?`,
r`
local stack = 64
local items = 150
print(math.floor(items / stack))
print(items % stack)
print(math.max(3, 9, 4))
print(string.upper("creeper"))
print(string.sub("diamond", 1, 4))
print(("ore"):rep(3))
local x
print(x)
print(x == nil)
print(tostring(12) .. "!")
print(tonumber("40") + 2)
print(string.format("%d/%d", 5, 9))
`,r`
2
22
9
CREEPER
diam
oreoreore
nil
true
12!
42
5/9
`,['What does an uninitialised <code>local x</code> hold?',['0','An empty string','nil'],2,'A variable with no value is <code>nil</code>, which also means "no such thing" when you read a missing table entry.']),
L('lu3','b','Tables as lists',
r`<p>The <strong>table</strong> is Lua's only collection. As a list it counts from <strong>1</strong>, not 0. <code>#list</code> is the length, <code>table.insert</code> adds at the end, <code>table.remove(list, 1)</code> removes the first item and shifts the rest down. <code>ipairs</code> walks the list in order. Reading a missing index gives <code>nil</code>, not an error.</p>`,
r`Track what the list holds after each step.`,
r`
local inv = {"dirt", "stone", "coal"}
print(#inv)
print(inv[1])
table.insert(inv, "iron")
print(#inv .. " " .. inv[4])
table.remove(inv, 1)
print(inv[1])
for i, item in ipairs(inv) do
  print(i .. ": " .. item)
end
print(inv[10])
`,r`
3
dirt
4 iron
stone
1: stone
2: coal
3: iron
nil
`,['What is the first index of a Lua list?',['0','1','-1'],1,'Lua lists start at <code>1</code>, so <code>#list</code> is also the index of the last item.']),
L('lu4','b','Tables as records',
r`<p>A table can also hold <strong>named fields</strong>: <code>t.name</code> is the same as <code>t["name"]</code>. Assigning to a new name adds it. <code>pairs</code> visits every field but in <strong>no guaranteed order</strong>, so sort the keys first when order matters. Use <code>table.concat(list, ",")</code> to join a list into one string.</p>`,
r`Why does the program sort the keys before printing them?`,
r`
local pick = {name = "diamond pickaxe", durability = 1561}
pick.durability = pick.durability - 100
pick.enchant = "efficiency"
print(pick.name)
print(pick["durability"])
print(pick.enchant)
print(pick.color)
local count = 0
for key, value in pairs(pick) do
  count = count + 1
end
print(count)
local keys = {}
for key in pairs(pick) do keys[#keys + 1] = key end
table.sort(keys)
print(table.concat(keys, ","))
`,r`
diamond pickaxe
1461
efficiency
nil
3
durability,enchant,name
`,['Which statement about <code>pairs</code> is true?',['It visits keys in the order they were added','It visits keys in sorted order','The order is not guaranteed'],2,'Never rely on <code>pairs</code> order. Collect the keys, <code>table.sort</code> them, then loop over that list.']),
L('lu5','i','Functions and closures',
r`<p>A function takes values in and can <strong>return several values</strong> at once. Always write <code>local function</code> so the name does not leak everywhere. A function can also build and return another function that <strong>remembers</strong> the variables around it: a <strong>closure</strong>. Missing arguments become <code>nil</code>, and <code>nil</code> counts as false.</p>`,
r`Why does the counter reach 3 even though <code>n</code> is declared inside <code>counter</code>?`,
r`
local function damage(base, crit)
  if crit then
    return base * 2
  end
  return base
end

local function minmax(a, b, c)
  return math.min(a, b, c), math.max(a, b, c)
end

local function counter()
  local n = 0
  return function()
    n = n + 1
    return n
  end
end

print(damage(5, true))
print(damage(5))
print(damage(5, false))
local lo, hi = minmax(7, 2, 9)
print(lo .. "-" .. hi)
local c = counter()
c()
c()
print(c())
`,r`
10
5
5
2-9
3
`,['What does a function return if it ends without a <code>return</code>?',['0','nothing (nil if you use the value)','An error'],1,'A function without <code>return</code> gives back nothing; storing the result in a variable gives <code>nil</code>.']),
L('lu6','i','Decisions and loops',
r`<p><code>if / elseif / else</code> picks a branch. <code>for i = start, stop, step</code> counts (the step may be negative). <code>while</code> checks before each pass and <code>repeat ... until</code> checks after, so it runs at least once. <code>break</code> leaves a loop early. In Lua only <code>false</code> and <code>nil</code> are false; <code>0</code> and <code>""</code> are <strong>true</strong>.</p>`,
r`What does the countdown loop collect, and why is <code>0</code> treated as true?`,
r`
local fuel = 12
if fuel > 20 then
  print("full")
elseif fuel > 10 then
  print("ok")
else
  print("refuel")
end

local parts = {}
for i = 10, 1, -3 do
  parts[#parts + 1] = i
end
print(table.concat(parts, " "))

local n = 0
while n < 3 do
  n = n + 1
end
print(n)

local tries = 0
repeat
  tries = tries + 1
until tries >= 5
print(tries)

for i = 1, 10 do
  if i == 4 then break end
  print(i)
end
print(0 and "zero is true")
`,r`
ok
10 7 4 1
3
5
1
2
3
zero is true
`,['Which values are false in a Lua condition?',['0 and the empty string','Only false and nil','false, nil and 0'],1,'Everything except <code>false</code> and <code>nil</code> is true, including <code>0</code> and <code>""</code>. This differs from many other languages.']),
L('lu7','b','Turtle: move and dig',
r`<p>A <strong>turtle</strong> is a robot you program. <code>turtle.forward()</code> moves one block and returns <code>true</code>, or <code>false</code> if something is in the way. Every move costs <strong>1 fuel</strong> (<code>turtle.getFuelLevel()</code>). <code>turtle.dig()</code> breaks the block in front and returns <code>true</code> if it broke something. These calls only exist in the game, so this lesson tells you the world it assumes.</p>`,
r`The world: fuel 100, three empty blocks ahead, then ONE stone block, then empty space. Predict all lines.`,
r`
-- Assume: fuel 100, 3 empty blocks ahead, then 1 stone block, then empty space
local function try(action)
  local ok = action()
  print(ok)
end

print(turtle.getFuelLevel())
try(turtle.forward)
try(turtle.forward)
try(turtle.forward)
try(turtle.forward)
print(turtle.getFuelLevel())
try(turtle.dig)
try(turtle.forward)
print(turtle.getFuelLevel())
`,r`
100
true
true
true
false
97
true
true
96
`,['What does <code>turtle.forward()</code> return when a block is in the way?',['It breaks the block','false','It crashes the program'],1,'It returns <code>false</code> (plus a reason) and does not use fuel. Call <code>turtle.dig()</code> first to clear the way.']),
L('lu8','i','Digging a tunnel',
r`<p>Loops let a turtle repeat work. This program digs and steps forward five times, counting what it broke. <code>turtle.back()</code> walks backwards without turning and also costs fuel. Notice that <code>dug</code> counts only successful digs, because <code>turtle.dig()</code> returns <code>false</code> when nothing is there.</p>`,
r`The world: fuel 50, solid stone for at least 5 blocks ahead. How much fuel is left at the end?`,
r`
-- Assume: fuel 50, solid stone for at least 5 blocks ahead
local dug = 0
for i = 1, 5 do
  if turtle.dig() then
    dug = dug + 1
  end
  turtle.forward()
end
print("dug " .. dug)
print("fuel " .. turtle.getFuelLevel())
for i = 1, 5 do
  turtle.back()
end
print("fuel " .. turtle.getFuelLevel())
`,r`
dug 5
fuel 45
fuel 40
`,['Does <code>turtle.back()</code> cost fuel?',['No, only forward does','Yes, every move costs 1','Only when blocked'],1,'Every successful move (forward, back, up, down) costs 1 fuel. Turning is free.']),
L('lu9','i','Slots and inventory',
r`<p>A turtle has <strong>16 slots</strong>. <code>turtle.select(n)</code> picks the active slot (default 1). <code>turtle.getItemCount(n)</code> counts items in slot <code>n</code>, or in the selected slot when you pass nothing. <code>turtle.getItemSpace(n)</code> says how many more fit. <code>turtle.getItemDetail(n)</code> returns a table such as <code>{name = ..., count = ...}</code>, or <code>nil</code> for an empty slot.</p>`,
r`Which values come from the selected slot, and which from a named slot?`,
r`
-- Assume: slot 1 = 12 coal, slot 2 = 40 cobblestone, all other slots empty
turtle.select(2)
print(turtle.getSelectedSlot())
print(turtle.getItemCount())
print(turtle.getItemCount(1))
local total = 0
for slot = 1, 16 do
  total = total + turtle.getItemCount(slot)
end
print(total)
print(turtle.getItemSpace(2))
print(turtle.getItemDetail(1).name)
print(turtle.getItemDetail(3))
`,r`
2
40
12
52
24
minecraft:coal
nil
`,['What does <code>turtle.getItemDetail(3)</code> return for an empty slot?',['An empty table','0','nil'],2,'An empty slot has no details, so you get <code>nil</code>. Check for it before reading <code>.name</code>, or the program stops with an error.']),
L('lu10','i','Redstone and events',
r`<p><code>redstone.setOutput(side, true)</code> turns a redstone signal on at one side of the computer (<code>"left"</code>, <code>"right"</code>, <code>"top"</code>, <code>"bottom"</code>, <code>"front"</code>, <code>"back"</code>). <code>redstone.getOutput(side)</code> reads what you set. Computers wake up on <strong>events</strong>: <code>os.pullEvent("name")</code> waits for one, and <code>os.queueEvent</code> sends your own. The event name comes back first, then its details.</p>`,
r`Which side was switched on, and what does the event carry?`,
r`
redstone.setOutput("left", true)
print(redstone.getOutput("left"))
print(redstone.getOutput("right"))
os.queueEvent("my_event", 42, "hi")
local event, a, b = os.pullEvent("my_event")
print(event .. " " .. a .. " " .. b)
`,r`
true
false
my_event 42 hi
`,['What comes first in the values returned by <code>os.pullEvent</code>?',['The first detail of the event','The event name','The time'],1,'The event name is always the first value, followed by its details. A <code>redstone</code> event, for example, has no details.']),
L('lu11','a','Errors and pcall',
r`<p>A runtime error stops the program. <code>pcall(f, ...)</code> <strong>calls f safely</strong> and returns <code>true</code> plus the results, or <code>false</code> plus the error message. <code>error(message, 0)</code> raises an error; level <code>0</code> leaves out the file and line prefix so the message stays exactly what you wrote. <code>assert(condition, message)</code> raises when the condition is false.</p>`,
r`Which call succeeds, and what message comes out of the failing ones?`,
r`
local function risky(n)
  if n > 2 then
    error("too big", 0)
  end
  return n
end

local ok, result = pcall(risky, 1)
print(tostring(ok) .. " " .. result)
ok, result = pcall(risky, 5)
print(ok)
print(result)
print(select(2, pcall(assert, false, "oops")))
`,r`
true 1
false
too big
oops
`,['Why wrap risky turtle code in <code>pcall</code>?',['It makes the code faster','So an error does not stop the whole program','It saves fuel'],1,'With <code>pcall</code> you can catch the error, report it, refuel, or try something else instead of the turtle just stopping.']),
L('lu12','a','Project: a mining routine',
r`<p>Put it together. <code>mineRow</code> digs and steps forward up to <code>length</code> times. If the turtle cannot move (for example bedrock cannot be dug), it stops early and <strong>returns two values</strong>: how many blocks it mined and how far it moved. In a real program you would call it in a loop and refuel when <code>getFuelLevel()</code> runs low.</p>`,
r`The world: air for 2 blocks, then 2 stone blocks, then bedrock. Trace each pass of the loop.`,
r`
-- Assume: fuel 20; ahead: 2 air blocks, then 2 stone blocks, then bedrock
local function mineRow(length)
  local mined = 0
  for i = 1, length do
    if turtle.dig() then
      mined = mined + 1
    end
    if not turtle.forward() then
      return mined, i - 1
    end
  end
  return mined, length
end

local mined, moved = mineRow(6)
print(mined .. " mined, " .. moved .. " moved")
print("fuel " .. turtle.getFuelLevel())
`,r`
2 mined, 4 moved
fuel 16
`,['What stops the loop early in <code>mineRow</code>?',['Reaching 6 passes','<code>turtle.forward()</code> returning false','Running out of stone'],1,'On pass 5 the bedrock cannot be dug and the turtle cannot move, so <code>forward()</code> returns <code>false</code> and the function returns early.'])
]},
