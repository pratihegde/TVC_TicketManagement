import { createContext, useContext, useEffect, useMemo } from "react";
import { useLocalStorage } from "../hooks/useLocalStorage";
import { avatarOptions, createMemberMap, defaultTeamMembers } from "../data/teamMembers";

const UserContext = createContext(null);

const buildDefaultProfiles = (members) =>
  members.reduce((profiles, member) => {
    profiles[member.id] = { role: "", avatar: avatarOptions[0] };
    return profiles;
  }, {});

export const UserProvider = ({ children }) => {
  const [members, setMembers] = useLocalStorage("tvc-members", defaultTeamMembers);
  const [currentUserId, setCurrentUserId] = useLocalStorage("tvc-current-user", "");
  const [memberProfiles, setMemberProfiles] = useLocalStorage("tvc-member-profiles", buildDefaultProfiles(members));
  const [theme, setTheme] = useLocalStorage("tvc-theme", "light");

  useEffect(() => {
    const root = document.documentElement;
    root.classList.toggle("dark", theme === "dark");
  }, [theme]);

  const updateMemberProfile = (memberId, updates) => {
    const defaults = buildDefaultProfiles(members);
    setMemberProfiles((prev) => ({
      ...prev,
      [memberId]: {
        ...(defaults[memberId] || { role: "", avatar: avatarOptions[0] }),
        ...(prev[memberId] || {}),
        ...updates
      }
    }));
  };

  const addMember = (name) => {
    const normalizedName = name.trim();
    if (!normalizedName) {
      return null;
    }

    const memberId = normalizedName.toLowerCase().replace(/[^a-z0-9]+/g, "-");
    const id = members.some((member) => member.id === memberId) ? `${memberId}-${Date.now()}` : memberId;
    const nextMember = { id, name: normalizedName };
    setMembers((prev) => [...prev, nextMember]);
    setMemberProfiles((prev) => ({
      ...prev,
      [id]: { role: "", avatar: avatarOptions[0] }
    }));
    return id;
  };

  const removeMember = (memberId) => {
    if (members.length <= 1) {
      return false;
    }
    setMembers((prev) => prev.filter((member) => member.id !== memberId));
    setMemberProfiles((prev) => {
      const next = { ...prev };
      delete next[memberId];
      return next;
    });
    if (currentUserId === memberId) {
      const fallbackId = members.find((member) => member.id !== memberId)?.id || "";
      setCurrentUserId(fallbackId);
    }
    return true;
  };

  const memberMap = useMemo(() => createMemberMap(members), [members]);

  const getMemberProfile = useMemo(
    () => (memberId) => memberProfiles[memberId] || { role: "", avatar: avatarOptions[0] },
    [memberProfiles]
  );

  const toggleTheme = () => setTheme((prev) => (prev === "dark" ? "light" : "dark"));

  return (
    <UserContext.Provider
      value={{
        members,
        memberMap,
        currentUserId,
        setCurrentUserId,
        memberProfiles,
        updateMemberProfile,
        getMemberProfile,
        addMember,
        removeMember,
        theme,
        toggleTheme
      }}
    >
      {children}
    </UserContext.Provider>
  );
};

export const useUserContext = () => {
  const context = useContext(UserContext);
  if (!context) {
    throw new Error("useUserContext must be used inside UserProvider");
  }
  return context;
};
