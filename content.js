// Built-in copy of the portfolio content.
// The live site loads your edits from the admin dashboard; this copy is used
// when the database is not set up yet or cannot be reached.
window.CJ_DEFAULT={
 "intro": {
  "email": "chethanjagannathabtech24@rvu.edu.in",
  "lede": "I build machine-learning systems end to end, then check whether they learned what we think they learned.",
  "lede_plain": "I build AI tools that work, and then test whether they work for the right reasons.",
  "lede_tech": "I build ML systems end to end, from synthetic data to WebGPU inference, and audit their representations with sparse autoencoders, steering and concept erasure.",
  "sub": "Currently an AI Product Intern at Innerverse Private Ltd. Third-year B.Tech in Computer Science (Data Science) at RV University, Bengaluru, with a CGPA of 9.19. My research is in sparse-autoencoder interpretability and AI safety; my engineering ships models that run entirely in the browser."
 },
 "experience": [
  {
   "role": "AI Product Intern",
   "org": "Innerverse Private Ltd",
   "dates": "Dec 2026 to present",
   "current": true
  },
  {
   "role": "Summer Research Intern",
   "org": "RV University, supervised by Dr. Rashmi S. Built and evaluated Brain-Heart Fusion, which became an IEEE DELCON 2026 paper.",
   "dates": "May to Jul 2026",
   "current": false
  }
 ],
 "projects": [
  {
   "id": "parda",
   "title": "Parda: privacy-first redaction for Indian documents",
   "size": "main",
   "hidden": false,
   "categories": [
    "sys"
   ],
   "meta": [
    {
     "text": "Live in the browser",
     "style": "live"
    },
    {
     "text": "Sep 2026 to present",
     "style": ""
    },
    {
     "text": "English, Hindi, Kannada",
     "style": ""
    }
   ],
   "summary": "Parda finds and blacks out personal data in loan forms, payslips, ID cards and bank statements: Aadhaar and PAN numbers, phones, names, addresses, bank and UPI details, plus faces, signatures, QR codes and stamps. Two OCR engines, a fine-tuned multilingual GLiNER, checksum rules and a YOLO11n detector work together, and the whole pipeline runs on your device, so documents never leave it.",
   "summary_plain": "Parda blacks out private details in Indian documents before you share them: Aadhaar and PAN numbers, phone numbers, names, addresses, faces and signatures. It reads English, Hindi and Kannada, and it runs entirely on your own device, so your documents are never uploaded anywhere.",
   "summary_tech": "Two OCR engines (Tesseract and EasyOCR) are searched separately. A fine-tuned multilingual GLiNER with 18 labels and regex-plus-checksum ID rules tag PII spans, which are mapped back to word boxes and merged so no gaps leak between words. A YOLO11n detector covers faces, signatures, QR codes and stamps (mAP50 1.000). Everything ships as ONNX models under ONNX Runtime Web and WebGPU, with no server.",
   "stats": [
    {
     "value": "97.2%",
     "label": "fully hidden, vs 51.3% off-the-shelf with the same rules"
    },
    {
     "value": "87.4%",
     "label": "on unseen, phone-photographed layouts"
    },
    {
     "value": "165 s → 17 s",
     "label": "hardest page, after the WebGPU port"
    },
    {
     "value": "1.1 GB → 555 MB",
     "label": "text model, with 0.0 points of accuracy lost"
    }
   ],
   "details": [
    "I trained on 30,000 synthetic labelled documents, then ported everything to TypeScript with 51 golden-file parity tests in CI. Naive 8-bit quantization destroyed the model (36% agreement), so I quantized only its embedding table."
   ],
   "links": [
    {
     "label": "Try the live demo",
     "url": "https://chetanjagan.github.io/Parda/",
     "primary": true
    },
    {
     "label": "Source code",
     "url": "https://github.com/chetanjagan/Parda",
     "primary": false
    },
    {
     "label": "Models on Hugging Face",
     "url": "https://huggingface.co/chetan-0804/parda-web-models",
     "primary": false
    }
   ],
   "tags": [
    "PyTorch",
    "GLiNER",
    "YOLO11",
    "Tesseract",
    "EasyOCR",
    "ONNX Runtime Web",
    "WebGPU",
    "TypeScript"
   ],
   "visual": {
    "kind": "builtin",
    "id": "parda"
   },
   "big": ""
  },
  {
   "id": "cause",
   "title": "CAUSE: auditing a hallucination detector that can't see truth",
   "size": "main",
   "hidden": false,
   "categories": [
    "int"
   ],
   "meta": [
    {
     "text": "Jun to Jul 2026, revised as v2",
     "style": ""
    },
    {
     "text": "Gemma-2-2B-it, Gemma Scope SAE",
     "style": ""
    },
    {
     "text": "Under review",
     "style": ""
    }
   ],
   "summary": "A logistic probe on Gemma Scope sparse-autoencoder features detects medical hallucinations on MedHallu with AUROC 0.99, far ahead of a zero-shot judge at chance. CAUSE is the intervention-based audit I designed to ask why. Negate a grounded answer and the probe drops to chance; swap one entity or number and it barely moves.",
   "summary_plain": "A tool for catching made-up medical answers looked almost perfect, so I tested whether it actually checks facts. It doesn't: flip an answer to say the opposite and it can't tell the difference. It learned a pattern in how the test data was written, not what is true.",
   "summary_tech": "A logistic probe on Gemma Scope residual SAE features (layer 12, 16k latents) reaches AUROC 0.993 under question-grouped CV and 0.994 on an external set. CAUSE combines conditional V-information over surface baselines, exact logit-gap attribution, NLI-verified counterfactual twins, and mean-ablation and LEACE-style erasure against random nulls. Negation twins score 0.499 and entity swaps 0.593; the control-calibrated verdict is CONFOUNDED.",
   "stats": [
    {
     "value": "0.994",
     "label": "AUROC on an external set never used for training"
    },
    {
     "value": "0.499",
     "label": "grounded answer vs its own negation"
    },
    {
     "value": "1.9%",
     "label": "of the logit gap carried by hedge words"
    }
   ],
   "details": [
    "Version 2 tested my first explanation, hedging, and withdrew it. The probe survives a voice inversion that wipes out a word-level classifier, so it tracks a deeper signature of how the dataset was generated. Only interventions on the representation itself reveal that; a text-only audit would conclude \"it's just wording\"."
   ],
   "links": [
    {
     "label": "Audit code and results",
     "url": "https://github.com/chetanjagan/gemma-mechanistic-audit",
     "primary": true
    }
   ],
   "tags": [
    "PyTorch",
    "Transformers",
    "Gemma Scope",
    "LEACE-style erasure",
    "NLI verification",
    "Bootstrap CIs"
   ],
   "visual": {
    "kind": "builtin",
    "id": "cause"
   },
   "big": ""
  },
  {
   "id": "gpt2",
   "title": "Steering GPT-2 with features it learned itself",
   "size": "main",
   "hidden": false,
   "categories": [
    "int"
   ],
   "meta": [
    {
     "text": "Live demo on Hugging Face",
     "style": "live"
    },
    {
     "text": "Jun to Jul 2026",
     "style": ""
    },
    {
     "text": "GPT-2 Small, layer 8",
     "style": ""
    }
   ],
   "summary": "I trained a sparse autoencoder on GPT-2's layer-8 residual stream, splitting each 768-dimensional vector into 3,072 cleaner concept slots, and labelled features by reading their top activations. Adding a feature's decoder direction during generation proves it is causal: the visual-perception feature makes every steered story start seeing things.",
   "summary_plain": "Language models store ideas in a tangle that is hard to read. I trained a tool that untangles one layer of GPT-2 into thousands of separate concepts, named the clearest ones, then turned them up and down to change what the model writes, proving they really drive its behaviour.",
   "summary_tech": "An SAE (768 to 3,072 latents, ReLU encoder, L1 coefficient 3e-2, unit-norm decoder columns) trained on GPT-2 Small's layer-8 residual stream reaches 96.4% explained variance, mean L0 of 52 and 17% dead latents. Adding a feature's decoder direction to the residual stream at coefficient 0.3 drives on-concept generation; outputs degrade from 0.6 upwards.",
   "stats": [
    {
     "value": "96.4%",
     "label": "variance explained by the SAE"
    },
    {
     "value": "8",
     "label": "features confirmed causal by steering"
    },
    {
     "value": "21.8%",
     "label": "chain-of-thought faithfulness under activation patching"
    }
   ],
   "details": [
    "The faithfulness experiment extends Lanham et al. (2023). In the demo you pick a feature, set its strength, and compare a normal and a steered continuation side by side."
   ],
   "links": [
    {
     "label": "Open the live demo",
     "url": "https://huggingface.co/spaces/chetan-0804/gpt2-feature-steering",
     "primary": true
    },
    {
     "label": "Source code",
     "url": "https://github.com/chetanjagan/llm-sae-interpretability",
     "primary": false
    }
   ],
   "tags": [
    "TransformerLens",
    "SAELens",
    "PyTorch",
    "Gradio"
   ],
   "visual": {
    "kind": "builtin",
    "id": "steer"
   },
   "big": ""
  },
  {
   "id": "tender",
   "title": "TenderGraph India: spotting weak competition in public procurement",
   "size": "main",
   "hidden": false,
   "categories": [
    "data"
   ],
   "meta": [
    {
     "text": "In progress",
     "style": "wip"
    },
    {
     "text": "Nov 2026 to present",
     "style": ""
    },
    {
     "text": "Python, Power BI",
     "style": ""
    }
   ],
   "summary": "A six-script Python pipeline turns two crawls of India's Central Public Procurement Portal (13 GB) into one validated table of contract awards from 2011 to 2026. On top of it, I'm building a Power BI audit dashboard with a star schema and red flags for single bids, supplier concentration and suspiciously short bidding windows.",
   "summary_plain": "Every government contract award in India is published online, but the data is huge and messy. I cleaned 15 years of it into one reliable table, and I'm building a dashboard that flags contracts where competition looks suspiciously weak, such as tenders with only one bidder.",
   "summary_tech": "Six Python scripts merge two crawls of the CPPP (13 GB, 4.9M award rows), remove 1.45M duplicates and validate 3.47M distinct awards from 2011 to 2026. The Power BI model uses Power Query and a star schema, with DAX measures for single-bid rate, supplier concentration and short bidding windows.",
   "stats": [],
   "details": [
    "To check the data is real, I matched it against the official Kerala and Tamil Nadu e-tender portals and against Competition Commission of India cartel orders, and found a court-confirmed cartel tender inside it."
   ],
   "links": [],
   "tags": [
    "Python",
    "Pandas",
    "Power Query",
    "Power BI",
    "DAX"
   ],
   "visual": {
    "kind": "builtin",
    "id": "tender"
   },
   "big": ""
  },
  {
   "id": "bhf",
   "title": "Brain-Heart Fusion: reading emotion from EEG and ECG together",
   "size": "main",
   "hidden": false,
   "categories": [
    "data",
    "int"
   ],
   "meta": [
    {
     "text": "Summer research intern, RV University",
     "style": ""
    },
    {
     "text": "May to Jul 2026",
     "style": ""
    },
    {
     "text": "Supervisor: Dr. Rashmi S",
     "style": ""
    }
   ],
   "summary": "I implemented and trained DBCMA, a dual-branch cross-modal attention network on raw EEG and ECG from the DREAMER dataset (23 subjects), and ran the subject-independent 5-fold evaluation and attention analysis. The work became a co-authored paper presented at IEEE DELCON 2026, BITS Pilani.",
   "summary_plain": "Can a computer tell how excited or calm someone feels from their brain waves and heartbeat? I built and trained a model that reads both signals together, tested it fairly on people it had never seen, and co-wrote the paper about it.",
   "summary_tech": "DBCMA is a dual-branch cross-modal attention network over raw EEG and ECG from DREAMER (23 subjects). I implemented and trained it, ran subject-independent 5-fold cross-validation and analysed its attention maps. The work was co-authored into an IEEE DELCON 2026 paper.",
   "stats": [
    {
     "value": "67.89%",
     "label": "arousal accuracy, 1.4 to 4.5 points above baselines"
    },
    {
     "value": "0.517",
     "label": "macro-F1, the honest metric on imbalanced labels"
    },
    {
     "value": "1.6×",
     "label": "attention around ECG R-peaks, above chance"
    }
   ],
   "details": [
    "The analysis also showed that plain accuracy misleads here: with imbalanced labels, macro-F1 tells the real story."
   ],
   "links": [],
   "tags": [
    "PyTorch",
    "Cross-modal attention",
    "EEG",
    "ECG",
    "Subject-independent CV"
   ],
   "visual": {
    "kind": "builtin",
    "id": "ecg"
   },
   "big": ""
  },
  {
   "id": "sr",
   "title": "SYNAPSE-SR: sharper satellite imagery for Smart India Hackathon",
   "size": "main",
   "hidden": false,
   "categories": [
    "sys"
   ],
   "meta": [
    {
     "text": "Smart India Hackathon 2026, SIH26142 (NTRO)",
     "style": ""
    },
    {
     "text": "Team of 6",
     "style": ""
    },
    {
     "text": "Cleared college round",
     "style": ""
    }
   ],
   "summary": "Our team built a deep-learning system that upscales Sentinel-2 imagery from 10 m to 2 m per pixel, combining a physics-based baseline with a Mamba-based network. I contributed architectural refinements that improved the model and sourced the datasets for training and evaluation.",
   "summary_plain": "Free satellite photos are too blurry to see small things on the ground. Our team built an AI that makes them five times sharper, and it came out ahead on most measures of a European Space Agency benchmark.",
   "summary_tech": "SYNAPSE-SR performs 5x super-resolution of Sentinel-2 imagery (10 m to 2 m ground sampling distance), pairing a physics-based baseline with a Mamba-based network. I contributed architectural refinements and sourced training and evaluation data; it led 5 of 7 metrics on ESA's opensr-test across 178 scenes.",
   "stats": [
    {
     "value": "5 of 7",
     "label": "measures led on the ESA opensr-test benchmark"
    },
    {
     "value": "178",
     "label": "benchmark scenes evaluated"
    },
    {
     "value": "5×",
     "label": "finer ground resolution, 10 m to 2 m"
    }
   ],
   "details": [
    "National result awaited."
   ],
   "links": [],
   "tags": [
    "PyTorch",
    "Mamba",
    "Sentinel-2",
    "Super-resolution"
   ],
   "visual": {
    "kind": "builtin",
    "id": "sr"
   },
   "big": ""
  },
  {
   "id": "safety",
   "title": "Safety steering in Gemma-2",
   "size": "small",
   "hidden": false,
   "categories": [
    "int"
   ],
   "meta": [
    {
     "text": "Jun to Jul 2026",
     "style": ""
    }
   ],
   "summary": "A probe over 16,384 SAE latents in Gemma-2-2B-it separates safe from unsafe prompts and stays robust to jailbreak wrappers (94.5% vs 94.8%). Steering along it drove refusals to 0% with 0% benign degradation.",
   "summary_plain": "",
   "summary_tech": "",
   "stats": [],
   "details": [],
   "links": [],
   "tags": [],
   "visual": {
    "kind": "none"
   },
   "big": "0% refusals"
  },
  {
   "id": "sumo",
   "title": "Rerouting traffic after accidents",
   "size": "small",
   "hidden": false,
   "categories": [
    "data"
   ],
   "meta": [
    {
     "text": "IEEE ICIIET 2025",
     "style": ""
    },
    {
     "text": "Best Paper Award",
     "style": "live"
    }
   ],
   "summary": "A three-tier hybrid rerouting system in SUMO and TraCI reached 86.7% rerouting success and cut emergency response time by 28% against four published benchmarks.",
   "summary_plain": "",
   "summary_tech": "",
   "stats": [],
   "details": [],
   "links": [
    {
     "label": "Read the paper",
     "url": "https://doi.org/10.1109/ICIIET65921.2025.11379308",
     "primary": false
    }
   ],
   "tags": [],
   "visual": {
    "kind": "none"
   },
   "big": "28% faster"
  },
  {
   "id": "air",
   "title": "Air pollution and heart and lung disease",
   "size": "small",
   "hidden": false,
   "categories": [
    "data"
   ],
   "meta": [
    {
     "text": "IEEE RICE 2026",
     "style": ""
    },
    {
     "text": "First author",
     "style": ""
    }
   ],
   "summary": "Linking five pollutants to Global Burden of Disease death rates with Spearman and partial correlation and LOOCV-validated SVR. NO₂ predicted chronic respiratory and ischaemic heart disease better than PM2.5.",
   "summary_plain": "",
   "summary_tech": "",
   "stats": [],
   "details": [],
   "links": [],
   "tags": [],
   "visual": {
    "kind": "none"
   },
   "big": "29 cities"
  }
 ],
 "papers": [
  {
   "year": "2026",
   "title": "Multi-Pollutant Correlates of Cardiorespiratory Disease Burden Across Indian Cities",
   "line": "IEEE RICE 2026, CMR Engineering College, Hyderabad. First author, presented 6 November 2026.",
   "badge": "",
   "link_label": "",
   "link_url": "",
   "award": "",
   "venue": "IEEE RICE 2026",
   "where": "CMR Engineering College, Hyderabad",
   "when": "Presented 6 November 2026",
   "role": "First author"
  },
  {
   "year": "2026",
   "title": "Brain-Heart Fusion: Cross-Modal Attention Network for Physiological Emotion Recognition",
   "line": "IEEE DELCON 2026, BITS Pilani, Rajasthan. Co-author, presented 21 November 2026.",
   "badge": "",
   "link_label": "",
   "link_url": "",
   "award": "",
   "venue": "IEEE DELCON 2026",
   "where": "BITS Pilani, Rajasthan",
   "when": "Presented 21 November 2026",
   "role": "Co-author"
  },
  {
   "year": "2026",
   "title": "CAUSE: An Intervention-Based Audit of Sparse-Autoencoder Safety Classifiers",
   "line": "Sole author. Under review.",
   "badge": "",
   "link_label": "Code",
   "link_url": "https://github.com/chetanjagan/gemma-mechanistic-audit",
   "award": "",
   "venue": "Under review",
   "where": "Intervention-based audit of SAE classifiers",
   "when": "2026",
   "role": "Sole author"
  },
  {
   "year": "2025",
   "title": "Optimized Urban Traffic Simulation Using SUMO with Post-Accident Rerouting",
   "line": "IEEE ICIIET 2025. Co-author.",
   "badge": "Best Paper",
   "link_label": "DOI",
   "link_url": "https://doi.org/10.1109/ICIIET65921.2025.11379308",
   "award": "Best Paper Award",
   "venue": "IEEE ICIIET 2025",
   "where": "Post-accident traffic rerouting in SUMO",
   "when": "2025",
   "role": "Co-author"
  }
 ],
 "timeline": [
  {
   "when": "2024",
   "title": "Started B.Tech at RV University, Bengaluru",
   "text": "Computer Science and Engineering (Data Science), with a minor in Innovation, Entrepreneurship and Product Development. Expected 2028."
  },
  {
   "when": "2025",
   "title": "Best Paper Award, IEEE ICIIET 2025",
   "text": "Post-accident traffic rerouting in SUMO."
  },
  {
   "when": "May 2026",
   "title": "Summer research intern, RV University",
   "text": "Brain-Heart Fusion on EEG and ECG, through July."
  },
  {
   "when": "Jun 2026",
   "title": "Interpretability and AI safety research",
   "text": "GPT-2 feature steering, the CAUSE audit and safety steering in Gemma-2."
  },
  {
   "when": "Sep 2026",
   "title": "Started Parda",
   "text": "Now live, running entirely in the browser."
  },
  {
   "when": "Nov 2026",
   "title": "Two conference presentations",
   "text": "IEEE RICE 2026 on 6 November as first author; IEEE DELCON 2026 on 21 November."
  },
  {
   "when": "Nov 2026",
   "title": "Started TenderGraph India",
   "text": "Procurement red-flag analysis, in progress."
  },
  {
   "when": "9 Dec 2026",
   "title": "Joined Innerverse Private Ltd",
   "text": "AI Product Intern."
  },
  {
   "when": "Now",
   "title": "Smart India Hackathon 2026, Team SYNAPSE-SR",
   "text": "Cleared the college-level round; national result awaited."
  }
 ],
 "skills": [
  {
   "group": "Machine learning",
   "items": [
    "PyTorch",
    "Hugging Face Transformers",
    "GLiNER",
    "Ultralytics YOLO",
    "OCR: Tesseract, EasyOCR",
    "Synthetic data",
    "Benchmark design"
   ]
  },
  {
   "group": "Interpretability",
   "items": [
    "TransformerLens",
    "SAELens",
    "Gemma Scope",
    "Activation patching",
    "Steering",
    "Concept erasure"
   ]
  },
  {
   "group": "Engineering and deployment",
   "items": [
    "ONNX Runtime Web",
    "WebGPU",
    "Quantization",
    "GitHub Actions CI",
    "Golden-file parity testing",
    "Git",
    "Flask"
   ]
  },
  {
   "group": "Data science and analytics",
   "items": [
    "Power BI",
    "DAX",
    "Power Query",
    "SQL: MySQL, SQLite",
    "Pandas",
    "NumPy",
    "scikit-learn",
    "Matplotlib",
    "Statistical analysis"
   ]
  },
  {
   "group": "Languages",
   "items": [
    "Python",
    "TypeScript",
    "Java",
    "C",
    "C++"
   ]
  }
 ],
 "education": [
  {
   "title": "RV University, Bengaluru",
   "text": "B.Tech, Computer Science and Engineering (Data Science), expected 2028. CGPA 9.19. Minor in Innovation, Entrepreneurship and Product Development."
  },
  {
   "title": "Microsoft certification",
   "text": "Generative AI in Azure AI Foundry."
  }
 ]
};
