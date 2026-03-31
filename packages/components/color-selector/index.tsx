import { useState } from "react";
import { Controller, type Control, type FieldErrors } from "react-hook-form";
import { Plus } from "lucide-react";

const defaultColors = [
  "#000000",
  "#ffffff",
  "#ff0000",
  "#00ff00",
  "#ffff00",
  "#ff00ff",
  "#00ffff",
];

type ColorSelectorProps = {
  control: Control<any>;
  errors?: FieldErrors;
};

const ColorSelector = ({ control, errors }: ColorSelectorProps) => {
  const [customColors, setCustomColors] = useState<string[]>([]);
  const [showColorPicker, setShowColorPicker] = useState(false);
  const [newColor, setNewColor] = useState("#ffffff");

  return (
    <div className="mt-2">
      <label className="block font-semibold text-gray-300 mb-1">Colors</label>

      <Controller
        name="colors"
        control={control}
        defaultValue={[]}
        render={({ field }) => (
          <div className="flex gap-3 flex-wrap items-center">
            {[...defaultColors, ...customColors].map((color) => {
              const selectedColors = field.value || [];
              const isSelected = selectedColors.includes(color);
              const isLightColor = ["#ffffff", "#ffff00"].includes(color);

              return (
                <button
                  type="button"
                  key={color}
                  onClick={() =>
                    field.onChange(
                      isSelected
                        ? selectedColors.filter((c: string) => c !== color)
                        : [...selectedColors, color]
                    )
                  }
                  className={`w-7 h-7 rounded-md my-1 border-2 transition ${
                    isSelected ? "scale-110 border-white" : "border-transparent"
                  } ${isLightColor ? "border-gray-600" : ""}`}
                  style={{ backgroundColor: color }}
                />
              );
            })}

            <button
              type="button"
              className="w-8 h-8 flex items-center justify-center rounded-full border border-gray-500 bg-gray-800 hover:bg-gray-700 transition"
              onClick={() => setShowColorPicker((prev) => !prev)}
              aria-label="Add custom color"
            >
              <Plus size={16} color="white" />
            </button>

            {showColorPicker && (
              <div className="relative flex items-center gap-2">
                <input
                  type="color"
                  value={newColor}
                  onChange={(e) => setNewColor(e.target.value)}
                  className="w-10 h-10 p-0 border-none cursor-pointer"
                />

                <button
                  type="button"
                  onClick={() => {
                    if (!customColors.includes(newColor)) {
                      setCustomColors((prev) => [...prev, newColor]);
                    }
                    setShowColorPicker(false);
                  }}
                  className="px-3 py-1 bg-gray-700 text-white rounded-md text-sm"
                >
                  Add
                </button>
              </div>
            )}
          </div>
        )}
      />

      {errors?.colors && (
        <p className="text-red-500 text-xs mt-1">
          {(errors.colors.message as string) || "Please select at least one color"}
        </p>
      )}
    </div>
  );
};

export default ColorSelector;
