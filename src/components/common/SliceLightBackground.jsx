import React from 'react';

const SliceLightBackground = () => {
  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
      {/* Soft upper-atmosphere illumination */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'linear-gradient(180deg, rgba(167,139,250,0.09) 0%, rgba(19,15,33,0) 45%, rgba(139,92,246,0.06) 100%)',
        }}
      />

      {/* Diagonal light slices */}
      <div
        className="absolute -top-[20%] left-[8%] w-[420px] h-[160%] rotate-[24deg] opacity-45"
        style={{
          background:
            'linear-gradient(90deg, transparent 0%, rgba(224,211,255,0.06) 45%, rgba(199,167,255,0.11) 50%, rgba(224,211,255,0.04) 58%, transparent 100%)',
        }}
      />
      <div
        className="absolute -top-[25%] left-[44%] w-[520px] h-[170%] rotate-[24deg] opacity-40"
        style={{
          background:
            'linear-gradient(90deg, transparent 0%, rgba(199,167,255,0.05) 40%, rgba(240,230,255,0.10) 50%, rgba(180,138,248,0.04) 62%, transparent 100%)',
        }}
      />
      <div
        className="absolute -top-[15%] right-[-6%] w-[360px] h-[155%] rotate-[24deg] opacity-45"
        style={{
          background:
            'linear-gradient(90deg, transparent 0%, rgba(180,138,248,0.06) 48%, rgba(245,240,255,0.12) 52%, transparent 100%)',
        }}
      />

      {/* Subtle architectural grid mesh */}
      <div
        className="absolute inset-0 opacity-45"
        style={{
          backgroundImage:
            'linear-gradient(to right, rgba(224,211,255,0.045) 1px, transparent 1px), linear-gradient(to bottom, rgba(224,211,255,0.045) 1px, transparent 1px)',
          backgroundSize: '56px 56px',
        }}
      />

      {/* Ambient radial light fields */}
      <div
        className="absolute -top-36 right-[-8%] w-[780px] h-[780px] rounded-full blur-[130px]"
        style={{
          background:
            'radial-gradient(circle, rgba(180,138,248,0.24) 0%, rgba(109,74,201,0.10) 55%, transparent 75%)',
        }}
      />
      <div
        className="absolute top-[36%] left-[-12%] w-[640px] h-[640px] rounded-full blur-[140px]"
        style={{
          background:
            'radial-gradient(circle, rgba(129,140,248,0.16) 0%, rgba(75,46,131,0.08) 55%, transparent 75%)',
        }}
      />
      <div
        className="absolute bottom-[-12%] right-[14%] w-[660px] h-[660px] rounded-full blur-[140px]"
        style={{
          background:
            'radial-gradient(circle, rgba(199,167,255,0.18) 0%, rgba(56,189,248,0.06) 55%, transparent 75%)',
        }}
      />
    </div>
  );
};

export default SliceLightBackground;
