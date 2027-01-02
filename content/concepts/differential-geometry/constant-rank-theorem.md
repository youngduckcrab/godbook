---
title: 계수 정리
title_en: "The Constant Rank Theorem"
aliases: ["상수 계수 정리", "다양체 사이의 잠김", "잠수", "다양체 사이의 매장", "constant rank theorem", "rank theorem", "submersion", "immersion of manifolds"]
kind: theorem
field: differential-geometry
msc: ["58C15", "57R42"]
level: grad
summary: "미분의 계수가 일정한 사상은 알맞은 차트에서 앞의 좌표 몇 개를 남기고 나머지를 0 으로 바꾸는 사상이 된다는 것을 증명한다. 잠김과 잠수의 국소 꼴, 계수가 일정한 단사 사상이 잠김이라는 것, 고유한 단사 잠김이 닫힌 매장이라는 것을 얻는다."
requires: [differential-and-curves, tangent-space-as-derivations, smooth-map-between-abstract-manifolds, abstract-smooth-manifold, smooth-partition-of-unity-on-a-manifold, jacobian-matrix, rank-of-a-matrix, row-rank-equals-column-rank, rank-and-nullity, determinant-and-invertibility, zero-derivative-on-connected-open-set, homeomorphism, interior-and-closure, continuous-image-of-compact, compact-subset-of-hausdorff-is-closed, immersions-and-embeddings, subspace-topology]
proof: full
sources:
  - ref: seri-analysis-on-manifolds
    loc: "Inverse function theorem, 3-submanifolds.tex:72–191; Embeddings, submersions and immersions, 3-submanifolds.tex:199–319"
    checked: original
    note: "(1)은 72–191행의 정리와 증명을 따른다. 출처는 계수가 모든 점에서 일정하다고 가정하고, 이 항목은 p 의 근방에서만 가정한다. 잠김·잠수·매장의 정의는 206–213행, 국소 매장은 301–303행, 콤팩트하면 단사 잠김이 매장이라는 것은 312–318행의 연습문제이고, 그 둘째 물음이 콤팩트하지 않을 때 매장이 아닌 단사 잠김의 예를 찾는 것이다. 반례 '단사 잠김이 매장이 아닌 경우'가 그런 예이다."
  - ref: chua-differential-geometry
    loc: "Submanifolds, dg.tex:735–793"
    checked: original
    note: "잠수의 국소 꼴에 해당하는 계산이 정칙값의 역상의 증명 안에 있다(761–793행). 735–744행의 8자 곡선은 반례 '단사 잠김이 매장이 아닌 경우'와 같은 종류의 예이다."
  - ref: benedetti-differential-topology
    loc: "Theorem 1.5, p. 25"
    checked: original
    note: "유클리드 공간의 열린집합 사이의 사상에서 (1)을 진술하고 증명은 연습문제로 둔다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
미분 $d_pF$는 [[differential-and-curves|사상의 미분과 곡선의 속도]]의 것이고, 고유 사상은 [[smooth-partition-of-unity-on-a-manifold|다양체의 매끄러운 단위분할]]의 것이다. $M$, $N$은 차원이 $m$, $n$인 다양체이고 $F : M \to N$은 매끄럽다.

**계수, 잠김, 잠수, 매장.** $d_pF$의 상의 차원을 $F$의 $p$에서의 **계수**라 한다. 모든 $p \in M$에서 $d_pF$가 단사이면 $F$를 **잠김**(immersion), 모든 $p$에서 전사이면 **잠수**(submersion)라 한다. 잠김 $F$가 $M$에서 $F(M)$으로 가는 [[homeomorphism|위상동형사상]]이면 $F$를 **매장**(embedding)이라 한다. $F(M)$에는 부분공간위상을 준다.

다음이 성립한다.

1. (계수 정리) $p$를 품는 열린집합 $O$의 모든 점에서 $F$의 계수가 $k$라 하자. 그러면 $p \in U \subseteq O$인 $M$의 차트 $(U, x)$와 $F(U) \subseteq V$인 $N$의 차트 $(V, y)$가 있어 $x(p) = 0$, $y(F(p)) = 0$이고, 모든 $u \in x(U)$에서
   $$
   \begin{aligned}
   &(y \circ F \circ x^{-1})(u) \\
   &\quad = (u_1, \dots, u_k, 0, \dots, 0) \in \mathbb{R}^n
   \end{aligned}
   $$
   이다.
2. (계수는 줄지 않는다) $F$의 $p$에서의 계수가 $r$이면 $p$의 어떤 근방의 모든 점에서 계수가 $r$ 이상이다. 따라서 $d_pF$가 단사이면 $k = m$으로, 전사이면 $k = n$으로 (1)이 성립한다.
3. (잠김) $d_pF$가 단사이면 $p$의 열린 근방 $U$와 $F(U)$를 포함하는 열린집합 $V$와 매끄러운 $\rho : V \to U$가 있어 모든 $q \in U$에서 $\rho(F(q)) = q$이다. 특히 $F|_U$는 매장이다.
4. (잠수)
   - (i) 잠수는 열린 사상이다.
   - (ii) $d_pF$가 전사이면 $F(p)$의 열린 근방 $V$와 매끄러운 $\sigma : V \to M$이 있어 $\sigma(F(p)) = p$이고 모든 $b \in V$에서 $F(\sigma(b)) = b$이다.
   - (iii) $F$가 전사인 잠수이고 $L$이 다양체이면, 함수 $G : N \to L$이 매끄러운 것은 정확히 $G \circ F$가 매끄러울 때이다.
5. (단사이고 계수가 일정하면) $F$가 단사이고 모든 점에서 계수가 $k$이면 $k = m$이다. 곧 $F$는 잠김이다.
6. (고유 사상) $F$가 고유 사상이면 $F$는 닫힌 사상이다. 따라서 고유 사상인 단사 잠김은 매장이고 상은 $N$에서 닫혀 있다. $M$이 콤팩트하면 모든 단사 잠김이 그러하다.
:::

:::english
Let $F : M \to N$ be smooth between manifolds of dimensions $m$ and $n$. The **rank** of $F$ at $p$ is the dimension of the image of $d_pF$. $F$ is an **immersion** if all $d_pF$ are injective, a **submersion** if all are surjective, and an **embedding** if it is an immersion and a homeomorphism onto $F(M)$ with the subspace topology.

1. (Constant rank theorem) If $F$ has rank $k$ at all points of an open $O \ni p$, there are charts $(U, x)$ around $p$ with $U \subseteq O$ and $(V, y)$ with $F(U) \subseteq V$, $x(p) = 0$, $y(F(p)) = 0$, such that $(y \circ F \circ x^{-1})(u) = (u_1, \dots, u_k, 0, \dots, 0)$.
2. The rank does not drop near a point; so (1) applies with $k = m$ if $d_pF$ is injective and with $k = n$ if it is surjective.
3. (Immersions) If $d_pF$ is injective, there are open $U \ni p$ and $V \supseteq F(U)$ and a smooth $\rho : V \to U$ with $\rho \circ F = \mathrm{id}$ on $U$; in particular $F|_U$ is an embedding.
4. (Submersions) (i) Submersions are open maps. (ii) If $d_pF$ is surjective, $F$ has a smooth local section through $p$. (iii) If $F$ is a surjective submersion, $G : N \to L$ is smooth exactly when $G \circ F$ is.
5. An injective map of constant rank is an immersion.
6. (Proper maps) A proper $F$ is a closed map, so a proper injective immersion is an embedding with closed image. This covers all injective immersions of compact manifolds.
:::

## 직관

선형사상은 정의역과 공역의 기저를 잘 고르면 계수만 남습니다. 앞의 좌표 $k$개를 그대로 옮기고 나머지를 지우는 사상이 됩니다. 이 정리는 매끄러운 사상도 그렇다고 말합니다. 대신 미분의 계수가 한 점이 아니라 그 둘레에서 일정해야 합니다. 계수가 가장 클 때, 곧 미분이 단사이거나 전사일 때는 한 점에서만 확인해도 (2)에 의해 둘레에서 저절로 일정합니다.

$\mathbb{R}^N$ 안의 다양체에서는 $k = m$인 경우를 [[immersions-and-embeddings|잠김과 매장]]의 (1)에서 보았습니다. 여기서 더한 것은 그 밖의 $k$이고, 그 덕분에 (5)가 나옵니다. 계수가 $m$보다 작은 곳이 있어도 단사일 수는 있지만($t^3$), 계수가 일정하면서 $m$보다 작으면 국소 꼴에서 $u_{k+1}$을 움직여도 값이 그대로이므로 단사일 수 없습니다.

## 증명

:::idea
(1)은 두 번 펴는 것이다. 먼저 $M$ 쪽에서 $F$의 앞쪽 성분 $k$개를 좌표로 삼는다. 계수가 $k$뿐이므로 나머지 성분은 이 $k$개의 좌표로 정해지고, $N$ 쪽에서 그만큼 빼 주면 $0$이 된다.
:::

:::hint
첫 번째로 편 뒤의 사상 $G$의 야코비 행렬은 $\begin{pmatrix} I_k & 0 \\ * & C \end{pmatrix}$ 꼴이다. 계수가 $k$이면 $C$는 무엇인가?
:::

:::proof
**(1).** $k = 0$이면 사상의 미분과 곡선의 속도의 (5)에 의해 $F$는 $p$의 근방에서 상수이고, 두 점을 $0$으로 보내는 아무 차트나 쓰면 된다. $k \ge 1$이라 하자. 그러면 $m, n \ge k \ge 1$이다. $F(U_0) \subseteq V_0$, $U_0 \subseteq O$이고 $x_0(p) = 0$, $y_0(F(p)) = 0$인 차트를 잡고 $f = y_0 \circ F \circ x_0^{-1}$이라 하자. $f$의 야코비 행렬의 계수는 $x_0(U_0)$에서 $k$이다. $0$에서 일차독립인 열 $k$개를 고르고, 그 열들로 만든 $n \times k$ 행렬에서 일차독립인 행 $k$개를 고를 수 있다([[row-rank-equals-column-rank|행 계수와 열 계수]]의 (2)). 좌표의 순서를 바꾸는 것은 차트를 다른 차트로 바꾸는 것이므로, 앞의 $k$행과 앞의 $k$열로 만든 행렬이 $0$에서 가역이라 해도 된다.

$\mathbb{R}^m$의 원소를 $(u', u'')$, $u' \in \mathbb{R}^k$, $\mathbb{R}^n$의 원소를 $(b', b'')$, $b' \in \mathbb{R}^k$으로 나누어 쓰고 $f = (f', f'')$이라 하자. $\theta(u', u'') = (f'(u), u'')$의 $0$에서의 야코비 행렬은
$$
\begin{pmatrix} \partial f'/\partial u' & \partial f'/\partial u'' \\ 0 & I_{m-k} \end{pmatrix}
$$
이고 가역이다. 사상의 미분과 곡선의 속도의 (4)에 의해 $\theta$는 $0$의 어떤 열린 근방에서 $0$을 중심으로 하는 공 $W$ 위로 가는 미분동형이 된다. $G = f \circ \theta^{-1} : W \to \mathbb{R}^n$은 $G(w', w'') = (w', g(w))$ 꼴이고, 그 야코비 행렬은
$$
\begin{pmatrix} I_k & 0 \\ \partial g/\partial w' & \partial g/\partial w'' \end{pmatrix}
$$
이다. 이 행렬의 계수는 $k$에 $\partial g/\partial w''$의 계수를 더한 것이므로 $W$에서 $\partial g/\partial w'' = 0$이다. $(w', w'') \in W$이면 모든 $t \in [0, 1]$에서 $(w', tw'') \in W$이고, $w'$을 정했을 때 이런 $w''$ 전체는 공이므로 그 위에서 $g$는 상수이다([[zero-derivative-on-connected-open-set|연결 열린집합에서 전미분이 0 이면 상수]]의 (1)). 곧 $g(w', w'') = g(w', 0)$이다.

$y_0(V_0)$의 열린 부분집합 $Y = \{(b', b'') \in y_0(V_0) : (b', 0) \in W\}$에서
$$
\psi(b', b'') = (b',\ b'' - g(b', 0))
$$
로 두자. 식 $(c', c'') \to (c', c'' + g(c', 0))$이 역함수이므로 $\psi$는 열린집합 위로 가는 미분동형이다. $u$가 $\theta$를 줄인 근방의 점이고 $w = \theta(u) \in W$이면 $f(u) = G(w) = (w', g(w', 0))$이고, $\lVert (w', 0) \rVert \le \lVert w \rVert$이므로 $f(u) \in Y$이며 $\psi(f(u)) = (w', 0)$이다. 따라서 $x = \theta \circ x_0$과 $y = \psi \circ y_0$을 알맞은 열린집합으로 줄인 것이 구하는 차트이다. $y(F(p)) = \psi(0) = (0, -g(0)) = 0$이다.

**(2).** 차트로 읽은 야코비 행렬에서 일차독립인 열 $r$개와 그 안의 일차독립인 행 $r$개를 고르면 행렬식이 $0$이 아닌 $r \times r$ 행렬을 얻는다. 행렬식은 연속이므로 근방에서도 $0$이 아니고, 그곳의 계수는 $r$ 이상이다. 계수는 $m$과 $n$을 넘지 못한다.

**(3).** (1)의 차트를 $k = m$으로 잡는다. $V' = \{b \in V : (y_1(b), \dots, y_m(b)) \in x(U)\}$는 열린집합이고 $F(U) \subseteq V'$이다. $V'$에서 $\rho(b) = x^{-1}(y_1(b), \dots, y_m(b))$로 두면 된다. $F|_U$는 단사이고 그 역함수는 $\rho$의 제한이므로 연속이다.

**(4).** (i) (1)의 차트에서 $F$는 $u$를 $(u_1, \dots, u_n)$으로 보내므로 $p$의 작은 근방의 상은 $F(p)$의 근방을 포함한다. (ii) 같은 차트에서 $0$의 작은 공의 점 $b$를 $x^{-1}(b_1, \dots, b_n, 0, \dots, 0)$으로 보내는 사상을 $y$와 합성한다. (iii) $G \circ F$가 매끄럽다고 하자. $b \in N$이면 $F(p) = b$인 $p$가 있고, (ii)의 $\sigma$로 $b$의 근방에서 $G = (G \circ F) \circ \sigma$이므로 $G$는 그곳에서 매끄럽다. 거꾸로는 합성이다.

**(5).** $M \ne \emptyset$이고 $k < m$이라 하자. (1)의 차트에서 $0$과, $k + 1$번째 성분만 작은 양수 $\varepsilon$이고 나머지가 $0$인 점은 $x(U)$의 서로 다른 두 점인데 상이 같다. 이것은 단사라는 데 어긋난다. $M = \emptyset$이면 결론은 빈말로 성립한다.

**(6).** $A \subseteq M$이 닫혀 있고 $b \in \overline{F(A)}$라 하자. [[abstract-smooth-manifold|매끄러운 다양체]]의 (3)의 (ii)에 의해 $b$의 열린 근방 $V$로서 $C = \overline{V}$가 콤팩트한 것이 있다. $F^{-1}(C) \cap A$는 콤팩트 집합의 닫힌 부분집합이므로 그 상 $D = F(F^{-1}(C) \cap A)$는 콤팩트하고 $N$에서 닫혀 있다. $b$의 모든 근방은 $V$와의 교집합에서 $F(A)$의 점을 품고 그 점은 $D$에 드므로 $b \in \overline{D} = D \subseteq F(A)$이다. 곧 $F$는 닫힌 사상이다. 단사인 연속 닫힌 사상은 상으로 가는 위상동형사상이다. $M$이 콤팩트하면 $N$의 콤팩트 집합은 닫혀 있고 그 역상은 콤팩트한 $M$의 닫힌 부분집합이므로 $F$는 고유 사상이다.
:::

## 예시와 반례

:::example[곱으로 가는 사영과 그래프]
사영 $M \times N \to N$은 잠수입니다. 매끄러운 $f : M \to N$에서 $p$를 $(p, f(p))$로 보내는 $M \to M \times N$은 첫째 사영이 매끄러운 왼쪽 역이므로 매장이고, $N$이 하우스도르프이므로 상은 닫혀 있습니다.
:::

:::counterexample[한 점에서만 계수가 작은 사상]
$F(t) = t^3$은 $\mathbb{R}$에서 $\mathbb{R}$로 가는 단사이지만 $0$에서 계수가 $0$입니다. $0$의 모든 근방에 계수가 $1$인 점이 있으므로 (1)과 (5)를 쓸 수 없고, $F$는 잠김이 아닙니다.
:::

:::counterexample[단사 잠김이 매장이 아닌 경우]
[[immersions-and-embeddings|잠김과 매장]]의 (4)에 $(-1, \infty)$에서 평면으로 가는 단사 잠김 $t \to (t^2 - 1, t^3 - t)$가 있습니다. $t$가 $-1$로 다가갈 때의 값이 $t = 1$에서의 값 $(0, 0)$으로 다가가므로 상으로 가는 위상동형사상이 아닙니다. 이 사상은 고유 사상도 아닙니다. 콤팩트 집합 $C(0, 1)$의 역상에는 $-1$로 다가가는 점들이 모두 들지만 $-1$은 정의역에 없습니다.
:::

## 확인 질문

:::check[공집합이 아닌 콤팩트한 다양체 $M$에서 $\mathbb{R}^n$, $n \ge 1$으로 가는 잠수가 있는가?]
없습니다. 잠수는 열린 사상이므로 상은 열린집합이고, 콤팩트 집합의 연속 상이므로 닫혀 있기도 합니다. $\mathbb{R}^n$은 연결이므로 상은 $\mathbb{R}^n$ 전체여야 하는데 이것은 콤팩트하지 않습니다.
:::

:::check[(6)에서 고유라는 조건을 연속으로 낮추면 상이 닫혀 있지 않은 매장의 예가 있는가?]
있습니다. 열린구간 $(0, 1)$에서 $\mathbb{R}$로 가는 포함사상은 매장이지만 상이 닫혀 있지 않습니다. $[0, 1]$의 역상이 $(0, 1)$이므로 고유 사상이 아닙니다.
:::
