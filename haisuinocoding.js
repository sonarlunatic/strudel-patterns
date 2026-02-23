//@title haisuinocoding
//@by 𝖌𝖌𝖆𝖆𝖇𝖇
//kinda inspired in Haisuinonasa I guess

setGainCurve(x => Math.pow(x, 2))
setcps(130/60/4)

const piano =
  note("[a b c e d]*2 | [a4 d2 c e4 d]*2".sometimesBy(0.4, add("12")))
  //.scale("g:major")
  .s("piano")
  .rib(0,2)
  .release(.1)
  .color("gray")
  .lastOf(8, fast("1.5"))
  .room(.3)
  ._pitchwheel()

const kick =
  s("bd(4,10,0)").bank("akaixr10")
  .sometimesBy(.05, extend(2))
  .room(.1)
  .color("red")

const cym =
  stack(
  s("[hh <hh -> hh - -]*2").bank("akaixr10")
  .cut(1)
  .sometimesBy(0.2, ply(2))
  .gain(0.6)
  .lpf(8000)
  .color("cyan"),

  s("[- <- -> - - oh]*2").bank("akaixr10")
  .cut(1)
  .degradeBy(.92)
  .gain(0.5)
  .lpf(10000)
  .color("cyan"),

  s("cr -@7").slow(8).bank("yamahary30")
    .gain(.5)
    .room(1.5)
    .color("yellow")
)
const snare =
  s("sd").struct("-*4 [x - x - -] -*4 <x [x x - - x]>").slow(2)
  .color("Coral")

const bass =
  n(irand("16").seg(10).add(-24).sometimesBy(0.2, add(12))).s("gm_acoustic_bass")
  .scale("g:major").degradeBy(0.4).rib(25,4)
  .distort("2:.8")
  .color("purple")

const pad =
  note("<[a4,b4,e5,g5] [f4,a4,c5,e5] [e4,g4,b4,d5] [d4,f4,a4,e5]>/2")
  .sound("gm_string_ensemble_1")
  .attack(2)
  .release(1)
  .room(1)
  .lpf(5000)
  .gain(0.6)
  .color("CadetBlue")

arrange(
  [4 , piano],
  [8, stack(piano,
            kick.mask("1@7 0".slow(8)),
            cym.mask("1@7 0".slow(8)),
            snare.mask("1@7 0".slow(8)),
           )
  ],
  [32, stack(piano.juxBy(.5,rev).color("[white black]*2"),
            kick,
            cym,
            snare.sometimesBy(0.2, x=>x.ply("2").gain(0.5)),
            bass,
            pad.mask("0 1@7".slow(64))
            )]
)

.punchcard({playheadColor:1, hideInactive:1, fillActive:true,}) 
