---
title: 유한 깁스 분포와 분배함수
title_en: Finite Gibbs Distributions and the Partition Function
aliases: [유한 깁스 분포, 깁스 분포, 볼츠만 분포, 볼츠만–깁스 분포, 분배함수, 역온도, 에너지 함수, finite Gibbs distribution, Boltzmann distribution, partition function, inverse temperature]
kind: definition
field: statistical-mechanics
msc: ["82B03", "60A99"]
level: undergrad
summary: 유한집합 위의 에너지 함수와 역온도로 유한 깁스 분포와 분배함수를 정의한다. 에너지에 상수를 더해도 분포가 같고, 역온도가 0이면 균등 분포이며, 역온도가 한없이 커지면 에너지가 가장 작은 점들 위의 균등 분포로 다가간다. 값이 모두 양수인 분포는 모두 이 꼴이고, 에너지가 두 성분의 합이면 곱 분포가 된다.
requires: [set, function, cartesian-product, finite-set, number-of-elements-is-unique, real-number-arithmetic, order-properties-of-reals, natural-logarithm, laws-of-logarithm, exponential-function, laws-of-exponential-function, limits-of-exponential-logarithm-and-powers, limit-at-infinity, limit-laws-at-infinity, maximum-of-finite-set, sum-over-a-finite-set, discrete-probability-space, uniform-distribution, expectation, variance, entropy-of-a-finite-distribution]
sources:
  - ref: hohm-statistical-physics-notes
    loc: "2.1절 Boltzmann Distribution, 식 (2.2)–(2.5) (p.4), 식 (2.8)–(2.12) (p.5), 식 (2.13)–(2.14) (p.6)"
    checked: original
    note: "출처는 유한집합 X 위의 에너지 E(x)로 분포 (2.2)와 분배함수 (2.3)을 정한다. (3)은 (2.8), (4)의 앞부분은 (2.9)–(2.14)이고, 에너지의 최솟값을 빼고 나누는 증명도 출처와 같다. '에너지가 상수인 경우'의 균등 분포는 출처에서 (2.9) 아래에 적혀 있다. 출처는 역온도가 보통 양수라고 하고, 이 항목은 에너지를 U로 쓰고 음수인 역온도도 함께 다룬다. PDF의 쪽은 인쇄된 쪽보다 하나 크다."
  - ref: landsman-okinawa-lectures-on-entropy
    loc: "1절, 식 (1.20)–(1.21) (p.10); 10절, 식 (10.23)–(10.25) (p.96), 식 (10.37) (p.97)"
    checked: original
    note: "10절은 유한한 격자의 배열 위에서 같은 분포를 정하고, 역온도가 0이면 균등 분포라는 것((3))과 역온도가 ∞, −∞ 로 갈 때 에너지의 기댓값이 최솟값과 최댓값으로 간다는 것을 적는다. 역온도는 실수 전체에서 다룬다."
status: reviewed
review_note: "2026-12-31 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-31
added: 2026-12-30
---

:::statement
유한집합과 원소의 개수 $|A|$는 [[finite-set|유한집합]]과 [[number-of-elements-is-unique|원소 개수의 유일성]]의 것이고, 합은 [[sum-over-a-finite-set|유한집합 위의 합]]이다. $\exp$와 $\ln$은 [[exponential-function|지수함수]]와 [[natural-logarithm|자연로그]]이다. 이산 확률공간은 [[discrete-probability-space|이산 확률공간]]의 것이고, 유한집합 $A$ 위의 확률 질량 함수 전체의 집합 $\operatorname{PM}(A)$는 [[entropy-of-a-finite-distribution|유한 확률분포의 엔트로피]]의 것이다. $\Omega$는 공집합이 아닌 유한집합이고, $U : \Omega \to \mathbb{R}$는 함수이며, $\beta$는 실수이다. $\beta$는 음수여도 된다.

**분배함수와 유한 깁스 분포.** 모든 $\omega$에서 $\exp(-\beta U(\omega)) > 0$이므로
$$
Z(\beta) = \sum_{\omega \in \Omega} \exp(-\beta U(\omega))
$$
는 양의 실수이다. $\omega \in \Omega$마다
$$
\mu_\beta(\omega) = \frac{\exp(-\beta U(\omega))}{Z(\beta)}
$$
로 정한 함수 $\mu_\beta : \Omega \to \mathbb{R}$를 에너지 $U$와 역온도 $\beta$의 **유한 깁스 분포**(finite Gibbs distribution)라 한다. $U$를 **에너지**(energy), $\beta$를 **역온도**(inverse temperature), 함수 $Z : \mathbb{R} \to \mathbb{R}$를 **분배함수**(partition function)라 한다. 아래 (1)에 의해 $(\Omega, \mu_\beta)$는 이산 확률공간이다. 그 위의 [[expectation|기댓값]]과 [[variance|분산]]을 $\mathbb{E}_\beta$와 $\operatorname{Var}_\beta$로 쓴다. 에너지를 밝혀야 하면 $Z_U$, $\mu_{U,\beta}$로 쓴다.

다음이 성립한다.

1. (확률 질량 함수) $\mu_\beta \in \operatorname{PM}(\Omega)$이고 모든 $\omega \in \Omega$에서 $\mu_\beta(\omega) > 0$이다. 모든 함수 $X : \Omega \to \mathbb{R}$에서
   $$
   \begin{aligned}
   &\mathbb{E}_\beta(X) \\
   &= \sum_{\omega \in \Omega} \frac{X(\omega) \exp(-\beta U(\omega))}{Z(\beta)}
   \end{aligned}
   $$
   이다.
2. (에너지의 상수와 배수) $c$가 실수이면 $Z_{U + c}(\beta) = \exp(-\beta c)\,Z_U(\beta)$이고 $\mu_{U + c, \beta} = \mu_{U, \beta}$이다. 또 $Z_{cU}(\beta) = Z_U(c\beta)$이고 $\mu_{cU, \beta} = \mu_{U, c\beta}$이다. 여기서 $U + c$와 $cU$는 $\omega$에서의 값이 $U(\omega) + c$, $c\,U(\omega)$인 함수이다.
3. (역온도 $0$) $Z(0) = |\Omega|$이고 $\mu_0$은 $\Omega$ 위의 [[uniform-distribution|균등 분포]]이다.
4. (역온도의 두 극한) $u = \min U(\Omega)$, $M = \{\omega \in \Omega : U(\omega) = u\}$로 두자. $\beta$가 $\infty$로 갈 때 $\mu_\beta(\omega)$는 $\omega \in M$이면 $1/|M|$로, $\omega \notin M$이면 $0$으로 [[limit-at-infinity|수렴]]하고, $\mathbb{E}_\beta(U)$는 $u$로 수렴한다. $\beta$가 $-\infty$로 갈 때는 $u$를 최댓값 $\max U(\Omega)$로, $M$을 $U$의 값이 최댓값인 점의 집합으로 바꾼 것이 성립한다.
5. (양의 가중치) $w : \Omega \to \mathbb{R}$가 값이 모두 양수인 함수이고 $S = \sum_{\omega \in \Omega} w(\omega)$라 하자. $\omega$에서의 값이 $w(\omega)/S$인 함수는 에너지가 $-\ln w(\omega)$이고 역온도가 $1$인 유한 깁스 분포이고, 그 분배함수의 값은 $S$이다. 특히 값이 모두 양수인 $p \in \operatorname{PM}(\Omega)$는 에너지 $-\ln p(\omega)$, 역온도 $1$의 유한 깁스 분포이고 이때 $Z(1) = 1$이다.
6. (에너지가 합인 경우) $\Omega_1$, $\Omega_2$가 공집합이 아닌 유한집합이고 $U_1 : \Omega_1 \to \mathbb{R}$, $U_2 : \Omega_2 \to \mathbb{R}$이며, $\Omega = \Omega_1 \times \Omega_2$이고 $U(\omega_1, \omega_2) = U_1(\omega_1) + U_2(\omega_2)$라 하자. 그러면 $Z_U(\beta) = Z_{U_1}(\beta)\,Z_{U_2}(\beta)$이고
   $$
   \begin{aligned}
   &\mu_{U,\beta}(\omega_1, \omega_2) \\
   &\quad = \mu_{U_1,\beta}(\omega_1)\,\mu_{U_2,\beta}(\omega_2)
   \end{aligned}
   $$
   이다.
:::

:::english
Let $\Omega$ be a nonempty finite set, $U : \Omega \to \mathbb{R}$ a function and $\beta$ a real number; $\beta$ may be negative. $\operatorname{PM}(A)$ denotes the set of probability mass functions on a finite set $A$.

Partition function and finite Gibbs distribution. Since $\exp(-\beta U(\omega)) > 0$ for all $\omega$, $Z(\beta) = \sum_{\omega \in \Omega} \exp(-\beta U(\omega))$ is a positive real number. The function $\mu_\beta : \Omega \to \mathbb{R}$, $\mu_\beta(\omega) = \exp(-\beta U(\omega))/Z(\beta)$, is called the **finite Gibbs distribution** with energy $U$ and inverse temperature $\beta$. We call $U$ the **energy**, $\beta$ the **inverse temperature** and the function $Z : \mathbb{R} \to \mathbb{R}$ the **partition function**. By (1) below $(\Omega, \mu_\beta)$ is a discrete probability space; its expectation and variance are written $\mathbb{E}_\beta$ and $\operatorname{Var}_\beta$. When the energy has to be named we write $Z_U$ and $\mu_{U,\beta}$.

The following hold.

1. (Probability mass function) $\mu_\beta \in \operatorname{PM}(\Omega)$ and $\mu_\beta(\omega) > 0$ for all $\omega \in \Omega$. For every $X : \Omega \to \mathbb{R}$, $\mathbb{E}_\beta(X) = Z(\beta)^{-1}\sum_{\omega \in \Omega} X(\omega)\exp(-\beta U(\omega))$.
2. (Constants and multiples of the energy) For real $c$, $Z_{U+c}(\beta) = \exp(-\beta c)Z_U(\beta)$ and $\mu_{U+c,\beta} = \mu_{U,\beta}$. Also $Z_{cU}(\beta) = Z_U(c\beta)$ and $\mu_{cU,\beta} = \mu_{U,c\beta}$. Here $U + c$ and $cU$ are the functions with values $U(\omega) + c$ and $c\,U(\omega)$.
3. (Inverse temperature $0$) $Z(0) = |\Omega|$ and $\mu_0$ is the uniform distribution on $\Omega$.
4. (The two limits) Put $u = \min U(\Omega)$ and $M = \{\omega \in \Omega : U(\omega) = u\}$. As $\beta \to \infty$, $\mu_\beta(\omega)$ converges to $1/|M|$ if $\omega \in M$ and to $0$ if $\omega \notin M$, and $\mathbb{E}_\beta(U)$ converges to $u$. As $\beta \to -\infty$ the same holds with $u$ replaced by the maximum $\max U(\Omega)$ and $M$ by the set of points where $U$ takes its maximum.
5. (Positive weights) Let $w : \Omega \to \mathbb{R}$ take only positive values and put $S = \sum_{\omega \in \Omega} w(\omega)$. The function with values $w(\omega)/S$ is the finite Gibbs distribution with energy $-\ln w(\omega)$ and inverse temperature $1$, and the value of its partition function is $S$. In particular every $p \in \operatorname{PM}(\Omega)$ with only positive values is the finite Gibbs distribution with energy $-\ln p(\omega)$ and inverse temperature $1$, and then $Z(1) = 1$.
6. (Energies that are sums) Let $\Omega_1$, $\Omega_2$ be nonempty finite sets, $U_1 : \Omega_1 \to \mathbb{R}$, $U_2 : \Omega_2 \to \mathbb{R}$, $\Omega = \Omega_1 \times \Omega_2$ and $U(\omega_1, \omega_2) = U_1(\omega_1) + U_2(\omega_2)$. Then $Z_U(\beta) = Z_{U_1}(\beta)Z_{U_2}(\beta)$ and $\mu_{U,\beta}(\omega_1, \omega_2) = \mu_{U_1,\beta}(\omega_1)\mu_{U_2,\beta}(\omega_2)$.
:::

## 직관

$\Omega$의 원소는 한 물체가 가질 수 있는 상태 하나하나이고, $U$는 상태마다의 에너지입니다. $\beta > 0$이면 에너지가 작은 상태일수록 확률이 큽니다. 두 상태의 확률의 비는
$$
\frac{\mu_\beta(\omega)}{\mu_\beta(\omega')} = \exp\bigl(-\beta(U(\omega) - U(\omega'))\bigr)
$$
이어서 에너지의 차와 $\beta$만으로 정해집니다. 분배함수는 여기에 나타나지 않습니다. 전체 확률을 $1$로 맞추는 수일 뿐이기 때문입니다.

$\beta$는 온도의 역수입니다. 온도가 높아 $\beta$가 $0$에 가까우면 에너지의 차가 별로 중요하지 않아 모든 상태의 확률이 비슷해지고, 온도가 낮아 $\beta$가 크면 에너지가 가장 작은 상태들에 확률이 몰립니다. (3)과 (4)가 이 두 끝을 말합니다.

맞추는 수에 지나지 않아 보이는 $Z(\beta)$가 이름까지 갖는 까닭은 $\beta$의 함수로 볼 때 드러납니다. $Z$를 $\beta$로 미분하면 에너지의 기댓값과 분산이 나오고, 상태의 수가 아주 많은 모형을 이해하는 일은 $Z$의 크기를 재는 일로 바뀝니다.

(5)는 이 정의가 넓다는 것을 말합니다. 값이 모두 양수인 분포는 모두 어떤 에너지의 유한 깁스 분포입니다. 그래서 뜻이 있는 것은 "깁스 분포인가"가 아니라 "에너지가 얼마나 간단한 식인가"입니다.

## 증명

:::idea
모든 것이 유한 합과 지수함수의 덧셈 법칙에서 나온다. (4)에서는 에너지의 최솟값을 빼도 분포가 같다는 (2)를 써서, 지수가 모두 $0$ 이하이고 $M$ 위에서만 $0$이 되게 만든다.
:::

:::hint
(4)에서 $U$를 $U - u$로 바꾸면 분배함수의 항 가운데 $\beta$가 커질 때 사라지지 않는 것은 무엇인가?
:::

:::proof
[[sum-over-a-finite-set|유한집합 위의 합]]의 번호를 "합의 (4)"처럼, [[laws-of-exponential-function|지수함수의 덧셈 법칙]]의 번호를 "지수의 (1)"처럼 쓴다. $\exp$의 값은 양수이고 $\Omega$는 공집합이 아니므로 합의 (5)의 (iii)에 의해 $Z(\beta)$는 그 항 하나 이상이고 따라서 양수이다.

**(1)의 증명.** 양수를 양수로 나누었으므로 $\mu_\beta(\omega) > 0$이다. 합의 (4)의 (i)에 의해 $\sum_{\omega} \mu_\beta(\omega) = Z(\beta)/Z(\beta) = 1$이다. 따라서 $\mu_\beta \in \operatorname{PM}(\Omega)$이고, 이산 확률공간의 (3)에 의해 $(\Omega, \mu_\beta)$는 이산 확률공간이다. $\Omega$가 유한집합이므로 [[expectation|기댓값]]의 (3)의 (iii)에 의해 $\mathbb{E}_\beta(X) = \sum_\omega X(\omega)\,\mu_\beta(\omega)$이고, $Z(\beta)^{-1}$을 합 밖으로 꺼내면 등식이 나온다. $\Omega$가 유한집합이므로 [[variance|분산]]의 (1)의 (ii)에 의해 모든 확률변수의 분산도 있다.

**(2)의 증명.** 지수의 (1)에 의해 $\exp(-\beta(U(\omega) + c)) = \exp(-\beta c)\exp(-\beta U(\omega))$이다. 더하면 $Z_{U + c}(\beta) = \exp(-\beta c)\,Z_U(\beta)$이고, 나누면 $\exp(-\beta c)$가 약분되어 두 분포가 같다. 또 $-\beta(c\,U(\omega)) = -(c\beta)U(\omega)$이므로 나머지 두 등식은 정의에서 나온다.

**(3)의 증명.** 모든 $\omega$에서 $\exp(0) = 1$이므로 합의 (4)의 (iv)에 의해 $Z(0) = |\Omega|$이고 $\mu_0(\omega) = 1/|\Omega|$이다.

**(4)의 증명.** $U(\Omega)$는 공집합이 아닌 유한집합이므로 [[maximum-of-finite-set|유한집합의 최댓값과 최솟값]]의 (1)에 의해 $u$가 있고 $M \ne \emptyset$이다. $\Delta(\omega) = U(\omega) - u$로 두면 $\Delta(\omega) \ge 0$이고, $\Delta(\omega) = 0$인 것은 정확히 $\omega \in M$일 때이다. (2)에 의해 $\mu_\beta$는 에너지 $\Delta$의 유한 깁스 분포이고, 합의 (5)의 (ii)에 의해
$$
\begin{aligned}
Z_\Delta(\beta) &= |M| + R(\beta), \\
R(\beta) &= \sum_{\omega \in \Omega - M} \exp(-\beta\Delta(\omega))
\end{aligned}
$$
이다. $\omega \notin M$이면 $\Delta(\omega) > 0$이므로 [[limits-of-exponential-logarithm-and-powers|지수·로그·거듭제곱의 무한대에서의 극한]]의 (6)에 의해 $\exp(-\beta\Delta(\omega))$는 $\beta$가 $\infty$로 갈 때 $0$으로 수렴한다. 유한 합이므로 [[limit-laws-at-infinity|무한대에서의 극한의 성질]]의 (2)에 의해 $R(\beta)$는 $0$으로, $Z_\Delta(\beta)$는 $|M|$으로 수렴한다($M = \Omega$이면 $R(\beta) = 0$이다). $|M| \ne 0$이므로 같은 (2)의 (iii)에 의해 $\mu_\beta(\omega) = \exp(-\beta\Delta(\omega))/Z_\Delta(\beta)$는 $\omega \in M$이면 $1/|M|$로, $\omega \notin M$이면 $0$으로 수렴한다. 다시 유한 합의 극한에 의해 $\mathbb{E}_\beta(U) = \sum_\omega U(\omega)\mu_\beta(\omega)$는 $\sum_{\omega \in M} u/|M| = u$로 수렴한다.

$\beta$가 $-\infty$로 가는 경우를 보자. (2)에서 $c = -1$로 두면 $\mu_{U, \beta} = \mu_{-U, -\beta}$이다. 무한대에서의 극한의 성질의 (5)의 (ii)에 의해 $\beta$를 $-\infty$로 보내는 것은 $-\beta$를 $\infty$로 보내는 것이므로, 에너지 $-U$에 앞의 결과를 쓰면 된다. $-U$의 최솟값은 $-\max U(\Omega)$이고, 이 값을 갖는 점의 집합은 $U$가 최댓값을 갖는 점의 집합이다. $\mathbb{E}_\beta(-U)$가 $-\max U(\Omega)$로 수렴하므로 $\mathbb{E}_\beta(U)$는 $\max U(\Omega)$로 수렴한다.

**(5)의 증명.** $\ln$과 $\exp$는 서로 역함수이므로 $\exp(-1 \cdot (-\ln w(\omega))) = w(\omega)$이다. 더하면 분배함수의 값은 $S$이고, 나누면 $w(\omega)/S$이다. $p \in \operatorname{PM}(\Omega)$의 값이 모두 양수이면 $w = p$로 둔다. 이때 $S = 1$이다.

**(6)의 증명.** 지수의 (1)에 의해 $\exp(-\beta U(\omega_1, \omega_2)) = \exp(-\beta U_1(\omega_1))\exp(-\beta U_2(\omega_2))$이다. 합의 (8)에 의해 $Z_U(\beta) = Z_{U_1}(\beta)\,Z_{U_2}(\beta)$이고, 나누면 둘째 등식이 나온다.
:::

## 예시와 반례

:::example[상태가 셋인 경우]
$\Omega = \{a, b, c\}$, $U(a) = 0$, $U(b) = U(c) = \ln 2$라 합시다. $Z(\beta) = 1 + 2 \cdot 2^{-\beta}$이고
$$
\begin{aligned}
\mu_1 &: \tfrac{1}{2},\ \tfrac{1}{4},\ \tfrac{1}{4}, \\
\mu_2 &: \tfrac{2}{3},\ \tfrac{1}{6},\ \tfrac{1}{6}, \\
\mu_{-1} &: \tfrac{1}{5},\ \tfrac{2}{5},\ \tfrac{2}{5}
\end{aligned}
$$
입니다(차례로 $a$, $b$, $c$에서의 값). $\beta$가 $\infty$로 가면 $1, 0, 0$으로, $-\infty$로 가면 $0, \tfrac{1}{2}, \tfrac{1}{2}$로 다가갑니다. 역온도가 음수이면 에너지가 큰 상태의 확률이 더 큽니다.
:::

:::example[에너지가 상수인 경우]
$U$가 상수함수이면 (4)에서 $M = \Omega$이고, 모든 $\beta$에서 $\mu_\beta$는 균등 분포입니다. 원소가 하나인 $\Omega$도 이 경우이고, 이때 $\mu_\beta$의 하나뿐인 값은 $1$입니다.
:::

:::counterexample[값이 0인 점이 있는 분포]
$\Omega = \{a, b\}$이고 $p(a) = 1$, $p(b) = 0$이라 합시다. $\operatorname{PM}(\Omega)$의 원소이지만 어떤 에너지와 역온도로도 유한 깁스 분포가 되지 않습니다. (1)에 의해 유한 깁스 분포의 값은 모두 양수이기 때문입니다. 다만 $U(a) = 0$, $U(b) = 1$로 두면 (4)에 의해 $\beta$가 $\infty$로 갈 때의 극한으로는 얻어집니다.
:::

## 확인 질문

:::check[같은 분포를 주는 에너지는 서로 얼마나 다를 수 있는가?]
$\beta \ne 0$을 정해 두고 $\mu_{U, \beta} = \mu_{V, \beta}$라 합시다. 두 점의 확률의 비를 비교하면 모든 $\omega, \omega'$에서 $U(\omega) - U(\omega') = V(\omega) - V(\omega')$입니다. 따라서 $U - V$는 상수함수입니다. (2)와 합치면, $\beta \ne 0$일 때 에너지는 상수를 더하는 것만큼만 정해지지 않습니다. $\beta = 0$이면 모든 에너지가 같은 분포를 줍니다.
:::

:::check[$\Omega = \{0, 1\}$이고 $U(0) = 0$, $U(1) = 1$일 때 $\mu_\beta(1) = 1/10$이 되는 $\beta$는 무엇인가?]
$\mu_\beta(1)/\mu_\beta(0) = \exp(-\beta)$가 $1/9$이어야 하므로 $\beta = \ln 9$입니다.
:::
