---
title: 부분기울기
title_en: Subgradients
aliases: [부분기울기, subgradient, subdifferential]
kind: definition
field: optimization
msc: ["90C25", "49J52"]
level: undergrad
summary: 함수의 그래프를 한 점에서 아래로 받치는 일차함수의 기울기 벡터를 부분기울기라 한다. 한 점의 부분기울기 전체는 닫힌 볼록집합이고, 영벡터가 부분기울기인 점이 최소점이다. 미분가능한 점의 부분기울기는 그래디언트와 법선 뿔로 정해지고, 점마다 부분기울기가 있는 함수는 볼록이다.
requires: [standard-inner-product, norm-in-inner-product-space, euclidean-metric-on-rn, convex-set, convex-function, minimizers-of-closed-convex-functions, first-order-optimality-and-normal-cone, strongly-convex-function, interior-and-closure, total-derivative, epigraph-and-closed-convex-function, half-space, closed-set, minimum-of-a-convex-function, supporting-hyperplane-theorem, derivative]
sources:
  - ref: habring-convex-optimization
    loc: "3 Subgradients, Definition 3.3 과 Example 3.4 의 (ii) pp.31–32, Lemma 3.5 와 증명, Example 3.6 의 (ii) p.32, Lemma 3.7 과 증명 p.33, Theorem 3.16 과 증명 p.37"
    checked: original
    note: "Definition 3.3 은 부분기울기를 쌍대공간의 원소로 정의한다. 이 항목은 표준내적을 써서 ℝⁿ 의 벡터로 정의한다. Lemma 3.5 는 정의역의 내부에 드는 미분가능한 점에서 (3)의 (iii)과 같은 진술이고, Lemma 3.7 은 (5), Theorem 3.16 은 (2)의 (i)의 둘째 문장이다. (5)의 증명은 출처와 같은 길이다. Example 3.4 의 (ii)는 (7)의 (i)과 같은 집합을 지시함수로 적은 것이다. (3)은 미분가능한 볼록함수를 더하는 꼴을 먼저 보이고 거기서 끌어낸다. Example 3.6 의 (ii)가 (7)의 (iii)이다."
  - ref: bubeck-convex-optimization
    loc: "1.2 Basic properties of convexity, Definition 1.2 와 Proposition 1.1 p.235 와 증명 pp.235–236, 1.3 Why convexity?, Proposition 1.2 와 증명 p.237, 3.4 Strong convexity, (3.13) p.276"
    checked: original
    note: "Definition 1.2 는 이 항목과 같이 정의역을 정해 두고, 볼록이 아니어도 되는 함수에 부분기울기를 정의한다. Proposition 1.1 의 첫 문장이 (5)이고, 셋째 문장은 미분가능한 점의 그래디언트가 부분기울기라는 것이다. Proposition 1.2 는 극소점이 최소점이라는 것과 함께 (2)의 (i)의 둘째 문장을 적는다. p.276 은 강볼록을 (6)의 부등식으로 정의하고, 정의에 미분가능이 필요하지 않으며 그래디언트를 부분기울기로 바꿀 수 있다고 적는다. (6)은 그 부등식을 볼록 부등식으로 한 정의에서 증명한다."
  - ref: chewi-lectures-on-optimization
    loc: "6.1 Convex analysis, Definition 6.8 p.43, Exercise 6.2 p.56"
    checked: original
    note: "Definition 6.8 다음 문단은 0 이 부분기울기이면 최소점이라는 것과 절댓값의 0 에서의 부분기울기가 [−1, 1] 이라는 것을 적는다. 뒤의 것이 (7)의 (iii)의 일부이다. Exercise 6.2 는 (3)의 (iii)이다."
  - ref: optlib-lean
    loc: "Optlib/Convex/Subgradient.lean:59(정의), 174(닫힘), 203(볼록), 223(단조), 279(그래디언트), 403(최소점)"
    checked: original
    note: "정의역의 부분집합 위의 부분기울기를 정의하고 (1), (4), (3)의 (iii), (2)의 (i)의 둘째 문장에 해당하는 정리를 형식 증명으로 둔다. (4)에 해당하는 정리는 전체 공간의 함수에 대한 것이다. 이 항목은 닫힘을 반공간의 교집합으로 보인다."
  - ref: khademi-azarshab-duality-zoo
    loc: "2.3 Extended-real-valued functions and conjugacy p.5, Appendix C, Example C.7 p.54"
    checked: original
    note: "p.5 는 볼록이 아닌 함수에도 쓰는 부분기울기의 정의이다. (7)의 (ii)와 반례 '볼록함수라도 부분기울기가 없는 점'은 Example C.7 의 함수와 같은 대상이다. 출처는 0 과 다른 점을 이은 직선의 기울기가 끝없이 작아진다는 것으로 받치는 직선이 없음을 적는다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
$n$은 자연수이고 $\mathbb{R}^n$에는 [[standard-inner-product|표준내적]] $\langle \cdot, \cdot \rangle$과 [[norm-in-inner-product-space|노름]] $\lVert \cdot \rVert$, [[euclidean-metric-on-rn|유클리드 거리]]를 준다. $K \subseteq \mathbb{R}^n$은 공집합이 아닌 [[convex-set|볼록집합]]이고 $f : K \to \mathbb{R}$는 함수이며 $p \in K$이다. 볼록은 [[convex-function|볼록함수]]의 것이고, 최소점은 [[minimizers-of-closed-convex-functions|닫힌 볼록함수의 최소점]]의 것이다. 그래디언트 $\operatorname{grad}$와 법선 뿔 $N_K(p)$는 [[first-order-optimality-and-normal-cone|일계 최적성 조건과 법선 뿔]]의 것이고, $\mu$-강볼록은 [[strongly-convex-function|강볼록 함수]]의 것이며, 내부 $\operatorname{Int} K$는 [[interior-and-closure|내부와 폐포]]의 것이다.

**부분기울기.** $z \in \mathbb{R}^n$이 $f$의 $p$에서의 **부분기울기**(subgradient)인 것은 정확히 모든 $x \in K$에서
$$
f(x) \ge f(p) + \langle z, x - p \rangle
$$
일 때이다. $f$의 $p$에서의 부분기울기 전체의 집합을
$$
\begin{aligned}
&\partial f(p) = \{z \in \mathbb{R}^n : \text{모든 } x \in K \text{에서} \\
&\quad f(x) \ge f(p) + \langle z, x - p \rangle\}
\end{aligned}
$$
로 쓴다. 이 집합은 $f$의 정의역 $K$에도 달려 있고 공집합일 수 있다. 정의에서는 $f$가 볼록이라고 가정하지 않는다. $\partial f(p)$의 $\partial$는 집합의 경계 $\partial A$나 편도함수 $\partial_j f$의 것과 다른 기호이다.

**$\mathbb{R}$ 위의 함수.** $K \subseteq \mathbb{R}$이면 $x$를 $xe_1 \in \mathbb{R}^1$로 바꾸어 이 말을 쓰고, $me_1$을 실수 $m$과 같은 것으로 본다. 곧 $\partial f(p)$는 모든 $x \in K$에서 $f(x) \ge f(p) + m(x - p)$인 실수 $m$ 전체의 집합이다. 법선 뿔도 이렇게 읽는다.

**내부의 점에서의 미분가능.** $p \in \operatorname{Int} K$일 때 $f$가 $p$에서 미분가능하다는 것은 제한 $f|_{\operatorname{Int} K}$가 $p$에서 [[total-derivative|미분가능]]하다는 뜻이고, 이때 그 그래디언트를 $\operatorname{grad} f(p)$로 쓴다. $K$가 열린집합이면 본래의 뜻과 같다.

다음이 성립한다.

1. (닫힌 볼록집합) $\partial f(p)$는 $\mathbb{R}^n$의 닫힌 볼록집합이다. 공집합일 수 있다.
2. (최소점과 국소성) $z \in \mathbb{R}^n$이라 하자.
   - (i) $z \in \partial f(p)$인 것은 정확히 $p$가 $x$에서의 값이 $f(x) - \langle z, x \rangle$인 함수 $K \to \mathbb{R}$의 최소점일 때이다. 특히 $0_{\mathbb{R}^n} \in \partial f(p)$인 것은 정확히 $p$가 $f$의 최소점일 때이다.
   - (ii) $f$가 볼록이고 양수 $\delta$가 있어 $\lVert x - p \rVert < \delta$인 모든 $x \in K$에서 $f(x) \ge f(p) + \langle z, x - p \rangle$이면, $z \in \partial f(p)$이다.
   - (iii) $D \subseteq K$가 볼록집합이고 $p \in D$이면 $\partial f(p) \subseteq \partial(f|_D)(p)$이다. $f$가 볼록이고 $p \in \operatorname{Int} D$이면 두 집합은 같다.
3. (미분가능한 함수) $U$가 $K$를 포함하는 열린집합이고 $g : U \to \mathbb{R}$가 $p$에서 미분가능하며 $g|_K$가 볼록이라 하자.
   - (i) $f$가 볼록이면, $x$에서의 값이 $f(x) + g(x)$인 함수 $f + g : K \to \mathbb{R}$에 대하여
     $$
     \begin{aligned}
     &\partial(f + g)(p) \\
     &\quad = \{z + \operatorname{grad} g(p) : \\
     &\qquad z \in \partial f(p)\}
     \end{aligned}
     $$
     이다. $K$의 내부가 공집합이어도 된다.
   - (ii) $\partial(g|_K)(p) = \{\operatorname{grad} g(p) + w : w \in N_K(p)\}$이다.
   - (iii) $f$가 볼록이고 $p \in \operatorname{Int} K$이며 $f$가 $p$에서 미분가능하면 $\partial f(p) = \{\operatorname{grad} f(p)\}$이다.
4. (단조) $p, q \in K$이고 $z \in \partial f(p)$, $w \in \partial f(q)$이면 $\langle z - w, p - q \rangle \ge 0$이다.
5. (부분기울기가 있으면 볼록) 모든 $x \in K$에서 $\partial f(x) \ne \emptyset$이면 $f$는 볼록이다.
6. (강볼록 함수) $\mu$가 양수이고 $f$가 $\mu$-강볼록이라 하자. $z \in \partial f(p)$이면 모든 $x \in K$에서
   $$
   \begin{aligned}
   f(x) &\ge f(p) + \langle z, x - p \rangle \\
   &\quad + \tfrac{\mu}{2}\lVert x - p \rVert^2
   \end{aligned}
   $$
   이다. 따라서 $q \in K$이고 $w \in \partial f(q)$이면 $\langle z - w, p - q \rangle \ge \mu\lVert p - q \rVert^2$이다.
7. (예)
   - (i) $f$가 $K$에서 값이 $0$인 함수이면 $\partial f(p) = N_K(p)$이다.
   - (ii) $\{x \in \mathbb{R} : 0 \le x\}$에서 $f(x) = -\sqrt{x}$는 [[epigraph-and-closed-convex-function|닫힌 볼록함수]]이고 $\partial f(0) = \emptyset$이다.
   - (iii) $\mathbb{R}$에서 $f(x) = |x|$이면 $\partial f(0) = [-1, 1]$이고, $p > 0$이면 $\partial f(p) = \{1\}$, $p < 0$이면 $\partial f(p) = \{-1\}$이다.
:::

:::english
Let $n$ be a natural number and give $\mathbb{R}^n$ the standard inner product $\langle \cdot, \cdot \rangle$, the norm $\lVert \cdot \rVert$ and the Euclidean metric. Let $K \subseteq \mathbb{R}^n$ be a nonempty convex set, $f : K \to \mathbb{R}$ a function and $p \in K$. Convexity, minimizers, the gradient $\operatorname{grad}$, the normal cone $N_K(p)$, $\mu$-strong convexity and the interior $\operatorname{Int} K$ are those defined earlier.

**Subgradients.** A vector $z \in \mathbb{R}^n$ is a **subgradient** of $f$ at $p$ if and only if for all $x \in K$
$$
f(x) \ge f(p) + \langle z, x - p \rangle .
$$
The set of all subgradients of $f$ at $p$ is written
$$
\begin{aligned}
&\partial f(p) = \{z \in \mathbb{R}^n : \text{for all } x \in K, \\
&\quad f(x) \ge f(p) + \langle z, x - p \rangle\}.
\end{aligned}
$$
This set depends on the domain $K$ of $f$ as well, and it may be empty. The definition does not assume that $f$ is convex. The symbol $\partial$ in $\partial f(p)$ is different from the one in the boundary $\partial A$ of a set and from the one in the partial derivative $\partial_j f$.

**Functions on $\mathbb{R}$.** If $K \subseteq \mathbb{R}$, the term is used after replacing $x$ by $xe_1 \in \mathbb{R}^1$, and $me_1$ is identified with the real number $m$. That is, $\partial f(p)$ is the set of all real $m$ with $f(x) \ge f(p) + m(x - p)$ for all $x \in K$. Normal cones are read in the same way.

**Differentiability at an interior point.** For $p \in \operatorname{Int} K$, to say that $f$ is differentiable at $p$ means that the restriction $f|_{\operatorname{Int} K}$ is differentiable at $p$, and its gradient is then written $\operatorname{grad} f(p)$. If $K$ is open this is the original meaning.

The following hold.

1. (Closed convex set) $\partial f(p)$ is a closed convex subset of $\mathbb{R}^n$. It may be empty.
2. (Minimizers and locality) Let $z \in \mathbb{R}^n$.
   - (i) $z \in \partial f(p)$ if and only if $p$ is a minimizer of the function $K \to \mathbb{R}$ whose value at $x$ is $f(x) - \langle z, x \rangle$. In particular $0_{\mathbb{R}^n} \in \partial f(p)$ if and only if $p$ is a minimizer of $f$.
   - (ii) If $f$ is convex and there is $\delta > 0$ such that $f(x) \ge f(p) + \langle z, x - p \rangle$ for all $x \in K$ with $\lVert x - p \rVert < \delta$, then $z \in \partial f(p)$.
   - (iii) If $D \subseteq K$ is convex and $p \in D$, then $\partial f(p) \subseteq \partial(f|_D)(p)$. If $f$ is convex and $p \in \operatorname{Int} D$, the two sets are equal.
3. (Differentiable functions) Let $U$ be an open set containing $K$ and let $g : U \to \mathbb{R}$ be differentiable at $p$ with $g|_K$ convex.
   - (i) If $f$ is convex, then for the function $f + g : K \to \mathbb{R}$ whose value at $x$ is $f(x) + g(x)$,
     $$
     \begin{aligned}
     &\partial(f + g)(p) \\
     &\quad = \{z + \operatorname{grad} g(p) : \\
     &\qquad z \in \partial f(p)\}.
     \end{aligned}
     $$
     The interior of $K$ may be empty.
   - (ii) $\partial(g|_K)(p) = \{\operatorname{grad} g(p) + w : w \in N_K(p)\}$.
   - (iii) If $f$ is convex, $p \in \operatorname{Int} K$ and $f$ is differentiable at $p$, then $\partial f(p) = \{\operatorname{grad} f(p)\}$.
4. (Monotonicity) If $p, q \in K$, $z \in \partial f(p)$ and $w \in \partial f(q)$, then $\langle z - w, p - q \rangle \ge 0$.
5. (Subgradients everywhere imply convexity) If $\partial f(x) \ne \emptyset$ for all $x \in K$, then $f$ is convex.
6. (Strongly convex functions) Let $\mu > 0$ and let $f$ be $\mu$-strongly convex. If $z \in \partial f(p)$, then for all $x \in K$
   $$
   \begin{aligned}
   f(x) &\ge f(p) + \langle z, x - p \rangle \\
   &\quad + \tfrac{\mu}{2}\lVert x - p \rVert^2 .
   \end{aligned}
   $$
   Consequently, if $q \in K$ and $w \in \partial f(q)$, then $\langle z - w, p - q \rangle \ge \mu\lVert p - q \rVert^2$.
7. (Examples)
   - (i) If $f$ is the function on $K$ with value $0$, then $\partial f(p) = N_K(p)$.
   - (ii) On $\{x \in \mathbb{R} : 0 \le x\}$ the function $f(x) = -\sqrt{x}$ is a closed convex function and $\partial f(0) = \emptyset$.
   - (iii) For $f(x) = |x|$ on $\mathbb{R}$ one has $\partial f(0) = [-1, 1]$, $\partial f(p) = \{1\}$ if $p > 0$, and $\partial f(p) = \{-1\}$ if $p < 0$.
:::

## 직관

매끈한 그릇 밑에 평평한 판을 갖다 대면 닿는 점에서 판의 기울기는 하나로 정해집니다. 그릇의 그 점에 뾰족한 모서리가 있으면 판을 이리저리 기울여도 그릇 아래에 그대로 있습니다. 부분기울기는 이렇게 그래프를 $p$에서 받치면서 정의역 어디에서도 그래프 위로 올라오지 않는 판의 기울기입니다. 그런 판이 여럿이면 $\partial f(p)$의 원소가 여럿이고, 하나도 없으면 $\partial f(p)$는 공집합입니다.

평평하게 놓인 판, 곧 기울기가 영벡터인 판이 $p$에서 그래프를 받친다면 그래프의 어느 점도 $p$에서의 높이보다 낮지 않습니다. 이것이 (2)의 (i)의 둘째 문장입니다. 미분가능한 함수에서 그래디언트가 영벡터인 점을 찾던 일이, 미분가능하지 않은 함수에서는 $0_{\mathbb{R}^n} \in \partial f(p)$인 점을 찾는 일로 바뀝니다. (2)의 (i)의 첫 문장은 판을 기울이는 대신 그래프를 거꾸로 기울여도 같다는 말입니다.

정의역의 가장자리에서는 판이 받쳐야 할 점이 한쪽에 없습니다. 그래서 바깥을 향하는 기울기를 더해도 판은 여전히 그래프 아래에 있고, (3)의 (ii)에서 그래디언트에 법선 뿔이 더해집니다. 내부의 점에서는 더할 것이 영벡터뿐이므로 그래디언트 하나만 남습니다.

## 성질의 증명

:::proof
**(1).** $x \in K$마다 $\{z \in \mathbb{R}^n : \langle z, x - p \rangle \le f(x) - f(p)\}$를 생각한다. $x = p$이면 조건이 $0 \le 0$이므로 $\mathbb{R}^n$이고, $x \ne p$이면 $x - p$가 정하는 닫힌 반공간이다. 어느 쪽이든 닫힌 볼록집합이다([[half-space|초평면과 반공간]]의 (1)). $\partial f(p)$는 이 집합들의 교집합이므로 닫힌집합이고([[closed-set|닫힌집합]]의 (2)) 볼록이다(볼록집합의 (2)의 (ii)).

**(2).** (i)에서 정의의 부등식은 $f(x) - \langle z, x \rangle \ge f(p) - \langle z, p \rangle$와 같다. $z = 0_{\mathbb{R}^n}$으로 두면 둘째 문장이다. (ii)에서 $h(x) = f(x) - \langle z, x \rangle$로 정한 $h : K \to \mathbb{R}$는 볼록함수의 (2)의 (i)과 (5)의 (i)에 의해 볼록이고, 가정은 $h$가 $p$에서 극소라는 것이다. [[minimum-of-a-convex-function|볼록함수의 최솟값]]의 (1)에 의해 $p$는 $h$의 최소점이고 (i)에 의해 $z \in \partial f(p)$이다. (iii)의 첫 문장은 정의의 부등식을 $D$의 점에서만 쓴 것이다. $f$가 볼록이고 $p \in \operatorname{Int} D$이면 $B(p, \delta) \subseteq D$인 양수 $\delta$가 있으므로, $\partial(f|_D)(p)$의 원소는 (ii)의 가정을 만족한다.

**(3)의 (i).** $a = \operatorname{grad} g(p)$라 하자. $z \in \partial f(p)$이면, 일계 최적성 조건의 (2)의 (i)에 의해 모든 $x \in K$에서 $g(x) \ge g(p) + \langle a, x - p \rangle$이므로 정의의 부등식과 더해 $z + a \in \partial(f + g)(p)$를 얻는다.

거꾸로 $w \in \partial(f + g)(p)$이고 $x \in K$라 하자. $\varepsilon$을 양수라 하자. 일계 최적성 조건의 (1)의 (i)에 의해 양수 $\delta$가 있어 $\lVert y - p \rVert < \delta$인 모든 $y \in U$에서 $g(y) - g(p) \le \langle a, y - p \rangle + \varepsilon\lVert y - p \rVert$이다. $0 < t \le 1$이고 $t\lVert x - p \rVert < \delta$인 $t$를 하나 잡고 $y = p + t(x - p) \in K$로 두면, $f$가 볼록이므로 $f(y) - f(p) \le t(f(x) - f(p))$이고
$$
\begin{aligned}
t\langle w, x - p \rangle &\le f(y) - f(p) \\
&\quad + g(y) - g(p) \\
&\le t(f(x) - f(p)) \\
&\quad + t\langle a, x - p \rangle \\
&\quad + \varepsilon t\lVert x - p \rVert
\end{aligned}
$$
이다. $t$로 나누면 $\langle w - a, x - p \rangle \le f(x) - f(p) + \varepsilon\lVert x - p \rVert$이다. $\varepsilon$이 아무 양수이므로 $\langle w - a, x - p \rangle \le f(x) - f(p)$이다. $x$가 $K$의 아무 점이므로 $w - a \in \partial f(p)$이다.

**(7)의 (i).** 정의의 부등식이 $0 \ge \langle z, x - p \rangle$이고, 이것은 법선 뿔의 조건이다.

**(3)의 (ii)와 (iii).** (ii)는 $K$에서 값이 $0$인 함수를 $f$로 하여 (i)과 (7)의 (i)을 쓴 것이다. (iii)에서 $V = \operatorname{Int} K$는 열린집합이고 [[supporting-hyperplane-theorem|받침 초평면 정리]]의 (4)에 의해 볼록이며, $f|_V$도 볼록이다. (ii)를 $K$와 $U$ 자리에 모두 $V$를, $g$ 자리에 $f|_V$를 넣어 쓴다. $p$는 $V$의 내부의 점이므로 일계 최적성 조건의 (3)에 의해 $N_V(p) = \{0_{\mathbb{R}^n}\}$이고, $\partial(f|_V)(p) = \{\operatorname{grad} f(p)\}$이다. (2)의 (iii)에 의해 이것은 $\partial f(p)$이다.

**(4).** $f(q) \ge f(p) + \langle z, q - p \rangle$와 $f(p) \ge f(q) + \langle w, p - q \rangle$를 더하면 $0 \ge \langle z, q - p \rangle + \langle w, p - q \rangle = -\langle z - w, p - q \rangle$이다.

**(5).** $x, y \in K$이고 $0 \le t \le 1$이라 하고 $q = (1 - t)x + ty$로 두자. $z \in \partial f(q)$를 하나 잡으면 $f(x) \ge f(q) + \langle z, x - q \rangle$이고 $f(y) \ge f(q) + \langle z, y - q \rangle$이다. 앞의 것에 $1 - t$를, 뒤의 것에 $t$를 곱해 더하면, $(1 - t)(x - q) + t(y - q) = 0_{\mathbb{R}^n}$이므로 $(1 - t)f(x) + tf(y) \ge f(q)$이다.

**(6).** $h(x) = f(x) - \tfrac{\mu}{2}\lVert x \rVert^2$으로 정한 $h : K \to \mathbb{R}$는 강볼록 함수의 (1)에 의해 볼록이다. $f$는 $h$에 $g(x) = \tfrac{\mu}{2}\lVert x \rVert^2$을 더한 것이고, $g$는 $\mathbb{R}^n$에서 볼록이며 그 그래디언트는 $\mu x$이다(일계 최적성 조건의 (1)의 (ii), (iv)). (3)의 (i)에 의해 $z - \mu p \in \partial h(p)$이다. 따라서 $x \in K$이면
$$
\begin{aligned}
&f(x) - f(p) \\
&\quad \ge \langle z - \mu p, x - p \rangle \\
&\qquad + \tfrac{\mu}{2}\bigl(\lVert x \rVert^2 - \lVert p \rVert^2\bigr) \\
&\quad = \langle z, x - p \rangle + \tfrac{\mu}{2}\lVert x - p \rVert^2
\end{aligned}
$$
이다. 마지막 등식은 노름의 (5)에 의한 $\lVert x \rVert^2 = \lVert p \rVert^2 + 2\langle p, x - p \rangle + \lVert x - p \rVert^2$에서 나온다. 둘째 문장은 $p$에서의 부등식에 $x = q$를, $q$에서의 부등식에 $x = p$를 넣어 (4)처럼 더한 것이다.

**(7)의 (ii).** 닫힌 볼록함수라는 것은 에피그래프와 닫힌 볼록함수의 (7)의 (iv)이다. $m \in \partial f(0)$이라 하자. 모든 $x \ge 0$에서 $-\sqrt{x} \ge mx$이다. $x = 1$에서 $m \le -1$이므로 $m < 0$이다. $x = \tfrac{1}{4m^2}$을 넣으면 $\sqrt{x} = -\tfrac{1}{2m}$이고 $mx = \tfrac{1}{4m}$이므로 $\tfrac{1}{2m} \ge \tfrac{1}{4m}$, 곧 $m$을 곱하면 $\tfrac{1}{2} \le \tfrac{1}{4}$이다. 이것은 거짓이다.

**(7)의 (iii).** $m \in \partial f(0)$은 모든 실수 $x$에서 $|x| \ge mx$라는 것이다. $x = 1$과 $x = -1$에서 $-1 \le m \le 1$이고, 거꾸로 $|m| \le 1$이면 $mx \le |m||x| \le |x|$이다. $|x|$는 볼록이고(볼록함수의 (5)의 (ii)) $p \ne 0$에서 [[derivative|미분가능]]하며 미분계수는 $p > 0$이면 $1$, $p < 0$이면 $-1$이다. (3)의 (iii)을 쓴다.
:::

## 예시와 반례

:::example[두 일차함수 가운데 큰 쪽]
$\mathbb{R}$에서 $f(x) = \max\{-x, 2x\}$이라 합시다. $m \in \partial f(0)$은 모든 $x$에서 $f(x) \ge mx$라는 것입니다. $x = 1$에서 $m \le 2$, $x = -1$에서 $m \ge -1$입니다. 거꾸로 $-1 \le m \le 2$이면 $x \ge 0$에서 $mx \le 2x$이고 $x \le 0$에서 $mx \le -x$이므로 부등식이 성립합니다. $\partial f(0) = [-1, 2]$이고, $0$이 여기에 들므로 $0$은 $f$의 최소점입니다.
:::

:::example[정의역을 줄이면 부분기울기가 늘어나는 경우]
$\mathbb{R}$에서 $g(x) = x$의 $0$에서의 부분기울기는 $1$뿐입니다. $K = \{x \in \mathbb{R} : x \ge 0\}$으로 제한하면 $N_K(0) = \{w : w \le 0\}$이므로 (3)의 (ii)에 의해 $\partial(g|_K)(0) = \{m : m \le 1\}$입니다. $0$이 이 집합에 드는 것은 $g|_K$가 $0$에서 최솟값을 갖는 것과 맞습니다.
:::

:::counterexample[볼록이 아니면 그래디언트가 부분기울기가 아닐 수 있다]
$\mathbb{R}$에서 $f(x) = -x^2$은 $0$에서 미분가능하고 $f'(0) = 0$입니다. $m \in \partial f(0)$이면 $x = 1$에서 $-1 \ge m$이고 $x = -1$에서 $-1 \ge -m$, 곧 $m \ge 1$이어야 하므로 $\partial f(0) = \emptyset$입니다. (3)의 (iii)에서 볼록이라는 가정을 뺄 수 없습니다.
:::

:::counterexample[볼록함수라도 부분기울기가 없는 점]
(7)의 (ii)의 함수는 볼록이지만 $0$에서 부분기울기가 없습니다. (5)의 역은 성립하지 않습니다. $0$에 가까워질수록 그래프가 끝없이 가팔라져서, 어떤 기울기의 직선도 $0$에서 그래프를 받치지 못합니다.
:::

## 확인 질문

:::check[구간의 오른쪽 끝]
$[0, 1]$에서 $f(x) = x^2$일 때 $\partial f(1)$은 무엇입니까?

---

$\{m : m \ge 2\}$입니다. $[0, 1]$의 $1$에서의 법선 뿔은 $\{w : w \ge 0\}$이고 $x^2$의 $1$에서의 미분계수는 $2$이므로 (3)의 (ii)를 씁니다.
:::

:::check[모든 벡터가 부분기울기라면]
$\partial f(p) = \mathbb{R}^n$이면 $K$는 어떤 집합입니까?

---

$K = \{p\}$입니다. $x \in K$이고 $x \ne p$이면, 모든 양수 $s$에서 $z = s(x - p)$를 정의에 넣어 $s\lVert x - p \rVert^2 \le f(x) - f(p)$를 얻는데, 이것은 $s$가 크면 거짓입니다. 거꾸로 $K = \{p\}$이면 정의의 부등식은 $f(p) \ge f(p)$뿐이므로 모든 벡터가 부분기울기입니다.
:::
