import {Fragment} from 'react';
import {Grid} from './Grid';
import {Faqs} from './Faqs';
import {InformationHero} from './InformationHero';
import {TechInformation} from './TechInformation';
import {LogoGrid} from './LogoGrid';
import {Collaborators} from './Collaborators';
import {Careers} from './Careers';

type Module = {_type: string; _key: string; [key: string]: any};

type Props = {
  modules?: Module[];
  products?: any[];
};

export default function ModuleList({modules = [], products = []}: Props) {
  return (
    <Fragment>
      {modules.map((module) => {
        switch (module._type) {
          case 'grid':
            return (
              <Grid key={module._key} items={module.items} products={products} />
            );
          case 'faqs':
            return (
              <Faqs
                key={module._key}
                questions={module.questions}
                subtitle={module.subtitle}
                description={module.description}
              />
            );
          case 'informationHero':
            return (
              <InformationHero
                key={module._key}
                subtitle={module.subtitle}
                header={module.header}
                content={module.content}
              />
            );
          case 'techInformation':
            return (
              <TechInformation
                key={module._key}
                subtitle={module.subtitle}
                description={module.description}
                infoBlocks={module.infoBlocks}
              />
            );
          case 'logoGrid':
            return (
              <LogoGrid key={module._key} title={module.title} items={module.items} />
            );
          case 'collaborators':
            return <Collaborators key={module._key} items={module.items} />;
          case 'careers':
            return (
              <Careers
                key={module._key}
                subtitle={module.subtitle}
                body={module.body}
                cta={module.cta}
              />
            );
          default:
            return (
              <div
                key={module._key}
                className="p-4 border border-dashed text-center opacity-60"
              >
                missing module: {module._type}
              </div>
            );
        }
      })}
    </Fragment>
  );
}
