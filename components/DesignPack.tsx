import { FLATS, NEST } from './patternData';
import { Reveal, SplitWords } from './ui';

function Flat({ id, label }: { id: string; label: string }) {
  const f = FLATS[id];
  return <svg className="flat" viewBox={f.box} role="img" aria-label={label}><path className="flat__m" d={f.main} /><path className="flat__s" d={f.seam} /><path className="flat__t" d={f.stitch} /></svg>;
}

const ROWS = [['Bust', 90, 94, 98], ['Waist', 67, 71, 75], ['Hip', 94, 98, 102], ['Shoulder', 10.5, 10.8, 11], ['Front length', 102.1, 103.2, 104.3]] as const;
const GARMENTS = [['sheath_dress', 'Sheath dress', 'UK 6–24'], ['shell_top', 'Shell top', 'UK 6–24'], ['knit_tshirt', 'Knit T-shirt', 'XS–3XL'], ['skirt', 'Skirt', 'UK 6–24'], ['trousers', 'Trousers', 'UK 6–24']] as const;

export default function DesignPack() {
  return (
    <>
      <section className="section" id="pack" aria-labelledby="pack-h">
        <div className="wrap">
          <div className="section-head section-head--split">
            <SplitWords id="pack-h" as="h2" className="h2" text="What the sample room needs." italic={['sample', 'room']} />
            <Reveal><p className="lead">Download the pattern and its paperwork together: PDF for an A4, Letter or wide-format printer, DXF for your CAD, and SVG.</p></Reveal>
          </div>
          <div className="pack">
            <Reveal y={40} className="pack__card pack__card--wide">
              <div className="pack__art pack__art--tech">
                <Flat id="sheath_dress" label="Front technical drawing of the sheath dress" />
                <table>
                  <caption className="sr-only">Finished measurements in centimetres</caption>
                  <thead><tr><th scope="col">cm</th><th scope="col">10</th><th scope="col">12</th><th scope="col">14</th></tr></thead>
                  <tbody>{ROWS.map(([n, ...v]) => <tr key={n}><th scope="row">{n}</th>{v.map((x, i) => <td key={i}>{x.toFixed(1)}</td>)}</tr>)}</tbody>
                </table>
              </div>
              <h3>Tech pack</h3><p>Front and back flats, measurements for every size, materials, cut list and sewing order.</p>
            </Reveal>
            <Reveal y={40} delay={0.08} className="pack__card">
              <div className="pack__art">
                <svg viewBox="756 0 630 742" role="img" aria-label="Skirt pattern laid across nine sheets of paper">
                  {[0, 1, 2].map((r) => [0, 1, 2].map((c) => <rect key={`${r}${c}`} className="pack__sheet" x={758 + c * 210} y={1 + r * 247} width="206" height="243" />))}
                  <g transform="translate(120 0)"><path className="pack__cut" d={NEST.skirt_front.cut[12]} /><path className="pack__seam" d={NEST.skirt_front.in[12]} /></g>
                </svg>
              </div>
              <h3>Full-size print</h3><p>Print at home across taped sheets, or send one long file to the plotter.</p>
            </Reveal>
            <Reveal y={40} delay={0.16} className="pack__card">
              <div className="pack__art"><img src="/media/design-marker.svg" alt="Dress pieces laid out on a length of cloth" loading="lazy" /></div>
              <h3>Cloth estimate</h3><p>About 1.20 m of 150 cm cloth for a UK 12, so you can cost a style early.</p>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="section" id="garments" aria-labelledby="garments-h" style={{ background: 'var(--bg-2)' }}>
        <div className="wrap">
          <div className="section-head section-head--split">
            <SplitWords id="garments-h" as="h2" className="h2" text="Patterns it drafts today." italic={['today.']} />
            <Reveal><p className="lead">Five garments, plus bodice, skirt and trouser blocks to build your own styles on. Work in standard sizes or enter one person&rsquo;s measurements.</p></Reveal>
          </div>
          <ul className="flats">
            {GARMENTS.map(([id, n, s]) => (
              <li key={id}><div><Flat id={id} label={`${n}, front`} /></div><b>{n}</b><span>{s}</span></li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
