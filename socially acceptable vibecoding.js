//@title Socially Acceptable Vibecoding
//@by 𝖌𝖌𝖆𝖆𝖇𝖇

setGainCurve(x => Math.pow(x, 2))
samples('github:switchangel/breaks')
samples('github:switchangel/pad')
setCps(170/60/4)

//Boring sequence stuff that I still need to figure out properly
let seq = "0@3 2 4 8".slow(4)
let gtrmsk = arrange(
  [8, "0"],
  [16, "0 1"],
  [8, "1"]
)
//☺☺☺☺☺☺☺☺☺☺☺☺☺☺☺☺☺☺☺☺☺☺☺☺☺☺☺☺☺☺☺☺☺☺☺☺☺☺☺☺☺☺☺☺☺☺☺☺☺☺☺☺☺☺☺☺☺☺☺☺☺☺☺☺☺☺
$:s("breaks/2").fit()
  .scrub(irand(13).div(16).seg(8).rib("<421@2 29!2>".add(seq), 1))
  .n("- 0@3, 4".slow(32).lastOf(32, x=>x.speed(-0.4)))
  //.sometimesBy("0 .04 .06 .1", ply(1 | 2 | 4))   //glitch stutter
  //.almostNever(striate(0))                      //random stop
  //.sometimesBy(0.2, x => x.speed("0.4"))       //pitch modifier
  //.speed(-0.4)                                //reverse
  //.coarse(5)                                 //lo-fi
  .dist("2:0.6")
  ._scope()

$:s("swpad").scrub("10 3 8 9".div(16)).n("<0@3 2>")
  .jux(rev)
  .phaser(2)
  .room(2).rsize(4)
  .gain(1)

$:n("{1 2 3 2 3 4 <1 5> <2 2 2 6>}".add(12).lastOf(8, x=>x.fast(1.5)))
  .degradeBy(.5).ribbon(1,8)
  .mask(gtrmsk)
  .scale("f: minor").s("gm_acoustic_guitar_nylon")
  .jux(rev)
  .gain(slider(0.9,0,.9))
  .delay(0.2)
  .room(2)
  ._pianoroll()
  
$:note("c2!3 <f1 d#1>").s("supersaw")
  .euclidLegato(8,8).slow(4)
  .lpf(400)
  .dist("2:0.7")

//all(x => x.lpf(slider(100,0,100).pow(2)))  //Low pass filter everything (only if u want babe, it's alright)


//☺☺☺☺☺☺☺☺☺☺☺☺☺☺☺☺☺☺☺☺☺☺☺☺☺☺☺☺☺☺☺☺☺☺☺☺☺☺☺☺☺☺☺☺☺☺☺☺☺☺☺☺☺☺☺☺☺☺☺☺☺☺☺☺☺☺

//many thx to Switch Angel for the samples and that amazing tutorial!!