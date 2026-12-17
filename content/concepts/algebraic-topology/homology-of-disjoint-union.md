---
title: 꼭짓점이 서로소인 부분 복합체들의 호몰로지
title_en: Homology of a Disjoint Union of Subcomplexes
aliases: [서로소인 합의 호몰로지, 연결 성분별 호몰로지, homology of a disjoint union, homology splits over components]
kind: theorem
proof: full
field: algebraic-topology
msc: ["55U10"]
level: undergrad
summary: 복합체가 꼭짓점 집합이 서로소인 부분 복합체 몇 개로 이루어져 있으면, 사슬과 순환과 경계가 모두 조각마다 나뉘고, 조각마다의 호몰로지의 직합에서 전체의 호몰로지로 가는 자연스러운 준동형이 동형사상이다. 특히 복합체의 호몰로지는 연결 성분이 유도하는 부분 복합체들의 호몰로지의 직합과 동형이다.
requires: [set, subset, function, injective-surjective-bijective, finite-set, abstract-simplicial-complex, subcomplex-and-skeleton, simplicial-complex-examples, graph-of-a-simplicial-complex, components-of-a-graph, finite-sums-in-a-ring, sum-over-a-finite-set-in-an-abelian-group, module, module-homomorphism, submodule, kernel-and-image-of-module-homomorphism, quotient-module, first-isomorphism-theorem-for-modules, direct-sum-of-modules, internal-direct-sum-of-submodules, free-module, free-module-on-a-finite-set, integral-domain, rank-of-free-module-over-a-domain, chain-group, boundary-map, cycles-and-boundaries, simplicial-homology, homology-of-small-complexes, zeroth-homology-and-components]
sources:
  - ref: robins-algebraic-topology
    loc: "Basic properties of homology groups 소절, arxiv_version.tex:457–458"
    checked: original
    note: "출처는 성질 목록의 첫 항목으로, 단체 복합체가 연결 성분 N 개로 X = X_1 ∪ ⋯ ∪ X_N 이면 H_0 이 계수군 N 개의 직합과 동형이고 H_k(X) = H_k(X_1) ⊕ ⋯ ⊕ H_k(X_N) 이라고 적으며 증명은 없다. 이 항목의 (3)이 꼭짓점이 서로소인 부분 복합체 일반에 대한 진술이고, (4)가 연결 성분에 대한 진술이다."
  - ref: joswig-computing-invariants
    loc: "Homology 절, Examples 소절, invariants-body.tex:145–148"
    checked: original
    note: "출처는 두 복합체의 서로소인 합에서 꼭짓점 하나씩을 같게 놓은 쐐기 Δ ∨ Δ' 에 대하여 k ≥ 1 에서 H_k(Δ ∨ Δ'; R) ≅ H_k(Δ; R) ⊕ H_k(Δ'; R) 가 'immediate' 라고 적는다. 이 항목은 꼭짓점을 같게 놓지 않은 경우만 다루고, '꼭짓점을 공유하는 두 변' 반례는 두 변이 꼭짓점 하나를 공유할 때 0번째 호몰로지에서 (3)의 준동형이 단사가 아님을 보이며, 이것은 출처가 k ≥ 1 에서만 직합을 적는 것과 맞는다."
status: reviewed
added: 2026-12-17
updated: 2026-12-17
review_note: "2026-12-17 자기 검토와 지휘자 확인. Joswig·Postol 근거 줄과 그래프 H1 의 귀납 증명을 확인"
---

:::statement
단체 복합체, $V(K)$, $K^{(p)}$는 [[abstract-simplicial-complex|단체 복합체]]의 것이고, 부분 복합체와 유도된 부분 복합체 $K[W]$는 [[subcomplex-and-skeleton|부분 복합체와 뼈대]]의 것이다. 복합체의 그래프 $G_K$는 [[graph-of-a-simplicial-complex|단체 복합체의 그래프와 연결]]의 것이고, $\mathcal{C}_G$는 [[components-of-a-graph|연결 그래프와 그래프의 연결 성분]]의 것이다. $R$는 [[module|가군]]의 뜻에서 단위원을 갖는 가환환이고, $R$-준동형, 동형사상, $\cong$은 [[module-homomorphism|가군 준동형과 동형사상]]의 것, 직합 $\bigoplus_{i=1}^{n} M_i$와 $x_i$(성분)는 [[direct-sum-of-modules|가군의 유한 직합]]의 것, 내부 직합은 [[internal-direct-sum-of-submodules|부분가군의 내부 직합]]의 것, 자유 계수는 [[rank-of-free-module-over-a-domain|정역 위 자유 가군의 자유 계수]]의 것이다. 영으로 넓히기 $j_{Y, X}$, 제한 $f|_Y$, 나열은 [[free-module-on-a-finite-set|유한집합 위의 자유 가군]]의 것이다. 사슬군 $C_p(K; R)$는 [[chain-group|사슬군]]의 것, 경계 사상 $\partial^K_p$는 [[boundary-map|경계 사상]]의 것, $Z_p(K; R)$, $B_p(K; R)$는 [[cycles-and-boundaries|순환과 경계]]의 것, $H_p(K; R)$는 [[simplicial-homology|단체 호몰로지]]의 것이다.

$K$가 단체 복합체이고 $n \ge 1$이며 $K_1, \dots, K_n$이 $K$의 부분 복합체의 열이라 하자. 다음 두 조건이 성립한다고 하자.

- (a) $K$의 모든 단체는 어떤 $K_i$의 단체이다.
- (b) $i \ne l$이면 $V(K_i) \cap V(K_l) = \emptyset$이다.

정수 $p$와 $1 \le i \le n$에서 $j^i_p = j_{K_i^{(p)}, K^{(p)}} : C_p(K_i; R) \to C_p(K; R)$로 쓴다. 그러면 다음이 성립한다.

1. (사슬의 분해) 모든 정수 $p$에서 $K^{(p)}$의 모든 원소는 정확히 하나의 $i$에서 $K_i^{(p)}$의 원소이다. $x \in C_p(K_l; R)$이면 $j^l_p(x)|_{K_l^{(p)}} = x$이고, $i \ne l$이면 $j^l_p(x)|_{K_i^{(p)}} = 0$이다. 모든 $c \in C_p(K; R)$에서
   $$
   c = \sum_{i=1}^{n} j^i_p\bigl(c|_{K_i^{(p)}}\bigr)
   $$
   이고, $C_p(K; R)$는 부분가군 $\operatorname{Ran} j^1_p, \dots, \operatorname{Ran} j^n_p$의 내부 직합이다.
2. (경계와 순환) 모든 정수 $p$와 $c \in C_p(K; R)$, $1 \le i \le n$에서
   $$
   \partial^K_p(c)|_{K_i^{(p-1)}} = \partial^{K_i}_p\bigl(c|_{K_i^{(p)}}\bigr)
   $$
   이다. $c \in Z_p(K; R)$인 것은 정확히 모든 $i$에서 $c|_{K_i^{(p)}} \in Z_p(K_i; R)$일 때이고, $c \in B_p(K; R)$인 것은 정확히 모든 $i$에서 $c|_{K_i^{(p)}} \in B_p(K_i; R)$일 때이다.
3. (호몰로지) 모든 정수 $p$와 $1 \le i \le n$에서, 함수 $J^i_p : H_p(K_i; R) \to H_p(K; R)$로서 모든 $z \in Z_p(K_i; R)$에서
   $$
   \begin{aligned}
   &J^i_p\bigl(z + B_p(K_i; R)\bigr) \\
   &\quad = j^i_p(z) + B_p(K; R)
   \end{aligned}
   $$
   인 것이 정확히 하나 있고, 그것은 $R$-준동형이다. 각 $x$에서 값이 $\sum_{i=1}^{n} J^i_p(x_i)$인 함수
   $$
   S : \bigoplus_{i=1}^{n} H_p(K_i; R) \to H_p(K; R)
   $$
   는 동형사상이다. 따라서 $H_p(K; R) \cong \bigoplus_{i=1}^{n} H_p(K_i; R)$이다.
4. (연결 성분) $K$가 빈 복합체가 아니고 $\mathcal{C} = \mathcal{C}_{G_K}$, $m = |\mathcal{C}|$이며 $h$가 $\mathcal{C}$의 나열이면, 부분 복합체의 열 $K[h(1)], \dots, K[h(m)]$은 (a), (b)를 만족한다. 따라서 모든 정수 $p$에서
   $$
   H_p(K; R) \cong \bigoplus_{i=1}^{m} H_p(K[h(i)]; R)
   $$
   이다.
5. (자유 계수) $R$가 [[integral-domain|정역]]이고 $p$가 정수이며, 모든 $i$에서 $H_p(K_i; R)$가 자유 계수 $d_i$인 자유 가군이라 하자. 그러면 $H_p(K; R)$는 자유 계수가 $d_1 + \cdots + d_n$인 자유 가군이다.
:::

:::english
Simplicial complexes, subcomplexes, induced subcomplexes $K[W]$, the graph $G_K$, components $\mathcal{C}_G$, modules over a commutative ring $R$ with identity, direct sums, internal direct sums, rank, the extension by zero $j_{Y,X}$, restrictions $f|_Y$, listings, chain groups, boundary maps, cycles, boundaries and homology are as in the items cited in the Korean statement.

Let $K$ be a simplicial complex, $n \ge 1$, and $K_1, \dots, K_n$ a sequence of subcomplexes of $K$ such that (a) every simplex of $K$ is a simplex of some $K_i$, and (b) $V(K_i) \cap V(K_l) = \emptyset$ for $i \ne l$. Write $j^i_p = j_{K_i^{(p)}, K^{(p)}} : C_p(K_i; R) \to C_p(K; R)$. Then:

1. (Splitting of chains) For every integer $p$, every element of $K^{(p)}$ lies in $K_i^{(p)}$ for exactly one $i$. For $x \in C_p(K_l; R)$ we have $j^l_p(x)|_{K_l^{(p)}} = x$ and $j^l_p(x)|_{K_i^{(p)}} = 0$ for $i \ne l$. Every $c \in C_p(K; R)$ satisfies $c = \sum_{i=1}^{n} j^i_p(c|_{K_i^{(p)}})$, and $C_p(K; R)$ is the internal direct sum of the submodules $\operatorname{Ran} j^1_p, \dots, \operatorname{Ran} j^n_p$.
2. (Boundaries and cycles) For every $p$, $c \in C_p(K; R)$ and $i$, $\partial^K_p(c)|_{K_i^{(p-1)}} = \partial^{K_i}_p(c|_{K_i^{(p)}})$. Moreover $c \in Z_p(K; R)$ exactly when $c|_{K_i^{(p)}} \in Z_p(K_i; R)$ for all $i$, and $c \in B_p(K; R)$ exactly when $c|_{K_i^{(p)}} \in B_p(K_i; R)$ for all $i$.
3. (Homology) For every $p$ and $i$ there is exactly one function $J^i_p : H_p(K_i; R) \to H_p(K; R)$ with $J^i_p(z + B_p(K_i; R)) = j^i_p(z) + B_p(K; R)$ for all $z \in Z_p(K_i; R)$, and it is an $R$-homomorphism. The function $S : \bigoplus_{i=1}^{n} H_p(K_i; R) \to H_p(K; R)$ sending $x$ to $\sum_{i=1}^{n} J^i_p(x_i)$ is an isomorphism. Hence $H_p(K; R) \cong \bigoplus_{i=1}^{n} H_p(K_i; R)$.
4. (Components) If $K$ is nonempty, $\mathcal{C} = \mathcal{C}_{G_K}$, $m = |\mathcal{C}|$ and $h$ is a listing of $\mathcal{C}$, then the subcomplexes $K[h(1)], \dots, K[h(m)]$ satisfy (a) and (b), so $H_p(K; R) \cong \bigoplus_{i=1}^{m} H_p(K[h(i)]; R)$ for every $p$.
5. (Rank) If $R$ is an integral domain and each $H_p(K_i; R)$ is free of rank $d_i$, then $H_p(K; R)$ is free of rank $d_1 + \cdots + d_n$.
:::

## 직관

꼭짓점을 나눠 갖지 않는 조각들은 단체도 나눠 갖지 않습니다. 그래서 사슬은 조각마다 잘라 낸 부분의 합으로 꼭 한 가지로 쓰이고, 경계 사상은 단체의 면을 보는 것이므로 한 조각의 단체를 그 조각 안의 단체로만 보냅니다. 순환인지, 경계인지도 조각마다 따로 따지면 됩니다. 그러니 구멍도 조각마다 따로 세어 더하면 전체의 구멍이 됩니다.

꼭짓점을 하나라도 공유하면 $0$번째 호몰로지에서 이 계산이 깨집니다. 공유한 꼭짓점의 류를 한 조각에서는 더하고 다른 조각에서는 빼면, 두 조각에서는 영이 아닌 류인데 전체에서는 서로 지워지기 때문입니다('꼭짓점을 공유하는 두 변'). 그래서 조각마다의 호몰로지를 그대로 더하면 겹쳐 세게 됩니다.

## 증명

:::idea
$K^{(p)}$를 조각마다 나눈 것이 서로소인 분할이므로 사슬을 조각마다 제한해 다시 넓혀 더하면 원래 사슬이 됩니다. 경계 사상은 부분 복합체의 경계 사상과 영으로 넓히기를 바꾸어 놓을 수 있어서, 제한한 것의 경계가 경계를 제한한 것과 같습니다. 이것으로 순환과 경계가 조각마다 판정되고, 호몰로지의 준동형이 전사이고 단사임이 나옵니다.
:::

:::proof
$p$를 정수로 고정하고 $j^i = j^i_p$로 줄여 쓴다. [[chain-group|사슬군]]의 정의에 의해 $C_p(K; R) = R^{K^{(p)}}$이고, [[subcomplex-and-skeleton|부분 복합체와 뼈대]]와 사슬군의 (5)에 의해 $K_i^{(p)} \subseteq K^{(p)}$이다.

**(1)의 증명.** $\sigma \in K^{(p)}$이면 (a)에 의해 $\sigma \in K_i$인 $i$가 있고 $\sigma$는 원소를 $p + 1$개 가지므로 $\sigma \in K_i^{(p)}$이다. $\sigma \in K_i^{(p)} \cap K_l^{(p)}$이고 $i \ne l$이라 하자. $\sigma$는 공집합이 아니므로([[abstract-simplicial-complex|단체 복합체]]의 정의의 (i)) $x \in \sigma$가 있고, 정의의 (ii)에 의해 $\{x\} \in K_i$, $\{x\} \in K_l$이므로 $x \in V(K_i) \cap V(K_l)$이 되어 (b)에 어긋난다. 따라서 $i$는 하나뿐이고, $i \ne l$이면 $K_i^{(p)} \cap K_l^{(p)} = \emptyset$이다.

$x \in C_p(K_l; R)$이면 [[free-module-on-a-finite-set|유한집합 위의 자유 가군]]의 (7)의 (ii)에 의해 $j^l(x)|_{K_l^{(p)}} = x$이다. 사슬군의 (5)에 의해 $j^l(x)$는 $K^{(p)} - K_l^{(p)}$의 모든 단체에서 값이 $0$이고, $i \ne l$이면 $K_i^{(p)} \subseteq K^{(p)} - K_l^{(p)}$이므로 $j^l(x)|_{K_i^{(p)}} = 0$이다.

$c \in C_p(K; R)$이고 $d = \sum_{i=1}^{n} j^i(c|_{K_i^{(p)}})$라 하자. $\sigma \in K^{(p)}$이고 $l$이 $\sigma \in K_l^{(p)}$인 하나뿐인 번호라 하자. 위에서 보인 것에 의해 $j^l(c|_{K_l^{(p)}})(\sigma) = c(\sigma)$이고, $i \ne l$이면 $\sigma \notin K_i^{(p)}$이므로 $j^i(c|_{K_i^{(p)}})(\sigma) = 0$이다. $\sigma$에서의 값을 보는 함수는 $R$-준동형이므로(유한집합 위의 자유 가군의 (2)) [[finite-sums-in-a-ring|환의 유한 합]]의 (7)과 (6)의 (v)에 의해 $d(\sigma) = c(\sigma)$이다. 따라서 $c = d$이다.

내부 직합을 보이자. 사슬군의 (5)에 의해 $j^i$는 $R$-준동형이므로 $\operatorname{Ran} j^i$는 부분가군이다([[kernel-and-image-of-module-homomorphism|가군 준동형의 핵과 상]]). 위의 등식에 의해 $C_p(K; R) = \operatorname{Ran} j^1 + \cdots + \operatorname{Ran} j^n$이다. 모든 $i$에서 $y_i \in \operatorname{Ran} j^i$이고 $\sum_{i=1}^{n} y_i = 0$이라 하자. $y_i = j^i(x_i)$로 쓰고 $1 \le l \le n$을 고정하면, 제한 $C_p(K; R) \to C_p(K_l; R)$는 $R$-준동형이므로(유한집합 위의 자유 가군의 (7)의 (ii)) 환의 유한 합의 (7)과 위에서 보인 것, (6)의 (v)에 의해
$$
\begin{aligned}
0 &= \Bigl(\sum_{i=1}^{n} j^i(x_i)\Bigr)\Big|_{K_l^{(p)}} \\
&= \sum_{i=1}^{n} j^i(x_i)|_{K_l^{(p)}} = x_l
\end{aligned}
$$
이고 $y_l = j^l(0) = 0$이다. [[internal-direct-sum-of-submodules|부분가군의 내부 직합]]의 (2)의 (ii)에 의해 $C_p(K; R)$는 $\operatorname{Ran} j^1, \dots, \operatorname{Ran} j^n$의 내부 직합이다.

**(2)의 증명.** $c_i = c|_{K_i^{(p)}}$로 쓰자. (1)에 의해 $c = \sum_{l=1}^{n} j^l_p(c_l)$이고, [[boundary-map|경계 사상]]의 (6)에 의해 $\partial^K_p \circ j^l_p = j^l_{p-1} \circ \partial^{K_l}_p$이므로, $\partial^K_p$가 $R$-준동형인 것과 환의 유한 합의 (7)에 의해
$$
\partial^K_p(c) = \sum_{l=1}^{n} j^l_{p-1}\bigl(\partial^{K_l}_p(c_l)\bigr)
$$
이다. 양변을 $K_i^{(p-1)}$로 제한하면 (1)을 $p - 1$에서 쓴 것과 환의 유한 합의 (7), (6)의 (v)에 의해 $\partial^K_p(c)|_{K_i^{(p-1)}} = \partial^{K_i}_p(c_i)$이다.

순환. $c \in Z_p(K; R)$이면 모든 $i$에서 $\partial^{K_i}_p(c_i) = \partial^K_p(c)|_{K_i^{(p-1)}} = 0$이다. 거꾸로 모든 $i$에서 $\partial^{K_i}_p(c_i) = 0$이면 위의 식에 의해 $\partial^K_p(c) = \sum_{l} j^l_{p-1}(0) = 0$이다. [[cycles-and-boundaries|순환과 경계]]의 (2)의 (i)에 의해 이것이 순환의 판정이다.

경계. $c = \partial^K_{p+1}(d)$이면 위의 식을 $p + 1$에서 쓴 것에 의해 $c_i = \partial^K_{p+1}(d)|_{K_i^{(p)}} = \partial^{K_i}_{p+1}(d|_{K_i^{(p+1)}})$이므로 $c_i \in B_p(K_i; R)$이다. 거꾸로 모든 $i$에서 $c_i \in B_p(K_i; R)$라 하자. 먼저 모든 $i$에서 $j^i_p(c_i) \in B_p(K; R)$이다. 실제로 $i$를 고정하고 $c_i = \partial^{K_i}_{p+1}(d)$인 $d \in C_{p+1}(K_i; R)$를 잡으면, 경계 사상의 (6)에 의해 $j^i_p(c_i) = j^i_p(\partial^{K_i}_{p+1}(d)) = \partial^K_{p+1}(j^i_{p+1}(d))$이다. $B_p(K; R)$는 부분가군이므로([[cycles-and-boundaries|순환과 경계]]의 (1)) 그 원소들의 합 $c = \sum_{i=1}^{n} j^i_p(c_i)$도 $B_p(K; R)$에 속한다.

**(3)의 증명.** [[cycles-and-boundaries|순환과 경계]]의 (5)에 의해 $j^i_p$는 $Z_p(K_i; R)$를 $Z_p(K; R)$ 안으로, $B_p(K_i; R)$를 $B_p(K; R)$ 안으로 보낸다. [[module-homomorphism|가군 준동형과 동형사상]]의 (5)에 의해 $j^i_p$를 $Z_p(K_i; R) \to Z_p(K; R)$로 본 것은 $R$-준동형이므로, [[first-isomorphism-theorem-for-modules|가군의 제1 동형 정리]]의 (4)의 (i)에 의해 $J^i_p$가 정확히 하나 있고 $R$-준동형이다.

[[direct-sum-of-modules|가군의 유한 직합]]의 (5)의 (i)에 의해 $S$는 $R$-준동형이다. $B = B_p(K; R)$로 쓰자.

전사. $y \in H_p(K; R)$이면 [[simplicial-homology|단체 호몰로지]]의 (1)에 의해 $y = z + B$인 $z \in Z_p(K; R)$가 있다. (2)에 의해 모든 $i$에서 $z|_{K_i^{(p)}} \in Z_p(K_i; R)$이므로, $i$번째 성분이 $z|_{K_i^{(p)}} + B_p(K_i; R)$인 $x$가 직합의 원소이다. (1)과 [[quotient-module|몫가군]]의 사영 $\pi_B$가 $R$-준동형인 것, 환의 유한 합의 (7)에 의해
$$
\begin{aligned}
y &= \pi_B\Bigl(\sum_{i=1}^{n} j^i_p\bigl(z|_{K_i^{(p)}}\bigr)\Bigr) \\
&= \sum_{i=1}^{n} J^i_p(x_i) = S(x)
\end{aligned}
$$
이다.

단사. $S(x) = 0$이라 하자. [[simplicial-homology|단체 호몰로지]]의 (1)에 의해 모든 $i$에서 $x_i = z_i + B_p(K_i; R)$인 $z_i \in Z_p(K_i; R)$가 있다. $c = \sum_{i=1}^{n} j^i_p(z_i)$로 두면 위와 같은 계산으로 $c + B = S(x) = B$이므로 $c \in B$이다. (1)과 제한이 $R$-준동형인 것에 의해 $c|_{K_l^{(p)}} = z_l$이므로, (2)에 의해 모든 $l$에서 $z_l \in B_p(K_l; R)$이고 $x_l$은 $H_p(K_l; R)$의 영원이다. 직합의 영원은 모든 성분이 영원인 원소이므로(가군의 유한 직합의 (1)) $x = 0$이다. 따라서 $S$는 단사이고 동형사상이다.

**(4)의 증명.** [[graph-of-a-simplicial-complex|단체 복합체의 그래프와 연결]]의 (3)의 (i)에 의해 각 $K[h(i)]$는 $K$의 부분 복합체이고 $V(K[h(i)]) = h(i)$이다. 그 항목의 (3)의 (ii)에 의해 $K$의 모든 단체는 어떤 $K[h(i)]$의 단체이므로 (a)가 성립한다. $h$가 단사이므로 $i \ne l$이면 $h(i) \ne h(l)$이고, [[components-of-a-graph|연결 그래프와 그래프의 연결 성분]]의 (2)에 의해 $\mathcal{C}$는 $V(K)$의 분할이므로 $h(i) \cap h(l) = \emptyset$이다. 따라서 (b)가 성립한다. $K \ne \emptyset$이면 그 항목의 (2)에 의해 $m \ge 1$이므로 (3)을 쓸 수 있다.

**(5)의 증명.** [[rank-of-free-module-over-a-domain|정역 위 자유 가군의 자유 계수]]의 (4)의 (iii)에 의해 $\bigoplus_{i=1}^{n} H_p(K_i; R)$는 자유 계수가 $d_1 + \cdots + d_n$인 자유 가군이고, (3)과 그 항목의 (4)의 (ii)에 의해 $H_p(K; R)$도 그렇다.
:::

## 예시와 반례

:::example[삼각형의 둘레와 떨어진 변]
$P$를 $\{0, 1, 2\}$ 위의 단체의 둘레, $L$을 $\{5, 6\}$ 위의 꽉 찬 단체라 하고 $K = P \cup L$이라 합시다. [[subcomplex-and-skeleton|부분 복합체와 뼈대]]의 (2)에 의해 $K$는 단체 복합체이고, 그 항목의 (1)의 (i)에 의해 $P$, $L$은 $K$의 부분 복합체입니다. $V(P) = \{0, 1, 2\}$와 $V(L) = \{5, 6\}$은 서로소이므로 (a), (b)가 성립합니다. [[homology-of-small-complexes|작은 복합체의 호몰로지]]의 (3)과 (5)에 의해

- $H_0(K; R) \cong H_0(P; R) \oplus H_0(L; R) \cong R \oplus R$,
- $H_1(K; R) \cong H_1(P; R) \oplus H_1(L; R) \cong R \oplus \{0\}$

이고, $H_1(K; R)$는 $P$의 순환 $z = [0, 1] + [1, 2] + [2, 0]$을 $K$로 넓힌 것의 류로 생성됩니다. $R = \mathbb{Z}$이면 (5)에 의해 $H_0(K)$와 $H_1(K)$의 자유 계수는 $2$와 $1$입니다. 이것은 $G_K$의 연결 성분이 $\{0, 1, 2\}$와 $\{5, 6\}$ 둘이라는 것과 [[zeroth-homology-and-components|0차 호몰로지와 연결 성분]]의 (7)과도 맞습니다.
:::

:::counterexample[꼭짓점을 공유하는 두 변]
$K_1$을 $\{0, 1\}$ 위의 꽉 찬 단체, $K_2$를 $\{1, 2\}$ 위의 꽉 찬 단체라 하고 $K = K_1 \cup K_2 = \{\{0\}, \{1\}, \{2\}, \{0, 1\}, \{1, 2\}\}$라 합시다. (a)는 성립하지만 $V(K_1) \cap V(K_2) = \{1\}$이므로 (b)가 성립하지 않습니다.

(3)의 $J^1_0$, $J^2_0$과 $S$를 같은 식으로 정합시다. 그 정의와 $R$-준동형이라는 것의 증명은 (a), (b)를 쓰지 않습니다. 이때 $S$는 단사가 아닙니다. 첫째 성분이 $e_{\{1\}} + B_0(K_1; R)$, 둘째 성분이 $-e_{\{1\}} + B_0(K_2; R)$인 원소 $x$를 봅시다. [[graph-of-a-simplicial-complex|단체 복합체의 그래프와 연결]]의 (4)의 (ii)에 의해 $K_1$은 연결된 복합체이므로 [[zeroth-homology-and-components|0차 호몰로지와 연결 성분]]의 (5)에 의해 $r$을 $r e_{\{1\}} + B_0(K_1; R)$로 보내는 함수는 동형사상이고, $1 \ne 0$이므로 $x$의 첫째 성분은 영원이 아닙니다. 그런데 $S(x) = (e_{\{1\}} - e_{\{1\}}) + B_0(K; R)$는 영원입니다. 실제로 $K$는 연결된 복합체이므로 $H_0(K; R) \cong R$인 반면 $H_0(K_1; R) \oplus H_0(K_2; R) \cong R \oplus R$이고, $R = \mathbb{Z}$이면 자유 계수가 $1$과 $2$로 달라 두 가군은 동형이 아닙니다.
:::

## 확인 질문

:::check[$n = 1$이면 (3)은 무엇을 말하는가?]
(a)에 의해 $K$의 모든 단체가 $K_1$의 단체이므로 $K_1 = K$이고, $j^1_p$는 항등함수입니다(사슬군의 (5)). 그러면 $J^1_p$도 항등함수이고, (3)의 함수는 직합 $\bigoplus_{i=1}^{1} H_p(K; R)$의 원소를 그 하나뿐인 성분으로 보내는 함수입니다. 곧 길이 $1$인 직합이 $H_p(K; R)$와 동형이라는 [[direct-sum-of-modules|가군의 유한 직합]]의 (2)와 같은 내용입니다.
:::

:::check[꼭짓점이 $\{0\}$, $\{3\}$, $\{7\}$뿐인 복합체 $K$에 (4)를 쓰면 $H_0(K; \mathbb{Z})$는 무엇과 동형인가?]
$G_K$에는 변이 없으므로 연결 성분은 $\{0\}$, $\{3\}$, $\{7\}$ 셋이고, 각 $K[\{v\}]$는 점 복합체입니다. [[homology-of-small-complexes|작은 복합체의 호몰로지]]의 (2)에 의해 각각의 $H_0$은 $\mathbb{Z}$와 동형이므로, (4)에 의해 $H_0(K; \mathbb{Z}) \cong \mathbb{Z} \oplus \mathbb{Z} \oplus \mathbb{Z}$입니다.
:::
