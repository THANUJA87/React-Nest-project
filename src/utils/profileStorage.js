const PROFILE_PREFIX = "marketplace_profile_";

const EMPTY_PROFILE = {
  fullName: "",
  phone: "",
  city: "",
  address: "",
};

function profileKey(userEmail) {
  return `${PROFILE_PREFIX}${String(userEmail || "").toLowerCase()}`;
}

export function loadProfile(userEmail) {
  if (!userEmail) return { ...EMPTY_PROFILE };
  try {
    const raw = localStorage.getItem(profileKey(userEmail));
    if (!raw) return { ...EMPTY_PROFILE };
    const parsed = JSON.parse(raw);
    return {
      fullName: typeof parsed.fullName === "string" ? parsed.fullName : "",
      phone: typeof parsed.phone === "string" ? parsed.phone : "",
      city: typeof parsed.city === "string" ? parsed.city : "",
      address: typeof parsed.address === "string" ? parsed.address : "",
    };
  } catch {
    return { ...EMPTY_PROFILE };
  }
}

export function saveProfile(userEmail, profile) {
  if (!userEmail) return false;
  localStorage.setItem(
    profileKey(userEmail),
    JSON.stringify({
      fullName: profile.fullName?.trim() || "",
      phone: profile.phone?.trim() || "",
      city: profile.city?.trim() || "",
      address: profile.address?.trim() || "",
    })
  );
  return true;
}
