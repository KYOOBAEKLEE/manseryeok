// 만세력: 생년월일시(그때 한국 시계) → 사주 여덟 글자·오행 개수. 브라우저·node 겸용, 자체검사: node saju.js
// 근거: businesses/무료-웹-도구/output/research/2026-12-21-만세력.md
// · 음력표: 음력 양력 변환기(/lunar-calc/lunar.js)와 같은 한국천문연구원 기준 표(1900~2049 음력, 54,779일 대조)
// · 절기 시각 JIE: 12절(소한·입춘·경칩…대설) 절입 순간, UTC 초(36진수), 1919 대설~2050 대설.
//   lunar-python 1.5.0(MIT, Copyright (c) 2020 6tail, github.com/6tail/lunar-python) 계산값을 베이징 시각→UTC로 바꾼 것.
//   천문연 달력자료 2021~2028 96개와 비교해 최대 0.52분 차이, 분 반올림 표시 94/96 일치(../saju-check/cross.js)
// · 시간대 TZ: IANA tz Asia/Seoul — 1948~51·1955~60·1987~88 서머타임, 1954-03-21~1961-08-09 UTC+8:30. [UTC 분, 이후 오프셋 분]
// · 일주·시주: 동경 127도 평균태양시(UTC+8:28, 지금 한국 시계보다 32분 늦음). 자시: 기본은 23시부터 다음 날
// 같은 회사 신년운세 리포트 엔진(lunar-python)과 3,056건 교차검사 일치(../saju-check/cross.js)
var LUNAR_FIRST = 1900, LUNAR_TABLE = '-jpd.8.4ia -jep.0.1g2 -j4v.0.2w5 -iv0.5.4ei -ikd.0.18r -iaj.0.23f -i0o.4.47q -hq0.0.12i -hg6.0.28p -h6b.2.4lu -gvn.0.1g2 -glt.6.5d1 -gb5.0.279 -g1b.0.217 -frh.5.3ob -fgt.0.23x -f6y.0.12i -ex4.2.295 -emg.0.2ax -ecl.7.5ea -e1x.0.2oi -ds3.0.2lh -di9.5.571 -d7l.0.1ue -cxr.0.j9 -cnx.4.4a5 -cd8.0.1ck -c3e.0.2p5 -btj.2.5ua -biv.0.2vm -b91.6.2li -aye.0.10n -aok.0.21j -aep.5.3p2 -a41.0.256 -9u6.0.1ck -9kc.3.2w9 -99o.0.1ft -8zu.7.4gj -8p6.0.237 -8fc.0.10r -85i.6.21n -7uu.0.1v1 -7kz.0.296 -7b4.4.5ec -70g.0.2as -6qm.0.289 -6gs.2.58z -664.0.239 -5wa.7.46j -5lm.0.10t -5bs.0.23x -51x.5.48a -4r9.0.2pe -4he.0.2p0 -47k.3.5s9 -3ww.0.2mi -3n2.8.591 -3ce.0.23a -32k.0.11y -2sq.6.245 -2i2.0.251 -287.0.1ci -1yd.4.2w5 -1np.0.2w5 -1du.0.2tm -140.3.2hi -td.0.23f -ji.7.47q -8u.0.12i 10.0.28p av.5.4lu lj.0.1g2 vd.0.1et 157.4.4ej 1fv.0.217 1pp.8.3or 20d.0.j1 2a7.0.12j 2k2.6.295 2uq.0.2p5 34l.0.2oi 3ef.4.5d1 3p3.0.2lh 3yx.a.571 49l.0.21i 4jf.0.ja 4t9.6.4a5 53y.0.1ck 5ds.0.2p5 5nn.5.5ua 5yb.0.2vm 685.0.2li 6hz.3.21i 6sm.0.21j 72h.8.3p2 7d5.0.28q 7n0.0.1ck 7wu.5.2x5 87i.0.1ft 8hc.0.1ar 8r6.4.46f 91u.0.10r 9bo.0.21n 9lj.2.47u 9w7.0.oa a61.7.5ed agq.0.2as aqk.0.289 b0e.5.58z bb2.0.239 bkw.0.10t buq.3.21p c5e.0.23x cf9.9.4a2 cpx.0.15e czr.0.2p1 d9m.5.5sa dka.0.2mi du4.0.239 e3y.4.46l eem.0.11y eog.0.245 eyb.2.4a2 f8z.0.1ci fit.6.2w5 fth.0.2w5 g3c.0.2tm gd6.5.2hi gnt.0.2hn gxo.0.122 h7i.3.251 hi6.0.295 hs1.b.4lu i2p.0.1g2 icj.0.279 imd.6.4ej ix1.0.217 j6v.0.x7 jgp.5.123 jrd.0.12l k18.0.295 kb3.2.5ea klr.0.2oi kvl.7.5r9 l69.0.2lh lg3.0.219 lpx.5.431 m0l.0.ja maf.0.14l'.split(' ').map(function (s) {
  var p = s.split('.'), bits = parseInt(p[2], 36), leap = parseInt(p[1], 16), n = leap ? 13 : 12, months = [];
  for (var i = 0; i < n; i++) months.push(bits & (1 << i) ? 30 : 29);
  return { start: parseInt(p[0], 36), leap: leap, months: months };
});
var JIE = '-q4oj91 -q35z81 -q1nd7y -q048qy -pyk9r6 -pwzbx7 -pvdkc2 -ptrcl0 -ps572y -pqjljs -poyvrg -pnf4ju -plw5lk -pkdljw -piuzic -phbv0r -pfrw1j -pe6y8v -pcl6qz -payz52 -p9ctrn -p7r8bx -p66imc -p4mrg6 -p33sgz -p1l8bt -p02m5c -oyjhjn -owzijc -ovekry -otst9l -os6lkb -oqkg24 -ooyuhh -one4ob -oludgo -okbeia -oisugo -oha8fj -ofr3za -oe753p -ocm7ga -ob0g06 -o9e89p -o7s2n7 -o66gwr -o4lqye -o31zos -o1j0sf -o00gur -nyhuxg -nwyqjo -nverot -nttu19 -ns82lh -nqluv0 -nozp7m -nne3g6 -nltdh3 -nk9m7d -niqnbp -nh83fa -nfphir -ne6d4a -ncme6l -nb1ge9 -n9fou2 -n7th2i -n67bg7 -n4lppb -n30zp2 -n1h8cb -mzy9cv -myfpdj -mwx3g8 -mvdz4j -mtu0dj -ms92u4 -mqnbin -mp13yo -mneyic -mltctl -mk8mql -miov76 -mh5vzl -mfnbtn -me4pty -mcllk8 -mb1mxu -m9gpjk -m7uyar -m68qot -m4ml3p -m30zaz -m1g96v -lzwhp6 -lydik6 -lwuyg1 -lvccgq -ltt85y -ls99h5 -lqobzj -lp2knf -lngcy9 -llu7a6 -lk8lh3 -linvfl -lh441i -lfl4z8 -le2kvb -lcjyth -lb0uer -l9gvmn -l7vy4s -l6a6y1 -l4nzja -l31u5j -l1g8i2 -kzvihm -kybr29 -kwsry0 -kva7rs -ktrlmt -ks8h4f -kqoi9q -kp3kr1 -knhtja -klvm38 -kk9gp2 -kinv0q -kh34xk -kfjdec -ke0e7n -kchu3d -kaz84a -k9g3si -k7w51y -k6b7k1 -k4pgaf -k338qq -k1h398 -jzvhj9 -jyarf9 -jwqzvl -jv80ox -jtpgkx -js6un4 -jqnqdt -jp3rph -jniu84 -jlx2xt -jkavcx -jiopv0 -jh3478 -jfie7y -jdymt8 -jcfnpe -jax3l4 -j9ehkk -j7vd7o -j6befv -j4qguf -j34pf5 -j1ihq7 -izwc5i -iyaqga -iwq0hj -iv694e -itna1j -is4pwl -iqm3tz -ip2zg4 -inj0r9 -ily3cs -ikcc5r -iiq4nb -ih3z5y -ifidfs -idxnd1 -icdvvj -iauwpt -i9cck5 -i7tqiv -i6am72 -i4qnk3 -i35q7y -i1jz2p -hzxris -hyblwc -hwpzzw -hv59sk -htliat -hs2j9a -hqjzab -hp1df8 -hni966 -hlyags -hkdcxu -hirlkw -hh5duu -hfj842 -hdxm5p -hccvxz -hat4fm -h9a5dn -h7rlf4 -h68zlf -h4pve0 -h35wpq -h1kz7p -gzz7y0 -gyd0fh -gwquxs -gv5951 -gtkixu -gs0rbx -gqhs48 -goz804 -gngm32 -glxhvq -gkdjax -gislxf -gh6uoz -gfkn3r -gdyhiv -gccvns -gas5do -g98dnh -g7pebe -g66u5l -g4o8am -g3548d -g1l5to -g008ky -fyehdy -fws9pg -fv63y9 -ftkhxz -frzrlo -fqfzvi -fox0jo -fnegck -flvufg -fkcqc2 -fisrye -fh7usw -ffm3qm -fdzw6n -fcdqi7 -fas4ja -f97e9d -f7nmne -f64nfl -f4m39i -f33h94 -f1kcz8 -f00eeh -eyfh3m -ewtpyo -ev7iew -etlcrk -erzqsc -eqf0gc -eov8rx -enc9iq -eltpc6 -ekb3b2 -eirz0g -eh80ga -efn38m -ee1c9t -ecf4xq -easzhi -e97dlt -e7mn7u -e62vdh -e4jvy1 -e31bom -e1ipp8 -dzzlii -dyfn1e -dwupv3 -dv8ywf -dtmrja -ds0m16 -dqf044 -dou9qj -dnahy5 -dlrila -dk8yel -diqcht -dh78cm -dfn9u2 -de2cht -dcgl9v -daudny -d9880l -d7mm3g -d61vth -d4i44x -d2z4ty -d1gkmm -czxynq -cyeugp -cwuvxq -cv9yn1 -cto7j0 -cs203e -cqfunl -cou8wh -cn9iq5 -clpr31 -ck6rr9 -cio7gt -ch5ldj -cfmh2y -ce2ijs -cchlc7 -cavuau -c99mu0 -c7nha1 -c61veb -c4h541 -c2xder -c1ee3p -bzvtxg -byd803 -bwu3us -bva5eg -btp873 -bs3h40 -bqh9j0 -bov3rx -bn9hox -blor9v -bk4zje -bim0ad -bh3g7n -bfkue0 -be1qbj -bchrwg -bawuoz -b9b3m5 -b7ow3k -b62qg7 -b4h4fp -b2we28 -b1cmd4 -aztn5b -ayb33g -awsh9z -av9d6k -atpepg -as4hf2 -aqiq8n -aowind -anacz4 -aloqxr -ak40hm -aik8oe -ah19cc -afip7h -ae03de -acgzcy -aax11x -a9c3yv -a7qcz0 -a645hv -a4hzw1 -a2wdvx -a1bndx -9zrvf5 -9y8vvw -9wqble -9v7ppm -9tolrk -9s4nlm -9qjqol -9oxzts -9nbse9 -9lpmpm -9k40lq -9ija3d -9gzi7o -9fgis6 -9dxyjr -9cfcnu -9aw8nu -99caey -97rddz -965me6 -94jetm -92x90f -91bmt6 -8zqw9z -8y74g2 -8wo53f -8v5kwm -8tmyzj -8s3uvy -8qjwj0 -8oyzgu -8nd8l8 -8lr19u -8k4vrp -8ij9s5 -8gyjan -8feref -8dvryd -8cd7oj -8aulov -89bhj4 -87rj5e -866m4e -84kvan -82yo02 -81cihk -7zqwgx -7y65wi -7wmdvq -7v3ecj -7tku48 -7s28ao -7qj4cf -7oz63g -7ne922 -7lsi3n -7k6am8 -7ik4wm -7gyir2 -7fds54 -7du04r -7cb0m2 -7asgdj -799uk5 -77qqn9 -766sg3 -74lvfe -7304gd -71dwzd -6zrrd0 -6y65cg -6wlew7 -6v1n0u -6tinki -6s03an -6qhhcz -6oydb5 -6nef0n -6lthyq -6k7qyt -6iljfr -6gzdql -6fdrnp -6dt162 -6c99an -6aq9us -697pks -67p3m1 -665zjw -64m1bf -6314e2 -61fdjp -5zt64b -5y70fe -5wle9z -5v0no4 -5tgvo7 -5rxw5d -5qfbuu -5owpxq -5ndlxp -5ltnqy -5k8qvi -5in03x -5h0sqw -5fen18 -5dt0s6 -5c8a3o -5aoi4l -595ipw -57myl9 -564ctf -54l8vu -531anf -51gdmf -4zumn2 -4y8f2x -4wm98g -4v0mwe -4tfw5l -4rw44n -4qd4p4 -4oukl0 -4nbyum -4lsuy9 -4k8wpt -4inzok -4h28rc -4fg1d1 -4dtvrh -4c89nc -4aniz4 -493qv1 -47kr8u -4626xs -44jl34 -430h6v -41gj2y -3zvm88 -3y9vfx -3wno2v -3v1ifw -3tfwag -3rv5kv -3qbddu -3osdo9 -3n9tby -3lr7j4 -3k83rf -3io5sx -3h391f -3fhi7y -3dvapb -3c94to -3aniga -392rnm -37izi5 -35zzv0 -34hfis -32ytnt -31fptd -2zvrtg -2yav2z -2wp4ch -2v2wyh -2tgr93 -2rv50y -2qaec6 -2oqmau -2n7mrl -2lp2gr -2k6gj6 -2inciy -2h3ect -2fihis -2dwqsi -2cajge -2aodsc -292rka -27i0th -25y8p4 -24f944 -22wotg -21e2x0 -1zuyyf -1yb0tv -1wq41a -1v4ddb -1ti64d -1rw0ig -1qaean -1opnhh -1n5v7x -1lmvh3 -1k4b3h -1ilp8n -1h2le7 -1findj -1dxqmy -1cbzzi -1apsr5 -193n5x -17i0yi -15xa7d -14di1p -12uiew -11by4e -ztcbp -ya8if -wqah7 -v5dn1 -tjms7 -rxfan -qb9ip -opn90 -n4wip -ll4f7 -k24u9 -ijkk0 -h0ypw -fhuue -dxwr9 -cczx1 -ar94v -951rh -7iw4i -5x9zn -4cjc8 -2sr94 -19rmi 8sqr 1reo6 3ailf 4ugmw 6fdcb 813z1 9nb9j b9gy6 cv375 eftyk fzm47 hilq7 j15z6 kjrqd m2vhw nmtg0 p7q5k qtgw3 sfod7 u1ub0 vnguc x87tm ys02d 10azni 11tjtq 13c5hp 14v96s 16f742 1803ty 19lukn 1b81zh 1cu7rh 1efu56 1g0l1l 1hkd9n 1j3cv6 1klx27 1m4ir0 1nnmh0 1p7kf5 1qsh5b 1se7ve 1u0f9l 1vml1c 1x87f0 1ysydf 20cqq2 21vqhb 23eat7 24wwk5 26g07u 27zy0c 29kukg 2b6l63 2cssii 2eeyba 2g0kr4 2hlbsf 2j549y 2ko47p 2m6op6 2npaio 2p8e5n 2qsbui 2sd89b 2tyyq1 2vl5z0 2x7bqt 2ysy7h 30dp7g 31xhkc 33ghcx 34z1rm 36hnls 380rc6 39kp5f 3b5lo0 3crc81 3edjkq 3fzpfx 3hlbz0 3j630r 3kpvdm 3m8v48 3nrfh3 3pa1bp 3qt55l 3sd348 3txzqo 3vjq9d 3x5xfs 3ys32e 40dpe5 41ygd8 43i8sd 4518nd 46jt40 482f0x 49livn 4b5gtk 4cqde8 4ec3uh 4fyaxl 4hkghg 4j62s0 4kqtri 4mam8p 4ntm5d 4pc6kl 4qusci 4sdw0q 4txttx 4viqem 4x4h0n 4yqod1 50cu65 51ygnl 53j7q2 55306n 56m01o 584kg5 59n67s 5b69vh 5cq7oi 5eb4a4 5fwuy8 5hj2bw 5j5826 5kqud3 5mbl82 5nvdid 5peda3 5qwxp2 5sfjkb 5tyncj 5vil8e 5x3htz 5yp8fr 60bfrs 61xlj9 63j7w1 653yrw 66nr25 686qtf 69pb8b 6b7x3s 6cr0uy 6eaynt 6fvv5b 6hhlnt 6j3syz 6kpytl 6mblcv 6nwcfl 6pg4uu 6qz4o5 6shp1u 6u0au6 6vjeio 6x3c9z 6yo8q3 709z6u 71w6g1 73ic9d 753ytf 76opx4 788ib0 79ri04 7ba283 7csnv8 7ebrh3 7fvp98 7hglsx 7j2ced 7kojsi 7mappt 7nwcce 7ph3iz 7r0vzw 7sjvqr 7u2fyh 7vl1jn 7x4539 7yo2un 808zew 81upzw 83gxaz 853334 86opkd 889gox 89t995 8bc979 8cutmq 8edfcu 8fwiw8 8hggi7 8j1cv0 8kn39z 8m9ah9 8nvg80 8ph2pp 8r1tv9 8slmhd 8u4mhk 8vn6xo 8x5sm4 8yow1d 908thk 91tppb 93fg3m 951ngf 96ntgp 989g87 99u7jg 9be05g 9cx030 9efkhu 9fy67d 9hh9pk 9j1794 9km3iv 9m7twt 9nu16u 9pg71r 9r1tn7 9smku6 9u6ddj 9vpd9g 9x7xoj 9yqjh9 a09n4w a1tktu a3eh5v a507gp a6mekd a88kag a9u6tt abey1j acyqnw aehqmx ag0b3e ahiwvc aj20g6 akly1k am6ub2 anskl6 aperos ar0xfw asmk2g au7bf1 avr476 axa4bm aysouv b0bam0 b1ue4f b3ebnu b4z7wt b6ky7t b875cb b9tb23 bbexll bczotv bejhh2 bg2hhc bhl1y7 bj3noh bkmr6w bm6or8 bnrl2g bpdbh7 bqzir3 bslolo bu7b6k bvs2dt bxbuz2 byuuxo c0dfe7 c1w15x c3f4qw c4z2dz c6jyqv c85p5d c9rwde cbe25y cczooz cekfuq cg48fx chn8gd cj5t07 ckoevk cm7iiu cnrg50 cpcce5 cqy2o4 csk9sa cu6fja cvs23v cxctch cywlzc d0fly5 d1y6ct d3gs1f d4zvis d6jt1i d84pa3 d9qfms dbcmxo dcysy8 dekfsy dg579c dhozzb dj7zx3 dkqk8f dm95t6 dns983 dpc6rd dqx33e dsitjz du50w0 dvr6td dxctip dyxkv6 e0hdk9 e20djc e3ixws e51jj9 e6kmyv e84khs e9pgse ebb767 ecxeeb eejk8i eg56w1 ehpy8m ej9r0e eksr44 embbm9 entxas epd0nf eqwxyx eshu1a eu3kaa evprip exbxh2 eyxkaj f0ibsx f224pz f3l4yn f53pkl f6mbb3 f85eo6 f9pbyd fba7xo fcvy37 fei59n fg4b7i fhpy0n fjapgl fkui8f fmdib3 fnw2t6 fpeojc fqxrz4 fshpda fu2lfm fvoblm fxair8 fywooz g0ibim g232zp g3mvs4 g55vtq g6oga4 g87201 g9q5i4 gba30m gcuz6q gegpdb gg2wf6 ghp279 gjaowz gkvgdp gmf99g gny9g5 gpgu0i gqzfs5 gsij9x gu2gqh gvncu6 gx92ym gyv9xn h0hfli h2327q h3ntni h57mkd h6qmrq h897a7 h9rsww hbaw84 hcutjh hefplh hg1fsv hhnmzf hj9swi hkvfpq hmg78x ho005z hpj0cl hr1kux hsk6hp hu39sq hvn747 hx8384 hyttiy i0g0s4 i226oo i3ntdj i58kq6 i6sdhl i8bdll i9ty4z ibcjvq icvnba iefkp5 ig0gs2 ihm6z4 ij8e3m ikujxl img6mg io0xzi ipkqqq ir3quh ismbe9 iu4x5g ivo0js ix7xtv iystr3 j0ejtn j20qxr j3mwvz j58jt1 j6tbfn j8d4e3 j9w4kp jbep2y jcxaqc jege1z jg0bbr jhl7a0 jj6xd4 jkt4hk jmfag3 jo0xd5 jploz5 jr5hw1 jsohzh ju72de jvpnwo jx8r60 jysogg k0dkhq k1zank k3lhsp k57nqy k6tank k8e2ae k9xv9m kbgvfu kczfvk kei1f0 kg14n7 khl1wb kj5xwq kkro2g kmdv6h ko011x kplnw1 kr6fis ksq8ls ku98z2 kvrtmn kxafbr kytila l0dfqu l1yble l3k1mc l568nz l6sehv l8e1ah l9ysw5 lbilyu ld1mbz lek6z1 lg2smw lhlvtz lj5svz lkqomp lmcelk lnylq0 lpkrrq lr6et2 lsr6ju luazm8 lvtzwc lxckh7 lyv65c m0e9f3 m1y6ld m3j2gt m54sj6 m6qznv m8d5mx m9yskd mbjk7j md3d79 memdfk mg4y02 mhnjqd mj6n4r mkqkg3 mmbgea mnx6ev mpjddo mr5j5y msr5z4 mubxli mvvqn5 mxeqy8 myxbkb n0fx9g n1z0js n3ixps n53tj2 n6pjh2 n8bqgm n9xwc4 nbjjad nd4b36 neo4b4 ng74qt nhppe8 nj8b1f nkre8s nmbbd7 nnw77o nphx8y nr44cf nsqaac nubx7a nvwovd nxghxp nyzi8x o0i2tz o20ogr o3jrol o53otv o6okpt o8aasu o9whxl obinwd od4at5 oep2fn og8vfh ohrvoj ojag8x okt1ws omc56j onw2cv opgy7q or2o90 osovci oub1ap ovwo8e oxhfwx oz18z1 p0k9af p22tx9 p3lfni p54iyz p6og5b p89bya p9v1wl pbh8xt pd3ev4 pep1ti pg9tkj phtmox pjcmz7 pkv7gy pmdszx pnww4a ppgt5s pr1owo psneuq pu9ly9 pvvs1t pxhf86 pz275g q0m0co q250mu q3nl26 q566hj q6p9is q896jl q9u2dn qbfshe qd1zo4 qeo5qb qg9ste qhuko4 qjedv7 qkxe7u qmfyr2 qnyka0 qphndi qr1kej qsmg6n qu866u qvud95 qxgj5y qz2648 r0mxx3 r26r5z r3prn6 r58cbg r6qxwn r8a0wx r9txpq rbet79 rd0iz1 rempzd rg8w0k rhuj5u rjfb5g rkz4ju rmi554 ro0pw3 rpjbix rr2eke rsmbds ru76va rvswml rxf3n5 rz19q5 s0mwwj s27oty s3ri3b s5aiiv s6t36a s8bot7 s9urxx sbeovt sczkgt sela8i sg7h5f shtn3g sjfa6w sl023x smjvdg so2vsf splgen sr421g ssn586 su7290 svrxvd sxdnm8 syzugb t0m09z t27nal t3sf8p t5c8ms t6v97p t8dtym t9wfnk tbfiuc tczfuo tekbh8 tg618l ths82x tjedv7 tl00ss tmksot to4m2t tpnmnk tr67cm tsosx6 tu7vxx tvrst7 txcoe0 tyye70 u0kl5r u26r4m u3se7g u5d64i u6wzgb u8fzyt u9ykn3 ubh681 ud099b uek656 ug51sc uhqrqo ujcyui ukz4vb umkrwy uo5jq7 uppcxg ur8dd5 usqy1v uu9jqn uvsmxd uxcjxc uyxfky v0j5gm v25chb v3rifk v5d5fu v6xx8w v8hqfy va0qv0 vbjbiy vd1x64 vel09i vg4x4d vhpsl6 vjbia6 vkxp8h vmjvaw vo5ik2 vpqanh vra42k vst4kp vubp6l vvuap7 vxddp3 vyxajc w0i62o w23vvi w3q2xf w5c93k w6xwfn w8iojn wa2hxg wblict wd42uv wemo9n wg5r73 whpo1c wjajn4 wkw9in wmigk6 wo4mmk wpq9v7 wrb1yp wsuveh wudvww wvwghj wxf1xc wyy4ty x0i1ll x22x2z x3omuf x5attl x6wzua x8in1y xa3f79 xbn8sh xd69iw xeoubj xg7fwm xhqiu0 xjafif xkvava xmh0j5 xo37hf xppdj7 xrb0rb xsvsvv xufmg4 xvyn5d xxh7wv xyztgn y0iwc3 y22sxs y3no7l y59dsq y6vkpz y8hqul ya3e86 ybo6g6 yd7zzs yer0mk yg9lck yhs6x9 yjb9vr ykv6l5 ymg1yc yo1rmd ypnyjy yra4ll ysvrvo yugk1o yw0dkh yxje6r yz1ywt z0kkjf z23nmd z3nkhg z58fyh z6u5m4 z8gcfx za2ibr zbo5fz zd8xj3 zesr2u zgbrs7 zhuckp zjcy6c zkw14i zmfxt5 zo0t41 zpmimr zr8pe9 zsuvbk zugiju zw1as0 zxl4gt zz45a0 100mq3t 1025bo8 103oejs 1058b6c 106t6ib 108ew5v 10a133n 10bn967 10d8wg4 10etoku 10gdi3j 10hwir6 10jf3i3 10kxp2k 10mgs04 10o0op9 10plk3n 10r79tg 10stgs4 10ufmst 10w19zk 10xm21a 10z5vgw 110ow25 1127gsa 113q2dz 11595ds 116t23q 118dxex 119zmz0 11blttj 11d7zt7 11etn1c 11gef6c 11hy8pw 11jh9ee 11kzu6m 11mifth 11o1itq 11plfjt 11r6avh 11ss0fr 11ue7au 11w0dcq 11xm0nv 11z6svp 120qmgt 1229n3g 123s7qb 125at60 126tvzo 128dslu 129ynwv 12bkdib 12d6keh 12esqio 12gedyd 12hz6a9 12jizx4 12l20jo 12mkl4y 12o36hx 12pm98r 12r65t9 12sr158 12ucqus 12vyxun 12xl3yg 12z6rbn 130rjma 132bda3 133udzg 135cyob 136vk4m 138emxu 139yjjm 13bjevb 13d54j5 13erbhk 13gdhjj 13hz4t7 13jjx17 13l3qpv 13mmrje 13o5cdg 13pnxvx 13r70ls 13sqwz3 13ubrzy 13vxhdv 13xjo79 13z5ubo 140rhsb 142ca6u 143w3zr 145f4vm 146xpqr 148gba5 149ze0y 14bjaem 14d45fp 14epuux 14gc1qy 14hy7z9 14jjvjr 14l4nyy 14mohod 14o7iei 14pq355 14r8onw 14srrie 14ubo2c 14vwj90 14xi8qo 14z4fku 150qlnm 152c930 153x1gq 155gv6w 156zvxj 158ignc 15a1253 15bk4zp 15d41k5 15eowp8 15gam2e 15hwsqv 15jiyop 15l4m1e 15mpegj 15o98c6 15ps99w 15rau5c 15stfp6 15uciiq 15vwf1l 15xha7i 15z2znl 160p6fc 162bcfp 163wztb 165hs8h 1671m4b 168kn1u'.split(' ').map(function (s) { return parseInt(s, 36); });
var TZ = [[-31032000, 510], [-30506910, 540], [-11353500, 600], [-11203800, 540], [-10912860, 600], [-10681080, 540], [-10390140, 600], [-10156920, 540], [-9814140, 600], [-9632760, 540], [-8302140, 510], [-7711710, 570], [-7528890, 510], [-7163070, 570], [-6971610, 510], [-6659070, 570], [-6457530, 510], [-6134910, 570], [-5933370, 510], [-5610750, 570], [-5409210, 510], [-5086590, 570], [-4885050, 510], [-4415550, 540], [9126300, 600], [9348060, 540], [9650460, 600], [9872220, 540]];
var GAN = '갑을병정무기경신임계', JI = '자축인묘진사오미신유술해', HGAN = '甲乙丙丁戊己庚辛壬癸', HJI = '子丑寅卯辰巳午未申酉戌亥';
var TTI = '쥐소호랑이토끼용뱀말양원숭이닭개돼지'.match(/원숭이|호랑이|돼지|토끼|[쥐소용뱀말양닭개]/g);
var OH = ['목', '화', '토', '금', '수'], GAN_OH = [0, 0, 1, 1, 2, 2, 3, 3, 4, 4], JI_OH = [4, 2, 0, 0, 2, 1, 1, 2, 3, 3, 2, 4];
var JIE_NAME = '소한 입춘 경칩 청명 입하 망종 소서 입추 백로 한로 입동 대설'.split(' ');
var LMT = 508;  // 동경 127도 × 4분

function dayNum(y, m, d) { return Math.round(Date.UTC(y, m - 1, d) / 864e5); }
function fromDayNum(n) { var t = new Date(n * 864e5); return { y: t.getUTCFullYear(), m: t.getUTCMonth() + 1, d: t.getUTCDate() }; }
function monthAt(Y, i) { var L = Y.leap; return !L || i < L ? { month: i + 1, leap: false } : i === L ? { month: L, leap: true } : { month: i, leap: false }; }
function solarToLunar(y, m, d) {
  var n = dayNum(y, m, d);
  for (var k = LUNAR_TABLE.length - 1; k >= 0; k--) {
    var Y = LUNAR_TABLE[k]; if (n < Y.start) continue;
    var off = n - Y.start;
    for (var i = 0; i < Y.months.length; i++) {
      if (off < Y.months[i]) { var mm = monthAt(Y, i); return { year: LUNAR_FIRST + k, month: mm.month, leap: mm.leap, day: off + 1 }; }
      off -= Y.months[i];
    }
    return null;
  }
  return null;
}
// 없는 날짜(윤달이 없는 해의 윤달, 작은달 30일)는 null
function lunarToSolar(y, m, d, leap) {
  var Y = LUNAR_TABLE[y - LUNAR_FIRST]; if (!Y || m < 1 || m > 12 || d < 1) return null;
  if (leap && Y.leap !== m) return null;
  var idx = m - 1 + (Y.leap && (m > Y.leap || (leap && m === Y.leap)) ? 1 : 0), n = Y.start;
  if (d > Y.months[idx]) return null;
  for (var i = 0; i < idx; i++) n += Y.months[i];
  return fromDayNum(n + d - 1);
}

// 60갑자 번호(0=갑자) → 글자
function gz(i) { return { i: i, ko: GAN[i % 10] + JI[i % 12], han: HGAN[i % 10] + HJI[i % 12], gan: i % 10, ji: i % 12 }; }
function gzOf(gan, ji) { return ((gan * 6 - ji * 5) % 60 + 60) % 60; }
// 일진: 2027-02-07(음력 1월 1일)이 정사(丁巳, 53)일 — 천문연 달력자료
function dayIdx(n) { return ((53 + n - dayNum(2027, 2, 7)) % 60 + 60) % 60; }

// 그때 한국 시계 시각 → UTC 초. 파이썬 zoneinfo(fold=0)와 같게: 두 번 있는 시각은 앞(서머타임), 없는 시각은 전환 전 오프셋
function offsetAt(w) {  // w: 벽시계 분(UTC로 읽은 값)
  var off = TZ[0][1];
  for (var i = 1; i < TZ.length; i++) if (w >= TZ[i][0] + Math.max(TZ[i - 1][1], TZ[i][1])) off = TZ[i][1];
  return off;
}
function lastJie(utc) {  // utc 이전 마지막 절입 번호
  var lo = 0, hi = JIE.length - 1;
  while (lo < hi) { var mid = (lo + hi + 1) >> 1; if (JIE[mid] <= utc) lo = mid; else hi = mid - 1; }
  return lo;
}
function offsetOfUtc(um) { var off = TZ[0][1]; for (var i = 1; i < TZ.length && TZ[i][0] <= um; i++) off = TZ[i][1]; return off; }
// 화면 표시는 그때 한국 시계(서머타임·UTC+8:30 반영), 분 반올림(천문연 표와 94/96 일치, 버림은 54/96)
function jieInfo(k) {
  var um = Math.round(JIE[k] / 60), off = offsetOfUtc(um), t = new Date((um + off) * 60000);
  return { name: JIE_NAME[(k + 11) % 12], y: t.getUTCFullYear(), m: t.getUTCMonth() + 1, d: t.getUTCDate(), h: t.getUTCHours(), mi: t.getUTCMinutes(), off: off, utc: JIE[k] };
}
function pad(n) { return (n < 10 ? '0' : '') + n; }
function jieText(j) { return j.y + '년 ' + j.m + '월 ' + j.d + '일 ' + pad(j.h) + ':' + pad(j.mi) + (j.off === 540 ? '' : '(당시 한국 시계)'); }

// inp: {cal:'solar'|'lunar', leap, y, m, d, time:'HH:MM' 또는 '', sect:1(23시부터 다음 날)|2(야자시: 일주는 그날)}
function manse(inp) {
  var y = +inp.y, m = +inp.m, d = +inp.d, s;
  if (!(y >= 1900 && m >= 1 && m <= 12 && d >= 1 && d <= 31)) return { error: '생년월일을 다시 확인해 주세요' };
  if (inp.cal === 'lunar') {
    s = lunarToSolar(y, m, d, !!inp.leap);
    if (!s) return { error: inp.leap && (!LUNAR_TABLE[y - LUNAR_FIRST] || LUNAR_TABLE[y - LUNAR_FIRST].leap !== m) ? y + '년에는 음력 윤' + m + '월이 없습니다' : '음력 ' + y + '년 ' + m + '월에는 ' + d + '일이 없습니다' };
  } else {
    s = fromDayNum(dayNum(y, m, d));
    if (s.m !== m) return { error: y + '년 ' + m + '월에는 ' + d + '일이 없습니다' };
  }
  if (s.y < 1920 || s.y > 2049) return { error: '1920~2049년 출생만 계산합니다' };
  var tm = /^(\d{1,2}):(\d{2})(:\d{2})?$/.exec(inp.time || ''), known = !!tm, h = known ? +tm[1] : 12, mi = known ? +tm[2] : 0;
  if (h > 23 || mi > 59) return { error: '태어난 시각을 다시 확인해 주세요' };
  var w = Date.UTC(s.y, s.m - 1, s.d, h, mi) / 60000, off = offsetAt(w), utc = (w - off) * 60;

  // 연주·월주: 절입 순간과 비교(입춘 전은 전해, 소한~입춘은 전해 축월)
  var k = lastJie(utc), j = (k + 11) % 12, jy = 1919 + Math.floor((k + 11) / 12), py = j === 0 ? jy - 1 : jy, mIdx = (j + 11) % 12;
  var year = gz(((py - 4) % 60 + 60) % 60), month = gz((((py - 1924) * 12 + mIdx + 2) % 60 + 60) % 60);

  // 일주·시주: 동경 127도 평균태양시
  var t = new Date((utc + LMT * 60) * 1000), lh = t.getUTCHours(), n = dayNum(t.getUTCFullYear(), t.getUTCMonth() + 1, t.getUTCDate());
  var late = lh === 23, exact = dayIdx(n + (late ? 1 : 0)), day = gz(inp.sect == 2 ? dayIdx(n) : exact);
  var zhi = Math.floor((lh + 1) / 2) % 12, hour = known ? gz(gzOf((exact % 5) * 2 + zhi, zhi)) : null;

  var oh = [0, 0, 0, 0, 0];
  [year, month, day, hour].forEach(function (p) { if (p) { oh[GAN_OH[p.gan]]++; oh[JI_OH[p.ji]]++; } });

  var notes = [];
  if (!known) notes.push('태어난 시각을 몰라 시주 없이 여섯 글자로 봤습니다.');
  if (off !== 540) notes.push(off === 600 || off === 570 ? '그때 한국은 서머타임 기간이라 시계가 1시간 빨랐습니다. 1시간을 빼고 계산했습니다.' : '그때 한국 표준시는 UTC+8:30(동경 127.5도)이었습니다. 이를 반영해 계산했습니다.');
  [k, k + 1].forEach(function (q) {
    if (q < JIE.length && Math.abs(JIE[q] - utc) < (known ? 2 * 3600 : 12 * 3600)) {
      var ji = jieInfo(q);
      notes.push(ji.name + ' 절입 시각(' + jieText(ji) + ')과 가까워 ' + (ji.name === '입춘' ? '연주·월주' : '월주') + '가 만세력마다 다를 수 있습니다' + (known ? '.' : '. 태어난 시각을 넣으면 정확히 가릴 수 있습니다.'));
    }
  });
  if (known) {
    var raw = Math.floor((new Date((utc + 540 * 60) * 1000).getUTCHours() + 1) / 2) % 12;  // 경도 보정 없이 UTC+9로 본 시지
    if (raw !== zhi) notes.push('경도 보정 없이 한국 표준시 그대로 보면 ' + JI[raw] + '시라, 보정 방식(30분·32분·보정 안 함)에 따라 시주가 갈릴 수 있습니다(이 계산기는 동경 127도 기준 32분 보정).');
    if (s.y >= 1948 && s.y <= 1961 && s.m >= 4 && s.m <= 10) notes.push('1948~1961년 서머타임 기간은 자료마다 조금씩 다릅니다(국가기록원은 1949~1961년으로 적음). 이 계산기는 IANA 시간대 자료 기준입니다.');
    if (late) notes.push(inp.sect == 2 ? '밤 11시~자정(야자시) 출생: 일주는 그날로, 시주는 다음 날 자시로 봤습니다.' : '밤 11시~자정(야자시) 출생: 일주를 다음 날로 봤습니다. 그날로 보는 만세력도 있습니다(아래 자시 처리에서 바꿀 수 있음).');
  }
  return {
    solar: s, lunar: solarToLunar(s.y, s.m, s.d), known: known,
    used: { y: t.getUTCFullYear(), m: t.getUTCMonth() + 1, d: t.getUTCDate(), h: lh, mi: t.getUTCMinutes() },
    pillars: { year: year, month: month, day: day, hour: hour }, oh: oh, tti: TTI[year.ji], notes: notes,
    jie: [jieInfo(k), k + 1 < JIE.length ? jieInfo(k + 1) : null]
  };
}

if (typeof module !== 'undefined') module.exports = { jieText: jieText, manse: manse, lunarToSolar: lunarToSolar, solarToLunar: solarToLunar, JIE: JIE, jieInfo: jieInfo, gz: gz, dayIdx: dayIdx, dayNum: dayNum };

if (typeof module !== 'undefined' && require.main === module) {
  var a = require('assert'), P = function (r) { return ['year', 'month', 'day', 'hour'].map(function (k) { return r.pillars[k] ? r.pillars[k].han : null; }); };
  var M = function (y, m, d, time, o) { var r = manse(Object.assign({ cal: 'solar', y: y, m: m, d: d, time: time || '', sect: 1 }, o || {})); a.ok(!r.error, r.error); return r; };
  // 표 길이·순서
  a.strictEqual(JIE.length, 1 + 131 * 12);
  a.strictEqual(jieInfo(0).name + jieInfo(0).y, '대설1919');
  // 천문연 달력자료 2027년 12절(한국 시각) — 1.5분 안
  var kasi2027 = [[1, 5, 23, 10], [2, 4, 10, 46], [3, 6, 4, 40], [4, 5, 9, 17], [5, 6, 2, 25], [6, 6, 6, 26], [7, 7, 16, 37], [8, 8, 2, 27], [9, 8, 5, 28], [10, 8, 21, 17], [11, 8, 0, 39], [12, 7, 17, 38]];
  kasi2027.forEach(function (v, i) {
    var q = 1 + (2027 - 1920) * 12 + i, want = Date.UTC(2027, v[0] - 1, v[1], v[2], v[3]) / 1000 - 540 * 60;
    a.ok(Math.abs(JIE[q] - want) <= 90, '2027 ' + JIE_NAME[i]);
  });
  // 2027 월주: 입춘 임인 → 경칩 계묘 … 소한 계축(2028-01)
  a.deepStrictEqual([2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12].map(function (mm) { return M(2027, mm, 20, '12:00').pillars.month.han; }).concat(M(2028, 1, 20, '12:00').pillars.month.han).join(''),
    '壬寅癸卯甲辰乙巳丙午丁未戊申己酉庚戌辛亥壬子癸丑');
  // 입춘·경칩 경계(천문연 2027-02-04 10:46, 03-06 04:40)
  a.deepStrictEqual([P(M(2027, 2, 4, '10:45'))[0], P(M(2027, 2, 4, '10:47'))[0]], ['丙午', '丁未']);
  a.deepStrictEqual([P(M(2027, 3, 6, '04:38'))[1], P(M(2027, 3, 6, '04:42'))[1]], ['壬寅', '癸卯']);
  a.deepStrictEqual([P(M(2021, 2, 3, '23:58'))[0], P(M(2021, 2, 4, '00:00'))[0]], ['庚子', '辛丑']);
  a.ok(M(2021, 2, 3, '23:58').notes.some(function (x) { return /입춘 절입/.test(x); }));
  // 일주(천문연 일진: 2027-02-07 정사, 2000-01-01 무오), 자시
  a.strictEqual(M(2027, 2, 7).pillars.day.han, '丁巳');
  a.strictEqual(M(2000, 1, 1).pillars.day.han, '戊午');
  a.deepStrictEqual(P(M(2000, 1, 1, '23:10')).slice(2), ['戊午', '癸亥']);        // 보정 22:38 해시
  a.deepStrictEqual(P(M(2000, 1, 1, '23:40')).slice(2), ['己未', '甲子']);        // 23시부터 다음 날
  a.deepStrictEqual(P(M(2000, 1, 1, '23:40', { sect: 2 })).slice(2), ['戊午', '甲子']);  // 야자시: 일주는 그날
  a.deepStrictEqual(P(M(2000, 1, 2, '00:10')).slice(2), ['己未', '甲子']);        // 보정 23:38
  // 1954~61 UTC+8:30, 1987~88 서머타임
  a.strictEqual(M(1957, 3, 10, '13:05').pillars.hour.han[1], '未');
  a.strictEqual(M(1987, 7, 15, '14:00').pillars.hour.han[1], '午');
  a.deepStrictEqual(M(1987, 7, 15, '14:00').used, { y: 1987, m: 7, d: 15, h: 12, mi: 28 });
  a.ok(M(1987, 7, 15, '14:00').notes.some(function (x) { return /서머타임/.test(x); }));
  a.ok(M(1958, 1, 15, '12:00').notes.some(function (x) { return /8:30/.test(x); }));
  // 음력 입력·시각 모름, 오행 개수
  var r = manse({ cal: 'lunar', y: 1990, m: 1, d: 1, time: '', sect: 1 });
  a.deepStrictEqual([r.solar.m, r.solar.d, r.pillars.hour, r.oh.reduce(function (s, x) { return s + x; })], [1, 27, null, 6]);
  r = manse({ cal: 'lunar', y: 2023, m: 2, d: 1, leap: true, time: '', sect: 1 });
  a.deepStrictEqual([r.solar.m, r.solar.d], [3, 22]);                                 // 2023 윤2월 1일
  a.strictEqual(M(1990, 5, 15, '10:30').oh.reduce(function (s, x) { return s + x; }), 8);
  a.deepStrictEqual(M(2000, 6, 15, '12:00').pillars.month.han, '壬午');
  // 본문 예시값
  var ex = M(1990, 5, 15, '10:30');
  a.deepStrictEqual([P(ex).join(' '), ex.oh.join(''), ex.tti], ['庚午 辛巳 庚辰 辛巳', '03140', '말']);
  // 본문 예시 2~4(서머타임, 입춘 경계, 음력·시각 모름), 월주 기준 절기
  ex = M(1987, 7, 15, '14:00');
  a.deepStrictEqual([P(ex).join(' '), ex.oh.join(''), ex.tti], ['丁卯 丁未 乙丑 壬午', '23201', '토끼']);
  a.deepStrictEqual([P(M(2027, 2, 4, '10:30')).join(' '), P(M(2027, 2, 4, '11:00')).join(' ')], ['丙午 辛丑 甲寅 己巳', '丁未 壬寅 甲寅 己巳']);
  r = manse({ cal: 'lunar', y: 1985, m: 8, d: 15, time: '', sect: 1 });
  a.deepStrictEqual([P(r).join(' '), r.oh.join(''), r.solar.m + '/' + r.solar.d], ['乙丑 乙酉 辛未 ', '20220', '9/29']);
  a.deepStrictEqual([ex.jie[0].name, jieText(ex.jie[0]), ex.jie[1].name], ['소서', '1987년 7월 8일 01:39(당시 한국 시계)', '입추']);
  a.ok(M(1953, 7, 1, '09:00').notes.some(function (x) { return /국가기록원/.test(x); }));
  a.ok(!M(1990, 5, 15, '10:30').notes.some(function (x) { return /표준시 그대로/.test(x); }));      // 보정 09:58 사시 = 표준시 10:30 사시
  a.ok(M(1990, 5, 15, '11:10').notes.some(function (x) { return /표준시 그대로 보면 오시/.test(x); })); // 보정 10:38 사시
  // 본문 '시주 시각표'(32분 보정): 자시 23:32~01:31 … 해시 21:32~23:31, 초 붙은 time 입력
  for (var z = 0; z < 12; z++) {
    var st = (z * 2 + 23) % 24;
    a.strictEqual(M(2000, 3, 10, pad(st) + ':32').pillars.hour.ji, z);
    a.strictEqual(M(2000, 3, 10, pad(st) + ':31').pillars.hour.ji, (z + 11) % 12);
  }
  a.strictEqual(M(2000, 3, 10, '10:30:00').pillars.hour.ji, 5);
  // 잘못된 입력
  [{ cal: 'solar', y: 2027, m: 2, d: 30 }, { cal: 'solar', y: 1919, m: 5, d: 1 }, { cal: 'lunar', y: 2027, m: 6, d: 1, leap: true },
    { cal: 'lunar', y: 2027, m: 1, d: 30 }, { cal: 'solar', y: 1990, m: 1, d: 1, time: '25:00' }].forEach(function (b) { a.ok(manse(b).error, JSON.stringify(b)); });
  console.log('ok 만세력 자체검사 통과');
}
