// components/Stepper.tsx
import React from 'react';
import { Check } from 'lucide-react';
import type {StepperProps} from '../types/interfaces'

const Stepper: React.FC<StepperProps> = ({ steps, currentStep }) => {
  return (
    <div className="flex items-center justify-center mb-8">
      {steps.map((step, index) => (
        <React.Fragment key={step.id}>
          <div className="flex flex-col items-center">
            <div
              className={`w-10 h-10 rounded-full flex items-center justify-center border-2 transition-all ${
                step.id < currentStep
                  ? 'bg-green-700 border-green-700'
                  : step.id === currentStep
                  ? 'border-green-700 bg-white'
                  : 'border-gray-300 bg-white'
              }`}
            >
              {step.id < currentStep ? (
                <Check className="w-5 h-5 text-white" />
              ) : (
                <span
                  className={`text-sm font-medium ${
                    step.id === currentStep ? 'text-green-700' : 'text-gray-400'
                  }`}
                >
                  {String(step.id).padStart(2, '0')}
                </span>
              )}
            </div>
            <span
              className={`mt-2 text-xs font-medium ${
                step.id === currentStep ? 'text-gray-900' : 'text-gray-500'
              }`}
            >
              {step.label}
            </span>
          </div>
          {index < steps.length - 1 && (
            <div
              className={`w-24 h-0.5 mx-2 mt-[-20px] ${
                step.id < currentStep ? 'bg-green-700' : 'bg-gray-300'
              }`}
            />
          )}
        </React.Fragment>
      ))}
    </div>
  );
};

export default Stepper;
