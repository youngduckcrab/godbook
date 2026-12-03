---
title: 확률변수의 마르코프 부등식
title_en: Markov's Inequality for Random Variables
aliases: [마르코프 부등식, 확률변수에 대한 마르코프 부등식, Markov's inequality, Markov inequality]
kind: theorem
field: probability
msc: ["60E15"]
level: undergrad
summary: 이산 확률공간 위의 0 이상인 확률변수 X 와 양의 실수 a 에서 a P(X ≥ a) 는 X 의 기댓값 이하이다. 등호가 되는 것은 X 가 확률 1 로 0 이나 a 일 때뿐이고, 아무 확률변수 X 와 자연수 k 에서 P(|X| ≥ a) 는 |X| 의 k제곱의 기댓값을 a 의 k제곱으로 나눈 것 이하이다.
requires: [set, function, real-number-arithmetic, order-properties-of-reals, absolute-value, power-of-a-real-number, extended-nonnegative-reals, discrete-probability-space, properties-of-probability, uniform-distribution, random-variable-and-its-distribution, joint-distribution, expectation, linearity-of-expectation]
proof: full
sources:
  - ref: grinstead-snell-introduction-to-probability
    loc: 8.2절 Law of Large Numbers for Continuous Random Variables, 연습문제 17, 18 (p.324); 8.1절 Law of Large Numbers for Discrete Random Variables, Theorem 8.1 과 그 증명 (p.305–306), 등호 예 (p.306), 연습문제 14 (p.313)
    checked: original
    note: "출처는 이 부등식을 정리로 두지 않고 8.2절 연습문제 17(p.324)에서 'if X ≥ 0, then P(X ≥ a) ≤ E(X)/a' 를 보이라고 한다. a 의 범위와 E(X) 가 무한인 경우는 적지 않는다. 이 항목은 a 를 양의 실수로 두고, 기댓값이 ∞ 일 수 있는 0 이상인 확률변수에 대해 (1)을 [0, ∞] 의 부등식으로 진술한다. 출처 Theorem 8.1(체비쇼프 부등식, p.305–306)의 증명은 분산의 합을 |x − µ| ≥ ε 인 x 로 줄이고 그 범위에서 (x − µ)² ≥ ε² 를 쓰는데, 이것은 (1)의 증명의 aχ_E ≤ X 와 같은 발상을 (X − µ)² 에 쓴 것이다. (3)의 k = 1 인 꼴을 X − E(X) 에 쓴 부등식 P(|X − E(X)| ≥ ε) ≤ E(|X − E(X)|)/ε 이 출처 8.1절 연습문제 14(p.313)이다. (2)는 출처 p.306 이 체비쇼프 부등식에서 등호가 되는 확률변수(−ε 과 ε 에 1/2 씩)를 드는 것과 같은 종류의 진술이다. 확인 질문 '$\\mathbb{E}(X) = 2$인 $0$ 이상인 확률변수에서 $P(X \\ge 5)$가 가질 수 있는 가장 큰 값은?'은 출처 8.2절 연습문제 18 의 (a)(p.324)가 E(X) = 20 만 알 때 P(X ≥ a) 의 가장 좋은 위 어림을 묻는 것과 같은 발상이다. 이름 '마르코프 부등식'은 출처에 나오지 않는다(검색어 'Markov' 로 찾은 187줄 191건은 차례와 머리말, 각주의 참고문헌(p.92, p.237), 11장의 마르코프 연쇄와 그 역사 절(p.464–465)의 A. A. Markov, 12장 p.487 의 한 문장, 찾아보기에 관한 것이고, 'Markov … inequality' 는 0건, 'E(X)/a' 와 'non-negative random variable' 로 찾은 곳은 위의 연습문제 17, 18 뿐이다). 르베그 적분과 측도론 강의의 markov-inequality-and-null-integral 의 (1)은 측도공간 위의 가측인 [0, ∞] 값 함수 f 와 양의 실수 t 에 대한 t μ({f ≥ t}) ≤ ∫ f dμ 이다. discrete-probability-space-is-a-measure-space 의 (2), (3)에 의해 Ω ⊆ ℕ 이면 P 는 가중 셈측도 μ_x 이고 𝔼(X) = ∫ X dμ_x 이므로, 그때 (1)은 그 항목의 (1)에 f = X, μ = μ_x, t = a 를 넣은 부등식과 같다. 이 항목은 그 항목을 인용하지 않고 기댓값의 단조성으로 직접 증명한다."
status: reviewed
review_note: "2026-12-03 자기 검토와 지휘자 확인(등호 조건의 𝔼 = ∞ 경우, 출처의 'Markov … inequality' 0건을 다시 검색). 독립 검토 없음."
added: 2026-12-03
---

:::statement
이산 확률공간과 확률 $P$는 [[discrete-probability-space|이산 확률공간]]의 것이고, 함수가 정하는 사건 $\{X \in B\}$와 그 확률 $P(X \in B)$, 지시확률변수 $\chi_E$는 [[random-variable-and-its-distribution|확률변수와 그 분포]]의 것이다. 기댓값 $\mathbb{E}$, $0$ 이상인 확률변수, $|X|$, $\{X \ge c\}$와 $P(X \ge c)$는 [[expectation|기댓값]]의 것이다. $[0, \infty]$와 그 순서와 곱셈은 [[extended-nonnegative-reals]]의 것이고, 실수는 $[0, \infty]$의 원소로도 본다. 아래에서 $(\Omega, m)$은 이산 확률공간, $P$는 그 확률, $\mathbb{E}$는 그 위의 기댓값이고 $a$는 양의 실수이다.

1. (마르코프 부등식) $X$가 $0$ 이상인 확률변수이면 $[0, \infty]$에서
   $$
   a\,P(X \ge a) \le \mathbb{E}(X)
   $$
   이다. 특히 $\mathbb{E}(X) < \infty$이면 $P(X \ge a) \le \mathbb{E}(X)/a$이다.
2. (등호) $X$가 $0$ 이상인 확률변수이면, $a\,P(X \ge a) = \mathbb{E}(X)$인 것은 정확히 $P(X \in \{0, a\}) = 1$일 때이다.
3. (절댓값의 거듭제곱) $X$가 확률변수이고 $k$가 자연수라 하자. $\omega$에서의 값이 $|X(\omega)|^k$인 확률변수를 $|X|^k$로 쓰면 $\{|X| \ge a\} = \{|X|^k \ge a^k\}$이고, $[0, \infty]$에서
   $$
   a^k\,P(|X| \ge a) \le \mathbb{E}(|X|^k)
   $$
   이다. 특히 $\mathbb{E}(|X|^k) < \infty$이면 $P(|X| \ge a) \le \mathbb{E}(|X|^k)/a^k$이다.
:::

:::english
Discrete probability spaces and the probability $P$ are as in the entry on discrete probability spaces, and the event $\{X \in B\}$ determined by a function, its probability $P(X \in B)$, and the indicator random variable $\chi_E$ are as in the entry on random variables and their distributions. The expectation $\mathbb{E}$, nonnegative random variables, $|X|$, $\{X \ge c\}$, and $P(X \ge c)$ are as in the entry on expected value. $[0, \infty]$ with its order and multiplication is as in the entry on extended nonnegative reals, and real numbers are also regarded as elements of $[0, \infty]$. Below, $(\Omega, m)$ is a discrete probability space, $P$ is its probability, $\mathbb{E}$ is the expectation on it, and $a$ is a positive real number.

1. (Markov's inequality) If $X$ is a nonnegative random variable, then in $[0, \infty]$
   $$
   a\,P(X \ge a) \le \mathbb{E}(X).
   $$
   In particular, if $\mathbb{E}(X) < \infty$, then $P(X \ge a) \le \mathbb{E}(X)/a$.
2. (Equality) If $X$ is a nonnegative random variable, then $a\,P(X \ge a) = \mathbb{E}(X)$ exactly when $P(X \in \{0, a\}) = 1$.
3. (Powers of the absolute value) Let $X$ be a random variable and $k$ a natural number. Writing $|X|^k$ for the random variable whose value at $\omega$ is $|X(\omega)|^k$, we have $\{|X| \ge a\} = \{|X|^k \ge a^k\}$, and in $[0, \infty]$
   $$
   a^k\,P(|X| \ge a) \le \mathbb{E}(|X|^k).
   $$
   In particular, if $\mathbb{E}(|X|^k) < \infty$, then $P(|X| \ge a) \le \mathbb{E}(|X|^k)/a^k$.
:::

## 직관

$0$ 이상인 확률변수의 기댓값을 아는 것만으로 큰 값이 나올 확률을 어림할 수 있다는 정리입니다. 반 학생들의 용돈의 평균이 $1$만 원이면, $5$만 원 이상을 받는 학생은 전체의 $5$분의 $1$을 넘을 수 없습니다. 그런 학생들만으로도 평균에 $5$만 원 곱하기 그 비율 이상을 보태는데, 용돈은 음수가 아니어서 나머지 학생들이 평균을 깎아 내리지 못하기 때문입니다. 학생은 결과, 비율은 확률 $P(X \ge a)$, 용돈이 음수가 아니라는 것은 $X$가 $0$ 이상이라는 가정에 해당합니다.

증명도 이 말을 그대로 옮깁니다. $X$를 $X \ge a$인 곳에서는 $a$로, 나머지에서는 $0$으로 깎아 내린 확률변수 $a\chi_E$의 기댓값이 $a\,P(X \ge a)$이고, 기댓값의 단조성으로 이것이 $\mathbb{E}(X)$ 이하입니다. 깎아 내린 것이 $X$ 이하라는 데에서 $X \ge 0$을 씁니다. 그래서 깎은 양이 확률이 양수인 결과에서 모두 $0$일 때, 곧 $X$가 확률 $1$로 $0$이나 $a$일 때만 등호가 됩니다((2)).

$\mathbb{E}(X)$가 실수이고 $a \le \mathbb{E}(X)$이면 어림 $\mathbb{E}(X)/a$가 $1$ 이상이어서 아무것도 알려 주지 않습니다. 어림이 쓸모 있는 것은 $a$가 기댓값보다 클 때입니다. (3)은 $|X|$ 대신 $|X|^k$에 (1)을 쓴 것으로, $|X|^k$의 기댓값이 실수이면 $a$가 커질 때 어림이 $a^k$로 나눈 만큼 빨리 작아집니다.

## 증명

:::idea
$E = \{X \ge a\}$로 두면 모든 결과에서 $a\chi_E \le X$이므로, 기댓값의 단조성으로 $a\,P(E) = \mathbb{E}(a\chi_E) \le \mathbb{E}(X)$이다.
:::

:::hint
$\omega \in E$인 경우와 $\omega \notin E$인 경우로 나누어 $a\chi_E(\omega)$와 $X(\omega)$를 비교해 보세요. 지시확률변수의 기댓값은 그 사건의 확률입니다.
:::

:::hint
(2)는 $Z = X - a\chi_E$가 $0$ 이상이고 $\mathbb{E}(X) = \mathbb{E}(Z) + a\,P(E)$라는 것에서 시작합니다. $\mathbb{E}(Z) = 0$이면 확률이 양수인 결과에서 $Z$가 $0$입니다.
:::

:::proof
[[expectation|기댓값]]의 번호를 "기댓값의 (4)"처럼, [[linearity-of-expectation|기댓값의 선형성]]의 번호를 "선형성의 (3)"처럼, [[properties-of-probability|확률의 기본 성질]]의 번호를 "기본 성질의 (9)"처럼 쓴다. [[discrete-probability-space|이산 확률공간]]의 (1)에 의해 모든 $\omega$에서 $m(\omega) \ge 0$이고 모든 사건의 확률은 $0$ 이상 $1$ 이하인 실수이다. 실수의 계산은 [[real-number-arithmetic]]의 (K1)–(K12)와 뺄셈·나눗셈의 정의를, 부등식은 [[order-properties-of-reals|실수의 순서의 성질]]의 번호를 "순서의 (6)"처럼 쓴다. [[extended-nonnegative-reals]]의 (1)의 (ii)에 의해 $[0, \infty]$의 원소는 실수이거나 $\infty$이고, 그 (2)의 (i)에 의해 두 실수 사이의 $\le$는 실수의 순서와 같으며, 그 항목의 정의에 의해 두 실수의 $[0, \infty]$의 곱과 합은 실수의 곱과 합이다.

$X$가 $0$ 이상인 확률변수일 때 $E = \{X \ge a\}$로 두고, $\omega$에서의 값이 $a\,\chi_E(\omega)$인 확률변수를 $Y$로 쓴다(선형성의 진술의 기호로 $Y = a\chi_E$). [[random-variable-and-its-distribution|확률변수와 그 분포]]의 (7)에 의해 $\chi_E$는 확률변수이고 값은 $0$이나 $1$이다.

**(가) 모든 $\omega \in \Omega$에서 $0 \le Y(\omega) \le X(\omega)$이다.** $\omega \in E$이면 $\chi_E(\omega) = 1$이므로 $Y(\omega) = a$이고, $E$의 정의에 의해 $a \le X(\omega)$이며, $0 < a$이다. $\omega \notin E$이면 $\chi_E(\omega) = 0$이므로 (K9)에 의해 $Y(\omega) = 0$이고, $X$가 $0$ 이상이므로 $0 \le X(\omega)$이다.

**(나) $\mathbb{E}(Y) = a\,P(E)$이다.** $\chi_E$의 값은 $0$이나 $1$이므로 $\chi_E$는 $0$ 이상이고, 기댓값의 (4)에 의해 $\chi_E$의 기댓값이 있으며 $\mathbb{E}(\chi_E) = P(E)$이다. 기댓값의 (1)의 (i)에 의해 이것은 $0$ 이상인 확률변수의 기댓값으로도 같은 실수이다. $a \ge 0$이므로 선형성의 (1)에 의해 $[0, \infty]$에서 $\mathbb{E}(Y) = a\,\mathbb{E}(\chi_E) = a\,P(E)$이고, 이것은 실수의 곱이다.

**1의 증명.** (가)에 의해 $Y$와 $X$는 $0$ 이상이고 모든 $\omega$에서 $Y(\omega) \le X(\omega)$이므로, 선형성의 (3)의 (ii)에 의해 $[0, \infty]$에서 $\mathbb{E}(Y) \le \mathbb{E}(X)$이다. (나)에 의해 이것이 $a\,P(X \ge a) \le \mathbb{E}(X)$이다. $\mathbb{E}(X) < \infty$이면 $\mathbb{E}(X)$는 실수이고 이 부등식은 실수의 부등식이다. 순서의 (6)의 (i)에 의해 $0 < a^{-1}$이므로 그 (4)의 (iii)에 의해 양변에 $a^{-1}$을 곱해 $P(X \ge a) = a^{-1}(a\,P(X \ge a)) \le \mathbb{E}(X)\,a^{-1} = \mathbb{E}(X)/a$이다((K1), (K2), (K6)).

**2의 증명.** $F = \{X \in \{0, a\}\}$로 둔다. $\omega \in \Omega$에서 $X(\omega) \in \{0, a\}$이면 $X(\omega) = Y(\omega)$이다. 실제로 $X(\omega) = a$이면 $a \le a$이므로 $\omega \in E$이고 $Y(\omega) = a$이다. $X(\omega) = 0$이면 $0 < a$이고 순서의 (1)의 (i)에 의해 $a \le 0$이 아니므로 $\omega \notin E$이고 $Y(\omega) = 0$이다.

$P(F) = 1$이라 하자. 기본 성질의 (9)에 의해 $\omega \in \Omega - F$이면 $m(\omega) = 0$이므로, $m(\omega) > 0$인 모든 $\omega$는 $F$의 원소이고 위의 문단에 의해 $X(\omega) = Y(\omega)$이다. 기댓값의 (5)의 첫 문장에 의해 $P(X = Y) = 1$이고, $X$와 $Y$가 $0$ 이상이므로 그 둘째 문장에 의해 $\mathbb{E}(X) = \mathbb{E}(Y)$이다. (나)에 의해 $\mathbb{E}(X) = a\,P(X \ge a)$이다.

거꾸로 $a\,P(E) = \mathbb{E}(X)$라 하자. $\omega$에서의 값이 $X(\omega) - Y(\omega)$인 확률변수를 $Z$로 쓴다(선형성의 진술의 기호로 $Z = X - Y$). (가)와 순서의 (3)의 (i)에 의해 $Z$는 $0$ 이상이다. 모든 $\omega$에서 $Z(\omega) + Y(\omega) = X(\omega)$이므로, [[joint-distribution|결합분포와 주변분포]]의 (4)의 확률변수 $Z + Y$는 함수로서 $X$와 같고, 선형성의 (1)과 (나)에 의해 $[0, \infty]$에서
$$
\begin{aligned}
\mathbb{E}(X) &= \mathbb{E}(Z) + \mathbb{E}(Y) \\
&= \mathbb{E}(Z) + a\,P(E)
\end{aligned}
$$
이다. $\mathbb{E}(Z) = \infty$이면 $[0, \infty]$의 덧셈의 정의에 의해 오른쪽이 $\infty$인데 가정에 의해 왼쪽 $\mathbb{E}(X)$는 실수 $a\,P(E)$이므로 [[extended-nonnegative-reals]]의 (1)의 (ii)에 어긋난다. 따라서 $\mathbb{E}(Z)$는 실수이고, 실수의 등식 $a\,P(E) = \mathbb{E}(Z) + a\,P(E)$의 양변에서 $a\,P(E)$를 빼면 $\mathbb{E}(Z) = 0$이다. 기댓값의 (1)의 (ii)에 의해 $m(\omega) > 0$인 모든 $\omega$에서 $Z(\omega) = 0$, 곧 $X(\omega) = Y(\omega)$이다. 이런 $\omega$에서 $Y(\omega)$는 $a$나 $0$이므로 $X(\omega) \in \{0, a\}$이고 $\omega \in F$이다. 그래서 $\omega \in \Omega - F$이면 $m(\omega) > 0$이 아니고, $m(\omega) \ge 0$이므로 $m(\omega) = 0$이다. 기본 성질의 (9)에 의해 $P(F) = 1$이다.

**3의 증명.** $X$를 확률변수, $k$를 자연수라 하고 $\omega \in \Omega$라 하자. [[absolute-value|절댓값]]의 정의에 의해 $0 \le |X(\omega)|$이고, $0 < a$이다. $a \le |X(\omega)|$이면 [[power-of-a-real-number]]의 (6)의 (ii)에 의해 $a^k \le |X(\omega)|^k$이다. 거꾸로 $a^k \le |X(\omega)|^k$이면 $k \ge 1$이므로 그 (6)의 (iii)에 의해 $a \le |X(\omega)|$이다. 그래서 두 사건은 같은 원소를 갖고 $\{|X| \ge a\} = \{|X|^k \ge a^k\}$이다. 그 (6)의 (i)에 의해 $|X|^k$는 $0$ 이상인 확률변수이고 $a^k$는 양의 실수이므로, $|X|^k$와 $a^k$에 (1)을 쓰면 $a^k\,P(|X|^k \ge a^k) \le \mathbb{E}(|X|^k)$이고, 두 사건이 같으므로 이것이 둘째 부등식이다. 마지막 문장은 (1)의 둘째 문장을 같은 방법으로 쓴 것이다.
:::

## 예시와 반례

:::example[네 값을 갖는 확률변수에서 어림과 정확한 확률]
$\Omega = \{0, 1, 2, 3\}$이고 $m(0) = 1/2$, $m(1) = 1/4$, $m(2) = m(3) = 1/8$이라 합시다. 값이 모두 $0$ 이상이고 합이 $1$이므로 [[discrete-probability-space|이산 확률공간]]의 (3)에 의해 이산 확률공간입니다. $X(\omega) = \omega$로 두면 [[expectation|기댓값]]의 (3)의 (iii)에 의해
$$
\begin{aligned}
\mathbb{E}(X) &= 0 \cdot \tfrac{1}{2} + 1 \cdot \tfrac{1}{4} + 2 \cdot \tfrac{1}{8} + 3 \cdot \tfrac{1}{8} \\
&= \tfrac{7}{8}
\end{aligned}
$$
입니다. (1)은 $P(X \ge 2) \le 7/16$, $P(X \ge 3) \le 7/24$를 주고, 실제 값은 $P(X \ge 2) = 1/4$, $P(X \ge 3) = 1/8$입니다. $a = 1/2$이면 어림이 $7/4$로 $1$보다 커서 쓸모가 없습니다.

같은 $X$에서 $\mathbb{E}(|X|^2) = 0 + \tfrac{1}{4} + \tfrac{4}{8} + \tfrac{9}{8} = \tfrac{15}{8}$이므로, (3)에 $k = 2$를 넣으면 $P(X \ge 3) \le 15/72 = 5/24$로 (1)의 $7/24$보다 좋은 어림이 나옵니다. 그러나 $a = 2$에서는 (3)이 $15/32$를 주어 (1)의 $7/16 = 14/32$보다 나쁩니다. $X$가 $0$ 이상이므로 여기서 $\{|X| \ge a\} = \{X \ge a\}$입니다.
:::

:::example[등호가 되는 두 값의 확률변수]
$\Omega = \{1, 2\}$이고 $m(1) = 4/5$, $m(2) = 1/5$이며 $X(1) = 0$, $X(2) = 4$라 합시다. $\mathbb{E}(X) = 4 \cdot 1/5 = 4/5$이고 $a = 4$이면 $a\,P(X \ge 4) = 4 \cdot 1/5 = 4/5$이어서 (1)이 등호입니다. (2)가 말하는 대로 $X$의 값은 $0$과 $a$뿐입니다. 같은 $X$에서 $a = 2$이면 $2\,P(X \ge 2) = 2/5 < 4/5$이고, 이때 $P(X \in \{0, 2\}) = 4/5 \ne 1$입니다.
:::

:::counterexample[값이 −10 과 10 인 확률변수]
$\Omega = \{1, 2\}$ 위의 [[uniform-distribution|균등 분포]]에서 $X(1) = -10$, $X(2) = 10$이라 합시다. $\Omega$가 유한하므로 기댓값의 (3)의 (iii)에 의해 기댓값이 있고 $\mathbb{E}(X) = -10 \cdot \tfrac{1}{2} + 10 \cdot \tfrac{1}{2} = 0$입니다. 그런데 $P(X \ge 10) = 1/2$이어서 $10\,P(X \ge 10) = 5 > 0 = \mathbb{E}(X)$입니다. 이 $X$는 $0$ 이상이 아니어서 (1)의 가정을 만족하지 않습니다. 음수인 값이 기댓값을 깎아 내리기 때문입니다. 같은 $X$에 (3)을 $k = 1$로 쓰면 $\mathbb{E}(|X|) = 10$이므로 $P(|X| \ge 10) = 1 \le 10/10$이 맞습니다.
:::

## 확인 질문

:::check[$\mathbb{E}(X) = 2$인 $0$ 이상인 확률변수에서 $P(X \ge 5)$가 가질 수 있는 가장 큰 값은?]
$2/5$입니다. (1)에 의해 언제나 $P(X \ge 5) \le 2/5$입니다. $\Omega = \{1, 2\}$, $m(1) = 3/5$, $m(2) = 2/5$, $X(1) = 0$, $X(2) = 5$이면 $\mathbb{E}(X) = 5 \cdot 2/5 = 2$이고 $P(X \ge 5) = 2/5$입니다. (2)에 의해 이 값에 이르는 확률변수는 확률 $1$로 $0$이나 $5$인 것뿐입니다.
:::

:::check[$0$ 이상인 확률변수 $X$가 $\mathbb{E}(X) = 1$이고 $P(X \ge 4) = 1/2$일 수 있는가?]
없습니다. 그러면 $4\,P(X \ge 4) = 2$인데 (1)에 의해 이것은 $\mathbb{E}(X) = 1$ 이하여야 합니다.
:::
