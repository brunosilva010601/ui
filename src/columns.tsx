import type { ReactNode } from 'react';
import { useEffect, useRef, useState } from 'react';
import { cn } from './lib/utils';

type Props = {
    children: ReactNode;
};

type ColumnsProps = Props & {
    empty?: boolean;
};

export function Columns(props: ColumnsProps) {
    return (
        <div className="@container">
            <div
                className={cn(
                    'flex flex-col gap-5',
                    !props.empty &&
                        'lg:@min-[704px]:flex-row lg:@min-[704px]:items-start lg:@min-[704px]:gap-6 xl:@min-[704px]:gap-8',
                )}
            >
                {props.children}
            </div>
        </div>
    );
}

export function MainColumn(props: Props) {
    return (
        <div className="contents lg:@min-[704px]:flex lg:@min-[704px]:min-w-0 lg:@min-[704px]:flex-1 lg:@min-[704px]:flex-col lg:@min-[704px]:gap-5">
            {props.children}
        </div>
    );
}

type SideColumnProps = {
    children?: ReactNode;
};

function useFitsViewport() {
    const ref = useRef<HTMLDivElement>(null);
    const [fits, setFits] = useState(true);

    useEffect(() => {
        const element = ref.current;

        if (!element) {
            return;
        }

        const measure = () =>
            setFits(
                element.offsetHeight +
                    parseFloat(getComputedStyle(element).top) <=
                    window.innerHeight,
            );
        const observer = new ResizeObserver(measure);

        observer.observe(element);
        window.addEventListener('resize', measure);

        return () => {
            observer.disconnect();
            window.removeEventListener('resize', measure);
        };
    }, []);

    return { ref, fits };
}

export function SideColumn(props: SideColumnProps) {
    const { ref, fits } = useFitsViewport();

    return (
        <div
            ref={ref}
            className={cn(
                'contents lg:@min-[704px]:top-(--page-top) lg:@min-[704px]:flex lg:@min-[704px]:w-full lg:@min-[704px]:max-w-[288px] lg:@min-[704px]:shrink-0 lg:@min-[704px]:flex-col lg:@min-[704px]:gap-5 xl:@min-[704px]:max-w-sm',
                fits && 'lg:@min-[704px]:sticky',
            )}
        >
            {props.children}
        </div>
    );
}
