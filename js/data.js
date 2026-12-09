(function (global) {
  'use strict';

  var COURSE_CATALOG = [
    {
      id: 'python-data-science',
      title: 'Python for Data Science & Analytics',
      subtitle: 'Master NumPy, pandas, and exploratory data visualization to turn messy datasets into clear decisions.',
      category: 'Data Science',
      level: 'Beginner',
      durationHours: 18,
      rating: 4.8,
      reviewCount: 4120,
      enrolledCount: 142500,
      isNew: false,
      partner: { name: 'Stanford Data Lab', color: '#8C1515' },
      instructor: {
        name: 'Dr. Maya Lin',
        role: 'Principal Data Scientist, Stanford Data Lab',
        bio: 'Former quantitative researcher specializing in reproducible analytics pipelines and applied statistical computing.',
        initials: 'ML',
      },
      thumbnailTheme: {
        gradient: 'linear-gradient(135deg, #0056D2 0%, #00A6A6 100%)',
        icon: 'chart',
        label: 'Python & pandas',
      },
      skills: [
        'Python Programming',
        'pandas DataFrames',
        'NumPy Vectorization',
        'Data Cleaning',
        'Exploratory Analysis',
      ],
      outcomes: [
        'Write vectorized numerical computations in NumPy instead of slow Python loops',
        'Clean missing values, reshape tables, and join multi-source datasets with pandas',
        'Compute grouped aggregations and time-window metrics for business reporting',
        'Build publication-ready exploratory charts that surface trends and outliers',
      ],
      reviews: [
        {
          author: 'Daniel K.',
          rating: 5,
          date: '2026-10-14',
          text: 'The pandas indexing and groupby exercises finally made DataFrames click for me at work.',
        },
        {
          author: 'Priya N.',
          rating: 5,
          date: '2026-09-28',
          text: 'Clear explanations, practical transcripts, and quizzes that test real debugging scenarios.',
        },
      ],
      modules: [
        {
          id: 'pds-m1',
          title: 'Module 1: Python Foundations & NumPy Arrays',
          lessons: [
            {
              id: 'pds-m1-l1',
              title: 'Why Vectorization Matters in Scientific Python',
              type: 'video',
              durationMin: 14,
              summary: 'Understand memory layout and SIMD acceleration in NumPy arrays compared to native Python lists.',
              transcript:
                'Welcome to Python for Data Science. When analysts first move from spreadsheets to Python, they often iterate over rows using standard for-loops. While readable on a thousand rows, loops quickly become a bottleneck on ten million records.\n\nNumPy solves this by storing homogeneous numerical values in contiguous blocks of memory called ndarrays. Instead of resolving Python object types on every iteration, vectorized operations delegate the arithmetic directly to compiled C loops.\n\nIn this course, you will learn how to think in whole-array transformations—broadcasting scalars, masking invalid measurements with boolean arrays, and chaining expressive operations that run orders of magnitude faster.',
              keyPoints: [
                'Python lists store pointers to boxed objects, adding per-element overhead.',
                'NumPy ndarrays enforce uniform dtypes in contiguous memory buffers.',
                'Vectorized arithmetic and boolean masking eliminate explicit row loops.',
              ],
            },
            {
              id: 'pds-m1-l2',
              title: 'NumPy Array Shapes, Slicing, and Broadcasting',
              type: 'reading',
              durationMin: 12,
              summary: 'Reference guide to ndarray shapes, axis-based reductions, and broadcasting compatibility rules.',
              contentHtml:
                '<h4>Understanding Array Dimensions</h4><p>Every NumPy array exposes <code>.shape</code>, <code>.ndim</code>, and <code>.dtype</code>. Calling reductions such as <code>arr.mean(axis=0)</code> collapses rows to produce column summaries, whereas <code>axis=1</code> summarizes across columns.</p><h4>Broadcasting Rules</h4><ul><li>Align array shapes from the trailing (rightmost) dimension.</li><li>Two dimensions are compatible when they are equal or one of them is <code>1</code>.</li><li>Missing leading dimensions are implicitly treated as size <code>1</code>.</li></ul><pre><code>import numpy as np\nscores = np.array([[80, 90], [70, 85]])\ncenter = scores - scores.mean(axis=0)</code></pre>',
              keyPoints: [
                'axis=0 operates down rows; axis=1 operates across columns.',
                'Slices return views rather than copies, preserving memory.',
                'Broadcasting aligns trailing dimensions automatically.',
              ],
            },
            {
              id: 'pds-m1-l3',
              title: 'Module 1 Checkpoint: Arrays & Vectorization',
              type: 'quiz',
              durationMin: 10,
              summary: 'Verify your understanding of ndarray memory layout, axis reductions, and broadcasting.',
              questions: [
                {
                  prompt: 'Which attribute reports the number of rows and columns of a 2D NumPy array?',
                  options: ['arr.length', 'arr.shape', 'arr.count()', 'arr.dims'],
                  correctIndex: 1,
                  explanation: 'The .shape property returns a tuple describing the size along each axis, such as (rows, cols).',
                },
                {
                  prompt: 'In a 2D matrix of shape (100, 4), what shape does matrix.mean(axis=0) return?',
                  options: ['(100,)', '(4,)', '(1, 100)', '(100, 4)'],
                  correctIndex: 1,
                  explanation: 'Reducing along axis=0 collapses the 100 rows and leaves one mean value per column: shape (4,).',
                },
                {
                  prompt: 'Which pair of shapes is valid for NumPy broadcasting?',
                  options: ['(3, 4) and (3,)', '(3, 4) and (4,)', '(3, 4) and (2, 4)', '(3, 4) and (4, 3)'],
                  correctIndex: 1,
                  explanation: 'Trailing dimensions match (4 == 4), so (4,) broadcasts across the 3 rows of (3, 4).',
                },
              ],
            },
          ],
        },
        {
          id: 'pds-m2',
          title: 'Module 2: Data Wrangling with pandas',
          lessons: [
            {
              id: 'pds-m2-l1',
              title: 'Selecting, Filtering, and Chaining with .loc',
              type: 'video',
              durationMin: 16,
              summary: 'Avoid SettingWithCopyWarning by using explicit .loc indexers and method chaining.',
              transcript:
                'In real-world analytics, selecting subsets cleanly is half the battle. Beginners frequently write chained brackets like df[df.age > 30]["plan"] = "pro", which triggers pandas SettingWithCopyWarning because pandas cannot guarantee whether the intermediate slice is a view or a copy.\n\nInstead, always use .loc[row_mask, column_selection] for label-based filtering and assignment. When building multi-step transformations, prefer .assign() and .query() inside a readable pipeline.\n\nThis habit prevents subtle silent bugs when preparing feature tables or cleaning customer records.',
              keyPoints: [
                'Use .loc for label-based slicing and .iloc for integer positions.',
                'Avoid chained bracket assignment to prevent SettingWithCopyWarning.',
                'Use .assign() for pure, readable transformation pipelines.',
              ],
            },
            {
              id: 'pds-m2-l2',
              title: 'Handling Missing Values, Duplicates, and Merges',
              type: 'video',
              durationMin: 18,
              summary: 'Inspect null patterns, choose imputation vs. filtering, and audit join cardinality.',
              transcript:
                'Missing data rarely occurs completely at random. Before calling dropna(), measure the null rate per column and ask whether an absent value carries meaning—for example, a blank cancellation date means an active subscription.\n\nSimilarly, when combining order tables with user profiles via pd.merge(), pass validate="many_to_one" so pandas raises immediately if unexpected duplicate keys would silently inflate row counts and revenue sums.',
              keyPoints: [
                'Inspect df.isna().mean() before dropping or imputing missing values.',
                'Always check row counts before and after pd.merge() calls.',
                'Use validate="many_to_one" or "one_to_one" to guard against join explosions.',
              ],
            },
            {
              id: 'pds-m2-l3',
              title: 'Split-Apply-Combine with groupby and agg',
              type: 'reading',
              durationMin: 14,
              summary: 'Use named aggregations and transform() to compute group metrics cleanly.',
              contentHtml:
                '<h4>Named Aggregations</h4><p>Modern pandas lets you compute multiple summary metrics in one pass without creating messy MultiIndex columns:</p><pre><code>summary = (\n  orders\n  .groupby("region", as_index=False)\n  .agg(\n    total_revenue=("amount", "sum"),\n    order_count=("order_id", "nunique"),\n    avg_ticket=("amount", "mean")\n  )\n)</code></pre><h4>Group-Level Normalization</h4><p>When you need each row compared to its group mean while keeping the original index length, use <code>groupby(...).transform("mean")</code>.</p>',
              keyPoints: [
                'Named aggregations keep output column names flat and self-documenting.',
                'nunique counts distinct identifiers accurately even with duplicate rows.',
                'transform() broadcasts group statistics back to the original row index.',
              ],
            },
          ],
        },
        {
          id: 'pds-m3',
          title: 'Module 3: Exploratory Data Visualization & Reporting',
          lessons: [
            {
              id: 'pds-m3-l1',
              title: 'Choosing the Right Chart for Distributions & Trends',
              type: 'video',
              durationMin: 15,
              summary: 'Match analytical questions to histograms, box plots, scatter plots, and small multiples.',
              transcript:
                'An effective chart answers one question at a glance. Averages alone hide bimodal distributions and extreme skew; pair summary statistics with histograms or violin plots before drawing conclusions.\n\nWhen comparing more than four categories over time, avoid spaghetti line charts. Split the series into small multiples with shared y-axis scales so readers compare slopes accurately without color overload.',
              keyPoints: [
                'Histograms and ECDFs expose skew and multimodality hidden by means.',
                'Shared axis scales across small multiples prevent visual distortion.',
                'Direct data labels reduce eye travel compared to distant legends.',
              ],
            },
            {
              id: 'pds-m3-l2',
              title: 'Exploratory Checklist Before Modeling',
              type: 'reading',
              durationMin: 11,
              summary: 'A repeatable 5-step audit for schema, outliers, leakage, and temporal drift.',
              contentHtml:
                '<h4>Five Checks for Every New Dataset</h4><ul><li><strong>Grain verification:</strong> Confirm what one row represents (user, session, or transaction).</li><li><strong>Unit consistency:</strong> Check currencies, timezones, and percentages vs. decimals.</li><li><strong>Outlier inspection:</strong> Separate genuine extreme events from sensor or entry errors.</li><li><strong>Temporal coverage:</strong> Plot daily row counts to spot missing ingestion days.</li></ul>',
              keyPoints: [
                'Establish row grain before computing any averages or counts.',
                'Plot record counts over time to catch silent pipeline gaps.',
              ],
            },
            {
              id: 'pds-m3-l3',
              title: 'Final Assessment: Applied Python Analytics',
              type: 'quiz',
              durationMin: 12,
              summary: 'Synthesize pandas wrangling, join validation, and exploratory visualization choices.',
              questions: [
                {
                  prompt: 'Which pd.merge() parameter prevents silent row duplication when joining orders to a customer lookup table?',
                  options: ['how="outer"', 'validate="many_to_one"', 'sort=True', 'copy=False'],
                  correctIndex: 1,
                  explanation: 'validate="many_to_one" asserts that the right-hand customer table has unique keys and raises an error otherwise.',
                },
                {
                  prompt: 'Which pandas method returns a series matching the original DataFrame length with each group mean?',
                  options: ['.agg("mean")', '.transform("mean")', '.describe()', '.pivot_table()'],
                  correctIndex: 1,
                  explanation: 'transform() computes per-group values and aligns them back to the original row index.',
                },
                {
                  prompt: 'Why should small multiples generally share the same y-axis range?',
                  options: [
                    'To reduce PNG file size',
                    'To make slope and magnitude comparisons honest across panels',
                    'Because matplotlib forbids independent axes',
                    'To hide seasonal spikes',
                  ],
                  correctIndex: 1,
                  explanation: 'Shared scales ensure equal visual heights represent equal data values across panels.',
                },
              ],
            },
          ],
        },
      ],
    },
    {
      id: 'sql-analytics-mastery',
      title: 'SQL & Window Functions for Data Analytics',
      subtitle: 'Write expressive analytical SQL using CTEs, window functions, cohort retention queries, and query plan tuning.',
      category: 'Data Science',
      level: 'Intermediate',
      durationHours: 14,
      rating: 4.9,
      reviewCount: 2890,
      enrolledCount: 96400,
      isNew: false,
      partner: { name: 'DataCraft Institute', color: '#0F766E' },
      instructor: {
        name: 'Carlos Mendez',
        role: 'Staff Analytics Engineer, DataCraft Institute',
        bio: 'Built warehouse modeling standards for fintech and SaaS teams processing billions of daily events.',
        initials: 'CM',
      },
      thumbnailTheme: {
        gradient: 'linear-gradient(135deg, #0F766E 0%, #0284C7 100%)',
        icon: 'database',
        label: 'SQL Analytics',
      },
      skills: [
        'Analytical SQL',
        'Window Functions',
        'Common Table Expressions',
        'Cohort Analysis',
        'Query Optimization',
      ],
      outcomes: [
        'Structure complex multi-stage queries cleanly with modular Common Table Expressions (CTEs)',
        'Compute running totals, rankings, and period-over-period deltas with OVER() window frames',
        'Build weekly and monthly user retention cohorts directly in SQL',
        'Diagnose slow joins and full table scans using EXPLAIN plans',
      ],
      reviews: [
        {
          author: 'Hannah R.',
          rating: 5,
          date: '2026-11-02',
          text: 'The ROWS BETWEEN frame lesson solved a rolling 7-day metric bug I had struggled with for weeks.',
        },
        {
          author: 'Victor O.',
          rating: 5,
          date: '2026-10-19',
          text: 'Concise, practical, and focused on modern warehouse SQL rather than toy examples.',
        },
      ],
      modules: [
        {
          id: 'sql-m1',
          title: 'Module 1: Modular Queries with CTEs & Joins',
          lessons: [
            {
              id: 'sql-m1-l1',
              title: 'Logical Order of SQL Execution',
              type: 'video',
              durationMin: 13,
              summary: 'Learn why WHERE runs before SELECT and how HAVING filters post-aggregation groups.',
              transcript:
                'Although we write SELECT at the top of a query, the database engine evaluates FROM and JOIN first, followed by WHERE, GROUP BY, HAVING, SELECT, DISTINCT, and finally ORDER BY.\n\nUnderstanding this execution order explains why you cannot reference a column alias defined in SELECT inside a WHERE clause—and why filtering early in WHERE dramatically shrinks the rows entering an expensive GROUP BY.',
              keyPoints: [
                'Execution starts at FROM/JOIN, not SELECT.',
                'WHERE filters raw rows; HAVING filters aggregated groups.',
                'CTEs break complex logic into named, testable stages.',
              ],
            },
            {
              id: 'sql-m1-l2',
              title: 'LEFT JOIN Pitfalls & Filter Placement',
              type: 'reading',
              durationMin: 11,
              summary: 'Preserve unmatched left-table rows by placing right-table predicates inside ON instead of WHERE.',
              contentHtml:
                '<h4>ON vs. WHERE in Outer Joins</h4><p>Filtering a right-table column inside the <code>WHERE</code> clause turns a <code>LEFT JOIN</code> into an implicit <code>INNER JOIN</code> because NULL rows fail the predicate.</p><pre><code>SELECT u.user_id, COUNT(o.order_id) AS recent_orders\nFROM users u\nLEFT JOIN orders o\n  ON o.user_id = u.user_id\n  AND o.created_at &gt;= DATE \'2026-01-01\'\nGROUP BY u.user_id;</code></pre>',
              keyPoints: [
                'Right-table filters belong in the ON clause of a LEFT JOIN.',
                'Always test outer joins with a known zero-activity entity.',
              ],
            },
            {
              id: 'sql-m1-l3',
              title: 'Module 1 Checkpoint: Execution & Joins',
              type: 'quiz',
              durationMin: 9,
              summary: 'Test SQL evaluation order, CTE clarity, and outer join behavior.',
              questions: [
                {
                  prompt: 'Which SQL clause is evaluated first by the query planner?',
                  options: ['SELECT', 'WHERE', 'FROM / JOIN', 'ORDER BY'],
                  correctIndex: 2,
                  explanation: 'The engine resolves source tables and join conditions in FROM/JOIN before filtering or projecting.',
                },
                {
                  prompt: 'What happens if you add `WHERE o.status = \'paid\'` to a `LEFT JOIN orders o`?',
                  options: [
                    'Unmatched users remain with NULL status',
                    'Unmatched users are dropped, behaving like an INNER JOIN',
                    'SQL raises a syntax error',
                    'Orders are duplicated twice',
                  ],
                  correctIndex: 1,
                  explanation: 'NULL does not equal \'paid\', so WHERE removes all unmatched left-table rows.',
                },
                {
                  prompt: 'Why are CTEs (WITH blocks) preferred over deeply nested subqueries?',
                  options: [
                    'They bypass database permissions',
                    'They name intermediate datasets sequentially for readability and maintenance',
                    'They automatically create permanent tables',
                    'They disable query optimization',
                  ],
                  correctIndex: 1,
                  explanation: 'CTEs express transformations top-to-bottom as named logical steps.',
                },
              ],
            },
          ],
        },
        {
          id: 'sql-m2',
          title: 'Module 2: Window Functions & Rolling Metrics',
          lessons: [
            {
              id: 'sql-m2-l1',
              title: 'RANK, DENSE_RANK, and ROW_NUMBER Compared',
              type: 'video',
              durationMin: 15,
              summary: 'Choose the right ranking function for tie-breaking, deduplication, and top-N per group.',
              transcript:
                'Window functions compute values across a set of rows related to the current row without collapsing the result into a single summary row.\n\nWhen deduplicating event logs to keep only the latest event per user, ROW_NUMBER() OVER (PARTITION BY user_id ORDER BY event_time DESC) assigns unique sequential integers even if timestamps tie. By contrast, DENSE_RANK() preserves ties without skipping subsequent rank numbers—ideal for leaderboards.',
              keyPoints: [
                'Window functions retain row granularity unlike GROUP BY.',
                'ROW_NUMBER() guarantees unique 1..N ranks for deduplication.',
                'DENSE_RANK() leaves no gaps after tied values.',
              ],
            },
            {
              id: 'sql-m2-l2',
              title: 'LAG, LEAD, and Rolling Window Frames',
              type: 'video',
              durationMin: 16,
              summary: 'Compute day-over-day growth and 7-day moving averages using ROWS BETWEEN.',
              transcript:
                'Period-over-period comparisons no longer require awkward self-joins. LAG(revenue, 1) OVER (ORDER BY day) retrieves yesterday\'s revenue directly on today\'s row.\n\nFor moving averages, always specify ROWS BETWEEN 6 PRECEDING AND CURRENT ROW when your calendar is dense, or RANGE BETWEEN when handling sparse timestamps—otherwise default frames can behave unexpectedly when duplicate ORDER BY values exist.',
              keyPoints: [
                'LAG/LEAD inspect prior or subsequent rows in a partition.',
                'Explicitly declare ROWS BETWEEN for predictable rolling sums.',
              ],
            },
            {
              id: 'sql-m2-l3',
              title: 'Deduplication Pattern with QUALIFY or CTEs',
              type: 'reading',
              durationMin: 10,
              summary: 'Standardize "latest record per entity" queries across PostgreSQL, BigQuery, and Snowflake.',
              contentHtml:
                '<h4>Portable Latest-Row Pattern</h4><p>Standard SQL filters window results in an outer query or CTE because window functions execute after <code>WHERE</code>:</p><pre><code>WITH ranked AS (\n  SELECT *, ROW_NUMBER() OVER (PARTITION BY account_id ORDER BY updated_at DESC) AS rn\n  FROM account_snapshots\n)\nSELECT * FROM ranked WHERE rn = 1;</code></pre>',
              keyPoints: [
                'Window functions cannot appear in WHERE; wrap them in a CTE or use QUALIFY where supported.',
              ],
            },
          ],
        },
        {
          id: 'sql-m3',
          title: 'Module 3: Cohort Retention & Query Performance',
          lessons: [
            {
              id: 'sql-m3-l1',
              title: 'Building a Monthly Cohort Retention Table',
              type: 'video',
              durationMin: 17,
              summary: 'Anchor users to signup month and pivot active months into retention percentages.',
              transcript:
                'Retention analysis answers whether product changes actually keep learners coming back. First, compute each user\'s cohort_month using MIN(activity_month) or signup_date truncated to month.\n\nNext, join monthly activity back to the cohort table, calculate months_since_signup, count distinct active users per (cohort_month, months_since_signup), and divide by cohort size using FIRST_VALUE() or a cohort_sizes CTE.',
              keyPoints: [
                'Anchor every user to a single immutable cohort period.',
                'Measure activity in relative offsets (Month 0, Month 1, Month 2).',
              ],
            },
            {
              id: 'sql-m3-l2',
              title: 'Reading EXPLAIN Plans & SARGable Predicates',
              type: 'reading',
              durationMin: 12,
              summary: 'Keep predicates index-friendly so engines prune partitions and avoid sequential scans.',
              contentHtml:
                '<h4>Keep Columns Unwrapped in WHERE</h4><p>Wrapping an indexed or partitioned column in a function such as <code>YEAR(created_at) = 2026</code> often prevents index or partition pruning. Prefer half-open range predicates:</p><pre><code>WHERE created_at &gt;= TIMESTAMP \'2026-01-01 00:00:00\'\n  AND created_at &lt;  TIMESTAMP \'2027-01-01 00:00:00\'</code></pre>',
              keyPoints: [
                'Avoid applying functions to indexed columns on the left side of comparisons.',
                'Half-open date intervals (>= start AND < end) handle timestamps cleanly.',
              ],
            },
            {
              id: 'sql-m3-l3',
              title: 'Final Assessment: Analytical SQL Mastery',
              type: 'quiz',
              durationMin: 11,
              summary: 'Verify mastery of window frames, deduplication, and SARGable filtering.',
              questions: [
                {
                  prompt: 'For values [100, 100, 90], what ranks does DENSE_RANK() assign in descending order?',
                  options: ['1, 1, 3', '1, 2, 3', '1, 1, 2', '1, 2, 2'],
                  correctIndex: 2,
                  explanation: 'DENSE_RANK() assigns the same rank (1) to ties and increments by 1 (to 2) for the next distinct value.',
                },
                {
                  prompt: 'Which date filter best preserves index and partition pruning on created_at?',
                  options: [
                    'WHERE EXTRACT(YEAR FROM created_at) = 2026',
                    'WHERE CAST(created_at AS TEXT) LIKE "2026%"',
                    'WHERE created_at >= "2026-01-01" AND created_at < "2027-01-01"',
                    'WHERE DATE_TRUNC("year", created_at) = "2026-01-01"',
                  ],
                  correctIndex: 2,
                  explanation: 'Comparing the raw column against constant boundaries lets the engine prune partitions and use B-tree indexes.',
                },
                {
                  prompt: 'Which window clause defines a 7-row rolling frame ending at the current row?',
                  options: [
                    'ROWS BETWEEN 7 PRECEDING AND CURRENT ROW',
                    'ROWS BETWEEN 6 PRECEDING AND CURRENT ROW',
                    'PARTITION BY 7 ROWS',
                    'GROUP BY 6 PRECEDING',
                  ],
                  correctIndex: 1,
                  explanation: '6 preceding rows plus the current row equals 7 rows total.',
                },
              ],
            },
          ],
        },
      ],
    },
    {
      id: 'applied-machine-learning',
      title: 'Applied Machine Learning: Models & Evaluation',
      subtitle: 'Build leak-free supervised and unsupervised ML pipelines using cross-validation, regularization, and tree ensembles.',
      category: 'AI & Machine Learning',
      level: 'Intermediate',
      durationHours: 26,
      rating: 4.8,
      reviewCount: 3640,
      enrolledCount: 118200,
      isNew: false,
      partner: { name: 'DeepLearning Guild', color: '#4F46E5' },
      instructor: {
        name: 'Dr. Arjun Verma',
        role: 'Lead ML Architect, DeepLearning Guild',
        bio: 'Author of production ranking and churn-prediction systems across healthcare and e-commerce.',
        initials: 'AV',
      },
      thumbnailTheme: {
        gradient: 'linear-gradient(135deg, #4338CA 0%, #7C3AED 100%)',
        icon: 'brain',
        label: 'Applied ML',
      },
      skills: [
        'Supervised Learning',
        'Cross-Validation',
        'Feature Engineering',
        'Gradient Boosting',
        'Model Evaluation',
      ],
      outcomes: [
        'Prevent data leakage by encapsulating preprocessing inside scikit-learn Pipelines',
        'Select precision-recall, ROC-AUC, or RMSE metrics aligned to business costs',
        'Tune regularized linear models and gradient-boosted decision trees systematically',
        'Diagnose bias vs. variance using learning curves and validation splits',
      ],
      reviews: [
        {
          author: 'Sofia T.',
          rating: 5,
          date: '2026-10-29',
          text: 'Best explanation of why scaling before train-test split leaks information.',
        },
        {
          author: 'Ben M.',
          rating: 4.5,
          date: '2026-09-17',
          text: 'Very strong focus on evaluation metrics for imbalanced datasets.',
        },
      ],
      modules: [
        {
          id: 'aml-m1',
          title: 'Module 1: Validation, Leakage & Baselines',
          lessons: [
            {
              id: 'aml-m1-l1',
              title: 'Train/Validation/Test Splits & Data Leakage',
              type: 'video',
              durationMin: 16,
              summary: 'Keep test data strictly untouched and fit encoders only on training folds.',
              transcript:
                'Every realistic machine learning workflow starts by isolating a holdout test set before touching feature distributions. If you compute mean imputation or StandardScaler parameters on the entire dataset before splitting, test statistics leak into training.\n\nFor temporal data—such as predicting next-week churn—random k-fold splitting leaks future patterns into the past. Always use time-ordered splits when observations depend on time.',
              keyPoints: [
                'Fit scalers, imputers, and target encoders exclusively on training folds.',
                'Use time-based splits for forecasting and longitudinal user data.',
                'Start with a fast dummy or linear baseline before complex models.',
              ],
            },
            {
              id: 'aml-m1-l2',
              title: 'Leak-Free Pipelines in Practice',
              type: 'reading',
              durationMin: 12,
              summary: 'Compose ColumnTransformer and Pipeline objects so cross-validation remains airtight.',
              contentHtml:
                '<h4>Encapsulating Preprocessing</h4><p>Wrapping transformers inside a <code>Pipeline</code> guarantees that each cross-validation fold re-estimates scaling and encoding statistics strictly from its training split.</p><pre><code>pipe = Pipeline([\n  ("prep", ColumnTransformer([\n    ("num", StandardScaler(), num_cols),\n    ("cat", OneHotEncoder(handle_unknown="ignore"), cat_cols)\n  ])),\n  ("clf", LogisticRegression(max_iter=1000))\n])</code></pre>',
              keyPoints: [
                'handle_unknown="ignore" prevents crashes on unseen categories at inference time.',
              ],
            },
            {
              id: 'aml-m1-l3',
              title: 'Module 1 Checkpoint: Splits & Leakage',
              type: 'quiz',
              durationMin: 10,
              summary: 'Check your intuition on leakage, temporal splits, and baseline modeling.',
              questions: [
                {
                  prompt: 'When should StandardScaler.fit() be called during model development?',
                  options: [
                    'Once on the combined dataset before splitting',
                    'Only on the training split (or each CV training fold)',
                    'Only on the test split',
                    'After hyperparameter tuning on the test set',
                  ],
                  correctIndex: 1,
                  explanation: 'Fitting on the combined dataset leaks validation/test mean and variance into training.',
                },
                {
                  prompt: 'Which validation strategy is safest for predicting next-month credit defaults?',
                  options: [
                    'Shuffled 5-fold cross-validation',
                    'Leave-one-out CV',
                    'Time-ordered forward-chaining splits',
                    'Oversampling before splitting',
                  ],
                  correctIndex: 2,
                  explanation: 'Temporal data requires training strictly on past periods and validating on future periods.',
                },
                {
                  prompt: 'Why build a simple baseline model first?',
                  options: [
                    'To verify pipeline wiring and establish a minimum performance bar',
                    'Because linear models never overfit',
                    'To avoid collecting features',
                    'To bypass test-set evaluation',
                  ],
                  correctIndex: 0,
                  explanation: 'A simple baseline confirms data integrity and tells you whether complex models add real lift.',
                },
              ],
            },
          ],
        },
        {
          id: 'aml-m2',
          title: 'Module 2: Regularization & Tree Ensembles',
          lessons: [
            {
              id: 'aml-m2-l1',
              title: 'Bias-Variance Tradeoff: L1 vs. L2 Regularization',
              type: 'video',
              durationMin: 17,
              summary: 'Understand how Ridge and Lasso penalties constrain coefficient magnitude and feature sparsity.',
              transcript:
                'High-bias models underfit systematic patterns; high-variance models memorize training noise. Regularization adds a complexity penalty to the training objective.\n\nL2 (Ridge) shrinks correlated coefficients smoothly toward zero, stabilizing estimates. L1 (Lasso) drives weak coefficients all the way to zero, performing automatic feature selection.',
              keyPoints: [
                'L2 regularization shrinks weights proportionally without zeroing them.',
                'L1 regularization produces sparse models.',
              ],
            },
            {
              id: 'aml-m2-l2',
              title: 'Bagging vs. Gradient Boosting',
              type: 'video',
              durationMin: 19,
              summary: 'Contrast Random Forests (parallel variance reduction) with Boosted Trees (sequential residual fitting).',
              transcript:
                'Random Forests train hundreds of deep, independent trees on bootstrapped samples and random feature subsets, averaging predictions to slash variance.\n\nGradient Boosted Decision Trees build shallow trees sequentially, where each new tree fits the negative gradient (pseudo-residuals) of the previous ensemble. With early stopping on validation loss, boosting excels on structured tabular problems.',
              keyPoints: [
                'Bagging reduces variance by averaging independent trees.',
                'Boosting reduces bias sequentially by correcting prior errors.',
                'Early stopping prevents boosting from overfitting noisy labels.',
              ],
            },
            {
              id: 'aml-m2-l3',
              title: 'Hyperparameter Search Strategies',
              type: 'reading',
              durationMin: 11,
              summary: 'Why randomized search outperforms exhaustive grid search on wide parameter spaces.',
              contentHtml:
                '<h4>Grid vs. Randomized Search</h4><p>When only two of five hyperparameters strongly affect validation score, a fixed grid wastes evaluations testing unimportant combinations. Sampling from log-uniform distributions explores far more distinct values for learning rate and regularization strength within the same compute budget.</p>',
              keyPoints: [
                'Sample learning rates and regularization strengths on a log scale.',
              ],
            },
          ],
        },
        {
          id: 'aml-m3',
          title: 'Module 3: Metrics, Calibration & Deployment Readiness',
          lessons: [
            {
              id: 'aml-m3-l1',
              title: 'Precision, Recall, PR-AUC, and Threshold Tuning',
              type: 'video',
              durationMin: 16,
              summary: 'Evaluate rare-event classifiers honestly without falling for accuracy traps.',
              transcript:
                'If fraud occurs in 0.5% of transactions, a constant negative predictor achieves 99.5% accuracy while catching zero fraud. Instead, inspect Precision-Recall curves and tune the decision threshold based on the relative cost of false positives versus missed detections.\n\nIn practice, plot expected business value across thresholds from 0.05 to 0.95 rather than defaulting blindly to 0.50. Pairing PR-AUC with confusion-matrix cost modeling keeps stakeholders aligned on real operational trade-offs.',
              keyPoints: [
                'Accuracy is misleading on imbalanced classes.',
                'PR-AUC focuses directly on minority-class performance.',
              ],
            },
            {
              id: 'aml-m3-l2',
              title: 'Monitoring Feature Drift & Calibration',
              type: 'reading',
              durationMin: 12,
              summary: 'Keep predicted probabilities reliable via Platt scaling and post-launch drift checks.',
              contentHtml:
                '<h4>Probability Calibration</h4><p>Tree ensembles and SVMs often output uncalibrated scores. Inspect reliability diagrams and apply isotonic or sigmoid calibration when downstream decisions multiply predicted probabilities by dollar values.</p>',
              keyPoints: [
                'Calibrated probabilities are essential for expected-value decisions.',
              ],
            },
            {
              id: 'aml-m3-l3',
              title: 'Final Assessment: Applied Machine Learning',
              type: 'quiz',
              durationMin: 12,
              summary: 'Test regularization, ensemble mechanics, and imbalanced classification metrics.',
              questions: [
                {
                  prompt: 'Which regularization penalty tends to set irrelevant feature weights to exactly zero?',
                  options: ['L2 (Ridge)', 'L1 (Lasso)', 'Dropout at 0%', 'Batch normalization'],
                  correctIndex: 1,
                  explanation: 'The L1 penalty has corners at zero axes, inducing sparse feature weights.',
                },
                {
                  prompt: 'How do Gradient Boosted Trees differ from Random Forests?',
                  options: [
                    'Boosted trees are built sequentially to correct residual errors',
                    'Random Forests cannot be used for classification',
                    'Boosted trees require no learning rate parameter',
                    'Random Forests only train a single tree',
                  ],
                  correctIndex: 0,
                  explanation: 'Gradient boosting adds weak learners sequentially to minimize loss residuals.',
                },
                {
                  prompt: 'Why is PR-AUC often preferred over accuracy for a 1%-prevalence positive class?',
                  options: [
                    'PR-AUC ignores true positives',
                    'Accuracy looks artificially high by predicting the majority class everywhere',
                    'PR-AUC requires no threshold',
                    'Accuracy cannot be computed on binary labels',
                  ],
                  correctIndex: 1,
                  explanation: 'Predicting all negatives yields 99% accuracy despite zero recall; PR-AUC highlights positive precision and recall.',
                },
              ],
            },
          ],
        },
      ],
    },
    {
      id: 'generative-ai-engineering',
      title: 'Generative AI Engineering & RAG Systems',
      subtitle: 'Design production LLM workflows with structured outputs, retrieval-augmented generation, and automated evals.',
      category: 'AI & Machine Learning',
      level: 'Advanced',
      durationHours: 22,
      rating: 4.9,
      reviewCount: 1980,
      enrolledCount: 64800,
      isNew: true,
      partner: { name: 'Horizon AI Research', color: '#6D28D9' },
      instructor: {
        name: 'Elena Rostova',
        role: 'Head of Applied AI, Horizon AI Research',
        bio: 'Leads enterprise retrieval and evaluation infrastructure for multi-million-query LLM products.',
        initials: 'ER',
      },
      thumbnailTheme: {
        gradient: 'linear-gradient(135deg, #5B21B6 0%, #EC4899 100%)',
        icon: 'sparkles',
        label: 'GenAI & RAG',
      },
      skills: [
        'Prompt Architecture',
        'Vector Embeddings',
        'Hybrid RAG Retrieval',
        'LLM Evaluation',
        'Tool Calling',
      ],
      outcomes: [
        'Build hybrid dense + BM25 retrieval pipelines with chunking and reranking',
        'Enforce reliable JSON schemas and tool-calling guardrails in agent workflows',
        'Measure faithfulness, context recall, and latency using reproducible eval suites',
        'Reduce hallucinations and prompt-injection exposure in production apps',
      ],
      reviews: [
        {
          author: 'Marcus W.',
          rating: 5,
          date: '2026-11-18',
          text: 'The eval-driven RAG module saved our team months of guesswork on chunk sizes and rerankers.',
        },
        {
          author: 'Aisha B.',
          rating: 5,
          date: '2026-11-05',
          text: 'Up-to-date engineering patterns without hype—especially the section on retrieval vs. generation errors.',
        },
      ],
      modules: [
        {
          id: 'gai-m1',
          title: 'Module 1: LLM Primitives, Context & Structured Outputs',
          lessons: [
            {
              id: 'gai-m1-l1',
              title: 'Tokens, Sampling Parameters & Context Budgets',
              type: 'video',
              durationMin: 15,
              summary: 'Control determinism, latency, and long-context attention behavior in production prompts.',
              transcript:
                'Large language models predict probability distributions over subword tokens. Lowering temperature near 0 sharpens the distribution for deterministic extraction and code generation, while moderate temperature increases creative diversity.\n\nEven with large context windows, placing critical instructions at the beginning and grounding evidence cleanly structured at the end improves adherence and lowers token costs.',
              keyPoints: [
                'Low temperature improves reproducibility for classification and JSON extraction.',
                'Prompt caching reduces cost and latency on repeated system instructions.',
              ],
            },
            {
              id: 'gai-m1-l2',
              title: 'Schema-Constrained Outputs & Function Calling',
              type: 'reading',
              durationMin: 13,
              summary: 'Use JSON Schema validation and strict tool definitions to eliminate fragile regex parsing.',
              contentHtml:
                '<h4>Designing Reliable Tool Interfaces</h4><p>Treat model tool definitions like public APIs: give every parameter a clear description, enum constraint where finite, and explicit required fields. Always validate returned arguments on the server before executing side effects.</p><pre><code>{\n  "type": "object",\n  "properties": {\n    "query": { "type": "string" },\n    "top_k": { "type": "integer", "minimum": 1, "maximum": 20 }\n  },\n  "required": ["query"]\n}</code></pre>',
              keyPoints: [
                'Validate model-generated arguments server-side before running tools.',
                'Constrain enums and ranges in schemas to prevent invalid calls.',
              ],
            },
            {
              id: 'gai-m1-l3',
              title: 'Module 1 Checkpoint: LLM Foundations',
              type: 'quiz',
              durationMin: 10,
              summary: 'Verify token sampling, structured output, and tool-safety practices.',
              questions: [
                {
                  prompt: 'Which temperature setting is best suited for deterministic JSON entity extraction?',
                  options: ['0.0 to 0.2', '0.9', '1.4', '2.0'],
                  correctIndex: 0,
                  explanation: 'Near-zero temperature concentrates probability mass on the highest-likelihood tokens.',
                },
                {
                  prompt: 'Why should server code still validate tool-call arguments generated by an LLM?',
                  options: [
                    'Because JSON is incompatible with HTTP',
                    'Models can emit edge-case types or untrusted values requiring defense-in-depth',
                    'Validation makes embeddings smaller',
                    'Schemas prevent all network timeouts',
                  ],
                  correctIndex: 1,
                  explanation: 'Server-side schema and authorization checks ensure safety even if model output deviates.',
                },
                {
                  prompt: 'What is a primary benefit of explicit JSON Schema output constraints?',
                  options: [
                    'Eliminates fragile post-hoc string parsing failures',
                    'Doubles the context window automatically',
                    'Removes the need for evaluation datasets',
                    'Compresses vector indexes',
                  ],
                  correctIndex: 0,
                  explanation: 'Constrained decoding ensures responses adhere to expected keys and types.',
                },
              ],
            },
          ],
        },
        {
          id: 'gai-m2',
          title: 'Module 2: Retrieval-Augmented Generation Architecture',
          lessons: [
            {
              id: 'gai-m2-l1',
              title: 'Document Chunking & Metadata Filtering',
              type: 'video',
              durationMin: 18,
              summary: 'Preserve document headings, tables, and access-control metadata across chunk boundaries.',
              transcript:
                'Naive fixed-character splitting slices tables and headings in half, destroying context. Structure-aware chunking splits along markdown sections or semantic boundaries while attaching breadcrumbs—document title, section path, and permission tags—to every chunk.\n\nAt query time, pre-filtering by tenant or permission metadata ensures users never retrieve restricted documents.',
              keyPoints: [
                'Chunk along structural headings rather than arbitrary character counts.',
                'Enforce ACL metadata filters inside the retrieval query itself.',
              ],
            },
            {
              id: 'gai-m2-l2',
              title: 'Hybrid Search & Cross-Encoder Reranking',
              type: 'video',
              durationMin: 16,
              summary: 'Combine semantic embeddings with lexical BM25 and rerank top candidates for high precision.',
              transcript:
                'Dense embeddings capture paraphrases well, yet struggle with exact product SKUs, error codes, or acronyms. Hybrid retrieval merges dense vector similarity with sparse lexical search (BM25) via Reciprocal Rank Fusion.\n\nPassing the top 40 fused candidates through a cross-encoder reranker before feeding the top 5 into the LLM context sharply boosts answer accuracy.',
              keyPoints: [
                'BM25 catches exact identifiers that dense embeddings blur.',
                'Two-stage retrieval + reranking balances recall and precision.',
              ],
            },
            {
              id: 'gai-m2-l3',
              title: 'Diagnosing Retrieval vs. Generation Failures',
              type: 'reading',
              durationMin: 12,
              summary: 'Separate missing-context errors from unfaithful synthesis before tuning prompts.',
              contentHtml:
                '<h4>Root-Cause Triage</h4><ul><li><strong>Context Recall Failure:</strong> The ground-truth fact was never in the top-k retrieved chunks. Fix chunking, query rewriting, or hybrid search.</li><li><strong>Faithfulness Failure:</strong> The answer was in the retrieved context, but the model ignored or contradicted it. Tighten grounding instructions and require inline citations.</li></ul>',
              keyPoints: [
                'Never tweak prompt wording to fix a retrieval recall failure.',
              ],
            },
          ],
        },
        {
          id: 'gai-m3',
          title: 'Module 3: Automated Evals & Guardrails',
          lessons: [
            {
              id: 'gai-m3-l1',
              title: 'Building Golden Datasets & LLM-as-a-Judge Evals',
              type: 'video',
              durationMin: 17,
              summary: 'Track regression rates across retrieval recall, faithfulness, and citation accuracy.',
              transcript:
                'Without an evaluation harness, every prompt edit is guesswork. Start with 50 to 100 real user queries paired with reference facts and failure cases.\n\nRun automated metrics on every change—combining deterministic schema/citation assertions with calibrated judge prompts that are regularly audited against human-labeled golden examples.',
              keyPoints: [
                'Version evaluation datasets alongside prompt and index changes.',
                'Calibrate automated judges against human annotations.',
              ],
            },
            {
              id: 'gai-m3-l2',
              title: 'Defending Against Indirect Prompt Injection',
              type: 'reading',
              durationMin: 12,
              summary: 'Treat retrieved web pages and user documents as untrusted data, never executable instructions.',
              contentHtml:
                '<h4>Privilege Separation for Agents</h4><p>Untrusted text fetched from documents or emails may contain hidden instructions. Isolate untrusted content with clear delimiters, restrict sensitive tool calls behind user confirmation, and apply least-privilege scopes to all API tokens.</p>',
              keyPoints: [
                'Never grant autonomous destructive tools to prompts processing untrusted documents.',
              ],
            },
            {
              id: 'gai-m3-l3',
              title: 'Final Assessment: GenAI & RAG Systems',
              type: 'quiz',
              durationMin: 11,
              summary: 'Assess your command of hybrid retrieval, RAG debugging, and agent security.',
              questions: [
                {
                  prompt: 'Why pair dense vector search with BM25 lexical search in RAG?',
                  options: [
                    'BM25 catches exact codes, acronyms, and names that dense vectors may miss',
                    'BM25 eliminates the need for chunking',
                    'Dense vectors cannot index English text',
                    'It halves the model parameter count',
                  ],
                  correctIndex: 0,
                  explanation: 'Hybrid search combines semantic similarity with exact keyword matching.',
                },
                {
                  prompt: 'If the correct answer is missing from the retrieved top-k chunks, what should you improve first?',
                  options: [
                    'System prompt tone',
                    'Chunking, query expansion, or retrieval ranking',
                    'Output JSON indentation',
                    'Increase sampling temperature',
                  ],
                  correctIndex: 1,
                  explanation: 'A context recall miss is a retrieval problem, not a generation wording problem.',
                },
                {
                  prompt: 'What is the safest defense when an AI agent summarizes untrusted external documents?',
                  options: [
                    'Allow full database write access by default',
                    'Least-privilege tool permissions and human confirmation for sensitive actions',
                    'Disable logging',
                    'Increase temperature to 1.5',
                  ],
                  correctIndex: 1,
                  explanation: 'Privilege separation prevents untrusted text from triggering unauthorized actions.',
                },
              ],
            },
          ],
        },
      ],
    },
    {
      id: 'modern-fullstack-web',
      title: 'Modern Full-Stack Web Architecture',
      subtitle: 'Build accessible, high-performance web applications with semantic HTML5, modern CSS layout, REST APIs, and security.',
      category: 'Web Development',
      level: 'Intermediate',
      durationHours: 32,
      rating: 4.8,
      reviewCount: 5310,
      enrolledCount: 168900,
      isNew: false,
      partner: { name: 'WebStandards Collective', color: '#0369A1' },
      instructor: {
        name: 'Jordan Brooks',
        role: 'Principal Web Engineer, WebStandards Collective',
        bio: 'Maintainer of open-source accessibility tooling and veteran frontend platform architect.',
        initials: 'JB',
      },
      thumbnailTheme: {
        gradient: 'linear-gradient(135deg, #0284C7 0%, #2563EB 100%)',
        icon: 'layers',
        label: 'Full-Stack Web',
      },
      skills: [
        'Semantic HTML5',
        'CSS Grid & Flexbox',
        'DOM State Management',
        'REST API Design',
        'Web Security',
      ],
      outcomes: [
        'Architect responsive layouts using CSS Grid, Flexbox, and design-token custom properties',
        'Build accessible interactive components with keyboard navigation and ARIA semantics',
        'Design idempotent REST endpoints with clear status codes and input validation',
        'Prevent XSS, CSRF, and injection vulnerabilities across client and server boundaries',
      ],
      reviews: [
        {
          author: 'Nadia S.',
          rating: 5,
          date: '2026-10-11',
          text: 'Loved that it teaches core browser fundamentals instead of hiding behind heavy abstractions.',
        },
        {
          author: 'Tom H.',
          rating: 5,
          date: '2026-09-20',
          text: 'The accessibility and XSS security modules immediately improved our production codebase.',
        },
      ],
      modules: [
        {
          id: 'fsw-m1',
          title: 'Module 1: Semantic HTML, Accessibility & CSS Systems',
          lessons: [
            {
              id: 'fsw-m1-l1',
              title: 'Landmarks, Focus Management & Keyboard UX',
              type: 'video',
              durationMin: 16,
              summary: 'Structure pages with native HTML landmarks and manage focus cleanly inside dialogs.',
              transcript:
                'Accessible web apps start with native elements. Using <button> instead of clickable <div> tags gives you Enter/Space activation, tab order, and screen-reader roles for free.\n\nWhen opening a modal dialog, move focus into the dialog, trap or manage Escape handling, and restore focus to the triggering button when the dialog closes.',
              keyPoints: [
                'Prefer native <button>, <a>, and <nav> elements over generic divs.',
                'Restore focus to the opener after closing modal overlays.',
              ],
            },
            {
              id: 'fsw-m1-l2',
              title: 'CSS Custom Properties, Grid & Intrinsic Sizing',
              type: 'reading',
              durationMin: 14,
              summary: 'Create fluid multi-column grids without brittle media-query breakpoints.',
              contentHtml:
                '<h4>Intrinsic Card Grids</h4><p>Combine <code>repeat(auto-fill, minmax(280px, 1fr))</code> with CSS custom properties for spacing and colors so layouts adapt smoothly across mobile and desktop viewports.</p><pre><code>.course-grid {\n  display: grid;\n  grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));\n  gap: var(--space-6);\n}</code></pre>',
              keyPoints: [
                'minmax() with auto-fill creates responsive grids with minimal CSS.',
                'Design tokens in :root keep theming consistent across pages.',
              ],
            },
            {
              id: 'fsw-m1-l3',
              title: 'Module 1 Checkpoint: Semantics & Layout',
              type: 'quiz',
              durationMin: 10,
              summary: 'Test accessibility fundamentals and modern CSS layout mechanics.',
              questions: [
                {
                  prompt: 'Why should interactive actions use <button> instead of <div onclick="...">?',
                  options: [
                    '<button> provides built-in keyboard activation, focusability, and ARIA button semantics',
                    '<div> tags cannot receive CSS styles',
                    '<button> automatically sends AJAX requests',
                    '<div> tags are deprecated in HTML5',
                  ],
                  correctIndex: 0,
                  explanation: 'Native buttons expose keyboard support and accessibility roles out of the box.',
                },
                {
                  prompt: 'What does `grid-template-columns: repeat(auto-fill, minmax(280px, 1fr))` accomplish?',
                  options: [
                    'Fixes the grid to exactly 280 columns',
                    'Wraps flexible columns automatically so none shrink below 280px',
                    'Hides overflow horizontally',
                    'Centers text vertically',
                  ],
                  correctIndex: 1,
                  explanation: 'Browser layout fits as many >=280px tracks as available width allows, wrapping cleanly.',
                },
                {
                  prompt: 'Where should keyboard focus move when a modal dialog closes?',
                  options: [
                    'To the footer',
                    'Back to the element that triggered the modal',
                    'Nowhere (blur focus)',
                    'To the browser address bar',
                  ],
                  correctIndex: 1,
                  explanation: 'Restoring focus keeps keyboard users oriented in the page flow.',
                },
              ],
            },
          ],
        },
        {
          id: 'fsw-m2',
          title: 'Module 2: Client State, Events & REST APIs',
          lessons: [
            {
              id: 'fsw-m2-l1',
              title: 'Event Delegation & Predictable DOM Updates',
              type: 'video',
              durationMin: 15,
              summary: 'Handle dynamic lists efficiently with single delegated listeners and state-driven rendering.',
              transcript:
                'Attaching individual click listeners to hundreds of rendered cards wastes memory and breaks whenever you re-render the container.\n\nBy attaching one listener on the parent grid and reading event.target.closest("[data-action]"), your event wiring survives any DOM refresh cleanly while keeping state centralized in plain JavaScript objects.',
              keyPoints: [
                'Use event delegation with .closest() for dynamic lists.',
                'Keep state in plain JS objects and render views deterministically.',
              ],
            },
            {
              id: 'fsw-m2-l2',
              title: 'Designing Idempotent REST APIs',
              type: 'video',
              durationMin: 17,
              summary: 'Apply proper HTTP methods, status codes, pagination, and idempotency keys.',
              transcript:
                'Well-behaved HTTP APIs separate safe reads (GET) from idempotent mutations (PUT, DELETE) and non-idempotent creations (POST).\n\nWhen clients retry timed-out payment or enrollment requests, an Idempotency-Key header lets the server return the original result safely instead of creating duplicate records.',
              keyPoints: [
                'GET must be safe and side-effect free.',
                'Return 201 Created, 400 Bad Request, 404 Not Found, and 409 Conflict accurately.',
              ],
            },
            {
              id: 'fsw-m2-l3',
              title: 'Optimizing Critical Rendering Path & Assets',
              type: 'reading',
              durationMin: 11,
              summary: 'Use deferred scripts, SVG graphics, and cache headers for sub-second first paint.',
              contentHtml:
                '<h4>Non-Blocking Script Loading</h4><p>Placing <code>defer</code> on classic scripts downloads JavaScript in parallel with HTML parsing and executes scripts strictly in document order before <code>DOMContentLoaded</code>.</p>',
              keyPoints: [
                '<script defer> preserves execution order without blocking HTML parsing.',
              ],
            },
          ],
        },
        {
          id: 'fsw-m3',
          title: 'Module 3: Web Security & Resilient Storage',
          lessons: [
            {
              id: 'fsw-m3-l1',
              title: 'Preventing XSS with Output Escaping & CSP',
              type: 'video',
              durationMin: 16,
              summary: 'Escape untrusted strings before DOM HTML interpolation and enforce Content Security Policy.',
              transcript:
                'Cross-Site Scripting occurs whenever untrusted text is interpreted as executable markup.\n\nNever insert raw user input into innerHTML without escaping &, <, >, ", and \', or better yet, assign text via textContent when markup is unnecessary. Pair strict output escaping with a Content Security Policy as defense in depth.',
              keyPoints: [
                'Escape all dynamic values interpolated into HTML strings.',
                'Use textContent whenever rendering plain user text.',
              ],
            },
            {
              id: 'fsw-m3-l2',
              title: 'Defensive localStorage & Schema Versioning',
              type: 'reading',
              durationMin: 10,
              summary: 'Wrap storage reads in try/catch blocks and handle corrupted or legacy payloads gracefully.',
              contentHtml:
                '<h4>Resilient Persistence</h4><p>Browser storage can throw in private-browsing quotas or contain corrupted JSON. Wrap <code>localStorage.getItem</code> and <code>JSON.parse</code> in <code>try/catch</code>, validate expected keys, and fall back safely to default state.</p>',
              keyPoints: [
                'Always guard localStorage access with try/catch.',
                'Namespace storage keys with a version suffix such as _v1.',
              ],
            },
            {
              id: 'fsw-m3-l3',
              title: 'Final Assessment: Full-Stack Web Architecture',
              type: 'quiz',
              durationMin: 12,
              summary: 'Validate knowledge of deferred scripts, event delegation, REST semantics, and XSS prevention.',
              questions: [
                {
                  prompt: 'In what order do multiple <script defer> tags execute?',
                  options: [
                    'Whichever downloads first',
                    'In exact HTML document order before DOMContentLoaded',
                    'After window.onload',
                    'In reverse order',
                  ],
                  correctIndex: 1,
                  explanation: 'Deferred scripts preserve document order and run once HTML parsing completes.',
                },
                {
                  prompt: 'Which character sequence MUST be escaped when interpolating untrusted text into HTML?',
                  options: ['Spaces and periods', '&, <, >, ", and \'', 'Commas and colons', 'Digits 0-9'],
                  correctIndex: 1,
                  explanation: 'Escaping &, <, >, ", and \' neutralizes injected tags and attribute breakouts.',
                },
                {
                  prompt: 'Why use event.target.closest("[data-action]") on a parent container?',
                  options: [
                    'It avoids re-binding listeners whenever child cards re-render',
                    'It disables event bubbling',
                    'It bypasses browser CORS',
                    'It stores state in cookies',
                  ],
                  correctIndex: 0,
                  explanation: 'Event delegation binds once on a stable ancestor and works for dynamically updated children.',
                },
              ],
            },
          ],
        },
      ],
    },
    {
      id: 'javascript-algorithms',
      title: 'JavaScript Data Structures & Algorithms',
      subtitle: 'Solve real-world coding and performance problems using Big-O analysis, hash maps, trees, graphs, and dynamic programming.',
      category: 'Web Development',
      level: 'Beginner',
      durationHours: 16,
      rating: 4.7,
      reviewCount: 2450,
      enrolledCount: 89300,
      isNew: false,
      partner: { name: 'AlgoWorks Academy', color: '#1D4ED8' },
      instructor: {
        name: 'Kenji Takahashi',
        role: 'Senior Staff Engineer, AlgoWorks Academy',
        bio: 'Competitive programming coach and performance engineer focusing on browser runtime efficiency.',
        initials: 'KT',
      },
      thumbnailTheme: {
        gradient: 'linear-gradient(135deg, #1E3A8A 0%, #3B82F6 100%)',
        icon: 'terminal',
        label: 'JS Algorithms',
      },
      skills: [
        'Big-O Complexity',
        'Maps & Sets',
        'Trees & Graphs',
        'Recursion & BFS/DFS',
        'Sliding Window',
      ],
      outcomes: [
        'Analyze time and space complexity of JavaScript array, Map, and Set operations',
        'Apply two-pointer and sliding-window patterns to eliminate quadratic O(n^2) loops',
        'Implement Breadth-First Search (BFS) and Depth-First Search (DFS) on trees and graphs',
        'Optimize recursive solutions using memoization and bottom-up dynamic programming',
      ],
      reviews: [
        {
          author: 'Claire D.',
          rating: 5,
          date: '2026-10-03',
          text: 'Finally understood BFS vs DFS with practical DOM-tree and dependency-graph examples.',
        },
        {
          author: 'Samir P.',
          rating: 4.5,
          date: '2026-08-29',
          text: 'Great pacing for JavaScript developers preparing for system and coding interviews.',
        },
      ],
      modules: [
        {
          id: 'jsa-m1',
          title: 'Module 1: Complexity, Hash Maps & Two Pointers',
          lessons: [
            {
              id: 'jsa-m1-l1',
              title: 'Asymptotic Analysis & Hidden Array Costs in JS',
              type: 'video',
              durationMin: 14,
              summary: 'Spot O(n) operations disguised inside array.shift(), includes(), and nested loops.',
              transcript:
                'Not all single-line array methods cost O(1). Calling array.push() appends at the end in amortized O(1), whereas array.shift() must re-index every remaining element in O(n) time.\n\nSimilarly, checking membership inside an array with .includes() inside a loop quietly creates O(n^2) behavior. Switching that lookup structure to a JavaScript Set reduces each check to expected O(1).',
              keyPoints: [
                'push/pop are O(1); shift/unshift are O(n) on JS arrays.',
                'Replace repeated Array.includes() lookups with Set.has().',
              ],
            },
            {
              id: 'jsa-m1-l2',
              title: 'Sliding Window & Two-Pointer Templates',
              type: 'reading',
              durationMin: 12,
              summary: 'Maintain contiguous subarray invariants in single-pass O(n) time.',
              contentHtml:
                '<h4>Variable-Size Sliding Window</h4><p>Expand the right pointer to include new elements; shrink the left pointer whenever the window constraint is violated. Because each pointer advances at most <code>n</code> times, total work stays <code>O(n)</code>.</p><pre><code>let left = 0, sum = 0, best = 0;\nfor (let right = 0; right &lt; nums.length; right++) {\n  sum += nums[right];\n  while (sum &gt; limit) sum -= nums[left++];\n  best = Math.max(best, right - left + 1);\n}</code></pre>',
              keyPoints: [
                'Each pointer moves monotonically forward, guaranteeing linear time.',
              ],
            },
            {
              id: 'jsa-m1-l3',
              title: 'Module 1 Checkpoint: Complexity & Linear Patterns',
              type: 'quiz',
              durationMin: 9,
              summary: 'Check Big-O costs of built-in JS structures and two-pointer invariants.',
              questions: [
                {
                  prompt: 'What is the time complexity of looking up a key in a JavaScript Set or Map?',
                  options: ['O(n log n)', 'Expected O(1)', 'O(n)', 'O(n^2)'],
                  correctIndex: 1,
                  explanation: 'Set and Map use hash-table semantics providing expected constant-time lookup.',
                },
                {
                  prompt: 'Why is calling array.shift() inside a loop over n elements O(n^2)?',
                  options: [
                    'shift() sorts the array first',
                    'shift() removes index 0 and shifts every remaining element left by one slot',
                    'shift() clones the entire heap',
                    'JavaScript forbids shift() in loops',
                  ],
                  correctIndex: 1,
                  explanation: 'Re-indexing n-1 elements on each removal yields quadratic total work.',
                },
                {
                  prompt: 'Why does a variable sliding window run in O(n) despite having a nested while loop?',
                  options: [
                    'The left pointer only moves forward and visits each index at most once',
                    'JavaScript runs while loops in parallel',
                    'The right pointer resets to 0',
                    'It skips half the array',
                  ],
                  correctIndex: 0,
                  explanation: 'Amortized across the loop, left and right each increment at most n times.',
                },
              ],
            },
          ],
        },
        {
          id: 'jsa-m2',
          title: 'Module 2: Trees, Graphs & Traversals',
          lessons: [
            {
              id: 'jsa-m2-l1',
              title: 'Depth-First vs. Breadth-First Traversal',
              type: 'video',
              durationMin: 16,
              summary: 'Use DFS for path exploration and BFS for shortest unweighted paths and level-order views.',
              transcript:
                'Every DOM tree, file directory, and dependency graph can be traversed via DFS or BFS. DFS plunges down one branch using recursion or an explicit stack, making it ideal for cycle detection and topological sorting.\n\nBFS explores neighbors layer by layer using a queue, guaranteeing the shortest path in unweighted graphs.',
              keyPoints: [
                'BFS uses a queue and finds shortest unweighted paths.',
                'DFS uses recursion or a stack and suits backtracking and cycle detection.',
              ],
            },
            {
              id: 'jsa-m2-l2',
              title: 'Detecting Cycles & Topological Ordering',
              type: 'video',
              durationMin: 15,
              summary: 'Order prerequisite tasks—such as course modules or build graphs—with Kahn\'s algorithm.',
              transcript:
                'Suppose course B requires course A, and module 3 requires module 2. How do you schedule prerequisites without getting stuck in circular dependencies?\n\nTracking in-degree counts in Kahn\'s algorithm processes every zero-prerequisite node first and reveals cycles immediately if fewer than N nodes are emitted.',
              keyPoints: [
                'Topological sort applies only to Directed Acyclic Graphs (DAGs).',
                'Kahn\'s algorithm detects cycles when processed node count < total nodes.',
              ],
            },
            {
              id: 'jsa-m2-l3',
              title: 'Avoiding Queue Pitfalls in JavaScript BFS',
              type: 'reading',
              durationMin: 10,
              summary: 'Use a head-index pointer instead of array.shift() for true O(V + E) BFS performance.',
              contentHtml:
                '<h4>O(1) Queue Dequeue in JS</h4><p>Using <code>queue.shift()</code> in BFS degrades large graph traversals. Advance an integer <code>head</code> index instead:</p><pre><code>const queue = [start];\nlet head = 0;\nwhile (head &lt; queue.length) {\n  const node = queue[head++];\n  for (const next of adj[node]) queue.push(next);\n}</code></pre>',
              keyPoints: [
                'Index-based dequeue keeps BFS strictly O(V + E).',
              ],
            },
          ],
        },
        {
          id: 'jsa-m3',
          title: 'Module 3: Recursion & Dynamic Programming',
          lessons: [
            {
              id: 'jsa-m3-l1',
              title: 'Identifying Overlapping Subproblems',
              type: 'video',
              durationMin: 16,
              summary: 'Turn exponential recursive trees into linear or polynomial solutions with memoization.',
              transcript:
                'Naive recursion often recomputes the exact same state thousands of times—as in Fibonacci, path counting, or minimum edit distance.\n\nCaching results in a Map (top-down memoization) or filling an iterative table (bottom-up dynamic programming) collapses exponential call trees into clean polynomial time.',
              keyPoints: [
                'Two hallmarks of DP: optimal substructure and overlapping subproblems.',
                'Define state meaning and transition recurrence before writing loops.',
              ],
            },
            {
              id: 'jsa-m3-l2',
              title: 'Top-Down Memoization vs. Bottom-Up Tabulation',
              type: 'reading',
              durationMin: 11,
              summary: 'Compare call-stack limits, space optimization, and readability between DP styles.',
              contentHtml:
                '<h4>Choosing Your Approach</h4><p>Top-down memoization visits only reachable states and reads directly like the recurrence relation. Bottom-up tabulation avoids recursion call-stack limits in JavaScript and often lets you compress 2D tables down to a single 1D row.</p>',
              keyPoints: [
                'Tabulation eliminates call-stack overflow risk on deep inputs.',
              ],
            },
            {
              id: 'jsa-m3-l3',
              title: 'Final Assessment: JS Data Structures & Algorithms',
              type: 'quiz',
              durationMin: 11,
              summary: 'Evaluate graph traversal, topological sorting, and dynamic programming concepts.',
              questions: [
                {
                  prompt: 'Which traversal guarantees the shortest path (fewest edges) in an unweighted graph?',
                  options: ['Depth-First Search (DFS)', 'Breadth-First Search (BFS)', 'Post-order traversal', 'Random walk'],
                  correctIndex: 1,
                  explanation: 'BFS expands vertices in non-decreasing distance from the source.',
                },
                {
                  prompt: 'What does Kahn\'s topological sort algorithm indicate if the output has fewer vertices than the graph?',
                  options: [
                    'The graph contains at least one directed cycle',
                    'The graph is disconnected',
                    'All edges have negative weight',
                    'The graph is a binary tree',
                  ],
                  correctIndex: 0,
                  explanation: 'Nodes trapped in a cycle never reach in-degree 0, leaving them unprocessed.',
                },
                {
                  prompt: 'Which property must hold for Dynamic Programming to apply effectively?',
                  options: [
                    'Input arrays must be sorted',
                    'Overlapping subproblems and optimal substructure',
                    'Graph must be undirected',
                    'Space complexity must be O(1)',
                  ],
                  correctIndex: 1,
                  explanation: 'Caching helps when subproblems repeat and optimal sub-solutions compose into global optima.',
                },
              ],
            },
          ],
        },
      ],
    },
    {
      id: 'product-strategy-growth',
      title: 'Product Strategy, Metrics & Growth Loops',
      subtitle: 'Connect customer discovery, North Star metrics, pricing experiments, and retention loops into a cohesive product roadmap.',
      category: 'Business',
      level: 'Intermediate',
      durationHours: 12,
      rating: 4.7,
      reviewCount: 1840,
      enrolledCount: 72100,
      isNew: false,
      partner: { name: 'Kellogg Executive Ed', color: '#4E2A84' },
      instructor: {
        name: 'Rachel Alvarez',
        role: 'VP of Product Strategy, Kellogg Executive Ed',
        bio: 'Advised 30+ B2B and consumer software teams on product-market fit and monetization.',
        initials: 'RA',
      },
      thumbnailTheme: {
        gradient: 'linear-gradient(135deg, #4E2A84 0%, #9333EA 100%)',
        icon: 'trending',
        label: 'Product Strategy',
      },
      skills: [
        'Product Strategy',
        'North Star Metrics',
        'A/B Experimentation',
        'Growth Loops',
        'Roadmap Prioritization',
      ],
      outcomes: [
        'Define an actionable North Star metric paired with guardrail metrics',
        'Replace linear funnels with compounding acquisition and retention growth loops',
        'Design statistically sound A/B tests with clear minimum detectable effects',
        'Prioritize roadmaps using RICE scoring and opportunity-solution trees',
      ],
      reviews: [
        {
          author: 'Kevin L.',
          rating: 5,
          date: '2026-10-22',
          text: 'The distinction between vanity metrics and leading retention indicators changed our weekly review.',
        },
        {
          author: 'Monica G.',
          rating: 4.5,
          date: '2026-09-09',
          text: 'Practical frameworks with zero fluff—ready to apply to stakeholder alignment immediately.',
        },
      ],
      modules: [
        {
          id: 'psg-m1',
          title: 'Module 1: Strategy Diagnosis & Customer Discovery',
          lessons: [
            {
              id: 'psg-m1-l1',
              title: 'Strategy as Choice: Kernel & Positioning',
              type: 'video',
              durationMin: 14,
              summary: 'Separate true strategic choices from wish-lists of disconnected features.',
              transcript:
                'A list of revenue goals is not a strategy. Targets describe what you wish would happen, not how you will overcome real competitive constraints.\n\nEffective product strategy diagnoses the core customer bottleneck, articulates a guiding policy on where you will compete and what you will say no to, and aligns coherent actions behind that choice.',
              keyPoints: [
                'Strategy requires explicit trade-offs—deciding what not to build.',
                'Anchor positioning around jobs-to-be-done rather than feature checklists.',
              ],
            },
            {
              id: 'psg-m1-l2',
              title: 'Opportunity-Solution Trees in Discovery',
              type: 'reading',
              durationMin: 11,
              summary: 'Map desired product outcomes to customer pain points before jumping to solutions.',
              contentHtml:
                '<h4>Structuring Discovery</h4><p>Start with one measurable outcome at the root, branch into observed customer opportunities from interviews, and brainstorm multiple competing solutions under each opportunity rather than committing to the first idea.</p>',
              keyPoints: [
                'Compare multiple candidate solutions per customer opportunity.',
              ],
            },
            {
              id: 'psg-m1-l3',
              title: 'Module 1 Checkpoint: Strategy & Discovery',
              type: 'quiz',
              durationMin: 9,
              summary: 'Check understanding of strategic trade-offs and opportunity-solution trees.',
              questions: [
                {
                  prompt: 'What differentiates a product strategy from a goal list?',
                  options: [
                    'A strategy states revenue targets only',
                    'A strategy defines diagnosis, guiding trade-offs, and coherent actions',
                    'A strategy lists every stakeholder request',
                    'A strategy avoids measurable outcomes',
                  ],
                  correctIndex: 1,
                  explanation: 'Strategy focuses resources through explicit choices and trade-offs.',
                },
                {
                  prompt: 'In an Opportunity-Solution Tree, what sits directly beneath the target outcome?',
                  options: [
                    'Jira tickets',
                    'Customer opportunities (needs and pain points)',
                    'Visual UI mockups',
                    'Quarterly budgets',
                  ],
                  correctIndex: 1,
                  explanation: 'Outcomes branch into customer opportunities before exploring solutions.',
                },
                {
                  prompt: 'Why generate multiple solutions for a single opportunity?',
                  options: [
                    'To compare trade-offs and avoid anchoring on the first idea',
                    'To ship every idea simultaneously',
                    'To avoid talking to users',
                    'To eliminate QA testing',
                  ],
                  correctIndex: 0,
                  explanation: 'Evaluating alternatives surfaces simpler, higher-leverage ways to solve the same pain.',
                },
              ],
            },
          ],
        },
        {
          id: 'psg-m2',
          title: 'Module 2: Metrics, Funnels & Growth Loops',
          lessons: [
            {
              id: 'psg-m2-l1',
              title: 'Choosing a North Star & Guardrail Metrics',
              type: 'video',
              durationMin: 15,
              summary: 'Measure genuine value delivered to users while guarding against short-term gaming.',
              transcript:
                'Total signups look impressive on slides, yet mean little if new users churn on day two. A strong North Star metric—such as Weekly Active Learners Completing Lessons—captures recurring customer value and correlates with long-term revenue.\n\nPair your North Star with guardrail metrics like refund rate or page latency so teams never optimize short-term engagement at the expense of user trust.',
              keyPoints: [
                'North Star metrics measure value delivered, not mere top-of-funnel clicks.',
                'Guardrail metrics protect quality, trust, and unit economics.',
              ],
            },
            {
              id: 'psg-m2-l2',
              title: 'Compounding Growth Loops vs. Linear Funnels',
              type: 'video',
              durationMin: 14,
              summary: 'Identify viral, content, and paid loops where outputs reinvest into new user acquisition.',
              transcript:
                'Funnels describe one-way conversion stages, whereas loops explain compounding growth: a learner earns a verified certificate, shares it on a professional profile, and inspires peers to enroll.\n\nMeasuring loop cycle time and conversion efficiency highlights where small product improvements compound across every subsequent cohort.',
              keyPoints: [
                'In a growth loop, each cohort output fuels the next cohort input.',
              ],
            },
            {
              id: 'psg-m2-l3',
              title: 'A/B Testing Discipline & Peeking Hazards',
              type: 'reading',
              durationMin: 11,
              summary: 'Pre-register sample sizes and avoid stopping experiments early on noisy fluctuations.',
              contentHtml:
                '<h4>Avoiding False Positives</h4><p>Checking p-values daily and stopping as soon as <code>p &lt; 0.05</code> inflates false-positive rates dramatically. Compute required sample size from baseline conversion, minimum detectable effect (MDE), and 80% statistical power before launch.</p>',
              keyPoints: [
                'Fix sample size and duration in advance to control Type I error.',
              ],
            },
          ],
        },
        {
          id: 'psg-m3',
          title: 'Module 3: Pricing, Packaging & Roadmap Execution',
          lessons: [
            {
              id: 'psg-m3-l1',
              title: 'Value Metrics & Tiered Packaging',
              type: 'video',
              durationMin: 13,
              summary: 'Align pricing tiers with how customers perceive expanding value.',
              transcript:
                'Great pricing scales naturally as customers succeed. Picking the right value metric ensures entry tiers remain accessible while high-usage teams happily expand.\n\nWhether your value metric is active seats, tracked events, or certified learners, validate willingness-to-pay through structured customer interviews before rewriting billing code.',
              keyPoints: [
                'Good value metrics grow alongside customer outcomes.',
              ],
            },
            {
              id: 'psg-m3-l2',
              title: 'Communicating Roadmaps as Now / Next / Later',
              type: 'reading',
              durationMin: 10,
              summary: 'Align executives and engineering around outcomes without brittle fake-precision dates.',
              contentHtml:
                '<h4>Outcome-Oriented Roadmaps</h4><p>Organizing work into <strong>Now</strong> (committed scope), <strong>Next</strong> (validated problems in discovery), and <strong>Later</strong> (strategic bets) keeps stakeholders informed while preserving room to learn.</p>',
              keyPoints: [
                'Now/Next/Later balances predictability with discovery agility.',
              ],
            },
            {
              id: 'psg-m3-l3',
              title: 'Final Assessment: Product Strategy & Growth',
              type: 'quiz',
              durationMin: 10,
              summary: 'Verify mastery of North Star metrics, growth loops, and experimentation rigor.',
              questions: [
                {
                  prompt: 'Why pair a North Star metric with guardrail metrics?',
                  options: [
                    'To ensure teams do not game the primary metric at the cost of quality or retention',
                    'To double the number of charts in slide decks',
                    'To replace customer interviews completely',
                    'To avoid tracking conversion rates',
                  ],
                  correctIndex: 0,
                  explanation: 'Guardrails catch unintended harm such as spam, refunds, or latency regressions.',
                },
                {
                  prompt: 'What happens when teams repeatedly peek at A/B test results and stop as soon as p < 0.05?',
                  options: [
                    'Statistical power reaches 100%',
                    'The false-positive rate increases substantially',
                    'Sample size shrinks safely',
                    'Randomization bias disappears',
                  ],
                  correctIndex: 1,
                  explanation: 'Repeated significance testing without sequential correction inflates Type I error.',
                },
                {
                  prompt: 'What defines a growth loop compared to a traditional funnel?',
                  options: [
                    'Every user pays upfront',
                    'Outputs from one user cohort feed directly back as acquisition inputs for the next',
                    'There is no onboarding step',
                    'Only paid ads are used',
                  ],
                  correctIndex: 1,
                  explanation: 'Loops compound because output actions generate new top-of-loop traffic.',
                },
              ],
            },
          ],
        },
      ],
    },
    {
      id: 'financial-modeling-foundations',
      title: 'Financial Modeling & Valuation Foundations',
      subtitle: 'Link three financial statements, forecast free cash flows, and build sensitivity-tested DCF models from scratch.',
      category: 'Business',
      level: 'Beginner',
      durationHours: 15,
      rating: 4.8,
      reviewCount: 2190,
      enrolledCount: 81400,
      isNew: false,
      partner: { name: 'Wharton Online Studio', color: '#011F5B' },
      instructor: {
        name: 'David Morales, CFA',
        role: 'Senior Finance Fellow, Wharton Online Studio',
        bio: 'Former investment banking director teaching corporate valuation and FP&A modeling.',
        initials: 'DM',
      },
      thumbnailTheme: {
        gradient: 'linear-gradient(135deg, #0F172A 0%, #1E40AF 100%)',
        icon: 'briefcase',
        label: 'Financial Modeling',
      },
      skills: [
        '3-Statement Modeling',
        'Unit Economics',
        'Discounted Cash Flow',
        'Working Capital',
        'Sensitivity Analysis',
      ],
      outcomes: [
        'Connect the Income Statement, Balance Sheet, and Cash Flow Statement without plugs',
        'Forecast working capital drivers using DSO, DIO, and DPO ratios',
        'Compute Weighted Average Cost of Capital (WACC) and Enterprise Value via DCF',
        'Stress-test valuation assumptions with two-way sensitivity tables',
      ],
      reviews: [
        {
          author: 'Grace W.',
          rating: 5,
          date: '2026-10-08',
          text: 'Finally understood how working capital changes flow from the balance sheet to operating cash flow.',
        },
        {
          author: 'Omar F.',
          rating: 4.5,
          date: '2026-09-12',
          text: 'Clear walkthrough of DCF terminal value pitfalls and sanity checks.',
        },
      ],
      modules: [
        {
          id: 'fmf-m1',
          title: 'Module 1: Reading & Linking the 3 Statements',
          lessons: [
            {
              id: 'fmf-m1-l1',
              title: 'Accrual Profit vs. Actual Cash Flow',
              type: 'video',
              durationMin: 15,
              summary: 'Understand why profitable, fast-growing firms can still run out of cash.',
              transcript:
                'The Income Statement recognizes revenue when earned and matches expenses to the same period under accrual accounting. However, if customers take 90 days to pay invoices while suppliers demand payment in 15 days, cash drains even as net income rises.\n\nThe Cash Flow Statement reconciles net income back to cash by adjusting for non-cash charges like depreciation and changes in working capital.',
              keyPoints: [
                'Net income is not cash; working capital timing bridges the gap.',
                'Increasing accounts receivable consumes cash; increasing payables preserves cash.',
              ],
            },
            {
              id: 'fmf-m1-l2',
              title: 'Balance Sheet Checksums & Modeling Hygiene',
              type: 'reading',
              durationMin: 11,
              summary: 'Follow color-coding, formula consistency, and Assets = Liabilities + Equity checks.',
              contentHtml:
                '<h4>Spreadsheet Discipline</h4><ul><li>Use distinct styles for hardcoded inputs vs. formulas vs. cross-sheet links.</li><li>Never embed magic numbers inside formulas; isolate drivers in an assumptions block.</li><li>Maintain an explicit <code>Assets - (Liabilities + Equity) = 0</code> check row across every forecast column.</li></ul>',
              keyPoints: [
                'Separate drivers from formulas so scenarios update automatically.',
              ],
            },
            {
              id: 'fmf-m1-l3',
              title: 'Module 1 Checkpoint: 3-Statement Mechanics',
              type: 'quiz',
              durationMin: 10,
              summary: 'Test working capital cash effects and balance sheet linkages.',
              questions: [
                {
                  prompt: 'If Accounts Receivable increases by $50,000 during a quarter, what is the impact on Operating Cash Flow?',
                  options: ['+$50,000', '-$50,000', '$0', '+$100,000'],
                  correctIndex: 1,
                  explanation: 'Higher receivables mean revenue was recorded but cash has not yet been collected.',
                },
                {
                  prompt: 'Why is Depreciation added back to Net Income on the Cash Flow Statement?',
                  options: [
                    'It is a cash inflow from customers',
                    'It reduced Net Income as a non-cash expense',
                    'It increases Accounts Payable',
                    'Tax law requires doubling depreciation',
                  ],
                  correctIndex: 1,
                  explanation: 'Depreciation lowers accounting profit without spending cash in the current period.',
                },
                {
                  prompt: 'Which fundamental identity must hold in every period of a linked 3-statement model?',
                  options: [
                    'Revenue = Operating Cash Flow',
                    'Assets = Liabilities + Shareholders\' Equity',
                    'EBITDA = Net Income',
                    'CapEx = Depreciation',
                  ],
                  correctIndex: 1,
                  explanation: 'An unbalanced balance sheet signals a broken link or sign error.',
                },
              ],
            },
          ],
        },
        {
          id: 'fmf-m2',
          title: 'Module 2: Revenue Drivers & Free Cash Flow',
          lessons: [
            {
              id: 'fmf-m2-l1',
              title: 'Bottom-Up Revenue & Cohort Forecasting',
              type: 'video',
              durationMin: 16,
              summary: 'Model units, prices, churn, and expansion rather than flat percentage growth guesses.',
              transcript:
                'Instead of assuming "revenue grows 25% every year," decompose revenue into operational levers: new customers acquired, retention rate, and average revenue per account.\n\nBottom-up drivers reveal immediately whether current hiring capacity, sales headcount, or marketing spend actually supports the financial forecast.',
              keyPoints: [
                'Bottom-up driver models expose operational bottlenecks early.',
              ],
            },
            {
              id: 'fmf-m2-l2',
              title: 'Unlevered Free Cash Flow (UFCF)',
              type: 'video',
              durationMin: 15,
              summary: 'Compute cash available to all capital providers before debt financing effects.',
              transcript:
                'To value a core operating business independently of its debt-versus-equity capital structure, DCF models project Unlevered Free Cash Flow.\n\nCompute UFCF step by step: EBIT(1 - tax rate) + Depreciation & Amortization - CapEx - Change in Net Working Capital, keeping financing cash flows strictly separate.',
              keyPoints: [
                'UFCF excludes interest expense so valuation reflects operating cash generation.',
              ],
            },
            {
              id: 'fmf-m2-l3',
              title: 'SaaS Unit Economics: LTV, CAC & Payback',
              type: 'reading',
              durationMin: 11,
              summary: 'Calculate gross-margin-adjusted lifetime value and CAC payback months.',
              contentHtml:
                '<h4>Gross Margin Matters</h4><p>Never compute LTV using raw revenue—multiply ARPA by Gross Margin percentage before dividing by logo or revenue churn. Healthy recurring businesses typically target an LTV:CAC ratio above 3x and payback under 12–18 months.</p>',
              keyPoints: [
                'Always adjust LTV for Gross Margin, not top-line revenue.',
              ],
            },
          ],
        },
        {
          id: 'fmf-m3',
          title: 'Module 3: Valuation, Terminal Value & Sensitivity',
          lessons: [
            {
              id: 'fmf-m3-l1',
              title: 'Discounting Cash Flows & Terminal Value Sanity Checks',
              type: 'video',
              durationMin: 16,
              summary: 'Discount projected cash flows at WACC and prevent unrealistic perpetual growth assumptions.',
              transcript:
                'Because terminal value frequently accounts for 60% to 80% of a DCF valuation, small shifts in WACC or perpetual growth rate swing Enterprise Value dramatically.\n\nNever set perpetual growth above long-run nominal GDP growth, and always cross-check the implied exit EBITDA multiple against comparable public peers.',
              keyPoints: [
                'Perpetual growth g must remain strictly below WACC and near long-term GDP growth.',
                'Always inspect the implied exit multiple of your Gordon Growth terminal value.',
              ],
            },
            {
              id: 'fmf-m3-l2',
              title: 'From Enterprise Value to Equity Value per Share',
              type: 'reading',
              durationMin: 10,
              summary: 'Bridge Enterprise Value to Equity Value by subtracting debt and adding cash.',
              contentHtml:
                '<h4>The Valuation Bridge</h4><p>DCF of Unlevered Free Cash Flow yields <strong>Enterprise Value</strong>. To arrive at <strong>Equity Value</strong>, subtract total debt and preferred stock, add unrestricted cash and equivalents, and divide by diluted shares.</p>',
              keyPoints: [
                'Equity Value = Enterprise Value - Debt + Cash.',
              ],
            },
            {
              id: 'fmf-m3-l3',
              title: 'Final Assessment: Financial Modeling & DCF',
              type: 'quiz',
              durationMin: 11,
              summary: 'Test unlevered cash flow, LTV/CAC, and DCF valuation bridges.',
              questions: [
                {
                  prompt: 'Which item is excluded when calculating Unlevered Free Cash Flow (UFCF)?',
                  options: ['Capital expenditures', 'Interest expense', 'Operating taxes on EBIT', 'Changes in Net Working Capital'],
                  correctIndex: 1,
                  explanation: 'UFCF represents cash available to both debt and equity holders before interest payments.',
                },
                {
                  prompt: 'Given Enterprise Value = $500M, Total Debt = $120M, and Cash = $40M, what is Equity Value?',
                  options: ['$660M', '$420M', '$580M', '$340M'],
                  correctIndex: 1,
                  explanation: 'Equity Value = EV - Debt + Cash = 500 - 120 + 40 = $420M.',
                },
                {
                  prompt: 'Why must perpetual growth rate (g) stay lower than WACC in Gordon Growth Terminal Value?',
                  options: [
                    'Mathematically the formula breaks or explodes if g >= WACC, and a firm cannot outgrow the economy forever',
                    'Accounting rules ban perpetual growth',
                    'WACC equals zero for public firms',
                    'CapEx becomes negative otherwise',
                  ],
                  correctIndex: 0,
                  explanation: 'TV = FCF*(1+g)/(WACC - g) requires WACC > g and economically realistic perpetual growth.',
                },
              ],
            },
          ],
        },
      ],
    },
    {
      id: 'ui-ux-design-systems',
      title: 'UI/UX Design Systems & Accessibility',
      subtitle: 'Craft intuitive interfaces with visual hierarchy, design tokens, reusable component libraries, and WCAG AA contrast.',
      category: 'UX Design',
      level: 'Beginner',
      durationHours: 20,
      rating: 4.9,
      reviewCount: 3270,
      enrolledCount: 109600,
      isNew: true,
      partner: { name: 'Nordic Design Lab', color: '#BE185D' },
      instructor: {
        name: 'Soren Lindqvist',
        role: 'Design Systems Lead, Nordic Design Lab',
        bio: 'Built multi-brand accessible component libraries used across education and financial web products.',
        initials: 'SL',
      },
      thumbnailTheme: {
        gradient: 'linear-gradient(135deg, #DB2777 0%, #F97316 100%)',
        icon: 'palette',
        label: 'Design Systems',
      },
      skills: [
        'Visual Hierarchy',
        'Design Tokens',
        'Component APIs',
        'WCAG Accessibility',
        'Usability Testing',
      ],
      outcomes: [
        'Establish clear typographic scales, spacing rhythms, and high-contrast color palettes',
        'Structure multi-tier design tokens mapping primitives to semantic UI roles',
        'Document accessible component states (hover, focus-visible, disabled, error)',
        'Run lightweight 5-user usability tests to uncover navigation friction fast',
      ],
      reviews: [
        {
          author: 'Maya C.',
          rating: 5,
          date: '2026-11-15',
          text: 'Bridges visual craft and engineering implementation better than any other UX course.',
        },
        {
          author: 'Lucas P.',
          rating: 5,
          date: '2026-10-30',
          text: 'The semantic token naming framework cleaned up our Figma-to-CSS handoff overnight.',
        },
      ],
      modules: [
        {
          id: 'uxd-m1',
          title: 'Module 1: Visual Hierarchy, Grids & Color Contrast',
          lessons: [
            {
              id: 'uxd-m1-l1',
              title: 'Typographic Scale & 8px Spacing Rhythm',
              type: 'video',
              durationMin: 14,
              summary: 'Guide the user\'s eye effortlessly using deliberate contrast in size, weight, and whitespace.',
              transcript:
                'Users scan interfaces before reading them. When every badge, subtitle, and button fights for attention at the same visual weight, the page feels noisy and exhausting.\n\nA disciplined typographic scale paired with an 8px spacing grid groups related elements via proximity while giving primary calls-to-action unmistakable prominence.',
              keyPoints: [
                'Use proximity and whitespace before adding extra divider lines or borders.',
                'Limit active font weights to 2–3 steps for crisp hierarchy.',
              ],
            },
            {
              id: 'uxd-m1-l2',
              title: 'WCAG AA Contrast & Color-Independent Signifiers',
              type: 'reading',
              durationMin: 12,
              summary: 'Ensure text legibility and never rely on color alone to convey status or errors.',
              contentHtml:
                '<h4>Accessible Contrast Thresholds</h4><ul><li><strong>Normal body text:</strong> Minimum contrast ratio of <code>4.5:1</code> against its background.</li><li><strong>Large headings (18pt+ / 14pt bold+) & UI icons:</strong> Minimum <code>3:1</code>.</li><li><strong>Beyond color:</strong> Pair red/green validation colors with clear icons and descriptive text labels for color-vision deficiency support.</li></ul>',
              keyPoints: [
                '4.5:1 minimum contrast for normal text; 3:1 for large text and UI controls.',
                'Combine color with icons or text labels for all status states.',
              ],
            },
            {
              id: 'uxd-m1-l3',
              title: 'Module 1 Checkpoint: Hierarchy & Accessibility',
              type: 'quiz',
              durationMin: 9,
              summary: 'Verify contrast rules, spacing principles, and non-color signifiers.',
              questions: [
                {
                  prompt: 'What is the minimum WCAG AA contrast ratio for standard body text?',
                  options: ['2.0:1', '3.0:1', '4.5:1', '7.5:1'],
                  correctIndex: 2,
                  explanation: 'WCAG AA requires at least 4.5:1 contrast for normal-sized text.',
                },
                {
                  prompt: 'Why should form error states include an icon and message rather than a red border alone?',
                  options: [
                    'Users with color-vision deficiencies or screen readers may miss color-only cues',
                    'CSS borders cannot render red',
                    'Icons reduce server load',
                    'It hides validation logic',
                  ],
                  correctIndex: 0,
                  explanation: 'Redundant visual and textual cues ensure universal comprehension.',
                },
                {
                  prompt: 'What Gestalt principle explains why labels placed close to inputs are perceived as belonging together?',
                  options: ['Proximity', 'Closure', 'Motion parallax', 'Skeuomorphism'],
                  correctIndex: 0,
                  explanation: 'Elements positioned close together are naturally grouped by human perception.',
                },
              ],
            },
          ],
        },
        {
          id: 'uxd-m2',
          title: 'Module 2: Design Tokens & Component Systems',
          lessons: [
            {
              id: 'uxd-m2-l1',
              title: 'Primitive vs. Semantic Design Tokens',
              type: 'video',
              durationMin: 15,
              summary: 'Decouple raw hex values from UI intent so themes and accessibility updates propagate safely.',
              transcript:
                'Naming a CSS variable --blue-600 locks your design to a literal hue. When themes evolve, literal names force sweeping search-and-replace edits across stylesheets.\n\nInstead, map primitive palette tokens to semantic roles like --color-primary, --surface-card, and --text-muted so dark mode or high-contrast updates cascade automatically.',
              keyPoints: [
                'Separate primitive values from semantic intent tokens.',
                'Shared tokens synchronize Figma specs and CSS variables.',
              ],
            },
            {
              id: 'uxd-m2-l2',
              title: 'Designing Complete Interactive Component States',
              type: 'video',
              durationMin: 16,
              summary: 'Specify default, hover, active, focus-visible, disabled, and loading states upfront.',
              transcript:
                'Most design-to-engineering handoffs break on edge states rather than happy paths.\n\nDefining :focus-visible rings, long-title text truncation, empty states, and loading skeletons during component design prevents last-minute engineering guesswork and keeps keyboard accessibility intact.',
              keyPoints: [
                'Always design :focus-visible rings—never remove focus outlines without a visible replacement.',
              ],
            },
            {
              id: 'uxd-m2-l3',
              title: 'Card Density & Progressive Disclosure',
              type: 'reading',
              durationMin: 11,
              summary: 'Keep catalog cards scannable by limiting metadata to 4–5 high-signal elements.',
              contentHtml:
                '<h4>Restraint on Discovery Cards</h4><p>A course card should quickly answer: who teaches it, what is it called, how advanced/long is it, and how well rated is it? Move detailed syllabi, full instructor bios, and reviews onto the detail page through progressive disclosure.</p>',
              keyPoints: [
                'Progressive disclosure keeps overview cards scannable and uncluttered.',
              ],
            },
          ],
        },
        {
          id: 'uxd-m3',
          title: 'Module 3: Usability Testing & System Governance',
          lessons: [
            {
              id: 'uxd-m3-l1',
              title: 'Running Lean Task-Based Usability Sessions',
              type: 'video',
              durationMin: 15,
              summary: 'Observe five target users attempting realistic tasks without leading prompts.',
              transcript:
                'Ask participants to "Find a beginner data science course and enroll" rather than "Click the blue Filter button." Leading prompts hide real navigation flaws.\n\nStaying quiet while observing reveals confusion immediately; five targeted task-based sessions uncover the vast majority of severe usability bottlenecks.',
              keyPoints: [
                'Give realistic goal scenarios rather than step-by-step UI instructions.',
              ],
            },
            {
              id: 'uxd-m3-l2',
              title: 'Evolving a Design System Without Breaking Teams',
              type: 'reading',
              durationMin: 10,
              summary: 'Use deprecation warnings, clear contribution guidelines, and changelog notes.',
              contentHtml:
                '<h4>System Adoption</h4><p>A design system thrives when it is easier to use than building one-off components. Provide clear usage examples, accessibility notes, and predictable versioning.</p>',
              keyPoints: [
                'Good documentation drives voluntary adoption more than rigid policing.',
              ],
            },
            {
              id: 'uxd-m3-l3',
              title: 'Final Assessment: UI/UX Design Systems',
              type: 'quiz',
              durationMin: 10,
              summary: 'Check knowledge of semantic tokens, focus states, and task-based usability testing.',
              questions: [
                {
                  prompt: 'Which CSS variable name follows best semantic design-token practice?',
                  options: ['--color-primary-action', '--hex-0056d2', '--bright-blue-button', '--rgb-12-34-56'],
                  correctIndex: 0,
                  explanation: 'Semantic names describe UI role/intent rather than hardcoded color values.',
                },
                {
                  prompt: 'What should you NEVER do to :focus-visible styles in CSS?',
                  options: [
                    'Set outline: none without providing an accessible alternative indicator',
                    'Style focus rings with high-contrast colors',
                    'Add a 2px offset',
                    'Test navigation using the Tab key',
                  ],
                  correctIndex: 0,
                  explanation: 'Removing focus indicators leaves keyboard-only users unable to see active controls.',
                },
                {
                  prompt: 'In a usability test, how should tasks be phrased?',
                  options: [
                    'Tell the participant exactly which menu item to click',
                    'Present an open-ended realistic goal without naming UI labels',
                    'Explain how the design team built the layout first',
                    'Correct the participant immediately if they hesitate',
                  ],
                  correctIndex: 1,
                  explanation: 'Goal-based prompts test whether the interface is genuinely discoverable.',
                },
              ],
            },
          ],
        },
      ],
    },
  ];

  function getAllCourses() {
    return COURSE_CATALOG.slice();
  }

  function getCategories() {
    var seen = Object.create(null);
    var categories = [];
    for (var i = 0; i < COURSE_CATALOG.length; i++) {
      var cat = COURSE_CATALOG[i].category;
      if (!seen[cat]) {
        seen[cat] = true;
        categories.push(cat);
      }
    }
    return categories;
  }

  function getCourseById(id) {
    if (!id) return null;
    for (var i = 0; i < COURSE_CATALOG.length; i++) {
      if (COURSE_CATALOG[i].id === id) {
        return COURSE_CATALOG[i];
      }
    }
    return null;
  }

  function getAllLessons(course) {
    if (!course || !Array.isArray(course.modules)) {
      return [];
    }
    var lessons = [];
    for (var i = 0; i < course.modules.length; i++) {
      var mod = course.modules[i];
      if (mod && Array.isArray(mod.lessons)) {
        for (var j = 0; j < mod.lessons.length; j++) {
          lessons.push(mod.lessons[j]);
        }
      }
    }
    return lessons;
  }

  function getTotalLessonCount(course) {
    return getAllLessons(course).length;
  }

  function getLessonById(course, lessonId) {
    if (!course || !Array.isArray(course.modules) || !lessonId) {
      return null;
    }
    var flatIndex = 0;
    for (var i = 0; i < course.modules.length; i++) {
      var mod = course.modules[i];
      if (!mod || !Array.isArray(mod.lessons)) continue;
      for (var j = 0; j < mod.lessons.length; j++) {
        var lesson = mod.lessons[j];
        if (lesson && lesson.id === lessonId) {
          return {
            module: mod,
            lesson: lesson,
            moduleIndex: i,
            lessonIndex: j,
            index: flatIndex,
          };
        }
        flatIndex++;
      }
    }
    return null;
  }

  global.COURSE_CATALOG = COURSE_CATALOG;
  global.CatalogData = {
    getAllCourses: getAllCourses,
    getCategories: getCategories,
    getCourseById: getCourseById,
    getAllLessons: getAllLessons,
    getTotalLessonCount: getTotalLessonCount,
    getLessonById: getLessonById,
  };
})(window);
