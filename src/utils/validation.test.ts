import test from 'node:test';
import assert from 'node:assert/strict';
import {
  CITY_BRANCHES,
  COURSES,
  HYDERABAD_BRANCHES,
  INITIAL_TESTIMONIALS,
} from '../data/instituteData';
import { mergeTestimonials } from './apiClient';
import {
  generateInitials,
  isBrandDeckRoute,
  isValidEmail,
  isValidPhone,
  parseCourseSlugFromPath,
  validateCallbackForm,
  validateCorporateForm,
  validateReviewForm,
} from './validation';

test('email and phone validators accept valid formats and reject invalid inputs', () => {
  assert.equal(isValidEmail('learner@stackupgrade.in'), true);
  assert.equal(isValidEmail('invalid-email'), false);
  assert.equal(isValidPhone('+91 90528 16385'), true);
  assert.equal(isValidPhone('12345'), false);
});

test('validateCallbackForm catches empty fields and accepts valid submissions', () => {
  const invalid = validateCallbackForm(
    { name: '', phone: '123', email: 'bad', course: 'Select a course' },
    true
  );
  assert.equal(invalid.valid, false);
  assert.ok(invalid.errors.name);
  assert.ok(invalid.errors.phone);
  assert.ok(invalid.errors.email);
  assert.ok(invalid.errors.course);

  const valid = validateCallbackForm(
    {
      name: 'Akshay Reddy',
      phone: '+91 90528 16385',
      email: 'akshay@example.com',
      course: 'AWS DevOps',
    },
    true
  );
  assert.equal(valid.valid, true);
  assert.deepEqual(valid.errors, {});
});

test('validateCorporateForm validates organization and requirements', () => {
  const invalid = validateCorporateForm({
    name: 'Priya',
    email: 'priya@acme.com',
    phone: '9876543210',
    company: '',
    requirement: 'Short',
  });
  assert.equal(invalid.valid, false);
  assert.ok(invalid.errors.company);
  assert.ok(invalid.errors.requirement);

  const valid = validateCorporateForm({
    name: 'Priya Sharma',
    email: 'priya@acme.com',
    phone: '9876543210',
    company: 'Acme Cloud Systems',
    requirement: 'Upskilling 25 engineers in AWS DevOps and Kubernetes over 6 weeks.',
  });
  assert.equal(valid.valid, true);
});

test('validateReviewForm checks rating bounds and review length', () => {
  const invalid = validateReviewForm({
    name: 'R',
    course: '',
    role: 'Student',
    rating: 6,
    quote: 'Good',
  });
  assert.equal(invalid.valid, false);
  assert.ok(invalid.errors.name);
  assert.ok(invalid.errors.course);
  assert.ok(invalid.errors.rating);
  assert.ok(invalid.errors.quote);

  const valid = validateReviewForm({
    name: 'Nidhi Ashtikar',
    course: 'AWS',
    role: 'Student',
    rating: 5,
    quote: 'AWS concepts and diagrams were explained clearly with hands-on labs.',
  });
  assert.equal(valid.valid, true);
});

test('generateInitials and parseCourseSlugFromPath behave deterministically', () => {
  assert.equal(generateInitials('Shankar Patil'), 'SP');
  assert.equal(generateInitials('Ankit'), 'AN');
  assert.equal(parseCourseSlugFromPath('/courses/aws-devops'), 'aws-devops');
  assert.equal(parseCourseSlugFromPath('/courses/linux-administration/'), 'linux-administration');
  assert.equal(parseCourseSlugFromPath('/'), null);
  assert.equal(isBrandDeckRoute('/brand-deck'), true);
  assert.equal(isBrandDeckRoute('/brand-deck/'), true);
  assert.equal(isBrandDeckRoute('/'), false);
});

test('mergeTestimonials deduplicates matching author and quote pairs', () => {
  const persisted = [
    {
      id: 'sb-1',
      initials: 'AR',
      name: 'Akshay Reddy',
      role: 'Student',
      course: 'AWS',
      rating: 5,
      quote: 'Great diagrams!',
    },
  ];
  const fallback = [
    {
      id: 'init-1',
      initials: 'AR',
      name: 'akshay reddy',
      role: 'Student',
      course: 'AWS',
      rating: 5,
      quote: 'great diagrams!',
    },
    {
      id: 'init-2',
      initials: 'SP',
      name: 'Shankar Patil',
      role: 'Student',
      course: 'DevOps',
      rating: 5,
      quote: 'Very clear teaching.',
    },
  ];
  const merged = mergeTestimonials(persisted, fallback);
  assert.equal(merged.length, 2);
  assert.equal(merged[0].id, 'sb-1');
  assert.equal(merged[1].id, 'init-2');
});

test('catalog includes all 21 courses, 5 city branches, 4 Hyderabad branches, and 5-star reviews', () => {
  assert.equal(COURSES.length, 21);
  const titles = COURSES.map((c) => c.title);
  for (const expectedTitle of [
    'DevOps with Multi-Cloud',
    'Power BI',
    'SRE',
    'Snowflake',
    'AI & Claude Training & Gen-AI',
    'AI DevOps with Multi-Cloud',
    'Data Analytics with AI',
    'KubOps',
    'FinOps',
    'Java Fullstack (Web Developer Course)',
    'Fullstack Python with AI',
  ]) {
    assert.ok(titles.includes(expectedTitle), `Missing extra course: ${expectedTitle}`);
  }

  assert.deepEqual(
    CITY_BRANCHES.map((b) => b.city),
    ['Hyderabad', 'Mumbai', 'Bengaluru', 'Chennai', 'Pune']
  );

  assert.deepEqual(
    HYDERABAD_BRANCHES.map((h) => h.name),
    ['Miyapur (Corporate Office)', 'KPHB', 'Ameerpet', 'Dilsukhnagar']
  );

  assert.ok(INITIAL_TESTIMONIALS.every((t) => t.rating === 5));
  const focuses = INITIAL_TESTIMONIALS.map((t) => t.highlightFocus).filter(Boolean);
  assert.ok(focuses.includes('Training'));
  assert.ok(focuses.includes('Training Institute'));
  assert.ok(focuses.includes('Digital Training'));
  assert.ok(focuses.includes('Videos & Pictures'));
});


