import { Python } from './code';
import { ReviewEstimate } from './review';

export const fundamentals = {
  intro: (
    <p>Imagine opening a flashcard app with 18 cards due and 90 seconds to spare. Is there time to finish? I want the app to answer that before I tap the first card.</p>
  ),
  sections: [
    {
      id: 'rule',
      title: 'Start with a rule',
      body: (
        <>
          <p>My first version would allow five seconds to get started and four seconds per card. For 18 cards, that’s 77 seconds. It’s an ordinary program. I picked both numbers and wrote down how to use them.</p>
          <p>Now imagine I have a log of past reviews. I can keep the same formula and let a fitting algorithm choose the two numbers. That small change is enough to turn this into <strong>supervised machine learning</strong>. The supervision comes from examples where the answer is already known.</p>
          <p>I still decide what the app should predict, which information it can use and how to measure a bad guess. Those decisions matter as much as the code that fits the line.</p>
        </>
      ),
    },
    {
      id: 'data',
      title: 'What goes into a model?',
      body: (
        <>
          <p>These are six invented sessions. I’m using a tiny dataset so we can follow every calculation. No activity from actual flashcard users went into it.</p>
          <table>
            <thead><tr><th>Cards</th><th>Time observed</th><th>My rule</th></tr></thead>
            <tbody>
              {[[5, 29], [10, 43], [15, 69], [20, 87], [25, 98], [30, 124]].map(([cards, time]) => (
                <tr key={cards}><td>{cards}</td><td>{time} s</td><td>{5 + 4 * cards} s</td></tr>
              ))}
            </tbody>
          </table>
          <p>The number of cards is a <strong>feature</strong>, a piece of information available when we ask for a prediction. The recorded time is the <strong>target</strong>, the answer we want the model to learn to predict. Each row gives us one example.</p>
          <p>It’s tempting to include the number of incorrect answers. Hard decks probably take longer. But I only learn that count after the session. Using it during training would give the model a clue the app won’t have when it needs to make a prediction. That’s data leakage.</p>
        </>
      ),
    },
    {
      id: 'loss',
      title: 'How learning happens',
      body: (
        <>
          <p>For 25 cards, my rule predicts 105 seconds. The session took 98. That’s a miss of seven seconds. For five cards I guessed four seconds too low. Simply adding these errors would let one hide part of the other.</p>
          <p>A <strong>loss function</strong> turns a set of guesses into a score we can minimize. I’ll use <a href="https://developers.google.com/machine-learning/crash-course/linear-regression/loss">mean squared error</a>. Square each miss and take the average. That seven-second miss contributes 49 to the sum, more than all five other misses combined.</p>
          <p>For my rule, the six squared errors add up to 90. Divide by six and the loss is <strong>15 s²</strong>. Training searches for a slope and a starting value that bring that number down.</p>
          <p>Some models take small steps in a direction that reduces the loss, repeating the calculation after each update. For a straight line, <a href="https://scikit-learn.org/stable/modules/generated/sklearn.linear_model.LinearRegression.html">ordinary least squares</a> can solve for the best pair directly.</p>
        </>
      ),
    },
    {
      id: 'python',
      title: 'Fit the line in Python',
      body: (
        <>
          <p>Here’s the whole training step with scikit-learn. The inner brackets give each session a row of its own. More features would add columns.</p>
          <Python>{`from sklearn.linear_model import LinearRegression

X = [[5], [10], [15], [20], [25], [30]]
y = [29, 43, 69, 87, 98, 124]

model = LinearRegression().fit(X, y)
print(round(model.intercept_, 2))   # 9.2
print(round(model.coef_[0], 2))     # 3.76
print(round(model.predict([[18]])[0], 2))  # 76.88`}</Python>
          <p>The fitted line gives each extra card 3.76 seconds and starts at 9.2 seconds. That starting value is where the line crosses zero. We never measured an empty deck, so I wouldn’t treat it as the actual time to open the app.</p>
          <ReviewEstimate />
          <p>To make a prediction, the app only needs the two learned numbers. For our deck the calculation is <strong>9.2 + 3.76 × 18 = 76.88 seconds</strong>. This step is called inference. The model stays fixed while the input changes.</p>
        </>
      ),
    },
    {
      id: 'test',
      title: 'Did it help?',
      body: (
        <>
          <p>Training loss fell from 15 to 10.8 s². But the new answer for 18 cards is only 0.12 seconds away from my first guess. To find out whether learning helped, I kept three more sessions out of training.</p>
          <p>Reviews of 8, 18 and 28 cards took 40, 81 and 110 seconds. On these sessions, the hand-written rule missed by <strong>4.67 seconds</strong> on average. The fitted line missed by <strong>3.11 seconds</strong>. I used absolute errors here so the answer is in seconds.</p>
          <p>For the original question, both methods would have said yes. Both would have been right. The more interesting result is in the last cell of the notebook. Add a one-minute interruption to the longest training session and the estimate for 18 cards jumps to 87.74 seconds.</p>
          <p>Before building this into an app, I’d decide whether a coffee break counts as study time. Then I’d test on real sessions from new learners and count how often the app says “you have time” when they actually run late. That’s the mistake I’d most want to avoid.</p>
        </>
      ),
    },
  ],
};
