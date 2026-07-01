import SanityImage from '@/components/SanityImage';

export function LogoGrid({title, items = []}: {title?: string; items?: any[]}) {
  const isOddCount = items.length % 2 !== 0;

  return (
    <div className="bg-black">
      <div className="flex flex-col justify-between p-4">
        <span className="text-14 uppercase text-white text-center p-10">{title}</span>
      </div>
      <div className="grid grid-cols-2 800:grid-cols-3 gap-4 p-4 grid-bg">
        {items.map((item: any, index: number) => {
          const isLastItem = index === items.length - 1;
          const shouldHideOnMobile = isOddCount && isLastItem;
          return (
            <div
              key={item._key}
              className={`col-span-1 bg-black aspect-[1.4] flex items-center justify-center ${
                shouldHideOnMobile ? 'hidden 800:flex' : ''
              }`}
            >
              <div className="w-[70%] h-auto mx-auto">
                <SanityImage
                  image={item.image}
                  containerClasses="flex w-full items-center justify-center"
                  className="w-full h-auto max-w-[140px] object-contain mx-auto"
                  alt={item.title}
                  width={140}
                />
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
