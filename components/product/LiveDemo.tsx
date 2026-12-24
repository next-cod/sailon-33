"use client";

import { Fragment } from "react";
import { businessExamples } from "@/content/landing";
import { trackMarketingEvent } from "@/lib/analytics";
import { SaleonMark } from "@/components/ui/SaleonMark";

export function LiveDemo() {
  return (
    <fieldset id="demo" className="bot-examples">
      <legend className="lg:sr-only">Выберите пример</legend>
      {businessExamples.map(({ id, label, facts, messages, result }, index) => (
        <Fragment key={id}>
          <input
            className="example-choice sr-only"
            type="radio"
            name="business-example"
            id={`choice-${id}`}
            defaultChecked={index === 0}
            aria-controls={`example-${id}`}
            onChange={() => trackMarketingEvent("demo_scenario_switch")}
          />
          <label className="example-name" htmlFor={`choice-${id}`}>{label}</label>
          <article id={`example-${id}`} className="example-stage" aria-label={label}>
            <div className="example-info">
              <h3>Что знает бот</h3>
              <dl>
                {facts.map(([key, value]) => (
                  <div key={key}><dt>{key}</dt><dd>{value}</dd></div>
                ))}
              </dl>
            </div>
            <div className="example-chat">
              <h3><SaleonMark />Пример переписки</h3>
              <ol>
                {messages.map((text, i) => (
                  <li key={i}>
                    <span className="sr-only">{i % 2 ? "AI-бот" : "Клиент"}</span>
                    {text}
                  </li>
                ))}
              </ol>
              <p><strong>Итог</strong> {result}</p>
            </div>
          </article>
        </Fragment>
      ))}
    </fieldset>
  );
}
