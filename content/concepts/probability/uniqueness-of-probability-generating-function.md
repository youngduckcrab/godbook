---
title: 확률 생성함수가 분포를 정한다
title_en: The Probability Generating Function Determines the Distribution
aliases: [확률 생성함수의 유일성, 생성함수의 유일성, uniqueness of the probability generating function, probability generating function determines the distribution]
kind: theorem
field: probability
msc: ["60E10"]
level: undergrad
summary: 값이 0 이상인 정수인 확률변수 X 의 확률 생성함수 h_X 를 열린구간 (−1, 1) 로 제한한 함수는 무한 번 미분가능하고 P(X = k) 는 그 k계 도함수의 0 에서의 값을 k! 로 나눈 것이다. 0 둘레에서 h_X 와 합이 같은 멱급수의 계수는 P(X = k) 이고, 두 확률변수가 같은 분포를 갖는 것은 정확히 0 둘레의 어떤 열린구간에서 확률 생성함수가 같을 때이다.
requires: [set, subset, function, interval, real-valued-function, real-number-arithmetic, order-properties-of-reals, absolute-value, power-of-a-real-number, series-indexed-from-zero, power-series, radius-of-convergence, power-series-examples, uniqueness-of-power-series-coefficients, higher-derivative, derivatives-of-power-series, factorial-from-zero, discrete-probability-space, uniform-distribution, random-variable-and-its-distribution, probability-generating-function]
proof: full
sources:
  - ref: grinstead-snell-introduction-to-probability
    loc: 10.1절 Generating Functions for Discrete Distributions, 소절 Moment Problem 의 Theorem 10.1 과 그 뒤 문단 (p.368–369), 소절 Ordinary Generating Functions 의 첫 세 문단과 p(j) = h^{(j)}(0)/j! (p.369), 그 뒤의 예 (p.370), Example 10.6 (p.372); 10.1절 연습문제 1(f), 3, 4, 5 (p.374–375); 10.2절 Branching Processes 의 Example 10.11 (p.384)
    checked: original
    note: "출처 Theorem 10.1(p.368)은 값이 유한 개인 이산 확률변수에서 분포와 적률생성함수가 서로를 정한다고 진술하고, 뒤 문단(p.369)은 값이 유한 개라는 가정을 빼면 결론이 반드시 참은 아니라고 적는다. 이어 소절 Ordinary Generating Functions(p.369)는 값이 0 부터 n 까지의 정수인 경우에 'we can prove this theorem in a simpler way' 라 하고, 보통 생성함수 h 에서 테일러 공식으로 p(j) = h^{(j)}(0)/j! 를 읽는다. 이 항목의 (1)이 그 식이다. 출처는 이 식을 값이 유한 개인 경우에 적는다. 이 항목은 값이 0 이상인 정수인 확률변수 전체에서, h_X 를 (−1, 1) 로 제한한 함수의 도함수로 (1)을 진술하고 급수와 멱급수 강의의 멱급수의 도함수 정리로 증명한다. 출처 Example 10.6(p.372)은 h_Z(z) = p²/(1 − qz)² 를 급수 p² Σ (k + 1)q^k z^k 로 전개하고 'even though h(z) is not a polynomial in this case' 계수에서 p_Z(j) 를 읽는다. 이 항목의 (2)가 그 읽기를 값이 무한히 많은 경우에 정당화한다. (2)와 (3)의 (iii)에서 (i)을 얻는 것은 급수와 멱급수 강의의 멱급수 계수의 유일성으로 증명한다. 출처 p.370 의 예는 적률에서 h(z) = 1/4 + z/2 + z²/4 를 얻고 'X must have range {0, 1, 2}' 라 하며 계수에서 분포를 읽는다. 예시 '다항식 꼴의 확률 생성함수에서 분포 읽기'는 그 예와 출처 10.1절 연습문제 3(d)(h(z) 에서 p0, p1, p2 를 구하기)와 같은 발상이다. 반례 '두 점에서 값이 같은 두 확률 생성함수'는 출처 10.1절 연습문제 5(p.374–375)가 첫째·둘째 적률이 같고 분포가 다른 두 분포를 주는 것과 같은 발상(일부의 정보로는 분포가 정해지지 않는다)이다. 거꾸로 출처 10.1절 연습문제 4(p.374)는 {0, 1, 2} 위의 분포는 처음 두 적률로 정해진다는 것을 h(z) 로 보이게 한다. 확인 질문 '$|z| < 1$에서 $h_X(z) = 3/(4 - z)$이면 $P(X = 2)$는?'은 출처 Example 10.6(p.372)과 10.1절 연습문제 1(f)(p(j) = 2/3^{j+1})의 기하분포의 생성함수와 같은 발상이며, 출처 Example 10.11(p.384)은 거꾸로 p_k = bc^{k−1} 꼴의 분포에서 h(z) 의 닫힌 꼴 1 − b/(1 − c) + bz/(1 − cz) 를 얻는다. 확인 질문 '$h_X$를 $(-1, 1)$로 제한한 함수 $g$에서 $g''(0) = 1/2$이면 $P(X = 2)$는?'은 출처 p.369 의 식 p(j) = h^{(j)}(0)/j! 를 j = 2 에 쓴 것이다."
status: reviewed
review_note: "2026-12-03 자기 검토와 지휘자 확인(Grinstead–Snell Example 10.5 의 X/Z 오식 원문 대조, 계수 유일성 (2) 의 점열 꼴 대조). 독립 검토 없음."
added: 2026-12-03
---

:::statement
이산 확률공간과 그 확률은 [[discrete-probability-space|이산 확률공간]]의 것이고, 확률변수, 함수가 정하는 사건, 같은 분포를 갖는다는 [[random-variable-and-its-distribution|확률변수와 그 분포]]의 것이다. $\mathbb{Z}_{\ge 0}$, $X$의 멱급수, 확률 생성함수 $h_X$는 [[probability-generating-function|확률 생성함수]]의 것이다. 멱급수, 실수 $z$에서의 수렴과 합은 [[power-series]]의 것이다. 열린구간 $(-1, 1)$은 [[interval]]의 것이고, 실함수의 제한 $g|_J$는 [[real-valued-function]]의 것이다. 무한 번 미분가능, $k$계 도함수 $g^{(k)}$와 한 점에서의 값 $g^{(k)}(0)$은 [[higher-derivative]]의 것이고, $0$ 이상인 정수의 계승 $k!$은 [[factorial-from-zero]]의 것이다.

아래에서 $(\Omega, m)$은 이산 확률공간이고 $P$는 그 확률이며, $X$는 $(\Omega, m)$ 위의 확률변수이고 $X(\Omega) \subseteq \mathbb{Z}_{\ge 0}$이다. 또 $(\Omega', m')$은 이산 확률공간이고 $P'$은 그 확률이며, $Y$는 $(\Omega', m')$ 위의 확률변수이고 $Y(\Omega') \subseteq \mathbb{Z}_{\ge 0}$이다. $h_Y$는 $P'$으로 정한 $Y$의 확률 생성함수이다. $(\Omega', m')$은 $(\Omega, m)$과 같아도 된다.

1. (도함수로 계수 읽기) $g = h_X|_{(-1, 1)}$로 두자. $g$는 무한 번 미분가능하고, $0$ 이상인 모든 정수 $k$에서
   $$
   P(X = k) = \frac{g^{(k)}(0)}{k!}
   $$
   이다. 여기서 $\dfrac{g^{(k)}(0)}{k!}$은 $g^{(k)}(0)\,(k!)^{-1}$이다.
2. (같은 합을 갖는 멱급수) $\delta$가 $0 < \delta \le 1$인 실수이고 $(c_k)_{k \ge 0}$이 0부터 번호가 붙은 수열이라 하자. $|z| < \delta$인 모든 실수 $z$에서 중심이 $0$이고 계수가 $(c_k)_{k \ge 0}$인 멱급수가 $z$에서 수렴하고 그 합이 $h_X(z)$이면, $0$ 이상인 모든 정수 $k$에서 $c_k = P(X = k)$이다.
3. (분포의 판정) 다음 셋은 서로 동치이다.
   - (i) $X$와 $Y$는 같은 분포를 갖는다.
   - (ii) $h_X = h_Y$이다.
   - (iii) $0 < \delta \le 1$인 실수 $\delta$가 있어 $|z| < \delta$인 모든 실수 $z$에서 $h_X(z) = h_Y(z)$이다.
:::

:::english
Discrete probability spaces and their probabilities are as in the entry on discrete probability spaces, and random variables, the events determined by a function, and being identically distributed are as in the entry on random variables and their distributions. $\mathbb{Z}_{\ge 0}$, the power series of $X$ and the probability generating function $h_X$ are as in the entry on probability generating functions. Power series and their convergence and sum at a real number $z$ are as in the entry on power series. The open interval $(-1, 1)$ is as in the entry on intervals, and the restriction $g|_J$ of a real-valued function is as in the entry on real-valued functions. Infinite differentiability, the $k$th derivative $g^{(k)}$ and its value $g^{(k)}(0)$ at a point are as in the entry on higher derivatives, and the factorial $k!$ of an integer $k \ge 0$ is as in the entry on factorials from zero.

Below, $(\Omega, m)$ is a discrete probability space with probability $P$, and $X$ is a random variable on $(\Omega, m)$ with $X(\Omega) \subseteq \mathbb{Z}_{\ge 0}$. Also $(\Omega', m')$ is a discrete probability space with probability $P'$, and $Y$ is a random variable on $(\Omega', m')$ with $Y(\Omega') \subseteq \mathbb{Z}_{\ge 0}$; $h_Y$ is the probability generating function of $Y$ defined using $P'$. $(\Omega', m')$ may be the same as $(\Omega, m)$.

1. (Reading coefficients from derivatives) Let $g = h_X|_{(-1, 1)}$. Then $g$ is infinitely differentiable, and for every integer $k \ge 0$
   $$
   P(X = k) = \frac{g^{(k)}(0)}{k!}.
   $$
   Here $\dfrac{g^{(k)}(0)}{k!}$ means $g^{(k)}(0)\,(k!)^{-1}$.
2. (Power series with the same sum) Let $\delta$ be a real number with $0 < \delta \le 1$ and let $(c_k)_{k \ge 0}$ be a sequence indexed from zero. If for every real number $z$ with $|z| < \delta$ the power series with center $0$ and coefficients $(c_k)_{k \ge 0}$ converges at $z$ with sum $h_X(z)$, then $c_k = P(X = k)$ for every integer $k \ge 0$.
3. (Criterion for identical distribution) The following three are equivalent.
   - (i) $X$ and $Y$ are identically distributed.
   - (ii) $h_X = h_Y$.
   - (iii) There is a real number $\delta$ with $0 < \delta \le 1$ such that $h_X(z) = h_Y(z)$ for every real number $z$ with $|z| < \delta$.
:::

## 직관

확률 생성함수는 분포의 목록 $P(X = 0), P(X = 1), \dots$을 계수로 담은 함수입니다. 이 정리는 그 함수에서 목록을 되찾을 수 있다는 것입니다. 상자에 물건을 넣고 봉인했는데, 상자의 모양만 보고도 안에 든 것을 하나도 빠짐없이 알 수 있는 것과 비슷합니다. 비유와 맞아떨어지는 곳은 "상자의 모양"이 $0$ 둘레의 아무리 좁은 구간에서의 값이어도 된다는 것입니다((3)의 (iii)). 계수를 읽는 방법은 두 가지입니다. $0$에서 $k$번 미분해 $k!$로 나누거나((1)), $h_X$를 멱급수 꼴로 적어 $z^k$의 계수를 읽습니다((2)).

(3)의 (iii)은 $0$ 둘레의 열린구간 전체에서 값이 같다고 가정합니다. 몇 개의 점에서 값이 같다는 것만으로는 분포가 같다고 할 수 없습니다. 두 점에서 값이 같고 분포가 다른 두 확률변수가 있습니다(아래 반례). 특히 모든 확률 생성함수가 $z = 1$에서 값 $1$을 가지므로 $h_X(1)$은 분포에 대해 아무것도 알려 주지 않습니다.

## 증명

:::idea
확률 생성함수는 $(-1, 1)$에서 멱급수가 나타내는 함수와 같으므로, 멱급수의 도함수 공식과 멱급수 계수의 유일성을 그대로 쓴다. $\mathbb{Z}_{\ge 0}$ 밖의 값에서는 두 확률이 모두 $0$이다.
:::

:::proof
$0$ 이상인 정수 $k$마다 $p_k = P(X = k)$로 쓰면 $(p_k)_{k \ge 0}$은 $X$의 멱급수의 계수이다.

**(1)의 증명.** [[probability-generating-function|확률 생성함수]]의 (2)에 의해 [[radius-of-convergence]]의 (7)의 (i)의 두 경우 가운데 하나가 성립하여 $X$의 멱급수의 집합 $I$가 정해지고, $(-1, 1) \subseteq I$이며, $X$의 멱급수가 $I$ 위에 나타내는 함수 $f$는 $[-1, 1] \cap I$의 모든 $z$에서 $h_X(z) = f(z)$를 만족한다. [[interval]]의 정의에 의해 $(-1, 1) \subseteq [-1, 1]$이므로 $(-1, 1)$의 모든 $z$에서 $g(z) = h_X(z) = f(z) = f|_{(-1, 1)}(z)$이고, [[real-valued-function]]의 (2), (6)에 의해 $g = f|_{(-1, 1)}$이다.

[[derivatives-of-power-series]]의 (3)에 의해 $f$는 무한 번 미분가능하고, 그 (4)에 의해 $0$ 이상인 모든 정수 $k$에서 $f^{(k)}(0) = k!\,p_k$이다(중심이 $0$이다). $(-1, 1)$은 구간이고 $I$의 부분집합이므로 [[higher-derivative]]의 (5)에 의해 $g = f|_{(-1, 1)}$도 무한 번 미분가능하고, $0$ 이상인 모든 정수 $k$에서 $g^{(k)} = f^{(k)}|_{(-1, 1)}$이다. $0 \in (-1, 1)$이므로 $g^{(k)}(0) = f^{(k)}(0) = k!\,p_k$이다. [[factorial-from-zero]]의 (3)에 의해 $k! \ne 0$이므로 양변에 $(k!)^{-1}$을 곱하면 $p_k = g^{(k)}(0)\,(k!)^{-1}$이다.

**(2)의 증명.** $z$가 $|z| < \delta$인 실수라 하자. $\delta \le 1$이므로 $|z| < 1$이고, [[absolute-value]]의 (7)에 의해 $-1 < z < 1$이어서 $z \in [-1, 1]$이다. 따라서 확률 생성함수의 정의에 의해 $X$의 멱급수는 $z$에서 수렴하고 그 합은 $h_X(z)$이다. 가정에 의해 계수가 $(c_k)_{k \ge 0}$인 멱급수도 $z$에서 수렴하고 그 합은 $h_X(z)$이다. 두 멱급수는 중심이 모두 $0$이고 $|z - 0| < \delta$인 모든 실수 $z$에서 수렴하며 합이 같으므로, [[uniqueness-of-power-series-coefficients]]의 (4)에 의해 $0$ 이상인 모든 정수 $k$에서 $c_k = p_k$이다.

**(3)의 증명.** (i)이면 (ii): [[probability-generating-function|확률 생성함수]]의 (3)이다.

(ii)이면 (iii): $\delta = 1$로 둔다. $|z| < 1$인 실수 $z$는 위와 같이 $[-1, 1]$의 원소이고, $h_X = h_Y$이므로 $h_X(z) = h_Y(z)$이다.

(iii)이면 (i): $\delta$를 (iii)의 수라 하고, $0$ 이상인 정수 $k$마다 $c_k = P'(Y = k)$로 두자. $(c_k)_{k \ge 0}$은 $Y$의 멱급수의 계수이다. $|z| < \delta$인 실수 $z$는 위와 같이 $[-1, 1]$의 원소이므로 $Y$의 멱급수는 $z$에서 수렴하고 그 합은 $h_Y(z) = h_X(z)$이다. 따라서 (2)에 의해 $0$ 이상인 모든 정수 $k$에서 $P'(Y = k) = c_k = P(X = k)$이다.

이제 $x$가 $\mathbb{Z}_{\ge 0}$에 들지 않는 실수라 하자. $X(\Omega) \subseteq \mathbb{Z}_{\ge 0}$이므로 $x \notin X(\Omega)$이고, $Y(\Omega') \subseteq \mathbb{Z}_{\ge 0}$이므로 $x \notin Y(\Omega')$이다. [[random-variable-and-its-distribution|확률변수와 그 분포]]의 (1)을 두 확률변수에 쓰면 $P(X = x) = 0 = P'(Y = x)$이다. 그러므로 모든 실수 $x$에서 $P(X = x) = P'(Y = x)$이고, 같은 분포의 정의($S = \mathbb{R}$)에 의해 $X$와 $Y$는 같은 분포를 갖는다.
:::

## 예시와 반례

:::example[다항식 꼴의 확률 생성함수에서 분포 읽기]
확률변수 $X$에 대해 $X(\Omega) \subseteq \mathbb{Z}_{\ge 0}$이고, 모든 $z \in [-1, 1]$에서
$$
h_X(z) = \frac{2 + z^3}{3}
$$
이라는 것만 안다고 합시다. $c_0 = 2/3$, $c_3 = 1/3$이고 그 밖의 $0$ 이상인 정수 $k$에서 $c_k = 0$인 0부터 번호가 붙은 수열을 잡습니다. $4$ 이상인 모든 $k$에서 $c_k = 0$이므로 [[power-series-examples|멱급수의 예]]의 (7)을 $N = 4$에 쓰면, 중심이 $0$이고 계수가 $(c_k)_{k \ge 0}$인 멱급수는 모든 실수 $z$에서 수렴하고 그 합은
$$
\sum_{k=0}^{3} c_k z^k = \frac{2}{3} + \frac{1}{3} z^3 = \frac{2 + z^3}{3}
$$
입니다. 따라서 $|z| < 1$인 모든 $z$에서 그 합은 $h_X(z)$이고, (2)를 $\delta = 1$에 쓰면 $P(X = 0) = 2/3$, $P(X = 3) = 1/3$이며 그 밖의 $0$ 이상인 정수 $k$에서 $P(X = k) = 0$입니다. 표본공간이 무엇이었는지, $X$가 어떤 함수였는지는 몰라도 분포는 이렇게 하나로 정해집니다.

(1)로 확인해 볼 수도 있습니다. $(-1, 1)$에서 $g(z) = \tfrac23 + \tfrac13 z^3$이므로 [[higher-derivative]]의 (8)의 (iii)과 (5)에 의해 $g^{(3)}(0) = 3! \cdot \tfrac13 = 2$이고, $g^{(3)}(0)/3! = 2/6 = 1/3 = P(X = 3)$입니다.
:::

:::counterexample[두 점에서 값이 같은 두 확률 생성함수]
$\Omega = \{0, 2\}$ 위의 [[uniform-distribution|균등 확률공간]]에서 $X(\omega) = \omega$로 두면 $P(X = 0) = P(X = 2) = 1/2$이고, $X(\Omega) \subseteq \{0, 1, 2\}$이므로 [[probability-generating-function|확률 생성함수]]의 (4)에 의해 $z \in [-1, 1]$에서 $h_X(z) = (1 + z^2)/2$입니다. 같은 공간에서 모든 $\omega$에 $Y(\omega) = 0$으로 두면 [[random-variable-and-its-distribution|확률변수와 그 분포]]의 (8)에 의해 $P(Y = 0) = 1$이고, $Y(\Omega) \subseteq \{0\}$이므로 확률 생성함수의 (4)를 $n = 0$에 쓰면 $h_Y(z) = P(Y = 0)\,z^0 = 1$입니다.

$z = 1$과 $z = -1$에서 $h_X(z) = (1 + 1)/2 = 1 = h_Y(z)$입니다. 그러나 $P(X = 0) = 1/2 \ne 1 = P(Y = 0)$이므로 $X$와 $Y$는 같은 분포를 갖지 않습니다. 실제로 $h_X(z) = h_Y(z)$인 것은 $z^2 = 1$일 때뿐이므로 $[-1, 1]$에서 값이 같은 점은 $z = 1$과 $z = -1$뿐이고, $z = 0$에서 $h_X(0) = 1/2 \ne 1 = h_Y(0)$이므로 $0$ 둘레의 어떤 열린구간에서도 두 함수는 같지 않습니다. (3)의 (iii)의 "$|z| < \delta$인 모든 $z$"를 "몇 개의 점"으로 바꾸면 결론이 깨집니다.
:::

## 확인 질문

:::check[$|z| < 1$에서 $h_X(z) = 3/(4 - z)$이면 $P(X = 2)$는?]
$3/64$입니다. $|z| < 1$이면 $|z/4| < 1$이고 $\dfrac{3}{4 - z} = \dfrac{3/4}{1 - z/4}$이므로, [[series-indexed-from-zero]]의 (13)의 (ii)와 [[power-of-a-real-number]]의 (2)의 (iii)에 의해
$$
\frac{3}{4 - z} = \sum_{k=0}^{\infty} \frac{3}{4} \Bigl(\frac{1}{4}\Bigr)^{k} z^k
$$
입니다. 곧 계수가 $c_k = \tfrac34 (\tfrac14)^k$인 멱급수가 $|z| < 1$에서 수렴하고 그 합이 $h_X(z)$이므로, (2)를 $\delta = 1$에 쓰면 $P(X = k) = \tfrac34 (\tfrac14)^k$이고 $P(X = 2) = \tfrac34 \cdot \tfrac1{16} = \tfrac{3}{64}$입니다.
:::

:::check[$h_X$를 $(-1, 1)$로 제한한 함수 $g$에서 $g''(0) = 1/2$이면 $P(X = 2)$는?]
$1/4$입니다. [[higher-derivative]]에서 $g''$는 $g^{(2)}$이고 $2! = 2$이므로, (1)에 의해 $P(X = 2) = g^{(2)}(0)/2! = (1/2)/2 = 1/4$입니다.
:::
