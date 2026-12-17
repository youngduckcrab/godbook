---
title: 함자성과 동형 불변성
title_en: Functoriality and Isomorphism Invariance of Simplicial Homology
aliases: [단체 호몰로지의 함자성, 호몰로지의 동형 불변성, 꼭짓점 순서와 무관함, functoriality of simplicial homology, invariance under simplicial isomorphism, homology does not depend on vertex order]
kind: theorem
proof: full
field: algebraic-topology
msc: ["55U10", "55N10"]
level: undergrad
summary: "항등 단체 사상은 항등 사슬 사상을, 단체 사상의 합성은 사슬 사상의 합성을 유도하므로 호몰로지 위의 유도 사상도 그렇다. 따라서 단체 동형사상은 모든 차원에서 호몰로지의 동형사상을 유도하고, 동형인 두 단체 복합체는 베티 수, 꼬임 계수, 오일러 지표가 같다. 특히 꼭짓점의 이름을 단사 함수로 바꾸어도, 크기순을 지키지 않아도 호몰로지는 동형이다."
requires: [function, function-composition, inverse-function, image-and-preimage, module, module-homomorphism, free-module-on-a-finite-set, euclidean-domain, torsion-free-finitely-generated-module-is-free, abstract-simplicial-complex, subcomplex-and-skeleton, simplicial-complex-examples, ordered-simplex-symbol, simplicial-map, chain-group, boundary-map, simplicial-homology, homology-of-small-complexes, betti-numbers-and-torsion-coefficients, euler-characteristic-of-a-complex, chain-map-and-induced-map, chain-map-of-a-simplicial-map]
sources:
  - ref: postol-algebraic-topology-for-data-scientists
    loc: "4.1.5 Homomorphisms Induced by Simplicial Maps 소절, Theorem 4.1.18, p. 63 (postol.txt:3226–3230); 4.1.6 Topological Invariance 소절, p. 64 (postol.txt:3253–3257); 4.1.7 소절, Theorem 4.1.32 뒤 문단, p. 69 (postol.txt:3484–3486)"
    checked: original
    note: "출처 Theorem 4.1.18 은 항등 단체 사상 i : K → K 의 i∗ 가 모든 p 에서 항등 준동형이고, 단체 사상 f : K → L, g : L → M 에서 (gf)∗ = g∗f∗ 라고 진술하며, 이것이 호몰로지를 함자로 만든다고 적는다(3226–3230). 이 항목의 (1)과 (2)이고, 출처의 f∗ 는 이 항목의 H_p(f#) 이다. 4.1.6 소절은 역사상을 갖는 단체 사상이 있는 두 단체 복합체는 같은 호몰로지 군을 갖는다는 것을 이미 안다고 적는다(3257). 이 항목의 (3)이다. 같은 소절 첫머리는 호몰로지 군이 같다고 해서 두 공간이 위상동형인 것은 아니라고 적고(3253–3256), 반례 '호몰로지가 같아도 동형이 아닌 두 복합체' 가 같은 방향의 주의이다. 4.1.7 소절은 대척 사상의 차수를 설명하며 ℝ^{n+1} 의 좌표 하나에 −1 을 곱하는 반사의 차수가 −1 이라고 적는다(3484–3486). 예시 '삼각형의 둘레를 돌리는 사상과 뒤집는 사상' 에서 뒤집는 사상이 1번째 호몰로지에 −1 배를 유도하는 것이 같은 발상이다."
  - ref: robins-algebraic-topology
    loc: "Basic properties of homology groups 소절, arxiv_version.tex:460–462"
    checked: original
    note: "출처는 'Homology is a functor' 라 적고, 한 단체 복합체에서 다른 단체 복합체로 가는 연속함수 f 가 경계 사상과 교환되는 f_♯ 과 호몰로지 위의 f_* 를 유도한다고 설명한다(460). 바로 다음 항목(462)은 호모토피 동치인 두 공간의 호몰로지 군이 동형이고 이것이 위의 함자성으로 보여진다고 적는다. 이 항목은 연속함수가 아니라 단체 사상에 대하여 (1)–(3)을 진술하고 증명한다."
status: reviewed
added: 2026-12-17
updated: 2026-12-17
review_note: "2026-12-17 자기 검토와 지휘자 확인. Postol Def 4.1.20 의 빠진 f(v0) 를 원문으로, 퇴화 경우의 부호 상쇄와 꼭짓점 이름 바꾸기 예를 다시 계산"
---

:::statement
단체 복합체, $V(K)$, $K^{(p)}$는 [[abstract-simplicial-complex|단체 복합체]]의 것이고, 부분 복합체는 [[subcomplex-and-skeleton|부분 복합체와 뼈대]]의 것이다. 단체 사상, 단체 동형사상, 동형인 두 단체 복합체, 단사인 $h : V(K) \to \mathbb{Z}$로 만든 $h(K)$는 [[simplicial-map|단체 사상]]의 것이다. 항등함수 $i_A$와 역함수는 [[inverse-function|역관계와 역함수]]의 것이다. $R$는 [[module|가군]]의 뜻에서 단위원을 갖는 가환환이고, 동형사상과 $\cong$은 [[module-homomorphism|가군 준동형과 동형사상]]의 것이다. $e_x$와 영으로 넓히기 $j_{Y,X}$는 [[free-module-on-a-finite-set|유한집합 위의 자유 가군]]의 것, 사슬군 $C_p(K; R)$는 [[chain-group|사슬군]]의 것, 꼭짓점 열과 방향 기호 $[w_0, \dots, w_p]_K$는 [[ordered-simplex-symbol|꼭짓점 열과 방향 기호]]의 것, $H_p(K; R)$는 [[simplicial-homology|단체 호몰로지]]의 것이다. 항등 사슬 사상 $i_C$, 사슬 사상의 합성, 사슬 동형사상과 그 역 $f^{-1}$, 유도 사상 $H_p(f)$는 [[chain-map-and-induced-map|사슬 사상과 유도 사상]]의 것이다. 사슬 복합체 $C(K; R)$와 단체 사상 $f$가 유도하는 사슬 사상 $f_\#$는 [[chain-map-of-a-simplicial-map|단체 사상이 유도하는 사슬 사상]]의 것이다. 베티 수 $b_p(K; D)$와 꼬임 계수는 [[betti-numbers-and-torsion-coefficients|베티 수와 꼬임 계수]]의 것이고, 오일러 지표는 [[euler-characteristic-of-a-complex|오일러 지표]]의 것이다.

다음이 성립한다. 아래에서 $K$, $L$, $M$은 단체 복합체이고 $p$는 정수이다.

1. (항등) $V(K)$ 위의 항등함수 $i_{V(K)}$는 $K$에서 $K$로의 단체 사상이고, $(i_{V(K)})_\# = i_{C(K; R)}$이다. 따라서 $H_p((i_{V(K)})_\#)$는 $H_p(K; R)$ 위의 항등함수이다.
2. (합성) $f : K \to L$과 $g : L \to M$이 단체 사상이면
   $$
   (g \circ f)_\# = g_\# \circ f_\#
   $$
   이고, 따라서
   $$
   \begin{aligned}
   &H_p((g \circ f)_\#) \\
   &\quad = H_p(g_\#) \circ H_p(f_\#)
   \end{aligned}
   $$
   이다. 특히 $K'$이 $K$의 부분 복합체이면 $f$의 $V(K')$으로의 제한 $f|_{V(K')} : K' \to L$에서 $((f|_{V(K')})_\#)_p = (f_\#)_p \circ j_{K'^{(p)}, K^{(p)}}$이다.
3. (동형 불변성) $f : K \to L$이 단체 동형사상이면 $f_\#$는 사슬 동형사상이고 $(f_\#)^{-1} = (f^{-1})_\#$이다. $H_p(f_\#) : H_p(K; R) \to H_p(L; R)$는 동형사상이고 그 역함수는 $H_p((f^{-1})_\#)$이다. 따라서 $K$와 $L$이 동형이면 모든 정수 $p$와 모든 $R$에서 $H_p(K; R) \cong H_p(L; R)$이다.
4. (동형인 복합체에서 같은 수) $K$와 $L$이 동형이라 하자.
   - (i) $K$의 오일러 지표와 $L$의 오일러 지표는 같다.
   - (ii) $D$가 [[euclidean-domain|유클리드 정역]]이면 모든 정수 $p$에서 $b_p(K; D) = b_p(L; D)$이다.
   - (iii) 모든 정수 $p$에서 $K$의 차원 $p$의 꼬임 계수의 열과 $L$의 차원 $p$의 꼬임 계수의 열은 같다.
5. (꼭짓점의 이름과 순서) $h : V(K) \to \mathbb{Z}$가 단사이고, 공역을 $h(V(K))$로 둔 $h$를 단체 동형사상 $h : K \to h(K)$로 보자. 그러면 $p \ge 0$, $\sigma \in K^{(p)}$와 $\sigma$의 모든 꼭짓점 열 $w$에서
   $$
   \begin{aligned}
   &(h_\#)_p([w_0, \dots, w_p]_K) \\
   &\quad = [h(w_0), \dots, h(w_p)]_{h(K)}
   \end{aligned}
   $$
   이고, 모든 정수 $p$에서 $H_p(h_\#) : H_p(K; R) \to H_p(h(K); R)$는 동형사상이다. $K$와 $h(K)$에서 (4)의 수들은 같다. $h$가 크기순을 지키면, 곧 $x < y$인 모든 $x, y \in V(K)$에서 $h(x) < h(y)$이면, 모든 $p \ge 0$과 $\sigma \in K^{(p)}$에서 $(h_\#)_p(e_\sigma) = e_{h(\sigma)}$이다. 특히 정수 $c$에 대하여 모든 꼭짓점에 $c$를 더하는 함수는 그렇다.
:::

:::english
Simplicial complexes, $V(K)$ and $K^{(p)}$ are as in the entry on simplicial complexes, and subcomplexes as in the entry on subcomplexes and skeleta. Simplicial maps, simplicial isomorphisms, isomorphic simplicial complexes, and $h(K)$ for an injective $h : V(K) \to \mathbb{Z}$ are as in the entry on simplicial maps. Identity functions $i_A$ and inverse functions are as in the entry on inverse relations and functions. $R$ is a commutative ring with identity in the sense of the entry on modules, and isomorphisms and $\cong$ are as in the entry on module homomorphisms. $e_x$ and the extension by zero $j_{Y,X}$ are as in the entry on free modules on a finite set, chain groups $C_p(K; R)$ as in the entry on chain groups, vertex sequences and orientation symbols $[w_0, \dots, w_p]_K$ as in the entry on vertex sequences and orientation symbols, and $H_p(K; R)$ as in the entry on simplicial homology. The identity chain map $i_C$, composition of chain maps, chain isomorphisms and their inverses $f^{-1}$, and induced maps $H_p(f)$ are as in the entry on chain maps. The chain complex $C(K; R)$ and the chain map $f_\#$ induced by a simplicial map $f$ are as in the entry on the chain map induced by a simplicial map. Betti numbers $b_p(K; D)$ and torsion coefficients are as in the entry on Betti numbers and torsion coefficients, and the Euler characteristic as in the entry on the Euler characteristic.

The following hold. Below, $K$, $L$, $M$ are simplicial complexes and $p$ is an integer.

1. (Identity) The identity function $i_{V(K)}$ on $V(K)$ is a simplicial map from $K$ to $K$, and $(i_{V(K)})_\# = i_{C(K; R)}$. Hence $H_p((i_{V(K)})_\#)$ is the identity function on $H_p(K; R)$.
2. (Composition) If $f : K \to L$ and $g : L \to M$ are simplicial maps, then
   $$
   (g \circ f)_\# = g_\# \circ f_\#,
   $$
   and hence
   $$
   \begin{aligned}
   &H_p((g \circ f)_\#) \\
   &\quad = H_p(g_\#) \circ H_p(f_\#).
   \end{aligned}
   $$
   In particular, if $K'$ is a subcomplex of $K$, then the restriction $f|_{V(K')} : K' \to L$ of $f$ to $V(K')$ satisfies $((f|_{V(K')})_\#)_p = (f_\#)_p \circ j_{K'^{(p)}, K^{(p)}}$.
3. (Isomorphism invariance) If $f : K \to L$ is a simplicial isomorphism, then $f_\#$ is a chain isomorphism and $(f_\#)^{-1} = (f^{-1})_\#$. $H_p(f_\#) : H_p(K; R) \to H_p(L; R)$ is an isomorphism with inverse $H_p((f^{-1})_\#)$. Hence if $K$ and $L$ are isomorphic, then $H_p(K; R) \cong H_p(L; R)$ for every integer $p$ and every $R$.
4. (Numbers that agree for isomorphic complexes) Let $K$ and $L$ be isomorphic.
   - (i) The Euler characteristics of $K$ and $L$ are equal.
   - (ii) If $D$ is a Euclidean domain, then $b_p(K; D) = b_p(L; D)$ for every integer $p$.
   - (iii) For every integer $p$, the sequence of torsion coefficients of $K$ in dimension $p$ equals that of $L$.
5. (Names and order of vertices) Let $h : V(K) \to \mathbb{Z}$ be injective, and regard $h$ with codomain $h(V(K))$ as the simplicial isomorphism $h : K \to h(K)$. Then for $p \ge 0$, $\sigma \in K^{(p)}$ and every vertex sequence $w$ of $\sigma$,
   $$
   \begin{aligned}
   &(h_\#)_p([w_0, \dots, w_p]_K) \\
   &\quad = [h(w_0), \dots, h(w_p)]_{h(K)},
   \end{aligned}
   $$
   and $H_p(h_\#) : H_p(K; R) \to H_p(h(K); R)$ is an isomorphism for every integer $p$. The numbers in (4) agree for $K$ and $h(K)$. If $h$ preserves the order, that is, $h(x) < h(y)$ for all $x, y \in V(K)$ with $x < y$, then $(h_\#)_p(e_\sigma) = e_{h(\sigma)}$ for all $p \ge 0$ and $\sigma \in K^{(p)}$. In particular, this holds for the function adding an integer $c$ to every vertex.
:::

## 직관

호몰로지는 복합체마다 가군을 주고, 단체 사상마다 그 가군 사이의 준동형을 줍니다. (1)과 (2)는 이 대응이 아무것도 안 하는 사상을 아무것도 안 하는 준동형으로, 이어 붙인 사상을 이어 붙인 준동형으로 보낸다는 것입니다. 이런 성질을 함자성(functoriality)이라 부릅니다.

이 두 성질만으로 (3)이 따라 나옵니다. 단체 동형사상 $f$에는 되돌아가는 단체 사상 $f^{-1}$이 있고 $f^{-1} \circ f$와 $f \circ f^{-1}$은 항등이므로, 유도 사상도 서로를 되돌려 동형사상이 됩니다. 그러니 동형인 두 복합체는 호몰로지로 구별되지 않고, 호몰로지에서 읽는 베티 수와 꼬임 계수도 같습니다. 오일러 지표는 단체의 개수에서 읽으므로 더 직접적으로 같습니다.

(5)는 이 사이트의 정의가 꼭짓점을 정수로 두고 방향 기호를 크기순에 맞춘 데서 생길 수 있는 걱정에 답합니다. 꼭짓점의 이름을 아무 단사 함수로 바꾸어도, 그래서 크기순이 뒤섞여도 호몰로지는 동형으로 남습니다. 달라지는 것은 기저 $e_\sigma$가 $e_{h(\sigma)}$로 가는지 $-e_{h(\sigma)}$로 가는지의 부호뿐이고, 그 부호는 $h_\#$가 대신 맞춰 줍니다.

## 증명

:::idea
(1)과 (2)는 기저 $e_\sigma$에서 두 사슬 사상의 값을 견준다. (2)의 핵심은 $g \circ f$가 $\sigma$에서 퇴화하는 것이 $f$가 $\sigma$에서 퇴화하거나 $g$가 $f(\sigma)$에서 퇴화하는 것과 같다는 단체 사상의 (3)이다. (3)은 (1), (2)를 $f^{-1} \circ f$와 $f \circ f^{-1}$에 쓴 것이고, (4)와 (5)는 (3)의 따름이다.
:::

:::proof
아래에서 단체 사상이 유도하는 사슬 사상의 (4)에 의해 $f_\#$, $g_\#$ 등은 모두 사슬 사상이다. 두 사슬 사상이 같다는 것은 모든 $p$에서 성분이 같다는 것이고, 성분은 $R$-준동형이므로 [[chain-group|사슬군]]의 (4)의 마지막 문장에 의해 모든 $\sigma \in K^{(p)}$에서 $e_\sigma$에서의 값이 같음을 보이면 된다. $p < 0$이면 $K^{(p)} = \emptyset$이므로 이 조건은 저절로 성립한다. 아래에서 $p \ge 0$, $\sigma \in K^{(p)}$이고 $u$는 $\sigma$의 크기순 꼭짓점 열이다.

**(1)** [[simplicial-map|단체 사상]]의 (3)에 의해 $i_{V(K)}$는 단체 사상이다. $i_{V(K)}$는 단사이므로 $\sigma$에서 퇴화하지 않고, [[ordered-simplex-symbol|꼭짓점 열과 방향 기호]]의 (1)에 의해 $((i_{V(K)})_\#)_p(e_\sigma) = [u_0, \dots, u_p]_K = e_\sigma$이다. 이것은 $i_{C_p(K; R)}(e_\sigma)$이므로 $(i_{V(K)})_\# = i_{C(K; R)}$이다. [[chain-map-and-induced-map|사슬 사상과 유도 사상]]의 (3)에 의해 $H_p(i_{C(K; R)})$는 $H_p(C(K; R))$ 위의 항등함수이고, [[chain-map-of-a-simplicial-map|단체 사상이 유도하는 사슬 사상]]의 (1)에 의해 이것은 $H_p(K; R)$ 위의 항등함수이다.

**(2)** 단체 사상의 (3)에 의해 $g \circ f$는 단체 사상이다. 세 경우로 나눈다.

- $g \circ f$가 $\sigma$에서 퇴화하지 않는 경우. 단체 사상의 (3)에 의해 $f$는 $\sigma$에서, $g$는 $f(\sigma)$에서 퇴화하지 않는다. 정의에 의해 $(f_\#)_p(e_\sigma) = [f \circ u]_L$이고, 단체 사상의 (4)의 (i)에 의해 $f \circ u$는 $f(\sigma) \in L^{(p)}$의 꼭짓점 열이다. 단체 사상이 유도하는 사슬 사상의 (2)를 $g$, $f(\sigma)$, 꼭짓점 열 $f \circ u$에 쓰면 $(g_\#)_p([f \circ u]_L) = [g \circ f \circ u]_M$이고, 이것은 정의에 의해 $((g \circ f)_\#)_p(e_\sigma)$이다.
- $f$가 $\sigma$에서 퇴화하는 경우. 단체 사상의 (3)에 의해 $g \circ f$도 $\sigma$에서 퇴화하므로 $((g \circ f)_\#)_p(e_\sigma) = 0$이고, $(g_\#)_p((f_\#)_p(e_\sigma)) = (g_\#)_p(0) = 0$이다.
- $f$는 $\sigma$에서 퇴화하지 않고 $g$가 $f(\sigma)$에서 퇴화하는 경우. 단체 사상의 (3)에 의해 $g \circ f$는 $\sigma$에서 퇴화하므로 왼쪽은 $0$이다. 오른쪽은 $(g_\#)_p([f \circ u]_L)$이고, 단체 사상이 유도하는 사슬 사상의 (2)에 의해 $g$가 $f(\sigma)$에서 퇴화하므로 $0$이다.

단체 사상의 (3)에 의해 세 경우가 모든 경우를 덮으므로 모든 $p$에서 $((g \circ f)_\#)_p = (g_\#)_p \circ (f_\#)_p$이고, 이것은 사슬 사상의 합성의 정의에 의해 $(g \circ f)_\# = g_\# \circ f_\#$이다. 사슬 사상과 유도 사상의 (3)과 단체 사상이 유도하는 사슬 사상의 (1)에 의해 유도 사상에 대한 식이 따른다. 마지막 문장은 $\iota : V(K') \to V(K)$가 포함 함수일 때 함수로서 $f|_{V(K')} = f \circ \iota$이므로, 지금의 식과 단체 사상이 유도하는 사슬 사상의 (6)의 (i)에서 따른다.

**(3)** 단체 동형사상의 정의에 의해 $f^{-1}$은 $L$에서 $K$로의 단체 사상이고, [[inverse-function|역관계와 역함수]]에 의해 $f^{-1} \circ f = i_{V(K)}$, $f \circ f^{-1} = i_{V(L)}$이다. (2)와 (1)에 의해
$$
\begin{aligned}
(f^{-1})_\# \circ f_\# &= i_{C(K; R)}, \\
f_\# \circ (f^{-1})_\# &= i_{C(L; R)}
\end{aligned}
$$
이다. 따라서 모든 $p$에서 $R$-준동형 $(f_\#)_p$와 $((f^{-1})_\#)_p$는 서로의 역이고, [[module-homomorphism|가군 준동형과 동형사상]]의 (4)의 (ii)에 의해 $(f_\#)_p$는 동형사상이며 $(f_\#)_p^{-1} = ((f^{-1})_\#)_p$이다. 곧 $f_\#$는 사슬 동형사상이고 $(f_\#)^{-1} = (f^{-1})_\#$이다. 사슬 사상과 유도 사상의 (5)에 의해 $H_p(f_\#)$는 동형사상이고 그 역함수는 $H_p((f^{-1})_\#)$이다(단체 사상이 유도하는 사슬 사상의 (1)에 의해 정의역과 공역은 $H_p(K; R)$, $H_p(L; R)$이다). 마지막 문장은 동형의 정의에서 단체 동형사상 $f$를 잡아 앞의 것을 쓴 것이다.

**(4)** $f : K \to L$을 단체 동형사상이라 하자. (i) 단체 사상의 (5)에 의해 $|V(K)| = |V(L)|$이고, 모든 정수 $p$에서 $K^{(p)} \to L^{(p)}$의 전단사가 있으므로 $|K^{(p)}| = |L^{(p)}|$이다. 오일러 지표의 정의의 합은 $N = |V(K)| = |V(L)|$과 이 개수들로만 정해지므로 두 오일러 지표는 같다. (ii) (3)에 의해 $H_p(K; D) \cong H_p(L; D)$이고, 베티 수의 정의는 이 가군의 자유 계수이므로 [[torsion-free-finitely-generated-module-is-free|꼬임 없는 유한생성 가군은 자유]]의 (2)의 마지막 문장에 의해 두 베티 수는 같다. (iii) (3)을 $R = \mathbb{Z}$에 쓰면 $H_p(K) \cong H_p(L)$이므로 [[betti-numbers-and-torsion-coefficients|베티 수와 꼬임 계수]]의 (4)를 $q = p$에 쓰면 두 꼬임 계수의 열은 같다.

**(5)** 단체 사상의 (8)에 의해 $h(K)$는 단체 복합체이고 $h : K \to h(K)$는 단체 동형사상이다. $h$는 단사이므로 어느 단체에서도 퇴화하지 않고, 단체 사상이 유도하는 사슬 사상의 (2)에 의해 첫 등식이 성립한다. 나머지 둘째, 셋째 문장은 (3), (4)이다. $h$가 크기순을 지키면 $h \circ u$는 $h(\sigma)$의 꼭짓점 열로서 $i < j$이면 $h(u_i) < h(u_j)$이므로, 꼭짓점 열과 방향 기호의 (1)에 의해 $h(\sigma)$의 크기순 꼭짓점 열이고 $(h_\#)_p(e_\sigma) = [h \circ u]_{h(K)} = e_{h(\sigma)}$이다. $x < y$이면 $x + c < y + c$이므로 $c$를 더하는 함수는 단사이고 크기순을 지킨다.
:::

## 예시와 반례

:::example[삼각형의 둘레를 돌리는 사상과 뒤집는 사상]
$P$를 $\{0, 1, 2\}$ 위의 단체의 둘레, $z = e_{\{0,1\}} - e_{\{0,2\}} + e_{\{1,2\}}$를 [[homology-of-small-complexes|작은 복합체의 호몰로지]]의 $1$-순환이라 합시다. $r(0) = 1$, $r(1) = 2$, $r(2) = 0$인 $r$와 $s(0) = 1$, $s(1) = 0$, $s(2) = 2$인 $s$는 둘 다 $\{0, 1, 2\}$ 위의 전단사이고 변을 변으로 보내므로(역함수도 그렇다) $P$에서 $P$로의 단체 동형사상입니다. 정의에 의해
$$
\begin{aligned}
(r_\#)_1(e_{\{0,1\}}) &= [1, 2] = e_{\{1,2\}}, \\
(r_\#)_1(e_{\{0,2\}}) &= [1, 0] = -e_{\{0,1\}}, \\
(r_\#)_1(e_{\{1,2\}}) &= [2, 0] = -e_{\{0,2\}}
\end{aligned}
$$
이므로 $(r_\#)_1(z) = e_{\{1,2\}} + e_{\{0,1\}} - e_{\{0,2\}} = z$입니다. 같은 계산으로 $(s_\#)_1$은 $e_{\{0,1\}}$을 $-e_{\{0,1\}}$로, $e_{\{0,2\}}$를 $e_{\{1,2\}}$로, $e_{\{1,2\}}$를 $e_{\{0,2\}}$로 보내므로 $(s_\#)_1(z) = -z$입니다. 작은 복합체의 호몰로지의 (5)에 의해 $H_1(P; \mathbb{Z})$의 원소는 모두 $nz + B_1(P)$ 꼴이므로, $H_1(r_\#)$는 항등함수이고 $H_1(s_\#)$는 모든 원소를 그 반대 원소로 보냅니다. 둘 다 (3)대로 동형사상이지만 같은 사상은 아닙니다. $r$는 (5)의 $h$로서 꼭짓점 $0, 1, 2$를 $1, 2, 0$으로 옮긴 것이기도 하고, $r(P) = P$입니다.
:::

:::counterexample[꼭짓점에서 전단사인 단체 사상이 호몰로지의 동형사상을 유도하지 않는 예]
$T$를 $\{0, 1, 2\}$ 위의 꽉 찬 단체, $P$를 그 둘레라 하면 $P$는 $T$의 부분 복합체이고, $\{0, 1, 2\}$ 위의 항등함수 $\iota$는 $P$에서 $T$로의 단체 사상입니다. $\iota$는 꼭짓점 위에서 전단사이지만 그 역함수는 $T$의 단체 $\{0, 1, 2\}$를 $P$에 없는 집합으로 보내므로 $T$에서 $P$로의 단체 사상이 아니고, 따라서 $\iota$는 단체 동형사상이 아닙니다. 작은 복합체의 호몰로지의 (4), (5)에 의해 $H_1(P) \cong \mathbb{Z}$이고 $H_1(T)$는 영가군이므로, $H_1(\iota_\#)$는 단사가 아닙니다. 사슬 수준에서는 단체 사상이 유도하는 사슬 사상의 (6)의 (i)에 의해 모든 $(\iota_\#)_p$가 영으로 넓히기라서 단사인데도 그렇습니다. 실제로 $(\iota_\#)_1(z) = z = \partial_2(e_{\{0,1,2\}})$는 $T$의 $1$-경계입니다.
:::

:::counterexample[호몰로지가 같아도 동형이 아닌 두 복합체]
(4)의 역은 성립하지 않습니다. 점 복합체 $\{\{0\}\}$과 $\{0, 1\}$ 위의 꽉 찬 단체 $E$는 작은 복합체의 호몰로지의 (2), (3)에 의해 모든 $R$에서 $H_0 \cong R$이고 다른 $H_p$는 영가군이어서, 베티 수와 꼬임 계수가 모두 같습니다. 오일러 지표도 $1$과 $2 - 1 = 1$로 같습니다. 그러나 꼭짓점의 개수가 $1$과 $2$로 달라서, [[simplicial-map|단체 사상]]의 (5)에 의해 두 복합체는 동형이 아닙니다.
:::

## 확인 질문

:::check[꼭짓점 $0, 1, 2$를 $2, 0, 1$로 옮기는 $h$에서 $(h_\#)_1(e_{\{0,1\}})$은?]
(5)의 등식에 의해 $[h(0), h(1)] = [2, 0] = -e_{\{0,2\}}$입니다. $h$는 $0 < 1$인데 $h(0) = 2 > h(1) = 0$이어서 크기순을 지키지 않으므로 부호가 바뀝니다. 같은 $h$에서 $(h_\#)_2(e_{\{0,1,2\}}) = [2, 0, 1]$이고, $(2, 0, 1)$의 자리 치환은 길이 $3$인 순환치환이어서 짝치환이므로 이것은 $e_{\{0,1,2\}}$입니다.
:::

:::check[단체 사상 $f : K \to L$, $g : L \to K$가 $g \circ f = i_{V(K)}$를 만족하면 $H_p(f_\#)$에 대해 무엇을 알 수 있는가?]
(1), (2)에 의해 $H_p(g_\#) \circ H_p(f_\#)$는 $H_p(K; R)$ 위의 항등함수입니다. 그러므로 $H_p(f_\#)$는 단사이고 $H_p(g_\#)$는 전사입니다.
:::

:::check[(2)의 증명에서 세 경우가 모든 경우를 덮는 까닭은?]
$f$가 $\sigma$에서 퇴화하거나 퇴화하지 않고, 퇴화하지 않을 때는 $g$가 $f(\sigma)$에서 퇴화하거나 퇴화하지 않습니다. 이 가운데 $f$와 $g$가 둘 다 퇴화하지 않는 경우는 단체 사상의 (3)에 의해 정확히 $g \circ f$가 $\sigma$에서 퇴화하지 않는 경우, 곧 증명의 첫째 경우입니다. 나머지 두 경우가 둘째와 셋째 경우입니다.
:::
