"use client";

import { useState } from "react";
import {
  PATH_PAGE_CLOUD_BILL,
  PATH_PAGE_ENTRY_ROWS,
  type PathGame as PathGameConfig,
} from "@/data/pathPages";

function ChoiceButton({
  index,
  pick,
  rightIndex,
  className,
  onPick,
  children,
}: {
  index: number;
  pick: number;
  rightIndex: number;
  className?: string;
  onPick: (index: number) => void;
  children: React.ReactNode;
}) {
  const pressed = pick === index;
  return (
    <button
      type="button"
      className={
        className
          ? `nx-brk nx-game-choice ${className}`
          : "nx-brk nx-game-choice"
      }
      aria-pressed={pressed}
      data-correct={pressed ? String(index === rightIndex) : undefined}
      onClick={() => onPick(index)}
    >
      {children}
    </button>
  );
}

export default function PathGame({ game }: { game: PathGameConfig }) {
  const [pick, setPick] = useState(-1);
  const picked = pick >= 0;
  const right = pick === game.rightIndex;
  const choiceProps = {
    pick,
    rightIndex: game.rightIndex,
    onPick: setPick,
  };

  return (
    <div>
      {game.kind === "ticket" ? (
        <div className="nx-game-card">
          <div className="nx-game-ticket-head">
            <span>Dana, Sales</span>
            <span className="nx-game-urgent">Urgent</span>
          </div>
          <p className="nx-game-ticket-title">
            My internet is broken and I have a call in 10 minutes!
          </p>
          <div className="nx-game-choices">
            {game.choices.map((choice, index) => (
              <ChoiceButton key={choice.id} index={index} {...choiceProps}>
                {choice.label}
              </ChoiceButton>
            ))}
          </div>
        </div>
      ) : null}

      {game.kind === "network" ? (
        <div className="nx-game-card">
          <div className="nx-game-network">
            <ChoiceButton index={0} {...choiceProps}>{game.choices[0].label}</ChoiceButton>
            <div className="nx-game-stem" aria-hidden="true" />
            <ChoiceButton index={1} {...choiceProps}>{game.choices[1].label}</ChoiceButton>
            <div className="nx-game-stem" aria-hidden="true" />
          </div>
          <div className="nx-game-split" aria-hidden="true" />
          <div className="nx-game-floors">
            <div className="nx-game-floor">
              <div className="nx-game-stem" aria-hidden="true" />
              <ChoiceButton index={2} {...choiceProps}>{game.choices[2].label}</ChoiceButton>
              <div className="nx-game-stem" aria-hidden="true" />
              <div className="nx-game-floor-ok">Everyone online</div>
            </div>
            <div className="nx-game-floor">
              <div className="nx-game-stem" aria-hidden="true" />
              <ChoiceButton index={3} {...choiceProps}>{game.choices[3].label}</ChoiceButton>
              <div className="nx-game-stem" aria-hidden="true" />
              <div className="nx-game-floor-bad">Nobody online</div>
            </div>
          </div>
        </div>
      ) : null}

      {game.kind === "bill" ? (
        <div className="nx-game-card nx-game-bill">
          <div className="nx-game-bill-head">
            <span>Service</span>
            <span className="nx-game-num">Last month</span>
            <span className="nx-game-num">This month</span>
          </div>
          {PATH_PAGE_CLOUD_BILL.map((row, index) => (
            <ChoiceButton key={row.service} index={index} className="nx-game-bill-row" {...choiceProps}>
              <span>{row.service}</span>
              <span className="nx-game-num">{row.last}</span>
              <span className="nx-game-num">{row.current}</span>
            </ChoiceButton>
          ))}
          <div className="nx-game-bill-total">
            <span>Total</span>
            <span className="nx-game-num">$119</span>
            <span className="nx-game-num">$336</span>
          </div>
        </div>
      ) : null}

      {game.kind === "email" ? (
        <div className="nx-game-card nx-game-email">
          <div className="nx-game-email-title">Your direct deposit is on hold</div>
          <ChoiceButton index={0} {...choiceProps}>
            <strong>Payroll Team</strong>{" "}
            <span className="nx-game-email-from">
              payroll@lakeside-payro11.example
            </span>
          </ChoiceButton>
          <ChoiceButton index={1} {...choiceProps}>Hi Jordan,</ChoiceButton>
          <ChoiceButton index={2} className="nx-game-email-urgent" {...choiceProps}>
            Confirm your bank details by 5 PM today or you will not be paid.
          </ChoiceButton>
          <ChoiceButton index={3} {...choiceProps}>
            Thanks,
            <br />
            Lakeside Dental Payroll
          </ChoiceButton>
        </div>
      ) : null}

      {game.kind === "code" ? (
        <div className="nx-game-card">
          <div className="nx-game-note">
            <div className="nx-game-note-label">Doctor&apos;s note</div>
            <p>
              New patient, first time seen for this injury. Fell off a ladder and
              landed on the right hand. X-ray shows a break at the lower end of
              the radius, near the wrist. Skin is not broken.
            </p>
          </div>
          <div className="nx-game-choices">
            {game.choices.map((choice, index) => (
              <ChoiceButton key={choice.id} index={index} {...choiceProps}>
                <span className="nx-game-code">{choice.label}</span>
                <span className="nx-game-code-detail">{choice.detail}</span>
              </ChoiceButton>
            ))}
          </div>
        </div>
      ) : null}

      {game.kind === "drive" ? (
        <div className="nx-game-card">
          <div
            className="nx-game-racks"
            role="img"
            aria-label="Three servers. The only yellow warning light is on WEB-03, slot 1."
          >
            {["WEB-01", "WEB-02", "WEB-03"].map((name) => (
              <div key={name} className="nx-game-rack">
                <span className="nx-game-rack-name">{name}</span>
                <span className="nx-game-slot">
                  <span
                    className={
                      name === "WEB-03" ? "nx-game-led is-warn" : "nx-game-led"
                    }
                  />
                  Slot 1
                </span>
                <span className="nx-game-slot">
                  <span className="nx-game-led" />
                  Slot 2
                </span>
              </div>
            ))}
          </div>
          <div className="nx-game-choices">
            {game.choices.map((choice, index) => (
              <ChoiceButton key={choice.id} index={index} {...choiceProps}>
                {choice.label}
              </ChoiceButton>
            ))}
          </div>
        </div>
      ) : null}

      {game.kind === "phone" ? (
        <div className="nx-game-card">
          <div className="nx-game-phones">
            <div className="nx-game-phone is-dead">
              <div className="nx-game-phone-screen">&nbsp;</div>
              <div className="nx-game-phone-name">Desk 4</div>
              <div>No screen, no lights</div>
            </div>
            <div className="nx-game-phone is-ok">
              <div className="nx-game-phone-screen">10:42</div>
              <div className="nx-game-phone-name">Desk 5</div>
              <div>Working</div>
            </div>
          </div>
          <div className="nx-game-choices">
            {game.choices.map((choice, index) => (
              <ChoiceButton key={choice.id} index={index} {...choiceProps}>
                {choice.label}
              </ChoiceButton>
            ))}
          </div>
        </div>
      ) : null}

      {game.kind === "results" ? (
        <div className="nx-game-card">
          <div className="nx-game-access">
            <div className="nx-game-access-row nx-game-floor-ok">
              <span>Doctors</span>
              <span>Can see results</span>
            </div>
            <div className="nx-game-access-row nx-game-floor-ok">
              <span>Lab staff</span>
              <span>Can see results</span>
            </div>
            <div className="nx-game-access-row nx-game-floor-bad">
              <span>Nurses</span>
              <span>Nothing shows</span>
            </div>
          </div>
          <div className="nx-game-choices">
            {game.choices.map((choice, index) => (
              <ChoiceButton key={choice.id} index={index} {...choiceProps}>
                {choice.label}
              </ChoiceButton>
            ))}
          </div>
        </div>
      ) : null}

      {game.kind === "typing" ? (
        <div className="nx-game-card nx-game-typing">
          <div className="nx-game-entry-head">
            <span>Paper form</span>
            <span>Typed in</span>
          </div>
          {PATH_PAGE_ENTRY_ROWS.map((row, index) => (
            <ChoiceButton
              key={row.field}
              index={index}
              className="nx-game-entry-row"
              {...choiceProps}
            >
              <span className="nx-game-entry-field">{row.field}</span>
              <span>{row.paper}</span>
              <span>{row.typed}</span>
            </ChoiceButton>
          ))}
        </div>
      ) : null}

      {game.kind === "button" ? (
        <div className="nx-game-card nx-game-buttons">
          <ChoiceButton index={0} className="nx-game-button-choice" {...choiceProps}>
            <span className="nx-game-button-label">Button A</span>
            <span className="nx-game-button-preview">
              <span className="nx-game-btn-a">Submit</span>
            </span>
          </ChoiceButton>
          <ChoiceButton index={1} className="nx-game-button-choice" {...choiceProps}>
            <span className="nx-game-button-label">Button B</span>
            <span className="nx-game-button-preview">
              <span className="nx-game-btn-b">Click here</span>
            </span>
          </ChoiceButton>
          <ChoiceButton index={2} className="nx-game-button-choice" {...choiceProps}>
            <span className="nx-game-button-label">Button C</span>
            <span className="nx-game-button-preview">
              <span className="nx-game-btn-c">Book a table</span>
            </span>
          </ChoiceButton>
        </div>
      ) : null}

      <div aria-live="polite">
        {picked ? (
          <div className="nx-game-feedback">
            <div className="nx-game-verdict">{right ? "You got it" : "Not quite"}</div>
            <p>{game.choices[pick].feedback}</p>
          </div>
        ) : null}
      </div>
    </div>
  );
}
