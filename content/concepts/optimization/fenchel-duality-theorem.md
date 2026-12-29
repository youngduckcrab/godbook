---
title: 펜셸 쌍대 정리
title_en: The Fenchel Duality Theorem
aliases: [펜셸 쌍대성, 펜셸–로카펠러 쌍대 정리, 펜셸 쌍대 문제, 라쏘의 쌍대 문제, Fenchel duality, Fenchel-Rockafellar theorem, dual of the lasso]
kind: theorem
field: optimization
msc: ["90C25", "90C46", "49N15"]
level: undergrad
summary: 볼록함수 두 개를 행렬로 이어 더한 값을 최소화하는 문제에 켤레함수로 쓴 최대화 문제를 짝짓는다. 쌍대 문제의 값은 언제나 원래 값 이하이고, 정의역의 내부에 관한 조건이 있으면 쌍대 문제에 최댓값이 있고 그 값은 원래 값의 하한과 같다.
requires: [standard-inner-product, norm-in-inner-product-space, euclidean-metric-on-rn, convex-set, convex-function, matrix, transpose, interior-and-closure, upper-bound-and-supremum, minimizers-of-closed-convex-functions, convex-conjugate, subgradient, subgradients-and-the-conjugate, conjugate-examples, supporting-hyperplane-theorem, rn-identifications-and-concatenation, projection-onto-a-closed-convex-set, subgradient-examples, epigraph-and-closed-convex-function, continuity-of-maps-into-rn, first-order-optimality-and-normal-cone]
proof: full
sources:
  - ref: habring-convex-optimization
    loc: "7.1 Fenchel duality, Theorem 7.9 와 증명 pp.65–66"
    checked: original
    note: "Theorem 7.9 는 두 함수가 닫힌 볼록함수이고 원래 문제에 최소점이 있다고 가정한 뒤 두 문제의 값이 같고 쌍대 문제에 해가 있다는 것과 (3)의 조건을 보인다. 내부에 관한 가정은 (2)의 가정과 같다. 출처의 증명은 최소점에서 부분기울기의 합과 합성의 법칙을 써서 쌍대 문제의 해를 얻는다. 이 항목은 최소점의 존재 대신 값이 아래로 유계라는 것만 가정하고 닫힌 볼록함수라는 가정도 두지 않으므로, 볼록집합과 점의 분리로 직접 증명한다."
  - ref: khademi-azarshab-duality-zoo
    loc: "5.1 Fenchel-Rockafellar duality, Definition 5.1 p.12; 5.2 Strong duality and primal recovery, Property 5.4 와 그 다음 문단, Property 5.5 p.13; Appendix C, Example C.1 pp.51–52, Example C.7 p.54"
    checked: original
    note: "Definition 5.1 이 쌍대 문제이고, Property 5.5 가 (1)의 등호 조건이다. Property 5.4 는 상대적 내부로 적은 더 약한 조건에서 값이 같고 최댓값이 있다는 것을 증명 없이 인용한다. 다음 문단은 g 가 어떤 Ax₀ 에서 연속이어도 충분하다고 적고, 이것이 (2)의 가정에 해당한다. Example C.1 의 첫 문제는 (4)의 (i)에서 γ 가 1 인 경우이고 쌍대 변수의 부호가 반대이다. 둘째 문제는 노름의 공으로 제약한 근사 문제이며, (4)의 (ii)는 제약이 없는 꼴이다. (5)의 (i)은 Example C.7 의 문제를 옮긴 것이다. 출처는 등식 제약 x = 0 의 라그랑주 쌍대로 적고, 이 항목은 0 에서만 정의된 함수를 더하는 꼴로 바꾸었다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
$n$, $m$은 자연수이고 $\mathbb{R}^n$, $\mathbb{R}^m$에는 [[standard-inner-product|표준내적]] $\langle \cdot, \cdot \rangle$과 [[norm-in-inner-product-space|노름]] $\lVert \cdot \rVert$, [[euclidean-metric-on-rn|유클리드 거리]]를 준다. $K \subseteq \mathbb{R}^n$과 $D \subseteq \mathbb{R}^m$은 공집합이 아닌 [[convex-set|볼록집합]]이고 $f : K \to \mathbb{R}$, $g : D \to \mathbb{R}$는 함수이며 $A$는 $m \times n$ [[matrix|행렬]], $A^T$는 [[transpose|전치행렬]]이다. 볼록은 [[convex-function|볼록함수]], 내부 $\operatorname{Int} D$는 [[interior-and-closure|내부와 폐포]], 아래로 유계와 하한은 [[upper-bound-and-supremum|상한과 하한]], 최소점은 [[minimizers-of-closed-convex-functions|닫힌 볼록함수의 최소점]], $\partial f(x)$는 [[subgradient|부분기울기]]의 것이다. $K^{\star}$, $f^{\star}$와 $D^{\star}$, $g^{\star}$는 [[convex-conjugate|켤레함수]]의 것이다.

**원래 문제.** $P = \{x \in K : Ax \in D\}$이고 $E = \{f(x) + g(Ax) : x \in P\}$라 하자. $x \in P$에서 $f(x) + g(Ax)$를 최소화하는 문제를 생각한다.

**펜셸 쌍대 문제.** $W = \{w \in D^{\star} : -A^Tw \in K^{\star}\}$라 하고 $w \in W$에서
$$
\psi(w) = -f^{\star}(-A^Tw) - g^{\star}(w)
$$
로 정하자. $W$에서 $\psi(w)$를 최대화하는 문제를 원래 문제의 **펜셸 쌍대 문제**(Fenchel dual problem)라 한다. $W$는 공집합일 수 있다. $P$, $E$, $W$, $\psi$는 이 항목에서만 쓰는 기호이다.

다음이 성립한다.

1. (약한 쌍대성) $f$와 $g$가 볼록이라고 가정하지 않는다. $x \in P$이고 $w \in W$이면
   $$
   \psi(w) \le f(x) + g(Ax)
   $$
   이다. 따라서 $P$와 $W$가 모두 공집합이 아니면 $E$는 아래로 유계이고 $\psi(w) \le \inf E$이다. $x \in P$이고 $w \in \mathbb{R}^m$일 때, $w \in W$이고 위의 부등식이 등호로 성립하는 것은 정확히 $-A^Tw \in \partial f(x)$이고 $w \in \partial g(Ax)$일 때이다.
2. (펜셸 쌍대 정리) $f$와 $g$가 볼록이고 $Ax_0 \in \operatorname{Int} D$인 $x_0 \in K$가 있다고 하자. $E$가 아래로 유계이면 $\psi(w) = \inf E$인 $w \in W$가 있다. 따라서 $\inf E$는 $\psi$의 최댓값이다. $E$가 아래로 유계인 것은 정확히 $W \ne \emptyset$일 때이다. 원래 문제의 최소점이 있다고 가정하지 않는다.
3. (최소점의 조건) $p \in P$라 하자. $-A^Tw \in \partial f(p)$이고 $w \in \partial g(Ap)$인 $w \in \mathbb{R}^m$이 있으면, $p$는 원래 문제의 최소점이다. (2)의 가정이 성립하면 거꾸로 $p$가 원래 문제의 최소점일 때 이런 $w$가 있고, 이런 $w$ 전체의 집합은 $\psi(w) = \inf E$인 $w \in W$ 전체의 집합이다.
4. (예) $A$의 $j$번째 열을 $\mathbf{a}_j$로 쓰고 $b \in \mathbb{R}^m$이라 하자.
   - (i) (라쏘) $\gamma > 0$이고 $x \in \mathbb{R}^n$에서 $\Phi(x) = \tfrac{1}{2}\lVert Ax - b \rVert^2 + \gamma\lVert x \rVert_1$이라 하자. $\lVert x \rVert_1 = |x_1| + \cdots + |x_n|$이다. $C = \{u \in \mathbb{R}^m : \text{모든 } j \text{에서 } |\langle \mathbf{a}_j, u \rangle| \le \gamma\}$는 공집합이 아닌 닫힌 볼록집합이고, $\Phi$는 최소점을 가지며
     $$
     \begin{aligned}
     &\min\{\Phi(x) : x \in \mathbb{R}^n\} \\
     &\quad = \max\{\langle b, u \rangle - \tfrac{1}{2}\lVert u \rVert^2 : \\
     &\qquad\quad u \in C\}
     \end{aligned}
     $$
     이다. 오른쪽의 최댓값을 주는 $u$는 $C$에서 $b$에 [[projection-onto-a-closed-convex-set|가장 가까운 점]] $\operatorname{near}_C(b)$ 하나뿐이다. $p$가 $\Phi$의 최소점이면 $b - Ap = \operatorname{near}_C(b)$이다.
   - (ii) (열의 일차결합까지의 거리)
     $$
     \begin{aligned}
     &\inf\{\lVert b - Ax \rVert : x \in \mathbb{R}^n\} \\
     &\quad = \max\{\langle b, u \rangle : u \in \mathbb{R}^m, \\
     &\qquad A^Tu = 0_{\mathbb{R}^n}, \\
     &\qquad \lVert u \rVert \le 1\}
     \end{aligned}
     $$
     이다.
5. (조건이 없을 때) 다음은 $n = m = 1$이고 $A$의 하나뿐인 성분이 $1$인 예이다. $f$와 $g$는 볼록이고 $Ax_0 \in \operatorname{Int} D$인 $x_0 \in K$는 없다.
   - (i) (쌍대 문제에 최댓값이 없다) $K = \{x \in \mathbb{R} : x \ge 0\}$, $f(x) = -\sqrt{x}$이고 $D = \{0\}$, $g(0) = 0$이면 $\inf E = 0$이다. $W = \{w : w > 0\}$이고 $\psi(w) = -\tfrac{1}{4w}$이므로, $\psi$의 값의 상한은 $0$이지만 최댓값은 없다.
   - (ii) (두 값이 다르다) $K = \{x \in \mathbb{R} : x \le 0\}$에서 $f(x) = 0$이고, $D = [0, 1]$에서 $g(0) = 1$이고 $0 < y \le 1$이면 $g(y) = 0$이라 하자. $\inf E = 1$이다. $W = \{w : w \le 0\}$이고 모든 $w \in W$에서 $\psi(w) = 0$이다.
:::

:::english
Let $n$, $m$ be natural numbers and give $\mathbb{R}^n$ and $\mathbb{R}^m$ the standard inner product $\langle \cdot, \cdot \rangle$, the norm $\lVert \cdot \rVert$ and the Euclidean metric. Let $K \subseteq \mathbb{R}^n$ and $D \subseteq \mathbb{R}^m$ be nonempty convex sets, $f : K \to \mathbb{R}$ and $g : D \to \mathbb{R}$ functions, $A$ an $m \times n$ matrix and $A^T$ its transpose. Convex functions, the interior $\operatorname{Int} D$, boundedness below and infima, minimizers, $\partial f(x)$, and $K^{\star}$, $f^{\star}$, $D^{\star}$, $g^{\star}$ are those defined earlier.

**Primal problem.** Let $P = \{x \in K : Ax \in D\}$ and $E = \{f(x) + g(Ax) : x \in P\}$. Consider the problem of minimizing $f(x) + g(Ax)$ over $x \in P$.

**Fenchel dual problem.** Let $W = \{w \in D^{\star} : -A^Tw \in K^{\star}\}$ and for $w \in W$ put
$$
\psi(w) = -f^{\star}(-A^Tw) - g^{\star}(w) .
$$
The problem of maximizing $\psi(w)$ over $W$ is called the **Fenchel dual problem** of the primal problem. The set $W$ may be empty. The symbols $P$, $E$, $W$, $\psi$ are used only in this entry.

The following hold.

1. (Weak duality) Here $f$ and $g$ are not assumed to be convex. If $x \in P$ and $w \in W$, then
   $$
   \psi(w) \le f(x) + g(Ax) .
   $$
   Hence, if $P$ and $W$ are both nonempty, $E$ is bounded below and $\psi(w) \le \inf E$. For $x \in P$ and $w \in \mathbb{R}^m$, one has $w \in W$ with equality above if and only if $-A^Tw \in \partial f(x)$ and $w \in \partial g(Ax)$.
2. (Fenchel duality theorem) Let $f$ and $g$ be convex and suppose there is $x_0 \in K$ with $Ax_0 \in \operatorname{Int} D$. If $E$ is bounded below, there is $w \in W$ with $\psi(w) = \inf E$. Hence $\inf E$ is the maximum of $\psi$. The set $E$ is bounded below if and only if $W \ne \emptyset$. The primal problem is not assumed to have a minimizer.
3. (Conditions for a minimizer) Let $p \in P$. If there is $w \in \mathbb{R}^m$ with $-A^Tw \in \partial f(p)$ and $w \in \partial g(Ap)$, then $p$ is a minimizer of the primal problem. Conversely, under the assumptions of (2), if $p$ is a minimizer of the primal problem, such $w$ exist, and the set of all such $w$ is the set of all $w \in W$ with $\psi(w) = \inf E$.
4. (Examples) Write $\mathbf{a}_j$ for the $j$th column of $A$ and let $b \in \mathbb{R}^m$.
   - (i) (Lasso) Let $\gamma > 0$ and $\Phi(x) = \tfrac{1}{2}\lVert Ax - b \rVert^2 + \gamma\lVert x \rVert_1$ for $x \in \mathbb{R}^n$, where $\lVert x \rVert_1 = |x_1| + \cdots + |x_n|$. The set $C = \{u \in \mathbb{R}^m : |\langle \mathbf{a}_j, u \rangle| \le \gamma \text{ for all } j\}$ is a nonempty closed convex set, $\Phi$ has a minimizer, and
     $$
     \begin{aligned}
     &\min\{\Phi(x) : x \in \mathbb{R}^n\} \\
     &\quad = \max\{\langle b, u \rangle - \tfrac{1}{2}\lVert u \rVert^2 : \\
     &\qquad\quad u \in C\} .
     \end{aligned}
     $$
     The only $u$ giving the maximum on the right is the point $\operatorname{near}_C(b)$ of $C$ nearest to $b$. If $p$ is a minimizer of $\Phi$, then $b - Ap = \operatorname{near}_C(b)$.
   - (ii) (Distance to the linear combinations of the columns)
     $$
     \begin{aligned}
     &\inf\{\lVert b - Ax \rVert : x \in \mathbb{R}^n\} \\
     &\quad = \max\{\langle b, u \rangle : u \in \mathbb{R}^m, \\
     &\qquad A^Tu = 0_{\mathbb{R}^n}, \\
     &\qquad \lVert u \rVert \le 1\} .
     \end{aligned}
     $$
5. (Without the condition) In the following examples $n = m = 1$ and the only entry of $A$ is $1$. The functions $f$ and $g$ are convex and there is no $x_0 \in K$ with $Ax_0 \in \operatorname{Int} D$.
   - (i) (The dual problem has no maximum) Let $K = \{x \in \mathbb{R} : x \ge 0\}$, $f(x) = -\sqrt{x}$, $D = \{0\}$ and $g(0) = 0$. Then $\inf E = 0$. Here $W = \{w : w > 0\}$ and $\psi(w) = -\tfrac{1}{4w}$, so the supremum of the values of $\psi$ is $0$ but there is no maximum.
   - (ii) (The two values differ) Let $f(x) = 0$ on $K = \{x \in \mathbb{R} : x \le 0\}$, and on $D = [0, 1]$ let $g(0) = 1$ and $g(y) = 0$ for $0 < y \le 1$. Then $\inf E = 1$. Here $W = \{w : w \le 0\}$ and $\psi(w) = 0$ for all $w \in W$.
:::

## 직관

$x$를 고르면 비용 $f(x)$가 들고, 그 결과 $Ax$에 다시 비용 $g(Ax)$가 붙는다고 합시다. 두 비용은 $y = Ax$라는 약속으로 묶여 있습니다. 이 약속을 풀어 $x$와 $y$를 따로 고르게 하되, 어긋난 만큼 $\langle w, Ax - y \rangle$를 물리는 가격 $w$를 붙입니다. 그러면 $x$에 관한 문제와 $y$에 관한 문제가 갈라지고, 각각의 답이 켤레함수로 나옵니다. 두 답을 더한 것이 $\psi(w)$입니다.

약속을 지키는 $x$와 $y = Ax$에서는 가격이 붙지 않으므로, 약속을 푼 문제의 값은 원래 값보다 클 수 없습니다. 이것이 (1)입니다. (2)는 가격을 잘 고르면 약속을 풀어도 이득을 볼 수 없다는 말입니다. 그런 가격이 있으려면 약속을 어느 쪽으로든 조금 어길 여유가 있어야 하고, $Ax_0$이 $D$의 내부에 있다는 조건이 그 여유입니다. (5)의 두 예에서는 $K$와 $D$가 가장자리의 한 점에서만 만나서 여유가 없습니다.

(4)의 라쏘에서는 쌍대 문제가 볼록집합 $C$에서 $b$에 가장 가까운 점을 찾는 문제입니다. 원래 문제의 최소점은 여럿일 수 있지만 남는 오차 $b - Ap$는 하나로 정해집니다. 그 오차와 어떤 열의 내적의 크기가 $\gamma$보다 작으면 그 열의 계수는 $0$입니다. 이것은 [[subgradient-examples|부분기울기의 예]]의 (6)이 말한 것과 같습니다.

## 증명

:::idea
약한 쌍대성은 펜셸 부등식 두 개를 더한 것이다. 강한 쪽은 어긋난 정도 $y - Ax$와 비용을 함께 적은 집합이 볼록이고 "어긋나지 않고 비용이 $\inf E$"인 점을 품지 않는다는 데서 시작한다. 그 점과 집합 사이의 초평면이 똑바로 서 있지 않으면 가격 $w$를 주고, $Ax_0 \in \operatorname{Int} D$가 똑바로 선 경우를 막는다.
:::

:::hint
$x \in K$, $y \in D$이고 $s > f(x) + g(y)$인 $(y - Ax) \frown se_1$ 전체의 집합을 생각한다. $0_{\mathbb{R}^m} \frown (\inf E)e_1$이 여기에 드는가?
:::

:::hint
초평면을 정하는 벡터를 $w \frown (-\alpha)e_1$로 쓴다. $x = x_0$, $y = Ax_0$을 넣으면 $\alpha$의 부호를 알 수 있다. $\alpha = 0$이면 $Ax_0$에서 $w$ 쪽으로 조금 움직인 $y$를 넣는다.
:::

:::proof
**(1).** $x \in P$이고 $w \in W$라 하자. 펜셸 부등식(켤레함수의 (3))을 $f$와 $g$에 쓰고 $\langle -A^Tw, x \rangle = -\langle w, Ax \rangle$(표준내적의 (4))를 넣으면
$$
\begin{aligned}
-\langle w, Ax \rangle &\le f(x) + f^{\star}(-A^Tw), \\
\langle w, Ax \rangle &\le g(Ax) + g^{\star}(w)
\end{aligned}
$$
이다. 두 식을 더하면 (1)의 부등식이고, 더한 것이 등호인 것은 정확히 두 식이 모두 등호일 때이다. [[subgradients-and-the-conjugate|부분기울기와 켤레함수]]의 (1)에 의해, $-A^Tw \in K^{\star}$이고 첫 식이 등호인 것은 정확히 $-A^Tw \in \partial f(x)$일 때이고, $w \in D^{\star}$이고 둘째 식이 등호인 것은 정확히 $w \in \partial g(Ax)$일 때이다.

**(2).** $x_0 \in P$이므로 $E \ne \emptyset$이다. $E$가 아래로 유계라 하고 $v = \inf E$로 두자.
$$
\begin{aligned}
&S = \{(y - Ax) \frown se_1 : x \in K, \\
&\quad y \in D,\ s \in \mathbb{R}, \\
&\quad f(x) + g(y) < s\}
\end{aligned}
$$
는 $\mathbb{R}^{m+1}$의 볼록집합이다. 실제로 $x, y, s$와 $x', y', s'$이 정하는 두 점을 $1 - t$와 $t$로 볼록 결합하면 $(1 - t)x + tx' \in K$, $(1 - t)y + ty' \in D$, $(1 - t)s + ts'$이 정하는 점이고, $f$와 $g$가 볼록이므로 부등식도 지켜진다([[rn-identifications-and-concatenation|이어 붙인 벡터]]의 (4)의 (ii)). $q = 0_{\mathbb{R}^m} \frown ve_1$은 $S$에 들지 않는다. 들면 $y = Ax$이고 $f(x) + g(Ax) < v$인 $x \in P$가 있게 되기 때문이다.

$q \notin \operatorname{Int} S$이므로 [[supporting-hyperplane-theorem|받침 초평면 정리]]의 (2)에 의해, $S$의 모든 원소와의 내적이 $q$와의 내적 이하인 영이 아닌 벡터가 있다. 이것을 $w \frown (-\alpha)e_1$($w \in \mathbb{R}^m$, $\alpha \in \mathbb{R}$)로 쓰면, 이어 붙인 벡터의 (4)의 (iii)에 의해 $x \in K$, $y \in D$, $f(x) + g(y) < s$인 모든 $x$, $y$, $s$에서
$$
\langle w, y - Ax \rangle - \alpha s \le -\alpha v
$$
이다. $x = x_0$, $y = Ax_0$을 넣으면 충분히 큰 모든 $s$에서 $\alpha v \le \alpha s$이므로 $\alpha \ge 0$이다. $\alpha = 0$이라 하자. $w \ne 0_{\mathbb{R}^m}$이고, 모든 $y \in D$에서 $\langle w, y - Ax_0 \rangle \le 0$이다. $Ax_0 \in \operatorname{Int} D$이므로 $Ax_0 + \varepsilon w \in D$인 양수 $\varepsilon$이 있고, $y = Ax_0 + \varepsilon w$를 넣으면 $\varepsilon\lVert w \rVert^2 \le 0$이 되어 모순이다. 따라서 $\alpha > 0$이다. 부등식을 $\alpha$로 나누고 $\alpha^{-1}w$를 다시 $w$로 쓰면 $\alpha = 1$로 보아도 된다.

$s$는 $f(x) + g(y)$보다 큰 모든 수이므로, 모든 $x \in K$와 $y \in D$에서 $\langle w, y - Ax \rangle - f(x) - g(y) \le -v$이다. 곧
$$
\begin{aligned}
&\bigl(\langle -A^Tw, x \rangle - f(x)\bigr) \\
&\quad + \bigl(\langle w, y \rangle - g(y)\bigr) \le -v
\end{aligned}
$$
이다. $y$를 하나 정하고 켤레함수의 (1)의 (i)을 $f$에 쓰면 $-A^Tw \in K^{\star}$이고, 모든 $y \in D$에서
$$
\begin{aligned}
&f^{\star}(-A^Tw) \\
&\quad + \bigl(\langle w, y \rangle - g(y)\bigr) \le -v
\end{aligned}
$$
이다. 같은 진술을 $g$에 쓰면 $w \in D^{\star}$이고 $f^{\star}(-A^Tw) + g^{\star}(w) \le -v$이다. 따라서 $w \in W$이고 $\psi(w) \ge v$이며, (1)에 의해 $\psi(w) \le v$이므로 $\psi(w) = v$이다. (1)에 의해 $v$는 $\psi$의 최댓값이다. $W \ne \emptyset$이면 (1)에 의해 $E$는 아래로 유계이다.

**(3).** 이런 $w$가 있으면 (1)에 의해 $w \in W$이고 $f(p) + g(Ap) = \psi(w)$이며, 이것은 $E$의 모든 원소 이하이다. 거꾸로 (2)의 가정이 성립하고 $p$가 최소점이라 하자. $E$는 아래로 유계이고 $f(p) + g(Ap) = \inf E$이다. (1)에 의해 조건을 만족하는 $w$ 전체의 집합은 $\psi(w) = \inf E$인 $w \in W$ 전체의 집합이고, (2)에 의해 공집합이 아니다.

**(4)의 (i).** $\langle \mathbf{a}_j, u \rangle$는 $u$의 연속함수이고 $u$에 대하여 선형이므로 $C$는 닫힌 볼록집합이다([[continuity-of-maps-into-rn|ℝⁿ 으로 가는 사상의 연속]]의 (3)). $0_{\mathbb{R}^m} \in C$이다. $\mathbb{R}^n$에서 $f(x) = \gamma\lVert x \rVert_1$, $\mathbb{R}^m$에서 $g(y) = \tfrac{1}{2}\lVert y - b \rVert^2$이라 하자. $f$와 $g$는 볼록이고 $D = \mathbb{R}^m$은 열린집합이며 $\Phi(x) = f(x) + g(Ax) \ge 0$이므로 (2)의 가정이 성립한다. $\Phi$는 연속이므로 $\operatorname{epi}\Phi$는 닫힌집합이고([[epigraph-and-closed-convex-function|닫힌 볼록함수]]의 (4)의 (i)), $\Phi(x) \le \Phi(0_{\mathbb{R}^n})$이면 $\gamma\lVert x \rVert \le \gamma\lVert x \rVert_1 \le \Phi(0_{\mathbb{R}^n})$이므로, 닫힌 볼록함수의 최소점의 (1)에 의해 $\Phi$는 최소점을 갖는다.

켤레함수를 구한다. [[conjugate-examples|켤레함수의 예]]의 (4)의 (ii)와 켤레함수의 (5)의 (ii)에 의해 $K^{\star} = \{z : \text{모든 } j \text{에서 } |z_j| \le \gamma\}$이고 거기서 $f^{\star} = 0$이다. 켤레함수의 예의 (1)과 켤레함수의 (5)의 (iii)에 의해 $D^{\star} = \mathbb{R}^m$이고 $g^{\star}(w) = \tfrac{1}{2}\lVert w \rVert^2 + \langle w, b \rangle$이다. $A^Tw$의 $j$번째 성분은 $\langle \mathbf{a}_j, w \rangle$이므로 $W = C$이고 $\psi(w) = -\langle b, w \rangle - \tfrac{1}{2}\lVert w \rVert^2$이다. $w \in C$인 것과 $-w \in C$인 것은 같으므로 $u = -w$로 바꾸면 (2)에서 등식을 얻는다. 또
$$
\begin{aligned}
&\langle b, u \rangle - \tfrac{1}{2}\lVert u \rVert^2 \\
&\quad = \tfrac{1}{2}\lVert b \rVert^2 - \tfrac{1}{2}\lVert b - u \rVert^2
\end{aligned}
$$
이므로 최댓값은 정확히 $u = \operatorname{near}_C(b)$에서 나온다. $p$가 $\Phi$의 최소점이면 (3)에 의해 $w \in \partial g(Ap)$이고 $\psi(w) = \inf E$인 $w$가 있다. $g$의 $Ap$에서의 그래디언트는 $Ap - b$이므로([[first-order-optimality-and-normal-cone|일계 최적성 조건]]의 (1)의 (iv)) 부분기울기의 (3)의 (iii)에 의해 $w = Ap - b$이고, $b - Ap = -w = \operatorname{near}_C(b)$이다.

**(4)의 (ii).** $\mathbb{R}^n$에서 $f(x) = 0$, $\mathbb{R}^m$에서 $g(y) = \lVert y - b \rVert$라 하자. (2)의 가정이 성립한다. 켤레함수의 (7)의 (ii)에 의해 $K^{\star} = \{0_{\mathbb{R}^n}\}$이고 $f^{\star}(0_{\mathbb{R}^n}) = 0$이다. 켤레함수의 예의 (4)의 (i)과 켤레함수의 (5)의 (iii)에 의해 $D^{\star} = \{w : \lVert w \rVert \le 1\}$이고 $g^{\star}(w) = \langle w, b \rangle$이다. 따라서 $W$는 $A^Tw = 0_{\mathbb{R}^n}$이고 $\lVert w \rVert \le 1$인 $w$ 전체이고 $\psi(w) = -\langle b, w \rangle$이다. $u = -w$로 바꾸면 (2)가 원하는 등식이다.

**(5).** (i)에서 $\operatorname{Int} D = \emptyset$이고 $P = \{0\}$, $E = \{0\}$이다. $\{zx - g(x) : x \in D\} = \{0\}$이므로 $D^{\star} = \mathbb{R}$이고 $g^{\star} = 0$이다. $z \ge 0$이면 $zx + \sqrt{x} \ge \sqrt{x}$가 위로 유계가 아니고, $z < 0$이면 $t = \sqrt{x}$에 대하여
$$
\begin{aligned}
zt^2 + t &= z\bigl(t + \tfrac{1}{2z}\bigr)^2 - \tfrac{1}{4z} \\
&\le -\tfrac{1}{4z}
\end{aligned}
$$
이며 $t = -\tfrac{1}{2z} > 0$에서 등호이다. 따라서 $f^{\star}(z) = -\tfrac{1}{4z}$($z < 0$)이고, $W = \{w : -w < 0\}$에서 $\psi(w) = -f^{\star}(-w) = -\tfrac{1}{4w}$이다.

(ii)에서 $\operatorname{Int} D = (0, 1)$은 $K$와 만나지 않고 $P = \{0\}$, $E = \{1\}$이다. $\{zx : x \le 0\}$은 $z \ge 0$일 때만 위로 유계이고 상한은 $0$이다. $g$의 켤레함수의 정의역은 $D$가 유계이고 $g \ge 0$이므로 $\mathbb{R}$이다. $w \le 0$이면 $w \cdot 0 - 1 < 0$, $wy - 0 \le 0$($0 < y \le 1$)이고 $y$가 $0$에 가까우면 $wy$도 $0$에 가까우므로 $g^{\star}(w) = 0$이다. 따라서 $W = \{w : -w \ge 0\}$이고 $\psi = 0$이다.
:::

## 예시와 반례

:::example[행렬이 영행렬일 때와 정의역이 한 점일 때]
$A$가 영행렬이고 $0_{\mathbb{R}^m} \in \operatorname{Int} D$이면 원래 문제는 $f$를 최소화하고 $g(0_{\mathbb{R}^m})$을 더하는 것입니다. $-A^Tw = 0_{\mathbb{R}^n}$이므로 $f$의 값이 아래로 유계일 때 쌍대 문제는 $-f^{\star}(0_{\mathbb{R}^n}) - g^{\star}(w)$의 최대화이고, 앞의 수가 $f$의 값의 하한, $-g^{\star}(w)$의 최댓값이 $g(0_{\mathbb{R}^m})$입니다. $K = \{p\}$이고 $Ap \in \operatorname{Int} D$이면 원래 값은 $f(p) + g(Ap)$ 하나이고 $\psi(w) = f(p) + \langle w, Ap \rangle - g^{\star}(w)$입니다. 이때 최댓값을 주는 $w$는 $g$의 $Ap$에서의 부분기울기입니다.
:::

:::example[한 변수의 라쏘]
$n = m = 1$이고 $A$의 성분이 $1$이며 $\gamma > 0$이면 $\Phi(x) = \tfrac{1}{2}(x - b)^2 + \gamma|x|$이고 $C = [-\gamma, \gamma]$입니다. $C$에서 $b$에 가장 가까운 점은 $|b| \le \gamma$이면 $b$, $b > \gamma$이면 $\gamma$, $b < -\gamma$이면 $-\gamma$입니다. $b - p$가 이 점이므로 최소점은 차례로 $0$, $b - \gamma$, $b + \gamma$입니다. $b = 3$, $\gamma = 1$이면 $p = 2$이고 $\Phi(2) = \tfrac{1}{2} + 2 = \tfrac{5}{2}$, 쌍대 쪽은 $3 \cdot 1 - \tfrac{1}{2} = \tfrac{5}{2}$로 같습니다.
:::

:::example[원래 문제에 최소점이 없어도 된다]
$\mathbb{R}$에서 $f(x) = \exp(x)$, $g(y) = 0$이고 $A$의 성분이 $1$이라 합시다. $E$의 하한은 $0$이고 최소점은 없습니다. $D^{\star} = \{0\}$이고 $-0 = 0$은 $f$의 켤레함수의 정의역에 들므로 $W = \{0\}$입니다. $\psi(0) = -f^{\star}(0) = 0$이어서 쌍대 문제에는 최댓값이 있습니다.
:::

## 확인 질문

:::check[직선까지의 거리]
$b = (1, 2)$이고 $A$가 성분이 모두 $1$인 $2 \times 1$ 행렬일 때 (4)의 (ii)의 두 쪽을 계산하십시오.

---

둘 다 $\tfrac{1}{\sqrt{2}}$입니다. 왼쪽은 $(1 - x)^2 + (2 - x)^2$이 $x = \tfrac{3}{2}$에서 $\tfrac{1}{2}$로 가장 작습니다. 오른쪽의 $u$는 $u_1 + u_2 = 0$이고 $\lVert u \rVert \le 1$인 것이고, $\langle b, u \rangle = u_2$는 $u = \bigl(-\tfrac{1}{\sqrt{2}}, \tfrac{1}{\sqrt{2}}\bigr)$에서 가장 큽니다.
:::

:::check[쌍대 문제로 최소점 확인하기]
$p \in P$와 $w \in W$가 $\psi(w) = f(p) + g(Ap)$를 만족하면 (2)의 조건을 확인하지 않아도 $p$가 최소점이라고 할 수 있습니까?

---

그렇습니다. (1)에 의해 모든 $x \in P$에서 $f(x) + g(Ax) \ge \psi(w) = f(p) + g(Ap)$입니다. (2)의 조건은 그런 $w$가 있다는 것을 미리 보장할 때만 필요합니다. 이미 $w$를 하나 찾았다면 그 $w$가 $p$가 최소점이라는 증거입니다.
:::
