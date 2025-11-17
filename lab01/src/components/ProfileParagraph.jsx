function ProfileParagraph({ label, title }) {
  return (
    <div className="mb-3">
      <strong className="text-primary">{label}:</strong>
      <p className="text-muted mb-0">{title}</p>
    </div>
  );
}

export default ProfileParagraph;
