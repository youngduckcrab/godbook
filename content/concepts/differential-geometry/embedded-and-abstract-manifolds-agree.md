---
title: "ℝᴺ 안의 다양체와의 일치"
title_en: "Agreement with Manifolds in Euclidean Space"
aliases: ["두 다양체 정의의 일치", "옮기기 원리", "두 접공간의 비교", "embedded versus abstract manifolds"]
kind: proposition
field: differential-geometry
msc: ["58A05", "57R40"]
level: grad
summary: "ℝᴺ 안의 매끄러운 다양체로 정의한 것과 추상 다양체로서 ℝᴺ 의 부분다양체인 것이 같음을 증명한다. 매끄러운 사상, 접공간, 미분, 잠김과 정칙값, 접다발, 벡터장의 괄호가 모두 맞아서 앞서 증명한 정리를 옮겨 쓸 수 있다."
requires: [submanifold-of-an-abstract-manifold, tangent-bundle-of-an-abstract-manifold, differential-and-curves, tangent-space-as-derivations, smooth-map-between-abstract-manifolds, abstract-smooth-manifold, smooth-manifold-in-rn, smooth-map-on-a-subset, local-parametrization-of-a-manifold, tangent-space-of-a-manifold, derivative-of-a-map-between-manifolds, immersions-and-embeddings, tangent-bundle-of-a-manifold, tangent-vector-field-on-a-manifold, lie-bracket-on-a-manifold, regular-value-of-a-smooth-map]
proof: full
sources:
  - ref: seri-analysis-on-manifolds
    loc: "Embeddings, submersions and immersions, 3-submanifolds.tex:321–498"
    checked: original
    note: "(1)의 근거인 조각 차트와 부분다양체의 대응이 321–356행이고, 방정식으로 준 집합의 접공간이 463–479행이다. 예시 '구면의 접공간'은 481–498행의 예와 연습문제에 있다."
  - ref: chua-differential-geometry
    loc: "Submanifolds, dg.tex:688–727"
    checked: original
    note: "부분다양체의 정의와 부분다양체가 다양체라는 것을 증명한다."
  - ref: benedetti-differential-topology
    loc: "Remarks 6.2 의 (2), p. 126; p. 127"
    checked: original
    note: "유클리드 공간 안의 다양체가 추상 다양체이고, 그 사이의 매끄러운 사상과 미분동형이 추상 다양체의 정의에도 맞는다고 증명 없이 적는다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
$N$, $N'$은 자연수이고 $\mathbb{R}^N$은 항등사상을 차트로 갖는 [[abstract-smooth-manifold|매끄러운 다양체]]이다. 이 항목에서만 [[smooth-manifold-in-rn|ℝᴺ 안의 매끄러운 다양체]]의 뜻의 다양체를 **ℝᴺ 안의 다양체**라 부르고, $p$에서의 그 [[tangent-space-of-a-manifold|다양체의 접공간]], 곧 $p$를 지나는 곡선의 속도 전체로 정의한 $\mathbb{R}^N$의 부분공간을 $E_pM$으로 쓴다. $T_pM$은 [[tangent-space-as-derivations|도함수로 정의한 접공간]]이다. 부분다양체는 [[submanifold-of-an-abstract-manifold|부분다양체와 잠긴 부분다양체]]의 것이다.

다음이 성립한다.

1. (같은 집합) $M \subseteq \mathbb{R}^N$이 $\mathbb{R}^N$ 안의 $m$차원 다양체인 것은 정확히 $M$이 $\mathbb{R}^N$의 $m$차원 부분다양체일 때이다. 아래에서 $M$은 그런 집합이고 $\iota : M \to \mathbb{R}^N$은 포함사상이며, $P \subseteq \mathbb{R}^{N'}$은 $n$차원의 그런 집합이다. $M$과 $P$에 부분다양체의 구조를 준다.
2. (같은 사상)
   - (i) $f : M \to \mathbb{R}^{N'}$이 [[smooth-map-on-a-subset|부분집합 위의 매끄러운 사상]]인 것은 정확히 다양체 사이의 사상으로서 매끄러울 때이다. $f(M) \subseteq P$이면 $f : M \to P$에서도 그렇다. 미분동형이라는 말도 두 뜻이 같다.
   - (ii) $m \ge 1$이고 $U \subseteq \mathbb{R}^m$이 열린집합일 때, $\psi : U \to M$이 $M$의 [[local-parametrization-of-a-manifold|국소 매개화]]인 것은 정확히 $\psi(U)$가 $M$에서 열려 있고 $\psi^{-1} : \psi(U) \to U$가 $M$의 차트일 때이다.
3. (같은 접공간) $p \in M$이라 하자. $w \in E_pM$을 $g$에서의 값이 $d_pg(w)$인 도함수로 보내는 $\kappa_p : E_pM \to T_pM$은 동형사상이고 그 역은 $d_p\iota$이다. 여기서 $d_pg$는 [[derivative-of-a-map-between-manifolds|다양체 사이의 사상의 미분]]의 (8)의 것이다. $\gamma$가 $p$를 지나는 $M$ 안의 매끄러운 곡선이면 $\kappa_p$는 $\mathbb{R}^N$에서의 미분계수 $\gamma'(0)$을 다양체 안의 곡선의 속도 $\gamma'(0)$으로 보낸다.
4. (같은 미분) $f : M \to P$가 매끄러우면 $\kappa_{f(p)} \circ d_pf = d_pf \circ \kappa_p$이다. 왼쪽의 $d_pf$는 $E_pM \to E_{f(p)}P$인 미분이고 오른쪽은 [[differential-and-curves|사상의 미분과 곡선의 속도]]의 미분이다. 따라서 계수, [[regular-value-of-a-smooth-map|정칙값]]이라는 말과, [[immersions-and-embeddings|잠김과 매장]]의 잠김, 매장이라는 말은 두 뜻이 같다.
5. (같은 접다발과 벡터장)
   - (i) $(p, v)$를 $p \frown d_p\iota(v)$로 보내는 것은 [[tangent-bundle-of-an-abstract-manifold|접다발]] $TM$에서 $\mathbb{R}^{2N}$ 안의 다양체 $\{p \frown w : p \in M,\ w \in E_pM\}$, 곧 앞에서 [[tangent-bundle-of-a-manifold|접벡터의 집합]]이라 부른 것으로 가는 미분동형이다.
   - (ii) $O \subseteq M$이 열린집합이고 $X : O \to \mathbb{R}^N$이 모든 $p$에서 $X(p) \in E_pM$인 사상이면, $X$가 매끄러운 것은 정확히 $p$를 $(p, \kappa_p(X(p)))$로 보내는 $TM$의 단면 $\kappa X$가 매끄러울 때이다. $m \ge 1$이고 $X$, $Y$가 $O$ 위의 [[tangent-vector-field-on-a-manifold|매끄러운 접벡터장]]이면 그 [[lie-bracket-on-a-manifold|리 괄호]]는 모든 $f \in C^\infty(O)$에서
     $$
     \begin{aligned}
     &(\kappa[X, Y])f \\
     &\quad = (\kappa X)\bigl((\kappa Y)f\bigr) \\
     &\qquad - (\kappa Y)\bigl((\kappa X)f\bigr)
     \end{aligned}
     $$
     이다. $s$가 단면일 때 $sf$는 $p$에서의 값이 $s_p(f)$인 함수이다.
6. (옮기기 원리) $Q$가 다양체이고 $F : Q \to \mathbb{R}^N$이 매장이면 $F(Q)$는 $\mathbb{R}^N$ 안의 다양체이고 $F : Q \to F(Q)$는 미분동형이다. 그래서 $\mathbb{R}^N$ 안의 다양체에 대한 정리 가운데 진술이 (2)–(5)의 개념만 쓰고 미분동형으로 옮겨도 그대로인 것은 $Q$에서도 성립한다.
:::

:::english
Give $\mathbb{R}^N$ its standard structure. For a manifold in $\mathbb{R}^N$ in the earlier sense (a set straightened locally by diffeomorphisms of open subsets of $\mathbb{R}^N$) let $E_pM \subseteq \mathbb{R}^N$ be the earlier tangent space of velocities of curves, and $T_pM$ the space of derivations.

1. (Same sets) $M$ is an $m$-dimensional manifold in $\mathbb{R}^N$ exactly when it is an $m$-dimensional submanifold of $\mathbb{R}^N$.
2. (Same maps) Smoothness of maps between such sets, and being a diffeomorphism, have the same meaning in both senses. Local parametrizations are exactly the inverses of charts.
3. (Same tangent spaces) $\kappa_p : E_pM \to T_pM$, $\kappa_p(w)(g) = d_pg(w)$, is an isomorphism with inverse $d_p\iota$, and it respects velocities of curves.
4. (Same differentials) $\kappa_{f(p)} \circ d_pf = d_pf \circ \kappa_p$. Hence rank, regular value, immersion and embedding agree.
5. (Same bundle and fields) $(p, v) \to p \frown d_p\iota(v)$ is a diffeomorphism from $TM$ onto the earlier set of tangent vectors in $\mathbb{R}^{2N}$. Smooth tangent fields correspond to smooth sections, and the earlier Lie bracket acts on functions as the commutator.
6. (Transfer) If $F : Q \to \mathbb{R}^N$ is an embedding, then $F(Q)$ is a manifold in $\mathbb{R}^N$ diffeomorphic to $Q$. So diffeomorphism-invariant theorems about manifolds in $\mathbb{R}^N$ phrased in these notions hold for $Q$.
:::

## 직관

같은 낱말에 정의가 둘 있으면 둘이 같은지부터 확인해야 합니다. 앞의 정의는 $\mathbb{R}^N$ 안의 집합에서 시작했고 접벡터는 $\mathbb{R}^N$의 벡터였습니다. 새 정의는 집합과 차트에서 시작하고 접벡터는 함수를 미분하는 규칙입니다. 이 명제는 앞의 것이 새것의 특별한 경우, 곧 다양체 $\mathbb{R}^N$의 부분다양체인 경우임을 말합니다.

집합이 같다는 것은 거의 말을 바꾸는 일입니다. 둘레의 공간을 펴는 미분동형이 바로 조각 차트이기 때문입니다. 접공간에서는 $\mathbb{R}^N$의 벡터 $w$를 $w$ 방향의 미분으로 바꾸는 사상 $\kappa_p$가 다리를 놓습니다. 거꾸로 도함수에서 벡터를 읽어 내려면 $\mathbb{R}^N$의 좌표 함수 $N$개를 미분해 보면 되고, 그것이 포함사상의 미분입니다.

## 증명

:::idea
(1)에서 구조가 정해지면 나머지는 포함사상 $\iota$가 매장이라는 것과 미분의 연쇄법칙에서 나온다.
:::

:::hint
$w = \gamma'(0)$일 때 $d_p\iota(\kappa_p(w))$를 곡선 $\iota \circ \gamma$로 계산하라.
:::

:::proof
**(1).** $\mathbb{R}^N$의 차트는 $\mathbb{R}^N$의 열린집합 사이의 미분동형이다([[smooth-map-between-abstract-manifolds|다양체 사이의 매끄러운 사상]]의 (4)의 (ii)). 그러므로 $M$을 $m$차원으로 펴는 미분동형은 $k = m$인 $M$의 조각 차트이고, 두 정의는 모든 점에서 이것이 있다는 같은 조건이다.

**(2).** (i) $f$가 부분집합 위의 매끄러운 사상이면 점마다 그 근방의 $\mathbb{R}^N$의 열린집합으로 매끄럽게 연장되고, $f$는 연장과 $\iota$의 합성이므로 다양체 사이의 사상으로서 매끄럽다. 거꾸로는 부분다양체와 잠긴 부분다양체의 (2)의 (ii)의 연장 $\tilde f$가 있다. $P$로 가는 사상은 어느 뜻으로나 $\mathbb{R}^{N'}$으로 가는 사상으로서 매끄러운지로 판정한다. 새 뜻에서는 $P$의 초기 성질이 그것이다. (ii) $M$에서 열린 $V$에 대해 $\psi : U \to V$가 국소 매개화라는 것은 국소 매개화, 그래프, 방정식의 (3)에 의해 매끄러운 미분동형이라는 것이고, (i)과 다양체 사이의 매끄러운 사상의 (4)의 (ii)에 의해 $\psi^{-1}$이 차트라는 것이다.

**(3).** $w \in E_pM$이면 $w = \gamma'(0)$인 곡선 $\gamma$가 있다. (2)에 의해 $\gamma$는 다양체 $M$의 매끄러운 곡선이고, $g \in C^\infty(M)$에서 $\kappa_p(w)(g) = d_pg(\gamma'(0)) = (g \circ \gamma)'(0)$이므로 $\kappa_p(w)$는 그 곡선의 속도이며 도함수이다. 사상의 미분과 곡선의 속도의 (3)의 (i)에 의해
$$
d_p\iota(\kappa_p(w)) = (\iota \circ \gamma)'(0) = w
$$
이다. $\kappa_p$는 선형이고 단사이며 두 공간의 차원이 $m$으로 같으므로 동형사상이고, 역은 $d_p\iota$이다.

**(4).** $w = \gamma'(0) \in E_pM$이면 두 쪽의 $w$에서의 값은 모두 곡선 $f \circ \gamma$의 속도이다. 매장의 나머지 조건인 상으로 가는 위상동형사상이라는 말은 두 뜻에서 같다.

**(5).** (i) $J(p, v) = p \frown d_p\iota(v)$는 접다발의 (2)의 $T\iota$를 $T\mathbb{R}^N$의 차트로 읽은 것이므로 매끄럽고, (3)에 의해 상은 $D = \{p \frown w : p \in M,\ w \in E_pM\}$이며 단사이다. $(U, x)$가 $M$의 조각 차트이고 $x^M$이 그 제한이면, $D$를 $\mathbb{R}^{2N}$의 열린집합 $\{u \frown w : u \in U\}$와 만난 집합에서 $Tx \circ J \circ (Tx^M)^{-1}$은 $u' \frown a$를 $(u', 0) \frown (a, 0)$으로 보낸다. $Tx$는 미분동형이므로 $J$는 잠김이고, 이 열린집합들 위에서 역이 연속이므로 매장이다. 부분다양체와 잠긴 부분다양체의 (3)에 의해 $J$는 부분다양체 $D$로 가는 미분동형이다.

(ii) $J(p, \kappa_p(X(p))) = p \frown X(p)$이므로 (i)에 의해 $\kappa X$가 매끄러운 것과 $X$가 매끄러운 것은 같다. $((\kappa X)f)(p) = d_pf(X(p))$는 다양체 위의 벡터장의 리 괄호의 $Xf$이므로 마지막 식은 그 항목의 (4)이다.

**(6).** 부분다양체와 잠긴 부분다양체의 (3)에 의해 $F(Q)$는 부분다양체이고 $F$는 미분동형이며, (1)에 의해 $\mathbb{R}^N$ 안의 다양체이다. 정리를 $F(Q)$에 쓰고 $F^{-1}$로 옮긴다.
:::

## 예시와 반례

:::example[구면의 접공간]
$z \in \mathbb{S}^n$에서 $E_z\mathbb{S}^n$은 $z$에 수직인 벡터 $w$ 전체입니다. $\kappa_z(w)$는 $g \in C^\infty(\mathbb{S}^n)$을 $g$의 연장을 $w$ 방향으로 미분한 값으로 보냅니다. 연장을 바꾸어도 값이 같은 까닭은 $w$가 구면 안의 곡선의 속도이기 때문입니다. $z$ 방향의 미분이라면 연장에 따라 값이 달라집니다. $g = 1$의 연장 $1$과 $\lVert x \rVert^2$의 $z$ 방향 미분계수는 $0$과 $2$입니다.
:::

:::example[좌표 접벡터]
$\psi$가 $M$의 국소 매개화이고 $x = \psi^{-1}$이면 $\kappa_p(D\psi(u)e_i) = \frac{\partial}{\partial x_i}\big|_p$, $p = \psi(u)$입니다. 두 쪽 모두 곡선 $t \to \psi(u + te_i)$의 $0$에서의 속도입니다.
:::

:::counterexample[옮기기 원리를 쓸 수 없는 말]
"$M$은 $\mathbb{R}^N$에서 유계이다"는 미분동형으로 옮기면 달라집니다. $(0, 1)$과 $\mathbb{R}$는 미분동형이지만 하나만 유계입니다. 곡선의 길이나 가우스 곡률처럼 $\mathbb{R}^N$의 내적을 쓰는 말도 $F$를 무엇으로 잡는지에 따라 달라집니다.
:::

## 확인 질문

:::check[$M \subseteq \mathbb{R}^N$이 다양체이고 $w \in E_pM$일 때 $\kappa_p(w)$가 $\mathbb{R}^N$의 $i$번째 좌표 함수를 $M$으로 제한한 것에 주는 값은 무엇인가?]
$w$의 $i$번째 성분입니다. $d_p\iota(\kappa_p(w)) = w$의 $i$번째 성분을 적은 것입니다.
:::

:::check[$\mathbb{R}$에서 $t$를 $t^3$으로 보내는 사상을 차트로 갖는, 집합 $\mathbb{R}$ 위의 다양체 $R$는 $\mathbb{R}$ 안의 다양체인가?]
아닙니다. 집합은 $\mathbb{R}$이지만 (1)이 주는 구조는 항등사상을 차트로 갖는 것이고, $R$의 구조는 그와 다릅니다. 다만 $R$에서 $\mathbb{R}$로 가는 $t \to t^3$은 미분동형이므로 (6)은 쓸 수 있습니다.
:::
