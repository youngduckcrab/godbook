---
title: 부분선형 범함수와 반노름
title_en: Sublinear Functionals and Seminorms
aliases: [부분선형 범함수, 부분선형, 반노름, 하한으로 합친 반노름, sublinear functional, sublinear function, seminorm]
kind: definition
field: functional-analysis
msc: ["46A22", "46B20", "52A41"]
level: grad
summary: 덧셈에서 삼각부등식을 만족하고 음이 아닌 실수배를 그대로 옮기는 실숫값 함수를 부분선형 범함수라 하고, 스칼라배를 절댓값으로 옮기는 것을 반노름이라 한다. 선형범함수를 누르는 부등식의 여러 꼴과 연속, 반노름을 합치는 방법을 증명한다.
requires: [normed-space, vector-space-over-a-field, span-and-independence-over-a-field, linear-maps-over-a-field, modulus-of-complex-number, complex-conjugate, complex-field, upper-bound-and-supremum, infimum-exists, lipschitz-map, distance-to-a-set, limit-superior-and-inferior]
sources:
  - ref: karagila-zornian-functional-analysis
    loc: "4.1 Extending linear functionals, Definition 46 (p.21)"
    checked: original
    note: "실벡터공간 위의 'sublinear function'을 이 항목과 같은 두 조건으로 정한다. 반노름과 (3)–(6)은 그 정의에 들지 않는다. 이 항목은 선형범함수를 누르는 함수라는 뜻으로 '부분선형 범함수'라고 쓴다."
  - ref: mathlib4-banach-spaces-and-algebras
    loc: "gauge_add_le, gauge_smul_of_nonneg, gaugeSeminorm, Analysis/Convex/Gauge.lean:204, 266, 521"
    checked: original
    note: "볼록집합이 정하는 부분선형 범함수와, 균형집합이 정하는 반노름의 형식 증명이다. 이 항목은 일반적인 성질만 다루고, 볼록집합에서 얻는 것은 뒤의 분리 정리에서 증명한다."
  - ref: arcozzi-functional-analysis
    loc: "3.2 The Hahn-Banach Theorem and some of its consequences, Theorem 3.4 (p.58), Theorem 3.5 의 증명 (pp.59–60)"
    checked: original
    note: "Theorem 3.4 는 부분선형 대신 볼록이라는 더 약한 조건을 쓴다. Theorem 3.5 의 증명은 복소수 값 범함수의 절댓값을 실수부의 어림에서 얻는다. (3)의 (ii)가 그 단계이다."
  - ref: saito-bnb-theorem-and-minimum-modulus
    loc: "2절, Lemma 15 의 증명의 식 (11a)–(11d) (pp.8–9)"
    checked: original
    note: "영벡터를 포함하는 열린 볼록집합의 게이지가 부분선형이고 노름의 상수배로 눌린다는 것을 바나흐 공간에서 증명한다. 부분선형 범함수를 볼록집합에서 얻는 예이고, 이 강의에서는 뒤의 분리 정리에서 증명한다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
$\mathbb{K}$, $|\alpha|$, $\operatorname{Re} \alpha$와 노름공간은 [[normed-space|노름공간]]의 것이고, 벡터공간과 선형사상은 [[vector-space-over-a-field|체 위의 벡터공간]]과 [[linear-maps-over-a-field|체 위의 선형사상과 핵]]의 것이다. $\mathbb{C}$ 위의 벡터공간은 스칼라를 실수로 제한하여 $\mathbb{R}$ 위의 벡터공간으로도 본다.

**부분선형 범함수.** $V$가 $\mathbb{R}$ 위의 벡터공간이라 하자. 함수 $p : V \to \mathbb{R}$가 **부분선형 범함수**(sublinear functional)인 것은 정확히 모든 $x, y \in V$와 모든 실수 $t \ge 0$에서
$$
\begin{gathered}
p(x + y) \le p(x) + p(y), \\
p(tx) = t\,p(x)
\end{gathered}
$$
일 때이다. $p$의 값은 음수여도 된다.

**반노름.** $V$가 $\mathbb{K}$ 위의 벡터공간이라 하자. 함수 $p : V \to \mathbb{R}$가 $V$ 위의 **반노름**(seminorm)인 것은 정확히 모든 $x, y \in V$와 모든 $\lambda \in \mathbb{K}$에서
$$
\begin{gathered}
p(x + y) \le p(x) + p(y), \\
p(\lambda x) = |\lambda|\,p(x)
\end{gathered}
$$
일 때이다. 노름은 반노름이고, 반노름은 $V$를 $\mathbb{R}$ 위의 벡터공간으로 볼 때 부분선형 범함수이다.

다음이 성립한다. $x$, $y$는 $V$의 임의의 원소이다.

1. (부분선형 범함수의 계산) $p$가 부분선형이면 $p(0_V) = 0$, $-p(-x) \le p(x)$이고
   $$
   \begin{aligned}
   -p(y - x) &\le p(x) - p(y) \\
   &\le p(x - y)
   \end{aligned}
   $$
   이다.
2. (반노름의 계산) $p$가 반노름이면 $p(x) \ge 0$이고 $|p(x) - p(y)| \le p(x - y)$이며, $\{x \in V : p(x) = 0\}$은 $V$의 부분공간이다. $p$가 노름인 것은 정확히 이 부분공간이 $\{0_V\}$일 때이다.
3. (선형범함수를 누르기)
   - (i) $V$가 $\mathbb{R}$ 위의 벡터공간, $p$가 부분선형, $f : V \to \mathbb{R}$가 선형이라 하자. 모든 $x$에서 $f(x) \le p(x)$인 것은 정확히 모든 $x$에서 $-p(-x) \le f(x) \le p(x)$일 때이다.
   - (ii) $V$가 $\mathbb{K}$ 위의 벡터공간, $p$가 반노름, $f : V \to \mathbb{K}$가 선형이라 하자. 모든 $x$에서 $\operatorname{Re} f(x) \le p(x)$인 것은 정확히 모든 $x$에서 $|f(x)| \le p(x)$일 때이다.
4. (노름공간에서의 연속) $X$가 노름공간, $p : X \to \mathbb{R}$가 부분선형이고 실수 $c \ge 0$이 모든 $x \in X$에서 $p(x) \le c\,\lVert x \rVert_X$를 만족하면, 모든 $x, y \in X$에서 $|p(x) - p(y)| \le c\,\lVert x - y \rVert_X$이다. 특히 $p$는 연속이다.
5. (반노름을 만들기) $V$, $W$가 $\mathbb{K}$ 위의 벡터공간, $p$, $p_1$이 $V$ 위의 반노름이고 $s \ge 0$이 실수라 하자.
   - (i) $sp$, $p + p_1$, 점마다의 최댓값 $\max\{p, p_1\}$은 $V$ 위의 반노름이다. $T : W \to V$가 선형이면 $p \circ T$는 $W$ 위의 반노름이다. $f : V \to \mathbb{K}$가 선형이면 $|f|$는 $V$ 위의 반노름이다.
   - (ii) $\mathcal{P}$가 $V$ 위의 반노름들의 공집합이 아닌 집합이고 $x$마다 $\{p(x) : p \in \mathcal{P}\}$가 위로 유계이면, 그 상한을 값으로 하는 함수는 $V$ 위의 반노름이다.
6. (하한으로 합치기) $V$, $W$가 $\mathbb{K}$ 위의 벡터공간, $T : W \to V$가 선형사상이고 $p$와 $q$가 각각 $V$와 $W$ 위의 반노름이라 하자. $v \in V$에서
   $$
   \begin{aligned}
   &r(v) = \inf\{p(v - Tw) + q(w) : \\
   &\qquad\qquad w \in W\}
   \end{aligned}
   $$
   로 정한 $r$는 $V$ 위의 반노름이고, $r(v) \le p(v)$이며 모든 $w \in W$에서 $r(Tw) \le q(w)$이다. 선형인 $f : V \to \mathbb{K}$에 대하여, $V$에서 $|f| \le r$인 것은 정확히 $V$에서 $|f| \le p$이고 $W$에서 $|f \circ T| \le q$일 때이다.
:::

:::english
$\mathbb{K}$, $|\alpha|$, $\operatorname{Re} \alpha$ and normed spaces are as in the entry on normed spaces; vector spaces and linear maps are as in their entries. A vector space over $\mathbb{C}$ is also regarded as a vector space over $\mathbb{R}$ by restricting the scalars.

**Sublinear functionals.** Let $V$ be a vector space over $\mathbb{R}$. A function $p : V \to \mathbb{R}$ is a **sublinear functional** exactly when for all $x, y \in V$ and all real $t \ge 0$
$$
\begin{gathered}
p(x + y) \le p(x) + p(y), \\
p(tx) = t\,p(x).
\end{gathered}
$$
The values of $p$ may be negative.

**Seminorms.** Let $V$ be a vector space over $\mathbb{K}$. A function $p : V \to \mathbb{R}$ is a **seminorm** on $V$ exactly when for all $x, y \in V$ and all $\lambda \in \mathbb{K}$
$$
\begin{gathered}
p(x + y) \le p(x) + p(y), \\
p(\lambda x) = |\lambda|\,p(x).
\end{gathered}
$$
A norm is a seminorm, and a seminorm is a sublinear functional when $V$ is regarded as a vector space over $\mathbb{R}$.

The following hold, where $x$, $y$ are arbitrary elements of $V$.

1. (Computing with sublinear functionals) If $p$ is sublinear, then $p(0_V) = 0$, $-p(-x) \le p(x)$ and
   $$
   \begin{aligned}
   -p(y - x) &\le p(x) - p(y) \\
   &\le p(x - y).
   \end{aligned}
   $$
2. (Computing with seminorms) If $p$ is a seminorm, then $p(x) \ge 0$ and $|p(x) - p(y)| \le p(x - y)$, and $\{x \in V : p(x) = 0\}$ is a subspace of $V$. $p$ is a norm exactly when this subspace is $\{0_V\}$.
3. (Dominating linear functionals)
   - (i) Let $V$ be a vector space over $\mathbb{R}$, $p$ sublinear and $f : V \to \mathbb{R}$ linear. Then $f(x) \le p(x)$ for all $x$ exactly when $-p(-x) \le f(x) \le p(x)$ for all $x$.
   - (ii) Let $V$ be a vector space over $\mathbb{K}$, $p$ a seminorm and $f : V \to \mathbb{K}$ linear. Then $\operatorname{Re} f(x) \le p(x)$ for all $x$ exactly when $|f(x)| \le p(x)$ for all $x$.
4. (Continuity on normed spaces) Let $X$ be a normed space, let $p : X \to \mathbb{R}$ be sublinear and let the real number $c \ge 0$ satisfy $p(x) \le c\,\lVert x \rVert_X$ for all $x \in X$. Then $|p(x) - p(y)| \le c\,\lVert x - y \rVert_X$ for all $x, y \in X$. In particular, $p$ is continuous.
5. (Building seminorms) Let $V$, $W$ be vector spaces over $\mathbb{K}$, let $p$, $p_1$ be seminorms on $V$ and let $s \ge 0$ be a real number.
   - (i) $sp$, $p + p_1$ and the pointwise maximum $\max\{p, p_1\}$ are seminorms on $V$. If $T : W \to V$ is linear, then $p \circ T$ is a seminorm on $W$. If $f : V \to \mathbb{K}$ is linear, then $|f|$ is a seminorm on $V$.
   - (ii) If $\mathcal{P}$ is a nonempty set of seminorms on $V$ and $\{p(x) : p \in \mathcal{P}\}$ is bounded above for each $x$, then the function whose value at $x$ is its supremum is a seminorm on $V$.
6. (Combining by an infimum) Let $V$, $W$ be vector spaces over $\mathbb{K}$, $T : W \to V$ a linear map, and $p$ and $q$ seminorms on $V$ and $W$ respectively. The function $r$ given for $v \in V$ by
   $$
   \begin{aligned}
   &r(v) = \inf\{p(v - Tw) + q(w) : \\
   &\qquad\qquad w \in W\}
   \end{aligned}
   $$
   is a seminorm on $V$, and $r(v) \le p(v)$, and $r(Tw) \le q(w)$ for all $w \in W$. For a linear $f : V \to \mathbb{K}$, $|f| \le r$ on $V$ exactly when $|f| \le p$ on $V$ and $|f \circ T| \le q$ on $W$.
:::

## 직관

노름은 벡터의 크기를 재는 자이고, 방향을 뒤집어도 같은 값을 줍니다. 그런데 어떤 범함수를 "위에서 누르는" 데에는 그만큼 좋은 자가 필요하지 않습니다. 물건을 사는 값을 생각해 봅시다. 묶어서 사면 따로 사는 것보다 비싸지 않고, 세 배를 사면 세 배를 냅니다. 하지만 되팔 때의 값은 살 때와 다를 수 있습니다. 부분선형 범함수는 이런 값매김입니다.

(1)의 $-p(-x) \le p(x)$는 파는 값이 사는 값을 넘지 않는다는 말입니다. 선형범함수 $f$가 $p$에 눌리면 $f(x)$는 이 두 값 사이에 놓입니다((3)의 (i)). 두 값이 같으면 $f(x)$는 그 값으로 정해집니다.

반노름은 노름에서 "크기가 $0$이면 영벡터"라는 조건만 뺀 것입니다. 벡터의 한 면만 재는 자라고 볼 수 있습니다. 평면에서 첫 좌표의 절댓값만 재면 둘째 좌표축 위의 벡터는 모두 크기가 $0$입니다.

(6)은 값을 재는 길이 둘일 때 더 싼 길을 섞어 쓰는 것입니다. $v$의 일부 $Tw$는 $q$로 재고 나머지는 $p$로 재되, 나누는 방법 가운데 합이 가장 작은 쪽으로 다가갑니다. 이렇게 합친 자에 눌린다는 것과 두 자에 따로 눌린다는 것이 같은 말이어서, 조건 두 개를 한 번에 다룰 수 있습니다.

## 증명

:::proof
**(1).** $t = 0$을 넣으면 $p(0_V) = 0 \cdot p(0_V) = 0$이다. $0 = p(x + (-x)) \le p(x) + p(-x)$이므로 $-p(-x) \le p(x)$이다. $p(x) \le p(x - y) + p(y)$에서 오른쪽 부등식을 얻고, $x$와 $y$를 바꾸면 $p(y) - p(x) \le p(y - x)$이므로 왼쪽 부등식을 얻는다.

**(2).** $p$는 부분선형이고 $p(-x) = |-1|\,p(x) = p(x)$이므로 (1)에서 $-p(x) \le p(x)$, 곧 $p(x) \ge 0$이다. (1)의 둘째 식에서 $p(y - x) = p(x - y)$이므로 $|p(x) - p(y)| \le p(x - y)$이다. $p(x) = p(y) = 0$이고 $\lambda \in \mathbb{K}$이면 $0 \le p(x + y) \le 0$이고 $p(\lambda x) = 0$이며 $p(0_V) = 0$이므로 부분공간이다. 마지막 문장은 [[normed-space|노름의 조건]] (i)–(iii)과 비교한 것이다.

**(3).** (i) 모든 $x$에서 $f(x) \le p(x)$이면 $-f(x) = f(-x) \le p(-x)$이므로 $f(x) \ge -p(-x)$이다. 거꾸로는 분명하다.

(ii) $\operatorname{Re} f(x) \le |f(x)|$이므로 오른쪽에서 왼쪽이 나온다. 거꾸로 모든 $x$에서 $\operatorname{Re} f(x) \le p(x)$라 하자. $f(x) = 0$이면 $|f(x)| = 0 \le p(x)$이다. $f(x) \ne 0$이면 $\beta = |f(x)|^{-1}\,\overline{f(x)}$는 $|\beta| = 1$이고 $f(\beta x) = \beta f(x) = |f(x)|$이므로
$$
\begin{aligned}
|f(x)| &= \operatorname{Re} f(\beta x) \\
&\le p(\beta x) = p(x)
\end{aligned}
$$
이다.

**(4).** (1)에 의해 $p(x) - p(y) \le p(x - y) \le c\,\lVert x - y \rVert_X$이고 $x$와 $y$를 바꾸어도 같다. 따라서 $p$는 $c$-립시츠이고 [[lipschitz-map|연속]]이다.

**(5).** (i) $sp$, $p + p_1$, $p \circ T$, $|f|$의 두 조건은 바로 나온다. $m = \max\{p, p_1\}$이면 $p(x + y) \le p(x) + p(y) \le m(x) + m(y)$이고 $p_1$도 같으므로 $m(x + y) \le m(x) + m(y)$이며, $|\lambda| \ge 0$이므로 $m(\lambda x) = |\lambda|\,m(x)$이다.

(ii) 상한을 $m(x)$라 하자. $p \in \mathcal{P}$마다 $p(x + y) \le p(x) + p(y) \le m(x) + m(y)$이므로 $m(x + y) \le m(x) + m(y)$이다. $p(\lambda x) = |\lambda|\,p(x)$의 상한은 $|\lambda|\,m(x)$이다.

**(6).** 하한을 잡는 집합은 공집합이 아니고 (2)에 의해 $0$이 하계이므로 [[infimum-exists|하한]]이 있고 $r(v) \ge 0$이다. $w = 0_W$를 넣으면 $r(v) \le p(v)$이고, $v = Tw$일 때 같은 $w$를 넣으면 $r(Tw) \le q(w)$이다.

*반노름.* $r(0_V) \le p(0_V) = 0$이므로 $r(0_V) = 0$이고, 따라서 $\lambda = 0$일 때 $r(\lambda v) = |\lambda|\,r(v)$이다. $\lambda \ne 0$이라 하자. $w$가 $W$ 전체를 움직일 때 $\lambda w$도 $W$ 전체를 움직이고
$$
\begin{aligned}
&p(\lambda v - T(\lambda w)) + q(\lambda w) \\
&\quad = |\lambda|\,\bigl(p(v - Tw) + q(w)\bigr)
\end{aligned}
$$
이므로 $r(\lambda v) = |\lambda|\,r(v)$이다. $v, v' \in V$, $w, w' \in W$이면
$$
\begin{aligned}
&r(v + v') \\
&\quad \le p\bigl(v + v' - T(w + w')\bigr) \\
&\qquad + q(w + w') \\
&\quad \le p(v - Tw) + q(w) \\
&\qquad + p(v' - Tw') + q(w')
\end{aligned}
$$
이고, $w$와 $w'$에 대하여 차례로 하한을 잡으면 $r(v + v') \le r(v) + r(v')$이다.

*누르기.* $|f| \le r$이면 $|f(v)| \le r(v) \le p(v)$이고 $|f(Tw)| \le r(Tw) \le q(w)$이다. 거꾸로 $|f| \le p$이고 $|f \circ T| \le q$이면 모든 $w \in W$에서
$$
\begin{aligned}
|f(v)| &\le |f(v - Tw)| + |f(Tw)| \\
&\le p(v - Tw) + q(w)
\end{aligned}
$$
이고, 하한을 잡으면 $|f(v)| \le r(v)$이다.
:::

## 예시와 반례

:::example[가장 큰 좌표]
$\mathbb{R}^2$에서 $p(x_1, x_2) = \max\{x_1, x_2\}$는 부분선형입니다. $p(-1, -2) = -1$처럼 값이 음수일 수 있고, $p(1, 0) = 1$, $p(-1, 0) = 0$이므로 반노름은 아닙니다. 선형인 $f(x_1, x_2) = a x_1 + b x_2$가 $p$에 눌리는 것은 정확히 $a \ge 0$, $b \ge 0$, $a + b = 1$일 때입니다. 실제로 $(-1, 0)$, $(0, -1)$, $(1, 1)$, $(-1, -1)$을 넣으면 세 조건이 나오고, 세 조건이 성립하면 $a x_1 + b x_2 \le (a + b) \max\{x_1, x_2\}$입니다.
:::

:::example[부분공간까지의 거리]
$X$가 노름공간이고 $M$이 부분공간이면 [[distance-to-a-set|거리]] $\operatorname{dist}(x, M)$은 $X$ 위의 반노름입니다. (6)에서 $V = X$, $W = M$, $T$를 포함사상, $p = \lVert \cdot \rVert_X$, $q = 0$으로 둔 것이기 때문입니다. 마지막 문장은 이 경우 "$|f(x)| \le \operatorname{dist}(x, M)$인 것은 정확히 $f$가 $M$에서 $0$이고 $|f(x)| \le \lVert x \rVert_X$일 때"라는 말이 됩니다.
:::

:::counterexample[아래로는 누르지 못하는 부등식]
$\mathbb{R}$ 위에서 $p(x) = \max\{x, 0\}$은 부분선형이고 $f(x) = x$는 $f \le p$를 만족합니다. 그러나 $x = -1$에서 $|f(x)| = 1$이고 $p(x) = 0$이므로 $|f| \le p$는 아닙니다. (3)의 (ii)는 부분선형 범함수에까지 넓혀지지 않습니다.
:::

## 확인 질문

:::check[유계인 실수열 $x$에 $\limsup_{n \to \infty} x_n$을 대응시키는 함수는 부분선형인가? 반노름인가?]
부분선형입니다. $k \ge n$에서 $x_k + y_k \le \sup_{j \ge n} x_j + \sup_{j \ge n} y_j$이므로 극한을 잡으면 삼각부등식을 얻고, $t \ge 0$이면 상한이 $t$배가 됩니다. 반노름은 아닙니다. 모든 항이 $-1$인 수열에서 값이 $-1$이기 때문입니다. $-p(-x)$는 $\liminf_{n \to \infty} x_n$입니다.
:::

:::check[$p$가 $\mathbb{R}$ 위의 벡터공간 위의 부분선형 범함수이고 모든 $x$에서 $p(-x) = -p(x)$이면 $p$는 어떤 함수인가?]
선형입니다. $p(x + y) \le p(x) + p(y)$이고, $-p(x + y) = p(-x - y) \le p(-x) + p(-y) = -p(x) - p(y)$이므로 등호가 성립합니다. 음수 $t$에서는 $p(tx) = p(-|t|x) = -|t|\,p(x) = t\,p(x)$입니다.
:::
