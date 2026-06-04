import "./DiagnosticList.css";
import type { Patient } from "../../types/patient";

interface DiagnosticListProps {
  patient: Patient | null;
}

function DiagnosticList({ patient }: DiagnosticListProps) {
  if (!patient) return null;

  return (
    <div className="diagnostic-list">
      <h2>Diagnostic List</h2>

      <div className="table-container">
        <table>
          <thead>
            <tr>
              <th>Problem/Diagnosis</th>
              <th>Description</th>
              <th>Status</th>
            </tr>
          </thead>

          <tbody>
            {patient.diagnostic_list.map((item) => (
              <tr key={item.name}>
                <td>{item.name}</td>
                <td>{item.description}</td>
                <td>{item.status}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default DiagnosticList;