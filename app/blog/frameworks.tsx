import { Python } from './code';

export const frameworks = {
  intro: (
    <p>I’d learn PyTorch first in 2027. The strongest argument for TensorFlow came from a single change to my training loop. It cut the runtime by a factor of fourteen without changing a single predicted digit.</p>
  ),
  sections: [
    {
      id: 'learning',
      title: 'What you learn first',
      body: (
        <>
          <p>For a first project, I’d pick something small enough to debug by hand. Take an 8 × 8 image of a handwritten digit. A network reads 64 pixel values and returns ten scores. If it mistakes an eight for a three, where would you put a breakpoint?</p>
          <p>In <a href="https://docs.pytorch.org/tutorials/beginner/basics/optimization_tutorial.html">PyTorch’s standard training loop</a>, I can stop after the forward pass, inspect the scores, calculate a loss and look at the gradients before the optimizer changes the weights. Each operation runs as I call it. That makes the connection between an equation and a line of Python easy to see.</p>
          <p>With TensorFlow I’d usually introduce <a href="https://keras.io/getting_started/intro_to_keras_for_engineers/">Keras</a> first. Put the layers in a sequence, choose a loss and optimizer with <code>compile()</code>, and call <code>fit()</code>. A beginner can get a working validation curve quickly. The point where I’d slow down is the first custom training step.</p>
          <p>TensorFlow also runs eagerly and lets me write that step with <code>GradientTape</code>. Keras itself supports multiple backends, including PyTorch. Here I’m comparing native PyTorch with Keras running on TensorFlow, a distinction that matters when interpreting the timings.</p>
        </>
      ),
    },
    {
      id: 'network',
      title: 'The same 2,410 parameters',
      body: (
        <>
          <p>I used the <a href="https://scikit-learn.org/stable/modules/generated/sklearn.datasets.load_digits.html">digits dataset</a> bundled with scikit-learn. I scaled each pixel by 1/16, flattened each image and reserved 360 of the 1,797 examples for testing. Both networks get one hidden layer with 32 ReLU units, followed by ten raw class scores called logits.</p>
          <Python label="Python · PyTorch">{`import torch
from torch import nn

model = nn.Sequential(
    nn.Linear(64, 32),
    nn.ReLU(),
    nn.Linear(32, 10),
)
optimizer = torch.optim.SGD(model.parameters(), lr=0.1)
loss_fn = nn.CrossEntropyLoss()

def step(x, y):
    optimizer.zero_grad()
    loss = loss_fn(model(x), y)
    loss.backward()
    optimizer.step()`}</Python>
          <Python label="Python · TensorFlow">{`import tensorflow as tf

model = tf.keras.Sequential([
    tf.keras.Input(shape=(64,)),
    tf.keras.layers.Dense(32, activation="relu"),
    tf.keras.layers.Dense(10),
])
optimizer = tf.keras.optimizers.SGD(learning_rate=0.1)
loss_fn = tf.keras.losses.SparseCategoricalCrossentropy(
    from_logits=True
)

def step(x, y):
    with tf.GradientTape() as tape:
        loss = loss_fn(y, model(x, training=True))
    params = model.trainable_variables
    gradients = tape.gradient(loss, params)
    optimizer.apply_gradients(zip(gradients, params))`}</Python>
          <p>The two snippets show the network and one update. Notice that the loss functions take their arguments in opposite orders. In both cases the labels are integer class IDs. Both losses handle the conversion from logits internally, so I left softmax out of the final layer.</p>
          <p>For the timed runs I went a step further. A shared seed alone doesn’t guarantee the same initial weights across libraries. The benchmark copies the same NumPy arrays into both models, transposing the weight matrices for PyTorch. It checks that the initial scores match, then feeds each model the same shuffled batches.</p>
        </>
      ),
    },
    {
      id: 'timings',
      title: 'What the stopwatch measured',
      body: (
        <>
          <p>I ran 20 epochs of plain SGD with a learning rate of 0.1 and batches of up to 64 images. That’s 460 updates per run. I used an Apple M3 CPU, float32 tensors and one thread each for intra-op and inter-op work. I rotated the run order and took the median of six runs per configuration.</p>
          <table>
            <thead><tr><th>Training mode</th><th>20 epochs</th><th>Test accuracy</th></tr></thead>
            <tbody>
              <tr><td>PyTorch eager</td><td>36.9 ms</td><td>93.06%</td></tr>
              <tr><td>TensorFlow eager</td><td>830.2 ms</td><td>93.06%</td></tr>
              <tr><td>TensorFlow with <code>tf.function</code></td><td>57.8 ms</td><td>93.06%</td></tr>
            </tbody>
          </table>
          <p>The networks agreed on all 360 labels, including the same 25 mistakes. The surprise was the nearly 800 ms gap between the eager loops. With such small matrices, the work involved in calling individual operations can dominate the arithmetic.</p>
          <p>To test that explanation, I used <a href="https://www.tensorflow.org/guide/function">tf.function</a> to trace the TensorFlow step into a reusable graph. I allowed a variable batch length so the short last batch could use the same graph. The median fell from 830.2 to 57.8 ms. The change in execution mode made a much bigger difference than I expected.</p>
          <p>I measured warm training loops with tensors already prepared. Imports, graph tracing, model construction and evaluation were outside the timer. The versions were PyTorch 2.8.0, TensorFlow 2.22.0 and Keras 3.16.0. I didn’t test <a href="https://docs.pytorch.org/tutorials/intermediate/torch_compile_tutorial.html">torch.compile</a>, GPU workloads or end-to-end startup. I’d rerun this test on the actual deployment hardware before choosing a system for speed.</p>
        </>
      ),
    },
    {
      id: 'ecosystem',
      title: 'Research and hiring signals',
      body: (
        <>
          <p>For research, my first question is whether I can run the code that comes with the work I want to study. For example, <a href="https://huggingface.co/blog/transformers-v5">Hugging Face’s Transformers v5 announcement</a> describes its move to PyTorch as the sole model backend. If my project involves changing a transformer’s attention layer, following that implementation saves me a port before I’ve even begun the experiment.</p>
          <p>For hiring, the job title changes the answer. O*NET reports that each framework appeared in 9% of US <a href="https://www.onetonline.org/link/demand/15-2051.00">data scientist postings</a> from July 2025 through June 2026. For <a href="https://www.onetonline.org/link/demand/15-1221.00">computer and information research scientists</a>, PyTorch appeared in 27% and TensorFlow in 22%. A posting can mention both. These Lightcast figures describe one market over one year, so I’d check the roles I actually want before making a decision for 2027.</p>
          <p>For an existing service, I’d look at the deployment path first. A team using <a href="https://www.tensorflow.org/tfx/guide/serving">TensorFlow Serving</a> already has a way to load models and serve predictions. Being able to export a compatible model and verify its outputs may be more valuable on day one than learning a new framework.</p>
        </>
      ),
    },
    {
      id: 'choice',
      title: 'My choice for 2027',
      body: (
        <>
          <p>I’d start with PyTorch, write the update loop from scratch and deliberately break it. Forget to clear the gradients once. Change the learning rate by a factor of ten. Plot which digits get confused. Those mistakes are easier to understand when I can pause between individual operations.</p>
          <p>I’d choose TensorFlow first if I were joining a team that already serves TensorFlow models, or if my first goal were to build a standard classifier quickly with Keras. Either way, my second project would be to port the trained weights and compare the predictions before doing any more training.</p>
          <p>That’s the test I’d bring to a framework discussion. If the outputs match but your new implementation takes fourteen times longer, what exactly are you timing?</p>
        </>
      ),
    },
  ],
};
