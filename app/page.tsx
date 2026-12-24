import Link from "next/link";

// @next-codemod-ignore Cache Components adoption: this segment temporarily allows blocking.
// Remove this opt-out after verifying the segment passes validation without it.
// See: https://nextjs.org/docs/app/guides/migrating-to-cache-components
export const instant = false;

export default function Home() {
  return (
    <main id="main-content" className="site-main">
      <h1>Hi there!</h1>
      <p>
        My name is Stephen Yang, and welcome to my corner of the internet!
      </p>
      <p>
        I&apos;m interested in mechatronics and the intersection of software engineering and physical systems. I studied computer engineering at the <a href="https://www.utoronto.ca/">University of Toronto</a>. Currently, I&apos;m working through my MASc under the supervision of professor <a href="https://www.mie.utoronto.ca/faculty_staff/diller/">Eric Diller</a>, where I focus on the simulation and development of millimeter scale medical microrobots.
      </p>
      <p>
        Previously, I worked on FPGA IP Development at <a href="https://www.intel.com/content/www/us/en/products/programmable.html">Intel</a>, and at the <a href="https://www.dsp.utoronto.ca/">UofT Multimedia Lab</a> on ML for computational pathology. Read more on my <a href="/docs/resume.pdf">resume</a> or <a href="/docs/CV.pdf">CV</a>.
      </p>
      <p>
        In my free time, I enjoy brewing coffee (V60 and Moka), lifting rocks, 3D printing, taking <a href="https://www.instagram.com/stephyangshoots">photos</a> and <a href="https://app.thestorygraph.com/profile/stepheny">reading</a>.
      </p>
      <p>
        Feel free to reach out via <a href="mailto:stephy.yang@mail.utoronto.ca">email</a>. If you&apos;re looking for course notes I took during my time at the University of Toronto, check out <Link href="/notes">notes</Link>.
      </p>
      <h2>Selected work</h2>
      <ul className="paper-list">
        <li>
          <a href="/docs/parkore.pdf">PARKore: Parallel, Asynchronous, Relaxed K-Core Decomposition</a>
        </li>
        <li>
          <a href="/docs/ds_in_epilepsy.pdf">Dynamical Systems for Epilepsy Prediction</a>
        </li>
        <li>
          <a href="/docs/capstone.pdf">Actuator Modelling for Simulation of Energy-Efficient Human-Robot Walking</a>
        </li>
      </ul>
    </main>
  );
}
