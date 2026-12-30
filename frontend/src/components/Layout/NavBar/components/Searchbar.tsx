import type { FormEvent } from "react";
import { Search } from "lucide-react";

interface SearchBarProps {
  value: string;
  onChange: (value: string) => void;
  onSearch: (value: string) => void;
  placeholder?: string;
  className?: string;
}

export function SearchBar({
  value,
  onChange,
  onSearch,
  placeholder = "Search for products, brands and more...",
  className = "",
}: SearchBarProps) {
  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    onSearch(value.trim());
  }

  return (
    <form
      onSubmit={handleSubmit}
      role="search"
      className={`
        flex w-full items-center
        rounded-full border border-[#D8D2BF]
        bg-white
        transition-colors duration-200 ease-in-out
        hover:border-[#718C72]
        focus-within:border-[#2F5D3A]
        ${className}
      `}
    >
      <Search
        size={21}
        strokeWidth={1.9}
        className="ml-5 shrink-0 text-[#5F6B5C]"
      />

      <input
        type="search"
        value={value}
        onChange={(event) => onChange(event.target.value)}
        placeholder={placeholder}
        aria-label="Search products"
        className="
          h-14 min-w-0 flex-1
          bg-transparent px-3
          text-[15px] font-medium text-[#252A24]
          placeholder:font-normal
          placeholder:text-[#858A80]
          outline-none
        "
      />

      <button
        type="submit"
        className="
    mr-1.5 flex h-11 shrink-0
    cursor-pointer items-center justify-center
    rounded-full px-6
    bg-[#2F5D3A]
    text-sm font-semibold text-white
    transition-colors duration-200
    hover:bg-[#254B30]
    active:scale-[0.97]
    focus-visible:outline-2
    focus-visible:outline-offset-2
    focus-visible:outline-[#2F5D3A]
  "
      >
        Search
      </button>
    </form>
  );
}