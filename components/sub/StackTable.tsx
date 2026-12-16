import React from 'react';

/**
 * Real comparison table (easy for people and AI answers to read). On phones every row becomes a card,
 * with the column name above each value, so nothing is cut or scrolls sideways.
 */
export default function StackTable({ caption, columns, rows, highlight }: { caption: string; columns: string[]; rows: string[][]; highlight?: number }) {
  return (
    <div data-anim="up" className="md:overflow-hidden md:rounded-[1.75rem] md:bg-white md:shadow-[0_30px_60px_-40px_rgba(0,40,85,0.4)] md:ring-1 md:ring-star-dark/5">
      <table role="table" className="block w-full text-left md:table md:table-fixed">
        <caption className="sr-only">{caption}</caption>
        <thead role="rowgroup" className="sr-only md:not-sr-only md:table-header-group">
          <tr role="row">
            {columns.map((c, i) => (
              <th key={c || 'topic'} role="columnheader" scope="col" className={`p-5 align-bottom text-sm font-bold leading-snug md:border-b md:border-slate-100 ${highlight === i ? 'bg-star-blue text-white' : 'text-star-dark'}`}>
                {c || <span className="sr-only">Topic</span>}
              </th>
            ))}
          </tr>
        </thead>
        <tbody role="rowgroup" className="block space-y-4 md:table-row-group">
          {rows.map((r) => (
            <tr
              key={r[0]}
              role="row"
              className="block overflow-hidden rounded-2xl bg-white ring-1 ring-star-dark/5 md:table-row md:rounded-none md:ring-0 md:[&:not(:last-child)>*]:border-b md:[&:not(:last-child)>*]:border-slate-100"
            >
              {r.map((v, i) =>
                i === 0 ? (
                  <th key={i} role="rowheader" scope="row" className="block px-5 pb-1 pt-5 text-left font-serif text-xl font-medium text-star-dark md:table-cell md:p-5 md:align-top md:font-sans md:text-[15px] md:font-bold">
                    {v}
                  </th>
                ) : (
                  <td
                    key={i}
                    role="cell"
                    className={`block px-5 py-3 text-[15px] leading-relaxed last:pb-5 md:table-cell md:p-5 md:align-top ${highlight === i ? 'bg-star-blue/[0.06] font-semibold text-star-dark' : 'text-slate-600'}`}
                  >
                    <span className="mb-1 block text-[11px] font-bold uppercase tracking-[0.14em] text-slate-500 md:hidden">{columns[i]}</span>
                    {v}
                  </td>
                ),
              )}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
