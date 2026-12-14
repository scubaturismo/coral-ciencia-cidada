// Configurações do Coral Cidadã.
// Este é o único arquivo que precisa ser editado no dia a dia.

window.CORAL_CONFIG = {
  // Cole aqui a URL do App da Web do Google Apps Script (termina em /exec).
  // Enquanto estiver vazia, os registros ficam guardados no aparelho e não são enviados.
  SCRIPT_URL: "https://script.google.com/macros/s/AKfycbxyygv87zAdaDVPRxbJF6oDJrhv2VElXBKHZefNjgM8E9mWsTNx7hzKo06jojirr-ZyTw/exec",

  // Locais de monitoramento.
  LOCAIS: [
    "Recife da Pedra Grande (Parcel das Paredes)",
    "Recife de Areia (Alcobaça)"
  ],

  // Espécies do banner (registradas no Parcel das Paredes pelo levantamento RAP de Abrolhos, 2000,
  // mais espécies comuns confirmadas pela equipe). Para cada uma:
  //   grupo: título da seção no app
  //   nome: nome popular
  //   cientifico: nome científico
  //   foto: (opcional) arquivo dentro da pasta especies/, por exemplo "especies/coral-cerebro.jpg"
  //   credito: autor e licença da foto (obrigatório quando a foto não é da Scuba)
  // Créditos completos das fotos em CREDITOS.md.
  ESPECIES: [
    { grupo: "Corais", nome: "Coral-cérebro-bahia", cientifico: "Mussismilia braziliensis", foto: "especies/mussismilia-braziliensis.jpg", credito: "Foto: Scuba Turismo" },
    { grupo: "Corais", nome: "Coral-cérebro-brasil", cientifico: "Mussismilia hispida", foto: "especies/mussismilia-hispida.jpg", credito: "Foto: João D'Andretta (CC BY)" },
    { grupo: "Corais", nome: "Coral-vela", cientifico: "Mussismilia harttii", foto: "especies/mussismilia-harttii.jpg", credito: "Foto: João D'Andretta (CC BY)" },
    { grupo: "Corais", nome: "Coral-casca-de-jaca", cientifico: "Montastraea cavernosa", foto: "especies/montastraea-cavernosa.jpg", credito: "Foto: João D'Andretta (CC BY)" },
    { grupo: "Corais", nome: "Coral-estrela", cientifico: "Siderastrea stellata", foto: "especies/siderastrea-stellata.jpg", credito: "Foto: Diogo Luiz (CC BY)" },
    { grupo: "Corais", nome: "Coral-barriguinha", cientifico: "Favia gravida", foto: "especies/favia-gravida.jpg", credito: "Foto: Nicola Crockford (CC BY)" },
    { grupo: "Corais", nome: "Coral-de-fogo", cientifico: "Millepora alcicornis", foto: "especies/millepora-alcicornis.jpg", credito: "Foto: Scuba Turismo" },
    { grupo: "Gorgônias, anêmonas e zoantídeos", nome: "Gorgônia-orelha-de-elefante", cientifico: "Phyllogorgia dilatata", foto: "especies/phyllogorgia-dilatata.jpg", credito: "Foto: João D'Andretta (CC BY)" },
    { grupo: "Gorgônias, anêmonas e zoantídeos", nome: "Anêmona-gigante", cientifico: "Condylactis gigantea", foto: "especies/condylactis-gigantea.jpg", credito: "Foto: João D'Andretta (CC BY)" },
    { grupo: "Gorgônias, anêmonas e zoantídeos", nome: "Baba-de-boi (zoantídeo)", cientifico: "Palythoa caribaeorum", foto: "especies/palythoa-caribaeorum.jpg", credito: "Foto: João D'Andretta (CC BY)" },
    { grupo: "Peixes", nome: "Peixe-borboleta", cientifico: "Chaetodon striatus", foto: "especies/chaetodon-striatus.jpg", credito: "Foto: domínio público (CC0)" },
    { grupo: "Peixes", nome: "Sargentinho", cientifico: "Abudefduf saxatilis", foto: "especies/abudefduf-saxatilis.jpg", credito: "Foto: Giovanni Ribeiro Salvatori (CC BY)" },
    { grupo: "Peixes", nome: "Donzelinha", cientifico: "Stegastes fuscus", foto: "especies/stegastes-fuscus.jpg", credito: "Foto: Donald Davesne (CC BY)" },
    { grupo: "Peixes", nome: "Barbeiro", cientifico: "Acanthurus chirurgus", foto: "especies/acanthurus-chirurgus.jpg", credito: "Foto: João D'Andretta (CC BY)" },
    { grupo: "Peixes", nome: "Barbeiro", cientifico: "Acanthurus bahianus", foto: "especies/acanthurus-bahianus.jpg", credito: "Foto: Donald Davesne (CC BY)" },
    { grupo: "Peixes", nome: "Cirurgião-azul", cientifico: "Acanthurus coeruleus", foto: "especies/acanthurus-coeruleus.jpg", credito: "Foto: João D'Andretta (CC BY)" },
    { grupo: "Peixes", nome: "Budião-azul", cientifico: "Scarus trispinosus", foto: "especies/scarus-trispinosus.jpg", credito: "Foto: bewambay (CC BY)" },
    { grupo: "Peixes", nome: "Budião-banana / budião-palhaço", cientifico: "Scarus zelindae", foto: "especies/scarus-zelindae.jpg", credito: "Foto: bewambay (CC BY)" },
    { grupo: "Peixes", nome: "Budião-ferrugem", cientifico: "Sparisoma axillare", foto: "especies/sparisoma-axillare.jpg", credito: "Foto: Nicola Crockford (CC BY)" },
    { grupo: "Peixes", nome: "Budião-batata", cientifico: "Sparisoma frondosum", foto: "especies/sparisoma-frondosum.jpg", credito: "Foto: Fabrício Mil Homens Riella (CC BY)" },
    { grupo: "Peixes", nome: "Peixe-anjo-rainha", cientifico: "Holacanthus ciliaris", foto: "especies/holacanthus-ciliaris.jpg", credito: "Foto: Bernard Picton (CC BY)" },
    { grupo: "Peixes", nome: "Paru-cinza", cientifico: "Pomacanthus arcuatus", foto: "especies/pomacanthus-arcuatus.jpg", credito: "Foto: agujaceratops (CC BY)" },
    { grupo: "Peixes", nome: "Paru-preto / frade", cientifico: "Pomacanthus paru", foto: "especies/pomacanthus-paru.jpg", credito: "Foto: Donald Davesne (CC BY)" },
    { grupo: "Peixes", nome: "Grama (loreto)", cientifico: "Gramma brasiliensis", foto: "especies/gramma-brasiliensis.jpg", credito: "Foto: bewambay (CC BY)" },
    { grupo: "Peixes", nome: "Neon (gobião-limpador)", cientifico: "Elacatinus figaro", foto: "especies/elacatinus-figaro.jpg", credito: "Foto: Donald Davesne (CC BY)" },
    { grupo: "Peixes", nome: "Biquara", cientifico: "Haemulon plumierii", foto: "especies/haemulon-plumierii.jpg", credito: "Foto: João D'Andretta (CC BY)" },
    { grupo: "Peixes", nome: "Xira", cientifico: "Haemulon aurolineatum", foto: "especies/haemulon-aurolineatum.jpg", credito: "Foto: Donald Davesne (CC BY)" },
    { grupo: "Peixes", nome: "Salema", cientifico: "Anisotremus virginicus", foto: "especies/anisotremus-virginicus.jpg", credito: "Foto: domínio público (CC0)" },
    { grupo: "Peixes", nome: "Jaguareçá (mariquita)", cientifico: "Holocentrus adscensionis", foto: "especies/holocentrus-adscensionis.jpg", credito: "Foto: João D'Andretta (CC BY)" },
    { grupo: "Peixes", nome: "Dentão", cientifico: "Lutjanus jocu", foto: "especies/lutjanus-jocu.jpg", credito: "Foto: R Vasconcellos (CC BY)" },
    { grupo: "Peixes", nome: "Guaiúba", cientifico: "Ocyurus chrysurus", foto: "especies/ocyurus-chrysurus.jpg", credito: "Foto: João D'Andretta (CC BY)" },
    { grupo: "Peixes", nome: "Garoupa", cientifico: "Epinephelus morio", foto: "especies/epinephelus-morio.jpg", credito: "Foto: Pauline Walsh Jacobson (CC BY)" },
    { grupo: "Peixes", nome: "Badejo-quadrado", cientifico: "Mycteroperca bonaci", foto: "especies/mycteroperca-bonaci.jpg", credito: "Foto: João D'Andretta (CC BY)" },
    { grupo: "Peixes", nome: "Peixe-porco (cangulo-rei)", cientifico: "Balistes vetula", foto: "especies/balistes-vetula.jpg", credito: "Foto: bewambay (CC BY)" },
    { grupo: "Peixes", nome: "Saramunete", cientifico: "Pseudupeneus maculatus", foto: "especies/pseudupeneus-maculatus.jpg", credito: "Foto: Diogo Luiz (CC BY)" },
    { grupo: "Peixes", nome: "Baiacu-pintado", cientifico: "Canthigaster figueiredoi", foto: "especies/canthigaster-figueiredoi.jpg", credito: "Foto: Bernard Picton (CC BY)" },
    { grupo: "Peixes", nome: "Moréia-verde", cientifico: "Gymnothorax funebris", foto: "especies/gymnothorax-funebris.jpg", credito: "Foto: agujaceratops (CC BY)" },
    { grupo: "Peixes", nome: "Moréia-pintada", cientifico: "Gymnothorax moringa", foto: "especies/gymnothorax-moringa.jpg", credito: "Foto: Donald Davesne (CC BY)" },
    { grupo: "Outros invertebrados", nome: "Ouriço-preto", cientifico: "Echinometra lucunter", foto: "especies/echinometra-lucunter.jpg", credito: "Foto: João D'Andretta (CC BY)" },
    { grupo: "Tartarugas", nome: "Tartaruga-verde", cientifico: "Chelonia mydas", foto: "especies/chelonia-mydas.jpg", credito: "Foto: Donald Davesne (CC BY)" },
    { grupo: "Tartarugas", nome: "Tartaruga-de-pente", cientifico: "Eretmochelys imbricata", foto: "especies/eretmochelys-imbricata.jpg", credito: "Foto: João D'Andretta (CC BY)" },
    { grupo: "Tartarugas", nome: "Tartaruga-cabeçuda", cientifico: "Caretta caretta", foto: "especies/caretta-caretta.jpg", credito: "Foto: Michael Bommerer (CC BY)" },
    { grupo: "Tartarugas", nome: "Tartaruga-oliva", cientifico: "Lepidochelys olivacea", foto: "especies/lepidochelys-olivacea.jpg", credito: "Foto: Ignacio Moreira Loera (CC BY-SA)" },
    { grupo: "Baleias", nome: "Baleia-jubarte", cientifico: "Megaptera novaeangliae", foto: "especies/megaptera-novaeangliae.jpg", credito: "Foto: domínio público (CC0)" },
    { grupo: "Espécie invasora", nome: "Peixe-leão", cientifico: "Pterois volitans", foto: "especies/pterois-volitans.jpg", credito: "Foto: domínio público (CC0)" }
  ]
};
