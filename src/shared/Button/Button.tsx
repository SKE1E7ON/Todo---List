import { ReactNode } from 'react';
import './style.scss';

interface ButtonProps {
  title: string;
  onClick?: () => void;
  icon?: ReactNode;
  outline?: boolean;
  type?: 'button' | 'submit' | 'reset';
}

export const Button = ({ 
  title, 
  onClick, 
  icon, 
  outline, 
  type = 'button' 
}: ButtonProps) => {
  return (
    <button
      type={type}
      className={`button ${outline ? 'button--outline' : ''}`}
      onClick={onClick}
    >
      {icon && <span className="button-icon">{icon}</span>}
      {title}
    </button>
  );
};