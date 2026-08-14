import { useContext } from "react";
import { SettingsContext } from "../context/SettingsContext";

const useSettings = () => useContext(SettingsContext);

export { useSettings };
export default useSettings;