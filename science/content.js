// Intent: all the words for the "My science, your way" explainer, in one place so they are easy to edit.
// Each text field is an object keyed by audience level: kid, beginner, curious, biologist, specialist.
// If a level is missing, the page falls back to the nearest level (see FALLBACK in index.html).
// Facts are taken from the published abstracts; keep edits faithful to the papers.

window.LEVELS = [
  { id: 'kid',        label: 'Kids',                sub: 'Ages 7 to 12' },
  { id: 'beginner',   label: 'New to science',      sub: 'No background needed' },
  { id: 'curious',    label: 'Science fan',         sub: 'I enjoy science news' },
  { id: 'biologist',  label: 'Biologist',           sub: 'Cells and genes are my thing' },
  { id: 'specialist', label: 'Evo-devo specialist', sub: 'Give me the details' }
];

window.CONTENT = {

  // ---------- Intro blurb next to the photo ----------
  hello: {
    kid: "Hi, I'm Helen!",
    beginner: "Hello, I'm Helen.",
    curious: "Hello, I'm Helen Horkan.",
    biologist: "Dr Helen R. Horkan",
    specialist: "Dr Helen R. Horkan"
  },
  intro: {
    kid: "I'm a scientist who studies tiny sea animals that are cousins of jellyfish. Some of them can regrow their whole body, and they don't seem to get old! A starfish can regrow a lost arm, but my animals can do even more: they can rebuild everything. Inside them are special <b>master cells</b> that can turn into any kind of cell. I want to find out how they do it.",
    beginner: "I'm a biologist. I study small sea creatures related to jellyfish and corals. Some of them can rebuild their entire body after injury, and they don't seem to age. Inside them are <b>stem cells</b>: 'master' cells that can turn into any type of cell in the body. Humans only have cells like this for the first couple of weeks of life as an embryo. I try to understand how these animals keep them, how they use them to heal, and what that tells us about how all animals, including us, work.",
    curious: "I'm an evolutionary cell and genome biologist. I study cnidarians (corals, jellyfish, sea anemones and their relatives), the closest living relatives of the animal group that includes us. Some can regenerate their whole body, keep fully flexible <b>pluripotent stem cells</b> as adults and show no obvious signs of ageing. I combine lab experiments with genome sequencing and data science to find out how they do it, and what that reveals about animal biology as a whole.",
    biologist: "I'm an evolutionary cell and genome biologist working on cnidarians, the sister group to bilaterian animals. I study adult pluripotent stem cells, whole-body regeneration, cell type diversity and genome stability, combining wet-lab work (transgenics, transplantation, cell ablation) with single-cell and spatial genomics and genome assembly. I'm currently a Research Specialist at the Stowers Institute, and I'm starting a Wellcome-funded independent programme at the University of Exeter.",
    specialist: "I work on cnidarians as a window into the evolution of animal cell types and stem cell systems. My work centres on Hydractinia i-cells (adult pluripotent, germline-competent stem cells), somatic reprogramming during whole-body regeneration, single-cell atlases and chromosome-level genomes for cell type evolution, and genome stability in a non-senescent animal. In the Gibson Lab at Stowers, I'm building spatio-temporal atlases of stem cell differentiation in Nematostella. My Wellcome Early-Career Award at Exeter will develop interspecies chimeras between Hydractinia and Podocoryna carnea to ask how cells cross species barriers."
  },

  // ---------- Tree of life figure ----------
  treeTitle: {
    kid: "Where my animals live on the tree of life",
    beginner: "Where my animals sit on the tree of life",
    curious: "Why cnidarians? Their place on the animal tree",
    biologist: "Phylogenetic position",
    specialist: "Phylogenetic position"
  },
  treeText: {
    kid: "All animals are part of one giant family tree. My animals are on the thick, glowing pink branch, labelled Cnidarians. They split off from our side of the family a very, very long time ago, before there were any dinosaurs, fish or even worms. That means they can tell us about the very first animals!",
    beginner: "All animals are related. Cnidarians (the highlighted branch) branched off from the group that includes insects, worms and humans more than 600 million years ago. Because they are our distant cousins, comparing them with us shows which features are ancient and shared by all animals, and which evolved later.",
    curious: "Cnidarians are the sister group to bilaterians, the huge group of animals with a left and right side, from flies to humans. Comparing the two tells us what the common ancestor of most animals probably had, including its stem cells, cell types and genes.",
    biologist: "Cnidaria is the sister group to Bilateria. Comparisons across this split help reconstruct the ancestral cell type repertoire and stem cell systems of the cnidarian–bilaterian ancestor.",
    specialist: "Cnidaria–Bilateria comparisons constrain the ancestral state for cell types, stem cell programmes and gene regulatory toolkits. Within Cnidaria, Hydractinia (Hydrozoa, Medusozoa) and Nematostella (Anthozoa) span the deepest internal split."
  },

  // ---------- Meet the animals ----------
  animals: [
    {
      name: 'Hydractinia symbiolongicarpus',
      common: 'a colonial hydroid',
      text: {
        kid: "Hydractinia lives on shells carried around by hermit crabs. It grows as a team of tiny connected bodies, like a little underwater village. Some bodies catch food and some make babies.",
        beginner: "A small marine animal that grows as a colony on shells used by hermit crabs. The colony is made of many connected bodies called polyps, each with a job such as feeding or reproducing. It keeps stem cells that can make any cell type throughout its life.",
        biologist: "A colonial hydrozoan that grows on hermit crab-inhabited shells. Colonies of feeding and sexual polyps are connected by stolons. Its i-cells are adult pluripotent, germline-competent stem cells, and colonies show allorecognition (self/non-self discrimination)."
      }
    },
    {
      name: 'Nematostella vectensis',
      common: 'the starlet sea anemone',
      text: {
        kid: "Nematostella is a little sea anemone, smaller than your finger. It lives in salty marshes and has a ring of tentacles around its mouth. If you cut it in half, it can grow back!",
        beginner: "A small sea anemone, a few centimetres long, that lives in coastal salt marshes. It is easy to keep in the lab and can regenerate lost body parts, which has made it one of the most widely studied relatives of jellyfish.",
        biologist: "An anthozoan and one of the most widely used cnidarian research organisms, with transgenic tools, a sequenced genome and strong regenerative capacity. I'm using it to map the lineage logic of its stem cells."
      }
    }
  ],

  // ---------- Stem cell animation caption ----------
  stemLabel: { kid: 'master cell', beginner: 'stem cell', curious: 'i-cell (stem cell)', biologist: 'i-cell', specialist: 'i-cell' },
  stemTypes: {
    kid: ['nerve cell', 'stinging cell', 'gland cell', 'skin cell', 'egg & sperm'],
    biologist: ['neuron', 'cnidocyte', 'gland cell', 'epithelial cell', 'germ cell']
  },
  stemCap: {
    kid: "Tap the master cell in the middle to watch it make a new cell.",
    beginner: "Schematic: one stem cell making nerve, stinging, gland and skin cells, plus eggs and sperm. Click it to make it divide.",
    curious: "Schematic: some daughters stay i-cells near the centre (self-renewal), while others become specialised cells.",
    biologist: "Schematic: i-cell self-renewal. Somatic fates pass through committed progenitors (coloured rings); germ cells are induced from i-cells without that stage.",
    specialist: "Schematic: i-cell self-renewal. Somatic lineages pass through committed progenitors (rings); germ cells are induced from i-cells (Tfap2). Not to scale."
  },
  stemText: {
    kid: "Watch the master cell in the middle. It keeps making copies of itself, and the copies grow up into all the different kinds of cell the animal needs.",
    beginner: "A stem cell can copy itself and also turn into specialised cells: nerve cells, stinging cells, gland cells, skin cells, and even eggs and sperm. My animals keep stem cells like this their whole lives.",
    curious: "Hydractinia i-cells self-renew and give rise to every cell lineage, including the germline. This is the property that lets the animal regenerate and grow continuously.",
    biologist: "Schematic of i-cell self-renewal and differentiation into somatic lineages and the germline.",
    specialist: "Schematic only: i-cell self-renewal and multilineage differentiation, including germline competence."
  },

  // ---------- Current work ----------
  current: {
    kid: "Right now I'm at a science institute in Kansas City, USA, studying the starlet sea anemone. I'm making a kind of map that shows how its master cells grow up into all its other cells, and when and where it happens. I use glowing cells, special microscopes and computers to do it.",
    beginner: "At the Stowers Institute in Kansas City, I'm studying the starlet sea anemone. I'm building a map of its stem cells that shows, over time and across its body, how they turn into every other type of cell. To do it I use glowing marker genes, carefully removing specific cells, moving cells between animals, and new technologies that read which genes are switched on in each cell while keeping track of where that cell sits in the body.",
    curious: "In the Gibson Lab at Stowers, I'm building a spatio-temporal atlas of stem cell differentiation in Nematostella: a map of how stem cells become every other cell type, in both space and time. I combine spatial multiomics (reading gene activity while keeping each cell's location), transgenic reporter animals, targeted removal of specific cells and cell transplantation. The aim is to make Nematostella a go-to animal for studying stem cells and regeneration.",
    biologist: "In the Gibson Lab (Stowers), I'm building a spatio-temporal atlas of stem cell differentiation in Nematostella using spatial multiomics, transgenesis, conditional cell ablation and cell transplantation, to establish Nematostella as a research organism for stem cell biology and regeneration.",
    specialist: "Gibson Lab (Stowers): resolving lineage logic in Nematostella with a spatio-temporal atlas of stem cell differentiation. Approaches include spatial multiomics, transgenic lineage reporters, conditional cell ablation and transplantation, alongside complete chromosome-level Nematostella genome assemblies."
  },

  // ---------- Future work ----------
  futureTitle: {
    kid: "What's next: mixing two kinds of animal",
    beginner: "What's next: when cells cross between species",
    curious: "Next: interspecies chimeras",
    biologist: "Next: interspecies chimeras (Wellcome)",
    specialist: "Next: Hydractinia × Podocoryna chimeras (Wellcome)"
  },
  future: {
    kid: "Soon I'm starting my own research at the University of Exeter in England. Hydractinia has a close cousin called Podocoryna. When their colonies touch, they can join together, and then cells from one can move into the other! I want to find out how a cell can live inside a different kind of animal.",
    beginner: "With a Wellcome Early-Career Award, I'm starting my own research programme at the University of Exeter. Colonies of two closely related species, Hydractinia and Podocoryna, can fuse, and cells can then move from one animal into the other. I'll use this to study how cells cross the barrier between species, and how a body decides which cells belong to it.",
    curious: "My Wellcome-funded programme at Exeter will build a low-cost living model of interspecies chimerism. When Hydractinia and Podocoryna colonies fuse, cells can move between them. Using live imaging, cell sorting and single-cell sequencing, I'll follow which cells cross, which survive and why. This tells us how bodies tell 'self' from 'not self'.",
    biologist: "Wellcome Early-Career Award (University of Exeter): an in vivo model of interspecies chimerism between Hydractinia and Podocoryna carnea, using colony fusion, live imaging, flow cytometry and single-cell sequencing to identify how cells cross the species barrier.",
    specialist: "Wellcome Early-Career Award, Exeter: interspecies chimeras between Hydractinia and Podocoryna carnea as a model for interspecies cell exchange. Approaches are colony fusion, live imaging, flow cytometry and scRNA-seq to define which donor lineages engraft, persist and integrate across the species barrier, building on hydractiniid allorecognition."
  },
  chimeraLabels: { a: 'Hydractinia', b: 'Podocoryna' },

  // ---------- Atlas viewer caption ----------
  atlasText: {
    kid: "Every dot is one real cell from Hydractinia. Cells that are alike sit close together, so each coloured cloud is a different kind of cell. Drag it to spin it around!",
    beginner: "This is real data from our cell atlas. Each dot is one cell, and cells that use similar genes are placed close together, so each coloured cluster is a cell type. The bridges between clusters are stem cells caught in the act of becoming something else. Drag to rotate it.",
    curious: "A 7,000-cell sample of our 195,300-cell Hydractinia atlas. Position reflects gene activity (a UMAP), and depth shows how far along its development each cell is (pseudotime). Clusters are cell types, and the bridges trace stem cells as they differentiate.",
    biologist: "Hydractinia cell atlas (Salamanca-Díaz, Horkan et al. 2025). A 7,000-cell subsample shown as UMAP x/y, with diffusion pseudotime as depth, coloured by broad cell type.",
    specialist: "Hydractinia SPLiT-seq atlas (Salamanca-Díaz, Horkan et al. 2025): UMAP x/y with diffusion pseudotime as z, a 7k stratified subsample of 195,300 cells. Bridges trace i-cell differentiation trajectories."
  },

  // ---------- Papers, grouped by theme ----------
  themes: [
    { id: 'stem',  title: { kid: 'Master cells and regrowing', beginner: 'Stem cells and regrowing a body', curious: 'Stem cells and whole-body regeneration', biologist: 'Stem cells and regeneration', specialist: 'Stem cells and regeneration' } },
    { id: 'maps',  title: { kid: 'Maps of cells and instruction books', beginner: 'Maps of cells and genomes', curious: 'Cell atlases and genomes', biologist: 'Single-cell atlases and genomes', specialist: 'Single-cell atlases and genomes' } },
    { id: 'sex',   title: { kid: 'Making eggs and sperm', beginner: 'Making the next generation', curious: 'Germ cells and reproduction', biologist: 'Germline and sexual reproduction', specialist: 'Germline and sexual reproduction' } },
    { id: 'death', title: { kid: 'Keeping cells safe, and saying goodbye', beginner: 'DNA damage and cell death', curious: 'Genome stability and the evolution of cell death', biologist: 'Genome stability and the evolution of apoptosis', specialist: 'Genome stability and the evolution of apoptosis' } }
  ],

  papers: [
    {
      theme: 'stem',
      title: 'Pluripotent, germ cell competent adult stem cells underlie cnidarian regenerative ability and clonal growth',
      cite: 'Varley, Horkan et al. · Current Biology · 2023', doi: '10.1016/j.cub.2023.03.039', role: 'Co-author',
      h: { kid: 'One tiny cell can build a whole animal', beginner: 'A single stem cell can rebuild an entire animal', curious: 'Adult stem cells that never lose their full potential' },
      f: {
        kid: "We took just ONE master cell from a glowing animal and put it into another animal. That one cell made copies of itself and grew into every kind of cell. Over time, its family took over and built the whole body.",
        beginner: "We moved one single stem cell from a fluorescent (glowing) Hydractinia into a normal one, then watched it under the microscope. That one cell kept copying itself and made every type of cell in the body, including eggs and sperm. Eventually its descendants replaced the host's own cells.",
        curious: "In most animals, cells give up the ability to become any cell type early in the embryo. We showed that adult Hydractinia stem cells, called i-cells, are pluripotent. A single transplanted i-cell renewed itself, made every body tissue, and even eggs and sperm, and gradually took over its host.",
        biologist: "Transplanting single fluorescent i-cells into wild-type hosts and following them in vivo showed that one i-cell self-renews, contributes to all somatic lineages and to gametes, and progressively displaces the host's cells.",
        specialist: "Clonal analysis from single engrafted i-cells (transgenic donor into allogeneic wild-type recipient) showed self-renewal, contribution to all somatic lineages and germline competence, with eventual replacement of recipient cells. A sexually competent individual can derive from one adult i-cell."
      },
      m: {
        kid: "People only have master cells like this for a short time before they are born. These animals keep them forever. That might be why they can regrow and don't seem to get old.",
        beginner: "This proved that these adult animals carry 'master' stem cells that can make anything. Humans only have such cells for the first couple of weeks as an embryo. It helps explain how these animals regrow so well and keep growing like plants.",
        curious: "It's direct proof that an adult animal can keep fully pluripotent stem cells for life. That makes a natural model for studying how pluripotency is maintained, and whether losing it is connected to ageing.",
        biologist: "Establishes Hydractinia i-cells as bona fide adult pluripotent stem cells. That makes them a rare in vivo system for studying how pluripotency persists after embryogenesis, and how it underpins plant-like clonal growth.",
        specialist: "Shows that pluripotency in animals is not necessarily restricted to the window before gastrulation. It positions i-cells as a model for the evolution of adult pluripotency and its link to clonal growth and negligible senescence."
      }
    },
    {
      theme: 'stem',
      title: 'Senescence-induced cellular reprogramming drives cnidarian whole-body regeneration',
      cite: 'Salinas-Saavedra, …, Horkan et al. · Cell Reports · 2023', doi: '10.1016/j.celrep.2023.112687', role: 'Co-author',
      h: { kid: 'Old, tired cells help the body regrow', beginner: "'Retired' cells help switch on regrowth", curious: 'Senescent cells turn their neighbours into stem cells' },
      f: {
        kid: "When the animal is hurt, some cells get old and tired. But they send out messages that tell the cells next to them to turn back into master cells, and those master cells rebuild the body!",
        beginner: "After injury, some cells enter a state called senescence: they stop dividing, a bit like retiring. We found that these cells release signals that turn nearby ordinary cells back into stem cells, which then regrow the whole body. Blocking senescence stopped regrowth. Adding a short burst of it made more stem cells and faster healing.",
        curious: "Senescent cells, which have permanently stopped dividing, release signals that destabilise specialised cells around them and reprogram them into stem cells. Those stem cells then drive whole-body regeneration in Hydractinia. Blocking senescence blocked regeneration, and a brief extra dose produced more stem cells and faster regrowth.",
        biologist: "Senescence signalling destabilised the differentiated state of neighbouring somatic cells and reprogrammed them into stem cells that drove whole-body regeneration. Inhibiting senescence pharmacologically or genetically blocked reprogramming. Transient ectopic senescence produced supernumerary stem cells and faster regeneration.",
        specialist: "Senescent cells induce reprogramming of somatic cells into stem cells capable of whole-body regeneration. Both loss of function (pharmacological or genetic inhibition) and gain of function (transient ectopic senescence) support a causal role."
      },
      m: {
        kid: "We usually think old cells are only bad. This shows they can help healing too.",
        beginner: "In people, senescent cells build up with age and are linked to disease. Finding that they can also switch on regrowth could help explain why we heal so much less well than these animals.",
        curious: "Senescence is usually studied as a cause of ageing. This shows a helpful side: possibly an ancient way for animals to make cells flexible again. Understanding it could one day point to ways to boost regeneration.",
        biologist: "Recasts senescence as a driver of cellular plasticity, not only a hallmark of ageing, with implications for enhancing regeneration.",
        specialist: "Proposes senescence signalling as an ancient mechanism of cellular plasticity. It offers an explanation for the evolutionary trade-off between cell fate stability and regenerative ability."
      }
    },
    {
      theme: 'stem',
      title: 'An unexpected mode of whole-body regeneration from reaggregated cell suspension in Hydractinia (Cnidaria, Hydrozoa)',
      cite: 'Curantz, Krasovec, Horkan et al. · bioRxiv · 2025', doi: '10.1101/2025.01.06.631080', role: 'Co-author', status: 'Preprint · under review after revision',
      h: { kid: 'Mix up the cells and they build a new animal', beginner: 'Rebuilding an animal from a ball of loose cells', curious: 'Whole-body regeneration from scrambled cells' },
      f: {
        kid: "We gently separated an animal into single cells, like taking apart a building-block model, and let them clump into a ball. The ball rebuilt itself into a brand new animal! The master cells did almost all the building.",
        beginner: "We separated Hydractinia into individual cells and let them clump together. The clump rebuilt a complete animal in a series of predictable steps. Stem cells moved into place, guided by a chemical signal, then multiplied and became every new tissue. The new animal was built almost entirely from stem cells, not from recycled old cells.",
        curious: "Separated Hydractinia cells re-clump and regenerate a whole animal in consistent stages. First an outer skin layer forms, then i-cells migrate, multiply and specialise. Their migration is controlled by a signalling molecule called sphingosine-1-phosphate. Single-cell sequencing showed the new animal comes almost entirely from i-cell descendants.",
        biologist: "Aggregate regeneration proceeds through stereotyped stages: epidermis formation, then i-cell migration (controlled by sphingosine-1-phosphate signalling), proliferation and differentiation. Single-cell transcriptomics show the regenerate derives almost exclusively from i-cell progeny rather than recycled somatic cells.",
        specialist: "Stereotyped aggregate regeneration: epidermis formation, then S1P-dependent i-cell migration, proliferation and differentiation. scRNA-seq lineage evidence shows the regenerate is almost exclusively i-cell derived, unlike the somatic recycling seen in other hydrozoans."
      },
      m: {
        kid: "It's a bit like the animal being born all over again, which helps us understand how animals grow from an egg.",
        beginner: "This kind of regrowth never happens in nature, so it was a puzzle why the animal can do it at all. Our answer: it's a side effect of the way the animal normally builds itself from stem cells, much like an embryo developing.",
        curious: "It solves a long-standing puzzle, regeneration from cell clumps that never happens in nature, by explaining it as a by-product of stem-cell-driven development. It also gives a controlled way to study how a body organises itself from scratch.",
        biologist: "Links aggregate regeneration to embryogenesis and provides a tractable system for studying self-organisation and stem-cell-driven body building.",
        specialist: "Proposes that aggregate regeneration is a side effect of i-cell-mediated development rather than an adaptation in its own right. It distinguishes the Hydractinia mode from somatic recycling in other hydrozoans."
      }
    },
    {
      theme: 'maps', atlas: true,
      title: 'The Hydractinia cell atlas reveals cellular and molecular principles of cnidarian coloniality',
      cite: 'Salamanca-Díaz, Horkan et al. · Nature Communications · 2025', doi: '10.1038/s41467-025-57168-z', role: 'Co-first and corresponding author',
      h: { kid: 'A map of every kind of cell', beginner: 'A complete map of the cells in a colonial animal', curious: 'The cell atlas of a colonial animal' },
      f: {
        kid: "We looked at about 200,000 cells, one by one, and sorted them into types, like sorting a giant bag of sweets by colour and shape. We even found two kinds of cell that nobody knew about!",
        beginner: "Hydractinia lives as a colony: many connected bodies, each with a job, linked by tubes. We read which genes were switched on in about 200,000 individual cells and sorted them into cell types. Different body parts turned out to use mostly the same cell types, mixed in different amounts. We also found two new cell types: one linked to building the colony's tough outer covering, and one that helps tell 'self' from 'not self'.",
        curious: "Using single-cell RNA sequencing, we profiled about 200,000 cells from feeding polyps, sexual polyps and the stolons that connect them. Colony parts differ mainly in their mix of shared cell types, with only a few part-specific types. We discovered a stolon-specific cell type linked to biomineralisation and chitin production, and a new cell type involved in self/non-self recognition.",
        biologist: "SPLiT-seq profiling of about 200,000 cells across stolons and two polyp types identified major cell types and cell type-specific transcription factors and gene sets. Colony parts are distinguished mainly by unique combinations of shared cell types. We identified a novel stolon-specific cell type linked to biomineralisation and chitin synthesis, and a cell type mediating self/non-self recognition.",
        specialist: "Whole-colony SPLiT-seq atlas (about 200,000 cells; stolons, feeding and sexual polyps). Colony parts are defined mainly by unique combinations of shared cell types, with few part-specific types. It identifies a stolon-specific biomineralisation and chitin-synthesis cell type and an allorecognition cell type, plus cell type-specific TF repertoires."
      },
      m: {
        kid: "Hydractinia's colony is like a tiny underwater village. Our map shows how it shares out jobs between its connected bodies, and it's free for every scientist to use.",
        beginner: "It shows how evolution can build very different body parts by remixing the same ingredients. It also gives scientists everywhere a free reference map of every cell in this animal.",
        curious: "It suggests colonial body plans evolved mostly by recombining existing cell types, with occasional new inventions. The atlas is openly available to anyone studying this animal.",
        biologist: "A whole-animal reference atlas for Hydractinia, openly browsable, supporting studies of stem cells, regeneration and allorecognition.",
        specialist: "Supports a model in which coloniality evolves through cell type combination plus occasional cell type innovation, rather than through distinct part-specific cell type repertoires."
      },
      extra: { kid: "I helped bring a cheap new way of reading single cells to Ireland so we could do this.", beginner: "I helped bring a low-cost single-cell method (SPLiT-seq) to Ireland to make this possible.", curious: "I helped bring the low-cost SPLiT-seq method to Ireland, making single-cell genomics affordable for a non-traditional research animal." }
    },
    {
      theme: 'maps',
      title: 'Chromosome-level genome assembly of Hydractinia symbiolongicarpus',
      cite: 'Kon-Nanjo, Kon, Horkan et al. · G3 · 2023', doi: '10.1093/g3journal/jkad107', role: 'Co-author',
      h: { kid: "Putting the animal's instruction book in order", beginner: 'The first chromosome-level genome for Hydractinia', curious: 'A chromosome-level genome for a stem cell model' },
      f: {
        kid: "Every living thing has an instruction book called a genome. We helped put Hydractinia's book together in the right order: 15 chapters, called chromosomes, and about 26,000 genes.",
        beginner: "A genome is an organism's full set of DNA instructions. We helped assemble Hydractinia's genome into its 15 chromosomes, the long strands the DNA is packaged in, and found about 26,000 genes. More than half the genome turned out to be repeated sequences.",
        curious: "Using long-read DNA sequencing and Hi-C, a method that shows which pieces of DNA sit near each other, we produced the first chromosome-level Hydractinia genome. It has 483 million DNA letters on 15 chromosomes and about 25,800 protein-coding genes. 61% of it is repeats, from at least two past bursts of expansion.",
        biologist: "A PacBio HiFi and Hi-C assembly (HSymV2.0): 483 Mb on 15 chromosomes (99.8% of the assembly) and 25,825 predicted protein-coding genes (93.1% complete for metazoan BUSCO). 61% is repeats, with evidence of two expansion periods. It shows high macrosynteny with Hydra vulgaris.",
        specialist: "HSymV2.0: PacBio HiFi and Hi-C, 483 Mb, 15 chromosome-scale scaffolds (99.8%), 25,825 gene models (93.1% metazoan BUSCO). 61% is repeats, with two expansion episodes. Macrosynteny with Hydra vulgaris is strongly conserved."
      },
      m: {
        kid: "Now scientists everywhere can look up any instruction they need.",
        beginner: "A high-quality genome is like a reference book that every study of the animal relies on, from finding genes to understanding its stem cells.",
        curious: "It's the foundation for working out which genes control i-cells. Its chromosome layout closely matches that of its relative Hydra, which helps trace how genomes evolve.",
        biologist: "A community reference that enables genome-wide studies of i-cell gene regulation.",
        specialist: "Enables analysis of the regulatory architecture of i-cell function and evolution, and comparative macrosynteny across hydrozoans."
      }
    },
    {
      theme: 'maps',
      title: 'Complete, chromosome-level genome assemblies of Nematostella vectensis',
      cite: 'Horkan et al. · in preparation', doi: null, link: 'https://github.com/HorkanHR/Horkan_etal26_NvecGenomes', linkText: 'code on GitHub', role: 'First author', status: 'Manuscript in preparation',
      h: { kid: 'A brand-new instruction book for the starlet sea anemone', beginner: 'Complete genomes for a key sea anemone', curious: 'Complete genomes for Nematostella' },
      f: {
        kid: "I'm putting together the most complete instruction books yet for the starlet sea anemone, with every chapter in the right order.",
        beginner: "I'm leading new, complete genome assemblies for Nematostella, the starlet sea anemone, with its DNA arranged into whole chromosomes. This work is being written up now.",
        curious: "I'm leading complete, chromosome-level genome assemblies for Nematostella vectensis. The manuscript is in preparation, and the code is already public.",
        biologist: "Complete, chromosome-level genome assemblies of Nematostella vectensis. The manuscript is in preparation, and the code is public.",
        specialist: "Complete, chromosome-level Nematostella vectensis assemblies. The manuscript is in preparation, and the assembly code is public."
      },
      m: {
        kid: "Scientists all over the world study this sea anemone, so a better instruction book helps everyone.",
        beginner: "Nematostella is one of the most widely studied relatives of jellyfish. Better genomes make every experiment on it more precise, including my own work on its stem cells.",
        curious: "Better reference genomes make every genetic experiment on Nematostella more accurate, including mapping how its stem cells work.",
        biologist: "Improved reference genomes for one of the most widely used cnidarian research organisms, supporting comparative genomics and gene regulation studies.",
        specialist: "Improved references for comparative and regulatory genomics in Anthozoa, and the foundation for my Nematostella lineage atlas."
      }
    },
    {
      theme: 'sex',
      title: 'A positive feedback loop between germ cells and gonads induces and maintains sexual reproduction in a cnidarian',
      cite: 'Curantz, Doody, Horkan et al. · Science Advances · 2025', doi: '10.1126/sciadv.adq8220', role: 'Co-author',
      h: { kid: 'How animals get ready to make eggs and sperm', beginner: 'Egg- and sperm-making cells help build their own nursery', curious: 'A feedback loop that switches on reproduction' },
      f: {
        kid: "We found that the cells that will become eggs and sperm send a message telling the body to build a special home for them. That home then helps make even more of them.",
        beginner: "Animals make eggs and sperm from 'germ cells' inside organs called gonads. We found that in Hydractinia, early germ cells send out a signal called Gonadless that tells the body to build a gonad. The new gonad then signals back to stem cells, making more germ cells. This loop keeps the animal fertile.",
        curious: "Grafting experiments and glowing reporter animals showed that one part of the gonad, the germinal zone, acts as an organiser that creates new germ cells and gonads. Germ cells make Gonadless, a TGF-β family signal that triggers gonad formation. Without it, animals had no gonads and their germ cells stopped dividing. The new gonad, in turn, activates the gene Tfap2 in resident stem cells, producing more germ cells.",
        biologist: "Grafting and transgenic reporters show that the gonad's germinal zone acts as a sexual organiser, inducing and maintaining de novo germ cells and somatic gonads. Germ cells express the TGF-β family member Gonadless (Gls), which induces gonad morphogenesis. Gls loss gives gonadless animals with non-proliferative germ cells. The germinal zone induces secondary germ cells by activating Tfap2 in resident i-cells.",
        specialist: "Identifies a germ cell → soma → germ cell positive feedback loop. Primary germ cells secrete Gls (TGF-β family) to drive gonad development, and the germinal zone then induces secondary germ cells via Tfap2 activation in resident pluripotent i-cells."
      },
      m: {
        kid: "It helps us understand how animals, maybe even people, become able to have babies.",
        beginner: "It shows that germ cells help build the organ that houses them, which may be true of many animals, and adds to our understanding of fertility.",
        curious: "It reveals a two-way conversation between germ cells and the body that keeps an animal fertile, and this may be shared widely across animals.",
        biologist: "Germ cell signalling contributes to patterning somatic gonadal tissue, which may be a general animal feature.",
        specialist: "Suggests that germ cell-derived signals patterning the somatic gonad may be a general metazoan feature."
      }
    },
    {
      theme: 'death',
      title: 'Cell type-specific genome stability in the non-ageing animal Hydractinia symbiolongicarpus',
      cite: 'Horkan · PhD thesis, University of Galway · 2024', doi: null, link: 'https://researchrepository.universityofgalway.ie/entities/publication/3aefa8f2-5c2d-499a-b116-684b90079d8f', linkText: 'read the thesis', role: 'PhD thesis',
      h: { kid: 'How master cells survive radiation', beginner: 'How a non-ageing animal protects its DNA', curious: 'Genome stability in an animal that does not age' },
      f: {
        kid: "Radiation can break the DNA inside cells. For my PhD I studied how different cells in Hydractinia deal with that damage, and how the master cells survive it.",
        beginner: "DNA gets damaged all the time, by sunlight, chemicals and radiation. For my PhD I studied how different cell types in Hydractinia respond to DNA damage, including how its stem cells survive radiation. I used lab experiments and single-cell sequencing.",
        curious: "For my PhD I combined lab experiments and single-cell genomics to work out how each cell type in Hydractinia responds to DNA damage, including how its i-cells survive ionising radiation.",
        biologist: "Characterised the DNA damage response cell type by cell type in Hydractinia, combining wet-lab and single-cell approaches, including how i-cells survive ionising radiation.",
        specialist: "A cell type-resolved analysis of the DNA damage response in Hydractinia, combining irradiation experiments with single-cell transcriptomics, with a focus on i-cell survival after ionising radiation."
      },
      m: {
        kid: "Keeping DNA safe is one reason animals can stay healthy for a long time.",
        beginner: "Damaged DNA is a major cause of ageing and cancer. Learning how an animal that doesn't seem to age protects its stem cells could reveal new ways of keeping cells healthy.",
        curious: "DNA damage drives ageing and cancer. Seeing how a non-ageing animal protects its stem cells points to strategies evolution has already found.",
        biologist: "Provides a cell type-resolved view of genome maintenance in a non-ageing animal.",
        specialist: "Provides a cell type-resolved view of genome maintenance in a non-senescent animal, relevant to how long-lived pluripotent stem cells preserve genome integrity."
      }
    },
    {
      theme: 'death',
      title: 'The constructive function of apoptosis: more than a dead-end job',
      cite: 'Krasovec, Horkan et al. · Frontiers in Cell and Developmental Biology · 2022', doi: '10.3389/fcell.2022.1033645', role: 'Co-author · review', badge: 'Independent collaboration',
      h: { kid: 'When cells disappear on purpose', beginner: 'Cell death that builds, not just destroys', curious: 'The creative side of cell death' },
      f: {
        kid: "Sometimes cells disappear on purpose, a bit like a sculptor chipping away stone. We wrote about how this helps build and repair bodies.",
        beginner: "Apoptosis is a tidy, built-in way for cells to die. In this review we brought together evidence that it does far more than get rid of unwanted cells. It helps shape the body as it grows, and it can send signals that help tissues heal and regrow.",
        curious: "A review of the 'constructive' roles of apoptosis (programmed cell death) beyond simply removing cells. These include shaping tissues during development and sending signals that can promote cell division and regeneration.",
        biologist: "A review of the constructive functions of apoptosis beyond cell elimination: roles in morphogenesis, signalling to surviving cells, and regeneration across animals.",
        specialist: "Reviews constructive roles of apoptosis, including morphogenesis, signalling to neighbouring cells and contributions to regeneration, in an evolutionary context."
      },
      m: {
        kid: "Disappearing cells aren't just rubbish. They help shape our fingers and help bodies heal.",
        beginner: "It changes how we think about cell death: as an active, creative part of building and repairing a body.",
        curious: "It reframes cell death as part of how bodies are built and repaired, not just an ending.",
        biologist: "Synthesises the evidence for apoptosis as an active contributor to development and regeneration.",
        specialist: "Frames apoptosis as a constructive developmental mechanism, setting up the comparative questions about its evolution addressed in the 2024 papers."
      }
    },
    {
      theme: 'death',
      title: 'Intrinsic apoptosis is evolutionarily divergent among metazoans',
      cite: 'Krasovec, Horkan et al. · Evolution Letters · 2024', doi: '10.1093/evlett/qrad057', role: 'Co-author', badge: 'Independent collaboration',
      h: { kid: 'Animals have different ways for cells to switch off', beginner: "Not all animals use the same cell 'self-destruct' system", curious: "The 'textbook' cell death pathway isn't universal" },
      f: {
        kid: "Cells have a self-destruct button. Scientists thought all animals used the same button, but we found that different animals have built different ones.",
        beginner: "Cells have a built-in self-destruct programme called apoptosis, controlled by proteins called caspases. It was assumed that one main version was shared by all animals. By comparing genes across many animals, we found that a key protein in it, caspase-9, only exists in one branch of the animal tree: the one that includes us and starfish. Other animals evolved different versions.",
        curious: "Intrinsic apoptosis, the self-destruct pathway linked to mitochondria, was thought to be ancient and the same across animals. Our evolutionary analyses showed that its key starter protein, caspase-9, exists only in deuterostomes (the group including vertebrates and starfish), while caspase-2 is older and shared across bilaterians. Its partner proteins, Bcl-2 and Apaf-1, also vary between groups.",
        biologist: "Phylogenetic analyses show that caspase-9, central to intrinsic apoptosis, is deuterostome-specific, while caspase-2 is ancestral to bilaterians. Analyses of Bcl-2 and Apaf-1 confirm heterogeneity in how apoptotic pathways are organised.",
        specialist: "Caspase-9 is deuterostome-specific and caspase-2 is ancestral to Bilateria. Bcl-2 and Apaf-1 show heterogeneous functional organisation. This supports the emergence of distinct intrinsic apoptotic pathways during metazoan evolution."
      },
      m: {
        kid: "It shows that evolution can find more than one way to solve the same problem.",
        beginner: "Much of what we know comes from studying just a few lab animals, like worms, flies and mice. This shows why we need to look more widely, because the rules can differ.",
        curious: "It overturns the idea of one conserved apoptosis pathway. Different animal lineages built their own versions.",
        biologist: "Challenges the assumption of a conserved, ancestral intrinsic apoptotic pathway across animals.",
        specialist: "Cautions against extrapolating apoptotic mechanisms from nematode, fly and mammal models to Metazoa as a whole."
      }
    },
    {
      theme: 'death',
      title: 'Evolution of apoptotic signaling pathways within lophotrochozoans',
      cite: 'Horkan et al. · Genome Biology and Evolution · 2024', doi: '10.1093/gbe/evae204', role: 'First and corresponding author', badge: 'Independent collaboration',
      h: { kid: 'Snails, worms and their self-destruct buttons', beginner: 'Cell death in snails, worms and their relatives', curious: 'How cell death evolved in snails, worms and their kin' },
      f: {
        kid: "We looked at snails, worms and their relatives. Some of them have invented lots of new self-destruct buttons, and some flatworms have lost parts of theirs.",
        beginner: "Lophotrochozoans are a huge, little-studied branch of animals that includes snails, octopuses, earthworms and flatworms. We traced the history of their cell self-destruct genes. Molluscs, segmented worms and lamp shells evolved many new versions, flatworms lost key parts of one pathway, and a new kind of caspase appeared that is unique to this group.",
        curious: "We traced the evolution of the proteins that start cell death (initiator caspases), their activators and the BCL-2 family across lophotrochozoans, the big animal group that includes molluscs and annelid worms. We found that initiator caspases diversified in molluscs, annelids and brachiopods, flatworms lost key parts of the extrinsic pathway, and a new group-specific caspase type emerged.",
        biologist: "Phylogenetics and protein interaction predictions for initiator caspases, caspase activators and the BCL-2 family across Lophotrochozoa. Initiator caspases diversified in molluscs, annelids and brachiopods, key extrinsic apoptosis components were lost in platyhelminths, and a clade-specific caspase with an ankyrin pro-domain emerged.",
        specialist: "Initiator caspases diversified in Mollusca, Annelida and Brachiopoda, extrinsic pathway components were lost in Platyhelminthes, and a clade-specific ankyrin pro-domain caspase emerged. This shows a lineage-specific history of apoptotic machinery in Lophotrochozoa."
      },
      m: {
        kid: "It fills in a missing piece of the animal family puzzle.",
        beginner: "It fills a big gap in our map of how animals evolved ways to control cell death, and supports the idea that different animal groups built their own systems.",
        curious: "It fills a major gap, since lophotrochozoans had barely been studied for this. It adds strong evidence that animal groups evolved distinct cell death systems.",
        biologist: "Extends apoptosis evolution into a major, understudied clade, the sister group of the ecdysozoans (flies, nematodes), further demonstrating that distinct apoptotic pathways arose during animal evolution.",
        specialist: "Fills the lophotrochozoan gap in comparative apoptosis research and strengthens the case for lineage-specific apoptotic signalling across Metazoa."
      }
    }
  ],

  // ---------- Closing: contribution to human knowledge ----------
  bigTitle: {
    kid: 'Why does this matter?',
    beginner: 'What this adds to human knowledge',
    curious: 'What this adds to human knowledge',
    biologist: 'Contribution to the field',
    specialist: 'Contribution to the field'
  },
  big: {
    kid: [
      "We found out that some animals keep master cells their whole lives, and that just one of those cells can build a whole animal.",
      "We learned that old, tired cells can actually help a body regrow.",
      "We made free maps and instruction books that scientists all over the world can use.",
      "We showed that animals have invented lots of different ways for cells to switch off.",
      "Lots of important medicines and tools started with scientists studying strange animals. The glowing protein that scientists use everywhere came from a jellyfish!"
    ],
    beginner: [
      "<b>Adult animals can keep 'master' stem cells for life.</b> We proved it directly, which changes what we think is possible for adult bodies.",
      "<b>Aged, 'retired' cells can trigger healing.</b> This reveals a surprising, possibly very ancient, way bodies regrow.",
      "<b>Free maps and genomes.</b> Our cell atlas and genomes are open resources that other scientists build on.",
      "<b>Life's rules differ between animals.</b> Even basic processes like cell death evolved in different ways, so studying only a few lab animals can mislead us.",
      "<b>Curiosity pays off in unexpected ways.</b> The glowing protein now used in labs worldwide came from a jellyfish, a relative of my animals. Basic discoveries often lead to things nobody could have predicted."
    ],
    curious: [
      "<b>Adult pluripotency exists in animals.</b> A single adult i-cell can regenerate a whole, fertile individual.",
      "<b>Senescence can drive regeneration.</b> Cells associated with ageing can reprogram their neighbours into stem cells.",
      "<b>Body plans evolve by remixing cell types.</b> Our atlas shows colony parts are built mainly from combinations of shared cell types.",
      "<b>Cell death evolved more than once.</b> The 'textbook' apoptosis pathway is not universal, and different lineages built their own.",
      "<b>Open resources.</b> The atlas, genomes, data and code are freely available, so others can build on them."
    ],
    biologist: [
      "Direct in vivo evidence for adult pluripotent, germline-competent stem cells in an animal.",
      "Senescence as a source of cellular plasticity during regeneration.",
      "Whole-animal single-cell atlas and chromosome-level genomes for key cnidarian research organisms, all openly available.",
      "A germ cell–gonad positive feedback loop sustaining reproduction.",
      "Evidence that apoptotic pathways evolved in lineage-specific ways across animals."
    ],
    specialist: [
      "Adult pluripotency and germline competence in i-cells, which bears on the evolution of pluripotency beyond embryogenesis.",
      "Senescence-induced somatic reprogramming as a candidate ancestral plasticity mechanism.",
      "Cell type combination, plus occasional innovation, as a route to modular (colonial) body plans.",
      "Lineage-specific assembly of apoptotic machinery, which challenges conservation assumptions drawn from model bilaterians.",
      "Open atlases, genomes and code for Hydractinia and Nematostella, and next, an interspecies chimera system for studying cell exchange across species barriers."
    ]
  }
};
