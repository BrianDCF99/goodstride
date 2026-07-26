"use client";

import { KeyboardEvent, useMemo, useRef, useState } from "react";
import { dogBreeds } from "./dogBreeds";

export function BreedCombobox({ id }: { id: string }) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [query, setQuery] = useState("");
  const [isOpen, setIsOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState(-1);

  const choices = useMemo(() => {
    const normalizedQuery = query.trim().toLocaleLowerCase();
    const matches = dogBreeds
      .filter((breed) => !normalizedQuery || breed.toLocaleLowerCase().includes(normalizedQuery))
      .sort((first, second) => {
        const firstStarts = first.toLocaleLowerCase().startsWith(normalizedQuery);
        const secondStarts = second.toLocaleLowerCase().startsWith(normalizedQuery);
        return Number(secondStarts) - Number(firstStarts) || first.localeCompare(second);
      })
      .slice(0, 8);
    const hasExactMatch = dogBreeds.some(
      (breed) => breed.toLocaleLowerCase() === normalizedQuery,
    );

    if (normalizedQuery && !hasExactMatch) {
      return [...matches, query.trim()];
    }

    return matches;
  }, [query]);

  function choose(value: string) {
    setQuery(value);
    setIsOpen(false);
    setActiveIndex(-1);
    inputRef.current?.focus();
  }

  function closeAndDismissKeyboard() {
    setIsOpen(false);
    setActiveIndex(-1);
    inputRef.current?.blur();
  }

  function handleKeyDown(event: KeyboardEvent<HTMLInputElement>) {
    if (event.key === "ArrowDown") {
      event.preventDefault();
      setIsOpen(true);
      setActiveIndex((current) => Math.min(current + 1, choices.length - 1));
    } else if (event.key === "ArrowUp") {
      event.preventDefault();
      setActiveIndex((current) => Math.max(current - 1, 0));
    } else if (event.key === "Enter" && isOpen && activeIndex >= 0) {
      event.preventDefault();
      choose(choices[activeIndex]);
    } else if (event.key === "Escape") {
      event.preventDefault();
      closeAndDismissKeyboard();
    } else if (event.key === "Tab") {
      setIsOpen(false);
    }
  }

  return (
    <div
      className="breed-combobox"
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) {
          setIsOpen(false);
          setActiveIndex(-1);
        }
      }}
    >
      <div className="breed-input-row">
        <input
          ref={inputRef}
          id={id}
          name="breed"
          type="text"
          autoComplete="off"
          placeholder="Search or type a breed"
          maxLength={80}
          value={query}
          required
          role="combobox"
          aria-autocomplete="list"
          aria-expanded={isOpen}
          aria-controls={`${id}-options`}
          aria-activedescendant={activeIndex >= 0 ? `${id}-option-${activeIndex}` : undefined}
          onFocus={() => setIsOpen(true)}
          onChange={(event) => {
            setQuery(event.target.value);
            setIsOpen(true);
            setActiveIndex(-1);
          }}
          onKeyDown={handleKeyDown}
        />
        <button
          className="breed-toggle"
          type="button"
          aria-label={isOpen ? "Hide breed suggestions" : "Show breed suggestions"}
          aria-expanded={isOpen}
          onMouseDown={(event) => event.preventDefault()}
          onClick={() => {
            setIsOpen((current) => !current);
            inputRef.current?.focus();
          }}
        >
          <span aria-hidden="true">{isOpen ? "↑" : "↓"}</span>
        </button>
      </div>

      {isOpen && (
        <div className="breed-popover">
          <ul id={`${id}-options`} className="breed-options" role="listbox">
            {choices.map((choice, index) => {
              const isCustom = !dogBreeds.includes(choice as (typeof dogBreeds)[number]);

              return (
                <li
                  id={`${id}-option-${index}`}
                  key={`${choice}-${index}`}
                  role="option"
                  aria-selected={index === activeIndex}
                >
                  <button
                    type="button"
                    tabIndex={-1}
                    onMouseDown={(event) => event.preventDefault()}
                    onClick={() => choose(choice)}
                  >
                    {isCustom ? <>Use “{choice}”</> : choice}
                  </button>
                </li>
              );
            })}
          </ul>
          <div className="breed-popover-actions">
            <span>{query.trim() ? "Choose a match or keep what you typed." : "Start typing to filter breeds."}</span>
            <button type="button" onClick={closeAndDismissKeyboard}>Done</button>
          </div>
        </div>
      )}
    </div>
  );
}
