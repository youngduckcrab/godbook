---
title: 기댓값의 옌센 부등식
title_en: Jensen's Inequality for Expectations
aliases: [확률변수의 옌센 부등식, 옌센 부등식의 확률 꼴, Jensen's inequality for random variables, Jensen inequality for expected value]
kind: theorem
field: real-analysis
msc: ["26D15", "60E15"]
level: undergrad
summary: 이산 확률공간에서 확률변수의 값이 구간에 들고 기댓값이 있으면 그 기댓값도 구간에 든다. 구간 위의 볼록함수를 합성하면, 합성한 확률변수의 기댓값은 기댓값에서의 함숫값 이상이다. 순볼록이면 등호는 확률변수가 확률 1로 상수일 때만 성립한다.
requires: [real-number-arithmetic, real-order-axioms, order-properties-of-reals, absolute-value, power-of-a-real-number, real-power, interval, laws-of-logarithm, extended-nonnegative-reals, sum-over-a-finite-set, sum-of-nonnegative-terms-over-a-set, uniform-distribution, discrete-probability-space, random-variable-and-its-distribution, geometric-distribution, expectation, linearity-of-expectation, expectations-of-standard-distributions, variance, convex-function, slope-inequalities-for-convex-functions, convexity-by-derivatives, jensen-inequality]
proof: full
sources:
  - ref: mathlib4-convexity
    loc: "Mathlib/Analysis/Convex/Integral.lean:54 (Convex.integral_mem), 194 (ConvexOn.map_integral_le), 263 (StrictConvexOn.ae_eq_const_or_map_average_lt)"
    checked: original
    note: "출처는 일반 확률측도(263 의 정리는 유한측도와 평균)와 바나흐 공간의 볼록집합에서 진술하고, 집합이 닫혀 있고 함수가 연속이며 합성한 함수까지 적분가능하다고 가정한다. 이 항목은 이산 확률공간과 구간으로 좁히는 대신 구간이 닫혔다거나 f 가 연속이라고 가정하지 않는다. (1)의 첫 문장은 Convex.integral_mem, (3)은 ConvexOn.map_integral_le, (4)는 StrictConvexOn.ae_eq_const_or_map_average_lt 와 견줄 수 있다."
  - ref: habring-convex-optimization
    loc: "2.2절 convex functions, Theorem 2.12 (Jensen) (p.21)"
    checked: original
    note: "출처의 옌센 부등식은 유한 개의 점에 대한 것이다. 이 항목의 확인 질문 '유한 개의 점에 대한 옌센 부등식을 (3)에서 얻을 수 있는가?'가 V 가 실수 전체인 경우의 그 부등식을 다룬다."
status: reviewed
added: 2026-12-22
review_note: "2026-12-22 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-22
---

:::statement
$(\Omega, m)$은 [[discrete-probability-space|이산 확률공간]]이고 $P$는 그 확률이다. 기댓값 $\mathbb{E}$, 기댓값이 있다는 것, $|X|$, $X^+$, $X^-$, $P(X = Y)$는 [[expectation|기댓값]]의 것이고, $P(X = c)$는 [[random-variable-and-its-distribution|확률변수와 그 분포]]의 것이다. 볼록, 순볼록, 오목은 [[convex-function|볼록함수]]의 것이다. $I$는 [[interval|구간]]이고 $f : I \to \mathbb{R}$는 함수이며, $X$는 모든 $\omega \in \Omega$에서 $X(\omega) \in I$이고 기댓값이 있는 확률변수이다. $\mu = \mathbb{E}(X)$로 두고, $\omega$에서의 값이 $f(X(\omega))$인 확률변수를 $f(X)$로 쓴다.

다음이 성립한다.

1. (평균은 구간에 든다) $\mu \in I$이다. $a < \mu < b$인 $a, b \in I$가 없으면 $P(X = \mu) = 1$이다.
2. (음의 부분) $f$가 볼록이면 $\mathbb{E}(f(X)^-) < \infty$이다. 따라서 $f(X)$의 기댓값이 있는 것은 정확히 $\mathbb{E}(f(X)^+) < \infty$일 때이다.
3. (**기댓값의 옌센 부등식**) $f$가 볼록이고 $f(X)$의 기댓값이 있으면
   $$
   f(\mathbb{E}(X)) \le \mathbb{E}(f(X))
   $$
   이다. $f$가 오목이고 $f(X)$의 기댓값이 있으면 $\mathbb{E}(f(X)) \le f(\mathbb{E}(X))$이다.
4. (등호) $f$가 순볼록이고 $f(X)$의 기댓값이 있으면, (3)의 부등식이 등호로 성립하는 것은 정확히 $P(X = \mu) = 1$일 때이다.
:::

:::english
Let $(\Omega, m)$ be a discrete probability space and $P$ its probability. The expected value $\mathbb{E}$, having an expected value, $|X|$, $X^+$, $X^-$ and $P(X = Y)$ are as in the entry on expected values, and $P(X = c)$ is as in the entry on random variables and their distributions. Convex, strictly convex and concave are as in the entry on convex functions. Let $I$ be an interval, $f : I \to \mathbb{R}$ a function, and $X$ a random variable that has an expected value and satisfies $X(\omega) \in I$ for all $\omega \in \Omega$. Put $\mu = \mathbb{E}(X)$, and write $f(X)$ for the random variable whose value at $\omega$ is $f(X(\omega))$.

The following hold.

1. (The mean lies in the interval) $\mu \in I$. If there are no $a, b \in I$ with $a < \mu < b$, then $P(X = \mu) = 1$.
2. (The negative part) If $f$ is convex, then $\mathbb{E}(f(X)^-) < \infty$. Hence $f(X)$ has an expected value exactly when $\mathbb{E}(f(X)^+) < \infty$.
3. (**Jensen's inequality for expectations**) If $f$ is convex and $f(X)$ has an expected value, then
   $$
   f(\mathbb{E}(X)) \le \mathbb{E}(f(X)).
   $$
   If $f$ is concave and $f(X)$ has an expected value, then $\mathbb{E}(f(X)) \le f(\mathbb{E}(X))$.
4. (Equality) If $f$ is strictly convex and $f(X)$ has an expected value, equality holds in (3) exactly when $P(X = \mu) = 1$.
:::

## 직관

평균 $\mu$에서 그래프에 받침 직선을 하나 긋습니다. 그래프는 이 직선보다 아래로 내려가지 않으므로 $f(X)$의 값은 늘 직선에서 읽은 값 이상입니다. 직선에서 읽은 값의 평균은 어떻게 될까요? 일차식의 평균은 평균에서의 일차식의 값이므로 $f(\mu)$입니다. 그래서 $f(X)$의 평균은 $f(\mu)$ 이상입니다.

유한 개의 점에 대한 [[jensen-inequality|옌센 부등식]]은 점의 개수에 대한 귀납법으로 증명했지만, 결과가 무한히 많으면 귀납법이 끝에 닿지 않습니다. 받침 직선은 결과의 개수와 상관없이 한 번에 부등식을 줍니다.

받침 직선은 구간의 끝점에서는 없을 수도 있습니다. 그런데 평균이 끝점이면 값이 모두 한쪽에 몰려 있으므로, 양의 확률을 갖는 결과에서는 값이 모두 그 끝점입니다. (1)의 둘째 문장이 이것입니다.

## 증명

:::idea
$a < \mu < b$인 $a, b \in I$가 있으면 $\mu$에서의 받침 직선에 $X(\omega)$를 넣고 기댓값을 잡는다. 그런 $a$, $b$가 없으면 $X$는 확률 $1$로 $\mu$이다.
:::

:::hint
$X$의 값이 모두 $\mu$ 이상이면 $X - \mu$는 $0$ 이상이고 기댓값이 $0$이다. 무엇을 알 수 있는가?
:::

:::hint
받침 직선의 부등식 $f(\mu) + s(X(\omega) - \mu) \le f(X(\omega))$에서 $f(X)$의 음의 부분을 $|X - \mu|$로 눌러 보라.
:::

:::proof
"기댓값 (n)"은 [[expectation|기댓값]]의 번호, "선형성 (n)"은 [[linearity-of-expectation|기댓값의 선형성]]의 번호이다. 선형성 (2)에 의해 $X - \mu$의 기댓값이 있고 그 값은 $0$이다. $m(\omega) > 0$인 $\omega$를 이 증명에서만 양의 결과라 부른다. $P(\Omega) = 1$이므로 이산 확률공간의 (2)에 의해 양의 결과가 있다.

**(1).** 먼저 다음을 보인다.

(★) 모든 양의 결과 $\omega$에서 $\mu \le X(\omega)$이면 $P(X = \mu) = 1$이다. 모든 양의 결과에서 $X(\omega) \le \mu$이어도 같다.

첫째 경우에 $Y = |X - \mu|$는 양의 결과에서 $X - \mu$와 같으므로 기댓값 (5)에 의해 $\mathbb{E}(Y) = \mathbb{E}(X - \mu) = 0$이다. 기댓값 (1)의 (ii)에 의해 모든 양의 결과에서 $Y(\omega) = 0$, 곧 $X(\omega) = \mu$이고, 기댓값 (5)에 의해 $P(X = \mu) = 1$이다. 둘째 경우에는 $X - \mu$ 대신 $\mu - X$를 쓴다.

이제 $X(\omega) \le \mu$인 양의 결과 $\omega$가 있다. 없다면 모든 양의 결과에서 $\mu < X(\omega)$인데, (★)에 의해 모든 양의 결과에서 $X(\omega) = \mu$이어야 하고 양의 결과가 있으므로 모순이다. 마찬가지로 $\mu \le X(\omega')$인 양의 결과 $\omega'$이 있다. $X(\omega), X(\omega') \in I$이고 $X(\omega) \le \mu \le X(\omega')$이므로 구간의 정의에 의해 $\mu \in I$이다.

$a < \mu < b$인 $a, b \in I$가 없다고 하자. 그러면 $a < \mu$인 $a \in I$가 없거나 $\mu < b$인 $b \in I$가 없다. 앞의 경우에는 모든 $\omega$에서 $\mu \le X(\omega)$이고, 뒤의 경우에는 모든 $\omega$에서 $X(\omega) \le \mu$이다. (★)에 의해 $P(X = \mu) = 1$이다.

**(2), (3), (4).** 두 경우로 나눈다.

*$P(X = \mu) = 1$인 경우.* 양의 결과에서 $f(X(\omega)) = f(\mu)$이므로 기댓값 (5)와 기댓값 (4)에 의해 $f(X)$의 기댓값이 있고 $\mathbb{E}(f(X)) = f(\mu)$이다. 기댓값 (2)에 의해 $\mathbb{E}(f(X)^-) < \infty$이다. 그래서 (2)의 첫 문장과 (3)이 성립하고, (3)은 등호로 성립한다. 이것은 (4)의 한 방향이기도 하다.

*$P(X = \mu) = 1$이 아닌 경우.* (1)에 의해 $a < \mu < b$인 $a, b \in I$가 있다. $f$가 볼록이면 [[slope-inequalities-for-convex-functions|볼록함수의 기울기 부등식]]의 (3)에 의해 실수 $s$가 있어 모든 $x \in I$에서 $f(\mu) + s(x - \mu) \le f(x)$이다. 따라서 모든 $\omega$에서
$$
\begin{aligned}
-f(X(\omega)) &\le -f(\mu) - s(X(\omega) - \mu) \\
&\le |f(\mu)| + |s|\,|X(\omega) - \mu|
\end{aligned}
$$
이고, 맨 오른쪽은 $0$ 이상이므로 $f(X)^-(\omega)$도 맨 오른쪽 이하이다. $X - \mu$의 기댓값이 있으므로 선형성 (1)에 의해 맨 오른쪽을 값으로 하는 확률변수의 기댓값은 $\infty$가 아니다. 선형성 (3)의 (ii)에 의해 $\mathbb{E}(f(X)^-) < \infty$이다.

$f(X)$의 기댓값이 있다고 하자. $Z(\omega) = f(X(\omega)) - f(\mu) - s(X(\omega) - \mu)$로 정한 $Z$는 $0$ 이상이고, 선형성 (2)에 의해 기댓값이 있으며 $\mathbb{E}(Z) = \mathbb{E}(f(X)) - f(\mu)$이다. 선형성 (3)의 (i)에 의해 이 값은 $0$ 이상이다. 이것이 (3)이다. $f$가 순볼록이면 등호가 성립하지 않는다. 등호가 성립하면 $\mathbb{E}(Z) = 0$이고, 기댓값 (1)의 (ii)에 의해 모든 양의 결과에서 $Z(\omega) = 0$이다. 기울기 부등식의 (3)의 순볼록 부분에 의해 이때 $X(\omega) = \mu$이다. 그러면 $P(X = \mu) = 1$이어서 이 경우의 가정과 어긋난다. 이것이 (4)의 나머지 방향이다.

(2)의 둘째 문장은 첫 문장과 기댓값 (2)에서 나온다. $f$가 오목이면 $-f$에 (3)을 쓰고 선형성 (2)로 부호를 밖으로 낸다.
:::

## 예시와 반례

:::example[기댓값의 제곱과 제곱의 기댓값]
$f(x) = x^2$은 $\mathbb{R}$에서 순볼록입니다([[convexity-by-derivatives|도함수로 보는 볼록]]의 (5)의 (iv)). $\mathbb{E}(X^2) < \infty$이면 (3)은 $\mathbb{E}(X)^2 \le \mathbb{E}(X^2)$이고, 이것은 [[variance|분산]]의 (2)입니다. 등호가 확률 $1$로 상수일 때만 성립한다는 (4)는 분산이 $0$인 경우에 관한 분산의 (4)의 (i)과 같은 말입니다.
:::

:::example[역수의 평균]
주사위의 눈 $X$가 $\{1, \dots, 6\}$ 위의 균등 분포를 따르면 $\mathbb{E}(X) = \tfrac{7}{2}$입니다. $x$에서의 값이 $x^{-1}$인 함수는 $\mathbb{R}_{>0}$에서 순볼록이므로 역수의 평균은 평균의 역수 $\tfrac{2}{7}$보다 큽니다. 직접 계산하면 역수의 평균은 $\tfrac{1}{6}(1 + \tfrac{1}{2} + \cdots + \tfrac{1}{6}) = \tfrac{49}{120}$입니다.
:::

:::counterexample[$f(X)$의 기댓값이 없는 경우]
$\Omega = \mathbb{N}$, $m(n) = 2^{-n}$, $X(n) = n$이라 합시다. $X$는 기하분포 $g_{1/2}$를 따르므로 $\mathbb{E}(X) = 2$입니다([[expectations-of-standard-distributions|표준 분포의 기댓값]]의 (2)). $f(x) = 2^x = \exp(x\ln 2)$는 $\exp$에 일차식을 넣은 것이므로 볼록이고(볼록함수의 (2)의 (iii)), $f(X)$는 $0$ 이상이며 모든 $n$에서 $f(X(n))\,m(n) = 1$이므로 $\mathbb{E}(f(X)) = \infty$입니다. 볼록함수를 합성하면 기댓값이 없어질 수 있어서, (3)은 $f(X)$의 기댓값이 있다고 가정합니다.
:::

:::counterexample[볼록이 아닌 $x^3$]
$X$의 값이 확률 $\tfrac{1}{3}$로 $-2$, 확률 $\tfrac{2}{3}$로 $1$이면 $\mathbb{E}(X) = 0$이고 $\mathbb{E}(X^3) = \tfrac{1}{3}(-8) + \tfrac{2}{3} = -2$입니다. $f(x) = x^3$에서는 $f(\mathbb{E}(X)) = 0 > \mathbb{E}(f(X))$입니다.
:::

## 확인 질문

:::check[유한 개의 점에 대한 옌센 부등식을 (3)에서 얻을 수 있는가?]
점이 구간 $I$에 있으면 그렇습니다. $\Omega = \{1, \dots, k\}$, $m(i) = t_i$, $X(i) = x_i$로 두면 유한 표본공간이므로 모든 기댓값이 있고, $\mathbb{E}(X) = t_1x_1 + \cdots + t_kx_k$, $\mathbb{E}(f(X)) = t_1f(x_1) + \cdots + t_kf(x_k)$입니다. 거꾸로 표본공간이 무한이면 유한 개의 점에 대한 부등식만으로는 (3)이 바로 나오지 않습니다.
:::

:::check[양수 값만 갖는 $X$에서 $\mathbb{E}(\ln X)$와 $\ln \mathbb{E}(X)$ 가운데 어느 것이 큰가?]
$X$와 $\ln X$의 기댓값이 있다고 합시다. $I = \mathbb{R}_{>0}$으로 (1)을 쓰면 $\mathbb{E}(X)$는 양수이고, $\ln$은 순오목이므로 $\mathbb{E}(\ln X) \le \ln \mathbb{E}(X)$입니다. 등호는 $X$가 확률 $1$로 상수일 때만 성립합니다.
:::
