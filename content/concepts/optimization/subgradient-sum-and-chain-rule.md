---
title: 부분기울기의 계산 법칙
title_en: Sum and Chain Rules for Subgradients
aliases: [부분기울기의 계산 법칙, 부분기울기의 합, 부분기울기의 합성, Moreau–Rockafellar theorem, subdifferential sum rule, subdifferential chain rule]
kind: theorem
field: optimization
msc: ["90C25", "52A41"]
level: undergrad
summary: 두 볼록함수의 부분기울기를 더하면 합의 부분기울기이고, 한쪽 정의역의 내부가 다른 쪽 정의역과 만나면 합의 부분기울기는 모두 이렇게 얻어진다. 행렬과 평행이동을 합성한 함수의 부분기울기는 전치행렬로 옮긴 것이다. 정의역에 대한 조건을 빼면 두 등식은 거짓일 수 있다.
requires: [standard-inner-product, euclidean-metric-on-rn, subgradient, convex-function, interior-and-closure, convex-set, first-order-optimality-and-normal-cone, matrix, transpose, separation-of-disjoint-convex-sets, rn-identifications-and-concatenation, mathematical-induction, adjoint-map]
proof: full
sources:
  - ref: habring-convex-optimization
    loc: "3 Subgradients, Theorem 3.12, Theorem 3.13 과 증명 p.36, Theorem 3.14 p.37"
    checked: original
    note: "Theorem 3.12 는 0 이상의 상수로 적고 증명을 연습으로 남긴다. 이 항목의 (1)은 양수와 0 을 나누어 적는다. Theorem 3.13 의 포함과 등호가 (2)의 (i), (ii)이며, 출처는 등호를 증명하지 않고 분리 정리에 기댄다고만 적는다. Theorem 3.14 는 증명 없이 적은 합성의 규칙이고, 등호의 조건을 합성한 함수의 정의역의 내부가 공집합이 아니라는 것으로 적는다. (3)의 (ii)의 조건은 바깥 함수의 정의역의 내부의 점으로 가는 점이 있다는 것이며, (4)의 (ii)가 두 조건의 차이를 보인다."
  - ref: optlib-lean
    loc: "Optlib/Convex/Subgradient.lean:440(양수배), 466(포함), 488(등호)"
    checked: original
    note: "488 은 정의역이 공간 전체이고 한 함수가 연속일 때의 합의 규칙이다. 함수의 차이로 만든 두 집합을 가르는 증명의 길을 이 항목의 (2)의 (ii)가 따른다. 정의역이 전체가 아닌 경우에는 가르는 벡터의 마지막 성분이 0 이 아님을 내부의 점으로 보인다."
  - ref: khademi-azarshab-duality-zoo
    loc: "5.3 Subdifferential calculus, Property 5.7, Property 5.8 과 그 다음 문단 p.14"
    checked: original
    note: "Property 5.7 은 합과 합성을 한 식으로 적은 규칙이고, 등호의 조건을 상대내부로 적는다. 이 항목은 내부로 적는다. 반례 '한 점에서만 닿는 두 원판'은 Property 5.8 다음 문단의 예와 좌표의 순서만 다른 같은 대상이다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
$n$, $m$은 자연수이고 $\mathbb{R}^n$, $\mathbb{R}^m$에는 [[standard-inner-product|표준내적]] $\langle \cdot, \cdot \rangle$과 [[euclidean-metric-on-rn|유클리드 거리]]를 준다. $\partial f(p)$는 [[subgradient|부분기울기]] 전체의 집합이고, 볼록은 [[convex-function|볼록함수]]의 것이며, 내부 $\operatorname{Int} K$는 [[interior-and-closure|내부와 폐포]]의 것이다. $K$와 $D$는 $\mathbb{R}^n$의 [[convex-set|볼록집합]]이고 $f : K \to \mathbb{R}$, $g : D \to \mathbb{R}$는 함수이다. $f + g : K \cap D \to \mathbb{R}$는 $x$에서의 값이 $f(x) + g(x)$인 함수이다. 다음이 성립한다.

1. (양수배) $p \in K$이고 $c > 0$이면 $\partial(cf)(p) = \{cz : z \in \partial f(p)\}$이다. $c = 0$이면 $\partial(cf)(p)$는 [[first-order-optimality-and-normal-cone|법선 뿔]] $N_K(p)$이다.
2. (합) $p \in K \cap D$라 하자.
   - (i) $z \in \partial f(p)$이고 $w \in \partial g(p)$이면 $z + w \in \partial(f + g)(p)$이다. $f$와 $g$가 볼록이라고 가정하지 않는다.
   - (ii) $f$와 $g$가 볼록이고, $\operatorname{Int} K \cap D \ne \emptyset$이거나 $K \cap \operatorname{Int} D \ne \emptyset$이라 하자. 그러면
     $$
     \begin{aligned}
     &\partial(f + g)(p) \\
     &\quad = \{z + w : z \in \partial f(p), \\
     &\qquad\quad w \in \partial g(p)\}
     \end{aligned}
     $$
     이다. $p$가 $K$나 $D$의 내부의 점이라고 가정하지 않는다.
   - (iii) $k$가 자연수이고 $f_1, \dots, f_k : K \to \mathbb{R}$가 볼록이며 $\operatorname{Int} K \ne \emptyset$이라 하자. $\partial(f_1 + \cdots + f_k)(p)$는 모든 $i$에서 $z_i \in \partial f_i(p)$인 $z_1, \dots, z_k$에 대한 $z_1 + \cdots + z_k$ 전체의 집합이다.
3. (행렬과의 합성) $A$가 $m \times n$ [[matrix|행렬]], $b \in \mathbb{R}^m$이고 $M \subseteq \mathbb{R}^m$은 볼록집합이며 $\varphi : M \to \mathbb{R}$는 함수라 하자. $E = \{x \in \mathbb{R}^n : Ax + b \in M\}$이고 $h : E \to \mathbb{R}$를 $h(x) = \varphi(Ax + b)$로 정하며 $p \in E$라 하자. $E$는 볼록집합이다.
   - (i) $w \in \partial\varphi(Ap + b)$이면 $A^Tw \in \partial h(p)$이다. $A^T$는 [[transpose|전치행렬]]이다.
   - (ii) $\varphi$가 볼록이고 $Ax_0 + b \in \operatorname{Int} M$인 $x_0 \in \mathbb{R}^n$이 있으면
     $$
     \begin{aligned}
     &\partial h(p) \\
     &\quad = \{A^Tw : \\
     &\qquad w \in \partial\varphi(Ap + b)\}
     \end{aligned}
     $$
     이다.
4. (조건을 뺀 경우)
   - (i) $K = \{x \in \mathbb{R} : x \le 0\}$, $D = \{x \in \mathbb{R} : x \ge 0\}$이고 $f(x) = -\sqrt{-x}$, $g(x) = -\sqrt{x}$이면 $f$와 $g$는 볼록이고 $\partial f(0) = \partial g(0) = \emptyset$이지만 $\partial(f + g)(0) = \mathbb{R}$이다.
   - (ii) $n = m = 1$, $M = \{y \in \mathbb{R} : y \ge 0\}$, $\varphi(y) = -\sqrt{y}$이고 $A$의 하나뿐인 성분과 $b$가 $0$이면 $E = \mathbb{R}$이고 $\partial h(0) = \{0\}$이지만 $\partial\varphi(0) = \emptyset$이다.
:::

:::english
Let $n$, $m$ be natural numbers and give $\mathbb{R}^n$, $\mathbb{R}^m$ the standard inner product $\langle \cdot, \cdot \rangle$ and the Euclidean metric. $\partial f(p)$ is the set of all subgradients; convexity and the interior $\operatorname{Int} K$ are as defined earlier. Let $K$ and $D$ be convex subsets of $\mathbb{R}^n$ and $f : K \to \mathbb{R}$, $g : D \to \mathbb{R}$ functions. $f + g : K \cap D \to \mathbb{R}$ is the function whose value at $x$ is $f(x) + g(x)$. The following hold.

1. (Positive multiples) If $p \in K$ and $c > 0$, then $\partial(cf)(p) = \{cz : z \in \partial f(p)\}$. If $c = 0$, then $\partial(cf)(p)$ is the normal cone $N_K(p)$.
2. (Sums) Let $p \in K \cap D$.
   - (i) If $z \in \partial f(p)$ and $w \in \partial g(p)$, then $z + w \in \partial(f + g)(p)$. Convexity of $f$ and $g$ is not assumed.
   - (ii) Let $f$ and $g$ be convex, and let $\operatorname{Int} K \cap D \ne \emptyset$ or $K \cap \operatorname{Int} D \ne \emptyset$. Then
     $$
     \begin{aligned}
     &\partial(f + g)(p) \\
     &\quad = \{z + w : z \in \partial f(p), \\
     &\qquad\quad w \in \partial g(p)\}.
     \end{aligned}
     $$
     It is not assumed that $p$ is an interior point of $K$ or of $D$.
   - (iii) Let $k$ be a natural number, $f_1, \dots, f_k : K \to \mathbb{R}$ convex and $\operatorname{Int} K \ne \emptyset$. Then $\partial(f_1 + \cdots + f_k)(p)$ is the set of all $z_1 + \cdots + z_k$ with $z_i \in \partial f_i(p)$ for all $i$.
3. (Composition with a matrix) Let $A$ be an $m \times n$ matrix, $b \in \mathbb{R}^m$, $M \subseteq \mathbb{R}^m$ a convex set and $\varphi : M \to \mathbb{R}$ a function. Let $E = \{x \in \mathbb{R}^n : Ax + b \in M\}$, define $h : E \to \mathbb{R}$ by $h(x) = \varphi(Ax + b)$, and let $p \in E$. The set $E$ is convex.
   - (i) If $w \in \partial\varphi(Ap + b)$, then $A^Tw \in \partial h(p)$. Here $A^T$ is the transpose.
   - (ii) If $\varphi$ is convex and there is $x_0 \in \mathbb{R}^n$ with $Ax_0 + b \in \operatorname{Int} M$, then
     $$
     \begin{aligned}
     &\partial h(p) \\
     &\quad = \{A^Tw : \\
     &\qquad w \in \partial\varphi(Ap + b)\}.
     \end{aligned}
     $$
4. (Without the conditions)
   - (i) If $K = \{x \in \mathbb{R} : x \le 0\}$, $D = \{x \in \mathbb{R} : x \ge 0\}$, $f(x) = -\sqrt{-x}$ and $g(x) = -\sqrt{x}$, then $f$ and $g$ are convex and $\partial f(0) = \partial g(0) = \emptyset$, but $\partial(f + g)(0) = \mathbb{R}$.
   - (ii) If $n = m = 1$, $M = \{y \in \mathbb{R} : y \ge 0\}$, $\varphi(y) = -\sqrt{y}$, and the only entry of $A$ and $b$ are $0$, then $E = \mathbb{R}$ and $\partial h(0) = \{0\}$, but $\partial\varphi(0) = \emptyset$.
:::

## 직관

두 그래프를 각각 $p$에서 받치는 판이 있으면, 두 판의 높이를 더한 판은 더한 그래프를 받칩니다. (2)의 (i)은 이것뿐입니다. 어려운 것은 거꾸로입니다. 더한 그래프를 받치는 판이 주어졌을 때 그것을 두 몫으로 쪼개서, 한 몫은 $f$를 받치고 다른 몫은 $g$를 받치게 할 수 있을까요?

쪼개는 일은 두 볼록한 덩어리 사이에 벽을 세우는 일로 바뀝니다. 한 덩어리는 $f$에서 주어진 판을 뺀 것의 위쪽이고, 다른 덩어리는 $g$를 뒤집은 것의 아래쪽입니다. 둘은 겹치지 않으므로 사이에 벽을 세울 수 있고, 벽의 기울기가 $g$의 몫입니다. 벽이 똑바로 서면 기울기를 읽을 수 없는데, 한쪽 정의역의 내부의 점이 다른 쪽 정의역에 들어 있으면 벽이 똑바로 설 수 없습니다. 똑바로 선 벽은 두 정의역을 양쪽으로 갈라놓아야 하기 때문입니다.

두 정의역이 가장자리에서만 닿으면 합의 정의역이 아주 작아져서, 합을 받치는 판은 많아지는데 각각을 받치는 판은 그만큼 늘지 않을 수 있습니다. (4)의 (i)이 그런 경우입니다.

## 증명

:::idea
(2)의 (ii)와 (3)의 (ii)는 같은 방법이다. $\mathbb{R}^{n+1}$이나 $\mathbb{R}^{m+1}$에서 서로소인 두 볼록집합을 만들어 [[separation-of-disjoint-convex-sets|서로소인 볼록집합의 분리]]를 쓴다. 가르는 벡터의 마지막 성분이 양수임을 내부의 점으로 보이고, 그 성분을 $1$로 맞춘 뒤 나머지 성분에서 부분기울기를 읽는다.
:::

:::hint
$z \in \partial(f + g)(p)$이면 $x \in K \cap D$에서 $f(x) - f(p) - \langle z, x - p \rangle \ge g(p) - g(x)$이다. 왼쪽의 위쪽과 오른쪽의 아래쪽을 두 집합으로 삼는다.
:::

:::hint
가르는 벡터를 $a \frown \alpha e_1$이라 하자. $\alpha = 0$이면 $-a$는 $K$의 내부의 점 $x_0$에서의 법선 뿔에 든다.
:::

:::hint
(3)의 (ii)에서는 둘째 집합을 $\mathbb{R}^n$의 모든 $x$에 대하여 만든다. $x$에 아무 제한이 없으므로 $x$에 대한 일차식이 영이어야 한다.
:::

:::proof
$x \frown se_1$은 $x$ 뒤에 성분 $s$를 [[rn-identifications-and-concatenation|이어 붙인 벡터]]이고, "이어 붙이기 (4)"는 그 항목의 (4)이다.

**(1).** $c > 0$이면 $f(x) \ge f(p) + \langle z, x - p \rangle$는 $cf(x) \ge cf(p) + \langle cz, x - p \rangle$와 같은 말이고, 모든 $w \in \mathbb{R}^n$은 $c(c^{-1}w)$이다. $c = 0$이면 부분기울기의 (7)의 (i)이다.

**(2)의 (i).** $x \in K \cap D$에서 두 정의의 부등식을 더한다.

**(2)의 (ii).** 한쪽 포함은 (i)이다. $f$와 $g$의 자리를 바꾸어도 되므로 $x_0 \in \operatorname{Int} K \cap D$가 있다고 하자. $z \in \partial(f + g)(p)$라 하고
$$
\begin{aligned}
S_1 &= \{x \frown se_1 : x \in K, \\
&\quad s > f(x) - f(p) - \langle z, x - p \rangle\}, \\
S_2 &= \{x \frown se_1 : x \in D, \\
&\quad s \le g(p) - g(x)\}
\end{aligned}
$$
로 두자. $p \frown 1e_1 \in S_1$이고 $p \frown 0e_1 \in S_2$이다. $x$에서의 값이 $f(x) - f(p) - \langle z, x - p \rangle$인 함수와 $g(x) - g(p)$인 함수가 볼록이므로, 이어 붙이기 (4)의 (ii)에 의해 $S_1$과 $S_2$는 볼록집합이다. $x \frown se_1$이 둘 다의 원소라면 $x \in K \cap D$이고
$$
\begin{aligned}
&f(x) - f(p) - \langle z, x - p \rangle \\
&\quad < s \le g(p) - g(x)
\end{aligned}
$$
이다. 이것은 $z \in \partial(f + g)(p)$에 어긋난다. 따라서 $S_1 \cap S_2 = \emptyset$이다.

서로소인 볼록집합의 분리의 (1)과 이어 붙이기 (4)의 (i), (iii)에 의해, 영벡터가 아닌 $a \frown \alpha e_1$이 있어 모든 $y \frown s'e_1 \in S_2$와 $x \frown se_1 \in S_1$에서
$$
\langle a, y \rangle + \alpha s' \le \langle a, x \rangle + \alpha s
$$
이다. $p \frown 0e_1$과 $p \frown 1e_1$을 넣으면 $\alpha \ge 0$이다. $\alpha = 0$이라 하면, $x_0 \in D$이므로 모든 $x \in K$에서 $\langle a, x_0 \rangle \le \langle a, x \rangle$, 곧 $-a \in N_K(x_0)$이다. $x_0 \in \operatorname{Int} K$이므로 일계 최적성 조건과 법선 뿔의 (3)에 의해 $a = 0_{\mathbb{R}^n}$이고, 가르는 벡터가 영벡터가 되어 모순이다. 그러므로 $\alpha > 0$이고, $a \frown \alpha e_1$을 $\alpha$로 나누어 $\alpha = 1$로 둘 수 있다.

$x \in K$, $y \in D$라 하자. $s' = g(p) - g(y)$를 넣고, 모든 양수 $\varepsilon$에 대하여 $s = f(x) - f(p) - \langle z, x - p \rangle + \varepsilon$을 넣으면
$$
\begin{aligned}
&\langle a, y \rangle + g(p) - g(y) \\
&\quad \le \langle a, x \rangle + f(x) - f(p) \\
&\qquad - \langle z, x - p \rangle
\end{aligned}
$$
이다. $y = p$이면 $f(x) \ge f(p) + \langle z - a, x - p \rangle$이고, $x = p$이면 $g(y) \ge g(p) + \langle a, y - p \rangle$이다. 따라서 $z - a \in \partial f(p)$, $a \in \partial g(p)$이고 $z = (z - a) + a$이다.

**(2)의 (iii).** $k$에 대한 [[mathematical-induction|귀납법]]을 쓴다. $k = 1$이면 할 일이 없다. $k$에서 성립하면, 볼록함수 $f_1 + \cdots + f_k$와 $f_{k+1}$에 (ii)를 쓴다. 두 정의역이 모두 $K$이고 $\operatorname{Int} K \cap K = \operatorname{Int} K \ne \emptyset$이므로 조건이 성립한다.

**(3)의 (i).** $E$가 볼록집합이라는 것은 볼록함수의 (2)의 (iii)이다. $x \in E$이면 [[adjoint-map|수반사상]]의 (4)에 의해
$$
\begin{aligned}
h(x) &\ge h(p) + \langle w, A(x - p) \rangle \\
&= h(p) + \langle A^Tw, x - p \rangle
\end{aligned}
$$
이다.

**(3)의 (ii).** 한쪽 포함은 (i)이다. $z \in \partial h(p)$라 하고 $q = Ap + b$로 두자. $\mathbb{R}^{m+1}$에서
$$
\begin{aligned}
S_1 &= \{y \frown se_1 : y \in M, \\
&\quad s > \varphi(y) - \varphi(q)\}, \\
S_2 &= \{(Ax + b) \frown se_1 : x \in \mathbb{R}^n, \\
&\quad s \le \langle z, x - p \rangle\}
\end{aligned}
$$
로 두자. $q \frown 1e_1 \in S_1$이고 $q \frown 0e_1 \in S_2$이며 둘 다 볼록집합이다. $(Ax + b) \frown se_1$이 둘 다의 원소라면 $x \in E$이고 $h(x) - h(p) < s \le \langle z, x - p \rangle$가 되어 $z \in \partial h(p)$에 어긋난다. 따라서 $S_1 \cap S_2 = \emptyset$이다.

(2)의 (ii)처럼 영벡터가 아닌 $a \frown \alpha e_1$($a \in \mathbb{R}^m$)이 있어 $S_2$의 원소와의 내적이 $S_1$의 원소와의 내적 이하이고, $q \frown 0e_1$과 $q \frown 1e_1$에서 $\alpha \ge 0$이다. $\alpha = 0$이라 하면 모든 $y \in M$에서 $\langle a, Ax_0 + b \rangle \le \langle a, y \rangle$이므로 $-a \in N_M(Ax_0 + b) = \{0_{\mathbb{R}^m}\}$이 되어 모순이다. $\alpha = 1$로 두면, 모든 $x \in \mathbb{R}^n$과 $y \in M$에서
$$
\begin{aligned}
&\langle a, A(x - p) \rangle + \langle z, x - p \rangle \\
&\quad \le \langle a, y - q \rangle + \varphi(y) - \varphi(q)
\end{aligned}
$$
이다. $y = q$이면 모든 $x \in \mathbb{R}^n$에서 $\langle A^Ta + z, x - p \rangle \le 0$이고, $x = p + A^Ta + z$를 넣으면 $z = -A^Ta$이다. $x = p$이면 모든 $y \in M$에서 $\varphi(y) \ge \varphi(q) + \langle -a, y - q \rangle$이므로 $w = -a$는 $\partial\varphi(q)$의 원소이고 $A^Tw = z$이다.

**(4).** $-\sqrt{x}$는 볼록이고 $\partial g(0) = \emptyset$이다(부분기울기의 (7)의 (ii)). $f(x) = g(-x)$이고 $-x_0 \in \operatorname{Int} D$인 $x_0$이 있으므로 (3)의 (ii)에 의해 $\partial f(0) = \{-w : w \in \partial g(0)\} = \emptyset$이다. $f$가 볼록인 것은 볼록함수의 (2)의 (iii)이다. $K \cap D = \{0\}$이므로 $f + g$의 $0$에서의 부분기울기는 모든 실수이다. (ii)에서 $h$는 $\mathbb{R}$에서 값이 $0$인 함수이므로 $\partial h(0) = N_{\mathbb{R}}(0) = \{0\}$이다.
:::

## 예시와 반례

:::example[절댓값과 일차함수의 합]
$\mathbb{R}$에서 $f(x) = |x| + |x - 1|$이라 합시다. $\partial|x|(0) = [-1, 1]$이고 $|x - 1|$의 $0$에서의 부분기울기는 $-1$뿐이므로, (2)의 (ii)에 의해 $\partial f(0) = [-2, 0]$입니다. $0$이 들어 있으므로 $0$은 $f$의 최소점입니다. $1$에서도 $\partial f(1) = [0, 2]$이고, $0 < x < 1$이면 $\partial f(x) = \{1 - 1\} = \{0\}$입니다. 최소점 전체는 $[0, 1]$입니다.
:::

:::example[두 좌표의 합의 절댓값]
$\mathbb{R}^2$에서 $h(x) = |x_1 + x_2|$는 $\varphi(y) = |y|$와 $1 \times 2$ 행렬 $A = \begin{pmatrix} 1 & 1 \end{pmatrix}$의 합성입니다. (3)의 (ii)에 의해 $\partial h(0_{\mathbb{R}^2}) = \{(w, w) : -1 \le w \le 1\}$입니다. $\mathbb{R}^2$ 안의 선분이고, 그 내부는 공집합입니다.
:::

:::counterexample[한 점에서만 닿는 두 원판]
$\mathbb{R}^2$에서 $K$를 중심이 $(0, 1)$, $D$를 중심이 $(0, -1)$이고 반지름이 $1$인 닫힌 공이라 하고, $f$와 $g$를 각각 $K$와 $D$에서 값이 $0$인 함수라 합시다. $K \cap D = \{0_{\mathbb{R}^2}\}$이므로 $\partial(f + g)(0_{\mathbb{R}^2}) = \mathbb{R}^2$입니다.

$K$의 점은 $\lVert v \rVert \le 1$인 $v$에 대한 $(0, 1) + v$이므로, $z \in N_K(0_{\mathbb{R}^2})$인 것은 모든 그런 $v$에서 $z_2 + \langle z, v \rangle \le 0$, 곧 $z_2 + \lVert z \rVert \le 0$인 것입니다. 이것은 $z_1 = 0$이고 $z_2 \le 0$이라는 뜻입니다. 같은 방법으로 $N_D(0_{\mathbb{R}^2})$은 $z_1 = 0$, $z_2 \ge 0$인 $z$ 전체입니다. 두 집합의 원소를 더해서는 첫째 성분이 $0$인 벡터만 얻습니다. 양쪽에 부분기울기가 모두 있어도, 두 조건이 다 깨지면 (2)의 (ii)의 등식은 거짓일 수 있습니다.
:::

## 확인 질문

:::check[일차함수를 더하기]
$f : K \to \mathbb{R}$가 함수이고 $c \in \mathbb{R}^n$일 때, $x$에서의 값이 $f(x) + \langle c, x \rangle$인 함수의 $p$에서의 부분기울기는 무엇입니까? $f$가 볼록이어야 합니까?

---

$\{z + c : z \in \partial f(p)\}$입니다. 정의의 부등식의 양쪽에 $\langle c, x \rangle$를 더하거나 빼면 되므로 $f$가 볼록일 필요도, 정의역에 대한 조건도 없습니다.
:::

:::check[정의역이 전체인 함수]
$f$와 $g$가 $\mathbb{R}^n$에서 정의된 볼록함수이면 (2)의 (ii)의 조건은 언제 성립합니까?

---

언제나 성립합니다. $\operatorname{Int} \mathbb{R}^n = \mathbb{R}^n$이므로 $\operatorname{Int} K \cap D = \mathbb{R}^n$입니다. 한쪽만 $\mathbb{R}^n$에서 정의되어 있고 다른 쪽의 정의역이 공집합이 아니기만 해도 성립합니다.
:::
