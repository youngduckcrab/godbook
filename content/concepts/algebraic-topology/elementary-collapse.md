---
title: 기본 붕괴와 호몰로지
title_en: Elementary Collapses and Homology
aliases: [기본 붕괴, 자유로운 단체, 포함이 주는 준동형, 붕괴는 호몰로지를 바꾸지 않는다, elementary collapse, free face, homology is invariant under elementary collapse]
kind: theorem
proof: full
field: algebraic-topology
msc: ["55U10"]
level: undergrad
summary: 부분 복합체의 순환을 영으로 넓혀 류를 보내는 준동형을 정의한다. 단체 τ 를 진부분집합으로 품는 단체가 σ 하나뿐이면 σ 는 τ 보다 꼭짓점이 하나 많은 극대 단체이고, 둘을 뺀 K − {σ, τ} 는 부분 복합체이며, 이 기본 붕괴의 포함이 주는 준동형은 모든 차원에서 동형사상이다. 역사상은 τ 에서의 값만큼 σ 의 경계를 빼서 계산하고, 기본 붕괴를 유한 번 거듭해도 동형사상이며 비순환성이 옮겨 간다.
requires: [set, subset, set-operations, function, injective-surjective-bijective, finite-set, adding-or-removing-an-element, number-of-elements-is-unique, subset-of-finite-set, mathematical-induction, well-ordering-principle, even-and-odd, module, module-homomorphism, submodule, kernel-and-image-of-module-homomorphism, quotient-module, first-isomorphism-theorem-for-modules, free-module-on-a-finite-set, abstract-simplicial-complex, subcomplex-and-skeleton, simplicial-complex-examples, ordered-simplex-symbol, chain-group, boundary-map, boundary-of-boundary-is-zero, cycles-and-boundaries, simplicial-homology, augmentation-and-reduced-homology, homology-of-disjoint-union, cone-is-acyclic]
sources:
  - ref: joswig-computing-invariants
    loc: "Elimination Strategies and Discrete Morse Theory 소절, invariants-body.tex:218–223, 그림 inv:fig:rpp:elimination 의 설명 :255–259; Algorithms and Complexity 소절, :122–129"
    checked: original
    note: "출처는 하세 그림의 변 σ ⋖ τ 하나가 경계 행렬 ∂_k 의 ±1 성분 하나에 대응하므로 그 성분으로 τ 의 행과 σ 의 열의 다른 성분을 모두 소거할 수 있고, 하세 그림의 변의 집합이 서로 간섭하지 않는 소거 단계들의 열에 대응하는 것은 정확히 그 집합이 모스 짝짓기일 때라고 적는다(218–223). 그림의 설명은 상자 친 성분을 아무 순서로 피벗으로 쓰면 호몰로지 가군을 계산하는 소거 전략이 된다고 적는다(255–259). 또 단체의 경계 행렬의 성분은 1, −1, 0 뿐이어서 가우스 소거를 몇 단계는 늘 할 수 있고 실제 응용에서 소거 알고리즘이 자주 쓰인다고 적는다(122–129). 이 항목의 증명이 τ 의 계수 ±1 로 σ 의 경계를 빼는 것은 그 소거 한 단계에 해당한다."
  - ref: robins-algebraic-topology
    loc: "Forman's discrete Morse theory 소절, 그림 fig:discrete_morse 의 설명, arxiv_version.tex:772–783"
    checked: original
    note: "출처의 그림은 원환면의 위상을 갖는 복합체의 단체들을 기울기 벡터장의 짝으로 묶은 것이고, 설명은 임계 단체가 꼭짓점 하나, 변 둘, 삼각형 하나라고 적는다. 그 앞(772–775)은 이산 벡터장을 차원이 하나 차이 나는 단체의 짝 (α^{(p)}, β^{(p+1)}), α < β 의 모임으로서 각 단체가 많아야 한 짝에 드는 것으로 정의한다. 이 항목의 기본 붕괴의 짝 (τ, σ)((2)의 (i)의 |σ| = |τ| + 1)가 그런 짝 하나이다."
status: reviewed
added: 2026-12-17
updated: 2026-12-17
review_note: "2026-12-17 자기 검토와 지휘자 확인. Postol Thm 4.1.11 뒤 문단과 Thm 4.2.1 을 원문으로, 자유로운 단체의 극대성 논법과 반례 제목을 확인"
---

:::statement
단체 복합체, 꼭짓점 집합 $V(K)$, $K^{(p)}$, 극대 단체는 [[abstract-simplicial-complex|단체 복합체]]의 것이고, 부분 복합체는 [[subcomplex-and-skeleton|부분 복합체와 뼈대]]의 것이며, 점 복합체는 [[simplicial-complex-examples|단체 복합체의 예]]의 것이다. $R$는 [[module|가군]]의 뜻에서 단위원을 갖는 가환환이고, $R$-준동형, 동형사상, 항등함수는 [[module-homomorphism|가군 준동형과 동형사상]]의 것이다. $e_x$와 영으로 넓히기 $j_{Y,X}$는 [[free-module-on-a-finite-set|유한집합 위의 자유 가군]]의 것이고, 사슬군 $C_p(K; R)$는 [[chain-group|사슬군]]의 것, 경계 사상 $\partial_p$, $\partial^K_p$와 자리 $\operatorname{pos}_\sigma(x)$는 [[boundary-map|경계 사상]]의 것, $Z_p(K; R)$와 $B_p(K; R)$는 [[cycles-and-boundaries|순환과 경계]]의 것, $H_p(K; R)$와 호몰로지류는 [[simplicial-homology|단체 호몰로지]]의 것이다. 첨가 사상 $\varepsilon$, $\tilde{H}_0$, $R$ 계수로 비순환은 [[augmentation-and-reduced-homology|첨가 사상과 축약 호몰로지]]의 것이다.

**포함이 주는 준동형.** $L$이 단체 복합체 $K$의 부분 복합체이고 $p$가 정수일 때, $j_p = j_{L^{(p)}, K^{(p)}} : C_p(L; R) \to C_p(K; R)$로 쓰고, 모든 $z \in Z_p(L; R)$에서
$$
\begin{aligned}
&J^{L,K}_p\bigl(z + B_p(L; R)\bigr) \\
&\quad = j_p(z) + B_p(K; R)
\end{aligned}
$$
인 함수 $J^{L,K}_p : H_p(L; R) \to H_p(K; R)$를 포함이 주는 준동형이라 한다(아래 (1)). [[homology-of-disjoint-union|꼭짓점이 서로소인 부분 복합체들의 호몰로지]]의 (3)의 $J^i_p$는 이 뜻의 $J^{K_i,K}_p$와 같은 함수이다(두 함수는 같은 식으로 정해진다).

**기본 붕괴.** $K$가 단체 복합체이고 $\tau \in K$라 하자. $K$의 단체 가운데 $\tau$를 진부분집합으로 품는 것이 정확히 하나 있을 때 $\tau$가 $K$에서 **자유롭다**(free)고 한다. 그 하나를 $\sigma$라 할 때 $K - \{\sigma, \tau\}$를 $K$에서 $(\tau, \sigma)$의 **기본 붕괴**(elementary collapse)로 얻은 복합체라 한다.

다음이 성립한다.

1. (포함이 주는 준동형) $L$이 $K$의 부분 복합체이면 모든 정수 $p$에서 $j_p(Z_p(L; R)) \subseteq Z_p(K; R)$, $j_p(B_p(L; R)) \subseteq B_p(K; R)$이고, 위와 같은 함수 $J^{L,K}_p$가 정확히 하나 있으며 그것은 $R$-준동형이다. $J^{K,K}_p$는 항등함수이다. $M$이 $L$의 부분 복합체이면 $J^{L,K}_p \circ J^{M,L}_p = J^{M,K}_p$이다. $L \ne \emptyset$이면 $J^{L,K}_0$은 $\tilde{H}_0(L; R)$의 원소를 $\tilde{H}_0(K; R)$의 원소로 보낸다.
2. (자유로운 단체) $\tau$가 $K$에서 자유롭고 $\sigma$가 $\tau$를 진부분집합으로 품는 $K$의 단체라 하자. $q = |\tau| - 1$로 두자.
   - (i) $|\sigma| = |\tau| + 1$이고, $\sigma - \tau$는 원소를 하나만 갖는다. 그 원소를 $x$, $m = \operatorname{pos}_\sigma(x)$라 하자. $\sigma$는 $K$의 극대 단체이다.
   - (ii) $K' = K - \{\sigma, \tau\}$는 $K$의 부분 복합체이고, 빈 복합체가 아니다. $K'^{(q)} = K^{(q)} - \{\tau\}$, $K'^{(q+1)} = K^{(q+1)} - \{\sigma\}$이고, $p \notin \{q, q + 1\}$이면 $K'^{(p)} = K^{(p)}$이다.
   - (iii) 모든 $c \in C_{q+1}(K; R)$에서 $\partial_{q+1}(c)(\tau) = (-1)^m c(\sigma)$이다. 특히 $\partial_{q+1}(e_\sigma)(\tau) = (-1)^m$이다.
3. (기본 붕괴는 호몰로지를 바꾸지 않는다) (2)에서 모든 정수 $p$에 대하여 $J^{K',K}_p : H_p(K'; R) \to H_p(K; R)$는 동형사상이다.
4. (역사상의 계산) (2)와 (3)에서 $p$가 정수이고 $z \in Z_p(K; R)$라 하자.
   - (i) $p \ne q$이면 $z = j_p(y)$인 $y \in Z_p(K'; R)$가 정확히 하나 있고, $(J^{K',K}_p)^{-1}(z + B_p(K; R)) = y + B_p(K'; R)$이다. $p = q + 1$이면 $z(\sigma) = 0$이다.
   - (ii) $p = q$이면
     $$
     \begin{aligned}
     z' &= z \\
     &\quad - (-1)^m z(\tau)\, \partial_{q+1}(e_\sigma)
     \end{aligned}
     $$
     는 $z$와 호몰로그한 $K$의 $q$-순환이고 $z'(\tau) = 0$이며, $z' = j_q(y)$인 $y \in Z_q(K'; R)$가 정확히 하나 있고, $(J^{K',K}_q)^{-1}(z + B_q(K; R)) = y + B_q(K'; R)$이다.
5. (거듭한 붕괴) $k \ge 0$이 정수이고 $K_0, K_1, \dots, K_k$가 단체 복합체의 열로서 $K_0 = K$이고, $1 \le i \le k$마다 $K_i$가 $K_{i-1}$에서 어떤 기본 붕괴로 얻은 복합체라 하자. 그러면 $K_k$는 $K$의 부분 복합체이고, 모든 정수 $p$에서 $J^{K_k,K}_p$는 동형사상이다. $K_k$가 $R$ 계수로 비순환이면 $K$도 그렇다. 특히 $K_k$가 점 복합체이면 $K$는 모든 $R$에서 $R$ 계수로 비순환이다.

증명에서 정수의 계산에 관하여 [[well-ordering-principle|정렬 원리]]의 진술에서 받아들인 계산 법칙을, 정수끼리의 합과 차가 정수라는 것은 [[even-and-odd|짝수와 홀수]]에서 받아들인 사실을 쓴다.
:::

:::english
Simplicial complexes, vertex sets, $K^{(p)}$, maximal simplices, subcomplexes, point complexes, chains, extensions by zero $j_{Y,X}$, boundary maps, positions, cycles, boundaries, homology, the augmentation, reduced homology and acyclicity are as in the earlier entries; $R$ is a commutative ring with identity.

**Map induced by inclusion.** For a subcomplex $L$ of $K$ and an integer $p$, write $j_p = j_{L^{(p)}, K^{(p)}}$ and let $J^{L,K}_p : H_p(L; R) \to H_p(K; R)$ be given by $z + B_p(L; R) \mapsto j_p(z) + B_p(K; R)$.

**Elementary collapse.** A simplex $\tau \in K$ is **free** in $K$ if exactly one simplex of $K$ contains $\tau$ as a proper subset; if $\sigma$ is that simplex, $K - \{\sigma, \tau\}$ is the complex obtained from $K$ by the **elementary collapse** of $(\tau, \sigma)$.

1. (Maps induced by inclusions) For a subcomplex $L$ of $K$, $j_p$ maps cycles to cycles and boundaries to boundaries, $J^{L,K}_p$ is a well-defined $R$-homomorphism, $J^{K,K}_p$ is the identity, and $J^{L,K}_p \circ J^{M,L}_p = J^{M,K}_p$ for a subcomplex $M$ of $L$. If $L \ne \emptyset$, $J^{L,K}_0$ maps $\tilde{H}_0(L; R)$ into $\tilde{H}_0(K; R)$.
2. (Free simplices) Let $\tau$ be free in $K$ with $\sigma$ as above and $q = |\tau| - 1$. (i) $|\sigma| = |\tau| + 1$, $\sigma - \tau = \{x\}$; put $m = \operatorname{pos}_\sigma(x)$. $\sigma$ is a maximal simplex. (ii) $K' = K - \{\sigma, \tau\}$ is a nonempty subcomplex of $K$, with $K'^{(q)} = K^{(q)} - \{\tau\}$, $K'^{(q+1)} = K^{(q+1)} - \{\sigma\}$ and $K'^{(p)} = K^{(p)}$ otherwise. (iii) $\partial_{q+1}(c)(\tau) = (-1)^m c(\sigma)$ for all $c \in C_{q+1}(K; R)$.
3. (Elementary collapses preserve homology) $J^{K',K}_p$ is an isomorphism for every integer $p$.
4. (Computing the inverse) Let $z \in Z_p(K; R)$. (i) If $p \ne q$, then $z = j_p(y)$ for a unique $y \in Z_p(K'; R)$, and the inverse sends the class of $z$ to the class of $y$; if $p = q + 1$, then $z(\sigma) = 0$. (ii) If $p = q$, then $z' = z - (-1)^m z(\tau) \partial_{q+1}(e_\sigma)$ is a $q$-cycle homologous to $z$ with $z'(\tau) = 0$, $z' = j_q(y)$ for a unique $y \in Z_q(K'; R)$, and the inverse sends the class of $z$ to the class of $y$.
5. (Iterated collapses) If $K_0 = K, K_1, \dots, K_k$ are complexes with each $K_i$ obtained from $K_{i-1}$ by an elementary collapse, then $K_k$ is a subcomplex of $K$ and $J^{K_k,K}_p$ is an isomorphism for every $p$. If $K_k$ is acyclic with coefficients in $R$, so is $K$; in particular this holds when $K_k$ is a point complex.

The proof uses the rules of integer arithmetic.
:::

## 직관

$\tau$가 자유롭다는 것은 $\tau$가 $\sigma$ 하나의 가장자리에만 걸쳐 있다는 것입니다. 삼각형 $\sigma$의 변 $\tau$가 $\sigma$ 말고 다른 어떤 단체에도 들어 있지 않으면, 그 변 쪽에서 삼각형을 밀어 넣어 $\sigma$와 $\tau$를 함께 없앨 수 있습니다. 그래도 구멍이 생기거나 없어지지 않으므로 호몰로지가 그대로입니다. 그래프에서 잎과 그 변 하나를 떼는 것이 꼭짓점 $\tau$와 변 $\sigma$의 기본 붕괴입니다.

사슬로 보면 이것은 경계 행렬의 $\pm 1$ 성분 하나로 하는 소거입니다. $\sigma$의 경계에서 $\tau$의 계수는 $\pm 1$이고, $\tau$를 품는 $(q+1)$-단체는 $\sigma$뿐입니다. 그래서 $q$-순환에서 $\tau$의 몫을 $\sigma$의 경계로 지울 수 있고(지워도 류는 그대로입니다), $(q+1)$-순환은 애초에 $\sigma$에서 값이 $0$입니다. 경계가 되는 데 $\sigma$나 $\tau$가 필요했던 사슬도 같은 방법으로 $K'$ 안의 사슬로 바꿀 수 있어서, 류가 하나도 합쳐지지 않습니다.

반대로 $\sigma$ 하나만 빼면 호몰로지가 바뀔 수 있습니다. 꽉 찬 삼각형에서 삼각형 자신만 빼면 둘레가 남아 $H_1$이 생깁니다. 붕괴는 $\sigma$와 함께 그 자유로운 $\tau$를 빼므로 그런 일이 없습니다.

## 증명

:::idea
(2)는 "품는 단체가 하나뿐"이라는 조건을 집합으로 풀어 씁니다. 원소가 둘 이상 많은 단체가 $\tau$를 품으면 그 사이에 또 하나가 끼어들기 때문입니다. (3)은 차원마다 영으로 넓히기 $j_p$로 본 사슬을 다룹니다. $p \notin \{q, q+1\}$이면 $j_p$는 항등함수입니다. 전사에서는 $q$-순환에서 $(-1)^m z(\tau)\,\partial(e_\sigma)$를 빼고, 단사에서는 $j(y) = \partial(c)$의 $c$를 같은 방법으로 $K'$의 사슬로 고칩니다. 두 경우 모두 (2)의 (iii)의 $\tau$에서의 값이 열쇠입니다.
:::

:::proof
**(1)의 증명.** [[cycles-and-boundaries|순환과 경계]]의 (5)에 의해 $j_p(Z_p(L; R)) \subseteq Z_p(K; R)$이고 $j_p(B_p(L; R)) \subseteq B_p(K; R)$이다. [[chain-group|사슬군]]의 (5)에 의해 $j_p$는 $R$-준동형이므로, $j_p$를 $Z_p(L; R)$로 제한해 공역을 $Z_p(K; R)$로 둔 것은 $R$-준동형이다([[module-homomorphism|가군 준동형과 동형사상]]의 (5)의 (i)과 (ii)). 그 함수는 부분가군 $B_p(L; R)$를 $B_p(K; R)$ 안으로 보내므로, [[first-isomorphism-theorem-for-modules|가군의 제1 동형 정리]]의 (4)의 (i)에 의해 $J^{L,K}_p$가 정확히 하나 있고 $R$-준동형이다. [[free-module-on-a-finite-set|유한집합 위의 자유 가군]]의 (7)의 (iii)에 의해 $j_{K^{(p)}, K^{(p)}}$는 항등함수이므로 $J^{K,K}_p$도 항등함수이다. $M$이 $L$의 부분 복합체이면 [[subcomplex-and-skeleton|부분 복합체와 뼈대]]의 (1)의 (iii)에 의해 $M$은 $K$의 부분 복합체이고, $z \in Z_p(M; R)$이면 같은 번호 (7)의 (iii)에 의해
$$
\begin{aligned}
&J^{L,K}_p\bigl(J^{M,L}_p(z + B_p(M; R))\bigr) \\
&\quad = j_{L^{(p)}, K^{(p)}}\bigl(j_{M^{(p)}, L^{(p)}}(z)\bigr) + B_p(K; R) \\
&\quad = j_{M^{(p)}, K^{(p)}}(z) + B_p(K; R)
\end{aligned}
$$
이다. 마지막으로 $L \ne \emptyset$이라 하자. $\varepsilon^K \circ j_0$과 $\varepsilon^L$은 $C_0(L; R)$에서 $R$로의 $R$-준동형이고(가군 준동형과 동형사상의 (3)), 사슬군의 (5)에 의해 $j_0$은 모든 $\sigma \in L^{(0)}$에서 $e_\sigma$를 $e_\sigma$로 보내므로 두 준동형은 모든 $e_\sigma$에서 값 $1$을 갖는다([[augmentation-and-reduced-homology|첨가 사상과 축약 호몰로지]]의 첨가 사상의 정의). 사슬군의 (4)에 의해 모든 $c \in C_0(L; R)$에서 $\varepsilon^K(j_0(c)) = \varepsilon^L(c)$이다. 첨가 사상과 축약 호몰로지의 (1)의 (ii)에 의해 $c + B_0(L; R) \in \tilde{H}_0(L; R)$이면 $\varepsilon^L(c) = 0$이고, 따라서 $\varepsilon^K(j_0(c)) = 0$이어서 $j_0(c) + B_0(K; R) \in \tilde{H}_0(K; R)$이다.

**(2)의 증명.** (i) $\tau \subseteq \sigma$이고 $\tau \ne \sigma$이므로 [[subset-of-finite-set|유한집합의 부분집합]]에 의해 $|\tau| < |\sigma|$이다. $|\sigma| \ge |\tau| + 2$라 하자. $\sigma - \tau$는 공집합이 아니므로 $y \in \sigma - \tau$를 하나 잡으면, $\rho = \sigma - \{y\}$는 $\tau$를 품고([[adding-or-removing-an-element|원소 하나를 더하거나 빼기]]에 의해) $|\rho| = |\sigma| - 1 \ge |\tau| + 1$이므로 $\rho \ne \tau$이며 $\rho \ne \sigma$이다. $\rho$는 $\sigma$의 공집합이 아닌 부분집합이므로 $\rho \in K$이고([[abstract-simplicial-complex|단체 복합체]]), 그러면 $\tau$를 진부분집합으로 품는 $K$의 단체가 $\sigma$와 $\rho$ 둘이 되어 $\tau$가 자유롭다는 것과 어긋난다. 따라서 $|\sigma| = |\tau| + 1$이고, $|\sigma - \tau| = |\sigma| - |\tau| = 1$이다. $\rho \in K$이고 $\sigma \subseteq \rho$이면, $\rho \ne \sigma$이면 $\rho$는 $\tau$를 진부분집합으로 품는 $\sigma$와 다른 단체가 되어 어긋나므로 $\rho = \sigma$이다. 곧 $\sigma$는 극대 단체이다.

(ii) $K' \subseteq K$이다. $\rho \in K'$이고 $\rho'$이 $\rho$의 공집합이 아닌 부분집합이라 하자. $\rho' \in K$이다. $\rho' = \sigma$이면 $\sigma \subseteq \rho$이고 $\sigma$가 극대이므로 $\rho = \sigma$가 되어 $\rho \in K'$과 어긋난다. $\rho' = \tau$이면 $\tau \subseteq \rho$이고 $\rho \ne \tau$이므로 $\rho$는 $\tau$를 진부분집합으로 품고, $\tau$가 자유로우므로 $\rho = \sigma$가 되어 역시 어긋난다. 따라서 $\rho' \in K'$이고, [[subcomplex-and-skeleton|부분 복합체와 뼈대]]의 (1)의 (i)에 의해 $K'$은 $K$의 부분 복합체이다. $\tau$는 공집합이 아니므로 $v \in \tau$를 하나 잡으면 $\sigma - \{v\}$는 $x$를 품으므로 $\tau$와 다르고, 원소가 $|\tau|$개이므로 $\sigma$와도 다르며 $K$의 단체이므로 $K'$의 단체이다. 곧 $K' \ne \emptyset$이다. 부분 복합체와 뼈대의 (1)의 (ii)에 의해 $K'^{(p)} = K' \cap K^{(p)}$이고, $\tau \in K^{(q)}$, $\sigma \in K^{(q+1)}$이므로 나머지 등식이 나온다.

(iii) $q + 1 \ge 1$이므로 [[boundary-map|경계 사상]]의 (2)의 (iii)을 $\tau \in K^{(q)}$에 쓰면, $A_\tau = \{v \in V(K) - \tau : \tau \cup \{v\} \in K\}$에 대하여
$$
\begin{aligned}
&\partial_{q+1}(c)(\tau) \\
&\quad = \sum_{v \in A_\tau} (-1)^{\operatorname{pos}_{\tau \cup \{v\}}(v)}\, c(\tau \cup \{v\})
\end{aligned}
$$
이다. $\tau \cup \{x\} = \sigma \in K$이므로 $x \in A_\tau$이다. $v \in A_\tau$이면 $\tau \cup \{v\}$는 $\tau$를 진부분집합으로 품는 $K$의 단체이므로 $\sigma$이고, $v \in \sigma - \tau = \{x\}$이다. 따라서 $A_\tau = \{x\}$이고 위 합은 $(-1)^{\operatorname{pos}_\sigma(x)} c(\sigma) = (-1)^m c(\sigma)$이다. $c = e_\sigma$로 두면 둘째 식이 나온다.

**(3)과 (4)의 증명.** $j_p = j_{K'^{(p)}, K^{(p)}}$로 쓴다. 사슬군의 (5)에 의해 $j_p$는 단사이고 그 상은 $K^{(p)} - K'^{(p)}$의 단체에서 값이 $0$인 사슬 전체이다. 따라서 (2)의 (ii)에 의해 $p \notin \{q, q+1\}$이면 $j_p$는 전사이고, $j_q$의 상은 $\tau$에서 값이 $0$인 사슬, $j_{q+1}$의 상은 $\sigma$에서 값이 $0$인 사슬 전체이다. 또 순환과 경계의 (5)에 의해 $y \in C_p(K'; R)$가 $K'$의 순환인 것은 정확히 $j_p(y)$가 $K$의 순환일 때이다.

전사. $z \in Z_p(K; R)$라 하자. $p \notin \{q, q+1\}$이면 $z = j_p(y)$인 $y$가 있다. $p = q + 1$이면 (2)의 (iii)에 의해 $0 = \partial_{q+1}(z)(\tau) = (-1)^m z(\sigma)$이고, 양쪽에 $(-1)^m$을 곱하면 $z(\sigma) = 0$이므로 역시 $z = j_{q+1}(y)$인 $y$가 있다. 두 경우 모두 위에서 본 것에 의해 $y \in Z_p(K'; R)$이고 $J^{K',K}_p(y + B_p(K'; R)) = z + B_p(K; R)$이다. $j_p$가 단사이므로 $y$는 하나뿐이다. $p = q$이면 $z'$을 (4)의 (ii)의 식으로 두자. [[boundary-of-boundary-is-zero|경계의 경계는 0]]에 의해 $\partial_{q+1}(e_\sigma)$는 $q$-순환이므로 $z'$은 $q$-순환이고, $z - z' = \partial_{q+1}((-1)^m z(\tau) e_\sigma)$이므로 [[simplicial-homology|단체 호몰로지]]의 (2)에 의해 $z$와 $z'$은 호몰로그하다. (2)의 (iii)에 의해
$$
\begin{aligned}
z'(\tau) &= z(\tau) - (-1)^m z(\tau) (-1)^m \\
&= 0
\end{aligned}
$$
이므로 $z' = j_q(y)$인 $y \in Z_q(K'; R)$가 정확히 하나 있고, $J^{K',K}_q(y + B_q(K'; R)) = z' + B_q(K; R) = z + B_q(K; R)$이다. 이렇게 모든 $p$에서 $J^{K',K}_p$는 전사이다.

단사. $y \in Z_p(K'; R)$이고 $J^{K',K}_p(y + B_p(K'; R)) = 0$, 곧 $j_p(y) = \partial_{p+1}(c)$인 $c \in C_{p+1}(K; R)$가 있다고 하자([[quotient-module|몫가군]]의 (2)). $\partial^{K'}_{p+1}(c') = y$인 $c' \in C_{p+1}(K'; R)$가 있음을 보이면 된다. 경계 사상의 (6)에 의해 $\partial^K_{p+1} \circ j_{p+1} = j_p \circ \partial^{K'}_{p+1}$이므로, $c'' \in C_{p+1}(K; R)$가 $\partial_{p+1}(c'') = j_p(y)$이고 $c'' = j_{p+1}(c')$이면 $j_p(\partial^{K'}_{p+1}(c')) = j_p(y)$이고, $j_p$가 단사이므로 $\partial^{K'}_{p+1}(c') = y$이다. 그런 $c''$을 찾자.
- $p + 1 \notin \{q, q+1\}$이면 $c'' = c$로 두면 된다($j_{p+1}$이 전사이다).
- $p + 1 = q + 1$이면 $j_q(y)$는 $\tau$에서 값이 $0$이므로 (2)의 (iii)에 의해 $(-1)^m c(\sigma) = \partial_{q+1}(c)(\tau) = 0$이고 $c(\sigma) = 0$이다. 따라서 $c'' = c$로 두면 $c''$은 $j_{q+1}$의 상에 있다.
- $p + 1 = q$이면 $c'' = c - (-1)^m c(\tau)\, \partial_{q+1}(e_\sigma)$로 둔다. 경계의 경계는 $0$이므로 $\partial_q(c'') = \partial_q(c) = j_{q-1}(y)$이고, (2)의 (iii)에 의해 $c''(\tau) = c(\tau) - c(\tau) = 0$이므로 $c''$은 $j_q$의 상에 있다.

따라서 $y \in B_p(K'; R)$이고 $y + B_p(K'; R) = 0$이다. [[kernel-and-image-of-module-homomorphism|가군 준동형의 핵과 상]]의 (3)에 의해 $J^{K',K}_p$는 단사이고, 전사이므로 동형사상이다. (4)의 역사상의 식은 전사의 증명에서 얻은 등식이다.

**(5)의 증명.** $k$에 대한 [[mathematical-induction|수학적 귀납법]]으로 "$K_k$는 $K$의 부분 복합체이고 모든 $p$에서 $J^{K_k,K}_p$는 동형사상이다"를 보인다. $k = 0$이면 $K_0 = K$이고 (1)에 의해 $J^{K,K}_p$는 항등함수이다. $k - 1$에서 성립한다고 하자. (2)의 (ii)에 의해 $K_k$는 $K_{k-1}$의 부분 복합체이고, 부분 복합체와 뼈대의 (1)의 (iii)에 의해 $K$의 부분 복합체이다. (1)에 의해 $J^{K_k,K}_p = J^{K_{k-1},K}_p \circ J^{K_k,K_{k-1}}_p$이고, 귀납 가정과 (3)에 의해 두 준동형이 동형사상이므로 가군 준동형과 동형사상의 (3)에 의해 합성도 동형사상이다.

$K_k$가 $R$ 계수로 비순환이라 하자. $K_k \ne \emptyset$이고 $K_k \subseteq K$이므로 $K \ne \emptyset$이다. $p \ne 0$이면 $H_p(K; R) \cong H_p(K_k; R)$는 영가군이다. $\tilde{H}_0(K; R)$의 원소 $c + B_0(K; R)$를 보자. $J = J^{K_k,K}_0$이 전사이므로 $c + B_0(K; R) = J(y + B_0(K_k; R))$인 $y \in C_0(K_k; R)$가 있다. 그러면 $j_0(y) - c \in B_0(K; R)$이므로 첨가 사상과 축약 호몰로지의 (1)에 의해 $\varepsilon^K(j_0(y)) = \varepsilon^K(c) = 0$이고, (1)의 증명에서 본 것처럼 $\varepsilon^{K_k}(y) = \varepsilon^K(j_0(y)) = 0$이다. 따라서 $y + B_0(K_k; R) \in \tilde{H}_0(K_k; R)$이고 이것은 영가군이므로 $y + B_0(K_k; R) = 0$, 따라서 $c + B_0(K; R) = J(0) = 0$이다. 곧 $\tilde{H}_0(K; R)$는 영가군이고 $K$는 $R$ 계수로 비순환이다. 점 복합체는 [[augmentation-and-reduced-homology|첨가 사상과 축약 호몰로지]]의 (5)에 의해 모든 $R$에서 비순환이다.
:::

## 예시와 반례

:::example[꽉 찬 삼각형을 점으로 붕괴하기]
$\{0, 1, 2\}$ 위의 꽉 찬 단체 $T$에서 변 $\{0, 1\}$을 진부분집합으로 품는 단체는 $\{0, 1, 2\}$뿐이므로 $\{0, 1\}$은 자유롭고, $(\{0,1\}, \{0,1,2\})$의 기본 붕괴로 $K_1 = \{\{0\}, \{1\}, \{2\}, \{0,2\}, \{1,2\}\}$를 얻습니다. $K_1$에서 $\{0\}$을 품는 단체는 $\{0, 2\}$뿐이므로 $(\{0\}, \{0,2\})$를 붕괴해 $K_2 = \{\{1\}, \{2\}, \{1,2\}\}$, 다시 $(\{1\}, \{1,2\})$를 붕괴해 $K_3 = \{\{2\}\}$를 얻습니다. $K_3$은 점 복합체이므로 (5)에 의해 $T$는 비순환입니다. [[cone-is-acyclic|뿔 연산자와 뿔의 비순환성]]의 (5)와 같은 결론을 다른 길로 얻은 것입니다.

(4)의 (ii)도 따라가 봅시다. 첫 붕괴에서 $\tau = \{0, 1\}$, $\sigma = \{0, 1, 2\}$, $x = 2$, $m = \operatorname{pos}_\sigma(2) = 2$입니다. $T$의 $1$-순환 $z = [0, 1] + [1, 2] + [2, 0]$은 $z(\tau) = 1$이므로
$$
\begin{aligned}
z' &= z - \partial_2(e_{\{0,1,2\}}) \\
&= z - ([1, 2] - [0, 2] + [0, 1]) = 0
\end{aligned}
$$
이고, $z$의 류는 $K_1$의 $0$의 류로 갑니다. 실제로 $z$는 $T$에서 경계입니다.
:::

:::counterexample[삼각형의 둘레의 꼭짓점은 자유롭지 않다]
$\{0, 1, 2\}$ 위의 단체의 둘레 $P$에서 $\{0\}$을 진부분집합으로 품는 단체는 $\{0, 1\}$과 $\{0, 2\}$ 둘입니다. 그래서 $\{0\}$은 자유롭지 않고, 억지로 $\{0\}$과 $\{0, 1\}$을 빼면 남은 $\{\{1\}, \{2\}, \{0,2\}, \{1,2\}\}$는 $\{0, 2\}$의 부분집합 $\{0\}$을 품지 않아 단체 복합체가 아닙니다. $P$의 어느 단체도 자유롭지 않으므로 $P$에는 기본 붕괴가 없고, 실제로 $H_1(P; R) \cong R$은 점 복합체의 것과 다릅니다.
:::

## 확인 질문

:::check[기본 붕괴로 빈 복합체를 얻을 수 있는가?]
없습니다. (2)의 (ii)에 의해 $K - \{\sigma, \tau\}$는 늘 빈 복합체가 아닙니다. $\tau$의 꼭짓점 $v$ 하나를 $\sigma$에서 뺀 단체가 남기 때문입니다. 예컨대 변 하나 $\{\{a\}, \{b\}, \{a, b\}\}$에서 $(\{a\}, \{a,b\})$를 붕괴하면 점 $\{\{b\}\}$가 남습니다.
:::

:::check[$\tau$가 꼭짓점 $\{v\}$이면 기본 붕괴는 무엇인가?]
$q = 0$이고 $\sigma$는 $v$를 품는 유일한 단체이므로 변 $\{v, x\}$입니다. 곧 $v$가 변 하나에만 들고 다른 어떤 단체에도 들지 않을 때 $v$와 그 변을 함께 빼는 것입니다. 그래프의 복합체에서는 잎과 그 변을 떼는 것이고, (3)에 의해 호몰로지가 바뀌지 않습니다.
:::
