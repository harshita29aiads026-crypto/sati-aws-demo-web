/* AWS CLUB SATI — Phase 3 resource library
 * Curated official AWS links checked on 25 December 2026.
 * Descriptions are short editorial summaries, not substitutes for AWS documentation.
 */
(() => {
  'use strict';

  const resources = [
    {
      id: 'cloud-essentials', title: 'AWS Cloud Essentials', subtitle: 'The cloud, explained',
      description: 'Build a foundation in cloud computing, core cloud ideas and the AWS approach before diving into individual services.',
      topic: 'basics', topicLabel: 'Cloud basics', level: 'beginner', format: 'guide', formatLabel: 'Starter guide', mark: '01',
      tags: ['cloud computing', 'fundamentals', 'regions', 'pay as you go', 'cloud concepts'],
      url: 'https://aws.amazon.com/getting-started/cloud-essentials/', featured: true
    },
    {
      id: 'getting-started', title: 'Getting started with AWS', subtitle: 'Your first official steps',
      description: 'Find guided starting points for exploring AWS, learning fundamentals and trying services such as Amazon S3 and AWS Lambda.',
      topic: 'basics', topicLabel: 'Cloud basics', level: 'beginner', format: 'guide', formatLabel: 'Getting started', mark: '02',
      tags: ['beginner', 'tutorial', 'first steps', 'setup', 'cloud'],
      url: 'https://docs.aws.amazon.com/getting-started/'
    },
    {
      id: 'skill-builder', title: 'AWS Skill Builder', subtitle: 'Self-paced digital learning',
      description: 'Explore digital courses, learning plans and practice options across AWS Cloud and related technologies. Check each item for its access level.',
      topic: 'basics', topicLabel: 'Learning & training', level: 'beginner', format: 'training', formatLabel: 'Digital training', mark: 'SB',
      tags: ['courses', 'training', 'learning plan', 'skill builder', 'practice'],
      url: 'https://aws.amazon.com/training/digital/'
    },
    {
      id: 'aws-101', title: 'AWS 101 Workshop', subtitle: 'A guided first build',
      description: 'A hands-on introduction that walks through foundational infrastructure for a simple web server, including networking, compute and storage.',
      topic: 'hands-on', topicLabel: 'Hands-on learning', level: 'beginner', format: 'workshop', formatLabel: 'Workshop', mark: 'LAB',
      tags: ['workshop', 'linux', 'web server', 'vpc', 'ec2', 's3', 'hands on'],
      url: 'https://catalog.workshops.aws/aws101/'
    },
    {
      id: 'ec2-guide', title: 'Amazon EC2', subtitle: 'Virtual servers in the cloud',
      description: 'Understand EC2 instances, instance types, machine images, networking and the building blocks of virtual compute.',
      topic: 'compute', topicLabel: 'Compute & storage', level: 'beginner', format: 'docs', formatLabel: 'Service documentation', mark: 'EC2',
      tags: ['compute', 'virtual machine', 'server', 'instance', 'ami', 'security group'],
      url: 'https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/concepts.html'
    },
    {
      id: 's3-guide', title: 'Amazon S3', subtitle: 'Object storage',
      description: 'Learn how object storage works and how S3 can store and protect files, website assets, backups and other data.',
      topic: 'compute', topicLabel: 'Compute & storage', level: 'beginner', format: 'docs', formatLabel: 'Service documentation', mark: 'S3',
      tags: ['storage', 'bucket', 'object', 'files', 'static website', 'backup'],
      url: 'https://docs.aws.amazon.com/AmazonS3/latest/userguide/Welcome.html'
    },
    {
      id: 'lambda-guide', title: 'AWS Lambda', subtitle: 'Run code without managing servers',
      description: 'Explore event-driven serverless compute, functions, triggers and the basic shape of a Lambda application.',
      topic: 'compute', topicLabel: 'Compute & storage', level: 'intermediate', format: 'docs', formatLabel: 'Service documentation', mark: 'λ',
      tags: ['serverless', 'functions', 'events', 'compute', 'api', 'automation'],
      url: 'https://docs.aws.amazon.com/lambda/latest/dg/welcome.html'
    },
    {
      id: 'vpc-guide', title: 'Amazon VPC', subtitle: 'Networking fundamentals',
      description: 'Learn about logically isolated virtual networks, subnets, routing, gateways and the network foundation for AWS resources.',
      topic: 'networking', topicLabel: 'Networking & security', level: 'intermediate', format: 'docs', formatLabel: 'Service documentation', mark: 'VPC',
      tags: ['network', 'subnet', 'route table', 'internet gateway', 'cloud networking'],
      url: 'https://docs.aws.amazon.com/vpc/latest/userguide/what-is-amazon-vpc.html'
    },
    {
      id: 'iam-guide', title: 'AWS Identity and Access Management', subtitle: 'Identity, permissions and access',
      description: 'Understand how IAM identities and permissions help control access to AWS resources. Start with the least-privilege mindset.',
      topic: 'networking', topicLabel: 'Networking & security', level: 'beginner', format: 'docs', formatLabel: 'Service documentation', mark: 'IAM',
      tags: ['security', 'identity', 'permissions', 'users', 'roles', 'policies', 'access'],
      url: 'https://docs.aws.amazon.com/IAM/latest/UserGuide/getting-started.html'
    },
    {
      id: 'rds-guide', title: 'Amazon RDS', subtitle: 'Managed relational databases',
      description: 'Discover the basics of managed relational databases, database instances, engines, backups and operational responsibilities.',
      topic: 'database', topicLabel: 'Databases', level: 'intermediate', format: 'docs', formatLabel: 'Service documentation', mark: 'RDS',
      tags: ['database', 'mysql', 'postgresql', 'relational', 'sql', 'managed database'],
      url: 'https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/Welcome.html'
    },
    {
      id: 'bedrock-guide', title: 'Amazon Bedrock', subtitle: 'Build with foundation models',
      description: 'Explore the managed service for building generative AI applications with foundation models and AWS APIs.',
      topic: 'ai', topicLabel: 'AI & machine learning', level: 'intermediate', format: 'docs', formatLabel: 'Service documentation', mark: 'AI',
      tags: ['generative ai', 'foundation models', 'llm', 'bedrock', 'machine learning'],
      url: 'https://docs.aws.amazon.com/bedrock/latest/userguide/what-is-bedrock.html'
    },
    {
      id: 'architecture-center', title: 'AWS Architecture Center', subtitle: 'Reference designs and patterns',
      description: 'Browse reference architectures, diagrams and design guidance that help explain how AWS services fit together.',
      topic: 'architecture', topicLabel: 'Architecture', level: 'intermediate', format: 'reference', formatLabel: 'Architecture reference', mark: 'ARC',
      tags: ['architecture diagram', 'reference architecture', 'design', 'patterns', 'solutions'],
      url: 'https://aws.amazon.com/architecture/'
    },
    {
      id: 'well-architected', title: 'AWS Well-Architected Framework', subtitle: 'Make thoughtful design decisions',
      description: 'Study the framework and its pillars for evaluating security, reliability, performance, cost and other workload design qualities.',
      topic: 'architecture', topicLabel: 'Architecture', level: 'advanced', format: 'reference', formatLabel: 'Framework', mark: 'WAF',
      tags: ['six pillars', 'security', 'reliability', 'cost optimization', 'performance', 'sustainability'],
      url: 'https://docs.aws.amazon.com/wellarchitected/latest/framework/framework.html'
    },
    {
      id: 'certification-prep', title: 'AWS Certification Exam Prep', subtitle: 'Prepare with official material',
      description: 'Find official exam preparation courses and practice question sets. Some additional practice resources and labs require a subscription.',
      topic: 'career', topicLabel: 'Career & certification', level: 'beginner', format: 'prep', formatLabel: 'Exam preparation', mark: 'CERT',
      tags: ['certification', 'exam', 'practice questions', 'cloud practitioner', 'solutions architect'],
      url: 'https://aws.amazon.com/certification/certification-prep/'
    },
    {
      id: 'pricing-calculator', title: 'AWS Pricing Calculator', subtitle: 'Estimate before you deploy',
      description: 'Create an estimate by selecting AWS services and configuring expected usage. Estimates are not a guarantee of the final bill.',
      topic: 'tools', topicLabel: 'Planning tools', level: 'intermediate', format: 'tool', formatLabel: 'Planning tool', mark: '$',
      tags: ['cost', 'pricing', 'estimate', 'budget', 'calculator', 'billing'],
      url: 'https://calculator.aws/'
    },
    {
      id: 'free-tier-faq', title: 'AWS Free Tier FAQs', subtitle: 'Check the current account terms',
      description: 'Review current eligibility, credits, usage conditions and account-plan details before trying cloud resources.',
      topic: 'tools', topicLabel: 'Planning tools', level: 'beginner', format: 'guide', formatLabel: 'Account guidance', mark: 'FYI',
      tags: ['free tier', 'credits', 'account', 'limits', 'billing', 'cost awareness'],
      url: 'https://aws.amazon.com/free/free-tier-faqs/'
    }
  ];

  const topicLabels = {
    all: 'Everything', basics: 'Cloud basics', compute: 'Compute & storage', networking: 'Networking & security',
    database: 'Databases', ai: 'AI & ML', architecture: 'Architecture', 'hands-on': 'Hands-on learning', career: 'Career & exams', tools: 'Planning tools'
  };
  const levelLabels = { beginner: 'Beginner', intermediate: 'Intermediate', advanced: 'Advanced' };
  const grid = document.querySelector('#resource-grid');
  const search = document.querySelector('#resource-search');
  const levelSelect = document.querySelector('#resource-level');
  const formatSelect = document.querySelector('#resource-format');
  const sortSelect = document.querySelector('#resource-sort');
  const resultLabel = document.querySelector('#resource-results');
  const emptyState = document.querySelector('#resource-empty-state');
  const topicButtons = [...document.querySelectorAll('[data-topic-filter]')];
  const clearButton = document.querySelector('#clear-resource-filters');
  const emptyClearButton = document.querySelector('#empty-clear-filters');

  if (!grid) return;

  let activeTopic = 'all';
  let visibleResources = [...resources];

  const makeElement = (tag, className, content) => {
    const element = document.createElement(tag);
    if (className) element.className = className;
    if (content !== undefined) element.textContent = content;
    return element;
  };

  const renderCard = (item, index) => {
    const card = makeElement('article', 'resource-card resource-card-v3 reveal');
    card.id = item.id;
    card.dataset.resourceId = item.id;
    card.dataset.topic = item.topic;
    card.dataset.level = item.level;
    card.dataset.format = item.format;
    card.style.setProperty('--card-order', String(index));

    const top = makeElement('div', 'resource-card-top-v3');
    const mark = makeElement('span', 'resource-mark', item.mark);
    mark.setAttribute('aria-hidden', 'true');
    const format = makeElement('span', 'resource-format-label', item.formatLabel);
    top.append(mark, format);

    const topic = makeElement('p', 'resource-card-topic', item.topicLabel.toUpperCase());
    const title = makeElement('h3', '', item.title);
    const subtitle = makeElement('p', 'resource-card-subtitle', item.subtitle);
    const description = makeElement('p', 'resource-card-description', item.description);

    const tags = makeElement('div', 'resource-card-tags');
    const level = makeElement('span', `level-tag level-${item.level}`, levelLabels[item.level]);
    const official = makeElement('span', 'official-tag', 'AWS OFFICIAL');
    tags.append(level, official);

    const footer = makeElement('div', 'resource-card-footer-v3');
    const link = makeElement('a', 'resource-open-link', 'Open resource');
    link.href = item.url;
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
    link.append(makeElement('span', 'resource-external-mark', '↗'));
    const topicMeta = makeElement('span', 'resource-card-index', String(index + 1).padStart(2, '0'));
    footer.append(link, topicMeta);

    card.append(top, topic, title, subtitle, description, tags, footer);
    card.dataset.search = [item.title, item.subtitle, item.description, item.topicLabel, item.formatLabel, ...item.tags].join(' ').toLowerCase();
    return card;
  };

  const renderAll = (items) => {
    const fragment = document.createDocumentFragment();
    items.forEach((item, index) => fragment.append(renderCard(item, index)));
    grid.replaceChildren(fragment);
  };

  const sortItems = (items) => {
    const sorted = [...items];
    if (sortSelect?.value === 'title') sorted.sort((a, b) => a.title.localeCompare(b.title));
    if (sortSelect?.value === 'beginner') {
      const rank = { beginner: 0, intermediate: 1, advanced: 2 };
      sorted.sort((a, b) => rank[a.level] - rank[b.level] || a.title.localeCompare(b.title));
    }
    return sorted;
  };

  const applyFilters = () => {
    const query = (search?.value || '').trim().toLowerCase();
    const level = levelSelect?.value || 'all';
    const format = formatSelect?.value || 'all';

    visibleResources = resources.filter((item) => {
      const text = [item.title, item.subtitle, item.description, item.topicLabel, item.formatLabel, ...item.tags].join(' ').toLowerCase();
      return (activeTopic === 'all' || item.topic === activeTopic)
        && (level === 'all' || item.level === level)
        && (format === 'all' || item.format === format)
        && (!query || text.includes(query));
    });

    const sorted = sortItems(visibleResources);
    renderAll(sorted);
    const count = sorted.length;
    if (resultLabel) {
      resultLabel.textContent = count === resources.length && activeTopic === 'all' && !query && level === 'all' && format === 'all'
        ? `Showing all ${count} curated resources`
        : `Showing ${count} of ${resources.length} resources`;
    }
    if (emptyState) emptyState.hidden = count > 0;
    grid.hidden = count === 0;

    topicButtons.forEach((button) => {
      const active = button.dataset.topicFilter === activeTopic;
      button.classList.toggle('is-active', active);
      button.setAttribute('aria-pressed', String(active));
    });
  };

  const clearFilters = () => {
    if (search) search.value = '';
    if (levelSelect) levelSelect.value = 'all';
    if (formatSelect) formatSelect.value = 'all';
    if (sortSelect) sortSelect.value = 'recommended';
    activeTopic = 'all';
    applyFilters();
    search?.focus();
  };

  topicButtons.forEach((button) => button.addEventListener('click', () => {
    activeTopic = button.dataset.topicFilter || 'all';
    applyFilters();
  }));
  search?.addEventListener('input', applyFilters);
  levelSelect?.addEventListener('change', applyFilters);
  formatSelect?.addEventListener('change', applyFilters);
  sortSelect?.addEventListener('change', applyFilters);
  clearButton?.addEventListener('click', clearFilters);
  emptyClearButton?.addEventListener('click', clearFilters);

  applyFilters();

  // Some footer and learning-path links point to cards created by this script.
  // Re-resolve the fragment after rendering so direct links work on first page load.
  const scrollToResourceFragment = () => {
    if (!window.location.hash) return;
    let id = window.location.hash.slice(1);
    try { id = decodeURIComponent(id); } catch (error) { /* Keep the raw fragment. */ }
    const target = document.getElementById(id);
    if (!target) return;
    window.requestAnimationFrame(() => {
      target.scrollIntoView({ behavior: 'smooth', block: 'center' });
    });
  };

  if (window.location.hash) {
    window.setTimeout(scrollToResourceFragment, 80);
  }
  window.addEventListener('hashchange', scrollToResourceFragment);
})();
