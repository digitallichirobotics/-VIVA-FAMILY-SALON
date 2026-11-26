import { useRef } from 'react';
import { serviceMenu } from './services';

export default function ServicePicker({value, onChange}: {value: string; onChange: (service: string) => void}) {
  const list = useRef<HTMLDetailsElement>(null);

  function close() {
    if (!list.current) return;
    list.current.open = false;
    list.current.querySelector('summary')?.focus();
  }

  function choose(service: string) {
    onChange(service);
    close();
  }

  return (
    <details className="servicePicker wide" ref={list} onKeyDown={event => {
      if (event.key === 'Escape' && list.current?.open) {
        event.preventDefault();
        event.stopPropagation();
        close();
      }
    }}>
      <summary>
        <span className="servicePickerLabel">Service</span>
        <span className="servicePickerValue">{value} <span aria-hidden="true">&#8964;</span></span>
      </summary>
      <input type="hidden" name="service" value={value}/>
      <div className="servicePickerOptions">
        {serviceMenu.map(({title, services}) => (
          <div className="servicePickerGroup" key={title}>
            <p>{title}</p>
            {services.map(({name}) => (
              <button type="button" key={name} aria-pressed={value === name} onClick={() => choose(name)}>{name}</button>
            ))}
          </div>
        ))}
        <button type="button" aria-pressed={value === 'Other / consultation'} onClick={() => choose('Other / consultation')}>Other / consultation</button>
      </div>
    </details>
  );
}
