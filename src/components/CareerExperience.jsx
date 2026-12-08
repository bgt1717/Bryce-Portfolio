import "./CareerExperience.css";

function CareerExperience() {
  return (
    <section id="Career" className="career-section">
      <div className="career-container">

        <h1 className="section-title">Career Experience</h1>

        <p className="career-intro">
          My professional experience combines retail operations,
          pricing strategy, and data analytics.
        </p>

        <div className="career-timeline">

          {/* Merchandising Pricing Analyst */}
          <div className="career-item">

            <div className="career-marker"></div>

            <div className="career-card">

              <div className="career-header">
                <div>
                  <h3>Merchandising Pricing Analyst</h3>
                  <h4>Mattress Firm</h4>
                </div>

                <span className="career-date">
                  July 2024 – November 2026
                </span>
              </div>

              <p className="career-location">
                Remote, Austin, TX
              </p>

              <ul>
                <li>
                  Developed custom Power BI dashboards comparing
                  Mattress Firm's online and in-store pricing
                  against competitors to identify pricing
                  opportunities.
                </li>

                <li>
                  Used SQL and Excel to analyze sales, ticketing,
                  inventory, and market data, identifying trends
                  and pricing optimization opportunities.
                </li>

                <li>
                  Evaluated competitive pricing and sales
                  performance to develop weekly e-commerce and
                  in-store pricing recommendations supporting
                  revenue growth and margin optimization.
                </li>

                <li>
                  Presented pricing insights during weekly
                  e-commerce reviews and monitored KPIs including
                  sales, units, conversion, ticket count,
                  advertising spend, and revenue mix.
                </li>
              </ul>

              <div className="career-skills">
                <span>SQL</span>
                <span>Excel</span>
                <span>Power BI</span>
                <span>Pricing Analytics</span>
                <span>KPI Reporting</span>
              </div>

            </div>
          </div>

          {/* Senior Sleep Expert */}
          <div className="career-item">

            <div className="career-marker"></div>

            <div className="career-card">

              <div className="career-header">
                <div>
                  <h3>Senior Sleep Expert</h3>
                  <h4>Mattress Firm</h4>
                </div>

                <span className="career-date">
                  January 2015 – July 2024
                </span>
              </div>

              <p className="career-location">
                Austin, Texas
              </p>

              <ul>
                <li>
                  Generated approximately $900K in average
                  annual sales over nine years by analyzing
                  sales performance and customer purchasing
                  trends.
                </li>

                <li>
                  Trained and mentored 15+ employees on
                  purchasing processes, company applications,
                  and technical programs; achieved $100K
                  monthly sales across six fiscal periods.
                </li>

                <li>
                  Analyzed customer needs, purchasing behavior,
                  and product performance to recommend tailored
                  solutions, strengthen customer relationships,
                  and drive sales growth.
                </li>
              </ul>

              <div className="career-skills">
                <span>Sales Performance</span>
                <span>Retail Operations</span>
                <span>Leadership</span>
                <span>Customer Analytics</span>
              </div>

            </div>
          </div>

        </div>
      </div>
    </section>
  );
}

export default CareerExperience;
