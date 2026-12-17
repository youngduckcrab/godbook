---
title: R-가군의 사슬 복합체와 그 호몰로지
title_en: Chain Complexes of R-Modules and Their Homology
aliases: [사슬 복합체, 경계 사상, 순환 가군, 경계 가군, 호몰로지 가군, 호몰로지류, 사슬 복합체의 직합, chain complex, boundary map, homology module, homology class, direct sum of chain complexes]
kind: definition
field: ring-theory
msc: ["18G35"]
level: undergrad
summary: ℤ 로 첨자를 단 R-가군의 열과 R-준동형 ∂_p 의 열로서 이웃한 두 준동형의 합성이 늘 영 준동형인 것을 사슬 복합체라 하고, 순환 가군 Ker ∂_p 를 경계 가군 Ran ∂_{p+1} 로 나눈 몫을 호몰로지 가군 H_p(C) 라 한다. 같은 호몰로지류의 판정, 영가군인 자리의 호몰로지, 유한 개의 가군으로 정하는 사슬 복합체, 두 사슬 복합체의 직합의 호몰로지를 정리한다.
requires: [set, subset, function, module, submodule, module-homomorphism, module-homomorphism-examples, kernel-and-image-of-module-homomorphism, quotient-module, first-isomorphism-theorem-for-modules, direct-sum-of-modules, integers-modulo-n]
sources:
  - ref: stacks-project-homology
    loc: "Complexes 절(Section 010V): 사슬 복합체와 그 사상의 정의, homology.tex:2785–2816; 한 대상을 차수 0 에 둔 사슬 복합체, 2818–2829; 호몰로지의 정의, 2918–2923"
    checked: original
    note: "출처는 가법 범주 𝒜 안의 사슬 복합체를, 모든 i ∈ ℤ 에 대한 대상 A_i 와 사상 d_i : A_i → A_{i−1} 로서 모든 i 에서 d_{i−1} ∘ d_i = 0 인 것으로 정의하고, A_i = 0 (i < 0) 인 사슬 복합체 전체를 Ch_{≥0}(𝒜) 로 쓴다(2785–2816). 이 항목은 𝒜 를 R-가군과 R-준동형으로 옮긴 것이고, 글자 d 대신 ∂ 를 쓴다. 출처는 대상 A 를 차수 0 에만 두고 나머지를 0 으로 채운 사슬 복합체를 A 와 같은 것으로 본다고 적는다(2818–2829). 이 항목의 (4)의 m = n = 0 경우이다. 호몰로지는 H_i(A_•) = Ker(d_i)/Im(d_{i+1}) 로 정의한다(2918–2923). 이 항목은 같은 몫을 Z_p(C)/B_p(C) 로 쓰고 Z_p(C), B_p(C) 에 이름을 붙인다."
  - ref: postol-algebraic-topology-for-data-scientists
    loc: "4.1.4 절, Definition 4.1.19, p. 61"
    checked: original
    note: "출처는 사슬 복합체를 정수로 첨자를 단 아벨군 C_i 와 준동형 ∂_i 의 열로서 모든 p 에서 ∂_p ∘ ∂_{p+1} = 0 인 것으로 정의하고, p번째 호몰로지군을 H_p(C) = ker ∂_p / im ∂_{p+1} 로 정의한다. 바로 앞 문단에서 단체 호몰로지군이 그 특별한 경우라고 적는다. 아벨군은 가군과 벡터공간·아벨군 항목의 (2)로 ℤ-가군이므로, 이 항목의 R = ℤ 경우가 출처의 정의이다."
  - ref: robins-algebraic-topology
    loc: "Homological algebra 소절, arxiv_version.tex:495–507"
    checked: original
    note: "출처는 추상적인 사슬 복합체를 아벨군과 준동형의 열 ⋯ → C_{k+1} → C_k → ⋯ → C_0 → {0} 으로서 d_k d_{k+1} = 0 인 것으로 적고(500–503), 그 호몰로지를 H_k(C) = ker d_k / im d_{k+1} 로 정의한다(504). C_0 아래를 {0} 으로 끝내는 것은 이 항목의 (4)의 m = 0 인 꼴이다. 이어서 k ≥ 1 에서 im d_{k+1} = ker d_k 인 열을 'exact' 라 부른다(505–507)."
status: reviewed
added: 2026-12-17
review_note: "2026-12-17 자기 검토와 지휘자 확인. 연결 준동형의 정의와 완전성 증명 통독, 출처 쪽수 대조"
updated: 2026-12-17
---

:::statement
$R$가 [[module|가군]]의 뜻에서 단위원을 갖는 가환환이라 하자. $R$-가군, 영원 $0_M$, 영가군(원소가 하나인 $R$-가군)은 가군의 것이고, 부분가군과 그 위의 연산은 [[submodule|부분가군]]의 것이다. $R$-준동형, 동형사상, 영 준동형, 항등함수 $i_M$은 [[module-homomorphism|가군 준동형]]의 것, $\operatorname{Ker}$와 $\operatorname{Ran}$은 [[kernel-and-image-of-module-homomorphism|가군 준동형의 핵과 상]]의 것, 몫가군 $M/N$과 잉여류 $x + N$은 [[quotient-module|몫가군]]의 것, 직합 $M \oplus M'$, 그 원소 $(x, y)$와 영가군 $R^0$은 [[direct-sum-of-modules|가군의 유한 직합]]의 것이다.

**사슬 복합체.** 정의역이 $\mathbb{Z}$이고 각 정수 $p$에서의 값 $C_p$가 $R$-가군인 [[function|함수]]를 **$\mathbb{Z}$로 첨자를 단 $R$-가군의 열**이라 한다. $R$-가군의 **사슬 복합체**(chain complex) $C$는 $\mathbb{Z}$로 첨자를 단 $R$-가군의 열 $(C_p)_{p \in \mathbb{Z}}$와, 정의역이 $\mathbb{Z}$이고 각 정수 $p$에서의 값 $\partial_p$가 $R$-준동형 $C_p \to C_{p-1}$인 함수 $(\partial_p)_{p \in \mathbb{Z}}$의 쌍으로서, 모든 정수 $p$에서 합성 $\partial_{p-1} \circ \partial_p : C_p \to C_{p-2}$가 영 준동형인 것이다. 곧 모든 정수 $p$와 모든 $x \in C_p$에서 $\partial_{p-1}(\partial_p(x)) = 0$이다. 이것을
$$
\cdots \to C_{p+1} \xrightarrow{\partial_{p+1}} C_p \xrightarrow{\partial_p} C_{p-1} \to \cdots
$$
로 그린다. $\partial_p$를 $C$의 $p$번째 **경계 사상**(boundary map)이라 한다. 사슬 복합체를 여럿 다룰 때는 $C$의 경계 사상을 $\partial^C_p$로 쓴다. 이 사이트는 사슬 복합체의 이름에 $C$, $D$, $E$와 거기에 표시를 붙인 글자를 쓴다.

**순환, 경계, 호몰로지.** 정수 $p$에서
$$
\begin{gathered}
Z_p(C) = \operatorname{Ker} \partial_p, \\
B_p(C) = \operatorname{Ran} \partial_{p+1}
\end{gathered}
$$
로 두고, $Z_p(C)$를 $C$의 $p$번째 **순환 가군**, $B_p(C)$를 $p$번째 **경계 가군**이라 한다. 아래 (1)에 의해 $B_p(C)$는 $R$-가군 $Z_p(C)$의 부분가군이므로 몫가군
$$
H_p(C) = Z_p(C) / B_p(C)
$$
가 있다. 이것을 $C$의 $p$번째 **호몰로지 가군**(homology module)이라 하고, $z \in Z_p(C)$의 잉여류 $z + B_p(C)$를 $z$의 **호몰로지류**(homology class)라 한다.

다음이 성립한다. $C$는 사슬 복합체이고 $p$는 정수이다.

1. (부분가군) $Z_p(C)$와 $B_p(C)$는 $C_p$의 부분가군이고 $B_p(C) \subseteq Z_p(C)$이다. 따라서 $B_p(C)$는 부분가군의 (2)로 본 $R$-가군 $Z_p(C)$의 부분가군이다. $H_p(C)$의 원소는 정확히 $z \in Z_p(C)$에 대한 호몰로지류 $z + B_p(C)$이다.
2. (같은 호몰로지류) $z, z' \in Z_p(C)$에 대하여 $z + B_p(C) = z' + B_p(C)$인 것은 정확히 $z - z' = \partial_{p+1}(c)$인 $c \in C_{p+1}$가 있을 때이다. 특히 $z + B_p(C)$가 $H_p(C)$의 영원 $B_p(C)$인 것은 정확히 $z \in B_p(C)$일 때이고, $H_p(C)$가 영가군인 것은 정확히 $Z_p(C) = B_p(C)$일 때이다. $z, z' \in Z_p(C)$와 $r \in R$에서
   $$
   \begin{aligned}
   &(z + B_p(C)) + (z' + B_p(C)) \\
   &\quad = (z + z') + B_p(C), \\
   &r\,(z + B_p(C)) = rz + B_p(C)
   \end{aligned}
   $$
   이다.
3. (영가군인 자리)
   - (i) $C_{p-1}$이 영가군이면 $Z_p(C) = C_p$이다.
   - (ii) $C_{p+1}$이 영가군이면 $B_p(C) = \{0\}$이고, 각 $z \in Z_p(C)$를 $z + B_p(C)$로 보내는 함수 $Z_p(C) \to H_p(C)$는 동형사상이다.
   - (iii) $C_p$가 영가군이면 $H_p(C)$는 영가군이다.
4. (유한 개의 가군으로 정하는 사슬 복합체) $m \le n$인 정수 $m$, $n$이 있고, $m \le p \le n$인 정수 $p$마다 $R$-가군 $C_p$가, $m + 1 \le p \le n$인 $p$마다 $R$-준동형 $\partial_p : C_p \to C_{p-1}$이 주어졌으며, $m + 2 \le p \le n$인 모든 $p$에서 $\partial_{p-1} \circ \partial_p$가 영 준동형이라 하자. $p < m$이거나 $p > n$이면 $C_p = R^0$으로 두고, $p \le m$이거나 $p > n$이면 $\partial_p$를 영 준동형 $C_p \to C_{p-1}$로 두자. 그러면 $(C_p)_{p \in \mathbb{Z}}$와 $(\partial_p)_{p \in \mathbb{Z}}$는 사슬 복합체이다. 이것을 $C_n, \dots, C_m$과 $\partial_n, \dots, \partial_{m+1}$이 **정하는 사슬 복합체**라 하고
   $$
   C_n \xrightarrow{\partial_n} \cdots \xrightarrow{\partial_{m+1}} C_m
   $$
   으로 쓴다. 이 사슬 복합체 $C$에서 다음이 성립한다.
   - (i) $p < m$이거나 $p > n$이면 $H_p(C)$는 영가군이다.
   - (ii) $Z_m(C) = C_m$이고 $B_n(C) = \{0\}$이다. 따라서 $m < n$이면 $H_m(C) = C_m / \operatorname{Ran} \partial_{m+1}$이고, (3)의 (ii)의 함수 $Z_n(C) \to H_n(C)$는 $\operatorname{Ker} \partial_n$에서 $H_n(C)$로의 동형사상이다. $m = n$이면 (3)의 (ii)의 함수 $C_m = Z_m(C) \to H_m(C)$가 동형사상이다.
5. (직합) $C$, $D$가 사슬 복합체이면, 정수 $p$마다의 직합 $C_p \oplus D_p$와, 각 $(x, y) \in C_p \oplus D_p$를 $(\partial^C_p(x), \partial^D_p(y))$로 보내는 함수 $\partial_p : C_p \oplus D_p \to C_{p-1} \oplus D_{p-1}$은 사슬 복합체이다. 이것을 $C$와 $D$의 **직합**이라 하고 $C \oplus D$로 쓴다.
   - (i) $Z_p(C \oplus D)$와 $B_p(C \oplus D)$는 각각 직합 $Z_p(C) \oplus Z_p(D)$, $B_p(C) \oplus B_p(D)$와 같은 집합이고, 그 위의 덧셈과 스칼라배도 같다. 곧 $(x, y) \in Z_p(C \oplus D)$인 것은 정확히 $x \in Z_p(C)$이고 $y \in Z_p(D)$일 때이고, $B_p$도 같다.
   - (ii) 함수 $\theta_p : H_p(C \oplus D) \to H_p(C) \oplus H_p(D)$로서 모든 $z \in Z_p(C)$, $w \in Z_p(D)$에서
     $$
     \begin{aligned}
     &\theta_p\bigl((z, w) + B_p(C \oplus D)\bigr) \\
     &\quad = \bigl(z + B_p(C), \\
     &\qquad\quad w + B_p(D)\bigr)
     \end{aligned}
     $$
     인 것이 정확히 하나 있고, 그것은 동형사상이다. 여러 직합을 다룰 때는 이것을 $\theta^{C,D}_p$로 쓴다.
:::

:::english
Let $R$ be a commutative ring with unity in the sense of the entry on modules. $R$-modules, zero elements $0_M$ and zero modules (modules with one element) are those of that entry, and submodules with their operations are those of the entry on submodules. $R$-homomorphisms, isomorphisms, zero homomorphisms and identity maps $i_M$ are those of the entry on module homomorphisms; $\operatorname{Ker}$ and $\operatorname{Ran}$ are those of the entry on kernels and images; quotient modules $M/N$ and cosets $x + N$ are those of the entry on quotient modules; direct sums $M \oplus M'$, their elements $(x, y)$, and the zero module $R^0$ are those of the entry on finite direct sums.

**Chain complexes.** A function with domain $\mathbb{Z}$ whose value $C_p$ at each integer $p$ is an $R$-module is called a **sequence of $R$-modules indexed by $\mathbb{Z}$**. A **chain complex** $C$ of $R$-modules is a pair consisting of a sequence $(C_p)_{p \in \mathbb{Z}}$ of $R$-modules indexed by $\mathbb{Z}$ and a function $(\partial_p)_{p \in \mathbb{Z}}$ with domain $\mathbb{Z}$ whose value at each integer $p$ is an $R$-homomorphism $\partial_p : C_p \to C_{p-1}$, such that for every integer $p$ the composite $\partial_{p-1} \circ \partial_p : C_p \to C_{p-2}$ is the zero homomorphism; that is, $\partial_{p-1}(\partial_p(x)) = 0$ for every integer $p$ and every $x \in C_p$. We draw this as
$$
\cdots \to C_{p+1} \xrightarrow{\partial_{p+1}} C_p \xrightarrow{\partial_p} C_{p-1} \to \cdots
$$
The map $\partial_p$ is the $p$th **boundary map** of $C$. When several chain complexes are around we write $\partial^C_p$ for the boundary maps of $C$. This site names chain complexes $C$, $D$, $E$ and these letters with marks attached.

**Cycles, boundaries, homology.** For an integer $p$ put
$$
\begin{gathered}
Z_p(C) = \operatorname{Ker} \partial_p, \\
B_p(C) = \operatorname{Ran} \partial_{p+1}
\end{gathered}.
$$
$Z_p(C)$ is the $p$th **cycle module** and $B_p(C)$ the $p$th **boundary module** of $C$. By (1) below, $B_p(C)$ is a submodule of the $R$-module $Z_p(C)$, so there is a quotient module
$$
H_p(C) = Z_p(C) / B_p(C),
$$
the $p$th **homology module** of $C$. For $z \in Z_p(C)$ the coset $z + B_p(C)$ is the **homology class** of $z$.

The following hold, where $C$ is a chain complex and $p$ is an integer.

1. (Submodules) $Z_p(C)$ and $B_p(C)$ are submodules of $C_p$ and $B_p(C) \subseteq Z_p(C)$. Hence $B_p(C)$ is a submodule of the $R$-module $Z_p(C)$ (viewed by (2) of the entry on submodules). The elements of $H_p(C)$ are exactly the homology classes $z + B_p(C)$ with $z \in Z_p(C)$.
2. (Equal homology classes) For $z, z' \in Z_p(C)$ we have $z + B_p(C) = z' + B_p(C)$ exactly when there is $c \in C_{p+1}$ with $z - z' = \partial_{p+1}(c)$. In particular $z + B_p(C)$ is the zero element $B_p(C)$ of $H_p(C)$ exactly when $z \in B_p(C)$, and $H_p(C)$ is a zero module exactly when $Z_p(C) = B_p(C)$. For $z, z' \in Z_p(C)$ and $r \in R$,
   $$
   \begin{aligned}
   &(z + B_p(C)) + (z' + B_p(C)) \\
   &\quad = (z + z') + B_p(C), \\
   &r\,(z + B_p(C)) = rz + B_p(C).
   \end{aligned}
   $$
3. (Places with zero modules)
   - (i) If $C_{p-1}$ is a zero module, then $Z_p(C) = C_p$.
   - (ii) If $C_{p+1}$ is a zero module, then $B_p(C) = \{0\}$, and the function $Z_p(C) \to H_p(C)$ sending each $z$ to $z + B_p(C)$ is an isomorphism.
   - (iii) If $C_p$ is a zero module, then $H_p(C)$ is a zero module.
4. (Chain complexes given by finitely many modules) Let $m \le n$ be integers, let $C_p$ be an $R$-module for each integer $m \le p \le n$ and $\partial_p : C_p \to C_{p-1}$ an $R$-homomorphism for each $m + 1 \le p \le n$, with $\partial_{p-1} \circ \partial_p$ the zero homomorphism for all $m + 2 \le p \le n$. Put $C_p = R^0$ if $p < m$ or $p > n$, and let $\partial_p$ be the zero homomorphism $C_p \to C_{p-1}$ if $p \le m$ or $p > n$. Then $(C_p)_{p \in \mathbb{Z}}$ and $(\partial_p)_{p \in \mathbb{Z}}$ form a chain complex, called the **chain complex given by** $C_n, \dots, C_m$ and $\partial_n, \dots, \partial_{m+1}$ and written
   $$
   C_n \xrightarrow{\partial_n} \cdots \xrightarrow{\partial_{m+1}} C_m.
   $$
   For this chain complex $C$:
   - (i) If $p < m$ or $p > n$, then $H_p(C)$ is a zero module.
   - (ii) $Z_m(C) = C_m$ and $B_n(C) = \{0\}$. Hence if $m < n$, then $H_m(C) = C_m / \operatorname{Ran} \partial_{m+1}$, and the function $Z_n(C) \to H_n(C)$ of (3)(ii) is an isomorphism from $\operatorname{Ker} \partial_n$ onto $H_n(C)$. If $m = n$, the function $C_m = Z_m(C) \to H_m(C)$ of (3)(ii) is an isomorphism.
5. (Direct sums) If $C$ and $D$ are chain complexes, the direct sums $C_p \oplus D_p$ for each integer $p$ together with the functions $\partial_p : C_p \oplus D_p \to C_{p-1} \oplus D_{p-1}$ sending $(x, y)$ to $(\partial^C_p(x), \partial^D_p(y))$ form a chain complex, the **direct sum** $C \oplus D$ of $C$ and $D$.
   - (i) $Z_p(C \oplus D)$ and $B_p(C \oplus D)$ are the same sets as the direct sums $Z_p(C) \oplus Z_p(D)$ and $B_p(C) \oplus B_p(D)$, with the same addition and scalar multiplication. That is, $(x, y) \in Z_p(C \oplus D)$ exactly when $x \in Z_p(C)$ and $y \in Z_p(D)$, and likewise for $B_p$.
   - (ii) There is exactly one function $\theta_p : H_p(C \oplus D) \to H_p(C) \oplus H_p(D)$ with
     $$
     \begin{aligned}
     &\theta_p\bigl((z, w) + B_p(C \oplus D)\bigr) \\
     &\quad = \bigl(z + B_p(C), \\
     &\qquad\quad w + B_p(D)\bigr)
     \end{aligned}
     $$
     for all $z \in Z_p(C)$ and $w \in Z_p(D)$, and it is an isomorphism. When several direct sums are around we write it $\theta^{C,D}_p$.
:::

## 직관

경계 사상을 두 번 연달아 쓰면 늘 $0$이 되는 열이 사슬 복합체입니다. 이 강의의 앞 단원들에서 단체 복합체의 경계 사상이 그런 성질을 가졌고, 호몰로지는 그 성질에서 나왔습니다. 이 항목은 단체 복합체를 잊고 그 성질만 남긴 대상을 정의합니다. 그러면 여러 사슬 복합체를 서로 잇는 사상을 다룰 때 같은 계산을 한 번만 하면 됩니다.

$\partial_{p-1} \circ \partial_p$가 영 준동형이라는 것은 "경계는 순환이다", 곧 $B_p(C) \subseteq Z_p(C)$라는 말입니다(1). 호몰로지 $H_p(C)$는 순환 가운데 경계가 아닌 것을 재는 몫입니다. 두 순환이 같은 호몰로지류인 것은 그 차가 경계일 때이고(2), 그래서 $H_p(C)$가 영가군이라는 것은 "모든 순환이 경계"라는 말입니다. 한쪽 이웃이 영가군이면 계산이 쉬워집니다. 아래 이웃 $C_{p-1}$이 영가군이면 $C_p$의 모든 원소가 순환이고, 위 이웃 $C_{p+1}$이 영가군이면 경계가 $0$ 하나뿐이라 호몰로지가 순환 가군과 동형입니다(3). (4)는 차원이 $m$부터 $n$까지인 유한한 열을 양쪽으로 영가군을 덧대어 사슬 복합체로 만드는 약속이고, (5)는 두 사슬 복합체를 나란히 놓으면 호몰로지도 나란히 놓인다는 것입니다.

## 증명

:::idea
모든 진술이 정의와 가군 항목들의 정리에서 바로 나온다. 핵심은 $\partial_p(\partial_{p+1}(c)) = 0$에서 얻는 $B_p(C) \subseteq Z_p(C)$이다. 직합에서는 가군의 유한 직합의 "성분마다의 준동형"이 핵과 상을 성분마다 계산해 주고, "몫의 직합"이 호몰로지의 동형을 준다.
:::

:::hint
(3)의 (ii)에서는 [[quotient-module|몫가군]]의 (5), 곧 $M/\{0_M\}$으로 가는 표준 준동형이 동형사상이라는 것을 $M = Z_p(C)$에 쓴다.
:::

:::hint
(4)에서 $\partial_{p-1} \circ \partial_p$가 영 준동형인지는 세 경우로 나눈다: $p \ge n + 1$이면 정의역 $C_p$가, $p \le m + 1$이면 공역 $C_{p-2}$가 영가군이고, $m + 2 \le p \le n$이면 가정이다.
:::

:::proof
**1의 증명.** [[kernel-and-image-of-module-homomorphism|가군 준동형의 핵과 상]]의 (1)에 의해 $Z_p(C) = \operatorname{Ker} \partial_p$는 $C_p$의 부분가군이고, $B_p(C) = \operatorname{Ran} \partial_{p+1}$은 $\partial_{p+1}$의 공역 $C_p$의 부분가군이다. $y \in B_p(C)$이면 $y = \partial_{p+1}(c)$인 $c \in C_{p+1}$가 있고, 사슬 복합체의 정의에 의해 $\partial_p(y) = \partial_p(\partial_{p+1}(c)) = 0$이므로 $y \in Z_p(C)$이다. 따라서 $B_p(C) \subseteq Z_p(C)$이고, [[submodule|부분가군]]의 (5)에 의해 $B_p(C)$는 $R$-가군 $Z_p(C)$의 부분가군이다. 마지막 문장은 [[quotient-module|몫가군]]의 정의에서 $M/N$의 원소가 정확히 $x \in M$에 대한 $x + N$이라는 것을 $M = Z_p(C)$, $N = B_p(C)$에 쓴 것이다.

**2의 증명.** [[submodule|부분가군]]의 (2)에 의해 $Z_p(C)$에서의 뺄셈은 $C_p$에서의 뺄셈과 같다. [[quotient-module|몫가군]]의 (2)에 의해 $z + B_p(C) = z' + B_p(C)$인 것은 정확히 $z - z' \in B_p(C) = \operatorname{Ran} \partial_{p+1}$일 때, 곧 $z - z' = \partial_{p+1}(c)$인 $c \in C_{p+1}$가 있을 때이다. 같은 (2)에 의해 $H_p(C)$의 영원은 $0 + B_p(C) = B_p(C)$이고, $z + B_p(C) = B_p(C)$인 것은 정확히 $z \in B_p(C)$일 때이다. $H_p(C)$가 영가군인 것은 모든 원소가 영원과 같을 때, 곧 (1)에 의해 모든 $z \in Z_p(C)$에서 $z \in B_p(C)$일 때이다. 이것은 $Z_p(C) \subseteq B_p(C)$라는 말이고, (1)의 $B_p(C) \subseteq Z_p(C)$와 합치면 $Z_p(C) = B_p(C)$이다. 두 등식은 몫가군의 덧셈과 스칼라배의 정의(몫가군의 (1))이다.

**3의 증명.** (i) $C_{p-1}$의 원소는 $0$ 하나뿐이므로 모든 $x \in C_p$에서 $\partial_p(x) = 0$이고, $\operatorname{Ker} \partial_p = C_p$이다. (ii) $C_{p+1}$의 원소는 $0$ 하나뿐이고 [[module-homomorphism|가군 준동형]]의 (1)에 의해 $\partial_{p+1}(0) = 0$이므로 $B_p(C) = \{0\}$이다. 그러면 $H_p(C) = Z_p(C)/\{0\}$이고, [[quotient-module|몫가군]]의 (5)에 의해 표준 준동형 $Z_p(C) \to Z_p(C)/\{0\}$, 곧 $z$를 $z + \{0\} = z + B_p(C)$로 보내는 함수는 동형사상이다. (iii) $Z_p(C)$와 $B_p(C)$는 원소가 하나인 집합 $C_p$의 부분가군이므로 둘 다 $C_p$와 같다. (2)에 의해 $H_p(C)$는 영가군이다.

**4의 증명.** [[direct-sum-of-modules|가군의 유한 직합]]의 (3)에 의해 $R^0$은 영가군이고, 영 준동형은 [[module-homomorphism|가군 준동형]]의 (3)에 의해 $R$-준동형이다. 따라서 모든 정수 $p$에서 $C_p$는 $R$-가군이고 $\partial_p : C_p \to C_{p-1}$은 $R$-준동형이다. 정수 $p$와 $x \in C_p$에 대하여 $\partial_{p-1}(\partial_p(x)) = 0$을 보이자. $p \ge n + 1$이면 $C_p = R^0$의 원소는 $0$ 하나뿐이므로 $x = 0$이고, 두 준동형이 $0$을 $0$으로 보내므로 값은 $0$이다. $p \le m + 1$이면 $p - 2 < m$이므로 값이 놓인 $C_{p-2} = R^0$의 원소는 $0$ 하나뿐이다. $m + 2 \le p \le n$이면 가정이다. 따라서 사슬 복합체이다.

(i) $p < m$이거나 $p > n$이면 $C_p = R^0$이 영가군이므로 (3)의 (iii)에 의해 $H_p(C)$는 영가군이다. (ii) $C_{m-1} = R^0$과 $C_{n+1} = R^0$이 영가군이므로 (3)의 (i)에 의해 $Z_m(C) = C_m$이고, (3)의 (ii)에 의해 $B_n(C) = \{0\}$이다. $m < n$이면 $\partial_{m+1}$은 주어진 준동형이므로 $H_m(C) = Z_m(C)/B_m(C) = C_m/\operatorname{Ran} \partial_{m+1}$이고, $Z_n(C) = \operatorname{Ker} \partial_n$이며 (3)의 (ii)의 함수가 동형사상이다. $m = n$이면 $Z_m(C) = C_m$이고 $C_{m+1} = R^0$이 영가군이므로 (3)의 (ii)의 함수가 동형사상이다.

**5의 증명.** [[direct-sum-of-modules|가군의 유한 직합]]의 (1)에 의해 $C_p \oplus D_p$는 $R$-가군이고, 같은 항목의 (6)을 $f_1 = \partial^C_p$, $f_2 = \partial^D_p$에 쓰면 $\partial_p$는 $R$-준동형이다. $(x, y) \in C_p \oplus D_p$이면
$$
\begin{aligned}
&\partial_{p-1}(\partial_p(x, y)) \\
&\quad = \bigl(\partial^C_{p-1}(\partial^C_p(x)),\ \partial^D_{p-1}(\partial^D_p(y))\bigr) \\
&\quad = (0, 0)
\end{aligned}
$$
이고, 같은 항목의 (1)에 의해 $(0, 0)$은 $C_{p-2} \oplus D_{p-2}$의 영원이다. 따라서 $C \oplus D$는 사슬 복합체이다.

(i) 가군의 유한 직합의 (6)에 의해 $(x, y) \in \operatorname{Ker} \partial_p$인 것은 정확히 $x \in \operatorname{Ker} \partial^C_p$이고 $y \in \operatorname{Ker} \partial^D_p$일 때이고, $(u, v) \in \operatorname{Ran} \partial_{p+1}$인 것은 정확히 $u \in \operatorname{Ran} \partial^C_{p+1}$이고 $v \in \operatorname{Ran} \partial^D_{p+1}$일 때이다. (1)에 의해 $Z_p(C)$, $B_p(C)$는 $C_p$의, $Z_p(D)$, $B_p(D)$는 $D_p$의 부분가군이므로, 같은 항목의 (7)에 의해 $Z_p(C) \oplus Z_p(D)$와 $B_p(C) \oplus B_p(D)$는 $C_p \oplus D_p$의 부분집합으로서 바로 위의 두 집합과 같고, 부분가군으로 제한한 덧셈과 스칼라배는 직합의 덧셈과 스칼라배와 같다.

(ii) (1)에 의해 $B_p(C)$는 $Z_p(C)$의, $B_p(D)$는 $Z_p(D)$의 부분가군이다. 가군의 유한 직합의 (8)을 $M_1 = Z_p(C)$, $M_2 = Z_p(D)$, $N_1 = B_p(C)$, $N_2 = B_p(D)$에 쓰면, 각 $(z, w) + (B_p(C) \oplus B_p(D))$를 $(z + B_p(C), w + B_p(D))$로 보내는 함수
$$
\frac{Z_p(C) \oplus Z_p(D)}{B_p(C) \oplus B_p(D)} \to H_p(C) \oplus H_p(D)
$$
가 정확히 하나 있고, 그것은 동형사상이다. (i)에 의해 왼쪽의 몫가군은 $Z_p(C \oplus D)/B_p(C \oplus D) = H_p(C \oplus D)$와 같은 집합, 같은 연산을 갖는 가군이고, 그 원소 $(z, w) + (B_p(C) \oplus B_p(D))$는 $(z, w) + B_p(C \oplus D)$이다. 따라서 이 함수가 진술의 $\theta_p$이다.
:::

## 예시와 반례

:::example[호몰로지가 $\mathbb{Z}_2$인 $\mathbb{Z}$-가군의 사슬 복합체]
$R = \mathbb{Z}$이고 $\mathbb{Z}^2$는 [[module|가군]]의 (3)의 (ii)의 $\mathbb{Z}$-가군이라 하자. $\partial_2(a) = (2a, -2a)$인 $\partial_2 : \mathbb{Z} \to \mathbb{Z}^2$과 $\partial_1(x, y) = x + y$인 $\partial_1 : \mathbb{Z}^2 \to \mathbb{Z}$는 [[module-homomorphism|가군 준동형]]의 (2)로 $\mathbb{Z}$-준동형이고, $\partial_1(\partial_2(a)) = 2a - 2a = 0$이다. (4)로 사슬 복합체
$$
\mathbb{Z} \xrightarrow{\partial_2} \mathbb{Z}^2 \xrightarrow{\partial_1} \mathbb{Z}
$$
를 만들자($C_2 = \mathbb{Z}$, $C_1 = \mathbb{Z}^2$, $C_0 = \mathbb{Z}$).

$\partial_1(n, 0) = n$이므로 $\partial_1$은 전사이고, (4)의 (ii)에 의해 $H_0(C) = \mathbb{Z}/\mathbb{Z}$는 영가군이다. $2a = 0$이면 $a = 0$이므로 $\operatorname{Ker} \partial_2 = \{0\}$이고, (4)의 (ii)에 의해 $H_2(C)$는 $\{0\}$과 동형이므로 영가군이다. $Z_1(C) = \{(x, -x) : x \in \mathbb{Z}\}$이고 $B_1(C) = \{(2a, -2a) : a \in \mathbb{Z}\}$이다. $(x, -x)$를 $x$로 보내는 함수 $Z_1(C) \to \mathbb{Z}$는 전단사인 $\mathbb{Z}$-준동형이고 $B_1(C)$를 $2\mathbb{Z}$로 보낸다. [[first-isomorphism-theorem-for-modules|가군의 제1 동형 정리]]의 (4)의 (ii)에 의해 $H_1(C) \cong \mathbb{Z}/2\mathbb{Z}$이고, [[quotient-module|몫가군]]의 (7)의 (ii)에 의해 $\mathbb{Z}/2\mathbb{Z}$는 $\mathbb{Z}$-가군 $\mathbb{Z}_2$([[integers-modulo-n|법 n의 정수]])이다. 예를 들어 $(1, -1)$은 순환이지만 경계가 아니므로, 그 호몰로지류는 $H_1(C)$의 영원이 아니다(2).
:::

:::counterexample[항등함수를 두 번 이은 열은 사슬 복합체가 아니다]
$C_2 = C_1 = C_0 = \mathbb{Z}$이고 $\partial_2 = \partial_1 = i_{\mathbb{Z}}$라 하자. $\partial_1(\partial_2(1)) = 1 \ne 0$이므로 $\partial_1 \circ \partial_2$는 영 준동형이 아니고, (4)의 가정이 깨진다. 이때 $\operatorname{Ran} \partial_2 = \mathbb{Z}$이지만 $\operatorname{Ker} \partial_1 = \{0\}$이므로 $\operatorname{Ran} \partial_2 \subseteq \operatorname{Ker} \partial_1$이 아니고, 몫 $\operatorname{Ker} \partial_1 / \operatorname{Ran} \partial_2$는 뜻이 없다. 호몰로지를 정의하려면 $\partial_{p-1} \circ \partial_p$가 영 준동형이어야 한다.
:::

## 확인 질문

:::check[$\mathbb{Z}$-가군의 사슬 복합체 $\mathbb{Z} \xrightarrow{\ \partial_1\ } \mathbb{Z}$에서 $\partial_1$이 $3$을 곱하는 사상이면 $H_0(C)$와 $H_1(C)$는?]
$H_0(C) = \mathbb{Z}/3\mathbb{Z}$이고 $H_1(C)$는 영가군이다. (4)의 (ii)에 의해 $H_0(C) = C_0/\operatorname{Ran} \partial_1 = \mathbb{Z}/3\mathbb{Z}$이다. [[module-homomorphism-examples|가군 준동형의 예]]의 (1)에 의해 $\partial_1$의 핵은 $\{x : 3x = 0\} = \{0\}$이므로, (4)의 (ii)에 의해 $H_1(C)$는 $\{0\}$과 동형이다.
:::

:::check[모든 경계 사상이 영 준동형인 사슬 복합체 $C$의 $H_p(C)$는?]
$C_p$와 동형이다. $\partial_p$가 영 준동형이므로 $Z_p(C) = C_p$이고, $\partial_{p+1}$이 영 준동형이므로 $B_p(C) = \{0\}$이다. [[quotient-module|몫가군]]의 (5)에 의해 $z$를 $z + B_p(C)$로 보내는 함수 $C_p \to H_p(C)$가 동형사상이다.
:::
