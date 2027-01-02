---
title: 밴딧의 후회의 하한
title_en: Lower Bound for Bandit Regret
aliases: [밴딧 하한, 밴딧의 최소최대 하한, minimax lower bound for bandits]
kind: theorem
field: statistics
msc: ["68T05", "62L05", "62C20", "94A17"]
level: undergrad
summary: 어떤 정책도 팔의 개수와 시간 지평의 곱의 제곱근에 비례하는 후회를 피할 수 없음을 증명한다. 한 팔만 조금 좋은 밴딧들을 모든 팔이 같은 밴딧과 견주고, 본 보상의 분포가 얼마나 다른지를 상대 엔트로피로 잰다.
requires: [stochastic-bandit-and-regret, ucb-regret-bound, relative-entropy, pinsker-inequality, entropy-of-a-finite-distribution, sum-over-a-finite-set, cauchy-schwarz-inequality, natural-logarithm, laws-of-logarithm, laws-of-exponential-function, expectation-from-distribution, finite-sum-of-reals, finite-product-of-reals]
proof: full
sources:
  - ref: slivkins-multi-armed-bandits
    loc: "2장 Lower Bounds, Theorem 2.1 과 식 (2.1) (pp.17–18), 2.3절 (pp.20–21), Corollary 2.9 와 무작위 정책으로 넘어가는 말, Theorem 2.10 (p.21), 2.4절 (pp.21–23), 2.6절 (p.24)"
    checked: original
    note: "한 팔만 조금 좋은 밴딧들의 모임과 상대 엔트로피를 쓰는 생각이 출처와 같다. 출처는 가장 좋은 팔을 알아맞히는 문제로 옮긴 뒤 상수를 밝히지 않고 하한을 얻는다. 여기서는 당긴 횟수의 기댓값을 바로 비교하여 상수를 얻는다. 모든 팔이 같은 밴딧을 기준으로 삼는 것은 2.4 절과 같다. 출처의 좋은 팔의 기댓값은 1/2 + ε/2 이고 여기서는 1/2 + ε 이다. 반례 '모든 밴딧에서 성립하는 하한'은 늘 팔 1 을 당기는 출처 p.24 의 알고리즘과 같은 대상이다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
밴딧, 정책, 당긴 횟수 $N_a$와 후회 $\operatorname{Reg}$는 [[stochastic-bandit-and-regret|확률적 밴딧과 후회]]의 것이고, $\operatorname{PM}$과 상대 엔트로피 $\operatorname{D}(p \,\|\, q)$는 [[relative-entropy|상대 엔트로피와 깁스 부등식]]의 것이다. $K$와 $T$는 $2 \le K \le T$인 자연수이고 $\pi$는 팔이 $K$개, 시간 지평이 $T$인 정책이다.

$0 < \varepsilon < \frac{1}{2}$이라 하자. 모든 팔의 보상이 확률 $\frac{1}{2}$씩 $0$과 $1$인 밴딧을 $\nu^{(0)}$이라 한다. $j \in \{1, \dots, K\}$에 대하여, 팔 $j$의 보상이 확률 $\frac{1}{2} + \varepsilon$으로 $1$, 확률 $\frac{1}{2} - \varepsilon$으로 $0$이고 나머지 팔의 보상은 $\nu^{(0)}$과 같은 밴딧을 $\nu^{(j)}$라 한다. $i \in \{0, 1, \dots, K\}$에 대하여 $\pi$를 $\nu^{(i)}$에서 쓸 때의 기댓값을 $\mathbb{E}_i$, 본 보상 $(Y_1, \dots, Y_T)$의 분포를 $p_i \in \operatorname{PM}(\{0, 1\}^T)$로 쓴다.

1. (분포의 차이는 당긴 횟수에 비례한다) $1 \le j \le K$인 모든 $j$에서
   $$
   \begin{aligned}
   &\operatorname{D}(p_0 \,\|\, p_j) \\
   &\quad = -\frac{1}{2} \ln(1 - 4\varepsilon^2)\, \mathbb{E}_0(N_j)
   \end{aligned}
   $$
   이다.
2. (후회의 하한) $\varepsilon = \frac{1}{4} \sqrt{\frac{3K}{4T}}$이면
   $$
   \begin{aligned}
   &\frac{1}{K} \sum_{j=1}^{K} \operatorname{Reg}(\pi, \nu^{(j)}) \\
   &\quad \ge \frac{\sqrt{3}}{32} \sqrt{KT} \ge \frac{1}{20} \sqrt{KT}
   \end{aligned}
   $$
   이다. 따라서 $\operatorname{Reg}(\pi, \nu^{(j)}) \ge \frac{1}{20} \sqrt{KT}$인 $j$가 있다.
3. (정책을 제비로 뽑을 때) $\pi^{(1)}, \dots, \pi^{(r)}$가 정책이고 $w_1, \dots, w_r$가 합이 $1$인 $0$ 이상의 실수이면, 모든 팔의 보상이 $0$이나 $1$인 밴딧 $\nu$가 있어
   $$
   \sum_{i=1}^{r} w_i \operatorname{Reg}(\pi^{(i)}, \nu) \ge \frac{1}{20} \sqrt{KT}
   $$
   이다.
:::

:::english
Bandits, policies, the numbers of pulls $N_a$ and the regret $\operatorname{Reg}$ are as in the entry on stochastic bandits and regret, and $\operatorname{PM}$ and the relative entropy $\operatorname{D}(p \,\|\, q)$ are as in the entry on relative entropy and Gibbs' inequality. $K$ and $T$ are natural numbers with $2 \le K \le T$, and $\pi$ is a policy with $K$ arms and horizon $T$.

Let $0 < \varepsilon < \frac{1}{2}$. Let $\nu^{(0)}$ be the bandit in which the reward of every arm is $0$ or $1$ with probability $\frac{1}{2}$ each. For $j \in \{1, \dots, K\}$ let $\nu^{(j)}$ be the bandit in which the reward of arm $j$ is $1$ with probability $\frac{1}{2} + \varepsilon$ and $0$ with probability $\frac{1}{2} - \varepsilon$, and the rewards of the other arms are as in $\nu^{(0)}$. For $i \in \{0, 1, \dots, K\}$ write $\mathbb{E}_i$ for the expectation when $\pi$ is used in $\nu^{(i)}$, and $p_i \in \operatorname{PM}(\{0, 1\}^T)$ for the distribution of the rewards seen $(Y_1, \dots, Y_T)$.

1. (The distributions differ in proportion to the number of pulls) For all $j$ with $1 \le j \le K$
   $$
   \begin{aligned}
   &\operatorname{D}(p_0 \,\|\, p_j) \\
   &\quad = -\frac{1}{2} \ln(1 - 4\varepsilon^2)\, \mathbb{E}_0(N_j).
   \end{aligned}
   $$
2. (Lower bound for the regret) If $\varepsilon = \frac{1}{4} \sqrt{\frac{3K}{4T}}$, then
   $$
   \begin{aligned}
   &\frac{1}{K} \sum_{j=1}^{K} \operatorname{Reg}(\pi, \nu^{(j)}) \\
   &\quad \ge \frac{\sqrt{3}}{32} \sqrt{KT} \ge \frac{1}{20} \sqrt{KT}.
   \end{aligned}
   $$
   Hence there is $j$ with $\operatorname{Reg}(\pi, \nu^{(j)}) \ge \frac{1}{20} \sqrt{KT}$.
3. (Drawing the policy by lot) If $\pi^{(1)}, \dots, \pi^{(r)}$ are policies and $w_1, \dots, w_r$ are nonnegative real numbers with sum $1$, then there is a bandit $\nu$ in which all rewards are $0$ or $1$ with
   $$
   \sum_{i=1}^{r} w_i \operatorname{Reg}(\pi^{(i)}, \nu) \ge \frac{1}{20} \sqrt{KT}.
   $$
:::

## 직관

한 팔만 다른 팔보다 $\varepsilon$만큼 좋다고 합시다. 그 팔을 찾으려면 팔마다 꽤 여러 번 당겨 보아야 합니다. 앞면이 나올 확률이 $\frac{1}{2}$인 동전과 $\frac{1}{2} + \varepsilon$인 동전을 가려내는 데에는 던지는 횟수가 $1/\varepsilon^2$쯤 필요하기 때문입니다. $T$번을 팔 $K$개에 나누면 한 팔에 $T/K$번쯤 돌아갑니다. $\varepsilon$을 $\sqrt{K/T}$쯤으로 잡으면 이 횟수로는 어느 팔이 좋은지 가려낼 수 없고, 틀린 팔을 당길 때마다 $\varepsilon$을 잃으므로 모두 $\varepsilon T$, 곧 $\sqrt{KT}$쯤을 잃습니다.

증명은 어떤 정책이든 모든 팔이 똑같은 밴딧 $\nu^{(0)}$에서 어떻게 움직이는지를 먼저 봅니다. 거기서 팔 $j$를 적게 당겼다면 팔 $j$가 조금 좋아졌다는 것을 알아차릴 기회도 적었던 것이고, 그래서 $\nu^{(j)}$에서도 비슷하게 움직입니다.

[[ucb-regret-bound|상한 신뢰한계 정책]]의 후회는 $\sqrt{KT \ln T}$의 상수배를 넘지 않으므로, 로그의 제곱근을 빼면 더 나아질 수 없는 크기입니다.

## 증명

:::idea
본 보상의 분포를 곱으로 쓰면 $\ln(p_0/p_j)$는 팔 $j$를 당긴 시각들의 합이 된다. 핀스커 부등식으로 $\mathbb{E}_j(N_j)$와 $\mathbb{E}_0(N_j)$의 차이를 묶고 $j$에 걸쳐 평균하면, $\mathbb{E}_0(N_j)$의 합이 $T$뿐이라는 사실이 결론을 준다.
:::

:::hint
$p_0(y) = 2^{-T}$이고, 시각 $t$에 당기는 팔은 $y_1, \dots, y_{t-1}$로 정해진다. $y_t$가 $0$인 것과 $1$인 것을 짝지으라.
:::

:::hint
$0 \le f \le T$이면 $\bigl|\sum_y f(y)(p(y) - q(y))\bigr| \le \frac{T}{2} \sum_y |p(y) - q(y)|$이다.
:::

:::proof
$y \in \{0, 1\}^T$에 대하여 $a_t(y) = \pi_t(y_1, \dots, y_{t-1})$라 하고, $a_t(y) = a$인 $t$의 개수를 $n_a(y)$라 하자. 확률적 밴딧과 후회의 (3)에 의해 $p_i(y) = \prod_{t=1}^{T} \nu^{(i)}_{a_t(y)}(y_t)$이고 $\mathbb{E}_i(N_a) = \sum_{y} p_i(y)\, n_a(y)$이다. 특히 $p_0(y) = 2^{-T}$이다.

**(1).** $\varepsilon < \frac{1}{2}$이므로 $p_j$의 값은 모두 양수이고 $p_0$은 $p_j$로 지배된다. $a_t(y) \ne j$이면 시각 $t$의 두 인수가 같으므로
$$
\ln \frac{p_0(y)}{p_j(y)} = \sum_{t : a_t(y) = j} g(y_t)
$$
이다. 여기서 $g(1) = -\ln(1 + 2\varepsilon)$, $g(0) = -\ln(1 - 2\varepsilon)$이다. $2^{-T}$을 곱해 $y$에 걸쳐 더하고 합의 차례를 바꾸면
$$
\begin{aligned}
&\operatorname{D}(p_0 \,\|\, p_j) \\
&\quad = \sum_{t=1}^{T} 2^{-T} \sum_{y : a_t(y) = j} g(y_t)
\end{aligned}
$$
이다. $t$를 정하면 $a_t(y) = j$인지는 $y_1, \dots, y_{t-1}$로 정해지므로, 그런 $y$ 가운데 $y_t = 0$인 것과 $y_t = 1$인 것은 개수가 같다. 따라서 안쪽의 합은 그런 $y$의 개수와 $\frac{1}{2}(g(0) + g(1)) = -\frac{1}{2} \ln(1 - 4\varepsilon^2)$의 곱이다. 그런 $y$의 개수에 $2^{-T}$을 곱한 수를 $t$에 걸쳐 더하면 $\sum_{y} 2^{-T} n_j(y) = \mathbb{E}_0(N_j)$이다.

**(2).** $\varepsilon = \frac{1}{4} \sqrt{\frac{3K}{4T}}$이라 하자. $K \le T$이므로 $0 < \varepsilon < \frac{1}{4}$이다. 먼저 로그를 어림한다. [[laws-of-exponential-function|지수함수의 덧셈 법칙]]의 (4)에 의해 모든 $z > 0$에서 $z = 1 + (z - 1) \le \exp(z - 1)$이므로 $\ln z \le z - 1$이다. $0 < x \le \frac{1}{4}$일 때 $z = (1 - x)^{-1}$으로 두면 $-\ln(1 - x) \le \frac{x}{1 - x} \le \frac{4}{3} x$이다. $x = 4\varepsilon^2$으로 두면 (1)에서
$$
\operatorname{D}(p_0 \,\|\, p_j) \le \frac{8}{3} \varepsilon^2\, \mathbb{E}_0(N_j)
$$
이다.

$p_0$과 $p_j$의 값의 합이 모두 $1$이므로 $\sum_y \frac{T}{2}(p_j(y) - p_0(y)) = 0$이고, $|n_j(y) - \frac{T}{2}| \le \frac{T}{2}$이므로
$$
\begin{aligned}
&\mathbb{E}_j(N_j) - \mathbb{E}_0(N_j) \\
&\quad = \sum_y \Bigl(n_j(y) - \frac{T}{2}\Bigr) \\
&\qquad\qquad \cdot (p_j(y) - p_0(y)) \\
&\quad \le \frac{T}{2} \sum_y |p_0(y) - p_j(y)|
\end{aligned}
$$
이다. [[pinsker-inequality|핀스커 부등식]]의 (3)에 의해 오른쪽은 $T \sqrt{\frac{1}{2} \operatorname{D}(p_0 \,\|\, p_j)}$ 이하이고, 따라서
$$
\begin{aligned}
&\mathbb{E}_j(N_j) \\
&\quad \le \mathbb{E}_0(N_j) + T \varepsilon \sqrt{\frac{4}{3} \mathbb{E}_0(N_j)}
\end{aligned}
$$
이다.

$\sum_{j=1}^{K} \mathbb{E}_0(N_j) = T$이고, [[cauchy-schwarz-inequality|코시–슈바르츠 부등식]]의 (4)에 의해 $\sum_{j=1}^{K} \sqrt{\mathbb{E}_0(N_j)} \le \sqrt{KT}$이다. $K$로 나눈 평균은
$$
\begin{aligned}
&\frac{1}{K} \sum_{j=1}^{K} \mathbb{E}_j(N_j) \\
&\quad \le \frac{T}{K} + T \varepsilon \sqrt{\frac{4T}{3K}} \\
&\quad = \frac{T}{K} + \frac{T}{4} \le \frac{3T}{4}
\end{aligned}
$$
이다. 마지막에 $K \ge 2$를 썼다.

$\nu^{(j)}$에서 가장 좋은 팔은 $j$이고 나머지 팔의 차이는 모두 $\varepsilon$이므로 $\operatorname{Reg}(\pi, \nu^{(j)}) = \varepsilon (T - \mathbb{E}_j(N_j))$이다. 평균하면
$$
\begin{aligned}
&\frac{1}{K} \sum_{j=1}^{K} \operatorname{Reg}(\pi, \nu^{(j)}) \ge \frac{\varepsilon T}{4} \\
&\quad = \frac{T}{16} \sqrt{\frac{3K}{4T}} = \frac{\sqrt{3}}{32} \sqrt{KT}
\end{aligned}
$$
이다. $\sqrt{3} \ge 1.7 > 1.6$이므로 $\frac{\sqrt{3}}{32} \ge \frac{1}{20}$이다. 평균이 이 값 이상이므로 그 이상인 $j$가 있다.

**(3).** (2)의 $\varepsilon$과 $\nu^{(j)}$는 정책과 관계없이 정해진다. (2)의 첫 부등식을 $\pi^{(i)}$마다 쓰고 $w_i$를 곱해 더하면, $\sum_{i=1}^{r} w_i \operatorname{Reg}(\pi^{(i)}, \nu^{(j)})$의 $j$에 걸친 평균이 $\frac{1}{20} \sqrt{KT}$ 이상이다. 그러므로 어떤 $j$에서 그 값 이상이다.
:::

## 예시와 반례

:::example[팔이 둘이고 백 번 당길 때]
$K = 2$, $T = 100$이면 $\varepsilon = \frac{1}{4} \sqrt{\frac{6}{400}}$이고 약 $0.031$입니다. 하한 $\frac{\sqrt{3}}{32} \sqrt{200}$은 약 $0.77$입니다. 어떤 정책을 쓰든 $\nu^{(1)}$과 $\nu^{(2)}$ 가운데 적어도 하나에서는 백 번에 걸쳐 기댓값으로 $0.76$보다 많이 잃습니다. 기댓값이 $0.5$인 팔과 $0.531$인 팔은 백 번으로는 잘 가려지지 않습니다.
:::

:::counterexample[모든 밴딧에서 성립하는 하한]
(2)는 정책마다 나쁜 밴딧이 있다는 말이지, 모든 밴딧에서 후회가 크다는 말이 아닙니다. 늘 팔 $1$만 당기는 정책은 $\nu^{(1)}$에서 후회가 $0$입니다. 대신 $j \ne 1$이면 $\nu^{(j)}$에서 후회가 $\varepsilon T$입니다.
:::

:::counterexample[팔이 시간 지평보다 많을 때]
$K \le T$를 빼면 (2)의 결론이 틀릴 수 있습니다. $T = 1$이면 어떤 밴딧에서도 후회는 $1$ 이하입니다. $K = 401$이면 $\frac{1}{20} \sqrt{KT}$는 $1$보다 큽니다.
:::

## 확인 질문

:::check[증명에서 모든 팔이 같은 밴딧 $\nu^{(0)}$의 후회는 얼마인가? 그런데도 이 밴딧을 쓰는 까닭은 무엇인가?]
모든 $\Delta_a$가 $0$이므로 후회는 $0$입니다. 이 밴딧은 나쁜 예로 쓰는 것이 아니라 비교의 기준으로 씁니다. 여기서 팔 $j$를 당긴 횟수의 기댓값을 모두 더하면 $T$이므로, 평균하면 팔마다 $T/K$번뿐입니다. 적게 당긴 팔에서는 $\nu^{(0)}$과 $\nu^{(j)}$가 거의 구별되지 않습니다.
:::

:::check[$K = 1$이면 (2)의 증명은 어디에서 막히는가?]
$\frac{T}{K} + \frac{T}{4} \le \frac{3T}{4}$에서 막힙니다. $K = 1$이면 왼쪽이 $\frac{5T}{4}$입니다. 실제로 팔이 하나이면 후회는 언제나 $0$이므로 결론도 거짓입니다.
:::
