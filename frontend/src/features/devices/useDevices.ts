import { useContext, useEffect, useState } from "react";
import { fetchDevices } from "./api";
import sortDevices from "./utils/sortDevices";
import { DeviceProps, SortMethods } from "./types";
import { useRouter } from "next/navigation";

export function useDevices() {
  const [devices, setDevices] = useState<DeviceProps[]>([]);
  const [sortBy, setSortBy] = useState<SortMethods>(SortMethods.byLastSeen);
  const [inputValue, setInputValue] = useState<string>("highest");
  const [apply, setApply] = useState(false);
  const [isBuffering, setIsBuffering] = useState<boolean>(true);

  const router = useRouter();

  const loadDevices = async () => {
    const { data, status } = await fetchDevices();

    if (status === 401) {
      router.push("/auth");
      return;
    }

    const devicesWithDates = data.map((device: DeviceProps) => ({
      ...device,
      firstSeen: new Date(device.firstSeen),
      lastSeen: new Date(device.lastSeen),
    }));

    const sortedDevices = sortDevices(devicesWithDates, sortBy, inputValue);

    setDevices(sortedDevices);
    setIsBuffering(false);
  };

  function toggleApply() {
    setApply((current) => !current);
  }
  function handleSortChange(event: React.ChangeEvent<HTMLSelectElement>) {
    setSortBy(event.target.value as SortMethods);
    setInputValue("");
  }

  function handleInputChange(
    event: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) {
    setInputValue(event.target.value);
  }

  function handleApplyKey(event: KeyboardEvent) {
    if (event.key === "Enter") {
      toggleApply();
    }
  }

  useEffect(() => {
    loadDevices();
  }, [apply]);

  useEffect(() => {
    document.addEventListener("keydown", handleApplyKey);

    return () => {
      document.removeEventListener("keydown", handleApplyKey);
    };
  });

  return {
    handleApplyKey,
    isBuffering,
    handleSortChange,
    handleInputChange,
    toggleApply,
    loadDevices,
    devices,
    sortBy,
    apply,
    inputValue,
  };
}
