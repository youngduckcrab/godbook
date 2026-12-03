---
title: 공분산과 상관계수
title_en: Covariance and Correlation Coefficient
aliases: [공분산, 상관계수, 상관없다, 쌍마다 상관없다, covariance, correlation coefficient, uncorrelated, Cov, Corr]
kind: definition
field: probability
msc: ["60A05"]
level: undergrad
summary: 분산이 있는 두 확률변수 X, Y 의 공분산 Cov(X, Y) 를 평균에서 벗어난 양의 곱의 기댓값으로, 두 분산이 양수일 때 상관계수 Corr(X, Y) 를 공분산을 두 표준편차의 곱으로 나눈 수로 정의한다. Cov(X, Y) = 𝔼(XY) − 𝔼(X)𝔼(Y), 대칭과 쌍선형성, 독립이면 공분산이 0 이라는 것, 일차식으로 바꾼 확률변수의 상관계수를 다룬다.
requires: [function, real-number-arithmetic, order-properties-of-reals, absolute-value, power-of-a-real-number, square-root-exists, finite-sum-of-reals, discrete-probability-space, uniform-distribution, random-variable-and-its-distribution, joint-distribution, independent-random-variables, expectation, linearity-of-expectation, expectation-of-product-of-independent, variance]
sources:
  - ref: grinstead-snell-introduction-to-probability
    loc: 6.2절 Variance of Discrete Random Variables, 연습문제 15 (p.265), 23 (p.267); 6.3절 Continuous Random Variables, 연습문제 17, 18 (p.281), 19 (p.281–282), 20, 21 (p.282), 23 (p.282–283)
    checked: original
    note: "출처는 공분산과 상관계수를 본문에서 정의하지 않고 연습문제에서만 정의한다. 6.2절 연습문제 23(p.267)은 두 확률변수의 공분산을 Cov(X, Y) = E((X − E(X))(Y − E(Y))) 로 정의하고 Cov(X, X) = V(X) 라고 적은 뒤, 독립이면 Cov(X, Y) = 0 임을 보이고 공분산이 0 이지만 독립이 아닌 예를 들라고 한다. 출처는 이 기댓값이 있는지를 말하지 않는다. 이 항목은 두 확률변수의 분산이 있을 때만 공분산을 정의하고, 그때 기댓값이 있다는 것을 (1)로 보인다. 6.3절 연습문제 17(p.281)은 같은 정의를 다시 적고 (a) cov(X, Y) = E(XY) − E(X)E(Y), (b) 독립이면 cov(X, Y) = 0 이고 그 역은 늘 성립하지는 않는다는 주의, (c) V(X + Y) = V(X) + V(Y) + 2cov(X, Y) 를 보이라고 한다. 이 항목의 (2)와 (4)가 (a), (b)이다. 6.3절 연습문제 18(p.281)은 분산이 양수인 두 확률변수의 상관계수를 ρ(X, Y) = cov(X, Y)/√(V(X)V(Y)) 로 정의한다. 이 항목은 그것을 Corr(X, Y) 로 쓴다. '상관없다(uncorrelated)'는 출처에서 'uncorrelat' 로 찾으면 0건이고, 출처는 'correlated', 'positively correlated' 를 정의 없이 쓴다(6.3절 연습문제 20, 21, p.282). 쌍선형성 (3)과 일차식의 상관계수 (5)는 출처에 명제로 없다('bilinear', 'linear in', 'cov(aX', 'cov(X +', 'ρ(aX', 'ρ(cX' 로 책 전체를 찾아 0건이고, 6.2절 연습문제 1–29 와 6.3절 연습문제 17–25 에도 그런 문장이 없다). 6.3절 연습문제 23 (b)(p.283)는 Y = ρX + √(1 − ρ²)V 의 상관계수를 연습문제 17, 18 로 구하게 하는데, 그 계산에 공분산을 일차식으로 펼치는 일이 들어간다. 예시 '비복원으로 뽑은 두 수의 공분산'은 6.2절 연습문제 15 (b)(p.265)가 무작위로 돌려받은 모자에서 서로 다른 두 사람의 지시확률변수의 곱의 기댓값을 구하라는 것과 같이, 겹치지 않게 뽑은 두 값의 곱의 기댓값을 구하는 발상이다. 반례 '네 점 위에서 상관없지만 독립이 아닌 두 확률변수'는 6.2절 연습문제 23 이 들라고 하는 예이다. 확인 질문 '$X$와 $Y$의 분산이 있고 $\\operatorname{Var}(X) = \\operatorname{Var}(Y)$이면 $X + Y$와 $X - Y$는 상관없는가?'는 6.3절 연습문제 19 (d)(p.281)가 [0, 1] 위의 균등 밀도를 갖는 독립인 X, Y 에서 Z = X + Y, W = X − Y 의 상관계수를 구하라는 것과 같은 발상이다."
status: reviewed
review_note: "2026-12-03 자기 검토와 지휘자 확인(코시–슈바르츠 등호 조건의 경계 경우 𝔼X² = 0, 출처의 'Schwarz' 0건을 다시 검색). 독립 검토 없음."
added: 2026-12-03
---

:::statement
이산 확률공간과 확률 $P$는 [[discrete-probability-space|이산 확률공간]]의 것이고, 기댓값과 기댓값이 있다는 것, 사건 $\{X = Y\}$와 $P(X = Y)$는 [[expectation|기댓값]]의 것이며, 확률변수의 곱 $XY$는 [[joint-distribution|결합분포와 주변분포]]의 (4)의 것이고, 확률변수의 합 $X_1 + \cdots + X_n$은 [[linearity-of-expectation|기댓값의 선형성]]의 것이다. 두 확률변수의 독립과 쌍마다 독립, 서로 독립은 [[independent-random-variables|독립인 확률변수]]의 것이다. 분산이 있다는 것, $\operatorname{Var}(X)$, $aX + b$, $X - \mu$, $X^2$은 [[variance|분산]]의 것이다. 아래에서 $(\Omega, m)$은 이산 확률공간이고 $P$는 그 확률, $\mathbb{E}$는 그 위의 기댓값이다. 확률변수 $X$, $Y$와 실수 $a$, $b$, $c$에 대하여 $\omega$에서의 값이 $aX(\omega) + bY(\omega) + c$인 확률변수를 $aX + bY + c$로 쓰고, $X + Y$, $X - Y$는 $a = 1$, $c = 0$이고 $b = 1$, $b = -1$인 것이다.

**공분산.** $X$, $Y$가 $(\Omega, m)$ 위의 분산이 있는 확률변수이고 $\mu_X = \mathbb{E}(X)$, $\mu_Y = \mathbb{E}(Y)$라 하자. 아래 (1)에 의해 $\omega$에서의 값이 $(X(\omega) - \mu_X)(Y(\omega) - \mu_Y)$인 확률변수 $(X - \mu_X)(Y - \mu_Y)$의 기댓값이 있다. 그 기댓값
$$
\begin{aligned}
&\operatorname{Cov}(X, Y) \\
&\quad = \mathbb{E}\bigl((X - \mu_X)(Y - \mu_Y)\bigr)
\end{aligned}
$$
를 $X$와 $Y$의 **공분산**(covariance)이라 한다. $\operatorname{Cov}(X, Y) = 0$일 때 $X$와 $Y$는 **상관없다**(uncorrelated)고 한다. $n$이 자연수이고 $X_1, \dots, X_n$이 분산이 있는 확률변수일 때, $i \ne j$인 모든 $i, j \in \{1, \dots, n\}$에서 $\operatorname{Cov}(X_i, X_j) = 0$이면 $X_1, \dots, X_n$은 **쌍마다 상관없다**(pairwise uncorrelated)고 한다.

**상관계수.** $X$, $Y$의 분산이 있고 $\operatorname{Var}(X) > 0$, $\operatorname{Var}(Y) > 0$이라 하자. 그러면 $\operatorname{Var}(X)\operatorname{Var}(Y) > 0$이고 그 제곱근도 양수이다. 실수
$$
\operatorname{Corr}(X, Y) = \frac{\operatorname{Cov}(X, Y)}{\sqrt{\operatorname{Var}(X)\operatorname{Var}(Y)}}
$$
를 $X$와 $Y$의 **상관계수**(correlation coefficient)라 한다. 분산이 $0$인 확률변수에는 상관계수를 정의하지 않는다.

다음이 성립한다. 아래에서 $X$, $Y$, $Z$, $Y'$은 $(\Omega, m)$ 위의 확률변수이고 $a$, $b$, $c$, $d$는 실수이다.

1. (곱과 일차결합) $X$와 $Y$의 분산이 있다고 하자.
   - (i) $XY$의 기댓값이 있다.
   - (ii) $aX + bY + c$의 분산이 있다. 특히 $X + Y$와 $X - Y$의 분산이 있다.
   - (iii) $(X - \mu_X)(Y - \mu_Y)$의 기댓값이 있다.
2. (계산 공식) $X$와 $Y$의 분산이 있으면
   $$
   \begin{aligned}
   &\operatorname{Cov}(X, Y) \\
   &\quad = \mathbb{E}(XY) - \mathbb{E}(X)\,\mathbb{E}(Y)
   \end{aligned}
   $$
   이다.
3. (대칭과 쌍선형성) $X$, $Y$, $Z$의 분산이 있다고 하자.
   - (i) $\operatorname{Cov}(X, Y) = \operatorname{Cov}(Y, X)$이고 $\operatorname{Cov}(X, X) = \operatorname{Var}(X)$이다.
   - (ii) $\operatorname{Cov}(aX + bY + c, Z) = a \operatorname{Cov}(X, Z) + b \operatorname{Cov}(Y, Z)$이고, $\operatorname{Cov}(Z, aX + bY + c) = a \operatorname{Cov}(Z, X) + b \operatorname{Cov}(Z, Y)$이다. 특히 $a = b = 0$이면, 상수 $c$인 확률변수 $C$에 대하여 $\operatorname{Cov}(C, Z) = \operatorname{Cov}(Z, C) = 0$이다.
   - (iii) $n$이 자연수이고 $X_1, \dots, X_n$의 분산이 있으면 $X_1 + \cdots + X_n$의 분산이 있고
     $$
     \begin{aligned}
     &\operatorname{Cov}(X_1 + \cdots + X_n, Z) \\
     &\quad = \sum_{i=1}^{n} \operatorname{Cov}(X_i, Z)
     \end{aligned}
     $$
     이다. 오른쪽은 [[finite-sum-of-reals|실수의 유한 합]]이다.
4. (독립이면 상관없다) $X$와 $Y$의 분산이 있고 $X$와 $Y$가 독립이면 $\operatorname{Cov}(X, Y) = 0$이다. 따라서 분산이 있는 $X_1, \dots, X_n$이 쌍마다 독립이면 쌍마다 상관없고, 서로 독립이면 쌍마다 상관없다.
5. (상관계수) $X$, $Y$의 분산이 있고 $\operatorname{Var}(X) > 0$, $\operatorname{Var}(Y) > 0$이라 하자.
   - (i) $\operatorname{Corr}(X, Y) = \operatorname{Corr}(Y, X)$이고 $\operatorname{Corr}(X, X) = 1$이다.
   - (ii) $a \ne 0$이고 $c \ne 0$이면 $\operatorname{Var}(aX + b) > 0$, $\operatorname{Var}(cY + d) > 0$이고, $ac > 0$이면 $\operatorname{Corr}(aX + b, cY + d) = \operatorname{Corr}(X, Y)$, $ac < 0$이면 $\operatorname{Corr}(aX + b, cY + d) = -\operatorname{Corr}(X, Y)$이다. 특히 $\operatorname{Corr}(X, -X) = -1$이다.
6. (확률 $1$로 같은 확률변수) $X$와 $Y$의 분산이 있고 $P(Y = Y') = 1$이면 $Y'$의 분산이 있고 $\operatorname{Cov}(X, Y') = \operatorname{Cov}(X, Y)$이다.
:::

:::english
Discrete probability spaces and the probability $P$ are as in the entry on discrete probability spaces; the expected value, having an expected value, the event $\{X = Y\}$, and $P(X = Y)$ are as in the entry on expected value; the product $XY$ of random variables is as in (4) of the entry on joint and marginal distributions; and the sum $X_1 + \cdots + X_n$ of random variables is as in the entry on linearity of expectation. Independence of two random variables, pairwise independence, and mutual independence are as in the entry on independent random variables. Having a variance, $\operatorname{Var}(X)$, $aX + b$, $X - \mu$, and $X^2$ are as in the entry on variance. Below, $(\Omega, m)$ is a discrete probability space, $P$ its probability, and $\mathbb{E}$ the expected value on it. For random variables $X$, $Y$ and real numbers $a$, $b$, $c$, we write $aX + bY + c$ for the random variable with value $aX(\omega) + bY(\omega) + c$ at $\omega$; $X + Y$ and $X - Y$ are the cases $a = 1$, $c = 0$, and $b = 1$, $b = -1$.

**Covariance.** Let $X$, $Y$ be random variables on $(\Omega, m)$ with variances, and let $\mu_X = \mathbb{E}(X)$, $\mu_Y = \mathbb{E}(Y)$. By (1) below, the random variable $(X - \mu_X)(Y - \mu_Y)$ with value $(X(\omega) - \mu_X)(Y(\omega) - \mu_Y)$ at $\omega$ has an expected value. Its expected value
$$
\begin{aligned}
&\operatorname{Cov}(X, Y) \\
&\quad = \mathbb{E}\bigl((X - \mu_X)(Y - \mu_Y)\bigr)
\end{aligned}
$$
is called the **covariance** of $X$ and $Y$. When $\operatorname{Cov}(X, Y) = 0$, $X$ and $Y$ are called **uncorrelated**. If $n$ is a natural number and $X_1, \dots, X_n$ are random variables with variances, then $X_1, \dots, X_n$ are called **pairwise uncorrelated** if $\operatorname{Cov}(X_i, X_j) = 0$ for all $i, j \in \{1, \dots, n\}$ with $i \ne j$.

**Correlation coefficient.** Suppose $X$, $Y$ have variances with $\operatorname{Var}(X) > 0$ and $\operatorname{Var}(Y) > 0$. Then $\operatorname{Var}(X)\operatorname{Var}(Y) > 0$ and its square root is also positive. The real number
$$
\operatorname{Corr}(X, Y) = \frac{\operatorname{Cov}(X, Y)}{\sqrt{\operatorname{Var}(X)\operatorname{Var}(Y)}}
$$
is called the **correlation coefficient** of $X$ and $Y$. The correlation coefficient is not defined for a random variable with variance $0$.

The following hold. Below, $X$, $Y$, $Z$, $Y'$ are random variables on $(\Omega, m)$ and $a$, $b$, $c$, $d$ are real numbers.

1. (Products and linear combinations) Suppose $X$ and $Y$ have variances.
   - (i) $XY$ has an expected value.
   - (ii) $aX + bY + c$ has a variance. In particular, $X + Y$ and $X - Y$ have variances.
   - (iii) $(X - \mu_X)(Y - \mu_Y)$ has an expected value.
2. (Computing formula) If $X$ and $Y$ have variances, then
   $$
   \begin{aligned}
   &\operatorname{Cov}(X, Y) \\
   &\quad = \mathbb{E}(XY) - \mathbb{E}(X)\,\mathbb{E}(Y).
   \end{aligned}
   $$
3. (Symmetry and bilinearity) Suppose $X$, $Y$, $Z$ have variances.
   - (i) $\operatorname{Cov}(X, Y) = \operatorname{Cov}(Y, X)$ and $\operatorname{Cov}(X, X) = \operatorname{Var}(X)$.
   - (ii) $\operatorname{Cov}(aX + bY + c, Z) = a \operatorname{Cov}(X, Z) + b \operatorname{Cov}(Y, Z)$ and $\operatorname{Cov}(Z, aX + bY + c) = a \operatorname{Cov}(Z, X) + b \operatorname{Cov}(Z, Y)$. In particular, taking $a = b = 0$, for the constant random variable $C$ with value $c$ we have $\operatorname{Cov}(C, Z) = \operatorname{Cov}(Z, C) = 0$.
   - (iii) If $n$ is a natural number and $X_1, \dots, X_n$ have variances, then $X_1 + \cdots + X_n$ has a variance and
     $$
     \begin{aligned}
     &\operatorname{Cov}(X_1 + \cdots + X_n, Z) \\
     &\quad = \sum_{i=1}^{n} \operatorname{Cov}(X_i, Z),
     \end{aligned}
     $$
     where the right side is a finite sum of reals.
4. (Independent implies uncorrelated) If $X$ and $Y$ have variances and are independent, then $\operatorname{Cov}(X, Y) = 0$. Hence if $X_1, \dots, X_n$ have variances and are pairwise independent, they are pairwise uncorrelated; and if they are mutually independent, they are pairwise uncorrelated.
5. (Correlation coefficient) Suppose $X$, $Y$ have variances with $\operatorname{Var}(X) > 0$ and $\operatorname{Var}(Y) > 0$.
   - (i) $\operatorname{Corr}(X, Y) = \operatorname{Corr}(Y, X)$ and $\operatorname{Corr}(X, X) = 1$.
   - (ii) If $a \ne 0$ and $c \ne 0$, then $\operatorname{Var}(aX + b) > 0$ and $\operatorname{Var}(cY + d) > 0$; if $ac > 0$ then $\operatorname{Corr}(aX + b, cY + d) = \operatorname{Corr}(X, Y)$, and if $ac < 0$ then $\operatorname{Corr}(aX + b, cY + d) = -\operatorname{Corr}(X, Y)$. In particular $\operatorname{Corr}(X, -X) = -1$.
6. (Random variables equal with probability $1$) If $X$ and $Y$ have variances and $P(Y = Y') = 1$, then $Y'$ has a variance and $\operatorname{Cov}(X, Y') = \operatorname{Cov}(X, Y)$.
:::

## 직관

공분산은 두 확률변수가 "함께 움직이는 정도"를 잽니다. 한 결과에서 $X$가 평균보다 크고 $Y$도 평균보다 크면 $(X - \mu_X)(Y - \mu_Y)$는 양수이고, 한쪽만 평균보다 크면 음수입니다. 이것을 확률을 무게로 평균한 것이 공분산이므로, 공분산이 양수이면 두 값이 같은 쪽으로 벗어나는 경향이, 음수이면 반대쪽으로 벗어나는 경향이 무게에서 앞선다는 뜻입니다. 키와 몸무게처럼 한쪽이 크면 다른 쪽도 크기 쉬운 두 양을 떠올릴 수 있습니다. 사람 하나가 결과 $\omega$이고 키와 몸무게가 $X(\omega)$, $Y(\omega)$입니다.

공분산은 단위에 따라 커지고 작아집니다. 키를 센티미터에서 밀리미터로 바꾸면 공분산은 $10$배가 됩니다((3)의 (ii)). 상관계수는 공분산을 두 표준편차의 곱으로 나누어 이 크기를 없앤 것이어서, 양의 배수로 단위를 바꾸거나 값을 옮겨도 그대로입니다((5)의 (ii)). 상관계수가 $-1$ 이상 $1$ 이하라는 것은 이 정의만으로는 드러나지 않고, 공분산의 크기를 두 분산으로 누르는 부등식이 있어야 보입니다.

독립인 두 확률변수는 상관없지만((4)), 상관없다고 독립인 것은 아닙니다(아래 반례). 공분산은 두 값이 함께 움직이는 정도를 수 하나로 줄인 것이어서, 그 수가 $0$이어도 둘 사이에 다른 꼴의 관계가 남아 있을 수 있습니다.

## 성질의 증명

:::proof
[[expectation|기댓값]]의 번호를 "기댓값의 (5)"처럼, [[linearity-of-expectation|기댓값의 선형성]]의 번호를 "선형성의 (2)"처럼, [[variance|분산]]의 번호를 "분산의 (1)"처럼 쓴다. 실수의 계산과 순서는 [[real-number-arithmetic]], [[order-properties-of-reals]]의 것이고("순서의 (5)"처럼 쓴다), 절댓값은 [[absolute-value]]의 것이며, 실수 $x$에서 $x^2 = xx$이다([[power-of-a-real-number|거듭제곱]]의 (1)). 확률변수가 같다는 것은 모든 $\omega$에서 값이 같다는 것이다([[function|함수]]). 분산이 있는 확률변수는 분산의 (1)의 (i)에 의해 기댓값이 있고, $X^2$은 $0$ 이상이고 $\mathbb{E}(X^2) < \infty$이므로 기댓값의 (1)의 (i)에 의해 기댓값이 있다.

**1의 증명.** (i) 모든 실수 $x$, $y$에서 $|xy| \le \tfrac{1}{2} x^2 + \tfrac{1}{2} y^2$임을 보인다. 순서의 (5)의 (iii)에 의해 $0 \le (|x| - |y|)(|x| - |y|) = |x|\,|x| - 2|x|\,|y| + |y|\,|y|$이고, 절댓값의 (4), (5)에 의해 이것은 $x^2 - 2|xy| + y^2$이다. 순서의 (3)의 (i)과 (6)의 (iv)에 의해 원하는 부등식이 나온다.

$\omega$에서의 값이 $\tfrac{1}{2} X(\omega)^2 + \tfrac{1}{2} Y(\omega)^2$인 확률변수 $W$는 $0$ 이상이고, 선형성의 (2)에 의해 기댓값이 있다. 모든 $\omega$에서 $|X(\omega)Y(\omega)| \le W(\omega)$이고, $W$는 $0$ 이상이며 기댓값의 (1)의 (i)에 의해 $\mathbb{E}(W) < \infty$이므로, 선형성의 (4)에 의해 $XY$의 기댓값이 있다.

(ii) 모든 $\omega$에서
$$
\begin{aligned}
&(aX(\omega) + bY(\omega) + c)^2 \\
&= a^2 X(\omega)^2 + b^2 Y(\omega)^2 \\
&\quad + 2ab\,X(\omega)Y(\omega) + 2ac\,X(\omega) \\
&\quad + 2bc\,Y(\omega) + c^2
\end{aligned}
$$
이다. 오른쪽의 $X^2$, $Y^2$, $XY$, $X$, $Y$는 기댓값이 있으므로(첫머리와 (i)), 선형성의 (2)를 거듭 쓰면 오른쪽을 값으로 갖는 확률변수의 기댓값이 있다. 왼쪽을 값으로 갖는 확률변수 $(aX + bY + c)^2$은 그것과 같은 함수이고 $0$ 이상이므로, 기댓값의 (1)의 (i)에 의해 $\mathbb{E}((aX + bY + c)^2) < \infty$이다.

(iii) 모든 $\omega$에서
$$
\begin{aligned}
&(X(\omega) - \mu_X)(Y(\omega) - \mu_Y) \\
&= X(\omega)Y(\omega) - \mu_Y X(\omega) \\
&\quad - \mu_X Y(\omega) + \mu_X \mu_Y
\end{aligned}
$$
이고, 오른쪽을 값으로 갖는 확률변수 $XY + (-\mu_Y)X + (-\mu_X)Y + \mu_X\mu_Y$는 (i)과 선형성의 (2)에 의해 기댓값이 있다.

**2의 증명.** (1)의 (iii)의 식과 선형성의 (2)에 의해
$$
\begin{aligned}
\operatorname{Cov}(X, Y) &= \mathbb{E}(XY) - \mu_Y \mu_X \\
&\quad - \mu_X \mu_Y + \mu_X \mu_Y \\
&= \mathbb{E}(XY) - \mathbb{E}(X)\,\mathbb{E}(Y)
\end{aligned}
$$
이다.

**3의 증명.** (i) 실수의 곱셈의 교환법칙에 의해 $(X - \mu_X)(Y - \mu_Y)$와 $(Y - \mu_Y)(X - \mu_X)$는 같은 확률변수이다. $Y = X$이면 $(X - \mu_X)(X - \mu_X) = (X - \mu_X)^2$이므로 $\operatorname{Cov}(X, X) = \operatorname{Var}(X)$이다.

(ii) $V = aX + bY + c$라 하자. (1)의 (ii)에 의해 $V$의 분산이 있다. 모든 $\omega$에서 $V(\omega)Z(\omega) = aX(\omega)Z(\omega) + bY(\omega)Z(\omega) + cZ(\omega)$이고, (1)의 (i)에 의해 $XZ$, $YZ$의 기댓값이 있으므로 선형성의 (2)에 의해
$$
\begin{aligned}
\mathbb{E}(VZ) &= a\,\mathbb{E}(XZ) + b\,\mathbb{E}(YZ) \\
&\quad + c\,\mathbb{E}(Z), \\
\mathbb{E}(V) &= a\,\mathbb{E}(X) + b\,\mathbb{E}(Y) + c
\end{aligned}
$$
이다. (2)에 의해
$$
\begin{aligned}
&\operatorname{Cov}(V, Z) \\
&= \mathbb{E}(VZ) - \mathbb{E}(V)\,\mathbb{E}(Z) \\
&= a\bigl(\mathbb{E}(XZ) - \mathbb{E}(X)\,\mathbb{E}(Z)\bigr) \\
&\quad + b\bigl(\mathbb{E}(YZ) - \mathbb{E}(Y)\,\mathbb{E}(Z)\bigr) \\
&= a \operatorname{Cov}(X, Z) + b \operatorname{Cov}(Y, Z)
\end{aligned}
$$
이다. 둘째 식은 첫째 식과 (i)에서 나온다. $a = b = 0$이면 $V$는 상수 $c$인 확률변수 $C$이고 오른쪽은 $0$이다.

(iii) $n$에 대한 귀납법으로 보인다. [[finite-sum-of-reals|유한 합]]의 (2)에 의해 $X_1 + \cdots + X_1 = X_1$이고 $\sum_{i=1}^{1} \operatorname{Cov}(X_i, Z) = \operatorname{Cov}(X_1, Z)$이므로 $n = 1$에서 성립한다. $n$에서 성립한다고 하고 $X_1, \dots, X_{n+1}$을 생각하자. 유한 합의 (3)에 의해 $X_1 + \cdots + X_{n+1}$은 $X_1 + \cdots + X_n$과 $X_{n+1}$의 합이다. 귀납 가정에 의해 $X_1 + \cdots + X_n$의 분산이 있으므로 (1)의 (ii)에 의해 그 합의 분산이 있고, (ii)와 귀납 가정, 유한 합의 (3)에 의해
$$
\begin{aligned}
&\operatorname{Cov}(X_1 + \cdots + X_{n+1}, Z) \\
&= \operatorname{Cov}(X_1 + \cdots + X_n, Z) \\
&\quad + \operatorname{Cov}(X_{n+1}, Z) \\
&= \sum_{i=1}^{n} \operatorname{Cov}(X_i, Z) + \operatorname{Cov}(X_{n+1}, Z) \\
&= \sum_{i=1}^{n+1} \operatorname{Cov}(X_i, Z)
\end{aligned}
$$
이다.

**4의 증명.** $X$, $Y$의 기댓값이 있고 독립이므로 [[expectation-of-product-of-independent|독립인 확률변수의 곱의 기댓값]]의 (2)에 의해 $\mathbb{E}(XY) = \mathbb{E}(X)\,\mathbb{E}(Y)$이고, (2)에 의해 $\operatorname{Cov}(X, Y) = 0$이다. $X_1, \dots, X_n$이 쌍마다 독립이면 $i \ne j$인 모든 $i$, $j$에서 $X_i$와 $X_j$가 독립이므로 앞 문장에 의해 상관없다. 서로 독립이면 [[independent-random-variables|독립인 확률변수]]의 (4)의 (i)에 의해 쌍마다 독립이다.

**5의 증명.** 정의의 두 양수 주장: 순서의 (4)의 (i)에 의해 양수 두 개의 곱은 양수이고, [[square-root-exists|제곱근의 존재]]의 (1)에 의해 양수의 제곱근은 양수이다.

(i) (3)의 (i)과 실수의 곱셈의 교환법칙에 의해 $\operatorname{Corr}(X, Y) = \operatorname{Corr}(Y, X)$이다. $v = \operatorname{Var}(X)$라 하면 (3)의 (i)과 제곱근의 존재의 (2)의 $\sqrt{vv} = v$에 의해 $\operatorname{Corr}(X, X) = v/v = 1$이다.

(ii) $a \ne 0$이면 순서의 (5)의 (i)에 의해 $a^2 > 0$이고, 분산의 (3)에 의해 $\operatorname{Var}(aX + b) = a^2 \operatorname{Var}(X) > 0$이다. $cY + d$도 같다. (3)의 (ii)를 두 자리에 쓰면
$$
\begin{aligned}
&\operatorname{Cov}(aX + b, cY + d) \\
&\quad = ac\,\operatorname{Cov}(X, Y)
\end{aligned}
$$
이다. 제곱근의 존재의 (2)와 절댓값의 (4), (5)에 의해
$$
\begin{aligned}
&\sqrt{a^2 \operatorname{Var}(X)\, c^2 \operatorname{Var}(Y)} \\
&= \sqrt{|ac|\,|ac|}\,\sqrt{\operatorname{Var}(X)\operatorname{Var}(Y)} \\
&= |ac|\,\sqrt{\operatorname{Var}(X)\operatorname{Var}(Y)}
\end{aligned}
$$
이므로 $\operatorname{Corr}(aX + b, cY + d) = \dfrac{ac}{|ac|} \operatorname{Corr}(X, Y)$이다. 절댓값의 정의에 의해 $ac > 0$이면 $|ac| = ac$이고, $ac < 0$이면 $|ac| = -ac$이다. $\operatorname{Corr}(X, -X)$는 $a = 1$, $c = -1$, $b = d = 0$인 경우이고 (i)에 의해 $-1$이다.

**6의 증명.** 분산의 (6)에 의해 $Y'$의 분산이 있고 $\mathbb{E}(Y') = \mathbb{E}(Y)$이다. 기댓값의 (5)의 첫 문장에 의해 $m(\omega) > 0$인 모든 $\omega$에서 $Y(\omega) = Y'(\omega)$이므로 그런 $\omega$에서 $X(\omega)Y(\omega) = X(\omega)Y'(\omega)$이고, 다시 기댓값의 (5)에 의해 $P(XY = XY') = 1$이며 $XY$의 기댓값이 있으므로 $\mathbb{E}(XY') = \mathbb{E}(XY)$이다. (2)에 의해 두 공분산은 같다.
:::

## 예시와 반례

:::example[비복원으로 뽑은 두 수의 공분산]
$\{1, 2, 3\}$에서 수를 하나 뽑고, 남은 두 수에서 하나를 더 뽑는 실험을 $\Omega = \{(i, j) : i, j \in \{1, 2, 3\},\ i \ne j\}$ 위의 균등 확률공간으로 나타냅시다. $\Omega$의 원소는 $(1,2), (1,3), (2,1), (2,3), (3,1), (3,2)$의 $6$개입니다. 첫째 수와 둘째 수를 $X(i, j) = i$, $Y(i, j) = j$로 둡니다. $\Omega$가 유한하므로 분산의 (1)의 (ii)에 의해 분산이 있습니다.

$X$의 값이 $1, 2, 3$인 결과는 두 개씩이므로 $\mathbb{E}(X) = \tfrac{2 + 4 + 6}{6} = 2$이고 $\mathbb{E}(X^2) = \tfrac{2 + 8 + 18}{6} = \tfrac{14}{3}$, 분산의 (2)에 의해 $\operatorname{Var}(X) = \tfrac{14}{3} - 4 = \tfrac{2}{3}$입니다. $Y$도 같은 계산으로 $\mathbb{E}(Y) = 2$, $\operatorname{Var}(Y) = \tfrac{2}{3}$입니다. 여섯 결과에서 $ij$는 $2, 3, 2, 6, 3, 6$이므로 $\mathbb{E}(XY) = \tfrac{22}{6} = \tfrac{11}{3}$이고, (2)에 의해
$$
\operatorname{Cov}(X, Y) = \tfrac{11}{3} - 2 \cdot 2 = -\tfrac{1}{3}
$$
입니다. $\tfrac{2}{3} \cdot \tfrac{2}{3} = \tfrac{4}{9}$의 제곱근은 $\tfrac{2}{3}$이므로 $\operatorname{Corr}(X, Y) = (-\tfrac{1}{3})/(\tfrac{2}{3}) = -\tfrac{1}{2}$입니다. 첫째 수가 크면 남은 수가 작아지기 쉬우므로 공분산이 음수입니다.
:::

:::counterexample[네 점 위에서 상관없지만 독립이 아닌 두 확률변수]
$\Omega = \{1, 2, 3, 4\}$ 위의 균등 확률공간에서
$$
\begin{aligned}
&X(1) = 1,\ X(2) = -1, \\
&X(3) = X(4) = 0, \\
&Y(1) = Y(2) = 0, \\
&Y(3) = 1,\ Y(4) = -1
\end{aligned}
$$
이라 합시다. 모든 $\omega$에서 $X(\omega)Y(\omega) = 0$이므로 $\mathbb{E}(XY) = 0$이고, $\mathbb{E}(X) = \tfrac{1 - 1}{4} = 0$, $\mathbb{E}(Y) = 0$이므로 (2)에 의해 $\operatorname{Cov}(X, Y) = 0$입니다. 그러나 $\{X = 0\} \cap \{Y = 0\} = \{3, 4\} \cap \{1, 2\} = \emptyset$이어서 $P(X = 0, Y = 0) = 0$이고, $P(X = 0)\,P(Y = 0) = \tfrac{1}{2} \cdot \tfrac{1}{2} = \tfrac{1}{4}$이므로 $X$와 $Y$는 독립이 아닙니다. 한쪽이 $0$이 아니면 다른 쪽은 반드시 $0$이라는 관계가 공분산에는 드러나지 않습니다. (4)의 거꾸로는 성립하지 않습니다.
:::

## 확인 질문

:::check[$\operatorname{Var}(X) = 3$이면 $\operatorname{Corr}(X, 2X + 1)$과 $\operatorname{Corr}(X, 1 - 2X)$는 얼마인가?]
(5)의 (ii)를 $a = 1$, $b = 0$과 $Y = X$에 쓰면 됩니다. $2X + 1$은 $c = 2$, $d = 1$이고 $ac = 2 > 0$이므로 $\operatorname{Corr}(X, 2X + 1) = \operatorname{Corr}(X, X) = 1$입니다. $1 - 2X$는 $c = -2$, $d = 1$이고 $ac = -2 < 0$이므로 $\operatorname{Corr}(X, 1 - 2X) = -1$입니다. $\operatorname{Var}(X)$의 값 $3$은 양수라는 것만 쓰입니다.
:::

:::check[$X$와 $Y$의 분산이 있고 $\operatorname{Var}(X) = \operatorname{Var}(Y)$이면 $X + Y$와 $X - Y$는 상관없는가?]
그렇습니다. (3)의 (ii)와 (i)에 의해
$$
\begin{aligned}
&\operatorname{Cov}(X + Y, X - Y) \\
&= \operatorname{Cov}(X, X) - \operatorname{Cov}(X, Y) \\
&\quad + \operatorname{Cov}(Y, X) - \operatorname{Cov}(Y, Y) \\
&= \operatorname{Var}(X) - \operatorname{Var}(Y) = 0
\end{aligned}
$$
입니다.
:::
