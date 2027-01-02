---
title: VC 가설류의 균등수렴
title_en: Uniform Convergence for VC Classes
aliases: [VC 균등수렴 정리, VC 일반화 한계, VC uniform convergence, VC generalization bound]
kind: theorem
field: statistics
msc: ["68Q32", "60E15"]
level: undergrad
summary: "라벨이 둘인 가설류의 모든 가설에서 경험위험과 위험의 차가 높은 확률로 한꺼번에 작고, 그 한계는 성장함수의 로그를 표본의 길이로 나눈 것의 제곱근으로 정해진다. VC 차원이 유한하면 한계가 0 으로 가므로 경험위험 최소화로 배울 수 있다."
requires: [supervised-learning-problem, empirical-risk-minimization, learning-rule-and-pac-learnability, shattering-and-growth-function, vc-dimension, real-power, finite-class-rademacher-bound, rademacher-generalization-bound, sauer-shelah-lemma, limits-of-exponential-logarithm-and-powers, vc-dimension-of-half-spaces]
proof: full
sources:
  - ref: liang-statistical-learning-theory
    loc: "3.10절 Shattering coefficient, 식 (239)–(242), p. 75–76; 3.11절 VC dimension, Definition 11, Lemma 6 (Sauer's lemma), 식 (249), (250), p. 76–79"
    checked: original
    note: "식 (250)은 성장함수로 라데마허 복잡도를 누르는 (240)과 사우어 보조정리를 이어 경험 라데마허 복잡도를 VC 차원으로 누른다. 이 항목은 그것을 라데마허 복잡도의 일반화 한계와 합쳐 상수까지 적은 부등식으로 만든다. 첫 항의 상수는 손실의 값이 0 과 1 사이라는 것을 써서 정한다."
  - ref: shashua-introduction-to-machine-learning
    loc: "9.1절 A Polynomial Bound on the Sample Size m for PAC Learning, 설명 (ii), p. 94"
    checked: original
    note: "정답이 개념류에 없을 때에도 경험오차가 참 오차로 한꺼번에 가까워진다는 부등식을 성장함수의 한계가 들어간 꼴로 증명 없이 적는다. 상수는 이 항목의 것과 다르다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
자료분포 $\mu$, 위험 $\operatorname{risk}_\mu$, $P_{\mu^n}$은 [[supervised-learning-problem|학습 문제와 위험]]의 것이고, 경험위험 $\operatorname{risk}_s$와 $\operatorname{ERM}_{\mathcal{H}}(s)$는 [[empirical-risk-minimization|경험위험 최소화]]의 것이며, $\operatorname{risk}_\mu(\mathcal{H}) = \inf_{h \in \mathcal{H}} \operatorname{risk}_\mu(h)$, 균등수렴 성질, 불가지론적 PAC 학습은 [[learning-rule-and-pac-learnability|학습 규칙과 PAC 학습가능성]]의 것이다. 성장함수 $\operatorname{growth}_{\mathcal{H}}$는 [[shattering-and-growth-function|부서지는 집합과 성장함수]], VC 차원은 [[vc-dimension|VC 차원]], 수 $e$는 [[real-power|양수의 실수 거듭제곱]]의 것이다.

$X$는 공집합이 아닌 집합, 라벨의 집합은 $\{0, 1\}$, $\mathcal{H} \subseteq \{0, 1\}^X$는 공집합이 아닌 가설류이고, $\mu$는 $X \times \{0, 1\}$ 위의 자료분포, $n$은 자연수이며 $0 < \delta < 1$이다.

1. (성장함수로 쓴 한계) 확률 $1 - \delta$ 이상으로
   $$
   \begin{aligned}
   &\sup_{h \in \mathcal{H}} |\operatorname{risk}_s(h) - \operatorname{risk}_\mu(h)| \\
   &\quad \le \sqrt{\frac{2\ln\operatorname{growth}_{\mathcal{H}}(n)}{n}} \\
   &\qquad + \sqrt{\frac{\ln(2/\delta)}{2n}}
   \end{aligned}
   $$
   이다.
2. (VC 차원으로 쓴 한계) $d$가 $1 \le d \le n$인 정수이고 $\operatorname{VCdim}\mathcal{H} \le d$이면 확률 $1 - \delta$ 이상으로
   $$
   \begin{aligned}
   &\sup_{h \in \mathcal{H}} |\operatorname{risk}_s(h) - \operatorname{risk}_\mu(h)| \\
   &\quad \le \sqrt{\frac{2d\ln(en/d)}{n}} \\
   &\qquad + \sqrt{\frac{\ln(2/\delta)}{2n}}
   \end{aligned}
   $$
   이다. $\operatorname{VCdim}\mathcal{H} = 0$이면 (1)의 오른쪽의 첫 항은 $0$이다.
3. (경험위험 최소화) (1)이나 (2)의 오른쪽을 $\rho$라 하면, 확률 $1 - \delta$ 이상으로 모든 $h \in \operatorname{ERM}_{\mathcal{H}}(s)$에서 $\operatorname{risk}_\mu(h) \le \operatorname{risk}_\mu(\mathcal{H}) + 2\rho$이다.
4. (학습가능성) $\operatorname{VCdim}\mathcal{H} < \infty$이면 $\mathcal{H}$는 균등수렴 성질을 갖고, $s$에 $\operatorname{ERM}_{\mathcal{H}}(s)$를 대응시키는 학습 규칙은 $\mathcal{H}$를 불가지론적으로 PAC 학습한다.
:::

:::english
Data distributions $\mu$, the risk $\operatorname{risk}_\mu$ and $P_{\mu^n}$ are as in the definition of the supervised learning problem; the empirical risk $\operatorname{risk}_s$ and $\operatorname{ERM}_{\mathcal{H}}(s)$ are as in empirical risk minimization; $\operatorname{risk}_\mu(\mathcal{H}) = \inf_{h \in \mathcal{H}} \operatorname{risk}_\mu(h)$, the uniform convergence property and agnostic PAC learning are as in the definition of learning rules; the growth function $\operatorname{growth}_{\mathcal{H}}$, the VC dimension and the number $e$ are as defined earlier.

Let $X$ be a nonempty set, $\{0, 1\}$ the label set, $\mathcal{H} \subseteq \{0, 1\}^X$ a nonempty hypothesis class, $\mu$ a data distribution on $X \times \{0, 1\}$, $n$ a natural number and $0 < \delta < 1$.

1. (Bound by the growth function) With probability at least $1 - \delta$
   $$
   \begin{aligned}
   &\sup_{h \in \mathcal{H}} |\operatorname{risk}_s(h) - \operatorname{risk}_\mu(h)| \\
   &\quad \le \sqrt{\frac{2\ln\operatorname{growth}_{\mathcal{H}}(n)}{n}} \\
   &\qquad + \sqrt{\frac{\ln(2/\delta)}{2n}} .
   \end{aligned}
   $$
2. (Bound by the VC dimension) If $d$ is an integer with $1 \le d \le n$ and $\operatorname{VCdim}\mathcal{H} \le d$, then with probability at least $1 - \delta$
   $$
   \begin{aligned}
   &\sup_{h \in \mathcal{H}} |\operatorname{risk}_s(h) - \operatorname{risk}_\mu(h)| \\
   &\quad \le \sqrt{\frac{2d\ln(en/d)}{n}} \\
   &\qquad + \sqrt{\frac{\ln(2/\delta)}{2n}} .
   \end{aligned}
   $$
   If $\operatorname{VCdim}\mathcal{H} = 0$, the first term on the right of (1) is $0$.
3. (Empirical risk minimization) If $\rho$ is the right-hand side of (1) or of (2), then with probability at least $1 - \delta$ every $h \in \operatorname{ERM}_{\mathcal{H}}(s)$ satisfies $\operatorname{risk}_\mu(h) \le \operatorname{risk}_\mu(\mathcal{H}) + 2\rho$.
4. (Learnability) If $\operatorname{VCdim}\mathcal{H} < \infty$, then $\mathcal{H}$ has the uniform convergence property, and the learning rule assigning $\operatorname{ERM}_{\mathcal{H}}(s)$ to $s$ agnostically PAC learns $\mathcal{H}$.
:::

## 직관

옷 가게에 옷이 아무리 많아도 거울 앞에 선 사람이 구별할 수 있는 모양이 열 가지뿐이라면, 그 사람에게는 옷이 열 벌인 것과 같습니다. 표본이 거울입니다. 가설이 무한히 많아도 표본의 $n$개의 점에서 라벨을 붙이는 모양이 몇 가지뿐이라면, 표본은 그 가짓수만큼의 가설만 구별합니다.

[[uniform-bound-for-finite-classes|유한 가설류의 균등한 어림]]에서 $\ln|\mathcal{H}|$가 있던 자리에 여기서는 성장함수의 로그가 들어갑니다. VC 차원이 $d$이면 성장함수는 $n$의 $d$제곱 정도로만 커지므로 그 로그는 $d\ln n$ 정도이고, $n$으로 나누면 $0$으로 갑니다. VC 차원이 무한하면 성장함수가 $2^n$이라 로그를 $n$으로 나누어도 $\ln 2$가 남습니다.

바꾸어 넣는 일이 곧바로 되지는 않습니다. 가짓수는 표본을 본 뒤에야 정해지고, 회프딩 부등식은 표본을 보기 전에 정한 가설에만 쓸 수 있기 때문입니다. 그 틈을 메우는 것이 대칭화와 라데마허 복잡도입니다. 표본을 정해 놓고 부호만 마음대로 붙이면, 정해진 유한 개의 벡터만 남습니다.

## 증명

:::idea
0–1 손실의 함수류에 라데마허 복잡도의 일반화 한계를 쓰고, 복잡도를 성장함수로, 성장함수를 사우어–셸라흐 보조정리로 누른다.
:::

:::hint
표본마다의 복잡도가 모두 어떤 수 이하이면 그 평균도 그 수 이하이다.
:::

:::hint
(4)에서는 $\mu$와 무관한 $N$을 찾아야 한다. (2)의 오른쪽에 $\mu$가 들어 있는가?
:::

:::proof
$h \in \mathcal{H}$에 대하여 $\ell_h(x, y)$를 $h(x) \ne y$이면 $1$, $h(x) = y$이면 $0$으로 정하고 $F = \{\ell_h : h \in \mathcal{H}\}$라 하자. $\mathbb{E}_\mu(\ell_h) = \operatorname{risk}_\mu(h)$이고 표본평균은 $\operatorname{risk}_s(h)$이다.

**(1)** [[finite-class-rademacher-bound|유한집합의 라데마허 복잡도]]의 (3)에 의해 모든 $s$에서 $\mathfrak{R}_s(F) \le \tfrac12\sqrt{2\ln\operatorname{growth}_{\mathcal{H}}(n)/n}$이므로 그 평균 $\mathfrak{R}_{\mu, n}(F)$도 그렇다. [[rademacher-generalization-bound|라데마허 복잡도와 일반화 한계]]의 (4)를 $a = 0$, $b = 1$로 쓴다.

**(2)** [[sauer-shelah-lemma|사우어–셸라흐 보조정리]]의 (2)에 의해 $\operatorname{growth}_{\mathcal{H}}(n) \le (en/d)^d$이고, 로그를 취하면 $\ln\operatorname{growth}_{\mathcal{H}}(n) \le d\ln(en/d)$이다. VC 차원이 $0$이면 같은 항목에 의해 $\operatorname{growth}_{\mathcal{H}}(n) = 1$이다.

**(3)** (1)이나 (2)의 부등식이 성립하는 $s$에서 [[empirical-risk-minimization|경험위험 최소화]]의 (4)의 (i)을 쓴다.

**(4)** $d = \max\{\operatorname{VCdim}\mathcal{H}, 1\}$이라 하고 $0 < \varepsilon < 1$, $0 < \delta < 1$을 정하자. $n$이 커질 때 (2)의 오른쪽은 $0$으로 수렴한다. 첫 항의 제곱은 $t = en/d$로 쓰면 $2e(\ln t)/t$이고, [[limits-of-exponential-logarithm-and-powers|지수·로그·거듭제곱의 무한대에서의 극한]]의 (5)에 의해 $0$으로 수렴하므로 첫 항도 $0$으로 수렴한다. 둘째 항도 그렇다. 따라서 $N \ge d$인 자연수 $N$이 있어 $n \ge N$이면 오른쪽이 $\varepsilon$ 이하이다. $N$은 $d$, $\varepsilon$, $\delta$로만 정해지고 $\mu$와 무관하므로 $\mathcal{H}$는 균등수렴 성질을 갖는다. 나머지는 [[learning-rule-and-pac-learnability|학습 규칙과 PAC 학습가능성]]의 (4)이다.
:::

## 예시와 반례

:::example[평면의 반평면]
$X = \mathbb{R}^2$이고 $\mathcal{H}$가 일차식 $w_1x_1 + w_2x_2 + b$가 $0$ 이상인 곳에서 $1$, 나머지에서 $0$인 가설 전체이면 [[vc-dimension-of-half-spaces|반공간의 VC 차원]]의 (1)에 의해 VC 차원은 $3$입니다. $n = 10000$, $\delta = 0.05$이면 (2)의 첫 항은 약 $0.0739$이고 둘째 항은 약 $0.0136$이므로 오른쪽은 $0.088$보다 작습니다. 확률 $0.95$ 이상으로 모든 반평면의 경험위험이 위험에서 $0.088$ 안에 있습니다. 가설은 무한히 많고, 자료분포가 평면의 어느 가산집합 위에 어떻게 놓여 있든 같은 수가 통합니다.
:::

:::example[표본이 짧으면 내용이 없다]
같은 가설류에서 $n = 100$이면 (2)의 오른쪽은 약 $0.656$입니다. 경험위험과 위험은 모두 $0$과 $1$ 사이의 수이므로 이 한계는 거의 쓸모가 없습니다. $n = 1000$이면 약 $0.245$입니다. 이런 한계는 표본이 $d$보다 훨씬 길 때에만 뜻이 있습니다.
:::

:::counterexample[VC 차원이 무한한 가설류]
$X$가 무한집합이고 $\mathcal{H}$가 값이 $1$인 점이 유한 개인 가설 전체이면 모든 $n$에서 $\operatorname{growth}_{\mathcal{H}}(n) = 2^n$입니다. (1)은 성립하지만 첫 항이 $\sqrt{2\ln 2}$로 $1$보다 커서 아무것도 말해 주지 않습니다. 이것은 증명의 방법이 모자라서가 아닙니다. 경험위험 최소화의 (5)에 의해 이 가설류에서는 경험위험과 위험의 차가 $1$에 가까운 가설이 표본마다 있을 수 있습니다.
:::

## 확인 질문

:::check[가설이 하나뿐이면 (1)은 무엇이 되는가?]
성장함수가 $1$이므로 첫 항이 $0$이고, 확률 $1 - \delta$ 이상으로 $|\operatorname{risk}_s(h) - \operatorname{risk}_\mu(h)| \le \sqrt{\ln(2/\delta)/(2n)}$입니다. 회프딩 부등식과 같은 한계입니다.
:::

:::check[라벨을 $\{1, -1\}$로 쓰는 가설류에도 이 정리를 쓸 수 있는가?]
쓸 수 있습니다. 라벨 $1$, $-1$을 $1$, $0$으로 바꾸면 위험과 경험위험과 표본의 확률이 그대로이고, 그 가설류의 성장함수와 VC 차원은 바꾼 가설류의 것으로 정해 두었습니다.
:::
