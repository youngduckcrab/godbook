---
title: 평균 스핀의 집중
title_en: Concentration of the Average Spin
aliases: [퀴리–바이스 모형의 집중, 스핀 평균의 큰 편차, 두 상태의 공존, concentration in the Curie–Weiss model, large deviations of the magnetization, phase coexistence]
kind: theorem
field: statistical-mechanics
msc: ["82B26", "60F10"]
level: undergrad
summary: 퀴리–바이스 모형에서 스핀의 평균이 압력의 최댓값을 주는 점들에서 일정한 거리 이상 떨어질 확률은 스핀의 개수에 대해 지수적으로 작다. 따라서 외부장이 0이 아니거나 역온도가 1 이하이면 스핀의 평균은 한 수로 모이고, 외부장이 0이고 역온도가 1보다 크면 부호가 다른 두 수 가까이에 절반씩의 확률로 모인다. 스핀의 개수와 외부장의 극한은 순서를 바꿀 수 없다.
requires: [set, function, order-properties-of-reals, absolute-value, sum-over-a-finite-set, finite-set, natural-logarithm, exponential-function, laws-of-exponential-function, continuous-function, extreme-value-theorem, limit-of-sequence, limit-of-sum-and-product, limits-of-exponential-logarithm-and-powers, squeeze-lemma, one-sided-limit, binary-entropy-function, binomial-sum-entropy-bound, expectation, linearity-of-expectation, curie-weiss-model, curie-weiss-free-energy, mean-field-equation]
proof: full
sources:
  - ref: hohm-statistical-physics-notes
    loc: "2.4절, 식 (2.50)–(2.54) (p.11)"
    checked: original
    note: "출처는 합을 적분으로 바꾸고 최댓값을 주는 점이 적분을 지배한다고 가정한다. 이 항목은 이 가정에 해당하는 것을 확률의 부등식으로 증명한다. PDF의 쪽은 인쇄된 쪽보다 하나 크다."
  - ref: guerra-mean-field-spin-glasses
    loc: "2절, 식 (15)–(16) (p.7)"
    checked: original
    note: "출처는 스핀의 평균이 갖는 값이 스핀의 개수보다 하나 많다는 것으로 분배함수의 위쪽 어림을 얻는다. (1)의 앞부분은 값마다 어림해 더하는 같은 발상을 확률에 쓴 것이다."
status: reviewed
review_note: "2026-12-31 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-31
added: 2026-12-30
---

:::statement
$M$, $\mu^{\mathrm{cw}}_{n;\beta,h}$, $\langle \cdot \rangle^{\mathrm{cw}}_{n;\beta,h}$는 [[curie-weiss-model|퀴리–바이스 모형]], $I$, $\mathcal{M}(\beta, h)$, $\psi^{\mathrm{cw}}(\beta, h)$는 [[curie-weiss-free-energy|퀴리–바이스 모형의 압력]], $m_0(\beta)$와 $\bar{m}(\beta, h)$는 [[mean-field-equation|평균장 방정식]]의 것이다. $\beta$는 $0$ 이상인 실수, $h$는 실수이고 $\mu_n = \mu^{\mathrm{cw}}_{n;\beta,h}$로 쓴다. 다음이 성립한다.

1. (지수적으로 작은 확률) $D$가 $[-1, 1]$의 공집합이 아닌 부분집합이고 실수 $c$가 모든 $s \in D$에서 $I(s) \le \psi^{\mathrm{cw}}(\beta, h) - c$를 만족하면, 모든 자연수 $n$에서
   $$
   \begin{aligned}
   &\mu_n(M/n \in D) \\
   &\quad \le (n + 1)\exp(-cn)
   \end{aligned}
   $$
   이다. 또 $0 < \varepsilon$이면 양의 실수 $c$가 있어, 모든 자연수 $n$에서 $M/n$과 $\mathcal{M}(\beta, h)$의 모든 점의 거리가 $\varepsilon$ 이상일 확률은 $(n + 1)\exp(-cn)$ 이하이다.
2. (한 점으로 모이는 경우) $h \ne 0$이거나 $\beta \le 1$이라 하고, $\mathcal{M}(\beta, h)$의 하나뿐인 원소를 $m$이라 하자. 모든 $\varepsilon > 0$에서 $\mu_n(|M/n - m| < \varepsilon)$은 $n$이 $\infty$로 갈 때 $1$로 수렴한다. $f : [-1, 1] \to \mathbb{R}$가 연속함수이면 $\langle f(M/n) \rangle_n$은 $f(m)$으로 수렴한다.
3. (두 점으로 갈라지는 경우) $h = 0$이고 $\beta > 1$이며 $m_0 = m_0(\beta)$라 하자. $0 < \varepsilon \le m_0$이면 $\mu_n(|M/n - m_0| < \varepsilon)$과 $\mu_n(|M/n + m_0| < \varepsilon)$은 서로 같고 $n$이 $\infty$로 갈 때 $1/2$로 수렴한다. $f : [-1, 1] \to \mathbb{R}$가 연속함수이면 $\langle f(M/n) \rangle_n$은
   $$
   \frac{f(m_0) + f(-m_0)}{2}
   $$
   으로 수렴한다.
4. (극한의 순서) 모든 $n$에서 $h$가 $0$으로 갈 때 $\langle M/n \rangle^{\mathrm{cw}}_{n;\beta,h}$는 $0$으로 수렴한다. $h > 0$이면 $n$이 $\infty$로 갈 때 $\langle M/n \rangle^{\mathrm{cw}}_{n;\beta,h}$는 $\bar{m}(\beta, h)$로 수렴하고, 이 극한은 $h$가 $0$으로 오른쪽에서 갈 때 $m_0(\beta)$로 수렴한다. $\beta > 1$이면 $m_0(\beta) > 0$이므로 두 극한을 취하는 순서를 바꾸면 값이 달라진다.
:::

:::english
We use the notation of the Curie–Weiss model, its pressure $\psi^{\mathrm{cw}}(\beta, h)$ with the function $I$ and the set $\mathcal{M}(\beta, h)$ of its maximum points, and the solutions $m_0(\beta)$, $\bar{m}(\beta, h)$ of the mean-field equation. Let $\beta \ge 0$, let $h$ be real and write $\mu_n = \mu^{\mathrm{cw}}_{n;\beta,h}$. The following hold.

1. (Exponentially small probability) If $D$ is a nonempty subset of $[-1, 1]$ and the real number $c$ satisfies $I(s) \le \psi^{\mathrm{cw}}(\beta, h) - c$ for all $s \in D$, then $\mu_n(M/n \in D) \le (n + 1)\exp(-cn)$ for every natural number $n$. Moreover, for every $\varepsilon > 0$ there is $c > 0$ such that, for every natural number $n$, the probability that $M/n$ has distance at least $\varepsilon$ from every point of $\mathcal{M}(\beta, h)$ is at most $(n + 1)\exp(-cn)$.
2. (Concentration at one point) Let $h \ne 0$ or $\beta \le 1$, and let $m$ be the only element of $\mathcal{M}(\beta, h)$. For every $\varepsilon > 0$, $\mu_n(|M/n - m| < \varepsilon) \to 1$ as $n \to \infty$. If $f : [-1, 1] \to \mathbb{R}$ is continuous, then $\langle f(M/n) \rangle_n \to f(m)$.
3. (Splitting between two points) Let $h = 0$, $\beta > 1$ and $m_0 = m_0(\beta)$. If $0 < \varepsilon \le m_0$, then $\mu_n(|M/n - m_0| < \varepsilon)$ and $\mu_n(|M/n + m_0| < \varepsilon)$ are equal and converge to $1/2$ as $n \to \infty$. If $f : [-1, 1] \to \mathbb{R}$ is continuous, then $\langle f(M/n) \rangle_n \to (f(m_0) + f(-m_0))/2$.
4. (Order of limits) For every $n$, $\langle M/n \rangle^{\mathrm{cw}}_{n;\beta,h} \to 0$ as $h \to 0$. For $h > 0$, $\langle M/n \rangle^{\mathrm{cw}}_{n;\beta,h} \to \bar{m}(\beta, h)$ as $n \to \infty$, and this limit tends to $m_0(\beta)$ as $h \to 0^+$. If $\beta > 1$, then $m_0(\beta) > 0$, so taking the two limits in the other order gives a different value.
:::

## 직관

평균이 $s$인 배열들의 확률은 약 $\exp(-n(\psi^{\mathrm{cw}} - I(s)))$입니다. $I$가 최댓값에 못 미치는 $s$에서는 모자라는 만큼이 $n$배로 불어나 확률을 지수적으로 작게 만듭니다. 그래서 $n$이 크면 최댓값을 주는 점 가까이만 남습니다.

$h = 0$이고 $\beta > 1$이면 그런 점이 둘입니다. 스핀의 평균의 기댓값은 대칭 때문에 $0$이지만, 스핀의 평균이 실제로 $0$ 가까이 있는 일은 거의 일어나지 않습니다. 한 번 들여다보면 거의 언제나 $m_0$이나 $-m_0$ 가까이에 있고, 어느 쪽인지는 동전 던지기와 같습니다. 기댓값만 보아서는 이 갈라짐을 알 수 없습니다.

(4)는 자석의 성질이 무엇인지를 말합니다. 아주 작은 외부장으로 한쪽을 고르게 한 뒤 스핀의 수를 늘리고, 그다음에 외부장을 없애면 기울기가 남습니다. 처음부터 외부장이 없으면 두 쪽이 똑같아 평균은 $0$입니다.

## 증명

:::idea
$M/n = s$인 배열의 개수는 이항계수이고 엔트로피로 위에서 어림된다. 분배함수는 압력으로 아래에서 어림된다. 둘을 나누면 (1)이 나오고, 나머지는 (1)에서 따라 나온다.
:::

:::hint
$k = n(1 + s)/2$로 두면 $C(n, k)$의 위쪽 어림은 $\exp(n\,\eta(s))$이다.
:::

:::hint
(1)의 뒷부분에서 $c$를 얻으려면 $\mathcal{M}$의 점에서 $\varepsilon$ 이상 떨어진 점의 집합이 유한 개의 닫힌구간이나 점의 합집합이라는 것을 쓰자.
:::

:::proof
**(1)의 증명.** $s$를 $M/n$의 값이라 하고 $s = (2k - n)/n$, $0 \le k \le n$이라 하자. 그러면 $k/n = (1 + s)/2$이다. 퀴리–바이스 모형의 (2)와 [[binomial-sum-entropy-bound|이항계수의 합과 엔트로피]]의 (3)에 의해 $M/n = s$인 배열의 개수는 $\exp(n\,\eta(s))$ 이하이고, 배열 하나의 가중치는 $\exp(n(\beta s^2/2 + hs))$이므로, 이런 배열의 가중치의 합은 $\exp(n\,I(s))$ 이하이다. 압력 항목의 (2)에 의해 $Z^{\mathrm{cw}}_n(\beta, h) \ge \exp(n\,\psi^{\mathrm{cw}}(\beta, h))$이므로
$$
\begin{aligned}
&\mu_n(M/n = s) \\
&\quad \le \exp\bigl(-n(\psi^{\mathrm{cw}}(\beta, h) - I(s))\bigr)
\end{aligned}
$$
이다. $s \in D$이면 이것은 $\exp(-cn)$ 이하이다. $M/n$의 값은 $n + 1$개이므로 더하면 앞부분이 나온다.

$\varepsilon > 0$이라 하고, 모든 $a \in \mathcal{M}(\beta, h)$에서 $|s - a| \ge \varepsilon$인 $s \in [-1, 1]$ 전체의 집합을 $D_\varepsilon$이라 하자. $D_\varepsilon = \emptyset$이면 확률은 $0$이고 $c = 1$로 두면 된다. $D_\varepsilon \ne \emptyset$이라 하자. 평균장 방정식 항목의 (3)에 의해 $\mathcal{M}(\beta, h)$의 원소는 많아야 둘이므로, $D_\varepsilon$은 많아야 셋인 닫힌구간과 원소가 하나인 집합의 합집합이다. $\operatorname{h}$가 연속([[binary-entropy-function|이진 엔트로피 함수]]의 (3))이므로 $I$는 연속이고, [[extreme-value-theorem|최대·최소 정리]]의 (3)에 의해 조각마다 최댓값이 있으므로 $D_\varepsilon$에서도 최댓값 $I(s_1)$이 있다. $s_1 \notin \mathcal{M}(\beta, h)$이므로 $c = \psi^{\mathrm{cw}}(\beta, h) - I(s_1) > 0$이고, 앞부분을 $D = D_\varepsilon$에 쓴다.

**(2)의 증명.** 평균장 방정식 항목의 (3)에 의해 $\mathcal{M}(\beta, h)$는 원소가 하나이다. (1)에 의해 $\mu_n(|M/n - m| \ge \varepsilon) \le (n + 1)\exp(-cn)$이고, [[limits-of-exponential-logarithm-and-powers|지수·로그·거듭제곱의 무한대에서의 극한]]의 (6)에 의해 오른쪽은 $0$으로 수렴한다. $f$가 연속이라 하고 $|f|$의 최댓값을 $K$라 하자. $\delta > 0$이면, $|s - m| < \varepsilon$인 모든 $s \in [-1, 1]$에서 $|f(s) - f(m)| \le \delta$가 되는 $\varepsilon > 0$이 있다. 그러면
$$
\begin{aligned}
&|\langle f(M/n) \rangle_n - f(m)| \\
&\quad \le \delta + 2K\,\mu_n(|M/n - m| \ge \varepsilon)
\end{aligned}
$$
이고, $n$이 충분히 크면 오른쪽은 $2\delta$ 이하이다.

**(3)의 증명.** 퀴리–바이스 모형의 (3)에 의해 $M/n$과 $-M/n$은 같은 분포를 가지므로 두 확률이 같다. $\varepsilon \le m_0$이면 $|s - m_0| < \varepsilon$인 $s$는 양수이고 $|s + m_0| < \varepsilon$인 $s$는 음수이므로 두 사건은 서로소이다. 둘 가운데 어느 것도 일어나지 않을 확률은 (1)에 의해 $0$으로 수렴하므로, 같은 두 확률의 합이 $1$로 수렴한다. $f$가 연속이면 $s$에서의 값이 $f_1(s) = \frac{1}{2}(f(s) + f(-s))$인 함수도 연속이고, 대칭에 의해 $\langle f(M/n) \rangle_n = \langle f_1(M/n) \rangle_n$이다. $f_1(m_0) = f_1(-m_0)$이므로 (2)의 증명과 같이
$$
\begin{aligned}
&|\langle f_1(M/n) \rangle_n - f_1(m_0)| \\
&\quad \le \delta + 2K\,\mu_n(M/n \in D_\varepsilon)
\end{aligned}
$$
이고, 극한은 $f_1(m_0)$이다.

**(4)의 증명.** 퀴리–바이스 모형의 (5)와 (3)에 의해 $\langle M/n \rangle^{\mathrm{cw}}_{n;\beta,h}$는 $h$의 연속함수이고 $h = 0$에서 $0$이다. $h > 0$이면 (2)를 $f(s) = s$에 쓴다. 마지막 극한은 평균장 방정식 항목의 (5)이다.
:::

## 예시와 반례

:::example[$\beta = 2$, $h = 0$에서 스핀의 평균이 $0$ 가까이 있을 확률]
$m_0$은 약 $0.9575$입니다. $|s| \le 0.5$에서 $I(s) = s^2 + \eta(s)$의 최댓값은 $s = \pm 0.5$에서의 약 $0.8123$이고 압력은 약 $1.0197$입니다. (1)에 의해 $|M/n| \le 0.5$일 확률은 $(n + 1)\exp(-0.207n)$ 이하이고, $n = 100$이면 약 $1.1 \times 10^{-7}$ 이하입니다. $\langle M/n \rangle = 0$인데도 그 가까이의 값은 거의 나오지 않습니다.
:::

:::example[분산이 사라지지 않는 경우]
(3)에서 $f(s) = s^2$이면 $\langle (M/n)^2 \rangle_n$은 $m_0^2$으로 수렴합니다. $\langle M/n \rangle_n = 0$이므로 $M/n$의 분산의 극한은 $m_0^2 > 0$입니다. 서로 독립인 스핀이라면 분산이 $n^{-1}$ 이하로 줄어듭니다. $\beta > 1$에서는 멀리까지 이어진 의존 때문에 평균을 내도 흔들림이 없어지지 않습니다.
:::

:::counterexample[(1)의 $c$를 $\varepsilon$과 관계없이 고를 수 없는 예]
$\beta = 0$, $h = 0$이면 $\mathcal{M} = \{0\}$이고 $I(s) = \eta(s)$입니다. $n$이 짝수일 때 $M/n = 2/n$일 확률은 $C(n, n/2 + 1)/2^n$이고, $C(n, n/2)/2^n \ge 1/(n + 1)$이므로 이 수는 $\tfrac{n}{n + 2} \cdot \tfrac{1}{n + 1}$ 이상입니다. $\exp(-cn)$ 꼴로 작아지지 않습니다. $\varepsilon$을 $n$에 따라 줄이면 (1)의 어림은 힘을 잃습니다.
:::

## 확인 질문

:::check[(3)에서 $f$가 홀함수이면 극한은 무엇인가?]
$f(-m_0) = -f(m_0)$이므로 $0$입니다. 이때는 모든 $n$에서 $\langle f(M/n) \rangle_n = 0$이기도 합니다.
:::

:::check[(1)의 앞부분에서 $c \le 0$이면 무엇을 말하는가?]
$(n + 1)\exp(-cn) \ge 1$이므로 아무 내용이 없습니다. 부등식은 여전히 참입니다. $D$가 $\mathcal{M}(\beta, h)$의 점을 가지면 $I(s) = \psi^{\mathrm{cw}}$인 $s$가 $D$에 있으므로 $c \le 0$일 수밖에 없습니다.
:::
