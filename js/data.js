/* All site content lives here. Edit this file to add papers, people or projects.
   - `side`: "brain" (AI for the brain), "models" (the brain for AI), or both.
   - `methods` / `themes`: which clickable part of each diagram the paper appears under.
   - `featured`: papers shown with a figure and a longer description.
   - `figure.schematic`: name of a drawing in js/figures.js.
   - `figure.image`: optional path to the real figure (e.g. "assets/figures/units.png").
     When the file exists it replaces the schematic. See assets/figures/README.md. */

window.SITE = {
  methods: [
    { id: "neurons", label: "Single neurons",
      blurb: "Microwires at the tip of clinical depth electrodes record the spiking of individual neurons in patients with epilepsy. This is the finest resolution available in the human brain, and the closest match to the units of a neural network." },
    { id: "ieeg", label: "Intracranial EEG",
      blurb: "Depth electrodes and cortical grids record local field potentials with millimetre and millisecond precision, directly from the language network." },
    { id: "meg", label: "MEG",
      blurb: "Magnetoencephalography follows whole-brain dynamics word by word in healthy volunteers, without surgery." },
    { id: "fmri", label: "fMRI",
      blurb: "Functional MRI maps where in the brain a model's representations are found, across the whole cortex, during natural listening and reading." },
    { id: "behaviour", label: "Behaviour",
      blurb: "Error patterns and reaction times in adults, and learning stages in children, test the predictions that models make about people." }
  ],

  themes: [
    { id: "mechanisms", label: "Units and circuits",
      blurb: "We open language models the way a physiologist opens a circuit: find the units that carry a grammatical feature, ablate them, and trace how they interact." },
    { id: "geometry", label: "Geometry of representations",
      blurb: "Syntax and meaning are written into the geometry of activations. We build probes and encoding methods that read out that code, layer by layer." },
    { id: "limits", label: "Where models and humans part",
      blurb: "Recursion is a hallmark of human language. Nested constructions show where today's architectures stop behaving like people." },
    { id: "architectures", label: "Brain-inspired architectures",
      blurb: "We build models with the constraints that brains have: limited working memory, separate codes for structure and content, distinct processing routes." },
    { id: "learning", label: "Learning trajectories",
      blurb: "Children learn language from little data, in a characteristic order. We compare how and when linguistic knowledge appears in models and in children." }
  ],

  papers: [
    /* ---------- Featured: brain ---------- */
    { id: "single-neurons", year: 2026, featured: true, side: ["brain"], methods: ["neurons", "ieeg"],
      title: "Modality-specific and amodal language processing by single neurons",
      authors: "Y. Lakretz, N. Friedmann, J.-R. King, E. Mankin, A. Rangel, A. Tankus, S. Dehaene, I. Fried",
      venue: "eLife (reviewed preprint)", url: "https://doi.org/10.7554/eLife.110689.1",
      finding: "Twenty-one patients read and listened to the same 152 sentences while more than a thousand single neurons were recorded. Neurons in the fusiform gyrus answer written words only, and some are tuned to letter shapes or to a letter at a given position in the word. Neurons in auditory cortex answer spoken words only, some tuned to single phonemes. Further along, in the middle temporal and inferior frontal gyri, neurons respond to both.",
      figure: { schematic: "neurons",
        caption: "Each row is one region, each column one way of presenting the sentence. Ticks stand for spikes. Sensory regions fire for one modality; middle temporal and inferior frontal neurons fire for both." } },

    { id: "hier-seq", year: 2026, featured: true, side: ["brain", "models"], methods: ["meg"], themes: ["limits"],
      title: "Disentangling hierarchical and sequential computations during sentence processing",
      authors: "C.-N. Zacharopoulos, S. Dehaene, Y. Lakretz",
      venue: "Cortex 199", url: "https://doi.org/10.1016/j.cortex.2026.02.004",
      finding: "Does the brain follow the tree structure of a sentence, or also simpler word-to-word transitions? In a linguistic version of the local-global paradigm, participants heard sentences with long-range subject-verb agreement while we recorded MEG, and we separately manipulated violations of hierarchical and of sequential expectations. The brain responded to hierarchical violations but was largely unaffected by sequential ones. An LSTM language model run on the same sentences showed both kinds of effect.",
      figure: { schematic: "hierseq",
        caption: "The verb agrees with the main subject across the tree (solid arc), but it also follows the nearer noun in the word sequence (dashed arc). Brain responses tracked only the first relation; the LSTM tracked both." } },

    { id: "stg-phonemes", year: 2021, featured: true, side: ["brain"], methods: ["neurons"],
      title: "Single-cell activity in human STG during perception of phonemes is organized according to manner of articulation",
      authors: "Y. Lakretz, O. Ossmy, N. Friedmann, R. Mukamel, I. Fried",
      venue: "NeuroImage 226", url: "https://doi.org/10.1016/j.neuroimage.2020.117499",
      finding: "Single neurons in the superior temporal gyrus were recorded while patients listened to speech sounds. Their responses group phonemes by how the sound is produced (stops, fricatives, nasals, vowels) more than by where in the mouth it is produced.",
      figure: { schematic: "phonemes",
        caption: "Phonemes arranged by manner of articulation. A typical neuron responds to one group, shaded, and stays silent for the others." } },

    { id: "ramping", year: 2023, featured: true, side: ["brain", "models"], methods: ["meg", "ieeg"], themes: ["geometry"],
      title: "Dimensionality and ramping: signatures of sentence integration in the dynamics of brains and deep language models",
      authors: "T. Desbordes, Y. Lakretz, V. Chanoine, M. Oquab, J.-M. Badier, A. Trébuchon, R. Carron, C.-G. Bénar, S. Dehaene, J.-R. King",
      venue: "Journal of Neuroscience", url: "https://doi.org/10.1523/JNEUROSCI.1163-22.2023",
      finding: "A sentence is more than the sum of its words. With MEG and intracranial recordings, we compared real sentences to jabberwocky and word lists. Each meaningful word adds dimensions to the neural representation, and activity ramps up until the sentence closes. Deep language models show the same two signatures.",
      figure: { schematic: "ramp",
        caption: "Dimensionality of the neural code as words arrive. It climbs for a meaningful sentence and stays low when the words cannot be combined." } },

    { id: "born-equal", year: 2022, featured: true, side: ["brain"], methods: ["fmri"],
      title: "Neural language models are not born equal to fit brain data, but training helps",
      authors: "A. Pasquiou, Y. Lakretz, J. Hale, B. Thirion, C. Pallier",
      venue: "ICML 2022", url: "https://arxiv.org/abs/2207.03380",
      finding: "Which properties of a language model make it a good predictor of fMRI responses to natural speech? Architectures differ in how well they fit the brain even before training, and training on text improves the fit for all of them.",
      figure: { schematic: "brainscore",
        caption: "The encoding approach: activations of a language model are mapped linearly onto fMRI responses to the same story, and the fit is scored voxel by voxel, for untrained and trained versions of each model." } },

    /* ---------- Featured: both ---------- */
    { id: "nested", year: 2021, featured: true, side: ["models", "brain"], methods: ["behaviour"], themes: ["mechanisms", "limits"],
      title: "Mechanisms for handling nested dependencies in neural-network language models and humans",
      authors: "Y. Lakretz, D. Hupkes, A. Vergallito, M. Marelli, M. Baroni, S. Dehaene",
      venue: "Cognition 213", url: "https://doi.org/10.1016/j.cognition.2021.104699",
      finding: "The agreement circuit of a recurrent language model can hold one long-range dependency at a time. That predicts a specific weakness: when one dependency is nested inside another, the inner one should fail. We tested people on the same sentences and found the predicted pattern. One difference remains: people stay above chance where the model falls below it.",
      figure: { schematic: "nested",
        caption: "Two subject-verb dependencies, one nested in the other. The outer one is carried by the model's long-range units. The inner one, dashed, is where both the model and human readers make most of their agreement errors." } },

    /* ---------- Featured: models ---------- */
    { id: "units", year: 2019, featured: true, side: ["models"], themes: ["mechanisms"],
      title: "The emergence of number and syntax units in LSTM language models",
      authors: "Y. Lakretz, G. Kruszewski, T. Desbordes, D. Hupkes, S. Dehaene, M. Baroni",
      venue: "NAACL 2019", url: "https://aclanthology.org/N19-1002/",
      finding: "How does a network trained only to predict the next word get subject-verb agreement right across many intervening words? Two units out of 1,300 carry the number of the subject, one for singular and one for plural, and they are gated by other units that track syntactic structure. Remove them and long-range agreement collapses.",
      figure: { schematic: "units",
        caption: "Activity of the plural unit across a sentence. It switches on at the plural subject, holds its value through the intervening phrase, and is read out at the verb." } },

    { id: "polar", year: 2024, featured: true, side: ["models"], themes: ["geometry"],
      title: "A polar coordinate system represents syntax in large language models",
      authors: "P. Diego-Simón, S. d'Ascoli, E. Chemla, Y. Lakretz, J.-R. King",
      venue: "NeurIPS 2024", url: "https://arxiv.org/abs/2412.05571",
      finding: "Earlier probes showed that syntactically related words sit close together in a subspace of a model's activations. Distance says that a relation exists, not which one. The Polar Probe reads both: distance between two word vectors gives the existence of a dependency, and the direction between them gives its type.",
      figure: { schematic: "polar",
        caption: "Word vectors after the probe's linear projection. The length of the arrow from a word to its head tells whether they are linked; its angle tells the kind of link (subject, object, determiner)." } },

    { id: "mapformer", year: 2025, featured: true, side: ["models"], themes: ["architectures"],
      title: "MapFormer: self-supervised learning of cognitive maps with input-dependent positional embeddings",
      authors: "V. Rambaud, S. Mascarenhas, Y. Lakretz",
      venue: "arXiv 2511.19279", url: "https://arxiv.org/abs/2511.19279",
      finding: "Humans and animals generalise far outside their experience because they hold cognitive maps, internal models that separate the structure of a situation from its content. MapFormers are Transformers whose positional code is updated by the input itself, which lets them path-integrate and learn such maps without supervision. They generalise to much longer sequences than standard architectures.",
      figure: { schematic: "map",
        caption: "Each action in the input rotates the model's position code, so the position after a path is the sum of its steps. What is seen at a place is stored separately from where the place is." } },

    { id: "meta", year: 2025, featured: true, side: ["models"], themes: ["mechanisms", "learning"],
      title: "Meta-learning neural mechanisms rather than Bayesian priors",
      authors: "M. E. Goodale, S. Mascarenhas, Y. Lakretz",
      venue: "ACL 2025", url: "https://doi.org/10.18653/v1/2025.acl-long.860",
      finding: "Meta-learning is proposed as a way to give networks human-like learning biases. What does it give them? On formal languages, meta-trained models do not acquire a preference for simplicity. They acquire mechanisms, such as counters, that then serve as building blocks for new tasks. One well-chosen language can help as much as five thousand.",
      figure: { schematic: "meta",
        caption: "A counter learned during meta-training: it steps up on each a and down on each b. The same mechanism is then reused when the model meets a new language." } },

    { id: "repetition", year: 2025, featured: true, side: ["models"], themes: ["architectures"],
      title: "A neural model for word repetition",
      authors: "D. Dager, R. Sobczyk, E. Chemla, Y. Lakretz",
      venue: "CCN 2025", url: "https://arxiv.org/abs/2506.13450",
      finding: "Hearing a word and saying it back involves a chain of processing stages that cognitive models describe and that brain damage disrupts selectively. We train networks on the task, test them for the effects known from human behaviour, and lesion them to produce 'patient' models whose speech errors can be compared with those seen in the clinic.",
      figure: { schematic: "repetition",
        caption: "The repetition route from heard word to spoken word. Removing units at one stage, marked with a cross, produces a characteristic kind of error." } },

    { id: "stages", year: 2023, featured: true, side: ["models", "brain"], methods: ["behaviour"], themes: ["learning"],
      title: "Language acquisition: do children and language models follow similar learning stages?",
      authors: "L. Evanson, Y. Lakretz, J.-R. King",
      venue: "Findings of ACL 2023", url: "https://doi.org/10.18653/v1/2023.findings-acl.773",
      finding: "Children acquire linguistic skills in a consistent order. We tracked dozens of linguistic probes throughout the training of a language model and compared the order with data from children aged 18 months to 6 years. The model also learns in a systematic order and shares part of it with children, but it learns its skills in parallel.",
      figure: { schematic: "stages",
        caption: "Three skills ordered from simple to complex. Children tend to master them one after another; the model starts improving on all of them at once, reaching each in the same order." } },

    { id: "transformers-recursion", year: 2022, featured: true, side: ["models"], themes: ["limits"],
      title: "Can Transformers process recursive nested constructions, like humans?",
      authors: "Y. Lakretz, T. Desbordes, D. Hupkes, S. Dehaene",
      venue: "COLING 2022", url: "https://aclanthology.org/2022.coling-1.285/",
      finding: "We gave Transformer language models the nested sentences used in our human experiments. They handle short-range embedded dependencies, but when the embedded dependency is itself long-range they perform below chance, which people do not.",
      figure: { schematic: "depth",
        caption: "The same agreement test at two levels of difficulty. With a short embedded dependency the models succeed; when it is stretched by an extra phrase, they pick the wrong verb form more often than not." } },

    /* ---------- Other papers ---------- */
    { id: "polar-semantic", year: 2026, side: ["models"], themes: ["geometry"],
      title: "Polar probe linearly decodes semantic structures from LLMs",
      authors: "P. Diego-Simón, P. Orhan, E. Chemla, Y. Lakretz, J.-R. King",
      venue: "arXiv 2605.14125", url: "https://arxiv.org/abs/2605.14125",
      note: "Extends the polar probe from syntactic to semantic structure." },
    { id: "emergence", year: 2026, side: ["models"], themes: ["learning", "geometry"],
      title: "Emergence of phonemic, syntactic, and semantic representations in artificial neural networks",
      authors: "P. Orhan, P. Diego-Simón, E. Chemla, Y. Lakretz, Y. Boubenec, J.-R. King",
      venue: "arXiv 2601.18617", url: "https://arxiv.org/abs/2601.18617",
      note: "When, during training, each level of linguistic representation appears." },
    { id: "dolph2vec", year: 2026, side: [],
      title: "Dolph2Vec: self-supervised representations of dolphin vocalizations",
      authors: "C. Semenzin, F. Mustun, R. Dessi, P. Orhan, A. Emanuelli, Y. Lakretz, G. de Polavieja, G. Sumbre",
      venue: "arXiv 2606.12503", url: "https://arxiv.org/abs/2606.12503" },
    { id: "probing-syntax", year: 2025, side: ["models"], themes: ["geometry"],
      title: "Probing syntax in large language models: successes and remaining challenges",
      authors: "P. Diego-Simón, E. Chemla, J.-R. King, Y. Lakretz",
      venue: "arXiv 2508.03211", url: "https://arxiv.org/abs/2508.03211",
      note: "What structural probes get right, and where they are still misled." },
    { id: "fmri-decoding", year: 2025, side: ["brain"], methods: ["fmri"], decoding: true,
      title: "Optimizing fMRI data acquisition for decoding natural speech with limited participants",
      authors: "L. Jalouzot, A. Thual, Y. Lakretz, C. Pallier, B. Thirion",
      venue: "arXiv 2505.21304", url: "https://arxiv.org/abs/2505.21304",
      note: "How to spend scanning time when the goal is to decode language from brain activity." },
    { id: "mlem", year: 2024, side: ["models"], themes: ["geometry"],
      title: "Metric-learning encoding models identify processing profiles of linguistic features in BERT's representations",
      authors: "L. Jalouzot, R. Sobczyk, B. Lhopitallier, J. Salle, N. Lan, E. Chemla, Y. Lakretz",
      venue: "arXiv 2402.11608", url: "https://arxiv.org/abs/2402.11608",
      note: "A method that tells which linguistic features shape a layer's representational geometry." },
    { id: "think-alike", year: 2024, side: ["models"], themes: ["geometry"],
      title: "What makes two language models think alike?",
      authors: "J. Salle, L. Jalouzot, N. Lan, E. Chemla, Y. Lakretz",
      venue: "arXiv 2406.12620", url: "https://arxiv.org/abs/2406.12620",
      note: "Comparing models by the linguistic features that organise their representations." },
    { id: "letters-vae", year: 2024, side: ["models"], themes: ["architectures"],
      title: "Disentanglement and compositionality of letter identity and letter position in variational auto-encoder vision models",
      authors: "B. Bianchi, A. Agrawal, S. Dehaene, E. Chemla, Y. Lakretz",
      venue: "arXiv 2412.10446", url: "https://arxiv.org/abs/2412.10446",
      note: "Do vision models separate which letter from where it is, as reading requires?" },
    { id: "cued-speech", year: 2024, side: [],
      title: "Automatic recognition of gesture identity and onset of cued-speech",
      authors: "A. Sarré, H. Salpeter, D. Bechar, L. Cohen, Y. Lakretz",
      venue: "ICASSP 2024", url: "https://doi.org/10.1109/ICASSP48485.2024.10446932" },
    { id: "info-restricted", year: 2023, side: ["brain"], methods: ["fmri"],
      title: "Information-restricted neural language models reveal different brain regions' sensitivity to semantics, syntax and context",
      authors: "A. Pasquiou, Y. Lakretz, B. Thirion, C. Pallier",
      venue: "arXiv 2302.14389", url: "https://arxiv.org/abs/2302.14389",
      note: "Models trained on only syntactic or only semantic information separate the two in fMRI maps." },
    { id: "masked-attention", year: 2023, side: ["brain"], methods: ["fmri"],
      title: "Probing brain context-sensitivity with masked-attention generation",
      authors: "A. Pasquiou, Y. Lakretz, B. Thirion, C. Pallier",
      venue: "arXiv 2305.13863", url: "https://arxiv.org/abs/2305.13863",
      note: "How much preceding context each brain region takes into account." },
    { id: "bigbench", year: 2023, side: ["models"], themes: ["limits"],
      title: "Beyond the imitation game: quantifying and extrapolating the capabilities of language models",
      authors: "A. Srivastava et al. (BIG-bench collaboration)",
      venue: "TMLR 2023", url: "https://arxiv.org/abs/2206.04615" },
    { id: "causal-transformers", year: 2021, side: ["models"], themes: ["limits"],
      title: "Causal Transformers perform below chance on recursive nested constructions, unlike humans",
      authors: "Y. Lakretz, T. Desbordes, D. Hupkes, S. Dehaene",
      venue: "arXiv 2110.07240", url: "https://arxiv.org/abs/2110.07240" },
    { id: "rnn-recursive", year: 2021, side: ["models"], themes: ["limits", "mechanisms"],
      title: "Can RNNs learn recursive nested subject-verb agreements?",
      authors: "Y. Lakretz, T. Desbordes, J.-R. King, B. Crabbé, M. Oquab, S. Dehaene",
      venue: "arXiv 2101.02258", url: "https://arxiv.org/abs/2101.02258" },
    { id: "capacity", year: 2020, side: ["models", "brain"], methods: ["behaviour"], themes: ["limits"],
      title: "What limits our capacity to process nested long-range dependencies in sentence comprehension?",
      authors: "Y. Lakretz, S. Dehaene, J.-R. King",
      venue: "Entropy 22(4)", url: "https://doi.org/10.3390/e22040446",
      note: "A proposal: capacity limits follow from sparse, feature-specific syntactic units." },
    { id: "phoneme-metric", year: 2018, side: ["models"], themes: ["architectures"],
      title: "Metric learning for phoneme perception",
      authors: "Y. Lakretz, G. Chechik, E.-G. Cohen, A. Treves, N. Friedmann",
      venue: "arXiv 1809.07824", url: "https://arxiv.org/abs/1809.07824" },
    { id: "erp", year: 2015, side: ["brain"], methods: [],
      title: "Distinguishing between different syntactic roles of identical words in normal reading: an ERP study",
      authors: "Y. Lakretz, K. Marjanovic, Y. Gu, A. Treves",
      venue: "EAPCogSci 2015", url: "https://ceur-ws.org/Vol-1419/paper0101.pdf" },
    { id: "dyslexia", year: 2015, side: ["models"], themes: ["architectures"],
      title: "Probabilistic graphical models of dyslexia",
      authors: "Y. Lakretz, G. Chechik, N. Friedmann, M. Rosen-Zvi",
      venue: "KDD 2015", url: "https://doi.org/10.1145/2783258.2788604" }
  ],

  /* Collaborating centres and researchers, shown on the Team page */
  collab: {
    centres: [
      { kind: "Neuroimaging", items: [
        { name: "NeuroSpin", where: "CEA Paris-Saclay" },
        { name: "Paris Brain Institute (ICM)", where: "Pitié-Salpêtrière Hospital, Paris" } ] },
      { kind: "Intracranial recordings", items: [
        { name: "Itzhak Fried's lab", where: "University of California, Los Angeles (UCLA)" },
        { name: "Nitin Tandon's lab", where: "UTHealth Houston" },
        { name: "Florian Mormann's lab", where: "University of Bonn" },
        { name: "Genela Morris and Ido Strauss", where: "Tel Aviv Sourasky Medical Center (Ichilov)" },
        { name: "Lariboisière Hospital", where: "AP-HP, Paris" },
        { name: "Rothschild Foundation Hospital", where: "Paris" } ] }
    ],
    researchers: [
      { name: "Emmanuel Chemla", where: "LSCP, ENS-PSL" },
      { name: "Philippe Schlenker", where: "Institut Jean-Nicod, ENS-PSL, and New York University" },
      { name: "Stanislas Dehaene", where: "NeuroSpin and Collège de France" },
      { name: "Naama Friedmann", where: "Tel Aviv University" },
      { name: "Jean-Rémi King", where: "Meta AI and ENS-PSL" },
      { name: "Salvador Mascarenhas", where: "Institut Jean-Nicod, ENS-PSL" },
      { name: "Christophe Pallier", where: "NeuroSpin" },
      { name: "Emmanuel Mandonnet", where: "Neurosurgery, Lariboisière Hospital, Paris" }
    ]
  },

  /* Add team members here: { name, role, topic, photo, url } */
  /* Open positions. `body` is trusted HTML written here. Set draft: true to hide one. */
  positions: [
    {
      id: "postdoc-cogplausai",
      kind: "Postdoc",
      title: "Postdoctoral position: cognitively plausible working memory in language models",
      summary: "Do language models with human-like working memory better explain how humans process language, in behavior and in the brain? A CRCNS US-French project with Tal Linzen's group at NYU (French side: ANR CogPlausAI).",
      facts: [["Start", "1 May 2027 (flexible)"], ["Duration", "18 months, possible 6-month extension"], ["Salary", "From about 3,000 € gross per month"], ["Deadline", "31 January 2027"]],
      pdf: "assets/positions/Postdoc_Lakretz-ENS_Linzen-NYU_Working-Memory-LMs_2027.pdf",
      apply: "mailto:yair.lakretz@gmail.com?subject=Postdoc%20CogPlausAI",
      body: `
        <p>We are recruiting a postdoctoral researcher for a US-French CRCNS project between the Linguae-NeuroAI team at ENS-PSL and Tal Linzen's group at NYU. The postdoc will help develop and study language models with human-like working memory and test them against human behavioral and neural data, working closely with PhD and master's students.</p>
        <h4>The project</h4>
        <p>Large language models process language remarkably well, but their working memory is vastly larger than ours: humans hold a handful of items, transformers retrieve thousands of words verbatim. This gap limits their value as models of the brain. The project develops language models with human-like working-memory constraints and tests them against human behavior and brain activity, in three directions:</p>
        <ul>
          <li><b>Models.</b> Build language models with human-like working-memory constraints that still scale to natural corpora.</li>
          <li><b>Behavior and acquisition.</b> Compare the models with human behavior and with children's language acquisition.</li>
          <li><b>Brain.</b> Test whether the models predict human brain activity better than standard LLMs, using fMRI, MEG and intracranial (sEEG) recordings.</li>
        </ul>
        <h4>Your role</h4>
        <ul>
          <li>Help develop language models with human-like working-memory constraints and train them on natural corpora.</li>
          <li>Benchmark these models against human behavior: agreement attraction, limits on nested dependencies, memory recall and reading times.</li>
          <li>Test whether a memory bottleneck makes learning more human-like, by comparing the models' learning trajectories and data efficiency with children's language acquisition.</li>
          <li>Identify, with mechanistic interpretability, the mechanisms the models develop, and test the hypothesis that limited memory forces structure-sensitive compression.</li>
          <li>Co-supervise PhD and master's students, and collaborate closely with Tal Linzen's group at NYU. The position is based in Paris, with a short research visit to NYU.</li>
        </ul>
        <h4>Your profile</h4>
        <p>Required: a PhD in machine learning, computational linguistics, computational neuroscience, cognitive science or a related field, obtained before the start date; hands-on experience with neural language models in PyTorch; strong Python and experience with GPU clusters; a publication record showing you can lead a project from design to paper; good English (French is not required).</p>
        <p>A plus: mechanistic interpretability; psycholinguistics or syntax, in particular sentence processing and working memory; human neural data (fMRI, MEG, intracranial) and model-brain alignment.</p>
        <h4>Environment</h4>
        <p>The models are tested against fMRI data collected with Christophe Pallier's team at NeuroSpin and intracranial recordings from Nitin Tandon's team at UTHealth Houston. The project brings together four PIs and several postdocs and PhD students across Paris and New York, with weekly video meetings, a shared codebase and a yearly in-person meeting. It funds computing, conference travel and the research visit to NYU.</p>
        <h4>How to apply</h4>
        <p>Send a single PDF to <a href="mailto:yair.lakretz@gmail.com?subject=Postdoc%20CogPlausAI">yair.lakretz@gmail.com</a> with the subject line "Postdoc CogPlausAI", containing a CV with a list of publications, a one-page cover letter, the names and contact details of two referees, and two representative papers or preprints (links are fine). Applications are reviewed as they arrive; shortlisted candidates will be invited to a video interview. Informal inquiries are welcome.</p>`
    },
    {
      id: "m2-decoding",
      kind: "Master's internship",
      title: "Decoding natural language from the human brain",
      summary: "Decode language and linguistic features from multi-resolution intracranial recordings, from single neurons to large neuronal populations, with deep learning.",
      facts: [["Level", "M2"], ["Duration", "6 months"]],
      apply: "mailto:yair.lakretz@gmail.com?subject=M2%20internship%3A%20Decoding%20natural%20language",
      figure: { image: "assets/positions/m2-decoding.jpg",
        alt: "Glass-brain maps of intracranial recording sites, coloured by how well each site separates speech from other sounds.",
        caption: "<b>Where Speech Can Be Read Out of the Brain.</b> Each dot is an intracranial recording site in one patient watching a movie, coloured by how well its high-gamma activity alone separates speech from other sounds (AUC; 0.5 is chance). Top: the start of speech against the start of another sound. Bottom: ongoing speech against a steady non-speech sound. The informative sites cluster in the temporal cortex of both hemispheres." },
      body: `
        <h4>The scientific question</h4>
        <p>How does the brain's language network encode natural language? The project asks how its core regions represent abstract, language-independent meaning and structure, and explores neural coding across resolutions, from single-cell activity up to large neuronal populations.</p>
        <h4>The methods</h4>
        <p>Intracranial data recorded from electrodes implanted in the brains of human patients, at multiple resolutions: single-neuron spiking activity and broadband-gamma activity from microwires, and signals from macro contacts across brain regions such as the left fusiform gyrus and the superior temporal gyrus.</p>
        <h4>Responsibilities</h4>
        <p>Design, implement, test and deploy machine-learning models (Python, PyTorch) that decode brain signals into language and linguistic features, and process large datasets on GPU clusters to train and fine-tune them.</p>
        <h4>Where the team is now</h4>
        <p>Current work decodes speech from patients watching a movie: first detecting when speech occurs, then decoding phonemes and words, with language models to correct the output. Because our recordings include single neurons, we can compare decoding from high-gamma activity, from single-cell activity, and from both.</p>
        <h4>Requirements</h4>
        <p>Strong programming skills in Python and experience with PyTorch and machine learning. Experience with neural signals or speech processing is an advantage.</p>`
    },
    {
      id: "m2-single-word",
      kind: "Master's internship",
      title: "Neural pathways and mechanisms of single-word processing in the human brain and AI models",
      summary: "Map the brain pathways for repeating, reading, writing and copying single words with fMRI and intracranial recordings, and test predictions from deep neural models of the four tasks.",
      facts: [["Level", "M2"], ["Duration", "6 months, full time"]],
      apply: "mailto:yair.lakretz@gmail.com?subject=M2%20internship%3A%20Single-word%20processing",
      figure: { image: "assets/positions/m2-single-word.jpg",
        alt: "Location of one intracranial electrode and its high-gamma response to written words and pseudowords.",
        caption: "<b>One Recording Site Tells Words From Pseudowords.</b> High-gamma activity at one intracranial site in the right mid-fusiform gyrus (red dot) while a patient reads single items in the single-word processing protocol. Middle: single trials, sorted into pseudowords and real words. Bottom: median response over time (s). Between about 0.3 and 0.6 s, pseudowords evoke a larger response than real words." },
      body: `
        <h4>Background</h4>
        <p>We can hear the word "apple" and repeat it or write it down, or see it written and read it aloud or copy it. These four tasks (repetition, reading, dictation and copying) require different computations at early stages but share others at higher, amodal levels. Neuropsychology has described these processing stages in detail from patients with focal lesions, but neuroimaging studies usually target one component in one modality, and computational work usually models a single task with symbolic models rather than modern deep neural networks.</p>
        <h4>The project</h4>
        <p>We will develop a new experimental design to study the neural basis of the four tasks jointly, combining fMRI, to map large-scale networks, with intracranial recordings, to capture fast neural dynamics and fine-grained behavior such as writing kinematics on a digital tablet. Adapting the paradigms to clinical settings, such as awake brain surgery, will allow us to map causal circuits. You will work closely with students who develop deep neural models of the four tasks; predictions from the models will be tested against the fMRI and intracranial data.</p>
        <p>The goal is a global map of single-word processing pathways in the brain that separates modality-specific from amodal processing, testing whether each component of the unified single-word processing model (Dotan et al., 2015) maps onto dedicated brain regions.</p>
        <h4>Responsibilities and requirements</h4>
        <p>Run pilots, collect fMRI and intracranial data, and analyze the neural data. Strong Python programming and familiarity with data structures and statistical analyses are required; experience with fMRI is an advantage.</p>`
    },
    {
      id: "m2-mapformers",
      kind: "Master's internship",
      title: "MapFormers and BindFormers: cognitive maps, binding and reinforcement learning in Transformers",
      summary: "Extend Transformers that learn cognitive maps to agents that act (reinforcement learning) and to variable binding, and test whether separating structure from content gives human-like generalization.",
      facts: [["Level", "M2"], ["Duration", "6 months"], ["Supervision", "Victor Rambaud and Yair Lakretz"]],
      apply: "mailto:yair.lakretz@gmail.com?subject=M2%20internship%3A%20MapFormers",
      figure: { image: "assets/positions/m2-mapformers.jpg",
        alt: "Left: paths on a grid and in a family tree composed into a single step. Right: F1 against sequence length for MapFormers and baseline models.",
        caption: "<b>MapFormers Learn Cognitive Maps and Generalize Beyond Their Training.</b> (a) A cognitive map separates where things are from what they are: actions (blue) move the position in the same way in any environment, on a grid or in a family tree, and a path composes into a single step (green). (b) On nested brackets (Dyck-2), one-layer MapFormers trained on sequences of length 32 stay near-perfect at four times that length, where the baseline models degrade. From Rambaud, Mascarenhas and Lakretz (arXiv 2511.19279)." },
      body: `
        <h4>Background</h4>
        <p>Humans and animals generalize far outside their experience because they hold cognitive maps, internal models that separate the structure of a situation from its content. Current AI systems still lack this. <a href="https://arxiv.org/abs/2511.19279">MapFormers</a> are Transformers whose positional code is updated by the input itself, which lets them path-integrate and learn such maps without supervision. They reach near-perfect out-of-distribution generalization on navigation and nested-hierarchy tasks where standard architectures fail, and they scale to natural language.</p>
        <h4>The project</h4>
        <p>The internship extends this work in one of two directions, chosen with the candidate.</p>
        <ul>
          <li><b>Reinforcement learning.</b> So far the models learn maps from observed sequences. Here the model becomes an agent: it must build its map while acting, and use it to plan and to reach goals in environments it has not seen. You will set up the environments, train MapFormer-based agents, and compare their generalization with standard baselines.</li>
          <li><b>Binding (BindFormers).</b> The same principle, separating structure from content, applies to variable binding: assigning fillers to roles, as in "who did what to whom". You will test whether such architectures bind roles and fillers they never saw together in training, and study how the attention mechanism shapes the geometry the model learns.</li>
        </ul>
        <p>In both directions, you will analyze what the trained models learn, with tools from mechanistic interpretability, and relate it to cognitive maps and binding in the brain. The goal is a publication at the end of the internship.</p>
        <h4>Requirements</h4>
        <p>Strong mathematical background (linear algebra; group theory or Lie groups is a plus) and strong programming skills in Python and PyTorch. Experience with reinforcement learning is an advantage for the first direction. Curiosity about cognitive science and neuroscience is welcome; no prior background is required.</p>`
    },
    {
      id: "m2-agreement",
      kind: "Master's internship",
      title: "Long-range agreement in language models and in the human brain",
      summary: "Find the mechanisms that carry subject-verb agreement across long distances in neural language models, and test whether the brain shows the same division of labor, with intracranial and fMRI data.",
      facts: [["Level", "M2"], ["Duration", "6 months"]],
      apply: "mailto:yair.lakretz@gmail.com?subject=M2%20internship%3A%20Long-range%20agreement",
      figure: { image: "assets/positions/m2-agreement.jpg",
        alt: "Activation-patching effects of each attention head in Gemma for short-range and long-range agreement, and a scatter plot comparing the two.",
        caption: "<b>Two Separate Circuits Carry Short- and Long-Range Agreement.</b> (a) Effect of patching each attention head (layer by head) of Gemma on the choice of verb number, for three short-range constructions (top) and three long-range ones (bottom). Different heads matter in the two rows. (b) Each point is one head: its effect on long-range against short-range dependencies. Heads fall along one axis or the other, rarely both." },
      body: `
        <h4>The scientific question</h4>
        <p>To produce "The author of the books <i>is</i> here", a speaker must carry the number of the subject across intervening words, some of which carry a different number. How do neural language models and the human brain keep track of such long-range dependencies, and do they do it the same way? In language models, we found two dissociable mechanisms, one for short-range and one for long-range agreement, whose interaction explains both successes and failures on nested constructions.</p>
        <h4>The project</h4>
        <p>The internship has a model side and a brain side. On the model side, you will use mechanistic interpretability (activation patching, attribution patching, probing) to identify the agreement mechanisms in open language models such as Gemma, across constructions that vary dependency length and the number of intervening nouns, and across languages. Ongoing work also asks how meaning interacts with these mechanisms, with constructions such as "a bunch of kids", where the grammatical head and the noun that carries the meaning disagree in number. On the brain side, you will test the models' predictions against data collected in the team: intracranial recordings from a sentence-repetition task with short- and long-range agreement violations, and an fMRI experiment that varies dependency length while holding lexical content constant.</p>
        <h4>Requirements</h4>
        <p>Strong programming skills in Python and experience with PyTorch. Background in linguistics or psycholinguistics, interpretability, or neural data analysis is an advantage.</p>`
    }
  ],

  team: {
    lead: {
      name: "Yair Lakretz",
      role: "Team leader, CNRS research scientist",
      photo: "assets/team/yair-lakretz.jpg",
      url: "https://yairlak.github.io/",
      scholar: "https://scholar.google.com/citations?user=cNnJ5YUAAAAJ",
      bio: "Yair Lakretz is a CNRS research scientist at the Laboratoire de Sciences Cognitives et Psycholinguistique (LSCP), in the Department of Cognitive Studies of the École normale supérieure, where he heads the Linguae-NeuroAI team. He is a fellow of the Paris Artificial Intelligence Research Institute (PRAIRIE). His work asks how linguistic structure, from sounds and letters to syntax and meaning, is encoded and computed in the human brain and in artificial neural networks."
    },
    /* group: "phd", "staff", "masters". co: co-supervisor. Leave topic empty if unknown.
       photo: optional square picture in assets/team/ (initials are shown otherwise). */
    members: [
      { group: "phd", name: "Michael Goodale", co: "Salvador Mascarenhas", topic: "Meta-learning and inductive biases in neural networks" },
      { group: "phd", name: "Pablo Diego-Simón", co: "Jean-Rémi King", topic: "Syntax in language models (polar probes)", photo: "assets/team/pablo-diego-simon.jpg" },
      { group: "phd", name: "Louis Jalouzot", co: "Christophe Pallier", topic: "Encoding models and decoding language from fMRI" },
      { group: "phd", name: "Maxence Pajot", co: "Stanislas Dehaene", topic: "The neural encoding of geometrical shapes", photo: "assets/team/maxence-pajot.jpg" },
      { group: "phd", name: "Victor Rambaud", co: "Salvador Mascarenhas", topic: "Cognitive maps in Transformers", photo: "assets/team/victor-rambaud.jpg" },
      { group: "phd", name: "Malo Renaudin", co: "Tal Linzen (NYU)", topic: "Working-memory constrained neural models, and the processing of long-range agreement in intracranial and fMRI data" },
      { group: "phd", name: "Boubacar Sow", co: "Pierre Bourdillon", topic: "Working-memory constrained neural models, and intracranial analyses of single-word processing", photo: "assets/team/boubacar-sow.jpg", text: "I am Boubacar Sow, a PhD student in computational neuroscience at Ecole Normale Superieure PSL. I hold a master's degree in applied mathematics from Université Paris-Saclay (École Normale Supérieure Paris-Saclay). My PhD project focuses on using intracranial data to build cognitively plausible models (incorporating working memory constraints) for language processing at the lexical and syntactic levels, aiming to understand how the human brain's intrinsic limitations shape linguistic representations. Before starting my PhD program, I worked as a research engineer at the Institut Pasteur (Hearing Institute), focusing on cued speech decoding and generation.\nMy expertise spans computer science, machine learning, and computational neuroscience." },
      { group: "staff", name: "Nafiseh Momeni", role: "Research assistant", co: "", topic: "Binding of phoneme identity and position; intracranial data analysis", photo: "assets/team/nafiseh-momeni.jpg" },
      { group: "masters", name: "Étienne Lefranc", co: "", topic: "Decoding language from intracranial recordings", photo: "assets/team/etienne-lefranc.jpg" },
      { group: "masters", name: "Sara Martina", role: "Erasmus Mundus master's intern, University of Trento", co: "", topic: "Long-range agreement in language models", photo: "assets/team/sara-martina.jpg" },
      { group: "masters", name: "Yutong (Tony) Zhou", co: "Philippe Schlenker", topic: "Semantic and pragmatic inference in vision-language models" }
    ],
    visitors: ["Álvaro Cabana", "Bruno Bianchi"],
    alumni: [
      { name: "Baptiste Loreau Unger", years: "2026", role: "Master's intern", topic: "" },
      { name: "Louis Hayot", years: "2026", role: "Master's intern", topic: "Dual-route model of single-word processing, co-supervised with Emmanuel Mandonnet" },
      { name: "Karina Musina", years: "2026", role: "Master's intern", topic: "Letter identity and letter position in vision models" },
      { name: "Daniel Dager", years: "2025", role: "Master's intern", topic: "Neural model of word repetition" },
      { name: "Ali Al-Azar", years: "2025", role: "Master's intern", topic: "" },
      { name: "Mahdi Ranjbar", years: "2025", role: "Master's intern", topic: "" },
      { name: "Harshit Morj", years: "2025", role: "Master's intern", topic: "" }
    ]
  }
};
