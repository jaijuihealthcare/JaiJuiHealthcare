import React, { useState } from 'react';
import { ChevronDown, CheckCircle2 } from 'lucide-react';
import { ReactButton } from '@components/ui/ReactButton';
import { openOverlay } from '@stores/uiStore';

interface FoodFinderFormProps {
  lifeStages: string[];
  foodTypes: string[];
  careNeeds: string[];
}

export function FoodFinderForm({
  lifeStages,
  foodTypes,
  careNeeds,
}: FoodFinderFormProps) {
  const [stage, setStage] = useState('');
  const [foodType, setFoodType] = useState('');
  const [careNeed, setCareNeed] = useState('');
  const [openMenu, setOpenMenu] = useState<string | null>(null);
  const [matchedText, setMatchedText] = useState<string | null>(null);

  const handleFind = () => {
    const summary = [
      stage || lifeStages[0],
      foodType || foodTypes[0],
      careNeed || careNeeds[0],
    ].join(' • ');
    setMatchedText(`Recommended Match: ${summary}`);
    const target = document.getElementById('essentials-section');
    if (target) {
      window.setTimeout(() => {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 450);
    }
  };

  const renderDropdown = (
    id: string,
    placeholder: string,
    value: string,
    options: string[],
    onSelect: (val: string) => void
  ) => {
    const isOpen = openMenu === id;
    return (
      <div className="relative">
        <button
          type="button"
          onClick={() => setOpenMenu(isOpen ? null : id)}
          className="w-full h-[52px] px-6 rounded-[30px] bg-white border border-[#dddad0] text-left flex items-center justify-between text-[15.5px] font-medium text-[#1d1d1f] hover:border-[#045a2f] transition-colors cursor-pointer"
        >
          <span className={value ? 'text-[#1d1d1f]' : 'text-[#666666]'}>
            {value || placeholder}
          </span>
          <ChevronDown
            className={`w-4 h-4 text-[#444444] transition-transform duration-250 ${
              isOpen ? 'rotate-180' : ''
            }`}
          />
        </button>
        {isOpen && (
          <ul className="absolute left-0 right-0 top-[calc(100%+6px)] z-30 bg-white rounded-[16px] border border-[#e5e5e5] shadow-xl py-2 max-h-[220px] overflow-auto">
            {options.map((opt) => (
              <li key={opt}>
                <button
                  type="button"
                  onClick={() => {
                    onSelect(opt);
                    setOpenMenu(null);
                  }}
                  className={`w-full text-left px-5 py-2.5 text-[15px] transition-colors cursor-pointer ${
                    value === opt
                      ? 'bg-[#f3f1ea] text-[#045a2f] font-semibold'
                      : 'text-[#1d1d1f] hover:bg-[#f3f1ea]'
                  }`}
                >
                  {opt}
                </button>
              </li>
            ))}
          </ul>
        )}
      </div>
    );
  };

  return (
    <div className="w-full max-w-[440px] mx-auto">
      <div className="space-y-3.5 mb-6">
        {renderDropdown(
          'stage',
          'Choose life stage',
          stage,
          lifeStages,
          setStage
        )}
        {renderDropdown(
          'type',
          'Choose food type',
          foodType,
          foodTypes,
          setFoodType
        )}
        {renderDropdown(
          'care',
          'Choose care need',
          careNeed,
          careNeeds,
          setCareNeed
        )}
      </div>

      <ReactButton
        variant="primary"
        onClick={handleFind}
        className="w-full mb-4"
      >
        Find Their Food
      </ReactButton>

      {matchedText && (
        <p className="mb-3 text-[14px] text-[#045a2f] font-medium flex items-center justify-center gap-1.5">
          <CheckCircle2 className="w-4 h-4 shrink-0" />
          <span>{matchedText}</span>
        </p>
      )}

      <p className="text-center text-[14.5px] text-[#444444]">
        Not sure where to start?{' '}
        <button
          type="button"
          onClick={() => openOverlay('welcome')}
          className="yum-underline-always text-[#1d1d1f] font-medium cursor-pointer"
        >
          Take our 3-minute quiz.
        </button>
      </p>
    </div>
  );
}
