const ProcessSection = () => {
  return (
    <section id="process">
      <div className="wrap">
        <div className="section-head reveal">
          <div>
            <div className="eyebrow">Stratum III — Craft</div>

            <h2
              style={{
                fontSize: "clamp(28px,3.2vw,42px)",
                maxWidth: "16ch",
              }}
            >
              From mountain to masterpiece, eight stages deep
            </h2>
          </div>

          <p className="lede">
            Each block moves through eight controlled stages before it ever
            leaves the yard.
          </p>
        </div>

        <div className="process-list" id="processList">
          <div className="process-rail">
            <div className="fill" id="processFill"></div>
          </div>

          {/* Step 1 */}
          <div className="p-step" data-stone="rough1">
            <div className="p-dot">01</div>

            <div className="p-body">
              <div className="p-text">
                <h4>Quarry Extraction</h4>

                <p>
                  Full granite blocks are drilled and lifted from the quarry
                  face with minimal fracture, preserving the stone's natural
                  strength.
                </p>
              </div>

              <div className="p-visual tex" data-stone="rough1"></div>
            </div>
          </div>

          {/* Continue Steps 2-8 the same way */}
        </div>
      </div>
    </section>
  );
};

export default ProcessSection;