"""Economics: how choices, markets and whole economies work. One hand-written course that replaces the
converted Micro & Macro and Pre-Course Economics flashcards. Runs basic -> moderate -> advanced, with a drawn
diagram wherever a picture explains the idea better than words."""
import glob, json, os
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
OUT = os.path.join(ROOT, 'content', 'economics')
os.makedirs(OUT, exist_ok=True)
for f in glob.glob(os.path.join(OUT, '*.md')): os.remove(f)
N = {}
BASE = {'choices': 100, 'markets': 200, 'welfare': 300, 'firms': 400, 'failures': 500, 'measure': 600, 'money': 700, 'policy': 800, 'world': 900}
UNITS = [
    ('choices', 'Thinking like an economist', 'What does it mean to choose when you cannot have everything?', 'basic'),
    ('markets', 'Supply, demand and prices', 'How do markets set prices without anyone in charge?', 'basic'),
    ('welfare', 'Who gains: surplus, controls and taxes', 'What happens when governments step into a market?', 'moderate'),
    ('firms', 'Firms, costs and competition', 'How do firms decide how much to make, and how does competition shape prices?', 'moderate'),
    ('failures', 'When markets fail', 'Why do markets sometimes produce too much, too little or the wrong thing?', 'moderate'),
    ('measure', 'Measuring a whole economy', 'How do we tell whether an economy is healthy?', 'advanced'),
    ('money', 'Money, banks and central banks', 'Where does money come from, and how do central banks steer an economy?', 'advanced'),
    ('policy', 'Booms, busts and government policy', 'What can governments do about recessions and inflation?', 'advanced'),
    ('world', 'Trade, growth and the wider world', 'Why do countries trade, and why do some grow rich while others stay poor?', 'advanced'),
]
def L(id, title, unit, concepts, why, basic, how, example, watch, qs, econ=None, pre=None):
    N[unit] = N.get(unit, BASE[unit]) + 1
    vis = f'cmap:{" ; ".join(concepts)}' + (f' | econ:{econ}' if econ else '')
    fm = ['---', f'id: {id}', f'title: {title}', f'unit: {unit}', f'visuals: {vis}'] + ([f'builds_on: {pre}'] if pre else []) + ['---', '']
    sec = lambda h, ps: [f'## {h}', ''] + [p + '\n' for p in (ps if isinstance(ps, list) else [ps])]
    body = sec('Why it matters', why) + sec('The basic idea', basic) + sec('How it works', how) + sec('A real example', example) + sec('Watch out for', watch)
    qb = []
    for q in qs:
        t = q.get('t', 'short'); lines = [f'Type: {t}', f'Q: {q["q"]}']
        if t == 'order': lines.append('Items: ' + ' ; '.join(q['items']))
        else:
            lines.append(f'A: {q["a"]}')
            if q.get('also'): lines.append('Also: ' + ' ; '.join(q['also']))
            if q.get('ch'): lines.append('Choices: ' + ' ; '.join(q['ch']))
        lines.append(f'Why: {q["why"]}'); qb.append('\n'.join(lines))
    first = basic if isinstance(basic, str) else basic[0]
    qb.append(f'Type: explain\nQ: In two to four sentences of your own, explain {title[0].lower() + title[1:]}, with an example from everyday life.\nModel: {first}')
    open(os.path.join(OUT, f'{N[unit]}-{id}.md'), 'w').write('\n'.join(fm + body) + '## Questions\n\n' + '\n\n'.join(qb) + '\n')
Q = lambda q, a, why, **k: dict(q=q, a=a, why=why, **k)

# ======================= BASIC: thinking like an economist =======================
L('scarcity', 'Scarcity and choice', 'choices', ['Scarcity', 'Wants', 'Resources', 'Trade-offs', 'Choice'],
  "Every decision you make, what to study, what to buy, how to spend a Saturday, is an economic decision. Economics is simply the study of how people choose when they cannot have everything.",
  ["Scarcity means our wants are bigger than the resources we have to satisfy them. Time, money, land, workers and raw materials are all limited, so every person, business and government has to choose.",
   "Because we must choose, every choice involves a trade-off: getting more of one thing means getting less of another. Economics studies those choices, and the patterns they create across a whole society."],
  ["Economists group resources into four kinds: land (natural resources), labour (people's work), capital (tools, machines and buildings) and entrepreneurship (organising the other three to produce something).",
   "Scarcity applies even to the rich. A billionaire still has only 24 hours a day; a rich country still has to decide whether to spend on hospitals or roads."],
  "A city has one empty lot. It could become a park, a parking garage or affordable housing. Whatever it chooses, it gives up the others. That is scarcity at work, and arguing over the lot is an economic debate.",
  "Scarcity is not the same as poverty. Something is scarce whenever people want more of it than is available for free, which is why even water and clean air can be scarce.",
  [Q('A student has 10 hours before an exam and wants to study, work a shift and see friends. Which economic idea does her problem show?', 'Scarcity: her time is limited, so she must choose between uses of it.', 'Scarcity means wants exceed the resources available.', also=['scarcity', 'trade-offs'], ch=['Inflation', 'Monopoly']),
   Q('Name the four kinds of resources, or factors of production.', 'Land, labour, capital and entrepreneurship.', 'Every good or service is made from some mix of these.', t='recall'),
   Q('Is a factory machine an example of land, labour or capital?', 'Capital.', 'Capital means tools, machines and buildings used to produce other goods.', also=['capital']),
   Q('Why does a very rich country still face scarcity?', 'Its resources are still limited compared with everything its people want, so it must still choose, for example between spending on health or on roads.', 'Scarcity is about limits relative to wants, not about being poor.', t='recall')])

L('opportunity-cost', 'Opportunity cost: the price of the road not taken', 'choices', ['Opportunity cost', 'Next best alternative', 'Trade-offs', 'Hidden costs'],
  "Most people only count the money a choice costs. Economists also count what you give up. That habit changes how you think about university, jobs, time and even free things.",
  ["The opportunity cost of a choice is the value of the next best alternative you give up. If you spend Saturday studying instead of working a shift that pays 120 dollars, the opportunity cost of studying includes that 120 dollars.",
   "Opportunity cost includes hidden costs that never show up on a receipt, like time, effort and missed chances."],
  ["Only the next best alternative counts, not every alternative. If your choices were studying, working or sleeping, and working was the better of the two you gave up, your opportunity cost is the work.",
   "This is why free things are rarely free: a free concert that takes four hours costs you whatever else you could have done with those hours."],
  "A classic case is university. The cost is not just tuition and books. It also includes the wages you could have earned working full-time for those years. Economists still find a degree usually pays off over a lifetime, but the true cost is higher than the tuition bill.",
  "Opportunity cost looks forward at alternatives; it does not include money already spent and impossible to get back. That is a different idea, sunk cost, covered later.",
  [Q('You turn down a 15-dollar-an-hour shift to spend three hours at a free museum. What is the opportunity cost of the museum visit?', 'The 45 dollars you could have earned, plus anything else you value about the shift.', 'Opportunity cost is the value of the next best alternative given up.', also=['45 dollars', '$45', 'the 45 dollars of wages']),
   Q('Why do economists say the cost of university is higher than the tuition fees?', 'Because the opportunity cost includes the wages you give up while studying instead of working.', 'Forgone income is part of the true cost.', t='recall'),
   Q('If your options were A, B and C and you chose A, which option is your opportunity cost?', 'The better of B and C: the next best alternative.', 'Only the single best option you gave up counts.', also=['the next best alternative', 'the best option you gave up']),
   Q('A friend says a free festival ticket costs nothing. What would an economist reply?', 'It still has an opportunity cost: the time and other things you give up to go.', 'Free in money is not free in opportunity cost.', t='recall')], pre='scarcity')

L('marginal', 'Thinking at the margin', 'choices', ['Marginal benefit', 'Marginal cost', 'One more unit', 'Decisions'],
  "Most real decisions are not all-or-nothing. They are about a little more or a little less: one more hour of study, one more employee, one more slice. Thinking at the margin is how good decisions get made.",
  ["Marginal means additional. The marginal benefit is the extra benefit from one more unit of something; the marginal cost is the extra cost of that one more unit.",
   "The rule is simple: keep doing more of something as long as the marginal benefit is bigger than the marginal cost, and stop when they become equal."],
  ["Marginal benefit usually falls as you do more. The first slice of pizza when you are hungry is wonderful; the fifth is barely worth it. That is called diminishing marginal benefit.",
   "Businesses think the same way. A bakery should stay open one more hour only if the extra sales in that hour are worth more than the extra wages, heat and light."],
  "An airline has a plane leaving with empty seats. The marginal cost of one more passenger is tiny, a little fuel and a snack, so selling a last-minute seat cheaply can still be profitable. That is why last-minute deals exist.",
  "Do not confuse marginal with average. The average cost of a flight per passenger may be 300 dollars, but the marginal cost of filling one more empty seat may be only 20.",
  [Q('A café earns 80 dollars in its last hour open but pays 100 dollars in wages and power for that hour. What should it do, using marginal thinking?', 'Close an hour earlier, because the marginal cost (100) is more than the marginal benefit (80).', 'Keep going only while marginal benefit exceeds marginal cost.', also=['close earlier', 'stop opening that hour']),
   Q('Why might an airline sell its last few seats very cheaply?', 'The marginal cost of one more passenger is tiny, so any price above it adds profit.', 'Marginal cost, not average cost, matters for the last seat.', t='recall'),
   Q('Your second cup of coffee is less satisfying than the first. What is this called?', 'Diminishing marginal benefit (or diminishing marginal utility).', 'Each extra unit usually adds less than the one before.', also=['diminishing marginal utility', 'diminishing marginal benefit', 'diminishing returns']),
   Q('When should you stop doing more of an activity, according to marginal thinking?', 'When the marginal benefit falls to equal the marginal cost.', 'Beyond that point each extra unit costs more than it adds.', t='recall')], pre='opportunity-cost')

L('incentives', 'People respond to incentives', 'choices', ['Incentives', 'Rewards', 'Penalties', 'Unintended consequences'],
  "If you understand incentives, you can predict how people will behave, and why well-meant rules sometimes backfire. It is one of the most powerful ideas in economics.",
  ["An incentive is anything that motivates people to act: a reward makes an action more attractive, a penalty makes it less attractive. When incentives change, behaviour changes.",
   "Prices are the most common incentive. When something gets more expensive, people use less of it and look for substitutes; when selling it pays more, people produce more of it."],
  ["Incentives are not only money. Time, convenience, status and social approval are incentives too.",
   "Because people respond to incentives, policies often have unintended consequences: people change their behaviour in ways the policy-makers did not expect."],
  "A famous example is the cobra effect. In colonial India, the story goes, officials paid a reward for every dead cobra to reduce their numbers. People began breeding cobras to collect the reward; when the reward was cancelled, they released them, and the snake problem got worse.",
  "Bad outcomes are often caused by bad incentives rather than bad people. Before blaming individuals, ask what the rules reward.",
  [Q('A city charges for plastic bags at checkouts. What do economists predict will happen, and why?', 'People will use fewer plastic bags, because the charge is a penalty that makes using them less attractive.', 'People respond to incentives, including small prices.', t='recall'),
   Q('What is an unintended consequence?', 'An effect of a policy that its makers did not expect, caused by people changing their behaviour in response to new incentives.', 'The cobra effect is a classic example.', t='recall'),
   Q('In the cobra story, why did the snake problem get worse?', 'The reward gave people an incentive to breed cobras; when it ended, they released them.', 'A badly designed incentive rewarded the wrong behaviour.', also=['people bred cobras for the reward']),
   Q('Name one incentive that is not money.', 'Time, convenience, status or social approval.', 'Many incentives are non-financial.', also=['time', 'convenience', 'status', 'approval'])], pre='marginal')

L('systems', 'Market, command and mixed economies', 'choices', ['Market economy', 'Command economy', 'Mixed economy', 'Invisible hand', 'Prices'],
  "Every society must answer three questions: what to produce, how to produce it and who gets it. How a country answers them shapes its wealth, its freedom and its politics.",
  ["In a market economy, those questions are answered mainly by millions of individual buyers and sellers through prices. In a command economy, a central government plans production and decides who gets what. Real countries are mixed economies, combining markets with government rules, taxes and services.",
   "Adam Smith, writing in 1776, described how self-interested traders in a market can end up serving others, as if guided by an invisible hand."],
  ["Prices carry information. When bread becomes scarce its price rises, which tells bakers to make more and buyers to use less, without anyone giving orders.",
   "Command economies, like the Soviet Union, struggled because planners could not gather and process all that information; shortages and long queues were common. Pure markets struggle with things like pollution and public services, which is why governments step in."],
  "Canada is a mixed economy: most goods are sold in markets, but health care, schools and roads are provided or paid for by government, and markets are regulated for safety and fairness. Countries differ mainly in how much of the mix comes from each side.",
  "The invisible hand does not mean markets are always right. Economists spend a lot of time studying when markets fail, which you will meet in a later unit.",
  [Q('What three questions must every economy answer?', 'What to produce, how to produce it and who gets it.', 'Different systems answer them differently.', t='recall'),
   Q('Why did command economies like the Soviet Union often suffer shortages?', 'Central planners could not gather and process the information that prices carry in a market, so supply often did not match what people wanted.', 'Prices signal scarcity automatically.', t='recall'),
   Q('Which economist described the invisible hand, and in roughly what year?', 'Adam Smith, in 1776.', 'His book was The Wealth of Nations.', also=['Adam Smith', 'Smith']),
   Q('Is Canada a market, command or mixed economy?', 'A mixed economy.', 'It combines markets with government services and regulation.', also=['mixed'])], pre='incentives', econ='flow')

L('ppf', 'Production possibilities', 'choices', ['Production possibilities frontier', 'Efficiency', 'Trade-offs', 'Growth'],
  "One simple curve captures the whole problem of scarcity: what an economy can produce, what it must give up, and how it can grow. Economists use it constantly to explain choices.",
  ["A production possibilities frontier, or PPF, shows the different combinations of two goods an economy can make if it uses all its resources fully and efficiently.",
   "Points on the curve are efficient. Points inside it mean resources are being wasted, for example unemployed workers. Points outside it are impossible with today's resources and technology."],
  ["Moving along the curve shows opportunity cost: to make more of one good, you must make less of the other.",
   "The curve is usually bowed outward, because resources are not equally good at everything. Shifting the first workers from farms to factories costs little food, but shifting the best farmers costs a lot, so opportunity cost rises.",
   "The whole curve shifts outward when an economy grows, through more resources, better technology or a more skilled workforce."],
  "During the Second World War, countries like Canada and the United States moved huge amounts of labour and factories from consumer goods to military equipment. Car plants made tanks; the cost was fewer cars and household goods. That was a movement along their production possibilities frontier.",
  "A point inside the curve is not impossible, just wasteful. Recessions, with idle workers and factories, put an economy inside its frontier.",
  [Q('An economy has many unemployed workers. Where is it relative to its PPF?', 'Inside the curve, because it is not using all its resources.', 'Points inside the frontier mean unused or wasted resources.', also=['inside the curve', 'inside']),
   Q('What would shift an economy\'s whole PPF outward?', 'Economic growth: more resources, better technology or a more skilled workforce.', 'Growth expands what is possible.', t='recall'),
   Q('Why is the PPF usually bowed outward?', 'Because resources are not equally suited to producing every good, so the opportunity cost of making more of one good rises as you make more of it.', 'This is the law of increasing opportunity cost.', t='recall'),
   Q('What does moving along the PPF from one point to another show?', 'The opportunity cost of producing more of one good: you must produce less of the other.', 'Every point on the curve is a trade-off.', t='recall')], pre='systems', econ='ppf')

# the rest of the course lives in econ_part*.py, run in order with this file's helpers
for _p in sorted(glob.glob(os.path.join(os.path.dirname(os.path.abspath(__file__)), 'econ_part*.py'))):
    exec(open(_p, encoding='utf-8').read())

json.dump({'id': 'economics', 'title': 'Economics: Micro & Macro',
           'promise': 'How people, firms and whole economies make choices: supply and demand, competition, market failures, inflation, interest rates, recessions and trade, explained from the ground up.',
           'accent': '#6b5a2a', 'group': 'Society', 'order': 7207, 'timeline': False,
           'units': [{'id': u, 'title': t, 'question': q, 'level': lv} for u, t, q, lv in UNITS]},
          open(os.path.join(OUT, 'course.json'), 'w'), indent=1, ensure_ascii=False)
print('economics:', sum(1 for _ in glob.glob(os.path.join(OUT, '*.md'))), 'lessons')
