---
title: 볼록함수
title_en: Convex Function
aliases: [순볼록함수, 오목함수, 순오목함수, 아핀 함수, 아래로 볼록, 위로 볼록, convex function, strictly convex function, concave function, affine function]
kind: definition
field: real-analysis
msc: ["26B25", "26A51"]
level: undergrad
summary: 볼록집합 위의 실숫값 함수가 볼록이라는 것은 두 점의 볼록 결합에서의 값이 두 함숫값의 같은 볼록 결합 이하라는 것이다. 합, 0 이상인 배수, 유한 개의 최댓값, 아핀 변환과의 합성은 볼록을 지키고, 볼록인지는 선분 위의 한 변수 함수만 보고 정할 수 있다. 벡터공간 전체에서 볼록이면서 오목인 함수는 아핀 함수뿐이다.
requires: [set, subset, function, function-composition, injective-surjective-bijective, image-of-finite-set, real-number-arithmetic, real-order-axioms, order-properties-of-reals, absolute-value, power-of-a-real-number, maximum-of-finite-set, interval, derivative-and-monotonicity, vector-space, vector-space-basic-properties, real-function-space, linear-map, inner-product-space, norm-in-inner-product-space, triangle-inequality-for-norm, convex-set]
sources:
  - ref: habring-convex-optimization
    loc: "2.2절 convex functions, Definition 2.10 (pp.19–20), Example 2.11 (p.21), Lemma 2.19–2.21 (p.25), Example 2.22 의 (iii)–(v) (p.26), Lemma 2.23 (pp.26–27), Theorem 2.26 (pp.27–28), Example 2.27 (pp.28–29)"
    checked: original
    note: "출처의 Definition 2.10 은 볼록집합 위에서 값이 (−∞, ∞] 에 있는 함수를 다룬다. 이 항목은 실숫값 함수만 다룬다. 출처는 순볼록을 모든 x, y ∈ C 와 λ ∈ (0, 1) 에서 부등식이 엄격한 것으로 적고 x ≠ y 라는 조건을 적지 않는다. x = y 이면 두 변이 같으므로 이 항목은 x ≠ y 를 조건에 넣었다. (2)의 (i)은 Lemma 2.19, (iii)은 Lemma 2.20(출처는 ℝⁿ 과 행렬 A, 벡터 b 로 적는다), (iv)는 Lemma 2.21 이고 출처는 세 보조정리의 증명을 'Exercise!'라고만 적는다. (2)의 (ii)는 Lemma 2.23 이고 증명도 같은 길이다. (3)은 Theorem 2.26 과 같은 발상이다. 출처는 ℝ^d 전체에서 정의된 함수를 점 x 를 지나고 방향이 v 인 직선 위로 옮기고, 이 항목은 K 의 두 점을 잇는 선분 위로 옮긴다. (5)의 (i)과 (ii)는 Example 2.11 의 (i), (ii)이다(출처는 증명을 연습으로 둔다). 반례 '$u^2$을 합성해 볼록이 깨지는 경우'는 Example 2.22 의 (v)와 Figure 2.7(p.26)의 함수 (x² − 1)² 과 같은 예이고, 그 끝의 (x² + 1)² 은 Example 2.22 의 (iv)의 한 변수의 경우이다. 예시 '절댓값과 제곱'의 |x| 와 x² 은 Example 2.27 의 |x|ᵖ 에서 p 가 1, 2 인 경우이고, 예시 '가장 큰 성분'은 같은 목록의 아핀 함수 유한 개의 최댓값에 드는 함수이다."
  - ref: mathlib4-convexity
    loc: "Mathlib/Analysis/Convex/Function.lean:172 (ConvexOn.add), 208 (ConvexOn.convex_le), 299 (StrictConvexOn.convexOn), 400 (StrictConvexOn.add_convexOn), 435 (ConvexOn.convex_lt), 474–495 (ConvexOn.sup, StrictConvexOn.sup), 110–145 (합성), 641 (neg_convexOn_iff), 745 (ConvexOn.smul), 773 (ConvexOn.comp_affineMap)"
    checked: original
    note: "(4)의 두 집합이 볼록이라는 것은 ConvexOn.convex_le 와 ConvexOn.convex_lt 이다. (2)의 (i)의 순볼록과 볼록의 합은 StrictConvexOn.add_convexOn, (ii)의 두 함수의 경우는 ConvexOn.sup 과 StrictConvexOn.sup, (iv)의 첫 문장은 ConvexOn.comp, 둘째 문장은 ConvexOn.comp_strictConvexOn 과 견줄 수 있다."
  - ref: lebl-basic-analysis
    loc: "3.2절 연습문제 3.2.19 (p.129)"
    checked: original
    note: "출처는 구간 I 위의 함수가 볼록이라는 것을 a ≤ x ≤ b 인 I 의 점에서 f(x) 가 두 점 (a, f(a)), (b, f(b)) 를 잇는 직선의 높이 이하라는 것으로 정의한다. x = (1 − t)a + tb 로 두면 이 항목의 정의를 K = I 에 쓴 것이다."
status: reviewed
added: 2026-12-22
review_note: "2026-12-22 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-22
---

:::statement
$V$는 [[vector-space|벡터공간]]이고 $K \subseteq V$는 볼록집합이다. 볼록집합과 볼록 결합 $(1 - t)x + ty$는 [[convex-set|볼록집합]]의 것이고, 특히 $\mathbb{R}$은 [[real-function-space|실숫값 함수의 공간]]의 (2)에 의해 벡터공간이며 구간은 $\mathbb{R}$의 볼록집합이다(볼록집합의 (4)). 단조증가와 순증가는 [[derivative-and-monotonicity|도함수와 증가·감소]]의 것이고, 유한집합의 최댓값은 [[maximum-of-finite-set|유한집합의 최댓값과 최솟값]]의 것이다.

**볼록함수.** 함수 $f : K \to \mathbb{R}$가 **볼록**(convex)인 것은 정확히, 모든 $x, y \in K$와 $0 \le t \le 1$인 모든 실수 $t$에서
$$
\begin{aligned}
&f\bigl((1 - t)x + ty\bigr) \\
&\quad \le (1 - t)f(x) + tf(y)
\end{aligned}
$$
일 때이다. $K$가 볼록집합이므로 왼쪽의 점은 $K$에 든다. 볼록인 함수를 **볼록함수**(convex function)라 한다.

**순볼록.** $f$가 **순볼록**(strictly convex)인 것은 정확히, $x \ne y$인 모든 $x, y \in K$와 $0 < t < 1$인 모든 실수 $t$에서
$$
\begin{aligned}
&f\bigl((1 - t)x + ty\bigr) \\
&\quad < (1 - t)f(x) + tf(y)
\end{aligned}
$$
일 때이다.

**오목.** $f$가 **오목**(concave)인 것은 정확히 $x$에서의 값이 $-f(x)$인 함수 $-f$가 볼록일 때이고, **순오목**(strictly concave)인 것은 정확히 $-f$가 순볼록일 때이다. 곧 오목은 위의 첫 부등식의 $\le$를 $\ge$로, 순오목은 둘째 부등식의 $<$를 $>$로 바꾼 것이다.

**아핀 함수.** 함수 $a : V \to \mathbb{R}$가 **아핀 함수**(affine function)인 것은 정확히, [[linear-map|선형사상]] $L : V \to \mathbb{R}$와 실수 $b$가 있어 모든 $x \in V$에서 $a(x) = Lx + b$일 때이다.

다음이 성립한다. 아래에서 $f, g : K \to \mathbb{R}$는 함수이고 $c$는 실수이다.

1. (따질 필요가 없는 경우) $x = y$이거나 $t = 0$이거나 $t = 1$이면 $f((1 - t)x + ty) = (1 - t)f(x) + tf(y)$이다. 따라서 $f$가 볼록인 것은 정확히 $x \ne y$인 모든 $x, y \in K$와 $0 < t < 1$인 모든 $t$에서 첫 부등식이 성립할 때이다. 특히 순볼록이면 볼록이다.
2. (볼록을 지키는 연산)
   - (i) (합과 배수) $f$와 $g$가 볼록이고 $0 \le c$이면 $f + g$와 $cf$는 볼록이다. $f$가 순볼록이고 $g$가 볼록이면 $f + g$는 순볼록이고, $f$가 순볼록이고 $0 < c$이면 $cf$는 순볼록이다.
   - (ii) (최댓값) $k$가 자연수이고 $f_1, \dots, f_k : K \to \mathbb{R}$가 볼록이면, $x$에서의 값이 $\max\{f_1(x), \dots, f_k(x)\}$인 함수는 볼록이다. $f_1, \dots, f_k$가 모두 순볼록이면 이 함수도 순볼록이다.
   - (iii) (아핀 변환과의 합성) $W$가 벡터공간이고 $T : W \to V$가 선형사상이며 $v_0 \in V$라 하자. $D = \{w \in W : Tw + v_0 \in K\}$는 $W$의 볼록집합이고, $f$가 볼록이면 $w$에서의 값이 $f(Tw + v_0)$인 함수 $D \to \mathbb{R}$는 볼록이다. $f$가 순볼록이고 $T$가 단사이면 이 함수는 순볼록이다.
   - (iv) (늘어나는 볼록함수와의 합성) $J \subseteq \mathbb{R}$가 볼록집합이고 모든 $x \in K$에서 $f(x) \in J$이며 $\varphi : J \to \mathbb{R}$가 단조증가이고 볼록이라 하자. $f$가 볼록이면 $\varphi \circ f$는 볼록이다. $f$가 순볼록이고 $\varphi$가 순증가이면 $\varphi \circ f$는 순볼록이다.
   - (v) (제한) $D \subseteq K$가 볼록집합이면, $f$가 볼록일 때 제한 $f|_D$도 볼록이고 $f$가 순볼록일 때 $f|_D$도 순볼록이다.
3. (선분 위의 함수로 판정) $x, y \in K$에 대하여 $\varphi_{x,y}(t) = f((1 - t)x + ty)$로 정한 함수 $\varphi_{x,y} : [0, 1] \to \mathbb{R}$를 $f$의 **$x$에서 $y$로 가는 선분 위의 함수**라 하자. $f$가 볼록인 것은 정확히 모든 $x, y \in K$에서 $\varphi_{x,y}$가 볼록일 때이고, $f$가 순볼록인 것은 정확히 $x \ne y$인 모든 $x, y \in K$에서 $\varphi_{x,y}$가 순볼록일 때이다.
4. (값이 어떤 수 이하인 점 전체) $f$가 볼록이고 $\beta$가 실수이면 $\{x \in K : f(x) \le \beta\}$와 $\{x \in K : f(x) < \beta\}$는 볼록집합이다.
5. (아핀 함수, 노름, 노름의 제곱)
   - (i) $a : V \to \mathbb{R}$가 아핀 함수이면 모든 $x, y \in V$와 모든 실수 $t$에서 $a((1 - t)x + ty) = (1 - t)a(x) + ta(y)$이다. 따라서 $a|_K$는 볼록이면서 오목이고, $K$가 서로 다른 두 점을 가지면 순볼록도 순오목도 아니다.
   - (ii) $V$가 [[inner-product-space|내적공간]]이고 $x_0 \in V$이면, $x$에서의 값이 [[norm-in-inner-product-space|노름]] $\lVert x - x_0 \rVert$인 함수 $V \to \mathbb{R}$는 볼록이다.
   - (iii) $V$가 내적공간이면 모든 $x, y \in V$와 모든 실수 $t$에서
     $$
     \begin{aligned}
     &\lVert (1 - t)x + ty \rVert^2 \\
     &\quad = (1 - t)\lVert x \rVert^2 + t\lVert y \rVert^2 \\
     &\qquad - t(1 - t)\lVert x - y \rVert^2
     \end{aligned}
     $$
     이다. 따라서 $x$에서의 값이 $\lVert x \rVert^2$인 함수 $V \to \mathbb{R}$는 순볼록이다.
6. (볼록이면서 오목인 함수) $K = V$라 하자. $f$가 볼록이면서 오목인 것은 정확히 $f$가 아핀 함수일 때이다.
:::

:::english
$V$ is a vector space and $K \subseteq V$ is a convex set. Convex sets and convex combinations $(1 - t)x + ty$ are as in the entry on convex sets; in particular $\mathbb{R}$ is a vector space by (2) of the entry on spaces of real-valued functions, and intervals are convex subsets of $\mathbb{R}$ (by (4) of the entry on convex sets). Increasing and strictly increasing are as in the entry on derivatives and monotonicity, and the maximum of a finite set is as in its entry.

**Convex function.** A function $f : K \to \mathbb{R}$ is **convex** exactly when, for all $x, y \in K$ and all real $t$ with $0 \le t \le 1$,
$$
\begin{aligned}
&f\bigl((1 - t)x + ty\bigr) \\
&\quad \le (1 - t)f(x) + tf(y).
\end{aligned}
$$
Since $K$ is convex, the point on the left lies in $K$. A function that is convex is called a **convex function**.

**Strictly convex.** $f$ is **strictly convex** exactly when, for all $x, y \in K$ with $x \ne y$ and all real $t$ with $0 < t < 1$,
$$
\begin{aligned}
&f\bigl((1 - t)x + ty\bigr) \\
&\quad < (1 - t)f(x) + tf(y).
\end{aligned}
$$

**Concave.** $f$ is **concave** exactly when the function $-f$, whose value at $x$ is $-f(x)$, is convex, and **strictly concave** exactly when $-f$ is strictly convex. That is, concavity replaces $\le$ by $\ge$ in the first inequality, and strict concavity replaces $<$ by $>$ in the second.

**Affine function.** A function $a : V \to \mathbb{R}$ is an **affine function** exactly when there are a linear map $L : V \to \mathbb{R}$ and a real number $b$ with $a(x) = Lx + b$ for all $x \in V$.

The following hold. Below, $f, g : K \to \mathbb{R}$ are functions and $c$ is a real number.

1. (Cases that need no checking) If $x = y$ or $t = 0$ or $t = 1$, then $f((1 - t)x + ty) = (1 - t)f(x) + tf(y)$. Hence $f$ is convex exactly when the first inequality holds for all $x, y \in K$ with $x \ne y$ and all $t$ with $0 < t < 1$. In particular, strictly convex implies convex.
2. (Operations preserving convexity)
   - (i) (Sums and multiples) If $f$ and $g$ are convex and $0 \le c$, then $f + g$ and $cf$ are convex. If $f$ is strictly convex and $g$ is convex, then $f + g$ is strictly convex, and if $f$ is strictly convex and $0 < c$, then $cf$ is strictly convex.
   - (ii) (Maximum) If $k$ is a natural number and $f_1, \dots, f_k : K \to \mathbb{R}$ are convex, then the function whose value at $x$ is $\max\{f_1(x), \dots, f_k(x)\}$ is convex. If $f_1, \dots, f_k$ are all strictly convex, so is this function.
   - (iii) (Composition with an affine change of variable) Let $W$ be a vector space, $T : W \to V$ a linear map and $v_0 \in V$. Then $D = \{w \in W : Tw + v_0 \in K\}$ is a convex subset of $W$, and if $f$ is convex, the function $D \to \mathbb{R}$ whose value at $w$ is $f(Tw + v_0)$ is convex. If $f$ is strictly convex and $T$ is injective, this function is strictly convex.
   - (iv) (Composition with an increasing convex function) Let $J \subseteq \mathbb{R}$ be a convex set with $f(x) \in J$ for all $x \in K$, and let $\varphi : J \to \mathbb{R}$ be increasing and convex. If $f$ is convex, then $\varphi \circ f$ is convex. If $f$ is strictly convex and $\varphi$ is strictly increasing, then $\varphi \circ f$ is strictly convex.
   - (v) (Restriction) If $D \subseteq K$ is a convex set, then the restriction $f|_D$ is convex when $f$ is convex, and strictly convex when $f$ is strictly convex.
3. (Test on segments) For $x, y \in K$ call the function $\varphi_{x,y} : [0, 1] \to \mathbb{R}$ given by $\varphi_{x,y}(t) = f((1 - t)x + ty)$ the **function on the segment from $x$ to $y$** of $f$. Then $f$ is convex exactly when $\varphi_{x,y}$ is convex for all $x, y \in K$, and $f$ is strictly convex exactly when $\varphi_{x,y}$ is strictly convex for all $x, y \in K$ with $x \ne y$.
4. (Points where the value is at most a given number) If $f$ is convex and $\beta$ is a real number, then $\{x \in K : f(x) \le \beta\}$ and $\{x \in K : f(x) < \beta\}$ are convex sets.
5. (Affine functions, the norm, the square of the norm)
   - (i) If $a : V \to \mathbb{R}$ is an affine function, then $a((1 - t)x + ty) = (1 - t)a(x) + ta(y)$ for all $x, y \in V$ and all real $t$. Hence $a|_K$ is both convex and concave, and if $K$ has two distinct points, it is neither strictly convex nor strictly concave.
   - (ii) If $V$ is an inner product space and $x_0 \in V$, then the function $V \to \mathbb{R}$ whose value at $x$ is the norm $\lVert x - x_0 \rVert$ is convex.
   - (iii) If $V$ is an inner product space, then for all $x, y \in V$ and all real $t$
     $$
     \begin{aligned}
     &\lVert (1 - t)x + ty \rVert^2 \\
     &\quad = (1 - t)\lVert x \rVert^2 + t\lVert y \rVert^2 \\
     &\qquad - t(1 - t)\lVert x - y \rVert^2.
     \end{aligned}
     $$
     Hence the function $V \to \mathbb{R}$ whose value at $x$ is $\lVert x \rVert^2$ is strictly convex.
6. (Functions that are both convex and concave) Let $K = V$. Then $f$ is both convex and concave exactly when $f$ is an affine function.
:::

## 직관

그래프 위의 두 점을 곧은 막대로 이었을 때 그래프가 막대보다 위로 올라가지 않는 함수가 볼록함수입니다. $x$에서 $y$로 가는 길의 $t$만큼 간 지점에서, 왼쪽 $f((1 - t)x + ty)$는 그래프의 높이이고 오른쪽 $(1 - t)f(x) + tf(y)$는 막대의 높이입니다. 순볼록은 막대의 양 끝을 빼면 그래프가 막대에 닿지도 않는다는 것입니다. 그래프에 곧은 부분이 있으면 볼록이어도 순볼록은 아닙니다.

여러 변수의 함수라도 정의에 나오는 점은 모두 한 선분 위에 있습니다. 그래서 (3)처럼 선분마다 한 변수 함수로 바꾸어 따질 수 있고, 도함수를 쓰는 판정도 한 변수에서 먼저 증명한 뒤 이 길로 여러 변수에 옮깁니다.

(4)는 볼록함수와 볼록집합을 잇습니다. 볼록함수의 값이 어떤 높이 이하인 곳을 지도에 칠하면 칠한 곳은 볼록집합입니다. 거꾸로는 되지 않습니다. 칠한 곳이 높이마다 볼록이어도 함수는 볼록이 아닐 수 있습니다(아래 반례의 $x^3$).

(6)은 막대보다 위로도 아래로도 가지 않는 함수, 곧 어느 두 점 사이에서도 곧은 함수가 아핀 함수뿐이라는 것입니다.

## 성질의 증명

:::proof
"순서 (n)"은 [[order-properties-of-reals|실수의 순서의 성질]]의 번호이고, "볼록집합 (n)"은 [[convex-set|볼록집합]]의 번호이다. 벡터의 계산은 [[vector-space|벡터공간]]의 (V…)와 [[vector-space-basic-properties|벡터공간의 기본 성질]]의 (B…)로 한다. $x, y \in K$와 $0 \le t \le 1$에 대하여 $z = (1 - t)x + ty$로 쓴다. $0 \le t$, $0 \le 1 - t$이다.

**(1).** $x = y$이면 $z = ((1 - t) + t)x = x$이고 오른쪽도 $f(x)$이다. $t = 0$이면 볼록집합 (1)에 의해 $z = x$이고 오른쪽은 $f(x)$이며, $t = 1$이면 $z = y$이고 오른쪽은 $f(y)$이다. 이 경우들에는 첫 부등식이 등호로 성립하므로, 볼록인지는 나머지 경우만으로 정해진다. 순볼록이면 나머지 경우에 $<$가 성립하므로 볼록이다.

**(2)의 (i).** $f$와 $g$의 부등식을 더하면 순서 (2)의 (iii)에 의해 $f(z) + g(z) \le (1 - t)(f(x) + g(x)) + t(f(y) + g(y))$이다. $f$의 부등식에 $0 \le c$를 곱하면 순서 (4)의 (iii)에 의해 $cf(z) \le (1 - t)cf(x) + tcf(y)$이다. $f$가 순볼록이고 $x \ne y$, $0 < t < 1$이면 $f$의 부등식이 $<$이므로, 순서 (2)의 (iv)에 의해 합도 $<$이고 $0 < c$이면 순서 (4)의 (i)에 의해 $c$배도 $<$이다.

**(2)의 (ii).** $x \in K$마다 $\{f_1(x), \dots, f_k(x)\}$는 $\{1, \dots, k\}$의 상이므로 [[image-of-finite-set|유한집합의 상]]의 (1)에 의해 유한집합이고 공집합이 아니다. 그래서 [[maximum-of-finite-set|유한집합의 최댓값]]의 (1)에 의해 최댓값 $F(x)$가 있다. 모든 $i$에서 $f_i(x) \le F(x)$, $f_i(y) \le F(y)$이므로 순서 (4)의 (iii)과 (2)의 (iii)에 의해
$$
\begin{aligned}
f_i(z) &\le (1 - t)f_i(x) + tf_i(y) \\
&\le (1 - t)F(x) + tF(y)
\end{aligned}
$$
이다. 유한집합의 최댓값의 (5)에 의해 $F(z) \le (1 - t)F(x) + tF(y)$이다. $f_1, \dots, f_k$가 모두 순볼록이고 $x \ne y$, $0 < t < 1$이면 모든 $i$에서 첫 부등식이 $<$이므로 같은 (5)에 의해 $F(z) < (1 - t)F(x) + tF(y)$이다.

**(2)의 (iii).** $w, w' \in D$라 하자. $v_0 = (1 - t)v_0 + tv_0$이고 $T$가 선형이므로
$$
\begin{aligned}
&T\bigl((1 - t)w + tw'\bigr) + v_0 \\
&\quad = (1 - t)(Tw + v_0) \\
&\qquad + t(Tw' + v_0)
\end{aligned}
$$
이다. $K$가 볼록집합이므로 오른쪽은 $K$에 들고, 따라서 $(1 - t)w + tw' \in D$이다. 곧 $D$는 볼록집합이다. $f$의 부등식을 두 점 $Tw + v_0$, $Tw' + v_0$에 쓰면 새 함수의 부등식이 된다. $T$가 단사이고 $w \ne w'$이면 $Tw + v_0 \ne Tw' + v_0$이므로 $f$가 순볼록일 때 순볼록의 부등식이 된다.

**(2)의 (iv).** $u = (1 - t)f(x) + tf(y)$로 두자. $f(x), f(y) \in J$이고 $J$가 볼록집합이므로 $u \in J$이다. $f$가 볼록이면 $f(z) \le u$이고 $\varphi$가 단조증가이므로 $\varphi(f(z)) \le \varphi(u)$이다($f(z) = u$이면 같다). $\varphi$가 볼록이므로 $\varphi(u) \le (1 - t)\varphi(f(x)) + t\varphi(f(y))$이다. 둘을 이으면 된다. $f$가 순볼록이고 $\varphi$가 순증가이며 $x \ne y$, $0 < t < 1$이면 $f(z) < u$에서 $\varphi(f(z)) < \varphi(u)$이므로 이은 부등식이 $<$이다.

**(2)의 (v).** $x, y \in D$이면 $x, y \in K$이고 $z \in D$이므로 $f$의 부등식이 곧 $f|_D$의 부등식이다.

**(3).** $(1 - t)x + ty = x + t(y - x)$이므로 $\varphi_{x,y}(t) = f(t(y - x) + x)$이다. $T(s) = s(y - x)$로 정한 $T : \mathbb{R} \to V$는 (V6)과 (V8)에 의해 선형사상이고, $x \ne y$이면 (B6)에 의해 $s(y - x) = 0_V$인 $s$는 $0$뿐이므로 $T$는 단사이다($T(s) = T(s')$이면 $T(s - s') = 0_V$이다). $K$가 볼록집합이므로 $[0, 1] \subseteq \{s \in \mathbb{R} : T(s) + x \in K\}$이다. 따라서 $f$가 볼록이면 (2)의 (iii)과 (v)에 의해 $\varphi_{x,y}$는 볼록이고, $f$가 순볼록이고 $x \ne y$이면 $\varphi_{x,y}$는 순볼록이다.

거꾸로 $\varphi_{x,y}$가 볼록이면 $[0, 1]$의 두 점 $0$, $1$과 $t$에 대한 부등식은, $(1 - t) \cdot 0 + t \cdot 1 = t$이고 $\varphi_{x,y}(0) = f(x)$, $\varphi_{x,y}(1) = f(y)$이므로 $f(z) \le (1 - t)f(x) + tf(y)$이다. $x \ne y$일 때 $\varphi_{x,y}$가 순볼록이고 $0 < t < 1$이면 같은 부등식이 $<$이다.

**(4).** $f(x) \le \beta$, $f(y) \le \beta$이면 $f(z) \le (1 - t)f(x) + tf(y) \le (1 - t)\beta + t\beta = \beta$이다. $f(x) < \beta$, $f(y) < \beta$라 하자. $t = 0$이면 $f(z) = f(x) < \beta$이다. $0 < t$이면 $tf(y) < t\beta$이고 $(1 - t)f(x) \le (1 - t)\beta$이므로 순서 (2)의 (iv)에 의해 $f(z) < \beta$이다.

**(5)의 (i).** $a(x) = Lx + b$이면 $b = (1 - t)b + tb$이고 $L$이 선형이므로 등식이 성립한다. 따라서 $a|_K$와 $-a|_K$의 부등식이 모두 등호로 성립한다. $K$에 $x \ne y$인 두 점이 있으면 $t = 1/2$에서 등호이므로 순볼록의 부등식과 순오목의 부등식이 깨진다.

**(5)의 (ii).** $z - x_0 = (1 - t)(x - x_0) + t(y - x_0)$이므로 [[triangle-inequality-for-norm|노름의 삼각부등식]]의 (1)과 [[norm-in-inner-product-space|내적공간의 노름]]의 (3), 그리고 $|1 - t| = 1 - t$, $|t| = t$([[absolute-value|절댓값]]의 (1))에 의해 $\lVert z - x_0 \rVert \le (1 - t)\lVert x - x_0 \rVert + t\lVert y - x_0 \rVert$이다.

**(5)의 (iii).** 내적공간의 노름의 (5)와 (3)에 의해
$$
\begin{aligned}
\lVert z \rVert^2 &= (1 - t)^2\lVert x \rVert^2 \\
&\quad + 2t(1 - t)\langle x, y \rangle \\
&\quad + t^2\lVert y \rVert^2
\end{aligned}
$$
이다. $(1 - t)^2 = (1 - t) - t(1 - t)$, $t^2 = t - t(1 - t)$를 넣어 정리하면 오른쪽은 $(1 - t)\lVert x \rVert^2 + t\lVert y \rVert^2 - t(1 - t)(\lVert x \rVert^2 - 2\langle x, y \rangle + \lVert y \rVert^2)$이고, 마지막 괄호는 다시 내적공간의 노름의 (5)에 의해 $\lVert x - y \rVert^2$이다. $x \ne y$, $0 < t < 1$이면 $0 < t(1 - t)$이고 내적공간의 노름의 (1)에 의해 $0 < \lVert x - y \rVert^2$이므로 순볼록의 부등식이 성립한다.

**(6).** 아핀 함수가 볼록이면서 오목이라는 것은 (5)의 (i)이다. 거꾸로 $f : V \to \mathbb{R}$가 볼록이면서 오목이라 하자. $b = f(0_V)$, $L(x) = f(x) - b$로 두면, 모든 $x, y \in V$와 $0 \le t \le 1$에서 $f$의 두 부등식에 의해 $f(z) = (1 - t)f(x) + tf(y)$이고, 양쪽에서 $b = (1 - t)b + tb$를 빼면
$$
L(z) = (1 - t)L(x) + tL(y)
$$
이다. 이 등식을 (★)이라 하자. $L(0_V) = 0$이다. $L$이 선형사상임을 보인다.

- $0 \le t \le 1$이면 (★)을 $0_V$와 $x$에 써서 $L(tx) = tL(x)$이다. $1 < t$이면 $0 < t^{-1} < 1$이므로 $L(x) = L(t^{-1}(tx)) = t^{-1}L(tx)$이고, 양쪽에 $t$를 곱해 $L(tx) = tL(x)$이다. 따라서 $0 \le t$인 모든 실수 $t$에서 $L(tx) = tL(x)$이다.
- (★)을 $t = 1/2$로 쓰면 $L(\tfrac{1}{2}x + \tfrac{1}{2}y) = \tfrac{1}{2}L(x) + \tfrac{1}{2}L(y)$이고, 앞의 결과를 $t = 2$로 쓰면 $L(x + y) = 2L(\tfrac{1}{2}x + \tfrac{1}{2}y) = L(x) + L(y)$이다.
- $L(x) + L(-x) = L(0_V) = 0$이므로 $L(-x) = -L(x)$이다. $t < 0$이면 $tx = (-t)(-x)$이므로 $L(tx) = (-t)L(-x) = tL(x)$이다.

따라서 $L$은 선형사상이고 모든 $x$에서 $f(x) = Lx + b$이다.
:::

## 예시와 반례

:::example[절댓값과 제곱]
내적공간 $\mathbb{R}$에서 노름은 절댓값이므로([[norm-in-inner-product-space|내적공간의 노름]]의 (8)) (5)의 (ii), (iii)에 의해 $|x|$는 볼록이고 $x^2$은 순볼록입니다. $|x|$는 순볼록이 아닙니다. $x = 1$, $y = 3$, $t = 1/2$이면 가운데 점 $2$에서의 값 $2$와 막대의 높이 $\tfrac{1}{2} \cdot 1 + \tfrac{1}{2} \cdot 3 = 2$가 같습니다. 두 점이 모두 $0$ 이상이어서 그래프가 그 사이에서 곧기 때문입니다. 합 $x^2 + |x|$는 (2)의 (i)에 의해 순볼록입니다.
:::

:::example[가장 큰 성분]
$x \in \mathbb{R}^n$에 $\max\{x_1, \dots, x_n\}$을 대응시키는 함수는 볼록입니다. $x$에 $x_i$를 대응시키는 함수는 선형사상이므로 (5)의 (i)에 의해 볼록이고, (2)의 (ii)를 쓰면 됩니다. $n = 2$에서 $x = (1, 0)$, $y = (0, 1)$, $t = 1/2$이면 왼쪽은 $\max\{\tfrac{1}{2}, \tfrac{1}{2}\} = \tfrac{1}{2}$, 오른쪽은 $1$입니다.
:::

:::counterexample[값이 $\beta$ 이하인 점 전체는 늘 볼록이지만 볼록이 아닌 $x^3$]
$f(x) = x^3$으로 정한 $f : \mathbb{R} \to \mathbb{R}$를 봅시다. $a < b$이면 $b^3 - a^3 = (b - a)\bigl((a + \tfrac{1}{2}b)^2 + \tfrac{3}{4}b^2\bigr) \ge 0$이므로 $f$는 단조증가입니다. 그래서 $f(x) \le \beta$, $f(z) \le \beta$이고 $y$가 $x$와 $z$ 사이에 있으면 $f(y) \le \beta$이고, $\{x : f(x) \le \beta\}$는 모든 실수 $\beta$에서 볼록집합입니다. 그러나 $-1$과 $0$의 가운데 점에서 $f(-\tfrac{1}{2}) = -\tfrac{1}{8}$은 $\tfrac{1}{2}f(-1) + \tfrac{1}{2}f(0) = -\tfrac{1}{2}$보다 크므로 $f$는 볼록이 아닙니다. (4)를 거꾸로 읽을 수 없습니다.
:::

:::counterexample[$u^2$을 합성해 볼록이 깨지는 경우]
$f(x) = x^2 - 1$과 $\varphi(u) = u^2$은 둘 다 $\mathbb{R}$에서 볼록이지만, 합성 $\varphi(f(x)) = (x^2 - 1)^2$은 볼록이 아닙니다. $-1$과 $1$에서 값이 $0$인데 가운데 점 $0$에서 값이 $1$입니다. $\varphi$는 $f$의 값이 드는 $\{u \in \mathbb{R} : -1 \le u\}$에서 단조증가가 아니므로 (2)의 (iv)의 가정이 맞지 않습니다. $f$ 대신 $x^2 + 1$을 쓰면 그 값은 모두 $1$ 이상이고, $\varphi$는 $\{u \in \mathbb{R} : 1 \le u\}$에서 순증가이므로 $(x^2 + 1)^2$은 순볼록입니다.
:::

## 확인 질문

:::check[볼록함수 두 개의 차는 볼록인가?]
아닐 수 있습니다. 값이 $0$인 상수함수와 $x^2$은 $\mathbb{R}$에서 볼록이지만 그 차 $-x^2$은 $-1$과 $1$에서 값이 $-1$이고 가운데 점 $0$에서 값이 $0$이므로 볼록이 아닙니다. (2)의 (i)에서 배수 $c$가 $0$ 이상이라는 조건을 뺄 수 없다는 것도 같은 예가 보여 줍니다.
:::

:::check[$f$가 볼록이고 $f(0_V) = 0$, $x \in K$, $0_V \in K$이면 $f(\tfrac{1}{3}x)$와 $\tfrac{1}{3}f(x)$의 대소는?]
$\tfrac{1}{3}x = (1 - \tfrac{1}{3})0_V + \tfrac{1}{3}x$이므로 볼록의 정의에 의해 $f(\tfrac{1}{3}x) \le \tfrac{2}{3}f(0_V) + \tfrac{1}{3}f(x) = \tfrac{1}{3}f(x)$입니다. $f$가 아핀 함수이면 등호가 성립합니다.
:::
