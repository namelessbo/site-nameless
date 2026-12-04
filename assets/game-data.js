const defaultDbData = {
            npcs: [
                { id: 1, name: 'Hollow Grunt', level: 12, zone: 'Forest of Souls', photo: 'assets/npcs/hollow_grunt.png', drops: ['Hollow Shard', 'Rune: Bleak'], notes: 'Grupo comum' },
                { id: 2, name: 'Hollow Brute', level: 20, zone: 'Ruined Gate', photo: 'assets/npcs/hollow_brute.png', drops: ['Brute Fang', 'Rune: Strength'], notes: 'Tank, drop raro' },
                { id: 3, name: 'Soul Thief', level: 25, zone: 'Soul Market', photo: 'assets/npcs/soul_thief.png', drops: ['Thief Cloak', 'Rune: Crit'], notes: 'Ataques rápidos' },
                { id: 4, name: 'Forest Warden', level: 30, zone: 'Ancient Grove', photo: 'assets/npcs/forest_warden.png', drops: ['Warden Bark', 'Rune: DoubleHit'], notes: 'Mini-boss' },
                { id: 5, name: 'Rift Drake', level: 45, zone: 'Sky Rift', photo: 'assets/npcs/rift_drake.png', drops: ['Drake Scale', 'Rune: FireBoost'], notes: 'Boss aéreo' },
                { id: 6, name: 'Cursed Soldier', level: 18, zone: 'Forgotten Camp', photo: 'assets/npcs/cursed_soldier.png', drops: ['Soldier Helmet', 'Rune: Defense'], notes: '' },
                { id: 7, name: 'Night Stalker', level: 38, zone: 'Dark Alley', photo: 'assets/npcs/night_stalker.png', drops: ['Stalker Fang', 'Rune: CritChance'], notes: 'Stealth' },
                { id: 8, name: 'Abyssal Horror', level: 50, zone: 'Deep Abyss', photo: 'assets/npcs/abyssal_horror.png', drops: ['Horror Eye', 'Rune: DoubleHit'], notes: 'Raid Boss' },
                { id: 9, name: 'Quincy Hunter', level: 28, zone: 'Sacred Plains', photo: 'assets/npcs/quincy_hunter.png', drops: ['Hunter Token', 'Rune: RangeBoost'], notes: '' },
                { id: 10, name: 'Shinigami Cadet', level: 8, zone: 'Seireitei Outskirts', photo: 'assets/npcs/shinigami_cadet.png', drops: ['Cadet Blade'], notes: 'NPC de treinamento' }
            ],
            itens: [
                { id: 1, name: 'Pedra Divina', rarity: 'Raro', source: 'Eventos e Bosses', photo: 'assets/items/pedra_divina.png', details: 'Material de craft avançado.' },
                { id: 2, name: 'Shinrei', rarity: 'Comum', source: 'Missões diárias', photo: 'assets/items/shinrei.png', details: 'Usado em melhorias e fórmulas.' },
                { id: 3, name: 'Luva Mística', rarity: 'Épico', source: 'Craft', photo: 'assets/items/luva_mistica.png', details: 'Equipamento de alto tier para PvE/PvP.' },
                { id: 4, name: 'Essência Espiritual', rarity: 'Comum', source: 'Drops de campo', photo: 'assets/items/essencia_espiritual.png', details: 'Recurso básico de evolução.' },
                { id: 5, name: 'Fragmento de Máscara', rarity: 'Raro', source: 'Hollows de elite', photo: 'assets/items/fragmento_mascara.png', details: 'Material para upgrades avançados.' },
                { id: 6, name: 'Emblema Quincy', rarity: 'Raro', source: 'Quincy Hunter', photo: 'assets/items/emblema_quincy.png', details: 'Troca por recompensas especiais.' },
                { id: 7, name: 'Pó de Reishi', rarity: 'Comum', source: 'Mapa inicial', photo: 'assets/items/po_reishi.png', details: 'Consumível para pequenos boosts.' },
                { id: 8, name: 'Medalha de Guerra', rarity: 'Épico', source: 'PvP ranqueado', photo: 'assets/items/medalha_guerra.png', details: 'Moeda sazonal para loja competitiva.' },
                { id: 9, name: 'Pergaminho Ancestral', rarity: 'Épico', source: 'Dungeon antiga', photo: 'assets/items/pergaminho_ancestral.png', details: 'Desbloqueia receitas ocultas.' },
                { id: 10, name: 'Cristal Vazio', rarity: 'Lendário', source: 'Raid semanal', photo: 'assets/items/cristal_vazio.png', details: 'Núcleo raro para equipamentos únicos.' }
            ],
            rune: [
                { id: 1, name: 'Rune: Bleak', rarity: 'Comum', source: 'Hollow Grunt', photo: 'assets/items/rune_bleak.png', details: 'Aumenta dano base em alvos debilitados.' },
                { id: 2, name: 'Rune: Crit', rarity: 'Raro', source: 'Soul Thief', photo: 'assets/items/rune_crit.png', details: 'Melhora chance de crítico.' },
                { id: 3, name: 'Rune: Defense', rarity: 'Raro', source: 'Cursed Soldier', photo: 'assets/items/rune_defense.png', details: 'Concede redução de dano recebido.' },
                { id: 4, name: 'Rune: FireBoost', rarity: 'Épico', source: 'Rift Drake', photo: 'assets/items/rune_fireboost.png', details: 'Amplifica dano de habilidades flamejantes.' },
                { id: 5, name: 'Rune: DoubleHit', rarity: 'Épico', source: 'Forest Warden', photo: 'assets/items/rune_doublehit.png', details: 'Chance de executar segundo golpe.' },
                { id: 6, name: 'Rune: RangeBoost', rarity: 'Raro', source: 'Quincy Hunter', photo: 'assets/items/rune_rangeboost.png', details: 'Aumenta alcance de ataques à distância.' },
                { id: 7, name: 'Rune: Haste', rarity: 'Comum', source: 'Missões de facção', photo: 'assets/items/rune_haste.png', details: 'Melhora velocidade de ataque.' },
                { id: 8, name: 'Rune: GuardBreak', rarity: 'Épico', source: 'Bosses de invasão', photo: 'assets/items/rune_guardbreak.png', details: 'Ignora parte da defesa inimiga.' },
                { id: 9, name: 'Rune: Lifesteal', rarity: 'Lendário', source: 'Evento sanguíneo', photo: 'assets/items/rune_lifesteal.png', details: 'Converte dano em cura parcial.' },
                { id: 10, name: 'Rune: Focus', rarity: 'Raro', source: 'Mercador secreto', photo: 'assets/items/rune_focus.png', details: 'Aumenta precisão e estabilidade.' }
            ],
            artefato: [
                { id: 1, name: 'Núcleo da Fenda', rarity: 'Lendário', source: 'Rift Drake', photo: 'assets/items/nucleo_fenda.png', details: 'Artefato ligado a portais dimensionais.' },
                { id: 2, name: 'Olho Abissal', rarity: 'Lendário', source: 'Abyssal Horror', photo: 'assets/items/olho_abissal.png', details: 'Amplifica poder espiritual em combate.' },
                { id: 3, name: 'Relicário de Seireitei', rarity: 'Épico', source: 'Quest de capítulo', photo: 'assets/items/relicario_seireitei.png', details: 'Fortalece técnicas de suporte.' },
                { id: 4, name: 'Ampulheta da Ruína', rarity: 'Épico', source: 'Ruined Gate', photo: 'assets/items/ampulheta_ruina.png', details: 'Reduz recarga de habilidades em janelas curtas.' },
                { id: 5, name: 'Coroa do Vazio', rarity: 'Lendário', source: 'Raid de guilda', photo: 'assets/items/coroa_vazio.png', details: 'Aumenta dano final em lutas longas.' },
                { id: 6, name: 'Totem da Alvorada', rarity: 'Raro', source: 'Dungeon diária', photo: 'assets/items/totem_alvorada.png', details: 'Bônus defensivo para o grupo.' },
                { id: 7, name: 'Anel do Julgamento', rarity: 'Lendário', source: 'Arena Suprema', photo: 'assets/items/anel_julgamento.png', details: 'Potencializa dano crítico em PvP.' },
                { id: 8, name: 'Fragmento Celestial', rarity: 'Épico', source: 'Evento de temporada', photo: 'assets/items/fragmento_celestial.png', details: 'Impulso temporário de atributos.' },
                { id: 9, name: 'Cálice de Reishi', rarity: 'Raro', source: 'Mercador místico', photo: 'assets/items/calice_reishi.png', details: 'Melhora recuperação de energia espiritual.' },
                { id: 10, name: 'Selo Primordial', rarity: 'Lendário', source: 'Boss oculto', photo: 'assets/items/selo_primordial.png', details: 'Artefato máximo para builds avançadas.' }
            ],
            drops: [],
            formulas: [
                { id: 'luva_mistica', name: 'Luva Mística', result: 'Luva Mística', resultPhoto: 'assets/items/luva_mistica.png', ingredients: [
                    { name: 'Pedra Divina', photo: 'assets/items/pedra_divina.png' },
                    { name: '100k Kan', photo: 'assets/items/kan.png' },
                    { name: '5 Shinrei', photo: 'assets/items/shinrei.png' }
                ]},
                { id: 'espada_quebrantada', name: 'Espada Quebrantada', result: 'Espada Quebrantada', resultPhoto: 'assets/items/espada_quebrantada.png', ingredients: [
                    { name: 'Aço Espiritual', photo: 'assets/items/aco_espiritual.png' },
                    { name: 'Fragmento de Máscara', photo: 'assets/items/fragmento_mascara.png' },
                    { name: '40k Kan', photo: 'assets/items/kan.png' }
                ]},
                { id: 'amuleto_vigilancia', name: 'Amuleto da Vigilância', result: 'Amuleto da Vigilância', resultPhoto: 'assets/items/amuleto_vigilancia.png', ingredients: [
                    { name: 'Olho Abissal', photo: 'assets/items/olho_abissal.png' },
                    { name: 'Pó de Reishi', photo: 'assets/items/po_reishi.png' },
                    { name: '2 Shinrei', photo: 'assets/items/shinrei.png' }
                ]},
                { id: 'manto_furtivo', name: 'Manto Furtivo', result: 'Manto Furtivo', resultPhoto: 'assets/items/manto_furtivo.png', ingredients: [
                    { name: 'Thief Cloak', photo: 'assets/items/thief_cloak.png' },
                    { name: 'Rune: Haste', photo: 'assets/items/rune_haste.png' },
                    { name: '60k Kan', photo: 'assets/items/kan.png' }
                ]},
                { id: 'elmo_guardiao', name: 'Elmo do Guardião', result: 'Elmo do Guardião', resultPhoto: 'assets/items/elmo_guardiao.png', ingredients: [
                    { name: 'Soldier Helmet', photo: 'assets/items/soldier_helmet.png' },
                    { name: 'Rune: Defense', photo: 'assets/items/rune_defense.png' },
                    { name: 'Essência Espiritual', photo: 'assets/items/essencia_espiritual.png' }
                ]},
                { id: 'lanterna_soul', name: 'Lanterna Soul', result: 'Lanterna Soul', resultPhoto: 'assets/items/lanterna_soul.png', ingredients: [
                    { name: 'Hollow Shard', photo: 'assets/items/hollow_shard.png' },
                    { name: 'Pedra Divina', photo: 'assets/items/pedra_divina.png' },
                    { name: '20k Kan', photo: 'assets/items/kan.png' }
                ]},
                { id: 'anel_tempestade', name: 'Anel da Tempestade', result: 'Anel da Tempestade', resultPhoto: 'assets/items/anel_tempestade.png', ingredients: [
                    { name: 'Drake Scale', photo: 'assets/items/drake_scale.png' },
                    { name: 'Rune: FireBoost', photo: 'assets/items/rune_fireboost.png' },
                    { name: 'Emblema Quincy', photo: 'assets/items/emblema_quincy.png' }
                ]},
                { id: 'escudo_abissal', name: 'Escudo Abissal', result: 'Escudo Abissal', resultPhoto: 'assets/items/escudo_abissal.png', ingredients: [
                    { name: 'Horror Eye', photo: 'assets/items/horror_eye.png' },
                    { name: 'Rune: GuardBreak', photo: 'assets/items/rune_guardbreak.png' },
                    { name: '80k Kan', photo: 'assets/items/kan.png' }
                ]},
                { id: 'coroa_luz', name: 'Coroa da Luz', result: 'Coroa da Luz', resultPhoto: 'assets/items/coroa_luz.png', ingredients: [
                    { name: 'Fragmento Celestial', photo: 'assets/items/fragmento_celestial.png' },
                    { name: 'Cálice de Reishi', photo: 'assets/items/calice_reishi.png' },
                    { name: '100k Kan', photo: 'assets/items/kan.png' }
                ]},
                { id: 'selo_primordial_x', name: 'Selo Primordial X', result: 'Selo Primordial X', resultPhoto: 'assets/items/selo_primordial_x.png', ingredients: [
                    { name: 'Selo Primordial', photo: 'assets/items/selo_primordial.png' },
                    { name: 'Cristal Vazio', photo: 'assets/items/cristal_vazio.png' },
                    { name: 'Rune: Lifesteal', photo: 'assets/items/rune_lifesteal.png' }
                ]}
            ]
        };

    const defaultZanpakutouData = {
                shinigami: [
                    { name: 'Senbonzakura', icon: '', abilities: [
                        { name: 'Senbonzakura Kageyoshi', icon: 'assets/skills/shinigami/senbonzakura-kageyoshi.png', desc: 'Invoca milhares de pétalas. +50% velocidade, imunidade a críticos.' },
                        { name: 'Bakudō #61 Rikujōkōrou', icon: 'assets/skills/shinigami/rikujokorou.png', desc: 'Aprisionamento mágico. Imobiliza inimigos por 3s.' }
                    ]},
                    { name: 'Zangetsu', icon: '', abilities: [
                        { name: 'Getsuga Tenshou', icon: 'assets/skills/shinigami/getsuga-tenshou.png', desc: 'Poder destrutivo. Dano massivo em raio, 45% crit.' },
                        { name: 'Tensa Zangetsu', icon: 'assets/skills/shinigami/tensa-zangetsu.png', desc: 'Forma extrema. +60% ataque, velocidade x2.' }
                    ]},
                    { name: 'Kyoka Suigetsu', icon: '', abilities: [
                        { name: 'Ilusão Suprema', icon: 'assets/skills/shinigami/ilusao-suprema.png', desc: 'Confunde inimigos. Reduz dano em 40%.' },
                        { name: 'Espelho da Ilusão', icon: 'assets/skills/shinigami/espelho-ilusao.png', desc: 'Cria réplicas. Esquiva ataques.' }
                    ]}
                ],
                hollow: [
                    { name: 'Adjuchas', icon: '', abilities: [
                        { name: 'Cero Metralleta', icon: 'assets/skills/hollow/cero-metralleta.png', desc: 'Rajadas rápidas de energia. Múltiplos projéteis.' },
                        { name: 'Hierro', icon: 'assets/skills/hollow/hierro.png', desc: 'Pele blindada. +35% defesa, reduz crítico.' }
                    ]},
                    { name: 'Gillian', icon: '', abilities: [
                        { name: 'Gran Rey Cero', icon: 'assets/skills/hollow/gran-rey-cero.png', desc: 'Explosão suprema. Grande dano, recarga lenta.' },
                        { name: 'Sonído Absoluto', icon: 'assets/skills/hollow/sonido-absoluto.png', desc: 'Velocidade Hollow. +40% movimento, esquiva.' }
                    ]},
                    { name: 'Espada Privaron Espada', icon: '', abilities: [
                        { name: 'Resurrección', icon: 'assets/skills/hollow/resurreccion.png', desc: 'Despertar total. +60% poder, nova forma.' },
                        { name: 'Desgarrón Supremo', icon: 'assets/skills/hollow/desgarron-supremo.png', desc: 'Ataque destrutivo puro. Dano altíssimo.' }
                    ]}
                ],
                quincy: [
                    { name: 'Marksman', icon: '', abilities: [
                        { name: 'Heilig Pfeil Volley', icon: 'assets/skills/quincy/heilig-pfeil-volley.png', desc: 'Flechas múltiplas precisas. Perfuração.' },
                        { name: 'Blut Vene', icon: 'assets/skills/quincy/blut-vene.png', desc: 'Defesa espiritual. +45% redução dano.' }
                    ]}
                ],
                fullbringer: [
                    { name: 'Fullbring Básico', icon: '', abilities: [
                        { name: 'Fullbring Armor', icon: 'assets/skills/fullbringer/fullbring-armor.png', desc: 'Materializa poder. +40% defesa, reflete.' },
                        { name: 'Conduit Charge', icon: 'assets/skills/fullbringer/conduit-charge.png', desc: 'Acumula poder. Ataque potencializado.' }
                    ]},
                    { name: 'Perfect Fullbring', icon: '', abilities: [
                        { name: 'Forma Perfeita', icon: 'assets/skills/fullbringer/forma-perfeita.png', desc: 'Controle total. +100% ataque/defesa, regen.' },
                        { name: 'Soul Pulse', icon: 'assets/skills/fullbringer/soul-pulse.png', desc: 'Onda espiritual. Empurra e danifica.' }
                    ]}
                ],
                vaizard: [
                    { name: 'Hollow Mask', icon: '', abilities: [
                        { name: 'Ativação da Máscara', icon: 'assets/skills/vaizard/ativacao-mascara.png', desc: 'Hollow + Shinigami. +35% crit, +30% vel.' },
                        { name: 'Cero Sinergia', icon: 'assets/skills/vaizard/cero-sinergia.png', desc: 'Híbrido potente. Dano composto.' }
                    ]}
                ]
            };

function deepClone(obj) {
    return JSON.parse(JSON.stringify(obj));
}

window.DEFAULT_DB_DATA = deepClone(defaultDbData);
window.DEFAULT_ZANPAKUTOU_DATA = deepClone(defaultZanpakutouData);

window.dbData = window.DEFAULT_DB_DATA;
window.zanpakutouData = window.DEFAULT_ZANPAKUTOU_DATA;
