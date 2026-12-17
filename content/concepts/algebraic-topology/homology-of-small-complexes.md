---
title: 작은 복합체의 호몰로지
title_en: Homology of Small Complexes
aliases: [점의 호몰로지, 변 하나의 호몰로지, 삼각형의 호몰로지, 삼각형의 둘레의 호몰로지, homology of a point, homology of a triangle, homology of the boundary of a triangle]
kind: proposition
proof: full
field: algebraic-topology
msc: ["55U10"]
level: undergrad
summary: 한 꼭짓점이 다른 모든 꼭짓점과 변으로 이어진 복합체의 0번째 호몰로지가 R 과 동형이라는 것을 보이고, 점 복합체, 변 하나, 꽉 찬 삼각형, 삼각형의 둘레의 모든 호몰로지를 순환과 경계를 직접 구해 계산한다. 꽉 찬 삼각형의 1번째 호몰로지는 영가군이고 삼각형의 둘레의 1번째 호몰로지는 둘레를 도는 1-순환 하나의 류로 생성되며 R 과 동형이다.
requires: [set, subset, function, injective-surjective-bijective, finite-set, abstract-simplicial-complex, simplicial-complex-examples, ordered-simplex-symbol, sum-over-a-finite-set-in-an-abelian-group, module, module-homomorphism, submodule, kernel-and-image-of-module-homomorphism, quotient-module, free-module-on-a-finite-set, chain-group, boundary-map, cycles-and-boundaries, simplicial-homology]
sources:
  - ref: mishra-simplicial-homology
    loc: "Computation of Homology Group of Simplicial Complex 절, Example 'Homology Group of Boundary of Triangle', Example 'Chain Homologous to Zero', 5HomologyGroups.tex:1377–1472, 1822–1830"
    checked: original
    note: "출처 Example 'Homology Group of Boundary of Triangle' 은 삼각형의 둘레에서 ∂_1 의 행렬로 핵을 연립방정식으로 구해 ker ∂_1 이 [a_0, a_1] + [a_1, a_2] + [a_2, a_0] 으로 생성되고, C_2 = 0 이므로 H_1 ≅ ker ∂_1 ≅ ℤ 라고 계산한다. 이 항목의 (5)가 같은 계산이고, 같은 1-순환 z 를 쓴다. 바로 앞 문장(1375)은 이 예를 'the boundary of a square' 의 계산이라고 소개한다. Example 'Chain Homologous to Zero' 는 꽉 찬 삼각형에서 세 변의 1-사슬이 ∂_2[a_0, a_1, a_2] 와 같아 호몰로지에서 영이라고 적고, 이 항목의 (4)의 B_1(T; R) 계산과 같은 계산이다."
  - ref: postol-algebraic-topology-for-data-scientists
    loc: "4.1.2 소절, Theorem 4.1.9 와 그 뒤 문단, Theorem 4.1.11 뒤 문단, p.58"
    checked: original
    note: "출처 Theorem 4.1.9 는 성분마다 꼭짓점 하나의 류가 H_0(K) 의 기저이고, 특히 |K| 가 연결이면 H_0(K) ≅ ℤ 라고 진술한다. 뒤 문단은 꼭짓점 v 에서 w 로 가는 변의 경로의 1-사슬의 경계가 w − v 이므로 w 가 v 와 호몰로그하다고 적는다. 이 항목의 (1)은 한 꼭짓점이 다른 모든 꼭짓점과 변 하나로 이어진 경우이고, 경로의 길이가 1 이다. Theorem 4.1.11 뒤 문단은 점의 축약 호몰로지가 0 이라고 적고, 이 항목의 (2)의 점 복합체의 계산(H_0 ≅ R, p ≠ 0 에서 0)은 같은 사실을 축약하지 않은 호몰로지로 적은 것이다."
  - ref: robins-algebraic-topology
    loc: "Simplicial homology groups 소절, arxiv_version.tex:405–415, 421–423"
    checked: original
    note: "출처는 꽉 찬 삼각형에서 1-순환이 하나의 순환의 정수배뿐이고 그 순환이 유일한 1-경계여서 Z_1 = B_1 이라고 적고(413–415), 그래서 H_1 = {0} 이라고 적는다(421–422). 이어서 0-순환이 a, b, c 로, 0-경계가 c − b, c − a 로 생성되므로 H_0 을 하나의 류 [c] 로 나타내고 ℤ 와 동형이라고 적는다(423). 이 항목의 (4)가 이에 해당하고, H_0 은 (1)을 m = 0 에 쓴 것이다."
status: reviewed
added: 2026-12-17
review_note: "2026-12-17 자기 검토와 지휘자 확인. H_0 의 동형 증명과 경계 행렬의 진술 대조"
updated: 2026-12-17
---

:::statement
단체 복합체, $V(K)$, $K^{(p)}$는 [[abstract-simplicial-complex|단체 복합체]]의 것이고, 꽉 찬 단체, 점 복합체, 단체의 둘레는 [[simplicial-complex-examples|단체 복합체의 예]]의 것이다. $R$는 [[module|가군]]의 뜻에서 단위원을 갖는 가환환이고, 영가군은 그 항목의 것, $R$-준동형, 동형사상, $\cong$은 [[module-homomorphism|가군 준동형과 동형사상]]의 것이다. 사슬군 $C_p(K; R)$와 $e_\sigma$는 [[chain-group|사슬군]]의 것, 방향 기호 $[w_0, \dots, w_p]$는 [[ordered-simplex-symbol|꼭짓점 열과 방향 기호]]의 것, 경계 사상 $\partial_p$는 [[boundary-map|경계 사상]]의 것, $Z_p(K; R)$와 $B_p(K; R)$는 [[cycles-and-boundaries|순환과 경계]]의 것, $H_p(K; R)$와 호몰로지류는 [[simplicial-homology|단체 호몰로지]]의 것이다. 아래에서 $T$는 $\{0, 1, 2\}$ 위의 꽉 찬 단체, $P$는 $\{0, 1, 2\}$ 위의 단체의 둘레이고,
$$
\begin{aligned}
z &= e_{\{0,1\}} - e_{\{0,2\}} + e_{\{1,2\}} \\
&= [0, 1] + [1, 2] + [2, 0]
\end{aligned}
$$
는 $C_1(T; R)$의 원소이자 $C_1(P; R)$의 원소이다($T^{(1)} = P^{(1)}$이므로 두 사슬군은 같은 $R$-가군이다).

다음이 성립한다.

1. (한 꼭짓점이 모두와 이어진 복합체의 $H_0$) $K$가 단체 복합체이고 $m \in V(K)$이며, $m$과 다른 모든 $v \in V(K)$에서 $\{m, v\} \in K$라 하자. 그러면 $r \in R$를 $r e_{\{m\}} + B_0(K; R)$로 보내는 함수 $R \to H_0(K; R)$는 동형사상이다. 특히 $H_0(K; R) \cong R$이고, 모든 $v \in V(K)$에서 $e_{\{v\}}$와 $e_{\{m\}}$은 호몰로그하다.
2. (점 복합체) $v \in \mathbb{Z}$이고 $K = \{\{v\}\}$이면 $H_0(K; R) \cong R$이고, $p \ne 0$인 모든 정수 $p$에서 $H_p(K; R)$는 영가군이다.
3. (변 하나) $a < b$인 정수 $a$, $b$에 대하여 $K$가 $\{a, b\}$ 위의 꽉 찬 단체이면 $Z_1(K; R) = \{0\}$이고, $H_0(K; R) \cong R$이며, $p \ne 0$인 모든 정수 $p$에서 $H_p(K; R)$는 영가군이다.
4. (꽉 찬 삼각형) $Z_1(T; R) = B_1(T; R) = \{rz : r \in R\}$이고 $Z_2(T; R) = \{0\}$이다. 따라서 $H_0(T; R) \cong R$이고, $p \ne 0$인 모든 정수 $p$에서 $H_p(T; R)$는 영가군이다.
5. (삼각형의 둘레) $Z_1(P; R) = \{rz : r \in R\}$이고 $B_1(P; R) = \{0\}$이다. $r \in R$를 $rz + B_1(P; R)$로 보내는 함수 $R \to H_1(P; R)$는 동형사상이고, 따라서 $H_1(P; R)$는 $z$의 호몰로지류로 생성되며 $H_1(P; R) \cong R$이다. 또 $H_0(P; R) \cong R$이고, $p \notin \{0, 1\}$인 모든 정수 $p$에서 $H_p(P; R)$는 영가군이다.
:::

:::english
Simplicial complexes, $V(K)$ and $K^{(p)}$ are as in the entry on simplicial complexes, and full simplices, point complexes and boundaries of simplices as in the entry on examples of simplicial complexes. $R$ is a commutative ring with unity in the sense of the entry on modules; the zero module is as there, and $R$-homomorphisms, isomorphisms and $\cong$ as in the entry on module homomorphisms and isomorphisms. Chain groups $C_p(K; R)$ and $e_\sigma$ are as in the entry on chain groups, orientation symbols $[w_0, \dots, w_p]$ as in the entry on vertex sequences and orientation symbols, boundary maps $\partial_p$ as in the entry on boundary maps, $Z_p(K; R)$ and $B_p(K; R)$ as in the entry on cycles and boundaries, and $H_p(K; R)$ and homology classes as in the entry on simplicial homology. Below, $T$ is the full simplex on $\{0, 1, 2\}$, $P$ is the boundary of the simplex on $\{0, 1, 2\}$, and
$$
\begin{aligned}
z &= e_{\{0,1\}} - e_{\{0,2\}} + e_{\{1,2\}} \\
&= [0, 1] + [1, 2] + [2, 0]
\end{aligned}
$$
is an element both of $C_1(T; R)$ and of $C_1(P; R)$ (since $T^{(1)} = P^{(1)}$, the two chain groups are the same $R$-module).

The following hold.

1. ($H_0$ of a complex with a vertex joined to all others) Let $K$ be a simplicial complex and $m \in V(K)$ such that $\{m, v\} \in K$ for every $v \in V(K)$ different from $m$. Then the function $R \to H_0(K; R)$ sending $r \in R$ to $r e_{\{m\}} + B_0(K; R)$ is an isomorphism. In particular $H_0(K; R) \cong R$, and for every $v \in V(K)$ the chains $e_{\{v\}}$ and $e_{\{m\}}$ are homologous.
2. (Point complex) If $v \in \mathbb{Z}$ and $K = \{\{v\}\}$, then $H_0(K; R) \cong R$, and $H_p(K; R)$ is the zero module for every integer $p \ne 0$.
3. (One edge) If $a < b$ are integers and $K$ is the full simplex on $\{a, b\}$, then $Z_1(K; R) = \{0\}$, $H_0(K; R) \cong R$, and $H_p(K; R)$ is the zero module for every integer $p \ne 0$.
4. (Full triangle) $Z_1(T; R) = B_1(T; R) = \{rz : r \in R\}$ and $Z_2(T; R) = \{0\}$. Hence $H_0(T; R) \cong R$, and $H_p(T; R)$ is the zero module for every integer $p \ne 0$.
5. (Boundary of a triangle) $Z_1(P; R) = \{rz : r \in R\}$ and $B_1(P; R) = \{0\}$. The function $R \to H_1(P; R)$ sending $r \in R$ to $rz + B_1(P; R)$ is an isomorphism, so $H_1(P; R)$ is generated by the homology class of $z$ and $H_1(P; R) \cong R$. Moreover $H_0(P; R) \cong R$, and $H_p(P; R)$ is the zero module for every integer $p \notin \{0, 1\}$.
:::

## 직관

$0$차에서는 변 하나의 경계가 두 끝점의 차이므로, 변으로 이어진 꼭짓점은 같은 호몰로지류를 줍니다. 한 꼭짓점 $m$이 다른 모든 꼭짓점과 이어져 있으면 모든 꼭짓점의 류가 $e_{\{m\}}$의 류와 같아지고, $H_0$은 그 류의 $R$배로 이루어집니다. 그 배수가 정말 서로 다르다는 것은 "꼭짓점마다의 값을 모두 더한 것"이 경계에서는 늘 $0$이라는 데서 나옵니다.

꽉 찬 삼각형과 그 둘레는 같은 꼭짓점과 같은 변을 가지므로 $1$-순환도 같습니다. 둘레를 한 바퀴 도는 $z$의 배수뿐입니다. 차이는 $2$-단체에 있습니다. 꽉 찬 삼각형에서는 $z$가 $2$-단체의 경계여서 $H_1$이 영가군이 되고, 둘레에서는 $2$-단체가 없어 $z$가 경계가 아니므로 $H_1$이 $R$와 같은 모양이 됩니다. 이것이 "속이 빈 삼각형에는 구멍이 하나 있다"는 말의 호몰로지판입니다.

## 증명

:::idea
각 복합체의 순환과 경계를 사슬의 좌표로 직접 구하고, [[simplicial-homology|단체 호몰로지]]의 (3), (4)에 넣는다. (1)의 단사성은 꼭짓점마다의 값을 모두 더하는 $R$-준동형이 경계에서 $0$이라는 것으로 보인다.
:::

:::proof
사슬군의 원소가 같다는 것은 [[chain-group|사슬군]]의 (2)에 의해 단체마다의 값이 같다는 것이다. $a < b$이면 사슬군의 (3)과 [[boundary-map|경계 사상]]의 (4)의 (i)에 의해 $\partial_1(e_{\{a,b\}}) = \partial_1([a, b]) = e_{\{b\}} - e_{\{a\}}$이다.

**(1)의 증명.** $B = B_0(K; R)$로 두자. [[simplicial-homology|단체 호몰로지]]의 (5)에 의해 $H_0(K; R) = C_0(K; R)/B$이다. $r$을 $r e_{\{m\}}$으로 보내는 함수 $R \to C_0(K; R)$는 $R$-준동형이고($r e_{\{m\}} + s e_{\{m\}} = (r + s) e_{\{m\}}$, $s(r e_{\{m\}}) = (sr) e_{\{m\}}$), [[quotient-module|몫가군]]의 (3)에 의해 $\pi_B$도 $R$-준동형이므로, 그 합성인 $\varphi(r) = r e_{\{m\}} + B$는 $R$-준동형이다.

먼저 모든 $v \in V(K)$에서 $e_{\{v\}} - e_{\{m\}} \in B$임을 보이자. $v = m$이면 $0 \in B$이다. $v \ne m$이면 $\{m, v\} \in K^{(1)}$이고, 위의 식에 의해 $\partial_1(e_{\{m,v\}})$는 $m < v$일 때 $e_{\{v\}} - e_{\{m\}}$, $v < m$일 때 $e_{\{m\}} - e_{\{v\}}$이다. 어느 쪽이든 $e_{\{v\}} - e_{\{m\}}$은 $\partial_1(e_{\{m,v\}})$이거나 $-\partial_1(e_{\{m,v\}})$이므로 $B = \operatorname{Ran} \partial_1$에 든다. 따라서 [[simplicial-homology|단체 호몰로지]]의 (2)에 의해 $e_{\{v\}}$와 $e_{\{m\}}$은 호몰로그하고, $\pi_B(e_{\{v\}}) = \pi_B(e_{\{m\}})$이다.

**전사.** $c \in C_0(K; R)$라 하자. 사슬군의 (2)에 의해 $c = \sum_{\sigma \in K^{(0)}} c(\sigma)\,e_\sigma$이다. $\pi_B$가 $R$-준동형이므로 [[sum-over-a-finite-set-in-an-abelian-group|아벨군 값의 유한집합 위의 합]]의 (5)의 (i)에 의해
$$
\begin{aligned}
c + B &= \sum_{\sigma \in K^{(0)}} c(\sigma)\,\pi_B(e_\sigma) \\
&= \sum_{\sigma \in K^{(0)}} c(\sigma)\,\pi_B(e_{\{m\}})
\end{aligned}
$$
이다. 둘째 등호는 [[abstract-simplicial-complex|단체 복합체]]의 (2)에 의해 모든 $\sigma \in K^{(0)}$이 어떤 $v \in V(K)$의 $\{v\}$이고 위의 결과에 의해 $\pi_B(e_\sigma) = \pi_B(e_{\{m\}})$이기 때문이다. $s = \sum_{\sigma \in K^{(0)}} c(\sigma) \in R$로 두면 [[free-module-on-a-finite-set|유한집합 위의 자유 가군]]의 (9)에 의해 이것은 $s\,\pi_B(e_{\{m\}}) = s e_{\{m\}} + B = \varphi(s)$이다.

**단사.** 사슬군의 (4)에 의해 모든 $\sigma \in K^{(0)}$에서 $S(e_\sigma) = 1$인 $R$-준동형 $S : C_0(K; R) \to R$가 있다. 모든 $\{a, b\} \in K^{(1)}$($a < b$)에서
$$
\begin{aligned}
S(\partial_1(e_{\{a,b\}})) &= S(e_{\{b\}}) - S(e_{\{a\}}) \\
&= 1 - 1 = 0
\end{aligned}
$$
이므로, 두 $R$-준동형 $S \circ \partial_1$과 영 준동형 $C_1(K; R) \to R$는 모든 $e_\tau$($\tau \in K^{(1)}$)에서 같고, 사슬군의 (4)에 의해 같다. 따라서 모든 $b \in B$에서 $S(b) = 0$이다. 이제 $\varphi(r) = B$, 곧 [[quotient-module|몫가군]]의 (2)에 의해 $r e_{\{m\}} \in B$이면 $r = r S(e_{\{m\}}) = S(r e_{\{m\}}) = 0$이다. 따라서 $\operatorname{Ker} \varphi = \{0\}$이고, [[kernel-and-image-of-module-homomorphism|가군 준동형의 핵과 상]]의 (3)에 의해 $\varphi$는 단사이다.

$\varphi$는 전단사인 $R$-준동형이므로 동형사상이다. 호몰로그에 대한 문장은 위에서 보였다.

**(2)의 증명.** $V(K) = \{v\}$이므로 (1)의 조건은 $m = v$에서 성립하고(조건을 확인할 꼭짓점이 없다), $H_0(K; R) \cong R$이다. 단체 복합체의 (2)에 의해 $p < 0$이거나 $p \ge |V(K)| = 1$이면 $K^{(p)} = \emptyset$이므로, 단체 호몰로지의 (3)에 의해 $p \ne 0$에서 $H_p(K; R)$는 영가군이다.

**(3)의 증명.** $K^{(1)} = \{\{a, b\}\}$이므로 $c \in C_1(K; R)$는 $t = c(\{a, b\})$로 $c = t e_{\{a,b\}}$이고, $\partial_1(c) = t e_{\{b\}} - t e_{\{a\}}$의 $\{b\}$에서의 값은 $t$이다. 따라서 $\partial_1(c) = 0$이면 $t = 0$이고 $c = 0$이므로 $Z_1(K; R) = \{0\}$이다. [[cycles-and-boundaries|순환과 경계]]의 (1)에 의해 $B_1(K; R) \subseteq Z_1(K; R)$이므로 $B_1(K; R) = Z_1(K; R)$이고, 단체 호몰로지의 (3)에 의해 $H_1(K; R)$는 영가군이다. $m = a$로 두면 $V(K) = \{a, b\}$이고 $\{a, b\} \in K$이므로 (1)에 의해 $H_0(K; R) \cong R$이다. $p < 0$이거나 $p \ge 2 = |V(K)|$이면 $K^{(p)} = \emptyset$이므로 $H_p(K; R)$는 영가군이다.

**$T$와 $P$의 $1$-순환.** 단체 복합체의 예의 (1), (2)에 의해 $T$와 $P$의 꼭짓점 집합은 $\{0, 1, 2\}$이고, $T^{(1)} = P^{(1)} = \{\{0, 1\}, \{0, 2\}, \{1, 2\}\}$이다. 두 복합체의 $\partial_1$은 같은 기저에서 같은 값을 가지므로 같은 함수이다(사슬군의 (4)). $c \in C_1(T; R)$이고 $x = c(\{0, 1\})$, $y = c(\{0, 2\})$, $w = c(\{1, 2\})$이면 $c = x e_{\{0,1\}} + y e_{\{0,2\}} + w e_{\{1,2\}}$이고
$$
\begin{aligned}
\partial_1(c) &= (-x - y)\,e_{\{0\}} \\
&\quad + (x - w)\,e_{\{1\}} \\
&\quad + (y + w)\,e_{\{2\}}
\end{aligned}
$$
이다. 따라서 $\partial_1(c) = 0$인 것은 정확히 $-x - y = 0$, $x - w = 0$, $y + w = 0$일 때, 곧 $y = -x$이고 $w = x$일 때(그러면 셋째 식도 성립한다)이고, 그때 $c = xz$이다. 거꾸로 모든 $r \in R$에서 $rz$는 $x = r$, $y = -r$, $w = r$인 경우이므로 $1$-순환이다. 따라서 $Z_1(T; R) = Z_1(P; R) = \{rz : r \in R\}$이다. 또 $rz$의 $\{0, 1\}$에서의 값은 $r$이므로, $rz = r'z$이면 $r = r'$이다. $z = [0, 1] + [1, 2] + [2, 0]$은 [[ordered-simplex-symbol|꼭짓점 열과 방향 기호]]에서 $[2, 0] = -[0, 2] = -e_{\{0,2\}}$인 것과 사슬군의 (3)에서 나온다.

**(4)의 증명.** 단체 복합체의 예의 (1)에 의해 $T^{(2)} = \{\{0, 1, 2\}\}$이다. 경계 사상의 (4)의 (ii)에 의해
$$
\begin{aligned}
\partial_2(e_{\{0,1,2\}}) &= [1, 2] - [0, 2] + [0, 1] \\
&= z
\end{aligned}
$$
이고, 순환과 경계의 (3)에 의해 $B_1(T; R)$는 $z$가 생성하는 부분가군, 곧 $\{rz : r \in R\}$이다. 이것은 위에서 구한 $Z_1(T; R)$와 같으므로 단체 호몰로지의 (3)에 의해 $H_1(T; R)$는 영가군이다. $c = t e_{\{0,1,2\}} \in C_2(T; R)$이면 $\partial_2(c) = tz$의 $\{0, 1\}$에서의 값은 $t$이므로, $\partial_2(c) = 0$이면 $c = 0$이다. 따라서 $Z_2(T; R) = \{0\}$이고, $B_2(T; R) \subseteq Z_2(T; R)$이므로 $H_2(T; R)$는 영가군이다. $m = 0$이면 $\{0, 1\}, \{0, 2\} \in T$이므로 (1)에 의해 $H_0(T; R) \cong R$이다. $p < 0$이거나 $p \ge 3 = |V(T)|$이면 $T^{(p)} = \emptyset$이므로 $H_p(T; R)$는 영가군이다.

**(5)의 증명.** 단체 복합체의 예의 (2)에 의해 $P$의 차원은 $1$이므로 단체 복합체의 (4)에 의해 $p \ge 2$에서 $P^{(p)} = \emptyset$이다. 특히 $P^{(2)} = \emptyset$이므로 순환과 경계의 (4)의 (iii)에 의해 $B_1(P; R) = \{0\}$이고, 단체 호몰로지의 (4)에 의해 $\pi_{B_1(P; R)} : Z_1(P; R) \to H_1(P; R)$는 동형사상이다. $r$을 $rz$로 보내는 함수 $R \to Z_1(P; R)$는 $R$-준동형이고, 위에서 보인 것에 의해 전사이며 단사이므로 동형사상이다. 두 동형사상의 합성이 $r$을 $rz + B_1(P; R)$로 보내는 함수이고, [[module-homomorphism|가군 준동형과 동형사상]]의 (3)에 의해 이것은 동형사상이다. 그 상이 $H_1(P; R)$ 전체이므로 $H_1(P; R)$의 모든 원소는 $z + B_1(P; R)$의 $R$배이다. $m = 0$이면 $\{0, 1\}, \{0, 2\} \in P$이므로 (1)에 의해 $H_0(P; R) \cong R$이다. $p < 0$이거나 $p \ge 2$이면 $P^{(p)} = \emptyset$이므로 $H_p(P; R)$는 영가군이다.
:::

## 예시와 반례

:::example[$H_0$에서 꼭짓점들의 류]
삼각형의 둘레 $P$에서 $0$-사슬 $c = 2e_{\{0\}} + 3e_{\{1\}} - e_{\{2\}}$를 봅시다. (1)의 증명대로 $c + B_0(P; R) = s\,e_{\{0\}} + B_0(P; R)$이고 $s = 2 + 3 - 1 = 4$입니다. 실제로
$$
\begin{aligned}
c - 4e_{\{0\}} &= 3(e_{\{1\}} - e_{\{0\}}) \\
&\quad - (e_{\{2\}} - e_{\{0\}}) \\
&= \partial_1(3e_{\{0,1\}} - e_{\{0,2\}})
\end{aligned}
$$
이므로 $c$와 $4e_{\{0\}}$은 호몰로그합니다.
:::

:::counterexample[순환이 있어도 1번째 호몰로지가 영가군인 복합체]
꽉 찬 삼각형 $T$에는 $0$이 아닌 $1$-순환 $z$가 있지만 (4)에 의해 $H_1(T; R)$는 영가군입니다. $1$-순환이 있다는 것만으로는 $H_1$이 영가군이 아니라고 할 수 없고, 그 순환이 경계가 아니어야 합니다. 삼각형의 둘레 $P$에서는 같은 $z$가 경계가 아니어서 (5)대로 $H_1(P; R) \cong R$입니다.
:::

## 확인 질문

:::check[$R$가 원소가 둘인 체이면 $H_1(P; R)$의 원소는 몇 개인가?]
$2$개입니다. (5)에 의해 $H_1(P; R) \cong R$이고, 원소는 $0 + B_1(P; R)$와 $z + B_1(P; R)$입니다.
:::

:::check[꼭짓점이 $\{0\}$, $\{1\}$뿐이고 변이 없는 복합체에도 (1)을 쓸 수 있는가?]
쓸 수 없습니다. 어느 꼭짓점을 $m$으로 잡아도 다른 꼭짓점과 잇는 변이 없어 (1)의 조건이 성립하지 않습니다. 실제로 이 복합체에는 $1$-단체가 없어 [[cycles-and-boundaries|순환과 경계]]의 (4)의 (iii)에 의해 $B_0 = \{0\}$이므로, [[simplicial-homology|단체 호몰로지]]의 (2)에 의해 $e_{\{0\}}$과 $e_{\{1\}}$의 류는 서로 다릅니다.
:::
