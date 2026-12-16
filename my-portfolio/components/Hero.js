import Image from "next/image";
import Typing from "./Typing";

export default function Hero() {
  return (
    <section id="home" className="hero">
      <div className="container hero-inner">
        <div className="hero-text">
          <p className="eyebrow">Hi, I&apos;m</p>
          <h1>Rahull</h1>
          <h2 className="role">
            I&apos;m a{" "}
            <span className="gradient">
              <Typing
                words={["Full Stack Developer", "React Developer", "Problem Solver"]}
              />
            </span>
          </h2>
          <p className="intro">
            I build fast, modern, responsive web applications with
            React, Node.js and MongoDB.
          </p>
          <div className="hero-buttons">
            <a href="#projects" className="btn">View Projects</a>
            <a href="/resume.pdf" download className="btn btn-outline">
              Download CV
            </a>
            <a href="#contact" className="btn btn-outline">Contact Me</a>
          </div>
        </div>
        <div className="hero-image">
          <Image
            src="/profile.png"
            alt="Photo of Rahull"
            width={360}
            height={360}
            priority
          />
        </div>
      </div>
    </section>
  );
}