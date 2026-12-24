---
title: 라플라스 고윳값과 연결 성분
title_en: Laplacian Eigenvalues and Connected Components
aliases: [라플라스 고윳값, 둘째로 작은 라플라스 고윳값, 대수적 연결도, 피들러 값, Laplacian eigenvalues, algebraic connectivity, Fiedler value]
kind: theorem
field: combinatorics
msc: ["05C50", "05C40"]
level: undergrad
summary: 0 이상인 대칭 무게의 라플라스 사상에서 가장 작은 고윳값은 0이고, 0이 되풀이되는 횟수는 무게의 그래프의 연결 성분의 개수이다. 둘째로 작은 고윳값을 두 점의 값의 차로 적은 식의 최솟값으로 나타내고, 라플라스 고윳값을 차수와 꼭짓점의 개수로 어림한다.
requires: [set-operations, function, finite-set, number-of-elements-is-unique, partition, mathematical-induction, real-number-arithmetic, order-properties-of-reals, maximum-of-finite-set, sum-over-a-finite-set, function-space-on-a-finite-set, basis, dimension, kernel-and-range, determinant-and-trace-of-linear-map, eigenvalue-and-eigenvector, inner-product-space, norm-in-inner-product-space, orthogonal-vectors, graph, degree-and-handshake-lemma, walk-and-path-in-a-graph, components-of-a-graph, bounds-for-chromatic-number, weighted-network, symmetric-weight-operators, ordered-eigenvalues, spectrum-closed-walks-and-diameter, perron-theorem-for-symmetric-weights]
proof: full
sources:
  - ref: nica-spectral-graph-theory
    loc: "8절 Eigenvalues of graphs 의 First properties, Theorem 8.1 과 그 증명, 뒤 문단, p.48, Theorem 8.5 와 그 증명, p.49; Example 8.7, p.50, Exercise 8.13 (iii), p.51; 10절 Largest eigenvalues, Proposition 10.2 와 그 증명, p.61, Exercise 10.15 (i), p.68; 11절 More eigenvalues, 식 (9)와 그 앞 문단, Exercise 11.2, p.75, Exercise 11.16, p.81"
    checked: original
    note: "Theorem 8.1 은 연결 그래프에서 0 이 단순한 고윳값이라는 것이고, 그 뒤의 문단이 일반 그래프에서 0 의 중복도가 연결 성분의 개수라고 적는다. 이것이 (1)의 그래프의 경우이다. Theorem 8.5 와 Proposition 10.2 가 (2)의 (i)의 그래프의 경우이고, 이 항목의 증명은 Proposition 10.2 의 이차식의 어림이다. 그 명제는 연결 그래프에서 등호가 성립하는 것이 정확히 차수가 모두 같은 이분 그래프일 때라는 것도 보인다. 식 (9)가 (4)의 (i)의 최솟값의 식이다. Example 8.7 의 완전그래프의 라플라스 고윳값이 예시 '완전그래프'의 것이고, Exercise 8.13 (iii)이 별 그래프의 라플라스 스펙트럼을 묻는다. Exercise 10.15 (i)은 가장 큰 라플라스 고윳값이 최대 차수에 1 을 더한 수 이상임을 보이고 등호인 그래프를 찾게 하며, 예시 '별 모양 그래프'의 m + 1 이 등호인 경우이다. Exercise 11.2 는 완전그래프가 아니면 둘째로 작은 라플라스 고윳값이 최대 차수 이하임을, Exercise 11.16 은 나무에서 그 고윳값이 1 이하이고 등호인 것이 별 그래프뿐임을 묻는다. 앞의 것은 (5)와 같은 종류의 어림이고, 뒤의 것의 등호는 예시 '별 모양 그래프'의 고윳값 1 이다. 인접 스펙트럼에서는 일반적으로 연결인지를 알 수 없다는 것도 Theorem 8.1 뒤의 문단에 있으며, 반례 '인접 사상의 고윳값으로는 알 수 없는 연결성'이 그런 두 그래프이다."
  - ref: mathlib4-spectral-graphs
    loc: "zero_mem_spectrum_lapMatrix, LapMatrix.lean:147; posSemidef_lapMatrix, LapMatrix.lean:189; lapMatrix_mulVec_eq_zero_iff_forall_reachable, LapMatrix.lean:217; lapMatrix_ker_basis, LapMatrix.lean:282; card_connectedComponent_eq_finrank_ker_mulVecLin_lapMatrix, LapMatrix.lean:288"
    checked: original
    note: "(1)의 그래프의 경우가 형식 증명으로 있다. 차례로 0 이 라플라스 행렬의 고윳값이라는 것, 라플라스 행렬의 이차식이 0 이상이라는 것, 핵의 원소는 이어져 있는 두 꼭짓점에서 값이 같은 벡터라는 것, 연결 성분의 지시함수가 핵의 기저라는 것, 핵의 차원이 연결 성분의 개수라는 것이다. 이 항목의 증명도 이 차례를 따른다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
대칭 무게 $a$와 $a_x$, $a(S, T)$, 라플라스 사상 $\mathrm{L}_a$, 함수 $e_S$, 무게 $a^G$는 [[symmetric-weight-operators|대칭 무게가 정하는 두 사상]], $\lambda^\uparrow_k$는 [[ordered-eigenvalues|크기순 고윳값]], $0$ 이상인 대칭 무게와 그 그래프 $G_a$, 연결되어 있다는 것은 [[perron-theorem-for-symmetric-weights|대칭 무게의 페론 정리]]의 것이다. 연결 성분과 그 전체의 집합 $\mathcal{C}_G$는 [[components-of-a-graph|연결 그래프와 그래프의 연결 성분]], 차수는 [[degree-and-handshake-lemma|차수와 악수 보조정리]], 최대 차수 $\Delta(G)$는 [[bounds-for-chromatic-number|채색수의 어림]]의 것이다.

$V$가 공집합이 아닌 유한집합이고 $n = |V|$, $a$가 $V$ 위의 $0$ 이상인 대칭 무게, $\mathrm{L} = \mathrm{L}_a$라 하자. $G = (V, E)$는 그래프이다. $a = a^G$이면 $G_a = G$이므로 (1), (3), (4)는 그래프에도 그대로 쓸 수 있다. 다음이 성립한다.

1. (고윳값 $0$과 연결 성분) $\lambda^\uparrow_1(\mathrm{L}) = 0$이다. $\operatorname{Ker} \mathrm{L}$은 $G_a$의 연결 성분마다 그 위에서 값이 일정한 함수 $f \in \mathbb{R}^V$ 전체의 집합이고, 연결 성분 $C$의 함수 $e_C$를 되풀이 없이 늘어놓은 열이 그 기저이다. 따라서 $\dim \operatorname{Ker} \mathrm{L} = |\mathcal{C}_{G_a}|$이고, $\lambda^\uparrow_k(\mathrm{L}) = 0$인 것은 정확히 $k \le |\mathcal{C}_{G_a}|$일 때이다. 특히 $n \ge 2$이면, $\lambda^\uparrow_2(\mathrm{L}) > 0$인 것은 정확히 $a$가 연결되어 있을 때이다.
2. (가장 큰 라플라스 고윳값)
   - (i) $\lambda^\uparrow_n(\mathrm{L}) \le 2 \max \{a_x : x \in V\}$이다. 특히 $\lambda^\uparrow_n(\mathrm{L}_{a^G}) \le 2\Delta(G)$이다.
   - (ii) $\lambda^\uparrow_n(\mathrm{L}_{a^G}) \le n$이다.
3. (고윳값의 합) $\sum_{k=1}^{n} \lambda^\uparrow_k(\mathrm{L}) = \sum_{x \in V} \bigl(a_x - a(x, x)\bigr)$이다. $a = a^G$이면 이 수는 $2|E|$이다.
4. (둘째로 작은 고윳값) $n \ge 2$이고 $\lambda = \lambda^\uparrow_2(\mathrm{L})$라 하자.
   - (i) $\langle f, e_V \rangle = 0$인 모든 $f \in \mathbb{R}^V$에서 $\lambda \lVert f \rVert^2 \le \langle \mathrm{L}f, f \rangle$이고, 등호인 것은 정확히 $\mathrm{L}f = \lambda f$일 때이다. $\lambda$는 $\langle f, e_V \rangle = 0$이고 $\lVert f \rVert = 1$인 $f$에서 $\langle \mathrm{L}f, f \rangle$의 최솟값이다.
   - (ii) 모든 $f \in \mathbb{R}^V$에서
     $$
     \begin{aligned}
     &\lambda \sum_{x \in V} \sum_{y \in V} \bigl(f(x) - f(y)\bigr)^2 \\
     &\le n \sum_{x \in V} \sum_{y \in V} a(x, y) \\
     &\qquad \cdot \bigl(f(x) - f(y)\bigr)^2
     \end{aligned}
     $$
     이다. 등호가 성립하고 값이 일정하지 않은 $f$가 있다. 곧 $\lambda$는 값이 일정하지 않은 $f$에서 오른쪽을 왼쪽의 이중 합으로 나눈 몫의 최솟값이다.
   - (iii) $S \subseteq V$이면 $\lambda\, |S|\, |V - S| \le n\, a(S, V - S)$이다.
5. (차수에 의한 어림) $n \ge 2$이면 모든 $x \in V$에서 $\lambda^\uparrow_2(\mathrm{L}_{a^G}) \le \frac{n}{n - 1} \deg_G(x)$이다.
6. (회로망) $(V, c)$가 [[weighted-network|회로망]]이면 $c$는 $0$ 이상인 대칭 무게이므로 $a = c$로 둔 (1)–(4)가 성립한다. 특히 $n \ge 2$이면, $\lambda^\uparrow_2(\mathrm{L}_c) > 0$인 것은 정확히 $(V, c)$가 연결 회로망일 때이다.
:::

:::english
The symmetric weight $a$, the numbers $a_x$ and $a(S, T)$, the Laplacian operator $\mathrm{L}_a$, the functions $e_S$ and the weight $a^G$ are those of the entry on the two operators defined by a symmetric weight. $\lambda^\uparrow_k$ is that of the entry on ordered eigenvalues. Nonnegative symmetric weights, their graphs $G_a$, and connected weights are as in the entry on Perron's theorem for symmetric weights. Connected components and the set $\mathcal{C}_G$ of all of them, degrees, and the maximum degree $\Delta(G)$ are as in the entries on those notions.

Let $V$ be a nonempty finite set, $n = |V|$, $a$ a nonnegative symmetric weight on $V$, and $\mathrm{L} = \mathrm{L}_a$. Let $G = (V, E)$ be a graph. If $a = a^G$, then $G_a = G$, so (1), (3) and (4) apply to graphs as they stand. The following hold.

1. (The eigenvalue $0$ and components) $\lambda^\uparrow_1(\mathrm{L}) = 0$. The kernel $\operatorname{Ker} \mathrm{L}$ is the set of all $f \in \mathbb{R}^V$ that are constant on each connected component of $G_a$, and a list without repetition of the functions $e_C$ for the connected components $C$ is a basis of it. Hence $\dim \operatorname{Ker} \mathrm{L} = |\mathcal{C}_{G_a}|$, and $\lambda^\uparrow_k(\mathrm{L}) = 0$ exactly when $k \le |\mathcal{C}_{G_a}|$. In particular, if $n \ge 2$, then $\lambda^\uparrow_2(\mathrm{L}) > 0$ exactly when $a$ is connected.
2. (The largest Laplacian eigenvalue)
   - (i) $\lambda^\uparrow_n(\mathrm{L}) \le 2 \max \{a_x : x \in V\}$. In particular $\lambda^\uparrow_n(\mathrm{L}_{a^G}) \le 2\Delta(G)$.
   - (ii) $\lambda^\uparrow_n(\mathrm{L}_{a^G}) \le n$.
3. (Sum of the eigenvalues) $\sum_{k=1}^{n} \lambda^\uparrow_k(\mathrm{L}) = \sum_{x \in V} \bigl(a_x - a(x, x)\bigr)$. If $a = a^G$, this number is $2|E|$.
4. (The second smallest eigenvalue) Let $n \ge 2$ and $\lambda = \lambda^\uparrow_2(\mathrm{L})$.
   - (i) $\lambda \lVert f \rVert^2 \le \langle \mathrm{L}f, f \rangle$ for all $f \in \mathbb{R}^V$ with $\langle f, e_V \rangle = 0$, with equality exactly when $\mathrm{L}f = \lambda f$. The number $\lambda$ is the minimum of $\langle \mathrm{L}f, f \rangle$ over all $f$ with $\langle f, e_V \rangle = 0$ and $\lVert f \rVert = 1$.
   - (ii) For all $f \in \mathbb{R}^V$ we have
     $$
     \begin{aligned}
     &\lambda \sum_{x \in V} \sum_{y \in V} \bigl(f(x) - f(y)\bigr)^2 \\
     &\le n \sum_{x \in V} \sum_{y \in V} a(x, y) \\
     &\qquad \cdot \bigl(f(x) - f(y)\bigr)^2.
     \end{aligned}
     $$
     There is a nonconstant $f$ for which equality holds. In other words, $\lambda$ is the minimum, over nonconstant $f$, of the quotient of the right-hand side by the double sum on the left.
   - (iii) If $S \subseteq V$, then $\lambda\, |S|\, |V - S| \le n\, a(S, V - S)$.
5. (Bound by degrees) If $n \ge 2$, then $\lambda^\uparrow_2(\mathrm{L}_{a^G}) \le \frac{n}{n - 1} \deg_G(x)$ for all $x \in V$.
6. (Networks) If $(V, c)$ is a network, then $c$ is a nonnegative symmetric weight, so (1)–(4) hold with $a = c$. In particular, if $n \ge 2$, then $\lambda^\uparrow_2(\mathrm{L}_c) > 0$ exactly when $(V, c)$ is a connected network.
:::

## 직관

$\langle \mathrm{L}f, f \rangle$은 이어진 두 점의 값의 차를 제곱해 더한 수입니다. 이것이 $0$이려면 이어진 점끼리 값이 같아야 하고, 그러면 연결 성분 하나 위에서는 값이 하나뿐입니다. 성분마다 값을 따로 고를 수 있으니, $0$에 속하는 함수는 성분의 개수만큼의 자유를 갖습니다. 고윳값 $0$의 개수가 성분의 개수인 까닭입니다. 가정 가운데 무게가 $0$ 이상이라는 것이 여기서 쓰입니다. 음의 무게가 있으면 제곱들이 서로 지워질 수 있습니다.

점이 둘 이상이고 연결되어 있으면 둘째 고윳값 $\lambda$는 양수이고, 그 크기는 얼마나 단단히 이어져 있는지를 잽니다. (4)의 (ii)는 모든 두 점 사이의 차의 제곱을 이어진 두 점 사이의 차의 제곱으로 어림하는 부등식입니다. $\lambda$가 크면 이웃끼리 값이 비슷한 함수는 전체에서도 값이 비슷해야 합니다. $f$를 지시함수 $e_S$로 두면 (iii)이 되어, $\lambda$가 큰 그래프를 공집합이 아닌 두 조각으로 자르려면 변을 많이 지나야 한다는 말이 됩니다.

## 증명

:::idea
(1)은 라플라스 사상의 이차식이 $0$이 되는 함수를 본다. (2)는 이차식을 위에서 어림한다. (4)의 (i)은 크기순 고윳값의 (6)에서 $u$를 상수함수로 둔 것이고, (ii)는 $f$에서 평균을 빼도 두 점의 값의 차가 그대로라는 것을 쓴다. (iii)과 (5)는 $f = e_S$를 넣은 것이다.
:::

:::hint
(4)의 (ii)에서는 먼저 $\langle f, e_V \rangle = 0$인 $f$에서 $\sum_{x \in V} \sum_{y \in V} (f(x) - f(y))^2$을 전개해 보십시오.
:::

:::hint
(2)의 (ii)에서는 그래프의 이차식을, 모든 두 꼭짓점의 값의 차의 제곱을 더한 것과 견주어 보십시오.
:::

:::proof
$\mathrm{L}$은 자기수반이다. 이차식은 대칭 무게가 정하는 두 사상의 (3)의 (ii)에 의해 $\langle \mathrm{L}f, f \rangle = \frac{1}{2} \sum_{x \in V} \sum_{y \in V} a(x, y) (f(x) - f(y))^2$이다. 먼저 모든 $f \in \mathbb{R}^V$에서 제곱을 전개하면
$$
\begin{aligned}
&\sum_{x \in V} \sum_{y \in V} \bigl(f(x) - f(y)\bigr)^2 \\
&= n \lVert f \rVert^2 + n \lVert f \rVert^2 \\
&\qquad - 2 \sum_{x \in V} \sum_{y \in V} f(x) f(y) \\
&= 2n \lVert f \rVert^2 - 2 \langle f, e_V \rangle^2
\end{aligned}
$$
이다. 이 등식을 $(*)$라 하자.

**(1).** 대칭 무게가 정하는 두 사상의 (3)의 (iii)에 의해 모든 $f$에서 $\langle \mathrm{L}f, f \rangle \ge 0$이고, $\mathrm{L}e_V = 0$이며 $e_V \ne 0$이다. 그러므로 $0$은 고윳값이고, 고윳값은 모두 $0$ 이상이다. 곧 $\lambda^\uparrow_1(\mathrm{L}) = 0$이다. $\mathrm{L}f = 0$이면 $\langle \mathrm{L}f, f \rangle = 0$이고, 거꾸로 $\langle \mathrm{L}f, f \rangle = 0 = \lambda^\uparrow_1(\mathrm{L}) \lVert f \rVert^2$이면 크기순 고윳값의 (3)의 등호 조건에 의해 $\mathrm{L}f = 0$이다. 같은 (3)의 (iii)에 의해 $\langle \mathrm{L}f, f \rangle = 0$인 것은 정확히 $a(x, y) > 0$인 모든 $x$, $y$에서 $f(x) = f(y)$일 때이고, 곧 $G_a$의 모든 변의 두 끝점에서 $f$의 값이 같을 때이다.

이 조건이 성립하면 $G_a$의 걸음을 따라 $f$의 값이 일정하므로(길이에 대한 귀납), $f$는 연결 성분마다 그 위에서 일정하다. 거꾸로 연결 성분마다 일정하면, 변의 두 끝점은 같은 연결 성분에 속하므로 조건이 성립한다. 이런 $f$에서 $C \in \mathcal{C}_{G_a}$ 위의 값을 $f_C$라 하면 $\mathcal{C}_{G_a}$가 $V$의 분할이므로 $f = \sum_{C \in \mathcal{C}_{G_a}} f_C e_C$이고, 계수는 $C$의 점에서의 값이므로 하나로 정해진다. $e_C$도 연결 성분마다 일정하다. 따라서 함수 $e_C$들은 $\operatorname{Ker} \mathrm{L}$의 기저이고 차원은 $|\mathcal{C}_{G_a}|$이다.

크기순 고윳값의 (2)의 (i)에 의해 $\lambda^\uparrow_k(\mathrm{L}) = 0$인 $k$는 $|\mathcal{C}_{G_a}|$개이다. $\lambda^\uparrow_k(\mathrm{L})$는 $k$가 커질 때 작아지지 않고 모두 $0$ 이상이므로 그런 $k$는 $1, \dots, |\mathcal{C}_{G_a}|$이다. $n \ge 2$이면 $\lambda^\uparrow_2(\mathrm{L}) > 0$인 것은 정확히 $|\mathcal{C}_{G_a}| = 1$일 때이고, 이것은 $G_a$가 연결 그래프라는 것이다(연결 그래프와 그래프의 연결 성분의 (5)).

**(2).** $D = \max \{a_x : x \in V\}$라 하자. 실수 $s$, $t$에서 $(s - t)^2 \le 2s^2 + 2t^2$이고 $a \ge 0$이므로
$$
\begin{aligned}
&\langle \mathrm{L}f, f \rangle \\
&\le \sum_{x \in V} \sum_{y \in V} a(x, y) \bigl(f(x)^2 + f(y)^2\bigr) \\
&= 2 \sum_{x \in V} a_x f(x)^2 \le 2D \lVert f \rVert^2
\end{aligned}
$$
이다. 등호는 두 항의 합이 대칭인 $a$에서 같다는 것이다. $f$를 $\lambda^\uparrow_n(\mathrm{L})$에 속하는 고유벡터로 두면 (i)의 첫 부등식이고, $a = a^G$이면 $D = \Delta(G)$이다.

모든 $x$, $y$에서 $0 \le a^G(x, y) \le 1$이므로 $(*)$에 의해
$$
\begin{aligned}
&\langle \mathrm{L}_{a^G}f, f \rangle \\
&\le \frac{1}{2} \sum_{x \in V} \sum_{y \in V} \bigl(f(x) - f(y)\bigr)^2 \\
&\le n \lVert f \rVert^2
\end{aligned}
$$
이고, $f$를 $\lambda^\uparrow_n(\mathrm{L}_{a^G})$에 속하는 고유벡터로 두면 (ii)이다.

**(3).** 크기순 고윳값의 (5)에서 $j = 1$로 두면 왼쪽은 $\operatorname{tr} \mathrm{L}$이고, 대칭 무게가 정하는 두 사상의 (7)에 의해 이것은 $\sum_{x \in V} (a_x - a(x, x))$이다. $a = a^G$이면 $a(x, x) = 0$이고 $a_x = \deg_G(x)$이므로 합은 $2|E|$이다.

**(4).** (i) $u = \frac{1}{\sqrt{n}} e_V$는 노름이 $1$이고 $\mathrm{L}u = 0 = \lambda^\uparrow_1(\mathrm{L}) u$이다. $\langle f, u \rangle = 0$인 것은 $\langle f, e_V \rangle = 0$인 것과 같으므로 부등식과 최솟값에 대한 말은 크기순 고윳값의 (6)의 (iv)이다. 등호 조건을 보이자. $U = \operatorname{span}(u)^\perp$ 위로 제한한 사상 $T'$의 가장 작은 고윳값은 같은 (6)의 (ii)에서 $j = n$, $k = n - 1$로 두면 $\lambda^\downarrow_{n-1}(\mathrm{L}) = \lambda$이다. $f \in U$에서 $\langle \mathrm{L}f, f \rangle = \langle T'f, f \rangle$이므로, 크기순 고윳값의 (3)을 $T'$에 쓰면 등호인 것은 정확히 $\mathrm{L}f = T'f = \lambda f$일 때이다.

(ii) $f \in \mathbb{R}^V$이고 $m = \frac{1}{n} \langle f, e_V \rangle$, $g = f - m e_V$라 하자. $\langle g, e_V \rangle = \langle f, e_V \rangle - mn = 0$이고 모든 $x$, $y$에서 $g(x) - g(y) = f(x) - f(y)$이다. $g$에 (i)을 쓰고 양변에 $2n$을 곱하면 $\lambda \cdot 2n \lVert g \rVert^2 \le 2n \langle \mathrm{L}g, g \rangle$이다. $(*)$에 의해 $2n \lVert g \rVert^2 = \sum_{x \in V} \sum_{y \in V} (f(x) - f(y))^2$이고, 이차식의 식에 의해 $2n \langle \mathrm{L}g, g \rangle = n \sum_{x \in V} \sum_{y \in V} a(x, y) (f(x) - f(y))^2$이므로 부등식을 얻는다. $f$를 (i)의 최솟값을 이루는 함수로 두면 $g = f$이고 등호가 성립한다. $\lVert f \rVert = 1$이고 $\langle f, e_V \rangle = 0$이므로 이 $f$의 값은 일정하지 않다. 값이 일정하지 않은 $f$에서 왼쪽의 이중 합은 양수이므로 나누면 마지막 말이다.

(iii) (ii)에서 $f = e_S$로 두자. $(e_S(x) - e_S(y))^2$은 $x$와 $y$ 가운데 정확히 하나가 $S$에 속하면 $1$이고 아니면 $0$이다. 그러므로 왼쪽의 이중 합은 $2|S||V - S|$이고, 오른쪽의 이중 합은 $a(S, V - S) + a(V - S, S) = 2a(S, V - S)$이다. 양변을 $2$로 나눈다.

**(5).** (4)의 (iii)에서 $a = a^G$, $S = \{x\}$로 두면 $a^G(\{x\}, V - \{x\}) = \deg_G(x)$이므로 $\lambda^\uparrow_2(\mathrm{L}_{a^G}) (n - 1) \le n \deg_G(x)$이다.

**(6).** 대칭 무게가 정하는 두 사상의 (4)의 (iii)에 의해 $c$는 대칭 무게이고 값이 $0$ 이상이다. $c$가 연결되어 있는 것은 정확히 $(V, c)$가 연결 회로망일 때이다.
:::

## 예시와 반례

:::example[완전그래프]
$n \ge 2$이고 $G$가 $V$ 위의 완전그래프이면 [[spectrum-closed-walks-and-diameter|닫힌 걸음, 지름과 스펙트럼]]의 (5)에 의해 라플라스 사상의 고윳값은 $0$과 $n$입니다. 연결 그래프이므로 (1)에 의해 $0$은 한 번만 나오고, $n$이 $n - 1$번 나옵니다. (2)의 (ii)와 (5)가 등호이고, (3)은 $n(n - 1) = 2|E|$입니다. 모든 $x \ne y$에서 $a(x, y) = 1$이므로 (4)의 (ii)도 모든 $f$에서 등호입니다.
:::

:::example[별 모양 그래프]
꼭짓점 $0$이 $1, \dots, m$과 인접하고 다른 변이 없는 그래프($m \ge 2$)에서 $n = m + 1$입니다. $0$에서 $m$, 나머지에서 $-1$인 함수 $f$에 라플라스 사상을 쓰면 $0$에서 $m(m + 1)$, 나머지에서 $-1 - m$이므로 $f$는 $m + 1$에 속합니다. (2)의 (ii)가 등호이고, 이때 $2\Delta(G) = 2m$은 더 큰 수입니다. $e_1 - e_2$는 고윳값 $1$에 속합니다. (5)는 차수가 $1$인 꼭짓점에서 $\lambda^\uparrow_2(\mathrm{L}_{a^G}) \le \frac{m + 1}{m}$을 줍니다. $m = 2$이면 꼭짓점 셋을 한 줄로 이은 그래프이고, 고윳값 $0, 1, 3$의 합은 $4 = 2|E|$입니다.
:::

:::example[두 변으로 된 그래프]
$V = \{1, 2, 3, 4\}$, $E = \{\{1, 2\}, \{3, 4\}\}$이면 연결 성분이 $\{1, 2\}$와 $\{3, 4\}$이므로 (1)에 의해 $\lambda^\uparrow_1 = \lambda^\uparrow_2 = 0$이고 $\lambda^\uparrow_3 > 0$입니다. $e_1 - e_2$와 $e_3 - e_4$가 $2$에 속하므로 고윳값은 $0, 0, 2, 2$입니다. $2\Delta(G) = 2$라 (2)의 (i)이 등호입니다. $S = \{1, 2\}$에서 $a^G(S, V - S) = 0$이므로 (4)의 (iii)에서도 $\lambda^\uparrow_2 = 0$이 보입니다.
:::

:::counterexample[음의 무게가 있을 때의 핵의 차원]
$V = \{1, 2, 3\}$에서 $a(1, 2) = a(2, 3) = 2$, $a(1, 3) = -1$이고 $a(x, x) = 0$인 대칭 무게를 봅시다. $f = (p, q, r)$에서 $s = p - q$, $t = q - r$로 두면 이차식은
$$
2s^2 + 2t^2 - (s + t)^2 = (s - t)^2
$$
입니다. $f = (1, 0, -1)$이면 $s = t = 1$이라 $0$이고, 실제로 $\mathrm{L}_a f = (2 \cdot 1 - 2,\ -2 + 2,\ -2 + 2) = 0$입니다. $e_V$와 $f$가 모두 핵에 있어 차원이 $2$ 이상인데, $1$과 $2$, $2$와 $3$은 양의 무게로 이어져 있습니다. 무게가 $0$ 이상이라는 가정이 없으면 핵의 차원이 성분의 개수와 다를 수 있습니다.
:::

:::counterexample[인접 사상의 고윳값으로는 알 수 없는 연결성]
꼭짓점 $0$이 $1, 2, 3, 4$와 인접하고 다른 변이 없는 그래프와, 꼭짓점 $1, 2, 3, 4$가 차례로 인접하고 $4$와 $1$도 인접하며 꼭짓점 $0$은 고립된 그래프를 견주어 봅시다. 둘 다 인접 사상의 고윳값이 $2, 0, 0, 0, -2$입니다. 앞의 것은 $\varphi = (2, 1, 1, 1, 1)$이 $2$에 속하고 부호를 바꾼 $(2, -1, -1, -1, -1)$이 $-2$에 속하며, 뒤의 것은 $(0, 1, 1, 1, 1)$과 $(0, 1, -1, 1, -1)$이 $2$와 $-2$에 속합니다. 두 그래프 모두 변이 $4$개라 고윳값의 제곱의 합이 $8 = 4 + 4$이므로 나머지 셋은 $0$입니다. 그런데 앞의 것만 연결 그래프입니다. 연결 성분의 개수는 라플라스 사상의 고윳값에서는 읽히지만 인접 사상의 고윳값에서는 읽히지 않습니다.
:::

## 확인 질문

:::check[연결 그래프에서 변 하나를 지워 연결 그래프가 아니게 되면 라플라스 사상의 고윳값 $0$의 개수는 어떻게 달라지는가?]
$1$개에서 $2$개가 됩니다. (1)에 의해 $0$의 개수는 연결 성분의 개수이고, 연결 그래프와 그래프의 연결 성분의 (7)의 (iii)에 의해 변 하나를 되돌려 넣으면 성분의 개수가 $1$만큼 줄어 $1$이 되기 때문입니다.
:::

:::check[$n \ge 2$이고 $\lambda^\uparrow_2(\mathrm{L}_{a^G}) = \lambda$이면, 원소가 $s$개인 $S \subseteq V$와 그 바깥을 잇는 변은 적어도 몇 개인가?]
(4)의 (iii)에 의해 $a^G(S, V - S) \ge \frac{\lambda s (n - s)}{n}$이고, 왼쪽은 $S$와 바깥을 잇는 변의 개수입니다. $s = 0$이나 $s = n$이면 $0$개이고, 연결 그래프이고 $0 < s < n$이면 오른쪽이 양수이므로 적어도 하나 있습니다.
:::
