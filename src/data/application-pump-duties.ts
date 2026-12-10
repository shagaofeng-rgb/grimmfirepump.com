type Duty = { title: string; note: string; models: string[] };

const byApplication: Record<string, Duty[]> = {
  "industrial-plant-fire-protection": [
    {
      title: "Process-liquid transfer",
      note: "These are plant process pumps, not fire-water pumps. Check the liquid, temperature and wetted materials before selecting a model.",
      models: ["cq-stainless-steel-magnetic-drive-pump", "cqf-plastic-magnetic-drive-pump", "mp-magnetic-drive-centrifugal-pump", "zcq-self-priming-stainless-steel-magnetic-drive-pump"],
    },
    {
      title: "Wastewater and sludge handling",
      note: "For sludge or viscous process liquids, specify the solids content and viscosity separately from the plant's fire-water duty.",
      models: ["g-series-single-screw-pump"],
    },
  ],
  "oil-gas-fire-pump-package": [
    {
      title: "Fire-water intake",
      note: "For a long-shaft arrangement, check the lowest water level, installation depth and required fire-water duty.",
      models: ["diesel-engine-long-shaft-fire-pump"],
    },
    {
      title: "Oil transfer",
      note: "Oil transfer is a separate service from firefighting. Confirm fluid properties and site requirements before selection.",
      models: ["cyz-a-self-priming-centrifugal-pump"],
    },
  ],
  "power-plant-fire-pump-system": [
    {
      title: "Station circulating water",
      note: "For utility water circulation, review the flow, head and suction conditions independently of the fire-protection system.",
      models: ["double-suction-split-case-pump"],
    },
  ],
  "warehouse-fire-protection": [
    {
      title: "Diesel fire-water supply",
      note: "Where the approved sprinkler design specifies a diesel driver, check the required duty, skid layout and ventilation.",
      models: ["skid-mounted-diesel-engine-fire-pump-set"],
    },
  ],
};

export function productDuties(application: string) {
  return Object.hasOwn(byApplication, application) ? byApplication[application] : [];
}

export function applicationForModel(slug: string) {
  for (const [application, duties] of Object.entries(byApplication)) {
    const duty = duties.find((entry) => entry.models.includes(slug));
    if (duty) return { application, title: duty.title };
  }
}
