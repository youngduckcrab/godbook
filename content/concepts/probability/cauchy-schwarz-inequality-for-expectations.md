---
title: 기댓값의 코시–슈바르츠 부등식
title_en: Cauchy–Schwarz Inequality for Expected Values
aliases: [코시-슈바르츠 부등식, 확률변수의 코시–슈바르츠 부등식, 상관계수의 범위, Cauchy–Schwarz inequality, Cauchy-Schwarz inequality for expectations]
kind: theorem
field: probability
msc: ["60E15"]
level: undergrad
summary: 분산이 있는 두 확률변수 X, Y 에 대해 𝔼(XY)² ≤ 𝔼(X²)𝔼(Y²) 이고, 등호는 정확히 X 가 확률 1 로 0 이거나 Y 가 확률 1 로 X 의 실수배일 때이다. 따라서 공분산의 제곱은 두 분산의 곱 이하이고, 상관계수는 −1 이상 1 이하이며, 상관계수가 1 이나 −1 인 것은 Y 가 확률 1 로 X 의 일차식일 때이다.
requires: [function, real-number-arithmetic, order-properties-of-reals, absolute-value, power-of-a-real-number, square-root-exists, discrete-probability-space, uniform-distribution, random-variable-and-its-distribution, expectation, linearity-of-expectation, variance, covariance-and-correlation]
proof: full
sources:
  - ref: grinstead-snell-introduction-to-probability
    loc: 6.3절 Continuous Random Variables, 연습문제 17, 18 (p.281); 6.2절 Variance of Discrete Random Variables, 연습문제 1 (p.263)
    checked: original
    note: "기댓값에 대한 코시–슈바르츠 부등식 𝔼(XY)² ≤ 𝔼(X²)𝔼(Y²) 와 그 등호 조건은 출처에 명제로 없다('Schwarz' 로 책 전체 0건, 'inequalit' 로 찾은 49건은 3장 연습문제의 n! 어림(p.89), 4.3절의 부등식 4.6(p.180), 5.1절의 식 (5.1)(p.185), 8–9장의 체비쇼프 부등식(p.305–363), 11장(p.451)과 12장(p.501)의 문장, 찾아보기(p.504)에 관한 것이고, 'E(XY)2', 'E(X 2 )E(Y 2 )' 꼴도 0건이다). 출처는 6.3절 연습문제 18(p.281)에서 분산이 양수인 두 확률변수의 상관계수 ρ(X, Y) 를 정의하고, 연습문제 17 (c)의 V(X + Y) = V(X) + V(Y) + 2cov(X, Y) 로 0 ≤ V(X/σ(X) + Y/σ(Y)) = 2(1 + ρ(X, Y)) 와 0 ≤ V(X/σ(X) − Y/σ(Y)) = 2(1 − ρ(X, Y)) 를 보여 −1 ≤ ρ(X, Y) ≤ 1 을 얻으라고 한다. 이 항목의 (4)의 앞 문장이 그 결론이고, 증명은 출처의 길(표준화한 확률변수의 합과 차의 분산) 대신 모든 실수 t 에서 𝔼((tX − Y)²) ≥ 0 인 것으로 (1)을 먼저 보이고 (3), (4)로 내려간다. 등호 조건 (2), (3)과 상관계수가 ±1 인 경우 (4)의 뒤 문장은 출처의 그 연습문제에 없다. 예시 '일차식으로 이어진 두 확률변수의 상관계수'와 '제곱과의 상관계수'의 균등 확률공간 {1, 2, 3} 은 출처 6.2절 연습문제 1(p.263)이 {−1, 0, 1} 에서 무작위로 고른 수의 기댓값과 분산을 묻는 것과 같은 꼴의 확률공간이다."
status: reviewed
review_note: "2026-12-03 자기 검토와 지휘자 확인(코시–슈바르츠 등호 조건의 경계 경우 𝔼X² = 0, 출처의 'Schwarz' 0건을 다시 검색). 독립 검토 없음."
added: 2026-12-03
---

:::statement
이산 확률공간과 확률 $P$는 [[discrete-probability-space|이산 확률공간]]의 것이고, 함수가 정하는 사건 $\{X = c\}$는 [[random-variable-and-its-distribution|확률변수와 그 분포]]의 것이다. 기댓값, 기댓값이 있다는 것, 사건 $\{X = Y\}$와 $P(X = Y)$는 [[expectation|기댓값]]의 것이고, $cX$, $X + c$는 [[linearity-of-expectation|기댓값의 선형성]]의 것이다. 분산이 있다는 것, $\operatorname{Var}(X)$, $X^2$, $aX + b$는 [[variance|분산]]의 것이고, 공분산 $\operatorname{Cov}(X, Y)$와 상관계수 $\operatorname{Corr}(X, Y)$는 [[covariance-and-correlation|공분산과 상관계수]]의 것이다. 아래에서 $(\Omega, m)$은 이산 확률공간이고 $P$는 그 확률, $\mathbb{E}$는 그 위의 기댓값이며, $X$, $Y$는 그 위의 분산이 있는 확률변수이다. 실수 $t$, $b$에 대하여 $tX$, $tX + b$는 $\omega$에서의 값이 $tX(\omega)$, $tX(\omega) + b$인 확률변수이다.

1. (부등식) $XY$의 기댓값이 있고
   $$
   \mathbb{E}(XY)^2 \le \mathbb{E}(X^2)\,\mathbb{E}(Y^2)
   $$
   이다. 따라서 $|\mathbb{E}(XY)| \le \sqrt{\mathbb{E}(X^2)}\,\sqrt{\mathbb{E}(Y^2)}$이다.
2. (등호) $\mathbb{E}(XY)^2 = \mathbb{E}(X^2)\,\mathbb{E}(Y^2)$인 것은 정확히 $P(X = 0) = 1$이거나, 실수 $t$가 있어 $P(Y = tX) = 1$일 때이다.
3. (공분산) 
   $$
   \operatorname{Cov}(X, Y)^2 \le \operatorname{Var}(X)\operatorname{Var}(Y)
   $$
   이고, 따라서 $|\operatorname{Cov}(X, Y)| \le \sqrt{\operatorname{Var}(X)}\,\sqrt{\operatorname{Var}(Y)}$이다. 등호 $\operatorname{Cov}(X, Y)^2 = \operatorname{Var}(X)\operatorname{Var}(Y)$가 성립하는 것은 정확히 $\operatorname{Var}(X) = 0$이거나, 실수 $t$, $b$가 있어 $P(Y = tX + b) = 1$일 때이다.
4. (상관계수) $\operatorname{Var}(X) > 0$이고 $\operatorname{Var}(Y) > 0$이면
   $$
   -1 \le \operatorname{Corr}(X, Y) \le 1
   $$
   이다. $\operatorname{Corr}(X, Y) = 1$인 것은 정확히 실수 $t > 0$과 $b$가 있어 $P(Y = tX + b) = 1$일 때이고, $\operatorname{Corr}(X, Y) = -1$인 것은 정확히 실수 $t < 0$과 $b$가 있어 $P(Y = tX + b) = 1$일 때이다.
:::

:::english
Discrete probability spaces and the probability $P$ are as in the entry on discrete probability spaces, and the events $\{X = c\}$ determined by a function are as in the entry on random variables and their distributions. The expected value, having an expected value, the event $\{X = Y\}$, and $P(X = Y)$ are as in the entry on expected value, and $cX$, $X + c$ are as in the entry on linearity of expectation. Having a variance, $\operatorname{Var}(X)$, $X^2$, and $aX + b$ are as in the entry on variance, and the covariance $\operatorname{Cov}(X, Y)$ and the correlation coefficient $\operatorname{Corr}(X, Y)$ are as in the entry on covariance and correlation. Below, $(\Omega, m)$ is a discrete probability space, $P$ its probability, $\mathbb{E}$ the expected value on it, and $X$, $Y$ random variables on it with variances. For real numbers $t$, $b$, $tX$ and $tX + b$ are the random variables with values $tX(\omega)$ and $tX(\omega) + b$ at $\omega$.

1. (Inequality) $XY$ has an expected value and
   $$
   \mathbb{E}(XY)^2 \le \mathbb{E}(X^2)\,\mathbb{E}(Y^2).
   $$
   Hence $|\mathbb{E}(XY)| \le \sqrt{\mathbb{E}(X^2)}\,\sqrt{\mathbb{E}(Y^2)}$.
2. (Equality) $\mathbb{E}(XY)^2 = \mathbb{E}(X^2)\,\mathbb{E}(Y^2)$ exactly when $P(X = 0) = 1$ or there is a real $t$ with $P(Y = tX) = 1$.
3. (Covariance)
   $$
   \operatorname{Cov}(X, Y)^2 \le \operatorname{Var}(X)\operatorname{Var}(Y),
   $$
   and hence $|\operatorname{Cov}(X, Y)| \le \sqrt{\operatorname{Var}(X)}\,\sqrt{\operatorname{Var}(Y)}$. Equality $\operatorname{Cov}(X, Y)^2 = \operatorname{Var}(X)\operatorname{Var}(Y)$ holds exactly when $\operatorname{Var}(X) = 0$ or there are real $t$, $b$ with $P(Y = tX + b) = 1$.
4. (Correlation coefficient) If $\operatorname{Var}(X) > 0$ and $\operatorname{Var}(Y) > 0$, then
   $$
   -1 \le \operatorname{Corr}(X, Y) \le 1.
   $$
   $\operatorname{Corr}(X, Y) = 1$ exactly when there are real $t > 0$ and $b$ with $P(Y = tX + b) = 1$, and $\operatorname{Corr}(X, Y) = -1$ exactly when there are real $t < 0$ and $b$ with $P(Y = tX + b) = 1$.
:::

## 직관

$t$를 실수라 하면 $(tX - Y)^2$은 $0$ 이상인 확률변수이므로 그 기댓값도 $0$ 이상입니다. 이 기댓값을 펼치면 $t^2\,\mathbb{E}(X^2) - 2t\,\mathbb{E}(XY) + \mathbb{E}(Y^2)$이고, 이것이 모든 $t$에서 $0$ 이상입니다. $\mathbb{E}(X^2) > 0$이면 이것은 $t$에 대한 이차식이고, 가장 작은 값을 주는 $t$를 넣으면 부등식 (1)이 나옵니다. $\mathbb{E}(X^2) = 0$이면 $X$가 확률 $1$로 $0$이어서 $\mathbb{E}(XY) = 0$이므로 (1)은 $0 \le 0$입니다. 등호는 그 $t$에서 $(tX - Y)^2$의 기댓값이 $0$인 경우, 곧 확률이 양수인 결과에서 $Y$가 $tX$와 같은 경우입니다.

선형대수 3 강의의 코시–슈바르츠 부등식은 내적공간의 두 벡터에 대한 같은 꼴의 부등식이고, 증명도 같은 이차식에서 나옵니다. 그런데 $\mathbb{E}(XY)$는 내적의 성질 가운데 "$\mathbb{E}(X^2) = 0$이면 $X$는 영함수"를 갖지 않습니다. 확률이 $0$인 결과에서 $X$의 값은 $0$이 아니어도 되기 때문입니다. 그래서 이 항목은 내적공간의 부등식에 기대지 않고 직접 증명하고, 등호 조건에도 "$X$가 확률 $1$로 $0$"이라는 경우를 따로 둡니다(아래 반례).

평균을 뺀 $X - \mathbb{E}(X)$, $Y - \mathbb{E}(Y)$에 (1)을 쓰면 공분산의 부등식 (3)이 되고, 두 표준편차의 곱으로 나누면 상관계수가 $-1$과 $1$ 사이에 있다는 것 (4)가 됩니다. 상관계수가 $1$이나 $-1$인 것은 $Y$가 확률 $1$로 $X$의 일차식일 때이므로, 상관계수는 두 확률변수가 "직선 관계"에 얼마나 가까운지를 잽니다. $Y$가 $X$의 함수라도 일차식이 아니면 상관계수는 $\pm 1$이 아닐 수 있습니다(아래 예시).

## 증명

:::idea
모든 실수 $t$에서 $\mathbb{E}((tX - Y)^2) \ge 0$이라는 것을 $t$에 대한 이차식의 부등식으로 읽고, $\mathbb{E}(X^2) = 0$인 경우를 따로 다룬다.
:::

:::hint
$\mathbb{E}(X^2) > 0$이면 $t = \mathbb{E}(XY)/\mathbb{E}(X^2)$를 넣어 본다.
:::

:::proof
[[expectation|기댓값]]의 번호를 "기댓값의 (5)"처럼, [[linearity-of-expectation|기댓값의 선형성]]의 번호를 "선형성의 (2)"처럼, [[variance|분산]]과 [[covariance-and-correlation|공분산과 상관계수]]의 번호를 "분산의 (4)", "공분산의 (2)"처럼 쓴다. 실수의 계산과 순서는 [[real-number-arithmetic]], [[order-properties-of-reals]]의 것이고("순서의 (5)"처럼 쓴다), 절댓값은 [[absolute-value]]의 것, 제곱근은 [[square-root-exists|제곱근의 존재]]의 것이며, 실수 $x$에서 $x^2 = xx$이다([[power-of-a-real-number|거듭제곱]]의 (1)). 분산이 있는 확률변수는 분산의 (1)의 (i)에 의해 기댓값이 있고, $X^2$, $Y^2$은 $0$ 이상이고 기댓값이 유한하므로 기댓값의 (1)의 (i)에 의해 기댓값이 있다. 공분산의 (1)의 (i)에 의해 $XY$의 기댓값이 있다. $A = \mathbb{E}(X^2)$, $B = \mathbb{E}(XY)$, $C = \mathbb{E}(Y^2)$로 두면 $A$, $C$는 $0$ 이상인 실수이고 $B$는 실수이다.

먼저 두 가지 사실을 보인다.

(가) $Z$, $Z'$이 $(\Omega, m)$ 위의 확률변수이고 $m(\omega) > 0$인 모든 $\omega$에서 $Z(\omega) = Z'(\omega)$이며 $Z$의 기댓값이 있으면, 기댓값의 (5)에 의해 $P(Z = Z') = 1$이고 $Z'$의 기댓값이 있으며 $\mathbb{E}(Z') = \mathbb{E}(Z)$이다.

(나) $u$가 실수이고 $v$가 $0$ 이상인 실수이며 $u^2 \le v$이면 $|u| \le \sqrt{v}$이다. 절댓값의 (5)에 의해 $u^2 = |u|\,|u|$이고 $|u| \ge 0$이므로 제곱근의 존재의 (2)에 의해 $\sqrt{u^2} = |u|$이다. $u^2 < v$이면 같은 (2)에 의해 $\sqrt{u^2} < \sqrt{v}$이고, $u^2 = v$이면 $\sqrt{u^2} = \sqrt{v}$이다.

**1과 2의 증명.** 경우를 둘로 나눈다. $0 < A$가 아니면 순서의 (1)의 (iii)에 의해 $A \le 0$이고, $0 \le A$이므로 순서의 (1)의 (ii)에 의해 $A = 0$이다. 따라서 $A = 0$이거나 $A > 0$이다.

*$A = 0$인 경우.* 기댓값의 (1)의 (ii)에 의해 $m(\omega) > 0$인 모든 $\omega$에서 $X(\omega)^2 = 0$이고, 순서의 (5)의 (i)과 (1)의 (i)에 의해 그런 $\omega$에서 $X(\omega) = 0$이다. 그러면 그런 $\omega$에서 $X(\omega)Y(\omega) = 0$이므로, 상수 $0$인 확률변수에 (가)를 쓰고 기댓값의 (4)를 쓰면 $B = 0$이다. 따라서 $B^2 = 0 = AC$이고, 부등식은 등호로 성립한다. 또 기댓값의 (5)의 첫 문장에 의해 $P(X = 0) = 1$이다.

*$A > 0$인 경우.* 실수 $t$마다 모든 $\omega$에서
$$
\begin{aligned}
&(tX(\omega) - Y(\omega))^2 \\
&= t^2 X(\omega)^2 - 2t\,X(\omega)Y(\omega) \\
&\quad + Y(\omega)^2
\end{aligned}
$$
이다. 오른쪽을 값으로 갖는 확률변수는 선형성의 (2)에 의해 기댓값이 있고 그 기댓값은 $t^2 A - 2tB + C$이다. 왼쪽을 값으로 갖는 확률변수 $(tX - Y)^2$은 이것과 같은 함수이므로 기댓값이 있고 기댓값도 같다. 이 함수는 순서의 (5)의 (iii)에 의해 $0$ 이상이므로 선형성의 (3)의 (i)에 의해
$$
\begin{aligned}
\mathbb{E}\bigl((tX - Y)^2\bigr) &= t^2 A - 2tB + C \\
&\ge 0
\end{aligned}
$$
이다. $t_0 = B/A$를 넣으면
$$
\begin{aligned}
t_0^2 A - 2t_0 B + C &= \frac{B^2}{A} - \frac{2B^2}{A} + C \\
&= C - \frac{B^2}{A}
\end{aligned}
$$
이므로 $C - B^2/A \ge 0$이고, 순서의 (3)의 (i)에 의해 $B^2/A \le C$이며, $A > 0$이므로 순서의 (6)의 (iv)에 의해 $B^2 \le AC$이다. 또 $B^2 = AC$인 것은 정확히 $\mathbb{E}((t_0 X - Y)^2) = 0$일 때이고, 기댓값의 (1)의 (ii)와 순서의 (5)의 (i), (iii)에 의해 이것은 정확히 $m(\omega) > 0$인 모든 $\omega$에서 $t_0 X(\omega) = Y(\omega)$일 때, 곧 기댓값의 (5)에 의해 $P(Y = t_0 X) = 1$일 때이다.

두 경우에서 (1)의 부등식이 성립하고, (나)를 $u = B$, $v = AC$에 쓰고 제곱근의 존재의 (2)의 $\sqrt{AC} = \sqrt{A}\,\sqrt{C}$를 쓰면 (1)의 둘째 문장이 나온다.

(2)를 보이자. 등호가 성립한다고 하자. $A = 0$이면 위에서 $P(X = 0) = 1$이고, $A > 0$이면 위에서 $P(Y = t_0 X) = 1$이다. 거꾸로, $P(X = 0) = 1$이면 기댓값의 (5)의 첫 문장에 의해 $m(\omega) > 0$인 모든 $\omega$에서 $X(\omega)^2 = 0$이므로 (가)와 기댓값의 (4)에 의해 $A = 0$이고, 위의 첫 경우에 의해 등호가 성립한다. 실수 $t$가 있어 $P(Y = tX) = 1$이면 기댓값의 (5)에 의해 $m(\omega) > 0$인 모든 $\omega$에서 $Y(\omega) = tX(\omega)$이고, 그런 $\omega$에서 $X(\omega)Y(\omega) = tX(\omega)^2$, $Y(\omega)^2 = t^2 X(\omega)^2$이다. (가)와 선형성의 (2)에 의해 $B = tA$, $C = t^2 A$이므로 $B^2 = t^2 A^2 = A \cdot t^2 A = AC$이다.

**3의 증명.** $\mu_X = \mathbb{E}(X)$, $\mu_Y = \mathbb{E}(Y)$로 두고 $X' = X - \mu_X$, $Y' = Y - \mu_Y$라 하자. 분산의 (1)의 (iii)에 의해 $X'$, $Y'$의 분산이 있다. 정의에 의해 $X'Y' = (X - \mu_X)(Y - \mu_Y)$이고 $X'^2 = (X - \mu_X)^2$이므로
$$
\begin{aligned}
\mathbb{E}(X'Y') &= \operatorname{Cov}(X, Y), \\
\mathbb{E}(X'^2) &= \operatorname{Var}(X), \\
\mathbb{E}(Y'^2) &= \operatorname{Var}(Y)
\end{aligned}
$$
이다. (1)을 $X'$, $Y'$에 쓰면 부등식이 나오고, (나)와 제곱근의 존재의 (2)에 의해 둘째 문장이 나온다.

등호 조건: (2)를 $X'$, $Y'$에 쓰면, 등호는 정확히 $P(X' = 0) = 1$이거나 실수 $t$가 있어 $P(Y' = tX') = 1$일 때이다. $\{X' = 0\} = \{X = \mu_X\}$이므로 분산의 (4)의 (i)에 의해 $P(X' = 0) = 1$은 $\operatorname{Var}(X) = 0$과 같다. $P(Y' = tX') = 1$이면 $b = \mu_Y - t\mu_X$로 둘 때 모든 $\omega$에서 "$Y(\omega) - \mu_Y = t(X(\omega) - \mu_X)$"와 "$Y(\omega) = tX(\omega) + b$"가 같은 조건이므로 $\{Y' = tX'\} = \{Y = tX + b\}$이고 $P(Y = tX + b) = 1$이다. 거꾸로 실수 $t$, $b$가 있어 $P(Y = tX + b) = 1$이면, 분산의 (6)과 선형성의 (2)에 의해 $\mu_Y = \mathbb{E}(tX + b) = t\mu_X + b$이므로 $b = \mu_Y - t\mu_X$이고, 위와 같이 $\{Y = tX + b\} = \{Y' = tX'\}$이어서 $P(Y' = tX') = 1$이다.

**4의 증명.** $s = \sqrt{\operatorname{Var}(X)\operatorname{Var}(Y)}$라 하면 공분산과 상관계수의 정의에 의해 $s > 0$이고 $\operatorname{Corr}(X, Y) = \operatorname{Cov}(X, Y)/s$이다. 제곱근의 존재의 (2)에 의해 $s = \sqrt{\operatorname{Var}(X)}\,\sqrt{\operatorname{Var}(Y)}$이므로 (3)에 의해 $|\operatorname{Cov}(X, Y)| \le s$이다. 순서의 (6)의 (i)에 의해 $s^{-1} > 0$이고, 절댓값의 (4), (9), (1)에 의해 $|\operatorname{Corr}(X, Y)| = |\operatorname{Cov}(X, Y)|\,s^{-1}$이므로 순서의 (6)의 (iv)에 의해 $|\operatorname{Corr}(X, Y)| \le s\,s^{-1} = 1$이다. 절댓값의 (7)에 의해 $-1 \le \operatorname{Corr}(X, Y) \le 1$이다.

다음 사실 (다)를 보인다. (다) 실수 $t$, $b$가 있어 $P(Y = tX + b) = 1$이면 $t \ne 0$이고 $\operatorname{Corr}(X, Y) = t/|t|$이다. 이때 공분산의 (6)과 (3)의 (ii), (i)에 의해 $\operatorname{Cov}(X, Y) = \operatorname{Cov}(X, tX + b) = t\operatorname{Var}(X)$이고, 분산의 (6)과 (3)에 의해 $\operatorname{Var}(Y) = \operatorname{Var}(tX + b) = t^2 \operatorname{Var}(X)$이다. $\operatorname{Var}(Y) > 0$이므로 $t \ne 0$이다. 제곱근의 존재의 (2)와 절댓값의 (5)에 의해 $s = \sqrt{|t|\,|t|\,\operatorname{Var}(X)\operatorname{Var}(X)} = |t|\operatorname{Var}(X)$이므로 $\operatorname{Corr}(X, Y) = t\operatorname{Var}(X)/(|t|\operatorname{Var}(X)) = t/|t|$이다.

$\operatorname{Corr}(X, Y) = 1$이거나 $-1$이면 $\operatorname{Cov}(X, Y) = \pm s$이므로 $\operatorname{Cov}(X, Y)^2 = s^2 = \operatorname{Var}(X)\operatorname{Var}(Y)$이고, $\operatorname{Var}(X) \ne 0$이므로 (3)의 등호 조건에 의해 실수 $t$, $b$가 있어 $P(Y = tX + b) = 1$이다. (다)에 의해 $\operatorname{Corr}(X, Y) = t/|t|$이고, 절댓값의 정의에 의해 $t > 0$이면 $t/|t| = 1$, $t < 0$이면 $t/|t| = -1$이다. 따라서 $\operatorname{Corr}(X, Y) = 1$이면 $t > 0$이고, $-1$이면 $t < 0$이다. 거꾸로 $t > 0$($t < 0$)이고 $P(Y = tX + b) = 1$이면 (다)에 의해 $\operatorname{Corr}(X, Y) = 1$($-1$)이다.
:::

## 예시와 반례

:::example[일차식으로 이어진 두 확률변수의 상관계수]
$\Omega = \{1, 2, 3\}$ 위의 균등 확률공간에서 $X(\omega) = \omega$, $Y(\omega) = 7 - 2\omega$라 합시다. $Y$의 값은 $5, 3, 1$입니다. $\mathbb{E}(X) = 2$, $\mathbb{E}(X^2) = \tfrac{14}{3}$이므로 $\operatorname{Var}(X) = \tfrac{2}{3}$이고, $\mathbb{E}(Y) = 3$, $\mathbb{E}(Y^2) = \tfrac{25 + 9 + 1}{3} = \tfrac{35}{3}$이므로 $\operatorname{Var}(Y) = \tfrac{35}{3} - 9 = \tfrac{8}{3}$입니다. $XY$의 값은 $5, 6, 3$이므로 $\mathbb{E}(XY) = \tfrac{14}{3}$이고 $\operatorname{Cov}(X, Y) = \tfrac{14}{3} - 6 = -\tfrac{4}{3}$입니다. $\operatorname{Var}(X)\operatorname{Var}(Y) = \tfrac{16}{9}$이므로 $\operatorname{Cov}(X, Y)^2 = \tfrac{16}{9}$과 같아 (3)의 등호가 성립하고, $\operatorname{Corr}(X, Y) = (-\tfrac{4}{3})/(\tfrac{4}{3}) = -1$입니다. (4)가 말하는 $t$, $b$는 $t = -2 < 0$, $b = 7$입니다.
:::

:::example[제곱과의 상관계수]
같은 균등 확률공간에서 $X(\omega) = \omega$, $Y = X^2$이라 합시다. $Y$의 값은 $1, 4, 9$이고
$$
\begin{aligned}
\mathbb{E}(Y) &= \tfrac{14}{3}, \\
\mathbb{E}(XY) &= \tfrac{1 + 8 + 27}{3} = 12, \\
\mathbb{E}(Y^2) &= \tfrac{1 + 16 + 81}{3} = \tfrac{98}{3}
\end{aligned}
$$
입니다. 따라서 $\operatorname{Cov}(X, Y) = 12 - 2 \cdot \tfrac{14}{3} = \tfrac{8}{3}$, $\operatorname{Var}(Y) = \tfrac{98}{3} - \tfrac{196}{9} = \tfrac{98}{9}$이고, $\operatorname{Var}(X) = \tfrac{2}{3}$이므로
$$
\begin{aligned}
\operatorname{Corr}(X, Y)^2 &= \frac{64/9}{(2/3)(98/9)} \\
&= \frac{64}{9} \cdot \frac{27}{196} = \frac{48}{49}
\end{aligned}
$$
입니다. 공분산이 양수이므로 $0 < \operatorname{Corr}(X, Y) < 1$입니다. $Y$는 $X$로 완전히 정해지지만, 세 점 $(1, 1)$, $(2, 4)$, $(3, 9)$가 한 직선 위에 있지 않아 어떤 실수 $t$, $b$에서도 $P(Y = tX + b) = 1$이 아니므로, (4)와도 맞게 상관계수가 $1$이 아닙니다.
:::

:::counterexample[한쪽의 제곱의 기댓값이 0 인 등호의 예]
$\Omega = \{1, 2\}$, $m(1) = 1$, $m(2) = 0$인 이산 확률공간에서 $X(1) = 0$, $X(2) = 1$, $Y(1) = Y(2) = 1$이라 합시다. $\mathbb{E}(X^2) = 0 \cdot 1 + 1 \cdot 0 = 0$, $\mathbb{E}(XY) = 0$이므로 (1)은 $0 \le 0$으로 등호입니다. 그런데 어떤 실수 $t$에서도 $P(Y = tX) = 1$이 아닙니다. 확률이 양수인 결과 $1$에서 $Y(1) = 1$이지만 $tX(1) = 0$이기 때문입니다. 등호를 주는 것은 $P(X = 0) = m(1) = 1$이라는 다른 경우이고, $X$는 영함수가 아닙니다. 그래서 (2)는 이 경우를 따로 둡니다.
:::

## 확인 질문

:::check[$\operatorname{Var}(X) = 4$, $\operatorname{Var}(Y) = 9$일 때 $\operatorname{Cov}(X, Y) = 7$일 수 있는가?]
없습니다. (3)에 의해 $|\operatorname{Cov}(X, Y)| \le \sqrt{4}\,\sqrt{9} = 2 \cdot 3 = 6$입니다.
:::

:::check[$\mathbb{E}(X^2) = 2$, $\mathbb{E}(Y^2) = 8$, $\mathbb{E}(XY) = 4$이면 $X$와 $Y$ 사이에 어떤 관계가 있는가?]
$4^2 = 16 = 2 \cdot 8$이므로 (2)의 등호입니다. $P(X = 0) = 1$이면 $X^2$이 확률 $1$로 $0$이어서 $\mathbb{E}(X^2) = 0$일 것이므로 그렇지 않고, 따라서 실수 $t$가 있어 $P(Y = tX) = 1$입니다. 그러면 확률이 양수인 결과에서 $XY = tX^2$이므로 $\mathbb{E}(XY) = t\,\mathbb{E}(X^2)$, 곧 $4 = 2t$이고 $t = 2$입니다. $Y$는 확률 $1$로 $2X$와 같습니다.
:::
