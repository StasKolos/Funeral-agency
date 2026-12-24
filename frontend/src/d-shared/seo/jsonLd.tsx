const JsonLd = ({ data }: { data: object }) => (
    <script
        dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, '\\u003c') }}
        type={'application/ld+json'}
    />
);

export default JsonLd;
