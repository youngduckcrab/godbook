---
title: 함수공간이 정하는 분류기의 VC 차원
title_en: VC Dimension of Classifiers Defined by a Function Space
aliases: [유한차원 함수공간의 VC 차원, VC dimension of a vector space of functions]
kind: theorem
field: combinatorics
msc: ["05D05", "68Q32", "15A03"]
level: undergrad
summary: 집합 X 위의 실함수로 이루어진 k 차원 공간 E 에서 함수 f 마다 f 가 0 이상인 곳을 1 로 표시하면, 이렇게 얻은 가설류의 VC 차원은 꼭 k 이다. 정해진 함수 g 를 더해 f + g 가 0 이상인 곳을 표시해도 같다. 위쪽 한계는 점 k + 1 개에서의 값들이 만족하는 일차 관계식에서, 아래쪽 한계는 값을 마음대로 정할 수 있는 점 k 개를 골라 얻는다.
requires: [shattering-and-growth-function, vc-dimension, real-function-space, subspace, dimension, linear-map, rank-nullity-theorem, injective-iff-surjective-equal-dimension, standard-inner-product, orthogonal-complement, vc-dimension-examples]
proof: full
sources:
  - ref: liang-statistical-learning-theory
    loc: "3.11 VC dimension, Theorem 10 과 증명, pp. 77–78"
    checked: original
    note: "Theorem 10 은 g = 0 일 때의 위쪽 한계 VC(H) ≤ dim(F) 이다. 점들에서의 값으로 보내는 선형사상의 상과 직교하는 0 이 아닌 벡터 c 를 잡아 c 의 부호대로 표시하면 모순이 된다는 증명이고, 이 항목의 (2)에서 g = 0 일 때가 이것이다. Theorem 10 은 등호와 g 를 더한 꼴을 적지 않는다. (1), (2)의 아래쪽 한계, g 가 있는 경우, (3)의 증명은 이 항목에서 적은 것이다. 모수의 개수가 아니라 함수공간의 차원이 중요하다는 말과 모수가 하나인 사인의 예(p. 77)가 반례 '부분공간이 아니면 차원을 세는 것만으로는 안 된다'의 내용이다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
성장함수와 부서지는 집합은 [[shattering-and-growth-function|부서지는 집합과 성장함수]], $\operatorname{VCdim}$은 [[vc-dimension|VC 차원]]의 것이다. $X$에서 $\mathbb{R}$로의 함수 전체의 벡터공간 $\mathbb{R}^X$와 $\mathbb{R}^k$는 [[real-function-space|실숫값 함수의 공간과 ℝⁿ]], 부분공간은 [[subspace|부분공간]], 차원은 [[dimension|차원]]의 것이다.

$X$가 공집합이 아닌 집합이고 $E$가 $\mathbb{R}^X$의 부분공간이며 $\dim E = k \ge 1$이라 하자. $f \in \mathbb{R}^X$에 대하여 $f(x) \ge 0$이면 값이 $1$, $f(x) < 0$이면 값이 $0$인 함수를 $\operatorname{pos} f : X \to \{0, 1\}$로 쓴다.

1. (값을 마음대로 정할 수 있는 점) $f$를 $(f(x_1), \dots, f(x_k))$로 보내는 함수 $E \to \mathbb{R}^k$가 전단사인 선형사상이 되는 $x_1, \dots, x_k \in X$가 있다. 이 $x_1, \dots, x_k$는 서로 다르다.
2. (VC 차원) $g \in \mathbb{R}^X$가 정해진 함수이면
   $$
   \operatorname{VCdim} \{\operatorname{pos}(f + g) : f \in E\} = k
   $$
   이다. 특히 $\operatorname{VCdim} \{\operatorname{pos} f : f \in E\} = k$이다.
3. (부등호를 바꾸기) $f(x) + g(x) > 0$이면 값이 $1$이고 그 밖에서 값이 $0$인 함수를 모든 $f \in E$에 걸쳐 모은 가설류의 VC 차원도 $k$이다.
:::

:::english
The growth function and shattered sets are as in the entry on them, and $\operatorname{VCdim}$ is as in the entry on the VC dimension. The vector space $\mathbb{R}^X$ of all functions from $X$ to $\mathbb{R}$ and $\mathbb{R}^k$ are as in the entry on spaces of real-valued functions; subspaces and dimension are as in the entries on them.

Let $X$ be a nonempty set and $E$ a subspace of $\mathbb{R}^X$ with $\dim E = k \ge 1$. For $f \in \mathbb{R}^X$ write $\operatorname{pos} f : X \to \{0, 1\}$ for the function with value $1$ where $f(x) \ge 0$ and $0$ where $f(x) < 0$.

1. (Points at which values can be prescribed) There are $x_1, \dots, x_k \in X$ such that the function $E \to \mathbb{R}^k$ sending $f$ to $(f(x_1), \dots, f(x_k))$ is a bijective linear map. These $x_1, \dots, x_k$ are distinct.
2. (VC dimension) If $g \in \mathbb{R}^X$ is a fixed function, then
   $$
   \operatorname{VCdim} \{\operatorname{pos}(f + g) : f \in E\} = k.
   $$
   In particular $\operatorname{VCdim} \{\operatorname{pos} f : f \in E\} = k$.
3. (Strict inequality) The class of all functions with value $1$ where $f(x) + g(x) > 0$ and $0$ elsewhere, for $f \in E$, also has VC dimension $k$.
:::

## 직관

많은 분류기는 실숫값 함수의 부호로 정해집니다. 직선으로 평면을 둘로 나누는 것은 일차함수의 부호를 보는 것이고, 원의 안과 밖을 나누는 것은 이차식의 부호를 보는 것입니다. 함수들이 유한차원 공간을 이루면 VC 차원은 그 차원과 같습니다.

점 $k + 1$개에서의 값을 늘어놓으면 $\mathbb{R}^{k+1}$의 벡터가 됩니다. $E$의 함수로 얻는 벡터들은 차원이 $k$ 이하인 부분공간을 이루므로 모두가 만족하는 일차 관계식이 하나 있습니다. 계수 가운데 음수인 것이 있게 부호를 고른 다음 계수와 부호를 맞추어 표시하면, 더한 값이 양수가 되어 관계식이 깨집니다. 그래서 그 표시는 나타날 수 없습니다.

점을 $k$개만 잘 고르면 그런 관계식이 없습니다. 값을 마음대로 정할 수 있으므로 부호도 마음대로 정할 수 있습니다. $g$를 더해도 값을 마음대로 정할 수 있다는 것은 바뀌지 않습니다. $g$의 값만큼 빼고 시작하면 되기 때문입니다.

## 증명

:::idea
점들에서의 값으로 보내는 선형사상을 본다. 점이 $k + 1$개이면 상이 전체가 아니므로 상과 직교하는 $0$이 아닌 벡터가 있고, 점이 $k$개이면 상이 전체가 되도록 점을 하나씩 고를 수 있다.
:::

:::hint
(1)은 점을 하나씩 늘리며 증명하십시오. 지금까지 고른 점에서 모두 $0$이 되는 $0$이 아닌 $f \in E$가 있으면, $f$가 $0$이 아닌 점을 다음 점으로 고릅니다.
:::

:::hint
(2)의 위쪽 한계에서는 $c$와 $-c$ 가운데 어느 것을 쓸지를 $\sum_i c_i g(x_i)$의 부호를 보고 정하십시오.
:::

:::proof
$x_1, \dots, x_m \in X$이면 $f$를 $(f(x_1), \dots, f(x_m))$으로 보내는 함수 $T : E \to \mathbb{R}^m$은, 함수의 합과 스칼라배의 값이 값의 합과 스칼라배이므로 [[linear-map|선형사상]]이다.

**(1)의 증명.** $1 \le m \le k$인 정수 $m$에 대하여, $f$를 $(f(x_1), \dots, f(x_m))$으로 보내는 선형사상 $E \to \mathbb{R}^m$이 전사인 $x_1, \dots, x_m \in X$가 있음을 $m$에 관한 귀납법으로 보인다. $m = 1$이면, $\dim E \ge 1$이므로 $0$이 아닌 $f \in E$가 있고 $f(x_1) \ne 0$인 $x_1 \in X$가 있다. $t \in \mathbb{R}$이면 $E$의 원소 $t f(x_1)^{-1} f$의 $x_1$에서의 값이 $t$이므로 전사이다.

$m < k$이고 $x_1, \dots, x_m$이 정해졌다고 하자. 그 선형사상을 $T_m$이라 하면 [[rank-nullity-theorem|차원 정리]]에 의해 $\dim \operatorname{Ker} T_m = k - m \ge 1$이므로 $x_1, \dots, x_m$에서 모두 $0$인 $0$이 아닌 $f \in E$가 있다. $f(x_{m+1}) \ne 0$인 $x_{m+1} \in X$를 하나 정한다. $t_1, \dots, t_{m+1} \in \mathbb{R}$이면 $x_1, \dots, x_m$에서의 값이 $t_1, \dots, t_m$인 $u \in E$가 있고,
$$
u + \frac{t_{m+1} - u(x_{m+1})}{f(x_{m+1})} f
$$
의 $x_1, \dots, x_{m+1}$에서의 값은 $t_1, \dots, t_{m+1}$이다. 따라서 $m + 1$에서도 성립한다.

$m = k$이면 $T_k : E \to \mathbb{R}^k$는 차원이 같은 공간 사이의 전사인 선형사상이므로 [[injective-iff-surjective-equal-dimension|차원이 같은 공간 사이의 선형사상]]에 의해 전단사이다. $i \ne j$이고 $x_i = x_j$이면 $i$번째 값과 $j$번째 값이 다른 벡터가 상에 들 수 없으므로 $x_1, \dots, x_k$는 서로 다르다.

**(2)의 증명.** *아래쪽 한계.* (1)의 $x_1, \dots, x_k$를 쓰고 $C = \{x_1, \dots, x_k\}$라 하자. $y : C \to \{0, 1\}$이 함수이면 모든 $i$에서
$$
f(x_i) = y(x_i) - \tfrac{1}{2} - g(x_i)
$$
인 $f \in E$가 있다. $f(x_i) + g(x_i) = y(x_i) - \frac{1}{2}$은 $y(x_i) = 1$이면 양수이고 $y(x_i) = 0$이면 음수이므로 $\operatorname{pos}(f + g)$는 $C$에서 $y$와 같다. $C$는 원소를 $k$개 가지므로 VC 차원은 $k$ 이상이다.

*위쪽 한계.* $x_1, \dots, x_{k+1}$이 $X$의 서로 다른 원소라 하고 $T : E \to \mathbb{R}^{k+1}$이 이 점들에서의 값으로 보내는 선형사상이라 하자. $R = \operatorname{Ran} T$라 하면 차원 정리에 의해 $\dim R \le k$이다. $\mathbb{R}^{k+1}$에 [[standard-inner-product|표준내적]]을 주면 [[orthogonal-complement|직교 여공간]]의 (4)에 의해 $\dim R^{\perp} \ge 1$이므로 $0$이 아닌 $c \in R^{\perp}$가 있다. 곧 모든 $f \in E$에서 $\sum_{i=1}^{k+1} c_i f(x_i) = 0$이다. $\gamma = \sum_{i=1}^{k+1} c_i g(x_i)$라 하면 모든 $f \in E$에서
$$
\sum_{i=1}^{k+1} c_i \bigl(f(x_i) + g(x_i)\bigr) = \gamma \qquad (\ast)
$$
이다. $c$를 $-c$로 바꾸면 $\gamma$의 부호가 바뀌므로 $\gamma \le 0$이라 해도 된다. $\gamma = 0$이면 $c \ne 0$이므로 필요하면 다시 $c$를 $-c$로 바꾸어 $c_i < 0$인 $i$가 있다고 해도 된다.

$c_i \ge 0$이면 $y(x_i) = 1$이고 $c_i < 0$이면 $y(x_i) = 0$인 표시 $y$를 생각하자. $\{x_1, \dots, x_{k+1}\}$에서 $\operatorname{pos}(f + g)$가 $y$와 같은 $f \in E$가 있다고 하자. $c_i \ge 0$이면 $f(x_i) + g(x_i) \ge 0$이고 $c_i < 0$이면 $f(x_i) + g(x_i) < 0$이므로 $(\ast)$의 왼쪽의 항은 모두 $0$ 이상이고, $c_i < 0$인 항은 양수이다. $\gamma < 0$이면 왼쪽이 $0$ 이상이라는 것과 모순이고, $\gamma = 0$이면 $c_i < 0$인 $i$가 있어 왼쪽이 양수이므로 모순이다. 따라서 $y$는 나타나지 않고, 원소를 $k + 1$개 갖는 집합은 하나도 부서지지 않는다. VC 차원의 (1)의 (iii)에 의해 VC 차원은 $k$이다.

$g$를 모든 점에서 $0$인 함수로 두면 둘째 문장이 나온다.

**(3)의 증명.** $f(x) + g(x) > 0$인 것은 $-f(x) - g(x) \ge 0$이 아닌 것과 같다. 따라서 (3)의 가설류는 $\{\operatorname{pos}(-f - g) : f \in E\}$의 함수 $h$를 모두 $1 - h$로 바꾼 것이다. $E$는 부분공간이므로 $f$가 $E$ 전체를 움직일 때 $-f$도 $E$ 전체를 움직이고, 앞의 가설류는 $\{\operatorname{pos}(f - g) : f \in E\}$와 같다. 그 VC 차원은 (2)에 의해 $k$이고, VC 차원의 (4)에 의해 $1 - h$로 바꾸어도 같다.
:::

## 예시와 반례

:::example[상수함수만 있는 경우]
$E$가 $X$ 위의 상수함수 전체이면 $k = 1$입니다. $\operatorname{pos} f$는 모든 점에서 $1$이거나 모든 점에서 $0$입니다. 점 하나는 부서지고, 점 두 개 위에서는 $(1, 0)$이 나오지 않으므로 VC 차원은 $1$입니다.

이제 $X = \mathbb{R}$이고 $g(x) = x$라 합시다. $\operatorname{pos}(f + g)$는 어떤 실수 $a$에 대하여 $x \ge a$이면 $1$인 함수이고, 이런 함수 전체의 VC 차원도 (2)에 의해 $1$입니다.
:::

:::example[이차식]
$\mathbb{R}$ 위에서 $c_0 + c_1 x + c_2 x^2$ 꼴의 함수 전체는 $3$차원이므로 $\{\operatorname{pos} f : f \in E\}$의 VC 차원은 $3$입니다. 점 $1, 2, 3$에서의 값은 마음대로 정할 수 있습니다. 점 네 개 $1 < 2 < 3 < 4$에서 무늬 $(1, 0, 1, 0)$이 나오려면 부호가 세 번 바뀌어야 하는데 이차식은 그럴 수 없습니다.
:::

:::counterexample[부분공간이 아니면 차원을 세는 것만으로는 안 된다]
$E$가 부분공간이라는 가정을 빼고 "함수를 정하는 실수의 개수"로 바꾸면 (2)는 거짓입니다. $x$에서의 값이 $\sin(\theta x)$인 함수를 모든 실수 $\theta$에 걸쳐 모은 집합은 실수 하나로 정해지지만 합에 대하여 닫혀 있지 않습니다. 이 함수들이 양수인 곳을 표시한 가설류의 VC 차원은 [[vc-dimension-examples|VC 차원의 예]]의 (5)에 의해 $\infty$입니다.
:::

## 확인 질문

:::check[X 가 원소를 5 개 갖는 집합이고 E 가 X 위의 실함수 전체이면 VC 차원은 얼마인가?]
$\dim \mathbb{R}^X = 5$이므로 $5$입니다. 이때 $\{\operatorname{pos} f : f \in E\}$는 $X$ 위의 모든 $0$-$1$ 함수의 집합입니다. 점이 $6$개인 집합은 $X$ 안에 없습니다.
:::

:::check[E = {0} 이면 {pos f : f ∈ E} 의 VC 차원은 얼마인가?]
$0$입니다. 함수가 모든 점에서 $1$인 것 하나뿐입니다. 정리는 $k \ge 1$만 다루지만 VC 차원이 차원과 같다는 결론은 이 경우에도 맞습니다.
:::
