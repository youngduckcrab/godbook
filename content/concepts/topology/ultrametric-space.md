---
title: 초거리 공간
title_en: Ultrametric Space
aliases: [초거리, 이등변삼각형 성질, ultrametric, ultrametric inequality, isosceles triangle property]
kind: definition
field: topology
msc: ["54E35", "12J25"]
level: undergrad
summary: "두 점의 거리가 다른 한 점까지의 두 거리 가운데 큰 것을 넘지 않는 거리공간을 초거리 공간이라 한다. 초거리 공간의 세 점 사이의 거리에서는 가장 큰 값이 적어도 두 번 나온다. 체의 절댓값이 정하는 거리공간이 초거리 공간인 것은 정확히 그 절댓값이 비아르키메데스일 때이다."
requires: [metric-space, metric-space-examples, absolute-value, order-properties-of-reals, sequence-in-a-space, absolute-value-on-a-field, non-archimedean-absolute-value, p-adic-absolute-value, even-and-odd, square-root-exists]
sources:
  - ref: stein-algebraic-number-theory
    loc: "14.2.1 p-adic Numbers, Proposition 14.2.8 과 증명, p.149–150; 14.2.3 The Topology of Q_N (is Weird), p.152"
    checked: original
    note: "출처는 유리수체의 N진 거리에서 이 부등식을 증명하고 '“nonarchimedean” triangle inequality' 라 부른다. 증명은 x − z = (x − y) + (y − z) 로 쓰는 것이고, 이 항목의 (3)의 증명도 같다."
  - ref: caruso-p-adic-computations
    loc: "1.1.3 Valuation and norm, p.6"
    checked: original
    note: "출처는 p진수의 거리가 이 부등식을 만족하는 것을 ultrametric 이라 부르고, 두 거리가 다르면 등호가 성립하므로 모든 삼각형이 이등변이라고 적는다. (2)가 이에 해당한다."
  - ref: semmes-p-adic-numbers
    loc: "p.4, 식 (22)"
    checked: original
    note: "식 (22)는 유리수체의 p진 거리이다. 출처는 'ultrametric version of the triangle inequality' 라는 말을 절댓값의 부등식에 쓴다."
  - ref: mathlib4-p-adic-numbers
    loc: "Topology/MetricSpace/Ultra/Basic.lean:47 (IsUltrametricDist), :54 (dist_triangle_max), :60 (dist_eq_max_of_dist_ne_dist), :71 (subtype)"
    checked: original
    note: "차례로 초거리 부등식의 정의와 진술, (2)의 (i), (4)의 (i)에 해당한다."
status: reviewed
review_note: "2026-12-22 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-22
added: 2026-12-22
---

:::statement
거리공간과 그 조건 (i)–(iv)는 [[metric-space|거리공간]]의 것이고, 보통 거리, 이산 거리, 부분공간 거리는 [[metric-space-examples|거리공간의 예]]의 것이다. 두 실수의 최대 $\max\{a, b\}$는 [[absolute-value]]의 것이다.

거리공간 $(X, d)$가 **초거리 공간**(ultrametric space)인 것은 정확히 $X$의 모든 점 $x$, $y$, $z$에 대하여
$$
d(x, z) \le \max\{d(x, y),\ d(y, z)\}
$$
일 때이다. 이 부등식을 **초거리 부등식**(ultrametric inequality)이라 하고, 이때 $d$를 $X$ 위의 **초거리**(ultrametric)라 한다.

다음이 성립한다. (2)와 (5)에서 $(X, d)$는 초거리 공간이고 $x$, $y$, $z$는 $X$의 점이다.

1. (확인할 조건) $X$가 집합이고 함수 $d : X \times X \to \mathbb{R}$가 $X$의 모든 점에서 거리의 조건 (i), (ii), (iii)과 초거리 부등식을 만족하면 $(X, d)$는 거리공간이고, 따라서 초거리 공간이다.
2. (이등변삼각형 성질)
   - (i) $d(x, y) \ne d(y, z)$이면 $d(x, z) = \max\{d(x, y),\ d(y, z)\}$이다.
   - (ii) 세 거리 $d(x, y)$, $d(y, z)$, $d(x, z)$ 가운데 가장 큰 값은 적어도 두 번 나온다. 곧 셋 가운데 둘이 서로 같고 나머지 하나는 그 값 이하이다.
3. (절댓값이 정하는 거리) $K$가 체이고 $|\cdot|$이 $K$ 위의 [[absolute-value-on-a-field|절댓값]]이면, $|\cdot|$이 정하는 거리를 준 $K$가 초거리 공간인 것은 정확히 $|\cdot|$이 [[non-archimedean-absolute-value|비아르키메데스 절댓값]]일 때이다. 특히 $p$가 소수이면 [[p-adic-absolute-value|p진 거리]]를 준 $\mathbb{Q}$는 초거리 공간이다.
4. (부분공간과 예)
   - (i) 초거리 공간의 부분집합에 부분공간 거리를 준 것은 초거리 공간이다.
   - (ii) 이산 거리를 준 집합은 초거리 공간이다.
   - (iii) $X$에 서로 다른 세 점이 없으면 $X$ 위의 거리공간 $(X, d)$는 모두 초거리 공간이다. $X$가 공집합이거나 한 점 집합일 때가 여기에 들어간다.
   - (iv) $S \subseteq \mathbb{R}$에 보통 거리의 부분공간 거리를 줄 때, $S$가 초거리 공간인 것은 정확히 $S$에 서로 다른 세 점이 없을 때이다. 특히 보통 거리를 준 $\mathbb{R}$은 초거리 공간이 아니다.
5. (여러 걸음) $(x_n)$이 $X$의 [[sequence-in-a-space|수열]]이고 $m$, $n$이 $m < n$인 자연수이며 $c$가 실수라 하자. $m \le k < n$인 모든 자연수 $k$에서 $d(x_k, x_{k+1}) \le c$이면 $d(x_m, x_n) \le c$이다. 그 모든 $k$에서 $d(x_k, x_{k+1}) < c$이면 $d(x_m, x_n) < c$이다.
:::

:::english
Metric spaces, the conditions (i)–(iv) for a metric, the usual metric, the discrete metric and subspace metrics are as defined earlier, and $\max\{a, b\}$ is the maximum of two real numbers.

A metric space $(X, d)$ is an **ultrametric space** if and only if $d(x, z) \le \max\{d(x, y), d(y, z)\}$ for all points $x, y, z$ of $X$. This inequality is the **ultrametric inequality**, and $d$ is then called an **ultrametric** on $X$.

The following hold. In (2) and (5), $(X, d)$ is an ultrametric space and $x, y, z$ are points of $X$.

1. (Conditions to check) If $X$ is a set and a function $d : X \times X \to \mathbb{R}$ satisfies conditions (i), (ii), (iii) for a metric and the ultrametric inequality at all points of $X$, then $(X, d)$ is a metric space, and hence an ultrametric space.
2. (Isosceles triangle property)
   - (i) If $d(x, y) \ne d(y, z)$ then $d(x, z) = \max\{d(x, y), d(y, z)\}$.
   - (ii) Among the three distances $d(x, y)$, $d(y, z)$, $d(x, z)$ the largest value occurs at least twice. That is, two of the three are equal and the remaining one is at most that value.
3. (Metrics from absolute values) If $K$ is a field and $|\cdot|$ is an absolute value on $K$, then $K$ with the metric defined by $|\cdot|$ is an ultrametric space if and only if $|\cdot|$ is non-archimedean. In particular, for a prime $p$, $\mathbb{Q}$ with the $p$-adic metric is an ultrametric space.
4. (Subspaces and examples)
   - (i) A subset of an ultrametric space with the subspace metric is an ultrametric space.
   - (ii) A set with the discrete metric is an ultrametric space.
   - (iii) If $X$ does not have three distinct points, every metric space $(X, d)$ is an ultrametric space. This includes the cases where $X$ is empty or has one point.
   - (iv) If $S \subseteq \mathbb{R}$ carries the subspace metric of the usual metric, then $S$ is an ultrametric space if and only if $S$ does not have three distinct points. In particular $\mathbb{R}$ with the usual metric is not an ultrametric space.
5. (Several steps) Let $(x_n)$ be a sequence in $X$, let $m < n$ be natural numbers, and let $c$ be a real number. If $d(x_k, x_{k+1}) \le c$ for every natural number $k$ with $m \le k < n$, then $d(x_m, x_n) \le c$. If $d(x_k, x_{k+1}) < c$ for all these $k$, then $d(x_m, x_n) < c$.
:::

## 직관

보통의 삼각부등식은 돌아가는 길이 곧은 길보다 짧지 않다고 말합니다. 초거리 부등식은 훨씬 많은 것을 요구합니다. $x$에서 $y$를 거쳐 $z$로 갈 때, 두 걸음의 길이를 더할 필요 없이 긴 쪽 한 걸음만으로 $x$와 $z$의 거리를 누를 수 있습니다.

그래서 작은 걸음을 아무리 많이 이어도 멀리 갈 수 없습니다. (5)가 말하는 것이 이것입니다. 실수의 직선에서는 $1$씩 백 번 걸으면 $100$만큼 떨어질 수 있지만, 초거리 공간에서는 길이가 $1$ 이하인 걸음을 백 번 걸어도 처음 자리에서 $1$ 이하의 거리에 있습니다.

(2)는 삼각형의 모양에 관한 말입니다. 세 변 가운데 가장 긴 변이 하나뿐일 수 없습니다. 모든 삼각형이 이등변삼각형이고, 길이가 같은 두 변이 나머지 한 변보다 짧지 않습니다. 두 정수의 차가 $3$의 큰 거듭제곱으로 나누어떨어질수록 가깝다고 재는 $3$진 거리에서 이 모양을 직접 볼 수 있습니다.

## 성질의 증명

:::proof
[[absolute-value]]의 (10)에 있는 최대의 성질을 되풀이해 쓴다. 곧 $\max\{a, b\}$는 $a$와 $b$ 가운데 하나이고 둘 다 그 이하이며, $a$와 $b$가 모두 $c$ 이하이면 $\max\{a, b\} \le c$이다.

**(1).** 조건 (iv)만 보이면 된다. (i)에 의해 $d$의 값은 $0$ 이상이므로 $d(x, y)$와 $d(y, z)$는 모두 $d(x, y) + d(y, z)$ 이하이다. 따라서
$$
\begin{aligned}
d(x, z) &\le \max\{d(x, y),\ d(y, z)\} \\
&\le d(x, y) + d(y, z)
\end{aligned}
$$
이다.

**(2).** (i) $d(x, y) < d(y, z)$라 하자. 초거리 부등식에 의해 $d(x, z) \le d(y, z)$이다. 또 $y$에서 $x$를 거쳐 $z$로 가면
$$
d(y, z) \le \max\{d(y, x),\ d(x, z)\}
$$
이다. 오른쪽의 최대가 $d(y, x) = d(x, y)$이면 $d(y, z) \le d(x, y)$가 되어 가정과 어긋나므로 최대는 $d(x, z)$이고, $d(y, z) \le d(x, z)$이다. 따라서 $d(x, z) = d(y, z) = \max\{d(x, y),\ d(y, z)\}$이다. $d(y, z) < d(x, y)$이면 $x$와 $z$를 바꾸고 거리의 대칭성을 쓰면 된다.

(ii) $d(x, y) = d(y, z)$이면 초거리 부등식에 의해 $d(x, z)$는 그 값 이하이다. $d(x, y) \ne d(y, z)$이면 (i)에 의해 $d(x, z)$는 두 거리 가운데 큰 것과 같고, 다른 하나는 그보다 작다.

**(3).** $|\cdot|$이 비아르키메데스 절댓값이면, $x - z = (x - y) + (y - z)$이므로 강한 삼각부등식에 의해 $|x - z| \le \max\{|x - y|,\ |y - z|\}$이다. 거꾸로 $K$가 초거리 공간이라 하고 $x, y \in K$라 하자. 세 점 $x$, $0$, $-y$에 초거리 부등식을 쓰면
$$
\begin{aligned}
|x + y| &= d(x, -y) \\
&\le \max\{d(x, 0),\ d(0, -y)\} \\
&= \max\{|x|,\ |y|\}
\end{aligned}
$$
이다. 두 등호는 [[absolute-value-on-a-field|체 위의 절댓값]]의 (1)의 (i)과 (7)의 (i)이다. 곧 $|\cdot|$은 비아르키메데스 절댓값이다. $p$진 절댓값은 [[p-adic-absolute-value|p진 절댓값]]의 (1)에 의해 비아르키메데스 절댓값이다.

**(4).** (i) 부분공간 거리의 값은 $d$의 값이므로 초거리 부등식이 그대로 성립한다.

(iii) $X$의 점 $x$, $y$, $z$를 잡으면 셋이 모두 다르지는 않다. $x = z$이면 $d(x, z) = 0$이고 오른쪽은 $0$ 이상이다. $x = y$이면 $d(x, z) = d(y, z)$이고, $y = z$이면 $d(x, z) = d(x, y)$이므로 어느 경우나 초거리 부등식이 성립한다.

(ii) (iii)의 증명에서 본 것처럼 $x$, $y$, $z$ 가운데 같은 것이 있으면 초거리 부등식이 성립한다. 셋이 모두 다르면 세 거리가 모두 $1$이므로 역시 성립한다.

(iv) $S$에 서로 다른 세 점이 없으면 (iii)에 의해 초거리 공간이다. $S$에 서로 다른 세 점이 있으면 그것을 작은 것부터 $a < b < c$라 하자. $c - a = (b - a) + (c - b)$이고 $b - a$와 $c - b$는 양수이므로 $c - a$는 두 수 모두보다 크다. 곧 $d(a, c) > \max\{d(a, b),\ d(b, c)\}$이므로 $S$는 초거리 공간이 아니다. $\mathbb{R}$에는 서로 다른 세 점 $0$, $1$, $2$가 있다.

**(5).** $m$을 고정하고 $n > m$에 대한 귀납으로 보인다. $n = m + 1$이면 가정이 곧 결론이다. $n$에서 성립한다고 하고 $m \le k < n + 1$인 모든 $k$에서 $d(x_k, x_{k+1}) \le c$라 하자. 귀납 가정에 의해 $d(x_m, x_n) \le c$이고, $d(x_n, x_{n+1}) \le c$이다. 세 점 $x_m$, $x_n$, $x_{n+1}$에 초거리 부등식을 쓰면 $d(x_m, x_{n+1})$은 이 두 거리의 최대 이하이므로 $d(x_m, x_{n+1}) \le c$이다. $<$인 경우도 최대가 두 수 가운데 하나라는 것에서 같은 방법으로 나온다.
:::

## 예시와 반례

:::example[3진 거리의 두 삼각형]
$\mathbb{Q}$에 $3$진 거리를 줍시다. 세 점 $0$, $3$, $4$에서 $|3 - 0|_3 = 1/3$이고 $|4 - 3|_3 = 1$이며 $|4 - 0|_3 = 1$입니다. 가장 큰 값 $1$이 두 번 나오고, 나머지 한 변이 더 짧습니다. 세 점 $0$, $1$, $2$에서는 세 차 $1$, $1$, $2$가 모두 $3$으로 나누어떨어지지 않으므로 세 거리가 모두 $1$입니다. 이 삼각형은 정삼각형입니다.
:::

:::counterexample[이등변인 것만으로는 부족하다]
세 점의 거리에 같은 값이 두 번 나온다고 해서 초거리 부등식이 성립하는 것은 아닙니다. 보통 거리를 준 $\mathbb{R}$의 세 점 $0$, $1$, $2$에서 세 거리는 $1$, $1$, $2$입니다. 같은 값이 둘 있지만 그것이 가장 큰 값이 아니어서 $2 \le \max\{1, 1\}$이 깨집니다.
:::

:::counterexample[거리의 제곱근]
$\mathbb{R}$의 두 점 $x$, $y$ 사이를 거리 대신 [[square-root-exists|제곱근]] $\sqrt{|x - y|}$로 재어 봅시다. $1$보다 먼 두 점 사이는 짧아지지만, 세 점 $0$, $1$, $2$에서 $\sqrt{2} > 1 = \max\{\sqrt{1}, \sqrt{1}\}$이므로 초거리 부등식은 여전히 성립하지 않습니다.
:::

## 확인 질문

:::check[초거리 공간의 세 점에서 $d(x, y) = 2$이고 $d(y, z) = 5$입니다. $d(x, z)$는 얼마일까요?]
$5$입니다. 두 거리가 다르므로 (2)의 (i)에 의해 $d(x, z) = \max\{2, 5\} = 5$입니다.
:::

:::check[$2$진 거리를 준 $\mathbb{Q}$에 서로 다른 세 점을 잡아 세 거리를 모두 같게 만들 수 있을까요?]
없습니다. 서로 다른 유리수 $x$, $y$, $z$에서 $|x - y|_2 = |y - z|_2 = 2^{-k}$라 합시다. $x - y$와 $y - z$는 분자와 분모가 홀수인 분수에 $2^k$를 곱한 것입니다. 두 분수의 합은 분모가 홀수이고 분자가 홀수 둘의 합, 곧 짝수이므로 $|x - z|_2 = |(x - y) + (y - z)|_2$는 $2^{-k}$보다 작습니다. $3$진 거리에서는 위의 예시처럼 그런 세 점이 있습니다.
:::
