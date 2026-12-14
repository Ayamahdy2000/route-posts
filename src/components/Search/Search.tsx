import { Avatar, SearchField, Spinner } from "@heroui/react";
import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { search } from "../../services/profile.services";

type SearchForm = {
  search: string;
};

function Search() {
  const [searchResults, setSearchResults] = useState<any[]>([]);
  const [isSearching, setIsSearching] = useState(false);

  const { register, watch, reset } = useForm<SearchForm>({
    defaultValues: {
      search: "",
    },
  });

  const searchValue = watch("search");

  useEffect(() => {
    if (!searchValue?.trim()) {
      setSearchResults([]);
      setIsSearching(false);
      return;
    }

    let isMounted = true;

    const timeout = setTimeout(async () => {
      try {
        setIsSearching(true);

        const response = await search(searchValue);

        if (isMounted) {
          setSearchResults(response.data.users || []);
        }
      } catch (error) {
        console.error("Search failed:", error);

        if (isMounted) {
          setSearchResults([]);
        }
      } finally {
        if (isMounted) {
          setIsSearching(false);
        }
      }
    }, 500);

    return () => {
      isMounted = false;
      clearTimeout(timeout);
    };
  }, [searchValue]);

  const handleClearSearch = () => {
    reset({ search: "" });
    setSearchResults([]);
  };

  return (
    <div className="relative w-full max-w-md  ">
      <SearchField aria-label="Search People">
        <SearchField.Group className="w-full rounded-xl border border-slate-200 bg-slate-50  text-sm text-slate-700 outline-none focus:border-brand focus:bg-white">
          <SearchField.SearchIcon />

          <SearchField.Input
            {...register("search")}
            placeholder="Search People"
            className="w-full bg-transparent text-gray-700 placeholder:text-gray-400"
          />

          {isSearching && <Spinner size="sm" color="current" />}

          <SearchField.ClearButton onClick={handleClearSearch} />
        </SearchField.Group>
      </SearchField>

      {searchValue?.trim() && (
        <div className="absolute top-full mt-2 w-full rounded-xl bg-white shadow-xl z-50 overflow-hidden">
          {isSearching ? (
            <div className="flex justify-center p-5">
              <Spinner size="sm" />
            </div>
          ) : searchResults.length > 0 ? (
            <div className="max-h-96 overflow-y-auto p-2">
              {searchResults.map((result) => (
                <button
                  key={result._id}
                  type="button"
                  className="flex w-full items-center gap-3 rounded-lg p-3 text-left transition hover:bg-gray-100"
                >
                  <Avatar className="size-12 shrink-0">
                    <Avatar.Image
                      src={
                        result.photo ||
                        "https://heroui-assets.nyc3.cdn.digitaloceanspaces.com/avatars/orange.jpg"
                      }
                      alt={result.name}
                      className="object-cover"
                    />
                  </Avatar>

                  <div className="flex min-w-0 flex-1 flex-col">
                    <span className="truncate text-sm font-google-bold text-brand-900">
                      {result.name}
                    </span>

                    <span className="truncate text-xs text-gray-500">
                      @{result.username}
                    </span>
                  </div>
                </button>
              ))}
            </div>
          ) : (
            <p className="p-5 text-center text-sm text-gray-500">
              No people found.
            </p>
          )}
        </div>
      )}
    </div>
  );
}

export default Search;