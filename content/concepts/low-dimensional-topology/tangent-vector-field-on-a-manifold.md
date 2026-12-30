---
title: 다양체 위의 매끄러운 접벡터장
title_en: "Smooth Tangent Vector Fields on Manifolds"
aliases: ["접벡터장의 영점", "접벡터장의 지표", "매개화로 옮긴 벡터장", "smooth tangent vector field", "vector field on a manifold", "index of a tangent vector field"]
kind: definition
field: low-dimensional-topology
msc: ["57R25", "58A05"]
level: undergrad
summary: "다양체의 점마다 그 점의 접벡터를 매끄럽게 정한 것이 매끄러운 접벡터장이다. 매개화로 옮겨 영점의 지표를 정하고, 비퇴화 영점의 지표가 접공간 위의 미분의 행렬식의 부호임을 보인다. 영점이 유한 개인 접벡터장은 지표의 합을 바꾸지 않고 영점을 모두 비퇴화로 고칠 수 있다."
requires: [smooth-manifold-in-rn, tangent-space-of-a-manifold, local-parametrization-of-a-manifold, derivative-of-a-map-between-manifolds, index-of-an-isolated-zero, orthogonal-projection, determinant-and-trace-of-linear-map, compact-space, jacobian-matrix, transpose, positive-definite-matrix, rules-for-k-times-continuously-differentiable-maps, differentiation-rules-in-rn, matrix-in-bases, closed-subset-of-compact, smooth-map-on-a-subset]
proof: full
sources:
  - ref: benedetti-differential-topology
    loc: "14장 첫머리, p. 237; §14.2, p. 238; Lemma 14.3, p. 238–239; Theorem 14.4 의 증명, p. 239–240; Lemma 14.5 와 그 뒤 문단, p. 240; §14.5, p. 241"
    checked: original
    note: "출처는 접다발의 단면으로 접벡터장을 말하고, 국소좌표에서 영점의 부호 sign(det d_0 f_p) 와 고립된 영점의 지표를 정한다. 이 항목은 ℝᴺ 안의 다양체에서 접공간에 값을 갖는 매끄러운 사상으로 정의하고, 매개화로 옮긴 벡터장으로 같은 수를 얻는다. p. 240 은 지표를 셈하는 일이 국소적이어서 전체의 방향이 필요하지 않다고 적는다. (2)가 이것이다. (5)는 Theorem 14.4 의 증명에서 비퇴화 영점만 갖는 가까운 단면으로 바꾸는 걸음을, 영점 둘레의 작은 공에서만 고치는 것으로 바꾸어 쓴 것이다. 예시 '영점이 없는 접벡터장'은 p. 241 의 S¹ 의 벡터장과 같고, 확인 질문 '$M$의 방향을 반대로 바꾸면 영점의 지표는 어떻게 되는가?'의 답은 Lemma 14.5 의 증명에 있다."
  - ref: allcock-shivkumar-differential-topology
    loc: "Definition 2.8.1 과 그 앞 문단, p. 38"
    checked: original
    note: "출처는 좌표 조각에 들어갈 만큼 작은 구면으로 벡터장을 제한해 지표를 정한다."
status: reviewed
review_note: "2026-12-30 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-30
added: 2026-12-30
---

:::statement
다양체는 [[smooth-manifold-in-rn|ℝᴺ 안의 매끄러운 다양체]], 접공간 $T_pM$은 [[tangent-space-of-a-manifold|다양체의 접공간]], 국소 매개화는 [[local-parametrization-of-a-manifold|국소 매개화, 그래프, 방정식]], 매끄러운 사상의 미분 $d_pv$는 [[derivative-of-a-map-between-manifolds|다양체 사이의 사상의 미분]]의 것이다. $\mathbb{R}^m$의 열린집합 위의 벡터장의 고립 영점과 지표 $\operatorname{ind}$, 부호 $\operatorname{sgn}$은 [[index-of-an-isolated-zero|고립 영점의 지표]]의 것이고, $\operatorname{proj}_E$는 [[orthogonal-projection|직교사영]], $\det$는 [[determinant-and-trace-of-linear-map|선형사상의 행렬식과 대각합]]의 것이다. $N$은 자연수, $m$은 $0$ 이상인 정수, $M \subseteq \mathbb{R}^N$은 $m$차원 다양체이다. $M$의 방향은 쓰지 않는다.

**접벡터장.** 매끄러운 사상 $v : M \to \mathbb{R}^N$이 모든 $p \in M$에서 $v(p) \in T_pM$이면 $v$를 $M$ 위의 **매끄러운 접벡터장**(smooth tangent vector field)이라 한다. 연속이기만 하고 같은 조건을 만족하면 연속 접벡터장이라 한다. $v(p) = 0_{\mathbb{R}^N}$인 $p \in M$을 $v$의 **영점**이라 한다. 아래에서 $v$는 $M$ 위의 매끄러운 접벡터장이다.

**매개화로 옮긴 벡터장.** $m \ge 1$이고 $\psi : U \to \mathbb{R}^N$이 $M$의 $m$차원 국소 매개화라 하자. $u \in U$마다 $D\psi(u)$는 단사이고 그 상은 $T_{\psi(u)}M$이므로
$$
D\psi(u)\,v_\psi(u) = v(\psi(u))
$$
인 $v_\psi(u) \in \mathbb{R}^m$이 정확히 하나 있다. 이렇게 정한 $v_\psi : U \to \mathbb{R}^m$을 $v$를 $\psi$로 옮긴 벡터장이라 한다.

**고립 영점과 비퇴화 영점.** $p$가 $v$의 영점이라 하자. $p$를 품고 $M$에서 열린집합이며 $v$의 다른 영점을 품지 않는 $M_0$가 있으면 $p$를 $v$의 **고립 영점**이라 한다. $d_pv : T_pM \to \mathbb{R}^N$이 단사이면 $p$를 $v$의 **비퇴화 영점**이라 한다.

**지표.** $p$가 $v$의 고립 영점이라 하자. $m \ge 1$이면 $\psi(u) = p$인 $M$의 국소 매개화 $\psi$를 잡아
$$
\operatorname{ind}_p(v) = \operatorname{ind}_u(v_\psi)
$$
로 정한다. 아래 (1), (2)에 의해 $u$는 $v_\psi$의 고립 영점이고 이 정수는 $\psi$를 고르는 데 따르지 않는다. $m = 0$이면 $M$의 모든 점이 $v$의 영점이고 $\operatorname{ind}_p(v) = 1$로 정한다. $\operatorname{ind}_p(v)$를 $v$의 $p$에서의 **지표**(index)라 한다.

다음이 성립한다.

1. (옮긴 벡터장) $m \ge 1$이고 $\psi : U \to \mathbb{R}^N$이 $M$의 국소 매개화이면 $v_\psi$는 매끄럽다. $u \in U$가 $v_\psi$의 영점인 것은 정확히 $\psi(u)$가 $v$의 영점일 때이고, 고립 영점인 것도 정확히 $\psi(u)$가 $v$의 고립 영점일 때이다.
2. (지표는 매개화에 따르지 않는다) $m \ge 1$이고 $\psi_1$, $\psi_2$가 $M$의 국소 매개화이며 $\psi_1(u_1) = \psi_2(u_2) = p$가 $v$의 고립 영점이면 $\operatorname{ind}_{u_1}(v_{\psi_1}) = \operatorname{ind}_{u_2}(v_{\psi_2})$이다. $v'$도 매끄러운 접벡터장이고 $p$를 품는 $M$의 어떤 열린집합에서 $v = v'$이면 $\operatorname{ind}_p(v') = \operatorname{ind}_p(v)$이다. $M$이 $\mathbb{R}^N$의 열린집합이면 여기서 정한 고립 영점, 비퇴화 영점, 지표는 앞 항목의 것과 같다.
3. (비퇴화 영점의 지표) $p$가 $v$의 영점이라 하자.
   - (i) 모든 $h \in T_pM$에서 $d_pv(h) \in T_pM$이다. 따라서 $d_pv$를 선형사상 $T_pM \to T_pM$으로 본다.
   - (ii) $m \ge 1$이고 $\psi(u) = p$이면 모든 $h \in \mathbb{R}^m$에서 $d_pv(D\psi(u)h) = D\psi(u)Dv_\psi(u)h$이다.
   - (iii) $m \ge 1$이면, $p$가 비퇴화 영점인 것은 정확히 $\det d_pv \ne 0$일 때이고, 또 정확히 $\det Dv_\psi(u) \ne 0$일 때이다. $p$가 비퇴화 영점이면 고립 영점이고 $\operatorname{ind}_p(v) = \operatorname{sgn} \det d_pv = \operatorname{sgn} \det Dv_\psi(u)$이다.
   - (iv) $m = 0$이면 $M$의 모든 점은 $v$의 고립 영점이자 비퇴화 영점이고 지표는 $1$이다.
4. (영점의 개수) $M$이 [[compact-space|콤팩트]]이고 $v$의 영점이 모두 고립 영점이면 $v$의 영점은 유한 개이다. 특히 영점이 모두 비퇴화이면 유한 개이다.
5. (영점을 비퇴화로 고치기) $v$의 영점이 유한 개이고 $O \subseteq M$이 $v$의 모든 영점을 품고 $M$에서 열린집합이라 하자. 그러면 $M$ 위의 매끄러운 접벡터장 $w$가 있어, $p \in M - O$이면 $w(p) = v(p)$이고, $w$의 영점은 유한 개이며 모두 $O$에 드는 비퇴화 영점이고, $w$의 영점에서의 지표의 합은 $v$의 영점에서의 지표의 합과 같다.
6. (미분동형으로 옮기기) $X \subseteq \mathbb{R}^{N'}$이 다양체이고 $h : M \to X$가 매끄러운 미분동형이면, $p \in M$에서
   $$
   (h_*v)(h(p)) = d_ph(v(p))
   $$
   로 정한 $h_*v : X \to \mathbb{R}^{N'}$은 $X$ 위의 매끄러운 접벡터장이다. $p$가 $v$의 영점, 고립 영점, 비퇴화 영점인 것은 각각 정확히 $h(p)$가 $h_*v$의 영점, 고립 영점, 비퇴화 영점일 때이고, 고립 영점이면 $\operatorname{ind}_{h(p)}(h_*v) = \operatorname{ind}_p(v)$이다.
7. (사영으로 만드는 접벡터장) $F : M \to \mathbb{R}^N$이 매끄러우면 $p$를 $\operatorname{proj}_{T_pM}F(p)$로 보내는 사상은 $M$ 위의 매끄러운 접벡터장이다. 특히 $a \in \mathbb{R}^N$마다
   $$
   v_a(p) = \operatorname{proj}_{T_pM}a
   $$
   로 정한 $v_a$는 매끄러운 접벡터장이다.
8. (부호) $p$가 $v$의 고립 영점이면 $-v$의 고립 영점이고 $\operatorname{ind}_p(-v) = (-1)^m \operatorname{ind}_p(v)$이다.
:::

:::english
A smooth tangent vector field on an $m$-manifold $M \subseteq \mathbb{R}^N$ is a smooth map $v : M \to \mathbb{R}^N$ with $v(p) \in T_pM$ for all $p$. For a local parametrization $\psi$ let $v_\psi$ be the vector field with $D\psi(u)v_\psi(u) = v(\psi(u))$. A zero $p$ is isolated if it is the only zero near $p$, and nondegenerate if $d_pv$ is injective on $T_pM$. The index of an isolated zero $p = \psi(u)$ is $\operatorname{ind}_u(v_\psi)$; for $m = 0$ every point is a zero of index $1$.

1. $v_\psi$ is smooth and its (isolated) zeros correspond to those of $v$.
2. The index does not depend on $\psi$ and depends only on $v$ near $p$.
3. At a zero, $d_pv$ maps $T_pM$ to itself; $p$ is nondegenerate if and only if $\det d_pv \ne 0$, and then it is isolated with index $\operatorname{sgn} \det d_pv$.
4. On a compact manifold a field with only isolated zeros has finitely many.
5. A field with finitely many zeros can be changed inside any open set containing them into one with finitely many, nondegenerate zeros and the same sum of indices.
6. Diffeomorphisms transport tangent fields, preserving zeros, isolatedness, nondegeneracy and indices.
7. If $F : M \to \mathbb{R}^N$ is smooth, projecting $F(p)$ orthogonally to $T_pM$ gives a smooth tangent field; for a constant $a$ it is denoted $v_a$.
8. $\operatorname{ind}_p(-v) = (-1)^m \operatorname{ind}_p(v)$.
:::

## 직관

지구 표면의 바람을 생각해 봅시다. 땅을 파고들거나 하늘로 솟는 바람은 빼고 땅에 붙어 부는 바람만 적으면, 지점마다 그 자리의 땅에 접하는 화살표가 하나씩 놓입니다. 이것이 접벡터장입니다. 접하는 평면은 지점마다 다르게 기울어 있으므로, 화살표를 모두 $\mathbb{R}^3$의 벡터로 적되 그 자리의 접평면에 들어 있는지를 함께 따집니다.

바람이 멎은 곳의 지표는 지도에서 읽습니다. 매개화 $\psi$가 지도이고 $v_\psi$가 지도 위에 옮겨 그린 화살표입니다. 지도가 여러 장이면 같은 곳이 다르게 그려지지만, 앞 항목에서 좌표를 바꾸어도 지표가 같다는 것을 보았으므로 어느 지도에서 읽어도 답이 같습니다. 지도가 거울에 비친 것처럼 뒤집혀 있어도 그렇습니다. 그래서 뫼비우스 띠처럼 방향을 줄 수 없는 다양체에서도 지표를 말할 수 있습니다.

지도를 펴지 않고도 지표를 아는 방법이 있습니다. 영점에서 $v$를 미분하면 접공간에서 접공간으로 가는 선형사상이 나오고, 가역이면 그 행렬식의 부호가 지표입니다((3)). 영점이 아닌 곳에서는 미분이 접공간을 벗어날 수 있으므로, 영점이라는 사실이 꼭 필요합니다.

## 증명

:::idea
$B$가 $D\psi(u)$의 행렬이면 $v_\psi = (B^TB)^{-1}B^T(v \circ \psi)$이다. 이 식이 매끄러움을 주고, 직교사영도 같은 꼴의 식 $B(B^TB)^{-1}B^T$로 적힌다. 지표에 관한 주장은 모두 [[index-of-an-isolated-zero|고립 영점의 지표]]를 $v_\psi$에 쓴 것이다. 영점에서는 $v \circ \psi = D\psi \cdot v_\psi$를 미분할 때 $D\psi$를 미분한 항이 사라진다.
:::

:::hint
$\psi_1 = \psi_2 \circ \kappa$이면 $v_{\psi_2}(\kappa(u))$와 $v_{\psi_1}(u)$ 사이에는 어떤 관계가 있는가?
:::

:::hint
(5)에서 $v_\psi$를 콤팩트 집합 밖에서는 건드리지 않고 고쳤다면, 고친 것을 $M$으로 옮겨 나머지 부분의 $v$와 이어 붙인 것은 왜 매끄러운가?
:::

:::proof
$0$은 그 자리에 맞는 영벡터를 뜻한다.

**(1).** $u \in U$에서 $D\psi(u)$의 [[jacobian-matrix|야코비 행렬]]을 $B(u)$로, 그 [[transpose|전치행렬]]을 $B(u)^T$로 쓴다. $B(u)$의 열은 일차독립이므로 $B(u)^TB(u)$는 양의 정부호이고 가역이다([[positive-definite-matrix|양의 정부호 행렬]]의 (9)와 (6)의 (i)). $B(u)v_\psi(u) = v(\psi(u))$의 양쪽에 $B(u)^T$를 곱하면
$$
\begin{aligned}
&v_\psi(u) \\
&\quad = \bigl(B(u)^TB(u)\bigr)^{-1}B(u)^Tv(\psi(u))
\end{aligned}
$$
이다. $B$의 성분은 매끄럽고 역행렬의 성분도 매끄러우므로([[rules-for-k-times-continuously-differentiable-maps|k번 연속미분가능한 사상의 규칙]]의 (8)) $v_\psi$는 매끄럽다. $D\psi(u)$는 단사이므로 $v_\psi(u) = 0$인 것은 정확히 $v(\psi(u)) = 0$일 때이다. $\psi$는 $U$에서 $M$의 열린집합 $\psi(U)$로의 위상동형사상이므로 고립도 그대로 옮겨진다.

**(2).** $V = \psi_1(U_1) \cap \psi_2(U_2)$라 하고 $\psi_1^{-1}(V)$에서 $\kappa(u) = \psi_2^{-1}(\psi_1(u))$로 둔다. $\kappa$는 $\mathbb{R}^m$의 열린집합 사이의 매끄러운 미분동형이다(국소 매개화, 그래프, 방정식의 (4)). $\psi_1 = \psi_2 \circ \kappa$이므로
$$
\begin{aligned}
&D\psi_2(\kappa(u))\,D\kappa(u)\,v_{\psi_1}(u) \\
&\quad = D\psi_1(u)\,v_{\psi_1}(u) = v(\psi_1(u)) \\
&\quad = D\psi_2(\kappa(u))\,v_{\psi_2}(\kappa(u))
\end{aligned}
$$
이고, $D\psi_2(\kappa(u))$가 단사이므로 $v_{\psi_2}(\kappa(u)) = D\kappa(u)v_{\psi_1}(u)$이다. 고립 영점의 지표의 (3)의 (ii)와 (1)의 (ii)에 의해 두 지표는 같다.

$p$ 근방에서 $v = v'$이면 $u$ 근방에서 $v_\psi = v'_\psi$이므로 고립 영점의 지표의 (1)의 (ii)를 쓴다. $m = 0$이면 모든 지표가 $1$이다. $M$이 $\mathbb{R}^N$의 열린집합이고 공집합이 아니면 $m = N$이고 포함사상 $\psi : M \to \mathbb{R}^N$은 국소 매개화이며 $v_\psi = v$이다. $d_pv = Dv(p) : \mathbb{R}^N \to \mathbb{R}^N$이 단사인 것은 정확히 $\det Dv(p) \ne 0$일 때이므로 비퇴화의 뜻도 같다.

**(3).** $m = 0$이면 $T_pM = \{0\}$이므로 (i)과 비퇴화는 분명하고, $\{p\}$는 $M$에서 열린집합이므로([[smooth-manifold-in-rn|ℝᴺ 안의 매끄러운 다양체]]의 (1)의 (ii)) $p$는 고립 영점이다. 이것이 (iv)이다.

$m \ge 1$이라 하고 $\psi(u) = p$라 하자. $x \in U$에서 $v(\psi(x))$는 $v_\psi(x)$의 $j$번째 성분을 $\partial_j\psi(x)$에 곱해 $j = 1, \dots, m$에서 더한 것이다. $v_\psi(u) = 0$이므로 곱의 미분([[differentiation-rules-in-rn|전미분의 규칙]]의 (4))에서 $\partial_j\psi$를 미분한 항은 $0$이고
$$
D(v \circ \psi)(u)h = D\psi(u)\,Dv_\psi(u)h
$$
이다. 왼쪽은 $d_pv(D\psi(u)h)$이다(다양체 사이의 사상의 미분의 (7)). 이것이 (ii)이고, 오른쪽이 $T_pM$에 들고 $T_pM$의 모든 원소가 $D\psi(u)h$ 꼴이므로 (i)이 성립한다.

(iii) (ii)에 의해 $T_pM$의 기저 $\partial_1\psi(u), \dots, \partial_m\psi(u)$에 관한 $d_pv$의 [[matrix-in-bases|행렬]]은 $[Dv_\psi(u)]$이다. 따라서 $\det d_pv = \det Dv_\psi(u)$이고, $d_pv$가 단사인 것은 정확히 이 수가 $0$이 아닐 때이다(선형사상의 행렬식과 대각합의 (4)). 이때 $u$는 $v_\psi$의 비퇴화 영점이므로 고립 영점의 지표의 (2)에 의해 고립 영점이고 지표는 이 수의 부호이다.

**(4).** $v$의 영점 전체의 집합 $Z$는 $M$에서 닫혀 있으므로 콤팩트이고([[closed-subset-of-compact|콤팩트 공간의 닫힌 부분집합]]의 (2)), 고립이라는 가정에 의해 $Z$의 점마다 그 점만으로 된 집합이 $Z$에서 열린집합이다. 곧 $Z$의 부분공간 위상은 이산위상이고, 콤팩트이므로 $Z$는 유한집합이다([[compact-space|콤팩트 공간]]의 (8)의 (iv)).

**(5).** $m = 0$이면 $w = v$로 둔다. $m \ge 1$이고 $v$의 영점을 $p_1, \dots, p_k$라 하자. 영점은 유한 개이므로 모두 고립 영점이다. 서로 만나지 않는 $\mathbb{R}^N$의 열린집합 $O_1, \dots, O_k$를 $p_i \in O_i$이고 $O_i \cap M \subseteq O$이게 잡고, $\psi_i(0) = p_i$이고 상이 $O_i$에 포함되는 국소 매개화 $\psi_i : U_i \to \mathbb{R}^N$을 잡는다(국소 매개화, 그래프, 방정식의 (6)). 고립 영점의 지표의 (4)를 $v_{\psi_i}$, $0$, $U_i$에 쓰면 $C_i = C(0, r_i) \subseteq U_i$와 매끄러운 벡터장 $w_i : U_i \to \mathbb{R}^m$이 있어, $C_i$ 밖에서 $w_i = v_{\psi_i}$이고, $w_i$의 영점은 유한 개이며 모두 비퇴화이고 그 지표의 합은 $\operatorname{ind}_{p_i}(v)$이다. $C_i$ 밖에 $v_{\psi_i}$의 영점이 없으므로 $w_i$의 영점은 모두 $C_i$에 있다.

$K = \psi_1(C_1) \cup \cdots \cup \psi_k(C_k)$는 콤팩트이므로 $M$에서 닫혀 있다. $w : M \to \mathbb{R}^N$을
$$
\begin{aligned}
&w(\psi_i(u)) = D\psi_i(u)w_i(u) \\
&\qquad (u \in U_i), \\
&w(p) = v(p) \\
&\qquad (p \in M - K)
\end{aligned}
$$
로 정한다. $\psi_i(U_i)$들은 서로 만나지 않고, $u \in U_i$이고 $\psi_i(u) \notin K$이면 $w_i(u) = v_{\psi_i}(u)$이므로 두 줄은 겹치는 곳에서 같다. $\psi_1(U_1), \dots, \psi_k(U_k)$와 $M - K$는 $M$에서 열린집합이고 $M$을 덮는다. $w$는 $M - K$에서 매끄럽고, $\psi_i(U_i)$에서는 매끄러운 사상 $D\psi_i \cdot w_i$와 매끄러운 $\psi_i^{-1}$의 합성이므로 매끄럽다. 따라서 $w$는 매끄러운 접벡터장이고([[smooth-map-on-a-subset|부분집합 위의 매끄러운 사상]]의 (7)) $w_{\psi_i} = w_i$이다. $M - K$에는 $v$의 영점이 없으므로 $w$의 영점은 $w_i$의 영점의 상뿐이고, (3)에 의해 비퇴화이며 지표의 합은 $\operatorname{ind}_{p_1}(v) + \cdots + \operatorname{ind}_{p_k}(v)$이다. $K \subseteq O$이므로 $M - O$에서 $w = v$이다.

**(6).** $H$가 $h$의 $p$ 근방에서의 매끄러운 연장이면 $p$에 가까운 $x \in M$에서 $d_xh(v(x)) = DH(x)v(x)$이므로, $x$를 $d_xh(v(x))$로 보내는 사상은 매끄럽고 $h^{-1}$과 합성한 $h_*v$도 매끄럽다. 값은 $T_{h(p)}X$에 든다. $d_ph$는 동형사상이므로 $p$가 영점인 것은 정확히 $h(p)$가 $h_*v$의 영점일 때이고, $h$는 위상동형사상이므로 고립도 옮겨진다. $m = 0$이면 $X$도 $0$차원이고 (3)의 (iv)로 끝난다.

$m \ge 1$이고 $\psi(u) = p$이면 $h \circ \psi$는 $X$의 국소 매개화이고(국소 매개화, 그래프, 방정식의 (3)), $x \in U$에서
$$
\begin{aligned}
&D(h \circ \psi)(x)\,v_\psi(x) \\
&\quad = d_{\psi(x)}h\bigl(D\psi(x)v_\psi(x)\bigr) \\
&\quad = (h_*v)(h(\psi(x)))
\end{aligned}
$$
이다. 곧 $(h_*v)_{h \circ \psi} = v_\psi$이다. 지표는 정의에 의해 같고, 비퇴화는 (3)의 (iii)에 의해 같다.

**(7).** $m = 0$이면 값이 모두 $0$이다. $m \ge 1$이고 $\psi$가 국소 매개화이면, (1)의 $B(u)$로
$$
\begin{aligned}
&w(u) = B(u)\bigl(B(u)^TB(u)\bigr)^{-1} \\
&\qquad\quad \cdot B(u)^TF(\psi(u))
\end{aligned}
$$
로 둔다. $w(u) \in T_{\psi(u)}M$이고 $B(u)^T\bigl(F(\psi(u)) - w(u)\bigr) = 0$이다. 뒤의 것은 $F(\psi(u)) - w(u)$가 $B(u)$의 모든 열과 직교한다는 뜻이므로 $w(u) = \operatorname{proj}_{T_{\psi(u)}M}F(\psi(u))$이다. $w$는 매끄러우므로 국소 매개화, 그래프, 방정식의 (5)에 의해 주장이 성립한다.

**(8).** $m = 0$이면 양쪽이 $1$이다. $m \ge 1$이면 $(-v)_\psi = -v_\psi$이므로 고립 영점의 지표의 (5)이다.
:::

## 예시와 반례

:::example[구면 위의 두 접벡터장]
$\mathbb{S}^2$에서 $v(x) = (-x_2, x_1, 0)$은 지축 둘레로 도는 바람입니다. 영점은 두 극 $e_3$, $-e_3$이고, 접공간 $\{(h_1, h_2, 0)\}$에서 $d_pv(h) = (-h_2, h_1, 0)$의 행렬식은 $1$입니다. 두 극의 지표는 모두 $1$입니다.

$a = e_3$으로 (7)의 접벡터장을 만들면 $v_a(x) = e_3 - x_3x$이고, 모든 곳에서 북극 쪽을 향합니다. 영점은 역시 두 극입니다. 북극에서 $d_pv_a(h) = -h$, 남극에서 $d_pv_a(h) = h$이므로 행렬식은 둘 다 $1$입니다. 모양이 전혀 다른 두 접벡터장에서 지표의 합이 모두 $2$입니다.
:::

:::example[영점이 없는 접벡터장]
$\mathbb{S}^1$에서 $v(x) = (-x_2, x_1)$은 영점이 없습니다. 이때 영점에 관한 (3)–(5)의 주장은 할 말이 없고, 지표의 합은 공집합 위의 합 $0$입니다.
:::

:::counterexample[영점이 아닌 점에서는 미분이 접공간을 벗어난다]
앞의 $\mathbb{S}^1$ 위의 $v$에서 $p = e_1$, $h = e_2$이면 $d_pv(h) = -e_1$입니다. $T_{e_1}\mathbb{S}^1$은 $e_2$의 실수배 전체이므로 $-e_1$은 여기에 들지 않습니다. $\det d_pv$라는 말은 영점에서만 뜻이 있습니다.
:::

:::counterexample[고립되지 않은 영점]
$\mathbb{S}^2$에서 $v(x) = (-x_2x_3, x_1x_3, 0)$은 매끄러운 접벡터장이고 영점은 두 극과 적도 전체입니다. 두 극은 고립 영점이지만 적도의 점은 아니므로 지표를 말할 수 없습니다. 영점이 무한히 많다는 것은 (4)의 가정이 깨졌다는 뜻이기도 합니다.
:::

## 확인 질문

:::check[$M$의 방향을 반대로 바꾸면 영점의 지표는 어떻게 되는가?]
그대로입니다. 지표를 정할 때 $M$의 방향을 쓰지 않았습니다. $\det d_pv$도 $T_pM$에서 자기 자신으로 가는 선형사상의 행렬식이라 기저를 고르는 데 따르지 않습니다.
:::

:::check[$0$차원 다양체 $M = \{p, q\}$ 위의 접벡터장은 몇 개이고 지표의 합은 얼마인가?]
접공간이 모두 $\{0\}$이므로 접벡터장은 값이 모두 영벡터인 것 하나뿐입니다. 두 점이 모두 영점이고 지표는 각각 $1$이므로 합은 $2$입니다.
:::
