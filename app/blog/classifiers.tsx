import { Boundaries } from './boundaries';
import { Python } from './code';

export const classifiers = {
  intro: (
    <p>Two models get the coordinates of the same 200 points. One makes 19 mistakes, the other makes nine. I wanted to see exactly where those ten extra errors came from.</p>
  ),
  sections: [
    {
      id: 'models',
      title: 'Two ways to draw a line',
      body: (
        <>
          <p>Suppose I give you two interlocking crescents of points, one blue and one orange. A few have wandered into the other group. Your job is to guess the color of a new point from its horizontal and vertical coordinates.</p>
          <p><strong>Logistic regression</strong> multiplies each coordinate by a learned weight and adds a bias. A sigmoid converts that score into a probability for class 1. At the usual 50% threshold the score is zero. With these two raw coordinates, all the places where that happens form a straight line.</p>
          <p>Fitting the model means finding weights that give the observed labels high probability. The <a href="https://scikit-learn.org/stable/modules/linear_model.html#logistic-regression">scikit-learn implementation</a> also penalizes large weights by default. Change the threshold and the line shifts. To bend it, you need to change the features.</p>
          <p>A <strong>decision tree</strong> can ask a sequence of questions. Is the point below a certain height? If so, how far left is it? At each split, the <a href="https://scikit-learn.org/stable/modules/tree.html">tree algorithm</a> looks for a feature and cut that reduce the mixture of classes, measured here by Gini impurity. The majority class in the final region gets the vote.</p>
          <p>Each cut is horizontal or vertical, but several together can follow a bend. The cost is that a deep tree can also carve out tiny regions around accidental patterns.</p>
        </>
      ),
    },
    {
      id: 'experiment',
      title: 'One split for both models',
      body: (
        <>
          <p>I used <a href="https://scikit-learn.org/stable/modules/generated/sklearn.datasets.make_moons.html">make_moons</a> to generate 800 examples with Gaussian noise of 0.22. The stratified split puts 300 points from each class in training and 100 from each in testing. Both models see exactly the same rows, in the same order.</p>
          <Python>{`from sklearn.datasets import make_moons
from sklearn.linear_model import LogisticRegression
from sklearn.model_selection import train_test_split
from sklearn.tree import DecisionTreeClassifier

X, y = make_moons(n_samples=800, noise=0.22, random_state=42)
X_train, X_test, y_train, y_test = train_test_split(
    X, y, test_size=0.25, stratify=y, random_state=42
)

line = LogisticRegression(C=1.0, max_iter=1000)
tree = DecisionTreeClassifier(
    max_depth=4, min_samples_leaf=5, random_state=42
)
for model in (line, tree):
    model.fit(X_train, y_train)
    print(model.score(X_test, y_test))  # 0.905, then 0.955`}</Python>
          <p>I limited the tree to four decisions along any path and required at least five training points per leaf. This gives it room to turn a corner while keeping the result easy to inspect. I left the two inputs in their original units so every decision can be drawn on the same plot.</p>
        </>
      ),
    },
    {
      id: 'boundary',
      title: 'Where the errors move',
      body: (
        <>
          <Boundaries />
          <p>Start with logistic regression and look at the tips where the crescents curl toward each other. A single tilted line puts several orange triangles on the blue side. Tilt it to rescue one end and you risk losing points at the other.</p>
          <p>Switch to the tree. The step at the left keeps a pocket of blue circles together, while the step at the right makes room for orange triangles higher up. Some points close to the middle still cause trouble. The two classes overlap there even to the eye.</p>
        </>
      ),
    },
    {
      id: 'scores',
      title: 'Four scores, two trade-offs',
      body: (
        <>
          <p>Class 1, shown in orange, is the positive class. I used the fitted classifiers’ default decisions and calculated all four <a href="https://scikit-learn.org/stable/modules/generated/sklearn.metrics.precision_recall_fscore_support.html">metrics</a> on the 200 held-out examples.</p>
          <table>
            <thead><tr><th>Metric</th><th>Logistic regression</th><th>Decision tree</th></tr></thead>
            <tbody>
              <tr><td>Accuracy</td><td>90.50%</td><td>95.50%</td></tr>
              <tr><td>Precision</td><td>93.55%</td><td>96.91%</td></tr>
              <tr><td>Recall</td><td>87.00%</td><td>94.00%</td></tr>
              <tr><td>F1-score</td><td>90.16%</td><td>95.43%</td></tr>
            </tbody>
          </table>
          <p><strong>Accuracy</strong> counts all correct decisions. The tree got 191 right and logistic regression got 181. To see the cost of the other decisions, imagine each positive prediction sends a notification.</p>
          <p><strong>Precision</strong> asks how many notifications were justified. Logistic regression would send 93, of which 87 were right. The tree would send 97, of which 94 were right. False alarms fell from six to three.</p>
          <p><strong>Recall</strong> asks how many of the 100 real events we caught. The tree found seven more, cutting misses from 13 to six. <strong>F1</strong> combines precision and recall using their harmonic mean. It’s helpful when both matter, but it can’t tell you the cost of missing an event.</p>
        </>
      ),
    },
    {
      id: 'conclusion',
      title: 'Would I pick the tree again?',
      body: (
        <>
          <p>The first split was flattering to both models. I repeated the experiment on 30 newly generated datasets, using seeds 0 through 29 for generation and splitting. The tree won all 30 comparisons. Its average accuracy was <strong>90.38%</strong>, compared with <strong>86.10%</strong> for logistic regression.</p>
          <p>For these crescents, I’d take the shallow tree. Its ability to change direction explains the gain, and I can still follow an individual prediction through four questions or fewer. I’d check stability before relying on any particular cut. Small changes in training data can move an entire branch.</p>
          <p>For a text classifier with thousands of sparse word counts, I’d start with regularized logistic regression. It can combine many weak signals into one score and lets me move the decision threshold to control false alarms. I’d choose that threshold on a separate validation set.</p>
          <p>My next experiment would give logistic regression squared and interaction features, then compare both models on fresh data. That would separate two questions that the original plot mixes together. How good is the learning algorithm, and how useful are the coordinates I gave it?</p>
        </>
      ),
    },
  ],
};
