const IncludedMark = ({ label }: { label: string }) => (
    <svg
        aria-label={label}
        fill={'none'}
        height={20}
        role={'img'}
        stroke={'currentColor'}
        strokeLinecap={'round'}
        strokeLinejoin={'round'}
        strokeWidth={2}
        viewBox={'0 0 24 24'}
        width={20}
    >
        <path d={'M4 12l5 5L20 6'} />
    </svg>
);

export default IncludedMark;
