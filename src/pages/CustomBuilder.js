import React, { useState, useEffect } from "react";
import "../styles/CustomBuilder.css";
import { Link, useLocation } from "react-router-dom";
import { pcComponents } from "../data/pcComponents";
import BuildIcon from "@mui/icons-material/Build";
import BoltIcon from "@mui/icons-material/Bolt";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";
import RestartAltIcon from "@mui/icons-material/RestartAlt";
import BookmarkAddedIcon from "@mui/icons-material/BookmarkAdded";
import api from "../api";

// Helper to match an AI-generated part name to an item ID in pcComponents
const findComponentIdByName = (list, targetName) => {
  if (!targetName || !Array.isArray(list)) return "";
  const normalize = (str) => str.toLowerCase().replace(/[^a-z0-9]/g, "");
  const target = normalize(targetName);

  // 1. Exact normalized match
  const exact = list.find((item) => normalize(item.name) === target);
  if (exact) return exact.id;

  // 2. Partial match (AI name includes catalog name or vice versa)
  const partial = list.find((item) => {
    const itemNorm = normalize(item.name);
    return target.includes(itemNorm) || itemNorm.includes(target);
  });
  return partial ? partial.id : "";
};

function CustomBuilder() {
  const location = useLocation();
  const savedDraft = JSON.parse(
    sessionStorage.getItem("digitlyBuilderDraft") || "{}",
  );

  const [selectedCpuId, setSelectedCpuId] = useState(savedDraft.cpu || "");
  const [selectedMoboId, setSelectedMoboId] = useState(savedDraft.mobo || "");
  const [selectedRamId, setSelectedRamId] = useState(savedDraft.ram || "");
  const [selectedGpuId, setSelectedGpuId] = useState(savedDraft.gpu || "");
  const [selectedStorageId, setSelectedStorageId] = useState(
    savedDraft.storage || "",
  );
  const [selectedPsuId, setSelectedPsuId] = useState(savedDraft.psu || "");
  const [saveMessage, setSaveMessage] = useState("");

  // Check if a user session exists
  const currentUser = JSON.parse(localStorage.getItem("digitlyUser") || "null");

  // Auto-populate dropdowns when transferred from AI Advisor
  useEffect(() => {
    const incomingParts =
      location.state?.aiBuild ||
      JSON.parse(localStorage.getItem("pendingAiBuild") || "null");

    if (!incomingParts || !Array.isArray(incomingParts)) return;

    let matchedCount = 0;

    incomingParts.forEach((part) => {
      const role = (part.role || "").toLowerCase();
      const name = part.name || "";

      if (role.includes("cpu") || role.includes("processor")) {
        const id = findComponentIdByName(pcComponents.cpus, name);
        if (id) {
          setSelectedCpuId(id);
          matchedCount++;
        }
      } else if (role.includes("mobo") || role.includes("motherboard")) {
        const id = findComponentIdByName(pcComponents.motherboards, name);
        if (id) {
          setSelectedMoboId(id);
          matchedCount++;
        }
      } else if (role.includes("ram") || role.includes("memory")) {
        const id = findComponentIdByName(pcComponents.ram, name);
        if (id) {
          setSelectedRamId(id);
          matchedCount++;
        }
      } else if (
        role.includes("gpu") ||
        role.includes("graphics") ||
        role.includes("video")
      ) {
        const id = findComponentIdByName(pcComponents.gpus, name);
        if (id) {
          setSelectedGpuId(id);
          matchedCount++;
        }
      } else if (
        role.includes("storage") ||
        role.includes("ssd") ||
        role.includes("nvme")
      ) {
        const id = findComponentIdByName(pcComponents.storage, name);
        if (id) {
          setSelectedStorageId(id);
          matchedCount++;
        }
      } else if (role.includes("psu") || role.includes("power")) {
        const id = findComponentIdByName(pcComponents.psus, name);
        if (id) {
          setSelectedPsuId(id);
          matchedCount++;
        }
      }
    });

    if (matchedCount > 0) {
      setSaveMessage(
        `AI build transferred! (${matchedCount}/${incomingParts.length} parts matched)`,
      );
      setTimeout(() => setSaveMessage(""), 4500);
    }

    // Clear pending build so future refreshes don't overwrite manual edits
    localStorage.removeItem("pendingAiBuild");
  }, [location.state]);

  // Keep selections saved across route changes
  useEffect(() => {
    sessionStorage.setItem(
      "digitlyBuilderDraft",
      JSON.stringify({
        cpu: selectedCpuId,
        mobo: selectedMoboId,
        ram: selectedRamId,
        gpu: selectedGpuId,
        storage: selectedStorageId,
        psu: selectedPsuId,
      }),
    );
  }, [
    selectedCpuId,
    selectedMoboId,
    selectedRamId,
    selectedGpuId,
    selectedStorageId,
    selectedPsuId,
  ]);

  // Resolve full objects from selected IDs
  const selectedCpu = pcComponents.cpus.find((c) => c.id === selectedCpuId);
  const selectedMobo = pcComponents.motherboards.find(
    (m) => m.id === selectedMoboId,
  );
  const selectedRam = pcComponents.ram.find((r) => r.id === selectedRamId);
  const selectedGpu = pcComponents.gpus.find((g) => g.id === selectedGpuId);
  const selectedStorage = pcComponents.storage.find(
    (s) => s.id === selectedStorageId,
  );
  const selectedPsu = pcComponents.psus.find((p) => p.id === selectedPsuId);

  // Compatibility filtering
  const compatibleMotherboards = selectedCpu
    ? pcComponents.motherboards.filter((m) => m.socket === selectedCpu.socket)
    : pcComponents.motherboards;

  const compatibleRam = selectedMobo
    ? pcComponents.ram.filter((r) => r.ramType === selectedMobo.ramType)
    : pcComponents.ram;

  // Estimated system wattage + 150W safe headroom
  const estimatedWattage =
    (selectedCpu?.wattage || 0) +
    (selectedGpu?.wattage || 0) +
    (selectedCpu || selectedGpu ? 75 : 0);

  const recommendedPsuWatts = estimatedWattage > 0 ? estimatedWattage + 150 : 0;

  const compatiblePsus =
    recommendedPsuWatts > 0
      ? pcComponents.psus.filter((p) => p.maxWattage >= recommendedPsuWatts)
      : pcComponents.psus;

  // Handle CPU change and auto-clear incompatible motherboard/RAM
  const handleCpuChange = (newCpuId) => {
    setSelectedCpuId(newCpuId);
    const newCpu = pcComponents.cpus.find((c) => c.id === newCpuId);
    if (newCpu && selectedMobo && selectedMobo.socket !== newCpu.socket) {
      setSelectedMoboId("");
      setSelectedRamId("");
    }
  };

  // Handle Motherboard change and auto-clear incompatible RAM
  const handleMoboChange = (newMoboId) => {
    setSelectedMoboId(newMoboId);
    const newMobo = pcComponents.motherboards.find((m) => m.id === newMoboId);
    if (newMobo && selectedRam && selectedRam.ramType !== newMobo.ramType) {
      setSelectedRamId("");
    }
  };

  // Handle GPU change and auto-clear underpowered PSU
  const handleGpuChange = (newGpuId) => {
    setSelectedGpuId(newGpuId);
    const newGpu = pcComponents.gpus.find((g) => g.id === newGpuId);
    const newRequired =
      (selectedCpu?.wattage || 0) + (newGpu?.wattage || 0) + 225;
    if (selectedPsu && selectedPsu.maxWattage < newRequired) {
      setSelectedPsuId("");
    }
  };

  const handleReset = () => {
    setSelectedCpuId("");
    setSelectedMoboId("");
    setSelectedRamId("");
    setSelectedGpuId("");
    setSelectedStorageId("");
    setSelectedPsuId("");
    setSaveMessage("");
    sessionStorage.removeItem("digitlyBuilderDraft");
  };

  const handleSaveBuild = async () => {
    if (!currentUser) return;
    try {
      await api.post("/builds", {
        user_id: currentUser.id,
        build_name: `${selectedCpu?.name || "Custom"} Rig`,
        cpu_id: selectedCpuId || null,
        mobo_id: selectedMoboId || null,
        ram_id: selectedRamId || null,
        gpu_id: selectedGpuId || null,
        storage_id: selectedStorageId || null,
        psu_id: selectedPsuId || null,
        total_price: totalPrice,
      });
      setSaveMessage("Build saved to your Digitly TC database account!");
    } catch (err) {
      setSaveMessage(err.response?.data?.error || "Failed to save build.");
    }
    setTimeout(() => setSaveMessage(""), 3500);
  };

  const totalPrice =
    (selectedCpu?.price || 0) +
    (selectedMobo?.price || 0) +
    (selectedRam?.price || 0) +
    (selectedGpu?.price || 0) +
    (selectedStorage?.price || 0) +
    (selectedPsu?.price || 0);

  const isBuildComplete =
    selectedCpu &&
    selectedMobo &&
    selectedRam &&
    selectedGpu &&
    selectedStorage &&
    selectedPsu;

  const buildSummaryText = [
    selectedCpu ? `CPU: ${selectedCpu.name}` : null,
    selectedMobo ? `Motherboard: ${selectedMobo.name}` : null,
    selectedRam ? `RAM: ${selectedRam.name}` : null,
    selectedGpu ? `GPU: ${selectedGpu.name}` : null,
    selectedStorage ? `Storage: ${selectedStorage.name}` : null,
    selectedPsu ? `PSU: ${selectedPsu.name}` : null,
    totalPrice > 0 ? `Estimated Parts Total: $${totalPrice}` : null,
  ]
    .filter(Boolean)
    .join("\n");

  return (
    <div className="builderPage">
      <section className="builderHeader">
        <span className="sectionTag">COMPATIBILITY-LOCKED CONFIGURATOR</span>
        <h1>
          Custom <span className="blueHighlight">PC Builder</span>
        </h1>
        <p>
          Select your components step-by-step. Dropdown options automatically
          filter by CPU socket, DDR memory generation, and PSU wattage headroom.
        </p>
      </section>

      <section className="builderGrid">
        {/* Left Column: Dropdown Selectors */}
        <div className="builderSelectorsCard">
          <div className="selectorGroup">
            <label htmlFor="cpuSelect">
              1. Processor (CPU)
              {selectedCpu && (
                <span className="compatBadge">{selectedCpu.socket}</span>
              )}
            </label>
            <select
              id="cpuSelect"
              value={selectedCpuId}
              onChange={(e) => handleCpuChange(e.target.value)}
            >
              <option value="">-- Choose a CPU --</option>
              {pcComponents.cpus.map((cpu) => (
                <option key={cpu.id} value={cpu.id}>
                  {cpu.name} ({cpu.socket} • {cpu.wattage}W) — ${cpu.price}
                </option>
              ))}
            </select>
          </div>

          <div className="selectorGroup">
            <label htmlFor="moboSelect">
              2. Motherboard
              {selectedCpu && (
                <span className="compatBadge">
                  Filtered for {selectedCpu.socket}
                </span>
              )}
            </label>
            <select
              id="moboSelect"
              value={selectedMoboId}
              onChange={(e) => handleMoboChange(e.target.value)}
            >
              <option value="">
                {selectedCpu
                  ? `-- Choose a ${selectedCpu.socket} Motherboard --`
                  : "-- Choose a Motherboard --"}
              </option>
              {compatibleMotherboards.map((mb) => (
                <option key={mb.id} value={mb.id}>
                  {mb.name} ({mb.socket} • {mb.ramType}) — ${mb.price}
                </option>
              ))}
            </select>
          </div>

          <div className="selectorGroup">
            <label htmlFor="ramSelect">
              3. Memory (RAM)
              {selectedMobo && (
                <span className="compatBadge">
                  Filtered for {selectedMobo.ramType}
                </span>
              )}
            </label>
            <select
              id="ramSelect"
              value={selectedRamId}
              onChange={(e) => setSelectedRamId(e.target.value)}
            >
              <option value="">
                {selectedMobo
                  ? `-- Choose ${selectedMobo.ramType} Memory --`
                  : "-- Choose Memory --"}
              </option>
              {compatibleRam.map((r) => (
                <option key={r.id} value={r.id}>
                  {r.name} — ${r.price}
                </option>
              ))}
            </select>
          </div>

          <div className="selectorGroup">
            <label htmlFor="gpuSelect">
              4. Graphics Card (GPU)
              {selectedGpu && (
                <span className="compatBadge">{selectedGpu.wattage}W TDP</span>
              )}
            </label>
            <select
              id="gpuSelect"
              value={selectedGpuId}
              onChange={(e) => handleGpuChange(e.target.value)}
            >
              <option value="">-- Choose a Graphics Card --</option>
              {pcComponents.gpus.map((gpu) => (
                <option key={gpu.id} value={gpu.id}>
                  {gpu.name} ({gpu.wattage}W) — ${gpu.price}
                </option>
              ))}
            </select>
          </div>

          <div className="selectorGroup">
            <label htmlFor="storageSelect">5. NVMe SSD Storage</label>
            <select
              id="storageSelect"
              value={selectedStorageId}
              onChange={(e) => setSelectedStorageId(e.target.value)}
            >
              <option value="">-- Choose Primary Storage --</option>
              {pcComponents.storage.map((ssd) => (
                <option key={ssd.id} value={ssd.id}>
                  {ssd.name} — ${ssd.price}
                </option>
              ))}
            </select>
          </div>

          <div className="selectorGroup">
            <label htmlFor="psuSelect">
              6. Power Supply (PSU)
              {recommendedPsuWatts > 0 && (
                <span className="compatBadge">
                  Min {recommendedPsuWatts}W Recommended
                </span>
              )}
            </label>
            <select
              id="psuSelect"
              value={selectedPsuId}
              onChange={(e) => setSelectedPsuId(e.target.value)}
            >
              <option value="">
                {recommendedPsuWatts > 0
                  ? `-- Choose ${recommendedPsuWatts}W+ PSU --`
                  : "-- Choose a Power Supply --"}
              </option>
              {compatiblePsus.map((psu) => (
                <option key={psu.id} value={psu.id}>
                  {psu.name} — ${psu.price}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Right Column: Live Build Summary & Wattage Card */}
        <div className="builderSummaryCard">
          <div className="summaryHeaderRow">
            <h2>Build Summary</h2>
            <button
              type="button"
              className="resetBuildBtn"
              onClick={handleReset}
            >
              <RestartAltIcon style={{ fontSize: 18 }} />
              Clear All
            </button>
          </div>

          <div className="wattageBox">
            <BoltIcon style={{ color: "#2563eb", fontSize: 22 }} />
            <div>
              <span className="wattageLabel">Estimated Peak Load</span>
              <strong>{estimatedWattage} W</strong>
            </div>
          </div>

          <ul className="summaryList">
            <li>
              <span>CPU</span>
              <strong>{selectedCpu ? selectedCpu.name : "Not selected"}</strong>
            </li>
            <li>
              <span>Motherboard</span>
              <strong>
                {selectedMobo ? selectedMobo.name : "Not selected"}
              </strong>
            </li>
            <li>
              <span>RAM</span>
              <strong>{selectedRam ? selectedRam.name : "Not selected"}</strong>
            </li>
            <li>
              <span>GPU</span>
              <strong>{selectedGpu ? selectedGpu.name : "Not selected"}</strong>
            </li>
            <li>
              <span>Storage</span>
              <strong>
                {selectedStorage ? selectedStorage.name : "Not selected"}
              </strong>
            </li>
            <li>
              <span>Power Supply</span>
              <strong>{selectedPsu ? selectedPsu.name : "Not selected"}</strong>
            </li>
          </ul>

          {isBuildComplete && (
            <div className="compatVerifiedBanner">
              <CheckCircleIcon style={{ fontSize: 20, color: "#2563eb" }} />
              <span>100% Socket, RAM & Wattage Verified</span>
            </div>
          )}

          <div className="totalPriceRow">
            <span>Estimated Total</span>
            <span className="totalPriceValue">${totalPrice}</span>
          </div>

          <Link
            to="/contact"
            state={{
              category: "Custom PC Build",
              title: `Custom Build Quote ($${totalPrice})\n${buildSummaryText}`,
            }}
            className="bookBuildBtn"
          >
            <BuildIcon style={{ fontSize: 18 }} />
            Send Build to Digitly TC
          </Link>
          {currentUser && (
            <button
              type="button"
              className="saveBuildBtn"
              onClick={handleSaveBuild}
              disabled={totalPrice === 0}
            >
              <BookmarkAddedIcon style={{ fontSize: 18 }} />
              Save Build to Account
            </button>
          )}

          {saveMessage && <p className="saveSuccessText">{saveMessage}</p>}
        </div>
      </section>
    </div>
  );
}

export default CustomBuilder;
