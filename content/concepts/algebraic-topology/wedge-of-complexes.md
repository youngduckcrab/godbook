---
title: 쐐기
title_en: Wedge of Simplicial Complexes
aliases: [쐐기합, 한 점 합, 복합체의 쐐기, wedge, wedge sum, one point union]
kind: theorem
field: algebraic-topology
msc: ["55U10", "55N10"]
level: undergrad
summary: "두 단체 복합체 K₁, K₂ 의 공통인 단체가 꼭짓점 하나 {v} 뿐이면 그 합집합 K 를 꼭짓점 v 에서의 쐐기라 한다. 마이어–비토리스 완전열로, 차원 1 이상에서 H_p(K) 는 H_p(K₁) ⊕ H_p(K₂) 와 동형이고 축약 호몰로지 H̃₀ 도 그렇다. 차원 0 의 보통 호몰로지에서는 직합에서 오는 사상이 단사가 아니다. 두 복합체에서 쐐기를 만들 때는 한쪽의 꼭짓점을 정수 더하기로 옮겨 꼭짓점 하나만 겹치게 하고, 이것을 유한 번 되풀이할 수 있다."
requires: [abstract-simplicial-complex, subcomplex-and-skeleton, graph-of-a-simplicial-complex, simplicial-complex-examples, simplicial-map, chain-map-of-a-simplicial-map, functoriality-of-simplicial-homology, module, module-homomorphism, kernel-and-image-of-module-homomorphism, direct-sum-of-modules, free-module-on-a-finite-set, chain-group, cycles-and-boundaries, simplicial-homology, augmentation-and-reduced-homology, homology-of-small-complexes, homology-of-simplex-and-its-boundary, homology-of-a-graph, mayer-vietoris-sequence, maximum-of-finite-set, well-ordering-principle, even-and-odd]
sources:
  - ref: joswig-computing-invariants
    loc: "Homology 절, Examples 소절, invariants-body.tex:145–150"
    checked: original
    note: "출처는 두 단체 복합체 Δ, Δ′ 의 쐐기 Δ ∨ Δ′ 를, 서로소인 합 Δ ⊔ Δ′ 에서 Δ 의 꼭짓점 하나와 Δ′ 의 꼭짓점 하나를 같게 놓아 생기는 복합체로 정의한다(145–147). 그리고 k ≥ 1 에서 H_k(Δ ∨ Δ′; R) ≅ H_k(Δ; R) ⊕ H_k(Δ′; R) 인 것이 'immediate' 라고 적고 증명은 하지 않는다(147–148). 이어서 복합체 C(k) 와 삼각분할한 원기둥 S¹ × [0,1] 을 거듭 쐐기로 이으면 모든 유한생성 아벨군이 순수 2차원 단체 복합체의 첫째 정수 호몰로지군으로 나타난다고 적는다(148–150). 이 항목은 꼭짓점을 같게 놓는 대신, 공통인 단체가 꼭짓점 하나뿐인 두 복합체의 합집합을 쐐기라 부른다. 두 복합체에서 쐐기를 만들 때는 (5)의 단사 h 로 한쪽의 꼭짓점을 옮긴다. (2)가 출처의 동형이고, (6)은 출처의 '거듭 쐐기로 잇는다'를 진술로 적은 것이다."
  - ref: postol-algebraic-topology-for-data-scientists
    loc: "8.3 Cup Products 절, Definition 8.3.3, Example 8.3.1, Example 8.3.2, p. 175 (postol.txt:8722–8738); 9.7.1 Products and One Point Union of Spaces 소절, p. 209 (postol.txt:10460–10463)"
    checked: original
    note: "출처 Definition 8.3.3 은 두 위상공간 X, Y 의 쐐기곱(wedge product) X ∨ Y 를 'the union of X and Y with one point in common' 으로 정의하고(8722–8723), Example 8.3.1 은 S¹ ∨ S¹ 이 8자 모양이라 한다(8724). Example 8.3.2 는 속이 빈 사면체에 삼각형 둘을 붙인 것(S¹ ∨ S¹ ∨ S²)의 호몰로지군과 코호몰로지군이 원환면의 것과 같다고 적는다(8725–8738). 9.7.1 소절은 x₀ ∈ X 와 y₀ ∈ Y 를 같게 놓은 한 점 합 X ∨ Y 에 대하여 n > 0 이면 H_n(X ∨ Y) ≅ H_n(X) ⊕ H_n(Y) 이고, 마이어–비토리스 완전열을 쓸 수 있다고 적는다(10460–10463). 예시 '8자 모양 복합체: 삼각형의 둘레 둘을 꼭짓점 하나에서 붙이기' 의 복합체가 Example 8.3.1 과, 확인 질문 '속이 빈 사면체 모양에 삼각형의 둘레 둘을 한 꼭짓점에서 붙이면 호몰로지는 무엇인가?' 의 복합체가 Example 8.3.2 의 그림과 같은 모양이다. 출처는 공간을 다루고, 이 항목은 단체 복합체를 다룬다."
proof: full
status: reviewed
added: 2026-12-17
updated: 2026-12-17
review_note: "2026-12-17 자기 검토와 지휘자 확인. 출처 Thm 4.2.4 에 K 가 비지 않는다는 가정이 없다는 것을 원문으로 확인하고 마이어–비토리스 번호의 쓰임을 대조"
---

:::statement
단체 복합체, $V(K)$, $K^{(p)}$는 [[abstract-simplicial-complex|단체 복합체]]의 것이고, 부분 복합체와 두 복합체의 합집합·교집합은 [[subcomplex-and-skeleton|부분 복합체와 뼈대]]의 것이며, 연결된 복합체는 [[graph-of-a-simplicial-complex|단체 복합체의 그래프와 연결]]의 것이다. 점 복합체는 [[simplicial-complex-examples|단체 복합체의 예]]의 것이다. 단사 $h : V(K) \to \mathbb{Z}$로 만든 $h(K)$와 단체 동형사상 $h : K \to h(K)$는 [[simplicial-map|단체 사상]]의 (8)의 것이고, $h_\#$는 [[chain-map-of-a-simplicial-map|단체 사상이 유도하는 사슬 사상]]의 것이다. $R$는 [[module|가군]]의 뜻에서 단위원을 갖는 가환환이고, 영가군은 그 항목의 것, 동형사상과 $\cong$은 [[module-homomorphism|가군 준동형과 동형사상]]의 것, $\operatorname{Ker}$, $\operatorname{Ran}$은 [[kernel-and-image-of-module-homomorphism|가군 준동형의 핵과 상]]의 것, 직합 $\bigoplus$와 두 가군의 직합의 원소 $(x, y)$는 [[direct-sum-of-modules|가군의 유한 직합]]의 것이다. $e_\sigma$는 [[chain-group|사슬군]]의 것, $B_p(K; R)$는 [[cycles-and-boundaries|순환과 경계]]의 것, $H_p(K; R)$는 [[simplicial-homology|단체 호몰로지]]의 것, $\tilde{H}_p(K; R)$는 [[augmentation-and-reduced-homology|첨가 사상과 축약 호몰로지]]의 것이다. $\mu_p$, $\nu_p$, $\tilde{\nu}_0$은 [[mayer-vietoris-sequence|마이어–비토리스 완전열]]의 것이다. 정수의 유한집합의 $\max$, $\min$은 [[maximum-of-finite-set|유한집합의 최댓값과 최솟값]]의 것이다.

**쐐기.** $K_1$, $K_2$가 단체 복합체이고 $v$가 정수이며
$$
K_1 \cap K_2 = \{\{v\}\}
$$
일 때, 합집합 $K = K_1 \cup K_2$를 꼭짓점 $v$에서 $K_1$과 $K_2$의 **쐐기**(wedge)라 한다. 쐐기에는 새 기호를 두지 않는다.

다음이 성립한다. (1)–(4)에서 $K$는 꼭짓점 $v$에서 $K_1$과 $K_2$의 쐐기이고, $\mu_p$, $\nu_p$, $\tilde{\nu}_0$은 $K_1$, $K_2$에 대한 마이어–비토리스 완전열의 것이다. 이때 그 항목의 $A$는 $K_1 \cap K_2 = \{\{v\}\}$이다.

1. (꼭짓점) $K_1$, $K_2$, $K$는 빈 복합체가 아니고, $V(K_1) \cap V(K_2) = \{v\}$이다.
2. (차원 $1$ 이상) $p \ge 1$인 모든 정수 $p$에서
   $$
   \begin{aligned}
   \nu_p : {}& H_p(K_1; R) \oplus H_p(K_2; R) \\
   &\to H_p(K; R)
   \end{aligned}
   $$
   는 동형사상이다. 또
   $$
   \begin{aligned}
   \tilde{\nu}_0 : {}& \tilde{H}_0(K_1; R) \oplus \tilde{H}_0(K_2; R) \\
   &\to \tilde{H}_0(K; R)
   \end{aligned}
   $$
   도 동형사상이다.
3. (연결) $K$가 연결된 복합체인 것은 정확히 $K_1$과 $K_2$가 모두 연결된 복합체일 때이다.
4. (차원 $0$) $\nu_0$은 전사이고
   $$
   \begin{aligned}
   &\operatorname{Ker} \nu_0 \\
   &= \bigl\{\bigl(r e_{\{v\}} + B_0(K_1; R), \\
   &\qquad -r e_{\{v\}} + B_0(K_2; R)\bigr) \\
   &\qquad : r \in R\bigr\}
   \end{aligned}
   $$
   이다. 여기서 첫 성분의 $e_{\{v\}}$는 $C_0(K_1; R)$의 원소, 둘째 성분의 $e_{\{v\}}$는 $C_0(K_2; R)$의 원소이다. $\operatorname{Ker} \nu_0$은 영가군이 아니므로 $\nu_0$은 단사가 아니다.
5. (두 복합체로 쐐기 만들기) $L_1$, $L_2$가 빈 복합체가 아닌 단체 복합체이고 $a \in V(L_1)$, $b \in V(L_2)$라 하자. 정수
   $$
   c = \max V(L_1) - \min V(L_2) + 1
   $$
   을 두고, 함수 $h : V(L_2) \to \mathbb{Z}$를 $h(b) = a$, $x \ne b$이면 $h(x) = x + c$로 정한다. 그러면 다음이 성립한다.
   - (i) $h$는 단사이고, $L_2' = h(L_2)$는 단체 복합체이며 $V(L_1) \cap V(L_2') = \{a\}$, $L_1 \cap L_2' = \{\{a\}\}$이다. 따라서 $L_1 \cup L_2'$은 꼭짓점 $a$에서 $L_1$과 $L_2'$의 쐐기이다.
   - (ii) $p \ge 1$인 모든 정수 $p$에서, 각 $(\xi_1, \xi_2)$를 $\nu_p\bigl(\xi_1, H_p(h_\#)(\xi_2)\bigr)$로 보내는 함수
     $$
     \begin{aligned}
     &H_p(L_1; R) \oplus H_p(L_2; R) \\
     &\quad \to H_p(L_1 \cup L_2'; R)
     \end{aligned}
     $$
     는 동형사상이다. 여기서 $\nu_p$는 $L_1$, $L_2'$에 대한 마이어–비토리스 완전열의 것이다.
   - (iii) $L_1 \cup L_2'$이 연결된 복합체인 것은 정확히 $L_1$과 $L_2$가 모두 연결된 복합체일 때이다.
6. (여러 복합체) $m \ge 1$인 정수 $m$과 빈 복합체가 아닌 단체 복합체의 열 $L_1, \dots, L_m$이 주어지면, 빈 복합체가 아닌 단체 복합체 $W$로서 다음을 만족하는 것이 있다. $p \ge 1$인 모든 정수 $p$에서
   $$
   H_p(W; R) \cong \bigoplus_{i=1}^{m} H_p(L_i; R)
   $$
   이고, $W$가 연결된 복합체인 것은 정확히 모든 $L_i$가 연결된 복합체일 때이다.
:::

:::english
Let $R$ be a commutative ring with unity in the sense of the entry on modules. Simplicial complexes, $V(K)$, $K^{(p)}$, subcomplexes, unions and intersections of complexes, connected complexes and the point complex are those of the corresponding entries. For an injective $h : V(K) \to \mathbb{Z}$, the complex $h(K)$ and the simplicial isomorphism $h : K \to h(K)$ are those of (8) of the entry on simplicial maps, and $h_\#$ is the induced chain map. Zero modules, isomorphisms, $\cong$, $\operatorname{Ker}$, $\operatorname{Ran}$, direct sums $\bigoplus$ and elements $(x, y)$ of a direct sum of two modules, $e_\sigma$, $B_p(K; R)$, $H_p(K; R)$ and $\tilde{H}_p(K; R)$ are those of the corresponding entries. $\mu_p$, $\nu_p$, $\tilde{\nu}_0$ are those of the entry on the Mayer–Vietoris sequence, and $\max$, $\min$ of a finite set of integers are those of the entry on maxima of finite sets.

**Wedge.** If $K_1$, $K_2$ are simplicial complexes, $v$ is an integer and
$$
K_1 \cap K_2 = \{\{v\}\},
$$
the union $K = K_1 \cup K_2$ is called the **wedge** of $K_1$ and $K_2$ at the vertex $v$. No new symbol is introduced for wedges.

Then the following hold. In (1)–(4), $K$ is the wedge of $K_1$ and $K_2$ at the vertex $v$, and $\mu_p$, $\nu_p$, $\tilde{\nu}_0$ are those of the Mayer–Vietoris sequence of $K_1$, $K_2$; the $A$ of that entry is $K_1 \cap K_2 = \{\{v\}\}$.

1. (Vertices) $K_1$, $K_2$, $K$ are nonempty and $V(K_1) \cap V(K_2) = \{v\}$.
2. (Dimension $1$ and above) For every integer $p \ge 1$,
   $$
   \begin{aligned}
   \nu_p : {}& H_p(K_1; R) \oplus H_p(K_2; R) \\
   &\to H_p(K; R)
   \end{aligned}
   $$
   is an isomorphism. Also
   $$
   \begin{aligned}
   \tilde{\nu}_0 : {}& \tilde{H}_0(K_1; R) \oplus \tilde{H}_0(K_2; R) \\
   &\to \tilde{H}_0(K; R)
   \end{aligned}
   $$
   is an isomorphism.
3. (Connectedness) $K$ is a connected complex if and only if both $K_1$ and $K_2$ are connected complexes.
4. (Dimension $0$) $\nu_0$ is surjective and
   $$
   \begin{aligned}
   &\operatorname{Ker} \nu_0 \\
   &= \bigl\{\bigl(r e_{\{v\}} + B_0(K_1; R), \\
   &\qquad -r e_{\{v\}} + B_0(K_2; R)\bigr) \\
   &\qquad : r \in R\bigr\},
   \end{aligned}
   $$
   where $e_{\{v\}}$ in the first component lies in $C_0(K_1; R)$ and in the second in $C_0(K_2; R)$. $\operatorname{Ker} \nu_0$ is not the zero module, so $\nu_0$ is not injective.
5. (Making a wedge of two complexes) Let $L_1$, $L_2$ be nonempty simplicial complexes, $a \in V(L_1)$ and $b \in V(L_2)$. Put
   $$
   c = \max V(L_1) - \min V(L_2) + 1
   $$
   and define $h : V(L_2) \to \mathbb{Z}$ by $h(b) = a$ and $h(x) = x + c$ for $x \ne b$. Then:
   - (i) $h$ is injective, $L_2' = h(L_2)$ is a simplicial complex, $V(L_1) \cap V(L_2') = \{a\}$ and $L_1 \cap L_2' = \{\{a\}\}$. Hence $L_1 \cup L_2'$ is the wedge of $L_1$ and $L_2'$ at the vertex $a$.
   - (ii) For every integer $p \ge 1$, the function
     $$
     \begin{aligned}
     &H_p(L_1; R) \oplus H_p(L_2; R) \\
     &\quad \to H_p(L_1 \cup L_2'; R)
     \end{aligned}
     $$
     sending $(\xi_1, \xi_2)$ to $\nu_p\bigl(\xi_1, H_p(h_\#)(\xi_2)\bigr)$ is an isomorphism, where $\nu_p$ is that of the Mayer–Vietoris sequence of $L_1$, $L_2'$.
   - (iii) $L_1 \cup L_2'$ is a connected complex if and only if both $L_1$ and $L_2$ are connected complexes.
6. (Several complexes) Given an integer $m \ge 1$ and a sequence $L_1, \dots, L_m$ of nonempty simplicial complexes, there is a nonempty simplicial complex $W$ such that
   $$
   H_p(W; R) \cong \bigoplus_{i=1}^{m} H_p(L_i; R)
   $$
   for every integer $p \ge 1$, and $W$ is a connected complex if and only if every $L_i$ is a connected complex.
:::

## 직관

공통인 단체가 꼭짓점 하나뿐이면 마이어–비토리스 완전열의 겹치는 부분 $A$는 점 복합체이고, 점 복합체는 차원 $0$ 말고는 호몰로지가 없습니다. 그래서 차원 $1$ 이상에서는 완전열의 $H_p(A)$ 자리가 모두 영가군이고, $H_0(A) \cong R$는 두 조각의 $H_0$에 단사로 들어갑니다(점의 류는 어느 쪽에서도 $0$이 아닙니다). 그 결과 두 조각의 호몰로지를 나란히 놓은 것이 그대로 $K$의 호몰로지가 됩니다((2)). 예컨대 삼각형의 둘레 둘을 꼭짓점 하나에서 붙인 8자 모양은 "구멍"이 둘이고, $H_1$은 $R^2$입니다(아래 예시).

차원 $0$에서는 사정이 다릅니다. 보통 호몰로지 $H_0$은 연결 성분마다 $R$를 하나씩 세는데, 두 조각을 붙이면 겹치는 점이 든 두 성분이 하나로 합쳐집니다. 그래서 겹치는 점의 류를 한쪽에는 $+$, 다른 쪽에는 $-$로 넣은 것이 $0$으로 가고, 직합에서 오는 사상은 단사가 아닙니다((4)). 축약 호몰로지 $\tilde{H}_0$은 성분의 개수보다 하나 적게 세므로 이 어긋남이 없어지고, 쐐기에서도 직합과 같아집니다((2)).

두 복합체가 처음부터 꼭짓점 하나만 겹쳐 있지는 않으므로, 한쪽의 꼭짓점 이름을 바꿔 겹치게 만듭니다((5)). 꼭짓점의 이름을 바꿔도 호몰로지는 변하지 않으므로([[functoriality-of-simplicial-homology|함자성과 동형 불변성]]), 이렇게 만든 쐐기의 호몰로지도 원래 두 복합체의 호몰로지의 직합입니다. 이것을 되풀이하면 여러 복합체를 차례로 이을 수 있습니다((6)).

## 증명

:::idea
마이어–비토리스 완전열의 $A$가 점 복합체 $\{\{v\}\}$이고, 점 복합체는 연결되어 있으며 차원 $0$이 아닌 호몰로지와 $\tilde{H}_0$이 모두 영가군이다. 이것을 완전열의 (4), (5)에 넣으면 (2)가 나온다. (5)는 정수 $c$를 충분히 크게 잡아 옮긴 꼭짓점이 $V(L_1)$의 어느 것과도 겹치지 않게 하는 것이고, (6)은 $m$에 대한 귀납이다.
:::

:::hint
$p = 1$에서 $\nu_1$이 단사인 것은 완전열의 $\operatorname{Ker} \nu_1 = \operatorname{Ran} \mu_1$과 $H_1(\{\{v\}\}; R) = 0$으로 본다. (5)에서 $x \ne b$이면 $h(x) = x + c \ge \min V(L_2) + c = \max V(L_1) + 1$이다.
:::

:::proof
아래에서 $A = \{\{v\}\}$이다. 이것은 점 복합체이고, [[graph-of-a-simplicial-complex|단체 복합체의 그래프와 연결]]의 (4)의 (ii)에 의해 연결된 복합체이며, [[homology-of-small-complexes|작은 복합체의 호몰로지]]의 (2)에 의해 $p \ne 0$인 모든 정수 $p$에서 $H_p(A; R)$는 영가군이다.

**1의 증명.** $\{v\} \in K_1 \cap K_2$이므로 $\{v\} \in K_1$이고 $\{v\} \in K_2$이다. 따라서 $K_1$, $K_2$는 빈 복합체가 아니고 $v \in V(K_1) \cap V(K_2)$이며, $K_1 \subseteq K$이므로 $K$도 빈 복합체가 아니다. 거꾸로 $u \in V(K_1) \cap V(K_2)$이면 [[abstract-simplicial-complex|단체 복합체]]의 정의에 의해 $\{u\} \in K_1$이고 $\{u\} \in K_2$이므로 $\{u\} \in K_1 \cap K_2 = \{\{v\}\}$이고 $u = v$이다.

**2의 증명.** $p \ge 2$이면 $H_p(A; R)$와 $H_{p-1}(A; R)$가 영가군이므로 마이어–비토리스 완전열의 (5)의 (iii)에 의해 $\nu_p$는 동형사상이다. $p = 1$이라 하자. $A$는 빈 복합체가 아니고 연결된 복합체이므로 같은 항목의 (4)의 (iii)에 의해 $\nu_1$은 전사이고 $\tilde{\nu}_0$은 동형사상이다. 또 같은 항목의 (2)에 의해 $\operatorname{Ker} \nu_1 = \operatorname{Ran} \mu_1$인데, $H_1(A; R)$가 영가군이므로 그 원소는 영원뿐이고 $R$-준동형 $\mu_1$은 영원을 영원으로 보내므로 $\operatorname{Ran} \mu_1$은 영원 하나로 이루어진다. 따라서 $\operatorname{Ker} \nu_1$은 영원 하나로 이루어지고 [[kernel-and-image-of-module-homomorphism|가군 준동형의 핵과 상]]에 의해 $\nu_1$은 단사이다. 전사이고 단사인 $R$-준동형이므로 $\nu_1$은 동형사상이다.

**3의 증명.** (1)에 의해 $K_1$, $K_2$, $K$는 빈 복합체가 아니므로 [[augmentation-and-reduced-homology|첨가 사상과 축약 호몰로지]]의 (3)에 의해, 이 셋 각각이 연결된 복합체인 것은 정확히 그 $\tilde{H}_0$이 영가군일 때이다. (2)에 의해 $\tilde{H}_0(K; R)$는 $D = \tilde{H}_0(K_1; R) \oplus \tilde{H}_0(K_2; R)$와 동형이므로, $\tilde{H}_0(K; R)$가 영가군인 것은 정확히 $D$가 영가군일 때이다. [[direct-sum-of-modules|가군의 유한 직합]]의 (1)에 의해 $D$의 원소가 영원인 것은 정확히 두 성분이 모두 영원일 때이므로, $D$가 영가군인 것은 정확히 $\tilde{H}_0(K_1; R)$와 $\tilde{H}_0(K_2; R)$가 모두 영가군일 때이다. 실제로 $\tilde{H}_0(K_1; R)$에 영원이 아닌 $x$가 있으면 $(x, 0)$은 $D$의 영원이 아닌 원소이고, 둘째 성분도 마찬가지이다. 세 문장을 이으면 (3)이 나온다.

**4의 증명.** $H_{-1}(A; R)$는 영가군이므로([[simplicial-homology|단체 호몰로지]]의 (3)) 그 위의 $\mu_{-1}$은 단사이고, 마이어–비토리스 완전열의 (5)의 (ii)를 $p = 0$에 쓰면 $\nu_0$은 전사이다. 같은 항목의 (2)에 의해 $\operatorname{Ker} \nu_0 = \operatorname{Ran} \mu_0$이다. $\operatorname{Ran} \mu_0$을 계산하자. $A^{(0)} = \{\{v\}\}$이므로 [[chain-group|사슬군]]의 (2)에 의해 $C_0(A; R)$의 모든 원소는 어떤 $r \in R$에 대하여 $r e_{\{v\}}$이고, 단체 호몰로지의 (5)에 의해 $H_0(A; R)$의 모든 원소는 어떤 $r$에 대하여 $r e_{\{v\}} + B_0(A; R)$이며 $r e_{\{v\}}$는 $0$-순환이다. 마이어–비토리스 완전열의 포함의 사슬 사상의 식과 사슬군의 (5)(영으로 넓히기는 $e_{\{v\}}$를 $e_{\{v\}}$로 보내는 $R$-준동형)에 의해
$$
\begin{aligned}
&\mu_0\bigl(r e_{\{v\}} + B_0(A; R)\bigr) \\
&= \bigl(r e_{\{v\}} + B_0(K_1; R), \\
&\qquad -r e_{\{v\}} + B_0(K_2; R)\bigr)
\end{aligned}
$$
이다. 따라서 $\operatorname{Ran} \mu_0$, 곧 $\operatorname{Ker} \nu_0$은 진술의 집합이다.

이 집합에서 $r = 1$인 원소 $x$를 보자. 첨가 사상과 축약 호몰로지의 (1)에 의해 $B_0(K_1; R) \subseteq \operatorname{Ker} \varepsilon^{K_1}$이고, 같은 번호의 (i)에 의해 $\varepsilon^{K_1}(e_{\{v\}}) = 1$이다. $R$는 영환이 아니므로 $1 \ne 0$이고([[module|가군]]의 환의 뜻), 따라서 $e_{\{v\}} \notin B_0(K_1; R)$이다. 그러므로 $x$의 첫 성분 $e_{\{v\}} + B_0(K_1; R)$는 $H_0(K_1; R)$의 영원 $B_0(K_1; R)$가 아니고, 가군의 유한 직합의 (1)에 의해 $x$는 영원이 아니다. $\operatorname{Ker} \nu_0$에 영원이 아닌 원소 $x$가 있으므로 $\nu_0(x) = 0 = \nu_0(0)$이고 $\nu_0$은 단사가 아니다.

**5의 증명.** 증명에서 정수의 계산에 관하여 [[well-ordering-principle|정렬 원리]]의 진술에서 받아들인 계산 법칙을, 정수끼리의 합과 차가 정수라는 것은 [[even-and-odd|짝수와 홀수]]에서 받아들인 사실을 쓴다. [[abstract-simplicial-complex|단체 복합체]]의 (1)에 의해 $V(L_1)$과 $V(L_2)$는 정수의 공집합이 아닌 유한집합이므로 [[maximum-of-finite-set|유한집합의 최댓값과 최솟값]]에 의해 $\max V(L_1)$과 $\min V(L_2)$가 있고 $c$는 정수이다.

(i) $x \in V(L_2)$이고 $x \ne b$이면 $x \ge \min V(L_2)$이므로
$$
h(x) = x + c \ge \max V(L_1) + 1
$$
이고, 따라서 $h(x)$는 $V(L_1)$의 어느 원소보다 크다. 특히 $h(x) \notin V(L_1)$이다. $h$가 단사임을 보이자. $h(x) = h(y)$라 하자. $x$, $y$가 모두 $b$와 다르면 $x + c = y + c$이므로 $x = y$이다. 하나만 $b$이면, 예컨대 $x = b \ne y$이면, $h(x) = a \in V(L_1)$이고 $h(y) \notin V(L_1)$이므로 $h(x) \ne h(y)$가 되어 가정과 어긋난다. 둘 다 $b$이면 $x = y$이다. [[simplicial-map|단체 사상]]의 (8)에 의해 $L_2' = h(L_2)$는 단체 복합체이고
$$
\begin{aligned}
V(L_2') &= h(V(L_2)) \\
&= \{a\} \cup \{x + c : {} \\
&\qquad x \in V(L_2),\ x \ne b\}
\end{aligned}
$$
이다. 오른쪽의 둘째 집합은 $V(L_1)$과 만나지 않고 $a \in V(L_1)$이므로 $V(L_1) \cap V(L_2') = \{a\}$이다. $\tau \in L_1 \cap L_2'$이면 단체 복합체의 (1)에 의해 $\tau$는 공집합이 아니고 $\tau \subseteq V(L_1)$, $\tau \subseteq V(L_2')$이므로 $\tau \subseteq \{a\}$, 곧 $\tau = \{a\}$이다. 거꾸로 $a \in V(L_1)$이므로 $\{a\} \in L_1$이고, $\{b\} \in L_2$이므로 $\{a\} = h(\{b\}) \in L_2'$이다. 따라서 $L_1 \cap L_2' = \{\{a\}\}$이다.

(ii) [[functoriality-of-simplicial-homology|함자성과 동형 불변성]]의 (5)에 의해 $H_p(h_\#) : H_p(L_2; R) \to H_p(L_2'; R)$는 동형사상이다. $H_p(L_1; R)$ 위의 항등함수와 $H_p(h_\#)$에 가군의 유한 직합의 (6)을 쓰면, $(\xi_1, \xi_2)$를 $(\xi_1, H_p(h_\#)(\xi_2))$로 보내는 함수
$$
\begin{aligned}
&H_p(L_1; R) \oplus H_p(L_2; R) \\
&\quad \to H_p(L_1; R) \oplus H_p(L_2'; R)
\end{aligned}
$$
는 동형사상이다. (i)과 (2)에 의해 $\nu_p$는 동형사상이므로 그 합성인 진술의 함수도 동형사상이다.

(iii) (i)과 (3)에 의해 $L_1 \cup L_2'$이 연결된 복합체인 것은 정확히 $L_1$과 $L_2'$이 모두 연결된 복합체일 때이다. 따라서 $L_2'$이 연결된 복합체인 것이 정확히 $L_2$가 연결된 복합체일 때임을 보이면 된다. $L_2$가 연결된 복합체라 하자. 단체 사상의 (8)에 의해 $h : L_2 \to L_2'$은 단체 사상이므로 단체 복합체의 그래프와 연결의 (5)에 의해 $h(V(L_2)) = V(L_2')$는 $G_{L_2'}$의 한 연결 성분 $C$에 든다. 그러면 $C = V(L_2')$이고, $L_2'$은 빈 복합체가 아니므로 같은 항목의 (4)의 (i)에 의해 연결된 복합체이다. 거꾸로 $L_2'$이 연결된 복합체이면 $h$의 역함수가 $L_2'$에서 $L_2$로의 단체 사상이므로(단체 동형사상의 정의) 같은 논리로 $L_2$가 연결된 복합체이다.

**6의 증명.** $m$에 대한 귀납으로 보인다. $m = 1$이면 $W = L_1$로 두자. 가군의 유한 직합의 (2)에 의해 $\operatorname{pr}_1 : \bigoplus_{i=1}^{1} H_p(L_i; R) \to H_p(L_1; R)$는 동형사상이므로 $H_p(W; R) \cong \bigoplus_{i=1}^{1} H_p(L_i; R)$이고, 연결에 관한 주장은 그대로이다.

$m \ge 1$에서 성립한다고 하고, 빈 복합체가 아닌 단체 복합체의 열 $L_1, \dots, L_{m+1}$이 주어졌다고 하자. 처음 $m$개의 열에 귀납 가정을 쓰면 빈 복합체가 아닌 $W$로서 $p \ge 1$에서 $H_p(W; R) \cong \bigoplus_{i=1}^{m} H_p(L_i; R)$이고, $W$가 연결된 복합체인 것은 정확히 $i \le m$인 모든 $L_i$가 연결된 복합체일 때인 것이 있다. (5)를 $W$, $L_{m+1}$과 $a = \min V(W)$, $b = \min V(L_{m+1})$에 써서 얻은 복합체를 $W' = W \cup h(L_{m+1})$이라 하자. $W'$은 $W$를 품으므로 빈 복합체가 아니다. $p \ge 1$이면 (5)의 (ii), 귀납 가정의 동형사상과 항등함수에 쓴 가군의 유한 직합의 (6), 같은 항목의 (9)의 (i)의 동형사상의 역함수를 차례로 합성하여
$$
\begin{aligned}
&H_p(W'; R) \\
&\cong H_p(W; R) \oplus H_p(L_{m+1}; R) \\
&\cong \Bigl(\bigoplus_{i=1}^{m} H_p(L_i; R)\Bigr) \\
&\qquad \oplus H_p(L_{m+1}; R) \\
&\cong \bigoplus_{i=1}^{m+1} H_p(L_i; R)
\end{aligned}
$$
을 얻는다. (5)의 (iii)에 의해 $W'$이 연결된 복합체인 것은 정확히 $W$와 $L_{m+1}$이 연결된 복합체일 때이고, 이것은 귀납 가정에 의해 정확히 모든 $L_i$($1 \le i \le m + 1$)가 연결된 복합체일 때이다. 따라서 $m + 1$에서도 성립한다.
:::

## 예시와 반례

:::example[8자 모양 복합체: 삼각형의 둘레 둘을 꼭짓점 하나에서 붙이기]
$P$를 $\{0, 1, 2\}$ 위의 단체의 둘레, $P'$을 $\{2, 3, 4\}$ 위의 단체의 둘레라 하자([[simplicial-complex-examples|단체 복합체의 예]]의 (2)). $P$와 $P'$의 단체는 각각 $\{0, 1, 2\}$와 $\{2, 3, 4\}$의 부분집합이므로 공통인 단체는 $\{2\}$의 공집합이 아닌 부분집합, 곧 $\{2\}$뿐이다. 따라서 $K = P \cup P'$은 꼭짓점 $2$에서 $P$와 $P'$의 쐐기이다.

[[homology-of-simplex-and-its-boundary|단체의 둘레의 호몰로지]]의 (2)의 (i)에 의해 $H_1(P; R)$는 $z = e_{\{1,2\}} - e_{\{0,2\}} + e_{\{0,1\}}$의 류로, $H_1(P'; R)$는 $z' = e_{\{3,4\}} - e_{\{2,4\}} + e_{\{2,3\}}$의 류로 생성되고 둘 다 $R$와 동형이다. (2)에 의해
$$
H_1(K; R) \cong R \oplus R
$$
이고, $\nu_1$이 동형사상이며 마이어–비토리스 완전열의 포함의 사슬 사상의 식에 의해 $H_1(K; R)$의 원소는 정확히 $r, s \in R$에 대한 $(rz + sz') + B_1(K; R)$이다. 여기서 $z$, $z'$은 영으로 넓혀 $C_1(K; R)$의 원소로 본 것이다. $p \ge 2$에서는 $H_p(P; R)$, $H_p(P'; R)$가 영가군이므로(같은 항목의 (2)의 (iii)) (2)에 의해 $H_p(K; R)$도 영가군이다. 또 $P$, $P'$은 연결된 복합체이므로([[graph-of-a-simplicial-complex|단체 복합체의 그래프와 연결]]의 (4)의 (ii)) (3)에 의해 $K$도 연결된 복합체이다.

$K$는 $2$-단체가 없으므로 [[simplicial-complex-examples|단체 복합체의 예]]의 (3)의 (iii)에 의해 꼭짓점 $5$개, 변 $6$개인 그래프의 복합체이고, 연결된 복합체이므로 그 그래프는 연결 성분이 하나이다(단체 복합체의 그래프와 연결의 (4)의 (i)). [[homology-of-a-graph|그래프의 호몰로지]]의 (4)로도 $H_1(K; R) \cong R^{6 - 5 + 1} = R^2$이다. 두 계산이 맞는다.
:::

:::counterexample[차원 0 에서는 직합이 되지 않는 쐐기: 변 둘을 이은 복합체]
$K_1$을 $\{0, 1\}$ 위의 꽉 찬 단체, $K_2$를 $\{1, 2\}$ 위의 꽉 찬 단체라 하자. 공통인 단체는 $\{1\}$뿐이므로 $K = K_1 \cup K_2$는 꼭짓점 $1$에서의 쐐기이다. [[homology-of-small-complexes|작은 복합체의 호몰로지]]의 (3)에 의해 $H_0(K_1; R)$, $H_0(K_2; R)$는 $R$와 동형이다. 그런데 (4)에 의해 $\nu_0 : H_0(K_1; R) \oplus H_0(K_2; R) \to H_0(K; R)$는 단사가 아니고, 그 핵은 $\bigl(e_{\{1\}} + B_0(K_1; R),\ -e_{\{1\}} + B_0(K_2; R)\bigr)$의 $R$배 전체이다. 따라서 차원 $0$의 보통 호몰로지에서 $\nu_0$은 동형사상이 아니다. 실제로 $K$에서 꼭짓점 $1$은 $0$과 $2$에 모두 이어져 있으므로 같은 항목의 (1)에 의해 $H_0(K; R) \cong R$이다. (2)의 차원 조건 $p \ge 1$과 축약 호몰로지로 바꾸는 것이 필요하다. 축약 호몰로지에서는 세 복합체가 모두 연결되어 있으므로 $\tilde{H}_0$이 모두 영가군이고, $\tilde{\nu}_0$은 영가군 사이의 동형사상이다.
:::

## 확인 질문

:::check[속이 빈 사면체 모양에 삼각형의 둘레 둘을 한 꼭짓점에서 붙이면 호몰로지는 무엇인가?]
$L$을 $\{0, 1, 2, 3\}$ 위의 단체의 둘레, $P'$을 $\{3, 4, 5\}$ 위의 단체의 둘레, $P''$을 $\{3, 6, 7\}$ 위의 단체의 둘레라 하자. $L$과 $P'$의 공통인 단체는 $\{3\}$뿐이므로 $K_1 = L \cup P'$은 꼭짓점 $3$에서의 쐐기이다. $V(K_1) = \{0, \dots, 5\}$이고 $V(P'') = \{3, 6, 7\}$이므로 $K_1$과 $P''$의 공통인 단체도 $\{3\}$뿐이고, $K = K_1 \cup P''$은 꼭짓점 $3$에서 $K_1$과 $P''$의 쐐기이다. [[homology-of-simplex-and-its-boundary|단체의 둘레의 호몰로지]]의 (2)에 의해 $H_2(L; R) \cong R$, $H_1(L; R) = 0$이고 $P'$, $P''$은 $H_1 \cong R$, $H_2 = 0$이다. (2)를 두 번 쓰면
$$
\begin{aligned}
H_2(K; R) &\cong (R \oplus 0) \oplus 0, \\
H_1(K; R) &\cong (0 \oplus R) \oplus R
\end{aligned}
$$
이므로 $H_2(K; R) \cong R$, $H_1(K; R) \cong R^2$이다. 셋 다 연결된 복합체이므로([[graph-of-a-simplicial-complex|단체 복합체의 그래프와 연결]]의 (4)의 (ii)) (3)을 두 번 쓰면 $K$도 연결된 복합체이다. [[augmentation-and-reduced-homology|첨가 사상과 축약 호몰로지]]의 (3)에 의해 $\tilde{H}_0(K; R)$는 영가군이고, 같은 항목의 (2)에 의해 $H_0(K; R) \cong R$이다.
:::

:::check[$K_1$, $K_2$ 가운데 하나가 연결된 복합체가 아니면 쐐기 $K$는 연결된 복합체일 수 있는가?]
아니다. (3)에 의해 $K$가 연결된 복합체이면 $K_1$과 $K_2$가 모두 연결된 복합체이다. 예컨대 $K_1 = \{\{0\}, \{1\}\}$(점 둘), $K_2$가 $\{1, 2\}$ 위의 꽉 찬 단체이면 공통인 단체는 $\{1\}$뿐이고, 쐐기 $K$에서 꼭짓점 $0$은 어느 변에도 들지 않으므로 $K$는 연결된 복합체가 아니다.
:::
