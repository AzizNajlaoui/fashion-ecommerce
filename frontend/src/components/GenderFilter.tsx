import { useFilterStore } from "@/store/useFiltersStore";
import { Button } from "./ui/button";
import type { Gender } from "@/ts/types";

const gendersList: Gender[] = ["", "mens", "womens", "kids"];

export default function GenderFilter() {
  const filters = useFilterStore((state) => state.filters);
  const setFilterField = useFilterStore((state) => state.setFilterField);
  const genders = gendersList.map((gender) => {
    return (
      <Button
        key={gender}
        onClick={() => setFilterField("gender", gender)}
        variant={filters.gender == gender ? "secondary" : "ghost"}
      >
        {gender == "" ? "all" : gender}
      </Button>
    );
  });
  return <div className="flex gap-2 flex-wrap">{genders}</div>;
}
