---
title: 차원보다 큰 곳의 호몰로지
title_en: Homology Above the Dimension
aliases: [차원 위의 호몰로지는 0, 최고 차원의 호몰로지, 뼈대의 호몰로지, homology vanishes above the dimension, top-dimensional homology, homology of a skeleton]
kind: theorem
proof: full
field: algebraic-topology
msc: ["55U10"]
level: undergrad
summary: 단체 복합체에 p-단체가 없으면 p번째 호몰로지는 영가군이다. 그래서 음수 차원, 빈 복합체, 복합체의 차원보다 큰 차원의 호몰로지는 모두 영가군이고, 복합체의 차원 d 에서는 경계가 영뿐이어서 d번째 호몰로지가 d-순환 전체와 동형이다. 또 p + 1 차원까지의 단체만 남긴 뼈대는 p번째까지의 순환·경계·호몰로지가 원래 복합체의 것과 같고, q-뼈대의 q번째 호몰로지는 q-순환 전체와 동형이다.
requires: [set, subset, function, finite-set, abstract-simplicial-complex, subcomplex-and-skeleton, module, module-homomorphism, submodule, quotient-module, free-module-on-a-finite-set, chain-group, boundary-map, cycles-and-boundaries, simplicial-homology, simplicial-complex-examples, homology-of-small-complexes]
sources:
  - ref: joswig-computing-invariants
    loc: "Homology 절, Definitions 소절, invariants-body.tex:62–63"
    checked: original
    note: "출처는 복합체의 차원을 가장 큰 면의 차원으로 두고, k > dim Δ 이면 C_k(Δ; R) = 0 이고 따라서 H_k(Δ; R) = 0 이라고 적는다. 이 항목의 (1)의 (iii)이 이에 해당한다."
  - ref: robins-algebraic-topology
    loc: "Basic properties of homology groups 소절, arxiv_version.tex:467"
    checked: original
    note: "출처는 성질 목록에서 복합체의 모든 단체의 차원이 m 이하이면 k > m 에서 H_k = {0} 이라고 적는다. 이 항목의 (1)의 (iii)이 이에 해당한다."
  - ref: postol-algebraic-topology-for-data-scientists
    loc: "4.1.2 소절, Definition 4.1.10 뒤 문단, p.56"
    checked: original
    note: "출처는 dim K 를 가장 높은 차원의 단체의 차원으로 두고 p > dim K 나 p < 0 이면 C_p(K) = 0 으로 둔다고 적는다. 이 항목의 (1)의 (i), (iii)은 이 사슬군에서 나오는 호몰로지의 진술이다."
status: reviewed
added: 2026-12-17
review_note: "2026-12-17 자기 검토와 지휘자 확인. H_0 의 동형 증명과 경계 행렬의 진술 대조"
updated: 2026-12-17
---

:::statement
단체 복합체, $K^{(p)}$, 복합체의 차원은 [[abstract-simplicial-complex|단체 복합체]]의 것이고, $q$-뼈대 $K^{\le q}$는 [[subcomplex-and-skeleton|부분 복합체와 뼈대]]의 것이다. $R$는 [[module|가군]]의 뜻에서 단위원을 갖는 가환환이고, 영가군은 그 항목의 것, 동형사상과 $\cong$은 [[module-homomorphism|가군 준동형과 동형사상]]의 것, 표준 준동형 $\pi_N$은 [[quotient-module|몫가군]]의 것이다. 사슬군 $C_p(K; R)$는 [[chain-group|사슬군]]의 것, 경계 사상 $\partial_p$, $\partial^K_p$는 [[boundary-map|경계 사상]]의 것, $Z_p(K; R)$와 $B_p(K; R)$는 [[cycles-and-boundaries|순환과 경계]]의 것, $H_p(K; R)$는 [[simplicial-homology|단체 호몰로지]]의 것이다.

$K$가 단체 복합체이고 $p$가 정수라 하자.

1. (단체가 없는 차원) $K^{(p)} = \emptyset$이면 $C_p(K; R)$, $Z_p(K; R)$, $B_p(K; R)$, $H_p(K; R)$는 모두 영가군이다. 특히 다음 각 경우에 $H_p(K; R)$는 영가군이다.
   - (i) $p < 0$이다.
   - (ii) $K = \emptyset$이다(이때 모든 정수 $p$에서).
   - (iii) $K \ne \emptyset$이고 $p$가 $K$의 차원보다 크다.
2. (최고 차원) $K^{(p+1)} = \emptyset$이면 $B_p(K; R) = \{0\}$이고 $\pi_{B_p(K; R)} : Z_p(K; R) \to H_p(K; R)$는 동형사상이다. 특히 $K \ne \emptyset$이고 $d$가 $K$의 차원이면 $H_d(K; R) \cong Z_d(K; R)$이다.
3. (뼈대) $q$가 정수이고 $L = K^{\le q}$라 하자.
   - (i) $i \le q$인 모든 정수 $i$에서 $C_i(L; R) = C_i(K; R)$이고 $\partial^L_i = \partial^K_i$이다.
   - (ii) $p \le q - 1$이면 $Z_p(L; R) = Z_p(K; R)$, $B_p(L; R) = B_p(K; R)$이고, $H_p(L; R)$는 $R$-가군으로서 $H_p(K; R)$와 같다.
   - (iii) $Z_q(L; R) = Z_q(K; R)$이고, $\pi_{B_q(L; R)} : Z_q(L; R) \to H_q(L; R)$는 동형사상이다. 따라서 $H_q(K^{\le q}; R) \cong Z_q(K; R)$이다.
:::

:::english
Simplicial complexes, $K^{(p)}$ and the dimension of a complex are as in the entry on simplicial complexes, and the $q$-skeleton $K^{\le q}$ as in the entry on subcomplexes and skeleta. $R$ is a commutative ring with unity in the sense of the entry on modules; the zero module is as there, isomorphisms and $\cong$ as in the entry on module homomorphisms and isomorphisms, and the canonical homomorphism $\pi_N$ as in the entry on quotient modules. Chain groups $C_p(K; R)$ are as in the entry on chain groups, boundary maps $\partial_p$, $\partial^K_p$ as in the entry on boundary maps, $Z_p(K; R)$ and $B_p(K; R)$ as in the entry on cycles and boundaries, and $H_p(K; R)$ as in the entry on simplicial homology.

Let $K$ be a simplicial complex and $p$ an integer.

1. (Dimensions without simplices) If $K^{(p)} = \emptyset$, then $C_p(K; R)$, $Z_p(K; R)$, $B_p(K; R)$ and $H_p(K; R)$ are all zero modules. In particular $H_p(K; R)$ is the zero module in each of the following cases.
   - (i) $p < 0$.
   - (ii) $K = \emptyset$ (then for every integer $p$).
   - (iii) $K \ne \emptyset$ and $p$ is greater than the dimension of $K$.
2. (Top dimension) If $K^{(p+1)} = \emptyset$, then $B_p(K; R) = \{0\}$ and $\pi_{B_p(K; R)} : Z_p(K; R) \to H_p(K; R)$ is an isomorphism. In particular, if $K \ne \emptyset$ and $d$ is the dimension of $K$, then $H_d(K; R) \cong Z_d(K; R)$.
3. (Skeleta) Let $q$ be an integer and $L = K^{\le q}$.
   - (i) For every integer $i \le q$ we have $C_i(L; R) = C_i(K; R)$ and $\partial^L_i = \partial^K_i$.
   - (ii) If $p \le q - 1$, then $Z_p(L; R) = Z_p(K; R)$, $B_p(L; R) = B_p(K; R)$, and $H_p(L; R)$ is the same $R$-module as $H_p(K; R)$.
   - (iii) $Z_q(L; R) = Z_q(K; R)$, and $\pi_{B_q(L; R)} : Z_q(L; R) \to H_q(L; R)$ is an isomorphism. Hence $H_q(K^{\le q}; R) \cong Z_q(K; R)$.
:::

## 직관

호몰로지는 순환을 경계로 나눈 것이므로, $p$-단체가 하나도 없으면 $p$-사슬이 영 사슬뿐이고 나눌 것도 남는 것도 없습니다. 차원 $d$인 복합체에는 $(d+1)$-단체가 없으므로 $d$-경계가 영뿐이고, $d$번째 호몰로지는 $d$-순환을 그대로 모은 것이 됩니다.

$p$번째 호몰로지를 정하는 데 쓰이는 것은 $p$-사슬과 $\partial_p$, $\partial_{p+1}$뿐이므로 $(p+1)$-단체까지만 보면 됩니다. 그래서 $(p+1)$차원보다 높은 단체를 지운 뼈대는 $p$번째까지의 호몰로지를 바꾸지 않습니다. 반대로 $q$-뼈대의 $q$번째 호몰로지는 $(q+1)$-단체를 지웠으므로 메워지던 순환이 더는 경계가 아니게 되어, $q$-순환 전체와 동형이 됩니다. 꽉 찬 삼각형의 $1$-뼈대가 삼각형의 둘레인 것이 그 예입니다.

## 증명

:::idea
모두 단체가 없는 차원에서 사슬군이 영가군이라는 것과, 뼈대가 $q$ 이하의 차원에서 원래 복합체와 같은 단체를 갖는다는 것에서 나온다.
:::

:::proof
**(1)의 증명.** $K^{(p)} = \emptyset$이면 [[chain-group|사슬군]]의 (1)에 의해 $C_p(K; R)$는 영가군이고, [[cycles-and-boundaries|순환과 경계]]의 (4)의 (ii)에 의해 $Z_p(K; R) = B_p(K; R) = \{0\}$이며, [[simplicial-homology|단체 호몰로지]]의 (3)에 의해 $H_p(K; R)$는 영가군이다. (i) $p < 0$이면 [[abstract-simplicial-complex|단체 복합체]]의 (2)에 의해 $K^{(p)} = \emptyset$이다. (ii) $K = \emptyset$이면 $K^{(p)} \subseteq K$이므로 $K^{(p)} = \emptyset$이다. (iii) 단체 복합체의 (4)에 의해 $p$가 $K$의 차원보다 크면 $K^{(p)} = \emptyset$이다.

**(2)의 증명.** 순환과 경계의 (4)의 (iii)과 단체 호몰로지의 (4)이다. $K \ne \emptyset$이고 $d$가 $K$의 차원이면 단체 복합체의 (4)에 의해 $K^{(d+1)} = \emptyset$이므로 $p = d$에 쓸 수 있다.

**(3)의 증명.** (i) [[subcomplex-and-skeleton|부분 복합체와 뼈대]]의 (3)의 (i)에 의해 $L$은 $K$의 부분 복합체이고, $i \le q$이면 $L^{(i)} = K^{(i)}$이다. 따라서 $C_i(L; R) = R^{L^{(i)}} = R^{K^{(i)}} = C_i(K; R)$이다. $i - 1 \le q$이기도 하므로 $L^{(i-1)} = K^{(i-1)}$이고, [[free-module-on-a-finite-set|유한집합 위의 자유 가군]]의 (7)의 (iii)에 의해 $j_{L^{(i)}, K^{(i)}}$와 $j_{L^{(i-1)}, K^{(i-1)}}$은 항등함수이다. [[boundary-map|경계 사상]]의 (6)에 의해 $\partial^K_i \circ j_{L^{(i)}, K^{(i)}} = j_{L^{(i-1)}, K^{(i-1)}} \circ \partial^L_i$이므로 $\partial^K_i = \partial^L_i$이다.

(ii) $p \le q - 1$이면 $p \le q$이고 $p + 1 \le q$이므로 (i)에 의해 $\partial^L_p = \partial^K_p$이고 $\partial^L_{p+1} = \partial^K_{p+1}$이다. 따라서 그 핵과 상이 같아 $Z_p(L; R) = Z_p(K; R)$이고 $B_p(L; R) = B_p(K; R)$이다. 몫가군 $H_p(L; R) = Z_p(L; R)/B_p(L; R)$는 원소(잉여류)와 두 연산이 $Z_p$와 $B_p$로 정해지므로 $H_p(K; R)$와 같다.

(iii) (i)에 의해 $\partial^L_q = \partial^K_q$이므로 $Z_q(L; R) = Z_q(K; R)$이다. 부분 복합체와 뼈대의 (3)의 (i)에 의해 $L^{(q+1)} = \emptyset$이므로 (2)에 의해 $\pi_{B_q(L; R)}$는 동형사상이다.
:::

## 예시와 반례

:::example[꽉 찬 삼각형의 뼈대]
$T$를 $\{0, 1, 2\}$ 위의 꽉 찬 단체라 하면 그 차원은 $2$이므로 (1)에 의해 $p \ge 3$에서 $H_p(T; R)$는 영가군이고, (2)에 의해 $H_2(T; R) \cong Z_2(T; R)$입니다. [[subcomplex-and-skeleton|부분 복합체와 뼈대]]의 (3)의 (ii)에 의해 $T^{\le 1} = T^{(0)} \cup T^{(1)}$이고, [[simplicial-complex-examples|단체 복합체의 예]]의 (2)에 의해 이것은 $\{0, 1, 2\}$ 위의 단체의 둘레입니다. (3)의 (ii)를 $q = 1$, $p = 0$에 쓰면 $H_0(T^{\le 1}; R)$와 $H_0(T; R)$는 같은 $R$-가군이고, (3)의 (iii)에 의해 $H_1(T^{\le 1}; R) \cong Z_1(T; R)$입니다.
:::

:::counterexample[$q$-뼈대의 $q$번째 호몰로지는 원래의 것과 다를 수 있다]
(3)의 (ii)는 $p \le q - 1$에서만 성립합니다. 위의 $T$와 $q = 1$에서 [[homology-of-small-complexes|작은 복합체의 호몰로지]]의 (4)에 의해 $H_1(T; R)$는 영가군이지만, (5)에 의해 $H_1(T^{\le 1}; R) \cong R$이고 $R$는 $0 \ne 1$이므로 영가군이 아닙니다. $(q+1)$-단체를 지우면 $q$-경계가 사라집니다.
:::

## 확인 질문

:::check[차원이 $0$인 복합체의 $H_0(K; R)$는?]
(2)에 의해 $H_0(K; R) \cong Z_0(K; R)$이고, [[cycles-and-boundaries|순환과 경계]]의 (4)의 (i)에 의해 $Z_0(K; R) = C_0(K; R)$입니다. 곧 $0$-사슬 전체와 동형입니다.
:::

:::check[$q < 0$이면 $K^{\le q}$의 호몰로지는?]
[[subcomplex-and-skeleton|부분 복합체와 뼈대]]의 (3)의 (ii)에 의해 $K^{\le q} = \emptyset$이므로, (1)의 (ii)에 의해 모든 차원에서 영가군입니다.
:::
