---
title: 옌센 부등식
title_en: Jensen's Inequality
aliases: [젠센 부등식, 유한 옌센 부등식, Jensen inequality, finite form of Jensen's inequality]
kind: theorem
field: real-analysis
msc: ["26B25", "26D15"]
level: undergrad
summary: 볼록함수에서는 점들의 가중평균에서의 값이 함숫값들의 가중평균 이하이다. 순볼록이고 가중치가 모두 양수이면 등호는 점들이 모두 같을 때만 성립한다. 유한집합의 볼록 껍질 위에서 볼록함수의 값은 그 유한집합에서의 최댓값을 넘지 않는다.
requires: [real-number-arithmetic, real-order-axioms, order-properties-of-reals, mathematical-induction, maximum-of-finite-set, image-of-finite-set, vector-space, vector-space-basic-properties, real-function-space, finite-sum-of-vectors, geometric-at-most-algebraic, convex-set, geometric-simplex, convex-function, convexity-by-derivatives, convexity-by-hessian]
proof: full
sources:
  - ref: habring-convex-optimization
    loc: "2.1절 convex sets, Lemma 2.2 (p.15); 2.2절 convex functions, Theorem 2.12 (Jensen) (p.21)"
    checked: original
    note: "(1)은 Lemma 2.2 의 한 방향이고 출처는 증명을 'Exercise.'라고만 적는다. (2)는 Theorem 2.12 이다. 출처는 k ∈ ℕ 과 합이 1 이고 0 이상인 λ 로 적고, 이 부등식이 모든 k, λ, x_i 에서 성립하는 것과 볼록이 동치라고 진술하며 증명을 적지 않는다."
  - ref: mathlib4-convexity
    loc: "Mathlib/Analysis/Convex/Jensen.lean:53–64 (ConvexOn.map_centerMass_le, ConvexOn.map_sum_le), 97 (StrictConvexOn.map_sum_lt), 164 (StrictConvexOn.map_sum_eq_iff_of_pos), 178 (StrictConvexOn.map_sum_eq_iff_of_nonneg), 289 (ConvexOn.le_sup_of_mem_convexHull)"
    checked: original
    note: "(2)는 ConvexOn.map_sum_le, (3)은 StrictConvexOn.map_sum_eq_iff_of_pos, (5)는 ConvexOn.le_sup_of_mem_convexHull 이다. 확인 질문 '(3)에서 계수가 $0$인 항이 있으면 등호는 언제 성립하는가?'의 답은 StrictConvexOn.map_sum_eq_iff_of_nonneg 와 같은 내용이다."
status: reviewed
added: 2026-12-22
review_note: "2026-12-22 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-22
---

:::statement
$V$는 [[vector-space|벡터공간]]이고 $K \subseteq V$는 볼록집합이며 $f : K \to \mathbb{R}$는 함수이다. 볼록집합은 [[convex-set|볼록집합]]의 것이고, 볼록, 순볼록, 오목은 [[convex-function|볼록함수]]의 것이다. $k$는 자연수이고, $x_1, \dots, x_k$는 $K$의 원소의 길이 $k$인 열이며, $t_1, \dots, t_k$는 길이 $k$인 실수의 열이다. 모든 $i$에서 $0 \le t_i$이고 $t_1 + \cdots + t_k = 1$이라고 하자. 아래의 합은 모두 [[finite-sum-of-vectors|벡터의 유한 합]]의 열의 합이고, 실수의 열의 합은 그것을 $\mathbb{R}$에 쓴 것이다.

다음이 성립한다.

1. (볼록집합은 가중평균을 품는다) $t_1 x_1 + \cdots + t_k x_k \in K$이다.
2. (**옌센 부등식**, Jensen's inequality) $f$가 볼록이면
   $$
   \begin{aligned}
   &f(t_1 x_1 + \cdots + t_k x_k) \\
   &\quad \le t_1 f(x_1) + \cdots + t_k f(x_k)
   \end{aligned}
   $$
   이다. $f$가 오목이면 $\le$를 $\ge$로 바꾼 부등식이 성립한다.
3. (등호) $f$가 순볼록이고 모든 $i$에서 $0 < t_i$라 하자. (2)의 부등식이 등호로 성립하는 것은 정확히 $x_1, \dots, x_k$가 모두 같을 때이다.
4. (최댓값과의 비교) $f$가 볼록이면
   $$
   \begin{aligned}
   &f(t_1 x_1 + \cdots + t_k x_k) \\
   &\quad \le \max\{f(x_1), \dots, f(x_k)\}
   \end{aligned}
   $$
   이다. 오른쪽은 [[maximum-of-finite-set|유한집합의 최댓값]]이다.
5. (유한집합의 볼록 껍질) $n$이 자연수이고 $V = \mathbb{R}^n$이며 $A \subseteq K$가 공집합이 아닌 유한집합이라 하자. [[geometric-simplex|볼록 껍질]] $\operatorname{conv} A$는 $K$의 부분집합이고, $f$가 볼록이면 모든 $y \in \operatorname{conv} A$에서 $f(y) \le \max f(A)$이다.
:::

:::english
Let $V$ be a vector space, $K \subseteq V$ a convex set and $f : K \to \mathbb{R}$ a function. Convex sets are as in the entry on convex sets, and convex, strictly convex and concave as in the entry on convex functions. Let $k$ be a natural number, $x_1, \dots, x_k$ a sequence of length $k$ of elements of $K$, and $t_1, \dots, t_k$ a sequence of length $k$ of real numbers. Assume $0 \le t_i$ for all $i$ and $t_1 + \cdots + t_k = 1$. All sums below are sums of sequences as in the entry on finite sums of vectors, and sums of sequences of real numbers are the case of $\mathbb{R}$.

The following hold.

1. (A convex set contains weighted averages) $t_1 x_1 + \cdots + t_k x_k \in K$.
2. (**Jensen's inequality**) If $f$ is convex, then
   $$
   \begin{aligned}
   &f(t_1 x_1 + \cdots + t_k x_k) \\
   &\quad \le t_1 f(x_1) + \cdots + t_k f(x_k).
   \end{aligned}
   $$
   If $f$ is concave, the inequality with $\le$ replaced by $\ge$ holds.
3. (Equality) Let $f$ be strictly convex and $0 < t_i$ for all $i$. Equality holds in (2) exactly when $x_1, \dots, x_k$ are all equal.
4. (Comparison with the maximum) If $f$ is convex, then
   $$
   \begin{aligned}
   &f(t_1 x_1 + \cdots + t_k x_k) \\
   &\quad \le \max\{f(x_1), \dots, f(x_k)\}.
   \end{aligned}
   $$
   The right-hand side is the maximum of a finite set.
5. (Convex hull of a finite set) Let $n$ be a natural number, $V = \mathbb{R}^n$ and $A \subseteq K$ a nonempty finite set. The convex hull $\operatorname{conv} A$ is a subset of $K$, and if $f$ is convex, then $f(y) \le \max f(A)$ for all $y \in \operatorname{conv} A$.
:::

## 직관

무게 $t_1, \dots, t_k$를 점 $x_1, \dots, x_k$에 하나씩 놓으면 $t_1x_1 + \cdots + t_kx_k$는 무게중심입니다. 그래프 위의 점 $(x_i, f(x_i))$에 같은 무게를 놓으면 무게중심의 높이는 $t_1f(x_1) + \cdots + t_kf(x_k)$입니다. 볼록함수의 그래프는 그릇처럼 가운데가 처져 있어서, 그래프 위에 놓은 추들의 무게중심은 그래프보다 아래로 내려가지 않습니다. 이것이 (2)입니다. $k = 2$이면 볼록의 정의입니다.

$k$가 클 때는 점들을 한꺼번에 다루지 않고 두 무더기로 나눕니다. 앞의 $k$개를 그 무게중심 하나로 바꾸면 점이 둘뿐인 경우가 됩니다.

(3)에서 무게가 모두 양수라는 가정은 등호일 때 모든 점이 같다고 말하는 데 쓰입니다. 무게가 $0$인 점은 양쪽 어디에도 나타나지 않으므로 어디에 있어도 부등식이 달라지지 않습니다.

## 증명

:::idea
$k$에 대한 귀납법을 쓴다. 마지막 무게 $t_{k+1}$을 뺀 나머지의 합을 $s$라 하고, 앞의 $k$개를 무게 $t_i s^{-1}$로 평균 낸 점 $y$를 만들면 전체 평균은 $y$와 $x_{k+1}$의 볼록 결합이다. (4)와 (5)는 값이 어떤 수 이하인 점 전체가 볼록집합이라는 데서 나온다.
:::

:::hint
$k + 1$개의 경우에 $s = t_1 + \cdots + t_k$로 두어 보라. $s = 0$이면 무엇이 남는가?
:::

:::hint
$s > 0$이면 $t_i s^{-1}$ ($1 \le i \le k$)는 $0$ 이상이고 합이 $1$이다. 이 무게로 귀납 가정을 써 보라.
:::

:::proof
(H…)와 (C…)는 [[finite-sum-of-vectors|벡터의 유한 합]]의 번호이고, "비교"는 [[geometric-at-most-algebraic|기하적 중복도는 대수적 중복도 이하]]의 (1), 곧 항마다 $\le$이면 합도 $\le$이고 그때 합이 같으면 항마다 같다는 것이다.

**(1), (2), (3).** (3)에서 점이 모두 $x$이면 $t_1x + \cdots + t_kx = (t_1 + \cdots + t_k)x = x$이므로(끝항을 하나씩 떼며 귀납하면 된다) (2)의 양쪽이 모두 $f(x)$이다. 그래서 (1), (2)와, (3)에서 등호이면 점이 모두 같다는 것을 $k$에 대한 [[mathematical-induction|귀납법]]으로 함께 보인다.

$k = 1$이면 $t_1 = 1$이고 합은 $x_1$이다. (1), (2)가 성립하고 (3)에서는 점이 하나뿐이다.

$k$에서 성립한다고 하고 길이 $k + 1$인 두 열 $x_1, \dots, x_{k+1}$과 $t_1, \dots, t_{k+1}$을 잡는다. $s = t_1 + \cdots + t_k$로 두면 $s + t_{k+1} = 1$이고, 비교에 의해 $0 \le s$이다. $p = t_1x_1 + \cdots + t_{k+1}x_{k+1}$로 둔다.

*$s = 0$인 경우.* 비교를 $0, \dots, 0$과 $t_1, \dots, t_k$에 쓰면 모든 $i \le k$에서 $t_i = 0$이고 $t_{k+1} = 1$이다. (C4)에 의해 $p = x_{k+1} \in K$이고 $t_1f(x_1) + \cdots + t_{k+1}f(x_{k+1}) = f(x_{k+1})$이므로 (1), (2)가 성립한다. (3)의 가정에서는 $0 < t_1 \le s$이므로 이 경우가 일어나지 않는다.

*$0 < s$인 경우.* $1 \le i \le k$에서 $u_i = s^{-1}t_i$로 두면 $0 \le u_i$이고 (H4)에 의해 $u_1 + \cdots + u_k = s^{-1}s = 1$이다. 귀납 가정에 의해 $y = u_1x_1 + \cdots + u_kx_k$는 $K$의 원소이다. (C2)에 의해 $sy = t_1x_1 + \cdots + t_kx_k$이므로
$$
\begin{aligned}
p &= sy + t_{k+1}x_{k+1} \\
&= (1 - t_{k+1})y + t_{k+1}x_{k+1}
\end{aligned}
$$
이고, $0 \le t_{k+1} \le 1$이므로 $p \in K$이다. 이것이 (1)이다. $f$가 볼록이면 볼록의 정의와 귀납 가정에 의해
$$
\begin{aligned}
f(p) &\le sf(y) + t_{k+1}f(x_{k+1}) \\
&\le s\bigl(u_1f(x_1) + \cdots \\
&\qquad + u_kf(x_k)\bigr) + t_{k+1}f(x_{k+1}) \\
&= t_1f(x_1) + \cdots \\
&\qquad + t_{k+1}f(x_{k+1})
\end{aligned}
$$
이다. 이것이 (2)이다. $f$가 순볼록이고 모든 $t_i$가 양수이며 양 끝이 같다고 하자. 그러면 두 부등호가 모두 등호이다. $0 < t_{k+1} < 1$이므로 첫 등호에서 $y = x_{k+1}$이다. 그렇지 않으면 순볼록의 부등식에 의해 첫 부등호가 $<$이기 때문이다. $0 < s$이므로 둘째 등호에서 $f(y) = u_1f(x_1) + \cdots + u_kf(x_k)$이고, 모든 $u_i$가 양수이므로 귀납 가정에 의해 $x_1, \dots, x_k$는 모두 같은 점 $x$이다. 이때 $y = x$이므로 $x_{k+1} = x$이다. 이것이 (3)이다.

$f$가 오목이면 $-f$에 (2)를 쓰고 (H4)로 $-1$을 밖으로 낸 뒤 양쪽에 $-1$을 곱하면 된다.

**(4).** $\{f(x_1), \dots, f(x_k)\}$는 $\{1, \dots, k\}$의 상이므로 [[image-of-finite-set|유한집합의 상]]의 (1)에 의해 공집합이 아닌 유한집합이고 최댓값 $M$이 있다. [[convex-function|볼록함수]]의 (4)에 의해 $L = \{x \in K : f(x) \le M\}$은 볼록집합이고 모든 $x_i$가 $L$에 든다. $L$에 (1)을 쓰면 $t_1x_1 + \cdots + t_kx_k \in L$이다.

**(5).** $K$는 $A$를 품는 볼록집합이므로 [[geometric-simplex|기하적 단체]]의 (1)의 (ii)에 의해 $\operatorname{conv} A \subseteq K$이다. $f(A)$는 공집합이 아닌 유한집합이므로 최댓값 $M$이 있고, $L = \{x \in K : f(x) \le M\}$은 $A$를 품는 볼록집합이므로 같은 (ii)에 의해 $\operatorname{conv} A \subseteq L$이다.
:::

## 예시와 반례

:::example[제곱의 평균과 평균의 제곱]
$x$에서의 값이 $x^2$인 함수는 $\mathbb{R}$에서 순볼록이므로([[convexity-by-derivatives|도함수로 보는 볼록]]의 (5)의 (iv)) 실수 $x_1, \dots, x_k$와 모든 $t_i = k^{-1}$에서 평균의 제곱은 제곱의 평균 이하이고, 등호는 $x_1, \dots, x_k$가 모두 같을 때만 성립합니다. $1, 2, 6$이면 평균은 $3$이고 평균의 제곱은 $9$, 제곱의 평균은 $(1 + 4 + 36)/3 = 41/3$입니다.
:::

:::example[삼각형 위에서 가장 큰 값]
$\mathbb{R}^2$에서 $A = \{(0, 0), (2, 0), (0, 1)\}$이고 $f(x) = x_1^2 + 3x_2^2$이라 합시다. $f$는 볼록이고([[convexity-by-hessian|여러 변수 함수의 볼록 판정]]의 (4)) 세 꼭짓점에서의 값은 $0$, $4$, $3$이므로 (5)에 의해 삼각형 $\operatorname{conv} A$의 모든 점에서 $f(y) \le 4$입니다. 삼각형 안을 다 살펴보지 않고 꼭짓점 셋만 보아 최댓값 $4$를 얻습니다. 예컨대 점 $(1, \tfrac{1}{2})$에서의 값은 $1 + \tfrac{3}{4} = \tfrac{7}{4}$입니다.
:::

:::counterexample[계수의 합이 $1$이 아닌 경우]
$f(x) = x^2 + 1$은 $\mathbb{R}$에서 볼록이지만 $x_1 = x_2 = 0$, $t_1 = t_2 = \tfrac{1}{4}$이면 왼쪽은 $f(0) = 1$이고 오른쪽은 $\tfrac{1}{4} + \tfrac{1}{4} = \tfrac{1}{2}$입니다. 이 $f$에서는 합이 $1$이라는 가정을 빼면 부등식이 깨집니다.
:::

:::counterexample[계수가 $0$인 항이 있을 때의 등호]
$f(x) = x^2$, $x_1 = 1$, $x_2 = 5$, $t_1 = 1$, $t_2 = 0$이면 (2)의 양쪽이 모두 $1$이지만 $x_1 \ne x_2$입니다. (3)에서 모든 $t_i$가 양수라는 가정을 뺄 수 없습니다.
:::

## 확인 질문

:::check[(3)에서 계수가 $0$인 항이 있으면 등호는 언제 성립하는가?]
$f$가 순볼록이면, 등호가 성립하는 것은 정확히 $t_i > 0$인 $x_i$들이 모두 같을 때입니다. $t_i = 0$인 항은 $K$ 안의 합과 함숫값의 합에서 모두 $0$이므로 그 항들을 지우고 (3)을 쓰면 됩니다. 합이 $1$이므로 $t_i > 0$인 항은 적어도 하나 있습니다.
:::

:::check[모든 $k$에서 (2)의 부등식이 성립하면 $f$는 볼록인가?]
그렇습니다. $k = 2$이고 $x_1 = x$, $x_2 = y$, $t_1 = 1 - t$, $t_2 = t$인 경우가 볼록의 정의입니다.
:::
