import { Component, computed, signal } from '@angular/core';
import { LucideAngularModule, ShieldCheck, Sparkles } from 'lucide-angular';

interface AiPromptExample {
  id: string;
  label: string;
  prompt: string;
  response: string;
  roleScope: string;
}

const AI_EXAMPLES: AiPromptExample[] = [
  {
    id: 'attendance',
    label: 'Summarize attendance',
    prompt: 'Summarize today’s attendance across Grades VI–X and flag sections below 92%.',
    roleScope: 'Principal / Admin scope',
    response:
      'Greenwood International (Demo): Overall attendance is 96.4% (1,203 / 1,248 present). Grade VIII-B is at 91.2% with 3 excused medical leaves and 1 unexcused absence. Suggested action: notify class teacher for routine follow-up.'
  },
  {
    id: 'circular',
    label: 'Draft circular',
    prompt: 'Draft a warm parent circular for the December 5 Parent-Teacher Meeting.',
    roleScope: 'Principal / Coordinator scope',
    response:
      'Subject: Parent-Teacher Meeting — Saturday, Dec 5\n\nDear Parents, we look forward to welcoming you on Dec 5 between 9:00 AM and 1:00 PM to review Term I progress and Term II goals. Please book your 15-minute slot in the Parent Portal.'
  },
  {
    id: 'lesson',
    label: 'Generate lesson plan',
    prompt: 'Create a 40-minute Grade 8 Science lesson plan on Force and Pressure with an activity.',
    roleScope: 'Teacher scope',
    response:
      'Objective: Differentiate force vs. pressure (P = F/A).\n• 0–10m: Everyday examples (school bag straps, blunt vs. sharp pins).\n• 10–25m: Hands-on sponge & brick orientation activity.\n• 25–40m: Quick 3-question exit check.'
  },
  {
    id: 'paper',
    label: 'Question paper',
    prompt: 'Draft a 20-mark Grade 7 Mathematics formative quiz on Linear Equations.',
    roleScope: 'Teacher scope',
    response:
      'Section A (6×1 = 6 marks): One-step equations & balance concepts.\nSection B (4×2 = 8 marks): Two-step equations with integers.\nSection C (2×3 = 6 marks): Age & perimeter word problems.\n[Editable draft — review difficulty & marking key before publishing]'
  },
  {
    id: 'tamil',
    label: 'Translate into Tamil',
    prompt: 'Translate the Dec 10 Term II examination reminder into Tamil for parent SMS.',
    roleScope: 'Communication scope',
    response:
      'அன்புள்ள பெற்றோருக்கு, டிசம்பர் 10 அன்று இரண்டாம் பருவத் தேர்வுகள் தொடங்குகின்றன. மாணவர்கள் காலை 8:30 மணிக்குள் பள்ளிக்கு வருமாறு கேட்டுக்கொள்கிறோம். — கிரீன்வுட் பள்ளி (மாதிரி)'
  },
  {
    id: 'timetable',
    label: 'Suggest timetable',
    prompt: 'Suggest a morning substitute for Class IX-B Period 3 (Science teacher on leave).',
    roleScope: 'Coordinator scope',
    response:
      'Available Science faculty free in Period 3:\n1. Ms. Kavitha R. (2/6 periods today, teaches IX-A Science) — Recommended.\n2. Mr. Arjun D. (3/6 periods today, Physics Lab free).\n[Requires coordinator confirmation]'
  }
];

@Component({
  selector: 'mg-ai-showcase',
  standalone: true,
  imports: [LucideAngularModule],
  template: `
    <div class="ai-band">
      <div class="mg-container ai-grid">
        <div class="ai-copy">
          <div class="ai-head-row">
            <div>
              <span class="ai-eyebrow">
                <lucide-icon [img]="Sparkles" [size]="15"></lucide-icon>
                Mindgeek AI
              </span>
              <h2>Intelligence that understands education.</h2>
            </div>
            <img src="/assets/gifs/ai-spark.gif" alt="Animated Mindgeek AI lightbulb" width="96" height="96" class="ai-gif" loading="eager" />
          </div>
          <p class="ai-lead">
            Built directly into school workflows—never a disconnected chatbot. Mindgeek AI respects tenant and role permissions and requires human review before any consequential action.
          </p>

          <div class="ai-guardrail">
            <lucide-icon [img]="ShieldCheck" [size]="18"></lucide-icon>
            <span>
              <strong>Human-in-the-loop by design:</strong> No autonomous grading, admission, discipline, or wellbeing decisions.
            </span>
          </div>

          <div class="prompt-pills" role="group" aria-label="Simulated AI prompt examples">
            @for (item of examples; track item.id) {
              <button
                type="button"
                class="prompt-pill"
                [class.is-active]="selectedId() === item.id"
                (click)="selectedId.set(item.id)">
                {{ item.label }}
              </button>
            }
          </div>
        </div>

        <div class="ai-console" aria-live="polite">
          <div class="console-head">
            <span>Simulated AI Workspace</span>
            <span class="scope-tag">{{ activeExample().roleScope }}</span>
          </div>
          <div class="console-prompt">
            <span class="prompt-tag">Prompt</span>
            <p class="mg-animate-in">{{ activeExample().prompt }}</p>
          </div>
          <div class="console-output">
            <span class="output-tag">Editable Draft Output</span>
            <pre class="mg-animate-in">{{ activeExample().response }}</pre>
          </div>
          <div class="console-foot">
            <span>Human review required · Simulated example</span>
          </div>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .ai-band {
      background: var(--brand-navy);
      color: #F5F2EB;
      padding-block: clamp(4rem, 7vw, 6.5rem);
    }
    .ai-grid {
      display: grid;
      gap: 2.5rem;
      align-items: center;
    }
    .ai-eyebrow {
      display: inline-flex;
      align-items: center;
      gap: 0.4rem;
      font-size: 0.78rem;
      font-weight: 600;
      text-transform: uppercase;
      letter-spacing: 0.06em;
      color: var(--brand-pink);
      margin-bottom: 0.75rem;
    }
    .ai-copy h2 {
      font-size: clamp(2rem, 4vw, 2.75rem);
      color: #FFFDF8;
      margin-bottom: 1rem;
    }
    .ai-head-row {
      display: flex;
      align-items: center;
      gap: 1rem;
    }
    .ai-gif {
      flex-shrink: 0;
      object-fit: contain;
    }
    .ai-lead {
      color: #C9D2D8;
      font-size: 1.02rem;
      max-width: 540px;
    }
    .ai-guardrail {
      display: flex;
      gap: 0.65rem;
      align-items: flex-start;
      margin-top: 1.25rem;
      padding: 0.85rem 1rem;
      border-radius: var(--radius-md);
      background: rgba(255, 255, 255, 0.06);
      border: 1px solid rgba(255, 255, 255, 0.12);
      font-size: 0.875rem;
      color: #E6ECEF;
    }
    .prompt-pills {
      display: flex;
      flex-wrap: wrap;
      gap: 0.5rem;
      margin-top: 1.5rem;
    }
    .prompt-pill {
      padding: 0.5rem 0.85rem;
      border-radius: 999px;
      border: 1px solid rgba(255, 255, 255, 0.2);
      background: transparent;
      color: #E6ECEF;
      font-size: 0.84rem;
      cursor: pointer;
      transition: background-color 160ms var(--ease-out), border-color 160ms var(--ease-out);
    }
    .prompt-pill:hover {
      background: rgba(255, 255, 255, 0.09);
    }
    .prompt-pill.is-active {
      background: var(--accent-primary);
      border-color: var(--accent-primary);
      color: #FFFFFF;
    }
    .ai-console {
      background: var(--brand-navy-soft);
      border: 1px solid rgba(255, 255, 255, 0.14);
      border-radius: var(--radius-lg);
      overflow: hidden;
      box-shadow: 0 20px 50px rgba(0, 0, 0, 0.35);
    }
    .console-head {
      display: flex;
      justify-content: space-between;
      align-items: center;
      padding: 0.8rem 1.1rem;
      border-bottom: 1px solid rgba(255, 255, 255, 0.1);
      font-size: 0.78rem;
      color: #B4C2CA;
    }
    .scope-tag {
      padding: 0.2rem 0.55rem;
      border-radius: 6px;
      background: rgba(255, 99, 132, 0.16);
      color: #FFA3B5;
      font-weight: 500;
    }
    .console-prompt, .console-output {
      padding: 1rem 1.15rem;
    }
    .console-prompt {
      border-bottom: 1px solid rgba(255, 255, 255, 0.08);
    }
    .prompt-tag, .output-tag {
      display: inline-block;
      font-size: 0.72rem;
      text-transform: uppercase;
      letter-spacing: 0.05em;
      color: #9FB0BA;
      margin-bottom: 0.35rem;
    }
    .console-prompt p {
      font-size: 0.94rem;
      color: #FFFDF8;
    }
    .console-output pre {
      margin: 0;
      white-space: pre-wrap;
      font-family: var(--font-sans);
      font-size: 0.9rem;
      line-height: 1.6;
      color: #E9EFF2;
    }
    .console-foot {
      padding: 0.7rem 1.15rem;
      background: rgba(0, 0, 0, 0.18);
      font-size: 0.76rem;
      color: #9FB0BA;
    }
    @media (min-width: 960px) {
      .ai-grid {
        grid-template-columns: 1fr 1.05fr;
      }
    }
  `]
})
export class AiShowcaseComponent {
  readonly Sparkles = Sparkles;
  readonly ShieldCheck = ShieldCheck;
  readonly examples = AI_EXAMPLES;
  readonly selectedId = signal(AI_EXAMPLES[0].id);
  readonly activeExample = computed(
    () => this.examples.find((e) => e.id === this.selectedId()) ?? this.examples[0]
  );
}
