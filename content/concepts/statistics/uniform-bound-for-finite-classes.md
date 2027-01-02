---
title: 유한 가설류의 균등한 어림
title_en: Uniform Deviation Bound for Finite Classes
aliases: [유한 가설류의 균등수렴, 유한 가설류의 불가지론적 학습, finite class uniform convergence, union bound for hypothesis classes]
kind: theorem
field: statistics
msc: ["68Q32", "60E15"]
level: undergrad
summary: "가설이 유한 개이면 모든 가설의 경험위험이 높은 확률로 한꺼번에 위험에 가깝다. 따라서 실현가능하다는 가정 없이도 경험위험을 가장 작게 하는 가설의 위험은 가설류의 가장 작은 위험에 가깝고, 충분한 표본의 길이는 오차의 제곱에 반비례한다."
requires: [supervised-learning-problem, empirical-risk-minimization, learning-rule-and-pac-learnability, exponential-function, natural-logarithm, properties-of-probability, archimedean-property]
proof: full
sources:
  - ref: liang-statistical-learning-theory
    loc: "3.6절 Finite hypothesis classes, Theorem 7, 식 (183)–(186), p. 62–63"
    checked: original
    note: "(1)은 식 (186)에서 ε/2 자리에 ε 을 둔 것이고, (2)의 둘째 부등식에서 더하는 2ρ 는 식 (183)의 오른쪽과 같은 수이다. p. 63 에서 실현가능한 경우의 1/n 과 견준다(예시 '실현가능한 경우와 견주기')."
  - ref: hazan-online-convex-optimization
    loc: "9.1.4절 Defining generalization and learnability, Theorem 9.4 (PAC learnability of finite hypothesis classes), p. 153"
    checked: original
    note: "유한한 가설류가 불가지론적으로 학습가능하다는 진술이다. 출처는 아즈마 부등식으로 보이고 상수가 다르며, 이 항목은 회프딩 부등식을 쓴다."
  - ref: ma-machine-learning-theory-notes
    loc: "4.2절 Finite hypothesis class, Theorem 4.1, 식 (4.9)–(4.20), p. 25–26"
    checked: original
    note: "식 (4.14)–(4.16)이 (1)이고, 식 (4.9)와 (4.10)의 오른쪽은 각각 (2)의 ρ 와 2ρ 이다. 출처는 값이 0 과 1 사이인 손실에서 진술하고, 이 항목은 0–1 손실에서 진술한다."
  - ref: shashua-introduction-to-machine-learning
    loc: "7.3.2절 The Unrealizable Case, Claim 11, Theorem 6, p. 77–79"
    checked: original
    note: "Claim 11 이 (1)이고, Theorem 6 의 표본의 길이 (2/ε²) ln(2|C|/δ) 는 (3)의 것과 같은 수이다. 실현가능한 경우의 1/ε 이 여기서는 1/ε² 이 된다는 설명이 p. 79 에 있다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
자료분포 $\mu$, 위험 $\operatorname{risk}_\mu$, 가설류, $P_{\mu^n}$은 [[supervised-learning-problem|학습 문제와 위험]]의 것이고, 경험위험 $\operatorname{risk}_s$와 $\operatorname{ERM}_{\mathcal{H}}(s)$는 [[empirical-risk-minimization|경험위험 최소화]]의 것이며, $\operatorname{risk}_\mu(\mathcal{H}) = \inf_{h \in \mathcal{H}} \operatorname{risk}_\mu(h)$, 불가지론적 PAC 학습과 균등수렴 성질은 [[learning-rule-and-pac-learnability|학습 규칙과 PAC 학습가능성]]의 것이다. 지수함수 $\exp$, 자연로그 $\ln$은 [[exponential-function|지수함수]]와 [[natural-logarithm|자연로그]]의 것이다. $n$은 자연수, $\mathcal{H} \subseteq Y^X$는 원소가 $|\mathcal{H}|$개인 공집합이 아닌 유한한 가설류, $\mu$는 $X \times Y$ 위의 자료분포이다. 유한집합이므로 아래의 최댓값은 있고, $\operatorname{risk}_\mu(\mathcal{H})$는 최솟값이다.

1. (모든 가설에서 한꺼번에) $\varepsilon \ge 0$이면
   $$
   \begin{aligned}
   &P_{\mu^n}\Bigl(\max_{h \in \mathcal{H}} |\operatorname{risk}_s(h) - \operatorname{risk}_\mu(h)| \ge \varepsilon\Bigr) \\
   &\quad \le 2|\mathcal{H}|\exp(-2n\varepsilon^2)
   \end{aligned}
   $$
   이다.
2. (오차의 한계) $0 < \delta < 1$이고
   $$
   \rho = \sqrt{\frac{\ln(2|\mathcal{H}|/\delta)}{2n}}
   $$
   라 하자. 확률 $1 - \delta$ 이상으로, 모든 $h \in \mathcal{H}$에서 $|\operatorname{risk}_s(h) - \operatorname{risk}_\mu(h)| < \rho$이고 모든 $h \in \operatorname{ERM}_{\mathcal{H}}(s)$에서 $\operatorname{risk}_\mu(h) \le \operatorname{risk}_\mu(\mathcal{H}) + 2\rho$이다.
3. (표본의 길이) $\varepsilon > 0$, $0 < \delta < 1$이고
   $$
   n \ge \frac{2\ln(2|\mathcal{H}|/\delta)}{\varepsilon^2}
   $$
   이면
   $$
   \begin{aligned}
   &P_{\mu^n}\bigl(\text{어떤 } h \in \operatorname{ERM}_{\mathcal{H}}(s) \text{에서} \\
   &\qquad \operatorname{risk}_\mu(h) > \operatorname{risk}_\mu(\mathcal{H}) + \varepsilon\bigr) \le \delta
   \end{aligned}
   $$
   이다.
4. (학습가능성) $\mathcal{H}$는 균등수렴 성질을 갖고, $s$에 $\operatorname{ERM}_{\mathcal{H}}(s)$를 대응시키는 학습 규칙은 $\mathcal{H}$를 불가지론적으로 PAC 학습한다.
:::

:::english
Data distributions $\mu$, the risk $\operatorname{risk}_\mu$, hypothesis classes and $P_{\mu^n}$ are as in the definition of the supervised learning problem; the empirical risk $\operatorname{risk}_s$ and $\operatorname{ERM}_{\mathcal{H}}(s)$ are as in empirical risk minimization; $\operatorname{risk}_\mu(\mathcal{H}) = \inf_{h \in \mathcal{H}} \operatorname{risk}_\mu(h)$, agnostic PAC learning and the uniform convergence property are as in the definition of learning rules; $\exp$ and $\ln$ are the exponential function and the natural logarithm. Let $n$ be a natural number, $\mathcal{H} \subseteq Y^X$ a nonempty finite hypothesis class with $|\mathcal{H}|$ elements, and $\mu$ a data distribution on $X \times Y$. Since the class is finite, the maximum below exists and $\operatorname{risk}_\mu(\mathcal{H})$ is a minimum.

1. (All hypotheses at once) If $\varepsilon \ge 0$, then
   $$
   \begin{aligned}
   &P_{\mu^n}\Bigl(\max_{h \in \mathcal{H}} |\operatorname{risk}_s(h) - \operatorname{risk}_\mu(h)| \ge \varepsilon\Bigr) \\
   &\quad \le 2|\mathcal{H}|\exp(-2n\varepsilon^2) .
   \end{aligned}
   $$
2. (Bound on the error) Let $0 < \delta < 1$ and
   $$
   \rho = \sqrt{\frac{\ln(2|\mathcal{H}|/\delta)}{2n}} .
   $$
   With probability at least $1 - \delta$, $|\operatorname{risk}_s(h) - \operatorname{risk}_\mu(h)| < \rho$ for all $h \in \mathcal{H}$ and $\operatorname{risk}_\mu(h) \le \operatorname{risk}_\mu(\mathcal{H}) + 2\rho$ for all $h \in \operatorname{ERM}_{\mathcal{H}}(s)$.
3. (Length of the sample) If $\varepsilon > 0$, $0 < \delta < 1$ and
   $$
   n \ge \frac{2\ln(2|\mathcal{H}|/\delta)}{\varepsilon^2} ,
   $$
   then
   $$
   \begin{aligned}
   &P_{\mu^n}\bigl(\text{for some } h \in \operatorname{ERM}_{\mathcal{H}}(s), \\
   &\qquad \operatorname{risk}_\mu(h) > \operatorname{risk}_\mu(\mathcal{H}) + \varepsilon\bigr) \le \delta .
   \end{aligned}
   $$
4. (Learnability) $\mathcal{H}$ has the uniform convergence property, and the learning rule assigning $\operatorname{ERM}_{\mathcal{H}}(s)$ to $s$ agnostically PAC learns $\mathcal{H}$.
:::

## 직관

체온계 하나가 크게 틀릴 확률이 만분의 일이면, 체온계 백 개를 한꺼번에 써도 그 가운데 하나라도 크게 틀릴 확률은 백분의 일을 넘지 않습니다. 틀리는 일들이 서로 어떻게 얽혀 있든 확률을 더하면 위쪽 한계가 나오기 때문입니다.

가설 하나의 경험위험이 위험에서 $\varepsilon$ 이상 벗어날 확률은 $2\exp(-2n\varepsilon^2)$ 이하입니다. 가설이 유한 개이면 이것을 개수만큼 더하면 됩니다. 이제 표본을 본 뒤에 어떤 가설을 고르더라도 그 경험위험을 믿을 수 있습니다. 고르는 일이 표본에 얼마나 기대는지는 묻지 않아도 됩니다.

[[realizable-bound-for-finite-classes|실현가능한 경우]]와 견주면 대가가 보입니다. 거기서는 충분한 표본의 길이가 $1/\varepsilon$에 비례했는데 여기서는 $1/\varepsilon^2$에 비례합니다. 틀리지 않는 가설이 있으면 한 번만 틀려도 버릴 수 있지만, 모두가 조금씩 틀리면 누가 덜 틀리는지를 재야 합니다. 비율을 $\varepsilon$만큼 정확하게 재려면 $1/\varepsilon^2$ 정도의 표본이 듭니다.

## 증명

:::idea
가설 하나에 대한 회프딩 부등식을 가설의 개수만큼 더한다. 모든 가설에서 한꺼번에 가까우면 경험위험을 가장 작게 하는 가설의 위험도 가장 작은 위험에 가깝다.
:::

:::hint
최댓값이 $\varepsilon$ 이상이라는 것을 가설마다의 사건으로 나누어 쓴다.
:::

:::hint
(2)의 $\rho$는 (1)의 오른쪽이 정확히 $\delta$가 되는 수이다.
:::

:::proof
**(1)** 최댓값이 $\varepsilon$ 이상인 것은 정확히 $|\operatorname{risk}_s(h) - \operatorname{risk}_\mu(h)| \ge \varepsilon$인 $h \in \mathcal{H}$가 있을 때이다. [[empirical-risk-minimization|경험위험 최소화]]의 (3)에서 $M = 1$로 두면 $h$마다 그 확률은 $2\exp(-2n\varepsilon^2)$ 이하이고, [[properties-of-probability|확률의 기본 성질]]의 (7)의 (i)에 의해 합집합의 확률은 $|\mathcal{H}|$배 이하이다.

**(2)** $2|\mathcal{H}|/\delta > 1$이므로 $\rho$는 양수로 정해진다. $2|\mathcal{H}|\exp(-2n\rho^2) = \delta$이므로 (1)에 의해 확률 $1 - \delta$ 이상으로 모든 $h \in \mathcal{H}$에서 차의 절댓값이 $\rho$보다 작다. 그런 $s$에서는 경험위험 최소화의 (4)의 (i)에 의해 모든 $h \in \operatorname{ERM}_{\mathcal{H}}(s)$에서 $\operatorname{risk}_\mu(h) \le \operatorname{risk}_\mu(\mathcal{H}) + 2\rho$이다.

**(3)** $n$의 가정은 $4\rho^2 \le \varepsilon^2$, 곧 $2\rho \le \varepsilon$과 같다. (2)를 쓴다.

**(4)** $0 < \varepsilon < 1$, $0 < \delta < 1$이라 하자. $N \ge \ln(2|\mathcal{H}|/\delta)/(2\varepsilon^2)$인 자연수 $N$을 잡으면([[archimedean-property|아르키메데스 성질]]의 (1)) $n \ge N$인 모든 $n$에서 (1)의 오른쪽은 $\delta$ 이하이다. $N$은 $\mu$와 무관하므로 $\mathcal{H}$는 균등수렴 성질을 갖는다. 나머지는 [[learning-rule-and-pac-learnability|학습 규칙과 PAC 학습가능성]]의 (4)이다.
:::

## 예시와 반례

:::example[실현가능한 경우와 견주기]
$|\mathcal{H}| = 1000$, $\varepsilon = 0.1$, $\delta = 0.05$이면 (3)의 오른쪽은 $200\ln 40000$이고 약 $2119.3$입니다. 표본의 길이가 $2120$이면 충분합니다. 실현가능하다고 알면 같은 수들에서 $100$이면 되었습니다. $\varepsilon$을 $0.01$로 줄이면 여기서는 표본이 백 배가 들고 실현가능한 경우에는 열 배가 듭니다.
:::

:::example[동전 두 개 가운데 더 좋은 것]
$X = \{1\}$이고 가설이 값이 $0$인 것과 값이 $1$인 것 둘이라 합시다. $\mu(1, 1) = 0.5 + \gamma$, $\mu(1, 0) = 0.5 - \gamma$이고 $0 < \gamma < \tfrac12$이면 두 위험의 차는 $2\gamma$입니다. 경험위험 최소화는 표본에 더 많이 나온 라벨을 고르고, 똑같이 나오면 둘을 모두 내놓습니다. (2)에 의해 $2\rho < 2\gamma$이면 확률 $1 - \delta$ 이상으로 더 좋은 쪽만 내놓습니다. $|\mathcal{H}| = 2$이므로 $n > \ln(4/\delta)/(2\gamma^2)$이면 충분합니다.
:::

:::counterexample[가설이 무한히 많으면 확률의 합이 쓸모없다]
$X$가 무한집합이고 $\mathcal{H}$가 유한 개의 점에서만 $1$인 가설 전체이면 경험위험 최소화의 (5)에 의해, 어떤 $n$에서도 모든 가설의 경험위험이 한꺼번에 위험에 가깝다고 할 수 없습니다. 가설 하나에 대한 회프딩 부등식은 가설마다 성립하지만, 더할 것이 무한히 많아 합이 $1$보다 작아지지 않습니다.
:::

## 확인 질문

:::check[$|\mathcal{H}| = 1$이면 (1)은 무엇이 되는가?]
가설 하나에 대한 회프딩 부등식이 됩니다. 유한 개로 넓히면서 잃은 것은 $|\mathcal{H}|$배뿐이고, 한 개일 때는 잃은 것이 없습니다.
:::

:::check[표본의 길이를 그대로 두고 가설을 두 배로 늘리면 (2)의 $\rho$는 얼마나 커지는가?]
$\rho^2$이 $\ln 2/(2n)$만큼 커집니다. $n = 2120$이면 이 수는 약 $0.00016$입니다. 처음의 $\rho$가 $0.05$이면 $0.0516$ 정도가 됩니다.
:::
