// "Hands-on highlights" on the Home page: three themes, each a row of photo tiles
// pulled from the weekly folders, with a short note on what was done.
const w = (week, n) => `/images/weeks/week-${week}/${n}.jpg`

const work = [
  {
    tag: 'Cameras',
    title: 'Eyes on the office',
    blurb: 'From the recorder on the desk to the lens on the ceiling, I helped build the CCTV chain link by link.',
    tiles: [
      { photo: w(8, 6), week: 8, label: 'Live view test', note: 'Checking that the DVR shows every camera.' },
      { photo: w(8, 8), week: 8, label: 'Power wiring', note: 'A tangle of supply wires, tidied for the cameras.' },
      { photo: w(13, 2), week: 13, label: 'Crimping', note: 'Terminating network cable by hand.' },
      { photo: w(13, 1), week: 13, label: 'Wall mount', note: 'Fixing a camera just under the ceiling.' },
      { photo: w(14, 2), week: 14, label: 'Overhead work', note: 'Arms up, screwdriver ready.' },
      { photo: w(14, 11), week: 14, label: 'Outdoor pull', note: 'Feeding a cable through with a long pole.' },
    ],
  },
  {
    tag: 'Network',
    title: 'Cabinets and cables',
    blurb: 'Putting together a network cabinet from loose parts, then giving every cable a place to live.',
    tiles: [
      { photo: w(12, 2), week: 12, label: 'Flat pack', note: 'A cabinet in pieces, spread across the floor.' },
      { photo: w(12, 5), week: 12, label: 'Rail fitting', note: 'Lining up the mounting rails, hole by hole.' },
      { photo: w(14, 3), week: 14, label: 'Cable prep', note: 'Sorting the runs before they go in.' },
      { photo: w(14, 5), week: 14, label: 'Wall cabinet', note: 'Routing blue cables into the rack.' },
      { photo: w(15, 3), week: 15, label: 'Desk side', note: 'Keeping a workstation neat and traceable.' },
    ],
  },
  {
    tag: 'Computers',
    title: 'Keeping machines running',
    blurb: 'Opening units, upgrading systems and making sure every workstation starts up the way it should.',
    tiles: [
      { photo: w(11, 1), week: 11, label: 'Under the lid', note: 'Looking over the parts before the upgrade.' },
      { photo: w(11, 3), week: 11, label: 'Windows 11', note: 'Moving a unit up from Windows 10.' },
      { photo: w(15, 2), week: 15, label: 'Back panel', note: 'Power and display cables, plugged in firmly.' },
      { photo: w(15, 1), week: 15, label: 'First boot', note: 'Waiting for the Windows screen to appear.' },
      { photo: w(15, 4), week: 15, label: 'Last test', note: 'Typing and clicking before sign off.' },
    ],
  },
]

export default work
