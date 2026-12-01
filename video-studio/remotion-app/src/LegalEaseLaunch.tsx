import React from 'react';
import {
  AbsoluteFill,
  Audio,
  Img,
  Sequence,
  interpolate,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';

const BrowserFrame: React.FC<{
  src: string;
  label: string;
  badge?: string;
  durationInFrames: number;
}> = ({src, label, badge, durationInFrames}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();

  const enter = spring({frame, fps, config: {damping: 16, stiffness: 120}});
  const scale = interpolate(frame, [0, durationInFrames], [1.0, 1.045], {
    extrapolateRight: 'clamp',
  });
  const opacity = interpolate(
    frame,
    [0, 12, durationInFrames - 12, durationInFrames],
    [0, 1, 1, 0],
    {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'}
  );

  return (
    <AbsoluteFill
      style={{
        justifyContent: 'center',
        alignItems: 'center',
        opacity,
        transform: `translateY(${interpolate(enter, [0, 1], [36, 0])}px) scale(${interpolate(enter, [0, 1], [0.96, 1])})`,
      }}
    >
      <div
        style={{
          width: 1580,
          borderRadius: 20,
          overflow: 'hidden',
          background: '#0F172A',
          border: '1px solid rgba(255,255,255,0.14)',
          boxShadow: '0 40px 100px rgba(0,0,0,0.75), 0 0 60px rgba(16,185,129,0.12)',
        }}
      >
        <div
          style={{
            height: 44,
            background: '#111827',
            borderBottom: '1px solid rgba(255,255,255,0.08)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            padding: '0 18px',
          }}
        >
          <div style={{display: 'flex', gap: 8}}>
            <div style={{width: 12, height: 12, borderRadius: 6, background: '#EF4444'}} />
            <div style={{width: 12, height: 12, borderRadius: 6, background: '#F59E0B'}} />
            <div style={{width: 12, height: 12, borderRadius: 6, background: '#10B981'}} />
          </div>
          <div
            style={{
              color: '#94A3B8',
              fontSize: 15,
              fontFamily: 'Inter, system-ui, sans-serif',
              background: 'rgba(255,255,255,0.05)',
              padding: '4px 18px',
              borderRadius: 8,
            }}
          >
            legalease.nuelbuilds.dev
          </div>
          <div style={{width: 52}} />
        </div>
        <div style={{overflow: 'hidden', height: 820, position: 'relative'}}>
          <Img
            src={staticFile(src)}
            style={{
              width: '100%',
              height: '100%',
              objectFit: 'cover',
              objectPosition: 'top center',
              transform: `scale(${scale})`,
            }}
          />
        </div>
      </div>

      <div
        style={{
          position: 'absolute',
          bottom: 42,
          left: 170,
          display: 'flex',
          alignItems: 'center',
          gap: 14,
          background: 'rgba(6, 9, 15, 0.88)',
          border: '1px solid rgba(255,255,255,0.16)',
          backdropFilter: 'blur(12px)',
          padding: '12px 24px',
          borderRadius: 999,
        }}
      >
        {badge && (
          <span
            style={{
              background: '#10B981',
              color: '#022C22',
              fontWeight: 700,
              fontSize: 15,
              padding: '4px 12px',
              borderRadius: 999,
              fontFamily: 'Inter, system-ui, sans-serif',
            }}
          >
            {badge}
          </span>
        )}
        <span
          style={{
            color: '#F8FAFC',
            fontSize: 22,
            fontWeight: 600,
            fontFamily: 'Inter, system-ui, sans-serif',
          }}
        >
          {label}
        </span>
      </div>
    </AbsoluteFill>
  );
};

const HookScene: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const titleIn = spring({frame, fps, config: {damping: 14}});
  const brandIn = spring({frame: Math.max(0, frame - 270), fps, config: {damping: 14}});

  return (
    <AbsoluteFill
      style={{
        justifyContent: 'center',
        alignItems: 'center',
        padding: 120,
        textAlign: 'center',
      }}
    >
      {frame < 280 ? (
        <div
          style={{
            opacity: interpolate(frame, [0, 15, 255, 280], [0, 1, 1, 0]),
            transform: `translateY(${interpolate(titleIn, [0, 1], [30, 0])}px)`,
          }}
        >
          <div
            style={{
              fontSize: 64,
              fontWeight: 800,
              color: '#F8FAFC',
              lineHeight: 1.15,
              fontFamily: 'Inter, system-ui, sans-serif',
              maxWidth: 1300,
            }}
          >
            Signing contracts without reading the fine print?
          </div>
          <div
            style={{
              marginTop: 28,
              fontSize: 32,
              color: '#94A3B8',
              fontFamily: 'Inter, system-ui, sans-serif',
            }}
          >
            Hiring a lawyer is expensive and slow.
          </div>
        </div>
      ) : (
        <div
          style={{
            opacity: interpolate(frame, [280, 300, 540, 558], [0, 1, 1, 0]),
            transform: `scale(${interpolate(brandIn, [0, 1], [0.9, 1])})`,
          }}
        >
          <div
            style={{
              fontSize: 112,
              fontWeight: 900,
              letterSpacing: -3,
              background: 'linear-gradient(135deg, #FFFFFF 0%, #34D399 100%)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              fontFamily: 'Inter, system-ui, sans-serif',
            }}
          >
            LegalEase
          </div>
          <div
            style={{
              marginTop: 18,
              fontSize: 34,
              color: '#CBD5E1',
              fontFamily: 'Inter, system-ui, sans-serif',
            }}
          >
            Your personal legal assistant — on your side, for a fraction of the cost.
          </div>
        </div>
      )}
    </AbsoluteFill>
  );
};

const ExtensionShowcase: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();

  const cards = [
    {
      key: 'Explain',
      title: 'Instant Plain-English Explain',
      desc: 'Highlight any confusing sentence or paragraph on any site.',
      start: 0,
    },
    {
      key: 'Draft',
      title: 'Guided Contract Drafting',
      desc: 'Answer a few key details — LegalEase writes the contract for you.',
      start: 330,
    },
    {
      key: 'Autofill',
      title: 'Swap Placeholders Locally',
      desc: 'Replace [Placeholders] with your saved, device-locked profile.',
      start: 520,
    },
    {
      key: 'History',
      title: 'History That Never Forgets',
      desc: 'Click any past check to reopen the exact site and scroll right back to the spot.',
      start: 710,
    },
  ];

  return (
    <AbsoluteFill
      style={{
        justifyContent: 'center',
        alignItems: 'center',
        padding: 100,
      }}
    >
      <div
        style={{
          fontSize: 24,
          color: '#34D399',
          fontWeight: 700,
          letterSpacing: 2,
          textTransform: 'uppercase',
          marginBottom: 16,
          fontFamily: 'Inter, system-ui, sans-serif',
        }}
      >
        Press Alt + L Anywhere
      </div>
      <div
        style={{
          fontSize: 56,
          fontWeight: 800,
          color: '#F8FAFC',
          marginBottom: 48,
          fontFamily: 'Inter, system-ui, sans-serif',
        }}
      >
        The LegalEase Chrome Popup
      </div>
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: '1fr 1fr',
          gap: 28,
          width: 1420,
        }}
      >
        {cards.map((c) => {
          const active = frame >= c.start;
          const pop = spring({
            frame: Math.max(0, frame - c.start),
            fps,
            config: {damping: 15},
          });
          return (
            <div
              key={c.key}
              style={{
                background: active ? 'rgba(16, 185, 129, 0.12)' : 'rgba(15, 23, 42, 0.7)',
                border: active
                  ? '1px solid rgba(52, 211, 153, 0.6)'
                  : '1px solid rgba(255,255,255,0.1)',
                borderRadius: 20,
                padding: 34,
                transform: `scale(${active ? interpolate(pop, [0, 1], [0.97, 1]) : 0.98})`,
                opacity: active ? 1 : 0.45,
              }}
            >
              <div
                style={{
                  fontSize: 16,
                  fontWeight: 700,
                  color: '#34D399',
                  marginBottom: 10,
                  fontFamily: 'Inter, system-ui, sans-serif',
                }}
              >
                {c.key}
              </div>
              <div
                style={{
                  fontSize: 30,
                  fontWeight: 700,
                  color: '#F8FAFC',
                  marginBottom: 10,
                  fontFamily: 'Inter, system-ui, sans-serif',
                }}
              >
                {c.title}
              </div>
              <div
                style={{
                  fontSize: 21,
                  color: '#CBD5E1',
                  lineHeight: 1.4,
                  fontFamily: 'Inter, system-ui, sans-serif',
                }}
              >
                {c.desc}
              </div>
            </div>
          );
        })}
      </div>
    </AbsoluteFill>
  );
};

const OutroScene: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const s = spring({frame, fps, config: {damping: 14}});

  return (
    <AbsoluteFill
      style={{
        justifyContent: 'center',
        alignItems: 'center',
        textAlign: 'center',
        transform: `scale(${interpolate(s, [0, 1], [0.92, 1])})`,
      }}
    >
      <div
        style={{
          fontSize: 104,
          fontWeight: 900,
          color: '#F8FAFC',
          fontFamily: 'Inter, system-ui, sans-serif',
        }}
      >
        LegalEase
      </div>
      <div
        style={{
          marginTop: 16,
          fontSize: 34,
          color: '#34D399',
          fontWeight: 600,
          fontFamily: 'Inter, system-ui, sans-serif',
        }}
      >
        Private by default. Hybrid when you need it.
      </div>
      <div
        style={{
          marginTop: 28,
          fontSize: 24,
          color: '#94A3B8',
          fontFamily: 'Inter, system-ui, sans-serif',
        }}
      >
        legalease.nuelbuilds.dev
      </div>
    </AbsoluteFill>
  );
};

export const LegalEaseLaunch: React.FC = () => {
  return (
    <AbsoluteFill
      style={{
        background: 'radial-gradient(circle at 50% 20%, #0F2922 0%, #06090F 65%)',
      }}
    >
      <Audio src={staticFile('voiceover.mp3')} />

      <Sequence from={0} durationInFrames={558}>
        <HookScene />
      </Sequence>

      <Sequence from={558} durationInFrames={324}>
        <BrowserFrame
          src="screens/step_4_shot_1_landing_view.png"
          badge="ON-DEVICE FIRST"
          label="Drop any contract — Gemini Nano runs locally first"
          durationInFrames={324}
        />
      </Sequence>

      <Sequence from={882} durationInFrames={324}>
        <BrowserFrame
          src="screens/step_8_shot_1_proof_of_privacy_modal.png"
          badge="ZERO LEAKAGE"
          label="Private details stripped before anything leaves your device"
          durationInFrames={324}
        />
      </Sequence>

      <Sequence from={1206} durationInFrames={150}>
        <BrowserFrame
          src="screens/step_12_shot_1_risk_report_expanded_issue.png"
          badge="RISK REPORT"
          label="Jump straight to highlighted clauses & suggested edits"
          durationInFrames={150}
        />
      </Sequence>

      <Sequence from={1356} durationInFrames={141}>
        <BrowserFrame
          src="screens/step_14_shot_1_negotiate_drawer.png"
          badge="1-CLICK NEGOTIATE"
          label="Push back and apply counter-proposals in one click"
          durationInFrames={141}
        />
      </Sequence>

      <Sequence from={1497} durationInFrames={324}>
        <BrowserFrame
          src="screens/step_34_shot_1_pdf_auto_signing_view.png"
          badge="AUTO-SIGN"
          label="Snap your signature and auto-sign right in your browser"
          durationInFrames={324}
        />
      </Sequence>

      <Sequence from={1821} durationInFrames={324}>
        <BrowserFrame
          src="screens/step_49_shot_1_pdf_auto_signing_with_signature_stamped.png"
          badge="DEVICE-LOCKED"
          label="Autofill forms & placeholders from your device-locked profile"
          durationInFrames={324}
        />
      </Sequence>

      <Sequence from={2145} durationInFrames={216}>
        <BrowserFrame
          src="screens/step_26_shot_1_cloud_ready_offline_status.png"
          badge="100% OFFLINE"
          label="Use the entire app offline with local Gemini Nano"
          durationInFrames={216}
        />
      </Sequence>

      <Sequence from={2361} durationInFrames={216}>
        <BrowserFrame
          src="screens/step_24_shot_1_local_history_drawer.png"
          badge="LOCAL HISTORY"
          label="Past reviews stay private on your machine"
          durationInFrames={216}
        />
      </Sequence>

      <Sequence from={2577} durationInFrames={1038}>
        <ExtensionShowcase />
      </Sequence>

      <Sequence from={3615} durationInFrames={255}>
        <OutroScene />
      </Sequence>
    </AbsoluteFill>
  );
};
