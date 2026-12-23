import { useEffect } from 'react';
import { ArrowRight, X } from 'lucide-react';
import type { ProgramItem } from '../data/educomData';
import { ResilientImage } from './ResilientImage';

interface ProgramModalProps {
  program: ProgramItem | null;
  onClose: () => void;
  onInquire: (programTitle: string) => void;
}

export function ProgramModal({ program, onClose, onInquire }: ProgramModalProps) {
  useEffect(() => {
    if (!program) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = previousOverflow;
    };
  }, [program, onClose]);

  if (!program) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-slate-950/60 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-labelledby="program-modal-title"
      onClick={onClose}
    >
      <div
        className="w-full max-w-2xl max-h-[90vh] overflow-y-auto bg-white rounded-xl border border-slate-200 shadow-2xl"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 px-6 pt-6 pb-5 border-b border-slate-200">
          <div>
            <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500 mb-2">
              <span className="font-mono tabular-nums text-blue-700 font-medium">{program.index}</span>
              <span aria-hidden="true">·</span>
              <span>{program.categoryLabel}</span>
              <span aria-hidden="true">·</span>
              <span>{program.duration}</span>
            </div>
            <h3
              id="program-modal-title"
              className="text-xl sm:text-2xl font-bold tracking-tight text-slate-900"
            >
              {program.title}
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="상세 창 닫기"
            className="shrink-0 w-10 h-10 inline-flex items-center justify-center rounded-lg text-slate-500 hover:text-slate-900 hover:bg-slate-100 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700"
          >
            <X className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>

        <div className="p-6 space-y-6">
          {program.image && (
            <div className="overflow-hidden rounded-lg border border-slate-200 aspect-[16/9]">
              <ResilientImage
                src={program.image}
                alt={program.imageAlt || program.title}
                fallbackTitle={program.title}
                className="w-full h-full object-cover"
              />
            </div>
          )}

          <p className="text-[15px] leading-relaxed text-slate-700">{program.summary}</p>

          <dl className="grid grid-cols-1 sm:grid-cols-2 gap-4 py-4 border-y border-slate-200 text-sm">
            <div>
              <dt className="text-xs text-slate-500 mb-1">권장 교육 대상</dt>
              <dd className="font-medium text-slate-900">{program.targetAudience}</dd>
            </div>
            <div>
              <dt className="text-xs text-slate-500 mb-1">기대 성과</dt>
              <dd className="font-medium text-slate-900">{program.outcome}</dd>
            </div>
          </dl>

          <div>
            <h4 className="text-sm font-semibold text-slate-900 mb-3">표준 모듈 구성</h4>
            <ol className="divide-y divide-slate-200 border-t border-b border-slate-200">
              {program.modules.map((mod) => (
                <li key={mod.step} className="py-3.5 flex flex-col sm:flex-row sm:items-baseline gap-1 sm:gap-5">
                  <span className="font-mono text-xs font-medium text-blue-700 tabular-nums shrink-0 sm:w-20">
                    {mod.step}
                  </span>
                  <div className="space-y-1">
                    <p className="text-sm font-semibold text-slate-900">{mod.name}</p>
                    <p className="text-sm text-slate-600 leading-relaxed">{mod.detail}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
            <p className="text-xs text-slate-500">
              기업 업종과 직무 환경에 맞춰 시간 및 실습 비중을 자유롭게 조정할 수 있습니다.
            </p>
            <button
              type="button"
              onClick={() => onInquire(program.title)}
              className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-blue-700 rounded-lg hover:bg-blue-800 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700"
            >
              <span>이 과정으로 문의하기</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
