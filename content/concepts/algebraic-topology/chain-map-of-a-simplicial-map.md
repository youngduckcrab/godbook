---
title: 단체 사상이 유도하는 사슬 사상
title_en: Chain Map Induced by a Simplicial Map
aliases: [유도된 사슬 사상, 단체 복합체의 사슬 복합체, 단체 사상의 유도 사상, chain map induced by a simplicial map, simplicial chain complex, f sharp]
kind: theorem
proof: full
field: algebraic-topology
msc: ["55U10", "55N10"]
level: undergrad
summary: "단체 복합체의 사슬군과 경계 사상은 사슬 복합체를 이루고, 그 순환·경계·호몰로지는 단체 호몰로지의 것과 같다. 단체 사상 f 는 p-단체를 꼭짓점의 상이 이루는 방향 기호로, 꼭짓점이 겹치면 0 으로 보내는 사슬 사상 f_# 를 정하고, 따라서 호몰로지 사이의 준동형을 유도한다. 핵심은 꼭짓점이 겹치는 단체의 경계에서 살아남는 두 항이 서로 지워진다는 계산이다. 0 차원에서는 계수의 합을 지키고, 부분 복합체의 포함 사상이 유도하는 사슬 사상은 영으로 넓히기이다."
requires: [function, function-composition, image-and-preimage, image-of-finite-set, even-and-odd, cycle-permutation, sign-of-a-permutation, module, module-homomorphism, quotient-module, free-module-on-a-finite-set, abstract-simplicial-complex, subcomplex-and-skeleton, simplicial-complex-examples, ordered-simplex-symbol, simplicial-map, chain-group, boundary-map, boundary-of-boundary-is-zero, cycles-and-boundaries, simplicial-homology, homology-of-small-complexes, chain-complex, chain-map-and-induced-map]
sources:
  - ref: postol-algebraic-topology-for-data-scientists
    loc: "4.1.5 Homomorphisms Induced by Simplicial Maps 소절, Definition 4.1.20, Theorem 4.1.17, p. 63 (postol.txt:3207–3224); 4.1.7 소절, p. 68 (postol.txt:3443–3445)"
    checked: original
    note: "출처는 단체 사상 f : K → L 에 대하여 준동형 f# : C_p(K) → C_p(L) 을, 꼭짓점이 모두 다르면 [v0, …, vp] 를 [f(v1), …, f(vp)] 로, 그렇지 않으면 0 으로 보내는 것으로 정의하고 'a chain map induced by f' 라 부른다(Definition 4.1.20, 3215–3217). 적힌 식의 오른쪽과 바로 앞 문장('the points f(v1), · · · , f(vp) span a simplex of L')에는 f(v0) 이 없다. 이 항목의 정의는 f(u_0) 부터 넣은 [f(u_0), …, f(u_p)] 이다. 이어서 출처는 다음 정리가 위의 정의로 증명될 수 있으며 상의 꼭짓점이 서로 다르지 않을 때 주의해야 한다고 적고(3219–3220), Theorem 4.1.17(3222–3224)에서 f# 가 ∂ 와 교환되어 f∗ : H_p(K) → H_p(L) 을 유도하고 첨가 사상 ϵ 과도 교환되어 축약 호몰로지의 준동형을 유도한다고 진술한다. 이 정리의 증명은 4.1.5 소절(3207–3251)에 없다. 이 항목의 (4)가 경계 사상과의 교환이고, (5)의 둘째 문장이 첨가 사상과의 교환을 계수의 합으로 적은 것이다. 기호 f# 는 출처의 것을 따랐고, 출처의 f∗ 대신 사슬 사상과 유도 사상 항목의 H_p(f#) 를 쓴다. 4.1.7 소절은 구의 사상의 차수를 정의한 뒤 상수 사상의 차수가 0 이라고 적는다(3443–3445). 확인 질문 '모든 꼭짓점을 한 점으로 보내는 상수 사상은 $H_1$에 무엇을 유도하는가?' 가 같은 결론이다."
  - ref: postol-algebraic-topology-for-data-scientists
    loc: "4.2.2 Mayer-Vietoris Sequences 소절, p. 72 (postol.txt:3637–3650)"
    checked: original
    note: "출처는 마이어–비토리스 완전열을 만들 때 포함 사상 i, j, k, l 의 사슬 사상으로 ϕ(c) = (i#(c), −j#(c)), ψ(d, e) = k#(d) + l#(e) 를 두고, i# 와 j# 가 'inclusion of chains' 이므로 ϕ 가 단사라고 적는다. 이 항목의 (6)의 (i)이 포함 사상의 사슬 사상이 영으로 넓히기라는 것이다."
  - ref: robins-algebraic-topology
    loc: "Basic properties of homology groups 소절, arxiv_version.tex:460"
    checked: original
    note: "출처는 'Homology is a functor' 라는 항목에서, 한 단체 복합체에서 다른 단체 복합체로 가는 연속함수 f 가 사슬군 위의 사상 f_♯ : C_k(X) → C_k(Y) 를 유도하고 이것이 ∂f_♯ = f_♯∂ 로 경계 사상과 교환되며, 그래서 순환을 순환으로, 경계를 경계로 보내 호몰로지 위의 준동형 f_* 를 유도한다고 적는다. 이 항목은 연속함수가 아니라 단체 사상에 대하여 (4)를 진술하고 증명한다."
status: reviewed
added: 2026-12-17
updated: 2026-12-17
review_note: "2026-12-17 자기 검토와 지휘자 확인. Postol Def 4.1.20 의 빠진 f(v0) 를 원문으로, 퇴화 경우의 부호 상쇄와 꼭짓점 이름 바꾸기 예를 다시 계산"
---

:::statement
단체 복합체, $V(K)$, $K^{(p)}$는 [[abstract-simplicial-complex|단체 복합체]]의 것이고, 부분 복합체는 [[subcomplex-and-skeleton|부분 복합체와 뼈대]]의 것이다. 단체 사상, 퇴화, 상수 사상은 [[simplicial-map|단체 사상]]의 것이다. $R$는 [[module|가군]]의 뜻에서 단위원을 갖는 가환환이고, $R$-준동형과 영 준동형은 [[module-homomorphism|가군 준동형과 동형사상]]의 것이다. $e_x$와 영으로 넓히기 $j_{Y,X}$는 [[free-module-on-a-finite-set|유한집합 위의 자유 가군]]의 것이고, 사슬군 $C_p(K; R)$는 [[chain-group|사슬군]]의 것이다. 꼭짓점 열, 크기순 꼭짓점 열, 방향 기호 $[w_0, \dots, w_p]$와 $[w_0, \dots, w_p]_K$는 [[ordered-simplex-symbol|꼭짓점 열과 방향 기호]]의 것이다. 경계 사상 $\partial_p$, $\partial^K_p$는 [[boundary-map|경계 사상]]의 것, $Z_p(K; R)$, $B_p(K; R)$, $p$-순환은 [[cycles-and-boundaries|순환과 경계]]의 것, $H_p(K; R)$와 호몰로지류는 [[simplicial-homology|단체 호몰로지]]의 것이다. 사슬 복합체와 $Z_p(C)$, $B_p(C)$, $H_p(C)$는 [[chain-complex|R-가군의 사슬 복합체와 그 호몰로지]]의 것이고, 사슬 사상과 유도 사상 $H_p(f)$는 [[chain-map-and-induced-map|사슬 사상과 유도 사상]]의 것이다.

**단체 복합체의 사슬 복합체.** $K$가 단체 복합체일 때, $\mathbb{Z}$로 첨자를 단 $R$-가군의 열 $(C_p(K; R))_{p \in \mathbb{Z}}$와 $K$의 경계 사상의 열 $(\partial_p)_{p \in \mathbb{Z}}$의 쌍을 $C(K; R)$로 쓰고, $K$의 ($R$ 계수) **사슬 복합체**라 한다. 이것이 사슬 복합체라는 것은 아래 (1)이다. $R = \mathbb{Z}$이면 $C(K)$로 줄여 쓴다.

**유도하는 사슬 사상.** $K$, $L$이 단체 복합체이고 $f : K \to L$이 단체 사상이라 하자. $0$ 이상인 정수 $p$마다, 모든 $\sigma \in K^{(p)}$에서 다음과 같은 $R$-준동형 $(f_\#)_p : C_p(K; R) \to C_p(L; R)$를 [[chain-group|사슬군]]의 (4)로 정한다. $u$가 $\sigma$의 크기순 꼭짓점 열일 때, $f$가 $\sigma$에서 퇴화하지 않으면 $(f_\#)_p(e_\sigma) = [f(u_0), \dots, f(u_p)]_L$이고, $f$가 $\sigma$에서 퇴화하면 $(f_\#)_p(e_\sigma) = 0$이다. 앞의 경우에 방향 기호 $[f(u_0), \dots, f(u_p)]_L \in C_p(L; R)$가 정해진다는 것은 단체 사상의 (4)의 (i)이다. $p < 0$이면 $(f_\#)_p : C_p(K; R) \to C_p(L; R)$를 영 준동형으로 정한다. 정의역이 $\mathbb{Z}$이고 $p$에서의 값이 $(f_\#)_p$인 함수를 $f_\#$로 쓰고, $f$가 **유도하는 사슬 사상**(chain map induced by $f$)이라 한다. 이것이 $C(K; R)$에서 $C(L; R)$로의 사슬 사상이라는 것은 아래 (4)이다. $(f_\#)_p$는 $R$에 따르지만 기호에 $R$를 적지 않는다.

이 사이트는 단체 사상이 호몰로지에 유도하는 사상을 늘 $H_p(f_\#)$로 쓰고, 호모토피와 기본군의 유도하는 준동형의 기호 $f_*$를 쓰지 않는다.

다음이 성립한다. 아래에서 $K$, $L$은 단체 복합체이고 $f : K \to L$은 단체 사상이다.

1. (단체 복합체의 사슬 복합체) $C(K; R)$는 사슬 복합체이고, 그 $p$번째 경계 사상은 $K$의 $\partial_p$이다. 모든 정수 $p$에서 $Z_p(C(K; R)) = Z_p(K; R)$이고 $B_p(C(K; R)) = B_p(K; R)$이며, $H_p(C(K; R))$는 $R$-가군으로서 $H_p(K; R)$와 같다. $p$-순환 $z$의 두 호몰로지류 $z + B_p(C(K; R))$와 $z + B_p(K; R)$는 같은 집합이다.
2. (아무 꼭짓점 열) $p \ge 0$이고 $\sigma \in K^{(p)}$이며 $w$가 $\sigma$의 꼭짓점 열이라 하자. $f$가 $\sigma$에서 퇴화하지 않으면
   $$
   \begin{aligned}
   &(f_\#)_p([w_0, \dots, w_p]_K) \\
   &\quad = [f(w_0), \dots, f(w_p)]_L
   \end{aligned}
   $$
   이고, $f$가 $\sigma$에서 퇴화하면 $(f_\#)_p([w_0, \dots, w_p]_K) = 0$이다.
3. (단체 하나의 상) $p \ge 0$이고 $\sigma \in K^{(p)}$라 하자. $f$가 $\sigma$에서 퇴화하지 않으면 $(f_\#)_p(e_\sigma)$는 $e_{f(\sigma)}$이거나 $-e_{f(\sigma)}$이고, 퇴화하면 $0$이다. $(f_\#)_p(e_\sigma) = 0$인 것은 정확히 $f$가 $\sigma$에서 퇴화할 때, 곧 $f(\sigma)$의 원소의 개수가 $p + 1$보다 작을 때이다. 특히 $f$가 상수 사상이면 $p \ge 1$인 모든 정수 $p$에서 $(f_\#)_p$는 영 준동형이다.
4. (사슬 사상) 모든 정수 $p$에서
   $$
   \partial^L_p \circ (f_\#)_p = (f_\#)_{p-1} \circ \partial^K_p
   $$
   이다. 따라서 $f_\#$는 (1)의 뜻에서 사슬 복합체 $C(K; R)$에서 $C(L; R)$로의 사슬 사상이고, 정수 $p$마다 유도 사상 $H_p(f_\#) : H_p(K; R) \to H_p(L; R)$는 모든 $p$-순환 $z$에서
   $$
   \begin{aligned}
   &H_p(f_\#)\bigl(z + B_p(K; R)\bigr) \\
   &\quad = (f_\#)_p(z) + B_p(L; R)
   \end{aligned}
   $$
   인 함수로서 정확히 하나이며, $R$-준동형이다. 특히 $(f_\#)_p$는 $Z_p(K; R)$의 원소를 $Z_p(L; R)$의 원소로, $B_p(K; R)$의 원소를 $B_p(L; R)$의 원소로 보낸다.
5. (차원 $0$) 모든 $v \in V(K)$에서 $(f_\#)_0(e_{\{v\}}) = e_{\{f(v)\}}$이다. 모든 $c \in C_0(K; R)$에서
   $$
   \sum_{\tau \in L^{(0)}} \bigl((f_\#)_0(c)\bigr)(\tau) = \sum_{\sigma \in K^{(0)}} c(\sigma)
   $$
   이다. 여기서 합은 [[free-module-on-a-finite-set|유한집합 위의 자유 가군]]의 유한집합 위의 합이다.
6. (부분 복합체)
   - (i) $K'$이 $K$의 부분 복합체이고 $\iota : V(K') \to V(K)$가 포함 함수이면, $\iota$는 $K'$에서 $K$로의 단체 사상이고 모든 정수 $p$에서 $(\iota_\#)_p = j_{K'^{(p)}, K^{(p)}}$이다.
   - (ii) $L'$이 $L$의 부분 복합체이고 모든 $\sigma \in K$에서 $f(\sigma) \in L'$이라 하자. 공역을 $V(L')$으로 둔 $f$를 $f' : K \to L'$이라 하면, 모든 정수 $p$에서
     $$
     j_{L'^{(p)}, L^{(p)}} \circ (f'_\#)_p = (f_\#)_p
     $$
     이다.
:::

:::english
Simplicial complexes, $V(K)$ and $K^{(p)}$ are as in the entry on simplicial complexes, and subcomplexes as in the entry on subcomplexes and skeleta. Simplicial maps, degeneracy and constant maps are as in the entry on simplicial maps. $R$ is a commutative ring with identity in the sense of the entry on modules, and $R$-homomorphisms and zero homomorphisms are as in the entry on module homomorphisms. $e_x$ and the extension by zero $j_{Y,X}$ are as in the entry on free modules on a finite set, and the chain groups $C_p(K; R)$ are as in the entry on chain groups. Vertex sequences, increasing vertex sequences and the orientation symbols $[w_0, \dots, w_p]$ and $[w_0, \dots, w_p]_K$ are as in the entry on vertex sequences and orientation symbols. The boundary maps $\partial_p$, $\partial^K_p$ are as in the entry on boundary maps, $Z_p(K; R)$, $B_p(K; R)$ and $p$-cycles as in the entry on cycles and boundaries, and $H_p(K; R)$ and homology classes as in the entry on simplicial homology. Chain complexes and $Z_p(C)$, $B_p(C)$, $H_p(C)$ are as in the entry on chain complexes of $R$-modules, and chain maps and the induced maps $H_p(f)$ as in the entry on chain maps.

**The chain complex of a simplicial complex.** For a simplicial complex $K$, the pair of the $\mathbb{Z}$-indexed sequence of $R$-modules $(C_p(K; R))_{p \in \mathbb{Z}}$ and the sequence $(\partial_p)_{p \in \mathbb{Z}}$ of boundary maps of $K$ is written $C(K; R)$ and called the **chain complex** of $K$ (with coefficients in $R$). That it is a chain complex is (1) below. For $R = \mathbb{Z}$ we write $C(K)$.

**The induced chain map.** Let $K$, $L$ be simplicial complexes and $f : K \to L$ a simplicial map. For each integer $p \ge 0$, define the $R$-homomorphism $(f_\#)_p : C_p(K; R) \to C_p(L; R)$ by (4) of the entry on chain groups as follows, for every $\sigma \in K^{(p)}$. With $u$ the increasing vertex sequence of $\sigma$, $(f_\#)_p(e_\sigma) = [f(u_0), \dots, f(u_p)]_L$ if $f$ is nondegenerate on $\sigma$, and $(f_\#)_p(e_\sigma) = 0$ if $f$ is degenerate on $\sigma$. In the first case the orientation symbol $[f(u_0), \dots, f(u_p)]_L \in C_p(L; R)$ is defined by (4)(i) of the entry on simplicial maps. For $p < 0$, $(f_\#)_p$ is the zero homomorphism. The function with domain $\mathbb{Z}$ whose value at $p$ is $(f_\#)_p$ is written $f_\#$ and called the **chain map induced by** $f$. That it is a chain map from $C(K; R)$ to $C(L; R)$ is (4) below. $(f_\#)_p$ depends on $R$, but $R$ is not written in the symbol.

This site always writes the map induced on homology by a simplicial map as $H_p(f_\#)$, and does not use the symbol $f_*$ of the induced homomorphism in the course on homotopy and the fundamental group.

The following hold. Below, $K$ and $L$ are simplicial complexes and $f : K \to L$ is a simplicial map.

1. (The chain complex of a simplicial complex) $C(K; R)$ is a chain complex whose $p$-th boundary map is $\partial_p$ of $K$. For every integer $p$, $Z_p(C(K; R)) = Z_p(K; R)$ and $B_p(C(K; R)) = B_p(K; R)$, and $H_p(C(K; R))$ is the same $R$-module as $H_p(K; R)$. For a $p$-cycle $z$ the two homology classes $z + B_p(C(K; R))$ and $z + B_p(K; R)$ are the same set.
2. (Any vertex sequence) Let $p \ge 0$, $\sigma \in K^{(p)}$ and $w$ a vertex sequence of $\sigma$. If $f$ is nondegenerate on $\sigma$, then
   $$
   \begin{aligned}
   &(f_\#)_p([w_0, \dots, w_p]_K) \\
   &\quad = [f(w_0), \dots, f(w_p)]_L,
   \end{aligned}
   $$
   and if $f$ is degenerate on $\sigma$, then $(f_\#)_p([w_0, \dots, w_p]_K) = 0$.
3. (Image of one simplex) Let $p \ge 0$ and $\sigma \in K^{(p)}$. If $f$ is nondegenerate on $\sigma$, then $(f_\#)_p(e_\sigma)$ is $e_{f(\sigma)}$ or $-e_{f(\sigma)}$; if it is degenerate, it is $0$. $(f_\#)_p(e_\sigma) = 0$ exactly when $f$ is degenerate on $\sigma$, that is, when $f(\sigma)$ has fewer than $p + 1$ elements. In particular, if $f$ is a constant map, then $(f_\#)_p$ is the zero homomorphism for every integer $p \ge 1$.
4. (Chain map) For every integer $p$,
   $$
   \partial^L_p \circ (f_\#)_p = (f_\#)_{p-1} \circ \partial^K_p.
   $$
   Hence $f_\#$ is a chain map from the chain complex $C(K; R)$ to $C(L; R)$ in the sense of (1), and for each integer $p$ the induced map $H_p(f_\#) : H_p(K; R) \to H_p(L; R)$ is the unique function with
   $$
   \begin{aligned}
   &H_p(f_\#)\bigl(z + B_p(K; R)\bigr) \\
   &\quad = (f_\#)_p(z) + B_p(L; R)
   \end{aligned}
   $$
   for every $p$-cycle $z$; it is an $R$-homomorphism. In particular $(f_\#)_p$ sends elements of $Z_p(K; R)$ to $Z_p(L; R)$ and elements of $B_p(K; R)$ to $B_p(L; R)$.
5. (Dimension $0$) For every $v \in V(K)$, $(f_\#)_0(e_{\{v\}}) = e_{\{f(v)\}}$. For every $c \in C_0(K; R)$,
   $$
   \sum_{\tau \in L^{(0)}} \bigl((f_\#)_0(c)\bigr)(\tau) = \sum_{\sigma \in K^{(0)}} c(\sigma).
   $$
   The sums are sums over finite sets as in the entry on free modules on a finite set.
6. (Subcomplexes)
   - (i) If $K'$ is a subcomplex of $K$ and $\iota : V(K') \to V(K)$ is the inclusion function, then $\iota$ is a simplicial map from $K'$ to $K$ and $(\iota_\#)_p = j_{K'^{(p)}, K^{(p)}}$ for every integer $p$.
   - (ii) Let $L'$ be a subcomplex of $L$ with $f(\sigma) \in L'$ for every $\sigma \in K$, and let $f' : K \to L'$ be $f$ with codomain $V(L')$. Then for every integer $p$,
     $$
     j_{L'^{(p)}, L^{(p)}} \circ (f'_\#)_p = (f_\#)_p.
     $$
:::

## 직관

단체 사상 $f$는 꼭짓점만 옮기지만, 단체가 단체로 가므로 사슬도 옮길 수 있습니다. 방향을 준 $p$-단체 $[u_0, \dots, u_p]$를 꼭짓점의 상을 같은 순서로 늘어놓은 $[f(u_0), \dots, f(u_p)]$로 보내면 됩니다. 꼭짓점 둘이 같은 곳으로 가면 상은 더 낮은 차원의 단체여서 $p$-사슬로 적을 수 없으므로 $0$으로 보냅니다.

이렇게 정한 $f_\#$가 경계 사상과 바꿔 쓸 수 있다는 것이 (4)입니다. 꼭짓점이 겹치지 않으면 꼭짓점의 이름만 바꾼 것이니 경계의 공식이 그대로 옮겨집니다. 꼭짓점이 겹치는 경우가 이 정리의 알맹이입니다. 예컨대 $f(u_j) = f(u_k)$($j < k$)이면, $\sigma$의 면 가운데 $u_j$와 $u_k$를 둘 다 남기는 것은 여전히 겹쳐서 $0$으로 갑니다. 남는 것은 $u_j$를 뺀 면과 $u_k$를 뺀 면 둘뿐인데, 두 면의 상은 같은 단체이고 꼭짓점 하나의 자리만 다릅니다. 그 자리를 옮기는 부호가 경계 공식의 부호 $(-1)^j$, $(-1)^k$와 맞물려 두 항이 서로 지워집니다. 그래서 왼쪽 $\partial f_\#$도 오른쪽 $f_\# \partial$도 $0$입니다.

$0$-단체는 꼭짓점 하나뿐이라 퇴화할 수 없으므로 $(f_\#)_0$는 꼭짓점을 꼭짓점으로 그대로 보내고, 그래서 $0$-사슬의 계수를 모두 더한 값은 $f_\#$를 거쳐도 그대로입니다((5)). 부분 복합체를 큰 복합체에 넣는 포함 사상이 유도하는 사슬 사상은, 작은 복합체의 사슬을 나머지 단체에서 $0$으로 넓힌 것과 같습니다((6)).

## 증명

:::idea
(1)은 정의를 대조하는 것이다. (2)는 방향 기호의 자리 치환을 단체 사상의 (4)의 (i)과 맞추는 것이고, (4)는 기저 $e_\sigma$에서 퇴화하지 않는 경우와 퇴화하는 경우로 나눈다. 퇴화하는 경우에는 $f(u_j) = f(u_k)$인 $j < k$를 잡아, 살아남을 수 있는 두 항의 꼭짓점 열이 길이 $k - j$인 순환치환만큼 다르다는 것을 쓴다.
:::

:::proof
아래에서 $C_p = C_p(K; R)$, $C'_p = C_p(L; R)$로 줄여 쓴다. $R$-준동형은 합과 $\varepsilon x$($\varepsilon \in \{1, -1\}$)를 지키므로 $(f_\#)_p$를 방향 기호의 $\pm$ 합에 항마다 쓸 수 있다.

**(1)** [[chain-group|사슬군]]의 정의에 의해 각 $C_p$는 $R$-가군이고, [[boundary-map|경계 사상]]의 정의에 의해 각 $\partial_p$는 $R$-준동형 $C_p \to C_{p-1}$이며, [[boundary-of-boundary-is-zero|경계의 경계는 0]]에 의해 모든 $p$에서 $\partial_{p-1} \circ \partial_p$는 영 준동형이다. 따라서 [[chain-complex|R-가군의 사슬 복합체와 그 호몰로지]]의 정의의 조건을 모두 만족한다. 그 항목의 정의에 의해 $Z_p(C(K; R)) = \operatorname{Ker} \partial_p$이고 $B_p(C(K; R)) = \operatorname{Ran} \partial_{p+1}$인데, [[cycles-and-boundaries|순환과 경계]]의 정의에 의해 이것은 $Z_p(K; R)$와 $B_p(K; R)$이다. $H_p(C(K; R))$와 [[simplicial-homology|단체 호몰로지]]의 $H_p(K; R)$는 같은 $R$-가군 $Z_p(K; R)$를 같은 부분가군 $B_p(K; R)$로 나눈 몫가군이므로 같은 $R$-가군이고, 잉여류 $z + B_p(K; R)$도 같다.

**(2)** $u$가 $\sigma$의 크기순 꼭짓점 열이고 $\rho = \rho_w$가 $w$의 자리 치환이라 하자. [[ordered-simplex-symbol|꼭짓점 열과 방향 기호]]의 정의에 의해 모든 $i$에서 $w_i = u_{\rho(i)}$이고 $[w_0, \dots, w_p]_K = \operatorname{sgn}(\rho)\, e_\sigma$이다. 따라서
$$
\begin{aligned}
&(f_\#)_p([w_0, \dots, w_p]_K) \\
&\quad = \operatorname{sgn}(\rho)\,(f_\#)_p(e_\sigma)
\end{aligned}
$$
이다. $f$가 $\sigma$에서 퇴화하면 $(f_\#)_p(e_\sigma) = 0$이므로 이것은 $0$이다. $f$가 $\sigma$에서 퇴화하지 않으면 $(f_\#)_p(e_\sigma) = [f(u_0), \dots, f(u_p)]_L$이고, [[simplicial-map|단체 사상]]의 (4)의 (i)을 꼭짓점 열 $u$와 $\rho$에 쓰면
$$
\begin{aligned}
&[f(u_{\rho(0)}), \dots, f(u_{\rho(p)})]_L \\
&\quad = \operatorname{sgn}(\rho)\,[f(u_0), \dots, f(u_p)]_L
\end{aligned}
$$
이다. 왼쪽은 $f(u_{\rho(i)}) = f(w_i)$이므로 $[f(w_0), \dots, f(w_p)]_L$이다. 두 식을 견주면 $(f_\#)_p([w_0, \dots, w_p]_K) = [f(w_0), \dots, f(w_p)]_L$이다.

**(3)** 퇴화하지 않으면 단체 사상의 (4)의 (i)에 의해 $f(\sigma) \in L^{(p)}$이고, 꼭짓점 열과 방향 기호의 (3)에 의해 $[f(u_0), \dots, f(u_p)]_L$은 $e_{f(\sigma)}$이거나 $-e_{f(\sigma)}$이다. [[module|가군]]의 진술에 의해 $R$에서 $1 \ne 0$이므로 $e_{f(\sigma)}$와 $-e_{f(\sigma)}$는 $f(\sigma)$에서의 값이 $1$이나 $-1$이어서 $0$이 아니다. 따라서 $(f_\#)_p(e_\sigma) = 0$인 것은 정확히 퇴화할 때이다. $|\sigma| = p + 1$이므로 [[image-of-finite-set|유한집합의 상]]의 (2)에 의해 $f$가 $\sigma$ 위에서 단사인 것은 정확히 $|f(\sigma)| = p + 1$일 때이고, 같은 항목의 (1)에 의해 $|f(\sigma)| \le p + 1$이므로 퇴화하는 것은 정확히 $|f(\sigma)| < p + 1$일 때이다. $f$가 상수 사상이고 $p \ge 1$이면 $\sigma \in K^{(p)}$는 원소가 둘 이상이고 $f(\sigma)$는 원소가 하나이므로 $f$는 $\sigma$에서 퇴화하고, $(f_\#)_p$는 모든 $e_\sigma$를 $0$으로 보낸다. 사슬군의 (4)의 마지막 문장에 의해 $(f_\#)_p$는 영 준동형이다.

**(4)** 두 변은 모두 $R$-준동형 $C_p \to C'_{p-1}$이다([[module-homomorphism|가군 준동형과 동형사상]]의 (3)). $p \le 0$이면 경계 사상의 정의에 의해 $\partial^L_p$와 $\partial^K_p$가 영 준동형이므로 두 변 모두 영 준동형이다. $p \ge 1$이라 하자. 사슬군의 (4)의 마지막 문장에 의해 모든 $\sigma \in K^{(p)}$에서 두 변의 $e_\sigma$에서의 값이 같음을 보이면 된다. $u$를 $\sigma$의 크기순 꼭짓점 열이라 하면 경계 사상의 정의에 의해
$$
\begin{aligned}
&(f_\#)_{p-1}\bigl(\partial^K_p(e_\sigma)\bigr) \\
&\quad = \sum_{i=0}^{p} (-1)^i\, (f_\#)_{p-1}([u^{\setminus i}]_K)
\end{aligned}
$$
이다. 꼭짓점 열과 방향 기호의 (4)에 의해 $u^{\setminus i}$는 $(p-1)$-단체 $\sigma - \{u_i\}$의 꼭짓점 열이므로, 각 항에 (2)를 쓸 수 있다.

*$f$가 $\sigma$에서 퇴화하지 않는 경우.* 단체 사상의 (1)에 의해 $f$는 $\sigma$의 공집합이 아닌 부분집합 $\sigma - \{u_i\}$에서도 퇴화하지 않으므로, (2)에 의해 $i$번째 항은 $(-1)^i [f \circ u^{\setminus i}]_L$이다. 함수로서 $f \circ u^{\setminus i} = (f \circ u)^{\setminus i}$이다(둘 다 $m < i$에서 $f(u_m)$, $m \ge i$에서 $f(u_{m+1})$이다). 단체 사상의 (4)의 (i)에 의해 $f \circ u$는 $f(\sigma) \in L^{(p)}$의 꼭짓점 열이므로, 경계 사상의 (3)을 $L$과 꼭짓점 열 $f \circ u$에 쓰면
$$
\begin{aligned}
&\partial^L_p\bigl((f_\#)_p(e_\sigma)\bigr) = \partial^L_p([f \circ u]_L) \\
&\quad = \sum_{i=0}^{p} (-1)^i\, [(f \circ u)^{\setminus i}]_L
\end{aligned}
$$
이고, 이것은 위의 합과 같다.

*$f$가 $\sigma$에서 퇴화하는 경우.* 왼쪽은 $\partial^L_p(0) = 0$이다. 단체 사상의 (4)의 (ii)를 $u$에 쓰면 $f(u_j) = f(u_k)$이고 $j \ne k$인 자리가 있으므로, 둘을 바꾸어 $j < k$로 둔다. $y = f(u_j) = f(u_k)$라 하자.

- $i \notin \{j, k\}$이면 $u_j$, $u_k$는 $\sigma - \{u_i\}$의 서로 다른 두 원소이고 상이 같으므로 $f$는 $\sigma - \{u_i\}$에서 퇴화한다. (2)에 의해 $i$번째 항은 $0$이다.
- $\sigma_j = \sigma - \{u_j\}$, $\sigma_k = \sigma - \{u_k\}$로 두면 $f(\sigma_j) = f(\sigma) = f(\sigma_k)$이다. 실제로 $\subseteq$는 분명하고, $x \in \sigma$이면 $x \ne u_j$일 때 $x \in \sigma_j$이고 $x = u_j$일 때 $f(x) = y = f(u_k)$이며 $u_k \in \sigma_j$이다. $\sigma_k$도 같다. $|\sigma_j| = |\sigma_k| = p$이므로 유한집합의 상의 (2)에 의해, $f$가 $\sigma_j$에서 퇴화하지 않는 것과 $\sigma_k$에서 퇴화하지 않는 것은 둘 다 정확히 $|f(\sigma)| = p$일 때이다. 둘 다 퇴화하면 $j$번째 항과 $k$번째 항도 $0$이어서 오른쪽 합은 $0$이다.

이제 $f$가 $\sigma_j$와 $\sigma_k$에서 퇴화하지 않는다고 하자. $a = f \circ u^{\setminus j}$, $b = f \circ u^{\setminus k}$로 두면, 단체 사상의 (4)의 (i)에 의해 둘 다 $(p-1)$-단체 $\tau = f(\sigma)$의 꼭짓점 열이다. 오른쪽 합은 (2)에 의해
$$
(-1)^j [a]_L + (-1)^k [b]_L
$$
이다. 두 열을 적어 보면
$$
\begin{aligned}
a &= (f(u_0), \dots, f(u_{j-1}), \\
&\qquad f(u_{j+1}), \dots, f(u_{k-1}), y, \\
&\qquad f(u_{k+1}), \dots, f(u_p)), \\
b &= (f(u_0), \dots, f(u_{j-1}), y, \\
&\qquad f(u_{j+1}), \dots, f(u_{k-1}), \\
&\qquad f(u_{k+1}), \dots, f(u_p))
\end{aligned}
$$
이다. 곧 $a$의 $k - 1$번째 자리에 있는 $y$를 $j$번째 자리로 옮기면 $b$이다. 이것을 치환으로 쓰자. $\{0, \dots, p - 1\}$ 위의 함수 $\pi$를 $m < j$이거나 $m > k - 1$이면 $\pi(m) = m$, $\pi(j) = k - 1$, $j < m \le k - 1$이면 $\pi(m) = m - 1$로 두면, 모든 $m$에서 $b_m = a_{\pi(m)}$이다($m = j$이면 $b_j = y = a_{k-1}$이고, $j < m \le k - 1$이면 $b_m = f(u_{m-1}) = a_{m-1}$이며, 나머지 자리는 $a$와 $b$가 같다). $k = j + 1$이면 $\pi$는 항등치환이다. $k - j \ge 2$이면 $\pi$는 [[cycle-permutation|순환치환]]의 표기로 길이 $k - j$인 순환치환 $(k - 1\ \ k - 2\ \ \cdots\ \ j)$이다. [[sign-of-a-permutation|치환의 부호]]의 (4)에 의해, 두 경우 모두 $\operatorname{sgn}(\pi)$는 $k - j$가 홀수이면 $1$, 짝수이면 $-1$이다. 꼭짓점 열과 방향 기호의 (2)에 의해 $[b]_L = [a \circ \pi]_L = \operatorname{sgn}(\pi)\,[a]_L$이다.

- $k - j$가 홀수이면 [[even-and-odd|짝수와 홀수]]에 의해 $j$와 $k$의 홀짝이 다르므로 $(-1)^k = -(-1)^j$이고, $\operatorname{sgn}(\pi) = 1$이므로 합은 $(-1)^j [a]_L - (-1)^j [a]_L = 0$이다.
- $k - j$가 짝수이면 $(-1)^k = (-1)^j$이고 $\operatorname{sgn}(\pi) = -1$이므로 합은 $(-1)^j [a]_L - (-1)^j [a]_L = 0$이다.

어느 경우든 오른쪽도 $0$이다. 이로써 등식이 증명되었다.

등식이 모든 $p$에서 성립하므로 $f_\#$는 [[chain-map-and-induced-map|사슬 사상과 유도 사상]]의 정의의 뜻에서 $C(K; R)$에서 $C(L; R)$로의 사슬 사상이다((1)에 의해 두 사슬 복합체의 경계 사상은 $\partial^K_p$, $\partial^L_p$이다). 사슬 사상과 유도 사상의 (1)과 (2)를 (1)의 등식 $Z_p(C(K; R)) = Z_p(K; R)$ 등으로 옮겨 쓰면 나머지 주장이다.

**(5)** $\sigma = \{v\}$의 꼭짓점 열은 $(v)$ 하나뿐이고(꼭짓점 열과 방향 기호의 (1)) $f$는 원소가 하나인 집합 위에서 단사이므로 퇴화하지 않는다. 따라서 정의와 같은 항목의 (1)을 $L$의 $0$-단체 $\{f(v)\}$에 쓰면 $(f_\#)_0(e_{\{v\}}) = [f(v)]_L = e_{\{f(v)\}}$이다. 사슬군의 (4)를 $K$, $p = 0$, $M = R$와 모든 값이 $1$인 함수 $y$에 쓰면, 모든 $e_\sigma$를 $1$로 보내는 $R$-준동형 $s_K : C_0 \to R$가 정확히 하나 있고 그것은 $s_K(c) = \sum_{\sigma \in K^{(0)}} c(\sigma) \cdot 1 = \sum_{\sigma \in K^{(0)}} c(\sigma)$이다. $L$에서도 같은 $s_L$이 있다. $s_L \circ (f_\#)_0$는 $R$-준동형이고 $e_{\{v\}}$를 $s_L(e_{\{f(v)\}}) = 1$로 보내므로, $s_K$의 유일성에 의해 $s_L \circ (f_\#)_0 = s_K$이다. 이것이 둘째 문장이다.

**(6)** (i) 단체 사상의 (6)의 (i)에 의해 $\iota$는 단체 사상이다. $p < 0$이면 $K'^{(p)} = \emptyset$이므로 사슬군의 (4)의 마지막 문장에 의해 $C_p(K'; R)$에서 나가는 두 $R$-준동형은 같다. $p \ge 0$이고 $\sigma \in K'^{(p)}$이며 $u$가 $\sigma$의 크기순 꼭짓점 열이라 하자. $\iota$는 단사이므로 퇴화하지 않고 $\iota \circ u = u$이므로, 꼭짓점 열과 방향 기호의 (1)을 $K$에서 쓰면 $(\iota_\#)_p(e_\sigma) = [u_0, \dots, u_p]_K = e_\sigma$이다. 사슬군의 (5)에 의해 $j_{K'^{(p)}, K^{(p)}}$도 $e_\sigma$를 $e_\sigma$로 보내므로, 사슬군의 (4)의 마지막 문장에 의해 둘은 같다.

(ii) 단체 사상의 (6)의 (ii)에 의해 $f'$은 단체 사상이고, $f$와 $f'$은 같은 값을 가지므로 같은 단체에서 퇴화한다. $p < 0$이면 (i)과 같다. $p \ge 0$이고 $\sigma \in K^{(p)}$라 하자. 퇴화하면 두 변의 $e_\sigma$에서의 값은 $j(0) = 0$과 $0$이다. 퇴화하지 않으면 $u$가 $\sigma$의 크기순 꼭짓점 열일 때 왼쪽의 값은 $j_{L'^{(p)}, L^{(p)}}([f(u_0), \dots, f(u_p)]_{L'})$이고, 꼭짓점 열과 방향 기호의 (5)에 의해 이것은 $[f(u_0), \dots, f(u_p)]_L$, 곧 오른쪽의 값이다. 사슬군의 (4)의 마지막 문장에 의해 두 변은 같다.
:::

## 예시와 반례

:::example[꼭짓점 둘이 겹치는 삼각형의 경계]
$T$를 $\{0, 1, 2\}$ 위의 꽉 찬 단체, $E$를 $\{0, 1\}$ 위의 꽉 찬 단체라 하고 $f(0) = 0$, $f(1) = 1$, $f(2) = 0$이라 하자. $T$의 극대 단체는 $\{0, 1, 2\}$ 하나이고 그 상 $\{0, 1\}$이 $E$에 속하므로 [[simplicial-map|단체 사상]]의 (2)에 의해 $f : T \to E$는 단체 사상입니다. $f$는 $\{0, 1, 2\}$와 $\{0, 2\}$에서 퇴화하고 $\{0, 1\}$, $\{1, 2\}$에서는 퇴화하지 않습니다. 경계 사상의 (4)의 (ii)에 의해 $\partial_2(e_{\{0,1,2\}}) = [1, 2] - [0, 2] + [0, 1]$이고, 여기에 $(f_\#)_1$을 쓰면
$$
\begin{aligned}
&[f(1), f(2)] - 0 + [f(0), f(1)] \\
&\quad = [1, 0] + [0, 1] \\
&\quad = -e_{\{0,1\}} + e_{\{0,1\}} = 0
\end{aligned}
$$
입니다. 왼쪽 $\partial_2((f_\#)_2(e_{\{0,1,2\}})) = \partial_2(0)$도 $0$입니다. 증명의 기호로는 $j = 0$, $k = 2$이고, 살아남은 두 항의 꼭짓점 열 $(1, 0)$과 $(0, 1)$은 길이 $2$인 순환치환만큼 다릅니다.
:::

:::example[변을 뒤집는 사상]
$E$를 $\{0, 1\}$ 위의 꽉 찬 단체라 하고 $s(0) = 1$, $s(1) = 0$이라 하면 $s : E \to E$는 단체 사상이고 어디서도 퇴화하지 않습니다. 정의에 의해 $(s_\#)_1(e_{\{0,1\}}) = [s(0), s(1)] = [1, 0] = -e_{\{0,1\}}$이고, $(s_\#)_0$은 $e_{\{0\}}$과 $e_{\{1\}}$을 맞바꿉니다. 실제로
$$
\begin{aligned}
&\partial_1\bigl((s_\#)_1(e_{\{0,1\}})\bigr) \\
&\quad = -(e_{\{1\}} - e_{\{0\}}) \\
&\quad = (s_\#)_0(e_{\{1\}} - e_{\{0\}})
\end{aligned}
$$
이어서 (4)의 등식이 맞습니다.
:::

:::counterexample[방향을 버리고 상의 기저로 보내면 이 예에서는 사슬 사상이 아니다]
바로 위의 $s$에서 방향 기호 대신 $e_\sigma$를 $e_{s(\sigma)}$로 보내는 $\mathbb{Z}$-준동형 $\varphi_p : C_p(E) \to C_p(E)$를 생각합시다. $\varphi_1(e_{\{0,1\}}) = e_{\{0,1\}}$이고 $\varphi_0$은 $e_{\{0\}}$과 $e_{\{1\}}$을 맞바꾸므로
$$
\begin{aligned}
\partial_1(\varphi_1(e_{\{0,1\}})) &= e_{\{1\}} - e_{\{0\}}, \\
\varphi_0(\partial_1(e_{\{0,1\}})) &= e_{\{0\}} - e_{\{1\}}
\end{aligned}
$$
이고, 둘은 $e_{\{1\}}$에서의 값이 $1$과 $-1$로 다릅니다. 그래서 $(\varphi_p)$는 사슬 사상이 아닙니다. 정의에서 꼭짓점의 상을 원래 순서대로 늘어놓은 방향 기호를 쓰는 까닭이 이것입니다.
:::

## 확인 질문

:::check[모든 꼭짓점을 한 점으로 보내는 상수 사상은 $H_1$에 무엇을 유도하는가?]
(3)에 의해 $(f_\#)_1$이 영 준동형이므로, (4)의 식에서 모든 $1$-순환 $z$에 대해 $H_1(f_\#)(z + B_1(K; R)) = 0 + B_1(L; R)$입니다. 곧 $H_1(f_\#)$는 영 준동형입니다. $p \ge 1$인 다른 $p$에서도 같습니다.
:::

:::check[$f(0) = f(1) = 5$일 때 $(f_\#)_0(2e_{\{0\}} - 3e_{\{1\}})$은?]
(5)의 첫 문장에 의해 $2e_{\{5\}} - 3e_{\{5\}} = -e_{\{5\}}$입니다. 계수의 합은 왼쪽이 $2 + (-3) = -1$, 오른쪽이 $-1$로 (5)의 둘째 문장과 맞습니다.
:::

:::check[퇴화하는 단체의 경계에서 $f_\#$로 보내 $0$이 아닐 수 있는 항이 많아야 둘인 까닭은?]
$f(u_j) = f(u_k)$($j < k$)이면 $u_j$와 $u_k$를 둘 다 남기는 면에서 $f$는 여전히 퇴화하므로 그 항은 $0$입니다. 둘 가운데 하나를 빼는 면은 $u_j$를 뺀 면과 $u_k$를 뺀 면뿐이므로, $0$이 아닐 수 있는 항은 $i = j$와 $i = k$의 두 항입니다. (4)의 증명이 보이듯 그 두 항도 서로 지워집니다.
:::
