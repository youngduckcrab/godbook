---
title: 분배함수의 로그
title_en: The Logarithm of the Partition Function
aliases: [로그 분배함수, 자유 에너지, 기운 분포, 분배함수의 도함수, log-partition function, free energy, tilted distribution, fluctuation–response formula]
kind: proposition
field: statistical-mechanics
msc: ["82B03", "60E10"]
level: undergrad
summary: 유한집합 위의 양의 가중치에 exp(sX)를 곱한 합의 로그를 s의 함수로 보면 무한 번 미분가능하고, 첫 도함수는 X의 기댓값, 둘째 도함수는 X의 분산이다. 따라서 이 함수는 볼록이고 X가 상수가 아니면 순볼록이다. 다른 함수의 기댓값을 s로 미분하면 X와의 공분산이 나온다. 분배함수의 로그를 역온도로 미분하면 에너지의 기댓값과 분산을 얻는다.
requires: [function, real-valued-function, finite-set, order-properties-of-reals, sum-over-a-finite-set, maximum-of-finite-set, natural-logarithm, exponential-function, laws-of-exponential-function, finite-sums-of-functions, derivative, derivative-rules, chain-rule, higher-derivative, mean-value-theorem, derivative-and-monotonicity, convex-function, convexity-by-derivatives, expectation, linearity-of-expectation, variance, finite-gibbs-distribution]
proof: full
sources:
  - ref: hohm-statistical-physics-notes
    loc: "2.1절의 마지막 부분(열역학적 퍼텐셜), 식 (2.20)–(2.24) (p.7)"
    checked: original
    note: "출처는 분배함수의 로그를 역온도로 미분하면 에너지의 기댓값의 부호를 바꾼 것이 된다는 것을 (2.23)에서 적는다. (5)의 첫 등식이 이것이다. 이 항목은 일반의 양의 가중치와 함수 X로 진술한다. PDF의 쪽은 인쇄된 쪽보다 하나 크다."
  - ref: landsman-okinawa-lectures-on-entropy
    loc: "10절, Proposition 10.5의 증명, 식 (10.36) (p.97)"
    checked: original
    note: "출처는 유한한 격자의 분배함수의 로그를 역온도로 두 번 미분해 에너지의 기댓값의 부호를 바꾼 것과 에너지의 분산을 얻고, 에너지가 상수가 아니면 기댓값이 역온도에 대하여 순감소한다고 적는다. (5)가 이것이다."
status: reviewed
review_note: "2026-12-31 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-31
added: 2026-12-30
---

:::statement
합은 [[sum-over-a-finite-set|유한집합 위의 합]]이고, 유한 깁스 분포와 분배함수는 [[finite-gibbs-distribution|유한 깁스 분포와 분배함수]]의 것이다. 무한 번 미분가능과 이계도함수는 [[higher-derivative|고계 도함수]], 볼록과 순볼록은 [[convex-function|볼록함수]]의 것이다. $\Omega$는 공집합이 아닌 유한집합이고, $w : \Omega \to \mathbb{R}$는 값이 모두 양수인 함수이며, $X : \Omega \to \mathbb{R}$는 함수이다. 실수 $s$마다
$$
\begin{aligned}
S(s) &= \sum_{\omega \in \Omega} w(\omega)\exp(sX(\omega)), \\
f(s) &= \ln S(s), \\
\nu_s(\omega) &= \frac{w(\omega)\exp(sX(\omega))}{S(s)}
\end{aligned}
$$
로 두자. $\nu_s$는 값이 모두 양수인 $\Omega$ 위의 확률 질량 함수이다. $(\Omega, \nu_s)$ 위의 [[expectation|기댓값]]과 [[variance|분산]]을 $\mathbb{E}_s$와 $\operatorname{Var}_s$로 쓴다. 그러면 다음이 성립한다.

1. (두 도함수) $f : \mathbb{R} \to \mathbb{R}$는 무한 번 미분가능하고, 모든 실수 $s$에서
   $$
   \begin{aligned}
   f'(s) &= \mathbb{E}_s(X), \\
   f''(s) &= \operatorname{Var}_s(X) \ge 0
   \end{aligned}
   $$
   이다. 따라서 $f$는 볼록이고 $f'$은 단조증가이다.
2. (기댓값의 도함수) $Y : \Omega \to \mathbb{R}$이면 $s$에서의 값이 $\mathbb{E}_s(Y)$인 함수는 무한 번 미분가능하고, $s$에서의 미분계수는
   $$
   \mathbb{E}_s(XY) - \mathbb{E}_s(X)\,\mathbb{E}_s(Y)
   $$
   이다.
3. (순볼록) $X$가 상수함수가 아니면 모든 실수 $s$에서 $f''(s) > 0$이고, $f$는 순볼록이며 $f'$은 순증가이다. $X$의 값이 모두 $c$이면 $f(s) = f(0) + cs$이다.
4. (도함수의 범위) 모든 실수 $s$, $t$에서
   $$
   \begin{aligned}
   &\min X(\Omega) \le f'(s) \le \max X(\Omega), \\
   &|f(s) - f(t)| \le K\,|s - t|
   \end{aligned}
   $$
   이다. 여기서 $K$는 $|X(\omega)|$ ($\omega \in \Omega$) 가운데 가장 큰 수이다.
5. (분배함수) $U : \Omega \to \mathbb{R}$이고 $\Phi(\beta) = \ln Z_U(\beta)$이면 $\Phi : \mathbb{R} \to \mathbb{R}$는 무한 번 미분가능하고 볼록이며, 모든 실수 $\beta$에서
   $$
   \begin{aligned}
   \Phi'(\beta) &= -\mathbb{E}_\beta(U), \\
   \Phi''(\beta) &= \operatorname{Var}_\beta(U)
   \end{aligned}
   $$
   이다. 여기의 기댓값과 분산은 에너지 $U$, 역온도 $\beta$의 유한 깁스 분포에 대한 것이다. $U$가 상수함수가 아니면 $\beta$에서의 값이 $\mathbb{E}_\beta(U)$인 함수는 순감소이다.
:::

:::english
Let $\Omega$ be a nonempty finite set, $w : \Omega \to \mathbb{R}$ a function with positive values and $X : \Omega \to \mathbb{R}$ a function. For real $s$ put $S(s) = \sum_{\omega \in \Omega} w(\omega)\exp(sX(\omega))$, $f(s) = \ln S(s)$ and $\nu_s(\omega) = w(\omega)\exp(sX(\omega))/S(s)$. Then $\nu_s$ is a probability mass function on $\Omega$ with positive values; its expectation and variance are written $\mathbb{E}_s$ and $\operatorname{Var}_s$. The following hold.

1. (Two derivatives) $f$ is infinitely differentiable on $\mathbb{R}$, with $f'(s) = \mathbb{E}_s(X)$ and $f''(s) = \operatorname{Var}_s(X) \ge 0$ for every real $s$. Hence $f$ is convex and $f'$ is increasing.
2. (Derivative of an expectation) If $Y : \Omega \to \mathbb{R}$, then $\mathbb{E}_s(Y)$ is an infinitely differentiable function of $s$, with derivative $\mathbb{E}_s(XY) - \mathbb{E}_s(X)\mathbb{E}_s(Y)$ at $s$.
3. (Strict convexity) If $X$ is not constant, then $f''(s) > 0$ for every real $s$, $f$ is strictly convex and $f'$ is strictly increasing. If all values of $X$ are $c$, then $f(s) = f(0) + cs$.
4. (Range of the derivative) For all real $s$, $t$ we have $\min X(\Omega) \le f'(s) \le \max X(\Omega)$ and $|f(s) - f(t)| \le K|s - t|$, where $K$ is the largest of the numbers $|X(\omega)|$, $\omega \in \Omega$.
5. (Partition function) If $U : \Omega \to \mathbb{R}$ and $\Phi(\beta) = \ln Z_U(\beta)$, then $\Phi$ is infinitely differentiable and convex on $\mathbb{R}$, and $\Phi'(\beta) = -\mathbb{E}_\beta(U)$, $\Phi''(\beta) = \operatorname{Var}_\beta(U)$ for every real $\beta$, where expectation and variance refer to the finite Gibbs distribution with energy $U$ and inverse temperature $\beta$. If $U$ is not constant, $\mathbb{E}_\beta(U)$ is a strictly decreasing function of $\beta$.
:::

## 직관

$\nu_s$는 처음의 가중치를 $X$가 큰 쪽으로 기울인 분포입니다. $s$를 키우면 확률이 $X$의 값이 큰 쪽으로 옮겨 가므로 $X$의 기댓값은 줄지 않습니다. (1)은 그 늘어나는 속도가 정확히 $X$의 분산이라고 말합니다. 분포가 널리 퍼져 있을수록 $s$를 조금 바꿀 때 기댓값이 많이 움직입니다.

$f$ 하나에 이 모든 것이 들어 있습니다. 합의 로그일 뿐인데 한 번 미분하면 기댓값, 두 번 미분하면 분산이 나옵니다. 그래서 통계역학에서는 기댓값을 따로 계산하는 대신 $\ln Z$를 먼저 구해 미분하는 일이 많습니다.

(2)는 $Y$의 기댓값이 $s$에 어떻게 반응하는지를 말합니다. $X$와 $Y$가 함께 커지는 경향이 있으면 $s$를 키울 때 $Y$의 기댓값도 커집니다. 바깥에서 가한 자극에 대한 반응이, 자극이 없을 때의 두 양의 얽힘으로 정해진다는 뜻입니다.

유한집합에서는 $f$가 무한 번 미분가능하므로 어떤 $s$에서도 꺾이지 않습니다. 상전이처럼 갑작스러운 변화는 $\Omega$의 크기가 끝없이 커지는 극한에서만 생길 수 있습니다. 다만 (4)의 부등식은 극한으로 넘어가도 살아남고, 볼록성도 그렇습니다.

## 증명

:::idea
$S$는 지수함수의 유한 합이므로 항마다 미분한다. $X$를 하나 곱한 합이 나오고, $S$로 나누면 기댓값이다. (2)의 미분 공식은 기댓값의 도함수가 다시 기댓값들의 곱과 합이라고 말하므로, 같은 일을 끝없이 되풀이할 수 있다.
:::

:::hint
$N_Y(s) = \sum_{\omega} Y(\omega)w(\omega)\exp(sX(\omega))$로 두고 $\mathbb{E}_s(Y) = N_Y(s)/S(s)$에 몫의 법칙을 써 보자.
:::

:::hint
무한 번 미분가능한지 보이려면, 기댓값들의 곱의 유한 합으로 이루어진 함수의 모임이 미분에 대해 닫혀 있는지 보자.
:::

:::proof
$w(\omega)\exp(sX(\omega)) > 0$이므로 유한 깁스 분포와 분배함수의 (5)와 (1)에 의해 $\nu_s$는 값이 모두 양수인 확률 질량 함수이고, 모든 $Y : \Omega \to \mathbb{R}$에서
$$
\begin{aligned}
&N_Y(s) \\
&\quad = \sum_{\omega \in \Omega} Y(\omega)\,w(\omega)\exp(sX(\omega)), \\
&\mathbb{E}_s(Y) = \frac{N_Y(s)}{S(s)}
\end{aligned}
$$
이다.

**(2)의 증명.** $\exp' = \exp$([[exponential-function|지수함수]]의 (3))와 [[chain-rule|연쇄 법칙]]의 (2)에 의해, $s$에서의 값이 $\exp(sX(\omega))$인 함수의 도함수는 $X(\omega)\exp(sX(\omega))$이다. [[derivative-rules|미분의 법칙]]의 (6)과 [[finite-sums-of-functions|함수의 유한 합]]의 (4)에 의해 $N_Y$는 미분가능하고 $N_Y' = N_{XY}$이다. $Y = 1$로 두면 $S' = N_X$이다. 미분의 법칙의 (6)의 몫의 법칙에 의해 $s$에서의 미분계수는
$$
\begin{aligned}
&\frac{N_{XY}(s)\,S(s) - N_Y(s)\,N_X(s)}{S(s)^2} \\
&\quad = \mathbb{E}_s(XY) - \mathbb{E}_s(X)\,\mathbb{E}_s(Y)
\end{aligned}
$$
이다.

무한 번 미분가능한 것을 보자. $\Omega$에서 $\mathbb{R}$로의 함수 $Y_1, \dots, Y_k$ ($k \ge 1$)를 골라 $s$에서의 값을 $\mathbb{E}_s(Y_1)\cdots\mathbb{E}_s(Y_k)$로 정한 함수의 실수 배를 유한 개 더한 것 전체의 집합을 $\mathcal{A}$라 하자. 방금 보인 것과 곱의 법칙에 의해 $\mathcal{A}$의 원소는 미분가능하고 그 도함수도 $\mathcal{A}$의 원소이다. $n$에 대한 귀납법으로 $\mathcal{A}$의 모든 원소가 $n$번 미분가능하다. $n = 0$이면 언제나 그렇다. $n$에서 성립하고 $g \in \mathcal{A}$이면 $g' \in \mathcal{A}$가 $n$번 미분가능하므로, [[higher-derivative|고계 도함수]]의 (4)에 의해 $g$는 $n + 1$번 미분가능하다. $\mathbb{E}_s(Y)$는 $\mathcal{A}$의 원소이다.

**(1)의 증명.** $\ln'(x) = x^{-1}$([[natural-logarithm|자연로그]]의 (2))과 연쇄 법칙에 의해 $f'(s) = S'(s)/S(s) = N_X(s)/S(s) = \mathbb{E}_s(X)$이다. (2)에 의해 $f'$은 무한 번 미분가능하므로 고계 도함수의 (4)에 의해 $f$도 그렇다. (2)에서 $Y = X$로 두면 [[variance|분산]]의 (2)에 의해
$$
\begin{aligned}
f''(s) &= \mathbb{E}_s(X^2) - \mathbb{E}_s(X)^2 \\
&= \operatorname{Var}_s(X)
\end{aligned}
$$
이고, 분산은 $0$ 이상이다. [[convexity-by-derivatives|도함수로 보는 볼록]]의 (4)와 (2)에 의해 $f$는 볼록이고 $f'$은 단조증가이다.

**(3)의 증명.** $X$가 상수함수가 아니라 하자. $\nu_s$의 값은 모두 양수이므로 $\operatorname{Var}_s(X) = 0$이면 분산의 (4)의 (i)에 의해 모든 $\omega$에서 $X(\omega) = \mathbb{E}_s(X)$가 되어 모순이다. 따라서 $f''(s) > 0$이고, 도함수로 보는 볼록의 (4)와 (3)에 의해 $f$는 순볼록이고 $f'$은 순증가이다. $X$의 값이 모두 $c$이면 $S(s) = \exp(cs)\,S(0)$이므로 $f(s) = cs + f(0)$이다.

**(4)의 증명.** $a = \min X(\Omega)$, $b = \max X(\Omega)$라 하면 모든 $\omega$에서 $a\,\nu_s(\omega) \le X(\omega)\,\nu_s(\omega) \le b\,\nu_s(\omega)$이다. 더하면 $a \le \mathbb{E}_s(X) \le b$이다. $-K \le a$이고 $b \le K$이므로 $|f'(s)| \le K$이다. $s = t$이면 둘째 부등식은 분명하다. $s \ne t$이면 [[mean-value-theorem|평균값 정리]]에 의해 $s$와 $t$ 사이의 실수 $r$가 있어 $f(s) - f(t) = f'(r)(s - t)$이고, 절댓값을 취하면 된다.

**(5)의 증명.** $w = 1$, $X = -U$로 두면 $S(\beta) = Z_U(\beta)$이고 $\nu_\beta$는 에너지 $U$, 역온도 $\beta$의 유한 깁스 분포이다. (1)에 의해 $\Phi'(\beta) = \mathbb{E}_\beta(-U) = -\mathbb{E}_\beta(U)$이고 $\Phi''(\beta) = \operatorname{Var}_\beta(-U) = \operatorname{Var}_\beta(U)$이다([[linearity-of-expectation|기댓값의 선형성]]의 (2), 분산의 (3)). $U$가 상수함수가 아니면 (3)에 의해 $\Phi'$이 순증가이므로 $\mathbb{E}_\beta(U)$는 순감소이다.
:::

## 예시와 반례

:::example[두 점의 경우]
$\Omega = \{-1, 1\}$, $w = 1$, $X(\omega) = \omega$이면 $f(s) = \ln(\exp(s) + \exp(-s))$이고
$$
\begin{aligned}
f'(s) &= \frac{\exp(s) - \exp(-s)}{\exp(s) + \exp(-s)}, \\
f''(s) &= 1 - f'(s)^2
\end{aligned}
$$
입니다. $f'$은 쌍곡탄젠트입니다. $X^2 = 1$이므로 분산이 $1 - \mathbb{E}_s(X)^2$인 것과 맞습니다. $s = \ln 2$이면 $f'(s) = \tfrac{3}{5}$, $f''(s) = \tfrac{16}{25}$입니다.
:::

:::example[기댓값이 $s$에 따라 줄어드는 함수]
앞의 예에서 $Y(-1) = 1$, $Y(1) = 0$이면 $XY$의 값은 $-1$과 $0$이고
$$
\mathbb{E}_s(Y) = \tfrac{1}{2}(1 - f'(s))
$$
입니다. (2)의 식은 $-\mathbb{E}_s(Y)(1 + f'(s)) = -\tfrac{1}{2}(1 - f'(s)^2)$이고 이것은 음수입니다. $X$가 클수록 $Y$가 작으므로 $s$를 키우면 $Y$의 기댓값이 줄어듭니다.
:::

:::counterexample[미분가능한 볼록함수들의 극한에 꺾인 점이 생기는 예]
자연수 $n$마다 $\Omega_n = \{-n, n\}$, $w = 1$, $X(\omega) = \omega$로 두면 (1)의 함수는 $f_n(s) = \ln(\exp(ns) + \exp(-ns))$입니다. $n|s| \le f_n(s) \le n|s| + \ln 2$이므로 $f_n(s)/n$은 모든 $s$에서 $|s|$로 수렴합니다. $f_n/n$은 모두 무한 번 미분가능하지만 극한은 $0$에서 미분가능하지 않습니다. (1)의 매끄러움은 극한으로 넘어가지 않을 수 있습니다.
:::

## 확인 질문

:::check[$f(s) - f(0)$은 $\nu_0$에 대한 어떤 기댓값의 로그인가?]
$S(s)/S(0) = \sum_\omega \nu_0(\omega)\exp(sX(\omega))$이므로 $f(s) - f(0) = \ln \mathbb{E}_0(\exp(sX))$입니다. 여기서 $\exp(sX)$는 $\omega$에서의 값이 $\exp(sX(\omega))$인 함수입니다.
:::

:::check[에너지의 분산이 $0$인 역온도가 하나라도 있으면 $U$는 어떤 함수인가?]
상수함수입니다. (3)을 $X = -U$에 쓰면, $U$가 상수함수가 아닐 때 분산은 모든 $\beta$에서 양수이기 때문입니다.
:::
