---
title: 코시의 끼임 정리
title_en: Cauchy Interlacing Theorem
aliases: [고윳값의 끼임, 코시 끼임 정리, 주소행렬의 고윳값, 몫행렬의 끼임, interlacing of eigenvalues, Cauchy's interlacing theorem, quotient matrix]
kind: theorem
field: linear-algebra
msc: ["15A42", "05C50"]
level: undergrad
summary: 자기수반사상을 부분공간으로 줄이면 줄인 사상의 고윳값이 처음 고윳값 사이에 끼인다는 것을 증명한다. 대칭행렬에서 행과 열을 함께 지울 때, 그래프에서 유도 부분그래프로 갈 때, 꼭짓점을 조각으로 묶어 평균을 낼 때가 모두 이 정리의 경우이다.
requires: [set-operations, function, finite-set, number-of-elements-is-unique, real-number-arithmetic, order-properties-of-reals, square-root-exists, sum-over-a-finite-set, basis, dimension, dimension-of-subspace, isomorphism-and-bases, linear-combination-and-span, linear-map, matrix, matrix-vector-product, matrix-of-a-linear-map, inner-product-space, norm-in-inner-product-space, orthonormal-list, orthonormal-basis, standard-inner-product, self-adjoint-map, graph, subgraph, symmetric-weight-operators, ordered-eigenvalues, courant-fischer-theorem]
proof: full
sources:
  - ref: nica-spectral-graph-theory
    loc: "11절 More eigenvalues 의 Eigenvalues of symmetric matrices: Cauchy and Weyl, Theorem 11.6 과 그 증명, pp.77–78; Subgraphs, Theorem 11.12, p.79; 10절 Largest eigenvalues 의 The average degree, Theorem 10.6, p.64"
    checked: original
    note: "출처는 대칭행렬에서 첫째 행과 첫째 열을 지운 경우를 진술하고 쿠란트–피셔 정리로 증명한다. 0 을 덧붙여 넓히는 선형사상으로 두 이차식을 잇는 것은 이 항목의 (2)에서 쓰는 것과 같다. 이 항목은 아무 부분공간으로 줄인 사상에서 진술한다. Theorem 11.12 의 식 (11)은 (2)에서 꼭짓점 하나를 지운 경우이고, 식 (12)는 라플라스 고윳값에서는 아래쪽 어림이 1 만큼 밀린다고 적는다. 블록 '라플라스 사상에서 꼭짓점을 지울 때'가 그 차이를 보인다. 확인 질문 '(3)에서 $m = 1$이고 $S_1 = V$이면 무엇을 얻는가?'의 답은 Theorem 10.6 의 왼쪽 부등식과 같다."
  - ref: treil-linear-algebra-done-wrong
    loc: "7장 4절 Positive definite forms. Minimax characterization of eigenvalues and the Sylvester’s criterion of positivity, Corollary 4.4 (Intertwining of eigenvalues), pp.212–213"
    checked: original
    note: "마지막 행과 마지막 열을 지운 (n − 1) × (n − 1) 행렬에 대한 끼임이고, 이 항목의 (1)에서 m = n − 1 인 경우이다."
  - ref: huang-sensitivity-conjecture
    loc: "2절, Lemma 2.1, p.3"
    checked: original
    note: "n × n 대칭행렬 A 와 m × m 주소행렬 B 에 대한 λ_i ≥ μ_i ≥ λ_{i+n−m} 을 'Cauchy’s Interlace Theorem' 이라는 이름으로 진술한다. 출처는 m < n 으로 두고, 이 항목의 (1)의 (i)에서 U 가 좌표 몇 개로 정해지는 부분공간인 경우이다. 증명은 쿠란트–피셔 정리의 바로 따름이라고만 적는다."
  - ref: haemers-hoffman-ratio-bound
    loc: "4절 Interlacing eigenvalues, Theorem 2, p.3"
    checked: original
    note: "대칭행렬의 행과 열을 두 조각으로 나눈 2 × 2 몫행렬의 고윳값이 끼인다는 진술이고, (3)에서 m = 2 이고 두 조각의 합집합이 전체인 경우이다. 출처의 몫행렬은 블록의 평균 행합을 성분으로 하는 행렬이고, 이 항목의 (3)은 그것과 고윳값이 같은 대칭행렬로 적었다."
  - ref: sason-strongly-regular-friendship
    loc: "5절, Theorem 5.1, pp.19–20; Lemma 5.1 의 (46)과 그 증명, p.20"
    checked: original
    note: "Theorem 5.1 이 주소행렬에서의 (1)의 (i)이고, 증명 없이 문헌을 든다. Lemma 5.1 의 증명은 유도 부분그래프의 인접행렬이 지운 꼭짓점의 행과 열을 지운 것이라는 (2)의 관점으로 인접 고윳값의 절댓값의 합을 견준다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
크기순 고윳값 $\lambda^\downarrow_k$, $\lambda^\uparrow_k$는 [[ordered-eigenvalues|크기순 고윳값]], 부분공간 $U$로 줄인 사상 $T_U$는 [[courant-fischer-theorem|쿠란트–피셔 정리]], 정규직교 열은 [[orthonormal-list|직교하는 열과 정규직교 열]], 대칭 무게 $a$와 $\mathrm{M}_a$, $a(S, T)$, $e_S$, $a|_{S \times S}$는 [[symmetric-weight-operators|대칭 무게가 정하는 두 사상]]의 것이다. 다음이 성립한다.

1. (**코시의 끼임 정리**, Cauchy interlacing theorem) $E$가 유한차원 내적공간이고 $n = \dim E$이며 $T : E \to E$가 자기수반이라 하자. $m$이 $1 \le m \le n$인 정수이고 $1 \le k \le m$이라 하자.
   - (i) $U$가 $E$의 부분공간이고 $\dim U = m$이면
     $$
     \begin{aligned}
     \lambda^\downarrow_{k + n - m}(T) &\le \lambda^\downarrow_k(T_U) \\
     &\le \lambda^\downarrow_k(T), \\
     \lambda^\uparrow_k(T) &\le \lambda^\uparrow_k(T_U) \\
     &\le \lambda^\uparrow_{k + n - m}(T)
     \end{aligned}
     $$
     이다.
   - (ii) $y_1, \dots, y_m$이 $E$의 정규직교 열이고 $B$가 $(i, j)$ 성분이 $\langle T y_j, y_i \rangle$인 $m \times m$ 행렬이면, $B$는 대칭행렬이고 $\lambda^\downarrow_k(B) = \lambda^\downarrow_k(T_U)$이다. 여기서 $U = \operatorname{span}(y_1, \dots, y_m)$이다. 따라서 (i)의 부등식이 $T_U$ 대신 $B$로도 성립한다.
2. (부분집합으로 줄일 때) $a$가 공집합이 아닌 유한집합 $V$ 위의 대칭 무게이고 $S$가 $V$의 공집합이 아닌 부분집합이며 $n = |V|$, $m = |S|$이면, $1 \le k \le m$인 모든 $k$에서
   $$
   \begin{aligned}
   \lambda^\downarrow_{k + n - m}(\mathrm{M}_a) &\le \lambda^\downarrow_k(\mathrm{M}_{a|_{S \times S}}) \\
   &\le \lambda^\downarrow_k(\mathrm{M}_a)
   \end{aligned}
   $$
   이다. 특히 $G = (V, E)$가 [[graph|그래프]]이면 $a = a^G$에서 가운데는 [[subgraph|유도 부분그래프]] $G[S]$의 인접 사상의 고윳값이다.
3. (조각으로 묶을 때) $a$가 공집합이 아닌 유한집합 $V$ 위의 대칭 무게이고 $n = |V|$이며, $S_1, \dots, S_m$이 $V$의 공집합이 아닌 부분집합이고 둘씩 서로소라 하자($m \ge 1$이고, 합집합이 $V$가 아니어도 된다). $B$가 $(i, j)$ 성분이
   $$
   B_{i,j} = \frac{a(S_i, S_j)}{\sqrt{|S_i|}\sqrt{|S_j|}}
   $$
   인 $m \times m$ 행렬이면, $B$는 대칭행렬이고 $m \le n$이며 $1 \le k \le m$인 모든 $k$에서 $\lambda^\downarrow_{k + n - m}(\mathrm{M}_a) \le \lambda^\downarrow_k(B) \le \lambda^\downarrow_k(\mathrm{M}_a)$이다.
:::

:::english
The ordered eigenvalues $\lambda^\downarrow_k$, $\lambda^\uparrow_k$, the compression $T_U$ to a subspace $U$, orthonormal sequences, and symmetric weights $a$ with $\mathrm{M}_a$, $a(S, T)$, $e_S$, $a|_{S \times S}$ are as in the entries on ordered eigenvalues, the Courant–Fischer theorem, orthonormal sequences, and the two operators defined by a symmetric weight. The following hold.

1. (**Cauchy interlacing theorem**) Let $E$ be a finite-dimensional inner product space, $n = \dim E$, and $T : E \to E$ self-adjoint. Let $m$ be an integer with $1 \le m \le n$ and let $1 \le k \le m$.
   - (i) If $U$ is a subspace of $E$ with $\dim U = m$, then
     $$
     \begin{aligned}
     \lambda^\downarrow_{k + n - m}(T) &\le \lambda^\downarrow_k(T_U) \\
     &\le \lambda^\downarrow_k(T), \\
     \lambda^\uparrow_k(T) &\le \lambda^\uparrow_k(T_U) \\
     &\le \lambda^\uparrow_{k + n - m}(T).
     \end{aligned}
     $$
   - (ii) If $y_1, \dots, y_m$ is an orthonormal sequence in $E$ and $B$ is the $m \times m$ matrix with $(i, j)$ entry $\langle T y_j, y_i \rangle$, then $B$ is a symmetric matrix and $\lambda^\downarrow_k(B) = \lambda^\downarrow_k(T_U)$, where $U = \operatorname{span}(y_1, \dots, y_m)$. Hence the inequalities of (i) also hold with $B$ in place of $T_U$.
2. (Restriction to a subset) Let $a$ be a symmetric weight on a nonempty finite set $V$, let $S$ be a nonempty subset of $V$, and put $n = |V|$, $m = |S|$. Then for all $k$ with $1 \le k \le m$
   $$
   \begin{aligned}
   \lambda^\downarrow_{k + n - m}(\mathrm{M}_a) &\le \lambda^\downarrow_k(\mathrm{M}_{a|_{S \times S}}) \\
   &\le \lambda^\downarrow_k(\mathrm{M}_a).
   \end{aligned}
   $$
   In particular, if $G = (V, E)$ is a graph and $a = a^G$, the middle term is an eigenvalue of the adjacency operator of the induced subgraph $G[S]$.
3. (Grouping into pieces) Let $a$ be a symmetric weight on a nonempty finite set $V$, $n = |V|$, and let $S_1, \dots, S_m$ be nonempty, pairwise disjoint subsets of $V$ ($m \ge 1$; their union need not be $V$). Let $B$ be the $m \times m$ matrix with $(i, j)$ entry
   $$
   B_{i,j} = \frac{a(S_i, S_j)}{\sqrt{|S_i|}\sqrt{|S_j|}} .
   $$
   Then $B$ is a symmetric matrix, $m \le n$, and $\lambda^\downarrow_{k + n - m}(\mathrm{M}_a) \le \lambda^\downarrow_k(B) \le \lambda^\downarrow_k(\mathrm{M}_a)$ for all $k$ with $1 \le k \le m$.
:::

## 직관

$T_U$의 이차식은 $T$의 이차식을 $U$의 벡터에서만 본 것입니다. 볼 수 있는 벡터가 줄었으니 큰 값은 덜 나오고, 그래서 $k$번째로 큰 고윳값은 커지지 않습니다. 잃은 차원은 $n - m$뿐이므로 떨어지더라도 $n - m$자리 뒤의 고윳값보다 작아지지는 않습니다. 차원을 하나만 줄이면 $m = n - 1$이고
$$
\begin{aligned}
\lambda^\downarrow_1(T) &\ge \lambda^\downarrow_1(T_U) \ge \lambda^\downarrow_2(T) \\
&\ge \cdots \ge \lambda^\downarrow_{n-1}(T_U) \ge \lambda^\downarrow_n(T)
\end{aligned}
$$
처럼 두 열이 번갈아 놓입니다. "끼임"이라는 이름은 이 모양에서 왔습니다.

그래프에서 꼭짓점을 지우는 것은 지운 꼭짓점에서 값이 $0$인 함수만 보는 것입니다. 조각으로 묶는 것은 조각마다 값이 일정하고 조각 밖에서 $0$인 함수만 보는 것입니다. (2)와 (3)은 서로 다른 부분공간에 (1)을 쓴 것입니다.

## 증명

:::idea
쿠란트–피셔 정리의 (2)와 (3)을 쓴다. $T_U$에서 $k$번째 고윳값을 이루는 $U$의 부분공간은 $E$의 부분공간이기도 하고, 그 위에서 두 이차식이 같다.
:::

:::hint
$T_U$의 크기순 고윳값 기저에서 처음 $k$개와, $k$번째부터 끝까지가 생성하는 두 부분공간의 차원을 $E$ 안에서 읽으십시오.
:::

:::proof
**(1).** (i) $\mu_j = \lambda^\downarrow_j(T_U)$라 하고 $v_1, \dots, v_m$을 $T_U$의 크기순 고윳값 기저라 하자. $x \in U$이면 $\langle Tx, x \rangle = \langle T_U x, x \rangle$이다.

쿠란트–피셔 정리의 (2)를 $T_U$에 쓰면 $\operatorname{span}(v_1, \dots, v_k)$는 차원이 $k$이고 그 위에서 $\langle Tx, x \rangle \ge \mu_k \lVert x \rVert^2$이다. 같은 (2)를 $T$에 쓰면 $\lambda^\downarrow_k(T) \ge \mu_k$이다.

쿠란트–피셔 정리의 (3)을 $T_U$에 쓰면 $\operatorname{span}(v_k, \dots, v_m)$은 차원이 $m - k + 1$이고 그 위에서 $\langle Tx, x \rangle \le \mu_k \lVert x \rVert^2$이다. $l = k + n - m$이라 하면 $1 \le l \le n$이고 $n - l + 1 = m - k + 1$이므로, 같은 (3)을 $T$와 $l$에 쓰면 $\lambda^\downarrow_l(T) \le \mu_k$이다.

$\lambda^\uparrow$의 부등식은 $\lambda^\downarrow$의 부등식에서 $k$를 $m + 1 - k$로 바꾼 것이다. $\lambda^\uparrow_k(T_U) = \lambda^\downarrow_{m+1-k}(T_U)$는 $\lambda^\downarrow_{n+1-k}(T) = \lambda^\uparrow_k(T)$ 이상이고 $\lambda^\downarrow_{m+1-k}(T) = \lambda^\uparrow_{k+n-m}(T)$ 이하이다.

(ii) $T$가 자기수반이므로 $\langle T y_j, y_i \rangle = \langle y_j, T y_i \rangle = \langle T y_i, y_j \rangle$이고 $B$는 대칭행렬이다. $y_1, \dots, y_m$은 $U$의 정규직교 기저이다([[orthonormal-basis|정규직교 기저]]의 (6)). $R : \mathbb{R}^m \to U$를 $R(t) = t_1 y_1 + \cdots + t_m y_m$으로 정하면 $R$은 전단사인 선형사상이다([[isomorphism-and-bases|동형사상과 기저]]의 (5)). $\mathbb{R}^m$의 표준기저의 원소 $e_j$에서
$$
\begin{aligned}
R(T_B e_j) &= \sum_{i=1}^{m} \langle T y_j, y_i \rangle y_i \\
&= \sum_{i=1}^{m} \langle T_U y_j, y_i \rangle y_i \\
&= T_U y_j = T_U(R e_j)
\end{aligned}
$$
이므로 $R \circ T_B = T_U \circ R$이다. 크기순 고윳값의 (2)의 (ii)에 의해 $\lambda^\downarrow_k(B) = \lambda^\downarrow_k(T_U)$이다.

**(2).** $\mathbb{R}^V$에서 $U = \mathbb{R}^V_S$, $T = \mathrm{M}_a$라 하자. 대칭 무게가 정하는 두 사상의 (5)에 의해 $\dim U = m$이고, $g$를 $\hat{g}$로 보내는 함수 $R : \mathbb{R}^S \to U$는 내적을 보존하는 전단사인 선형사상이며, $b = a|_{S \times S}$이면 $g, q \in \mathbb{R}^S$에서
$$
\begin{aligned}
\langle R(\mathrm{M}_b g), \hat{q} \rangle &= \langle \mathrm{M}_b g, q \rangle = \langle \mathrm{M}_a \hat{g}, \hat{q} \rangle \\
&= \langle T_U \hat{g}, \hat{q} \rangle
\end{aligned}
$$
이다. $\hat{q}$는 $U$의 모든 벡터를 지나므로 [[inner-product-space|내적과 내적공간]]의 (6)에 의해 $R(\mathrm{M}_b g) = T_U(Rg)$이다. 따라서 $\lambda^\downarrow_k(\mathrm{M}_b) = \lambda^\downarrow_k(T_U)$이고 (1)의 (i)을 쓰면 된다. 그래프의 경우는 $a^G|_{S \times S} = a^{G[S]}$이다.

**(3).** $y_j = |S_j|^{-1/2} e_{S_j}$라 하자. 여기서 $e_{S_j}$는 부분집합 $S_j$의 지시함수이고 $|S_j|^{-1/2}$은 $\sqrt{|S_j|}$의 역수이다. 대칭 무게가 정하는 두 사상의 (1)의 (i)에 의해 $\langle e_{S_i}, e_{S_j} \rangle = |S_i \cap S_j|$이므로 $y_1, \dots, y_m$은 정규직교 열이고, 정규직교 열의 길이는 차원 이하이므로 $m \le n$이다. 같은 항목의 (3)의 (i)에 의해 $\langle \mathrm{M}_a y_j, y_i \rangle = a(S_j, S_i) / (\sqrt{|S_i|}\sqrt{|S_j|}) = B_{i,j}$이다. $a(S_j, S_i) = a(S_i, S_j)$는 $\mathrm{M}_a$가 자기수반이라는 것이다. (1)의 (ii)를 쓰면 된다.
:::

## 예시와 반례

:::example[네 꼭짓점의 사이클에서 꼭짓점 하나를 지우기]
변이 $\{1, 2\}$, $\{2, 3\}$, $\{3, 4\}$, $\{1, 4\}$인 그래프의 인접 사상은 $(1, 1, 1, 1)$, $(1, 0, -1, 0)$, $(0, 1, 0, -1)$, $(1, -1, 1, -1)$을 고유벡터로 갖고 고윳값은 $2, 0, 0, -2$입니다. 꼭짓점 $4$를 지우면 셋을 한 줄로 이은 그래프이고, [[ordered-eigenvalues|크기순 고윳값]]의 예시에서처럼 고윳값은 $\sqrt{2}, 0, -\sqrt{2}$입니다. 실제로
$$
2 \ge \sqrt{2} \ge 0 \ge 0 \ge 0 \ge -\sqrt{2} \ge -2
$$
로 번갈아 놓입니다. 가운데 값 $0$은 처음 그래프에서 겹친 고윳값 $0$ 사이에 끼여서 $0$일 수밖에 없습니다.
:::

:::example[꼭짓점을 두 조각으로 묶기]
같은 사이클에서 $S_1 = \{1, 2\}$, $S_2 = \{3, 4\}$라 하면 $a^G(S_1, S_1) = 2$, $a^G(S_1, S_2) = 2$, $a^G(S_2, S_2) = 2$이고 $|S_1| = |S_2| = 2$이므로 $B$의 성분은 모두 $1$이고 고윳값은 $2$, $0$입니다. $n = 4$, $m = 2$이므로 (3)은 $0 \le 2 \le 2$와 $-2 \le 0 \le 0$입니다. $S_1 = \{1, 3\}$, $S_2 = \{2, 4\}$로 묶으면 대각성분이 $0$, 나머지가 $2$인 행렬이 되어 고윳값이 $2$, $-2$이고, 이번에는 양 끝의 고윳값이 그대로 나옵니다.
:::

:::counterexample[라플라스 사상에서 꼭짓점을 지울 때]
꼭짓점이 셋인 완전그래프에서 $\mathrm{L}$의 고윳값은 $0, 3, 3$이고, 꼭짓점 하나를 지운 그래프는 변 하나이므로 $\mathrm{L}$의 고윳값은 $0, 2$입니다. 큰 것부터 적으면 $3, 3, 0$과 $2, 0$이고, 끼임이라면 $2 \ge \lambda^\downarrow_2 = 3$이어야 하므로 거짓입니다. 꼭짓점을 지우면 남은 꼭짓점의 차수도 줄어서, 작은 그래프의 라플라스 사상은 처음 라플라스 사상을 부분공간으로 줄인 것이 아닙니다. (2)는 인접 사상에 대한 말입니다.
:::

## 확인 질문

:::check[그래프 $G$의 꼭짓점 $m$개가 서로 인접하지 않으면 $\mathrm{M}_{a^G}$의 $0$ 이상인 고윳값은 몇 개 이상인가?]
그 집합을 $S$라 하면 $G[S]$에는 변이 없으므로 인접 사상은 영사상이고 고윳값은 모두 $0$입니다($m \ge 1$). (2)에 의해 $\lambda^\downarrow_m(\mathrm{M}_{a^G}) \ge 0$이므로 되풀이를 세어 $m$개 이상입니다. 또 $\lambda^\downarrow_{1 + n - m}(\mathrm{M}_{a^G}) \le 0$이므로 $0$ 이하인 고윳값도 $m$개 이상입니다.
:::

:::check[(3)에서 $m = 1$이고 $S_1 = V$이면 무엇을 얻는가?]
$B$는 성분이 $a(V, V)/|V|$ 하나인 행렬입니다. 그래서 $\lambda^\downarrow_n(\mathrm{M}_a) \le a(V, V)/|V| \le \lambda^\downarrow_1(\mathrm{M}_a)$입니다. 그래프에서는 가운데가 $2|E|/|V|$, 곧 차수의 평균이므로, 인접 사상의 가장 큰 고윳값은 차수의 평균 이상입니다.
:::
