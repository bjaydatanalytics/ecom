import React from "react";
import { Controller, type Control } from "react-hook-form";

const sizes = ["XS", "S", "M", "L", "XL", "XXL", "3XL"] as const;

export type SizeSelectorProps = {
  control: Control<any>;
  name?: string;
};

const SizeSelector = ({ control, name = "sizes" }: SizeSelectorProps) => {
  return (
    <div className="mt-2">
      <label className="block font-semibold text-gray-300 mb-1">Sizes</label>
      <Controller
        name={name}
        control={control}
        render={({ field }) => {
          const value = Array.isArray(field.value) ? field.value : [];

          return (
            <div className="flex gap-2 flex-wrap">
              {sizes.map((size) => {
                const isSelected = value.includes(size);
                const className = `px-3 py-1 rounded-lg font-Poppins transition-colors ${
                  isSelected
                    ? "bg-gray-700 text-white border border-[#ffffff6b]"
                    : "bg-gray-800 text-gray-300"
                }`;

                return (
                  <button
                    type="button"
                    key={size}
                    onClick={() => {
                      const next = isSelected
                        ? value.filter((s) => s !== size)
                        : [...value, size];
                      field.onChange(next);
                    }}
                    className={className}
                  >
                    {size}
                  </button>
                );
              })}
            </div>
          );
        }}
      />
    </div>
  );
};

export default SizeSelector;
