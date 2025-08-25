export function CheckboxDemo({label,setShowPassword,uniqueId,disabled}:{
    label: string;
    setShowPassword: React.Dispatch<React.SetStateAction<boolean>>;
    uniqueId: string;
    disabled?: boolean
}){
    return (
        <>
     <div className="flex items-center space-x-2">
      <input
        type="checkbox"
        id={uniqueId}
        disabled={disabled}
        onChange={() => setShowPassword((prev) => !prev)}
        className="h-4 w-4 rounded text-white ring-white disabled:cursor-not-allowed "
      />
      <label
        htmlFor={uniqueId}
        className="text-sm text-white font-medium leading-none select-none"
      >
        {label}
      </label>
    </div>
        </>
    )
}