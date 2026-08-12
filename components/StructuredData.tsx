export default function StructuredData() {
    const structuredData = {
        "@context": "https://schema.org",
        "@type": "Organization",

        name: "ViktechNG",

        description:
            "ViktechNG helps businesses build websites, grow their digital presence, and secure their technology.",

        url: "https://viktechng.com",

        email: "viktechsolutions@gmail.com",

        slogan: "Build. Grow. Secure.",

        knowsAbout: [
            "Web Development",
            "Digital Advertising",
            "Digital Growth",
            "Cybersecurity",
            "Penetration Testing",
        ],
    };

    return (
        <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{
                __html: JSON.stringify(structuredData),
            }}
        />
    );
}