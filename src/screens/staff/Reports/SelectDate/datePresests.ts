import messages from '../messages'

export default [
  { number: '', name: messages.Today, unit: 'days', offset: 0 },
  { number: '', name: messages.Yesterday, unit: 'days', offset: 1 },
  { number: '3 ', name: messages.days, unit: 'days', offset: 3 },
  { number: '1 ', name: messages.week, unit: 'weeks', offset: 1 },
  { number: '1 ', name: messages.month, unit: 'months', offset: 1 },
  { number: '3 ', name: messages.months, unit: 'months', offset: 3 },
  { number: '6 ', name: messages.months, unit: 'months', offset: 6 },
  { number: '1 ', name: messages.year, unit: 'years', offset: 1 },
  { number: '2 ', name: messages.years, unit: 'years', offset: 2 },
]