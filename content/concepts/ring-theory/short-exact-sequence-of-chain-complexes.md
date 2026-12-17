---
title: 사슬 복합체의 짧은 완전열
title_en: Short Exact Sequence of Chain Complexes
aliases: [사슬 복합체의 짧은 완전열, 부분 사슬 복합체, 몫 사슬 복합체, short exact sequence of chain complexes, subcomplex, quotient complex]
kind: definition
field: ring-theory
msc: ["18G35"]
level: undergrad
summary: "사슬 사상 f : C → D, g : D → E 에서 모든 차원 p 마다 0 → C_p → D_p → E_p → 0 이 짧은 완전열이면 0 → C → D → E → 0 을 사슬 복합체의 짧은 완전열이라 한다. 부분 사슬 복합체와 몫 사슬 복합체가 만드는 짧은 완전열과, 직합이 만드는 짧은 완전열을 정리한다."
requires: [function, injective-surjective-bijective, module, submodule, module-homomorphism, kernel-and-image-of-module-homomorphism, quotient-module, first-isomorphism-theorem-for-modules, direct-sum-of-modules, chain-complex, chain-map-and-induced-map, exact-sequence-of-modules]
sources:
  - ref: stacks-project-homology
    loc: "Complexes 절(Section 010V), Lemma 010Y, homology.tex:2889–2915"
    checked: original
    note: "출처 Lemma 010Y 는 아벨 범주 A 위의 사슬 복합체의 범주 Ch(A) 가 아벨 범주이고, 그 안에서 열이 완전한 것은 차원마다 완전할 때라고 진술한다(2889–2915). 이 항목은 아벨 범주를 쓰지 않고, 사슬 복합체의 짧은 완전열을 차원마다 짧은 완전열인 것으로 정의한다."
  - ref: postol-algebraic-topology-for-data-scientists
    loc: "4.2.1 절, Definition 4.2.1, p. 70"
    checked: original
    note: "출처는 사슬 복합체 C, D, E 와 사슬 사상 ϕ : C → D, ψ : D → E 에 대하여 0 → C → D → E → 0 이 모든 p 에서 0 → C_p → D_p → E_p → 0 이 짧은 완전열일 때 짧은 완전열이라 정의하고, 0 을 자명한 사슬 복합체라 적는다(Definition 4.2.1). 이 항목의 정의와 같다. 출처는 이어서 포함 i 와 사영 π 로 된 0 → C(K_0) → C(K) → C(K, K_0) → 0 을 예로 들고, C_p(K, K_0) = C_p(K)/C_p(K_0) 이므로 완전하다고 적는다(p. 70). 부분 복합체의 사슬로 만든 이 항목의 (2)의 (iii)과 같은 꼴이다."
  - ref: robins-algebraic-topology
    loc: "Homological algebra 소절, arxiv_version.tex:516–521"
    checked: original
    note: "출처는 사슬 복합체의 짧은 완전열을 차원마다 짧은 완전열을 이루고 경계 사상과 바꿔 쓸 수 있는(d_B f_k = f_{k−1} d_A) 사상들의 열로 설명한다(516–521). 이 항목의 정의와 같다."
status: reviewed
added: 2026-12-17
review_note: "2026-12-17 자기 검토와 지휘자 확인. 연결 준동형의 정의와 완전성 증명 통독, 출처 쪽수 대조"
updated: 2026-12-17
---

:::statement
$R$가 [[module|가군]]의 뜻에서 단위원을 갖는 가환환이라 하자. 사슬 복합체, $\partial^C_p$와 직합 $C \oplus E$는 [[chain-complex|R-가군의 사슬 복합체와 그 호몰로지]]의 것이고, 사슬 사상, 합성, 영 사슬 사상은 [[chain-map-and-induced-map|사슬 사상과 유도 사상]]의 것이며, 짧은 완전열은 [[exact-sequence-of-modules|가군의 완전열과 짧은 완전열]]의 것이다.

**사슬 복합체의 짧은 완전열.** $C$, $D$, $E$가 $R$-가군의 사슬 복합체이고 $f : C \to D$, $g : D \to E$가 사슬 사상이라 하자. 모든 정수 $p$에서
$$
0 \to C_p \xrightarrow{\ f_p\ } D_p \xrightarrow{\ g_p\ } E_p \to 0
$$
이 짧은 완전열이면
$$
0 \to C \xrightarrow{\ f\ } D \xrightarrow{\ g\ } E \to 0
$$
을 **사슬 복합체의 짧은 완전열**이라 한다.

**부분 사슬 복합체.** $D$가 사슬 복합체라 하자. 모든 정수 $p$에서 $D'_p$가 $D_p$의 부분가군이고 $\partial^D_p(D'_p) \subseteq D'_{p-1}$인 열 $(D'_p)_{p \in \mathbb{Z}}$를 $D$의 **부분 사슬 복합체**라 한다.

다음이 성립한다.

1. (차원마다의 판정) $0 \to C \xrightarrow{f} D \xrightarrow{g} E \to 0$이 사슬 복합체의 짧은 완전열인 것은 정확히 모든 정수 $p$에서 $f_p$가 단사이고 $g_p$가 전사이며 $\operatorname{Ran} f_p = \operatorname{Ker} g_p$일 때이다. 그때 $g \circ f$는 영 사슬 사상이다.
2. (부분 사슬 복합체와 몫 사슬 복합체) $(D'_p)_{p \in \mathbb{Z}}$가 사슬 복합체 $D$의 부분 사슬 복합체라 하자.
   - (i) 모든 $p$에서 $\partial^D_p$를 $D'_p$로 제한하고 공역을 $D'_{p-1}$로 선언한 $R$-준동형 $D'_p \to D'_{p-1}$을 경계 사상으로 두면 $D'$은 사슬 복합체이다. 모든 $p$에서 포함 함수 $D'_p \to D_p$를 값으로 하는 열 $\iota : D' \to D$는 사슬 사상이다.
   - (ii) 모든 $p$에서 함수 $D_p / D'_p \to D_{p-1} / D'_{p-1}$으로서 모든 $x \in D_p$에서 $x + D'_p$를 $\partial^D_p(x) + D'_{p-1}$로 보내는 것이 정확히 하나 있고, 그것은 $R$-준동형이다. 이것을 경계 사상으로 두면 $(D_p / D'_p)_{p \in \mathbb{Z}}$는 사슬 복합체이다. 이것을 **몫 사슬 복합체**라 하고 $D/D'$으로 쓴다. 모든 $p$에서 표준 준동형 $\pi_{D'_p} : D_p \to D_p / D'_p$를 값으로 하는 열 $\pi : D \to D/D'$은 사슬 사상이다.
   - (iii) $0 \to D' \xrightarrow{\iota} D \xrightarrow{\pi} D/D' \to 0$은 사슬 복합체의 짧은 완전열이다.
3. (직합) $C$, $E$가 사슬 복합체이면, 모든 $p$에서 각 $c \in C_p$를 $(c, 0)$으로 보내는 $\iota_p : C_p \to C_p \oplus E_p$들의 열 $\iota : C \to C \oplus E$와, 각 $(c, e) \in C_p \oplus E_p$를 $e$로 보내는 $\operatorname{pr}_p : C_p \oplus E_p \to E_p$들의 열 $\operatorname{pr} : C \oplus E \to E$는 사슬 사상이고, $0 \to C \xrightarrow{\iota} C \oplus E \xrightarrow{\operatorname{pr}} E \to 0$은 사슬 복합체의 짧은 완전열이다.
:::

:::english
Let $R$ be a commutative ring with unity in the sense of the entry on modules. Chain complexes, $\partial^C_p$ and direct sums $C \oplus E$ are those of the entry on chain complexes; chain maps, composites and the zero chain map are those of the entry on chain maps and induced maps; short exact sequences are those of the entry on exact sequences of modules.

**Short exact sequences of chain complexes.** Let $C$, $D$, $E$ be chain complexes of $R$-modules and $f : C \to D$, $g : D \to E$ chain maps. If for every integer $p$
$$
0 \to C_p \xrightarrow{\ f_p\ } D_p \xrightarrow{\ g_p\ } E_p \to 0
$$
is a short exact sequence, then
$$
0 \to C \xrightarrow{\ f\ } D \xrightarrow{\ g\ } E \to 0
$$
is called a **short exact sequence of chain complexes**.

**Subcomplexes.** Let $D$ be a chain complex. A sequence $(D'_p)_{p \in \mathbb{Z}}$ such that for every integer $p$, $D'_p$ is a submodule of $D_p$ and $\partial^D_p(D'_p) \subseteq D'_{p-1}$, is called a **subcomplex** of $D$.

The following hold.

1. (Degreewise criterion) $0 \to C \xrightarrow{f} D \xrightarrow{g} E \to 0$ is a short exact sequence of chain complexes exactly when for every integer $p$, $f_p$ is injective, $g_p$ is surjective and $\operatorname{Ran} f_p = \operatorname{Ker} g_p$. In that case $g \circ f$ is the zero chain map.
2. (Subcomplexes and quotient complexes) Let $(D'_p)_{p \in \mathbb{Z}}$ be a subcomplex of a chain complex $D$.
   - (i) Taking as boundary maps the $R$-homomorphisms $D'_p \to D'_{p-1}$ obtained by restricting $\partial^D_p$ to $D'_p$ and declaring the codomain $D'_{p-1}$, $D'$ is a chain complex. The sequence $\iota : D' \to D$ of the inclusions $D'_p \to D_p$ is a chain map.
   - (ii) For every $p$ there is exactly one function $D_p / D'_p \to D_{p-1} / D'_{p-1}$ sending $x + D'_p$ to $\partial^D_p(x) + D'_{p-1}$ for all $x \in D_p$, and it is an $R$-homomorphism. With these as boundary maps, $(D_p / D'_p)_{p \in \mathbb{Z}}$ is a chain complex, called the **quotient complex** and written $D/D'$. The sequence $\pi : D \to D/D'$ of the canonical homomorphisms $\pi_{D'_p} : D_p \to D_p / D'_p$ is a chain map.
   - (iii) $0 \to D' \xrightarrow{\iota} D \xrightarrow{\pi} D/D' \to 0$ is a short exact sequence of chain complexes.
3. (Direct sums) If $C$, $E$ are chain complexes, then the sequence $\iota : C \to C \oplus E$ of the maps $\iota_p : C_p \to C_p \oplus E_p$ sending $c$ to $(c, 0)$, and the sequence $\operatorname{pr} : C \oplus E \to E$ of the maps $\operatorname{pr}_p : C_p \oplus E_p \to E_p$ sending $(c, e)$ to $e$, are chain maps, and $0 \to C \xrightarrow{\iota} C \oplus E \xrightarrow{\operatorname{pr}} E \to 0$ is a short exact sequence of chain complexes.
:::

## 직관

사슬 복합체의 짧은 완전열은 차원마다 "$C_p$를 $D_p$ 안에 넣고, 나머지가 $E_p$"인 것을, 경계 사상과 어긋나지 않게 모든 차원에서 한꺼번에 하는 것입니다. 그런 열을 만드는 한 방법은 부분 사슬 복합체 $D'$을 $D$ 안에 넣고 나머지를 몫 $D/D'$으로 보는 것입니다(2). 경계 사상이 $D'$을 $D'$ 안으로 보내야 몫에도 경계 사상이 생기는데, 이것이 부분 사슬 복합체의 조건 $\partial^D_p(D'_p) \subseteq D'_{p-1}$입니다.

차원마다 짧은 완전열이어도 호몰로지끼리는 차원마다 짧은 완전열이 되지 않을 수 있습니다. 아래 예에서 $D$의 호몰로지는 모두 영가군인데 $D'$과 $D/D'$에는 영가군이 아닌 호몰로지가 있습니다.

## 증명

:::idea
(1)은 [[exact-sequence-of-modules|가군의 완전열과 짧은 완전열]]의 (3)을 차원마다 쓴 것이다. (2)의 몫의 경계 사상은 [[first-isomorphism-theorem-for-modules|가군의 제1 동형 정리]]의 (4)의 (i)이 주고, 두 번 합성해 영이 되는 것은 대표에서 계산한다. (3)은 [[chain-map-and-induced-map|사슬 사상과 유도 사상]]의 (7)의 특별한 경우이다.
:::

:::proof
**1의 증명.** 앞 문장은 정의와 [[exact-sequence-of-modules|가군의 완전열과 짧은 완전열]]의 (3)을 모든 $p$에서 쓴 것이다. 그때 같은 항목의 (2)에 의해 모든 $p$에서 $g_p \circ f_p$가 영 준동형이다. 사슬 사상과 유도 사상의 (3)에 의해 $(g \circ f)_p = g_p \circ f_p$이므로 $g \circ f$는 영 사슬 사상이다.

**2의 증명.** (i) [[module-homomorphism|가군 준동형]]의 (5)의 (i), (ii)에 의해 제한하고 공역을 $D'_{p-1}$로 선언한 함수는 $R$-준동형이고(가정 $\partial^D_p(D'_p) \subseteq D'_{p-1}$을 쓴다), 두 번 합성한 값은 $D$에서의 값 $\partial^D_{p-1}(\partial^D_p(x)) = 0$이다. 따라서 $D'$은 사슬 복합체이다. 포함 함수 $\iota_p$는 같은 (5)의 (i)에 의해 $R$-준동형이고, $x \in D'_p$에서 $\partial^D_p(\iota_p(x)) = \partial^D_p(x) = \iota_{p-1}(\partial^{D'}_p(x))$이므로 $\iota$는 사슬 사상이다.

(ii) $\partial^D_p(D'_p) \subseteq D'_{p-1}$이므로 [[first-isomorphism-theorem-for-modules|가군의 제1 동형 정리]]의 (4)의 (i)을 $\varphi = \partial^D_p$, $N = D'_p$, $N' = D'_{p-1}$에 쓰면 그런 함수가 정확히 하나 있고 $R$-준동형이다. 이것을 $\bar\partial_p$라 하면 $x \in D_p$에서
$$
\begin{aligned}
&\bar\partial_{p-1}\bigl(\bar\partial_p(x + D'_p)\bigr) \\
&\quad = \partial^D_{p-1}(\partial^D_p(x)) + D'_{p-2} \\
&\quad = 0 + D'_{p-2}
\end{aligned}
$$
이고, 이것은 [[quotient-module|몫가군]]의 (2)에 의해 $D_{p-2}/D'_{p-2}$의 영원이다. $D_p/D'_p$의 원소는 모두 $x + D'_p$ 꼴이므로 $\bar\partial_{p-1} \circ \bar\partial_p$는 영 준동형이다. 몫가군의 (3)에 의해 $\pi_{D'_p}$는 $R$-준동형이고, $\bar\partial_p(\pi_{D'_p}(x)) = \partial^D_p(x) + D'_{p-1} = \pi_{D'_{p-1}}(\partial^D_p(x))$이므로 $\pi$는 사슬 사상이다.

(iii) [[exact-sequence-of-modules|가군의 완전열과 짧은 완전열]]의 (4)의 (i)에 의해 모든 $p$에서 $0 \to D'_p \to D_p \to D_p/D'_p \to 0$은 짧은 완전열이다.

**3의 증명.** $0 : C \to E$와 $0 : E \to C$를 영 사슬 사상이라 하자. $\iota$는 [[chain-map-and-induced-map|사슬 사상과 유도 사상]]의 (7)의 (i)을 $i_C$와 $0 : C \to E$에 쓴 사슬 사상이고, $\operatorname{pr}$는 같은 (7)의 (ii)를 $0 : C \to E$와 $i_E$에 쓴 사슬 사상이다($(c, e)$를 $0 + e = e$로 보낸다). 모든 $p$에서 $\iota_p(c) = (0, 0)$이면 $c = 0$이므로 $\iota_p$는 단사이고, $\operatorname{pr}_p(0, e) = e$이므로 $\operatorname{pr}_p$는 전사이며, $\operatorname{pr}_p(c, e) = 0$인 것은 $e = 0$, 곧 $(c, e) = \iota_p(c)$일 때이므로 $\operatorname{Ran} \iota_p = \operatorname{Ker} \operatorname{pr}_p$이다. (1)에 의해 짧은 완전열이다.
:::

## 예시와 반례

:::example[$\mathbb{Z} \to \mathbb{Z}$ 안의 부분 사슬 복합체]
$R = \mathbb{Z}$이고 $D$를 [[chain-complex|사슬 복합체]]의 (4)로 만든 $\mathbb{Z} \xrightarrow{\ i_{\mathbb{Z}}\ } \mathbb{Z}$($D_1 = D_0 = \mathbb{Z}$, $\partial_1 = i_{\mathbb{Z}}$)라 하자. $D'_1 = 2\mathbb{Z}$, $D'_0 = \mathbb{Z}$, 다른 $p$에서 $D'_p = D_p$(영가군)로 두면 $\partial_1(2\mathbb{Z}) = 2\mathbb{Z} \subseteq \mathbb{Z}$이므로 부분 사슬 복합체이다. 몫 사슬 복합체는 $(D/D')_1 = \mathbb{Z}/2\mathbb{Z}$, $(D/D')_0 = \mathbb{Z}/\mathbb{Z}$(영가군)이다.

호몰로지를 보면, $\partial_1$이 전단사이므로 $D$의 호몰로지는 모두 영가군이다. $D'$에서는 경계 사상이 포함 함수 $2\mathbb{Z} \to \mathbb{Z}$이므로 $Z_1(D') = \{0\}$에서 $H_1(D')$는 영가군이고, $Z_0(D') = \mathbb{Z}$, $B_0(D') = 2\mathbb{Z}$에서 $H_0(D') = \mathbb{Z}/2\mathbb{Z}$이다. $D/D'$에서는 $(D/D')_0$이 영가군이므로 사슬 복합체의 (3)의 (i), (ii)에 의해 $H_1(D/D')$는 $\mathbb{Z}/2\mathbb{Z}$와 동형이다. (2)의 (iii)에 의해 $0 \to D' \to D \to D/D' \to 0$은 짧은 완전열이다.
:::

:::counterexample[가운데에서 완전하지 않은 사슬 사상의 열]
$R = \mathbb{Z}$라 하자. [[chain-complex|사슬 복합체]]의 (4)의 $m = n = 0$인 경우로, 차원 $0$에만 $\mathbb{Z}$가 있는 사슬 복합체 $D$와 $\mathbb{Z}/2\mathbb{Z}$가 있는 사슬 복합체 $E$를 만들고, $C$를 모든 $C_p$가 영가군인 사슬 복합체라 하자. 모든 경계 사상이 영 준동형이므로 $g_0 = \pi_{2\mathbb{Z}}$이고 다른 $g_p$는 영 준동형인 $g : D \to E$와 영 사슬 사상 $f : C \to D$는 사슬 사상이다. 모든 $f_p$는 단사이고 모든 $g_p$는 전사이며 $g \circ f$는 영 사슬 사상이다. 그러나 $\operatorname{Ran} f_0 = \{0\} \ne 2\mathbb{Z} = \operatorname{Ker} g_0$이므로 $0 \to C \to D \to E \to 0$은 사슬 복합체의 짧은 완전열이 아니다. (1)의 조건에서 $\operatorname{Ran} f_p = \operatorname{Ker} g_p$를 뺄 수 없다.
:::

## 확인 질문

:::check[$0 \to C \xrightarrow{f} D \xrightarrow{g} E \to 0$이 사슬 복합체의 짧은 완전열이고 모든 $C_p$가 영가군이면 $g$는 무엇인가?]
사슬 동형사상이다. 모든 $p$에서 $\operatorname{Ker} g_p = \operatorname{Ran} f_p = \{0\}$이므로 $g_p$는 단사이고, 전사이기도 하므로 동형사상이다. [[chain-map-and-induced-map|사슬 사상과 유도 사상]]의 (5)의 뜻에서 사슬 동형사상이다.
:::

:::check[(3)의 짧은 완전열에서 $\operatorname{pr} \circ \iota$는 무엇인가?]
영 사슬 사상이다. $\operatorname{pr}_p(\iota_p(c)) = \operatorname{pr}_p(c, 0) = 0$이다. (1)의 마지막 문장과도 맞는다.
:::
