---
title: 마이어–비토리스로 하는 계산의 예
title_en: Computations with the Mayer–Vietoris Sequence
aliases: [마이어–비토리스 완전열의 예, Mayer–Vietoris computations]
kind: proposition
field: algebraic-topology
msc: ["55U10", "55N10"]
level: undergrad
summary: "단체 복합체 K 를 두 부분 복합체 K₁, K₂ 로 덮을 때, 교집합 A 가 비순환이면 차원 1 이상에서 K 의 호몰로지는 두 조각의 호몰로지의 직합이고, 두 조각이 비순환이고 A 가 비어 있지 않으면 연결 준동형이 동형사상이 되어 H̃_p(K) ≅ H̃_{p−1}(A) 이다. 쐐기와 현수가 각각의 특별한 경우이다. 이것으로 대각선으로 나눈 정사각형이 비순환이라는 것, 그 1-뼈대의 H₁ 이 R² 이라는 것, 꼭짓점 넷인 단체의 둘레의 H₂ 가 R 이고 그 생성원이 연결 준동형으로 삼각형의 둘레의 순환으로 옮겨진다는 것을 계산한다."
requires: [abstract-simplicial-complex, subcomplex-and-skeleton, graph-of-a-simplicial-complex, simplicial-complex-examples, module, module-homomorphism, kernel-and-image-of-module-homomorphism, direct-sum-of-modules, chain-group, boundary-map, cycles-and-boundaries, simplicial-homology, augmentation-and-reduced-homology, cone-is-acyclic, homology-of-small-complexes, homology-of-simplex-and-its-boundary, homology-of-a-graph, computing-homology-examples, mayer-vietoris-sequence, wedge-of-complexes, suspension-of-a-complex]
sources:
  - ref: postol-algebraic-topology-for-data-scientists
    loc: "4.2.2 Mayer-Vietoris Sequences 소절, Theorem 4.2.3, p. 71 (postol.txt:3618–3623), Theorem 4.2.4 의 증명, p. 73 (postol.txt:3684–3689); 4.1.2 Homology Groups 소절, Example 4.1.4, Example 4.1.5, p. 57 (postol.txt:2847–2860)"
    checked: original
    note: "출처 Theorem 4.2.3 은 마이어–비토리스 완전열을 진술하고 A ≠ ∅ 이면 축약 호몰로지에도 비슷한 열이 있다고 적는다(3618–3623). Theorem 4.2.4 의 증명은 현수를 두 뿔 K0, K1 로 나눠 K0 ∩ K1 = K 라 하고, 뿔이 비순환이라 축약판 완전열의 양 끝 항이 영이므로 가운데 사상이 동형이라고 마친다(3684–3689). 이 항목의 (2)는 이 논법에서 '두 조각이 비순환' 이라는 것만 남긴 것이다. Example 4.1.4 는 정사각형의 둘레의 H₁ 이 ℤ 이라고 계산하고(2847–2851), Example 4.1.5 는 대각선으로 나눈 꽉 찬 정사각형의 H₁ 과 H₂ 가 0 이라고 계산한다(2853–2860). 반례 '교집합이 비순환이 아니면 비순환인 두 조각의 합집합이 비순환이 아닐 수 있다' 의 K 가 Example 4.1.4 의 복합체와 같은 모양이고, (3)의 (i)의 Q 가 Example 4.1.5 의 복합체와 같은 모양이다. 출처는 정수 계수로 순환을 직접 풀어 계산하고, 이 항목은 마이어–비토리스 완전열로 계산한다."
  - ref: robins-algebraic-topology
    loc: "Homological algebra 소절, arxiv_version.tex:550–556"
    checked: original
    note: "출처는 마이어–비토리스 완전열을 베티 수로 읽어, N_k = ker j_k(X ∩ Y 의 k-순환 가운데 X 와 Y 양쪽에서 경계가 되는 것들의 부분군)로 두면 β_k(X ∪ Y) = β_k(X) + β_k(Y) − β_k(X ∩ Y) + rank N_k + rank N_{k−1} 이라 적는다(550–556). 이 항목은 베티 수를 쓰지 않고, 교집합이나 두 조각이 비순환인 두 경우에 완전열의 사상이 동형사상이 된다는 꼴로 진술한다."
proof: full
status: reviewed
added: 2026-12-17
updated: 2026-12-17
review_note: "2026-12-17 자기 검토와 지휘자 확인. 출처 Thm 4.2.4 에 K 가 비지 않는다는 가정이 없다는 것을 원문으로 확인하고 마이어–비토리스 번호의 쓰임을 대조"
---

:::statement
단체 복합체, $V(K)$, $K^{(p)}$는 [[abstract-simplicial-complex|단체 복합체]]의 것이고, 두 복합체의 합집합·교집합과 $q$-뼈대 $K^{\le q}$는 [[subcomplex-and-skeleton|부분 복합체와 뼈대]]의 것이며, 연결된 복합체는 [[graph-of-a-simplicial-complex|단체 복합체의 그래프와 연결]]의 것이다. 꽉 찬 단체, 단체의 둘레, 뿔 $\operatorname{Cone}_w(K)$, 대각선으로 나눈 정사각형 $Q$는 [[simplicial-complex-examples|단체 복합체의 예]]의 것이고, $\{0, 1, 2\}$ 위의 꽉 찬 단체 $T$와 단체의 둘레 $P$, $1$-순환 $z$는 [[homology-of-small-complexes|작은 복합체의 호몰로지]]의 것이다. $R$는 [[module|가군]]의 뜻에서 단위원을 갖는 가환환이고, 영가군은 그 항목의 것, 동형사상과 $\cong$은 [[module-homomorphism|가군 준동형과 동형사상]]의 것, 두 가군의 직합은 [[direct-sum-of-modules|가군의 유한 직합]]의 것이다. $e_\sigma$는 [[chain-group|사슬군]]의 것, $B_p(K; R)$는 [[cycles-and-boundaries|순환과 경계]]의 것, $H_p(K; R)$는 [[simplicial-homology|단체 호몰로지]]의 것, $\tilde{H}_p(K; R)$와 비순환은 [[augmentation-and-reduced-homology|첨가 사상과 축약 호몰로지]]의 것이다. $\mu_p$, $\nu_p$, $\delta_p$, $\tilde{\delta}_1$, $\tilde{\nu}_0$은 [[mayer-vietoris-sequence|마이어–비토리스 완전열]]의 것이다.

다음이 성립한다. (1)과 (2)에서 $K_1$, $K_2$는 단체 복합체이고 $K = K_1 \cup K_2$, $A = K_1 \cap K_2$이며, $\nu_p$, $\delta_p$, $\tilde{\delta}_1$, $\tilde{\nu}_0$은 $K_1$, $K_2$에 대한 마이어–비토리스 완전열의 것이다.

1. (교집합이 비순환일 때) $A$가 $R$ 계수로 비순환이라 하자.
   - (i) $p \ge 1$인 모든 정수 $p$에서 $\nu_p : H_p(K_1; R) \oplus H_p(K_2; R) \to H_p(K; R)$는 동형사상이고, $\tilde{\nu}_0$도 동형사상이다.
   - (ii) $K$가 $R$ 계수로 비순환인 것은 정확히 $K_1$과 $K_2$가 모두 $R$ 계수로 비순환일 때이다.
2. (두 조각이 비순환일 때) $K_1$과 $K_2$가 $R$ 계수로 비순환이고 $A$가 빈 복합체가 아니라 하자.
   - (i) $p \ge 2$인 모든 정수 $p$에서 $\delta_p : H_p(K; R) \to H_{p-1}(A; R)$는 동형사상이다.
   - (ii) $\tilde{\delta}_1 : H_1(K; R) \to \tilde{H}_0(A; R)$는 동형사상이다.
   - (iii) $\tilde{H}_0(K; R)$는 영가군이고 $K$는 연결된 복합체이다.
   - (iv) 따라서 모든 정수 $p$에서 $\tilde{H}_p(K; R) \cong \tilde{H}_{p-1}(A; R)$이다.
3. (계산)
   - (i) $Q$는 $R$ 계수로 비순환이다.
   - (ii) $Q$의 $1$-뼈대 $Q^{\le 1}$에서
     $$
     \begin{aligned}
     z' = {}& e_{\{2,3\}} - e_{\{0,3\}} \\
     &+ e_{\{0,2\}}
     \end{aligned}
     $$
     로 두자. 각 $(r, s)$를 $(rz + sz') + B_1(Q^{\le 1}; R)$로 보내는 함수 $R \oplus R \to H_1(Q^{\le 1}; R)$는 동형사상이다. 여기서 $z$, $z'$은 $C_1(Q^{\le 1}; R)$의 원소로 본 것이다. 특히 $H_1(Q^{\le 1}; R)$의 원소는 정확히 $r, s \in R$에 대한 $(rz + sz') + B_1(Q^{\le 1}; R)$이고 $H_1(Q^{\le 1}; R) \cong R \oplus R$이다.
   - (iii) $E$를 $\{0, 1, 2, 3\}$ 위의 단체의 둘레라 하면 $E = \operatorname{Cone}_3(P) \cup T$이고 $\operatorname{Cone}_3(P) \cap T = P$이다. 이 두 조각에 대한 마이어–비토리스 완전열의 $\delta_2 : H_2(E; R) \to H_1(P; R)$는 동형사상이고, $H_1(E; R)$는 영가군이다.
:::

:::english
Let $R$ be a commutative ring with unity in the sense of the entry on modules. Simplicial complexes, $V(K)$, $K^{(p)}$, unions and intersections of complexes, the $q$-skeleton $K^{\le q}$, connected complexes, full simplices, boundaries of simplices, cones $\operatorname{Cone}_w(K)$ and the diagonally divided square $Q$ are those of the corresponding entries; the full simplex $T$ and the boundary $P$ on $\{0, 1, 2\}$ and the $1$-cycle $z$ are those of the entry on homology of small complexes. Zero modules, isomorphisms, $\cong$, direct sums of two modules, $e_\sigma$, $B_p(K; R)$, $H_p(K; R)$, $\tilde{H}_p(K; R)$ and acyclicity are those of the corresponding entries, and $\mu_p$, $\nu_p$, $\delta_p$, $\tilde{\delta}_1$, $\tilde{\nu}_0$ are those of the entry on the Mayer–Vietoris sequence.

Then the following hold. In (1) and (2), $K_1$, $K_2$ are simplicial complexes, $K = K_1 \cup K_2$, $A = K_1 \cap K_2$, and $\nu_p$, $\delta_p$, $\tilde{\delta}_1$, $\tilde{\nu}_0$ are those of the Mayer–Vietoris sequence of $K_1$, $K_2$.

1. (Acyclic intersection) Suppose $A$ is acyclic over $R$.
   - (i) For every integer $p \ge 1$, $\nu_p : H_p(K_1; R) \oplus H_p(K_2; R) \to H_p(K; R)$ is an isomorphism, and so is $\tilde{\nu}_0$.
   - (ii) $K$ is acyclic over $R$ if and only if both $K_1$ and $K_2$ are acyclic over $R$.
2. (Acyclic pieces) Suppose $K_1$ and $K_2$ are acyclic over $R$ and $A$ is nonempty.
   - (i) For every integer $p \ge 2$, $\delta_p : H_p(K; R) \to H_{p-1}(A; R)$ is an isomorphism.
   - (ii) $\tilde{\delta}_1 : H_1(K; R) \to \tilde{H}_0(A; R)$ is an isomorphism.
   - (iii) $\tilde{H}_0(K; R)$ is the zero module and $K$ is a connected complex.
   - (iv) Hence $\tilde{H}_p(K; R) \cong \tilde{H}_{p-1}(A; R)$ for every integer $p$.
3. (Computations)
   - (i) $Q$ is acyclic over $R$.
   - (ii) In the $1$-skeleton $Q^{\le 1}$ of $Q$ put
     $$
     \begin{aligned}
     z' = {}& e_{\{2,3\}} - e_{\{0,3\}} \\
     &+ e_{\{0,2\}}.
     \end{aligned}
     $$
     The function $R \oplus R \to H_1(Q^{\le 1}; R)$ sending $(r, s)$ to $(rz + sz') + B_1(Q^{\le 1}; R)$ is an isomorphism; here $z$, $z'$ are regarded as elements of $C_1(Q^{\le 1}; R)$. In particular the elements of $H_1(Q^{\le 1}; R)$ are exactly $(rz + sz') + B_1(Q^{\le 1}; R)$ for $r, s \in R$, and $H_1(Q^{\le 1}; R) \cong R \oplus R$.
   - (iii) Let $E$ be the boundary of the simplex on $\{0, 1, 2, 3\}$. Then $E = \operatorname{Cone}_3(P) \cup T$ and $\operatorname{Cone}_3(P) \cap T = P$. For the Mayer–Vietoris sequence of these two pieces, $\delta_2 : H_2(E; R) \to H_1(P; R)$ is an isomorphism, and $H_1(E; R)$ is the zero module.
:::

## 직관

마이어–비토리스 완전열을 실제 계산에 쓸 때 가장 자주 만나는 것은 두 경우입니다. 겹치는 부분 $A$가 비순환이면(축약 호몰로지가 모두 영가군이면) 완전열에서 $A$의 자리가 걸리지 않게 되고, $K$의 호몰로지는 두 조각의 호몰로지를 나란히 놓은 것이 됩니다((1)). 반대로 두 조각이 비순환이면 두 조각의 자리가 걸리지 않게 되고, $K$의 호몰로지는 겹치는 부분의 호몰로지를 한 차원 올린 것이 됩니다((2)). 쐐기는 앞의 경우($A$가 점 복합체), 현수는 뒤의 경우(두 조각이 뿔)입니다.

(1)의 (ii)를 "두 조각이 비순환이면 합집합도 비순환"이라고 읽으면 안 됩니다. 이것은 교집합이 비순환일 때의 진술입니다. 비순환인 두 선분을 양 끝점에서 붙이면 정사각형의 둘레가 되고, 고리 하나가 생깁니다(아래 반례). 이 고리는 (2)가 말하듯 교집합의 두 점의 차이, 곧 $\tilde{H}_0(A)$에서 옵니다.

## 증명

:::idea
(1)은 $A$의 차원 $1$ 이상의 호몰로지와 $\tilde{H}_0(A)$가 모두 영가군이라는 것을 마이어–비토리스 완전열의 (4)의 (iii), (5)의 (iii)에 넣는 것이다. (2)는 두 조각의 그것들이 모두 영가군이라는 것을 같은 항목의 (4)의 (ii), (iv)와 (5)의 (iv)에 넣는 것이다. (3)은 두 꽉 찬 삼각형, 두 삼각형의 둘레, 뿔과 꽉 찬 삼각형으로 나눠 (1)과 (2)를 쓴다.
:::

:::hint
비순환인 복합체 $X$는 빈 복합체가 아니고 연결되어 있으며, $q \ne 0$이면 $H_q(X; R)$가, 그리고 $\tilde{H}_0(X; R)$가 영가군이다([[augmentation-and-reduced-homology|첨가 사상과 축약 호몰로지]]의 정의와 (3)). (3)의 (iii)에서 $\operatorname{Cone}_3(P)$의 단체는 $3$을 원소로 갖거나 $P$의 단체이다.
:::

:::proof
[[augmentation-and-reduced-homology|첨가 사상과 축약 호몰로지]]의 정의에 의해, $R$ 계수로 비순환인 복합체 $X$는 빈 복합체가 아니고 모든 정수 $q$에서 $\tilde{H}_q(X; R)$가 영가군이다. 곧 $q \ne 0$이면 $H_q(X; R)$가 영가군이고 $\tilde{H}_0(X; R)$도 영가군이며, 같은 항목의 (3)에 의해 $X$는 연결된 복합체이다. 아래에서 이것을 "비순환인 복합체의 성질"이라 부른다.

**1의 증명.** (i) $p \ge 2$이면 $p$와 $p - 1$이 $1$ 이상이므로 $H_p(A; R)$와 $H_{p-1}(A; R)$는 영가군이고, [[mayer-vietoris-sequence|마이어–비토리스 완전열]]의 (5)의 (iii)에 의해 $\nu_p$는 동형사상이다. $A$는 빈 복합체가 아니고 연결된 복합체이므로 같은 항목의 (4)의 (iii)에 의해 $\nu_1$은 전사이고 $\tilde{\nu}_0$은 동형사상이다. 같은 항목의 (2)에 의해 $\operatorname{Ker} \nu_1 = \operatorname{Ran} \mu_1$인데, $H_1(A; R)$가 영가군이므로 $\operatorname{Ran} \mu_1$은 영원 하나로 이루어진다. 따라서 [[kernel-and-image-of-module-homomorphism|가군 준동형의 핵과 상]]에 의해 $\nu_1$은 단사이고, 동형사상이다.

(ii) $A$는 빈 복합체가 아니므로 $K_1$, $K_2$, $K$도 빈 복합체가 아니다. 이 셋 각각이 $R$ 계수로 비순환인 것은 정확히 모든 정수 $p$에서 그 $\tilde{H}_p$가 영가군일 때이다. $p \le -1$이면 [[simplicial-homology|단체 호몰로지]]의 (3)에 의해 셋의 $\tilde{H}_p = H_p$는 모두 영가군이다. $p \ge 0$이면 (i)에 의해 $\tilde{H}_p(K; R)$는 직합 $\tilde{H}_p(K_1; R) \oplus \tilde{H}_p(K_2; R)$와 동형이다($p \ge 1$에서는 $\tilde{H}_p = H_p$이다). [[direct-sum-of-modules|가군의 유한 직합]]의 (1)에 의해 직합의 원소가 영원인 것은 정확히 두 성분이 모두 영원일 때이므로, 직합이 영가군인 것은 정확히 두 가군이 모두 영가군일 때이다. 동형사상은 영가군을 영가군으로만 옮기므로, $\tilde{H}_p(K; R)$가 영가군인 것은 정확히 $\tilde{H}_p(K_1; R)$와 $\tilde{H}_p(K_2; R)$가 모두 영가군일 때이다. 모든 $p$에 대해 모으면 (ii)가 나온다.

**2의 증명.** 비순환인 복합체의 성질에 의해 $i = 1, 2$와 $q \ne 0$에서 $H_q(K_i; R)$가 영가군이고 $\tilde{H}_0(K_i; R)$가 영가군이다.

(i) $p \ge 2$이면 $H_p(K_i; R)$와 $H_{p-1}(K_i; R)$가 모두 영가군이므로 마이어–비토리스 완전열의 (5)의 (iv)에 의해 $\delta_p$는 동형사상이다.

(ii) $A$는 빈 복합체가 아니고 $H_1(K_i; R)$, $\tilde{H}_0(K_i; R)$가 모두 영가군이므로, 같은 항목의 (4)의 (iv)에 의해 $\tilde{\delta}_1$은 동형사상이다.

(iii) 같은 항목의 (4)의 (ii)에 의해 $\tilde{\nu}_0$은 전사이다. 그 정의역은 영가군 둘의 직합이라 가군의 유한 직합의 (1)에 의해 원소가 영원뿐이고, $R$-준동형은 영원을 영원으로 보내므로 $\tilde{H}_0(K; R)$의 원소도 영원뿐이다. $K$는 $A$를 품으므로 빈 복합체가 아니고, 첨가 사상과 축약 호몰로지의 (3)에 의해 $K$는 연결된 복합체이다.

(iv) $p \le -1$이면 $\tilde{H}_p(K; R) = H_p(K; R)$와 $\tilde{H}_{p-1}(A; R) = H_{p-1}(A; R)$가 단체 호몰로지의 (3)에 의해 영가군이다. $p = 0$이면 (iii)에 의해 $\tilde{H}_0(K; R)$가, 단체 호몰로지의 (3)에 의해 $\tilde{H}_{-1}(A; R) = H_{-1}(A; R)$가 영가군이다. 두 영가군 사이의 영 준동형은 동형사상이다. $p = 1$이면 $\tilde{H}_1(K; R) = H_1(K; R)$이고 (ii)의 $\tilde{\delta}_1$이 동형사상이다. $p \ge 2$이면 $\tilde{H}_p(K; R) = H_p(K; R)$, $\tilde{H}_{p-1}(A; R) = H_{p-1}(A; R)$이고 (i)의 $\delta_p$가 동형사상이다.

**3의 증명.** [[cone-is-acyclic|뿔 연산자와 뿔의 비순환성]]의 (4)와 (5)에 의해 뿔과 꽉 찬 단체는 $R$ 계수로 비순환이다.

(i) $K_1$을 $\{0, 1, 2\}$ 위의 꽉 찬 단체, $K_2$를 $\{0, 2, 3\}$ 위의 꽉 찬 단체라 하자. $Q$는 $\{\{0, 1, 2\}, \{0, 2, 3\}\}$이 생성하는 복합체이므로([[simplicial-complex-examples|단체 복합체의 예]]의 (5)) 그 단체는 정확히 $\{0, 1, 2\}$나 $\{0, 2, 3\}$의 공집합이 아닌 부분집합이고, 따라서 $Q = K_1 \cup K_2$이다. 두 집합에 모두 포함되는 공집합이 아닌 집합은 $\{0, 2\}$의 공집합이 아닌 부분집합이므로 $K_1 \cap K_2$는 $\{0, 2\}$ 위의 꽉 찬 단체이다. 셋 다 비순환이므로 (1)의 (ii)에 의해 $Q$는 $R$ 계수로 비순환이다.

(ii) $K_1 = P$, $K_2$를 $\{0, 2, 3\}$ 위의 단체의 둘레라 하자. 단체 복합체의 예의 (5)에 의해 $Q^{\le 1}$은 정사각형의 둘레에 $\{0, 2\}$를 더한 것이므로, 그 단체는 꼭짓점 $0, 1, 2, 3$과 변 $\{0, 1\}$, $\{1, 2\}$, $\{0, 2\}$, $\{2, 3\}$, $\{0, 3\}$이다. 이것은 $P$의 단체(세 꼭짓점과 변 $\{0, 1\}$, $\{1, 2\}$, $\{0, 2\}$)와 $K_2$의 단체(세 꼭짓점과 변 $\{0, 2\}$, $\{2, 3\}$, $\{0, 3\}$)를 모은 것과 같으므로 $Q^{\le 1} = K_1 \cup K_2$이다. 공통인 단체는 $\{0\}$, $\{2\}$, $\{0, 2\}$이므로 $K_1 \cap K_2$는 $\{0, 2\}$ 위의 꽉 찬 단체이고 비순환이다. (1)의 (i)에 의해 $\nu_1 : H_1(P; R) \oplus H_1(K_2; R) \to H_1(Q^{\le 1}; R)$는 동형사상이다. [[homology-of-small-complexes|작은 복합체의 호몰로지]]의 (5)에 의해 각 $r$를 $rz + B_1(P; R)$로 보내는 함수는 동형사상 $R \to H_1(P; R)$이다. [[homology-of-simplex-and-its-boundary|단체의 둘레의 호몰로지]]의 (2)의 (i)에서 $V = \{0, 2, 3\}$이면
$$
z_V = e_{\{2,3\}} - e_{\{0,3\}} + e_{\{0,2\}} = z'
$$
이므로 각 $s$를 $sz' + B_1(K_2; R)$로 보내는 함수는 동형사상 $R \to H_1(K_2; R)$이다. 이 두 동형사상에 가군의 유한 직합의 (6)을 쓰고 $\nu_1$과 합성하면 동형사상 $R \oplus R \to H_1(Q^{\le 1}; R)$를 얻는다. 마이어–비토리스 완전열의 포함의 사슬 사상의 식에 의해 그 값은 $(r, s)$에서 $(rz + sz') + B_1(Q^{\le 1}; R)$이다. 동형사상은 전사이므로 $H_1(Q^{\le 1}; R)$의 원소는 정확히 이런 꼴이다.

(iii) 단체 복합체의 예의 (2)에 의해 $E$의 단체는 정확히 $\{0, 1, 2, 3\}$의 공집합도 전체도 아닌 부분집합이다. 같은 항목의 (4)의 (ii)에 의해 $\operatorname{Cone}_3(P)$의 단체는 정확히 $P$의 단체, $\{3\}$, $\sigma \in P$에 대한 $\sigma \cup \{3\}$이다. 곧 $3$을 원소로 갖지 않는 것은 $\{0, 1, 2\}$의 공집합도 전체도 아닌 부분집합이고, $3$을 원소로 갖는 것은 $\{0, 1, 2, 3\}$의 부분집합 가운데 $3$을 품고 전체가 아닌 것이다. $T$의 단체는 $\{0, 1, 2\}$의 공집합이 아닌 부분집합이다. 따라서 $\operatorname{Cone}_3(P) \cup T$의 단체는 정확히 $\{0, 1, 2, 3\}$의 공집합도 전체도 아닌 부분집합이고, 이것은 $E$이다. $T$의 단체는 $3$을 품지 않으므로 $\operatorname{Cone}_3(P) \cap T$의 단체는 $3$을 품지 않는 $\operatorname{Cone}_3(P)$의 단체 가운데 $T$에 드는 것, 곧 $\{0, 1, 2\}$의 공집합도 전체도 아닌 부분집합이고, 이것은 $P$이다. $\operatorname{Cone}_3(P)$와 $T$는 비순환이고 $P$는 빈 복합체가 아니므로, (2)의 (i)에 의해 $\delta_2$는 동형사상이고, (2)의 (ii)에 의해 $H_1(E; R) \cong \tilde{H}_0(P; R)$이다. $P$는 연결된 복합체이므로([[graph-of-a-simplicial-complex|단체 복합체의 그래프와 연결]]의 (4)의 (ii)) 첨가 사상과 축약 호몰로지의 (3)에 의해 $\tilde{H}_0(P; R)$는 영가군이고, 따라서 $H_1(E; R)$도 영가군이다.
:::

## 예시와 반례

:::example[사면체의 둘레에서 연결 준동형을 직접 계산하기]
(3)의 (iii)의 $E$에서 [[homology-of-simplex-and-its-boundary|단체의 둘레의 호몰로지]]의 (2)의 (i)에 의해 $H_2(E; R)$는
$$
\begin{aligned}
z_V = {}& e_{\{1,2,3\}} - e_{\{0,2,3\}} \\
&+ e_{\{0,1,3\}} - e_{\{0,1,2\}}
\end{aligned}
$$
의 류로 생성된다($V = \{0, 1, 2, 3\}$). $z_V$를 $\operatorname{Cone}_3(P)$ 쪽과 $T$ 쪽으로 나누면
$$
\begin{aligned}
d &= e_{\{1,2,3\}} - e_{\{0,2,3\}} + e_{\{0,1,3\}}, \\
e &= -e_{\{0,1,2\}}
\end{aligned}
$$
이다. $d$는 $3$을 품는 삼각형만의 사슬이고 $e$는 $T$의 사슬이다. 경계를 계산하면
$$
\begin{aligned}
\partial_2(d) = {}& (e_{\{2,3\}} - e_{\{1,3\}} + e_{\{1,2\}}) \\
&- (e_{\{2,3\}} - e_{\{0,3\}} + e_{\{0,2\}}) \\
&+ (e_{\{1,3\}} - e_{\{0,3\}} + e_{\{0,1\}}) \\
= {}& e_{\{1,2\}} - e_{\{0,2\}} + e_{\{0,1\}}
\end{aligned}
$$
이고, 이것은 [[homology-of-small-complexes|작은 복합체의 호몰로지]]의 $z$이다. $-\partial_2(e) = \partial_2(e_{\{0,1,2\}})$도 같은 $z$이다. 마이어–비토리스 완전열의 (3)에 의해
$$
\begin{aligned}
&\delta_2\bigl(z_V + B_2(E; R)\bigr) \\
&\quad = z + B_1(P; R)
\end{aligned}
$$
이다. $H_1(P; R)$는 $z$의 류로 생성되므로, 사면체의 둘레를 감싸는 $2$-순환이 삼각형의 둘레를 도는 $1$-순환으로 옮겨진다. $R = \mathbb{Z}$이면 [[computing-homology-examples|스미스 표준형으로 계산한 호몰로지의 예]]의 (4)와 맞는다.
:::

:::counterexample[교집합이 비순환이 아니면 비순환인 두 조각의 합집합이 비순환이 아닐 수 있다]
$K_1$을 $\{\{0, 1\}, \{1, 2\}\}$가 생성하는 복합체, $K_2$를 $\{\{0, 3\}, \{2, 3\}\}$이 생성하는 복합체라 하자. $K = K_1 \cup K_2$는 꼭짓점 $0, 1, 2, 3$과 변 $\{0, 1\}$, $\{1, 2\}$, $\{2, 3\}$, $\{0, 3\}$으로 이루어진 정사각형의 둘레이고, $A = K_1 \cap K_2 = \{\{0\}, \{2\}\}$이다. $K_1 = \operatorname{Cone}_1(A)$, $K_2 = \operatorname{Cone}_3(A)$이므로 둘 다 비순환이다. 그러나 $K$에는 $2$-단체가 없으므로 [[simplicial-complex-examples|단체 복합체의 예]]의 (3)의 (iii)에 의해 꼭짓점 $4$개, 변 $4$개인 그래프의 복합체이고, (2)의 (iii)에 의해 연결된 복합체이므로 그 그래프의 연결 성분은 하나이다([[graph-of-a-simplicial-complex|단체 복합체의 그래프와 연결]]의 (4)의 (i)). [[homology-of-a-graph|그래프의 호몰로지]]의 (4)에 의해 $H_1(K; R) \cong R$이고, $K$는 비순환이 아니다. $A$는 점 둘이어서 연결된 복합체가 아니므로 비순환이 아니고, (1)을 쓸 수 없다. 대신 (2)가 적용되어 $H_1(K; R) \cong \tilde{H}_0(A; R) \cong R$이다.
:::

## 확인 질문

:::check[쐐기와 현수의 호몰로지는 각각 (1)과 (2) 가운데 어느 것의 경우인가?]
꼭짓점 $v$에서의 쐐기는 $A = \{\{v\}\}$가 점 복합체이고, 점 복합체는 비순환이므로([[augmentation-and-reduced-homology|첨가 사상과 축약 호몰로지]]의 (5)) (1)의 경우이다. (1)의 (i)이 [[wedge-of-complexes|쐐기]]의 (2)와 같은 결론이다. 현수는 두 조각이 뿔이라 비순환이고 $A = K$는 빈 복합체가 아니므로 (2)의 경우이고, (2)의 (iv)가 [[suspension-of-a-complex|현수]]의 (2)의 (iv)와 같은 결론이다.
:::

:::check[$K_1$, $K_2$가 비순환이고 $A$가 연결 성분이 $n$개인 빈 복합체가 아닌 복합체이면 $H_1(K; R)$는 무엇과 동형인가?]
(2)의 (ii)에 의해 $H_1(K; R) \cong \tilde{H}_0(A; R)$이고, 첨가 사상과 축약 호몰로지의 (3)에 의해 $\tilde{H}_0(A; R) \cong R^{n-1}$이다. 따라서 $H_1(K; R) \cong R^{n-1}$이다. 위 반례는 $n = 2$인 경우이다.
:::
