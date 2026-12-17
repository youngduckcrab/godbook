---
title: 첨가 사상과 축약 호몰로지
title_en: Augmentation and Reduced Homology
aliases: [첨가 사상, 축약 호몰로지, 비순환 복합체, R 계수로 비순환, augmentation map, reduced homology, acyclic complex]
kind: definition
field: algebraic-topology
msc: ["55U10"]
level: undergrad
summary: 0-사슬의 계수를 모두 더하는 첨가 사상 ε 은 경계를 0 으로 보내므로, 빈 복합체가 아닌 복합체에서 ε 의 핵을 0-경계로 나눈 축약 호몰로지를 둘 수 있다. 0번째 호몰로지는 축약 호몰로지와 R 의 직합과 동형이고, 축약 호몰로지는 길이가 연결 성분의 개수보다 하나 작은 기저를 갖는 자유 가군이다. 축약 호몰로지가 모두 영가군인 복합체를 비순환이라 하고, 이것은 연결된 복합체이고 1번째 이상의 호몰로지가 모두 영가군이라는 것과 같다.
requires: [set, subset, function, injective-surjective-bijective, finite-set, abstract-simplicial-complex, simplicial-complex-examples, graph-of-a-simplicial-complex, components-of-a-graph, finite-sums-in-a-ring, sum-over-a-finite-set-in-an-abelian-group, module, module-homomorphism, submodule, kernel-and-image-of-module-homomorphism, quotient-module, first-isomorphism-theorem-for-modules, direct-sum-of-modules, internal-direct-sum-of-submodules, independence-and-basis-of-modules, free-module, free-module-on-a-finite-set, integral-domain, rank-of-free-module-over-a-domain, chain-group, boundary-map, cycles-and-boundaries, simplicial-homology, homology-of-small-complexes, homology-vanishes-above-dimension, zeroth-homology-and-components]
sources:
  - ref: postol-algebraic-topology-for-data-scientists
    loc: "4.1.2 소절, Definition 4.1.14, Theorem 4.1.10, Definition 4.1.15, Theorem 4.1.11 뒤 문단, p.58"
    checked: original
    note: "출처 Definition 4.1.14 는 꼭짓점마다 ϵ(v) = 1 인 전사 준동형 ϵ : C_0(K) → ℤ 를 augmentation map 이라 하고, ϵ(c) 가 c 의 꼭짓점에서의 값의 합이라는 것과 ϵ(∂_1[v_0, v_1]) = 1 − 1 = 0 에서 im ∂_1 ⊂ ker ϵ 임을 적은 뒤 H̃_0(K) = ker ϵ / im ∂_1, p ≥ 1 이면 H̃_p(K) = H_p(K) 로 정의한다. Theorem 4.1.10 은 H̃_0(K) 가 자유 아벨군이고 H̃_0(K) ⊕ ℤ ≅ H_0(K) 라고 진술하고, 뒤 문단은 |K| 가 연결이면 H̃_0(K) = 0 이며 한 성분의 꼭짓점 v_{α_0} 를 고정하면 v_α − v_{α_0} 들이 H̃_0(K) 의 기저라고 적는다. Definition 4.1.15 는 축약 호몰로지가 모든 차원에서 0 인 복합체를 acyclic 이라 한다. 이 항목의 정의와 (1), (2), (3), 비순환의 정의가 이에 해당하고, 이 항목은 R 계수로 쓰며 빈 복합체에는 축약 호몰로지를 두지 않는다. Theorem 4.1.11 뒤 문단은 점의 축약 호몰로지가 0 이고 차원이 1 보다 큰 단체도 그렇다고 적는데, 이 항목의 (5)의 점 복합체와 꽉 찬 단체에 해당한다."
  - ref: joswig-computing-invariants
    loc: "Homology 절, Definitions 소절, invariants-body.tex:55–60"
    checked: original
    note: "출처는 연결된 복합체로서 k > 0 인 모든 호몰로지 가군 H_k(Δ; R) 가 0 인 것을 R-acyclic 이라 부르고(55–56), 공집합을 차원 −1 인 단체로 보아 (−1)-사슬의 가군을 R 로 두면 ∂_0 이 전사가 되어 축약 호몰로지가 생기며 k > 0 에서 H̃_k(Δ; R) = H_k(Δ; R), H_0(Δ; R) ≅ H̃_0(Δ; R) ⊕ R 이라고 적는다(57–60). 이 항목은 차원 −1 의 사슬을 두지 않고 첨가 사상의 핵으로 H̃_0 을 정의하며, (2)가 H_0 의 분해이고 (4)가 R-acyclic 과 같은 조건이다."
status: reviewed
added: 2026-12-17
updated: 2026-12-17
review_note: "2026-12-17 자기 검토와 지휘자 확인. Joswig·Postol 근거 줄과 그래프 H1 의 귀납 증명을 확인"
---

:::statement
단체 복합체, $V(K)$, $K^{(p)}$는 [[abstract-simplicial-complex|단체 복합체]]의 것이고, 점 복합체, 꽉 찬 단체, 단체의 둘레는 [[simplicial-complex-examples|단체 복합체의 예]]의 것이다. 복합체의 그래프 $G_K$와 연결된 복합체는 [[graph-of-a-simplicial-complex|단체 복합체의 그래프와 연결]]의 것이고, 연결 성분 $[v]_G$, $\mathcal{C}_G$는 [[components-of-a-graph|연결 그래프와 그래프의 연결 성분]]의 것이다. $R$는 [[module|가군]]의 뜻에서 단위원을 갖는 가환환이고, 영가군은 그 항목의 것, $R$-준동형, 동형사상, $\cong$은 [[module-homomorphism|가군 준동형과 동형사상]]의 것, 부분가군은 [[submodule|부분가군]]의 것, $\operatorname{Ker}$는 [[kernel-and-image-of-module-homomorphism|가군 준동형의 핵과 상]]의 것, 몫가군과 $\pi_N$은 [[quotient-module|몫가군]]의 것이다. 직합은 [[direct-sum-of-modules|가군의 유한 직합]]의 것, 내부 직합은 [[internal-direct-sum-of-submodules|부분가군의 내부 직합]]의 것, 기저는 [[independence-and-basis-of-modules|가군의 일차독립과 기저]]의 것, 자유 가군은 [[free-module|자유 가군과 기저의 보편 성질]]의 것, 자유 계수는 [[rank-of-free-module-over-a-domain|정역 위 자유 가군의 자유 계수]]의 것이다. $R^X$, $e_x$, 나열과 유한집합 위의 합 $\sum_{x \in X}$는 [[free-module-on-a-finite-set|유한집합 위의 자유 가군]]의 것이다. 사슬군 $C_p(K; R)$와 $e_\sigma$는 [[chain-group|사슬군]]의 것, 경계 사상 $\partial_p$는 [[boundary-map|경계 사상]]의 것, $B_p(K; R)$는 [[cycles-and-boundaries|순환과 경계]]의 것, $H_p(K; R)$와 호몰로그는 [[simplicial-homology|단체 호몰로지]]의 것이고, $\Phi$는 [[zeroth-homology-and-components|0차 호몰로지와 연결 성분]]의 (4)의 것이다.

**첨가 사상.** $K$가 단체 복합체일 때, 모든 $\sigma \in K^{(0)}$에서 $\varepsilon(e_\sigma) = 1$인 $R$-준동형 $\varepsilon : C_0(K; R) \to R$를 [[chain-group|사슬군]]의 (4)로 정하고 $K$의 ($R$ 계수) **첨가 사상**(augmentation map)이라 한다. 어느 복합체의 것인지 밝힐 때는 $\varepsilon^K$로 쓴다. [[homology-of-small-complexes|작은 복합체의 호몰로지]]의 (1)의 증명에서 $S$로 쓴 준동형은 이 $\varepsilon$이다.

**축약 호몰로지.** $K$가 빈 복합체가 아닌 단체 복합체라 하자. 아래 (1)에 의해 $B_0(K; R)$는 $C_0(K; R)$의 부분가군 $\operatorname{Ker} \varepsilon$의 부분가군이므로
$$
\tilde{H}_0(K; R) = \operatorname{Ker} \varepsilon / B_0(K; R)
$$
로 두고, $p \ne 0$인 정수 $p$에서는 $\tilde{H}_p(K; R) = H_p(K; R)$로 둔다. $\tilde{H}_p(K; R)$를 $K$의 ($R$ 계수) **$p$번째 축약 호몰로지 가군**(reduced homology module)이라 하고, $R = \mathbb{Z}$이면 $\tilde{H}_p(K)$로 줄여 쓴다. 빈 복합체에는 축약 호몰로지를 두지 않는다.

**비순환.** 단체 복합체 $K$가 **$R$ 계수로 비순환**(acyclic)인 것은 정확히 $K$가 빈 복합체가 아니고 모든 정수 $p$에서 $\tilde{H}_p(K; R)$가 영가군일 때이다. $R = \mathbb{Z}$이면 줄여서 **비순환**이라 한다.

다음이 성립한다. 아래에서 $K$는 단체 복합체이고 $B = B_0(K; R)$로 쓰며, $K \ne \emptyset$이면 $\mathcal{C} = \mathcal{C}_{G_K}$로 쓴다.

1. (첨가 사상) 모든 $c \in C_0(K; R)$에서
   $$
   \varepsilon(c) = \sum_{v \in V(K)} c(\{v\})
   $$
   이다. $\varepsilon \circ \partial_1$은 영 준동형이고, 따라서 $B \subseteq \operatorname{Ker} \varepsilon$이다. 함수 $H_0(K; R) \to R$로서 모든 $c$에서 $c + B$를 $\varepsilon(c)$로 보내는 것이 정확히 하나 있고, 그것은 $R$-준동형이며 그 핵은 $\{c + B : \varepsilon(c) = 0\}$이다. $K = \emptyset$이면 $\varepsilon$은 영 준동형이다. $K \ne \emptyset$이면 다음이 성립한다.
   - (i) 모든 $v \in V(K)$와 $r \in R$에서 $\varepsilon(r e_{\{v\}}) = r$이고, 따라서 $\varepsilon$은 전사이다.
   - (ii) $c + B \in \tilde{H}_0(K; R)$인 것은 정확히 $\varepsilon(c) = 0$일 때이다. 곧 $\tilde{H}_0(K; R)$는 위의 준동형 $H_0(K; R) \to R$의 핵이고, $H_0(K; R)$의 부분가군이다.
   - (iii) 모든 $c$에서 $\varepsilon(c) = \sum_{C \in \mathcal{C}} \Phi(c)(C)$이다.
2. ($H_0$의 분해) $K \ne \emptyset$이고 $v \in V(K)$라 하자. $C_0(K; R)$는 부분가군 $\operatorname{Ker} \varepsilon$와 $\{r e_{\{v\}} : r \in R\}$의 내부 직합이다. $r$을 $r e_{\{v\}} + B$로 보내는 함수 $\varphi_v : R \to H_0(K; R)$는 단사인 $R$-준동형이고, $H_0(K; R)$는 부분가군 $\tilde{H}_0(K; R)$와 $\operatorname{Ran} \varphi_v$의 내부 직합이다. 따라서
   $$
   \tilde{H}_0(K; R) \oplus R \cong H_0(K; R)
   $$
   이다.
3. (연결 성분과 $\tilde{H}_0$) $K \ne \emptyset$이고 $n = |\mathcal{C}|$라 하자. $\xi : \mathcal{C} \to V(K)$가 모든 $C \in \mathcal{C}$에서 $\xi(C) \in C$인 함수이고, $C_0 \in \mathcal{C}$이며, $h$가 $\mathcal{C} - \{C_0\}$의 나열이라 하자. 그러면 길이 $n - 1$인 열
   $$
   \begin{aligned}
   &(e_{\{\xi(h(k))\}} - e_{\{\xi(C_0)\}}) + B \\
   &\qquad (1 \le k \le n - 1)
   \end{aligned}
   $$
   은 $\tilde{H}_0(K; R)$의 기저이다. 따라서 $\tilde{H}_0(K; R)$는 자유 가군이고 $\tilde{H}_0(K; R) \cong R^{n-1}$이다. $\tilde{H}_0(K; R)$가 영가군인 것은 정확히 $K$가 연결된 복합체일 때이다. $R$가 [[integral-domain|정역]]이면 $\tilde{H}_0(K; R)$의 자유 계수는 $n - 1$이다.
4. (비순환) $K$가 $R$ 계수로 비순환인 것은 정확히 $K$가 연결된 복합체이고 $p \ge 1$인 모든 정수 $p$에서 $H_p(K; R)$가 영가군일 때이다. 이때 모든 $v \in V(K)$에서 $\varphi_v : R \to H_0(K; R)$는 동형사상이다.
5. (예) 점 복합체, 원소가 $2$개인 집합 위의 꽉 찬 단체, $\{0, 1, 2\}$ 위의 꽉 찬 단체는 모든 $R$에서 $R$ 계수로 비순환이다. $\{0, 1, 2\}$ 위의 단체의 둘레는 어떤 $R$에서도 $R$ 계수로 비순환이 아니다.
:::

:::english
Complexes, the graph $G_K$, components, chain groups, boundary maps, homology and the homomorphism $\Phi$ of [[zeroth-homology-and-components|zeroth homology and connected components]] (4) are as in the items cited in the Korean statement. $R$ is a commutative ring with identity.

**Augmentation.** For a simplicial complex $K$, the $R$-homomorphism $\varepsilon : C_0(K; R) \to R$ with $\varepsilon(e_\sigma) = 1$ for all $\sigma \in K^{(0)}$ is the **augmentation map** of $K$ (written $\varepsilon^K$ when needed). The homomorphism called $S$ in the proof of [[homology-of-small-complexes|homology of small complexes]] (1) is this $\varepsilon$.

**Reduced homology.** For a nonempty complex $K$, put $\tilde{H}_0(K; R) = \operatorname{Ker} \varepsilon / B_0(K; R)$ (by (1), $B_0(K; R) \subseteq \operatorname{Ker} \varepsilon$) and $\tilde{H}_p(K; R) = H_p(K; R)$ for $p \ne 0$; these are the **reduced homology modules**. The empty complex has no reduced homology.

**Acyclic.** $K$ is **acyclic over $R$** exactly when $K$ is nonempty and $\tilde{H}_p(K; R)$ is the zero module for every integer $p$; for $R = \mathbb{Z}$ we just say **acyclic**.

The following hold, with $B = B_0(K; R)$ and, for $K \ne \emptyset$, $\mathcal{C} = \mathcal{C}_{G_K}$.

1. (Augmentation) $\varepsilon(c) = \sum_{v \in V(K)} c(\{v\})$. $\varepsilon \circ \partial_1$ is zero, so $B \subseteq \operatorname{Ker} \varepsilon$. There is exactly one function $H_0(K; R) \to R$ sending $c + B$ to $\varepsilon(c)$; it is an $R$-homomorphism with kernel $\{c + B : \varepsilon(c) = 0\}$. If $K = \emptyset$, $\varepsilon$ is zero. If $K \ne \emptyset$: (i) $\varepsilon(r e_{\{v\}}) = r$, so $\varepsilon$ is surjective; (ii) $c + B \in \tilde{H}_0(K; R)$ exactly when $\varepsilon(c) = 0$, so $\tilde{H}_0(K; R)$ is the kernel of that homomorphism and a submodule of $H_0(K; R)$; (iii) $\varepsilon(c) = \sum_{C \in \mathcal{C}} \Phi(c)(C)$.
2. (Splitting of $H_0$) Let $K \ne \emptyset$ and $v \in V(K)$. $C_0(K; R)$ is the internal direct sum of $\operatorname{Ker} \varepsilon$ and $\{r e_{\{v\}} : r \in R\}$. The function $\varphi_v : R \to H_0(K; R)$ sending $r$ to $r e_{\{v\}} + B$ is an injective $R$-homomorphism, and $H_0(K; R)$ is the internal direct sum of $\tilde{H}_0(K; R)$ and $\operatorname{Ran} \varphi_v$. Hence $\tilde{H}_0(K; R) \oplus R \cong H_0(K; R)$.
3. (Components and $\tilde{H}_0$) Let $K \ne \emptyset$, $n = |\mathcal{C}|$, $\xi : \mathcal{C} \to V(K)$ with $\xi(C) \in C$ for all $C$, $C_0 \in \mathcal{C}$, and $h$ a listing of $\mathcal{C} - \{C_0\}$. Then the classes $(e_{\{\xi(h(k))\}} - e_{\{\xi(C_0)\}}) + B$, $1 \le k \le n - 1$, form a basis of $\tilde{H}_0(K; R)$; so $\tilde{H}_0(K; R)$ is free and isomorphic to $R^{n-1}$. It is the zero module exactly when $K$ is a connected complex. If $R$ is an integral domain, its rank is $n - 1$.
4. (Acyclic) $K$ is acyclic over $R$ exactly when $K$ is a connected complex and $H_p(K; R)$ is the zero module for every $p \ge 1$. Then $\varphi_v : R \to H_0(K; R)$ is an isomorphism for every $v \in V(K)$.
5. (Examples) The point complex, the full simplex on a two-element set, and the full simplex on $\{0, 1, 2\}$ are acyclic over every $R$. The boundary of the simplex on $\{0, 1, 2\}$ is acyclic over no $R$.
:::

## 직관

$0$-사슬은 꼭짓점마다 계수를 단 것이고, 첨가 사상은 그 계수를 모두 더합니다. 변의 경계는 $e_{\{b\}} - e_{\{a\}}$이므로 계수의 합이 $0$이고, 그래서 경계는 모두 첨가 사상의 핵에 듭니다. $H_0$은 성분마다 $R$를 하나씩 갖는데([[zeroth-homology-and-components|0차 호몰로지와 연결 성분]]), 계수의 합을 $0$으로 묶으면 그 가운데 "전체의 합" 하나만큼이 빠집니다. 그래서 $\tilde{H}_0$은 성분이 $n$개이면 $R^{n-1}$이고, 성분이 하나이면 영가군입니다.

이렇게 하면 "구멍이 없다"는 말을 차원에 상관없이 하나의 조건, 곧 모든 축약 호몰로지가 영가군이라는 조건으로 쓸 수 있습니다. 연결된 복합체의 $H_0$은 늘 $R$와 동형이므로, $H_0$ 자체를 보면 "구멍이 없는" 복합체에도 $R$ 하나가 남습니다. 축약 호몰로지는 그 $R$를 덜어 낸 것입니다.

## 증명

:::idea
$\varepsilon$를 경계에 넣으면 $1 - 1 = 0$이므로 경계가 핵에 든다. $0$-사슬 $c$를 $c - \varepsilon(c) e_{\{v\}}$와 $\varepsilon(c) e_{\{v\}}$로 나누면 $H_0$의 분해가 나오고, [[zeroth-homology-and-components|0차 호몰로지와 연결 성분]]의 동형사상으로 $R^{\mathcal{C}}$에 옮기면 $\tilde{H}_0$은 "성분마다의 값의 합이 $0$인 함수" 전체가 되며, 그 기저는 $e_C - e_{C_0}$들이다.
:::

:::proof
[[abstract-simplicial-complex|단체 복합체]]의 (2)에 의해 $v$를 $\{v\}$로 보내는 함수 $V(K) \to K^{(0)}$는 전단사이다. $K \ne \emptyset$이면 $\psi : H_0(K; R) \to R^{\mathcal{C}}$를 [[zeroth-homology-and-components|0차 호몰로지와 연결 성분]]의 (4)의 (ii)의 동형사상이라 하자. 곧 $\psi(c + B) = \Phi(c)$이다.

**(1)의 증명.** [[chain-group|사슬군]]의 (4)에 의해 $\varepsilon(c) = \sum_{\sigma \in K^{(0)}} c(\sigma) \cdot 1 = \sum_{\sigma \in K^{(0)}} c(\sigma)$이고, 위의 전단사와 [[sum-over-a-finite-set-in-an-abelian-group|아벨군 값의 유한집합 위의 합]]의 (3)에 의해 이것은 $\sum_{v \in V(K)} c(\{v\})$이다. $\tau = \{a, b\} \in K^{(1)}$, $a < b$이면 사슬군의 (3)에 의해 $e_\tau = [a, b]$이고 $e_{\{a\}} = [a]$, $e_{\{b\}} = [b]$이므로, [[boundary-map|경계 사상]]의 (4)의 (i)에 의해 $\varepsilon(\partial_1(e_\tau)) = \varepsilon(e_{\{b\}}) - \varepsilon(e_{\{a\}}) = 1 - 1 = 0$이다. 두 $R$-준동형 $\varepsilon \circ \partial_1$과 영 준동형이 모든 $e_\tau$에서 같으므로 사슬군의 (4)에 의해 같고, $B = \operatorname{Ran} \partial_1 \subseteq \operatorname{Ker} \varepsilon$이다. [[simplicial-homology|단체 호몰로지]]의 (5)에 의해 $H_0(K; R) = C_0(K; R)/B$이므로 [[first-isomorphism-theorem-for-modules|가군의 제1 동형 정리]]의 (1)의 (i)에 의해 $c + B$를 $\varepsilon(c)$로 보내는 함수 $\bar{\varepsilon}$가 정확히 하나 있고 $R$-준동형이다. 그 항목의 (1)의 (iii)에 의해 $\operatorname{Ker} \bar{\varepsilon} = \pi_B(\operatorname{Ker} \varepsilon) = \{c + B : \varepsilon(c) = 0\}$이다. $K = \emptyset$이면 사슬군의 (1)에 의해 $C_0(K; R)$가 영가군이므로 $\varepsilon$은 영 준동형이다.

(i) $\varepsilon(r e_{\{v\}}) = r \varepsilon(e_{\{v\}}) = r$이다.

(ii) $c + B \in \operatorname{Ker} \bar{\varepsilon}$인 것은 정확히 $\varepsilon(c) = \bar{\varepsilon}(c + B) = 0$일 때이다. [[first-isomorphism-theorem-for-modules|가군의 제1 동형 정리]]의 (5)의 (i)에 의해 $\tilde{H}_0(K; R) = \operatorname{Ker} \varepsilon / B$는 집합으로 $\pi_B(\operatorname{Ker} \varepsilon) = \operatorname{Ker} \bar{\varepsilon}$와 같고, $H_0(K; R)$의 부분가군이다.

(iii) $v$를 $[v]_{G_K}$로 보내는 함수 $V(K) \to \mathcal{C}$에 대하여 $C \in \mathcal{C}$의 원상은 $\{v : [v]_{G_K} = C\} = C$이다([[components-of-a-graph|연결 그래프와 그래프의 연결 성분]]의 (2)). 아벨군 값의 유한집합 위의 합의 (8)과 위의 식, 0차 호몰로지와 연결 성분의 (4)의 (i)에 의해
$$
\begin{aligned}
\varepsilon(c) &= \sum_{C \in \mathcal{C}} \sum_{v \in C} c(\{v\}) \\
&= \sum_{C \in \mathcal{C}} \Phi(c)(C)
\end{aligned}
$$
이다.

**(2)의 증명.** $L = \{r e_{\{v\}} : r \in R\}$는 $r$을 $r e_{\{v\}}$로 보내는 $R$-준동형의 상이므로 부분가군이다. $c \in C_0(K; R)$이면 (1)의 (i)에 의해 $\varepsilon(c - \varepsilon(c) e_{\{v\}}) = \varepsilon(c) - \varepsilon(c) = 0$이므로 $c = (c - \varepsilon(c) e_{\{v\}}) + \varepsilon(c) e_{\{v\}} \in \operatorname{Ker} \varepsilon + L$이다. $r e_{\{v\}} \in \operatorname{Ker} \varepsilon$이면 $r = \varepsilon(r e_{\{v\}}) = 0$이므로 $\operatorname{Ker} \varepsilon \cap L = \{0\}$이다. [[internal-direct-sum-of-submodules|부분가군의 내부 직합]]의 (3)에 의해 $C_0(K; R)$는 $\operatorname{Ker} \varepsilon$와 $L$의 내부 직합이다.

$\varphi_v$는 $r$을 $r e_{\{v\}}$로 보내는 $R$-준동형과 $\pi_B$의 합성이므로 $R$-준동형이다. $\varphi_v(r) = B$이면 $r e_{\{v\}} \in B \subseteq \operatorname{Ker} \varepsilon$이므로 $r = 0$이고, $\varphi_v$는 단사이다. $x = c + B \in H_0(K; R)$이면 위의 분해에서 $x = \bigl((c - \varepsilon(c) e_{\{v\}}) + B\bigr) + \varphi_v(\varepsilon(c))$이고, 앞의 항은 (1)의 (ii)에 의해 $\tilde{H}_0(K; R)$에 든다. $x \in \tilde{H}_0(K; R) \cap \operatorname{Ran} \varphi_v$이면 $x = r e_{\{v\}} + B$이고 (1)의 (ii)에 의해 $r = \varepsilon(r e_{\{v\}}) = 0$이므로 $x = B$, 곧 영원이다. 내부 직합의 (3)에 의해 $H_0(K; R)$는 $\tilde{H}_0(K; R)$와 $\operatorname{Ran} \varphi_v$의 내부 직합이고, 그 항목의 (2)의 (iii)에 의해 합 준동형 $\tilde{H}_0(K; R) \oplus \operatorname{Ran} \varphi_v \to H_0(K; R)$는 동형사상이다. [[module-homomorphism|가군 준동형과 동형사상]]의 (5)의 (ii)에 의해 $\varphi_v$를 $R \to \operatorname{Ran} \varphi_v$로 본 것은 전단사인 $R$-준동형, 곧 동형사상이고, 항등함수도 동형사상이므로(그 항목의 (3)) [[direct-sum-of-modules|가군의 유한 직합]]의 (6)에 의해 $\tilde{H}_0(K; R) \oplus R \cong \tilde{H}_0(K; R) \oplus \operatorname{Ran} \varphi_v$이다. 가군 준동형과 동형사상의 (4)의 (iii)에 의해 $\tilde{H}_0(K; R) \oplus R \cong H_0(K; R)$이다.

**(3)의 증명.** $N = \{f \in R^{\mathcal{C}} : \sum_{C \in \mathcal{C}} f(C) = 0\}$으로 두자. $f$를 $\sum_{C \in \mathcal{C}} f(C)$로 보내는 함수는 아벨군 값의 유한집합 위의 합의 (4)의 (i)과 (6)의 (i)에 의해 $R$-준동형이고, $N$은 그 핵이므로 부분가군이다. $x = c + B \in H_0(K; R)$이면 (1)의 (ii)와 (iii)에 의해 $x \in \tilde{H}_0(K; R)$인 것은 정확히 $\sum_{C} \psi(x)(C) = 0$, 곧 $\psi(x) \in N$일 때이다. 따라서 $\psi$를 $\tilde{H}_0(K; R)$로 제한한 것은 $\tilde{H}_0(K; R)$에서 $N$으로의 전단사인 $R$-준동형, 곧 동형사상이다.

$1 \le k \le n - 1$에서 $f_k = e_{h(k)} - e_{C_0} \in R^{\mathcal{C}}$로 두면 $\sum_C f_k(C) = 1 - 1 = 0$이므로 $f_k \in N$이다(아벨군 값의 유한집합 위의 합의 (7)의 (ii)와 (4)의 (iv)). $f_1, \dots, f_{n-1}$이 $N$의 기저임을 보이자.

생성. $f \in N$이라 하자. $E = \mathcal{C} - \{C_0\}$로 두면 [[free-module-on-a-finite-set|유한집합 위의 자유 가군]]의 (3)과 아벨군 값의 유한집합 위의 합의 (7)의 (ii), (1)의 (iii)에 의해 $f = \sum_{C \in E} f(C)\,e_C + f(C_0)\,e_{C_0}$이고, 같은 방법으로 $0 = \sum_{C \in E} f(C) + f(C_0)$이므로 $f(C_0) = -\sum_{C \in E} f(C)$이다. 유한집합 위의 자유 가군의 (9)와 아벨군 값의 유한집합 위의 합의 (4)의 (i)에 의해
$$
\begin{aligned}
f &= \sum_{C \in E} f(C)\,(e_C - e_{C_0}) \\
&= \sum_{k=1}^{n-1} f(h(k))\,f_k
\end{aligned}
$$
이다. 둘째 등호는 나열 $h$에 대한 합의 정의이다.

일차독립. $a_1, \dots, a_{n-1} \in R$이고 $\sum_{k=1}^{n-1} a_k f_k = 0$이라 하자. $1 \le l \le n - 1$이면 $h(l) \ne C_0$이고 $h$가 단사이므로 $f_k(h(l))$는 $k = l$이면 $1$, $k \ne l$이면 $0$이다. $h(l)$에서의 값을 보는 함수는 $R$-준동형이므로(유한집합 위의 자유 가군의 (2)) [[finite-sums-in-a-ring|환의 유한 합]]의 (7)과 (6)의 (v)에 의해 $0 = \sum_{k=1}^{n-1} a_k f_k(h(l)) = a_l$이다.

따라서 $f_1, \dots, f_{n-1}$은 $N$의 기저이다([[independence-and-basis-of-modules|가군의 일차독립과 기저]]의 (7)). 0차 호몰로지와 연결 성분의 (4)의 (iii)에 의해 $\psi^{-1}(e_C) = e_{\{\xi(C)\}} + B$이므로 $\psi^{-1}(f_k) = (e_{\{\xi(h(k))\}} - e_{\{\xi(C_0)\}}) + B$이다. $\psi^{-1}$을 $N$으로 제한한 것은 $N$에서 $\tilde{H}_0(K; R)$로의 동형사상이고 기저 $f_1, \dots, f_{n-1}$을 위의 열로 보내므로, 가군의 일차독립과 기저의 (6)의 (iv)에 의해 그 열은 $\tilde{H}_0(K; R)$의 기저이다. [[free-module|자유 가군과 기저의 보편 성질]]의 (1)에 의해 $\tilde{H}_0(K; R)$는 자유 가군이고 $R^{n-1} \cong \tilde{H}_0(K; R)$이다.

$K$가 연결된 복합체이면 [[graph-of-a-simplicial-complex|단체 복합체의 그래프와 연결]]의 (4)의 (i)에 의해 $n = 1$이고, 길이 $0$인 열이 기저이므로 $\tilde{H}_0(K; R)$는 영가군이다. 연결된 복합체가 아니면 0차 호몰로지와 연결 성분의 (5)에 의해 $n \ge 2$이다. 이때 $f_1(h(1)) = 1 \ne 0$이므로 $f_1$은 $N$의 영원이 아니고, $\psi^{-1}$이 단사이므로 $\psi^{-1}(f_1)$은 $\tilde{H}_0(K; R)$의 영원이 아니다. 따라서 $\tilde{H}_0(K; R)$는 영가군이 아니다. $R$가 정역이면 [[rank-of-free-module-over-a-domain|정역 위 자유 가군의 자유 계수]]의 (3)에 의해 자유 계수는 $n - 1$이다.

**(4)의 증명.** 정의에 의해 $K$가 $R$ 계수로 비순환인 것은 정확히 $K \ne \emptyset$이고 $\tilde{H}_0(K; R)$와 $p \ne 0$인 모든 $H_p(K; R)$가 영가군일 때이다. (3)에 의해 $K \ne \emptyset$이고 $\tilde{H}_0(K; R)$가 영가군인 것은 정확히 $K$가 연결된 복합체일 때이고, $p < 0$이면 [[homology-vanishes-above-dimension|차원보다 큰 곳의 호몰로지]]의 (1)의 (i)에 의해 $H_p(K; R)$는 늘 영가군이다. 이때 $\varphi_v$가 동형사상이라는 것은 0차 호몰로지와 연결 성분의 (5)이다.

**(5)의 증명.** [[graph-of-a-simplicial-complex|단체 복합체의 그래프와 연결]]의 (4)의 (ii)에 의해 점 복합체와 꽉 찬 단체는 연결된 복합체이고, [[homology-of-small-complexes|작은 복합체의 호몰로지]]의 (2), (3), (4)에 의해 세 복합체의 $p \ge 1$인 $H_p$는 영가군이므로 (4)에 의해 $R$ 계수로 비순환이다. 단체의 둘레 $P$는 작은 복합체의 호몰로지의 (5)에 의해 $H_1(P; R) \cong R$이고, $1 \ne 0$이므로 $R$는 영가군이 아니어서 $H_1(P; R)$도 영가군이 아니다. 따라서 (4)에 의해 $P$는 $R$ 계수로 비순환이 아니다.
:::

## 예시와 반례

:::example[성분이 셋인 복합체의 축약 호몰로지]
꼭짓점이 $0$, $1$, $2$, $5$이고 변이 $\{0, 1\}$ 하나뿐인 복합체 $K$를 봅시다. 연결 성분은 $\{0, 1\}$, $\{2\}$, $\{5\}$ 셋이므로 $H_0(K; R) \cong R^3$이고 (3)에 의해 $\tilde{H}_0(K; R) \cong R^2$입니다. $\xi(C) = \min C$, $C_0 = \{0, 1\}$로 두면 $(e_{\{2\}} - e_{\{0\}}) + B$와 $(e_{\{5\}} - e_{\{0\}}) + B$가 기저입니다.

$0$-사슬 $c = 3e_{\{0\}} - e_{\{1\}} - 4e_{\{2\}} + 2e_{\{5\}}$는 $\varepsilon(c) = 3 - 1 - 4 + 2 = 0$이므로 그 류가 $\tilde{H}_0(K; R)$에 듭니다. $c - (-4)(e_{\{2\}} - e_{\{0\}}) - 2(e_{\{5\}} - e_{\{0\}}) = e_{\{0\}} - e_{\{1\}} = \partial_1(-e_{\{0,1\}})$이므로 $c$의 류는 기저로 $-4$와 $2$를 계수로 하여 쓰입니다.
:::

:::counterexample[연결되어 있어도 비순환이 아닌 복합체]
$\{0, 1, 2\}$ 위의 단체의 둘레 $P$는 연결된 복합체이므로 (3)에 의해 $\tilde{H}_0(P; R)$는 영가군이지만, [[homology-of-small-complexes|작은 복합체의 호몰로지]]의 (5)에 의해 $H_1(P; R) \cong R$이고 $R$는 영가군이 아니므로 $P$는 $R$ 계수로 비순환이 아닙니다. 비순환은 $\tilde{H}_0$만이 아니라 모든 차원의 조건입니다.
:::

## 확인 질문

:::check[점 복합체 $\{\{7\}\}$에서 $\tilde{H}_0$은 무엇인가?]
영가군입니다. 점 복합체는 연결된 복합체이므로 (3)에 의해 $\tilde{H}_0 = 0$입니다. 직접 보아도 $\operatorname{Ker} \varepsilon$의 원소 $r e_{\{7\}}$은 $\varepsilon(r e_{\{7\}}) = r = 0$이어야 하므로 $0$뿐입니다.
:::

:::check[빈 복합체는 비순환인가?]
아닙니다. 정의에서 비순환인 복합체는 빈 복합체가 아니어야 하고, 빈 복합체에는 축약 호몰로지를 두지 않습니다. 빈 복합체의 호몰로지는 모든 차원에서 영가군이지만([[homology-vanishes-above-dimension|차원보다 큰 곳의 호몰로지]]의 (1)), 그것으로 비순환이라 하지 않습니다.
:::
