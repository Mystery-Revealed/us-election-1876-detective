// The Election of 1876: History Detective. The answer key lives only here, on the server.
import { makeGame, step, mix } from './_make.js';

const folder = (id, title, event, image, read, weigh) => ({ id, title, date: 'Evidence', image, event, steps: [read, weigh].map((s) => ({ ...s, stimulus: event })) });

const FOLDERS = [
  folder('returns', 'The Disputed Returns', 'Samuel Tilden, a Democrat, won the popular vote and had 184 electoral votes, one short of winning. Rutherford B. Hayes, a Republican, had 165. Twenty votes were disputed. A special commission voted 8 to 7, along party lines, to give all twenty to Hayes. Final count: Hayes 185, Tilden 184.', 'c1.webp',
    step('READ: What does this folder show?', [
      ['The election came down to 20 disputed votes, and a party-line vote gave all of them to Hayes', 'right', { insight: 10 }, 'One vote short, twenty in dispute, and 8 to 7 down the line. Now ask who agreed to accept that result, and why.'],
      ['Hayes won the popular vote by a huge margin', 'wrong', {}, 'Read again. Tilden won the popular vote.'],
      ['After a long recount in every state, Tilden was sworn in as president and served four years with no dispute at all', 'wrong', {}, 'He never took office.'],
    ]),
    step('WEIGH: Does the disputed count alone explain the end of Reconstruction?', [
      ['No. It caused a crisis, but how the crisis was settled matters more.', 'right', { rigor: 10 }, 'A close count does not end an era by itself. The price of breaking the tie can.'],
      ['Yes. The disputed count explains all of it by itself, so a detective can close the case right here.', 'wrong', { rigor: -10 }, 'A detective should not close the case on one folder.'],
      ['It has nothing to do with Reconstruction.', 'wrong', {}, 'It is the doorway the ending came through.'],
    ])),
  folder('bargain', 'The Bargain', 'Leaders met in private in Washington. The result, often called the Compromise of 1877: Democrats would accept Hayes as president. Federal troops would stop protecting the last Republican state governments in Louisiana and South Carolina. Within about two months of Hayes taking office, both fell to Democrats who called themselves "Redeemers."', 'c2.webp',
    step('READ: What did each side get?', [
      ['Republicans got the presidency. Southern Democrats got the troops pulled back.', 'right', { insight: 10 }, 'That is the Compromise of 1877.'],
      ['Democrats got the presidency. Republicans got the South.', 'wrong', {}, 'That is backward on both counts.'],
      ['Both sides agreed to throw out the results and hold a brand new election the next year.', 'wrong', {}, 'There was no new vote. There was a deal.'],
    ]),
    step('WEIGH: Was the deal the one "smoking gun"?', [
      ['It is a very clear act, but it sealed a retreat that had already started', 'right', { rigor: 10 }, 'A strong answer. The other folders show what was already under way.'],
      ['Yes. Nothing else matters.', 'partial', { rigor: -5 }, 'It is sharp evidence. But other folders show the retreat began before the deal.'],
      ['No. It does not matter at all.', 'wrong', {}, 'Pulling back the troops mattered a great deal.'],
    ])),
  folder('north', 'The Tired North', 'In 1873 a money crash, the Panic of 1873, began a long depression. Banks failed and many people lost jobs. In the 1874 elections, Democrats won control of the U.S. House of Representatives.', 'c3.webp',
    step('READ: What does the 1874 House election tell a detective?', [
      ['Many Northern voters had turned away from the party of Reconstruction before 1876', 'right', { insight: 10 }, 'Dates matter. The retreat began before the bargain.'],
      ['The South had controlled Congress all through Reconstruction', 'wrong', {}, 'It had not. That is why the change matters.'],
      ['Voters were happy with how things were going and gave the party in power even more seats', 'wrong', {}, 'A big swing points the other way.'],
    ]),
    step('WEIGH: How could a money crash hurt the fight for equal rights?', [
      ['It pulled attention and votes toward jobs and money, so protecting rights lost support', 'right', { rigor: 10 }, 'Indirect causes leave few fingerprints and can do a lot of work.'],
      ['It could not. Money troubles and equal rights are never connected, so this folder can be set aside.', 'wrong', {}, 'Protection costs money and political will. Both were running short.'],
      ['The crash cancelled the amendments', 'wrong', {}, 'Nothing cancelled them. They went poorly enforced, which is different.'],
    ])),
  folder('court', 'The Court’s Retreat', 'The Slaughterhouse Cases (1873) read the 14th Amendment very narrowly. In 1873, a white mob killed many Black men at Colfax, Louisiana. In U.S. v. Cruikshank (1876), the Supreme Court threw out the federal charges. It said the 14th Amendment limited what states do, not what private people do.', 'c4.webp',
    step('READ: What did the Cruikshank ruling do?', [
      ['It made it much harder for the U.S. government to punish private people who attacked citizens’ rights', 'right', { insight: 10 }, 'Protection was left largely to the states, and many Southern states would not act.'],
      ['It made the 14th Amendment stronger', 'wrong', {}, 'It narrowed its reach.'],
      ['It ended the Supreme Court’s power to hear any case about the rights of citizens, so Congress had to decide all of them', 'wrong', {}, 'The Court kept its power and used it to step back.'],
    ]),
    step('WEIGH: How heavy is this evidence?', [
      ['Heavy. Even with troops nearby, punishing attackers had become much harder.', 'right', { rigor: 10 }, 'Now connect this folder to the one about violence at the ballot box.'],
      ['Light. Court rulings are only words.', 'wrong', {}, 'Those words helped decide who could be punished.'],
      ['Heavy, because the Court ordered the troops to leave', 'partial', { rigor: -5 }, 'It is heavy, but the Court did not move the troops. It changed how the law worked.'],
    ])),
  folder('terror', 'Terror at the Ballot Box', 'Witnesses told Congress that groups such as the Ku Klux Klan and the White League used violence and threats to keep Black citizens and their allies from voting. In 1875 the "Mississippi Plan" used fear to win the state election, and the federal government did not send help. A cartoon by Thomas Nast was titled "Worse Than Slavery."', 'c5.webp',
    step('READ: What was the violence for?', [
      ['To keep Black citizens and their allies from voting and holding power', 'right', { insight: 10 }, 'This was organized terror with a political goal.'],
      ['It was random crime with no political aim, and it had nothing to do with elections or who held office', 'wrong', {}, 'The targets were voters, officeholders, and teachers, often near elections. The pattern shows the aim.'],
      ['It harmed only property, never people', 'wrong', {}, 'The record shows people were hurt and killed. We say so plainly.'],
    ]),
    step('WEIGH: Why could this keep working?', [
      ['Court rulings weakened federal law, and fewer troops were there to enforce it', 'right', { rigor: 15 }, 'Folders that support each other carry the most weight.'],
      ['Because all Northern voters cheered for it', 'partial', { rigor: -5 }, 'Many looked away, which did matter. That is not the same as everyone cheering.'],
      ['It could not, because it stopped after 1876', 'wrong', {}, 'It did not stop. The harm went on for many years.'],
    ])),
  folder('scandal', 'The Scandal File', 'Newspapers report scandals in President Grant’s government. In the Whiskey Ring, officials and distillers cheated the government out of tax money. Campaigns promise "reform."', 'c6.webp',
    step('READ: How did corruption matter in this case?', [
      ['Scandals hurt the Republicans, the party of Reconstruction, and "reform" drew attention away from rights', 'right', { insight: 10 }, 'When the enforcing party loses trust, enforcement loses support.'],
      ['The scandals prove that everything done during Reconstruction was a fraud from the very start, including the new amendments', 'wrong', {}, 'Careful. That is a myth. Corruption was found in both parties, North and South.'],
      ['Corruption alone caused the Panic of 1873', 'wrong', {}, 'The Panic had many money causes. That is a different file.'],
    ]),
    step('WEIGH: Give this folder its final weight.', [
      ['It helped, but it was not enough by itself', 'right', { rigor: 10 }, 'It added to a retreat already under way.'],
      ['It is the one true cause that was hidden', 'wrong', { rigor: -10 }, 'Be careful with any "one hidden cause." It is often a shortcut.'],
      ['It has no weight at all', 'partial', {}, 'It moved votes and headlines. Small weight is still weight.'],
    ])),
];

export default makeGame({
  id: 'us-election-1876-detective', title: 'The Election of 1876: History Detective', sides: ['class'],
  meters: { insight: 50, rigor: 50 }, tierBy: 'accuracy', desk: true,
  briefing: { title: 'A cold case', text: 'By 1877, Reconstruction was over. Who ended it? Six folders hold the evidence. Read each one with care.' },
  teacherNotes: {
    framing: 'No single villain explains the end of Reconstruction, and that does not mean no one is to blame. Violence is described in words only.',
    prompts: ['Which folder did you give the most weight? What is your evidence?', 'Who made choices in this story? Name them.', 'What happened to the rights in the 14th and 15th Amendments after 1877?'],
  },
  draw: () => FOLDERS,
  tiers: [
    [85, 'Lead Detective', 'You read the evidence closely and weighed it with care.'],
    [60, 'Detective', 'A solid case. A few folders deserve a second look.'],
    [0, 'Rookie on the Case', 'Read the best calls below, then open the file again.'],
  ],
  points: [
    'The causes worked together: violence kept voters away, court rulings weakened federal law, a tired North looked elsewhere, and the 1877 deal sealed it.',
    'People made these choices. The violence was chosen, the deal was made, and the rulings were written.',
    'The rights stayed in the Constitution. For many decades they were poorly defended. The Civil Rights Movement took up the case again.',
  ],
});
