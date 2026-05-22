import { useState } from "react";
import { uploadResume, generateRecommendation } from "../services/api";

export default function UploadResume({ userId }) {
  const [file, setFile] = useState(null);
  const [skills, setSkills] = useState([]);
  const [roles, setRoles] = useState([]);

  const handleUpload = async () => {
    if (!file) return;

    const res = await uploadResume(userId, file);
    setSkills(res.skills || []);

    const rec = await generateRecommendation(userId);
    setRoles(rec.recommended_roles || []);
  };

  return (
    <div>
      <input type="file" onChange={e => setFile(e.target.files[0])} />
      <button onClick={handleUpload}>Upload</button>

      <ul>{skills.map((s,i)=> <li key={i}>{s}</li>)}</ul>
      <ul>{roles.map((r,i)=> <li key={i}>{r}</li>)}</ul>
    </div>
  );
}
