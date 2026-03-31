
import { PlusCircle, Trash2 } from 'lucide-react';
import React from 'react'
import { Controller, type Control, type FieldErrors, type UseFormTrigger, useFieldArray } from 'react-hook-form'
import Input from '../input';

type CustomSpecificationsProps = {
  control: Control<any>;
  trigger: UseFormTrigger<any>;
  errors?: FieldErrors;
};

const CustomSpecifications = ({ control, trigger, errors }: CustomSpecificationsProps) => {
  const { fields, append, remove } = useFieldArray({
    control,
    name: "custom_specifications",
  });
  const specErrors = errors?.custom_specifications as Array<
    { name?: { message?: string }; value?: { message?: string } } | undefined
  > | undefined;

  const handleAddSpecification = async () => {
    const fieldsToValidate: string[] = [
      "title",
      "description",
      "tags",
      "warranty",
      "slug",
      "colors",
    ];

    if (fields.length > 0) {
      fieldsToValidate.push("custom_specifications");
    }

    append({ name: "", value: "" });
    await trigger(fieldsToValidate, { shouldFocus: true });
  };

  return (
    <div>
        <label className='block font-semibold text-gray-300 mb-1'>
            Custom Specifications
        </label>
        <div className='flex flex-col gap-3'>
            {fields?.map((_, index) => (
                <div key={index}
                className='grid grid-cols-1 gap-2 sm:grid-cols-[minmax(0,1fr)_minmax(0,1fr)_auto] sm:items-end'
                >
                    <Controller 
                    name={`custom_specifications.${index}.name`}
                    control={control}
                    rules={{required: "Specification name is required"}}
                    render={({field}) => (
                        <div>
                          <Input
                          className='w-full'
                          label="Specification"
                          placeholder='e.g., Battery Life, Weight, material'
                          {...field}
                          />
                          {specErrors?.[index]?.name?.message && (
                            <p className='text-red-500 text-xs mt-1'>
                              {specErrors[index]?.name?.message}
                            </p>
                          )}
                        </div>
                    )}
                    />

                    <Controller

                    name={`custom_specifications.${index}.value`}
                    control={control}
                    rules={{required: "Value is required"}}
                    render={({ field }) => (
                        <div>
                          <Input
                          className='w-full'
                          label="Value"
                          placeholder='e.g., 4000Ah,1.5kg,Plastics'
                          {...field}
                          />
                          {specErrors?.[index]?.value?.message && (
                            <p className='text-red-500 text-xs mt-1'>
                              {specErrors[index]?.value?.message}
                            </p>
                          )}
                        </div>
                    )} 

                    />
                    <button type='button'
                    onClick={() => remove(index)}
                    className='text-red-500 hover:text-red-700 sm:mb-2'
                    >
                        <Trash2 size={20} />
                    </button>
                </div>
            ))}

            <button 
            type='button'
            className='flex items-center gap-2 text-blue-500 hover:text-blue-600'
            onClick={handleAddSpecification}
            >
                <PlusCircle size={20} /> Add Specification

            </button>
        </div>
    </div>
  );
};

export default CustomSpecifications
