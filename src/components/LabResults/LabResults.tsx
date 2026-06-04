import "./LabResults.css";
import type { Patient } from "../../types/patient";
import downloadIcon from "../../assets/download.svg";
interface LabResultsProps {
  patient: Patient | null;
}

function LabResults({ patient }: LabResultsProps) {
  if (!patient) return null;

  return (
    <div className="lab-results">
      <h2>Lab Results</h2>

      {patient.lab_results.map((result) => (
  <div
    key={result}
    className="lab-item"
  >
    <div className="lab-item">
    <span>{result}</span>

    <img
      src={downloadIcon}
      alt="Download"
      className="download-icon"
    />
    </div>
  </div>
))}
    </div>
  );
}

export default LabResults;