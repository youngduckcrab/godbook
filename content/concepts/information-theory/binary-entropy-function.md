---
title: 이진 엔트로피 함수
title_en: Binary Entropy Function
aliases: [두 점 분포의 엔트로피, 베르누이 분포의 엔트로피, binary entropy function, binary entropy, entropy of a Bernoulli distribution]
kind: theorem
field: information-theory
msc: ["94A17", "26A51"]
level: undergrad
summary: 확률이 t 와 1 − t 인 두 점 분포의 엔트로피를 t 의 함수 h(t)로 정의한다. 이 함수는 연속이고 순오목이며 t 를 1 − t 로 바꾸어도 같고, 1/2 까지 늘다가 그 뒤로 줄어 1/2 에서만 최댓값 ln 2 를 갖는다.
requires: [set, function, real-number-arithmetic, order-properties-of-reals, interval, continuous-function, continuity-of-sum-and-product, composition-of-continuous-functions, derivative, derivative-rules, chain-rule, derivative-and-monotonicity, natural-logarithm, laws-of-logarithm, sum-over-a-finite-set, convex-set, convex-function, x-log-x-function, discrete-probability-space, random-variable-and-its-distribution, entropy-of-a-finite-distribution]
proof: full
sources:
  - ref: galvin-entropy-and-counting
    loc: "2.2절 Binary entropy, Definition 2.4 와 그 뒤의 그림과 설명 (p.4)"
    checked: original
    note: "출처는 이 함수를 정의하고 두 값을 갖는 확률변수의 엔트로피라고 적은 뒤, 그래프를 보이며 1/2 에서만 최대이고 1/2 까지 늘고 그 뒤로 준다고 말한다. 증명은 적지 않는다. 앞면과 뒷면이 정해진 동전에서는 0 이고 공정한 동전이 가장 무작위라는 출처의 설명은 직관의 첫 문단과 같다. 출처의 로그는 밑이 2 여서 최댓값이 1 이다."
  - ref: mathlib4-information-theory
    loc: "BinaryEntropy.lean:64 (binEntropy 의 정의), 66–85 (0, 1, 1/2 에서의 값과 대칭), 87 (양수), 130 (값이 0 인 곳), 140–163 (log 2 와의 비교), 168 (연속), 191 (도함수), 428, 433 (순증가, 순감소), 449 (순오목)"
    checked: original
    note: "출처는 순증가와 순감소를 도함수의 부호로 증명한다. 이 항목은 순오목과 대칭에서 바로 얻는다."
  - ref: infotheo-rocq-formalization
    loc: "information_theory/entropy.v:119 (entropy_H2); information_theory/entropy_convex.v:263 (concavity_of_entropy)"
    checked: original
    note: "119행은 원소가 둘인 집합 위의 분포의 엔트로피가 이 함수의 값이라는 것, 곧 (2)의 (i)에 해당하는 보조정리이다. entropy_convex.v 의 263행은 이 함수가 오목하다는 것이고, 출처는 이계도함수의 부호로 증명한다."
  - ref: witten-mini-introduction-to-information-theory
    loc: "2.1절 Shannon Entropy, 식 (2.2), (2.3) (p.2–3)"
    checked: original
    note: "출처는 두 글자가 확률 p 와 1 − p 로 나오는 긴 메시지의 개수를 스털링 공식의 첫 항으로 어림해 식 (2.3)을 얻고, 이것을 글자 하나의 섀넌 엔트로피라 부른다. 이 식이 이 항목의 함수이다."
  - ref: landsman-okinawa-lectures-on-entropy
    loc: "5절 식 (5.12)와 그 그림 (p.43), 7절 Exercise 7.1 (7.3) (p.64)"
    checked: original
    note: "출처의 I(x) = (1 − x) log(1 − x) + x log x + log 2 는 ln 2 에서 이 항목의 함수를 뺀 것이다. 출처는 이것을 공평한 동전에 대한 상대 엔트로피로 얻고 그래프를 보인다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
$\operatorname{nlog}$는 [[x-log-x-function|함수 −x ln x]]의 것이고, $\operatorname{PM}(A)$와 엔트로피 $\operatorname{H}$는 [[entropy-of-a-finite-distribution|유한 확률분포의 엔트로피]]의 것이다. 순오목은 [[convex-function|볼록함수]]의 것이고, 순증가와 순감소는 [[derivative-and-monotonicity|도함수와 증가·감소]]의 것이다. $[0, 1]$과 $(0, 1)$은 [[interval|구간]]이다.

**이진 엔트로피 함수.** 함수 $\operatorname{h} : [0, 1] \to \mathbb{R}$를
$$
\operatorname{h}(t) = \operatorname{nlog}(t) + \operatorname{nlog}(1 - t)
$$
로 정하고 **이진 엔트로피 함수**(binary entropy function)라 한다.

다음이 성립한다.

1. (값과 대칭) $\operatorname{h}(0) = \operatorname{h}(1) = 0$이고 $\operatorname{h}(1/2) = \ln 2$이다. 모든 $t \in [0, 1]$에서 $\operatorname{h}(1 - t) = \operatorname{h}(t)$이고, $0 < t < 1$이면 $0 < \operatorname{h}(t)$이다.
2. (두 점 분포의 엔트로피)
   - (i) $a \ne b$이고 $p \in \operatorname{PM}(\{a, b\})$이면 $\operatorname{H}(p) = \operatorname{h}(p(a)) = \operatorname{h}(p(b))$이다.
   - (ii) $(\Omega, m)$이 이산 확률공간이고 $P$가 그 확률이며, $S$가 집합이고 $a, b \in S$, $a \ne b$, $X : \Omega \to S$, $X(\Omega) \subseteq \{a, b\}$이면 $\operatorname{H}(X) = \operatorname{h}(P(X = a))$이다. 특히 사건 $E$의 지시확률변수 $\chi_E$에서 $\operatorname{H}(\chi_E) = \operatorname{h}(P(E))$이다.
3. (연속과 순오목) $\operatorname{h}$는 $[0, 1]$에서 연속함수이고 순오목이다.
4. (도함수) $\operatorname{h}$를 $(0, 1)$로 제한한 함수는 미분가능하고, $0 < t < 1$에서 그 도함수의 값은 $\ln(1 - t) - \ln t$이다.
5. (증가와 감소) $\operatorname{h}$는 $[0, 1/2]$에서 순증가이고 $[1/2, 1]$에서 순감소이다.
6. (최댓값) 모든 $t \in [0, 1]$에서 $\operatorname{h}(t) \le \ln 2$이고, 등호가 성립하는 것은 정확히 $t = 1/2$일 때이다.
:::

:::english
$\operatorname{nlog}$ is as in the entry on the function $-x \ln x$, and $\operatorname{PM}(A)$ and the entropy $\operatorname{H}$ are as in the entry on the entropy of a finite probability distribution. Strict concavity is as in the entry on convex functions, and strictly increasing and strictly decreasing are as in the entry on derivatives and monotonicity. $[0, 1]$ and $(0, 1)$ are intervals.

**The binary entropy function.** The function $\operatorname{h} : [0, 1] \to \mathbb{R}$ given by $\operatorname{h}(t) = \operatorname{nlog}(t) + \operatorname{nlog}(1 - t)$ is called the **binary entropy function**.

1. (Values and symmetry) $\operatorname{h}(0) = \operatorname{h}(1) = 0$ and $\operatorname{h}(1/2) = \ln 2$. For all $t \in [0, 1]$, $\operatorname{h}(1 - t) = \operatorname{h}(t)$, and if $0 < t < 1$ then $0 < \operatorname{h}(t)$.
2. (Entropy of a two-point distribution)
   - (i) If $a \ne b$ and $p \in \operatorname{PM}(\{a, b\})$, then $\operatorname{H}(p) = \operatorname{h}(p(a)) = \operatorname{h}(p(b))$.
   - (ii) If $(\Omega, m)$ is a discrete probability space with probability $P$, $S$ is a set, $a, b \in S$, $a \ne b$, and $X : \Omega \to S$ satisfies $X(\Omega) \subseteq \{a, b\}$, then $\operatorname{H}(X) = \operatorname{h}(P(X = a))$. In particular $\operatorname{H}(\chi_E) = \operatorname{h}(P(E))$ for the indicator random variable $\chi_E$ of an event $E$.
3. (Continuity and strict concavity) $\operatorname{h}$ is continuous and strictly concave on $[0, 1]$.
4. (Derivative) The restriction of $\operatorname{h}$ to $(0, 1)$ is differentiable, and its derivative at $t$ is $\ln(1 - t) - \ln t$ for $0 < t < 1$.
5. (Increase and decrease) $\operatorname{h}$ is strictly increasing on $[0, 1/2]$ and strictly decreasing on $[1/2, 1]$.
6. (Maximum) $\operatorname{h}(t) \le \ln 2$ for all $t \in [0, 1]$, with equality exactly when $t = 1/2$.
:::

## 직관

앞면이 나올 확률이 $t$인 동전을 한 번 던진 결과의 엔트로피가 $\operatorname{h}(t)$입니다. $t = 0$이나 $t = 1$이면 결과가 정해져 있어 $0$이고, $t = 1/2$이면 가장 알기 어려워 $\ln 2$입니다. 앞면과 뒷면의 이름을 바꾸어도 불확실한 정도는 같으므로 그래프는 $t = 1/2$을 축으로 대칭입니다.

끝점 근처에서 그래프는 가파릅니다. 도함수 $\ln(1 - t) - \ln t$가 $t$가 $0$으로 갈 때 끝없이 커지기 때문입니다. 확률이 아주 작은 일이라도 일어날 수 있게 되는 순간 엔트로피는 눈에 띄게 늘어납니다. 예를 들어 $\operatorname{h}(0.01) \approx 0.0560$으로, $0.01$의 다섯 배가 넘습니다.

(5)에는 도함수가 필요하지 않습니다. 왼쪽 반에 있는 두 점 $s < t$를 보면 $t$는 $s$와 그 거울상 $1 - s$ 사이에 있습니다. 두 끝의 높이가 같으므로 순오목인 그래프는 그 사이에서 더 높습니다.

## 증명

:::idea
순오목은 $\operatorname{nlog}$의 순오목에서 온다. $0 \le s < t \le 1/2$이면 $s < t < 1 - s$이고 $\operatorname{h}(s) = \operatorname{h}(1 - s)$이므로, 순오목의 부등식이 곧 $\operatorname{h}(s) < \operatorname{h}(t)$이다.
:::

:::hint
$x$에서의 값이 $\operatorname{nlog}(1 - x)$인 함수의 순오목은, $x \ne y$이면 $1 - x \ne 1 - y$라는 것과 $1 - \bigl((1 - r)x + ry\bigr) = (1 - r)(1 - x) + r(1 - y)$에서 나옵니다.
:::

:::proof
[[x-log-x-function|함수 −x ln x]]의 번호를 "nlog의 (1)"처럼, [[entropy-of-a-finite-distribution|유한 확률분포의 엔트로피]]의 번호를 "엔트로피의 (3)"처럼 쓴다. $t \in [0, 1]$이면 $1 - t \in [0, 1]$이므로 $\operatorname{h}(t)$는 정해진다.

**(1)의 증명.** nlog의 (1)에 의해 $\operatorname{nlog}(0) = \operatorname{nlog}(1) = 0$이므로 $\operatorname{h}(0) = \operatorname{h}(1) = 0$이다. [[laws-of-logarithm|로그의 성질]]의 (2)에 의해 $\operatorname{h}(1/2) = 2 \cdot \frac{1}{2}\ln 2 = \ln 2$이다. $1 - (1 - t) = t$이므로 $\operatorname{h}(1 - t) = \operatorname{h}(t)$이다. $0 < t < 1$이면 $0 < 1 - t < 1$이므로 nlog의 (1)에 의해 두 항이 모두 양수이다.

**(2)의 증명.** (i) $p(a) + p(b) = 1$이므로([[sum-over-a-finite-set|유한집합 위의 합]]의 (5)의 (i)과 (1)의 (iii)) $\operatorname{H}(p) = \operatorname{nlog}(p(a)) + \operatorname{nlog}(1 - p(a)) = \operatorname{h}(p(a))$이고, (1)에 의해 이것은 $\operatorname{h}(p(b))$와 같다. (ii) $T = \{a, b\}$, $\mu(x) = P(X = x)$로 두면 엔트로피의 (1)의 (ii)에 의해 $\mu \in \operatorname{PM}(T)$이고 (3)의 (i)에 의해 $\operatorname{H}(X) = \operatorname{H}(\mu)$이다. (i)을 $\mu$에 쓴다. $\chi_E$는 [[random-variable-and-its-distribution|확률변수와 그 분포]]의 (7)에 의해 값이 $\{0, 1\}$에 들고 $P(\chi_E = 1) = P(E)$이다.

**(3)의 증명.** $t$에서의 값이 $1 - t$인 함수 $[0, 1] \to [0, 1]$은 [[continuous-function|연속함수]]의 (4)와 [[continuity-of-sum-and-product|연속함수의 합·곱·몫]]의 (3)에 의해 연속함수이다. $\operatorname{nlog}$를 $[0, 1]$로 제한한 함수는 nlog의 (1)과 연속함수의 (5)에 의해 연속함수이다. [[composition-of-continuous-functions|연속함수의 합성]]의 (2)와 합의 연속에 의해 $\operatorname{h}$는 연속함수이다.

$x, y \in [0, 1]$, $x \ne y$, $0 < r < 1$이라 하고 $z = (1 - r)x + ry$로 두자. 구간 $[0, 1]$은 [[convex-set|볼록집합]]의 (4)에 의해 볼록집합이므로 $z \in [0, 1]$이다. $1 - x \ne 1 - y$이고 $1 - z = (1 - r)(1 - x) + r(1 - y)$이다. nlog의 (3)을 $x$, $y$와 $1 - x$, $1 - y$에 쓰면
$$
\begin{aligned}
&(1 - r)\operatorname{nlog}(x) \\
&\quad + r\operatorname{nlog}(y) < \operatorname{nlog}(z), \\
&(1 - r)\operatorname{nlog}(1 - x) \\
&\quad + r\operatorname{nlog}(1 - y) < \operatorname{nlog}(1 - z)
\end{aligned}
$$
이다. 두 식을 더하면 $(1 - r)\operatorname{h}(x) + r\operatorname{h}(y) < \operatorname{h}(z)$이다.

**(4)의 증명.** $0 < t < 1$이면 nlog의 (2)에 의해 $\operatorname{nlog}$의 $t$에서의 미분계수는 $-\ln t - 1$이다. $t$에서의 값이 $1 - t$인 함수의 도함수는 값이 $-1$인 상수함수이므로, [[chain-rule|연쇄 법칙]]의 (2)에 의해 $t$에서의 값이 $\operatorname{nlog}(1 - t)$인 함수의 미분계수는 $-(-\ln(1 - t) - 1) = \ln(1 - t) + 1$이다. [[derivative-rules|미분의 선형성과 곱·몫의 법칙]]의 (2)에 의해 더하면 $\ln(1 - t) - \ln t$이다.

**(5)의 증명.** $0 \le s < t \le 1/2$이라 하자. $s < 1/2$이므로 $1 - s > 1/2 \ge t$이고 $s < t < 1 - s$이다. $r = (t - s)/(1 - 2s)$로 두면 $0 < t - s < 1 - 2s$이므로 $0 < r < 1$이고 $t = (1 - r)s + r(1 - s)$이다. (3)과 (1)에 의해
$$
\begin{aligned}
\operatorname{h}(t) &> (1 - r)\operatorname{h}(s) + r\operatorname{h}(1 - s) \\
&= \operatorname{h}(s)
\end{aligned}
$$
이다. $1/2 \le s < t \le 1$이면 $0 \le 1 - t < 1 - s \le 1/2$이므로 앞의 결과와 (1)에 의해 $\operatorname{h}(t) = \operatorname{h}(1 - t) < \operatorname{h}(1 - s) = \operatorname{h}(s)$이다.

**(6)의 증명.** (1)에 의해 $\operatorname{h}(1/2) = \ln 2$이다. $t < 1/2$이면 (5)의 앞부분에 의해, $t > 1/2$이면 (5)의 뒷부분에 의해 $\operatorname{h}(t) < \operatorname{h}(1/2)$이다.
:::

## 예시와 반례

:::example[$1/4$에서의 값]
$\operatorname{h}(1/4) = \frac{1}{4}\ln 4 + \frac{3}{4}\ln\frac{4}{3} = 2\ln 2 - \frac{3}{4}\ln 3 \approx 0.5623$입니다. (1)에 의해 $\operatorname{h}(3/4)$도 같은 값입니다. 공평한 동전의 $\ln 2 \approx 0.6931$보다 작습니다.
:::

:::example[주사위에서 $6$이 나오는 사건]
공평한 주사위를 던져 $6$이 나오는 사건을 $E$라 하면 $\operatorname{H}(\chi_E) = \operatorname{h}(1/6) = \frac{1}{6}\ln 6 + \frac{5}{6}\ln\frac{6}{5} \approx 0.4506$입니다. 눈 전체의 엔트로피 $\ln 6 \approx 1.7918$보다 훨씬 작습니다. $6$인지 아닌지만 알려 주는 것은 눈을 알려 주는 것보다 적은 것을 말합니다.
:::

:::counterexample[$\operatorname{h}$의 값이 같은 서로 다른 두 확률]
$\operatorname{h}(1/4) = \operatorname{h}(3/4)$이므로 $\operatorname{h}$는 $[0, 1]$에서 단사가 아닙니다. 엔트로피만 보고는 앞면이 드문 동전인지 뒷면이 드문 동전인지 알 수 없습니다. $t \le 1/2$이라는 것을 함께 알면 (5)에 의해 $\operatorname{h}(t)$로 $t$가 정해집니다.
:::

## 확인 질문

:::check[$0 \le t \le s \le 1 - t$이면 $\operatorname{h}(t)$와 $\operatorname{h}(s)$ 가운데 어느 쪽이 큰가?]
$\operatorname{h}(t) \le \operatorname{h}(s)$입니다. 가정에서 $t \le 1/2$입니다. $s \le 1/2$이면 (5)에서 바로 나옵니다. $s > 1/2$이면 $t \le 1 - s < 1/2$이므로 $\operatorname{h}(t) \le \operatorname{h}(1 - s) = \operatorname{h}(s)$입니다. $1/2$에 더 가까운 쪽의 값이 더 크거나 같다는 뜻입니다.
:::

:::check[$0 < t < 1$에서 $\operatorname{h}$의 도함수가 $0$인 곳은 어디인가?]
$t = 1/2$뿐입니다. (4)에 의해 $\ln(1 - t) = \ln t$이어야 하고, $\ln$이 단사이므로 $1 - t = t$입니다. (6)의 최댓값의 자리와 같습니다.
:::
