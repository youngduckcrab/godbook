---
title: 순환과 경계
title_en: Cycles and Boundaries
aliases: [p-순환, p-경계, 순환 가군, 경계 가군, 순환군, 경계군, p-cycle, p-boundary, cycle module, boundary module, group of cycles, group of boundaries]
kind: definition
field: algebraic-topology
msc: ["55U10"]
level: undergrad
summary: 단체 복합체 K 와 정수 p 에 대하여, 경계 사상의 핵 Z_p(K; R) = Ker ∂_p 를 p-순환 전체, 다음 차원 경계 사상의 상 B_p(K; R) = Ran ∂_{p+1} 을 p-경계 전체로 정의한다. 둘 다 p-사슬군의 부분가군이고 B_p ⊆ Z_p 라는 것, 순환인지를 단체마다의 식으로 판정하는 법, B_p 가 (p+1)-단체의 경계로 생성된다는 것, 단체가 없는 차원에서 영이 된다는 것, 부분 복합체에서의 순환과 경계를 진술한다.
requires: [set, subset, function, injective-surjective-bijective, finite-set, abstract-simplicial-complex, subcomplex-and-skeleton, simplicial-complex-examples, ordered-simplex-symbol, sum-over-a-finite-set-in-an-abelian-group, module, module-homomorphism, submodule, generated-submodule, kernel-and-image-of-module-homomorphism, independence-and-basis-of-modules, free-module-on-a-finite-set, field, chain-group, boundary-map, boundary-of-boundary-is-zero]
sources:
  - ref: mishra-simplicial-homology
    loc: "Homology Groups 절, Definition 'p-cycles', Definition 'Cycle Group of p-cycles', Example '1-Cycle', Definition 'Group of p-Boundaries', Example '1-Boundary on a Triangle', Theorem 'B_p(K) ⊆ Z_p(K)', 5HomologyGroups.tex:1100–1106, 1117–1123, 1129–1145, 1193–1198, 1200–1225, 1251–1270; Computation of Homology Group of Simplicial Complex 절, Example 'Homology Group of Boundary of Triangle', :1377–1472"
    checked: original
    note: "출처 Definition 'p-cycles' 와 'Cycle Group of p-cycles' 는 경계가 0 인 p-사슬을 p-cycle 이라 하고 그 전체를 Z_p(K) = ker ∂_p 로 쓴다. Definition 'Group of p-Boundaries' 는 B_p(K) = im ∂_{p+1} 로 둔다. Theorem 'B_p(K) ⊆ Z_p(K)' 는 p ≥ 0 에서 진술하고 ∂_p ∘ ∂_{p+1} = 0 으로 증명한다. 이 항목의 (1)이 이에 해당하며 모든 정수 p 에서 진술한다. Example '1-Cycle' 은 꼭짓점이 셋인 복합체를 '(tetrahedron)' 이라 부르고, ∂_1[a_0, a_1] 을 [a_0] − [a_1] 로 계산하며(같은 파일의 경계 사상 정의로는 [a_1] − [a_0]), 끝에서 1-순환을 'c ∈ Z_2(K)' 라 적는다. 합이 0 이라는 결론은 부호를 바로잡아도 같고, '삼각형의 둘레를 도는 1-순환' 의 z 와 같은 사슬이다. Example '1-Boundary on a Triangle' 은 꽉 찬 삼각형에서 B_1(K) 가 ∂_2 τ 의 정수배 전체라고 적는다. 이 항목의 '삼각형의 둘레를 도는 1-순환' 에서 (3)으로 B_1(T; R) 을 구한 것과 같은 계산이다. Example 'Homology Group of Boundary of Triangle'(1377–1472)은 삼각형의 둘레에서 ker ∂_1 을 연립방정식으로 구하고 C_2 = 0 이므로 im ∂_2 = 0 이라고 적는다. 이 항목의 예시 '꼭짓점에서 읽는 순환의 조건' 과 반례 '삼각형의 둘레에서 1-경계가 아닌 1-순환' 과 같은 대상이다."
  - ref: postol-algebraic-topology-for-data-scientists
    loc: "4.1절, Definition 4.1.13, Example 4.1.4, p.57"
    checked: original
    note: "출처 Definition 4.1.13 은 ∂_p 의 핵을 p-cycle 의 군 Z_p(K), ∂_{p+1} 의 상을 p-boundary 의 군 B_p(K) 로 정의하고, 앞의 Theorem 4.1.4(∂_{p−1} ∘ ∂_p = 0)로 B_p(K) ⊂ Z_p(K) 라고 적는다. Example 4.1.4 는 정사각형의 둘레에서 ∂_1 c 의 한 꼭짓점에서의 값이 n_1 − n_2 라는 것을 꼭짓점마다 따져 순환의 조건을 얻는다. 이 항목의 (2)의 (ii)가 그 계산을 모든 차원에서 식으로 쓴 것이다."
  - ref: joswig-computing-invariants
    loc: "Homology 절, Definitions 소절, invariants-body.tex:47–49"
    checked: original
    note: "출처는 R 계수에서 ∂_{k+1} 의 상을 B_k(Δ; R), ∂_k 의 핵을 Z_k(Δ; R) 로 쓰고 둘 다 R-가군이라고 적으며, 원소를 k-boundary, k-cycle 이라 부른다. B_k ≤ Z_k 는 '직접 계산'으로 얻는다고 적는다. 이 항목의 기호 Z_p(K; R), B_p(K; R) 와 (1)이 이에 해당한다."
  - ref: robins-algebraic-topology
    loc: "Simplicial homology groups 소절, arxiv_version.tex:380, 405–415"
    checked: original
    note: "출처는 k = 0 에서 경계 사상을 영으로 정의하고(380), 그래서 모든 0-사슬이 순환이어서 Z_0 = C_0 이라고 적는다(408). 이 항목의 (4)의 (i)가 이에 해당한다. 꽉 찬 삼각형에서 1-순환이 하나의 순환의 정수배뿐이고 그것이 1-경계라는 계산(413–415)도 적는다."
status: reviewed
added: 2026-12-17
review_note: "2026-12-17 자기 검토와 지휘자 확인. H_0 의 동형 증명과 경계 행렬의 진술 대조"
updated: 2026-12-17
---

:::statement
단체 복합체, $K^{(p)}$, 부분 복합체는 [[abstract-simplicial-complex|단체 복합체]]와 [[subcomplex-and-skeleton|부분 복합체와 뼈대]]의 것이다. $R$는 [[module|가군]]의 뜻에서 단위원을 갖는 가환환이고, $R$-준동형은 [[module-homomorphism|가군 준동형과 동형사상]]의 것, 부분가군은 [[submodule|부분가군]]의 것, $\operatorname{span}_R$는 [[generated-submodule|생성한 부분가군과 유한생성 가군]]의 것, $\operatorname{Ker}$와 $\operatorname{Ran}$은 [[kernel-and-image-of-module-homomorphism|가군 준동형의 핵과 상]]의 것이다. 유한집합의 나열과 유한집합 위의 합 $\sum_{x \in X}$는 [[free-module-on-a-finite-set|유한집합 위의 자유 가군]]과 [[sum-over-a-finite-set-in-an-abelian-group|아벨군 값의 유한집합 위의 합]]의 것이다. 사슬군 $C_p(K; R)$와 $e_\sigma$는 [[chain-group|사슬군]]의 것이고, 경계 사상 $\partial_p$, $\partial^K_p$, 자리 $\operatorname{pos}$는 [[boundary-map|경계 사상]]의 것, 영으로 넓히기 $j_{Y,X}$는 유한집합 위의 자유 가군의 것이다.

**순환과 경계.** $K$가 단체 복합체이고 $p$가 정수일 때, $K$의 경계 사상 $\partial_p : C_p(K; R) \to C_{p-1}(K; R)$와 $\partial_{p+1} : C_{p+1}(K; R) \to C_p(K; R)$로
$$
\begin{aligned}
Z_p(K; R) &= \operatorname{Ker} \partial_p, \\
B_p(K; R) &= \operatorname{Ran} \partial_{p+1}
\end{aligned}
$$
으로 둔다. $Z_p(K; R)$의 원소를 $K$의 ($R$ 계수) **$p$-순환**($p$-cycle), $B_p(K; R)$의 원소를 $K$의 ($R$ 계수) **$p$-경계**($p$-boundary)라 한다. $R = \mathbb{Z}$이면 $Z_p(K; \mathbb{Z})$, $B_p(K; \mathbb{Z})$를 $Z_p(K)$, $B_p(K)$로 줄여 쓴다.

다음이 성립한다. 아래에서 $K$는 단체 복합체이고 $p$는 정수이다.

1. (부분가군) $Z_p(K; R)$와 $B_p(K; R)$는 $C_p(K; R)$의 부분가군이고 $B_p(K; R) \subseteq Z_p(K; R)$이다. 따라서 $B_p(K; R)$는 [[submodule|부분가군]]의 (2)로 본 $R$-가군 $Z_p(K; R)$의 부분가군이다.
2. (원소)
   - (i) $c \in C_p(K; R)$가 $p$-순환인 것은 정확히 $\partial_p(c) = 0$일 때이고, $p$-경계인 것은 정확히 $\partial_{p+1}(d) = c$인 $d \in C_{p+1}(K; R)$가 있을 때이다.
   - (ii) $p \ge 1$이고 $c \in C_p(K; R)$라 하자. $\tau \in K^{(p-1)}$마다 $A_\tau = \{v \in V(K) - \tau : \tau \cup \{v\} \in K\}$로 두면, $c$가 $p$-순환인 것은 정확히 모든 $\tau \in K^{(p-1)}$에서
     $$
     \begin{aligned}
     &\sum_{v \in A_\tau} (-1)^{\operatorname{pos}_{\tau \cup \{v\}}(v)} \\
     &\qquad \cdot c(\tau \cup \{v\}) = 0
     \end{aligned}
     $$
     일 때이다.
3. (경계의 생성원) 모든 $d \in C_{p+1}(K; R)$에서 $\partial_{p+1}(d) = \sum_{\sigma \in K^{(p+1)}} d(\sigma)\,\partial_{p+1}(e_\sigma)$이다. 따라서 $n = |K^{(p+1)}|$이고 $h$가 $K^{(p+1)}$의 나열이면
   $$
   \begin{aligned}
   &B_p(K; R) \\
   &\quad = \operatorname{span}_R\bigl(\partial_{p+1}(e_{h(1)}), \\
   &\qquad\quad \dots, \partial_{p+1}(e_{h(n)})\bigr)
   \end{aligned}
   $$
   이다.
4. (영이 되는 경우)
   - (i) $p \le 0$이면 $Z_p(K; R) = C_p(K; R)$이다. 특히 $Z_0(K; R) = C_0(K; R)$이다.
   - (ii) $K^{(p)} = \emptyset$이면 $Z_p(K; R) = B_p(K; R) = \{0\}$이다.
   - (iii) $K^{(p+1)} = \emptyset$이면 $B_p(K; R) = \{0\}$이다.
5. (부분 복합체) $L$이 $K$의 부분 복합체이고 $j_p = j_{L^{(p)}, K^{(p)}}$라 하자. $c \in C_p(L; R)$가 $L$의 $p$-순환인 것은 정확히 $j_p(c)$가 $K$의 $p$-순환일 때이다. $b$가 $L$의 $p$-경계이면 $j_p(b)$는 $K$의 $p$-경계이다.
6. (체 계수) $R$가 [[field|체]] $F$이면 $Z_p(K; F)$와 $B_p(K; F)$는 [[chain-group|사슬군]]의 (6)의 (ii)로 본 $F$ 위의 벡터공간 $C_p(K; F)$의 부분공간이다.
:::

:::english
Simplicial complexes, $K^{(p)}$ and subcomplexes are as in the entries on simplicial complexes and on subcomplexes and skeleta. $R$ is a commutative ring with unity in the sense of the entry on modules; $R$-homomorphisms are as in the entry on module homomorphisms and isomorphisms, submodules as in the entry on submodules, $\operatorname{span}_R$ as in the entry on generated submodules and finitely generated modules, and $\operatorname{Ker}$ and $\operatorname{Ran}$ as in the entry on the kernel and image of a module homomorphism. Listings of finite sets and sums $\sum_{x \in X}$ over finite sets are as in the entries on the free module on a finite set and on sums over a finite set in an abelian group. Chain groups $C_p(K; R)$ and $e_\sigma$ are as in the entry on chain groups; boundary maps $\partial_p$, $\partial^K_p$ and positions $\operatorname{pos}$ are as in the entry on boundary maps; the extension by zero $j_{Y,X}$ is as in the entry on the free module on a finite set.

**Cycles and boundaries.** For a simplicial complex $K$ and an integer $p$, using the boundary maps $\partial_p : C_p(K; R) \to C_{p-1}(K; R)$ and $\partial_{p+1} : C_{p+1}(K; R) \to C_p(K; R)$ of $K$, put
$$
\begin{aligned}
Z_p(K; R) &= \operatorname{Ker} \partial_p, \\
B_p(K; R) &= \operatorname{Ran} \partial_{p+1}.
\end{aligned}
$$
The elements of $Z_p(K; R)$ are called **$p$-cycles** of $K$ (with coefficients in $R$), and the elements of $B_p(K; R)$ are called **$p$-boundaries** of $K$ (with coefficients in $R$). If $R = \mathbb{Z}$ we abbreviate $Z_p(K; \mathbb{Z})$ and $B_p(K; \mathbb{Z})$ to $Z_p(K)$ and $B_p(K)$.

The following hold, where $K$ is a simplicial complex and $p$ is an integer.

1. (Submodules) $Z_p(K; R)$ and $B_p(K; R)$ are submodules of $C_p(K; R)$, and $B_p(K; R) \subseteq Z_p(K; R)$. Hence $B_p(K; R)$ is a submodule of the $R$-module $Z_p(K; R)$ obtained by (2) of the entry on submodules.
2. (Elements)
   - (i) $c \in C_p(K; R)$ is a $p$-cycle exactly when $\partial_p(c) = 0$, and a $p$-boundary exactly when there is $d \in C_{p+1}(K; R)$ with $\partial_{p+1}(d) = c$.
   - (ii) Let $p \ge 1$ and $c \in C_p(K; R)$. For each $\tau \in K^{(p-1)}$ put $A_\tau = \{v \in V(K) - \tau : \tau \cup \{v\} \in K\}$. Then $c$ is a $p$-cycle exactly when for every $\tau \in K^{(p-1)}$
     $$
     \begin{aligned}
     &\sum_{v \in A_\tau} (-1)^{\operatorname{pos}_{\tau \cup \{v\}}(v)} \\
     &\qquad \cdot c(\tau \cup \{v\}) = 0.
     \end{aligned}
     $$
3. (Generators of the boundaries) For every $d \in C_{p+1}(K; R)$ we have $\partial_{p+1}(d) = \sum_{\sigma \in K^{(p+1)}} d(\sigma)\,\partial_{p+1}(e_\sigma)$. Hence if $n = |K^{(p+1)}|$ and $h$ is a listing of $K^{(p+1)}$, then
   $$
   \begin{aligned}
   &B_p(K; R) \\
   &\quad = \operatorname{span}_R\bigl(\partial_{p+1}(e_{h(1)}), \\
   &\qquad\quad \dots, \partial_{p+1}(e_{h(n)})\bigr).
   \end{aligned}
   $$
4. (When they vanish)
   - (i) If $p \le 0$, then $Z_p(K; R) = C_p(K; R)$. In particular $Z_0(K; R) = C_0(K; R)$.
   - (ii) If $K^{(p)} = \emptyset$, then $Z_p(K; R) = B_p(K; R) = \{0\}$.
   - (iii) If $K^{(p+1)} = \emptyset$, then $B_p(K; R) = \{0\}$.
5. (Subcomplexes) Let $L$ be a subcomplex of $K$ and $j_p = j_{L^{(p)}, K^{(p)}}$. A chain $c \in C_p(L; R)$ is a $p$-cycle of $L$ exactly when $j_p(c)$ is a $p$-cycle of $K$. If $b$ is a $p$-boundary of $L$, then $j_p(b)$ is a $p$-boundary of $K$.
6. (Field coefficients) If $R$ is a field $F$, then $Z_p(K; F)$ and $B_p(K; F)$ are subspaces of the vector space $C_p(K; F)$ over $F$ given by (6)(ii) of the entry on chain groups.
:::

## 직관

$p$-순환은 경계가 $0$인 $p$-사슬입니다. $1$-사슬에서 (2)의 (ii)를 꼭짓점 $\tau = \{v\}$에 쓰면, 변을 작은 꼭짓점에서 큰 꼭짓점으로 향한 것으로 볼 때 $v$로 들어오는 변의 계수의 합에서 $v$에서 나가는 변의 계수의 합을 뺀 것이 $0$이라는 조건이 됩니다. 들어온 만큼 나가므로, 삼각형의 둘레를 한 바퀴 도는 사슬처럼 닫힌 모양이 순환이 됩니다.

$p$-경계는 $(p+1)$-사슬의 경계로 나타나는 $p$-사슬입니다. [[boundary-of-boundary-is-zero|경계의 경계는 0]]에 의해 경계의 경계는 $0$이므로 모든 $p$-경계는 $p$-순환입니다. 거꾸로는 성립하지 않을 수 있습니다. 꽉 찬 삼각형에서는 둘레를 도는 $1$-순환이 삼각형의 경계이지만, 둘레만 있는 복합체에서는 $2$-단체가 없어서 그 순환이 $1$-경계가 아닙니다. 순환 가운데 경계가 아닌 것이 얼마나 있는지를 재는 것이 호몰로지입니다.

"$p$-경계"는 위상수학 입문의 경계 $\partial A$(집합의 경계점 전체)와 다른 말이므로 늘 차원을 붙여 씁니다. $p \le 0$이면 $\partial_p$가 영 준동형이어서 모든 $p$-사슬이 순환이고, $p$-단체가 없으면 순환도 경계도 영 사슬뿐입니다.

## 증명

:::idea
(1)은 핵과 상이 부분가군이라는 것과 경계의 경계가 $0$이라는 것이다. (2)는 정의와 경계 사상의 값 공식, (3)은 사슬군의 기저에서 값으로 준동형을 계산하는 식, (4)는 영 준동형과 영가군, (5)는 경계 사상이 영으로 넓히기와 바뀐다는 것이다.
:::

:::hint
(5)의 첫 문장의 "거꾸로"는 $j_{p-1}$이 단사라는 것을 씁니다.
:::

:::proof
**(1)의 증명.** [[kernel-and-image-of-module-homomorphism|가군 준동형의 핵과 상]]의 (1)에 의해 $\operatorname{Ker} \partial_p$와 $\operatorname{Ran} \partial_{p+1}$은 $C_p(K; R)$의 부분가군이다. $b \in B_p(K; R)$이면 $b = \partial_{p+1}(d)$인 $d \in C_{p+1}(K; R)$가 있고, [[boundary-of-boundary-is-zero|경계의 경계는 0]]을 정수 $p + 1$에 쓰면 $\partial_p \circ \partial_{p+1}$이 영 준동형이므로 $\partial_p(b) = \partial_p(\partial_{p+1}(d)) = 0$이다. 따라서 $b \in Z_p(K; R)$이다. 마지막 문장은 [[submodule|부분가군]]의 (5)를 $N = Z_p(K; R)$, $P = B_p(K; R)$에 쓴 것이다.

**(2)의 증명.** (i)은 $\operatorname{Ker}$와 $\operatorname{Ran}$의 정의이다. (ii) [[free-module-on-a-finite-set|유한집합 위의 자유 가군]]의 (1)에 의해 $C_{p-1}(K; R) = R^{K^{(p-1)}}$의 영원은 모든 값이 $0$인 함수이고, 두 원소가 같은 것은 정확히 모든 점에서 값이 같을 때이다. 따라서 $\partial_p(c) = 0$인 것은 정확히 모든 $\tau \in K^{(p-1)}$에서 $\partial_p(c)(\tau) = 0$일 때이고, [[boundary-map|경계 사상]]의 (2)의 (iii)에 의해 $\partial_p(c)(\tau)$는 (ii)의 식의 왼쪽이다.

**(3)의 증명.** [[chain-group|사슬군]]의 (4)를 정수 $p + 1$, $M = C_p(K; R)$, $y(\sigma) = \partial_{p+1}(e_\sigma)$에 쓰면, 모든 $\sigma \in K^{(p+1)}$에서 $T(e_\sigma) = \partial_{p+1}(e_\sigma)$인 $R$-준동형 $T$는 하나뿐이고 그것은 $T(d) = \sum_{\sigma \in K^{(p+1)}} d(\sigma)\,\partial_{p+1}(e_\sigma)$인 함수이다. $\partial_{p+1}$이 그런 $R$-준동형이므로 첫 등식이 성립한다. 사슬군의 (2)에 의해 길이 $n$인 열 $e_{h(1)}, \dots, e_{h(n)}$은 $C_{p+1}(K; R)$의 기저이므로 $C_{p+1}(K; R)$를 생성한다. 가군 준동형의 핵과 상의 (4)에 의해
$$
\begin{aligned}
&\operatorname{Ran} \partial_{p+1} \\
&\quad = \partial_{p+1}\bigl(\operatorname{span}_R(e_{h(1)}, \dots, e_{h(n)})\bigr) \\
&\quad = \operatorname{span}_R\bigl(\partial_{p+1}(e_{h(1)}), \\
&\qquad\quad \dots, \partial_{p+1}(e_{h(n)})\bigr)
\end{aligned}
$$
이다. $n = 0$이어도 같은 항목의 (4)는 $0$ 이상인 정수 $n$에서 성립한다.

**(4)의 증명.** (i) $p \le 0$이면 경계 사상의 (5)에 의해 $\partial_p$는 영 준동형이므로 그 핵은 $C_p(K; R)$ 전체이다. (ii) [[chain-group|사슬군]]의 (1)에 의해 $C_p(K; R)$는 영가군, 곧 $\{0\}$이다. $Z_p(K; R)$와 $B_p(K; R)$는 그 부분가군이므로 $0$을 원소로 갖고 $\{0\}$에 포함되어 $\{0\}$이다. (iii) 사슬군의 (1)에 의해 $C_{p+1}(K; R) = \{0\}$이고, [[module-homomorphism|가군 준동형과 동형사상]]의 (1)에 의해 $\partial_{p+1}(0) = 0$이므로 $\operatorname{Ran} \partial_{p+1} = \{0\}$이다.

**(5)의 증명.** 경계 사상의 (6)에 의해 $\partial^K_p(j_p(c)) = j_{p-1}(\partial^L_p(c))$이다. $\partial^L_p(c) = 0$이면 가군 준동형과 동형사상의 (1)에 의해 오른쪽은 $0$이다. 거꾸로 오른쪽이 $0$이면, 사슬군의 (5)에 의해 $j_{p-1} = j_{L^{(p-1)}, K^{(p-1)}}$은 단사인 $R$-준동형이므로 가군 준동형의 핵과 상의 (3)에 의해 그 핵은 $\{0\}$이고 $\partial^L_p(c) = 0$이다. $b = \partial^L_{p+1}(d)$, $d \in C_{p+1}(L; R)$이면 경계 사상의 (6)을 정수 $p + 1$에 써서 $j_p(b) = j_p(\partial^L_{p+1}(d)) = \partial^K_{p+1}(j_{p+1}(d))$이고, 이것은 $K$의 $p$-경계이다.

**(6)의 증명.** (1)에 의해 둘은 $C_p(K; F)$의 부분가군이고, [[submodule|부분가군]]의 (7)에 의해 $F$-가군의 부분가군은 정확히 부분공간이다.
:::

## 예시와 반례

:::example[삼각형의 둘레를 도는 1-순환]
$T$를 $\{0, 1, 2\}$ 위의 꽉 찬 단체, $P$를 $\{0, 1, 2\}$ 위의 단체의 둘레라 하고([[simplicial-complex-examples|단체 복합체의 예]]의 (1), (2)), 두 복합체에서 같은 $1$-사슬
$$
\begin{aligned}
z &= [0, 1] + [1, 2] + [2, 0] \\
&= e_{\{0, 1\}} + e_{\{1, 2\}} - e_{\{0, 2\}}
\end{aligned}
$$
를 봅니다. [[boundary-map|경계 사상]]의 (4)의 (i)에 의해
$$
\begin{aligned}
\partial_1(z) &= ([1] - [0]) + ([2] - [1]) \\
&\quad - ([2] - [0]) = 0
\end{aligned}
$$
이므로 $z$는 $T$와 $P$ 모두의 $1$-순환입니다. $T$에서는 경계 사상의 (4)의 (ii)에 의해 $\partial_2([0, 1, 2]) = [1, 2] - [0, 2] + [0, 1] = z$이므로 $z$는 $1$-경계이고, (3)에 의해 $B_1(T; R) = \{r z : r \in R\}$입니다.
:::

:::example[꼭짓점에서 읽는 순환의 조건]
$P$를 위의 예의 삼각형의 둘레라 하고 $c = a\,e_{\{0, 1\}} + b\,e_{\{0, 2\}} + d\,e_{\{1, 2\}}$($a, b, d \in R$)라 합시다. (2)의 (ii)를 $\tau = \{0\}$, $\{1\}$, $\{2\}$에 쓰면 조건은 차례로
$$
-a - b = 0, \quad a - d = 0, \quad b + d = 0
$$
입니다. 예컨대 $\tau = \{1\}$에서 $A_\tau = \{0, 2\}$이고, $\{0, 1\}$에서 $0$의 자리는 $0$, $\{1, 2\}$에서 $2$의 자리는 $1$이므로 식은 $c(\{0, 1\}) - c(\{1, 2\}) = a - d$입니다. 세 조건은 $d = a$, $b = -a$와 같으므로 $Z_1(P; R) = \{a z : a \in R\}$입니다. 여기서 $z$는 위의 예의 $1$-순환입니다.
:::

:::counterexample[삼각형의 둘레에서 1-경계가 아닌 1-순환]
위의 $P$에는 $2$-단체가 없으므로 (4)의 (iii)에 의해 $B_1(P; R) = \{0\}$입니다. $z$는 $\{0, 1\}$에서 값이 $1 \ne 0$이므로 영 사슬이 아니고, 따라서 $z$는 $P$의 $1$-순환이지만 $P$의 $1$-경계가 아닙니다. 같은 사슬이 $T$에서는 $1$-경계였으므로, 순환이 경계인지는 사슬만이 아니라 그 사슬을 담은 복합체에 따라 정해집니다.
:::

## 확인 질문

:::check[$\{0, 1, 2\}$ 위의 단체의 둘레에서 $e_{\{0, 1\}} + e_{\{1, 2\}} + e_{\{0, 2\}}$는 $1$-순환인가?]
$R$에서 $1 + 1 = 0$일 때만 그렇습니다. 경계는 $(e_{\{1\}} - e_{\{0\}}) + (e_{\{2\}} - e_{\{1\}}) + (e_{\{2\}} - e_{\{0\}}) = -2e_{\{0\}} + 2e_{\{2\}}$이고, 이것이 $0$인 것은 정확히 $R$에서 $2 = 0$일 때입니다.
:::

:::check[단체 복합체 $K$에서 $Z_0(K; R)$는?]
$C_0(K; R)$ 전체입니다. (4)의 (i)에 의해 $\partial_0$이 영 준동형이므로 모든 $0$-사슬이 $0$-순환입니다.
:::
