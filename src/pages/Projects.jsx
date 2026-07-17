const PAGE_BG = '#f3ead8'
const CARD_BG = '#fbf6ec'
const TEXT_PRIMARY = '#5b4a63'
const TEXT_SECONDARY = '#8a7a94'
const ACCENT_MINT = '#6f9c81'
const TAG_BG = '#eee2c8'

// Add new projects here, each gets its own card with the same
// problem / solution / tech / outcome / impact breakdown.
const PROJECTS = [
  {
    id: 1,
    title: 'MosqDetect',
    subtitle: 'Smart Drone Surveillance for Mosquito Vector Analysis',
    tech: [
      'Python',
      'YOLOv8',
      'OpenCV',
      'PyTorch/TensorFlow',
      'Semantic Segmentation',
      'DBSCAN (Scikit-learn)',
      'Folium / QGIS / GeoPandas',
      'Roboflow / LabelImg',
    ],
    problem:
      'Mosquito-borne diseases like dengue, malaria, and chikungunya remain a major public health risk, especially in dense urban regions. Traditional vector surveillance relies on manual field inspection (checking tires, drains, tanks, and containers by hand), which is slow, labor-intensive, limited in coverage, and offers no geospatial intelligence to help authorities prioritize which areas to act on first.',
    solution:
      "MosqDetect is an AI-driven surveillance system that replaces manual inspection with drone-based imaging and computer vision. It automatically detects mosquitoes, mosquito swarms, and breeding-site containers in aerial and ground-level photos, flags stagnant water even when it's not sitting in an obvious container, and plots every detection on a geotagged map so health authorities can see exactly where the risk is concentrated.",
    howUsed: [
      'Trained a YOLOv8 object detection model to identify mosquitoes, mosquito swarms, and five breeding-container subclasses (tires, bottles, drainage inlets, coconut shells, vases) from drone and ground-level images, using LabelImg and Roboflow for annotation and dataset management.',
      'Built a semantic segmentation module to detect stagnant water surfaces directly, so the system still flags risk even when no container is visible in frame.',
      'Fused detection and segmentation outputs into a single risk representation, then used OpenCV for image preprocessing (resizing, normalization, noise reduction) to standardize input quality across devices.',
      'Parsed EXIF metadata from each image to extract GPS coordinates, altitude, and timestamp, binding every detection to a precise real-world location.',
      'Applied DBSCAN clustering (Scikit-learn) to group nearby detections into hotspots, then rendered them as interactive heatmaps using Folium, QGIS, and GeoPandas for municipal-style geospatial reporting.',
    ],
    outcome:
      "Delivered a working end-to-end pipeline, from raw drone image to geotagged hotspot heatmap. The YOLOv8 model reached its strongest performance on breeding-site containers (mAP@0.5 of 0.385, precision climbing to 0.85-1.00 at higher confidence thresholds), with stable loss convergence and no overfitting across training and validation. Detection held up across cluttered outdoor scenes, varied lighting, and partial occlusion, though the smallest class, individual mosquitoes, remained the hardest to detect reliably given their size.",
    impact:
      'A system like this cuts down the manual labor municipal vector-control teams spend walking door to door, while extending coverage to rooftops, construction sites, and other spots inspectors rarely reach. Instead of reacting after an outbreak is reported, authorities get a live, prioritized map of where breeding risk is concentrated, turning surveillance into something proactive. The modular pipeline is also a natural foundation for future work: IoT sensor integration, predictive outbreak modeling, and real-time drone deployment as part of broader smart-city public health infrastructure.',
  },
]

function ListBlock({ label, items }) {
  return (
    <div>
      <div className="text-xs font-semibold tracking-wide uppercase" style={{ color: TEXT_PRIMARY }}>
        {label}
      </div>
      <ul className="mt-1.5 max-w-2xl list-disc space-y-1.5 pl-5 text-sm leading-relaxed" style={{ color: TEXT_SECONDARY }}>
        {items.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    </div>
  )
}

function TextBlock({ label, text }) {
  return (
    <div>
      <div className="text-xs font-semibold tracking-wide uppercase" style={{ color: TEXT_PRIMARY }}>
        {label}
      </div>
      <p className="mt-1.5 max-w-2xl text-sm leading-relaxed" style={{ color: TEXT_SECONDARY }}>
        {text}
      </p>
    </div>
  )
}

function ProjectCard({ project }) {
  return (
    <article
      className="flex flex-col gap-6 rounded-3xl p-8 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl sm:p-12"
      style={{ backgroundColor: CARD_BG }}
    >
      <div>
        <h2 className="text-2xl font-semibold" style={{ color: TEXT_PRIMARY }}>
          {project.title}
        </h2>
        <p className="mt-1 text-base font-medium" style={{ color: ACCENT_MINT }}>
          {project.subtitle}
        </p>

        <div className="mt-4 flex flex-wrap gap-2">
          {project.tech.map((item) => (
            <span
              key={item}
              className="rounded-full px-3 py-1 text-xs font-medium"
              style={{ backgroundColor: TAG_BG, color: TEXT_PRIMARY }}
            >
              {item}
            </span>
          ))}
        </div>
      </div>

      <div className="flex flex-col gap-5 border-t pt-5" style={{ borderColor: 'rgba(91,74,99,0.15)' }}>
        <TextBlock label="Problem Statement" text={project.problem} />
        <TextBlock label="My Solution" text={project.solution} />
        <ListBlock label="Tech Used & How I Used It" items={project.howUsed} />
        <TextBlock label="Final Outcome" text={project.outcome} />
        <TextBlock label="Potential Impact" text={project.impact} />
      </div>
    </article>
  )
}

function Projects() {
  return (
    <main className="min-h-screen px-6 pt-28 pb-16" style={{ backgroundColor: PAGE_BG }}>
      <div className="mx-auto max-w-6xl">
        <h1 className="text-3xl font-semibold" style={{ color: TEXT_PRIMARY }}>
          Projects
        </h1>
        <p className="mt-2 text-sm" style={{ color: TEXT_SECONDARY }}>
          Things I've built, end to end.
        </p>

        <div className="mt-10 flex flex-col gap-6">
          {PROJECTS.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
      </div>
    </main>
  )
}

export default Projects
