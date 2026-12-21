window.DETAIL = {
  overview: [
    "Privacy-Preserving Synthetic Data Generator is our team project by Piyush Vedwal and Ganesh Khetawat. You give it a table, it trains a small generative adversarial network (GAN) on it with differential privacy, and it creates new rows that imitate the original.",
    "It also measures the result: how close the synthetic data is to the real data, whether it is still useful for machine learning, and whether simple attacks can tell which real rows were used for training."
  ],
  problem: [
    "Tables about patients, customers or students are often too sensitive to share, even when a developer, analyst or learner only needs data that behaves like them. A synthetic copy can help, but a model that memorises its training rows can leak them.",
    "Differential privacy limits how much any single row can change what the model learns. The privacy budget, epsilon, sets that limit: a smaller number means stronger protection and usually worse data."
  ],
  features: [
    { t: "Sample data or your own CSV", d: "Iris, Wine, Breast Cancer and Diabetes are built in. Uploaded files are read in the browser and never sent anywhere." },
    { t: "Privacy settings you control", d: "Choose epsilon, delta, epochs, batch size and clipping norm. The page shows the training plan and the noise level before you start." },
    { t: "Live training", d: "Progress, budget spent and generator loss update while the model trains, and you can cancel." },
    { t: "Synthetic rows", d: "Generate 100 to 10,000 rows and download them as CSV." },
    { t: "Quality and leakage checks", d: "Distribution and correlation similarity, a real-versus-synthetic classifier, a membership inference attack, distance to closest record and a train-on-synthetic, test-on-real score." },
    { t: "Warnings that matter", d: "Identifier-like columns are left out by default and rare categories that could expose a person are flagged." },
    { t: "Reports", d: "Export the run settings and results as Markdown or JSON, including what the privacy number does not cover." }
  ],
  how: [
    { t: "Prepare the table", d: "Numbers are filled in and standardised; categories become one-hot columns. These statistics come straight from the data, without noise." },
    { t: "Calibrate the noise", d: "A privacy accountant searches for the smallest noise multiplier that keeps the whole training run within the chosen epsilon." },
    { t: "Train the discriminator privately", d: "Each step samples rows at random, clips each row's gradient, adds Gaussian noise and then updates the network. This is DP-SGD." },
    { t: "Train the generator", d: "The generator never sees a real row. It only learns from the private discriminator." },
    { t: "Sample", d: "The generator turns random noise into new rows, which are converted back to the original columns." },
    { t: "Evaluate", d: "Metrics and attacks compare the synthetic rows with the real ones. They read real data, so their results are private diagnostics." }
  ],
  build: [
    { t: "Original app", d: "Python and Streamlit, with a DP-GAN trained through Opacus, a non-private CTGAN mode, and scikit-learn based evaluation." },
    { t: "Browser port", d: "PyTorch with Opacus is too large for our web hosting, so the private training path was rewritten in plain JavaScript and runs in a Web Worker." },
    { t: "Privacy accountant", d: "A port of the Opacus RDP accountant and noise search, using the same orders and conversion, so the numbers can be compared one to one. Displayed values are rounded up." },
    { t: "Efficient clipping", d: "For dense layers the size of each row's gradient can be computed from layer inputs and outputs, without storing a gradient per row." },
    { t: "Trustworthy randomness", d: "Noise and row sampling use the browser's cryptographic random number generator." },
    { t: "Honest scope", d: "Only the generator loss is charted, because the discriminator loss depends on real rows. Repeated runs on one file show their combined budget." }
  ],
  stack: [
    { t: "JavaScript (ES modules)", d: "Neural networks, DP-SGD, privacy accounting, preprocessing, metrics and random forests, with no third-party libraries." },
    { t: "Web Worker", d: "Keeps the page responsive while training runs." },
    { t: "Web Crypto", d: "Random numbers for noise and sampling." },
    { t: "HTML, CSS and SVG", d: "The interface and all charts." },
    { t: "Python, PyTorch and Opacus", d: "The original app, and the reference used to check the port." },
    { t: "Streamlit and scikit-learn", d: "Interface and evaluation of the original app." }
  ],
  testing: [
    "The privacy accounting was compared with Opacus 1.6.0 on 864 parameter combinations (largest difference below 0.00000001) and 504 calibration targets (identical noise multiplier wherever a target is reachable). It was also checked against high-precision numerical integration and a tighter accountant, and never came out lower than the true value within floating-point error.",
    "Per-row clipping, gradients and the optimiser match PyTorch and Opacus to within rounding error, and pass numerical gradient checks. Preprocessing and the exact metrics match the original Python code on the same input.",
    "Over ten runs per sample dataset, the web version and the Python version gave similar quality scores. A scripted headless Chrome run covered training, cancelling, generating, evaluating, downloads, a hostile CSV file and a phone-width layout."
  ],
  limits: [
    "Not an end-to-end guarantee: column means, standard deviations, category values and column types are taken from the data without noise. A rare category such as a name can appear in the output.",
    "Quality is poor on small tables. At epsilon 5, classifiers trained on synthetic Iris or Wine data scored close to guessing.",
    "Evaluation results and reports are computed from real rows and are not differentially private.",
    "The noise uses ordinary floating-point arithmetic, which is not hardened against floating-point attacks.",
    "Each row is assumed to describe a different person.",
    "The web version offers private training only, and was tested in Chrome only."
  ],
  next: [
    "Spend part of the privacy budget on noisy column statistics and release only categories that pass a noisy count threshold.",
    "Add a marginal-based private synthesiser, which usually suits small tables better than a GAN.",
    "Replace floating-point Gaussian noise with a discrete Gaussian mechanism."
  ],
  demo: "https://private-data-generator.vercel.app/",
  srs: "/assets/srs/private-data-generator-srs.pdf",
  webNote: "The web version runs a JavaScript port of the private DP-GAN entirely in your browser. The original Python app's non-private CTGAN mode is not included."
};
