// Identity-level art overrides. Independent of lore and save IDs.
const itemIdentityArt={"58":"@@LOCAL:27a8d4b2f969346ea80a.webp@@","59":"@@LOCAL:49e3280277dd2f93644b.webp@@","60":"@@LOCAL:62d5f9dfe979c9dfd939.webp@@","61":"@@LOCAL:077cc8ecb823c5395fd4.webp@@","62":"@@LOCAL:6aed8e50073eed006d5b.webp@@","65":"@@LOCAL:1dfa2862ac11b0ade208.webp@@","66":"@@LOCAL:cf12cf3f4c66fc010b54.webp@@","67":"@@LOCAL:340d56b73a77df69ea01.webp@@","69":"@@LOCAL:08768d6f9bfea9e66f32.webp@@","70":"@@LOCAL:6ee7448a78cf0d5b2704.webp@@","71":"@@LOCAL:639be090e672d414bf27.webp@@","73":"@@LOCAL:401354e72ca37c4d471f.webp@@","74":"@@LOCAL:ed0f07228a6ceb8aa08a.webp@@","75":"@@LOCAL:2646759e8097a24ccdf6.webp@@","78":"@@LOCAL:4b45e91444a0c624ae7f.webp@@","79":"@@LOCAL:8d878d60ba7a2e9a71e1.webp@@","82":"@@LOCAL:2eeef2e56f38b9b6d38c.webp@@","85":"@@LOCAL:fba34d0d6acba9e530ff.webp@@","91":"@@LOCAL:087580e3b603b4de4c24.webp@@","144":"@@LOCAL:3b60925bd7a3f833b7a0.webp@@"};
const foeIdentityArt={"18":"@@LOCAL:e70bde73b4b3439ecd72.webp@@","22":"@@LOCAL:8dbcfe38ff1b84546607.webp@@","23":"@@LOCAL:aeadacf54e5172b64c42.webp@@","24":"@@LOCAL:efe875fcac6739000713.webp@@","26":"@@LOCAL:b128095611c1347ea3d8.webp@@","27":"@@LOCAL:95f62480ff3d0a0f322d.webp@@","29":"@@LOCAL:8d25912c71e9c93d75f7.webp@@","31":"@@LOCAL:00441fdc5d0672e6899f.webp@@","35":"@@LOCAL:a2bc38ee9f8cd4b32a9b.webp@@","39":"@@LOCAL:84bd3ecb9b380bc0c532.webp@@","48":"@@LOCAL:824172bf110454d0a850.webp@@","54":"@@LOCAL:cca6c62ed43a0fda820b.webp@@","62":"@@LOCAL:f704496fc850b00e718b.webp@@","64":"@@LOCAL:cae5615136b0bd1fcdc5.webp@@","69":"@@LOCAL:2f1c74c2de8c22d5f0ef.webp@@"};
const bossIdentityArt={"boss:2:14:0":"@@LOCAL:3523195bd495beb31bb2.webp@@"};
const baseItemArt=itemArt; itemArt=function(i){return itemIdentityArt[i?.a]||baseItemArt(i)};
const baseEnemyArt=enemyArt;
function kwRawEnemyPortrait(t){return foeIdentityArt[t]||baseEnemyArt(t)}
let kwFoePortraitVariants=null;
function kwPortraitFor(key,type){return kwFoePortraitVariants?.get(key)||bossIdentityArt[key]||kwRawEnemyPortrait(type)}
enemyArt=function(t){return kwPortraitFor('mob:'+t,t)};
// Portrait-facing audit: true = visually right-facing; false = left/front, readable marks, or intentional exception.
// Per-image identity survives reuse in dungeons, guest swaps, arena and asset version changes.
const KW_COMBAT_PORTRAIT_FACING=Object.freeze({
  "momo-portrait.webp":false,
 "kw_schrot_schrottbot_00.webp":true,
 "kw_schrot_schrottbot_01.webp":true,
 "kw_schrot_schrottbot_02.webp":true,
 "kw_schrot_schrottbot_03.webp":true,
 "kw_schrot_schrottbot_04.webp":false,
 "kw_schrot_schrottbot_05.webp":false,
 "kw_schrot_schrottbot_06.webp":false,
 "kw_schrot_schrottbot_07.webp":true,
 "kw_schrot_schrottbot_08.webp":false,
 "kw_schrot_defekticon_00.webp":false,
 "kw_schrot_defekticon_01.webp":false,
 "kw_schrot_defekticon_02.webp":false,
 "kw_schrot_defekticon_03.webp":true,
 "kw_schrot_defekticon_04.webp":false,
 "kw_schrot_defekticon_05.webp":false,
 "kw_schrot_defekticon_06.webp":false,
 "kw_schrot_defekticon_07.webp":false,
 "kw_schrot_defekticon_08.webp":false,
 "c369844f6d0b47b5d6ed.webp":true,
 "87524acd691d55b193bc.webp":true,
 "9bbce6b9fa1f5b5ebceb.webp":true,
 "5fed9b889459de0c2166.webp":true,
 "fe4154d7dfee725b7b9d.webp":true,
 "d0e9aadcea8efbdcfbcb.webp":false,
 "d583105b9acdccbc3007.webp":true,
 "dca4a8899e1fbe797c2a.webp":false,
 "1524ec06b7025f92f868.webp":true,
 "c7c02fcb2f982345e445.webp":true,
 "a4566f14fc7207706b54.webp":true,
 "8f7d3f99c560b3140bc7.webp":true,
 "a97147b4ae1b2a8fd940.webp":true,
 "124f47b179d6f8388ec7.webp":true,
 "f2e3af9167594b9a663b.webp":true,
 "af2c4f57ed930af33a14.webp":false,
 "566c940614218790f3e6.webp":true,
 "ef6d6fc1d4a15c9d34e0.webp":true,
 "f5e2be35714c61231ec0.webp":true,
 "5749117fc692a3112cc9.webp":false,
 "4379a6152eba513842b8.webp":false,
 "95e2edb3c736b3818001.webp":true,
 "eed98cb8ce0ee077a4ee.webp":true,
 "29240afc623d89113f09.webp":true,
 "5a2a40744c3043da15b7.webp":false,
 "90cd1a2b648e37495600.webp":true,
 "b626d545ec3a57a1eccf.webp":false,
 "0a83c195412b89dea00c.webp":true,
 "dad65eec118875b62b16.png":false,
 "b3811b3707f70ac7f320.png":false,
 "a3be361b8115ae1740cd.png":false,
 "ec2b44c69dd0e18968c7.png":false,
 "e8efb8d127fbd9f652e4.png":false,
 "626588f603ac7750f1bc.png":false,
 "053ef4260b8222e3f078.png":false,
 "2e59367a8af21f8627e8.png":false,
 "65aca3f234cd2f832cd2.png":false,
 "8e39de9a76c3ae430f73.png":false,
 "be5dce0ad0bf2101aff5.png":false,
 "34ff2dc2ce9003207a65.webp":true,
 "4ff62f78537eaf1a5997.webp":true,
 "97a806cc4263345bc635.webp":true,
 "d46b080a3dd73beaefd9.webp":true,
 "b5e8b24fbe9c730556c7.webp":true,
 "625f0e145d4003c03723.webp":true,
 "d5a7eb87a86e8a2b0637.webp":true,
 "4486dce0d820bd624ade.webp":false,
 "b39edf8f9d6041eb92cb.webp":false,
 "9920e867a10f64f66c4e.webp":true,
 "d4cb02e0e68f6e97b5f2.webp":true,
 "14f83389ff87b1e9ffb4.webp":true,
 "7d8b848897e96ab303d6.webp":false,
 "8a3bd1299b8849d7621d.webp":true,
 "715adc481fdfff591754.webp":true,
 "84b8042b1ee7fb24d711.webp":true,
 "d193416121a01589e72a.webp":true,
 "e80c1136004482144664.webp":false,
 "0fefaa0da877e19ee12c.webp":true,
 "fb12665e1b0be6a6ff84.webp":false,
 "78bb459a47c41800f412.webp":true,
 "26efcbca8c3d53026abd.webp":false,
 "abc7928f03d7a31890e4.webp":true,
 "5fbdd4516efef1b527f6.webp":false,
 "eb61a94f2f617bcd5436.webp":true,
 "a59eece38f894a5d7204.webp":true,
 "ac2db0567db638e36a35.webp":true,
 "d191adb78888637649f4.webp":true,
 "f51d4c5edda7b1442f4d.webp":true,
 "233440de507482cb4774.webp":true,
 "3039c0d50fad2c4cdf27.webp":true,
 "502770d2f7841602328c.webp":true,
 "6d7bff4b58605d3cbea8.webp":true,
 "c4fc3ff61605f3608f83.webp":true,
 "438bf32f729f5dc3de53.webp":true,
 "ff55f18cd7ee5f2dbaa9.webp":true,
 "eb4c2c333850f7675660.webp":true,
 "7c211a8a4040329c8de8.webp":true,
 "3e27203cdc166ca7b60a.webp":true,
 "9dbe1f5e8d6230fa540e.webp":true,
 "43abd867136da22eff18.webp":true,
 "e36603def513425c5d90.webp":true,
 "6f86cccbe970f4f96516.webp":true,
 "31b9ae312192834271ec.webp":true,
 "40eb0c2931172db26f84.webp":true,
 "921e4c3a30091879e08f.webp":true,
 "5b9adf9af481cbb151dc.webp":true,
 "5738f890a1e96c904085.webp":true,
 "41ef70c21c53a6caefde.webp":true,
 "5b5f767351bfd69550e9.webp":true,
 "c19941bb0b50eb3e8985.webp":true,
 "ab7bb79137027db87608.webp":false,
 "08f75c9e5bd1de445714.webp":true,
 "8d8b295db20539945db5.webp":false,
 "cb743c5a2baa0b30ab50.webp":true,
 "01d89eebf50247a4c8b7.webp":true,
 "e6f2e1c816b6d2810740.webp":true,
 "4165c16029340301d26d.webp":false,
 "325778d0023cf39ad156.webp":true,
 "43965eac336e4ed3f087.webp":true,
 "f1b591195330c2b6ffce.webp":true,
 "35bd7c9490834c142110.webp":true,
 "2fd7cef72bcd25220979.webp":false,
 "786e905298b52b5c2f87.webp":true,
 "73a0fda8275de1b0e006.webp":true,
 "25d70110b05e9d005e02.webp":true,
 "74f0ff97a5c9ec265ecb.webp":true,
 "039589e905c3e915173d.webp":true,
 "5977b1279631bc0024e0.webp":true,
 "62b9990d958245f53044.webp":true,
 "219a1662262c93e613e6.webp":true,
 "ac8bce577f5d5f5bde7c.webp":true,
 "958115f492d900c1a9ea.webp":true,
 "a8c2d58db81fe8650658.webp":true,
 "03b3248f683876727583.webp":true,
 "10184ff95a078a607ec2.webp":true,
 "c9c79c438ed4b91cf174.webp":true,
 "4701a2e274f4c88d49ae.webp":true,
 "6e8ec0b55464e23268ec.webp":true,
 "bc55042548058c5f007f.webp":true,
 "0a93e82659bb78127d2f.webp":true,
 "1879ac271c4c2d52957c.webp":true,
 "e42bc894f87552e3c7e6.webp":true,
 "cb2ba33d57364711a2d1.webp":true,
 "8a9579dffe94fc87a28a.webp":true,
 "c1891286a1dd6134523c.webp":true,
 "d1a62a25f7a6d5e2f15c.webp":true,
 "3cbfbbb5af42ad4ac81f.webp":true,
 "bf1af6b4a0ddf4db9bf4.webp":true,
 "8b662dcead132a83f019.webp":true,
 "517d4682bdfd249e4607.webp":true,
 "c06c70070f0bcc4e41eb.webp":true,
 "0b07da6322b4f696b526.webp":true,
 "5b2a736ef7fc2a576dc4.webp":true,
 "4f58b868d2e2360c6cea.webp":true,
 "4123250886ab3c252de6.webp":true,
 "93912ba88a687e7aa397.webp":true,
 "725bf2cb4184034f3b8b.webp":true,
 "c404599ba88c234d31c3.webp":true,
 "bdc69bd3ada00c2f8a03.webp":false,
 "f1ddca5573de5b9aba29.webp":true,
 "1911b174f93a78344e5d.webp":true,
 "3e80fa9d59932644631d.webp":true,
 "e0b48601acc7b9ef78af.webp":true,
 "9aec79a398a3cc601f21.webp":true,
 "1e16c97a5558c82c217c.webp":true,
 "55d033714e08ff80a10e.webp":false,
 "cb63b65a018a157f51cc.webp":true,
 "90c5322e776561b69d27.webp":false,
 "04b34d463043af76a358.webp":true,
 "7b917a161882abb44d1f.webp":true,
 "2f3572b0f9e917754f1d.webp":true,
 "225f27e4f4a2e475bbdd.webp":true,
 "d5db69bb4f9656b10367.webp":true,
 "4f19bb281f74286e6c97.webp":true,
 "963cef7a59bf6d2580cb.webp":true,
 "6b08d81a332dd84c18ec.webp":false,
 "6a0653834314aad1dc52.webp":true,
 "accfb86d2dddb625b21f.webp":false,
 "904a1c636615af9d9f80.webp":false,
 "52e2544fdf56a72eab00.webp":false,
 "49756500f0f1867a2e56.webp":true,
 "767189f3a13000bae798.webp":true,
 "430dc10566bbea0b5919.webp":false,
 "ecb17116de9da2ce8f6c.webp":true,
 "bb63f0b046af3da711f4.webp":false,
 "c0b0a1b599cadd360530.webp":true,
 "ad362117bd87e0e2c3ff.webp":true,
 "26a46a259caa7656f73b.webp":true,
 "kw_poland_foe_00.webp":true,
 "kw_poland_foe_01.webp":true,
 "kw_poland_foe_02.webp":false,
 "kw_poland_foe_03.webp":true,
 "kw_poland_foe_04.webp":false,
 "kw_poland_foe_05.webp":true,
 "kw_poland_foe_06.webp":false,
 "kw_poland_foe_07.webp":true,
 "kw_poland_foe_08.webp":false,
 "kw_poland_foe_09.webp":true,
 "kw_action26_enemy_00.webp":true,
 "kw_action26_enemy_01.webp":true,
 "kw_action26_enemy_02.webp":true,
 "kw_action26_enemy_03.webp":false,
 "kw_action26_enemy_04.webp":false,
 "kw_action26_enemy_05.webp":false,
 "kw_action26_enemy_06.webp":true,
 "kw_action26_enemy_07.webp":true,
 "kw_action26_enemy_08.webp":false,
 "kw_action26_enemy_09.webp":false,
 "kw_action26_enemy_10.webp":true,
 "kw_action26_enemy_11.webp":true,
 "kw_action26_enemy_12.webp":false,
 "kw_action26_enemy_13.webp":false,
 "kw_action26_enemy_14.webp":true,
 "kw_action26_enemy_15.webp":true,
 "kw_action26_enemy_16.webp":true,
 "kw_action26_enemy_17.webp":false,
 "kw_action26_enemy_18.webp":true,
 "kw_action26_enemy_19.webp":false,
 "kw_action26_enemy_20.webp":false,
 "kw_animal26_enemy_00.webp":true,
 "kw_animal26_enemy_01.webp":true,
 "kw_animal26_enemy_02.webp":true,
 "kw_animal26_enemy_03.webp":true,
 "kw_animal26_enemy_04.webp":true,
 "kw_animal26_enemy_05.webp":true,
 "kw_animal26_enemy_06.webp":true,
 "kw_animal26_enemy_07.webp":true,
 "kw_animal26_enemy_08.webp":true,
 "kw_animal26_enemy_09.webp":true,
 "kw_animal26_enemy_10.webp":false,
 "kw_animal26_enemy_11.webp":true,
 "kw_animal26_enemy_12.webp":true,
 "kw_animal26_enemy_13.webp":true,
 "kw_animal26_enemy_14.webp":true,
 "kw_animal26_enemy_15.webp":false,
 "kw_animal26_enemy_16.webp":true,
 "kw_animal26_enemy_17.webp":true,
 "kw_animal26_enemy_18.webp":true,
 "kw_animal26_enemy_19.webp":true,
 "kw_animal26_enemy_20.webp":true,
 "kw_animal26_enemy_21.webp":true,
 "kw_animal26_enemy_22.webp":true,
 "kw_animal26_enemy_23.webp":true,
 "kw_animal26_enemy_24.webp":true,
 "kw_animal26_enemy_25.webp":true,
 "kw_animal26_enemy_26.webp":true,
 "kw_animal26_enemy_27.webp":true,
 "kw_animal26_enemy_28.webp":true,
 "kw_animal26_enemy_29.webp":true,
 "kw_animal26_enemy_30.webp":true,
 "kw_animal26_enemy_31.webp":true,
 "kw_animal26_enemy_32.webp":true,
 "kw_animal26_enemy_33.webp":true,
 "kw_animal26_enemy_34.webp":true,
 "kw_animal26_enemy_35.webp":false,
 "kw_animal26_enemy_36.webp":true,
 "kw_animal26_enemy_37.webp":true,
 "kw_animal26_enemy_38.webp":true,
 "kw_animal26_enemy_39.webp":true,
 "kw_animal26_enemy_40.webp":true,
 "kw_animal26_enemy_41.webp":true,
 "kw_animal26_enemy_42.webp":false,
 "kw_animal26_enemy_43.webp":true,
 "kw_animal26_enemy_44.webp":false,
 "kw_animal26_enemy_45.webp":true,
 "kw_animal26_enemy_46.webp":true,
 "kw_animal26_enemy_47.webp":true,
 "kw_animal26_enemy_48.webp":true,
 "kw_animal26_enemy_49.webp":true,
 "kw_horror26_enemy_00.webp":false,
 "kw_horror26_enemy_01.webp":true,
 "kw_horror26_enemy_02.webp":false,
 "kw_horror26_enemy_03.webp":false,
 "kw_horror26_enemy_04.webp":false,
 "kw_horror26_enemy_05.webp":false,
 "kw_horror26_enemy_06.webp":false,
 "kw_horror26_enemy_07.webp":true,
 "kw_horror26_enemy_08.webp":true,
 "kw_horror26_enemy_09.webp":true,
 "kw_horror26_enemy_10.webp":false,
 "kw_horror26_enemy_11.webp":true,
 "kw_horror26_enemy_12.webp":true,
 "kw_horror26_enemy_13.webp":true,
 "kw_horror26_enemy_14.webp":false,
 "kw_horror26_enemy_15.webp":false,
 "kw_horror26_enemy_16.webp":false,
 "kw_horror26_enemy_17.webp":false,
 "kw_horror26_enemy_18.webp":true,
 "kw_horror26_enemy_19.webp":false,
 "kw_horror26_enemy_20.webp":false,
 "kw_horror26_enemy_21.webp":false,
 "kw_horror26_enemy_22.webp":false,
 "kw_horror26_enemy_23.webp":false,
 "kw_horror26_enemy_24.webp":false,
 "kw_horror26_enemy_25.webp":false,
 "kw_horror26_enemy_26.webp":false,
 "kw_horror26_enemy_27.webp":false,
 "kw_horror26_enemy_28.webp":false,
 "kw_horror26_enemy_29.webp":false,
 "kw47_enemy0.webp":true,
 "kw47_enemy1.webp":false,
 "kw47_enemy2.webp":true,
 "kw47_enemy3.webp":true,
 "kw47_enemy4.webp":true,
 "kw47_enemy5.webp":false,
 "kw47_enemy6.webp":false,
 "kw47_enemy7.webp":true,
 "kw47_enemy8.webp":true,
 "kw47_enemy9.webp":false,
 "kw47_enemy10.webp":true,
 "kw47_enemy11.webp":true,
 "kw47_enemy12.webp":false,
 "kw47_enemy13.webp":false,
 "kw47_enemy14.webp":true,
 "kw47_enemy15.webp":false,
 "kw47_enemy16.webp":true,
 "kw47_enemy17.webp":true,
 "kw47_enemy18.webp":true,
 "kw47_enemy19.webp":false,
 "kw49_sprite8.webp":true,
 "kw49_sprite9.webp":false,
 "kw49_sprite10.webp":true,
 "kw49_sprite11.webp":true,
 "kw49_sprite12.webp":false,
 "kw49_sprite13.webp":true,
 "kw49_sprite14.webp":true,
 "kw49_sprite15.webp":true,
 "kw_meme26_enemy_00.webp":true,
 "kw_meme26_enemy_01.webp":true,
 "kw_meme26_enemy_02.webp":true,
 "kw_meme26_enemy_03.webp":false,
 "kw_meme26_enemy_04.webp":true,
 "kw_meme26_enemy_05.webp":true,
 "kw_meme26_enemy_06.webp":true,
 "kw_meme26_enemy_07.webp":false,
 "kw_meme26_enemy_08.webp":true,
 "kw_meme26_enemy_09.webp":false,
 "kw_meme26_enemy_10.webp":true,
 "kw_meme26_enemy_11.webp":true,
 "kw_meme26_enemy_12.webp":false,
 "kw_meme26_enemy_13.webp":true,
 "kw_meme26_enemy_14.webp":true,
 "kw_meme26_enemy_15.webp":true,
 "kw_meme26_enemy_16.webp":true,
 "kw_meme26_enemy_17.webp":false,
 "kw_meme26_enemy_18.webp":true,
 "kw_meme26_enemy_19.webp":false,
 "54051924223efdcca483.webp":true,
 "c50a791d0fb6c11ad2b5.webp":true,
 "fdd1a0fc63fe476dbd42.webp":true,
 "c095f5afa56b44080e80.webp":true,
 "f4c9565976401fd3ce16.webp":false,
 "3dc76cf77ae112e8099b.webp":true,
 "7a8a40e6c2822f2fef47.webp":false,
 "a180983489731204fa6a.webp":true,
 "87f799069357c7f5e0b5.webp":true,
 "7bc681944d9880486bd0.webp":true,
 "3e144eed76808753de10.webp":true,
 "3523195bd495beb31bb2.webp":false,
 "1353869beb3a4d909e24.webp":false,
 "29298d5606f5e672c3a2.webp":true,
 "f70e72904fd64ae230cc.webp":false,
 "d71421a82fce0a59e599.webp":false,
 "2022185b26b959ae4bff.webp":false,
 "af2d4271b5710d16e353.webp":false,
 "9a8c80764e3d096bcf0c.webp":true,
 "d6e8e843dae2c4f83146.webp":true,
 "ecd8e4a945ec0bd6e5cb.webp":false,
 "1e2821015b5fd5e0bf0d.webp":true,
 "36371e27a18fb0faaada.webp":false,
 "cf50afecbaffb5a61fea.webp":true,
 "fcd1edd472f49e365035.webp":true,
 "780ff764e3d1920c4ac9.webp":true,
 "39ae4cd39932e596980f.webp":false,
 "d1d579e637f06844165c.webp":false,
 "0b9179cb0a3555d9b4d5.webp":true,
 "d585b229190ed2636c1c.webp":true,
 "a0daff74dd31f0844d27.webp":false,
 "8794ff4626c5b9f64cc0.webp":true,
 "d7b636a7b68c12aa9da7.webp":true,
 "a2191d04fee8169be648.webp":false,
 "85125d450b3425bedab7.webp":true,
 "60c162a85ad3abadfe1d.webp":true,
 "dea3d786d447a4da997c.webp":false,
 "44bafbf2c73c94f9bd7e.webp":true,
 "c68ae397d72545dd60c4.webp":true,
 "519a3dbb9f4c9846e41a.webp":false,
 "b9de046970d983608e0d.webp":true,
 "8bd53f52fe8a066e002f.webp":false,
 "67904508ba703821bbb7.webp":true,
 "999c41502bd7b6ba2eb7.webp":true,
 "5e5caa6fd980a5cad420.webp":false,
 "f0bbffd450c16cdcbd94.webp":true,
 "5218790a465d532c7634.webp":false,
 "cb8023c0a64c95fc3fbc.webp":false,
 "09016c2ca2b06264cb7a.webp":true,
 "39f32904a1f9b67b5825.webp":true,
 "9fe9afce9b445fa1fe04.webp":true,
 "db22bb7d99aadd7b35b7.webp":false,
 "322ee3451d99d7cb0f37.webp":false,
 "049b090ea29127f8127d.webp":true,
 "5a7659d186e47c02fc86.webp":false,
 "5eb08a21a5d731d22166.webp":true,
 "61d3fd9b979d0d529412.webp":false,
 "a547eb41fad738038043.webp":false
});
const KW_COMBAT_PORTRAIT_PATH_KEYS=new Map(typeof KW_ASSET_FILES==='undefined'?[]:Object.entries(KW_ASSET_FILES).filter(([,v])=>v[0].startsWith('assets/portraits/')).map(([key,v])=>[v[0].split('/').pop(),key]));
function kwCombatPortraitKey(src){const name=String(src||'').split(/[?#]/,1)[0].split('/').pop();return KW_COMBAT_PORTRAIT_PATH_KEYS.get(name)||name.replace(/(\.(?:webp|png|jpe?g))\.webp$/i,'$1')}
function kwCombatPortraitMirror(src){return KW_COMBAT_PORTRAIT_FACING[kwCombatPortraitKey(src)]===true}
function battlePortrait(o){if(o.vip&&o.vipId===200)return '@@LOCAL:momo-portrait.webp@@';if(o.rival)return profileArt(o.rival);return kwPortraitFor(foeKey(o)||'mob:'+o.type,o.type)}
function codexPortrait(e){return kwPortraitFor(e.key,e.type)}
const kwBossRowIds=new WeakMap();zones.forEach((z,i)=>z[2].forEach((b,k)=>kwBossRowIds.set(b,kwBossKey(zones,i,k))));
function bossPortrait(b){return kwPortraitFor(kwBossRowIds.get(b)||'mob:'+b[0],b[0])}

const FIRST_BOSS_ART=["@@LOCAL:29298d5606f5e672c3a2.webp@@", "@@LOCAL:f70e72904fd64ae230cc.webp@@", "@@LOCAL:d71421a82fce0a59e599.webp@@", "@@LOCAL:2022185b26b959ae4bff.webp@@", "@@LOCAL:af2d4271b5710d16e353.webp@@", "@@LOCAL:9a8c80764e3d096bcf0c.webp@@", "@@LOCAL:d6e8e843dae2c4f83146.webp@@", "@@LOCAL:ecd8e4a945ec0bd6e5cb.webp@@", "@@LOCAL:1e2821015b5fd5e0bf0d.webp@@", "@@LOCAL:36371e27a18fb0faaada.webp@@", "@@LOCAL:cf50afecbaffb5a61fea.webp@@", "@@LOCAL:fcd1edd472f49e365035.webp@@", "@@LOCAL:780ff764e3d1920c4ac9.webp@@", "@@LOCAL:39ae4cd39932e596980f.webp@@", "@@LOCAL:d1d579e637f06844165c.webp@@", "@@LOCAL:0b9179cb0a3555d9b4d5.webp@@", "@@LOCAL:d585b229190ed2636c1c.webp@@", "@@LOCAL:1353869beb3a4d909e24.webp@@", "@@LOCAL:a0daff74dd31f0844d27.webp@@", "@@LOCAL:8794ff4626c5b9f64cc0.webp@@"];
const LATE_BOSS_ART=["@@LOCAL:d7b636a7b68c12aa9da7.webp@@", "@@LOCAL:a2191d04fee8169be648.webp@@", "@@LOCAL:85125d450b3425bedab7.webp@@", "@@LOCAL:60c162a85ad3abadfe1d.webp@@", "@@LOCAL:dea3d786d447a4da997c.webp@@", "@@LOCAL:44bafbf2c73c94f9bd7e.webp@@", "@@LOCAL:c68ae397d72545dd60c4.webp@@", "@@LOCAL:519a3dbb9f4c9846e41a.webp@@", "@@LOCAL:b9de046970d983608e0d.webp@@", "@@LOCAL:8bd53f52fe8a066e002f.webp@@", "@@LOCAL:67904508ba703821bbb7.webp@@", "@@LOCAL:999c41502bd7b6ba2eb7.webp@@", "@@LOCAL:5e5caa6fd980a5cad420.webp@@", "@@LOCAL:f0bbffd450c16cdcbd94.webp@@", "@@LOCAL:5218790a465d532c7634.webp@@", "@@LOCAL:cb8023c0a64c95fc3fbc.webp@@", "@@LOCAL:09016c2ca2b06264cb7a.webp@@", "@@LOCAL:39f32904a1f9b67b5825.webp@@", "@@LOCAL:9fe9afce9b445fa1fe04.webp@@", "@@LOCAL:db22bb7d99aadd7b35b7.webp@@"];
DUNGEON_ORIGINAL_BOSSES.slice(0,4).flat().slice(0,20).forEach((b,i)=>bossIdentityArt[kwBossRowIds.get(b)]=FIRST_BOSS_ART[i]);
DUNGEON_ORIGINAL_BOSSES.slice(ENDGAME_START).flat().forEach((b,i)=>bossIdentityArt[kwBossRowIds.get(b)]=LATE_BOSS_ART[i]);

// v0.31: fixed identity portraits for six original dungeon finales.
const FINAL_BOSS_ART=["@@LOCAL:322ee3451d99d7cb0f37.webp@@", "@@LOCAL:049b090ea29127f8127d.webp@@", "@@LOCAL:5a7659d186e47c02fc86.webp@@", "@@LOCAL:5eb08a21a5d731d22166.webp@@", "@@LOCAL:61d3fd9b979d0d529412.webp@@", "@@LOCAL:a547eb41fad738038043.webp@@"];
FINAL_BOSS_ART.forEach((art,i)=>{let b=DUNGEON_ORIGINAL_BOSSES[i+4].at(-1);bossIdentityArt[kwBossRowIds.get(b)]=art;});

// Preserve the historical portrait shared with the original Konfetti-Clown encounter.
bossIdentityArt["boss:10:4:0"]="@@LOCAL:39ae4cd39932e596980f.webp@@";
const foeCatalog=[...foeTypes.map((f,i)=>({key:'mob:'+i,name:f[0],type:i,group:'Abenteuer'})),...zones.flatMap((z,i)=>z[2].map((b,k)=>({key:kwBossKey(zones,i,k),name:b[1],type:b[0],group:z[0]}))),...towerNames.map((n,i)=>({key:'tower:'+i,name:n,type:(i*7+15)%foeTypes.length,group:'Ewige Spalte des Abgrunds'}))];
// The enemy module has now appended every story extension and elite encounter.
// Never clamp loaded counters against the partial roster in the profile loader.
// The same canonical name may recur across modes. Only distinct identities
// sharing one base portrait need a distinct, deterministic palette variant.
// URL fragments do not introduce new files or new offline-cache entries.
function kwBuildFoePortraitVariants(entries,raw){
 const groups=new Map(),result=new Map();
 for(const e of entries){
  const art=raw(e),group=groups.get(art)||new Map();
  if(!group.has(e.name))group.set(e.name,group.size);
  groups.set(art,group);
  const variant=group.get(e.name);
  result.set(e.key,variant?art+'#kw-foe-v'+variant:art);
 }
 return result;
}
kwFoePortraitVariants=kwBuildFoePortraitVariants(foeCatalog,e=>bossIdentityArt[e.key]||kwRawEnemyPortrait(e.type));
function kwCodexLocalName(e,item=false){return item?name({a:e.type}):e.name}
function kwCodexLocalGroup(e,item=false){
 if(item)return slots[catalog[e.type][1]];
 if(e.key.startsWith('mob:'))return hubLabel('Abenteuer','Adventures','Приключения');
 if(e.key.startsWith('tower:'))return hubLabel('Historischer Turm-Meilenstein','Legacy tower milestone','Исторический этап башни');
 return e.group;
}
function kwCodexEntries(item){return item?catalog.map((a,i)=>({name:a[0],type:i,key:'item:'+i,group:slots[a[1]]})):foeCatalog}
function initCodex(){
 kwMigrateCodex(s);
 for(const i of [...s.eq,...s.bag])rememberItem(i);
 s.roomJob??=null;s.roomJobs??=[];s.shift??=null;s.shifts??=0;s.earnedShift??=0;s.training??=Array(5).fill(0);s.badges??={};
}
function kwMigrateCodex(state){
 const old=state.codex&&typeof state.codex==='object'&&!Array.isArray(state.codex)?state.codex:{};
 const items=old.items&&typeof old.items==='object'&&!Array.isArray(old.items)?old.items:{};
 const foes=old.foes&&typeof old.foes==='object'&&!Array.isArray(old.foes)?old.foes:{};
 state.codex={schema:old.schema,items,foes};
 kwRestoreDungeonProgress(state);
 if(old.schema!==2){
  const itemAliases=[["Lada der ewigen Panne","Rostlaube der ewigen Panne"],["Lada-Schlüssel der Hoffnung","Zündschlüssel der unbegründeten Hoffnung"],["Lada mit eingebauter Hoffnung","Rostkutsche mit eingebauter Hoffnung"]];
  const mobAliases={"T-800 – TÜV-Endoskelett":"B-800 – TÜV-Endoskelett","T-800 – Ich komme wieder zur Kasse":"B-800 – Rückkehr zur Kasse","T-1000 – Flüssigmetall auf Bewährung":"B-1000 – Flüssigmetall auf Bewährung","Raymond Reddington – Der Concierge":"Red Raymond – Der Concierge","Dembe – Der Stoiker":"Demba Zuno – Der Stoiker","John Wick – Der Exkommunizierte":"John Slick – Der Exkommunizierte","Rambo – Herr der Schrebergärten":"Ron Ramlow – Herr der Schrebergärten","Rocky – Treppenhaus-Champion":"Rocco Balbon – Treppenhaus-Champion","Cobra – Cobretti vom Ordnungsamt":"Marius Cobran – Cobra vom Ordnungsamt","Jackie Chan – König der Klappstühle":"Jackie Klapp – König der Klappstühle","Chuck Norris – Endgegner der Endgegner":"Charles Nuss – Endgegner der Physik","Van Damme – Spagat der Nebenkosten":"Jean-Claude van Dehn – Spagat der Nebenkosten","Bruce Lee – Philosoph des Hinterhofs":"Bruce Lenz – Philosoph des Hinterhofs","Mr. Bean – Minister der Missgeschicke":"Herr Bohne – Minister der Missgeschicke","Shere Khan – Tiger der Hausordnung":"Khanbert – Tiger der Hausordnung","Bagheera – Panther der Nachtschicht":"Panther Baghira – Herr der Nachtschicht","Baloo – Tarifbär im Feierabend":"Balduin – Tarifbär im Feierabend","Kaa – Hypnose der Mahnungen":"Kassio – Hypnose der Mahnungen","King Louie – König der Obstabteilung":"König Lutz – Herr der Obstabteilung","Xenomorph – Drohne":"Fremdbrut – Drohne","Xenomorph – Königin":"Fremdbrut – Königin","Xenomorph – Larve":"Fremdbrut – Larve","Facehugger – Parasit":"Gesichtspächter – Parasit","Xenomorph – Krieger":"Fremdbrut – Krieger","Xenomorph – Säurebrut":"Fremdbrut – Säurebrut","Yautja – Kundschafter":"Kodexjäger – Kundschafter","Yautja – Ältester":"Kodexjäger – Ältester","Yautja – Berserker":"Kodexjäger – Berserker","Yautja – Schattenjäger":"Kodexjäger – Schattenjäger","Yautja – Jagdbestie":"Kodexjäger – Jagdbestie","Yautja – Ehrenwache":"Kodexjäger – Ehrenwache","Typhon – Mimic-Schwarm":"Dunkelphasenwesen – Mimic-Schwarm","Typhon – Phantom":"Dunkelphasenwesen – Phantom","Typhon – Kristallphantom":"Dunkelphasenwesen – Kristallphantom","Typhon – Weber":"Dunkelphasenwesen – Weber","Typhon – Telepath":"Dunkelphasenwesen – Telepath","Typhon – Alptraum":"Dunkelphasenwesen – Alptraum","Ishimura – Verlorener Ingenieur":"Isaac Klempke – Der verlorene Ingenieur","Nekromorph – Slasher":"Restkörper – Slasher","Nekromorph – Leaper":"Restkörper – Leaper","Nekromorph – Divider":"Restkörper – Divider","Ishimura – Quarantänewache":"Kesslerstation – Quarantänewache","Nekromorph – Infektor":"Restkörper – Infektor","Nekromorph – Koloss":"Restkörper – Koloss","Ishimura – Letzte Wache":"Kesslerstation – Letzte Wache","Marker-Hybrid – Tiefenbrut":"Nullsignal – Tiefenbrut","Nekromorph – Kryostase":"Restkörper – Kryostase","Nekromorph – Regenerator":"Restkörper – Regenerator","Marker – Das Erwachen":"Nullsignal – Das Erwachen","Blitznager der ungeplanten Konsequenz":"Vollbert der Kurzschluss-Hamster","Käpt'n Jack Schlammsparrow":"Käpt’n Jack Schlammbart","Boba Pfand":"Bobo Pfand","Stormtrooper der Buchhaltung":"Sternenrekrut der Buchhaltung","Pilzgandalf der Sporen":"Pilzmagier Sporenfried","Mad Max Mietvertrag":"Miet-Max der Ödnis","Darth Parkschein":"Lord Parkschein","Cyberpunk Zinsimplantat":"Neon-Zinsimplantat","Gopnik von Los Santos":"Gopnik von Los Pfandos","Kuh Skywalker":"Kuh Sternenwanderer","Sir Darth Wackelstab":"Sir Wackelstab","Abakus Dumbledorf":"Abakus Dummdorf","C-3POststelle":"C-30 Poststelle","Indiana Pfand":"Indigo Pfand","Arthas Wischkönig":"Artur Wischkönig","Harry Pfuscher":"Harald Pfuscher","Megatron Gabelstapler":"Megaschrott Gabelstapler","Darth Saugus":"Lord Saugus","Schrottimus Prime":"Schrottimus Primär","Rattenprophet vom Gleis 9¾":"Rattenprophet vom Gleis 9⅞","Mondmechaniker Neil Schraubstrong":"Mondmechaniker Nils Schraubstrong","Reliktprinz Goldi Jones":"Reliktprinz Goldi Jansen","Raymond Reddington – Pfandlisten-Pate":"Red Raymond – Der Concierge","Dembe – Meister der Geduld":"Demba Zuno – Der Stoiker","Der Hotelgast ohne Check-out":"John Slick – Der Exkommunizierte","Darth Dispozins":"Lord Dispozins"};
  const nextItems={},nextFoes={},legacyMobs=new Map();
  for(const [from,to] of Object.entries(mobAliases)){const names=legacyMobs.get(to)||[];names.push(from);legacyMobs.set(to,names)}
  for(let i=0;i<catalog.length;i++){
   const title=catalog[i][0],id='item:'+i;
   if(items[id]===true||items[title]===true||itemAliases.some(([from,to])=>to===title&&items[from]===true))nextItems[id]=true;
  }
  for(let i=0;i<foeTypes.length;i++){
   const title=foeTypes[i][0],id='mob:'+i;
   if(foes[id]===true||foes['mob:'+title]===true||(legacyMobs.get(title)||[]).some(from=>foes['mob:'+from]===true))nextFoes[id]=true;
  }
  zones.forEach((z,i)=>z[2].forEach((b,k)=>{const id=kwBossKey(zones,i,k);if(foes[id]===true)nextFoes[id]=true}));
  towerNames.forEach((n,i)=>{const id='tower:'+i;if(foes[id]===true||foes['tower:'+n]===true)nextFoes[id]=true});
  state.codex={schema:2,items:nextItems,foes:nextFoes};
 }
 zones.forEach((z,i)=>z[2].slice(0,state.d[i]).forEach((b,k)=>{state.codex.foes[kwBossKey(zones,i,k)]=true}));
 kwSyncTowerCodex(state);
 return state.codex;
}
// Historical tower entries represent reached milestones, not the current random foe.
function kwSyncTowerCodex(state,floors=state.tower||0){
 for(let i=0;i<Math.min(towerNames.length,floors);i++)state.codex.foes['tower:'+i]=true;
}
initCodex();let codexTab='items',codexPage=0,codexFilter=false;

function adventureDuration(i,level=s.level){let base=[10,30,60][i],cap=[900,1800,3600][i],steps=Math.max(0,Math.floor(level/5));return Math.round(Math.min(cap,base*Math.pow(1.06,steps)))*1000}
function kwMissionTerms(level,i,rooms,enemyLevel=null){let l=enemyLevel??Math.max(1,level+[-2,0,2][i]);return {l,cost:5+i*5,duration:adventureDuration(i,level),g:Math.round((26+l*13)*[1,1.9,3.2][i]*(1+roomBonus(1,rooms[1]))),x:Math.round((18+l*10)*[1,1.7,3][i]),difficulty:[.76,1,1.34][i],variance:range(92,108)/100}}
// GM-only fourth adventure. Never mutate the three persisted regular offers.
let kwGmTestSelection={theme:'all',type:null,level:null,difficulty:1};
function kwGmTestAllowed(){return !!(gmAllowed()&&gmState()?.enabled)}
function kwGmTestThemes(){return [['all',hubLabel('Alle Gegner','All enemies','Все враги')],['robots','Schrotformers'],['schrottbots','Schrottbots'],['defekticons','Defekticons'],['meme',hubLabel('Meme-Gegner','Meme enemies','Мемы')],['action',hubLabel('Action','Action','Боевики')],['animals',hubLabel('Tiere','Animals','Животные')],['horror',hubLabel('Horror','Horror','Ужасы')]]}
function kwGmTestPool(theme=kwGmTestSelection.theme){
 return foeTypes.map((row,id)=>({id,name:row[0]})).filter(({id,name})=>{
  if(theme==='all')return true;
  if(theme==='robots')return !!kwSchrotFaction(id);
  if(theme==='schrottbots')return kwSchrotFaction(id)==='schrottbot';
  if(theme==='defekticons')return kwSchrotFaction(id)==='defekticon';
  if(theme==='meme')return !!(kwSchrotFaction(id)||MEME_FOES[id-MEME_START]||RETRO_MEMES[id-RETRO_FOE_START]||CROSS_FOES[id-CROSS_FOE_START]||KW_MEME26_FOES[id-KW47_FOE_START-KW_MEME26_START]);
  if(theme==='action')return !!KW_ACTION26_FOES[id-KW47_FOE_START-KW_ACTION26_START];
  if(theme==='animals')return !!KW_ANIMAL26_FOES[id-KW_ANIMAL26_START];
  if(theme==='horror')return !!kwHorrorFoe(id);
  return false;
 });
}
function kwGmTestConfig(k,v){
 if(!kwGmTestAllowed()||battle?.running)return false;
 const q=kwGmTestSelection;
 if(k==='theme'){if(!kwGmTestThemes().some(t=>t[0]===v))return false;q.theme=v;q.type=null}
 else if(k==='type'){const n=Number(v);if(!kwGmTestPool().some(t=>t.id===n))return false;q.type=n}
 else if(k==='level'){const n=Number(v);if(!Number.isInteger(n)||n<1||n>1000)return false;q.level=n}
 else if(k==='difficulty'){const n=Number(v);if(![0,1,2].includes(n))return false;q.difficulty=n}
 else return false;render();return true;
}
function kwGmTestPick(random=false){const pool=kwGmTestPool();if(!pool.length)return null;let row=pool.find(t=>t.id===kwGmTestSelection.type);if(!row||random){row=random?pick(pool):pool[0];kwGmTestSelection.type=row.id}return row}
function kwGmTestRandom(){if(!kwGmTestAllowed()||battle?.running)return false;kwGmTestPick(true);render();return true}
function kwGmTestEncounter(replay=null){
 if(!kwGmTestAllowed())return null;
 const row=replay?.gmTest&&foeTypes[replay.type]?{id:replay.type,name:foeTypes[replay.type][0]}:kwGmTestPick();if(!row)return null;
 const l=replay?.gmTest?replay.l:kwGmTestSelection.level??s.level,i=replay?.gmTest?replay.gmTestDifficulty:kwGmTestSelection.difficulty;
 if(!Number.isInteger(l)||l<1||l>1000||![0,1,2].includes(i))return null;
 const terms=kwMissionTerms(l,i,s.rooms,l);return {...terms,type:row.id,enemy:typeof arenaName==='function'?arenaName(row.id,0):row.name,gmTest:true,gmTestDifficulty:i,randomFoe:true};
}
function kwGmTestView(){
 const L=hubLabel,q=kwGmTestSelection,row=kwGmTestPick(),pool=kwGmTestPool();
 const o=row?kwGmTestEncounter():null,select=(k,options)=>'<select onchange="kwGmTestConfig(\''+k+'\',this.value)">'+options+'</select>',opt=(v,n,selected)=>'<option value="'+logEscape(v)+'"'+(selected?' selected':'')+'>'+logEscape(n)+'</option>';
 const pager='<div class="row missionPager"><button aria-label="Previous" onclick="kwMissionPage(-1)">‹</button><span>'+L('Abenteuer','Adventure','Приключение')+' '+(offers.length+1)+'/'+(offers.length+1)+'</span><button aria-label="Next" onclick="kwMissionPage(1)">›</button></div>';
 const preview=o?'<div class="panel scene missionScene"><img alt="" src="'+battlePortrait(o)+'"><h3>'+logEscape(o.enemy)+' · Lv '+num(o.l)+'</h3><small class="missionDesc">'+logEscape(dungeonBossFlavor(o.type,s.lang))+'</small><div class="missionReward gold">'+num(o.g)+' $ · '+num(o.x)+' XP</div></div>':'';
 return preview+pager+'<div class="panel stack"><b>GM · '+L('Kampftest','Combat test','Тест боя')+'</b><label>'+L('Thema','Theme','Тема')+' '+select('theme',kwGmTestThemes().map(t=>opt(t[0],t[1],t[0]===q.theme)).join(''))+'</label><label>'+L('Gegner','Enemy','Враг')+' '+select('type',pool.map(t=>opt(t.id,typeof arenaName==='function'?arenaName(t.id,0):t.name,t.id===q.type)).join(''))+'</label><button onclick="kwGmTestRandom()">'+L('Zufälliger Gegner','Random enemy','Случайный враг')+'</button><label>'+L('Gegnerlevel','Enemy level','Уровень врага')+' <input type="number" min="1" max="1000" value="'+(q.level??s.level)+'" onchange="kwGmTestConfig(\'level\',this.value)"></label><label>'+L('Schwierigkeit','Difficulty','Сложность')+' '+select('difficulty',[L('Leicht','Easy','Лёгкая'),L('Normal','Normal','Обычная'),L('Schwer','Hard','Сложная')].map((n,i)=>opt(i,n,q.difficulty===i)).join(''))+'</label><small>'+L('Echte Belohnungen. Kein Story-Fortschritt.','Real rewards. No story progression.','Настоящие награды. Без сюжетного прогресса.')+'</small><button class="primary" onclick="start(\'gm-test\')" '+(!o||bagFull()||s.shift||s.travel||!kwCanSpendEnergy(o.cost)?'disabled':'')+'>'+L('Testkampf starten','Start test fight','Начать тестовый бой')+(o&&!kwGmFreeEnergy()?' · ⚡ '+o.cost:'')+'</button></div>';
}
function effectiveDuration(o){return Math.max(1000,Math.round(o.duration*(1-roomBonus(6))*(totals().shrineTravel?.8:1)/1000)*1000)}
function journeyShortcut(){if(s.travel&&Date.now()>=s.travel.end&&!battle?.running&&!bagFull()){closeItem();claimJourney()}else go('Missionen')}
function missionTime(ms){let n=Math.max(0,Math.ceil(ms/1000)),h=Math.floor(n/3600),m=Math.floor(n/60)%60;return (h?h+':'+String(m).padStart(2,'0'):Math.floor(n/60))+':'+String(n%60).padStart(2,'0')}
function missionLabel(de,en,ru){return s.lang==='ru'?ru:s.lang==='en'?en:de}
if(Array.isArray(s.offers)&&s.offers.length===3)offers=s.offers;


function nextKey(){return zones.findIndex((z,i)=>dungeonKeyEligible(s,i)&&!hasDungeonKey(i))}// Independent slot draws; materials are sold one unit at a time.
function shopRarity(n=Math.random()){return n<.008?4:n<.05?3:n<.25?2:n<.60?1:0}
function materialShopPrice(k,state=s){return Math.max(1,Math.round(({scrap:45,bolts:55,rubber:65,tape:50,electronics:125,wire:95,oil:110,precision:260}[k])*(1+Math.min(100,state.level)*.035)*(1-roomBonus(7,state.rooms[7]))))}
function newShopOffer(){if(Math.random()<.24){let m=pick(materialPool(s.level));return {i:{id:uid(),material:m.id,qty:1},premium:false,cost:materialShopPrice(m.id),sold:false}}let i=make(regularBase(),Math.max(1,s.level+pick([-2,-1,0,1,2])),shopRarity());let premium=Math.random()<(i.r>=3?.45:.12);return {i,premium,cost:shopPrice(i,premium),sold:false}}
// One quote function for display and debit; a degressive, bounded time price.
function kwMerchantRemaining(now=Date.now()){const interval=gmShopInterval();return Number.isFinite(interval)?Math.max(0,Math.min(interval,s.shopAt+interval-now)):Infinity}
function kwMerchantRefreshCost(now=Date.now()){if(gmTimeFactor('shop')===0)return 0;const left=kwMerchantRemaining(now);return kwTimeSkipCost(left)}
function shopRoll(free=false,now=Date.now()){
 const cost=free?0:kwMerchantRefreshCost(now);if(s.premium<cost)return false;
 const old={shop:s.shop,shopAt:s.shopAt,premium:s.premium};
 s.shop=Array.from({length:6},()=>newShopOffer());s.shopAt=now;s.premium-=cost;
 if(!save()){Object.assign(s,old);return false}return true;
}
function ensureShop(){if(s.shop.length!==6||kwMerchantRemaining()===0){shopRoll(true);return}let changed=false;for(let k=0;k<6;k++){if(!s.shop[k]?.i||s.shop[k].sold){s.shop[k]=newShopOffer();changed=true}}if(changed)save()}
function shopRefresh(expectedAt,quotedCost){
 if(page!=='Händler'||battle?.running||onboard52||kwGmShopActive())return false;
 const now=Date.now(),cost=kwMerchantRefreshCost(now);
 if(expectedAt!==undefined&&expectedAt!==s.shopAt){render();return false}
 if(quotedCost!==undefined&&cost>quotedCost){render();return false}
 if(!shopRoll(false,now)){render();return false}
 if(cost>0){AudioGame.fx('reroll');AudioGame.npcText('merchantRoll')}render();return true;
}
function kwMerchantTimerLabel(){const L=hubLabel,sec=Math.ceil(kwMerchantRemaining()/1000);return L('Neue Ware in','New stock in','Новые товары через')+' '+Math.floor(sec/60)+':'+String(sec%60).padStart(2,'0')}
function kwMerchantRefreshLabel(cost){const L=hubLabel;return gmTimeFactor('shop')===0?L('GM: kostenlos neu würfeln','GM: free refresh','GM: обновить бесплатно'):L('Alle 6 Angebote neu würfeln','Reroll all 6 offers','Обновить все 6 предложений')+' · '+(cost?cost+' ◆':L('Kostenlos','Free','Бесплатно'))}
// Refresh the visible timer and quote without rebuilding the screen each second.
function kwMerchantClock(){
 if(page!=='Händler'||battle?.running||onboard52||kwGmShopActive()||gmTimeFactor('shop')===0||!$('modal').hidden)return;
 const timer=$('screen').querySelector('.kwMerchantTimer'),button=$('screen').querySelector('.kwMerchantRefresh');if(!timer||!button)return;
 if(kwMerchantRemaining()===0){render();return}
 const cost=kwMerchantRefreshCost(),action='shopRefresh('+s.shopAt+','+cost+')';
 timer.textContent=kwMerchantTimerLabel();
 if(button.getAttribute('onclick')!==action){button.setAttribute('onclick',action);button.textContent=kwMerchantRefreshLabel(cost);if(typeof kwDecorateCrystals==='function')kwDecorateCrystals(button);}
 button.disabled=s.premium<cost;
}
setInterval(kwMerchantClock,1000);
function shopCanBuy(o){return !!o?.i&&!o.sold&&!battle?.running&&s[o.premium?'premium':'gold']>=o.cost&&(isMaterial(o.i)?canAddOneMaterial(o.i.material):inventoryCanReceiveGear(o.i))}
function shopOfferName(o){return isMaterial(o.i)?materialName(o.i.material):name(o.i)}
function shopOfferColor(o){return isMaterial(o.i)?'#b9a77e':qualityColor52(o.i)}
// Normal and GM merchant use the same presentation; each keeps its own offer and purchase path.
function kwMerchantOfferCard(o,k,gm=false){
 const L=hubLabel;
 if(!o?.i||o.sold)return '<div class="shopcell sold"><div class="slot empty">·</div><small>'+L(o?.sold?'Verkauft':'Nicht verfügbar',o?.sold?'Sold':'Unavailable',o?.sold?'Продано':'Недоступно')+'</small><button disabled>—</button></div>';
 const item=o.i,material=isMaterial(item),color=shopOfferColor(o),action=(gm?'kwGmShopDetail':'shopDetail')+'('+k+')',affordable=shopCanBuy(o),label=logEscape(shopOfferName(o)),quality=material?L('Material','Material','Материал'):qualityName52(item);
 return '<div class="shopcell kwMerchantCard'+(affordable?'':' kwOfferUnavailable')+'" style="--kw-offer-color:'+color+'">'+slot(item,action)+'<div class="kwOfferIdentity"><small class="kwOfferQuality" style="color:'+color+'">'+logEscape(quality)+'</small><small class="kwOfferName">'+label+'</small></div><button onclick="'+action+'" class="kwOfferPrice'+(o.premium?' gem':'')+'">'+num(o.cost)+(o.premium?' ◆':' $')+'</button></div>';
}
function kwMerchantView(){
 const L=hubLabel,gm=kwGmShopActive(),free=gmTimeFactor('shop')===0;
 if(!gm)ensureShop();
 const cost=kwMerchantRefreshCost(),timer=gm?L('GM: hochwertige Ausrüstung','GM: high-end equipment','GM: редкая экипировка'):free?L('GM: kostenlose manuelle Aktualisierung','GM: free manual refresh','GM: бесплатное обновление'):kwMerchantTimerLabel();
 const header='<div class="panel shophead kwMerchantHeader"><img class="kwMerchantPortrait" src="'+npcArt[1]+'" alt="KURWA SUPPLIES"><div class="kwMerchantIdentity"><h3>KURWA SUPPLIES</h3><small class="kwMerchantTimer">'+timer+'</small><div class="kwMerchantWallet"><b>$ '+fmt(s.gold)+'</b><b class="gem">◆ '+fmt(s.premium)+'</b></div></div></div>'+kwGmShopControls();
 if(gm)return header+kwGmShopView();
 return header+'<div class="shopgrid grow">'+s.shop.map((o,k)=>kwMerchantOfferCard(o,k)).join('')+'</div><button class="primary kwMerchantRefresh" onclick="shopRefresh('+s.shopAt+','+cost+')" '+(s.premium<cost?'disabled':'')+'>'+kwMerchantRefreshLabel(cost)+'</button>';
}
function buy(k,expectedId){if(!Number.isInteger(k)||k<0||k>=6||battle?.running)return;if(Date.now()-s.shopAt>=gmShopInterval()){shopRoll(true);closeItem();note(hubLabel('Neue Angebote verfügbar.','New offers available.','Доступны новые предложения.'));render();return}let o=s.shop[k];if(!shopCanBuy(o)||(expectedId!==undefined&&expectedId!==o.i.id))return;let label=shopOfferName(o);if(isMaterial(o.i)){if(addMaterial(o.i.material,1)!==1)return}else{if(!inventoryReceiveGear(o.i))return;rememberItem(o.i)}s[o.premium?'premium':'gold']-=o.cost;kwBoardRecord('purchases');s.shop[k]=newShopOffer();AudioGame.fx('cash');AudioGame.npcText('merchantBuy');note(label+' '+hubLabel('gekauft','purchased','куплено'));closeItem();render()}
function shopMaterialDetail(k,o){let i=o.i,m=materialDef(i.material);$('modal').hidden=false;$('modal').innerHTML=`<div class="sheet"><div class="row"><b>${hubLabel('Crafting-Material','Crafting material','Материал для ремесла')}</b><button class="close" onclick="closeItem()">×</button></div><div class="itemintro"><img src="${materialArt(m.id)}"><h3>${materialName(m.id)} ×1</h3></div><p>${hubLabel(...m.d)}</p><small>${hubLabel('Verfügbar','Available','Доступно')}: ${materialCount(m.id)}</small><small>${hubLabel('Ein Stück pro Kauf. Der Slot wird anschließend neu befüllt.','One unit per purchase. The slot is restocked afterwards.','Одна штука за покупку. Затем слот обновляется.')}</small><button class="primary" onclick="buy(${k},'${i.id}')" ${shopCanBuy(o)?'':'disabled'}>${hubLabel('Kaufen','Buy','Купить')} · ${fmt(o.cost)} $</button></div>`}
function shopDetail(k,compare){let o=s.shop[k];if(!o||o.sold)return;if(isMaterial(o.i))return shopMaterialDetail(k,o);let i=o.i;compare=!!s.eq[i.slot]&&(compare??true);$('modal').hidden=false;$('modal').innerHTML=kwItemPanel(i,{kind:'shop',key:k,compare,footer:`<button class="primary" onclick="buy(${k},'${i.id}')" ${shopCanBuy(o)?'':'disabled'}>${hubLabel('Kaufen','Buy','Купить')} · ${fmt(o.cost)} ${o.premium?'◆':'$'}</button>`})}

let dungeonMode='story',dungeonList=true,dungeonPage=0;function selectDungeon(i){if(!zones[i]||(!dungeonReady(i)&&s.d[i]<zones[i][2].length))return;dp=i;dungeonList=false;render()}function dungeonHome(){dungeonList=true;render()}function setDungeonMode(m){if(battle?.running)return;if(!kwFeatureAllowed(m)){kwGate54(kwFeatureLevel(m));return;}dungeonMode=m;dungeonList=true;render()}function towerEnemy(mode='tower'){let event=mode==='event',n=event?(s.eventTower||0):s.tower,floor=1+n,l=1+Math.floor(n*1.45),type=kwCycleFoe(n,foeTypes.length,event?17:37,event?5:15);return {enemy:(typeof arenaName==='function'?arenaName(type,0):foeTypes[type][0])+' · '+hubLabel('Abschnitt','Section','Участок')+' '+floor,type,l,floor,cost:0,g:Math.round((100+l*35)*(1+roomBonus(11))),x:Math.round(35+l*8),tower:true,event,randomFoe:true,variance:1.12}}function dungeonReady(i){return dungeonUnlocked(s,i)}function startJourney(){if(s.travel||s.shift||battle?.running)return;if(bagFull()){note('Rucksack voll – zuerst Platz schaffen.');render();return}let o=offers[mp];if(!o||!spendEnergy(o.cost))return;let duration=effectiveDuration(o);s.travel={o:{...o,duration},start:Date.now(),end:Date.now()+duration};AudioGame.fx('travel');AudioGame.npcText('questStart');note('Unterwegs: '+o.name);render()}
function timeLeft(ms){let n=Math.max(0,Math.ceil(ms/1000));return Math.floor(n/60)+':'+String(n%60).padStart(2,'0')}
function claimJourney(){if(!s.travel||Date.now()<s.travel.end||battle?.running)return;start('travel')}

const FAIRY_TITLE=['Diskothek der 1000 schlechten Entscheidungen','Disco of 1000 Bad Decisions','Дискотека 1000 плохих решений'];
const FAIRY_FLOORS=1000;
// Full-pool deterministic shuffle: retry/reload keeps the same foe, no repeats within a complete cycle.
function kwCycleFoe(n,count,step=37,offset=7){
 if(count<=1)return 0;const gcd=(a,b)=>b?gcd(b,a%b):a;while(gcd(step,count)!==1)step++;
 return ((Math.max(0,Math.floor(n))*step+offset)%count+count)%count;
}
function fairyProgress(state=s){return Math.max(0,Math.min(FAIRY_FLOORS,Math.floor(Number(state.fairyTower)||0)))}
function fairyLevel(f){const n=Math.max(0,f-1);return Math.round(50+5*n+405*(n/99)**1.55)}
function kwFairyEncounter(state=s){let floor=fairyProgress(state)+1;if(floor>FAIRY_FLOORS)return null;let l=fairyLevel(floor),type=kwCycleFoe(floor-1,foeTypes.length,43,7);return {fairy:true,tower:true,event:false,floor,l,type,enemy:foeTypes[type][0],cost:0,g:Math.round(180+l*65),x:Math.round(90+l*22),variance:1.18+.002*floor,eliteRank:Math.min(10,1+Math.floor((floor-1)/100))};}
function fairyEnemy(){const o=kwFairyEncounter(s);if(o)o.enemy=arenaName(o.type,0);return o}
const KW_VIP_IDENTITY={"200":["Momo Doublé – Der letzte Einlass","Momo Doublé – The Final Entry","Момо Дубле — последний вход","Seit zwanzig Jahren steht er an derselben Tür. Der Laden dahinter hat längst geschlossen. Reinkommen tut trotzdem keiner.","He's been guarding the same door for twenty years. The club closed long ago. Nobody gets in anyway.","Двадцать лет стоит у одной двери. Клуб давно закрылся. Но внутрь всё равно никто не попадёт."],"0":["B-800 – Die letzte Direktive","B-800 – The Final Directive","Б-800 — последняя директива","Seit vierzig Jahren auf der Suche nach einer gültigen Prüfplakette. Der letzte Prüfingenieur hat inzwischen gekündigt.","Has been looking for a valid inspection sticker for forty years. The last inspector has since resigned.","Сорок лет ищет действующий талон техосмотра. Последний инспектор уже уволился."],"2":["B-1000 – Mimetische Legierung","B-1000 – Mimetic Alloy","Б-1000 — миметический сплав","Eine wandelbare Maschine mit einem unlösbaren Problem: Die Hausverwaltung berechnet ihr jede neue Form als zusätzlichen Bewohner.","A shape-shifting machine with one unsolvable problem: management charges every new form as an additional tenant.","Машина меняет форму, но не может решить одну проблему: управляющая компания считает каждую форму новым жильцом."],"3":["Red Raymond – Der Concierge des Verbrechens","Red Raymond – The Concierge of Crime","Ред Рэймонд — консьерж преступного мира","Kennt jeden Schuldner zwischen Moskau und Mallorca. Seine schwarze Liste enthält Staatsfeinde, Oligarchen und Menschen, die Einkaufswagen ohne Chip zurücklassen.","Knows every debtor between Moscow and Mallorca. His blacklist includes enemies of the state, oligarchs and people who abandon shopping carts without a token.","Знает каждого должника между Москвой и Майоркой. В его чёрном списке враги государства, олигархи и люди, бросающие тележки без жетона."],"4":["Demba Zuno – Der Stoiker","Demba Zuno – The Stoic","Демба Зуно — стоик","Hat seit 2014 keinen unnötigen Satz gesprochen. Wenn Raymond sagt, dass alles unter Kontrolle ist, kontrolliert Demba vorsichtshalber noch einmal alles.","Has not uttered an unnecessary sentence since 2014. When Raymond says everything is under control, Demba checks everything again, just in case.","С 2014 года не произнёс ни одной лишней фразы. Когда Рэймонд говорит, что всё под контролем, Демба на всякий случай проверяет всё ещё раз."],"5":["John Slick – Der letzte Hotelgast","John Slick – The Last Hotel Guest","Джон Слик — последний постоялец","Wollte eigentlich nur seine Kaution zurück. Seitdem haben drei Hotels geschlossen und die Rezeption arbeitet ausschließlich im Homeoffice.","He only wanted his deposit back. Three hotels have closed since then, and reception now works exclusively from home.","Он всего лишь хотел вернуть залог. С тех пор закрылись три отеля, а стойка регистрации работает исключительно удалённо."],"6":["Ron Ramlow – Herr der Schrebergärten","Ron Ramlow – Lord of the Allotments","Рон Рамлоу — повелитель дач","Ein Veteran, der endlich seine Ruhe wollte. Der Kleingartenverein hat ihm jedoch den falschen Zaun genehmigt.","A veteran who finally wanted peace. The allotment association approved the wrong fence.","Ветеран хотел наконец покоя. Но садовое товарищество согласовало ему не тот забор."],"7":["Rocco Balbon – Treppenhaus-Champion","Rocco Balbon – Stairwell Champion","Рокко Бальбон — чемпион лестничной клетки","Seine größte Stärke ist das Wiederaufstehen. Der Aufzug im siebten Stock ist seit 1982 außer Betrieb.","His greatest strength is getting back up. The seventh-floor elevator has been out since 1982.","Его главная сила — снова вставать. Лифт на седьмой этаж не работает с 1982 года."],"8":["Marius Cobran – Cobra vom Ordnungsamt","Marius Cobran – Municipal Cobra","Мариус Кобран — кобра муниципалитета","Ein wortkarger Einzelgänger mit einem kompromisslosen Pflichtgefühl.","A solitary man of few words and an uncompromising sense of duty.","Немногословный одиночка с бескомпромиссным чувством долга."],"10":["Charles Nuss – Endgegner der Physik","Charles Nuss – Final Boss of Physics","Чарльз Нусс — финальный босс физики","Naturgesetze gelten für ihn als unverbindliche Empfehlungen. Die Schwerkraft hat einen Beschwerdeantrag gestellt.","The laws of physics are nonbinding recommendations to him. Gravity has filed a complaint.","Законы физики для него лишь необязательные рекомендации. Гравитация подала жалобу."],"12":["Bruce Lenz – Philosoph des Hinterhofs","Bruce Lenz – Backyard Philosopher","Брюс Ленц — философ двора","Präzision, Selbstkontrolle und Anpassungsfähigkeit. Nur seine Wasserrechnung widersetzt sich der Philosophie.","Precision, self-control and adaptability. Only his water bill defies the philosophy.","Точность, самоконтроль и гибкость. Лишь счёт за воду противоречит философии."],"107":["Kodexjäger – Ältester","Codehunter – Elder","Охотник кодекса — старейшина","Ein uralter Krieger, der jedes Duell als Prüfung der Ehre betrachtet.","An ancient warrior who regards every duel as a test of honor.","Древний воин, считающий каждый поединок испытанием чести."],"117":["Dunkelphasenwesen – Alptraum","Darkphase Entity – Nightmare","Тёмнофазная сущность — кошмар","Eine Anomalie, die sich nicht an die Gesetze menschlicher Wahrnehmung hält.","An anomaly that defies the laws of human perception.","Аномалия, неподчиняющаяся законам человеческого восприятия."],"118":["Isaac Klempke – Der letzte Hausmeister","Isaac Klempke – The Last Janitor","Айзек Клемпке — последний завхоз","Wurde wegen eines defekten Sicherungskastens auf eine Raumstation geschickt. Die Bewohner sind inzwischen etwas seltsam. Der Reparaturauftrag ist weiterhin offen.","Sent to a space station to fix a faulty fuse box. The residents have become somewhat strange. The repair ticket remains open.","Его отправили на космическую станцию чинить щиток. Обитатели стали немного странными. Заявка на ремонт всё ещё открыта."],"128":["Restkörper – Regenerator","Remnant – Regenerator","Остаточное тело — регенератор","Die Aufzeichnungen melden wiederholte Vernichtung. Die Lebenssignatur kehrt dennoch zurück.","The logs report repeated destruction. The life signature keeps returning.","Журналы сообщают о неоднократном уничтожении. Жизненная сигнатура возвращается."]};
const KW_VIP_COOLDOWN=600000,KW_VIP_IDS=[200,8,6,7,128,0,107,10,2,12,117,118,4,5,3],KW_VIP_LEGACY_IDS=[200,4,0,8,10,118,2,6,7,12,107,117,128,5,3];let kwVipPage=0,kwDiscoVip=false;
function kwVipState(state=s){if(!state.vipLounge||typeof state.vipLounge!=='object'||Array.isArray(state.vipLounge))state.vipLounge={};return state.vipLounge}
function kwVipRecord(id,state=s){const all=kwVipState(state);return all[id]??=( {wins:0,ready:0} )}
// Preserve old rank-3 access by stable boss ID, not by the new list position.
function kwVipMigrateAccess(state=s){
 const all=kwVipState(state),first=kwVipRecord(200,state);
 if(first.accessVersion!==2){
  for(const id of KW_VIP_LEGACY_IDS){kwVipRecord(id,state).unlocked=true;if(!(Number(all[id].wins)>=3))break}
  for(const id of KW_VIP_IDS)if(Number(all[id]?.wins)>0)kwVipRecord(id,state).unlocked=true;
  first.accessVersion=2;
 }
 return all;
}
function kwVipUnlocked(id,state=s){
 const index=KW_VIP_IDS.indexOf(id);if(index<0)return false;const all=kwVipMigrateAccess(state);
 if(index===0||all[id]?.unlocked===true||Number(all[id]?.wins)>0||Number(all[KW_VIP_IDS[index-1]]?.wins)>0){kwVipRecord(id,state).unlocked=true;return true}
 return false;
}
function kwVipLockLabel(id,state=s){const previous=KW_VIP_IDS[KW_VIP_IDS.indexOf(id)-1],name=previous===undefined?'':hubLabel(...KW_VIP_IDENTITY[previous].slice(0,3));return hubLabel('Gesperrt: '+name+' · 1 Sieg','Locked: '+name+' · 1 win','Закрыто: '+name+' · 1 победа')}
function kwVipEncounter(id,state=s){if(!KW_VIP_IDS.includes(id))return null;const type=id===200?KW47_FOE_START+KW_ACTION26_START+13:id>=100?KW_HORROR26_START+id-100:KW47_FOE_START+KW_ACTION26_START+id,r=kwVipRecord(id,state),wins=Math.max(0,Math.floor(Number(r.wins)||0)),l=Math.round(65+8*wins+4*wins**1.2);return {vip:true,vipId:id,tower:true,event:false,floor:wins+1,l,type,enemy:KW_VIP_IDENTITY[id]?hubLabel(...KW_VIP_IDENTITY[id].slice(0,3)):foeTypes[type][0],cost:0,g:Math.round(400+l*90),x:Math.round(150+l*30),variance:1.80+Math.min(1.3,wins*.02),eliteRank:10}}
function kwVipLeft(id,state=s,now=Date.now()){return Math.max(0,(Number(kwVipRecord(id,state).ready)||0)-now)}
function kwVipDuration(state=s){const factor=typeof s!=='undefined'&&state===s&&typeof gmTimeFactor==='function'?gmTimeFactor('vip'):1;return Math.round(KW_VIP_COOLDOWN*factor)}
function kwVipResetTimers(state=s){const all=kwVipState(state);for(const id of KW_VIP_IDS)if(all[id]&&typeof all[id]==='object')all[id].ready=0;}
function kwVipBegin(o,state=s,now=Date.now()){if(!o?.vip||state.level<50||!kwVipUnlocked(o.vipId,state)||kwVipLeft(o.vipId,state,now))return false;const r=kwVipRecord(o.vipId,state);r.ready=now+kwVipDuration(state);r.attempts=Math.max(Number(r.attempts)||0,Number(r.wins)||0)+1;o.vipSeed=(Math.floor(Math.random()*4294967296)^Math.imul(r.attempts,2654435761)^Math.floor(now))>>>0;return true}
function kwVipFinish(o,won,state=s,now=Date.now()){if(!o?.vip)return;kwVipMigrateAccess(state);const r=kwVipRecord(o.vipId,state);r.ready=now+kwVipDuration(state);r.lastOutcome=won?'win':'loss';if(won&&r.wins===o.floor-1){r.wins++;r.unlocked=true;const next=KW_VIP_IDS[KW_VIP_IDS.indexOf(o.vipId)+1];if(next!==undefined)kwVipRecord(next,state).unlocked=true}if(!won)r.losses=(Number(r.losses)||0)+1}
function kwDiscoTab(v){if(battle?.running)return;kwDiscoVip=!!v;render()}
function kwVipPageMove(n){kwVipPage=(kwVipPage+n+KW_VIP_IDS.length)%KW_VIP_IDS.length;render()}
function kwVipView(){const id=KW_VIP_IDS[kwVipPage],o=kwVipEncounter(id),left=kwVipLeft(id),r=kwVipRecord(id),locked=!kwVipUnlocked(id),L=hubLabel;return '<div class="panel scene fairyScene kwEncounterScene"><h3>'+L('VIP-Lounge · Unikat-Bosse','VIP lounge · Unique bosses','VIP-зал · Уникальные боссы')+'</h3><img src="'+battlePortrait(o)+'" alt="">'+kwDungeonPreview(o,'vip')+'<small class="gold">'+logEscape(L(...KW_VIP_MECHANICS[id].slice(0,3)))+'</small><small>'+logEscape(L(...KW_VIP_MECHANICS[id].slice(3,6)))+'</small><small class="gold">'+L('Besiegt','Defeated','Побеждено')+': '+r.wins+' · '+L('Signaturbeute','Signature loot','Особая добыча')+'</small></div><div class="row kwDungeonPager"><button onclick="kwVipPageMove(-1)">‹</button><small>'+(kwVipPage+1)+'/'+KW_VIP_IDS.length+'</small><button onclick="kwVipPageMove(1)">›</button></div><div class="row kwDungeonPager kwEncounterActions"><button id="kwVipFight" class="primary" onclick="start(\'vip\')" '+(locked||left||bagFull()?'disabled':'')+'>'+(locked?logEscape(kwVipLockLabel(id)):left?L('Cooldown','Cooldown','Перезарядка')+' · '+timeLeft(left):bagFull()?L('Rucksack voll','Backpack full','Рюкзак полон'):L('VIP herausfordern','Challenge VIP','Вызвать VIP'))+'</button></div>'}
function kwVipClock(){if(page!=='Dungeons'||dungeonMode!=='fairy'||!kwDiscoVip||battle?.running)return;const b=$('kwVipFight');if(!b)return;const id=KW_VIP_IDS[kwVipPage],left=kwVipLeft(id),locked=!kwVipUnlocked(id);b.disabled=locked||!!left||bagFull();b.textContent=locked?kwVipLockLabel(id):left?hubLabel('Cooldown','Cooldown','Перезарядка')+' · '+timeLeft(left):bagFull()?hubLabel('Rucksack voll','Backpack full','Рюкзак полон'):hubLabel('VIP herausfordern','Challenge VIP','Вызвать VIP')}
setInterval(kwVipClock,1000);
// Shared encounter preview: keep current stage, opponent, flavor and rewards.
function kwDungeonPreviewName(o){const suffix=' · '+hubLabel('Abschnitt','Section','Участок')+' '+o.floor;return o.enemy.endsWith(suffix)?o.enemy.slice(0,-suffix.length):o.enemy}
function kwDungeonPreviewFlavor(o){
 if(o.vip&&KW_VIP_IDENTITY[o.vipId])return hubLabel(...KW_VIP_IDENTITY[o.vipId].slice(3,6));
 if(o.tower&&!o.event&&!o.fairy&&!o.randomFoe&&!o.vip){
  const lines=[['Bewacht den Eingang zum Abgrund. Ohne Genehmigung kommt niemand vorbei.','Guards the entrance to the abyss. Nobody passes without permission.','Охраняет вход в бездну. Без разрешения никто не пройдёт.'],['Regiert seine Etage mit eiserner Hausordnung und fragwürdigen Vorschriften.','Rules his floor with iron house rules and questionable regulations.','Правит своим этажом по железным и сомнительным правилам.'],['Hat das Treppenhaus zu seinem persönlichen Herrschaftsgebiet erklärt.','Declared the stairwell his personal domain.','Объявил лестничную клетку своими владениями.'],['Der Lift ist seit Jahren außer Betrieb. Beschwerden werden persönlich entgegengenommen.','The lift has been out of order for years. Complaints are handled personally.','Лифт не работает много лет. Жалобы принимает лично.']];
  return hubLabel(...lines[(o.floor-1)%lines.length]);
 }
 return dungeonBossFlavor(o.type,s.lang);
}
function kwDungeonPreview(o,mode){
 const stage=mode==='vip'?hubLabel('VIP-Rang','VIP rank','VIP-ранг')+' '+o.floor:mode==='fairy'?hubLabel('Runde','Round','Раунд')+' '+o.floor+'/'+FAIRY_FLOORS:mode==='event'?hubLabel('Welle','Wave','Волна')+' '+o.floor:hubLabel('Abschnitt','Section','Участок')+' '+o.floor;
 return `<div class="kwEncounterInfo"><h4>${logEscape(kwDungeonPreviewName(o))} <span>· Lv ${num(o.l)}</span></h4><p class="kwEncounterFlavor">${logEscape(kwDungeonPreviewFlavor(o))}</p><b class="kwEncounterStage">${stage}</b><p class="gold kwEncounterReward">${num(o.g)} $ · ${num(o.x)} XP</p>${mode==='event'&&s.eventBest?'<small>'+hubLabel('Beste Serie','Best streak','Лучшая серия')+': '+num(s.eventBest)+'</small>':''}</div>`;
}
function kwDungeonActions(action,label,disabled=false){
 return `<div class="row kwDungeonPager kwEncounterActions"><button class="primary" onclick="start('${action}')" ${disabled?'disabled':''}>${label}</button></div>`;
}
function fairyView(){const tabs='<div class="row mode"><button class="'+(!kwDiscoVip?'active':'')+'" onclick="kwDiscoTab(false)">'+hubLabel('Tanzfläche','Dance floor','Танцпол')+'</button><button class="'+(kwDiscoVip?'active':'')+'" onclick="kwDiscoTab(true)">VIP Lounge</button></div>';if(kwDiscoVip)return tabs+kwVipView();let n=fairyProgress(),o=fairyEnemy(),title=hubLabel(...FAIRY_TITLE),done=!o,locked=s.level<50;return tabs+`<div class="panel scene fairyScene kwEncounterScene"><h3>${title}</h3><img src="${o?battlePortrait(o):enemyArt(75)}" alt="">${done?`<b class="gold">${hubLabel('Der DJ hat Hausverbot!','The DJ is banned!','Диджею запретили вход!')}</b><small>${FAIRY_FLOORS}/${FAIRY_FLOORS}</small>`:kwDungeonPreview(o,'fairy')}<div class="bar fairyBar" role="progressbar" aria-label="${hubLabel('Fortschritt','Progress','Прогресс')}" aria-valuenow="${n}" aria-valuemin="0" aria-valuemax="${FAIRY_FLOORS}"><i style="width:${100*n/FAIRY_FLOORS}%"></i></div></div>`+kwDungeonActions('fairy',done?hubLabel('Abgeschlossen','Completed','Завершено'):locked?hubLabel('Freigabe ab Stufe 50','Unlocks at level 50','Доступ с уровня 50'):bagFull()?hubLabel('Rucksack voll','Backpack full','Рюкзак полон'):hubLabel('Herausfordern','Challenge','Вызвать'),done||locked||bagFull())}

function gearDropBaseChance(o){if(o.vip)return .60;if(o.fairy)return o.floor%10===0?.45:.16;if(o.eliteRank)return o.eliteRank===10?.45:.30;if(o.d!==undefined)return (o.storyFinal||o.bossIndex===(zones[o.d]?.[2]?.length??0)-1)?.45:.30;if(o.event)return .08;if(o.tower)return .08;return o.cost===15?.22:o.cost===10?.14:.08}
function bossLootMinimum(o,state=s){if(o.vip)return 5;if(o.fairy)return o.floor%10===0?5:3;if(o.eliteRank)return o.eliteRank===10?5:Math.min(4,2+Math.floor(o.eliteRank/4));if(o.fairy)return o.floor%10===0?5:3;if(o.tower)return o.floor%25===0&&o.l>=27?5:2;if(o.d!==undefined){let z=zones[o.d],final=o.storyFinal||state.d[o.d]>=z[2].length;return final?(o.d>=5?5:3):2}return o.difficulty===1.34?1:0}function logEscape(t){return String(t).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));}
function kwCombatLogText(t){return String(t).replace(/<span class="num" title="[^"]*">([^<]*)<\/span>/g,'$1').replace(/\s+greift an\s*(?:→|->|⇒)\s*/g,' trifft ').replace(/\s+attacks\s*(?:→|->|⇒)\s*/g,' hits ').replace(/\s+атакует\s*(?:→|->|⇒)\s*/g,' попадает по ').replace(/\s*(?:→|->|⇒|⟶|➜)\s*/g,' · ').replace(/\s*·\s*(KRITISCH!|CRITICAL!|КРИТ!)$/i,(_,k)=>' ('+({'KRITISCH!':'Krit','CRITICAL!':'Crit','КРИТ!':'Крит'}[k.toUpperCase()]||k)+')')}
function kwCombatLogName(name){return String(name||'').split(' – ')[0]}
function battleLog(b,t,kind="system",reward=false,meta={}){
 b.records??=[];const raw=String(t),name=b.o?.enemy,short=name?kwCombatLogName(name):'',line=kind==='speech'?raw:kwCombatLogText(raw);
 const record={reward,t:name&&short!==name?line.split(name).join(short):line,kind,turn:b.turn};
 record.group=meta.group||kwFightLogGroup(record);
 b.records.push(record);if(b.records.length>1500)b.records.splice(0,b.records.length-1500);
}
function bossText(b,stage){let robot=typeof kwSchrotFoe==='function'&&kwSchrotFoe(b.o.type);if(robot&&!b.o.rival)return hubLabel(...robot.slice(7,10));let cross=CROSS_FOES[b.o.type-CROSS_FOE_START];if(cross&&b.o.d===undefined&&stage===0)return cross[3];let r=RETRO_MEMES[b.o.type-RETRO_FOE_START];if(r&&b.o.d===undefined)return r[3][stage][s.lang==='en'?1:s.lang==='ru'?2:0];let m=MEME_FOES[b.o.type-MEME_START];if(m)return m[10+stage];return stage===0?pick(["Du hast die Hausordnung verletzt!","Jetzt wird abgerechnet!","Meine Geduld ist abgelaufen!"]):stage===1?"Verteidigungsphase!":"Jetzt ist Schluss mit lustig!";}
const KW_LOG_GROUPS=['dialogue','combat','effects','healing'];
const KW_LOG_PREF='kurvflict.combatLog.filters.v1';
function kwFightLogGroup(r){return r.group||(r.kind==='speech'?'dialogue':r.kind==='healing'?'healing':r.kind==='critical'&&/(?: trifft | hits | попадает по )/.test(r.t)||r.reward||['outgoing','incoming','system'].includes(r.kind)?'combat':'effects')}
function kwFightLogNormalize(value){const a=Array.isArray(value)?KW_LOG_GROUPS.filter(k=>value.includes(k)):[];return a.length?a:KW_LOG_GROUPS.slice()}
function kwFightLogFilter(b){if(b?.logFilters)return kwFightLogNormalize(b.logFilters);let stored;try{stored=JSON.parse(localStorage.getItem(KW_LOG_PREF)||'null')}catch{}return kwFightLogNormalize(stored)}
function kwFightLogTabs(b){
 const active=kwFightLogFilter(b),L=hubLabel;
 return '<div class="kwFightLogTabs" role="group" aria-label="'+L('Protokollfilter','Log filters','Фильтры журнала')+'">'+[['all',L('Alle','All','Все')],['combat',L('Kampf','Combat','Бой')],['effects',L('Effekte','Effects','Эффекты')],['healing',L('Heal','Heal','Лечение')],['dialogue',L('Dialog','Dialog','Диалог')]].map(([k,n])=>{const on=k==='all'?active.length===KW_LOG_GROUPS.length:active.includes(k);return '<button type="button" class="'+(on?'active':'')+'" data-log-tab="'+k+'" aria-pressed="'+on+'" onclick="kwFightLogSetFilter(\''+k+'\')">'+n+'</button>'}).join('')+'</div>';
}
function kwFightLogAtEnd(el){return !el||el.scrollTop>=Math.max(0,el.scrollHeight-el.clientHeight)}
function kwFightLogSetFilter(k){
 if(!battle||!['all',...KW_LOG_GROUPS].includes(k))return;
 let active=kwFightLogFilter(battle);
 active=k==='all'?KW_LOG_GROUPS.slice():active.length===KW_LOG_GROUPS.length?[k]:kwFightLogNormalize(active.includes(k)?active.filter(x=>x!==k):[...active,k]);
 battle.logFilters=active;try{localStorage.setItem(KW_LOG_PREF,JSON.stringify(active))}catch{}
 for(const el of document.querySelectorAll('.raidRecent,.raidArchive')){const follow=kwFightLogAtEnd(el),top=el.scrollTop;el.dataset.logFilter=active.join(' ');el.scrollTop=follow?el.scrollHeight:top}
 for(const el of document.querySelectorAll('.kwFightLogTabs>[data-log-tab]')){const on=el.dataset.logTab==='all'?active.length===KW_LOG_GROUPS.length:active.includes(el.dataset.logTab);el.classList.toggle('active',on);el.setAttribute('aria-pressed',String(on))}
}
function kwFightLogAttrs(b){return 'data-log-filter="'+kwFightLogFilter(b).join(' ')+'"'}
function showFightLog(){if(!battle)return;$("modal").hidden=false;$("modal").innerHTML=`<div class="sheet raidFull"><div class="row raidLogHead"><b>${hubLabel("Kampfprotokoll","Combat log","Журнал боя")}</b>${kwFightLogTabs(battle)}<button class="close" onclick="closeItem()">×</button></div><div class="raidArchive" ${kwFightLogAttrs(battle)}>${battle.records.map(logRow).join("")}</div></div>`;}
function logRow(r){return `<div class="raidLine ${r.kind}" data-log-group="${kwFightLogGroup(r)}"><small>R${Math.max(1,Math.ceil(r.turn/2))}</small><span>${logEscape(r.kind==='speech'?String(r.t):kwCombatLogText(r.t))}</span></div>`;}
function showCombatStats(){const p=totals(),L=hubLabel,rows=combatMods.map(m=>({name:combatLabel(m),value:p[m[0]]||0,cap:m[4]})),card=({name,value,cap})=>`<div class="kwCombatValueCard ${value>0?'isActive':''}"><div class="row"><span>${name}</span><b>${combatPct(value)}</b></div><div class="bar" aria-label="${name}"><i style="width:${clamp(value/cap*100,0,100)}%"></i></div><small>${L('Maximum','Maximum','Максимум')} ${combatPct(cap)}</small></div>`;$('modal').hidden=false;$('modal').innerHTML=`<div class="sheet combatSheet"><div class="row"><b>${L('Spezielle Kampfwerte','Special combat stats','Особые параметры боя')}</b><button class="close" onclick="closeItem()">×</button></div><small class="weaponScaling">${weaponClassLabel(p.weaponClass)}</small><div class="kwCombatValueGrid">${[{name:L('Kritchance','Critical chance','Шанс крита'),value:p.crit,cap:.5},{name:L('Ausweichen','Dodge','Уклонение'),value:p.dodge,cap:.5},...rows.sort((a,b)=>(b.value>0)-(a.value>0))].map(card).join('')}</div><small>${L('Regeneration erfolgt einmal pro Runde. Konter lösen keine weiteren Konter aus. Heilung nur solange du lebst.','Regeneration occurs once per round. Counters cannot chain. Healing only while alive.','Регенерация раз за раунд. Контратаки не запускают другие контратаки. Лечение только пока герой жив.')}</small></div>`}
function fightEffect(b,k,turns){b.effects[k]=Math.max(b.effects[k]||0,turns);}
function kwCombatDamage(atk,armor,level,variance,critical,rage,criticalBonus=0){return Math.max(1,Math.round(atk*(1-reduction(armor,level))*variance*(critical?1.75+criticalBonus:1)*rage))}
// Shared elemental proc runtime: PvE and symmetric simulated arena use these helpers.
function kwWeaponEffectsLabel(id){if(id==='shrineDouble')return hubLabel('Doppelschlag des Klempners','Plumber’s double strike','Двойной удар сантехника');if(id==='shrineStrike')return hubLabel('Dreifachspülung','Triple flush','Тройной смыв');if(id==='shrineWard')return hubLabel('Dichtung der letzten Mahnung','Seal of the final notice','Прокладка последнего предупреждения');const row=KW_WEAPON_AFFIXES.find(x=>x[0]===id);return row?hubLabel(...row[5]):id==='bleed'?hubLabel('Blutung','Bleed','Кровотечение'):id==='leech'?hubLabel('Lebensraub','Life leech','Вампиризм'):hubLabel('Schwächung','Weaken','Ослабление')}
function kwWeaponProc(stats,damage,source,target,random=Math.random){
 const events=[];let extra=0,heal=0;if(!(damage>0)||source.epicSilence?.turns)return {extra,heal,events};
 for(const [id,key] of KW_WEAPON_AFFIXES){const chance=Number(stats?.[key])||0;if(chance<=0||random()>=chance)continue;
  if(id==='poison'||id==='fire'){const turns=id==='poison'?3:2,power=Math.max(1,Math.round(damage/kwMarkerDamageFactor(source,target)*(id==='poison'?.08:.14)));const old=target[id];target[id]={turns:Math.max(turns,old?.turns||0),power:Math.max(power,old?.power||0)};}
  else if(id==='frost'||id==='shadow')target[id]={turns:2};
  else if(id==='lightning')extra+=Math.max(1,Math.round(damage*.20));
  else if(id==='holy')heal+=Math.max(1,Math.round(damage*.15));
  else if(id==='arcane')source.arcane={turns:2};
  events.push(id);
 }return {extra,heal,events};
}
function kwWeaponDot(fx){let events=[];for(const id of ['poison','fire']){const st=fx[id];if(!st?.turns)continue;events.push([id,Math.max(1,Math.round(st.power*kwMarkerPendingFactor(fx)))]);if(--st.turns<=0)delete fx[id];}return events}
function kwWeaponDecay(fx){for(const id of ['frost','shadow','arcane'])if(fx[id]&&--fx[id].turns<=0)delete fx[id]}
// Adjust the actual dodge roll against the attacker's level.
function kwDodgeAgainst(chance,defenderLevel,attackerLevel){const d=Math.max(0,Math.min(.5,Number(chance)||0)),delta=(Number(attackerLevel)||Number(defenderLevel)||1)-(Number(defenderLevel)||Number(attackerLevel)||1);return Math.min(.5,delta>0?d/(1+.05*delta):d*(1-.025*delta))}
function kwWeaponDodge(chance,fx){return (chance||0)*(fx.frost?.turns>0?.5:1)*(fx.epicSlow?.turns>0?.6:1)*kwMarkerDodgeFactor(fx)}
function kwWeaponAttack(atk,fx){return atk*(fx.frost?.turns>0?.90:1)*(fx.epicSlow?.turns>0?.65:1)*kwMarkerAttackFactor(fx)}
function kwWeaponIncoming(damage,fx,stats){
 let n=damage*kwMarkerIncomingFactor(fx);
 if(fx.shadow?.turns)n*=1.10;
 if(fx.arcane?.turns){n*=.85;delete fx.arcane}
 if(stats?.shrineWard&&!fx.shrineWardUsed){n*=.75;fx.shrineWardUsed=true}
 return Math.max(1,Math.round(n));
}
function kwShrineStrike(stats,damage,fx){
 if(!stats.shrineStrike||!damage)return 0;
 fx.shrineHits=(fx.shrineHits||0)+1;
 return fx.shrineHits%3===0?Math.max(1,Math.round(damage*.22)):0;
}
// One shared combat-local cooldown for the set and epic enchantment.
// Isaac: shared, combat-local Marker lifecycle. One full round = two actions.
const KW_MARKER_STAGES=[['Dormant Marker','Dormant Marker','Спящий Маркер'],['Stasis Resonance','Stasis Resonance','Резонанс стазиса'],['Reality Distortion','Reality Distortion','Искажение реальности'],['Critical Corruption','Critical Corruption','Критическое заражение'],['MAKE US WHOLE','MAKE US WHOLE','СДЕЛАЙ НАС ЕДИНЫМ']];
const KW_MARKER_ART={nicole:'./assets/vip/nicole-hallucination.webp',scene:'./assets/vip/marker-encounter-scene.webp',icon:'./assets/vip/icons/marker-infection-icon.webp'};
function kwMarkerEncounter(b){return b.o?.vip&&b.o.vipId===118}
function kwMarkerState(b,fx){
 if(!kwMarkerEncounter(b))return null;
 const m=b.marker??={percent:0,active:false,start:0,end:0,ready:0,stored:0};
 fx[1].markerBoss=m;fx[0].markerTarget=m;return m;
}
function kwMarkerTier(m){return Math.min(4,Math.floor((m?.percent||0)/25))}
function kwMarkerRound(m,turn){return m?.active?Math.floor((turn-1-m.start)/2)+1:0}
function kwMarkerGain(m,n){if(m&&!m.active&&!m.cooling)m.percent=Math.min(100,m.percent+n)}
function kwMarkerInfection(fx){return !!fx?.markerTarget?.active}
function kwMarkerAttackFactor(fx){return kwMarkerInfection(fx)?.75:1}
function kwMarkerIncomingFactor(fx){return kwMarkerInfection(fx)?1.15:1}
function kwMarkerDodgeFactor(fx){return kwMarkerInfection(fx)?.70:1}
function kwMarkerHealFactor(fx){return kwMarkerInfection(fx)?.50:1}
function kwMarkerDamageFactor(source,target){return kwMarkerAttackFactor(source)*kwMarkerIncomingFactor(target)}
function kwMarkerPendingFactor(target){return target?.markerBoss?.active?.75:kwMarkerIncomingFactor(target)}
function kwMarkerStorageCap(m,atk){return Math.max(0,Math.floor((atk||0)*(kwMarkerTier(m)>=2?1.5:1)))}
function kwMarkerDue(b,m){return !!m&&!m.active&&m.percent>=100&&b.h>0&&b.e>0}
function kwMarkerBefore(b,fx){
 const m=kwMarkerState(b,fx);if(!m)return;
 if(m.cooling&&b.turn>=m.ready)m.cooling=false;
 if(!kwMarkerDue(b,m))return;
 // Suspend (not consume) the current signature and resume its remaining actions afterwards.
 const state=b.vipSignatureState;
 if(state?.key&&b.turn<state.end&&fx[1].vipSignature){m.suspended=fx[1].vipSignature;state.end+=10;m.suspended.end+=10;state.markerSuspended=true;delete fx[1].vipSignature}
 else if(state?.key&&b.turn>=state.end){state.ready=state.end+2;state.key=null;delete fx[1].vipSignature}
 delete fx[1].isaacFollow;fx[1].isaacHits=0;m.active=true;m.start=b.turn;m.end=b.turn+10;m.stored=0;b.vipSceneVisual=null;return true;
}
function kwMarkerAfter(b,fx){
 const m=b.marker;if(!m)return;
 if(b.h<=0||b.e<=0){m.active=false;m.percent=0;m.stored=0;delete m.suspended;delete fx[0].markerTarget;delete fx[1].markerBoss;delete b.markerVisual;if(b.vipSignatureState?.markerSuspended){delete b.vipSignatureState.markerSuspended;b.vipSignatureState.key=null}return}
 if(m.active&&b.turn>=m.end){m.active=false;m.percent=0;m.stored=0;m.cooling=true;m.ready=b.turn+16;
  if(m.suspended){fx[1].vipSignature=m.suspended;delete m.suspended;delete b.vipSignatureState.markerSuspended}
 }
}
function kwMarkerGuard(a,b,damage,turn,emit){
 const m=b.weaponFx.markerBoss;if(kwMarkerRound(m,turn)!==3||damage<=0)return damage;
 const blocked=Math.min(Math.floor(damage*.40),Math.max(0,kwMarkerStorageCap(m,b.stats.atk)-m.stored));
 m.stored+=blocked;if(blocked)emit('markerKinesis',1,blocked);return damage-blocked;
}
function kwMarkerStart(a,b,turn,emit){
 const m=a.weaponFx.markerBoss;if(kwMarkerRound(m,turn)===2&&a.hp>0&&b.hp>0&&!kwControlBegin(a.weaponFx)&&!a.weaponFx.epicSilence?.turns)kwControlApply(b,'epicFreeze',turn,1,(id,side,n)=>emit(id==='epicFreeze'?'markerStasis':id,side,n));
}
function kwMarkerHit(a,b,damage,crit,turn,emit){
 const m=a.weaponFx.markerBoss;if(crit&&b.weaponFx.markerBoss)kwMarkerGain(b.weaponFx.markerBoss,5);
 if(!m)return;kwMarkerGain(m,4+(crit?8:0));
 if(!m.active||a.hp<=0||b.hp<=0||a.weaponFx.epicSilence?.turns)return;
 const r=kwMarkerRound(m,turn);let bonus=r===2?damage*.60:r===4?m.stored*kwMarkerIncomingFactor(b.weaponFx):r===5?damage*.90:0;
 if(r===4)m.stored=0;
 if(bonus){const n=kwEpicDamage(b,bonus);if(n)emit(r===4?'markerDischarge':r===5?'markerEcho':'markerStrike',1,-n)}
}
function kwReviveRound(turn){return Math.max(1,Math.ceil(turn/2))}
function kwRevive(hp,stats,fx,turn){
 if(hp>0||!(stats?.shrineRevive||(fx.vipSignature?.key==='universal-revive'&&turn<=fx.vipSignature.end))||kwReviveRound(turn)<(fx.reviveReadyRound||0))return hp;
 const round=kwReviveRound(turn);fx.reviveReadyRound=round+30;fx.reviveTurn=turn;
 fx.reviveHealLeft=stats.shrineReviveHeal?3:0;fx.reviveArmorUntil=stats.shrineReviveArmor?round+5:0;
 return Math.max(1,Math.round(stats.hp*.60));
}
function kwReviveHeal(stats,fx,turn){
 if(!fx.reviveHealLeft||turn<=fx.reviveTurn||fx.reviveLastHeal===turn)return 0;
 fx.reviveLastHeal=turn;fx.reviveHealLeft--;return Math.round(stats.hp*.10);
}
function kwReviveArmor(def,fx,turn){return fx?.reviveArmorUntil&&kwReviveRound(turn)<=fx.reviveArmorUntil?def*1.4:def}
// Epic effects share a deterministic combat-local runtime. Never roll gameplay RNG or recursively proc.
const KW_EPIC_LABELS={"epicEcho":["Echo der verlorenen Sekunde","Echo of the lost second","Эхо потерянной секунды"],"epicReactor":["Instabiler Reaktorkern","Unstable reactor core","Нестабильное ядро"],"epicFate":["Auge des Schicksals","Eye of fate","Око судьбы"],"epicMirror":["Spiegel des falschen Gottes","Mirror of the false god","Зеркало ложного бога"],"epicPhase":["Schritt zwischen den Welten","Step between worlds","Шаг между мирами"],"epicRewind":["Schuhe der Zeitumkehr","Shoes of time reversal","Ботинки обратного времени"],"epicSoul":["Seelenpfand des Porzellandämons","Porcelain demon soul deposit","Залог души фарфорового демона"],"epicDebt":["Rüstung der aufgeschobenen Rechnung","Armor of deferred debt","Доспех отложенного долга"],"epicEntropy":["Mantel der umgekehrten Entropie","Cloak of reversed entropy","Плащ обратной энтропии"],"epicChain":["Handschuhe der Kettenreaktion","Chain reaction gloves","Перчатки цепной реакции"]};
Object.assign(KW_EPIC_LABELS,{"epicFreeze":["Eiszeit im Abfluss","Ice age in the drain","Ледниковый период в сливе"],"epicStun":["Glocke des jüngsten Gerichts","Bell of the Last Judgment","Колокол Страшного суда"],"epicSlow":["Ketten der verlorenen Zeit","Chains of lost time","Цепи потерянного времени"],"epicSilence":["Siegel der stummen Verdammnis","Seal of silent damnation","Печать безмолвного проклятия"],"epicCurse":["Fluch der leeren Seele","Curse of the empty soul","Проклятие пустой души"],"epicPrayer":["Rosenkranz der verlorenen Seelen","Rosary of lost souls","Чётки потерянных душ"],"epicSanctuary":["Zuflucht des letzten Heiligen","Sanctuary of the last saint","Убежище последнего святого"],"epicCleanse":["Absolution des Porzellanordens","Absolution of the porcelain order","Отпущение грехов фарфорового ордена"]});
const KW_CONTROL_KEYS=['epicFreeze','epicStun','epicSlow','epicSilence','epicCurse'];
function kwControlApply(target,id,turn,duration,emit){
 const x=target.weaponFx;if(target.hp<=0||x[id]?.turns||KW_VIP_SIGNATURES[x.vipSignature?.key]?.controlImmune)return false;
 if(id==='epicFreeze'||id==='epicStun'){
  if(x.epicFreeze?.turns||x.epicStun?.turns||!kwEpicReady(x,'controlImmune',turn,6))return false;
 }
 x[id]={turns:duration};if(id==='epicFreeze')kwMarkerGain(x.markerTarget,15);emit(id,1,0);return true;
}
function kwControlBegin(fx){return fx.epicFreeze?.turns?'epicFreeze':fx.epicStun?.turns?'epicStun':''}
function kwControlEnd(fx){for(const id of KW_CONTROL_KEYS)if(fx[id]&&--fx[id].turns<=0)delete fx[id]}
function kwHealingFactor(fx){return (fx?.epicCurse?.turns>0?.5:1)*kwMarkerHealFactor(fx)}
Object.assign(KW_EPIC_LABELS,{headHunter:['Headhunter','Headhunter','Охотник'],wickRage:['Baba Yaga · Die letzte Rechnung','Baba Yaga · The Last Debt','Баба-яга · Последний долг'],redArrival:['Demba · Loyalität ohne Grenzen','Demba · Loyalty without limits','Демба · Безграничная верность'],isaacStasis:['Stase · Nicole','Stasis · Nicole','Стазис · Николь']});
function kwPveBossPhase(b){return b.e/b.eh<=(b.foe?.vipMechanic===5&&b.foe.wickRage?.40:.25)?2:b.e/b.eh<=.5?1:0}
function kwEpicReady(fx,key,turn,cd){const round=kwReviveRound(turn);if(round<(fx[key]||0))return false;fx[key]=round+cd;return true}
function kwEpicDamage(target,n){const damage=Math.max(0,Math.round(n||0));const actual=Math.min(Math.max(0,target.hp),target.incomingDamage?target.incomingDamage(damage):damage);target.hp-=actual;return actual}
function kwEpicHeal(target,n){if(target.hp<=0)return 0;const actual=Math.min(target.stats.hp-target.hp,Math.max(0,Math.floor((n||0)*kwHealingFactor(target.weaponFx))));target.hp+=actual;return actual}
Object.assign(KW_EPIC_LABELS,{markerStasis:['Marker · Stase (1 Aktion)','Marker · Stasis (1 action)','Маркер · Стазис (1 действие)'],markerKinesis:['Marker · Kinese-Speicher','Marker · Kinesis storage','Маркер · Накопление кинезиса'],markerDischarge:['Marker · Kinese-Entladung','Marker · Kinesis discharge','Маркер · Разряд кинезиса'],markerEcho:['Marker · Schadensecho','Marker · Damage echo','Маркер · Эхо урона'],markerStrike:['Marker · Stase-Folgeangriff','Marker · Stasis strike','Маркер · Удар стазиса']});
const KW_VIP_MECHANICS={"0":["Unaufhaltsame Direktive","Unstoppable Directive","Неумолимая директива","Jeder dritte eigene Treffer: +120 % Schaden; unter 50 % LP jeder zweite.","Every third landed hit: +120% damage; every second below 50% HP.","Каждое третье попадание: +120% урона; ниже 50% ОЗ — каждое второе."],"2":["Mimetische Rekonstruktion","Mimetic Reconstruction","Миметическая реконструкция","Bei 65 % und 30 % LP einmalige Rekonstruktion um 15 % bzw. 25 % maximaler LP; entfernt Waffen-Gift, Brand und Blutung.","At 65% and 30% HP, one reconstruction for 15% and 25% max HP respectively; clears weapon poison, burn and bleed.","При 65% и 30% ОЗ однократное восстановление на 15% и 25% максимальных ОЗ; снимает оружейный яд, горение и кровотечение."],"3":["Loyalität bis zum Ende","Loyalty until the end","Верность до конца","Demba erscheint bei 70 % LP, zwei gegnerischen Krits in Folge oder Kontrolle. Danach teilt das Duo +25 % Maximal-LP und erleidet 30 % weniger Schaden. Red lädt mit jedem eigenen Krit einen Konter auf (max. 5). Konter: 85 %, bei letzter Ladung 115 %, ohne Ladung bei jedem dritten Treffer 55 %. Einmalige Rettung auf 12 % LP. Letzte Ladung und Rettung schwächen den nächsten Angriff um 25 %.","Demba arrives at 70% HP, after two consecutive enemy crits or on control. The duo shares +25% max HP and takes 30% less damage. Red's own crits restore a counter charge (max. 5). Counters deal 85%, 115% on the last charge, or 55% every third hit while empty. One rescue to 12% HP. Last charge and rescue weaken the next attack by 25%.","Демба появляется при 70% ОЗ, двух критах противника подряд или контроле. Общий запас ОЗ растёт на 25%, входящий урон снижается на 30%. Крит Рэда восстанавливает заряд контратаки (макс. 5). Контратаки: 85%, последний заряд 115%, без зарядов 55% на каждом третьем попадании. Одно спасение до 12% ОЗ. Последний заряд и спасение ослабляют следующую атаку на 25%."],"4":["Unerschütterlich","Unshakable","Непоколебимость","Jeder dritte eingehende Treffer, unter 50 % LP jeder zweite: 60 % weniger Schaden; absorbierter Schaden wird zurückgegeben.","Every third incoming hit, every second below 50% HP: 60% reduction; returns absorbed damage.","Каждый третий входящий удар, ниже 50% ОЗ каждый второй: снижение на 60% и ответ поглощённым уроном."],"5":["Die letzte Rechnung","The Last Debt","Последний долг","Ab 40 % LP: drei Zusatztreffer zu je 55 % alle zwei Runden. Headhunter davor. Overdrive verdoppelt einmalig die Zusatztreffer.","At 40% HP: three 55% extra hits every two rounds. Headhunter before that. Overdrive doubles the extra hits once.","При 40% ОЗ: три дополнительных удара по 55% каждые два раунда. До этого — Headhunter. Перегрузка однократно удваивает число дополнительных ударов."],"6":["Überlebenswille","Survivor's Will","Воля к выживанию","Unter 50 % LP: jeder zweite eigene Treffer heilt 12 % maximaler LP und verursacht 60 % Zusatzschaden.","Below 50% HP: every second landed hit heals 12% max HP and adds 60% damage.","Ниже 50% ОЗ каждое второе попадание лечит 12% максимальных ОЗ и наносит ещё 60% урона."],"7":["Eine letzte Runde","One Last Round","Последний раунд","Überlebt einmal einen tödlichen direkten Treffer mit mindestens 30 % LP; die nächsten zwei Treffer verursachen 60 % Zusatzschaden.","Survives one lethal direct hit with at least 30% HP; next two hits deal 60% extra damage.","Один раз переживает смертельный прямой удар с минимум 30% ОЗ; два следующих попадания наносят ещё 60% урона."],"8":["Keine Kompromisse","No Compromise","Без компромиссов","+5 Prozentpunkte zusätzliche VIP-Kritchance. Jeder zweite kritische Treffer verursacht 100 % Zusatzschaden und blockiert Spezialprocs für zwei Aktionen.","+5 extra percentage points of VIP crit chance. Every second crit adds 100% damage and suppresses special procs for two actions.","+5 дополнительных процентных пунктов шанса крита VIP. Каждый второй крит наносит ещё 100% и блокирует особые эффекты на два действия."],"10":["Meister der Gegenwehr","Master of the Counter","Мастер контратаки","Blockiert jeden dritten eingehenden Treffer vollständig und kontert mit 115 % Angriff.","Fully blocks every third incoming hit and counters for 115% attack.","Полностью блокирует каждый третий удар и контратакует на 115% атаки."],"12":["Der formlose Weg","The Formless Way","Путь без формы","Jeder dritte eingehende Treffer (unter 25 % LP jeder zweite): 75 % Schadensreduktion; nächster eigener Treffer +100 % Schaden.","Every third incoming hit (every second below 25% HP): 75% reduction; next landed hit +100% damage.","Каждый третий удар (ниже 25% ОЗ каждый второй): снижение урона на 75%; следующее попадание +100% урона."],"107":["Prüfung der Ehre","Trial of Honor","Испытание чести","Jeder vierte eigene Treffer: +140 % Schaden; unter 50 % LP jeder dritte.","Every fourth landed hit: +140% damage; every third below 50% HP.","Каждое четвёртое попадание: +140% урона; ниже 50% ОЗ каждое третье."],"117":["Psionische Resonanz","Psionic Resonance","Псионический резонанс","Jeder dritte Treffer, ab 35 % LP jeder zweite: 60 % Zusatzschaden, zwei Aktionen ohne Spezialprocs und halbierte Heilung.","Every third hit, every second at 35% HP or below: +60% damage, two actions without special procs and halved healing.","Каждое третье попадание, при 35% ОЗ и ниже каждое второе: +60% урона, два действия без особых эффектов и лечение вдвое меньше."],"118":["Marker-Resonanz","Marker Resonance","Резонанс Маркера","Treffer, Krits, Stase und Kinese bauen Resonanz auf. Vier Schwellen verstärken Stase, Kinese und Echos. Bei 100%: Nicole, fünf Overload-Runden, acht Runden Abklingzeit.","Hits, crits, stasis and kinesis build resonance. Four tiers empower stasis, kinesis and echoes. At 100%: Nicole, five overload rounds, eight rounds cooldown.","Удары, криты, стазис и кинезис накапливают резонанс. Четыре порога усиливают стазис, кинезис и эхо. При 100%: Николь, пять раундов перегрузки, восемь раундов перезарядки."],"128":["Unendliche Rekonstruktion","Endless Reconstruction","Бесконечная реконструкция","Jeder dritte überlebte eingehende Treffer heilt 12 % maximaler LP; unter 30 % LP 18 %.","Every third survived incoming hit heals 12% max HP; below 30% HP, 18%.","Каждый третий пережитый удар лечит 12% максимальных ОЗ; ниже 30% ОЗ — 18%."],"200":["Türsteher · Keine Diskussion","Bouncer · No arguments","Вышибала · Без разговоров","Blockt jeden dritten Treffer um 35 % und kontert mit 50 % Angriff. Fünf eigene Signaturkarten.","Blocks 35% of every third hit and counters with 50% attack. Five unique signature cards.","Блокирует 35% каждого третьего удара и контратакует на 50% атаки. Пять уникальных карт."]};
for(const [id,row] of Object.entries(KW_VIP_MECHANICS))KW_EPIC_LABELS['vip'+id]=row.slice(0,3);
// Shared by live combat and the NPC combat simulator. No recursive bonus procs.
function kwVipCount(x,key,n){x[key]=(x[key]||0)+1;if(x[key]<n)return false;x[key]=0;return true}
function kwVipGuard(a,b,damage,emit){
 const id=b.stats.vipMechanic,x=b.weaponFx;if(damage<=0||b.hp<=0)return damage;
 if(id===200&&kwVipCount(x,'vipGuard',3)){damage-=Math.floor(damage*.35);emit('vip200',0,-kwEpicDamage(a,b.stats.atk*.50))}
 if(id===4&&kwVipCount(x,'vipGuard',b.hp<=b.stats.hp*.50?2:3)){let n=Math.floor(damage*.60);damage-=n;emit('vip4',0,-kwEpicDamage(a,n))}
 if(id===10&&kwVipCount(x,'vipGuard',3)){emit('vip10',0,-kwEpicDamage(a,b.stats.atk*1.15));return 0}
 if(id===12&&kwVipCount(x,'vipGuard',b.hp<=b.stats.hp*.25?2:3)){x.vipFlow=true;let n=Math.floor(damage*.75);damage-=n;emit('vip12',1,n)}
 if(id===7&&!x.vipStand&&damage>=b.hp){x.vipStand=true;x.vipStandBoost=2;const n=Math.max(1,Math.floor(b.stats.hp*.30)),before=b.hp;b.hp=Math.max(b.hp,n);damage=0;emit('vip7',1,b.hp-before)}
 return damage;
}
function kwVipStart(a,emit){
 if(a.stats.vipMechanic===2&&a.hp>0){const x=a.weaponFx,ratio=a.hp/a.stats.hp;let stage=ratio<=.30&&!(x.vipRebuilt&2)?2:ratio<=.65&&!(x.vipRebuilt&1)?1:0;if(stage){x.vipRebuilt=(x.vipRebuilt||0)|stage;for(const k of ['poison','fire','bleed'])delete x[k];emit('vip2',0,kwEpicHeal(a,a.stats.hp*(stage===2?.25:.15)))}}
}
function kwVipHit(a,b,damage,crit,turn,emit){
 const x=a.weaponFx,y=b.weaponFx,id=a.stats.vipMechanic;
 if(b.stats.vipMechanic===128&&b.hp>0&&kwVipCount(y,'vipRegen',3))emit('vip128',1,kwEpicHeal(b,b.stats.hp*(b.hp<=b.stats.hp*.30?.18:.12)));
 if(a.hp<=0||b.hp<=0||x.epicSilence?.turns)return;
 const extra=(n)=>{const v=kwEpicDamage(b,damage*n);if(v)emit('vip'+id,1,-v)};
 if(id===0&&kwVipCount(x,'vipHit',a.hp<=a.stats.hp*.50?2:3))extra(1.20);
 if(id===8&&crit&&kwVipCount(x,'vipCrit',2)){extra(1);if(b.hp>0)kwControlApply(b,'epicSilence',turn,2,emit)}
 if(id===6&&a.hp<=a.stats.hp*.50&&kwVipCount(x,'vipHit',2)){emit('vip6',0,kwEpicHeal(a,a.stats.hp*.12));extra(.60)}
 if(id===7&&x.vipStandBoost>0){x.vipStandBoost--;extra(.60)}
 if(id===12&&x.vipFlow){x.vipFlow=false;extra(1)}
 if(id===107&&kwVipCount(x,'vipHit',a.hp<=a.stats.hp*.50?3:4))extra(1.40);
 if(id===117&&kwVipCount(x,'vipHit',a.hp<=a.stats.hp*.35?2:3)){extra(.60);if(b.hp>0){kwControlApply(b,'epicSilence',turn,2,emit);kwControlApply(b,'epicCurse',turn,2,emit);emit('vip117',1,0)}}
}
function kwEpicStart(a,b,turn,emit){kwVipStart(a,emit);kwVipSignatureStart(a,b,turn,emit);
 const x=a.weaponFx,p=a.stats;kwMarkerStart(a,b,turn,emit);
 if(a.hp>0&&p.epicCleanse&&[...KW_CONTROL_KEYS,'poison','fire'].some(id=>x[id]?.turns)&&kwEpicReady(x,'cleanseReady',turn,12)){
  for(const id of [...KW_CONTROL_KEYS,'poison','fire'])delete x[id];emit('epicCleanse',0,kwEpicHeal(a,p.hp*.10));
 }
 if(a.hp>0&&p.epicSanctuary&&!x.sanctuaryLeft&&a.hp<p.hp*.40&&kwEpicReady(x,'sanctuaryReady',turn,12))x.sanctuaryLeft=3;
 if(a.hp>0&&x.sanctuaryLeft>0){x.sanctuaryLeft--;emit('epicSanctuary',0,kwEpicHeal(a,p.hp*.08))}
 if(p.epicEntropy&&(x.poison?.turns||x.fire?.turns)&&kwEpicReady(x,'entropyReady',turn,8)){
  let n=0;for(const key of ['poison','fire']){const dot=x[key];if(dot?.turns){n+=dot.power*dot.turns;delete x[key]}}
  emit('epicEntropy',0,kwEpicHeal(a,Math.min(p.hp*.15,n)));
 }
 if(x.epicDebtQueue?.length){const n=x.epicDebtQueue.shift();emit('epicDebt',0,-kwEpicDamage(a,n*kwMarkerPendingFactor(x)))}
 if(x.epicEchoQueue?.length){const rest=[];for(const e of x.epicEchoQueue){if(turn>=e.turn){if(a.hp>0&&b.hp>0)emit('epicEcho',1,-kwEpicDamage(b,e.damage*kwMarkerDamageFactor(x,b.weaponFx)))}else rest.push(e)}x.epicEchoQueue=rest}
}
function kwEpicGuard(a,b,damage,turn,emit){
 if(damage<=0)return damage;const x=b.weaponFx,p=b.stats;
 damage=kwVipGuard(a,b,damage,emit);damage=kwVipSignatureGuard(a,b,damage,turn,emit);damage=kwMarkerGuard(a,b,damage,turn,emit);if(damage<=0)return 0;
 if(p.epicPhase&&kwEpicReady(x,'phaseReady',turn,8)){emit('epicPhase',1,0);return 0}
 if(p.epicMirror&&kwEpicReady(x,'mirrorReady',turn,8)){const n=Math.floor(damage*.35);damage-=n;emit('epicMirror',0,-kwEpicDamage(a,n/kwMarkerDamageFactor(a.weaponFx,b.weaponFx)*kwMarkerDamageFactor(b.weaponFx,a.weaponFx)))}
 if(p.epicDebt&&!x.epicDebtQueue?.length&&kwEpicReady(x,'debtReady',turn,6)){const n=Math.floor(damage*.45),raw=Math.round(n/kwMarkerDamageFactor(a.weaponFx,b.weaponFx)),q=Math.floor(raw/3);damage-=n;x.epicDebtQueue=[q,q,raw-2*q];emit('epicDebt',1,n)}
 return damage;
}
function kwEpicHit(a,b,damage,crit,turn,emit){
 if(damage<=0)return;const x=a.weaponFx,y=b.weaponFx,p=a.stats,q=b.stats;
 kwMarkerHit(a,b,damage,crit,turn,emit);kwVipHit(a,b,damage,crit,turn,emit);kwVipSignatureHit(a,b,damage,turn,emit,crit);
 // Rewind only surviving direct hits; death is handled by the separate revive system.
 if(b.hp>0&&b.hp<q.hp*.25&&q.epicRewind&&kwEpicReady(y,'rewindReady',turn,12))emit('epicRewind',1,kwEpicHeal(b,damage));
 if(b.hp>0&&q.epicSoul){y.soulHits=(y.soulHits||0)+1;y.soulDamage=(y.soulDamage||0)+damage;if(y.soulHits>=3){emit('epicSoul',1,kwEpicHeal(b,Math.min(q.hp*.25,y.soulDamage*.5)));y.soulHits=y.soulDamage=0}}
 if(a.hp>0&&b.hp>0&&q.epicChain){y.chainHits=(y.chainHits||0)+1;if(y.chainHits>=3){y.chainHits=0;emit('epicChain',0,-kwEpicDamage(a,q.atk*.75*kwMarkerDamageFactor(y,x)))}}
 if(a.hp<=0||b.hp<=0||x.epicSilence?.turns)return;
 if(p.isaacStasis&&!x.markerBoss?.active){if(p.vipMechanic===118&&x.isaacFollow){x.isaacFollow=false;const n=kwEpicDamage(b,damage*(kwMarkerTier(x.markerBoss)>=1?1.15:.90));if(n)emit('vip118',1,-n)}x.isaacHits=(x.isaacHits||0)+1;if(x.isaacHits>=(p.vipMechanic===118&&a.hp<=p.hp*.25?2:3)){x.isaacHits=0;if(kwControlApply(b,'epicFreeze',turn,1,emit)){if(p.vipMechanic===118)x.isaacFollow=true;emit('isaacStasis',1,0)}}}
 if(p.wickRage&&(x.wickRageActive||a.hp<=p.hp*(p.vipMechanic===5?.40:.25))){x.wickRageActive=true;if(kwEpicReady(x,'wickRageReady',turn,2)){const overdrive=p.vipMechanic===5&&x.wickOverdrive;const hits=overdrive?6:p.vipMechanic===5?3:2;if(overdrive){x.wickOverdrive=false;emit('wickOverdrive',0,0)}for(let j=0;j<hits&&b.hp>0;j++){const n=kwEpicDamage(b,damage*(p.vipMechanic===5?.55:.50));if(n)emit('wickRage',1,-n)}}}
 else if(p.headHunter){x.headHunterHits=Math.min(4,(x.headHunterHits||0)+1);x.headHunterCrits=crit?Math.min(2,(x.headHunterCrits||0)+1):0;if((x.headHunterHits>=4||x.headHunterCrits>=2)&&kwEpicReady(x,'headHunterReady',turn,4)){x.headHunterHits=x.headHunterCrits=0;for(let j=0;j<2&&b.hp>0;j++){const n=kwEpicDamage(b,damage*.35);if(n)emit('headHunter',1,-n)}}}
 if(p.epicPrayer){x.prayerHits=(x.prayerHits||0)+1;if(x.prayerHits>=3){x.prayerHits=0;emit('epicPrayer',0,kwEpicHeal(a,p.hp*.08))}}
 if(p.epicFreeze){x.freezeHits=(x.freezeHits||0)+1;if(x.freezeHits>=4){x.freezeHits=0;kwControlApply(b,'epicFreeze',turn,1,emit)}}
 if(p.epicStun&&crit){x.stunCrits=(x.stunCrits||0)+1;if(x.stunCrits>=3){x.stunCrits=0;kwControlApply(b,'epicStun',turn,1,emit)}}
 if(p.epicSlow){x.slowHits=(x.slowHits||0)+1;if(x.slowHits>=3){x.slowHits=0;if(kwEpicReady(x,'slowReady',turn,8))kwControlApply(b,'epicSlow',turn,2,emit)}}
 if(p.epicSilence&&crit&&kwEpicReady(x,'silenceReady',turn,8))kwControlApply(b,'epicSilence',turn,1,emit);
 if(p.epicCurse){x.curseHits=(x.curseHits||0)+1;if(x.curseHits>=3){x.curseHits=0;if(kwEpicReady(x,'curseReady',turn,8))kwControlApply(b,'epicCurse',turn,3,emit)}}
 if(p.epicEcho){x.echoHits=(x.echoHits||0)+1;if(x.echoHits>=4){x.echoHits=0;(x.epicEchoQueue??=[]).push({turn:turn+4,damage:Math.round(damage*.65/kwMarkerDamageFactor(x,y))});emit('epicEcho',0,0)}}
 if(p.epicReactor){x.reactorHits=(x.reactorHits||0)+1;if(x.reactorHits>=4){x.reactorHits=0;emit('epicReactor',1,-kwEpicDamage(b,Math.min(q.hp*.12,p.atk*1.5)*kwMarkerDamageFactor(x,y)))}}
 if(b.hp>0&&p.epicFate){if(x.fateMark){x.fateMark=false;emit('epicFate',1,-kwEpicDamage(b,damage*.5))}else if(crit&&kwEpicReady(x,'fateReady',turn,5)){x.fateMark=true;emit('epicFate',1,0)}}
}
// Enemy-only passives shared by live PvE and the headless simulation.
function kwPveFoeHeal(b,n,fx,emit=()=>{},kind='heal'){
 if(b.e<=0)return 0;
 const amount=Math.max(0,Math.min(b.eh-b.e,Math.floor((n||0)*kwHealingFactor(fx))));
 b.e+=amount;if(amount)emit(kind,false,amount);return amount;
}
function kwPveFoeTurnStart(b,player,fx,emit=()=>{}){
 const e=b.effects;
 if(player&&e.playerBleed&&b.h>0){const n=Math.min(b.h,Math.round((b.playerBleedDamage||0)*kwMarkerPendingFactor(fx)));b.h-=n;e.playerBleed--;if(n)emit('bleed',true,n)}
 if(!player&&b.e>0)kwPveFoeHeal(b,b.foe.hp*(b.foe.pctRegen||0),fx,emit,'regen');
}
function kwPveFoeAttackFactor(b,player){return player?(b.effects.playerWeaken?.85:1)*(b.o?.vip&&b.redGuard?.interference ? .75 : 1):(b.effects.foeFury?1.12:1)}
function kwPveFoeDecay(b,player){const k=player?'playerWeaken':'foeFury';b.effects[k]=Math.max(0,(b.effects[k]||0)-1);if(player&&b.redGuard?.interference&&b.redGuard.turn!==b.turn)b.redGuard.interference--}
function kwPveFoePassives(b,player,damage,crit,fx,random=Math.random,emit=()=>{}){
 const f=b.foe,e=b.effects;if(damage<=0||b.e<=0)return;
 const roll=k=>f[k]>0&&random()<f[k];
 if(player){
  kwPveFoeHeal(b,damage*(f.pctRecoup||0),fx,emit,'recoup');
  if(b.h>0&&roll('pctCounter')){const n=Math.min(b.h,Math.max(1,Math.round(f.atk*.5*(1-reduction(b.p.def,b.o.l))*kwMarkerIncomingFactor(b.weaponFx?.[0]||b.fx?.[0]))));b.h-=n;if(n)emit('counter',false,n);kwPveFoeHeal(b,n*(f.pctLeech||0),fx,emit,'leech')}
 }else{
  kwPveFoeHeal(b,damage*(f.pctLeech||0),fx,emit,'leech');
  if(b.h>0&&roll('pctBleed')){e.playerBleed=2;b.playerBleedDamage=Math.max(1,Math.floor(damage*.15/kwMarkerIncomingFactor(b.weaponFx?.[0]||b.fx?.[0])));emit('bleed',true,0)}
  if(b.h>0&&roll('pctWeaken')){e.playerWeaken=2;emit('weaken',true,0)}
  if(crit&&roll('pctFury')){e.foeFury=2;emit('fury',false,0)}
 }
 // Same three-attack timing and stack caps as the player Mythic effects.
 if(b.o?.vip&&b.h>0&&b.e>0&&f.myth47){const a=f.myth47;
  if(!player&&b.turn%6===0&&a[0]){const n=Math.min(b.h,Math.round(damage*.18*a[0]));b.h-=n;if(n)emit('mythHit',false,n)}
  if(player&&b.turn%6===5){if(a[1])kwPveFoeHeal(b,f.hp*.02*a[1],fx,emit,'heal');if(a[2]&&b.h>0){const n=Math.min(b.h,Math.round(f.atk*.25*a[2]*(1-reduction(b.p.def,b.playerLevel??b.o.l))*kwMarkerIncomingFactor(b.weaponFx?.[0]||b.fx?.[0])));b.h-=n;if(n)emit('counter',false,n)}}
 }
}
// Demba remains until the encounter ends. Finite charges, one rescue, no recursive procs.
const KW_DEMBE_SUPPORT={charges:5,threshold:.70,absorb:.65,teamGuard:.30,teamHp:.25,counter:.85,finalCounter:1.15,rescueFloor:.12,disruption:.25};
function kwRedTeamEncounter(b){return b.o?.vip&&b.o.vipId===3&&b.foe.redGuard}
function kwRedTeamDamage(b,damage){
 return damage>0&&kwRedTeamEncounter(b)&&b.redGuard?Math.max(1,Math.round(damage*(1-KW_DEMBE_SUPPORT.teamGuard))):damage;
}
function kwRedRecharge(b,player,crit,damage,emit=()=>{}){
 const g=b.redGuard;
 if(player||!crit||!damage||!kwRedTeamEncounter(b)||!g||g.left>=KW_DEMBE_SUPPORT.charges)return;
 g.left++;g.rechargedAt=b.turn;emit('recharge',1);
}
function kwRedGuard(b,player,damage,emit=()=>{},crit=false,target={}){
 if(!player||!b.foe.redGuard||b.e<=0||b.h<=0||damage<=0)return damage;
 const vip=!!b.o.vip,team=kwRedTeamEncounter(b),k=KW_DEMBE_SUPPORT;let g=b.redGuard;
 if(vip&&!g){const q=b.redPressure??={last:-99,streak:0};q.streak=crit?(b.turn-q.last<=2?q.streak+1:1):0;q.last=b.turn;
  if(b.e-damage<=b.eh*k.threshold||q.streak>=2||target.epicFreeze?.turns||target.epicStun?.turns){g=b.redGuard={left:k.charges,turn:-1,pending:false,hits:0,rescue:false,interference:0,state:'arrive'};
   let added=0;
   if(team){
    added=Math.round(b.eh*k.teamHp);
    b.eh+=added;b.e+=added;b.foe={...b.foe,hp:b.eh};
   }
   emit('arrive',added);
  }
 }else if(!g&&b.e-damage<=b.eh*.60){g=b.redGuard={left:3,turn:-1,pending:false,state:'arrive'};emit('arrive',0)}
 const guarded=kwRedTeamDamage(b,damage);
 if(!g||g.turn===b.turn)return Math.min(b.e,guarded);
 if(g.left>0){
  const absorb=team?damage-guarded:Math.floor(damage*(vip?k.absorb:.40));
  if(!absorb&&!team)return Math.min(b.e,damage);
  g.left--;g.turn=b.turn;g.pending=true;g.state='shield';g.counterFactor=vip?(g.left===0?k.finalCounter:k.counter):.50;
  emit('shield',absorb);return Math.min(b.e,damage-absorb);
 }
 if(!vip)return damage;
 damage=guarded;
 g.hits=(g.hits||0)+1;
 if(!g.rescue&&damage>=b.e){g.rescue=true;g.turn=b.turn;g.state='rescue';g.pending=false;
  const floor=Math.max(1,Math.ceil(b.eh*k.rescueFloor));const healed=Math.max(0,floor-b.e);b.e+=healed;
  const remaining=Math.max(0,b.e-floor);const prevented=Math.max(0,damage-remaining);g.interference=1;emit('rescue',prevented);return remaining;
 }
 if(g.hits%3===0){const absorb=team?0:Math.floor(damage*k.disruption);g.turn=b.turn;g.pending=true;g.counterFactor=.55;g.state='support';emit('support',absorb);return Math.min(b.e,damage-absorb)}
 return Math.min(b.e,damage);
}
function kwRedCounter(b,emit=()=>{}){
 const g=b.redGuard;if(!g?.pending||g.turn!==b.turn)return 0;g.pending=false;
 if(b.e<=0||b.h<=0)return 0;
 const n=Math.min(b.h,Math.max(1,Math.round(b.foe.atk*(g.counterFactor??.50)*(1-reduction(b.p.def,b.o.l)))));b.h-=n;
 if(b.o.vip&&g.state==='shield'&&g.left===0){g.state='last';g.interference=1;emit('counter',n);emit('last',0)}
 else{g.state=g.state==='support'?'support':'counter';emit('counter',n);if(!b.o.vip&&g.left===0)emit('leave',0)}
 return n;
}
function kwRedGuardEmit(b,event,n){
 const L=hubLabel,dembe=L('Demba','Demba','Демба');
 if(event==='arrive'){
  kwBattleCue(b,'epic',false,0,'redArrival');
  if(n)battleLog(b,L('Demba · Leibwächter: −30 % erlittener Schaden','Demba · Bodyguard: −30% incoming damage','Демба · Телохранитель: −30% входящего урона')+' · +'+num(n)+' '+L('max. LP','max HP','макс. ОЗ'),'buff');
  const pair=b.o.vip?kwVipDuet(b):[L('Demba, wie es scheint, muss ich das Abendessen verschieben.','Demba, it appears I will have to postpone dinner.','Демба, похоже, ужин придётся отложить.'),L('Ich hatte reserviert, Raymond.','I made a reservation, Raymond.','Я забронировал столик, Реймонд.')];kwRedSpeech(b,b.o.enemy,pair[0],false);kwRedSpeech(b,dembe,pair[1],true);
 }else if(event==='recharge'){
  battleLog(b,L('Demba · Reds Krit lädt einen Konter auf','Demba · Red’s crit restores a counter charge','Демба · Крит Рэда восстанавливает заряд контратаки'),'buff');
 }else if(event==='shield'){
  if(b.o.vip)kwVipEvent(b,'ability');kwBattleCue(b,'ward',false,0,b.o.vip?'dembeShield':'holy',n);
  battleLog(b,L('Demba · Loyalität ohne Grenzen','Demba · Loyalty without limits','Демба · Безграничная верность')+' · '+L('Absorbiert: ','Absorbed: ','Поглощено: ')+num(n),'buff');
 }else if(event==='counter'){
  kwBattleCue(b,'counter',false,(b.hit?.travel??0)+70,b.o.vip?'dembeCounter':'holy',n);
  battleLog(b,L('Demba · Gegenangriff','Demba · Counterattack','Демба · Контратака')+' · '+num(n)+' '+L('Schaden','damage','урона'),'counter');
 }else if(event==='last'||event==='rescue'){
  const rescue=event==='rescue';kwVipEvent(b,'ability');kwBattleCue(b,'epic',false,0,rescue?'dembeRescue':'dembeLast');
  const pair=kwVipDuet(b,rescue?'rescue':'last');kwRedSpeech(b,b.o.enemy,pair[0],false);kwRedSpeech(b,dembe,pair[1],true);
  battleLog(b,L('Demba · Loyalität bis zum Ende','Demba · Loyalty until the end','Демба · Верность до конца')+(rescue?' · '+L('Rettung','Rescue','Спасение')+' · '+num(n):' · '+L('Letzte Schildladung','Final shield charge','Последний заряд щита')),'buff');
  battleLog(b,L('Demba · Ruhiger Eingriff: nächster Spielerangriff −25 %','Demba · Quiet intervention: next player attack −25%','Демба · Следующая атака игрока −25%'),'debuff');
 }else if(event==='support'){
  kwVipEvent(b,'ability');kwBattleCue(b,'ward',false,0,'dembeShield',n);
  battleLog(b,L('Demba · Stellung halten','Demba · Hold the line','Демба · Держать позицию')+' · '+num(n),'buff');
 }else if(event==='leave')kwRedSpeech(b,dembe,L('Das war unnötig, Raymond.','That was unnecessary, Raymond.','Это было лишним, Реймонд.'),true);
}
function kwRedGuardMarkup(b,player){
 const g=b.redGuard,vip=!!b.o.vip;if(player||!b.running||!g||(!vip&&!g.left&&g.turn<b.turn-1))return '';
 const L=hubLabel,art=enemyArt(KW47_FOE_START+KW_ACTION26_START+4);
 const role=L('Leibwächter','Bodyguard','Телохранитель');
 const charged=g.rechargedAt>=b.turn-1,active=charged||g.turn>=b.turn-1,state=charged?'recharge':active?g.state:g.left?'shield':'standby',max=vip?5:3;
 const status=charged?L('Konter aufgeladen','Counter recharged','Контратака заряжена'):state==='rescue'?L('Loyalität','Loyalty','Верность'):state==='last'?L('Letzte Wache','Last guard','Последний страж'):state==='counter'?L('Konter','Counter','Контратака'):state==='support'?L('Eingriff','Intervention','Вмешательство'):g.left?L('Schutz','Guard','Защита'):L('Wache','Watch','Дозор');
 return '<div class="kwRedCompanion'+(active?' kwRedCompanionPulse':'')+(vip?' kwRedCompanionVIP':'')+'" data-support-state="'+state+'" role="status" aria-label="'+logEscape(L('Demba','Demba','Демба')+' · '+role+' · '+status)+'"><div class="kwDembeArt"><img alt="" src="'+art+'"></div><span class="kwRedCompanionName"><b>'+L('Demba','Demba','Демба')+'</b><small>'+role+'</small></span><div class="kwRedCompanionCharges" aria-label="'+g.left+'/'+max+'">'+Array.from({length:max},(_,i)=>'<i class="'+(i<g.left?'on':'')+'"></i>').join('')+(vip?'<i class="kwDembeRescue'+(!g.rescue?' on':'')+'" title="'+logEscape(L('Letzte Rettung','Last rescue','Последнее спасение'))+'"></i>':'')+'</div>'+'</div>';
}
function kwPveFoeSurvival(b,player,damage,target){
 if(player&&b.foe.shrineSurvival&&!b.foe.shrineRevive&&!target.shrineSurvivalUsed&&damage>=b.e&&b.e>0){target.shrineSurvivalUsed=true;return Math.max(0,b.e-1)}return damage;
}

// Data-driven VIP signature cards. Original John events remain independent.
const KW_VIP_SIGNATURES=Object.freeze({"momo-house-ban":{"boss":200,"n":["Hausverbot","You're Banned","Вход запрещён"],"d":["Bei einem Treffer einmalig eine gegnerische Aktion sperren.","Once on hit, prevent an enemy action.","При попадании один раз блокирует действие противника."],"theme":"red","kind":"ban","value":0,"rounds":2,"line":["Heute nicht. Hausverbot.","Not today. You're banned.","Не сегодня. Вход запрещён."],"art":"./assets/vip/signature/momo-house-ban.webp","icon":"./assets/vip/icons/momo-house-ban-icon.webp"},"momo-no-discussion":{"boss":200,"n":["Keine Diskussion","No Arguments","Без разговоров"],"d":["Zwei Runden immun gegen Kontrolleffekte; reinigt bestehende Kontrolle.","Two rounds of control immunity; clears existing control.","Два раунда иммунитета к контролю; снимает действующий контроль."],"theme":"red","kind":"guard","value":0,"rounds":2,"line":["Was diskutierst du mit mir?","Why are you arguing with me?","Ты чего со мной споришь?"],"art":"./assets/vip/signature/momo-no-discussion.webp","icon":"./assets/vip/icons/momo-no-discussion-icon.webp","cleanseControl":true,"controlImmune":true},"momo-clear-stairs":{"boss":200,"n":["Die Treppen frei machen!","Clear the Stairs!","Освободить лестницу!"],"d":["Entfernt bei Aktivierung temporäre offensive und defensive Spielerbuffs.","On activation, removes temporary offensive and defensive player buffs.","При активации снимает временные атакующие и защитные усиления игрока."],"theme":"red","kind":"purge","value":0,"rounds":2,"line":["Digga, die Treppen frei machen!","Mate, clear the stairs!","Эй, освободи лестницу!"],"art":"./assets/vip/signature/momo-clear-stairs.webp","icon":"./assets/vip/icons/momo-clear-stairs-icon.webp"},"momo-wanna-fight":{"boss":200,"n":["Willst du dich boxen?","Wanna Fight?","Хочешь подраться?"],"d":["Blockt 30 % des Schadens und kontert mit 100 % des geblockten Schadens.","Blocks 30% damage and counters for 100% of the blocked damage.","Блокирует 30% урона и возвращает 100% заблокированного урона."],"theme":"red","kind":"guard","value":0.3,"rounds":3,"line":["Willst du dich boxen? Na komm.","Wanna fight? Come on then.","Хочешь подраться? Ну давай."],"art":"./assets/vip/signature/momo-wanna-fight.webp","icon":"./assets/vip/icons/momo-wanna-fight-icon.webp","counter":1},"momo-final-warning":{"boss":200,"n":["Weißt du, was ich mit dir mache?","Know What I'll Do to You?","Знаешь, что я с тобой сделаю?"],"d":["Unter 30 % LP: drei Runden 50 % Schadensreduktion und 4 % LP pro eigener Aktion.","Below 30% HP: three rounds of 50% damage reduction and 4% HP per own action.","Ниже 30% ОЗ: три раунда снижения урона на 50% и 4% ОЗ за своё действие."],"theme":"red","kind":"guard","value":0.5,"rounds":3,"line":["Jetzt reicht's. Ich hab Feierabend.","That's enough. My shift is over.","Всё, хватит. Моя смена закончилась."],"art":"./assets/vip/signature/momo-final-warning.webp","icon":"./assets/vip/icons/momo-final-warning-icon.webp","healPerAction":0.04},"blacklist":{"boss":3,"n":["Die Blacklist","The Blacklist","Чёрный список"],"d":["Treffer versiegeln Spezialprocs für eine Aktion und verursachen 30% Zusatzschaden.","Hits seal special procs for one action and deal 30% extra damage.","Попадания блокируют особые эффекты на одно действие и наносят ещё 30% урона."],"theme":"gold","kind":"seal","value":0,"rounds":3,"line":["Du hast gerade einen Eintrag auf meiner Liste verdient.","You have just earned an entry on my list.","Ты только что заслужил место в моём списке."],"art":"./assets/vip/signature/blacklist.webp?v=ce77bbb4","bonus":0.3},"contingency":{"boss":3,"n":["Plan B","Contingency","Запасной план"],"d":["50% weniger direkter Schaden; reflektiert 30% des verhinderten Schadens.","50% less direct damage; reflect 30% of prevented damage.","Прямой урон снижается на 50%; отражается 30% предотвращённого урона."],"theme":"gold","kind":"guard","value":0.5,"rounds":3,"line":["Du dachtest, das sei mein letzter Zug? Wie entzückend.","You thought that was my last move? How charming.","Ты думал, это мой последний ход? Как мило."],"art":"./assets/vip/signature/contingency.webp?v=467ce13c","counter":0.3},"discipline":{"boss":4,"n":["Absolute Disziplin","Absolute Discipline","Абсолютная дисциплина"],"d":["55% weniger direkter Schaden; speichert 50% des verhinderten Schadens (max. ein eigener Angriff) für den nächsten Treffer.","55% less direct damage; stores 50% of prevented damage (max one own attack) for the next hit.","Снижает прямой урон на 55%; сохраняет 50% предотвращённого урона (до своей атаки) для следующего попадания."],"theme":"ivory","kind":"guard","value":0.55,"rounds":3,"line":["Ich brauche keinen Zorn, um standzuhalten.","I do not need anger to stand my ground.","Мне не нужна ярость, чтобы устоять."],"art":"./assets/vip/signature/discipline.webp?v=fb859154","store":0.5},"oath":{"boss":4,"n":["Unerschütterlicher Eid","Unbroken Oath","Нерушимая клятва"],"d":["45% Reflexion; heilt 20% des tatsächlich reflektierten Schadens.","45% reflection; heal for 20% of damage actually reflected.","Отражает 45% урона и восстанавливает 20% реально отражённого урона."],"theme":"ivory","kind":"reflect","value":0.45,"rounds":3,"line":["Ein Versprechen endet nicht, nur weil es schwer wird.","A promise does not end because it becomes difficult.","Обещание не заканчивается, когда становится трудно."],"art":"./assets/vip/signature/oath.webp?v=298c2bf5","leech":0.2},"override":{"boss":0,"n":["System Override","System Override","Перехват системы"],"d":["22% steigender Zusatzschaden je eigener Aktion, maximal 88%.","Extra damage ramps by 22% each own action, capped at 88%.","Дополнительный урон растёт на 22% за своё действие, максимум 88%."],"theme":"steel","kind":"ramp","value":0.22,"rounds":4,"line":["Ziel bleibt aktiv. Leistungsgrenzen aufgehoben.","Target remains active. Performance limits removed.","Цель активна. Ограничения мощности сняты."],"art":"./assets/vip/signature/override.webp?v=8f8c7e46","cap":0.88},"reboot":{"boss":0,"n":["Kaltstart","Cold Reboot","Холодный перезапуск"],"d":["Je eigener Aktion 7,5% Maximal-LP Heilung; der erste eigene Zug entfernt Waffen-Gift, Brand und Blutung.","Heal 7.5% max HP each own action; first own action clears weapon poison, burn and bleed.","Каждое своё действие восстанавливает 7,5% максимальных ОЗ; первое снимает оружейный яд, горение и кровотечение."],"theme":"steel","kind":"heal","value":0.075,"rounds":3,"line":["Primärsystem beschädigt. Ersatzsystem online.","Primary system damaged. Backup system online.","Основная система повреждена. Резервная система в сети."],"art":"./assets/vip/signature/reboot.webp?v=3f534cf2","cleanse":true},"no-compromise":{"boss":8,"n":["Keine Kompromisse","No Compromise","Без компромиссов"],"d":["Treffer versiegeln Spezialprocs für eine Aktion und verursachen 35% Zusatzschaden.","Hits seal special procs for one action and deal 35% extra damage.","Попадания блокируют особые эффекты на одно действие и наносят ещё 35% урона."],"theme":"ember","kind":"seal","value":0,"rounds":3,"line":["Keine Ausreden. Keine zweite Verhandlung.","No excuses. No second negotiation.","Никаких оправданий. Никаких вторых переговоров."],"art":"./assets/vip/signature/no-compromise.webp?v=aabfaf53","bonus":0.35},"cobra-focus":{"boss":8,"n":["Kobra-Fokus","Cobra Focus","Фокус Кобры"],"d":["75% Zusatzschaden; kritische Treffer verursachen weitere 30%.","75% extra damage; critical hits deal another 30%.","75% дополнительного урона; критические попадания наносят ещё 30%."],"theme":"ember","kind":"strike","value":0.75,"rounds":3,"line":["Ich habe genug Geduld verschwendet.","I have wasted enough patience.","Я потратил достаточно терпения."],"art":"./assets/vip/signature/cobra-focus.webp?v=a7f91f52","critBonus":0.3},"prediction-gigachad":{"boss":10,"n":["Prediction Gigachad","Prediction Gigachad","Гигачад предсказания"],"d":["35% Chance auf Vorhersage pro direktem Treffer: 90% Schadensreduktion. Drei Vorhersagen beschleunigen Reality Override.","35% prediction chance per direct hit: 90% damage reduction. Three predictions accelerate Reality Override.","Шанс предсказания 35% за прямое попадание: снижение урона на 90%. Три предсказания ускоряют перезапись реальности."],"theme":"gold","kind":"predict","value":0.35,"rounds":4,"line":["Ich habe deinen nächsten Zug schon gelangweilt übersprungen.","I got bored and skipped ahead to your next move.","Мне стало скучно, и я уже посмотрел твой следующий ход."],"art":"./assets/vip/signature/prediction-gigachad.webp?v=bbe796c2"},"reality-override":{"boss":10,"n":["Realitätsüberschreibung","Reality Override","Перезапись реальности"],"d":["85% Zusatzschaden; eigene direkte Treffer können nicht ausgewichen werden.","85% extra damage; own direct hits cannot be dodged.","85% дополнительного урона; от прямых попаданий нельзя уклониться."],"theme":"gold","kind":"strike","value":0.85,"rounds":3,"line":["Die Naturgesetze haben gerade um Erlaubnis gebeten.","The laws of nature just asked for permission.","Законы природы только что попросили разрешения."],"art":"./assets/vip/signature/reality-override.webp?v=31cc56a7"},"make-us-whole":{"boss":118,"n":["Mach uns ganz","Make Us Whole","Сделай нас единым целым"],"d":["Treffer halbieren gegnerische Heilung für zwei Aktionen, verursachen 30% Zusatzschaden und heilen Isaac um 3,5% Maximal-LP.","Hits halve opposing healing for two actions, deal 30% extra damage and heal Isaac for 3.5% max HP.","Попадания вдвое снижают лечение противника на два действия, наносят ещё 30% урона и лечат Айзека на 3,5% максимальных ОЗ."],"theme":"marker","kind":"curse","value":0,"rounds":4,"line":["Nicole? Nein. Das ist nicht deine Stimme.","Nicole? No. That is not your voice.","Николь? Нет. Это не твой голос."],"art":"./assets/vip/signature/make-us-whole.webp?v=3031ae6a","bonus":0.3,"healOnHit":0.035},"stasis-overload":{"boss":118,"n":["Stase-Überlastung","Stasis Overload","Перегрузка стазиса"],"d":["Jeder zweite Treffer versucht eine Aktion Freeze; sonst Slow für eine Aktion. Jeder Treffer +45% Schaden. Kontrollimmunität gilt.","Every second hit attempts a one-action freeze; otherwise one-action slow. Each hit +45% damage. Control immunity applies.","Каждое второе попадание пытается заморозить на одно действие; иначе замедляет на одно действие. Урон +45%. Иммунитет действует."],"theme":"ice","kind":"stasis","value":0,"rounds":3,"line":["Stase überlastet. Ich habe nur noch dieses Fenster.","Stasis overloaded. This is my only window.","Стазис перегружен. Это мой единственный шанс."],"art":"./assets/vip/signature/stasis-overload.webp?v=b64eaac8","bonus":0.45},"mimetic-alloy":{"boss":2,"n":["Mimetische Legierung","Mimetic Alloy","Миметический сплав"],"d":["55% weniger direkter Schaden; reflektiert 25% des verhinderten Schadens.","55% less direct damage; reflect 25% of prevented damage.","Прямой урон снижается на 55%; отражается 25% предотвращённого урона."],"theme":"steel","kind":"guard","value":0.55,"rounds":3,"line":["Dein Angriff wurde in die nächste Form eingerechnet.","Your attack has been incorporated into the next form.","Твоя атака учтена в следующей форме."],"art":"./assets/vip/signature/mimetic-alloy.webp?v=eba4ade7","counter":0.25},"liquid-reform":{"boss":2,"n":["Flüssige Rekonstruktion","Liquid Reform","Жидкая реконструкция"],"d":["Je eigener Aktion 10% Maximal-LP Heilung; der erste eigene Zug entfernt Waffen-Gift, Brand und Blutung.","Heal 10% max HP each own action; first own action clears weapon poison, burn and bleed.","Каждое своё действие восстанавливает 10% максимальных ОЗ; первое снимает оружейный яд, горение и кровотечение."],"theme":"ice","kind":"heal","value":0.1,"rounds":3,"line":["Zerstörung ist nur eine vorübergehende Form.","Destruction is merely a temporary shape.","Разрушение — лишь временная форма."],"art":"./assets/vip/signature/liquid-reform.webp?v=428c0e44","cleanse":true},"survival-instinct":{"boss":6,"n":["Überlebensinstinkt","Survival Instinct","Инстинкт выживания"],"d":["48% weniger direkter Schaden; speichert 40% des verhinderten Schadens (max. ein eigener Angriff) für den nächsten Treffer.","48% less direct damage; stores 40% of prevented damage (max one own attack) for the next hit.","Снижает прямой урон на 48%; сохраняет 40% предотвращённого урона (до своей атаки) для следующего попадания."],"theme":"forest","kind":"guard","value":0.48,"rounds":3,"line":["Ich habe Schlimmeres überlebt als deine großen Worte.","I have survived worse than your big words.","Я пережил вещи похуже твоих громких слов."],"art":"./assets/vip/signature/survival-instinct.webp?v=3f921c7f","store":0.4},"last-resolve":{"boss":6,"n":["Letzte Entschlossenheit","Last Resolve","Последняя решимость"],"d":["Je eigener Aktion 6% Maximal-LP Heilung, unter 35% LP zusätzlich 4%.","Heal 6% max HP each own action, plus 4% below 35% HP.","Каждое своё действие лечит 6% максимальных ОЗ, ниже 35% ещё 4%."],"theme":"forest","kind":"heal","value":0.06,"rounds":4,"line":["Solange ich noch stehe, ist das hier nicht vorbei.","As long as I am standing, this is not over.","Пока я стою, это не конец."],"art":"./assets/vip/signature/last-resolve.webp?v=65341147","lowHeal":0.04},"champion-heart":{"boss":7,"n":["Herz eines Champions","Heart of a Champion","Сердце чемпиона"],"d":["Je eigener Aktion 6,5% Maximal-LP Heilung und je eigenem Treffer weitere 2,5%.","Heal 6.5% max HP each own action and 2.5% on each landed hit.","Каждое своё действие лечит 6,5% максимальных ОЗ, каждое попадание ещё 2,5%."],"theme":"ember","kind":"heal","value":0.065,"rounds":4,"line":["Der Gong hat noch nicht geklungen. Ich bin noch hier.","The bell has not rung. I am still here.","Гонг ещё не прозвучал. Я всё ещё здесь."],"art":"./assets/vip/signature/champion-heart.webp?v=de4552c1","healOnHit":0.025},"last-bell":{"boss":7,"n":["Letzter Gong","The Last Bell","Последний гонг"],"d":["65% Zusatzschaden; unter 35% eigenen LP weitere 30%.","65% extra damage; another 30% below 35% own HP.","65% дополнительного урона; ниже 35% своих ОЗ ещё 30%."],"theme":"gold","kind":"strike","value":0.65,"rounds":3,"line":["Eine Runde für alle, die nicht an mich geglaubt haben.","One round for everyone who never believed in me.","Один раунд за всех, кто в меня не верил."],"art":"./assets/vip/signature/last-bell.webp?v=122799f4","lowBonus":0.3},"be-water":{"boss":12,"n":["Sei Wasser","Be Water","Будь водой"],"d":["50% weniger direkter Schaden; speichert 70% des verhinderten Schadens (max. ein eigener Angriff) für den nächsten Treffer.","50% less direct damage; stores 70% of prevented damage (max one own attack) for the next hit.","Снижает прямой урон на 50%; сохраняет 70% предотвращённого урона (до своей атаки) для следующего попадания."],"theme":"ice","kind":"guard","value":0.5,"rounds":3,"line":["Du kämpfst gegen die Form. Ich ändere sie.","You fight the form. I change it.","Ты сражаешься с формой. Я её меняю."],"art":"./assets/vip/signature/be-water.webp?v=0d095507","store":0.7},"formless-flow":{"boss":12,"n":["Formloser Fluss","Formless Flow","Бесформенный поток"],"d":["60% Zusatzschaden; jeder zweite Treffer der Karte verursacht weitere 50%.","60% extra damage; every second hit during the card deals another 50%.","60% дополнительного урона; каждое второе попадание карты наносит ещё 50%."],"theme":"ivory","kind":"strike","value":0.6,"rounds":3,"line":["Wenn du den Rhythmus suchst, habe ich ihn bereits gewechselt.","By the time you find the rhythm, I have already changed it.","Пока ты ищешь ритм, я уже его сменил."],"art":"./assets/vip/signature/formless-flow.webp?v=d764c8bf","alternate":0.5},"honor-trial":{"boss":107,"n":["Prüfung der Ehre","Trial of Honor","Испытание чести"],"d":["42% weniger direkter Schaden; speichert 50% des verhinderten Schadens (max. ein eigener Angriff) für den nächsten Treffer.","42% less direct damage; stores 50% of prevented damage (max one own attack) for the next hit.","Снижает прямой урон на 42%; сохраняет 50% предотвращённого урона (до своей атаки) для следующего попадания."],"theme":"forest","kind":"guard","value":0.42,"rounds":3,"line":["[Die Maske senkt sich. Ein anerkennendes Knurren.]","[The mask lowers. A growl of recognition.]","[Маска опускается. Одобрительное рычание.]"],"art":"./assets/vip/signature/honor-trial.webp?v=ed13e19b","store":0.5},"final-hunt":{"boss":107,"n":["Letzte Jagd","The Final Hunt","Последняя охота"],"d":["90% Zusatzschaden; unter 35% eigenen LP weitere 25%.","90% extra damage; another 25% below 35% own HP.","90% дополнительного урона; ниже 35% своих ОЗ ещё 25%."],"theme":"ember","kind":"strike","value":0.9,"rounds":3,"line":["[Das Duell wird zur letzten Prüfung.]","[The duel becomes the final trial.]","[Дуэль становится последним испытанием.]"],"art":"./assets/vip/signature/final-hunt.webp?v=4f081b92","lowBonus":0.25},"cosmic-annihilation":{"boss":117,"n":["Kosmische Annihilation","Cosmic Annihilation","Космическая аннигиляция"],"d":["Treffer wiederholen 60% Schaden zu Beginn der nächsten eigenen Aktion und halbieren Heilung für zwei Aktionen.","Hits echo 60% damage at the next own action and halve healing received for two actions.","Попадания повторяют 60% урона в начале следующего действия и вдвое снижают лечение на два действия."],"theme":"void","kind":"echo","value":0.6,"rounds":4,"line":["[Die Realität flackert. Das Echo antwortet.]","[Reality flickers. The echo answers.]","[Реальность мерцает. Эхо отвечает.]"],"art":"./assets/vip/signature/cosmic-annihilation.webp?v=2ebf81f2"},"null-field":{"boss":117,"n":["Nullfeld","Null Field","Нулевое поле"],"d":["Treffer halbieren gegnerische Heilung für zwei Aktionen und verursachen 40% Zusatzschaden.","Hits halve opposing healing for two actions and deal 40% extra damage.","Попадания вдвое снижают лечение противника на два действия и наносят ещё 40% урона."],"theme":"void","kind":"curse","value":0,"rounds":3,"line":["[Das Regenerationsfeld kollabiert.]","[The regeneration field collapses.]","[Поле регенерации рушится.]"],"art":"./assets/vip/signature/null-field.webp?v=df0e2746","bonus":0.4},"necrotic-evolution":{"boss":128,"n":["Nekrotische Evolution","Necrotic Evolution","Некротическая эволюция"],"d":["Je eigener Aktion 8,5% Maximal-LP Heilung; der erste eigene Zug entfernt Waffen-Gift, Brand und Blutung.","Heal 8.5% max HP each own action; first own action clears weapon poison, burn and bleed.","Каждое своё действие восстанавливает 8,5% максимальных ОЗ; первое снимает оружейный яд, горение и кровотечение."],"theme":"marker","kind":"heal","value":0.085,"rounds":3,"line":["[Das Gewebe wächst unnatürlich schnell nach.]","[Tissue regrows unnaturally fast.]","[Ткань отрастает неестественно быстро.]"],"art":"./assets/vip/signature/necrotic-evolution.webp?v=44aea5ca","cleanse":true},"mutation-surge":{"boss":128,"n":["Mutationsschub","Mutation Surge","Всплеск мутации"],"d":["23% steigender Zusatzschaden je eigener Aktion, maximal 92%.","Extra damage ramps by 23% each own action, capped at 92%.","Дополнительный урон растёт на 23% за своё действие, максимум 92%."],"theme":"marker","kind":"ramp","value":0.23,"rounds":4,"line":["[Die Mutation ist nicht abgeschlossen.]","[The mutation is not complete.]","[Мутация ещё не завершена.]"],"art":"./assets/vip/signature/mutation-surge.webp?v=2b34cd4d","cap":0.92},"rig-emergency-protocol":{"boss":118,"n":["RIG-Notfallprotokoll","RIG Emergency Protocol","Аварийный протокол RIG"],"d":["Drei Runden: 55% weniger direkter Schaden, je eigener Aktion 8% Maximal-LP Heilung. Entfernt bei der ersten eigenen Aktion Waffen-Schadenseffekte und Kontroll-Debuffs; Kontrollimmunität bleibt erhalten.","Three rounds: 55% less direct damage, heal 8% maximum HP each own action. The first own action clears weapon damage effects and control debuffs; control immunity is preserved.","Три раунда: прямой урон −55%, лечение 8% максимальных ОЗ за своё действие. Первое действие снимает эффекты урона оружия и контроля; иммунитет сохраняется."],"theme":"steel","kind":"guard","value":0.55,"rounds":3,"line":["Das RIG hält noch. Ich auch.","The RIG is holding. So am I.","RIG ещё держится. И я тоже."],"art":"./assets/vip/signature/rig-emergency-protocol.webp?v=be8392bc024acbef","icon":"./assets/vip/icons/rig-emergency-protocol-icon.webp?v=45af7036355d4c1e","healPerAction":0.08,"cleanseControl":true},"kinesis":{"boss":118,"n":["Kinese · Return to Sender","Kinesis · Return to Sender","Кинезис · Возврат"],"d":["Vier Runden: speichert bis zu 40% eingehenden direkten Schadens (maximal 100% Basisangriff, ab 50% Resonanz 150%). Verhindert nur den gespeicherten Anteil. Entladung beim nächsten eigenen erfolgreichen direkten Treffer (+10 Resonanz). Verfällt bei Kartenende.","Four rounds: store up to 40% incoming direct damage (cap 100% base attack, 150% at 50% resonance). Prevents only the stored amount. Releases on the next successful direct hit (+10 resonance). Expires with the card.","Четыре раунда: сохраняет до 40% прямого урона (100% базовой атаки, при резонансе от 50% — 150%). Предотвращает только сохранённый урон. Разряд при следующем прямом попадании (+10 резонанса). Исчезает с окончанием карты."],"theme":"ice","kind":"guard","value":0.4,"rounds":4,"line":["Das kann ich gebrauchen.","I can use that.","Это мне пригодится."],"art":"./assets/vip/signature/kinesis.webp?v=e8453cd54dacdc58","icon":"./assets/vip/icons/kinesis-icon.webp?v=00b4d543a0bee5d6","storeCapped":true},"marker-convergence":{"boss":118,"n":["Der Marker · Konvergenz","The Marker · Convergence","Обелиск · Конвергенция"],"d":["Einmalig ab 25% LP nach den anderen Karten, fünf Runden. Runde 1/4: Heilungsfluch für zwei Aktionen; ein eigener direkter Treffer speichert 60% Schaden (ab 75% Resonanz: 90%). Runde 2/5: Echo des gespeicherten Treffers. Runde 3: Staseversuch (eine Aktion, Kontrollimmunität gilt). Danach mindestens zwei Runden ohne Signaturkarte.","Once at 25% HP or less after the other cards, five rounds. Round 1/4: two-action healing curse; a direct own hit stores 60% damage (90% at 75% resonance). Round 2/5: echo the stored hit. Round 3: attempt one-action stasis (control immunity applies). At least two signature-free rounds follow.","Один раз при 25% ОЗ или ниже после других карт, пять раундов. Раунд 1/4: проклятие лечения на два действия; прямое попадание сохраняет 60% урона (90% при резонансе от 75%). Раунд 2/5: эхо сохранённого попадания. Раунд 3: попытка стазиса на одно действие (действует иммунитет). Затем минимум два раунда без сигнатурных карт."],"theme":"marker","kind":"convergence","value":0.6,"rounds":5,"line":["Du bist nicht Nicole. Verschwinde aus meinem Kopf.","You're not Nicole. Get out of my head.","Ты не Николь. Убирайся из моей головы."],"art":"./assets/vip/signature/marker-convergence.webp?v=79d54225c853c6e3","icon":"./assets/vip/icons/marker-convergence-icon.webp?v=4ae214de0d703c98"},"universal-adrenaline-rush":{"boss":null,"n":["Adrenalinschub","Adrenaline Rush","Прилив адреналина"],"d":["+35% Schaden; Krits zusätzlich +20%.","+35% damage; crits add another 20%.","+35% урона; крит ещё +20%."],"kind":"strike","value":0.35,"rounds":3,"critBonus":0.2,"theme":"gold","line":["Jetzt.","Now.","Сейчас."],"art":"./assets/vip/card-library/legacy-de/adrenaline-rush.webp?v=d6e67e8f7ebc81ef","universal":true},"universal-armor-break":{"boss":null,"n":["Rüstungsbruch","Armor Break","Пробой брони"],"d":["+20% Schaden und Schatten für 2 Aktionen.","+20% damage and Shadow for 2 actions.","+20% урона и тень на 2 действия."],"kind":"strike","value":0.2,"rounds":3,"status":"shadow","statusTurns":2,"theme":"gold","line":["Jetzt.","Now.","Сейчас."],"art":"./assets/vip/card-library/legacy-de/armor-break.webp?v=3509e8e6212b0de2","universal":true},"universal-armor":{"boss":null,"n":["Panzerung","Armor","Броня"],"d":["35% weniger direkter Schaden.","35% less direct damage.","На 35% меньше прямого урона."],"kind":"guard","value":0.35,"rounds":3,"theme":"gold","line":["Jetzt.","Now.","Сейчас."],"art":"./assets/vip/card-library/legacy-de/armor.webp?v=53c27ff383b22cd4","universal":true},"universal-blessing":{"boss":null,"n":["Segen","Blessing","Благословение"],"d":["4% Max-LP je Aktion; einmalige Reinigung.","4% max HP per own action; cleanse once.","4% макс. ОЗ за действие; очищение один раз."],"kind":"heal","value":0.04,"rounds":3,"cleanse":true,"theme":"gold","line":["Jetzt.","Now.","Сейчас."],"art":"./assets/vip/card-library/legacy-de/blessing.webp?v=c65c4af5ca1e1ff5","universal":true},"universal-burn":{"boss":null,"n":["Brand","Burn","Горение"],"d":["Brand: 18% Trefferschaden je Aktion, 2 Aktionen.","Burn: 18% hit damage per action, 2 actions.","Горение: 18% урона за действие, 2 действия."],"kind":"dot","value":0.18,"rounds":3,"status":"fire","statusTurns":2,"theme":"gold","line":["Jetzt.","Now.","Сейчас."],"art":"./assets/vip/card-library/legacy-de/burn.webp?v=cf043375f54e7e4d","universal":true},"universal-cold-wave":{"boss":null,"n":["Kältewelle","Cold Wave","Волна холода"],"d":["Slow für 1 Aktion und +20% Schaden.","Slow for 1 action and +20% damage.","Замедление на 1 действие и +20% урона."],"kind":"slow","value":0,"rounds":3,"bonus":0.2,"theme":"gold","line":["Jetzt.","Now.","Сейчас."],"art":"./assets/vip/card-library/legacy-de/cold-wave.webp?v=c369712db90153f0","universal":true},"universal-curse":{"boss":null,"n":["Fluch","Curse","Проклятие"],"d":["Halbe Heilung für 2 Aktionen; +15% Schaden.","Half healing for 2 actions; +15% damage.","Половина лечения на 2 действия; +15% урона."],"kind":"curse","value":0,"rounds":3,"bonus":0.15,"theme":"gold","line":["Jetzt.","Now.","Сейчас."],"art":"./assets/vip/card-library/legacy-de/curse.webp?v=63ed19d01076188f","universal":true},"universal-emergency-injection":{"boss":null,"n":["Notfallinjektion","Emergency Injection","Экстренная инъекция"],"d":["15% Max-LP bei erster eigener Aktion, danach 3%.","15% max HP on first own action, then 3%.","15% макс. ОЗ за первое действие, затем 3%."],"kind":"heal","value":0.03,"rounds":3,"firstHeal":0.12,"theme":"gold","line":["Jetzt.","Now.","Сейчас."],"art":"./assets/vip/card-library/legacy-de/emergency-injection.webp?v=660ae0b66328628a","universal":true},"universal-emp-strike":{"boss":null,"n":["EMP-Schlag","EMP Strike","ЭМИ-удар"],"d":["Versiegelt Spezialprocs für 1 Aktion; +15% Schaden.","Seals procs for 1 action; +15% damage.","Блокировка эффектов на 1 действие; +15% урона."],"kind":"seal","value":0,"rounds":3,"bonus":0.15,"theme":"gold","line":["Jetzt.","Now.","Сейчас."],"art":"./assets/vip/card-library/legacy-de/emp-strike.webp?v=d934aa82f327d13d","universal":true},"universal-energy-shield":{"boss":null,"n":["Energieschild","Energy Shield","Энергетический щит"],"d":["45% Schutz; reflektiert 15% des verhinderten Schadens.","45% guard; reflects 15% of prevented damage.","45% защиты; отражает 15% предотвращённого урона."],"kind":"guard","value":0.45,"rounds":3,"counter":0.15,"theme":"gold","line":["Jetzt.","Now.","Сейчас."],"art":"./assets/vip/card-library/legacy-de/energy-shield.webp?v=f4be29d9d902c4cf","universal":true},"universal-fragmentation":{"boss":null,"n":["Splitterimpuls","Fragmentation","Осколочный импульс"],"d":["+25% Schaden; jeder zweite Treffer weitere +25%.","+25% damage; every second hit adds another 25%.","+25% урона; каждое второе попадание ещё +25%."],"kind":"strike","value":0.25,"rounds":3,"alternate":0.25,"theme":"gold","line":["Jetzt.","Now.","Сейчас."],"art":"./assets/vip/card-library/legacy-de/fragmentation.webp?v=2ecee12907a36f4c","universal":true},"universal-life-leech":{"boss":null,"n":["Lebensraub","Life Leech","Вампиризм"],"d":["Heilt 30% des direkten Trefferschadens.","Heals 30% of direct hit damage.","Лечит на 30% прямого урона."],"kind":"leech","value":0.3,"rounds":3,"theme":"gold","line":["Jetzt.","Now.","Сейчас."],"art":"./assets/vip/card-library/legacy-de/life-leech.webp?v=87a3b1afa2b2aa1f","universal":true},"universal-rage":{"boss":null,"n":["Kampfeswut","Rage","Ярость"],"d":["+15% Zusatzschaden je eigener Aktion, max. 60%.","+15% extra damage per own action, max. 60%.","+15% урона за своё действие, до 60%."],"kind":"ramp","value":0.15,"rounds":4,"cap":0.6,"theme":"gold","line":["Jetzt.","Now.","Сейчас."],"art":"./assets/vip/card-library/legacy-de/rage.webp?v=04b57adea142d4bf","universal":true},"universal-revive":{"boss":null,"n":["Wiederkehr","Revival","Возвращение"],"d":["Aktiv: einmalige Wiederbelebung mit 60% Max-LP; gemeinsamer 30-Runden-CD.","While active: revive with 60% max HP; shared 30-round cooldown.","При активации: 60% макс. ОЗ после смерти; общий КД 30 раундов."],"kind":"revive","value":0.6,"rounds":3,"theme":"gold","line":["Jetzt.","Now.","Сейчас."],"art":"./assets/vip/card-library/legacy-de/revive.webp?v=c7d22110c5d4c2f9","universal":true},"universal-stealth":{"boss":null,"n":["Tarnung","Stealth","Маскировка"],"d":["+20 Prozentpunkte Ausweichen, max. 50%.","+20 percentage points dodge, max. 50%.","+20 п.п. уклонения, до 50%."],"kind":"dodge","value":0.2,"rounds":3,"theme":"gold","line":["Jetzt.","Now.","Сейчас."],"art":"./assets/vip/card-library/legacy-de/stealth.webp?v=85b66c9f27713a65","universal":true},"universal-surplus":{"boss":null,"n":["Reserven","Surplus","Резерв"],"d":["6% Max-LP je eigener Aktion; unter 35% LP zusätzlich 3%.","6% max HP per own action; below 35% HP add 3%.","6% макс. ОЗ за действие; ниже 35% ещё 3%."],"kind":"heal","value":0.06,"rounds":3,"lowHeal":0.03,"theme":"gold","line":["Jetzt.","Now.","Сейчас."],"art":"./assets/vip/card-library/legacy-de/surplus.webp?v=0c6d099772cc4b66","universal":true},"universal-target-lock":{"boss":null,"n":["Zielerfassung","Target Lock","Захват цели"],"d":["Eigene Treffer nicht ausweichbar; +20% Schaden.","Own hits cannot be dodged; +20% damage.","Нельзя уклониться; +20% урона."],"kind":"strike","value":0.2,"rounds":3,"noDodge":true,"theme":"gold","line":["Jetzt.","Now.","Сейчас."],"art":"./assets/vip/card-library/legacy-de/target-lock.webp?v=aea0ae5ca2e2a183","universal":true},"universal-taunt":{"boss":null,"n":["Provokation","Taunt","Провокация"],"d":["25% Schutz; 50% des verhinderten Schadens speichern (max. Basisangriff).","25% guard; store 50% of prevented damage (up to base attack).","25% защиты; запас 50% предотвращённого урона (до базовой атаки)."],"kind":"guard","value":0.25,"rounds":3,"store":0.5,"theme":"gold","line":["Jetzt.","Now.","Сейчас."],"art":"./assets/vip/card-library/legacy-de/taunt.webp?v=554367c57763fe3b","universal":true},"universal-time-dilation":{"boss":null,"n":["Zeitdehnung","Time Dilation","Замедление времени"],"d":["Jeder zweite Treffer versucht Stase, sonst Slow; Kontrollimmunität gilt.","Every second hit attempts stasis, otherwise slow; control immunity applies.","Каждое второе попадание — попытка стазиса, иначе замедление; иммунитет действует."],"kind":"stasis","value":0,"rounds":3,"theme":"gold","line":["Jetzt.","Now.","Сейчас."],"art":"./assets/vip/card-library/legacy-de/time-dilation.webp?v=2887202fbd0da23b","universal":true},"universal-toxin-release":{"boss":null,"n":["Toxinschub","Toxin Release","Выброс токсина"],"d":["Gift: 12% Trefferschaden je Aktion, 3 Aktionen.","Poison: 12% hit damage per action, 3 actions.","Яд: 12% урона за действие, 3 действия."],"kind":"dot","value":0.12,"rounds":3,"status":"poison","statusTurns":3,"theme":"gold","line":["Jetzt.","Now.","Сейчас."],"art":"./assets/vip/card-library/legacy-de/toxin-release.webp?v=32dded4bd7c44468","universal":true}});
const KW_VIP_SIGNATURE_ROSTER=Object.freeze({"200":["momo-house-ban","momo-no-discussion","momo-clear-stairs","momo-wanna-fight","momo-final-warning"],"0":["override","reboot","universal-armor","universal-emp-strike","universal-target-lock"],"2":["mimetic-alloy","liquid-reform","universal-energy-shield","universal-surplus","universal-armor-break"],"3":["blacklist","contingency","universal-taunt","universal-stealth","universal-blessing"],"4":["discipline","oath","universal-armor","universal-life-leech","universal-taunt"],"5":["universal-target-lock","universal-adrenaline-rush","universal-stealth","universal-rage","universal-emergency-injection"],"6":["survival-instinct","last-resolve","universal-toxin-release","universal-surplus","universal-emergency-injection"],"7":["champion-heart","last-bell","universal-adrenaline-rush","universal-revive","universal-rage"],"8":["no-compromise","cobra-focus","universal-fragmentation","universal-armor-break","universal-burn"],"10":["prediction-gigachad","reality-override","universal-time-dilation","universal-taunt","universal-blessing"],"12":["be-water","formless-flow","universal-cold-wave","universal-adrenaline-rush","universal-life-leech"],"107":["honor-trial","final-hunt","universal-stealth","universal-toxin-release","universal-target-lock"],"117":["cosmic-annihilation","null-field","universal-curse","universal-time-dilation","universal-energy-shield"],"118":["make-us-whole","stasis-overload","rig-emergency-protocol","kinesis","marker-convergence"],"128":["necrotic-evolution","mutation-surge","universal-burn","universal-revive","universal-surplus"]});
function kwVipSignatureActive(fx){return fx?.vipSignature||null}
function kwVipSignatureStatus(b,fx){
 const s=kwVipSignatureActive(fx),state=b.vipSignatureState;if(!s||state?.key!==s.key||b.turn>=state.end)return null;
 return {id:s.key,turns:Math.ceil((state.end-b.turn)/2),charges:s.key==='prediction-gigachad'?Math.min(3,s.predictions||0):null,echo:['cosmic-annihilation','marker-convergence'].includes(s.key)?s.echo||0:null,stored:s.key==='kinesis'?s.stored||0:null};
}
// Five distinct cards per VIP; exclusive signatures plus curated universal cards.
// All decks remain bounded to five casts with recovery windows and no stacking.
function kwVipSignatureBefore(b,fx,random=Math.random,emit=()=>{}){
 if(!b.o?.vip||b.h<=0||b.e<=0||b.vipDynamic?.active||b.marker?.active)return;
 const roster=KW_VIP_SIGNATURE_ROSTER[b.o.vipId];if(!roster)return;
 const state=b.vipSignatureState??={used:[],key:null,end:0,ready:0};
 if(state.key&&b.turn>=state.end){
  if(state.key==='prediction-gigachad')state.predictions=fx[1].vipSignature?.predictions||0;
  state.ready=state.end+(state.predictions>=3&&state.used.length===1?0:b.o.vipId===118&&state.used.length<5?2:4);
  state.key=null;delete fx[1].vipSignature;
 }
 if(state.key||b.turn%2!==0||b.turn<(state.ready||0))return;
 const index=state.used.length;if(index>=5)return;
 const isaac=b.o.vipId===118;
 if(isaac&&index===4&&b.e>b.eh*.25)return;
 if(b.o.vipId===200&&index===4&&b.e>b.eh*.30)return;
 if(isaac){
  // Earlier native deck, full card durations, no overlap.
  if(index===0&&b.turn<2)return;
  if(index===1&&b.turn<12&&b.e>b.eh*.70)return;
  if(index===2&&b.turn<16&&b.e>b.eh*.65)return;
 }else{
  if(index===0&&b.turn<6&&!(b.turn>=2&&b.e<=b.eh*.80))return;
  if(index===1&&(b.turn<10||b.e>b.eh*.55&&b.turn<18&&!(state.predictions>=3)))return;
  if(index===2&&b.e>b.eh*.45&&b.turn<24)return;
 }
 const key=roster[index],card=KW_VIP_SIGNATURES[key];if(!card||(card.boss!==b.o.vipId&&!card.universal))return;
 state.used.push(key);state.key=key;state.end=b.turn+card.rounds*2;
 fx[1].vipSignature={key,started:b.turn,end:state.end,round:0,hits:0,random};if(card.kind==='purge'){if(b.effects)b.effects.fury=0;for(const k of ['arcane','reviveArmorUntil','reviveHealLeft','epicPrayer','epicSanctuary'])delete fx[0][k];}emit(key,card);
}
function kwVipSignatureGuard(a,b,damage,turn,emit){
 const s=kwVipSignatureActive(b.weaponFx),c=s&&KW_VIP_SIGNATURES[s.key];if(!c||damage<=0)return damage;
 if(c.kind==='guard'){
  if(c.storeCapped){const room=Math.max(0,kwMarkerStorageCap(b.weaponFx.markerBoss,b.stats.atk)-(s.stored||0)),blocked=Math.min(damage,Math.floor(damage*c.value),room);s.stored=(s.stored||0)+blocked;return damage-blocked}
  const blocked=Math.min(damage,Math.round(damage*c.value));
  if(c.store)s.stored=Math.min(b.stats.atk||damage,(s.stored||0)+Math.round(blocked*c.store));
  if(c.counter){const n=kwEpicDamage(a,blocked*c.counter);if(n)emit('vipSignatureReflect',0,-n)}
  return damage-blocked;
 }
 if(c.kind==='reflect'){const n=kwEpicDamage(a,damage*c.value);if(n){emit('vipSignatureReflect',0,-n);if(c.leech){const h=kwEpicHeal(b,n*c.leech);if(h)emit('vipSignatureHeal',1,h)}}}
 if(c.kind==='predict'&&(s.random||Math.random)()<c.value){s.predictions=(s.predictions||0)+1;emit('vipSignaturePredict',1,0);return Math.round(damage*.10)}
 return damage;
}
function kwVipSignatureStart(a,b,turn,emit){
 const s=kwVipSignatureActive(a.weaponFx),c=s&&KW_VIP_SIGNATURES[s.key];if(!c||a.hp<=0||b.hp<=0)return;
 s.round++;
 if(c.cleanse&&s.round===1)for(const id of ['poison','fire','bleed'])delete a.weaponFx[id];
 if(c.cleanseControl&&s.round===1){for(const id of [...KW_CONTROL_KEYS,'poison','fire','bleed','frost','shadow'])delete a.weaponFx[id];}
 if(c.healPerAction){const n=kwEpicHeal(a,a.stats.hp*c.healPerAction);if(n)emit('vipSignatureHeal',0,n)}
 if(c.kind==='convergence'){const phase=(s.round-1)%3;if(phase===0)kwControlApply(b,'epicCurse',turn,2,emit);else if(phase===2)kwControlApply(b,'epicFreeze',turn,1,emit);}
 if(c.kind==='heal'){const n=kwEpicHeal(a,a.stats.hp*(c.value+(s.round===1?(c.firstHeal||0):0)+(a.hp<=a.stats.hp*.35?(c.lowHeal||0):0)));if(n)emit('vipSignatureHeal',0,n)}
 if(s.echo){const n=kwEpicDamage(b,s.echo);s.echo=0;if(n)emit('vipSignatureEcho',1,-n)}
}
function kwVipSignatureDodge(b,player,chance){const state=b.vipSignatureState,c=state&&KW_VIP_SIGNATURES[state.key];if(!c||b.turn>=state.end||b.vipDynamic?.active||b.marker?.active)return chance;if(!player&&(state.key==='reality-override'||c.noDodge))return 0;return player&&c.kind==='dodge'?Math.min(.5,chance+c.value):chance}
function kwVipSignatureHit(a,b,damage,turn,emit,crit=false){
 const s=kwVipSignatureActive(a.weaponFx),c=s&&KW_VIP_SIGNATURES[s.key];if(!c||a.hp<=0||b.hp<=0||damage<=0||a.weaponFx.epicSilence?.turns)return;
 s.hits=(s.hits||0)+1;
 if(c.kind==='ban'&&!s.banned){s.banned=kwControlApply(b,'epicStun',turn,1,emit);}
 let bonus=(c.bonus||0)+(c.kind==='strike'?c.value:c.kind==='ramp'?Math.min(c.cap||.60,c.value*Math.max(1,s.round)):0)+(crit?(c.critBonus||0):0)+(a.hp<=a.stats.hp*.35?(c.lowBonus||0):0)+(s.hits%2===0?(c.alternate||0):0);
 const stored=s.stored||0;const n=kwEpicDamage(b,damage*bonus+stored);if(stored&&s.key==='kinesis'&&n)kwMarkerGain(a.weaponFx.markerBoss,10);s.stored=0;if(n)emit('vipSignatureStrike',1,-n);
 if(c.kind==='leech'){const h=kwEpicHeal(a,damage*c.value);if(h)emit('vipSignatureHeal',0,h)}
 if(c.status&&b.hp>0){const old=b.weaponFx[c.status],power=c.kind==='dot'?Math.max(1,Math.round(damage*c.value)):0;b.weaponFx[c.status]={turns:Math.max(c.statusTurns,old?.turns||0),...(power?{power:Math.max(power,old?.power||0)}:{})};}
 if(c.healOnHit){const h=kwEpicHeal(a,a.stats.hp*c.healOnHit);if(h)emit('vipSignatureHeal',0,h)}
 if(c.kind==='echo')s.echo=Math.round(damage*c.value);
 if(c.kind==='convergence'&&(s.round===1||s.round===4))s.echo=Math.round(damage*(c.value+(kwMarkerTier(a.weaponFx.markerBoss)>=3?.30:0)));
 const control={seal:'epicSilence',curse:'epicCurse',slow:'epicSlow',echo:'epicCurse',stasis:s.hits%2===0?'epicFreeze':'epicSlow'}[c.kind];if(control&&b.hp>0)kwControlApply(b,control,turn,(c.kind==='curse'||c.kind==='echo')?2:1,emit);
}
Object.assign(KW_EPIC_LABELS,{vipSignatureReflect:['Signatur · Reflexion','Signature · Reflection','Сигнатура · Отражение'],vipSignaturePredict:['Vorhergesagt!','Predicted!','Предсказано!'],vipSignatureHeal:['Signatur · Regeneration','Signature · Recovery','Сигнатура · Восстановление'],vipSignatureEcho:['Signatur · Echo','Signature · Echo','Сигнатура · Эхо'],vipSignatureStrike:['Signatur · Zusatztreffer','Signature · Extra hit','Сигнатура · Дополнительное попадание']});
function kwVipSignatureEmit(b,key,card){
 const title=hubLabel(...card.n);battleLog(b,title,'warning');kwBattleCue(b,'phase',false,0,'armor',0,'vip-card:'+key);
 if(typeof kwVipBrain==='function'&&!skippingBattle){
  const q=kwVipBrain(b),native=card.boss===b.o.vipId?hubLabel(...card.line):null;
  let line=null;
  if(native&&!q.history.includes(native)&&!q.spoken?.has(native))line=kwVipRememberLine(b,native);
  else if(typeof kwVipLine==='function')line=kwVipLine(b,'ability',b.phase);
  if(key==='marker-convergence')battleLog(b,hubLabel('Nicole (Halluzination): „Du kannst mich nicht zurücklassen.“','Nicole (hallucination): “You cannot leave me behind.”','Николь (галлюцинация): «Ты не можешь оставить меня».') ,'speech');
  if(line){b.warning=line;b.warningUntil=b.turn+3;battleLog(b,b.o.enemy+': „'+line+'“','speech')}
 }
}

// One temporary reinforcement per encounter; no permanent bodyguard outside Red.
const KW_VIP_DYNAMIC={
 5:{trigger:[3,5],continental:.45,swap:0,overdrive:.55,guests:[]},
 0:{trigger:[4,6],swap:1,guests:[2],guestHp:.26,guestAtk:.75,guestDef:.70},
 2:{trigger:[4,6],swap:1,guests:[0],guestHp:.28,guestAtk:.80,guestDef:.75},
 4:{trigger:[5,7],swap:1,guests:[3],guestHp:.22,guestAtk:.85,guestDef:.60},
 107:{trigger:[4,6],swap:1,guests:[106,111],guestHp:.26,guestAtk:.78,guestDef:.80},
 117:{trigger:[4,6],swap:1,guests:[112,113,115],guestHp:.24,guestAtk:.82,guestDef:.65},
 128:{trigger:[4,6],swap:1,guests:[119,123],guestHp:.30,guestAtk:.75,guestDef:.65}
};
const KW_VIP_GUEST_NAMES={
 106:["Kodexjäger – Kundschafter","Codehunter – Scout","Охотник кодекса — разведчик"],111:["Kodexjäger – Ehrenwache","Codehunter – Honor Guard","Охотник кодекса — почётный страж"],
 112:["Dunkelphasenwesen – Mimic-Schwarm","Darkphase Entity – Mimic Swarm","Тёмнофазная сущность — рой мимиков"],113:["Dunkelphasenwesen – Phantom","Darkphase Entity – Phantom","Тёмнофазная сущность — фантом"],115:["Dunkelphasenwesen – Weber","Darkphase Entity – Weaver","Тёмнофазная сущность — ткач"],
 119:["Restkörper – Slasher","Remnant – Slasher","Остаточное тело — слэшер"],123:["Restkörper – Infektor","Remnant – Infector","Остаточное тело — инфектор"]
};
const KW_VIP_GUEST_TRAITS={0:{vipMechanic:0},2:{vipMechanic:2},3:{epicSilence:true},106:{epicPhase:true},111:{epicChain:true},112:{epicPhase:true},113:{epicCurse:true},115:{epicPrayer:true},119:{epicChain:true},123:{epicCurse:true}};
const KW_VIP_GUEST_DIALOGUE={0:['Skynet-Einheit erkannt. Übergabe bestätigt.','Skynet unit detected. Handoff confirmed.','Обнаружена единица Скайнет. Передача подтверждена.'],2:['Zweite Einheit online. Ziel unverändert.','Second unit online. Objective unchanged.','Вторая единица в сети. Цель неизменна.'],4:['Raymond. Einen Moment, bitte.','Raymond. One moment, please.','Рэймонд. Одну минуту, пожалуйста.'],107:['[Ein Signal ruft die Jagdgruppe.]','[A signal calls the hunting party.]','[Сигнал вызывает охотничью группу.]'],117:['[Das psionische Netz antwortet.]','[The psionic network answers.]','[Псионическая сеть отвечает.]'],128:['[Weitere Kreaturen reagieren auf das Markersignal.]','[More creatures respond to the Marker signal.]','[Новые существа реагируют на сигнал Обелиска.]']};
const KW_VIP_DYNAMIC_LABELS={continental:['Continental Ground','Continental Ground','Территория Континенталя'],swap:['Tag-Team Intervention','Tag-Team Intervention','Командное вмешательство'],overdrive:['Talent Overdrive','Talent Overdrive','Перегрузка таланта'],returning:['VIP kehrt zurück','VIP returns','VIP возвращается'],guestDefeated:['Unterstützung ausgeschaltet','Support defeated','Поддержка побеждена']};
KW_EPIC_LABELS.wickOverdrive=KW_VIP_DYNAMIC_LABELS.overdrive;
function kwVipDynamicRestore(b,fx){
 const d=b.vipDynamic,old=d?.saved;if(!old)return;
 b.foe=old.foe;b.e=old.e;b.eh=old.eh;b.phase=old.phase;b.special=old.special;b.enemyWeapon=old.weapon;fx[1]=old.fx;
 for(const k of ['bleed','weaken','foeFury']){if(old.effects[k]===undefined)delete b.effects[k];else b.effects[k]=old.effects[k]}
 b.bleedDamage=old.bleedDamage;d.saved=null;d.guest=null;
}
function kwVipDynamicGuest(b,fx,d,cfg,random){
 const id=cfg.guests[Math.min(cfg.guests.length-1,Math.floor(random()*cfg.guests.length))],f=b.foe,hp=Math.max(1,Math.round(b.eh*cfg.guestHp));
 d.saved={foe:f,e:b.e,eh:b.eh,phase:b.phase,special:b.special,weapon:b.enemyWeapon,fx:fx[1],effects:{bleed:b.effects.bleed,weaken:b.effects.weaken,foeFury:b.effects.foeFury},bleedDamage:b.bleedDamage};
 d.guest=id;b.foe={...KW_VIP_GUEST_TRAITS[id],hp,atk:Math.max(1,Math.round(f.atk*cfg.guestAtk)),def:Math.max(0,Math.round(f.def*cfg.guestDef)),crit:Math.min(.20,f.crit||0),dodge:Math.min(.10,f.dodge||0),weaponClass:f.weaponClass,a:[0,0,0,0,0]};
 b.e=b.eh=hp;b.phase=0;b.special=false;fx[1]={};delete b.effects.bleed;delete b.effects.weaken;delete b.effects.foeFury;b.bleedDamage=0;
}
function kwVipDynamicBefore(b,fx,random=Math.random,emit=()=>{}){
 const cfg=b.o?.vip&&KW_VIP_DYNAMIC[b.o.vipId];if(!cfg||b.h<=0||b.e<=0)return false;
 const d=b.vipDynamic??={trigger:cfg.trigger[0]+Math.floor(random()*(cfg.trigger[1]-cfg.trigger[0]+1)),rolled:false,active:null,guest:null};
 if(!d.rolled&&b.turn%2===0&&b.turn>=d.trigger*2&&!b.vipSignatureState?.key){
  d.rolled=true;const roll=random(),continental=cfg.continental||0,swap=cfg.swap||0,overdrive=cfg.overdrive||0;let kind=roll<continental?'continental':roll<continental+swap?'swap':roll<continental+swap+overdrive?'overdrive':null;
  if(kind==='overdrive'){fx[1].wickOverdrive=true;d.selected=kind;d.started=b.turn;emit(kind,d);}
  else if(kind){d.selected=d.active=kind;d.started=b.turn;d.end=b.turn+(kind==='continental'?10:2*(3+Math.floor(random()*3)));if(kind==='swap')kwVipDynamicGuest(b,fx,d,cfg,random);emit(kind,d);}
 }
 return kwVipContinental(b)&&b.turn%2===1;
}
function kwVipContinental(b){return b.o?.vipId===5&&b.vipDynamic?.active==='continental'&&b.vipDynamic.guest==null}
function kwVipContinentalReflect(b,damage,emit=()=>{}){
 if(!kwVipContinental(b)||damage<=0||b.h<=0)return {reflected:0,healed:0};
 const reflected=Math.min(b.h,Math.floor(damage*.65));b.h-=reflected;
 const healed=b.e>0?Math.max(0,Math.min(b.eh-b.e,Math.floor(reflected*.20))):0;b.e+=healed;
 if(reflected||healed)emit(reflected,healed);return {reflected,healed};
}
function kwVipDynamicAfter(b,fx,emit=()=>{}){
 const d=b.vipDynamic;if(!d?.active)return;
 // Completed full combat rounds only. Restore the hidden VIP, never heal the guest.
 if(d.active==='swap'&&d.saved){
  const old=d.saved,rounds=Math.max(0,Math.floor((Math.min(b.turn,d.end)-d.started)/2));
  const elapsed=Math.max(0,rounds-(old.retreatRounds||0));
  if(elapsed){old.retreatRounds=rounds;const healed=Math.max(0,Math.min(old.eh-old.e,Math.floor(old.eh*.10)*elapsed));old.e+=healed;if(healed)emit('retreatHeal',{...d,healed});}
 }
 if(d.guest!==null&&(b.e<=0||b.h<=0||b.turn>=d.end)){
  const defeated=b.e<=0;kwVipDynamicRestore(b,fx);if(defeated)emit('guestDefeated',d);
  if(d.active==='swap'||b.h<=0||b.turn>=d.end){d.active=null;d.changed=b.turn;emit('returning',d);}
 }
 if(d.active&&(b.turn>=d.end||b.h<=0||b.e<=0)){kwVipDynamicRestore(b,fx);d.active=null;d.changed=b.turn;emit('returning',d);}
}
function kwVipDynamicName(b){const id=b.vipDynamic?.guest;return id==null?b.o.enemy:hubLabel(...(KW_VIP_GUEST_NAMES[id]||KW_VIP_IDENTITY[id].slice(0,3)))}
function kwVipDynamicPortrait(b){const id=b.vipDynamic?.guest;return id==null?battlePortrait(b.o):enemyArt(id>=100?KW_HORROR26_START+id-100:KW47_FOE_START+KW_ACTION26_START+id)}
function kwVipDynamicEmit(b,key,d){
 if(key==='retreatHeal'){battleLog(b,b.o.enemy+' · '+hubLabel('Rückzugsregeneration','Retreat recovery','Восстановление в резерве')+': +'+num(d.healed)+' LP','healing');return}
 const title=hubLabel(...KW_VIP_DYNAMIC_LABELS[key]);const extra=(key==='continental'||key==='swap')&&d.guest!==null?' · '+kwVipDynamicName(b):'';
 battleLog(b,title+extra,'warning');kwBattleCue(b,'phase',false,0,key==='continental'?'armor':'rage',0,'vip-card:'+key);
 if(typeof kwVipExchange==='function')kwVipExchange(b,key);if(key==='swap'&&b.o.vipId!==5&&!skippingBattle){const line=hubLabel(...(KW_VIP_GUEST_DIALOGUE[b.o.vipId]||['Verstärkung übernimmt.','Reinforcement takes over.','Подкрепление вступает в бой.']));battleLog(b,b.o.enemy+': „'+line+'“','speech')}
}
const KW_VIP_EVENT_ART=Object.freeze({continental:'./assets/vip/continental-card.webp?v=53d7116c',overdrive:'./assets/vip/overdrive-card.webp?v=9723997a',rage:'./assets/vip/rage-card.webp?v=4638db0f'});
const KW_VIP_SCENE_ART=Object.freeze({continental:'./assets/vip/continental-scene.webp?v=90328138',rage:'./assets/vip/rage-scene.webp?v=936ddeb8',overdrive:'./assets/vip/rage-scene.webp?v=936ddeb8'});
function kwVipScene(b){
 if(!b.running||!b.o?.vip||skippingBattle)return '';
 if(b.markerVisual)return '';
 if(b.marker?.active)return 'marker-encounter';
 if(!b.vipDynamic?.active&&b.vipSignatureState?.key&&b.turn<b.vipSignatureState.end)return b.vipSignatureState.key;
 if(b.vipDynamic?.active==='continental')return 'continental';
 if(b.vipDynamic?.active==='swap')return 'swap';
 if(b.vipDynamic?.selected==='overdrive'&&kwBattleWeaponFx(b)[1].wickOverdrive)return 'overdrive';
 return b.o.vipId===5&&b.phase===2?'rage':'';
}
function kwVipVisualState(b,now=performance.now()){
 const kind=kwVipScene(b);if(!kind){b.vipSceneVisual=null;return null}
 if(b.vipSceneVisual?.kind!==kind){const serial=(b.vipVisualSerial||0)+1;b.vipVisualSerial=serial;const seen=b.vipVisualSeen??={};const repeat=kind!=='marker-encounter'&&(!!seen[kind]||(kind==='rage'&&!!seen.overdrive));seen[kind]=true;b.vipSceneVisual={kind,token:kwFxEncounter(b)+':'+serial,duration:kind==='marker-encounter'?(fast?1200:2000):(fast?2100:3400),deadline:repeat?now:now+7000,ready:false};}
 return b.vipSceneVisual;
}
// A presentation-only hold, no turns, damage, RNG draws or resource changes.
function kwVipCinematicGate(b,now=performance.now()){
 const v=kwVipVisualState(b,now);return !!v&&now<v.deadline;
}
function kwVipVisualReady(token){
 const v=battle?.vipSceneVisual;if(!battle?.running||skippingBattle||!v||v.token!==token||v.ready||performance.now()>=v.deadline)return false;
 v.ready=true;v.deadline=performance.now()+v.duration+150;return true;
}
const KW_VIP_CARD_SUMMARY=Object.freeze({"momo-house-ban":["Eine Aktion gesperrt","One action blocked","Одно действие заблокировано"],"momo-no-discussion":["Kontrollimmunität","Control immunity","Иммунитет к контролю"],"momo-clear-stairs":["Buffs entfernt","Buffs removed","Усиления сняты"],"momo-wanna-fight":["30 % Block · Konter","30% block · counter","30% блок · контратака"],"momo-final-warning":["−50 % Schaden · Heilung","−50% damage · healing","−50% урона · лечение"],"blacklist":["Versiegelung · +30% Schaden","Seal · +30% damage","Печать · +30% урона"],"contingency":["−50% Schaden · Reflexion","−50% damage · reflect","−50% урона · отражение"],"discipline":["−55% Schaden · Speicher","−55% damage · store","−55% урона · запас"],"oath":["45% Reflexion · Heilung","45% reflect · healing","45% отражения · лечение"],"override":["Bis +88% Schaden","Up to +88% damage","До +88% урона"],"reboot":["7,5% LP · Reinigung","7.5% HP · cleanse","7,5% ОЗ · очищение"],"no-compromise":["Versiegelung · +35% Schaden","Seal · +35% damage","Печать · +35% урона"],"cobra-focus":["+75% Schaden · Kritbonus","+75% damage · crit bonus","+75% урона · крит"],"prediction-gigachad":["Vorhersage · 90% Schutz","Prediction · 90% guard","Прогноз · 90% защиты"],"reality-override":["+85% Schaden · kein Ausweichen","+85% damage · no dodge","+85% урона · без уклонения"],"make-us-whole":["Fluch · Schaden · Heilung","Curse · damage · heal","Проклятие · урон · лечение"],"stasis-overload":["Stase · +45% Schaden","Stasis · +45% damage","Стазис · +45% урона"],"mimetic-alloy":["−55% Schaden · Reflexion","−55% damage · reflect","−55% урона · отражение"],"liquid-reform":["10% LP · Reinigung","10% HP · cleanse","10% ОЗ · очищение"],"survival-instinct":["−48% Schaden · Speicher","−48% damage · store","−48% урона · запас"],"last-resolve":["6–10% LP Heilung","6–10% HP recovery","6–10% лечения ОЗ"],"champion-heart":["6,5% LP · Trefferheilung","6.5% HP · on-hit heal","6,5% ОЗ · лечение"],"last-bell":["+65–95% Schaden","+65–95% damage","+65–95% урона"],"be-water":["−50% Schaden · Speicher","−50% damage · store","−50% урона · запас"],"formless-flow":["+60–110% Schaden","+60–110% damage","+60–110% урона"],"honor-trial":["−42% Schaden · Speicher","−42% damage · store","−42% урона · запас"],"final-hunt":["+90–115% Schaden","+90–115% damage","+90–115% урона"],"cosmic-annihilation":["60% Echo · Fluch","60% echo · curse","60% эха · проклятие"],"null-field":["Fluch · +40% Schaden","Curse · +40% damage","Проклятие · +40% урона"],"necrotic-evolution":["8,5% LP · Reinigung","8.5% HP · cleanse","8,5% ОЗ · очищение"],"mutation-surge":["Bis +92% Schaden","Up to +92% damage","До +92% урона"],"rig-emergency-protocol":["−55% Schaden · 8% LP","−55% damage · 8% HP","−55% урона · 8% ОЗ"],"kinesis":["40% Schadensspeicher","40% damage storage","40% запаса урона"],"marker-convergence":["Fluch · Echo · Stase","Curse · echo · stasis","Проклятие · эхо · стазис"],"continental":["65% Reflexion · Heilung","65% reflect · heal","65% отражения · лечение"],"swap":["VIP heilt 10% LP/Runde","VIP heals 10% HP/round","VIP лечит 10% ОЗ/раунд"],"overdrive":["6 Zusatztreffer","6 extra hits","6 доп. ударов"],"rage":["3 Zusatztreffer","3 extra hits","3 доп. удара"],"universal-adrenaline-rush":["Adrenalinschub","Adrenaline Rush","Прилив адреналина"],"universal-armor-break":["Rüstungsbruch","Armor Break","Пробой брони"],"universal-armor":["Panzerung","Armor","Броня"],"universal-blessing":["Segen","Blessing","Благословение"],"universal-burn":["Brand","Burn","Горение"],"universal-cold-wave":["Kältewelle","Cold Wave","Волна холода"],"universal-curse":["Fluch","Curse","Проклятие"],"universal-emergency-injection":["Notfallinjektion","Emergency Injection","Экстренная инъекция"],"universal-emp-strike":["EMP-Schlag","EMP Strike","ЭМИ-удар"],"universal-energy-shield":["Energieschild","Energy Shield","Энергетический щит"],"universal-fragmentation":["Splitterimpuls","Fragmentation","Осколочный импульс"],"universal-life-leech":["Lebensraub","Life Leech","Вампиризм"],"universal-rage":["Kampfeswut","Rage","Ярость"],"universal-revive":["Wiederkehr","Revival","Возвращение"],"universal-stealth":["Tarnung","Stealth","Маскировка"],"universal-surplus":["Reserven","Surplus","Резерв"],"universal-target-lock":["Zielerfassung","Target Lock","Захват цели"],"universal-taunt":["Provokation","Taunt","Провокация"],"universal-time-dilation":["Zeitdehnung","Time Dilation","Замедление времени"],"universal-toxin-release":["Toxinschub","Toxin Release","Выброс токсина"]});
function kwVipDynamicMarkup(b){
 const v=kwVipVisualState(b);if(!v)return '';
 const kind=v.kind,d=b.vipDynamic||{},encounter=kind==='marker-encounter',scene=encounter?null:KW_VIP_SCENE_ART[kind],signature=KW_VIP_SIGNATURES[kind],image=encounter?KW_MARKER_ART.nicole:signature?.art||KW_VIP_EVENT_ART[kind];
 const backdrop=scene?'<div class="kwVipSceneBackdrop" aria-hidden="true"><img src="'+scene+'" alt="" decoding="async"></div>':'';
 if(performance.now()>=v.deadline)return backdrop;
 const left=Math.ceil(Math.max(0,(d.end||0)-b.turn)/2),title=encounter?hubLabel('MAKE US WHOLE · Encounter','MAKE US WHOLE · Encounter','СДЕЛАЙ НАС ЕДИНЫМ · Фаза'):signature?hubLabel(...signature.n):kind==='rage'?hubLabel('Baba Yaga · Rage Mode','Baba Yaga · Rage Mode','Баба-яга · Ярость'):hubLabel(...KW_VIP_DYNAMIC_LABELS[kind]);
 const cardTitle=kind==='swap'&&d.guest!=null?kwVipDynamicName(b):title;
 const rounds=encounter?Math.ceil((b.marker.end-b.turn)/2):signature?Math.ceil(Math.max(0,b.vipSignatureState.end-b.turn)/2):left;
 const duration=encounter||signature||kind==='continental'||kind==='swap'?hubLabel(rounds+' Runden',rounds+' rounds','Раундов: '+rounds):kind==='overdrive'?hubLabel('Nächste Serie','Next sequence','След. серия'):hubLabel('Bis Kampfende','Until fight end','До конца боя');
 const summary=encounter?hubLabel('Marker Infection · 5 Phasenrunden','Marker Infection · 5 phase rounds','Заражение Маркером · 5 раундов'):hubLabel(...KW_VIP_CARD_SUMMARY[kind]),effect=signature||(typeof KW_BATTLE_EFFECTS!=='undefined'?KW_BATTLE_EFFECTS[kind==='rage'?'wickRageCard':kind==='overdrive'?'wickOverdrive':kind==='swap'?'vipGuest':kind]:null);
 const details=effect?hubLabel(...effect.d):summary;
 const guestFrame=kind==='swap'&&d.guest!=null?(KW_VIP_SIGNATURES[KW_VIP_SIGNATURE_ROSTER[b.o.vipId]?.[0]]?.art||KW_VIP_SIGNATURES.contingency.art):null;
 const banner=image?'<img class="kwVipEventArt" src="'+image+'" alt="'+logEscape(title)+'" decoding="async">':guestFrame?'<div class="kwVipEventGenericCard kwVipGuestCard" style="--kwGuestFrame:url(\''+guestFrame+'\')"><img class="kwVipGuestCardPortrait" src="'+kwVipDynamicPortrait(b)+'" alt="" decoding="async"><div class="kwVipGuestCardTitle"><span aria-hidden="true">⇄</span><b>'+logEscape(kwVipDynamicName(b))+'</b></div></div>':'<div class="kwVipEventGenericCard"><span aria-hidden="true">⇄</span><b>'+logEscape(title)+'</b></div>';
 return backdrop+'<div class="kwVipEventLayer" hidden data-kw-vip-cinematic="'+v.token+'" data-kw-vip-duration="'+v.duration+'" data-kw-vip-kind="'+kind+'" style="position:absolute;inset:0;pointer-events:none" aria-live="polite"><div class="kwVipEventVeil" aria-hidden="true"></div><div class="kwVipEventFlash" aria-hidden="true"></div><div class="kwVipEventRing" aria-hidden="true"></div><div class="kwVipEventBanner" role="status" aria-label="'+logEscape(cardTitle+' · '+duration+' · '+details)+'" title="'+logEscape(details)+'"><div class="kwVipEventFace">'+banner+'</div><div class="kwVipEventCaption"><b class="kwVipEventTitle">'+logEscape(cardTitle)+'</b><div class="kwVipEventSubtitle">'+logEscape(summary)+'</div><small class="kwVipEventDuration">'+logEscape(duration)+'</small></div></div></div>';
}

// Nicole is a presentation-only portrait and speaker; profileArt and saved data are never written.
function kwMarkerLiveGate(b,fx,now=performance.now()){
 const m=kwMarkerState(b,fx);if(!m)return false;
 if(skippingBattle){if(b.markerVisual){delete b.markerVisual;b.dialogue45={}}return false}
 if(!kwMarkerDue(b,m)&&!b.markerVisual)return false;
 const v=b.markerVisual??={started:now,stage:-1};
 const durations=[500,1300,1500,1250,600];
 const stage=v.stage<0?0:now-v.stageAt>=durations[v.stage]?v.stage+1:v.stage;
 if(stage===5){delete b.markerVisual;b.dialogue45={};return false}
 if(stage!==v.stage){v.stage=stage;v.stageAt=now;b.hit=null;b.healPop=b.foeHealPop=0;kwMarkerDialogue(b,stage);kwMarkerRender()}
 return true;
}
// Render only the battle region during the pause. The normal renderer also settles
// resource timers and saves; neither belongs in a purely visual hallucination.
function kwMarkerRender(){
 const screen=$('screen'),arena=screen?.querySelector('.arena'),log=screen?.querySelector('.raidLog');if(!arena||!log)return;
 const old=log.querySelector('.raidRecent'),top=old?.scrollTop||0,follow=kwFightLogAtEnd(old),scroll=screen.scrollTop;
 const t=document.createElement('template');t.innerHTML=fightView();const nextArena=t.content.querySelector('.arena'),nextLog=t.content.querySelector('.raidLog');if(!nextArena||!nextLog)return;
 arena.replaceWith(nextArena);log.replaceWith(nextLog);screen.__kwRenderedMarkup=null;screen.scrollTop=scroll;
 const recent=nextLog.querySelector('.raidRecent');if(recent)recent.scrollTop=follow?recent.scrollHeight:top;
 window.kwRequestPresentation?.();
}
function kwMarkerHUD(b){
 const m=b.marker;if(!b.running||!kwMarkerEncounter(b))return '';
 const pct=m?.percent||0,tier=kwMarkerTier(m),cool=m?.cooling?Math.max(0,Math.ceil((m.ready-b.turn)/2)):0;
 const name=hubLabel(...KW_MARKER_STAGES[tier]),label=cool?hubLabel('Cooldown','Cooldown','Перезарядка')+' '+cool:m?.active?hubLabel('Overload','Overload','Перегрузка')+' '+Math.ceil((m.end-b.turn)/2):pct+'%';
 return `<button type="button" class="kwMarkerMeter" onclick="kwMarkerDetail()" aria-label="${logEscape(name+' · '+label)}" title="${logEscape(name+' · '+label)}"><span class="kwMarkerMeterSegments" aria-hidden="true">${Array.from({length:4},(_,i)=>`<i style="--fill:${Math.max(0,Math.min(100,(pct-i*25)*4))}%"></i>`).join('')}</span><span class="kwMarkerMeterLabel">${label}</span></button>`;
}
function kwMarkerDetail(){
 if(!battle?.running||!kwMarkerEncounter(battle))return;
 const L=hubLabel,m=battle.marker||{},tier=kwMarkerTier(m),descriptions=[L('Dezente Marker-Aktivität.','Subtle Marker activity.','Слабая активность Маркера.'),L('Stase-Folgeangriff +25 Prozentpunkte.','Stasis follow-up +25 percentage points.','Следующий удар стазиса +25 п.п.'),L('Kinese-Speicher bis 150% Basisangriff.','Kinesis storage up to 150% base attack.','Кинезис до 150% базовой атаки.'),L('Schadensecho +30 Prozentpunkte; HP verschleiert.','Damage echo +30 percentage points; HP obscured.','Эхо урона +30 п.п.; ОЗ скрыты.'),L('Nicole-Halluzination, Infektion und fünf Overload-Runden.','Nicole hallucination, infection and five overload rounds.','Галлюцинация Николь, заражение и пять раундов перегрузки.')];
 $('modal').hidden=false;$('modal').innerHTML=`<div class="sheet kwBattleEffectSheet" role="dialog" aria-modal="true"><div class="row"><h3>Marker Resonance · ${m.percent||0}%</h3><button class="close" onclick="closeItem()">×</button></div><p>${L('Treffer +4 · Krit +8 zusätzlich · erlittener Krit +5 · Stase +15 · Kinese-Entladung +10','Hit +4 · crit +8 extra · received crit +5 · stasis +15 · kinesis discharge +10','Удар +4 · крит +8 · полученный крит +5 · стазис +15 · разряд +10')}</p>${KW_MARKER_STAGES.map((n,i)=>`<p class="${tier===i?'gold':''}"><b>${i*25}% · ${L(...n)}</b><br>${descriptions[i]}</p>`).join('')}<button class="primary" onclick="closeItem()">${L('Schließen','Close','Закрыть')}</button></div>`;
}
function kwMarkerSwap(b){return !!b.markerVisual&&b.markerVisual.stage>=1&&b.markerVisual.stage<=3}
function kwMarkerObscured(b){return b.running&&kwMarkerEncounter(b)&&kwMarkerTier(b.marker)>=3}
function kwMarkerLayers(b){
 if(!b.running||!kwMarkerEncounter(b))return '';
 const tier=kwMarkerTier(b.marker),visual=b.markerVisual,active=!!b.marker?.active,ghost=!!visual||active||tier>=3||(tier===2&&Math.floor(b.turn/2)%3===1);
 const remaining=active?Math.max(1,Math.ceil((b.marker.end-b.turn)/2)):0,phase=active?6-remaining:0;
 const phaseName=active?hubLabel(...[["Infektion","Infection","Заражение"],["Stase","Stasis","Стазис"],["Kinese-Speicher","Kinesis storage","Накопление кинезиса"],["Entladung","Discharge","Разряд"],["Marker-Echo","Marker echo","Эхо Маркера"]][Math.min(4,Math.max(0,phase-1))]):"";
 return `<div class="kwMarkerBackground" aria-hidden="true">${tier>=2||active||visual?`<img class="kwMarkerIndustrial" src="${KW_MARKER_ART.scene}" alt="">`:''}${ghost?`<img class="kwMarkerGhost" src="${KW_MARKER_ART.nicole}" alt="">`:''}<i class="kwMarkerGlyph"></i><i class="kwMarkerFog"></i></div><div class="kwMarkerDistortion" aria-hidden="true"><i></i><i></i></div>${visual?`<div class="kwMarkerSequence" role="status" aria-live="polite"><b>${visual.stage===4?hubLabel('Realität kehrt zurück','Reality returns','Реальность возвращается'):'MAKE US WHOLE'}</b><small>${visual.stage===0?hubLabel('STASE','STASIS','СТАЗИС'):visual.stage===2?'Nicole':hubLabel('Marker-Halluzination','Marker hallucination','Галлюцинация Маркера')}</small></div>`:active?`<div class="kwMarkerSequence kwMarkerOverload" role="status"><b>MAKE US WHOLE · ${phase}/5</b><small>${phaseName}</small><span class="kwMarkerPhaseSteps" aria-hidden="true">${Array.from({length:5},(_,i)=>`<i class="${i<phase?'on':''}"></i>`).join('')}</span></div>`:''}`;
}
function fightDecay(b,k){b.effects[k]=Math.max(0,(b.effects[k]||0)-1);}
function healBattle(b,amount,label,kind='heal',delay=b.hit?.travel??0){if(b.h<=0)return 0;let n=Math.max(0,Math.min(b.p.hp-b.h,Math.floor(amount*(b.effects.wound?.65:1)*kwHealingFactor(kwBattleWeaponFx(b)[0]))));if(n){b.h+=n;b.healed+=n;b.healPop=n;if(n>=b.p.hp*.08&&typeof kwReactionMark==='function')kwReactionMark(b,'player','heal');kwBattleCue(b,kind,true,delay,kind==='leech'?'leech':'',n);battleLog(b,label+': +'+num(n)+' LP','healing');if(!parent.kwCombatFX)AudioGame.fx('heal')}return n}
function procBattle(b,player,damage,crit){let p=b.p,e=b.effects;
 if(player){healBattle(b,damage*p.pctLeech,hubLabel('Lebensraub','Life leech','Вампиризм'),'leech');if(b.e>0){if(Math.random()<p.pctBleed){fightEffect(b,'bleed',2);b.bleedDamage=Math.max(1,Math.floor(damage*.15/kwMarkerAttackFactor(kwBattleWeaponFx(b)[0])));kwBattleCue(b,'proc',false,b.hit?.travel??0,'bleed');battleLog(b,hubLabel('Gegner blutet (2 Runden)','Enemy bleeds (2 rounds)','Кровотечение врага (2 раунда)'),'debuff')}if(Math.random()<p.pctWeaken){fightEffect(b,'weaken',2);kwBattleCue(b,'proc',false,b.hit?.travel??0,'weaken');battleLog(b,hubLabel('Gegner geschwächt: −15 % Schaden (2 Angriffe)','Enemy weakened: −15% damage (2 attacks)','Враг ослаблен: −15% урона (2 атаки)'),'debuff')}}if(crit&&Math.random()<p.pctFury){fightEffect(b,'fury',2);kwBattleCue(b,'proc',true,b.hit?.travel??0,'fury');battleLog(b,hubLabel('Krit-Rausch: +12 % Schaden (2 Angriffe)','Crit frenzy: +12% damage (2 attacks)','Критический раж: +12% урона (2 атаки)'),'buff')}}
 else if(b.h>0){healBattle(b,damage*p.pctRecoup,hubLabel('Schadensrückgewinnung','Damage recovery','Возмещение урона'),'recoup');if(b.e>0&&Math.random()<p.pctCounter){let n=Math.min(b.e,kwRedTeamDamage(b,Math.max(1,Math.round(p.atk*kwMarkerAttackFactor(kwBattleWeaponFx(b)[0])*.5*(1-reduction(b.foe.def*(b.phase===1?1.35:1),b.o.l))))));b.e-=n;kwBattleCue(b,'counter',true,(b.hit?.travel??0)+35,'',n);battleLog(b,hubLabel('Konterattacke','Counterattack','Контратака')+': '+num(n)+hubLabel(' Schaden',' damage',' урона'),'counter');if(!parent.kwCombatFX)AudioGame.fx('counter',(b.hit?.travel??0)/1000+.085);healBattle(b,n*p.pctLeech,hubLabel('Lebensraub (Konter)','Life leech (counter)','Вампиризм (контратака)'),'leech',(b.hit?.travel??0)+100)}}
}
function kwPveFoeEmit(b,kind,player,value){
 const labels={bleed:['Blutung','Bleed','Кровотечение'],weaken:['Schwächung','Weaken','Ослабление'],fury:['Krit-Rausch','Critical frenzy','Критический раж'],regen:['Regeneration','Regeneration','Регенерация'],recoup:['Schadensrückgewinnung','Damage recovery','Возмещение урона'],leech:['Lebensraub','Life leech','Вампиризм'],counter:['Konterattacke','Counterattack','Контратака'],mythHit:['Mythischer Zusatztreffer','Mythic extra hit','Мифический дополнительный удар'],heal:['Heilung','Healing','Лечение']};
 const heal=['regen','recoup','leech','heal'].includes(kind),label=hubLabel(...labels[kind]);
 const procKind=['bleed','weaken','fury'].includes(kind);
 if(kind==='heal')kwBattleCue(b,'heal',player,b.hit?.travel??0,'holy',value);
 else kwBattleCue(b,procKind?(kind==='bleed'&&value?'dot':'proc'):kind==='mythHit'?'counter':kind,player,b.hit?.travel??0,procKind?kind:kind==='leech'?'leech':'',value);
 if(!player&&heal&&value){b.foeHealPop=(b.foeHealPop||0)+value;if(value>=b.eh*.08&&typeof kwReactionMark==='function')kwReactionMark(b,'enemy','heal')}if(kind==='bleed'&&value>0&&typeof kwReactionMark==='function')kwReactionMark(b,player?'player':'enemy','bleed');
 battleLog(b,(player?profileName():b.o.enemy)+' · '+label+(value?' '+(heal?'+':'−')+num(value)+(heal?' LP':hubLabel(' Schaden',' damage',' урона')):''),heal?'healing':kind==='fury'?'buff':kind==='counter'?'counter':'debuff');
}
function kwEnemyProfileLabels(f){
 if(!f.enemyTraits)return [];
 const names={armor:['Gepanzert','Armored','Бронированный'],dodge:['Flink','Elusive','Ловкий'],regen:['Regeneration','Regeneration','Регенерация'],counter:['Konter','Counter','Контратака'],fury:['Krit-Rausch','Critical frenzy','Критический раж'],recoup:['Schadensrückgewinnung','Damage recovery','Возмещение урона']};
 const labels=f.enemyTraits.map(k=>names[k]?hubLabel(...names[k]):kwWeaponEffectsLabel(k));
 if(f.vipMechanic!==undefined&&KW_VIP_MECHANICS[f.vipMechanic])labels.push(hubLabel(...KW_VIP_MECHANICS[f.vipMechanic].slice(0,3)));if(f.headHunter)labels.push('Headhunter');if(f.wickRage)labels.push(hubLabel(...KW_EPIC_LABELS.wickRage));if(f.isaacStasis)labels.push(hubLabel(...KW_EPIC_LABELS.isaacStasis));if(f.redGuard)labels.push(hubLabel('Demba · Loyalität ohne Grenzen','Demba · Loyalty without limits','Демба · Безграничная верность'));if(f.enemySet)labels.push(hubLabel(...SET47[f.enemySet.index].n)+' '+f.enemySet.pieces+'/8');
 if(f.enemyEnchant!==undefined)labels.push('✦ '+hubLabel(...ENCHANT47[f.enemyEnchant].n));for(const {index,pieces} of f.enemySets||[])labels.push(hubLabel(...SET47[index].n)+' '+pieces+'/8');for(const index of f.enemyEnchants||[])labels.push('✦ '+hubLabel(...ENCHANT47[index].n));
 return labels;
}
function kwEnemyProfileLog(b){const labels=kwEnemyProfileLabels(b.foe);if(b.o.eliteRank)battleLog(b,hubLabel('Elite-Stufe','Elite stage','Элитный этап')+' '+b.o.eliteRank+'/10','warning');if(labels.length)battleLog(b,hubLabel('Gegnerfähigkeiten','Enemy abilities','Способности врага')+': '+labels.join(' · '),'system')}
// Read-only inspection uses the current encounter and never changes its combat state.
var kwBattleInspection=null;
function kwBattleInspectSlow(b=battle){return !!b?.running&&kwBattleInspection?.battle===b}
function kwBattleInspectInterval(b=battle){return kwBattleInspectSlow(b)?Math.max(3375,gmBattleInterval(3375)):gmBattleInterval(fast?225:675)}
function kwBattleInspectTimer(){if(battle?.running&&!skippingBattle){clearInterval(timer);timer=setInterval(tick,kwBattleInspectInterval())}}
function kwBattleInspectClose(){
 if(!kwBattleInspection)return false;
 const current=kwBattleInspection.battle;kwBattleInspection=null;
 if(battle===current&&current.running){kwBattleInspectTimer();return true}return false;
}
function kwBattleInspectLive(b,player){
 const p=player?b.p:b.foe,hp=player?b.h:b.e,L=hubLabel,fx=kwBattleEffects(b,player),hidden=!player&&!!b.marker&&kwMarkerObscured(b);
 const active=fx.map(({id,turns,display})=>{const e=KW_VIP_SIGNATURES[id]||KW_BATTLE_EFFECTS[id];if(!e)return '';return '<div class="kwCombatInspectEffect">'+kwEffectIcon(id)+'<span>'+logEscape(L(...e.n))+(display!=null?' · '+logEscape(display):turns?' · '+turns:'')+'<small>'+logEscape(L(...e.d))+'</small></span></div>'}).join('');
 return '<div class="row"><b>'+L('Lebenspunkte','Health','Здоровье')+'</b><b>'+(hidden?'??? / ???':fmt(hp)+' / '+fmt(p.hp))+'</b></div><div class="bar"><i style="width:'+(hidden?100:Math.max(0,Math.min(100,100*hp/p.hp)))+'%"'+(hidden?' class="kwMarkerHiddenHP"':'')+'></i></div><small>'+L('Aktion','Action','Действие')+' '+b.turn+(b.running?'':' · '+L('Kampf beendet','Combat finished','Бой завершён'))+'</small><h3>'+L('Aktive Effekte','Active effects','Активные эффекты')+'</h3>'+(active||'<small>'+L('Keine aktiven Effekte','No active effects','Нет активных эффектов')+'</small>');
}
function kwBattleInspectGear(b,player){
 const L=hubLabel,p=player?b.p:b.foe,q=player?s:(b.o.rival?.inspection||p.equipment),rows=[];
 if(q&&Array.isArray(q.eq)){
  const counts=new Map();
  for(const it of q.eq.filter(Boolean)){if(set47(it))counts.set(it.set47,(counts.get(it.set47)||0)+1);const wick=typeof kwWickEffectText==='function'?kwWickEffectText(it):'';if(wick)rows.push('<small>'+logEscape(name(it))+' · '+logEscape(wick)+'</small>');const e=enchant47(it);if(e)rows.push('<small>'+logEscape(name(it))+' · '+logEscape(L(...e.n))+' · '+logEscape(enchantDescription47(e))+'</small>');const myth=myth47(it);if(myth)rows.push('<small>'+logEscape(name(it))+' · '+logEscape(L(...myth.n))+' · '+logEscape(L(...myth.d))+'</small>')}
  for(const [index,count] of counts){const set=SET47[index];rows.push('<b>'+logEscape(L(...set.n))+' · '+count+'/8</b>'+set.b.map(([k,v],i)=>'<small>'+((i+1)*2)+' '+L('Teile','pieces','части')+' · '+logEscape(bonus47Label(k,v))+(count>=(i+1)*2?' ✓':'')+'</small>').join(''))}
  return '<div class="kwInspectGearGrid">'+kwRankGearMarkup(q)+'</div>'+rows.join('');
 }
 return '<small>'+L('Keine Ausrüstung gespeichert','No equipment recorded','Экипировка не сохранена')+'</small>';
}
function kwBattleInspectMarkup(b,player){
 const p=player?b.p:b.foe,L=hubLabel,level=player?(b.playerLevel??s.level):b.o.l,label=player?profileName():kwVipDynamicName(b),art=player?profileArt():kwVipDynamicPortrait(b);
 const metrics=[[L('Angriff','Attack','Атака'),p.atk],[L('Max. LP','Max HP','Макс. ОЗ'),!player&&kwMarkerObscured(b)?'???':p.hp],[L('Rüstung','Armor','Броня'),p.def],[L('Kritchance','Crit chance','Шанс крита'),Math.round((p.crit||0)*1000)/10+'%'],[L('Ausweichen','Dodge','Уклонение'),combatPct(kwWeaponDodge(kwDodgeAgainst(p.dodge,level,player?b.o.l:b.playerLevel),b.weaponFx?.[player?0:1]||{}))]];
 const passives=combatMods.filter(m=>Number(p[m[0]])>0).map(m=>'<div class="row"><small>'+logEscape(L(...m.slice(1,4)))+'</small><b>'+Math.round(p[m[0]]*10000)/100+'%</b></div>').join('');
 const traits=!player?kwEnemyProfileLabels(p):[];if(!player&&p.vipMechanic!==undefined&&KW_VIP_MECHANICS[p.vipMechanic])traits.push(L(...KW_VIP_MECHANICS[p.vipMechanic].slice(3,6)));if(!player&&p.redGuard&&!b.o.vip)traits.push(L('Unter 60 % LP: Demba schützt drei Treffer (−40 %) und kontert mit 50 % Angriff. Einmal pro Kampf.','At 60% HP: Demba shields three hits (−40%) and counters for 50% attack. Once per fight.','При 60% ОЗ: Дэмбе защищает от трёх попаданий (−40%) и контратакует на 50% атаки. Раз за бой.'));
 return '<div class="sheet kwInspectSheet kwCombatInspectSheet" role="dialog" aria-modal="true"><div class="row"><b>'+L('Kampfinspektion','Combat inspection','Осмотр бойца')+'</b><button class="close" onclick="closeItem()">×</button></div><div class="kwInspectHead"><img src="'+art+'" alt=""><div><h3>'+logEscape(label)+'</h3><b class="gold">Lv '+fmt(level)+'</b></div></div><div id="kwCombatInspectLive">'+kwBattleInspectLive(b,player)+'</div><div class="kwInspectMetrics">'+metrics.map(([k,v])=>'<div><small>'+logEscape(k)+'</small><b>'+logEscape(typeof v==='number'?fmt(v):v)+'</b></div>').join('')+'</div>'+(Array.isArray(p.a)?'<div class="kwInspectStats">'+attrs.map((n,i)=>'<div class="row"><small>'+logEscape(n)+'</small><b>'+fmt(p.a[i]||0)+'</b></div>').join('')+'</div>':'')+'<h3>'+L('Passive Boni','Passive bonuses','Пассивные бонусы')+'</h3>'+(traits.length?'<small>'+logEscape(traits.join(' · '))+'</small>':'')+(passives||'<small>—</small>')+'<h3>'+L('Ausrüstung','Equipment','Экипировка')+'</h3>'+kwBattleInspectGear(b,player)+'<button class="primary" onclick="closeItem()">'+L('Schließen','Close','Закрыть')+'</button></div>';
}
function kwBattleInspectShow(b,player,markup,kind='profile',id=null){
 const already=kwBattleInspectSlow(b),modal=$('modal');
 kwBattleInspection={battle:b,opponent:b.o,player:!!player,kind,id};
 modal.innerHTML=markup;modal.hidden=false;
 if(b.running&&!already)kwBattleInspectTimer();render();return true;
}
function kwBattleInspectOpen(player){
 if(!battle||page!=='Kampf'||skippingBattle)return false;
 return kwBattleInspectShow(battle,player,kwBattleInspectMarkup(battle,!!player));
}
function kwBattleInspectSync(){
 const q=kwBattleInspection;if(!q)return;
 if(q.battle!==battle||page!=='Kampf'||$('modal').hidden){kwBattleInspectClose();return}
 if(q.kind==='effect'){
  const live=$('kwBattleEffectLive');if(!live){kwBattleInspectClose();return}
  if(q.opponent!==battle.o){closeItem();return}
  live.innerHTML=kwBattleEffectLive(battle,q.id,q.player);return;
 }
 const live=$('kwCombatInspectLive');if(!live){kwBattleInspectClose();return}
 if(q.opponent!==battle.o){q.opponent=battle.o;$('modal').innerHTML=kwBattleInspectMarkup(battle,q.player);return}
 live.innerHTML=kwBattleInspectLive(battle,q.player);
}
function kwBattleWeaponFx(b){return b.weaponFx??=[{},{}]}
function kwEpicLive(b,player,action,damage=0,crit=false){
 const w=kwBattleWeaponFx(b),a={hp:b[player?'h':'e'],stats:player?b.p:b.foe,weaponFx:w[player?0:1]},q={hp:b[player?'e':'h'],stats:player?b.foe:b.p,weaponFx:w[player?1:0]};
 (player?q:a).incomingDamage=n=>kwRedTeamDamage(b,n);
 let previousActorHP=a.hp,previousTargetHP=q.hp;
 const emit=(id,side,value)=>{const who=side?!player:player,healing=value>0&&(side?q.hp>previousTargetHP:a.hp>previousActorHP);previousActorHP=a.hp;previousTargetHP=q.hp;if(id==='markerEcho'&&value<0)b.markerEchoVisual={turn:b.turn};if(b.o.vip&&((id.startsWith('vip')||id==='wickRage'||id==='isaacStasis'||id==='headHunter')&&(!player||id.startsWith('vip'))))kwVipEvent(b,'ability');kwBattleCue(b,'epic',who,action==='start'?0:125,id,value);battleLog(b,hubLabel(...KW_EPIC_LABELS[id])+(value?' · '+(value>0?'+':'−')+Math.abs(value)+' LP':''),value<0?'critical':'buff',false,{group:healing?'healing':'effects'})};
 let result=damage;if(action==='start')kwEpicStart(a,q,b.turn,emit);else if(action==='guard')result=kwEpicGuard(a,q,damage,b.turn,emit);else kwEpicHit(a,q,damage,crit,b.turn,emit);
 b[player?'h':'e']=a.hp;b[player?'e':'h']=q.hp;return result;
}
function kwBattleRevive(b,player){
 const key=player?'h':'e',stats=player?b.p:b.foe,fx=kwBattleWeaponFx(b)[player?0:1],hp=kwRevive(b[key],stats,fx,b.turn);
 if(hp===b[key])return false;b[key]=hp;if(typeof kwReactionMark==='function')kwReactionMark(b,player?'player':'enemy','revive');kwBattleCue(b,'revive',player,(b.hit?.travel??110)+30,'cross',hp);battleLog(b,hubLabel('Kreuz der letzten Spülung · Wiederbelebung','Cross of the Last Flush · Revived','Крест последнего смыва · Воскрешение')+' +'+num(hp)+' LP','buff',false,{group:'healing'});return true;
}
function kwBattleProc(b,player,damage){
 if((player?b.h:b.e)<=0||damage<=0||kwBattleWeaponFx(b)[player?0:1].epicSilence?.turns)return;
 const fx=kwBattleWeaponFx(b),idx=player?0:1,proc=kwWeaponProc(player?b.p:b.foe,damage,fx[idx],fx[1-idx]);
 if(proc.extra){const key=player?'e':'h',n=Math.min(b[key],player?kwRedTeamDamage(b,proc.extra):proc.extra);b[key]-=n;if(n)kwBattleCue(b,'proc',!player,(b.hit?.travel??0)+45,'lightning',n);battleLog(b,kwWeaponEffectsLabel('lightning')+': '+num(n)+' '+hubLabel('Schaden','damage','урона'),'debuff')}
 if(proc.heal){if(player)healBattle(b,proc.heal,kwWeaponEffectsLabel('holy'));else kwPveFoeHeal(b,proc.heal,fx[1],(k,p,n)=>kwPveFoeEmit(b,k,p,n))}
 const hpKey=player?'e':'h',stats=player?b.p:b.foe;
 if(stats.shrineDouble&&Math.random()<.20){const raw=Math.max(1,Math.round(damage*.70)),bonus=Math.min(b[hpKey],player?kwRedTeamDamage(b,raw):raw);b[hpKey]-=bonus;if(bonus)kwBattleCue(b,'double',player,(b.hit?.travel??0)+55,'toilet',bonus);battleLog(b,kwWeaponEffectsLabel('shrineDouble')+': '+num(bonus)+' '+hubLabel('Schaden','damage','урона'),'critical')}
 const strike=kwShrineStrike(player?b.p:b.foe,damage,fx[idx]);
 const extra=Math.min(b[hpKey],player?kwRedTeamDamage(b,strike):strike);
 if(extra){b[hpKey]-=extra;kwBattleCue(b,'flush',player,(b.hit?.travel??0)+60,'toilet',extra);battleLog(b,kwWeaponEffectsLabel('shrineStrike')+': '+num(extra)+' '+hubLabel('Schaden','damage','урона'),'critical')}
 for(const id of proc.events)if(id!=='lightning'&&id!=='holy'){kwBattleCue(b,'proc',id==='arcane'?player:!player,(b.hit?.travel??0)+35,id);battleLog(b,kwWeaponEffectsLabel(id)+' · '+hubLabel('Effekt aktiv','Effect active','Эффект активен'),'debuff')}
}
function kwBattleWeaponStatus(b,player){if(!b.running)return {};return b.duel?.fighters[player?0:1]?.weaponFx||kwBattleWeaponFx(b)[player?0:1]}
function kwBattleWeaponVisual(b,player){
 if(!b.running)return '';
 const fx=kwBattleWeaponStatus(b,player),aura=(player?b.p:b.foe).weaponAura,bleed=b.duel?.fighters[player?0:1]?.bleed||(player?b.effects?.playerBleed:b.effects?.bleed);
 const duel=b.duel?.fighters[player?0:1],e=b.effects||{},statuses=['frost','poison','fire','shadow','arcane',...KW_CONTROL_KEYS].filter(id=>fx[id]?.turns>0);
 if(bleed)statuses.push('bleed');if(duel?.weaken||(player?e.playerWeaken:e.weaken))statuses.push('weaken');if(player&&e.wound)statuses.push('wound');
 const allowed=['poison','fire','frost','lightning','holy','shadow','arcane','bleed','leech','weaken'];
 const phase=!player&&b.phase===2?'rage':!player&&b.phase===1?'armor':(player?(b.duel?.fighters[0]?.fury||b.effects?.fury):(b.duel?.fighters[1]?.fury||b.effects?.foeFury))?'fury':'';
 return (!player&&b.foe.wickRage&&b.phase===2?' kwVipWickRage':'')+(!player&&b.foe.isaacStasis?' kwVipIsaac':'')+(!player&&b.o.vip&&b.redGuard?.left?' kwVipRedShield':'')+(allowed.includes(aura)?' kwAura-'+aura:'')+[...new Set(statuses)].map(id=>' kwStatus-'+id).join('')+(phase?' kwFrame-'+phase:'')+(fx.epicFreeze?.turns?' kwFrame-frost':fx.epicStun?.turns?' kwFrame-lightning':fx.epicSlow?.turns?' kwFrame-frost':fx.epicCurse?.turns?' kwFrame-shadow':'')+(fx.reviveArmorUntil&&kwReviveRound(b.turn)<=fx.reviveArmorUntil?' kwFrame-holy':'');
}
const KW_BATTLE_EFFECTS={
 revive:{tile:11,n:['Wiederbelebung','Revive','Воскрешение'],d:['60% Maximal-LP bei einem tödlichen Treffer; 30 Runden gemeinsame Abklingzeit.','60% maximum HP on a lethal hit; 30-round shared cooldown.','60% макс. ОЗ при смертельном ударе; общий КД 30 раундов.']},
 reviveRecovery:{tile:11,n:['Gnade nach Wiederbelebung','Grace after revival','Благодать после воскрешения'],d:['10% Maximal-LP je eigener Aktion, solange die Heilung aktiv ist.','10% maximum HP per own action while active.','10% макс. ОЗ за своё действие, пока эффект активен.']},
 reviveArmor:{tile:9,n:['Wiederbelebungsrüstung','Revival armor','Броня воскрешения'],d:['40% zusätzliche Rüstung während der Schutzdauer.','40% additional armor while active.','+40% брони на время защиты.']},
 vipGuest:{tile:9,n:['Verstärkung','Reinforcement','Подкрепление'],d:['Der Gast übernimmt vorübergehend den Kampf. Der zurückgezogene VIP regeneriert pro vollständiger Runde 10% seiner Maximal-LP und kehrt nach Ablauf oder Niederlage des Gastes zurück.','The guest temporarily takes over. The withdrawn VIP recovers 10% of maximum HP per full round and returns when the guest is defeated or the phase ends.','Гость временно вступает в бой. VIP в резерве восстанавливает 10% максимальных ОЗ за полный раунд и возвращается после поражения гостя или окончания фазы.']},
 continental:{tile:9,n:['Continental Ground','Continental Ground','Территория Континенталя'],d:['Fünf Runden: John greift nicht an, reflektiert 65 % des direkten Trefferschadens und heilt sich um 20 % des reflektierten Schadens.','Five rounds: John does not attack, reflects 65% of direct hit damage and heals for 20% of reflected damage.','Пять раундов: Джон не атакует, отражает 65% прямого урона и восстанавливает 20% отражённого урона.']},
 poison:{tile:0,n:['Gift','Poison','Яд'],d:['Verursacht zu Beginn der betroffenen Aktion Giftschaden. Ein erneuter Treffer verlängert den Effekt und behält den stärkeren Schaden.','Deals poison damage at the start of the affected action. Reapplication refreshes the effect and keeps the stronger damage.','Наносит урон ядом в начале действия. Повторное наложение обновляет эффект и сохраняет больший урон.']},
 fire:{tile:1,n:['Brand','Burn','Горение'],d:['Verursacht zu Beginn der betroffenen Aktion Brandschaden. Ein erneuter Treffer verlängert den Effekt und behält den stärkeren Schaden.','Deals fire damage at the start of the affected action. Reapplication refreshes the effect and keeps the stronger damage.','Наносит урон огнём в начале действия. Повторное наложение обновляет эффект и сохраняет больший урон.']},
 frost:{tile:2,n:['Frost','Frost','Мороз'],d:['Angriff −10 % und Ausweichchance halbiert, solange Frost aktiv ist.','Attack −10% and dodge chance halved while frost is active.','Атака −10%, шанс уклонения вдвое ниже, пока действует мороз.']},
 shadow:{tile:3,n:['Schatten','Shadow','Тень'],d:['Das Ziel erleidet 10 % mehr direkten Schaden, solange Schatten aktiv ist.','The target takes 10% more direct damage while shadow is active.','Цель получает на 10% больше прямого урона, пока действует тень.']},
 arcane:{tile:4,n:['Arkaner Schutz','Arcane protection','Тайная защита'],d:['Der nächste direkte Treffer verursacht 15 % weniger Schaden. Der Schutz verfällt nach der nächsten eigenen Aktion.','The next direct hit deals 15% less damage. Protection expires after the next own action.','Следующее прямое попадание наносит на 15% меньше урона. Защита исчезает после следующего действия.']},
 bleed:{tile:5,n:['Blutung','Bleed','Кровотечение'],d:['Verursacht zu Beginn der betroffenen Aktion Blutungsschaden.','Deals bleed damage at the start of the affected action.','Наносит урон от кровотечения в начале действия.']},
 weaken:{tile:6,n:['Schwächung','Weaken','Ослабление'],d:['Angriff −15 %, solange die Schwächung aktiv ist.','Attack −15% while weakened.','Атака −15%, пока действует ослабление.']},
 fury:{tile:7,n:['Krit-Rausch','Critical frenzy','Критический раж'],d:['Angriff +12 %, solange der Krit-Rausch aktiv ist.','Attack +12% while critical frenzy is active.','Атака +12%, пока действует критический раж.']},
 wound:{tile:8,n:['Heilungsfluch','Healing curse','Проклятие лечения'],d:['Erhaltene Heilung −35 %, solange der Fluch aktiv ist.','Healing received −35% while the curse is active.','Получаемое лечение −35%, пока действует проклятие.']},
 armor:{tile:9,n:['Verstärkte Rüstung','Reinforced armor','Усиленная броня'],d:['Die Rüstung des Gegners ist in dieser Bossphase um 35 % erhöht.','Enemy armor is increased by 35% in this boss phase.','Броня противника увеличена на 35% в этой фазе босса.']},
 rage:{tile:10,n:['Bosswut','Boss rage','Ярость босса'],d:['Der Angriff des Gegners ist in dieser Bossphase um 25 % erhöht.','Enemy attack is increased by 25% in this boss phase.','Атака противника увеличена на 25% в этой фазе босса.']}
};
Object.assign(KW_BATTLE_EFFECTS,{"epicFreeze":{"n":["Eingefroren","Frozen","Заморожен"],"d":["Jeder vierte Treffer friert den Gegner für die nächste Aktion ein. 6 Runden gemeinsame Kontrollimmunität.","Every fourth landed hit freezes the enemy for their next action. Shared control immunity: 6 rounds.","Каждое четвёртое попадание замораживает врага на следующее действие. Общий иммунитет: 6 раундов."]},"epicStun":{"n":["Betäubt","Stunned","Оглушён"],"d":["Jeder dritte kritische Treffer betäubt den Gegner für die nächste Aktion. 6 Runden gemeinsame Kontrollimmunität.","Every third critical hit stuns the enemy for their next action. Shared control immunity: 6 rounds.","Каждый третий критический удар оглушает врага на следующее действие. Общий иммунитет: 6 раундов."]},"epicSlow":{"n":["Verlangsamt","Slowed","Замедлен"],"d":["Jeder dritte Treffer: Ziel für zwei eigene Aktionen verlangsamt, −35 % Angriff und −40 % Ausweichchance. 8 Runden Abklingzeit.","Every third hit slows the target for two actions: −35% attack and −40% dodge chance. 8-round cooldown.","Каждое третье попадание замедляет цель на два действия: −35% атаки и −40% уклонения. Перезарядка 8 раундов."]},"epicSilence":{"n":["Versiegelt","Sealed","Запечатан"],"d":["Kritische Treffer blockieren Waffenprocs und offensive epische Effekte bei der nächsten Aktion des Ziels. 8 Runden Abklingzeit.","Critical hits block weapon procs and offensive epic effects on the target's next action. 8-round cooldown.","Критические удары блокируют эффекты оружия и атакующие эпические эффекты на следующее действие цели. Перезарядка 8 раундов."]},"epicCurse":{"n":["Epischer Heilungsfluch","Epic healing curse","Эпическое проклятие лечения"],"d":["Jeder dritte Treffer halbiert die erhaltene Heilung für drei Aktionen des Ziels. Revive ausgenommen. 8 Runden Abklingzeit.","Every third hit halves healing received for three target actions, excluding revive. 8-round cooldown.","Каждое третье попадание снижает получаемое лечение вдвое на три действия цели, кроме воскрешения. Перезарядка 8 раундов."]}});
// Shared direct-file icon atlas for guide, combat tags and inspection.
const KW_EXTRA_EFFECT_TILES=Object.freeze({epicFreeze:0,epicStun:1,epicSlow:2,epicSilence:3,epicCurse:4,lightning:5,holy:6,leech:7,regen:8,recovery:9,counter:10});
const KW_VIP_ICON_TILES=Object.freeze({"blacklist":0,"contingency":1,"discipline":2,"oath":3,"override":4,"reboot":5,"no-compromise":6,"cobra-focus":7,"prediction-gigachad":8,"reality-override":9,"make-us-whole":10,"stasis-overload":11,"mimetic-alloy":12,"liquid-reform":13,"survival-instinct":14,"last-resolve":15,"champion-heart":16,"last-bell":17,"be-water":18,"formless-flow":19,"honor-trial":20,"final-hunt":21,"cosmic-annihilation":22,"null-field":23,"necrotic-evolution":24,"mutation-surge":25,"continental":26,"wickRageCard":27,"wickOverdrive":28});
const KW_VIP_ICON_ATLAS='./assets/vip/icons/signature-icons.webp?v=313cf204';
Object.assign(KW_BATTLE_EFFECTS,{
 wickRageCard:{n:['Rage Mode','Rage Mode','Режим ярости'],d:['Ab 40 % LP: bis zum Kampfende. John kann nach einem Treffer drei zusätzliche Treffer mit je 55 % des auslösenden Schadens ausführen; der normale Phasenbonus beträgt +25 % Angriff.','At 40% HP: lasts until the fight ends. After a hit John can deal three extra hits at 55% of triggering damage each; the normal phase bonus is +25% attack.','При 40% ОЗ: до конца боя. После попадания Джон может нанести три дополнительных удара по 55% исходного урона; обычный бонус фазы +25% атаки.']},
 wickOverdrive:{n:['Talent Overdrive','Talent Overdrive','Перегрузка таланта'],d:['Verstärkt die nächste Rage-Trefferserie von drei auf sechs Zusatztreffer mit je 55 % des auslösenden Schadens. Verbraucht sich bei der Auslösung.','Empowers the next Rage sequence from three to six additional hits, each dealing 55% of the triggering damage. Consumed on activation.','Усиливает следующую серию ярости с трёх до шести дополнительных ударов по 55% исходного урона. Расходуется при срабатывании.']}
});
Object.assign(KW_BATTLE_EFFECTS,{markerInfection:{n:['Marker-Infektion','Marker Infection','Заражение Маркером'],d:['Fünf Runden: Angriffsschaden −25%, Heilung −50%, Ausweichchance −30% relativ, eingehender Schaden +15%.','Five rounds: attack damage −25%, healing −50%, dodge chance −30% relative, incoming damage +15%.','Пять раундов: урон атаки −25%, лечение −50%, уклонение −30% относительно, входящий урон +15%.']}});
// Shared metadata for combat status, inspector and guide.
Object.assign(KW_BATTLE_EFFECTS,{"lightning":{"n":["Blitz","Lightning","Молния"],"d":["Sofort 20 % des auslösenden Treffers als zusätzlichen Schaden.","Immediately deals 20% of the triggering hit as extra damage.","Сразу наносит 20% урона вызвавшего удара дополнительно."],"group":"instant"},"holy":{"n":["Heilig","Holy","Святость"],"d":["Heilt sofort um 15 % des auslösenden Treffers, höchstens bis zu den maximalen LP.","Immediately heals 15% of the triggering hit, up to maximum HP.","Сразу лечит на 15% урона удара, не выше максимума ОЗ."],"group":"instant"},"leech":{"n":["Lebensraub","Life leech","Вампиризм"],"d":["Heilt dich um einen Anteil des verursachten Schadens.","Heals you for a share of damage dealt.","Лечит на долю нанесённого урона."],"group":"instant"},"regen":{"n":["Regeneration","Regeneration","Регенерация"],"d":["Heilt zu Beginn deiner Aktion einen Anteil deiner maximalen LP.","Heals a share of maximum HP at the start of your action.","В начале твоего действия восстанавливает долю максимальных ОЗ."],"group":"instant"},"recovery":{"n":["Schadensrückgewinnung","Damage recovery","Возмещение урона"],"d":["Heilt nach einem erlittenen Treffer einen Anteil des Schadens, solange du lebst.","After a hit, heals a share of damage taken while you are alive.","После попадания восстанавливает часть урона, пока герой жив."],"group":"instant"},"counter":{"n":["Konter","Counter","Контратака"],"d":["Kann nach einem gegnerischen Treffer einen Gegenangriff auslösen. Konter lösen keine weiteren Konter aus.","Can trigger a counterattack after an enemy hit. Counters cannot chain.","Может вызвать контратаку после удара врага. Контратаки не образуют цепочку."],"group":"instant"},"shrineStrike":{"n":["Dreifachspülung","Triple flush","Тройной смыв"],"d":["Jeder dritte gelandete Angriff verursacht 22 % Zusatzschaden.","Every third landed attack deals 22% bonus damage.","Каждое третье попадание наносит 22 % дополнительного урона."],"group":"shrine"},"shrineWard":{"n":["Dichtung der letzten Mahnung","Seal of the final notice","Прокладка последнего предупреждения"],"d":["Der erste direkte Treffer pro Gegner verursacht 25 % weniger Schaden.","The first direct hit from each opponent deals 25% less damage.","Первое прямое попадание каждого противника наносит на 25 % меньше урона."],"group":"shrine"},"shrineDouble":{"n":["Doppelschlag des Klempners","Plumber’s double strike","Двойной удар сантехника"],"d":["20 % Chance auf einen zweiten Treffer mit 70 % des verursachten Schadens.","20% chance for a second hit dealing 70% of damage dealt.","20% шанс второго удара на 70% нанесённого урона."],"group":"shrine"},"shrineCritical":{"n":["Krone des Kalkurteils","Crown of limescale judgment","Корона известкового суда"],"d":["Kritische Treffer verursachen 35 Prozentpunkte mehr Schaden.","Critical hits deal 35 percentage points more damage.","Критические удары наносят на 35 процентных пунктов больше урона."],"group":"shrine"},"shrineSurvival":{"n":["Pfandbon des Überlebens","Deposit receipt of survival","Чек выживания"],"d":["Einmal pro Kampf einen tödlichen direkten Treffer mit 1 LP überleben.","Survive one fatal direct hit per battle with 1 HP.","Один раз за бой пережить смертельный прямой удар с 1 ОЗ."],"group":"shrine"},"epicEcho":{"n":["Echo der verlorenen Sekunde","Echo of the lost second","Эхо потерянной секунды"],"d":["Jeder vierte gelandete Angriff speichert 65 % seines Schadens. Zwei eigene Runden später trifft ein Zeit-Echo.","Every fourth landed hit stores 65% of its damage. A time echo strikes two own rounds later.","Каждое четвёртое попадание сохраняет 65% урона. Через два своих раунда срабатывает эхо."],"group":"epic"},"epicReactor":{"n":["Instabiler Reaktorkern","Unstable reactor core","Нестабильное ядро"],"d":["Vier gelandete Treffer laden den Reaktor. Entladung: 12 % maximale Gegner-LP, höchstens 150 % des eigenen Angriffs.","Four landed hits charge the reactor. Discharge: 12% enemy max HP, capped at 150% own attack.","Четыре попадания заряжают реактор. Разряд: 12% макс. ОЗ цели, не более 150% своей атаки."],"group":"epic"},"epicFate":{"n":["Auge des Schicksals","Eye of fate","Око судьбы"],"d":["Ein kritischer Treffer markiert das Ziel. Der nächste gelandete Angriff verbraucht das Siegel für 50 % Zusatzschaden. 5 Runden Abklingzeit.","A critical hit marks the target. The next landed attack consumes the mark for 50% extra damage. 5-round cooldown.","Критический удар отмечает цель. Следующее попадание поглощает метку и наносит 50% доп. урона. Перезарядка 5 раундов."],"group":"epic"},"epicMirror":{"n":["Spiegel des falschen Gottes","Mirror of the false god","Зеркало ложного бога"],"d":["Reflektiert 35 % eines direkten Treffers zum Gegner und verhindert diesen Anteil. 8 Runden Abklingzeit.","Reflects 35% of a direct hit back to the enemy, preventing that portion. 8-round cooldown.","Отражает 35% прямого удара в противника, предотвращая эту часть. Перезарядка 8 раундов."],"group":"epic"},"epicPhase":{"n":["Schritt zwischen den Welten","Step between worlds","Шаг между мирами"],"d":["Alle 8 Runden wird ein direkter Treffer vollständig in der Zwischenwelt aufgelöst.","Every 8 rounds, a direct hit is completely dissolved in the in-between world.","Каждые 8 раундов прямой удар полностью исчезает в межмирье."],"group":"epic"},"epicRewind":{"n":["Schuhe der Zeitumkehr","Shoes of time reversal","Ботинки обратного времени"],"d":["Fällt ein nicht tödlicher Treffer dich unter 25 % LP, stellt die Zeitumkehr deine LP vor diesem Treffer wieder her. 12 Runden Abklingzeit.","When a nonlethal hit drops you below 25% HP, rewind to your pre-hit HP. 12-round cooldown.","Если несмертельный удар опускает ОЗ ниже 25%, возвращает ОЗ до удара. Перезарядка 12 раундов."],"group":"epic"},"epicSoul":{"n":["Seelenpfand des Porzellandämons","Porcelain demon soul deposit","Залог души фарфорового демона"],"d":["Speichert den Schaden von drei erlittenen direkten Treffern. Wandelt 50 % der Summe in Heilung um, maximal 25 % deiner maximalen LP.","Stores damage from three direct hits received. Converts 50% of the total into healing, capped at 25% max HP.","Копит урон трёх прямых попаданий. Превращает 50% суммы в лечение, до 25% макс. ОЗ."],"group":"epic"},"epicDebt":{"n":["Rüstung der aufgeschobenen Rechnung","Armor of deferred debt","Доспех отложенного долга"],"d":["Verschiebt alle 6 Runden 45 % eines direkten Treffers in eine Schuld, die über die nächsten drei eigenen Aktionen fällig wird.","Every 6 rounds, delays 45% of a direct hit as a debt paid over the next three own actions.","Каждые 6 раундов откладывает 45% прямого урона как долг на следующие три своих действия."],"group":"epic"},"epicEntropy":{"n":["Mantel der umgekehrten Entropie","Cloak of reversed entropy","Плащ обратной энтропии"],"d":["Alle 8 Runden entfernt der Mantel zu Beginn deiner Aktion Gift und Brand und wandelt deren verbleibenden Schaden in Heilung um (max. 15 % LP).","Every 8 rounds, at the start of your action, removes poison and burn and converts remaining damage into healing (max 15% HP).","Каждые 8 раундов в начале действия снимает яд и горение и превращает оставшийся урон в лечение (до 15% ОЗ)."],"group":"epic"},"epicChain":{"n":["Handschuhe der Kettenreaktion","Chain reaction gloves","Перчатки цепной реакции"],"d":["Jeder dritte erlittene direkte Treffer löst einen Rückschlag mit 75 % deines Angriffs aus. Kein weiterer Proc durch Rückschläge.","Every third direct hit received releases a backlash for 75% of your attack. Backlashes cannot trigger further procs.","Каждое третье полученное прямое попадание вызывает отдачу на 75% атаки. Отдача не запускает другие эффекты."],"group":"epic"},"epicFreezeSource":{"n":["Eiszeit im Abfluss","Ice age in the drain","Ледниковый период в сливе"],"d":["Jeder vierte Treffer friert den Gegner für die nächste Aktion ein. 6 Runden gemeinsame Kontrollimmunität.","Every fourth landed hit freezes the enemy for their next action. Shared control immunity: 6 rounds.","Каждое четвёртое попадание замораживает врага на следующее действие. Общий иммунитет: 6 раундов."],"group":"epic","iconAlias":"epicFreeze"},"epicStunSource":{"n":["Glocke des jüngsten Gerichts","Bell of the Last Judgment","Колокол Страшного суда"],"d":["Jeder dritte kritische Treffer betäubt den Gegner für die nächste Aktion. 6 Runden gemeinsame Kontrollimmunität.","Every third critical hit stuns the enemy for their next action. Shared control immunity: 6 rounds.","Каждый третий критический удар оглушает врага на следующее действие. Общий иммунитет: 6 раундов."],"group":"epic","iconAlias":"epicStun"},"epicSlowSource":{"n":["Ketten der verlorenen Zeit","Chains of lost time","Цепи потерянного времени"],"d":["Jeder dritte Treffer: Ziel für zwei eigene Aktionen verlangsamt, −35 % Angriff und −40 % Ausweichchance. 8 Runden Abklingzeit.","Every third hit slows the target for two actions: −35% attack and −40% dodge chance. 8-round cooldown.","Каждое третье попадание замедляет цель на два действия: −35% атаки и −40% уклонения. Перезарядка 8 раундов."],"group":"epic","iconAlias":"epicSlow"},"epicSilenceSource":{"n":["Siegel der stummen Verdammnis","Seal of silent damnation","Печать безмолвного проклятия"],"d":["Kritische Treffer blockieren Waffenprocs und offensive epische Effekte bei der nächsten Aktion des Ziels. 8 Runden Abklingzeit.","Critical hits block weapon procs and offensive epic effects on the target's next action. 8-round cooldown.","Критические удары блокируют эффекты оружия и атакующие эпические эффекты на следующее действие цели. Перезарядка 8 раундов."],"group":"epic","iconAlias":"epicSilence"},"epicCurseSource":{"n":["Fluch der leeren Seele","Curse of the empty soul","Проклятие пустой души"],"d":["Jeder dritte Treffer halbiert die erhaltene Heilung für drei Aktionen des Ziels. Revive ausgenommen. 8 Runden Abklingzeit.","Every third hit halves healing received for three target actions, excluding revive. 8-round cooldown.","Каждое третье попадание снижает получаемое лечение вдвое на три действия цели, кроме воскрешения. Перезарядка 8 раундов."],"group":"epic","iconAlias":"epicCurse"},"epicPrayer":{"n":["Rosenkranz der verlorenen Seelen","Rosary of lost souls","Чётки потерянных душ"],"d":["Jeder dritte gelandete Angriff beschwört eine Lichtseele, die 8 % maximale LP heilt.","Every third landed attack summons a light soul healing 8% max HP.","Каждое третье попадание призывает светлую душу, лечащую 8% макс. ОЗ."],"group":"epic"},"epicSanctuary":{"n":["Zuflucht des letzten Heiligen","Sanctuary of the last saint","Убежище последнего святого"],"d":["Unter 40 % LP zu Beginn deiner Aktion: drei eigene Aktionen lang je 8 % maximale LP heilen. 12 Runden Abklingzeit.","Below 40% HP at action start: heal 8% max HP for three own actions. 12-round cooldown.","При ОЗ ниже 40% в начале действия: лечение 8% макс. ОЗ за действие три раза. Перезарядка 12 раундов."],"group":"epic"},"epicCleanse":{"n":["Absolution des Porzellanordens","Absolution of the porcelain order","Отпущение грехов фарфорового ордена"],"d":["Entfernt zu Beginn deiner Aktion neue Kontrollflüche, Gift und Brand und heilt 10 % maximale LP. 12 Runden Abklingzeit.","At action start removes new control curses, poison and burn and heals 10% max HP. 12-round cooldown.","В начале действия снимает новые проклятия контроля, яд и горение и лечит 10% макс. ОЗ. Перезарядка 12 раундов."],"group":"epic"},"mythHit":{"n":["Glut der Mahnung","Ember of the final notice","Уголёк последнего предупреждения"],"d":["Jeder dritte eigene Angriff: +18 % verursachter Schaden als Zusatztreffer. Maximal zwei gleiche Effekte.","Every third own attack: extra hit for 18% of damage dealt. Up to two copies stack.","Каждая третья атака: дополнительный удар на 18 % нанесённого урона. До двух одинаковых эффектов."],"group":"myth"},"mythHeal":{"n":["Rückzahlung aus der Hölle","Refund from hell","Возврат из ада"],"d":["Nach jedem dritten gegnerischen Angriff: 2 % maximales Leben heilen, solange du lebst. Maximal zwei gleiche Effekte.","After every third enemy attack: heal 2% max health, if alive. Up to two copies stack.","После каждой третьей атаки врага: восстановить 2 % максимального здоровья, если герой жив. До двух одинаковых эффектов."],"group":"myth"},"mythCounter":{"n":["Feuriger Widerspruch","Fiery appeal","Огненное возражение"],"d":["Nach jedem dritten gegnerischen Angriff: 25 % deines Angriffswerts als Konterschaden vor Rüstung. Maximal zwei gleiche Effekte.","After every third enemy attack: counter for 25% attack before armor. Up to two copies stack.","После каждой третьей атаки врага: контратака на 25 % атаки до учёта брони. До двух одинаковых эффектов."],"group":"myth"},"controlImmune":{"n":["Kontrollimmunität","Control immunity","Иммунитет к контролю"],"d":["Nach Freeze oder Stun: sechs gemeinsame Kampfrunden bis zur nächsten möglichen harten Kontrolle.","After freeze or stun: six shared combat rounds before hard control can apply again.","После заморозки или оглушения: шесть общих раундов до повторного жёсткого контроля."],"group":"control"},"headHunter":{"n":["Headhunter","Headhunter","Охотник"],"d":["Nach vier gelandeten Treffern oder zwei aufeinanderfolgenden Krits: zwei Zusatztreffer zu je 35% Schaden. Vier Runden Abklingzeit.","After four landed hits or two consecutive crits: two extra strikes at 35% damage each. Four-round cooldown.","После четырёх попаданий или двух критов подряд: два дополнительных удара по 35% урона. Перезарядка четыре раунда."],"group":"epic"},"dembaInterference":{"n":["Dembas Eingriff","Demba’s intervention","Вмешательство Дембы"],"d":["Letzte Konterladung oder Rettung: der nächste Spielerangriff verursacht 25% weniger Schaden.","Final counter charge or rescue: the next player attack deals 25% less damage.","Последний заряд или спасение: следующая атака игрока наносит на 25% меньше урона."],"group":"boss","debuff":true},"markerKinesis":{"n":["Marker · Kinese-Speicher","Marker · Kinesis storage","Маркер · Накопление кинезиса"],"d":["In Overload-Runde 3 bis zu 40% direkten Schaden speichern, maximal 150% Basisangriff; in Runde 4 entladen.","In overload round 3 store up to 40% direct damage, capped at 150% base attack; discharge in round 4.","В третьем раунде перегрузки копится до 40% прямого урона, максимум 150% базовой атаки; разряд в четвёртом."],"group":"boss"},"markerEcho":{"n":["Marker · Schadensecho","Marker · Damage echo","Маркер · Эхо урона"],"d":["Overload-Runde 5: erfolgreiche direkte Treffer verursachen 90% Zusatzschaden.","Overload round 5: successful direct hits deal 90% bonus damage.","Пятый раунд перегрузки: успешные прямые попадания наносят 90% дополнительного урона."],"group":"boss"},"markerStrike":{"n":["Marker · Stase-Folgeangriff","Marker · Stasis follow-up","Маркер · Удар стазиса"],"d":["Overload-Runde 2: Staseversuch; erfolgreiche direkte Treffer verursachen 60% Zusatzschaden.","Overload round 2: attempt stasis; successful direct hits deal 60% bonus damage.","Второй раунд перегрузки: попытка стазиса; успешные прямые попадания наносят 60% дополнительного урона."],"group":"boss"},"vip0":{"n":["Unaufhaltsame Direktive","Unstoppable Directive","Неумолимая директива"],"d":["Jeder dritte eigene Treffer: +120 % Schaden; unter 50 % LP jeder zweite.","Every third landed hit: +120% damage; every second below 50% HP.","Каждое третье попадание: +120% урона; ниже 50% ОЗ — каждое второе."],"group":"vipPassive"},"vip2":{"n":["Mimetische Rekonstruktion","Mimetic Reconstruction","Миметическая реконструкция"],"d":["Bei 65 % und 30 % LP einmalige Rekonstruktion um 15 % bzw. 25 % maximaler LP; entfernt Waffen-Gift, Brand und Blutung.","At 65% and 30% HP, one reconstruction for 15% and 25% max HP respectively; clears weapon poison, burn and bleed.","При 65% и 30% ОЗ однократное восстановление на 15% и 25% максимальных ОЗ; снимает оружейный яд, горение и кровотечение."],"group":"vipPassive"},"vip3":{"n":["Loyalität bis zum Ende","Loyalty until the end","Верность до конца"],"d":["Demba erscheint bei 70 % LP, zwei gegnerischen Krits in Folge oder Kontrolle. Danach teilt das Duo +25 % Maximal-LP und erleidet 30 % weniger Schaden. Red lädt mit jedem eigenen Krit einen Konter auf (max. 5). Konter: 85 %, bei letzter Ladung 115 %, ohne Ladung bei jedem dritten Treffer 55 %. Einmalige Rettung auf 12 % LP. Letzte Ladung und Rettung schwächen den nächsten Angriff um 25 %.","Demba arrives at 70% HP, after two consecutive enemy crits or on control. The duo shares +25% max HP and takes 30% less damage. Red's own crits restore a counter charge (max. 5). Counters deal 85%, 115% on the last charge, or 55% every third hit while empty. One rescue to 12% HP. Last charge and rescue weaken the next attack by 25%.","Демба появляется при 70% ОЗ, двух критах противника подряд или контроле. Общий запас ОЗ растёт на 25%, входящий урон снижается на 30%. Крит Рэда восстанавливает заряд контратаки (макс. 5). Контратаки: 85%, последний заряд 115%, без зарядов 55% на каждом третьем попадании. Одно спасение до 12% ОЗ. Последний заряд и спасение ослабляют следующую атаку на 25%."],"group":"vipPassive"},"vip4":{"n":["Unerschütterlich","Unshakable","Непоколебимость"],"d":["Jeder dritte eingehende Treffer, unter 50 % LP jeder zweite: 60 % weniger Schaden; absorbierter Schaden wird zurückgegeben.","Every third incoming hit, every second below 50% HP: 60% reduction; returns absorbed damage.","Каждый третий входящий удар, ниже 50% ОЗ каждый второй: снижение на 60% и ответ поглощённым уроном."],"group":"vipPassive"},"vip5":{"n":["Die letzte Rechnung","The Last Debt","Последний долг"],"d":["Ab 40 % LP: drei Zusatztreffer zu je 55 % alle zwei Runden. Headhunter davor. Overdrive verdoppelt einmalig die Zusatztreffer.","At 40% HP: three 55% extra hits every two rounds. Headhunter before that. Overdrive doubles the extra hits once.","При 40% ОЗ: три дополнительных удара по 55% каждые два раунда. До этого — Headhunter. Перегрузка однократно удваивает число дополнительных ударов."],"group":"vipPassive"},"vip6":{"n":["Überlebenswille","Survivor's Will","Воля к выживанию"],"d":["Unter 50 % LP: jeder zweite eigene Treffer heilt 12 % maximaler LP und verursacht 60 % Zusatzschaden.","Below 50% HP: every second landed hit heals 12% max HP and adds 60% damage.","Ниже 50% ОЗ каждое второе попадание лечит 12% максимальных ОЗ и наносит ещё 60% урона."],"group":"vipPassive"},"vip7":{"n":["Eine letzte Runde","One Last Round","Последний раунд"],"d":["Überlebt einmal einen tödlichen direkten Treffer mit mindestens 30 % LP; die nächsten zwei Treffer verursachen 60 % Zusatzschaden.","Survives one lethal direct hit with at least 30% HP; next two hits deal 60% extra damage.","Один раз переживает смертельный прямой удар с минимум 30% ОЗ; два следующих попадания наносят ещё 60% урона."],"group":"vipPassive"},"vip8":{"n":["Keine Kompromisse","No Compromise","Без компромиссов"],"d":["+5 Prozentpunkte zusätzliche VIP-Kritchance. Jeder zweite kritische Treffer verursacht 100 % Zusatzschaden und blockiert Spezialprocs für zwei Aktionen.","+5 extra percentage points of VIP crit chance. Every second crit adds 100% damage and suppresses special procs for two actions.","+5 дополнительных процентных пунктов шанса крита VIP. Каждый второй крит наносит ещё 100% и блокирует особые эффекты на два действия."],"group":"vipPassive"},"vip10":{"n":["Meister der Gegenwehr","Master of the Counter","Мастер контратаки"],"d":["Blockiert jeden dritten eingehenden Treffer vollständig und kontert mit 115 % Angriff.","Fully blocks every third incoming hit and counters for 115% attack.","Полностью блокирует каждый третий удар и контратакует на 115% атаки."],"group":"vipPassive"},"vip12":{"n":["Der formlose Weg","The Formless Way","Путь без формы"],"d":["Jeder dritte eingehende Treffer (unter 25 % LP jeder zweite): 75 % Schadensreduktion; nächster eigener Treffer +100 % Schaden.","Every third incoming hit (every second below 25% HP): 75% reduction; next landed hit +100% damage.","Каждый третий удар (ниже 25% ОЗ каждый второй): снижение урона на 75%; следующее попадание +100% урона."],"group":"vipPassive"},"vip107":{"n":["Prüfung der Ehre","Trial of Honor","Испытание чести"],"d":["Jeder vierte eigene Treffer: +140 % Schaden; unter 50 % LP jeder dritte.","Every fourth landed hit: +140% damage; every third below 50% HP.","Каждое четвёртое попадание: +140% урона; ниже 50% ОЗ каждое третье."],"group":"vipPassive"},"vip117":{"n":["Psionische Resonanz","Psionic Resonance","Псионический резонанс"],"d":["Jeder dritte Treffer, ab 35 % LP jeder zweite: 60 % Zusatzschaden, zwei Aktionen ohne Spezialprocs und halbierte Heilung.","Every third hit, every second at 35% HP or below: +60% damage, two actions without special procs and halved healing.","Каждое третье попадание, при 35% ОЗ и ниже каждое второе: +60% урона, два действия без особых эффектов и лечение вдвое меньше."],"group":"vipPassive"},"vip118":{"n":["Marker-Resonanz","Marker Resonance","Резонанс Маркера"],"d":["Treffer, Krits, Stase und Kinese bauen Resonanz auf. Vier Schwellen verstärken Stase, Kinese und Echos. Bei 100%: Nicole, fünf Overload-Runden, acht Runden Abklingzeit.","Hits, crits, stasis and kinesis build resonance. Four tiers empower stasis, kinesis and echoes. At 100%: Nicole, five overload rounds, eight rounds cooldown.","Удары, криты, стазис и кинезис накапливают резонанс. Четыре порога усиливают стазис, кинезис и эхо. При 100%: Николь, пять раундов перегрузки, восемь раундов перезарядки."],"group":"vipPassive"},"vip128":{"n":["Unendliche Rekonstruktion","Endless Reconstruction","Бесконечная реконструкция"],"d":["Jeder dritte überlebte eingehende Treffer heilt 12 % maximaler LP; unter 30 % LP 18 %.","Every third survived incoming hit heals 12% max HP; below 30% HP, 18%.","Каждый третий пережитый удар лечит 12% максимальных ОЗ; ниже 30% ОЗ — 18%."],"group":"vipPassive"},"vip200":{"n":["Türsteher · Keine Diskussion","Bouncer · No arguments","Вышибала · Без разговоров"],"d":["Blockt jeden dritten Treffer um 35 % und kontert mit 50 % Angriff. Fünf eigene Signaturkarten.","Blocks 35% of every third hit and counters with 50% attack. Five unique signature cards.","Блокирует 35% каждого третьего удара и контратакует на 50% атаки. Пять уникальных карт."],"group":"vipPassive"}});
const KW_EFFECT_GUIDE_GROUPS=[[["Schaden & Schwächung","Damage & weakening","Урон и ослабление"],["poison","fire","bleed","frost","shadow","weaken","wound","markerInfection"]],[["Buffs & Bossphasen","Buffs & boss phases","Усиления и фазы боссов"],["arcane","fury","armor","rage","continental","vipGuest","wickRageCard","wickOverdrive","reviveRecovery","reviveArmor"]],[["Epische Kontrolleffekte","Epic control effects","Эпические эффекты контроля"],["epicFreeze","epicStun","epicSlow","epicSilence","epicCurse","controlImmune"]],[["Sofort-Effekte & Kampfwerte","Instant effects & combat stats","Мгновенные эффекты и параметры"],["lightning","holy","leech","regen","recovery","counter","revive"]],[["Epische Verzauberungen & Fähigkeiten","Epic enchantments & abilities","Эпические чары и способности"],["epicEcho","epicReactor","epicFate","epicMirror","epicPhase","epicRewind","epicSoul","epicDebt","epicEntropy","epicChain","epicFreezeSource","epicStunSource","epicSlowSource","epicSilenceSource","epicCurseSource","epicPrayer","epicSanctuary","epicCleanse","headHunter"]],[["Weitere Kampfverzauberungen","Other combat enchantments","Другие боевые чары"],["shrineStrike","shrineWard","shrineDouble","shrineCritical","shrineSurvival"]],[["Mythische Effekte","Mythic effects","Мифические эффекты"],["mythHit","mythHeal","mythCounter"]],[["VIP-Sondermechaniken","VIP special mechanics","Особые механики VIP"],["dembaInterference","markerKinesis","markerEcho","markerStrike"]],[["Passive VIP-Fähigkeiten","Passive VIP abilities","Пассивные способности VIP"],["vip0","vip2","vip3","vip4","vip5","vip6","vip7","vip8","vip10","vip12","vip107","vip117","vip118","vip128","vip200"]]];
// Painted effect artwork: 5 columns × 9 rows, uniform 64px cells. Shared by guide and HUD.
const KW_EXPANDED_EFFECT_ATLAS='./assets/ui/combat-effects-expanded.webp?v=2a407461';
const KW_EXPANDED_EFFECT_TILES=Object.freeze({"epicEcho":0,"epicReactor":1,"epicFate":2,"epicMirror":3,"epicPhase":4,"epicRewind":5,"epicSoul":6,"epicDebt":7,"epicEntropy":8,"epicChain":9,"epicPrayer":10,"epicSanctuary":11,"epicCleanse":12,"shrineStrike":13,"shrineDouble":14,"shrineWard":15,"shrineSurvival":16,"shrineCritical":17,"mythHit":18,"mythHeal":19,"mythCounter":20,"controlImmune":21,"headHunter":22,"reviveRecovery":23,"reviveArmor":24,"dembaInterference":25,"markerKinesis":26,"markerEcho":27,"markerStrike":28,"vip0":29,"vip2":30,"vip3":31,"vip4":32,"vip5":33,"vip6":34,"vip7":35,"vip8":36,"vip10":37,"vip12":38,"vip107":39,"vip117":40,"vip118":41,"vip128":42,"vip200":43});
function kwEffectIcon(id){
 const definition=KW_BATTLE_EFFECTS[id];
 if(definition?.iconAlias)return kwEffectIcon(definition.iconAlias);
 const expanded=KW_EXPANDED_EFFECT_TILES[id];
 if(Number.isInteger(expanded))return `<span class="kwBattleEffectIcon" aria-hidden="true" style="background-image:url('${KW_EXPANDED_EFFECT_ATLAS}');background-size:500% 900%;background-position:${expanded%5*25}% ${Math.floor(expanded/5)*12.5}%"></span>`;
 if(id==='markerInfection')return `<span class="kwBattleEffectIcon" aria-hidden="true" style="background-image:url('${KW_MARKER_ART.icon}');background-size:cover"></span>`;
 const universal=KW_VIP_SIGNATURES[id];if(universal?.universal)return `<span class="kwBattleEffectIcon" aria-hidden="true" style="background-image:url('${universal.art}');background-size:130% auto;background-position:center 29%"></span>`;
 const signatureIcon=KW_VIP_SIGNATURES[id]?.icon;if(signatureIcon)return `<span class="kwBattleEffectIcon" aria-hidden="true" style="background-image:url('${signatureIcon}');background-size:100% 100%;background-position:center"></span>`;
 const vipTile=KW_VIP_ICON_TILES[id];if(Number.isInteger(vipTile))return `<span class="kwBattleEffectIcon" aria-hidden="true" style="background-image:url('${KW_VIP_ICON_ATLAS}');background-size:600% 500%;background-position:${vipTile%6*20}% ${Math.floor(vipTile/6)*25}%"></span>`;
 const extra=Object.hasOwn(KW_EXTRA_EFFECT_TILES,id),tile=extra?KW_EXTRA_EFFECT_TILES[id]:id==='revive'?11:KW_BATTLE_EFFECTS[id]?.tile;
 if(!Number.isInteger(tile))return '';
 const atlas=extra?'./assets/ui/guide-effects.webp?v=5ed6abefa5d6':'@@LOCAL:kw_battle_effects.webp@@',x=tile%4,y=Math.floor(tile/4);
 return `<span class="kwBattleEffectIcon" aria-hidden="true" style="background-image:url('${atlas}');background-position:${x/3*100}% ${y/2*100}%"></span>`;
}
function kwReviveStatuses(b,player,fx){const stats=player?b.p:b.foe,round=kwReviveRound(b.turn),left=Math.max(0,(fx.reviveReadyRound||0)-round),armor=fx.reviveArmorUntil?Math.max(0,fx.reviveArmorUntil-round+1):0,enabled=stats?.shrineRevive||(fx.vipSignature?.key==='universal-revive'&&b.turn<=fx.vipSignature.end);return [...(enabled||left?[{id:'revive',turns:left||null,cooldown:left,unit:'rounds'}]:[]),...(fx.reviveHealLeft?[{id:'reviveRecovery',turns:fx.reviveHealLeft,unit:'actions'}]:[]),...(armor?[{id:'reviveArmor',turns:armor,unit:'rounds'}]:[])];}
// Pure presentation projection: no additional RNG, combat events or save mutations.
function kwAdditionalBattleEffects(b,player,fx,duelist){
 const p=duelist?.stats||(player?b.p:b.foe)||{},hp=player?b.h:b.e,round=kwReviveRound(b.turn),out=[];
 const push=(id,state={})=>out.push({id,...state}),cool=key=>Math.max(0,(fx[key]||0)-round);
 const ready=(id,key,state={})=>{const left=cool(key);push(id,{cooldown:left,unit:'rounds',display:left?String(left):'✓',...state})};
 const counter=(id,key,max,state={})=>push(id,{display:Math.min(max,fx[key]||0)+'/'+max,...state});
 const sum=a=>(a||[]).reduce((n,x)=>n+(typeof x==='number'?x:x.damage||0),0);
 if(p.epicEcho){const q=fx.epicEchoQueue||[];counter('epicEcho','echoHits',4,q.length?{turns:Math.max(1,Math.ceil((q[0].turn-b.turn)/2)),unit:'rounds',echo:sum(q),display:String(Math.max(1,Math.ceil((q[0].turn-b.turn)/2)))}:{});}
 if(p.epicReactor)counter('epicReactor','reactorHits',4);
 if(p.epicFate)ready('epicFate','fateReady',fx.fateMark?{display:'✓',armed:true}:{});
 if(p.epicMirror)ready('epicMirror','mirrorReady');
 if(p.epicPhase)ready('epicPhase','phaseReady');
 if(p.epicRewind)ready('epicRewind','rewindReady');
 if(p.epicSoul)counter('epicSoul','soulHits',3,{stored:fx.soulDamage||0});
 if(p.epicDebt)ready('epicDebt','debtReady',fx.epicDebtQueue?.length?{turns:fx.epicDebtQueue.length,unit:'actions',stored:sum(fx.epicDebtQueue),display:String(fx.epicDebtQueue.length)}:{});
 if(p.epicEntropy)ready('epicEntropy','entropyReady');
 if(p.epicChain)counter('epicChain','chainHits',3);
 if(p.epicPrayer)counter('epicPrayer','prayerHits',3);
 if(p.epicSanctuary)ready('epicSanctuary','sanctuaryReady',fx.sanctuaryLeft>0?{turns:fx.sanctuaryLeft,unit:'actions',display:String(fx.sanctuaryLeft)}:{});
 if(p.epicCleanse)ready('epicCleanse','cleanseReady');
 if(p.epicFreeze)counter('epicFreezeSource','freezeHits',4);
 if(p.epicStun)counter('epicStunSource','stunCrits',3);
 if(p.epicSlow)ready('epicSlowSource','slowReady',{display:cool('slowReady')?String(cool('slowReady')):(fx.slowHits||0)+'/3'});
 if(p.epicSilence)ready('epicSilenceSource','silenceReady');
 if(p.epicCurse)ready('epicCurseSource','curseReady',{display:cool('curseReady')?String(cool('curseReady')):(fx.curseHits||0)+'/3'});
 if(cool('controlImmune'))push('controlImmune',{turns:cool('controlImmune'),unit:'rounds'});
 if(p.shrineStrike)push('shrineStrike',{display:(fx.shrineHits||0)%3+'/3'});
 if(p.shrineDouble)push('shrineDouble',{display:'20%'});
 if(p.shrineWard)push('shrineWard',{display:fx.shrineWardUsed?'—':'✓',spent:!!fx.shrineWardUsed});
 if(p.shrineSurvival&&!p.shrineRevive)push('shrineSurvival',{display:fx.shrineSurvivalUsed?'—':'✓',spent:!!fx.shrineSurvivalUsed});
 if(p.shrineCritical)push('shrineCritical',{display:'+35%'});
 for(const [id,key] of [['lightning','pctLightning'],['holy','pctHoly'],['leech','pctLeech'],['regen','pctRegen'],['recovery','pctRecoup'],['counter','pctCounter']])if(p[key]>0)push(id,{display:(Math.round(p[key]*1000)/10)+'%'});
 const m=p.myth47||[],other=b.duel?.fighters[player?1:0];
 const own=duelist?duelist.actions||0:Math.floor((b.turn+(player?1:0))/2),incoming=other?other.actions||0:Math.floor((b.turn+(player?0:1))/2);
 for(const [i,id] of ['mythHit','mythHeal','mythCounter'].entries())if(m[i]>0)push(id,{display:(i===0?own:incoming)%3+'/3',stacks:m[i]});
 if(p.headHunter&&!(p.wickRage&&(fx.wickRageActive||p.vipMechanic===5&&hp<=p.hp*.4)))ready('headHunter','headHunterReady',{display:cool('headHunterReady')?String(cool('headHunterReady')):Math.min(4,fx.headHunterHits||0)+'/4',critProgress:Math.min(2,fx.headHunterCrits||0)});
 if(p.vipMechanic!=null&&KW_BATTLE_EFFECTS['vip'+p.vipMechanic]){
  const id=p.vipMechanic,ratio=hp/p.hp,guard=fx.vipGuard||0,hit=fx.vipHit||0;let state={};
  if([0,107,117,6].includes(id))state.display=hit+'/'+(id===0?(ratio<=.5?2:3):id===107?(ratio<=.5?3:4):id===117?(ratio<=.35?2:3):2);
  if([4,10,12,200].includes(id))state.display=guard+'/'+(id===4&&ratio<=.5||id===12&&ratio<=.25?2:3);
  if(id===8)state.display=(fx.vipCrit||0)+'/2';
  if(id===128)state.display=(fx.vipRegen||0)+'/3';
  if(id===2)state.display=((fx.vipRebuilt&1?1:0)+(fx.vipRebuilt&2?1:0))+'/2';
  if(id===7)state=fx.vipStandBoost>0?{display:String(fx.vipStandBoost)}:{display:fx.vipStand?'—':'✓',spent:!!fx.vipStand};
  if(id===3&&b.redGuard)state.display=b.redGuard.left+'/5';
  if(id===5)state.display=fx.wickRageActive||ratio<=.4?'✓':Math.max(0,Math.ceil(ratio*100))+'%';
  if(id===118)state.display=(b.marker?.percent||0)+'%';
  push('vip'+id,state);
 }
 if(player&&b.redGuard?.interference>0&&b.o?.vip)push('dembaInterference',{turns:b.redGuard.interference,unit:'actions'});
 if(!player&&b.marker?.active){const phase=kwMarkerRound(b.marker,b.turn);if(phase===2)push('markerStrike',{turns:1,unit:'rounds'});if(phase===3||phase===4)push('markerKinesis',{stored:b.marker.stored||0,turns:phase===3?2:1,unit:'rounds'});if(phase===5)push('markerEcho',{turns:1,unit:'rounds'});}
 return out;
}
function kwBattleEffects(b,player){
 if(!b.running)return [];
 const e=b.effects||{},duelist=b.duel?.fighters[player?0:1],fx=kwBattleWeaponStatus(b,player);
 const base=duelist?[[duelist.fury,'fury'],[duelist.weaken,'weaken'],[duelist.bleed,'bleed']]:
  player?[[e.fury,'fury'],[e.wound,'wound'],[e.playerBleed,'bleed'],[e.playerWeaken,'weaken']]:[[e.foeFury,'fury'],[e.bleed,'bleed'],[e.weaken,'weaken'],[b.phase===1?1:0,'armor'],[b.phase===2&&b.o?.vipId!==5?1:0,'rage'],[kwVipContinental(b)?Math.ceil(Math.max(0,b.vipDynamic.end-b.turn)/2):0,'continental']];
 return base.filter(([turns])=>turns>0).map(([turns,id])=>({id,turns:id==='armor'||id==='rage'?null:turns}))
  .concat(['poison','fire','frost','shadow','arcane',...KW_CONTROL_KEYS].filter(id=>fx[id]?.turns>0).map(id=>({id,turns:fx[id].turns}))).concat(!player?[kwVipSignatureStatus(b,fx)].filter(Boolean):[]).concat(!player&&b.vipDynamic?.guest!=null?[{id:'vipGuest',turns:Math.max(1,Math.ceil((b.vipDynamic.end-b.turn)/2))}]:[]).concat(!player&&b.o?.vipId===5?[...(b.phase===2?[{id:'wickRageCard',turns:null}]:[]),...(fx.wickOverdrive?[{id:'wickOverdrive',turns:null}]:[])]:[]).concat(player&&kwMarkerInfection(fx)?[{id:'markerInfection',turns:Math.max(1,Math.ceil((b.marker.end-b.turn)/2)),unit:'rounds'}]:[]).concat(kwReviveStatuses(b,player,fx),kwAdditionalBattleEffects(b,player,fx,duelist));
}
// Shared count overlaid on each combat icon. Duration takes precedence over auxiliary counters.
function kwBattleEffectCount({id,turns,charges,cooldown,display}){
 return String(turns>0?turns:cooldown>0?cooldown:display!=null?display:id==='revive'?'✓':charges!=null?charges+'/3':'∞');
}
function effectMarkup(b,player){
 const effects=kwBattleEffects(b,player);
 return `<div class="fightEffects">${effects.map(({id,turns,charges,cooldown,unit,display,spent})=>{
  const effect=KW_VIP_SIGNATURES[id]||KW_BATTLE_EFFECTS[id],name=hubLabel(...effect.n),side=player?'true':'false';
  const remaining=(turns?((unit==='rounds'||KW_VIP_SIGNATURES[id]||(id==='continental'||id==='vipGuest'))?hubLabel(' · '+turns+' Runden',' · '+turns+' rounds',' · раундов: '+turns):hubLabel(' · '+turns+' Aktionen',' · '+turns+' actions',' · действий: '+turns)):'')+(charges!=null?hubLabel(' · Vorhersagen: ',' · Predictions: ',' · Предсказания: ')+charges+'/3':'');
  return `<button type="button" class="effectTag kwEffect-${id} ${(['arcane','fury','armor','rage','continental','wickRageCard','wickOverdrive','vipGuest','revive','reviveRecovery','reviveArmor'].includes(id)||KW_VIP_SIGNATURES[id]||KW_BATTLE_EFFECTS[id]?.group&&!KW_BATTLE_EFFECTS[id]?.debuff)?'buff':'debuff'}" onclick="kwBattleEffectDetail('${id}',${side})" aria-label="${logEscape(name+remaining+(display!=null?' · '+display:''))}" title="${logEscape(name+remaining+(display!=null?' · '+display:''))}">${kwEffectIcon(id)}<span class="kwEffectCount${cooldown||spent?' cooling':''}">${logEscape(kwBattleEffectCount({id,turns,charges,cooldown,display}))}</span></button>`;
 }).join('')}</div>`;
}
function kwBattleEffectLive(b,id,player){
 const state=kwBattleEffects(b,player).find(x=>x.id===id);
 const remaining=state?.turns?((state.unit==='rounds'||KW_VIP_SIGNATURES[id]||(id==='continental'||id==='vipGuest'))?hubLabel('Verbleibende Runden: ','Rounds remaining: ','Осталось раундов: '):hubLabel('Verbleibende Aktionen: ','Actions remaining: ','Осталось действий: '))+state.turns:'';
 const reviveState=id==='revive'&&state?state.cooldown?hubLabel('Abklingzeit aktiv','Cooldown active','Перезарядка активна'):hubLabel('Bereit','Ready','Готово'):'';
 const extraState=state?[state.display!=null?hubLabel('Status: ','Status: ','Статус: ')+state.display:'',state.cooldown?hubLabel('Abklingzeit (Runden): ','Cooldown (rounds): ','Перезарядка (раунды): ')+state.cooldown:'',state.spent?hubLabel('Verbraucht','Spent','Израсходовано'):'',state.armed?hubLabel('Markierung aktiv','Mark armed','Метка активна'):'',state.stacks?hubLabel('Aktive Stapel: ','Active stacks: ','Активные стаки: ')+state.stacks:'',state.critProgress!=null?hubLabel('Krits in Folge: ','Consecutive crits: ','Криты подряд: ')+state.critProgress+'/2':''].filter(Boolean).map(t=>'<small>'+logEscape(t)+'</small>').join(''):'';
 const charges=state?.charges!=null?hubLabel('Vorhersagen: ','Predictions: ','Предсказания: ')+state.charges+'/3':'';
 const echo=state?.echo!=null?hubLabel('Vorgemerkter Echo-Schaden: ','Pending echo damage: ','Ожидаемый урон эха: ')+fmt(state.echo):'';
 const stored=state?.stored!=null?hubLabel('Gespeicherter Schaden: ','Stored damage: ','Накопленный урон: ')+fmt(state.stored):'';
 const fighter=b.duel?.fighters[player?0:1];
 const damage=id==='bleed'?(fighter?.bleedDamage??(player?b.playerBleedDamage:b.bleedDamage)):kwBattleWeaponStatus(b,player)[id]?.power;
 const damageText=state&&damage?hubLabel('Schaden pro Aktion: ','Damage per action: ','Урон за действие: ')+fmt(damage):'';
 const finished=b.running?'':'<small>'+hubLabel('Kampf beendet','Combat finished','Бой завершён')+'</small>';
 const inactive=!state&&b.running?'<small>'+hubLabel('Effekt nicht mehr aktiv','Effect no longer active','Эффект больше не активен')+'</small>':'';
 return `${finished}${inactive}${damageText?`<small>${damageText}</small>`:''}${remaining?`<small>${remaining}</small>`:''}${reviveState?`<small>${reviveState}</small>`:''}${charges?`<small>${charges}</small>`:''}${echo?`<small>${echo}</small>`:''}${stored?`<small>${stored}</small>`:''}${extraState}`;
}
function kwBattleEffectDetail(id,player){
 const effect=KW_VIP_SIGNATURES[id]||KW_BATTLE_EFFECTS[id];
 if(!effect||!battle||page!=='Kampf'||skippingBattle)return false;
 const b=battle,name=hubLabel(...effect.n);
 const markup=`<div class="sheet kwBattleEffectSheet" role="dialog" aria-modal="true" aria-label="${logEscape(name)}"><div class="row"><h3>${logEscape(name)}</h3><button class="close" onclick="closeItem()" aria-label="${hubLabel('Schließen','Close','Закрыть')}">×</button></div><div class="kwBattleEffectDetail">${kwEffectIcon(id)}<p>${hubLabel(...effect.d)}</p></div><div id="kwBattleEffectLive">${kwBattleEffectLive(b,id,player)}</div><button class="primary" onclick="closeItem()">${hubLabel('Schließen','Close','Закрыть')}</button></div>`;
 return kwBattleInspectShow(b,player,markup,'effect',id);
}
const enemyWeaponArtIds=[0,7,18,19,20,29,30,87,100,102,104,170,184,192,212];
function randomEnemyWeapon(){return enemyWeaponArtIds[crypto.getRandomValues(new Uint32Array(1))[0]%enemyWeaponArtIds.length]}
let skippingBattle=false,kwFxEncounterSerial=0;
function kwFxEncounter(b){if(b.fxOpponent!==b.o){b.fxOpponent=b.o;b.fxEncounter=++kwFxEncounterSerial}return b.fxEncounter}
function kwBattleCue(b,kind,player,delay=0,element='',value=0,sound=''){
 if(skippingBattle)return;
 const stats=player?b.p:b.foe;
 parent.kwCombatFX?.cue({kind,player,delay,element,value,sound,ranged:stats?.weaponClass==='ranged',aura:stats?.weaponAura,encounter:kwFxEncounter(b),fast})
}
function kwBattleCelebrationMode(){return skippingBattle?'skip':fast?'fast':'normal'}
// Resolve only the current encounter using identical combat ticks, without intermediate render.
function skipBattle(){
 const current=battle,encounter=current?.o;
 if(!current?.running||skippingBattle||kwBattleInspectSlow(current))return;
 skippingBattle=true;parent.kwCombatFX?.clear();clearInterval(timer);timer=null;
 try{
  let count=0;
  while(battle===current&&current.running&&current.o===encounter&&count++<4096)tick();
  if(battle===current&&current.running&&current.o===encounter)throw Error('Battle resolution exceeded safety limit');
 }catch(error){
  console.error('Battle skip failed',error);
  if(battle===current&&current.running&&current.o===encounter){
   timer=setInterval(tick,kwBattleInspectInterval());
   note(hubLabel('Überspringen fehlgeschlagen. Der Kampf läuft weiter.','Skip failed. The fight continues.','Пропуск не удался. Бой продолжается.'));
  }
 }finally{
  skippingBattle=false;render();parent.kwRequestCombatView?.();
 }
}
// Catalog IDs also cover generated names and older copies of the same weapon.
const combatWeaponSounds={
 rubber:new Set([19,55,59,99,102,103,110,111,155,171,186,217,249]),
 metal:new Set([9,18,20,45,48,60,85,93,100,101,106,107,156,178,222,260,263,317,319,320]),
 arcane:new Set([170,184]),
 energy:new Set([192,227,255,273,FOIL_REMOTE_BASE])
};
function battleAttackFeedback(b,player,damage,crit=false,dodge=false){
 if(skippingBattle||(!damage&&!dodge))return null;
 const rivalWeapon=b.o.rival?.inspection?.eq?.[0];
 const weapon=player?s.eq[0]:(rivalWeapon||b.foe.equipment?.eq[0]||{a:b.enemyWeapon,slot:0});
 const ranged=(player?b.p.weaponClass:b.foe.weaponClass||weaponClass(weapon))==='ranged';
 const sound=Object.keys(combatWeaponSounds).find(kind=>combatWeaponSounds[kind].has(weapon?.a))||(ranged?'projectile':'blunt');
 const slow=!!(b.duel?.fighters[player?0:1]?.weaponFx||kwBattleWeaponFx(b)[player?0:1]).epicSlow?.turns;
 const travel=Math.round(Math.max(18,Math.min(ranged?150:130,Math.round(gmBattleInterval(fast?180:540)*.48)))*(slow?1.35:1));
 const hit={player,damage,crit,dodge,ranged,sound,travel,weapon:weapon?.a,started:performance.now(),encounter:kwFxEncounter(b),fast,aura:(player?b.p:b.foe).weaponAura,finisher:!dodge&&(player?b.e:b.h)<=0};
 AudioGame.combatAttack(hit);
 return hit;
}
function battleOutcomeSound(b){
 const hit=b.hit;
 const delay=hit?hit.travel/1000+(hit.crit ? .17 : .11):0;
 AudioGame.fx(b.win?'win':'lose',delay);
 if(b.win&&typeof window!=='undefined'&&Array.isArray(window.__events))window.__events.push(['victory',{mode:kwBattleCelebrationMode()}]);
}
function start(d,testReplay=null){if(battle?.running||(d==='arena'&&kwSimBusy))return;if(d==='gm-test'&&(!kwGmTestAllowed()||s.travel||s.shift))return;let gate=kwCombatFeature(d);if(gate&&!kwFeatureAllowed(gate)){kwGate54(kwFeatureLevel(gate));return;}if(d!=='arena'&&bagFull()){note('Rucksack voll – zuerst Platz schaffen.');render();return}if(!d){startJourney();return}regen();let o;if(d==='gm-test'){o=kwGmTestEncounter(testReplay);if(!o)return;}else if(d==='travel'){if(!s.travel||Date.now()<s.travel.end)return;o=s.travel.o}else if(d==='expedition'){o=expeditionEnemy();if(!o)return;}else if(d==='activity'){o=kwActivityEnemy();if(!o)return;}else if(d==='arena'){if(arenaLeft())return;o=arenaOffer();}else if(d==='vip'){if(s.level<50)return;o=kwVipEncounter(KW_VIP_IDS[kwVipPage]);if(!o||!kwVipUnlocked(o.vipId)||kwVipLeft(o.vipId))return;}else if(d==='fairy'){if(s.level<50)return;o=fairyEnemy();if(!o)return;}else if(d==='tower'||d==='event'){o=towerEnemy(d)}else if(d){let z=zones[dp],k=s.d[dp];if(k>=z[2].length||!dungeonReady(dp))return;o=storyDungeonEncounter(dp,k)}else{o=offers[mp]}if(d!=='travel'&&d!=='activity'&&!spendEnergy(o.cost))return;if(o.vip&&!kwVipBegin(o))return;let p=totals(),foe=o.rival?o.rival.stats:enemyStats(o),eh=foe.hp;battle={o,p,foe,playerLevel:s.level,h:o.expedition?Math.max(1,Math.round(p.hp*(o.hpRatio??1))):p.hp,e:eh,eh,turn:0,running:true,lines:['Kampf beginnt!'],hit:null,enemyWeapon:foe.equipment?.eq[0]?.a??o.rival?.inspection?.eq?.[0]?.a??randomEnemyWeapon()};battle.records=[];if(o.event)battle.towerRun={first:o.floor,cleared:0,cash:0,xp:0,gems:0,stop:false};battle.effects={};battle.healed=0;battle.healPop=0;battle.bleedDamage=0;battle.phase=0;battle.warning=bossText(battle,0);if(o.vip)kwVipPrepare(battle);battle.warningUntil=2;battle.special=!o.rival&&(foe.horrorBoss||kwUnderworldIndex(o)>=0||!!RETRO_MEMES[o.type-RETRO_FOE_START]||!!MEME_FOES[o.type-MEME_START]||o.d!==undefined||o.tower); battleLog(battle,hubLabel('Kampf beginnt!','Combat begins!','Бой начался!'));kwEnemyProfileLog(battle);if(o.vip){kwVipSpeakPrompt(battle,kwVipBrain(battle).pendingPrompt?null:kwReactionPlayer(battle,'intro'));battleLog(battle,o.enemy+': „'+battle.warning+'“','speech');}else{world45PlayerSpeech(battle,kwReactionPlayer(battle,'intro'));battleLog(battle,o.enemy+': „'+battle.warning+'“','speech');}if(o.arena)arenaState().pending=true;if(o.expedition)expeditionState().pending=true;if(o.activity)kwActivityState().encounter.status='fighting';page='Kampf';AudioGame.fx('fight');save();render();timer=setInterval(tick,kwBattleInspectInterval())}function tick(){let b=battle;if(!b?.running)return;if(b.o.rival){kwSimArenaTick(b);return;}if(kwMarkerLiveGate(b,kwBattleWeaponFx(b)))return;const markerStarted=kwMarkerBefore(b,kwBattleWeaponFx(b));if(markerStarted){battleLog(b,hubLabel('MAKE US WHOLE · Marker-Infektion: 5 Runden · Angriff −25 %, Heilung −50 %, Ausweichen ×0,70, erlittener Schaden +15 %','MAKE US WHOLE · Marker Infection: 5 rounds · attack −25%, healing −50%, dodge ×0.70, incoming damage +15%','MAKE US WHOLE · Заражение: 5 раундов · атака −25%, лечение −50%, уклонение ×0,70, входящий урон +15%'),'warning',false,{group:'effects'})}if(kwVipCinematicGate(b)){if(markerStarted){b.hit=null;b.healPop=b.foeHealPop=0;kwMarkerRender()}return;}kwVipSignatureBefore(b,kwBattleWeaponFx(b),Math.random,(k,c)=>kwVipSignatureEmit(b,k,c));const vipPaused=kwVipDynamicBefore(b,kwBattleWeaponFx(b),Math.random,(k,d)=>kwVipDynamicEmit(b,k,d));if(kwVipCinematicGate(b)){b.hit=null;b.healPop=b.foeHealPop=0;render();parent.kwRequestCombatView?.();return;}if(vipPaused){b.turn++;b.hit=null;b.healPop=b.foeHealPop=0;kwVipDynamicAfter(b,kwBattleWeaponFx(b),(k,d)=>kwVipDynamicEmit(b,k,d));if(!skippingBattle)render();return;}let player=b.turn++%2===0,e=b.effects,crit=false,damage=0;b.healPop=0;b.foeHealPop=0;b.hit=null;kwReactionBegin(b);const wfx=kwBattleWeaponFx(b),actorFx=wfx[player?0:1],targetFx=wfx[player?1:0],hpKey=player?'h':'e';if(b.marker?.active){const phase=kwMarkerRound(b.marker,b.turn);if(b.logMarkerPhase!==phase){b.logMarkerPhase=phase;battleLog(b,'MAKE US WHOLE · '+phase+'/5 · '+hubLabel(...[['Infektion','Infection','Заражение'],['Stase','Stasis','Стазис'],['Kinese-Speicher','Kinesis storage','Накопление кинезиса'],['Entladung','Discharge','Разряд'],['Marker-Echo','Marker echo','Эхо Маркера']][Math.max(0,Math.min(4,phase-1))]),'warning')}}kwEpicLive(b,player,'start');for(const [id,value] of kwWeaponDot(actorFx)){const n=Math.min(b[hpKey],player?value:kwRedTeamDamage(b,value));b[hpKey]-=n;if(n)kwBattleCue(b,'dot',player,0,id,n);if(n){battleLog(b,kwWeaponEffectsLabel(id)+': '+num(n)+' '+hubLabel('Schaden','damage','урона'),'debuff');if(id==='bleed')kwReactionMark(b,player?'player':'enemy','bleed')}}
kwBattleRevive(b,player);if(b[hpKey]>0){const n=kwReviveHeal(player?b.p:b.foe,actorFx,b.turn);if(n){if(player)healBattle(b,n,hubLabel('Gnade nach Wiederbelebung','Grace after revival','Благодать после воскрешения'),'regen');else kwPveFoeHeal(b,n,actorFx,(k,p,v)=>kwPveFoeEmit(b,k,p,v),'regen')}}
kwPveFoeTurnStart(b,player,actorFx,(k,p,n)=>kwPveFoeEmit(b,k,p,n));
if(player){healBattle(b,b.p.hp*b.p.pctRegen,hubLabel('Regeneration','Regeneration','Регенерация'),'regen');}else if(e.bleed&&b.e>0){let n=Math.min(b.e,kwRedTeamDamage(b,Math.round(b.bleedDamage*kwMarkerPendingFactor(actorFx))));b.e-=n;if(n)kwBattleCue(b,'dot',false,0,'bleed',n);battleLog(b,hubLabel('Blutung: Gegner erleidet ','Bleed: enemy takes ','Кровотечение: враг получает ')+num(n)+hubLabel(' Schaden',' damage',' урона'),'debuff');fightDecay(b,'bleed');if(n)kwReactionMark(b,'enemy','bleed')}
const controlled=kwControlBegin(actorFx);if(controlled&&b.e>0&&b.h>0){kwBattleCue(b,'epic',player,0,controlled,0);battleLog(b,hubLabel(...KW_EPIC_LABELS[controlled])+' · '+hubLabel('Aktion verhindert','Action prevented','Действие пропущено'),'debuff');kwReactionMark(b,player?'player':'enemy','controlled')}
if(b.e>0&&b.h>0&&!controlled){if((player?b.foe.dodge>0:true)&&Math.random()<kwVipSignatureDodge(b,player,kwWeaponDodge(kwDodgeAgainst(player?b.foe.dodge:b.p.dodge,player?b.o.l:b.playerLevel,player?b.playerLevel:b.o.l),targetFx))){b.hit=battleAttackFeedback(b,player,0,false,true);if(b.o.vip)kwVipObserve(b,player,0,false,true);else{kwReactionMark(b,player?'enemy':'player','dodge');kwReactionMark(b,player?'player':'enemy','miss')}battleLog(b,(player?b.o.enemy+': ':'')+hubLabel('Ausgewichen!','Dodged!','Уклонение!'),player?'outgoing':'incoming');if(!player)fightDecay(b,'weaken');kwPveFoeDecay(b,player)}else{crit=Math.random()<(player?b.p.crit:b.foe.crit);let rage=1+Math.min(4,Math.floor((b.turn-1)/2)*.045);damage=kwCombatDamage(kwWeaponAttack(player?b.p.atk*(e.fury?1.12:1):b.foe.atk*(b.phase===2?1.25:1)*(e.weaken?.85:1),actorFx)*kwPveFoeAttackFactor(b,player),kwReviveArmor(player?b.foe.def*(b.phase===1?1.35:1):b.p.def,targetFx,b.turn),b.o.l,.85+Math.random()*.3,crit,rage,(player?b.p:b.foe).shrineCritical?.35:0);const ward=targetFx.shrineWardUsed;damage=Math.min(kwWeaponIncoming(damage,targetFx,player?b.foe:b.p),player?(kwRedTeamEncounter(b)?Infinity:b.e):b.h);if(!ward&&targetFx.shrineWardUsed){kwBattleCue(b,'ward',!player,0,'toilet');battleLog(b,kwWeaponEffectsLabel('shrineWard'),'buff')}damage=kwEpicLive(b,player,'guard',damage,crit);damage=kwRedGuard(b,player,damage,(k,n)=>kwRedGuardEmit(b,k,n),crit,targetFx);const beforeSurvival=damage;damage=kwPveFoeSurvival(b,player,damage,targetFx);if(damage<beforeSurvival){kwBattleCue(b,'revive',false,80,'toilet',1);battleLog(b,b.o.enemy+' · '+hubLabel('Überlebenspfand','Survival receipt','Чек выживания'),'buff')}if(!player&&b.p.shrineSurvival&&!b.p.shrineRevive&&!targetFx.shrineSurvivalUsed&&damage>=b.h){damage=Math.max(0,b.h-1);targetFx.shrineSurvivalUsed=true;kwBattleCue(b,'revive',true,80,'toilet',1);battleLog(b,hubLabel('Pfandbon des Überlebens rettet dich!','Deposit receipt of survival saves you!','Чек выживания спасает тебя!'),'buff')}if(player){b.e-=damage;fightDecay(b,'fury')}else{b.h-=damage;fightDecay(b,'weaken')}let actor=player?profileName():kwVipDynamicName(b),target=player?kwVipDynamicName(b):profileName();battleLog(b,actor+hubLabel(' trifft ',' hits ',' попадает по ')+target+': '+num(damage)+hubLabel(' Schaden',' damage',' урона')+(crit?' ('+hubLabel('Krit','Crit','Крит')+')':''),crit?'critical':player?'outgoing':'incoming',false,{group:'combat'});kwEpicLive(b,player,'hit',damage,crit);kwBattleRevive(b,!player);b.hit=battleAttackFeedback(b,player,damage,crit);if(b.o.vip)kwVipObserve(b,player,damage,crit,false);else if(damage>0&&crit){kwReactionMark(b,player?'player':'enemy','crit');kwReactionMark(b,player?'enemy':'player','hurtCrit')}kwRedRecharge(b,player,crit,damage,(k,n)=>kwRedGuardEmit(b,k,n));kwPveFoeDecay(b,player);if(damage>0){procBattle(b,player,damage,crit);if(!kwVipContinental(b))kwPveFoePassives(b,player,damage,crit,wfx[1],Math.random,(k,p,n)=>kwPveFoeEmit(b,k,p,n));kwBattleProc(b,player,damage);}if(player){if(kwVipContinental(b))kwVipContinentalReflect(b,damage,(reflected,healed)=>{const L=hubLabel,at=b.hit?.travel??0;if(reflected){kwBattleCue(b,'counter',false,at+30,'reflection',reflected);battleLog(b,L('John · Reflexion','John · Reflection','Джон · Отражение')+' −'+num(reflected)+' LP','incoming')}if(healed){b.foeHealPop=healed;kwBattleCue(b,'heal',false,at+60,'',healed);battleLog(b,L('John · Heilung aus Reflexion','John · Reflection healing','Джон · Лечение от отражения')+' +'+num(healed)+' LP','buff')}});else kwRedCounter(b,(k,n)=>kwRedGuardEmit(b,k,n));}}}
kwBattleRevive(b,true);kwBattleRevive(b,false);kwControlEnd(actorFx);kwWeaponDecay(actorFx);if(player)fightDecay(b,'wound');else if(b.special&&b.turn%8===0&&b.h>0&&b.e>0){fightEffect(b,'wound',2);kwBattleCue(b,'proc',true,0,'wound');battleLog(b,b.o.enemy+': '+hubLabel('Heilungsfluch! −35 % Heilung (2 Runden)','Healing curse! −35% healing (2 rounds)','Проклятие: −35% лечения (2 раунда)'),'warning');kwReactionMark(b,'enemy','curse');}
const markerWasActive=b.marker?.active;kwMarkerAfter(b,wfx);if(markerWasActive&&!b.marker?.active&&b.h>0&&b.e>0){delete b.logMarkerPhase;battleLog(b,hubLabel('Marker-Infektion beendet · 8 Runden Cooldown','Marker Infection ended · 8 rounds cooldown','Заражение завершено · 8 раундов перезарядки'),'buff')}kwVipDynamicAfter(b,wfx,(k,d)=>kwVipDynamicEmit(b,k,d));if(b.special&&b.e>0&&b.h>0){let phase=kwPveBossPhase(b);if(phase>b.phase){b.phase=phase;kwBattleCue(b,'phase',false,(b.hit?.travel??0)+45,phase===2?'rage':'armor');if(b.foe.wickRage&&phase===2){kwBattleWeaponFx(b)[1].wickRageActive=true;kwBattleCue(b,'epic',false,0,'wickRage',0,'vip-card:rage');battleLog(b,hubLabel(...KW_EPIC_LABELS.wickRage),'warning')}if(b.foe.isaacStasis&&phase===1&&!kwMarkerEncounter(b)){kwBattleCue(b,'epic',false,0,'isaacStasis');battleLog(b,'Nicole: „'+hubLabel('Mach uns ganz.','Make us whole.','Сделай нас единым целым.')+'“','speech')}b.warning=kwReactionPhase(b,phase);b.warningUntil=b.turn+3;battleLog(b,b.o.enemy+': „'+b.warning+'“','speech');battleLog(b,phase===1?hubLabel('Rüstung des Gegners +35 %','Enemy armor +35%','Броня противника +35%'):hubLabel('Gegnerschaden +25 %','Enemy damage +25%','Урон противника +25%'),'warning');}}if(b.o.vip&&!b.vipDynamic?.active&&b.e>0&&b.h>0)kwVipMaybeSpeak(b);else if(!b.o.vip)kwReactionFlush(b);if(!b.e||!b.h){clearInterval(timer);timer=null;b.running=false;b.win=!b.e;if(b.o.vip)kwVipFinish(b.o,b.win);b.warningUntil=0;b.dialogue45={};world45PlayerSpeech(b,kwReactionPlayer(b,b.win?'win':'lose',b.win));battleLog(b,b.win?hubLabel('Gegner besiegt!','Enemy defeated!','Противник побеждён!'):hubLabel('Du wurdest besiegt.','You were defeated.','Ты проиграл.'),b.win?'outgoing':'incoming');battleOutcomeSound(b);if(b.o.expedition){finishExpeditionBattle(b)}else if(b.o.arena){finishArena(b)}else if(b.win){kwActivityTick();s.wins++;if(!b.o.gmTest&&!b.o.activity&&b.o.d===undefined&&!b.o.tower&&!b.o.fairy)kwBoardRecord('missions');b.cashPaid=Math.floor(b.o.g*gmFactor('cash'));b.xpPaid=reward(b.o.g,b.o.x);if(b.o.tower&&!b.o.event&&!b.o.vip&&!b.o.fairy)kwSyncTowerCodex(s,(s.tower||0)+1);rememberFoe(b.o);if(b.o.d!==undefined)kwRecordDungeonVictory(s,b.o);if(b.o.event){s.eventTower=(s.eventTower||0)+1;s.eventBest=Math.max(s.eventBest||0,(b.towerRun?.cleared||0)+1)}else if(b.o.vip){}else if(b.o.fairy)s.fairyTower=Math.min(FAIRY_FLOORS,b.o.floor);else if(b.o.tower)s.tower++;const equipped=b.o.vip?kwVipDropCandidate(b.foe.equipment?.eq,b.playerLevel??s.level):null;if(equipped)b.drop=loot(equipped.l,4,equipped);else if(battleDropRoll(gearDropBaseChance(b.o)+roomBonus(3)+vehicleDropBonus(b.o),b))b.drop=loot(b.o.fairy?Math.min(b.o.l,Math.floor((b.playerLevel??s.level)/.85)-2):b.o.l+(b.o.d!==undefined?1:0),bossLootMinimum(b.o));if(battleDropRoll((b.o.d!==undefined||b.o.tower ? .35 : .20)+roomBonus(4)+vehicleGemBonus(b.o),b)){b.gems=range(1,3);if(b.o.rideCrystalDouble&&Math.random()<b.o.rideCrystalDouble)b.gems*=2;if(b.o.rideCrystalExtra&&Math.random()<b.o.rideCrystalExtra)b.gems++;s.premium+=b.gems;AudioGame.fx('gem')}if(!b.o.gmTest&&!b.o.activity&&b.o.d===undefined&&!b.o.tower){let k=nextKey();if(k>=0){s.keyPity++;if(s.keyPity>=3||Math.random()<.30){if(grantDungeonKey(k)){s.keyPity=0;b.keyName=zones[k][0];b.keyIndex=k;b.keyPending=keyPending().includes(k);AudioGame.fx('key');battleLog(b,hubLabel('Dungeon-Schlüssel gefunden: ','Dungeon key found: ','Найден ключ: ')+b.keyName,'outgoing',true);note('Schlüssel gefunden: '+b.keyName)}}}}}else note('Niederlage. Die Hausordnung hat gewonnen.');if(!b.o.expedition){grantBattleMaterials(b);grantBattleGem(b);}if(b.o.activity)kwActivityCompleteEncounter(b);chat46Finish(b);if(b.o.event&&b.win&&continueTower(b))return;if(!b.o.gmTest&&!b.o.activity&&!b.o.expedition&&!b.o.arena&&b.o.d===undefined&&!b.o.tower){s.travel=null;roll()}save()}if(!skippingBattle)render()}function speed(){if(kwBattleInspectSlow())return;fast=!fast;if(battle?.running){clearInterval(timer);timer=setInterval(tick,kwBattleInspectInterval())}render()}function leave(){if(!battle||battle.running)return;page=battle.o.activity|| (battle.o.expedition?'Expedition':battle.o.arena?'Arena':battle.o.d===undefined&&!battle.o.tower?'Missionen':'Dungeons');battle=null;render()}
function stopTower(){if(battle?.running&&battle.towerRun){battle.towerRun.stop=true;render()}}
function retryDungeon(){
 const b=battle;
 if(b?.o.gmTest&&!b.running){if(kwGmTestAllowed())start('gm-test',b.o);return;}
 if(!b||b.running||b.win||b.o.arena||b.o.activity||b.o.expedition)return;
 if(b.o.d!==undefined){dp=b.o.d;start(true)}
 else if(b.o.vip){if(kwVipLeft(b.o.vipId))return;kwVipPage=KW_VIP_IDS.indexOf(b.o.vipId);start('vip')}
 else if(b.o.fairy)start('fairy');
 else if(b.o.event)start('event');
 else if(b.o.tower)start('tower');
}
function continueTower(b){let run=b.towerRun;if(!run)return false;run.cleared++;run.cash+=b.cashPaid??b.o.g;run.xp+=b.xpPaid??b.o.x;run.gems+=b.gems||0;if(run.stop||bagFull()){run.reason=bagFull()?'full':'stop';return false}let o=towerEnemy("event"),foe=enemyStats(o);b.o=o;b.enemyWeapon=foe.equipment?.eq[0]?.a??randomEnemyWeapon();b.playerLevel=s.level;b.foe=foe;b.e=b.eh=foe.hp;b.turn=0;b.running=true;b.win=false;b.phase=0;b.effects={fury:b.effects.fury||0,wound:b.effects.wound||0};b.weaponFx=[{},{}];b.redGuard=null;b.redPressure=null;b.redCompanionSpeech=null;b.pendingRedSpeech='';b.underworldSpeech=null;b.bleedDamage=0;b.playerBleedDamage=0;b.hit=null;b.healPop=0;b.foeHealPop=0;b.drop=null;b.gems=0;b.gemDrop=null;b.materialDrop=null;b.lootSkipped=false;b.xpPaid=0;b.cashPaid=0;b.reaction45=null;b.warning=bossText(b,0);b.warningUntil=2;battleLog(b,hubLabel('Nächste Welle: ','Next wave: ','Следующая волна: ')+o.floor,'system');kwEnemyProfileLog(b);battleLog(b,o.enemy+': „'+b.warning+'“','speech');save();render();timer=setInterval(tick,kwBattleInspectInterval());return true}

function showCritBasis(){
 const p=totals(),L=hubLabel,effective=s.eq.map(i=>kwEffectiveGear(i,s.level)).filter(Boolean),gearRating=effective.reduce((sum,i)=>sum+Math.min(.25,i.crit||0)*200,0),rating=Math.max(0,p.a[4]+gearRating),fromRating=.90*luckEffect(rating,s.level),other=Math.max(0,p.crit-Math.min(.5,.05+fromRating)),row=(n,v)=>`<div class="statBasisRow"><span>${n}</span><b>${v}</b></div>`;
 $('modal').hidden=false;$('modal').innerHTML=`<div class="sheet statBasisSheet"><div class="row statBasisHead"><h3>${L('Kritchance','Critical chance','Шанс крита')}</h3><button class="close" onclick="closeItem()">×</button></div><div class="statBasisTotal"><strong>${combatPct(p.crit)}</strong><span>/ 50 %</span></div><div class="bar"><i style="width:${clamp(p.crit/.5*100,0,100)}%"></i></div><section class="statBasisSection"><h4>${L('Zusammensetzung','Breakdown','Состав')}</h4><div class="statBasisBreakdown">${row(L('Grundchance','Base chance','Базовый шанс'),'5 %')}${row(L('Glück','Luck','Удача'),num(p.a[4]))}${row(L('Kritwertung durch Items','Item crit rating','Рейтинг крита предметов'),num(gearRating))}${row(L('Wertung → Kritchance','Rating → crit chance','Рейтинг → шанс крита'),combatPct(fromRating))}${row(L('Zusätzliche wirksame Boni','Additional effective bonuses','Дополнительные бонусы'),combatPct(other))}</div></section><small>${L('Kritische Treffer verursachen 175 % Grundschaden vor zusätzlichen Kritschaden-Boni. Die reguläre Kritchance ist auf 50 % begrenzt.','Critical hits deal 175% base damage before extra critical damage bonuses. Normal crit chance is capped at 50%.','Критические удары наносят 175% базового урона до дополнительных бонусов. Шанс крита ограничен 50%.')}</small><button class="primary" onclick="closeItem()">${L('Schließen','Close','Закрыть')}</button></div>`;
}
function showStatBasis(i){
 if(!Number.isInteger(i)||i<0||i>=attrs.length)return;
 const total=totals().a[i],base=s.stats[i],bonus=total-base,trained=Math.min(base,Math.max(0,Number(s.training?.[i])||0,base-10-Math.max(0,s.level-1))),levelGain=Math.min(Math.max(0,base-trained),Math.max(0,s.level-1)),initial=base-trained-levelGain;
 const row=(label,value,signed=false)=>`<div class="statBasisRow"><span>${label}</span><b>${signed&&value>=0?'+':''}${num(value)}</b></div>`;
 $('modal').hidden=false;
 $('modal').innerHTML=`<div class="sheet statBasisSheet" role="dialog" aria-modal="true" aria-label="${attrs[i]}"><div class="row statBasisHead"><h3>${attrs[i]}</h3><button class="close" onclick="closeItem()" aria-label="${hubLabel('Schließen','Close','Закрыть')}">×</button></div><div class="statBasisTotal"><strong>${num(total)}</strong><span>${hubLabel('Gesamt','Total','Всего')}</span></div><section class="statBasisSection"><h4>${hubLabel('Zusammensetzung','Breakdown','Состав')}</h4><div class="statBasisBreakdown">${row(hubLabel('Grundwert','Base','Базовое значение'),initial)}${row(hubLabel('Level','Level','Уровень'),levelGain,true)}${row(hubLabel('Training','Training','Тренировка'),trained,true)}${row(hubLabel('Ausrüstung','Equipment','Снаряжение'),bonus,true)}</div></section><section class="statBasisSection"><h4>${hubLabel('Wirkung','Effect','Эффект')}</h4><p class="statBasisEffect">${damageAttributeHint(i)}</p>${i===4?luckFateMarkup(total):i===1?kwDodgeMarkup(totals()):''}</section><button class="primary statBasisClose" onclick="closeItem()">${hubLabel('Schließen','Close','Закрыть')}</button></div>`;
}
function luckFateMarkup(total){const value=luckEffect(total,s.level),label=hubLabel('Schicksal','Fate','Судьба'),pct=Math.floor(value*10000+1e-9)/100;return `<div class="panel"><div class="row"><small>${label}</small><b class="gold">${pct.toLocaleString(s.lang==='en'?'en-US':s.lang==='ru'?'ru-RU':'de-DE',{maximumFractionDigits:2})} % / 50 %</b></div><div class="bar" role="progressbar" aria-label="${label}" aria-valuemin="0" aria-valuemax="50" aria-valuenow="${pct}"><i style="width:${value*200}%"></i></div></div>`}

function kwDodgeMarkup(p){
 const L=hubLabel,base=kwDodgeRating(p.a[1],s.level),row=(label,v)=>'<div class="statBasisRow"><span>'+label+'</span><b>'+v+'</b></div>';
 return '<div class="statBasisBreakdown">'+row(L('Ausweichchance · gleiches Level','Dodge · equal level','Уклонение · тот же уровень'),combatPct(p.dodge)+' / 50 %')+row(L('Durch Geschick','From agility','От ловкости'),combatPct(base))+row(L('Zusätzliche wirksame Boni','Additional effective bonuses','Дополнительные бонусы'),combatPct(Math.max(0,p.dodge-base)))+row(L('Gegner +5 Level','Enemy +5 levels','Враг +5 уровней'),combatPct(kwDodgeAgainst(p.dodge,s.level,s.level+5)))+row(L('Gegner +10 Level','Enemy +10 levels','Враг +10 уровней'),combatPct(kwDodgeAgainst(p.dodge,s.level,s.level+10)))+(s.level>1?row(L('Gegner −5 Level (min. 1)','Enemy −5 levels (min. 1)','Враг −5 уровней (мин. 1)'),combatPct(kwDodgeAgainst(p.dodge,s.level,Math.max(1,s.level-5)))):'')+'</div>';
}
function showHeroMetric(key){
 const p=totals(), data={
 hp:[hubLabel('Lebenspunkte (HP)','Health (HP)','Здоровье (HP)'),fmt(p.hp),hubLabel('Maximale Lebenspunkte. Ausdauer, Charakterlevel, Ausrüstung und prozentuale HP-Boni erhöhen diesen Wert.','Maximum health. Stamina, character level, equipment and percentage HP bonuses increase it.','Максимальное здоровье. Зависит от выносливости, уровня, экипировки и процентных бонусов.')],
 damage:[hubLabel('Schaden','Damage','Урон'),fmt(p.atk),hubLabel('Grundschaden vor kritischen Treffern, gegnerischer Rüstung und Kampfeffekten. Die Waffenklasse bestimmt, ob Nahkampf- oder Fernkampfattribut skaliert.','Base damage before critical hits, enemy armor and combat effects. Weapon class determines melee or ranged attribute scaling.','Базовый урон до критических ударов, брони врага и боевых эффектов. Зависит от класса оружия.')],
 armor:[hubLabel('Rüstung','Armor','Броня'),fmt(p.def),hubLabel('Verringert eingehenden Schaden. Die Schadensreduktion hängt auch vom Level ab.','Reduces incoming damage. Damage reduction also depends on level.','Снижает входящий урон. Эффективность зависит от уровня.')],
 power:[hubLabel('Kampfkraft','Combat power','Боевая мощь'),fmt(combatPower(p)),hubLabel('Vergleichswert aus geschätztem Schaden und effektiver Überlebensfähigkeit, einschließlich ausgewählter Kampfeffekte. Keine Sieggarantie.','Comparison score based on estimated damage and effective survivability, including selected combat effects. Not a guarantee of victory.','Оценка урона и выживаемости с учётом ряда боевых эффектов. Не гарантирует победу.')],
 level:[hubLabel('Charakterlevel','Character level','Уровень персонажа'),fmt(s.level),hubLabel('Steigt durch Erfahrungspunkte (XP) und schaltet Inhalte sowie Ausrüstung frei.','Increases with experience (XP) and unlocks content and equipment.','Повышается за опыт (XP) и открывает контент и экипировку.')],
 gear:[hubLabel('Durchschnittliche Itemstufe','Average item level','Средний уровень предметов'),gearText(),hubLabel('Summe der Itemstufen aller ausgerüsteten Gegenstände geteilt durch die Anzahl der Ausrüstungsplätze. Leere Plätze zählen als null.','Sum of equipped item levels divided by the number of equipment slots. Empty slots count as zero.','Сумма уровней надетых предметов, делённая на число ячеек экипировки. Пустые ячейки считаются нулём.')]
 };const metric=data[key];if(!metric)return;
 $('modal').hidden=false;$('modal').innerHTML='<div class="sheet statBasisSheet" role="dialog" aria-modal="true"><div class="row statBasisHead"><h3>'+logEscape(metric[0])+'</h3><button class="close" onclick="closeItem()">×</button></div><div class="statBasisTotal"><strong>'+logEscape(metric[1])+'</strong></div><p class="statBasisEffect">'+logEscape(metric[2])+'</p><button class="statBasisClose" onclick="closeItem()">'+hubLabel('Schließen','Close','Закрыть')+'</button></div>';
}
function heroView(p){let side=ids=>`<div class="gearcol">${ids.map(k=>`<div class="gearpair">${slot(s.eq[k],s.eq[k]?`showItem('${s.eq[k].id}')`:'',slots[k])}</div>`).join('')}</div>`;return `<div class="panel hero">${side([0,1,4,5])}<div class="heroart"><div class="heroName">${kwNameplateMarkup(kwNameplateStyle(),profileNameHtml())}</div><button class="portrait51" onclick="profileEdit52()" aria-label="${hubLabel('Name und Profilbild bearbeiten','Edit name and avatar','Изменить имя и аватар')}"><img alt="${profileNameHtml()}" src="${profileArt()}"></button>${kwReputationBadge()}<div class="heroXp" title="${fmt(s.xp)} / ${fmt(xpNeed())} XP"><div class="bar" role="progressbar" aria-label="XP" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${Math.round(clamp(100*s.xp/xpNeed(),0,100))}"><i style="width:${clamp(100*s.xp/xpNeed(),0,100)}%"></i><span class="heroXpText">${compact(s.xp)} / ${compact(xpNeed())} XP</span></div></div></div>${side([2,3,6,7])}</div><div class="panel stats">${attrs.map((a,i)=>`<div class="stat"><button class="statValue" onclick="showStatBasis(${i})" aria-label="${a}: ${fmt(p.a[i])} · ${hubLabel('Details anzeigen','Show details','Подробнее')}"><small>${a}</small><strong>${fmt(p.a[i])}</strong></button>${kwTrainButton(i,a)}</div>`).join('')}<div class="stat statDerived"><button class="statValue" onclick="showCritBasis()"><small>${hubLabel('Kritchance','Crit chance','Шанс крита')}</small><strong>${combatPct(p.crit)}</strong></button><button class="statValue" onclick="showStatBasis(1)"><small>${hubLabel('Ausweichen','Dodge','Уклонение')}</small><strong>${combatPct(p.dodge)}</strong></button></div><div class="summary"><button class="heroMetric" onclick="showHeroMetric('damage')" aria-label="${hubLabel('Schaden','Damage','Урон')}"><small>⚔ ${hubLabel('Schaden','Damage','Урон')}</small><b>${fmt(p.atk)}</b></button><button class="heroMetric" onclick="showHeroMetric('hp')"><small>♥ HP</small><b>${fmt(p.hp)}</b></button><button class="heroMetric" onclick="showHeroMetric('armor')"><small>${hubLabel('Rüstung','Armor','Броня')}</small><b>${fmt(p.def)}</b></button><button class="combatStatBtn" onclick="showCombatStats()" title="${hubLabel('Kampfwerte','Combat stats','Боевые параметры')}">+ ⚔</button></div><div class="heroPower"><button class="heroMetric" onclick="showHeroMetric('power')"><small>${hubLabel('Kampfkraft','Combat power','Боевая мощь')}</small><strong>${fmt(combatPower(p))} CP</strong></button><button class="heroMetric heroLevel" onclick="showHeroMetric('level')"><small>${hubLabel('Level','Level','Уровень')}</small><b title="${fmt(s.level)}">${fmt(s.level)}</b></button><button class="heroMetric" onclick="showHeroMetric('gear')"><small>${hubLabel('Itemstufe (Durchschnitt)','Average item level','Средний уровень предметов')}</small><b>${gearText()}</b></button></div></div><div class="row baghead"><span>Rucksack ${s.bag.length}/${BAG_CAP}${bagFull()?' · VOLL':''}</span>${s.bag.length>BAG_CAP?'<button onclick="go(\'Altbestand\')">Altbestand</button>':`<div class="bagTools"><button class="inventoryOptionsBtn" onclick="inventoryOptions()" aria-label="${hubLabel('Inventaroptionen','Inventory options','Настройки рюкзака')}" title="${hubLabel('Inventaroptionen','Inventory options','Настройки рюкзака')}">⚙${inventoryAuto().enabled?' •':''}</button><button onclick="sortBag()">${hubLabel('Sortieren','Sort','Сортировать')}</button><button class="${bagMoving?'active':''}" onclick="toggleBagMove()">${bagMoving?hubLabel('Fertig','Done','Готово'):hubLabel('Verschieben','Move','Переместить')}</button></div>`}</div><div class="baggrid">${Array.from({length:BAG_CAP},(_,i)=>{let x=bagAt(i);let html=slot(x,bagMoving?`moveBagSlot(${i})`:x?`showItem('${x.id}')`:'');return bagMoving&&bagMoveIndex===i?html.replace('class="slot ','class="slot moveSelected '):html}).join('')}</div><div class="badgeStrip"><button onclick="go('Kodex')">▤ Kodex <small>${(codexCount().ratio*100).toFixed(1)} %</small></button><button onclick="go('Badges')">★ Badges <small>${badgeCount()}/${badgeDefs.length}</small></button><button onclick="go('Rangliste')">♛ Rang <small>Lokal</small></button></div>`}
function overflowView(){return `<div class="panel"><b>Altbestand: ${Math.max(0,s.bag.length-BAG_CAP)} Gegenstände</b><p>Die alten Items bleiben erhalten. Verkaufe Gegenstände, bis der Rucksack wieder Platz hat.</p></div><div class="baggrid grow">${s.bag.slice(BAG_CAP).map(x=>slot(x,`showItem('${x.id}')`)).join('')}</div>`}
function kwLootEntries(b){
 if(!b.win||b.running)return [];
 const drops=[];
 const add=(art,label,detail='',color='#e7d3ae')=>drops.push({art,label,detail,color});
 if(b.drop)add(itemArt(b.drop),name(b.drop),(typeof rarity47Text==='function'?rarity47Text(rarity47(b.drop)):rar[b.drop.r])+(b.drop.autoSold?' · '+hubLabel('Auto-Verkauf','Auto-sold','Автопродажа')+' +$'+String(b.drop.autoSold):b.drop.autoStored?' · '+hubLabel('Eingelagert','Stored','На складе'):''),b.drop.set47!==undefined?'#8bff35':b.drop.myth47!==undefined?'#ff5b38':colors[b.drop.r]||'#e7d3ae');
 if(b.keyName)add(dungeonKeyArt(b.keyIndex),b.keyName,b.keyPending?hubLabel('Gesichert · später abholen','Saved · collect later','Сохранён · забрать позже'):hubLabel('Dungeon-Schlüssel','Dungeon key','Ключ подземелья'),'#ffd276');
 if(b.materialDrop)add(materialArt(b.materialDrop.id),materialName(b.materialDrop.id),'×'+String(b.materialDrop.qty));
 if(b.gemDrop){const gem=gemData(b.gemDrop);if(gem)add(gemArt(gem.family),materialName(b.gemDrop),'×1','#b8a4ff')}
 if(b.activityLoot?.key&&b.activityLoot.qty){const k=b.activityLoot.key,gem=gemData(k);add(gem?gemArt(gem.family):materialArt(k),materialName(k),'×'+String(b.activityLoot.qty))}
 const crystals=(b.gems||0)+(b.activityLoot?.crystals||0);if(crystals)add('@@LOCAL:kw52_crystal.webp@@',hubLabel('Kurwa-Kristalle','Kurwa crystals','Курва-кристаллы'),'×'+String(crystals),'#c5a2ff');
 return drops;
}
function kwSkipLootReveal(){if(!battle||battle.running||!battle.win)return;battle.lootSkipped=true;render()}
function kwInspectLoot(index){
 const d=battle&&!battle.running&&battle.win?kwLootEntries(battle)[index]:null;if(!d)return false;
 const modal=$('modal');modal.hidden=false;modal.innerHTML=`<div class="sheet kwLootDetail" style="--r:${d.color}"><div class="row"><b>${hubLabel('Gefundene Beute','Loot found','Найденная добыча')}</b><button onclick="closeItem()" aria-label="${hubLabel('Schließen','Close','Закрыть')}">×</button></div><div class="itemintro"><img src="${d.art}" alt=""><h3 style="color:${d.color}">${logEscape(d.label)}</h3></div><p>${logEscape(d.detail)}</p><button class="primary" onclick="closeItem()">${hubLabel('Schließen','Close','Закрыть')}</button></div>`;return true;
}
function kwLootReveal(b){
 const drops=kwLootEntries(b);if(!drops.length)return '';
 const skip=!!b.lootSkipped;
 return `<section class="kwLootReveal${skip?' kwLootInstant':''}" data-kw-loot-id="${kwFxEncounter(b)}" aria-label="${hubLabel('Gefundene Beute','Loot found','Найденная добыча')}"><div class="kwLootHeader"><b>${hubLabel('Beute gefunden','Loot found','Добыча найдена')} · ${drops.length}</b>${skip?'':`<button class="kwLootSkip" onclick="kwSkipLootReveal()">${hubLabel('Überspringen','Skip','Пропустить')} ›</button>`}</div><div class="kwLootStage"><div class="kwLootBag" aria-hidden="true"><i class="kwLootGlow"></i><img class="kwLootClosed" src="./assets/ui/loot-safe-closed.svg" alt=""><img class="kwLootOpen" src="./assets/ui/loot-safe-open.svg" alt=""></div><div class="kwLootItems" data-kw-loot-count="${drops.length}">${drops.map((d,i)=>`<button type="button" class="kwLootCard" onclick="kwInspectLoot(${i})" aria-label="${logEscape(d.label+" · "+d.detail).replaceAll('"','&quot;')}" style="--kw-loot-i:${i};--kw-loot-color:${d.color}"><img src="${d.art}" alt=""><span class="kwLootCopy"><b>${logEscape(d.label)}</b><small>${logEscape(d.detail)}</small></span></button>`).join('')}</div></div></section>`;
}
function fightView(){
 const b=battle;
 const elapsed=performance.now()-(b.hit?.started??-Infinity);
 const attack=b.running&&elapsed<(b.hit?.travel??0)+(b.hit?.fast?150:430)?b.hit:null;
 const f=(player)=>{let hp=player?b.h:b.e,max=player?b.p.hp:b.eh,hit=attack&&attack.player!==player,companion=kwRedGuardMarkup(b,player);return `<div class="fighter ${player?'':'foe'}${kwBattleWeaponVisual(b,player)}${!player&&b.vipDynamic?.guest!=null?' kwVipGuest':''}">${b.running?'<div class="fightSpeechSlot"></div>':''}${companion?'<div class="fightPortraitRow">':''}<button type="button" onclick="kwBattleInspectOpen(${player})" aria-label="${logEscape(hubLabel('Charakter begutachten','Inspect character','Осмотреть персонажа'))}" class="fightart kwCombatInspectPortrait ${hp===0?'fallen':''} ${hit&&!attack.dodge?'struck':''} ${hit&&attack.crit?'criticalStrike':''} ${hit&&attack.dodge?'kwFxDodged':''} ${attack&&attack.player===player?(attack.ranged?'kwFxCast':'kwFxAttack'):''}"><img class="${!player&&kwCombatPortraitMirror(kwVipDynamicPortrait(b))?'kwPortraitMirror':''}" alt="" src="${player?(kwMarkerSwap(b)?KW_MARKER_ART.nicole:profileArt()):kwVipDynamicPortrait(b)}">${player&&b.markerVisual?'<span class="kwMarkerStasis" aria-hidden="true"></span>':''}${hit?`<div class="hit ${attack.crit?'crit':''}">${attack.dodge?hubLabel('Ausgewichen','Dodged','Уклонение'):'−'+compact(attack.damage)+(attack.crit?'!':'')}</div>`:''}</button>${companion?companion+'</div>':''}${!player?kwMarkerHUD(b):''}<div class="name">${player?profileNameHtml():kwVipDynamicName(b)}</div><div class="bar ${player?'':'red'}"><i style="width:${!player&&kwMarkerObscured(b)?100:100*hp/max}%"${!player&&kwMarkerObscured(b)?' class="kwMarkerHiddenHP"':''}></i></div><small>${!player&&kwMarkerObscured(b)?'??? / ??? LP':num(hp)+' / '+num(max)+' LP'}</small>${effectMarkup(b,player)}${b.running&&(player?b.healPop:b.foeHealPop)?`<div class="healPop">+${num(player?b.healPop:b.foeHealPop)} LP</div>`:''}</div>`};return `<div class="panel arena${b.running?' battleActive':b.win?' kwVictoryArena':' kwDefeatArena'}" data-kw-fx-encounter="${kwFxEncounter(b)}" data-kw-boss="${b.o.eliteRank?'elite':b.o.d!==undefined||b.o.tower?'boss':'normal'}" data-kw-phase="${b.phase||0}" data-kw-vip="${b.o.vip?b.o.vipId:''}" data-kw-vip-scene="${kwVipScene(b)}" data-kw-marker="${b.running&&kwMarkerEncounter(b)?kwMarkerTier(b.marker):''}" data-kw-marker-active="${b.running&&b.marker?.active?1:0}" data-kw-marker-visual="${b.markerVisual?.stage??''}" data-kw-marker-echo="${b.markerEchoVisual?.turn===b.turn?1:0}" data-kw-fx-speed="${kwBattleInspectSlow(b)?.2:fast?3:1}"${attack?.travel? ` style="--attack-travel:${attack.travel}ms;--attack-elapsed:${elapsed}ms;--kw-strike-duration:${attack.travel+(attack.fast?55:140)}ms"`:""}>${f(true)}<div class="vs" aria-hidden="true">${b.running||b.win?'VS':''}</div>${f(false)}${!b.running&&!b.win?`<div class="vsDefeat" role="status">${hubLabel('NIEDERLAGE','DEFEAT','ПОРАЖЕНИЕ')}</div>`:''}${kwMarkerLayers(b)}${kwVipDynamicMarkup(b)}${b.running?`<div class="battleControls"><button onclick="speed()" ${skippingBattle?'disabled':''} aria-label="${hubLabel('Kampfgeschwindigkeit','Battle speed','Скорость боя')}">${kwBattleInspectSlow(b)?'×0,2':fast?'×3':'×1'}</button><button onclick="skipBattle()" ${skippingBattle?'disabled':''}>${hubLabel('Überspringen','Skip','Пропустить')}</button></div>`:''}${attack?.weapon!==undefined&&elapsed<attack.travel?`<img class="combatProjectile${attack.player?"":" enemyProjectile"}${attack.ranged?" rangedProjectile":""}${attack.sound==="arcane"?" arcaneProjectile":""}" src="${itemArt({a:attack.weapon})}" alt="" aria-hidden="true">`:""}${b.special&&b.running&&b.turn<b.warningUntil?`<div class="raidWarning">${logEscape(b.warning)}</div>`:""}</div><div class="panel raidLog${b.running?'':' raidLogFinished'+(b.win?'':' raidLogDefeat')}"><div class="row raidLogHead"><b>${hubLabel('Kampfprotokoll','Combat log','Журнал боя')}</b>${kwFightLogTabs(b)}<div class="row"><button onclick="showFightLog()" ${b.running?'disabled':''}>${hubLabel('Verlauf','History','История')}</button></div></div><div class="raidRecent${b.running?' raidRecentRunning':''}" ${kwFightLogAttrs(b)}>${(b.records||[]).map(logRow).join('')}</div>${b.running?'</div>':''}${b.running?(b.towerRun?`<div class="row towerRun"><small>${hubLabel('Besiegt','Cleared','Пройдено')}: ${b.towerRun.cleared} · $${compact(b.towerRun.cash)} · ${compact(b.towerRun.xp)} XP</small><button onclick="stopTower()" ${b.towerRun.stop?'disabled':''}>${b.towerRun.stop?hubLabel('Stopp vorgemerkt','Stopping after floor','Остановка после этажа'):hubLabel('Nach Welle stoppen','Stop after wave','Стоп после волны')}</button></div>`:''):`<div class="result combatRewards"><div class="row"><small>${b.o.expedition?(b.win?hubLabel('Beute vorgemerkt','Loot banked','Добыча сохранена'):hubLabel('Rückzug','Retreat','Отступление')):b.towerRun?'':b.win?`+${num(b.cashPaid??b.o.g)} $ · +${num(b.xpPaid??b.o.x)} XP`:'Keine Belohnung'}</small></div>${!b.win&&b.o.arena?`<small>${hubLabel('Arena-Sperre: ','Arena lockout: ','Блокировка арены: ')+longTime(arenaLeft())}</small>`:''}${b.towerRun?`<small class="gold">${hubLabel("Gesamter Lauf","Total run","Весь забег")}: ${b.towerRun.cleared} · $${num(b.towerRun.cash)} · ${num(b.towerRun.xp)} XP · ◆ ${num(b.towerRun.gems)}${b.towerRun.reason==='full'?" · "+hubLabel("Rucksack voll","Backpack full","Рюкзак полон"):""}</small>`:""}${b.activityReward&&!b.activityLoot?.qty&&!b.activityLoot?.crystals?`<small class="materialReward">${hubLabel('Aktivitätsfund','Activity find','Находка')}: ${logEscape(b.activityReward)}</small>`:''}${kwLootReveal(b)}</div></div><div class="row fightResultActions">${(b.o.gmTest||(!b.win&&!b.o.vip&&(b.o.d!==undefined||b.o.tower)&&!b.o.activity&&!b.o.expedition&&!b.o.arena))?`<button onclick="retryDungeon()">${b.o.gmTest?hubLabel('Erneut kämpfen','Fight again','Повторить бой'):hubLabel('Erneut versuchen','Try again','Попробовать снова')}</button>`:''}<button class="primary" onclick="leave()">${hubLabel('Weiter','Continue','Продолжить')}</button></div>`}`}

const roomArt=["@@LOCAL:1956b9e9acf9c0cc154a.webp@@", "@@LOCAL:f986279bfdcb58a9cbc5.webp@@", "@@LOCAL:4558e905757753bd7dca.webp@@", "@@LOCAL:5fdad587ab03fa098afd.webp@@", "@@LOCAL:afdb6e62541e791ef3c7.webp@@", "@@LOCAL:59e5ded6944b97c64a4c.webp@@", "@@LOCAL:d9c82f6d0d5e8d65952a.webp@@", "@@LOCAL:8e0b5a6174739da7aef5.webp@@", "@@LOCAL:cad2bdbfe4c0e0d7cc76.webp@@", "@@LOCAL:e8d7f2e61969dd8fb3db.webp@@", "@@LOCAL:d413865417e6c3a8b576.webp@@", "@@LOCAL:eb8d132f99ea1ca23490.webp@@"];
const rooms=[['Werkstatt der letzten Schraube',17,'Schaden'],['Büro für kreative Buchhaltung',15,'Abenteuer-Cash'],['Sofa der höheren Erholung',4,'Kürzere Regenerationszeit'],['Lager für fragwürdige Beute',7,'Lootchance'],['Schmuggelregal der stillen Hoffnung',13,'Kristall-Fundchance'],['Trainingsmatte des gepflegten Leidens',6,'Günstigeres Training'],['Routenkarte aus Restholz',18,'Kürzere Reisezeit'],['Lackierkabine der Überzeugung',9,'Günstigere Cash-Angebote'],['Wachhäuschen der selektiven Aufmerksamkeit',20,'Nachtdienstlohn'],['Rohrleitung der Erleuchtung',23,'Opfer-Mana'],['Kühlschrank der Sonderangebote',24,'Günstigere Kioskpreise'],['Aufzug mit TÜV-Alibi',17,'Turm-Cash'],['Edelsteinwerkbank',17,'Kürzere Fusionszeit']];
function roomCost(i,state=s){return Math.round((900+180*i)*(1+state.rooms[i])**1.45)}
function bonusText(i,l=s.rooms[i]){return ([2,5,6,7,10,12].includes(i)?'−':'+')+(100*roomBonus(i,l)).toFixed(3).replace('.',',')+([3,4].includes(i)?' Prozentpunkte':' %')}
function roomMaterials(i,state=s){let l=state.rooms[i],f=Math.pow(l+1,1.18),req={scrap:Math.min(90,Math.ceil(2*f)),bolts:Math.min(90,Math.ceil(f))};let extra=['tape','tape','rubber','tape','wire','rubber','tape','oil','bolts','rubber','electronics','precision','wire'][i];if(state.level>=MATERIAL_GATES[extra]&&l>=1)req[extra]=Math.min(60,(req[extra]||0)+Math.ceil(f));if(l>=5&&state.level>=8)req.electronics=Math.min(60,(req.electronics||0)+Math.ceil(f*.6));if(l>=12&&state.level>=25)req.precision=Math.min(50,(req.precision||0)+Math.ceil(f*.4));return req}
function kwGarageJobs(state=s){if(!Array.isArray(state.roomJobs))state.roomJobs=[];return [state.roomJob,...state.roomJobs].filter(j=>j&&Number.isInteger(j.i)&&Number.isFinite(j.end));}
function kwGarageCapacity(state=s){const rank=typeof kwReputationRank==='function'?kwReputationRank(kwReputationState(state)):1;return 1+(rank>=20?3:rank>=14?2:rank>=6?1:0);}
function kwGarageHasJob(i,state=s){return kwGarageJobs(state).some(j=>j.i===i);}
function kwGarageAddJob(job,state=s){const jobs=kwGarageJobs(state);if(!job||!Number.isInteger(job.i)||!Number.isFinite(job.start)||!Number.isFinite(job.end)||jobs.length>=kwGarageCapacity(state)||jobs.some(j=>j.i===job.i))return false;if(!state.roomJob)state.roomJob=job;else state.roomJobs.push(job);return true;}
function kwGarageRemoveJob(job,state=s){if(state.roomJob===job)state.roomJob=state.roomJobs.shift()||null;else state.roomJobs=state.roomJobs.filter(j=>j!==job);}
function kwGarageSettle(now=Date.now()){const completed=kwGarageJobs().filter(j=>j.end<=now).sort((a,b)=>a.end-b.end);if(!completed.length)return 0;for(const j of completed){regenAt(j.end);const oldStep=regenStep();if(typeof kwActivityTick==='function')kwActivityTick();s.rooms[j.i]++;if(j.i===2&&s.energy<100){const fraction=Math.max(0,j.end-s.last)/oldStep;s.last=j.end-fraction*regenStep();}kwGarageRemoveJob(j);AudioGame.fx('constructionDone');msg='Ausbau abgeschlossen: '+rooms[j.i][0];}save();return completed.length;}
function canUpgradeRoom(i){if(!kwFeatureAllowed('Ausbau'))return false;if((i===12&&s.level<20)||(i===9&&s.level<10))return false;return Number.isInteger(i)&&i>=0&&i<rooms.length&&!kwGarageHasJob(i)&&kwGarageJobs().length<kwGarageCapacity()&&!battle?.running&&s.gold>=roomCost(i)&&Object.entries(roomMaterials(i)).every(([k,n])=>materialCount(k)>=n)}
function roomDetail(i){if(!Number.isInteger(i)||i<0||i>=rooms.length)return;regen();let r=rooms[i];$('modal').hidden=false;$('modal').innerHTML=`<div class="sheet"><div class="row"><b>${hubLabel('Garagenprojekt','Garage project','Проект гаража')}</b><button onclick="closeItem()">×</button></div><div class="itemintro"><img src="${roomArt[i]}"><h3>${r[0]}</h3></div><b>${hubLabel('Ausbaustufe','Upgrade level','Уровень улучшения')} ${s.rooms[i]} → ${s.rooms[i]+1}</b><small>${r[2]}: ${bonusText(i)} → ${bonusText(i,s.rooms[i]+1)}</small><div class="upgradeMats">${Object.entries(roomMaterials(i)).map(([k,n])=>`<div class="row"><img src="${materialArt(k)}" alt=""><span>${materialName(k)}</span><b class="${materialCount(k)>=n?'gain':'loss'}">${fmt(materialCount(k))}/${fmt(n)}</b></div>`).join('')}</div><div class="row"><b>$${fmt(roomCost(i))}</b><small>${longTime(roomDuration(i))}</small></div><button class="primary" onclick="upgradeRoom(${i})" ${canUpgradeRoom(i)?'':'disabled'}>${hubLabel('Ausbau starten','Start upgrade','Начать улучшение')}</button></div>`}
function upgradeRoom(i){regen();if(!canUpgradeRoom(i))return;let cost=roomCost(i),req=roomMaterials(i);if(!consumeMaterials(req))return;let now=Date.now();if(!kwGarageAddJob({i,start:now,end:now+roomDuration(i)})){for(const [k,n] of Object.entries(req))addMaterial(k,n);return;}s.gold-=cost;AudioGame.fx('build');closeItem();note('Ausbau gestartet: '+rooms[i][0]);render()}
function jobUI(){const jobs=kwGarageJobs(),capacity=kwGarageCapacity();if(!jobs.length)return `<small>Garagen-Bauarbeiter: 0/${capacity} · Unabhängig vom Hauptquartier · läuft offline</small>`;return `<div class="buildStatus"><small>Garagen-Bauarbeiter: ${jobs.length}/${capacity} · VIP-Rang ${kwReputationRank()}</small>${jobs.map((j,k)=>{let left=Math.max(0,j.end-Date.now());return `<div class="row"><b>${rooms[j.i][0]}</b><span id="buildClock${k}">${longTime(left)}</span></div><div class="bar"><i id="buildBar${k}" style="width:${clamp(100*(Date.now()-j.start)/Math.max(1,j.end-j.start),0,100)}%"></i></div>`}).join('')}</div>`}

const pfArt='@@LOCAL:ca6eb7a359378a7c2b67.webp@@';
const pfNpcName='Onkel Pfandimir';
const pfIcons=[0,1,2,4,11,12,14,17,18,22,23,24,26,29,33,34];
const pfMaxMoves=15;
let pfCash=0,pfGems=0;
function pfState(){s.pf??={round:null,wins:0,best:null,earned:0};let f=s.pf;f.wins??=0;f.best??=null;f.earned??=0;f.losses??=0;f.played??=f.wins;f.netCash??=0;f.netGems??=0;if(f.round?.hideAt&&Date.now()>=f.round.hideAt){f.round.open=[];f.round.hideAt=0}return f}
function pfShuffle(a){for(let i=a.length-1;i>0;i--){let j=rand(i+1);[a[i],a[j]]=[a[j],a[i]]}return a}
function pfBalance(v,max){return Math.max(0,Math.min(Math.floor(Math.max(0,max)),Math.floor(Number(v)||0)))}
function pfCashMax(){return Math.min(s.gold,100+s.level*100)}function pfGemMax(){return Math.min(s.premium,2+Math.floor(s.level/5))}function pfSet(kind,v){let cash=kind==='cash',n=pfBalance(v,cash?pfCashMax():pfGemMax());if(cash)pfCash=n;else pfGems=n;for(let id of [kind+'Range',kind+'Amount']){let el=$(id);if(el)el.value=n}let btn=$('pfStartBtn');if(btn)btn.textContent=pfCash||pfGems?'Runde starten':'Gratis üben';}
function pfNew(){let f=pfState();if(battle?.running||f.round&&!f.round.done)return;let cash=pfBalance(pfCash,pfCashMax()),gems=pfBalance(pfGems,pfGemMax());s.gold-=cash;s.premium-=gems;let icons=pfShuffle([...pfIcons]).slice(0,6);f.round={cards:pfShuffle([...icons,...icons]),matched:[],open:[],hideAt:0,moves:0,done:false,prize:0,stakeCash:cash,stakeGems:gems,base:0,rules:16};note('Pfandimir mischt die Karten.');AudioGame.npcText('pfStart');render()}
function pfMultiplier(m,rules=16){return rules===16?(m<=7?1.75:m<=9?1.25:m<=11?1:m<=13?.5:0):(m<=8?2:m<=10?1.5:m<=12?1:m<=14?.5:0)}
function pfFinish(r,complete){if(r.done)return;let f=pfState(),legacy=r.stakeCash===undefined;let factor=complete?pfMultiplier(r.moves,r.rules||12):0;r.done=true;r.complete=complete;r.hideAt=0;r.open=[];r.factor=factor;r.prize=legacy&&complete?Math.round(r.base*(1+Math.max(0,12-r.moves)/12)):Math.floor((r.stakeCash||0)*factor);r.gemPrize=Math.floor((r.stakeGems||0)*factor);s.gold+=r.prize;s.premium+=r.gemPrize;f.played++;f.earned+=r.prize;f.netCash+=r.prize-(r.stakeCash||0);f.netGems+=r.gemPrize-(r.stakeGems||0);if(complete){kwActivityTick();f.wins++;f.best=f.best===null?r.moves:Math.min(f.best,r.moves)}if(!complete||factor<1&&!legacy)f.losses++;note(complete?'Pfandspiel abgeschlossen.':'Pfandspiel verloren.');AudioGame.fx(complete&&factor>=1?'win':'lose');AudioGame.npcText(complete&&factor>=1?'pfWin':'pfLose');save()}
function pfAbort(){let r=pfState().round;if(!r||r.done||!confirm('Runde abbrechen? Der Einsatz verfällt.'))return;pfFinish(r,false);render()}
function pfFlip(i){let f=pfState(),r=f.round;if(page!=='Pfandspiel'||battle?.running||!r||r.done||!Number.isInteger(i)||i<0||i>=12||r.matched.includes(i)||r.open.includes(i)||r.hideAt)return;r.open.push(i);if(r.open.length===2){r.moves++;let [a,b]=r.open;if(r.cards[a]===r.cards[b]){r.matched.push(a,b);r.open=[];AudioGame.fx('loot2');if(r.matched.length===12)pfFinish(r,true);else if(r.stakeCash!==undefined&&r.moves>=pfMaxMoves)pfFinish(r,false);else AudioGame.npcText('pfMatch')}else{if(r.stakeCash!==undefined&&r.moves>=pfMaxMoves){pfFinish(r,false);render();return}AudioGame.npcText('pfMiss');r.hideAt=Date.now()+gmTime('memory',850);let current=r;setTimeout(()=>{let f=pfState();if(f.round!==current||current.done)return;if(current.stakeCash!==undefined&&current.moves>=pfMaxMoves)pfFinish(current,false);save();if(page==='Pfandspiel'&&!battle?.running)render()},gmTime('memory',900))}}save();render()}
function pfView(){let f=pfState(),r=f.round;if(r&&!r.done&&r.stakeCash!==undefined&&r.moves>=pfMaxMoves&&!r.hideAt)pfFinish(r,false);let host=`<div class="panel pfHost"><img src="${pfArt}" alt="Onkel Pfandimir"><div><b>Onkel Pfandimir</b><p>Pfandbon-Paare · ${f.played} Runden</p><small>Rekord: ${f.best===null?'—':f.best+' Züge'} · Kein Echtgeld</small></div></div>`;if(!r||r.done){pfCash=pfBalance(pfCash,pfCashMax());pfGems=pfBalance(pfGems,pfGemMax());let controls=(kind,label,n,max)=>`<label class="pfStake"><span>${label} <small>Max. Einsatz: ${num(max)}</small></span><input id="${kind}Amount" type="number" min="0" max="${Math.floor(max)}" step="1" inputmode="numeric" value="${n}" oninput="pfSet('${kind}',this.value)"><input id="${kind}Range" aria-label="${label}" type="range" min="0" max="${Math.floor(max)}" step="1" value="${n}" oninput="pfSet('${kind}',this.value)"></label>`;let net=(n)=>`${n>0?'+':''}${fmt(n)}`,result=r?.done?`<div class="pfLast"><b>${r.complete===false?'Verloren':'Runde beendet'} · ${r.moves} Züge</b><small>Auszahlung: $${fmt(r.prize||0)} · ◆ ${fmt(r.gemPrize||0)}${r.stakeCash!==undefined?' · Netto: '+net((r.prize||0)-r.stakeCash)+' $ / '+net((r.gemPrize||0)-r.stakeGems)+' ◆':''}</small></div>`:'';return host+`<div class="panel pfSetup grow">${result}<b>Einsatz wählen</b>${controls('cash','Cash ($)',pfCash,pfCashMax())}${controls('gems','Kristalle (◆)',pfGems,pfGemMax())}<small>6 Paare · maximal 15 Züge · 0 Einsatz = Übungsrunde</small><div class="pfRates"><span>6–7 Züge <b>1,75×</b></span><span>8–9 <b>1,25×</b></span><span>10–11 <b>1×</b></span><span>12–13 <b>0,5×</b></span><span>14–15 / nicht fertig <b>0×</b></span></div><small>Auszahlung inklusive Einsatz, abgerundet. Bei 0× verfällt der Einsatz. Nur erspielte Währung. Einsatzlimit steigt mit deinem Level.</small></div><button id="pfStartBtn" class="primary" onclick="pfNew()">${pfCash||pfGems?'Runde starten':'Gratis üben'}</button>`}return host+`<div class="panel row pfInfo"><span>Paare <b>${r.matched.length/2}/6</b></span><span>Züge <b>${r.moves}${r.stakeCash===undefined?'':'/'+pfMaxMoves}</b></span><span>$${fmt(r.stakeCash||0)} · ◆ ${r.stakeGems||0}</span></div><div class="panel pfBoard">${r.cards.map((v,i)=>{let m=r.matched.includes(i),o=m||r.open.includes(i);return `<button class="pfCard ${m?'matched':o?'open':''}" aria-label="Karte ${i+1}${m?' gefunden':o?' aufgedeckt':' verdeckt'}" ${m||o||r.hideAt?'disabled':''} onclick="pfFlip(${i})">${o?`<img src="${sprites[v]}" alt="Gegenstand">${m?'<span class="pfCheck">✓</span>':''}`:'<span>?</span>'}</button>`}).join('')}</div><div class="row"><small class="pfHint">${r.hideAt?'Passt nicht!':r.open.length?'Finde das Gegenstück.':'Decke zwei Karten auf.'}</small><button onclick="pfAbort()">Aufgeben</button></div>`}


const hubArt="@@LOCAL:21736ef0bfffe633b265.webp@@";
function hubLabel(de,en,ru){return missionLabel(de,en,ru)}
function garageView(){let chars=[[npcArt[0],'Mopowitsch',hubLabel('Aufträge','Quests','Задания'),'Missionen', 'quest'],[npcArt[1],'Don Miau',hubLabel('Händler','Shop','Торговец'),'Händler','dealer'],[npcArt[2],'Babuschka',hubLabel('Tresen','Bar','Стойка'),'Kiosk','bar'],[pfArt,'Pfandimir',hubLabel('Pfandspiel','Memory','Пары'),'Pfandspiel','cards']];return `<div class="hubStage grow" style="background-image:url('${hubArt}')"><div class="hubTitle">OROKAI · KURWA SUPPLIES</div>${chars.map(n=>`<button class="hubNPC ${n[4]}" onclick="go('${n[3]}')"><img alt="${n[1]}" src="${n[0]}"><span>${n[1]}<small>${n[2]}</small></span></button>`).join('')}<button class="hubSpot toilet" onclick="go('Opferraum')">${hubLabel('WC · Opferraum','WC · Shrine','Туалет · Алтарь')}</button><button class="hubSpot exit" onclick="go('Nachtdienst')">${hubLabel('Ausgang · Nacht Schicht','Exit · Night shift','Выход · Ночная смена')}</button><button class="hubSpot loft" onclick="go('Ausbau')">${hubLabel('Ausbau','Upgrades','Улучшения')} · ${rooms.length}</button>${s.travel?`<button class="hubJourney" onclick="journeyShortcut()">${hubLabel('Reise','Journey','Поездка')} · <span class="journeyTag">${Date.now()>=s.travel.end?'Bereit':missionTime(s.travel.end-Date.now())}</span></button>`:''}</div><button onclick="go('Arena')">${hubLabel('⚔ Hinterhof-Arena','⚔ Backyard arena','⚔ Дворовая арена')}</button>`}

const SHRINE_SLOTS=5;
const SHRINE_MINUTES=[13,14,15,16,17,18,19,20,21];
const SHRINE_MANA=[12,18,25,40,55,75,90,105,125];
function shrineRarity(i){return Math.max(0,Math.min(SHRINE_MINUTES.length-1,rarity47(i)||0))}
function shrineDuration(tier){return gmTime('salvage',SHRINE_MINUTES[tier]*60000)}
function shrineState(){s.shrine??={mana:0,aura:0,last:0};s.shrine.jobs??=[];return s.shrine}
function shrineNeed(){return 100+shrineState().aura*25}
function settleShrine(){let sh=shrineState(),changed=false;for(let j of sh.jobs){if(!j.done&&Date.now()>=j.end){j.done=true;sh.mana+=j.mana;changed=true}}if(changed)save()}
function shrineRecipe(i){
 const tier=shrineRarity(i),pool=materialPool(i.l).filter(m=>m.id!=='scrap');
 const out={scrap:2+tier};
 if(pool.length)out[pick(pool).id]=1+Math.floor(tier/2);
 return out;
}
function sacrifice(id){
 if(s.level<10||battle?.running)return false;
 const sh=shrineState(),k=s.bag.findIndex(i=>i.id===id),item=s.bag[k];
 if(!item||isMaterial(item)||item.locked||sh.jobs.length>=SHRINE_SLOTS)return false;
 if(!confirm(hubLabel('Item samt eingesetzten Steinen unwiderruflich in die Toilette werfen?','Permanently throw item and socketed gems into the toilet?','Безвозвратно бросить предмет вместе с камнями в унитаз?')))return false;
 const tier=shrineRarity(item),duration=shrineDuration(tier);
 const start=Math.max(Date.now(),...sh.jobs.filter(j=>!j.done).map(j=>j.end));
 const job={id:uid(),item,start,end:start+duration,materials:shrineRecipe(item),mana:Math.floor(SHRINE_MANA[tier]*(1+roomBonus(9))),done:false};
 s.bag.splice(k,1);
 sh.jobs.push(job);kwBoardRecord('sacrifices');
 sh.last=0;
 AudioGame.fx('shrineOffer');
 closeItem();save();render();
 return true;
}
function claimSalvage(id){if(s.level<10)return false;settleShrine();let sh=shrineState(),j=sh.jobs.find(x=>x.id===id);if(!j?.done||battle?.running)return false;for(let [k,n] of Object.entries(j.materials))j.materials[k]-=addMaterial(k,n);if(Object.values(j.materials).every(n=>!n))sh.jobs=sh.jobs.filter(x=>x!==j);AudioGame.fx('shrineCollect');save();render();return true}
function flushShrine(){if(s.level<10)return false;settleShrine();let sh=shrineState(),need=shrineNeed();if(sh.mana<need||bagFull()||battle?.running)return false;let drop=make(regularBase(),Math.max(1,s.level),Math.max(3,rarity(s.level)));sh.mana-=need;sh.aura++;AudioGame.fx('shrineFlush');rememberItem(drop);let dest=inventoryReceiveGear(drop,true);if(dest==='sell'){render();return true}AudioGame.fx('loot'+drop.r);note((dest==='store'?hubLabel('Auto-Einlagern: ','Auto-stored: ','На склад: '):hubLabel('Die heilige Spülung: ','The sacred flush: ','Священный смыв: '))+name(drop));render();return true}
function shrineView(){settleShrine();let sh=shrineState();return `<div class="panel shrinePanel"><h3>${hubLabel('WC der heiligen Spülung','Toilet of Sacred Flushing','Туалет священного смыва')}</h3><b>Aura ${sh.aura} · ${sh.mana}/${shrineNeed()} Mana</b><div class="bar"><i style="width:${Math.min(100,100*sh.mana/shrineNeed())}%"></i></div><button class="primary" onclick="flushShrine()" ${sh.mana<shrineNeed()||bagFull()?'disabled':''}>${hubLabel('Heilige Spülung · Item abholen','Sacred flush · Claim item','Священный смыв · Получить предмет')}</button></div><div class="salvageJobs">${Array.from({length:SHRINE_SLOTS},(_,k)=>{let j=sh.jobs[k];return j?`<div class="panel salvageJob"><img src="${itemArt(j.item)}"><div><b>${j.done?hubLabel('Fertig','Ready','Готово'):j.start>Date.now()?hubLabel('Warteschlange','Queued','В очереди'):hubLabel('Wird verwertet','Processing','Переработка')}</b><small id="salvageClock${k}">${j.done?hubLabel('Materialien abholen','Collect materials','Забрать материалы'):longTime(j.end-Date.now())}</small><small>${Object.entries(j.materials).filter(([k,n])=>n).map(([k,n])=>materialName(k)+' ×'+n).join(' · ')}</small></div><button onclick="claimSalvage('${j.id}')" ${j.done?'':'disabled'}>${hubLabel('Abholen','Collect','Забрать')}</button></div>`:`<div class="panel salvageJob empty"><small>${hubLabel('Freier Toilettenplatz','Free toilet slot','Свободное место в туалете')}</small></div>`}).join('')}</div><small>${hubLabel('Rucksack · Item antippen, um es in die Toilette zu werfen','Backpack · Tap an item to throw it into the toilet','Рюкзак · Нажми на предмет, чтобы бросить его в унитаз')} · ${longTime(shrineDuration(0))}–${longTime(shrineDuration(SHRINE_MINUTES.length-1))}</small><div class="shrineGrid grow">${Array.from({length:BAG_CAP},(_,k)=>{let i=bagAt(k);return i&&!isMaterial(i)?slot(i,sh.jobs.length<SHRINE_SLOTS?`sacrifice('${i.id}')`:''):slot(null,'')}).join('')}</div>`}
function updateShrineClock(){let sh=shrineState(),before=sh.jobs.filter(j=>j.done).length;settleShrine();if(page!=='Opferraum')return;if(before!==sh.jobs.filter(j=>j.done).length){render();return}sh.jobs.forEach((j,k)=>{let c=$('salvageClock'+k);if(c&&!j.done)c.textContent=longTime(j.end-Date.now())})}

function roomsView(){let pages=Math.ceil(rooms.length/4);roomPage=clamp(roomPage,0,pages-1);return `<div class="panel buildInfo">${jobUI()}</div><div class="roomgrid grow">${rooms.slice(roomPage*4,roomPage*4+4).map((r,k)=>{let i=roomPage*4+k,active=kwGarageHasJob(i);let status=active?'Im Ausbau':longTime(roomDuration(i))+' · $'+num(roomCost(i));let action=active?'Bau läuft':hubLabel('Material & Ausbau','Materials & upgrade','Материалы и улучшение');return `<div class="panel roomcard"><img src="${roomArt[i]}" alt=""><div><b>${r[0]} · St. ${s.rooms[i]}</b><small>${r[2]}: ${bonusText(i)} → ${bonusText(i,s.rooms[i]+1)}</small><small>${status}</small><button onclick="roomDetail(${i})">${action}</button></div></div>`}).join('')}</div><div class="row"><button ${roomPage===0?'disabled':''} onclick="roomPage--;render()">‹</button><small>Projekte ${roomPage+1}/${pages}</small><button ${roomPage===pages-1?'disabled':''} onclick="roomPage++;render()">›</button></div>`}function codexView(){let L=hubLabel,c=codexCount(),isItem=codexTab==='items',entries=kwCodexEntries(isItem),known=e=>!!s.codex[isItem?'items':'foes'][e.key],list=codexFilter?entries.filter(e=>known(e)):entries,per=12,pages=Math.max(1,Math.ceil(list.length/per));codexPage=clamp(codexPage,0,pages-1);return `<div class="panel codexTop"><div class="row"><b>${L('Chronik der fragwürdigen Taten','Chronicle of questionable deeds','Хроника сомнительных деяний')}</b><strong class="gold">${(c.ratio*100).toFixed(1)} %</strong></div><div class="bar"><i style="width:${100*c.ratio}%"></i></div><div class="row"><small>${c.found}/${c.total} ${L('entdeckt','discovered','открыто')}</small><b class="gold">+${(c.ratio*100).toFixed(1)} % XP</b></div></div><div class="row mode"><button class="${isItem?'active':''}" onclick="setCodex('items')">${L('Items','Items','Предметы')} ${c.items}/${catalog.length}</button><button class="${!isItem?'active':''}" onclick="setCodex('foes')">${L('Gegner','Enemies','Враги')} ${c.foes}/${foeCatalog.length}</button></div><div class="row"><small>${isItem?L('Jeder Grundgegenstand zählt einmal.','Each base item counts once.','Каждый базовый предмет учитывается один раз.'):L('Gegner, Bosse und historische Turm-Meilensteine.','Enemies, bosses and legacy tower milestones.','Враги, боссы и исторические этапы башни.')}</small><button onclick="codexFilter=!codexFilter;codexPage=0;render()">${codexFilter?L('Alle zeigen','Show all','Показать все'):L('Nur entdeckt','Discovered only','Только открытые')}</button></div><div class="codexGrid grow">${list.slice(codexPage*per,(codexPage+1)*per).map(e=>`<button class="codexEntry ${known(e)?'':'unknown'}" onclick="codexDetail('${isItem?'items':'foes'}',${entries.indexOf(e)})"><img alt="" src="${isItem?itemArt({a:e.type}):codexPortrait(e)}"><span>${known(e)?logEscape(kwCodexLocalName(e,isItem)):'???'}</span></button>`).join('')}${!list.length?'<small>'+L('Noch keine Einträge entdeckt.','No entries discovered yet.','Пока ничего не открыто.')+'</small>':''}</div><div class="row kwDungeonPager kwCodexPager"><button aria-label="${hubLabel('Vorige Seite','Previous page','Предыдущая страница')}" onclick="codexPage--;render()" ${codexPage===0?'disabled':''}>‹</button><div class="kwDungeonPagerCenter"><small>${hubLabel('Seite','Page','Страница')} ${codexPage+1}/${pages}</small></div><button aria-label="${hubLabel('Nächste Seite','Next page','Следующая страница')}" onclick="codexPage++;render()" ${codexPage===pages-1?'disabled':''}>›</button></div>`}
function setCodex(t){codexTab=t;codexPage=0;render()}
function codexDetail(t,i){if(!['items','foes'].includes(t)||!Number.isInteger(i)||i<0)return;let L=hubLabel,item=t==='items',e=item?(catalog[i]?{key:'item:'+i,name:catalog[i][0],type:i,group:slots[catalog[i][1]]}:null):foeCatalog[i];if(!e)return;let k=!!s.codex[t][e.key];$('modal').hidden=false;$('modal').innerHTML=`<div class="sheet"><div class="row"><b>${k?logEscape(kwCodexLocalName(e,item)):L('Unentdeckter Eintrag','Undiscovered entry','Неоткрытая запись')}</b><button class="close" onclick="closeItem()">×</button></div><img class="codexBig ${k?'':'unknownImg'}" src="${item?itemArt({a:e.type}):codexPortrait(e)}"><small>${logEscape(kwCodexLocalGroup(e,item))} · ${k?L('Entdeckt','Discovered','Открыто'):item?L('Noch nicht gefunden','Not found yet','Ещё не найдено'):e.key.startsWith('tower:')?L('Noch nicht erreicht','Not reached yet','Ещё не достигнуто'):L('Noch nicht besiegt','Not defeated yet','Ещё не побеждён')}</small>${k&&item?`<p class="tagline">${flavor({a:i})}</p>`:''}${k&&!item&&e.key.startsWith('mob:')&&(kwSchrotFoe(e.type)||kwHorrorFoe(e.type)||KW_ANIMAL26_FOES[e.type-KW_ANIMAL26_START]||KW47_FOES[e.type-KW47_FOE_START]||CROSS_FOES[e.type-CROSS_FOE_START])?`<p class="tagline">${logEscape(dungeonBossFlavor(e.type,s.lang))}</p>`:''}${item&&isUniqueBase(i)&&i>=UNIQUE_BASE+6?`<small class="gold">${uniqueWindowText(i-UNIQUE_BASE)}</small>`:''}<button onclick="closeItem()">${L('Schließen','Close','Закрыть')}</button></div>`}
function kioskCost(){return Math.max(1,Math.ceil((40+s.level*10)*(1-roomBonus(10))))}function snack(){regen();let cost=kioskCost();if(s.energy>=100||s.gold<cost)return;let gain=Math.min(20,100-s.energy);s.gold-=cost;s.energy+=gain;if(s.energy===100)s.last=Date.now();AudioGame.fx('snackRefill');AudioGame.npcText('kioskSnack');note('Babuschka: Noch '+gain+' Ausdauer für den Weg!');render()}
function kioskView(){return `<div class="panel scene kiosk"><img src="${npcArt[2]}" alt="Babuschka"><h3>Babuschkas Kiosk</h3><p>„Du kämpfst nicht auf leeren Magen!“</p><small>Kein Cooldown. Kein Gemecker. Na gut, ein bisschen Gemecker.</small></div><div class="panel stack"><div class="row"><b>Ausdauer</b><span id="kenergy">${s.energy}/100</span></div><div class="bar"><i id="kbar" style="width:${s.energy}%"></i></div><button class="primary" onclick="snack()" ${s.energy===100||s.gold<kioskCost()?'disabled':''}>Pfandbrot XXL · +20 Ausdauer · ${kioskCost()} $</button><button class="primary" onclick="refill()" ${s.energy===100||s.premium<3?'disabled':''}>Kurwa-Energy · Voll auffüllen · 3 ◆</button><small>Natürlich: +1 Ausdauer alle ${(regenStep()/1000).toFixed(1)} Sekunden.</small></div>`}
const badgeDefs=[['Hinterhof-Diplom','Erreiche Stufe 5',()=>s.level>=5,15],['Pfandbaron','Erreiche Stufe 20',()=>s.level>=20,13],['Klobürsten-Examen','10 Grunditems entdecken',()=>codexCount().items>=10,0],['Inventararchäologe','50 Grunditems entdecken',()=>codexCount().items>=50,15],['Hausordnung besiegt','25 Siege',()=>s.wins>=25,23],['Garagenabitur','Ersten Dungeon abschließen',()=>s.d[0]>=zones[0][2].length,18],['Lift kaputt','10 Turmetagen abschließen',()=>s.tower>=10,33],['Gewerbe angemeldet','5 Garagenstufen ausbauen',()=>s.rooms.reduce((a,b)=>a+b,0)>=5,16],['Nachts auf Strunz','Ersten Nachtdienst abschließen',()=>s.shifts>=1,28],['Schichtlegende','10 Nachtdienste abschließen',()=>s.shifts>=10,32],['Akademie der Ahnungslosen','Kodex zu 50 % füllen',()=>codexCount().ratio>=.5,15],['Bürokratischer Endboss','Alle Storybosse besiegen',()=>s.d.every((n,i)=>n>=zones[i][2].length),5],['Pfandbon-Genie','Erstes Pfandspiel abschließen',()=> (s.pf?.wins||0)>=1,34],['Gedächtnis aus Stahl','Alle sechs Paare in höchstens acht Zügen finden',()=>s.pf?.best!=null&&s.pf.best<=8,15],['Pfandmillionär in Ausbildung','10 Pfandspiele abschließen',()=> (s.pf?.wins||0)>=10,13]];
function checkBadges(){for(let [n,d,ok] of badgeDefs)if(ok()&&!s.badges[n]){s.badges[n]=true;AudioGame.fx('badge')}}function badgeCount(){return badgeDefs.filter(b=>s.badges[b[0]]).length}function badgeView(){return `<div class="panel codexTop"><b>Ruhmeswand der fragwürdigen Leistungen</b><small>${badgeCount()}/${badgeDefs.length} freigeschaltet · rein kosmetisch</small><div class="bar"><i style="width:${100*badgeCount()/badgeDefs.length}%"></i></div></div><div class="codexGrid grow">${badgeDefs.map(b=>`<button class="codexEntry ${s.badges[b[0]]?'':'unknown'}" onclick="badgeDetail(${badgeDefs.indexOf(b)})"><img src="${sprites[b[3]]}"><span>${b[0]}</span></button>`).join('')}</div>`}function badgeDetail(i){let b=badgeDefs[i];$('modal').hidden=false;$('modal').innerHTML=`<div class="sheet"><div class="row"><b>${b[0]}</b><button onclick="closeItem()">×</button></div><img class="codexBig ${s.badges[b[0]]?'':'unknownImg'}" src="${sprites[b[3]]}"><p>${b[1]}</p><small>${s.badges[b[0]]?'Freigeschaltet':'Noch gesperrt'}</small></div>`}
function shiftHourly(){return (65+s.level*12+3*Math.pow(Math.max(0,s.level-20),1.4))*(1+roomBonus(8))}function shiftPay(h){return Math.floor(clamp(Math.round(Number(h)||1),1,24)*shiftHourly())}function setShiftHours(v){shiftHours=clamp(Math.round(Number(v)||1),1,24);let label=$('shiftDuration'),pay=$('shiftPreview');if(label)label.textContent=shiftHours+' h';if(pay)pay.textContent='$'+fmt(shiftPay(shiftHours));let slider=$('shiftSlider');if(slider)slider.value=shiftHours;}function beginShift(){if(s.shift||s.travel||battle?.running)return;shiftHours=clamp(Math.round(Number(shiftHours)||1),1,24);let now=Date.now();s.shift={start:now,end:now+gmTime('shift',shiftHours*3600000),pay:shiftPay(shiftHours),hours:shiftHours};note(hubLabel('Nacht Schicht angetreten.','Night shift started.','Ночная смена началась.'));render()}function claimShift(){if(!s.shift||Date.now()<s.shift.end)return;let pay=s.shift.pay;s.shift=null;s.gold+=pay;kwActivityTick();s.shifts++;s.earnedShift+=pay;AudioGame.fx('cash');note('Feierabend! $'+fmt(pay)+' Cash erhalten.');render()}function cancelShift(){if(!s.shift)return;if(confirm(hubLabel('Nacht Schicht abbrechen? Kein Lohn für diese Schicht.','Cancel night shift? No pay for this shift.','Отменить ночную смену? Оплаты за смену не будет.'))){s.shift=null;note('Schicht abgebrochen.');render()}}
function shiftView(){let j=s.shift,left=j?Math.max(0,j.end-Date.now()):0;return `<div class="panel scene nightScene"><img src="${enemyArt(6)}"><h3>${hubLabel('Nacht Schicht – Auf Strunz','Night shift – Auf Strunz','Ночная смена – Auf Strunz')}</h3><small>„Kontrolliere die Garagen. Der letzte Pfandbon darf nicht entkommen.“</small>${j?`<p class="gold">Schichtlohn: $${fmt(j.pay)}</p><div class="travelClock" id="shiftClock">${left?longTime(left):'Feierabend!'}</div><div class="bar travelBar"><i id="shiftBar" style="width:${clamp(100*(Date.now()-j.start)/Math.max(1,j.end-j.start),0,100)}%"></i></div>`:'<p>Verdiene Cash auch wenn du offline bist.</p><small>Während der Schicht sind Abenteuer gesperrt. Dungeons bleiben möglich.</small>'}</div>${j?`<button class="primary" id="claimShift" onclick="claimShift()" ${left?'disabled':''}>${left?'Schicht läuft …':'Lohn abholen'}</button><button onclick="cancelShift()">Schicht abbrechen</button>`:`<div class="panel shiftPicker"><div class="row"><b>${hubLabel('Arbeitszeit','Shift duration','Длительность смены')}</b><b class="gold" id="shiftDuration">${shiftHours} h</b></div><input id="shiftSlider" type="range" min="1" max="24" step="1" value="${shiftHours}" aria-label="${hubLabel('Arbeitszeit in Stunden','Shift hours','Часы смены')}" oninput="setShiftHours(this.value)"><div class="row"><small>1 h</small><small>24 h</small></div><div class="row shiftPresets">${[1,4,8,12,24].map(h=>`<button onclick="setShiftHours(${h})">${h} h</button>`).join('')}</div><div class="row"><small>${hubLabel('Schichtlohn','Shift pay','Оплата смены')}</small><strong class="gold" id="shiftPreview">$${fmt(shiftPay(shiftHours))}</strong></div></div><button class="primary" onclick="beginShift()" ${s.travel?'disabled':''}>${s.travel?'Abenteuer läuft':hubLabel('Nacht Schicht antreten','Start night shift','Начать ночную смену')}</button>`}`}
function rankView(){return `<div class="panel scene"><h3>Rangliste</h3><p>Dein Profil: Stufe ${s.level} · ${s.wins} Siege · Turm ${s.tower}</p><small>Online-Rangliste folgt erst mit Serveranbindung. Kein fiktiver Rang.</small></div>`}

+num(roomCost(i))}</small><button onclick="roomDetail(${i})">${active?'Bau läuft':hubLabel('Material & Ausbau','Materials & upgrade','Материалы и улучшение')}</button></div></div>`}).join('')}</div><div class="row"><button ${roomPage===0?'disabled':''} onclick="roomPage--;render()">‹</button><small>Projekte ${roomPage+1}/${pages}</small><button ${roomPage===pages-1?'disabled':''} onclick="roomPage++;render()">›</button></div>`}
function codexView(){let L=hubLabel,c=codexCount(),isItem=codexTab==='items',entries=kwCodexEntries(isItem),known=e=>!!s.codex[isItem?'items':'foes'][e.key],list=codexFilter?entries.filter(e=>known(e)):entries,per=12,pages=Math.max(1,Math.ceil(list.length/per));codexPage=clamp(codexPage,0,pages-1);return `<div class="panel codexTop"><div class="row"><b>${L('Chronik der fragwürdigen Taten','Chronicle of questionable deeds','Хроника сомнительных деяний')}</b><strong class="gold">${(c.ratio*100).toFixed(1)} %</strong></div><div class="bar"><i style="width:${100*c.ratio}%"></i></div><div class="row"><small>${c.found}/${c.total} ${L('entdeckt','discovered','открыто')}</small><b class="gold">+${(c.ratio*100).toFixed(1)} % XP</b></div></div><div class="row mode"><button class="${isItem?'active':''}" onclick="setCodex('items')">${L('Items','Items','Предметы')} ${c.items}/${catalog.length}</button><button class="${!isItem?'active':''}" onclick="setCodex('foes')">${L('Gegner','Enemies','Враги')} ${c.foes}/${foeCatalog.length}</button></div><div class="row"><small>${isItem?L('Jeder Grundgegenstand zählt einmal.','Each base item counts once.','Каждый базовый предмет учитывается один раз.'):L('Gegner, Bosse und historische Turm-Meilensteine.','Enemies, bosses and legacy tower milestones.','Враги, боссы и исторические этапы башни.')}</small><button onclick="codexFilter=!codexFilter;codexPage=0;render()">${codexFilter?L('Alle zeigen','Show all','Показать все'):L('Nur entdeckt','Discovered only','Только открытые')}</button></div><div class="codexGrid grow">${list.slice(codexPage*per,(codexPage+1)*per).map(e=>`<button class="codexEntry ${known(e)?'':'unknown'}" onclick="codexDetail('${isItem?'items':'foes'}',${entries.indexOf(e)})"><img alt="" src="${isItem?itemArt({a:e.type}):codexPortrait(e)}"><span>${known(e)?logEscape(kwCodexLocalName(e,isItem)):'???'}</span></button>`).join('')}${!list.length?'<small>'+L('Noch keine Einträge entdeckt.','No entries discovered yet.','Пока ничего не открыто.')+'</small>':''}</div><div class="row kwDungeonPager kwCodexPager"><button aria-label="${hubLabel('Vorige Seite','Previous page','Предыдущая страница')}" onclick="codexPage--;render()" ${codexPage===0?'disabled':''}>‹</button><div class="kwDungeonPagerCenter"><small>${hubLabel('Seite','Page','Страница')} ${codexPage+1}/${pages}</small></div><button aria-label="${hubLabel('Nächste Seite','Next page','Следующая страница')}" onclick="codexPage++;render()" ${codexPage===pages-1?'disabled':''}>›</button></div>`}
function setCodex(t){codexTab=t;codexPage=0;render()}
function codexDetail(t,i){if(!['items','foes'].includes(t)||!Number.isInteger(i)||i<0)return;let L=hubLabel,item=t==='items',e=item?(catalog[i]?{key:'item:'+i,name:catalog[i][0],type:i,group:slots[catalog[i][1]]}:null):foeCatalog[i];if(!e)return;let k=!!s.codex[t][e.key];$('modal').hidden=false;$('modal').innerHTML=`<div class="sheet"><div class="row"><b>${k?logEscape(kwCodexLocalName(e,item)):L('Unentdeckter Eintrag','Undiscovered entry','Неоткрытая запись')}</b><button class="close" onclick="closeItem()">×</button></div><img class="codexBig ${k?'':'unknownImg'}" src="${item?itemArt({a:e.type}):codexPortrait(e)}"><small>${logEscape(kwCodexLocalGroup(e,item))} · ${k?L('Entdeckt','Discovered','Открыто'):item?L('Noch nicht gefunden','Not found yet','Ещё не найдено'):e.key.startsWith('tower:')?L('Noch nicht erreicht','Not reached yet','Ещё не достигнуто'):L('Noch nicht besiegt','Not defeated yet','Ещё не побеждён')}</small>${k&&item?`<p class="tagline">${flavor({a:i})}</p>`:''}${k&&!item&&e.key.startsWith('mob:')&&(kwSchrotFoe(e.type)||kwHorrorFoe(e.type)||KW_ANIMAL26_FOES[e.type-KW_ANIMAL26_START]||KW47_FOES[e.type-KW47_FOE_START]||CROSS_FOES[e.type-CROSS_FOE_START])?`<p class="tagline">${logEscape(dungeonBossFlavor(e.type,s.lang))}</p>`:''}${item&&isUniqueBase(i)&&i>=UNIQUE_BASE+6?`<small class="gold">${uniqueWindowText(i-UNIQUE_BASE)}</small>`:''}<button onclick="closeItem()">${L('Schließen','Close','Закрыть')}</button></div>`}
function kioskCost(){return Math.max(1,Math.ceil((40+s.level*10)*(1-roomBonus(10))))}function snack(){regen();let cost=kioskCost();if(s.energy>=100||s.gold<cost)return;let gain=Math.min(20,100-s.energy);s.gold-=cost;s.energy+=gain;if(s.energy===100)s.last=Date.now();AudioGame.fx('snackRefill');AudioGame.npcText('kioskSnack');note('Babuschka: Noch '+gain+' Ausdauer für den Weg!');render()}
function kioskView(){return `<div class="panel scene kiosk"><img src="${npcArt[2]}" alt="Babuschka"><h3>Babuschkas Kiosk</h3><p>„Du kämpfst nicht auf leeren Magen!“</p><small>Kein Cooldown. Kein Gemecker. Na gut, ein bisschen Gemecker.</small></div><div class="panel stack"><div class="row"><b>Ausdauer</b><span id="kenergy">${s.energy}/100</span></div><div class="bar"><i id="kbar" style="width:${s.energy}%"></i></div><button class="primary" onclick="snack()" ${s.energy===100||s.gold<kioskCost()?'disabled':''}>Pfandbrot XXL · +20 Ausdauer · ${kioskCost()} $</button><button class="primary" onclick="refill()" ${s.energy===100||s.premium<3?'disabled':''}>Kurwa-Energy · Voll auffüllen · 3 ◆</button><small>Natürlich: +1 Ausdauer alle ${(regenStep()/1000).toFixed(1)} Sekunden.</small></div>`}
const badgeDefs=[['Hinterhof-Diplom','Erreiche Stufe 5',()=>s.level>=5,15],['Pfandbaron','Erreiche Stufe 20',()=>s.level>=20,13],['Klobürsten-Examen','10 Grunditems entdecken',()=>codexCount().items>=10,0],['Inventararchäologe','50 Grunditems entdecken',()=>codexCount().items>=50,15],['Hausordnung besiegt','25 Siege',()=>s.wins>=25,23],['Garagenabitur','Ersten Dungeon abschließen',()=>s.d[0]>=zones[0][2].length,18],['Lift kaputt','10 Turmetagen abschließen',()=>s.tower>=10,33],['Gewerbe angemeldet','5 Garagenstufen ausbauen',()=>s.rooms.reduce((a,b)=>a+b,0)>=5,16],['Nachts auf Strunz','Ersten Nachtdienst abschließen',()=>s.shifts>=1,28],['Schichtlegende','10 Nachtdienste abschließen',()=>s.shifts>=10,32],['Akademie der Ahnungslosen','Kodex zu 50 % füllen',()=>codexCount().ratio>=.5,15],['Bürokratischer Endboss','Alle Storybosse besiegen',()=>s.d.every((n,i)=>n>=zones[i][2].length),5],['Pfandbon-Genie','Erstes Pfandspiel abschließen',()=> (s.pf?.wins||0)>=1,34],['Gedächtnis aus Stahl','Alle sechs Paare in höchstens acht Zügen finden',()=>s.pf?.best!=null&&s.pf.best<=8,15],['Pfandmillionär in Ausbildung','10 Pfandspiele abschließen',()=> (s.pf?.wins||0)>=10,13]];
function checkBadges(){for(let [n,d,ok] of badgeDefs)if(ok()&&!s.badges[n]){s.badges[n]=true;AudioGame.fx('badge')}}function badgeCount(){return badgeDefs.filter(b=>s.badges[b[0]]).length}function badgeView(){return `<div class="panel codexTop"><b>Ruhmeswand der fragwürdigen Leistungen</b><small>${badgeCount()}/${badgeDefs.length} freigeschaltet · rein kosmetisch</small><div class="bar"><i style="width:${100*badgeCount()/badgeDefs.length}%"></i></div></div><div class="codexGrid grow">${badgeDefs.map(b=>`<button class="codexEntry ${s.badges[b[0]]?'':'unknown'}" onclick="badgeDetail(${badgeDefs.indexOf(b)})"><img src="${sprites[b[3]]}"><span>${b[0]}</span></button>`).join('')}</div>`}function badgeDetail(i){let b=badgeDefs[i];$('modal').hidden=false;$('modal').innerHTML=`<div class="sheet"><div class="row"><b>${b[0]}</b><button onclick="closeItem()">×</button></div><img class="codexBig ${s.badges[b[0]]?'':'unknownImg'}" src="${sprites[b[3]]}"><p>${b[1]}</p><small>${s.badges[b[0]]?'Freigeschaltet':'Noch gesperrt'}</small></div>`}
function shiftHourly(){return (65+s.level*12+3*Math.pow(Math.max(0,s.level-20),1.4))*(1+roomBonus(8))}function shiftPay(h){return Math.floor(clamp(Math.round(Number(h)||1),1,24)*shiftHourly())}function setShiftHours(v){shiftHours=clamp(Math.round(Number(v)||1),1,24);let label=$('shiftDuration'),pay=$('shiftPreview');if(label)label.textContent=shiftHours+' h';if(pay)pay.textContent='$'+fmt(shiftPay(shiftHours));let slider=$('shiftSlider');if(slider)slider.value=shiftHours;}function beginShift(){if(s.shift||s.travel||battle?.running)return;shiftHours=clamp(Math.round(Number(shiftHours)||1),1,24);let now=Date.now();s.shift={start:now,end:now+gmTime('shift',shiftHours*3600000),pay:shiftPay(shiftHours),hours:shiftHours};note(hubLabel('Nacht Schicht angetreten.','Night shift started.','Ночная смена началась.'));render()}function claimShift(){if(!s.shift||Date.now()<s.shift.end)return;let pay=s.shift.pay;s.shift=null;s.gold+=pay;kwActivityTick();s.shifts++;s.earnedShift+=pay;AudioGame.fx('cash');note('Feierabend! $'+fmt(pay)+' Cash erhalten.');render()}function cancelShift(){if(!s.shift)return;if(confirm(hubLabel('Nacht Schicht abbrechen? Kein Lohn für diese Schicht.','Cancel night shift? No pay for this shift.','Отменить ночную смену? Оплаты за смену не будет.'))){s.shift=null;note('Schicht abgebrochen.');render()}}
function shiftView(){let j=s.shift,left=j?Math.max(0,j.end-Date.now()):0;return `<div class="panel scene nightScene"><img src="${enemyArt(6)}"><h3>${hubLabel('Nacht Schicht – Auf Strunz','Night shift – Auf Strunz','Ночная смена – Auf Strunz')}</h3><small>„Kontrolliere die Garagen. Der letzte Pfandbon darf nicht entkommen.“</small>${j?`<p class="gold">Schichtlohn: $${fmt(j.pay)}</p><div class="travelClock" id="shiftClock">${left?longTime(left):'Feierabend!'}</div><div class="bar travelBar"><i id="shiftBar" style="width:${clamp(100*(Date.now()-j.start)/Math.max(1,j.end-j.start),0,100)}%"></i></div>`:'<p>Verdiene Cash auch wenn du offline bist.</p><small>Während der Schicht sind Abenteuer gesperrt. Dungeons bleiben möglich.</small>'}</div>${j?`<button class="primary" id="claimShift" onclick="claimShift()" ${left?'disabled':''}>${left?'Schicht läuft …':'Lohn abholen'}</button><button onclick="cancelShift()">Schicht abbrechen</button>`:`<div class="panel shiftPicker"><div class="row"><b>${hubLabel('Arbeitszeit','Shift duration','Длительность смены')}</b><b class="gold" id="shiftDuration">${shiftHours} h</b></div><input id="shiftSlider" type="range" min="1" max="24" step="1" value="${shiftHours}" aria-label="${hubLabel('Arbeitszeit in Stunden','Shift hours','Часы смены')}" oninput="setShiftHours(this.value)"><div class="row"><small>1 h</small><small>24 h</small></div><div class="row shiftPresets">${[1,4,8,12,24].map(h=>`<button onclick="setShiftHours(${h})">${h} h</button>`).join('')}</div><div class="row"><small>${hubLabel('Schichtlohn','Shift pay','Оплата смены')}</small><strong class="gold" id="shiftPreview">$${fmt(shiftPay(shiftHours))}</strong></div></div><button class="primary" onclick="beginShift()" ${s.travel?'disabled':''}>${s.travel?'Abenteuer läuft':hubLabel('Nacht Schicht antreten','Start night shift','Начать ночную смену')}</button>`}`}
function rankView(){return `<div class="panel scene"><h3>Rangliste</h3><p>Dein Profil: Stufe ${s.level} · ${s.wins} Siege · Turm ${s.tower}</p><small>Online-Rangliste folgt erst mit Serveranbindung. Kein fiktiver Rang.</small></div>`}

