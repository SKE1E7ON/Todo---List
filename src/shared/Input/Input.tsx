import './style.scss';

interface InputProps {
  label: string;
  placeholder: string;
  onChange: (value: string) => void;
  name: string;
  value: string;
  required?: boolean;
}

export const Input = ({ 
  label, 
  placeholder, 
  onChange, 
  name, 
  value, 
  required 
}: InputProps) => {
  return (
    <div className="input-wrapper">
      <label>{label}</label>
      <input
        type="text"
        placeholder={placeholder}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        name={name}
        required={required}
      />
    </div>
  );
};