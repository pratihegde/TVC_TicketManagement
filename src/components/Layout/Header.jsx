import { useState } from "react";
import { avatarOptions } from "../../data/teamMembers";
import { useUserContext } from "../../context/UserContext";
import Avatar from "../UI/Avatar";
import Button from "../UI/Button";
import Modal from "../UI/Modal";

const Header = ({ onCreateClick }) => {
  const {
    members,
    memberMap,
    currentUserId,
    setCurrentUserId,
    getMemberProfile,
    updateMemberProfile,
    addMember,
    removeMember,
    theme,
    toggleTheme
  } = useUserContext();
  const [membersOpen, setMembersOpen] = useState(false);
  const [newMemberName, setNewMemberName] = useState("");
  const currentUser = memberMap[currentUserId];
  const currentProfile = getMemberProfile(currentUserId);

  return (
    <>
      <header className="glass-panel mb-4 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-white/70 p-4 shadow-soft">
        <div className="flex items-center gap-3">
          <Avatar name={currentUser?.name || "Guest"} avatar={currentProfile.avatar} />
          <div>
            <p className="text-xs uppercase tracking-wide text-forest/60">Current member</p>
            <p className="font-semibold text-forest">{currentUser?.name || "Select a name"}</p>
            <p className="text-xs text-forest/70">{currentProfile.role || "Role not set"}</p>
          </div>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <button
            onClick={toggleTheme}
            className="rounded-xl border border-forest/20 bg-white px-3 py-2 text-sm font-semibold text-forest outline-none transition hover:bg-forest/10"
          >
            {theme === "dark" ? "Light Theme" : "Dark Theme"}
          </button>
          <button
            onClick={() => setMembersOpen(true)}
            className="rounded-xl border border-forest/20 bg-white px-3 py-2 text-sm font-semibold text-forest outline-none transition hover:bg-forest/10"
          >
            Manage Users
          </button>
          <select
            className="rounded-xl border border-forest/20 bg-white px-3 py-2 text-sm text-forest outline-none focus:border-forest"
            value={currentUserId}
            onChange={(event) => setCurrentUserId(event.target.value)}
          >
            {members.map((member) => (
              <option key={member.id} value={member.id}>
                {member.name}
              </option>
            ))}
          </select>
          <input
            value={currentProfile.role}
            onChange={(event) => updateMemberProfile(currentUserId, { role: event.target.value })}
            placeholder="Role"
            className="rounded-xl border border-forest/20 bg-white px-3 py-2 text-sm text-forest outline-none focus:border-forest"
          />
          <select
            className="rounded-xl border border-forest/20 bg-white px-3 py-2 text-sm text-forest outline-none focus:border-forest"
            value={currentProfile.avatar}
            onChange={(event) => updateMemberProfile(currentUserId, { avatar: event.target.value })}
          >
            {avatarOptions.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
          <Button onClick={onCreateClick}>New Ticket</Button>
        </div>
      </header>
      <Modal title="Manage Users" open={membersOpen} onClose={() => setMembersOpen(false)}>
        <div className="space-y-3">
          <div className="flex gap-2">
            <input
              value={newMemberName}
              onChange={(event) => setNewMemberName(event.target.value)}
              placeholder="Add new member name"
              className="w-full rounded-xl border border-forest/20 bg-white px-3 py-2 text-sm text-forest outline-none focus:border-forest"
            />
            <Button
              onClick={() => {
                const createdId = addMember(newMemberName);
                if (createdId) {
                  setCurrentUserId(createdId);
                  setNewMemberName("");
                }
              }}
            >
              Add
            </Button>
          </div>
          <div className="space-y-2">
            {members.map((member) => (
              <div key={member.id} className="flex items-center justify-between rounded-xl bg-white/80 p-3">
                <div className="flex items-center gap-3">
                  <Avatar name={member.name} avatar={getMemberProfile(member.id).avatar} size="sm" />
                  <div>
                    <p className="text-sm font-semibold text-forest">{member.name}</p>
                    <p className="text-xs text-forest/70">{getMemberProfile(member.id).role || "Role not set"}</p>
                  </div>
                </div>
                <button
                  onClick={() => removeMember(member.id)}
                  disabled={members.length === 1}
                  className="rounded-lg border border-red-200 px-2 py-1 text-xs font-semibold text-red-700 disabled:opacity-50"
                >
                  Remove
                </button>
              </div>
            ))}
          </div>
          <p className="text-xs text-forest/65">Everyone has equal visibility and access across tickets.</p>
        </div>
      </Modal>
    </>
  );
};

export default Header;
