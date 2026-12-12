import { useMemo, useState } from "react";
import {
  calculateProfileCompletion,
  getStoredProfile,
  logActivity,
  saveStoredProfile,
} from "../services/storage";
import "./Home.css";

function Home() {
  const initialStored = useMemo(() => getStoredProfile(), []);

  const [profile, setProfile] = useState({
    fullName: initialStored.fullName || "",
    email: initialStored.email || "",
    phone: initialStored.phone || "",
    location: initialStored.location || "",
    degree: initialStored.degree || "MCA",
    college: initialStored.college || "",
    graduationYear: initialStored.graduationYear || "",
    careerGoal: initialStored.careerGoal || "Full Stack Developer",
    about: initialStored.about || "",
  });

  const [skills, setSkills] = useState(
    initialStored.skills || [
      "JavaScript",
      "React.js",
      "Node.js",
      "Express.js",
      "MongoDB",
    ]
  );

  const [newSkill, setNewSkill] = useState("");
  const [resume, setResume] = useState(
    initialStored.resumeName ? { name: initialStored.resumeName } : null
  );
  const [saved, setSaved] = useState(false);

  const updateProfile = (e) => {
    const { name, value } = e.target;

    setProfile((prev) => ({
      ...prev,
      [name]: value,
    }));

    setSaved(false);
  };

  const addSkill = (e) => {
    if (e) e.preventDefault();

    const value = newSkill.trim();

    if (
      value &&
      !skills.some((skill) => skill.toLowerCase() === value.toLowerCase())
    ) {
      setSkills((prev) => [...prev, value]);
      setNewSkill("");
      setSaved(false);
    }
  };

  const handleSkillKeyDown = (e) => {
    if (e.key === "Enter") {
      e.preventDefault();
      addSkill();
    }
  };

  const removeSkill = (skillToRemove) => {
    setSkills((prev) => prev.filter((skill) => skill !== skillToRemove));
    setSaved(false);
  };

  const handleResume = (e) => {
    const file = e.target.files[0];

    if (!file) return;

    const allowedTypes = [
      "application/pdf",
      "application/msword",
      "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
    ];

    if (!allowedTypes.includes(file.type)) {
      alert("Please upload a PDF or Word document.");
      e.target.value = "";
      return;
    }

    setResume(file);
    setSaved(false);
  };

  const completion = useMemo(() => {
    return calculateProfileCompletion({
      ...profile,
      skills,
      resumeName: resume?.name || "",
    });
  }, [profile, skills, resume]);

  const handleSave = (e) => {
    e.preventDefault();

    const profileData = {
      ...profile,
      skills,
      resumeName: resume?.name || "",
    };

    saveStoredProfile(profileData);
    logActivity(
      "profile",
      "Updated career profile",
      `${profile.careerGoal} · ${skills.length} skills`
    );

    setSaved(true);
  };

  return (
    <div className="profile-page">
      {/* Page Heading */}
      <div className="profile-heading">
        <div>
          <p className="eyebrow">PERSONAL INFORMATION</p>
          <h1>My Profile</h1>
          <p className="profile-description">
            Manage your professional identity and career information.
          </p>
        </div>

        <button
          type="button"
          className="profile-save-button"
          onClick={handleSave}
        >
          {saved ? "Saved ✓" : "Save Profile"}
        </button>
      </div>

      {/* Profile Overview */}
      <section className="profile-overview">
        <div className="profile-avatar">
          {profile.fullName
            ? profile.fullName.charAt(0).toUpperCase()
            : "U"}
        </div>

        <div className="profile-overview-info">
          <h2>{profile.fullName || "Your Name"}</h2>
          <p>{profile.careerGoal}</p>
          <span>
            {profile.college || "Add your college information"}
          </span>
        </div>

        <div className="profile-completion">
          <div className="completion-header">
            <span>Profile completion</span>
            <strong>{completion}%</strong>
          </div>

          <div className="completion-track">
            <div
              className="completion-fill"
              style={{ width: `${completion}%` }}
            />
          </div>

          <p>Complete your profile to get better AI recommendations.</p>
        </div>
      </section>

      <form onSubmit={handleSave}>
        {/* Personal Details */}
        <section className="profile-section">
          <div className="profile-section-heading">
            <div>
              <h2>Personal Details</h2>
              <p>Your basic contact information.</p>
            </div>
          </div>

          <div className="profile-form-grid">
            <div className="profile-field">
              <label>Full Name</label>
              <input
                name="fullName"
                value={profile.fullName}
                onChange={updateProfile}
                placeholder="Enter your full name"
              />
            </div>

            <div className="profile-field">
              <label>Email Address</label>
              <input
                type="email"
                name="email"
                value={profile.email}
                onChange={updateProfile}
                placeholder="example@email.com"
              />
            </div>

            <div className="profile-field">
              <label>Phone Number</label>
              <input
                type="tel"
                name="phone"
                value={profile.phone}
                onChange={updateProfile}
                placeholder="Enter phone number"
              />
            </div>

            <div className="profile-field">
              <label>Location</label>
              <input
                name="location"
                value={profile.location}
                onChange={updateProfile}
                placeholder="City, State"
              />
            </div>
          </div>
        </section>

        {/* Education */}
        <section className="profile-section">
          <div className="profile-section-heading">
            <div>
              <h2>Education</h2>
              <p>Your academic background.</p>
            </div>
          </div>

          <div className="profile-form-grid">
            <div className="profile-field">
              <label>Degree</label>
              <select
                name="degree"
                value={profile.degree}
                onChange={updateProfile}
              >
                <option value="MCA">MCA</option>
                <option value="BCA">BCA</option>
                <option value="B.Sc Computer Science">
                  B.Sc Computer Science
                </option>
                <option value="B.Tech">B.Tech</option>
                <option value="M.Tech">M.Tech</option>
                <option value="Other">Other</option>
              </select>
            </div>

            <div className="profile-field">
              <label>College / University</label>
              <input
                name="college"
                value={profile.college}
                onChange={updateProfile}
                placeholder="Enter institution name"
              />
            </div>

            <div className="profile-field">
              <label>Graduation Year</label>
              <input
                type="number"
                name="graduationYear"
                value={profile.graduationYear}
                onChange={updateProfile}
                placeholder="e.g. 2027"
              />
            </div>
          </div>
        </section>

        {/* Career Goals */}
        <section className="profile-section">
          <div className="profile-section-heading">
            <div>
              <h2>Career Goals</h2>
              <p>Tell us what you want to achieve.</p>
            </div>
          </div>

          <div className="profile-form-grid">
            <div className="profile-field full-width">
              <label>Target Career Role</label>
              <select
                name="careerGoal"
                value={profile.careerGoal}
                onChange={updateProfile}
              >
                <option value="Full Stack Developer">
                  Full Stack Developer
                </option>
                <option value="Frontend Developer">
                  Frontend Developer
                </option>
                <option value="Backend Developer">
                  Backend Developer
                </option>
                <option value="Data Analyst">
                  Data Analyst
                </option>
                <option value="AI/ML Engineer">
                  AI/ML Engineer
                </option>
                <option value="DevOps Engineer">
                  DevOps Engineer
                </option>
                <option value="Software Engineer">
                  Software Engineer
                </option>
                <option value="AI Engineer">
                  AI Engineer
                </option>
              </select>
            </div>

            <div className="profile-field full-width">
              <label>About Me</label>
              <textarea
                name="about"
                value={profile.about}
                onChange={updateProfile}
                placeholder="Write a short professional introduction..."
                rows="4"
              />
            </div>
          </div>
        </section>

        {/* Technical Skills */}
        <section className="profile-section">
          <div className="profile-section-heading">
            <div>
              <h2>Technical Skills</h2>
              <p>Add the technologies and tools you know.</p>
            </div>
          </div>

          <div className="skills-list">
            {skills.map((skill) => (
              <div className="skill-tag" key={skill}>
                <span>{skill}</span>
                <button
                  type="button"
                  onClick={() => removeSkill(skill)}
                  aria-label={`Remove ${skill}`}
                >
                  ×
                </button>
              </div>
            ))}
          </div>

          <div className="add-skill-form">
            <input
              value={newSkill}
              onChange={(e) => setNewSkill(e.target.value)}
              onKeyDown={handleSkillKeyDown}
              placeholder="Enter a skill (e.g. Python)"
            />

            <button
              type="button"
              className="add-skill-button"
              onClick={addSkill}
            >
              Add Skill
            </button>
          </div>
        </section>

        {/* Resume */}
        <section className="profile-section">
          <div className="profile-section-heading">
            <div>
              <h2>Resume</h2>
              <p>Upload your latest resume for AI analysis.</p>
            </div>
          </div>

          <label className="resume-upload-area">
            <span className="resume-upload-icon">↑</span>

            <strong>{resume ? resume.name : "Upload your resume"}</strong>

            <span>
              {resume ? "File selected successfully" : "PDF or Word document"}
            </span>

            <input
              type="file"
              accept=".pdf,.doc,.docx"
              onChange={handleResume}
            />
          </label>

          {resume && (
            <button
              type="button"
              className="remove-resume"
              onClick={() => {
                setResume(null);
                setSaved(false);
              }}
            >
              Remove resume
            </button>
          )}
        </section>

        {/* Save */}
        <div className="profile-bottom-actions">
          <span>
            {saved
              ? "Your profile has been saved on this device."
              : "Make sure your information is up to date."}
          </span>

          <button type="submit" className="profile-save-button">
            Save Changes
          </button>
        </div>
      </form>
    </div>
  );
}

export default Home;
