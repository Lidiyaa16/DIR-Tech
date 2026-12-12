export const size = { width: 1200, height: 630 }

export default function OpenGraphImage() {
  return (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          padding: '64px',
          background: 'linear-gradient(135deg, #120d26 0%, #24174d 58%, #3c217d 100%)',
          color: '#f8f7ff',
          fontFamily: 'sans-serif',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
            <div
              style={{
                width: '52px',
                height: '52px',
                borderRadius: '14px',
                background: 'linear-gradient(135deg, #8b5cf6 0%, #c9a24b 100%)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: '26px',
                fontWeight: 800,
                color: '#120d26',
              }}
            >
              D
            </div>
            <div style={{ display: 'flex', flexDirection: 'column' }}>
              <span style={{ fontSize: '26px', fontWeight: 700, letterSpacing: '-0.02em' }}>Dir Technologies PLC</span>
              <span style={{ fontSize: '16px', color: '#c4bddf' }}>
                Ethiopia
              </span>
            </div>
          </div>
          <div
            style={{
              padding: '10px 20px',
              borderRadius: '999px',
              background: 'rgba(224, 184, 92, 0.16)',
              border: '1px solid rgba(224, 184, 92, 0.45)',
              color: '#f0cb6e',
              fontSize: '18px',
              fontWeight: 600,
            }}
          >
            Flagship: Mela ERP (mela.et)
          </div>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '20px', maxWidth: '920px' }}>
          <div style={{ fontSize: '56px', fontWeight: 800, lineHeight: 1.12, letterSpacing: '-0.03em' }}>
            Explore Mela ERP and custom software for growing businesses.
          </div>
          <div style={{ fontSize: '26px', color: '#d5cff0', lineHeight: 1.4 }}>
            Discuss your workflows, product requirements, and implementation scope with Dir Technologies.
          </div>
        </div>

        <div style={{ display: 'flex', gap: '24px', fontSize: '20px', color: '#f0cb6e', fontWeight: 600 }}>
          <span>• Request a product demo</span>
          <span>• Quote confirmed in writing</span>
          <span>• English & አማርኛ</span>
        </div>
      </div>
  )
}
