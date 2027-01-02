---
title: 확실성 등가
title_en: The Certainty Equivalent
aliases: [확실성 등가, 효용함수, 기대효용, certainty equivalent, utility function, expected utility]
kind: definition
field: mathematical-finance
msc: ["91B16", "26A51"]
level: undergrad
summary: 순증가인 연속함수를 효용함수라 하고, 확률변수의 기대효용과 같은 효용을 주는 상수를 확실성 등가라 한다. 확실성 등가가 늘 평균 이하인 것은 정확히 효용함수가 오목일 때이다.
requires: [discrete-probability-space, random-variable-and-its-distribution, expectation, linearity-of-expectation, jensen-inequality-for-expectation, inverse-of-strictly-monotone-function, convex-function, interval, continuous-function, derivative-and-monotonicity, natural-logarithm, laws-of-logarithm, exponential-function, real-power, finite-set]
sources:
  - ref: coelho-mathfinlib
    loc: "MathFinLib/Choice/Utility/CertaintyEquivalent.lean, certaintyEquivalent 72행, certaintyEquivalent_eq_of 77행, certaintyEquivalent_eq_of_expectedUtility 87행; MathFinLib/Risk/EntropicRisk.lean, certaintyEquivalent_caraUtility_eq_neg_entropicRisk 539행"
    checked: original
    note: "출처는 기대효용 이상의 효용을 주는 상수들의 하한으로 정하고, 77행에서 순증가인 효용함수에 대하여 그것이 u(c) = E[u(X)] 의 해임을 보인다. 이 항목은 그 해로 정한다. 87행은 유한한 상태 공간의 경우이다. 예시 '지수 효용'의 식은 539행과 같은 대상이다."
  - ref: lorig-introduction-to-financial-derivatives
    loc: "4.2.4 Answer 3: Indifference pricing, pp.77–78"
    checked: original
    note: "효용함수가 증가하고 오목하다고 설명하고 예로 −exp(−γx) 를 든다. 이 항목은 오목을 정의에 넣지 않고, (2)에서 오목과 같은 말을 확실성 등가로 적는다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
$I$는 [[interval|구간]]이고 $U : I \to \mathbb{R}$는 [[derivative-and-monotonicity|순증가]]인 [[continuous-function|연속함수]]라 하자. 이 항목과 이것을 인용하는 항목에서 이런 $U$를 **효용함수**(utility function)라 한다. 표본공간이 [[finite-set|유한집합]]인 [[discrete-probability-space|이산 확률공간]]을 유한 확률공간이라 하고, 이런 $(\Omega, m)$ 위의 [[random-variable-and-its-distribution|확률변수]] $X$는 모든 $\omega \in \Omega$에서 $X(\omega) \in I$라 하자. $\omega$에서의 값이 $U(X(\omega))$인 확률변수를 $U(X)$로 쓰고, 그 [[expectation|기댓값]] $\mathbb{E}(U(X))$를 $X$의 **기대효용**(expected utility)이라 한다. 표본공간이 유한집합이므로 이 기댓값은 늘 있다.

**확실성 등가.** $U(c) = \mathbb{E}(U(X))$인 $c \in I$가 정확히 하나 있다(아래 증명). 이 $c$를 $U$에 대한 $X$의 **확실성 등가**(certainty equivalent)라 하고 $\operatorname{ce}_U(X)$로 쓴다.

다음이 성립한다. (1)에서 $X$, $Y$는 같은 유한 확률공간 위의 확률변수이고 값이 모두 $I$에 든다.

1. (기본 성질)
   - (i) $s$와 $t$가 $m(\omega) > 0$인 $\omega$에서의 $X(\omega)$ 가운데 가장 작은 것과 가장 큰 것이면 $s \le \operatorname{ce}_U(X) \le t$이다. 특히 $P(X = c) = 1$인 $c \in I$가 있으면 $\operatorname{ce}_U(X) = c$이다.
   - (ii) $\operatorname{ce}_U(X) \le \operatorname{ce}_U(Y)$인 것은 정확히 $\mathbb{E}(U(X)) \le \mathbb{E}(U(Y))$일 때이다. 특히 $m(\omega) > 0$인 모든 $\omega$에서 $X(\omega) \le Y(\omega)$이면 $\operatorname{ce}_U(X) \le \operatorname{ce}_U(Y)$이다.
   - (iii) $k > 0$과 $l$이 실수이고 $x \in I$에서 $W(x) = kU(x) + l$이면 $W$도 효용함수이고 $\operatorname{ce}_W(X) = \operatorname{ce}_U(X)$이다.
2. (**오목과 평균**) $U$가 [[convex-function|오목]]인 것은 정확히, 모든 유한 확률공간과 그 위의 값이 $I$에 드는 모든 확률변수 $X$에서
   $$
   \operatorname{ce}_U(X) \le \mathbb{E}(X)
   $$
   일 때이다.
3. (순오목) $U$가 순오목인 것은 정확히, 모든 유한 확률공간과 그 위의 값이 $I$에 드는 확률변수 $X$ 가운데 확률 $1$로 상수인 것을 뺀 모든 $X$에서 $\operatorname{ce}_U(X) < \mathbb{E}(X)$일 때이다.
:::

:::english
Let $I$ be an interval and $U : I \to \mathbb{R}$ a strictly increasing continuous function. Here and in the items that cite this one, such a $U$ is called a utility function. A discrete probability space whose sample space is a finite set is called a finite probability space; let $X$ be a random variable on such a space $(\Omega, m)$ with $X(\omega) \in I$ for all $\omega \in \Omega$. The random variable with the value $U(X(\omega))$ at $\omega$ is written $U(X)$, and its expectation $\mathbb{E}(U(X))$, which always exists because the sample space is finite, is called the expected utility of $X$.

**Certainty equivalent.** There is exactly one $c \in I$ with $U(c) = \mathbb{E}(U(X))$ (proved below). It is called the certainty equivalent of $X$ for $U$ and written $\operatorname{ce}_U(X)$.

The following hold. In (1), $X$ and $Y$ are random variables on the same finite probability space with all values in $I$.

1. (Basic properties)
   - (i) If $s$ and $t$ are the least and the greatest of the values $X(\omega)$ with $m(\omega) > 0$, then $s \le \operatorname{ce}_U(X) \le t$. In particular, if $P(X = c) = 1$ for some $c \in I$, then $\operatorname{ce}_U(X) = c$.
   - (ii) $\operatorname{ce}_U(X) \le \operatorname{ce}_U(Y)$ if and only if $\mathbb{E}(U(X)) \le \mathbb{E}(U(Y))$. In particular, if $X(\omega) \le Y(\omega)$ for all $\omega$ with $m(\omega) > 0$, then $\operatorname{ce}_U(X) \le \operatorname{ce}_U(Y)$.
   - (iii) If $k > 0$ and $l$ are real and $W(x) = kU(x) + l$ for $x \in I$, then $W$ is a utility function too and $\operatorname{ce}_W(X) = \operatorname{ce}_U(X)$.
2. (Concavity and the mean) $U$ is concave if and only if
   $$
   \operatorname{ce}_U(X) \le \mathbb{E}(X)
   $$
   for every random variable $X$ with values in $I$ on every finite probability space.
3. (Strict concavity) $U$ is strictly concave if and only if $\operatorname{ce}_U(X) < \mathbb{E}(X)$ for every random variable $X$ with values in $I$ on every finite probability space, except those that are constant with probability $1$.
:::

## 직관

결과가 정해지지 않은 금액 $X$와 정해진 금액 $c$를 견주려면 자가 필요합니다. 효용함수는 금액마다 점수를 매기는 자이고, 기대효용은 점수의 평균입니다. 확실성 등가는 그 평균 점수를 금액으로 되돌린 것입니다.

눈금이 고르지 않은 온도계로 평균을 내는 일과 비슷합니다. 눈금을 읽어 평균을 낸 다음 그 눈금에 해당하는 온도를 찾으면, 온도를 바로 평균한 것과 다를 수 있습니다. 온도가 높을수록 같은 온도 차이에 눈금이 더 조금씩 올라가는 온도계가 오목한 $U$의 경우이고, 이때 되돌린 온도는 평균 온도를 넘지 않습니다. 이것이 (2)입니다.

(1)의 (iii)에 의해 눈금을 양수배하거나 옮겨도 확실성 등가는 바뀌지 않습니다. 그래서 효용의 값 자체보다 $\operatorname{ce}_U$가 견주기에 편합니다. 확실성 등가는 금액과 같은 단위를 갖습니다.

효용함수는 이 모형의 재료입니다. 사람이 실제로 어떤 효용함수를 따르는지, 어떤 것을 따라야 하는지는 이 사이트에서 말하지 않습니다.

## 성질의 증명

:::proof
**확실성 등가가 정해진다.** [[inverse-of-strictly-monotone-function|순단조함수의 역함수]]의 (4)에 의해 $U(I)$는 구간이다. $U(X)$의 값은 모두 $U(I)$에 들므로 [[jensen-inequality-for-expectation|기댓값의 옌센 부등식]]의 (1)에 의해 $\mathbb{E}(U(X)) \in U(I)$이다. 같은 역함수 항목의 (2)에 의해 $U$는 단사이므로 $U(c) = \mathbb{E}(U(X))$인 $c \in I$가 정확히 하나 있다.

**(1)의 (i).** $m(\omega) > 0$인 모든 $\omega$에서 $U(s) \le U(X(\omega)) \le U(t)$이다. $m(\omega)$를 곱해 더하면 $m$의 값의 합이 $1$이므로 $U(s) \le \mathbb{E}(U(X)) \le U(t)$이다. $U$가 순증가이므로 역함수 항목의 (1)에 의해 $s \le \operatorname{ce}_U(X) \le t$이다. $P(X = c) = 1$이면 $s = t = c$이다.

**(1)의 (ii).** $U(\operatorname{ce}_U(X)) = \mathbb{E}(U(X))$이고 $U(\operatorname{ce}_U(Y)) = \mathbb{E}(U(Y))$이므로, 첫 문장은 역함수 항목의 (1)이다. $m(\omega) > 0$인 모든 $\omega$에서 $X(\omega) \le Y(\omega)$이면 그런 $\omega$에서 $U(X(\omega)) \le U(Y(\omega))$이므로, $m(\omega)$를 곱해 더하면 $\mathbb{E}(U(X)) \le \mathbb{E}(U(Y))$이다.

**(1)의 (iii).** $k > 0$이므로 $W$는 순증가인 연속함수이다. $c = \operatorname{ce}_U(X)$이면 $W(c) = k\mathbb{E}(U(X)) + l = \mathbb{E}(W(X))$이다.

**(2)의 증명.** $U$가 오목이라 하자. 옌센 부등식의 (1)에 의해 $\mathbb{E}(X) \in I$이고 (3)에 의해 $U(\operatorname{ce}_U(X)) = \mathbb{E}(U(X)) \le U(\mathbb{E}(X))$이다. 따라서 $\operatorname{ce}_U(X) \le \mathbb{E}(X)$이다.

거꾸로 늘 $\operatorname{ce}_U(X) \le \mathbb{E}(X)$라 하자. $x, y \in I$이고 $0 \le t \le 1$이라 하자. 표본공간 $\{1, 2\}$에 $m(1) = 1 - t$, $m(2) = t$를 주고 $X(1) = x$, $X(2) = y$로 두면 $\mathbb{E}(X) = (1 - t)x + ty$이고
$$
\begin{aligned}
&(1 - t)U(x) + tU(y) \\
&\quad = \mathbb{E}(U(X)) \\
&\quad = U(\operatorname{ce}_U(X)) \\
&\quad \le U((1 - t)x + ty)
\end{aligned}
$$
이다. 따라서 $U$는 오목이다.

**(3)의 증명.** $U$가 순오목이고 $X$가 확률 $1$로 상수가 아니라 하자. 순볼록인 $-U$에 옌센 부등식의 (3)과 (4)를 쓰면 $-U(\mathbb{E}(X)) < -\mathbb{E}(U(X))$이다. 따라서 $U(\operatorname{ce}_U(X)) < U(\mathbb{E}(X))$이고 $\operatorname{ce}_U(X) < \mathbb{E}(X)$이다.

거꾸로 확률 $1$로 상수가 아닌 모든 $X$에서 $\operatorname{ce}_U(X) < \mathbb{E}(X)$라 하자. $x \ne y$이고 $0 < t < 1$이면 (2)의 증명의 $X$는 두 값을 모두 양의 확률로 가지므로 확률 $1$로 상수가 아니다. 그 증명의 식에서 마지막 부등호가 $<$로 바뀌므로 $(1 - t)U(x) + tU(y) < U((1 - t)x + ty)$이다. 곧 $U$는 순오목이다.
:::

## 예시와 반례

:::example[로그 효용과 기하평균]
$I = \mathbb{R}_{>0}$, $U = \ln$이라 합시다. $X$가 양수 $x_1, \dots, x_n$을 확률 $\frac{1}{n}$씩으로 가지면 $\ln \operatorname{ce}_U(X) = \frac{1}{n}(\ln x_1 + \cdots + \ln x_n)$이므로 $\operatorname{ce}_U(X)$는 기하평균 $(x_1 \cdots x_n)^{1/n}$입니다. 값이 $1$과 $4$이고 확률이 $\frac{1}{2}$씩이면 $\operatorname{ce}_U(X) = 2$이고 평균은 $\frac{5}{2}$입니다.
:::

:::example[지수 효용]
$a > 0$이고 $x \in \mathbb{R}$에서 $U(x) = -\exp(-ax)$라 합시다. $U$는 순증가인 연속함수이고
$$
\operatorname{ce}_U(X) = -\frac{1}{a}\ln \mathbb{E}(\exp(-aX))
$$
입니다. 실수 $c$에서 $\exp(-a(X + c)) = \exp(-ac)\exp(-aX)$이므로 $\operatorname{ce}_U(X + c) = \operatorname{ce}_U(X) + c$입니다. 정해진 금액을 더하면 확실성 등가가 그만큼 커집니다.
:::

:::counterexample[볼록한 효용함수에서는 확실성 등가가 평균보다 클 수 있다]
$I = \mathbb{R}_{>0}$이고 $U(x) = x^2$이라 합시다. $X$가 $1$과 $7$을 확률 $\frac{1}{2}$씩으로 가지면 $\mathbb{E}(U(X)) = 25$이므로 $\operatorname{ce}_U(X) = 5$이고 평균은 $4$입니다. $U$는 오목이 아닙니다.
:::

## 확인 질문

:::check[$U(x) = x$이면 확실성 등가는 무엇인가요?]
$\operatorname{ce}_U(X) = \mathbb{E}(X)$입니다. $U$는 오목이지만 순오목이 아니고, (3)의 부등식이 성립하지 않습니다.
:::

:::check[로그 효용에서 확률 $\frac{1}{2}$씩으로 $X$의 값이 $2$와 $8$이면 $\operatorname{ce}_U(X)$는 얼마인가요?]
$\sqrt{2 \cdot 8} = 4$입니다. 평균 $5$보다 작습니다. 값이 $1$과 $4$일 때의 확실성 등가 $2$의 두 배인데, 로그 효용에서는 $X$를 양수배하면 확실성 등가도 같은 배가 되기 때문입니다.
:::
