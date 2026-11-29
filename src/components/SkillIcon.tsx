import {
  siC,
  siCss,
  siDotnet,
  siEclipseide,
  siGit,
  siGithub,
  siHtml5,
  siIntellijidea,
  siJavascript,
  siMysql,
  siPostman,
  siPrimevue,
  siPycharm,
  siPython,
  siSwagger,
  siVuedotjs,
} from "simple-icons";

interface SkillIconProps {
  skill: string;
  className?: string;
}

function SimpleIconSvg({
  path,
  color,
  title,
  className = "w-7 h-7",
  badgeBg,
}: {
  path: string;
  color: string;
  title: string;
  className?: string;
  badgeBg?: string;
}) {
  if (badgeBg) {
    return (
      <span
        className={`inline-flex items-center justify-center rounded-md p-1 ${className}`}
        style={{ backgroundColor: badgeBg }}
      >
        <svg
          role="img"
          aria-label={title}
          viewBox="0 0 24 24"
          className="w-full h-full"
          fill={color}
        >
          <path d={path} />
        </svg>
      </span>
    );
  }

  return (
    <svg
      role="img"
      aria-label={title}
      viewBox="0 0 24 24"
      className={className}
      fill={color}
    >
      <path d={path} />
    </svg>
  );
}

export default function SkillIcon({ skill, className = "w-7 h-7" }: SkillIconProps) {
  switch (skill) {
    case "C":
      return <SimpleIconSvg path={siC.path} color="#00599C" title="C" className={className} />;

    case "Java":
      return (
        <svg role="img" aria-label="Java" viewBox="0 0 24 24" className={className} fill="none">
          <path
            d="M8.85 17.5s-.85.5.6.66c1.76.2 2.66.17 4.6-.2.05 0 .51.32 1.22.6-4.34 1.86-9.82-.1-6.42-1.06Z"
            fill="#5382A1"
          />
          <path
            d="M8.32 15.08s-.95.7.5.85c1.89.2 3.38.21 5.97-.28 0 0 .35.35.9.55-5.22 1.53-11.03.12-7.37-1.12Z"
            fill="#5382A1"
          />
          <path
            d="M13.15 11.45c1.08 1.24-.28 2.36-.28 2.36s2.74-1.42 1.48-3.19c-1.17-1.65-2.08-2.47 2.8-5.3 0 0-7.66 1.91-4 6.13Z"
            fill="#E76F00"
          />
          <path
            d="M18.57 18.23s.63.52-.69.92c-2.51.76-10.45.99-12.66.03-.79-.34.69-.82 1.16-.92.49-.1.77-.08.77-.08-.88-.62-5.7 1.22-2.45 1.75 8.88 1.44 16.18-.65 13.87-1.7Z"
            fill="#5382A1"
          />
          <path
            d="M9.26 12.56s-4.03.96-1.43 1.3c1.1.15 3.29.11 5.33-.06 1.67-.14 3.34-.44 3.34-.44s-.59.25-1.01.54c-4.09 1.08-11.99.58-9.71-.52 1.92-.93 3.48-.82 3.48-.82Z"
            fill="#5382A1"
          />
          <path
            d="M16.47 16.59c4.15-2.16 2.23-4.23.89-3.95-.33.07-.48.13-.48.13s.12-.19.35-.27c2.65-.93 4.68 2.75-.85 4.21 0 0 .06-.06.09-.12Z"
            fill="#5382A1"
          />
          <path
            d="M14.42 2.5s2.3 2.3-2.18 5.83c-3.59 2.84-.82 4.46 0 6.31-2.09-1.89-3.63-3.56-2.6-5.11 1.51-2.28 5.69-3.39 4.78-7.03Z"
            fill="#E76F00"
          />
          <path
            d="M9.67 21.35c3.99.26 10.12-.14 10.27-2.02 0 0-.28.71-3.3 1.28-3.41.64-7.61.57-10.11.16 0 0 .51.42 3.14.58Z"
            fill="#5382A1"
          />
        </svg>
      );

    case "Python":
      return (
        <SimpleIconSvg
          path={siPython.path}
          color={`#${siPython.hex}`}
          title="Python"
          className={className}
        />
      );

    case "C#":
      return (
        <svg role="img" aria-label="C#" viewBox="0 0 24 24" className={className} fill="none">
          <path
            d="M12 2L3 7v10l9 5 9-5V7l-9-5z"
            fill="#68217A"
          />
          <path
            d="M12 2L3 7v10l9 5V2z"
            fill="#9B4F96"
            fillOpacity="0.45"
          />
          <path
            d="M11.6 15.6a3.6 3.6 0 1 1 0-7.2c1.2 0 2.26.58 2.9 1.48l-1.56.9a1.8 1.8 0 1 0 0 2.44l1.56.9a3.58 3.58 0 0 1-2.9 1.48Z"
            fill="#FFFFFF"
          />
          <path
            d="M15.8 10.6h.8v1h1v.8h-1v1h.8v.8h-.8v1h-.8v-1h-.8v1h-.8v-1h-.8v-.8h.8v-1h-.8v-.8h.8v-1h.8v1h.8v-1Zm0 1.8h-.8v1h.8v-1Z"
            fill="#FFFFFF"
          />
        </svg>
      );

    case "HTML":
      return (
        <SimpleIconSvg
          path={siHtml5.path}
          color={`#${siHtml5.hex}`}
          title="HTML"
          className={className}
        />
      );

    case "CSS":
      return (
        <SimpleIconSvg
          path={siCss.path}
          color={`#${siCss.hex}`}
          title="CSS"
          className={className}
        />
      );

    case "JavaScript":
      return (
        <SimpleIconSvg
          path={siJavascript.path}
          color={`#${siJavascript.hex}`}
          title="JavaScript"
          className={className}
          badgeBg="#111111"
        />
      );

    case "Vue.js":
      return (
        <SimpleIconSvg
          path={siVuedotjs.path}
          color={`#${siVuedotjs.hex}`}
          title="Vue.js"
          className={className}
        />
      );

    case "PrimeVue":
      return (
        <SimpleIconSvg
          path={siPrimevue.path}
          color={`#${siPrimevue.hex}`}
          title="PrimeVue"
          className={className}
        />
      );

    case "ASP.NET Core":
      return (
        <SimpleIconSvg
          path={siDotnet.path}
          color={`#${siDotnet.hex}`}
          title="ASP.NET Core"
          className={className}
        />
      );

    case "MySQL":
      return (
        <SimpleIconSvg
          path={siMysql.path}
          color={`#${siMysql.hex}`}
          title="MySQL"
          className={className}
        />
      );

    case "SQL Server":
      return (
        <svg role="img" aria-label="SQL Server" viewBox="0 0 24 24" className={className} fill="none">
          <ellipse cx="12" cy="5.5" rx="7.5" ry="2.8" fill="#CC2927" />
          <path
            d="M4.5 5.5v4.3c0 1.55 3.36 2.8 7.5 2.8s7.5-1.25 7.5-2.8V5.5"
            stroke="#CC2927"
            strokeWidth="1.6"
          />
          <path
            d="M4.5 9.8v4.3c0 1.55 3.36 2.8 7.5 2.8s7.5-1.25 7.5-2.8V9.8"
            stroke="#CC2927"
            strokeWidth="1.6"
          />
          <path
            d="M4.5 14.1v4.4c0 1.55 3.36 2.8 7.5 2.8s7.5-1.25 7.5-2.8v-4.4"
            stroke="#CC2927"
            strokeWidth="1.6"
          />
        </svg>
      );

    case "Git":
      return (
        <SimpleIconSvg
          path={siGit.path}
          color={`#${siGit.hex}`}
          title="Git"
          className={className}
        />
      );

    case "GitHub":
      return (
        <SimpleIconSvg
          path={siGithub.path}
          color={`#${siGithub.hex}`}
          title="GitHub"
          className={className}
        />
      );

    case "Swagger":
      return (
        <SimpleIconSvg
          path={siSwagger.path}
          color="#6BBD00"
          title="Swagger"
          className={className}
        />
      );

    case "Postman":
      return (
        <SimpleIconSvg
          path={siPostman.path}
          color={`#${siPostman.hex}`}
          title="Postman"
          className={className}
        />
      );

    case "Visual Studio":
      return (
        <svg role="img" aria-label="Visual Studio" viewBox="0 0 24 24" className={className} fill="none">
          <path
            d="M17.5 2.5 8.9 10.4 4.5 7 2.5 8v8l2 1 4.4-3.4 8.6 7.9 4-1.7V4.2l-4-1.7Zm0 4.6v9.8L12.1 12l5.4-4.9Z"
            fill="#5C2D91"
          />
        </svg>
      );

    case "VS Code":
      return (
        <svg role="img" aria-label="VS Code" viewBox="0 0 24 24" className={className} fill="none">
          <path
            d="M17.4 2.3 9.2 10 4.8 6.7 3 7.6v8.8l1.8.9 4.4-3.3 8.2 7.7 3.6-1.5V3.8l-3.6-1.5Zm-.3 4.8v9.8L12.4 12l4.7-4.9Z"
            fill="#007ACC"
          />
        </svg>
      );

    case "IntelliJ IDEA":
      return (
        <SimpleIconSvg
          path={siIntellijidea.path}
          color="#000000"
          title="IntelliJ IDEA"
          className={className}
        />
      );

    case "PyCharm":
      return (
        <SimpleIconSvg
          path={siPycharm.path}
          color="#000000"
          title="PyCharm"
          className={className}
        />
      );

    case "Eclipse":
      return (
        <SimpleIconSvg
          path={siEclipseide.path}
          color={`#${siEclipseide.hex}`}
          title="Eclipse"
          className={className}
        />
      );

    // Custom thin monochrome line icons for concept / framework-level skills
    case "ADO.NET":
      return (
        <svg
          role="img"
          aria-label="ADO.NET concept icon"
          viewBox="0 0 24 24"
          className={className}
          fill="none"
          stroke="#0a0a0a"
          strokeWidth="1.35"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <ellipse cx="12" cy="5.5" rx="6.5" ry="2.2" />
          <path d="M5.5 5.5v4.5c0 1.2 2.9 2.2 6.5 2.2s6.5-1 6.5-2.2V5.5" />
          <path d="M12 12.2v4.3" />
          <path d="M7.5 16.5h9" />
          <circle cx="7.5" cy="19" r="1.5" />
          <circle cx="16.5" cy="19" r="1.5" />
        </svg>
      );

    case "Entity Framework Core":
      return (
        <svg
          role="img"
          aria-label="Entity Framework Core concept icon"
          viewBox="0 0 24 24"
          className={className}
          fill="none"
          stroke="#0a0a0a"
          strokeWidth="1.35"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <rect x="3.5" y="4" width="6.5" height="5.5" rx="1.2" />
          <rect x="14" y="4" width="6.5" height="5.5" rx="1.2" />
          <rect x="8.75" y="14.5" width="6.5" height="5.5" rx="1.2" />
          <path d="M6.75 9.5v2.5h10.5V9.5" />
          <path d="M12 12v2.5" />
        </svg>
      );

    case "REST API Development":
    default:
      return (
        <svg
          role="img"
          aria-label={`${skill} concept icon`}
          viewBox="0 0 24 24"
          className={className}
          fill="none"
          stroke="#0a0a0a"
          strokeWidth="1.35"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M7.5 8 4 12l3.5 4" />
          <path d="M16.5 8 20 12l-3.5 4" />
          <path d="M13.5 6.5 10.5 17.5" />
        </svg>
      );
  }
}
