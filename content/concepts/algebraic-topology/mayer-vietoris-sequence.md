---
title: 마이어–비토리스 완전열
title_en: Mayer–Vietoris Sequence
aliases: [마이어–비토리스 열, 마이어-비토리스 완전열, Mayer–Vietoris sequence, Mayer-Vietoris sequence]
kind: theorem
field: algebraic-topology
msc: ["55U10", "55N10"]
level: undergrad
summary: "단체 복합체 K₁, K₂ 의 합집합 K 와 교집합 A 에 대하여, 사슬 c 를 (c, −c) 로 보내는 사상과 두 사슬의 합을 취하는 사상이 사슬 복합체의 짧은 완전열 0 → C(A) → C(K₁) ⊕ C(K₂) → C(K) → 0 을 이루고, 그 긴 완전열이 ⋯ → H_p(A) → H_p(K₁) ⊕ H_p(K₂) → H_p(K) → H_{p−1}(A) → ⋯ 이다. 연결 준동형은 K 의 순환을 K₁ 쪽과 K₂ 쪽 사슬의 합으로 나눠 K₁ 쪽의 경계를 취한 것이다. A 가 빈 복합체가 아니면 차원 0 에서 축약 호몰로지로 끝나는 꼴도 완전하다."
requires: [abstract-simplicial-complex, subcomplex-and-skeleton, graph-of-a-simplicial-complex, module, module-homomorphism, submodule, kernel-and-image-of-module-homomorphism, direct-sum-of-modules, first-isomorphism-theorem-for-modules, free-module-on-a-finite-set, chain-group, boundary-map, cycles-and-boundaries, simplicial-homology, chain-complex, chain-map-and-induced-map, chain-map-of-a-simplicial-map, exact-sequence-of-modules, short-exact-sequence-of-chain-complexes, long-exact-homology-sequence, augmentation-and-reduced-homology, simplicial-complex-examples, cone-is-acyclic, homology-of-small-complexes, homology-of-disjoint-union]
sources:
  - ref: postol-algebraic-topology-for-data-scientists
    loc: "4.2.2 Mayer-Vietoris Sequences 소절, Theorem 4.2.3, p. 71 (postol.txt:3618–3623), 증명 p. 72 (postol.txt:3626–3664)"
    checked: original
    note: "출처 Theorem 4.2.3 은 복합체 K 와 K = K0 ∪ K1 인 부분 복합체 K0, K1, A = K0 ∩ K1 에 대하여 ⋯ → H_p(A) → H_p(K0) ⊕ H_p(K1) → H_p(K) → H_{p−1}(A) → ⋯ 이 완전하다고 진술하고, 화살표에 이름을 붙이지 않으며, A ≠ ∅ 이면 축약 호몰로지에도 비슷한 열이 있다고만 적는다(3618–3623). 증명은 보통 호몰로지에 대해서만 하고 축약판은 [111] 을 가리킨다(3626). 짧은 완전열 0 → C(A) → C(K0) ⊕ C(K1) → C(K) → 0 을 만들어 지그재그 보조정리를 쓰겠다고 하고(3627–3633), 포함 사상 i, j, k, l 로 ϕ(c) = (i#(c), −j#(c)), ψ(d, e) = k#(d) + l#(e) 를 둔다(3648). ψ 의 전사는 d 의 방향 단체 가운데 K0 에 실린 것을 d0 으로 두어 ψ(d0, d − d0) = d 로 보이고(3649–3651), 가운데 자리의 완전성은 ψ(d, e) = 0 이면 d = −e 가 둘 다 A 에 실린다는 것으로 보이며(3652–3654), 가운데 복합체의 호몰로지가 H_p(K0) ⊕ H_p(K1) 이라는 것을 한 줄의 식으로 적고 지그재그 보조정리로 마친다(3655–3664). 이 항목의 K₁, K₂ 는 출처의 K0, K1 이고, 출처의 '방향 단체 가운데 K0 에 실린 것'을 값이 단체마다 정해지는 사슬로 적었다. 반례 '$A$가 빈 복합체이면 $\\tilde{H}_0(K_1) \\oplus \\tilde{H}_0(K_2) \\to \\tilde{H}_0(K)$가 전사가 아닌 예' 는 출처가 축약판에 붙인 조건 A ≠ ∅ 이 없으면 열이 완전하지 않은 경우이다."
  - ref: robins-algebraic-topology
    loc: "Homological algebra 소절, arxiv_version.tex:532–548"
    checked: original
    note: "출처는 두 단체 복합체 X, Y 의 합집합과 교집합에 대한 마이어–비토리스 완전열을 그리고, 사상을 j_k([u]) = ([u], −[u]), s_k([w], [w′]) = [w + w′], v_k([z]) = [∂z′] 로 적는다. 마지막 식에서 z = z′ + z″ 이고 z′, z″ 은 X 와 Y 의 사슬(순환일 필요는 없다)이다(532–546). 이 사상들이 잘 정의된다는 것은 Munkres 의 Theorem 33.1 을 가리키고(547), 완전성을 im j_p = ker s_p, im s_p = ker v_p, im v_p = ker j_{p−1} 로 풀어 적는다(548). 이 항목의 μ_p, ν_p, δ_p 는 각각 출처의 j_k, s_k, v_k 이고, (3)이 출처의 v_k 의 식이다."
proof: full
status: reviewed
added: 2026-12-17
updated: 2026-12-17
review_note: "2026-12-17 자기 검토와 지휘자 확인. 축약판의 출처 문장과 전사 증명의 경우 나누기, 반례의 A 가 빈 경우를 확인"
---

:::statement
단체 복합체, $V(K)$, $K^{(p)}$는 [[abstract-simplicial-complex|단체 복합체]]의 것이고, 부분 복합체와 두 복합체의 합집합·교집합은 [[subcomplex-and-skeleton|부분 복합체와 뼈대]]의 것이며, 연결된 복합체는 [[graph-of-a-simplicial-complex|단체 복합체의 그래프와 연결]]의 것이다. $R$는 [[module|가군]]의 뜻에서 단위원을 갖는 가환환이고, 영가군은 그 항목의 것, $R$-준동형, 동형사상, 영 준동형은 [[module-homomorphism|가군 준동형과 동형사상]]의 것, $\operatorname{Ker}$, $\operatorname{Ran}$은 [[kernel-and-image-of-module-homomorphism|가군 준동형의 핵과 상]]의 것, 두 가군의 직합 $M \oplus M'$과 그 원소 $(x, y)$는 [[direct-sum-of-modules|가군의 유한 직합]]의 것이다. 영으로 넓히기 $j_{Y,X}$는 [[free-module-on-a-finite-set|유한집합 위의 자유 가군]]의 것, $C_p(K; R)$와 $e_\sigma$는 [[chain-group|사슬군]]의 것, $\partial^K_p$는 [[boundary-map|경계 사상]]의 것, $Z_p(K; R)$, $B_p(K; R)$는 [[cycles-and-boundaries|순환과 경계]]의 것, $H_p(K; R)$는 [[simplicial-homology|단체 호몰로지]]의 것이다. 사슬 복합체 $C(K; R)$는 [[chain-map-of-a-simplicial-map|단체 사상이 유도하는 사슬 사상]]의 것, 사슬 복합체의 직합과 동형사상 $\theta^{C,D}_p$는 [[chain-complex|R-가군의 사슬 복합체와 그 호몰로지]]의 것, 사슬 사상과 유도 사상 $H_p(f)$는 [[chain-map-and-induced-map|사슬 사상과 유도 사상]]의 것이다. 완전하다는 것은 [[exact-sequence-of-modules|가군의 완전열과 짧은 완전열]]의 것, 사슬 복합체의 짧은 완전열은 [[short-exact-sequence-of-chain-complexes|사슬 복합체의 짧은 완전열]]의 것, 연결 준동형은 [[long-exact-homology-sequence|긴 완전열과 연결 준동형]]의 것이다. 첨가 사상 $\varepsilon^K$와 축약 호몰로지 $\tilde{H}_p(K; R)$는 [[augmentation-and-reduced-homology|첨가 사상과 축약 호몰로지]]의 것이다.

**포함의 사슬 사상.** $L$이 단체 복합체 $M$의 부분 복합체이면, 모든 정수 $p$에서 $p$번째 값이 $j_{L^{(p)}, M^{(p)}} : C_p(L; R) \to C_p(M; R)$인 사슬 사상 $C(L; R) \to C(M; R)$를 $j^{L,M}$로 쓴다(이것이 사슬 사상이라는 것은 아래 증명의 첫 문단). 그러면 모든 $z \in Z_p(L; R)$에서 $H_p(j^{L,M})(z + B_p(L; R)) = j_{L^{(p)}, M^{(p)}}(z) + B_p(M; R)$이다.

**마이어–비토리스 완전열.** $K_1$, $K_2$가 단체 복합체이고
$$
K = K_1 \cup K_2, \qquad A = K_1 \cap K_2
$$
라 하자. 부분 복합체와 뼈대의 (2)에 의해 $K$, $A$는 단체 복합체이고, $A$는 $K_1$과 $K_2$의 부분 복합체, $K_1$과 $K_2$는 $K$의 부분 복합체이다. 정수 $p$마다 함수
$$
\begin{aligned}
&\varphi_p : C_p(A; R) \\
&\qquad \to C_p(K_1; R) \oplus C_p(K_2; R), \\
&\psi_p : C_p(K_1; R) \oplus C_p(K_2; R) \\
&\qquad \to C_p(K; R)
\end{aligned}
$$
를 각 $c$, $(d, e)$에서
$$
\begin{aligned}
\varphi_p(c) &= \bigl(j_{A^{(p)}, K_1^{(p)}}(c), \\
&\qquad -j_{A^{(p)}, K_2^{(p)}}(c)\bigr), \\
\psi_p(d, e) &= j_{K_1^{(p)}, K^{(p)}}(d) \\
&\qquad + j_{K_2^{(p)}, K^{(p)}}(e)
\end{aligned}
$$
로 정하고, $\varphi = (\varphi_p)_{p \in \mathbb{Z}}$, $\psi = (\psi_p)_{p \in \mathbb{Z}}$로 쓴다. 또 정수 $p$마다 함수
$$
\begin{aligned}
&\mu_p : H_p(A; R) \\
&\qquad \to H_p(K_1; R) \oplus H_p(K_2; R), \\
&\nu_p : H_p(K_1; R) \oplus H_p(K_2; R) \\
&\qquad \to H_p(K; R)
\end{aligned}
$$
를 각 $\xi$, $(\xi_1, \xi_2)$에서
$$
\begin{aligned}
\mu_p(\xi) &= \bigl(H_p(j^{A,K_1})(\xi), \\
&\qquad -H_p(j^{A,K_2})(\xi)\bigr), \\
\nu_p(\xi_1, \xi_2) &= H_p(j^{K_1,K})(\xi_1) \\
&\qquad + H_p(j^{K_2,K})(\xi_2)
\end{aligned}
$$
로 정한다. 다음이 성립한다. 아래에서 $p$는 정수이다.

1. (사슬 복합체의 짧은 완전열) $\varphi : C(A; R) \to C(K_1; R) \oplus C(K_2; R)$와 $\psi : C(K_1; R) \oplus C(K_2; R) \to C(K; R)$는 사슬 사상이고
   $$
   \begin{gathered}
   0 \to C(A; R) \xrightarrow{\ \varphi\ } {} \\
   C(K_1; R) \oplus C(K_2; R) \\
   \xrightarrow{\ \psi\ } C(K; R) \to 0
   \end{gathered}
   $$
   은 사슬 복합체의 짧은 완전열이다.
2. (마이어–비토리스 완전열) $\mu_p$와 $\nu_p$는 $R$-준동형이다. (1)의 짧은 완전열의 $p$번째 연결 준동형을 $\delta_p$라 하면, 단체 사상이 유도하는 사슬 사상의 (1)에 의해 $\delta_p$는 $R$-준동형 $H_p(K; R) \to H_{p-1}(A; R)$이고,
   $$
   \begin{gathered}
   \cdots \to H_p(A; R) \xrightarrow{\ \mu_p\ } {} \\
   H_p(K_1; R) \oplus H_p(K_2; R) \\
   \xrightarrow{\ \nu_p\ } H_p(K; R) \\
   \xrightarrow{\ \delta_p\ } H_{p-1}(A; R) \\
   \xrightarrow{\ \mu_{p-1}\ } \cdots
   \end{gathered}
   $$
   은 모든 자리에서 완전하다. 곧 모든 정수 $p$에서 $\operatorname{Ran} \mu_p = \operatorname{Ker} \nu_p$, $\operatorname{Ran} \nu_p = \operatorname{Ker} \delta_p$, $\operatorname{Ran} \delta_p = \operatorname{Ker} \mu_{p-1}$이다. 이 열을 $(K_1, K_2)$의 **마이어–비토리스 완전열**(Mayer–Vietoris sequence)이라 한다.
3. (연결 준동형의 값) $z \in Z_p(K; R)$라 하자. $\psi_p(d, e) = z$인 $d \in C_p(K_1; R)$, $e \in C_p(K_2; R)$가 있다. 그런 $(d, e)$마다 $j_{A^{(p-1)}, K_1^{(p-1)}}(a) = \partial^{K_1}_p(d)$인 $a \in C_{p-1}(A; R)$가 정확히 하나 있고, 이 $a$는 $Z_{p-1}(A; R)$에 들며 $j_{A^{(p-1)}, K_2^{(p-1)}}(a) = -\partial^{K_2}_p(e)$이고
   $$
   \begin{aligned}
   &\delta_p\bigl(z + B_p(K; R)\bigr) \\
   &\quad = a + B_{p-1}(A; R)
   \end{aligned}
   $$
   이다.
4. (축약판) $A$가 빈 복합체가 아니라 하자. 그러면 $K_1$, $K_2$, $K$도 빈 복합체가 아니다.
   - (i) $\operatorname{Ran} \delta_1 \subseteq \tilde{H}_0(A; R)$이다. $\mu_0$은 $\tilde{H}_0(A; R)$의 원소를 $\tilde{H}_0(K_1; R) \oplus \tilde{H}_0(K_2; R)$의 원소로 보내고, $\nu_0$은 $\tilde{H}_0(K_1; R) \oplus \tilde{H}_0(K_2; R)$의 원소를 $\tilde{H}_0(K; R)$의 원소로 보낸다. 공역을 $\tilde{H}_0(A; R)$로 선언한 $\delta_1$을 $\tilde{\delta}_1$, 정의역과 공역을 이 축약 호몰로지들로 제한한 $\mu_0$, $\nu_0$을 $\tilde{\mu}_0$, $\tilde{\nu}_0$으로 쓰면 이들은 $R$-준동형이다.
   - (ii) 다음 열은 완전하다.
     $$
     \begin{gathered}
     H_1(K_1; R) \oplus H_1(K_2; R) \\
     \xrightarrow{\ \nu_1\ } H_1(K; R) \\
     \xrightarrow{\ \tilde{\delta}_1\ } \tilde{H}_0(A; R) \\
     \xrightarrow{\ \tilde{\mu}_0\ } {} \\
     \tilde{H}_0(K_1; R) \oplus \tilde{H}_0(K_2; R) \\
     \xrightarrow{\ \tilde{\nu}_0\ } \tilde{H}_0(K; R) \to 0
     \end{gathered}
     $$
     특히 $\tilde{\nu}_0$은 전사이다.
   - (iii) $A$가 연결된 복합체이면 $\mu_0$은 단사이고, $\nu_1$은 전사이며, $\tilde{\nu}_0$은 동형사상이다.
   - (iv) $H_1(K_1; R)$, $H_1(K_2; R)$, $\tilde{H}_0(K_1; R)$, $\tilde{H}_0(K_2; R)$가 모두 영가군이면 $\tilde{\delta}_1 : H_1(K; R) \to \tilde{H}_0(A; R)$는 동형사상이다.
5. (호몰로지가 사라질 때)
   - (i) $H_p(K_1; R)$와 $H_p(K_2; R)$가 영가군이면 $\delta_p$는 단사이고 $\operatorname{Ran} \delta_p = \operatorname{Ker} \mu_{p-1}$이다. 따라서 $H_p(K; R) \cong \operatorname{Ker} \mu_{p-1}$이다.
   - (ii) $\mu_{p-1}$이 단사이면 $\nu_p$는 전사이고, 함수
     $$
     \begin{aligned}
     &\bigl(H_p(K_1; R) \oplus H_p(K_2; R)\bigr) \\
     &\qquad / \operatorname{Ran} \mu_p \\
     &\qquad \to H_p(K; R)
     \end{aligned}
     $$
     로서 모든 $x$에서 $x + \operatorname{Ran} \mu_p$를 $\nu_p(x)$로 보내는 것이 정확히 하나 있고, 그것은 동형사상이다.
   - (iii) $H_p(A; R)$와 $H_{p-1}(A; R)$가 영가군이면 $\nu_p$는 동형사상이다.
   - (iv) $H_p(K_1; R)$, $H_p(K_2; R)$, $H_{p-1}(K_1; R)$, $H_{p-1}(K_2; R)$가 모두 영가군이면 $\delta_p$는 동형사상이다.
:::

:::english
Let $R$ be a commutative ring with unity in the sense of the entry on modules. Simplicial complexes, $V(K)$ and $K^{(p)}$ are those of the entry on simplicial complexes; subcomplexes and the union and intersection of two complexes are those of the entry on subcomplexes and skeleta; connected complexes are those of the entry on the graph of a simplicial complex. Zero modules, $R$-homomorphisms, isomorphisms, zero homomorphisms, $\operatorname{Ker}$, $\operatorname{Ran}$ and the direct sum $M \oplus M'$ with elements $(x, y)$ are those of the module entries. Extension by zero $j_{Y,X}$, $C_p(K; R)$, $e_\sigma$, $\partial^K_p$, $Z_p(K; R)$, $B_p(K; R)$, $H_p(K; R)$, the chain complex $C(K; R)$, direct sums of chain complexes with the isomorphism $\theta^{C,D}_p$, chain maps and induced maps $H_p(f)$, exactness, short exact sequences of chain complexes, connecting homomorphisms, the augmentation $\varepsilon^K$ and reduced homology $\tilde{H}_p(K; R)$ are those of the corresponding entries.

**Chain map of an inclusion.** If $L$ is a subcomplex of a simplicial complex $M$, write $j^{L,M}$ for the chain map $C(L; R) \to C(M; R)$ whose $p$-th value is $j_{L^{(p)}, M^{(p)}} : C_p(L; R) \to C_p(M; R)$ for every integer $p$ (that it is a chain map is the first paragraph of the proof below). Then $H_p(j^{L,M})(z + B_p(L; R)) = j_{L^{(p)}, M^{(p)}}(z) + B_p(M; R)$ for every $z \in Z_p(L; R)$.

**The Mayer–Vietoris sequence.** Let $K_1$, $K_2$ be simplicial complexes and
$$
K = K_1 \cup K_2, \qquad A = K_1 \cap K_2.
$$
By (2) of the entry on subcomplexes and skeleta, $K$ and $A$ are simplicial complexes, $A$ is a subcomplex of $K_1$ and of $K_2$, and $K_1$, $K_2$ are subcomplexes of $K$. For each integer $p$ define functions
$$
\begin{aligned}
&\varphi_p : C_p(A; R) \\
&\qquad \to C_p(K_1; R) \oplus C_p(K_2; R), \\
&\psi_p : C_p(K_1; R) \oplus C_p(K_2; R) \\
&\qquad \to C_p(K; R)
\end{aligned}
$$
by
$$
\begin{aligned}
\varphi_p(c) &= \bigl(j_{A^{(p)}, K_1^{(p)}}(c), \\
&\qquad -j_{A^{(p)}, K_2^{(p)}}(c)\bigr), \\
\psi_p(d, e) &= j_{K_1^{(p)}, K^{(p)}}(d) \\
&\qquad + j_{K_2^{(p)}, K^{(p)}}(e),
\end{aligned}
$$
and write $\varphi = (\varphi_p)_{p \in \mathbb{Z}}$, $\psi = (\psi_p)_{p \in \mathbb{Z}}$. Also for each integer $p$ define functions
$$
\begin{aligned}
&\mu_p : H_p(A; R) \\
&\qquad \to H_p(K_1; R) \oplus H_p(K_2; R), \\
&\nu_p : H_p(K_1; R) \oplus H_p(K_2; R) \\
&\qquad \to H_p(K; R)
\end{aligned}
$$
by
$$
\begin{aligned}
\mu_p(\xi) &= \bigl(H_p(j^{A,K_1})(\xi), \\
&\qquad -H_p(j^{A,K_2})(\xi)\bigr), \\
\nu_p(\xi_1, \xi_2) &= H_p(j^{K_1,K})(\xi_1) \\
&\qquad + H_p(j^{K_2,K})(\xi_2).
\end{aligned}
$$
Then the following hold, where $p$ is an integer.

1. (A short exact sequence of chain complexes) $\varphi : C(A; R) \to C(K_1; R) \oplus C(K_2; R)$ and $\psi : C(K_1; R) \oplus C(K_2; R) \to C(K; R)$ are chain maps, and
   $$
   \begin{gathered}
   0 \to C(A; R) \xrightarrow{\ \varphi\ } {} \\
   C(K_1; R) \oplus C(K_2; R) \\
   \xrightarrow{\ \psi\ } C(K; R) \to 0
   \end{gathered}
   $$
   is a short exact sequence of chain complexes.
2. (The Mayer–Vietoris sequence) $\mu_p$ and $\nu_p$ are $R$-homomorphisms. If $\delta_p$ denotes the $p$-th connecting homomorphism of the short exact sequence in (1), then by (1) of the entry on chain maps of simplicial maps, $\delta_p$ is an $R$-homomorphism $H_p(K; R) \to H_{p-1}(A; R)$, and
   $$
   \begin{gathered}
   \cdots \to H_p(A; R) \xrightarrow{\ \mu_p\ } {} \\
   H_p(K_1; R) \oplus H_p(K_2; R) \\
   \xrightarrow{\ \nu_p\ } H_p(K; R) \\
   \xrightarrow{\ \delta_p\ } H_{p-1}(A; R) \\
   \xrightarrow{\ \mu_{p-1}\ } \cdots
   \end{gathered}
   $$
   is exact at every place; that is, for every integer $p$ we have $\operatorname{Ran} \mu_p = \operatorname{Ker} \nu_p$, $\operatorname{Ran} \nu_p = \operatorname{Ker} \delta_p$ and $\operatorname{Ran} \delta_p = \operatorname{Ker} \mu_{p-1}$. This is called the **Mayer–Vietoris sequence** of $(K_1, K_2)$.
3. (The value of the connecting homomorphism) Let $z \in Z_p(K; R)$. There are $d \in C_p(K_1; R)$ and $e \in C_p(K_2; R)$ with $\psi_p(d, e) = z$. For each such $(d, e)$ there is exactly one $a \in C_{p-1}(A; R)$ with $j_{A^{(p-1)}, K_1^{(p-1)}}(a) = \partial^{K_1}_p(d)$; this $a$ lies in $Z_{p-1}(A; R)$, satisfies $j_{A^{(p-1)}, K_2^{(p-1)}}(a) = -\partial^{K_2}_p(e)$, and
   $$
   \begin{aligned}
   &\delta_p\bigl(z + B_p(K; R)\bigr) \\
   &\quad = a + B_{p-1}(A; R).
   \end{aligned}
   $$
4. (The reduced version) Suppose $A$ is not the empty complex. Then neither are $K_1$, $K_2$, $K$.
   - (i) $\operatorname{Ran} \delta_1 \subseteq \tilde{H}_0(A; R)$. $\mu_0$ sends elements of $\tilde{H}_0(A; R)$ into $\tilde{H}_0(K_1; R) \oplus \tilde{H}_0(K_2; R)$, and $\nu_0$ sends elements of $\tilde{H}_0(K_1; R) \oplus \tilde{H}_0(K_2; R)$ into $\tilde{H}_0(K; R)$. Writing $\tilde{\delta}_1$ for $\delta_1$ with codomain declared to be $\tilde{H}_0(A; R)$, and $\tilde{\mu}_0$, $\tilde{\nu}_0$ for $\mu_0$, $\nu_0$ restricted to these reduced homology modules in domain and codomain, these are $R$-homomorphisms.
   - (ii) The sequence
     $$
     \begin{gathered}
     H_1(K_1; R) \oplus H_1(K_2; R) \\
     \xrightarrow{\ \nu_1\ } H_1(K; R) \\
     \xrightarrow{\ \tilde{\delta}_1\ } \tilde{H}_0(A; R) \\
     \xrightarrow{\ \tilde{\mu}_0\ } {} \\
     \tilde{H}_0(K_1; R) \oplus \tilde{H}_0(K_2; R) \\
     \xrightarrow{\ \tilde{\nu}_0\ } \tilde{H}_0(K; R) \to 0
     \end{gathered}
     $$
     is exact. In particular $\tilde{\nu}_0$ is surjective.
   - (iii) If $A$ is a connected complex, then $\mu_0$ is injective, $\nu_1$ is surjective and $\tilde{\nu}_0$ is an isomorphism.
   - (iv) If $H_1(K_1; R)$, $H_1(K_2; R)$, $\tilde{H}_0(K_1; R)$ and $\tilde{H}_0(K_2; R)$ are all zero modules, then $\tilde{\delta}_1 : H_1(K; R) \to \tilde{H}_0(A; R)$ is an isomorphism.
5. (When homology vanishes)
   - (i) If $H_p(K_1; R)$ and $H_p(K_2; R)$ are zero modules, then $\delta_p$ is injective and $\operatorname{Ran} \delta_p = \operatorname{Ker} \mu_{p-1}$. Hence $H_p(K; R) \cong \operatorname{Ker} \mu_{p-1}$.
   - (ii) If $\mu_{p-1}$ is injective, then $\nu_p$ is surjective, and there is exactly one function
     $$
     \begin{aligned}
     &\bigl(H_p(K_1; R) \oplus H_p(K_2; R)\bigr) \\
     &\qquad / \operatorname{Ran} \mu_p \\
     &\qquad \to H_p(K; R)
     \end{aligned}
     $$
     sending $x + \operatorname{Ran} \mu_p$ to $\nu_p(x)$ for every $x$; it is an isomorphism.
   - (iii) If $H_p(A; R)$ and $H_{p-1}(A; R)$ are zero modules, then $\nu_p$ is an isomorphism.
   - (iv) If $H_p(K_1; R)$, $H_p(K_2; R)$, $H_{p-1}(K_1; R)$ and $H_{p-1}(K_2; R)$ are all zero modules, then $\delta_p$ is an isomorphism.
:::

## 직관

복합체 $K$를 두 부분 복합체 $K_1$, $K_2$로 덮으면, $K$의 사슬은 $K_1$ 쪽 사슬과 $K_2$ 쪽 사슬의 합으로 쓸 수 있고, 그렇게 쓰는 방법은 겹치는 부분 $A$의 사슬만큼 다를 수 있습니다. $A$의 사슬 $c$를 한쪽에는 $c$로, 다른 쪽에는 $-c$로 넣은 쌍은 합이 $0$이 되어 이 "다르게 쓰는 방법"을 정확히 나타냅니다((1)). 그래서 사슬 수준에서 $0 \to C(A) \to C(K_1) \oplus C(K_2) \to C(K) \to 0$이 짧은 완전열이 되고, 긴 완전열을 쓰면 $K$의 호몰로지를 두 조각과 겹치는 부분의 호몰로지로 계산할 수 있습니다.

연결 준동형은 $K$의 순환 $z$를 두 쪽의 사슬 $d$, $e$로 나눴을 때 생기는 "이음매"입니다((3)). $d$와 $e$는 각각 순환이 아닐 수 있지만 그 경계는 서로 상쇄되어야 하므로, $d$의 경계는 $A$ 안에 놓인 순환입니다. 예컨대 삼각형의 둘레를 두 꼭짓점에서 잘라 두 조각으로 나누면 이음매는 그 두 꼭짓점의 차이이고, 이것이 둘레의 $1$차 호몰로지를 $A$의 $0$차 호몰로지 쪽에서 본 모습입니다(아래 예시).

축약판((4))은 차원 $0$에서 열을 $\tilde{H}_0$로 끝냅니다. 이것은 $A$가 빈 복합체가 아닐 때만 진술합니다. 빈 복합체에는 축약 호몰로지를 두지 않고, 증명에서 끝의 전사를 보일 때 $A$의 꼭짓점 하나를 두 조각의 $0$-사슬에 반대 부호로 더해 첨가 사상의 값을 맞추기 때문입니다. $A$가 빈 복합체이면 끝이 전사가 아니게 되는 예가 실제로 있습니다(아래 반례).

## 증명

:::idea
사슬 수준의 짧은 완전열((1))은 단체마다 값을 나눠 보면 되고, 나머지는 [[long-exact-homology-sequence|긴 완전열과 연결 준동형]]을 이 짧은 완전열에 쓴 다음, 가운데 사슬 복합체의 호몰로지를 동형사상 $\theta_p$로 두 호몰로지의 직합으로 옮긴 것이다. 축약판은 첨가 사상이 포함과 맞는다는 것($\varepsilon^M \circ j = \varepsilon^L$)으로 열을 축약 호몰로지 안으로 제한하고, 끝의 전사만 $A$의 꼭짓점 하나로 따로 보인다.
:::

:::hint
$\psi_p$의 전사: $c \in C_p(K; R)$에서 $d$는 $c$를 $K_1^{(p)}$로 제한한 것, $e$는 $K_2^{(p)}$의 단체 가운데 $A^{(p)}$에 들지 않는 것에서만 $c$의 값을 갖고 $A^{(p)}$에서 $0$인 것으로 둔다. $\operatorname{Ker} \psi_p$: $\psi_p(d, e) = 0$이면 $d$는 $K_1^{(p)} - A^{(p)}$에서, $e$는 $K_2^{(p)} - A^{(p)}$에서 $0$이다.
:::

:::proof
**사슬 사상 $j^{L,M}$.** $L$이 $M$의 부분 복합체이고 $\iota : V(L) \to V(M)$가 포함 함수이면 [[chain-map-of-a-simplicial-map|단체 사상이 유도하는 사슬 사상]]의 (6)의 (i)에 의해 $\iota$는 단체 사상이고 모든 $p$에서 $(\iota_\#)_p = j_{L^{(p)}, M^{(p)}}$이므로, $j^{L,M} = \iota_\#$이다. 같은 항목의 (4)에 의해 이것은 사슬 사상 $C(L; R) \to C(M; R)$이고, 유도 사상의 값은 [[chain-map-and-induced-map|사슬 사상과 유도 사상]]의 (2)의 식이다. 같은 항목의 (4)의 (ii)에 의해 $-j^{L,M}$도 사슬 사상이고 $H_p(-j^{L,M}) = -H_p(j^{L,M})$이다. 또 단체 사상이 유도하는 사슬 사상의 (1)에 의해 $C(L; R)$의 $Z_p$, $B_p$, $H_p$는 $Z_p(L; R)$, $B_p(L; R)$, $H_p(L; R)$와 같다. 아래에서 $j_{L^{(p)}, M^{(p)}}$를 값마다 쓸 때는 [[free-module-on-a-finite-set|유한집합 위의 자유 가군]]의 정의에 따라 $j_{L^{(p)}, M^{(p)}}(f)$가 $L^{(p)}$의 단체에서 $f$의 값, $M^{(p)} - L^{(p)}$의 단체에서 $0$인 함수라는 것을 쓴다. [[subcomplex-and-skeleton|부분 복합체와 뼈대]]의 (2)에 의해 $K^{(p)} = K_1^{(p)} \cup K_2^{(p)}$이고 $A^{(p)} = K_1^{(p)} \cap K_2^{(p)}$이다.

**1의 증명.** $\varphi$는 [[chain-map-and-induced-map|사슬 사상과 유도 사상]]의 (7)의 (i)을 사슬 사상 $j^{A,K_1}$과 $-j^{A,K_2}$에 쓴 $u$이고, $\psi$는 같은 번호의 (ii)를 $j^{K_1,K}$와 $j^{K_2,K}$에 쓴 $v$이므로 둘 다 사슬 사상이다. [[short-exact-sequence-of-chain-complexes|사슬 복합체의 짧은 완전열]]의 (1)에 의해 모든 $p$에서 $\varphi_p$가 단사이고 $\psi_p$가 전사이며 $\operatorname{Ran} \varphi_p = \operatorname{Ker} \psi_p$임을 보이면 된다.

($\varphi_p$는 단사) $\varphi_p(c) = \varphi_p(c')$이면 첫 성분에서 $j_{A^{(p)}, K_1^{(p)}}(c) = j_{A^{(p)}, K_1^{(p)}}(c')$이고, 유한집합 위의 자유 가군의 (7)의 (i)에 의해 $j$는 단사이므로 $c = c'$이다.

($\psi_p$는 전사) $c \in C_p(K; R)$라 하자. $d : K_1^{(p)} \to R$를 $d(\sigma) = c(\sigma)$로, $e : K_2^{(p)} \to R$를 $\sigma \in A^{(p)}$이면 $e(\sigma) = 0$, $\sigma \in K_2^{(p)} - A^{(p)}$이면 $e(\sigma) = c(\sigma)$로 정한다. $\sigma \in K^{(p)}$에서 $\psi_p(d, e)$의 값을 보자. $\sigma \in K_1^{(p)}$이면 첫 항의 값은 $c(\sigma)$이고, 둘째 항의 값은 $\sigma \in K_2^{(p)}$이면 $\sigma \in A^{(p)}$이므로 $e(\sigma) = 0$, $\sigma \notin K_2^{(p)}$이면 $0$이다. $\sigma \notin K_1^{(p)}$이면 $\sigma \in K_2^{(p)} - A^{(p)}$이므로 첫 항의 값은 $0$, 둘째 항의 값은 $c(\sigma)$이다. 어느 경우나 값은 $c(\sigma)$이므로 $\psi_p(d, e) = c$이다.

($\operatorname{Ran} \varphi_p \subseteq \operatorname{Ker} \psi_p$) [[chain-group|사슬군]]의 (5)의 합성 공식에 의해 $j_{K_1^{(p)}, K^{(p)}} \circ j_{A^{(p)}, K_1^{(p)}}$와 $j_{K_2^{(p)}, K^{(p)}} \circ j_{A^{(p)}, K_2^{(p)}}$는 둘 다 $j_{A^{(p)}, K^{(p)}}$이다. $j_{K_2^{(p)}, K^{(p)}}$가 $R$-준동형이므로
$$
\begin{aligned}
&\psi_p\bigl(\varphi_p(c)\bigr) \\
&\quad = j_{A^{(p)}, K^{(p)}}(c) - j_{A^{(p)}, K^{(p)}}(c) \\
&\quad = 0
\end{aligned}
$$
이다.

($\operatorname{Ker} \psi_p \subseteq \operatorname{Ran} \varphi_p$) $\psi_p(d, e) = 0$이라 하자. $\sigma \in K_1^{(p)} - A^{(p)}$이면 $\sigma \notin K_2^{(p)}$이므로 $\sigma$에서 $\psi_p(d, e)$의 값은 $d(\sigma)$이고, 따라서 $d(\sigma) = 0$이다. 같은 이유로 $\sigma \in K_2^{(p)} - A^{(p)}$이면 $e(\sigma) = 0$이다. $\sigma \in A^{(p)}$이면 $\sigma$에서의 값은 $d(\sigma) + e(\sigma) = 0$이다. $a : A^{(p)} \to R$를 $a(\sigma) = d(\sigma)$로 정하면, $j_{A^{(p)}, K_1^{(p)}}(a)$와 $d$는 $A^{(p)}$에서 값이 같고 $K_1^{(p)} - A^{(p)}$에서 둘 다 $0$이므로 같다. 또 $-j_{A^{(p)}, K_2^{(p)}}(a)$와 $e$는 $A^{(p)}$에서 $-d(\sigma) = e(\sigma)$로 값이 같고 $K_2^{(p)} - A^{(p)}$에서 둘 다 $0$이므로 같다. 따라서 $\varphi_p(a) = (d, e)$이다.

**2의 증명.** $\theta_p = \theta^{C(K_1; R), C(K_2; R)}_p$라 하자([[chain-complex|사슬 복합체]]의 (5)의 (ii)에 의해 동형사상 $H_p(C(K_1; R) \oplus C(K_2; R)) \to H_p(K_1; R) \oplus H_p(K_2; R)$이다). 사슬 사상과 유도 사상의 (7)의 (i)과 (4)의 (ii)에 의해 모든 $\xi \in H_p(A; R)$에서
$$
\begin{aligned}
&\theta_p\bigl(H_p(\varphi)(\xi)\bigr) \\
&\quad = \bigl(H_p(j^{A,K_1})(\xi), \\
&\qquad\quad -H_p(j^{A,K_2})(\xi)\bigr) \\
&\quad = \mu_p(\xi)
\end{aligned}
$$
이므로 $\mu_p = \theta_p \circ H_p(\varphi)$이다. 같은 항목의 (7)의 (ii)에 의해 모든 $(\xi_1, \xi_2)$에서 $H_p(\psi)(\theta_p^{-1}(\xi_1, \xi_2)) = \nu_p(\xi_1, \xi_2)$이므로 $\nu_p = H_p(\psi) \circ \theta_p^{-1}$이다. [[module-homomorphism|가군 준동형과 동형사상]]의 (3)과 (4)의 (i)에 의해 $\mu_p$, $\nu_p$는 $R$-준동형이다.

(1)의 짧은 완전열에 [[long-exact-homology-sequence|긴 완전열과 연결 준동형]]을 쓴다. [[exact-sequence-of-modules|가군의 완전열과 짧은 완전열]]의 (5)를 다음과 같이 쓴다.

- 긴 완전열의 (2)에 의해 $H_p(A; R) \xrightarrow{H_p(\varphi)} H_p(C(K_1; R) \oplus C(K_2; R)) \xrightarrow{H_p(\psi)} H_p(K; R)$는 가운데에서 완전하다. $\alpha$와 $\gamma$를 항등함수, 가운데의 동형사상을 $\theta_p$로 두면 $H_p(A; R) \xrightarrow{\mu_p} H_p(K_1; R) \oplus H_p(K_2; R) \xrightarrow{\nu_p} H_p(K; R)$가 가운데에서 완전하다.
- 긴 완전열의 (3)에 의해 $H_p(C(K_1; R) \oplus C(K_2; R)) \xrightarrow{H_p(\psi)} H_p(K; R) \xrightarrow{\delta_p} H_{p-1}(A; R)$는 가운데에서 완전하다. $\alpha = \theta_p^{-1}$(전사), 가운데의 동형사상과 $\gamma$를 항등함수로 두면 $\nu_p$와 $\delta_p$의 열이 $H_p(K; R)$에서 완전하다.
- 긴 완전열의 (4)에 의해 $H_p(K; R) \xrightarrow{\delta_p} H_{p-1}(A; R) \xrightarrow{H_{p-1}(\varphi)} H_{p-1}(C(K_1; R) \oplus C(K_2; R))$는 가운데에서 완전하다. $\alpha$와 가운데의 동형사상을 항등함수, $\gamma = \theta_{p-1}$(단사)로 두면 $\delta_p$와 $\mu_{p-1}$의 열이 $H_{p-1}(A; R)$에서 완전하다.

**3의 증명.** (1)에 의해 $\psi_p$가 전사이므로 $\psi_p(d, e) = z$인 $(d, e)$가 있다. 그런 $(d, e)$를 잡자. 사슬 복합체의 직합의 경계 사상은 성분마다 경계를 취하므로([[chain-complex|사슬 복합체]]의 (5)) $C(K_1; R) \oplus C(K_2; R)$의 $p$번째 경계 사상은 $(d, e)$를 $(\partial^{K_1}_p(d), \partial^{K_2}_p(e))$로 보낸다. 긴 완전열의 (1)의 (i)에 의해 $\varphi_{p-1}(a) = (\partial^{K_1}_p(d), \partial^{K_2}_p(e))$인 $a \in C_{p-1}(A; R)$가 정확히 하나 있고, $a \in Z_{p-1}(A; R)$이며, $((d, e), a)$는 $z$의 연결 쌍이므로 $\delta_p(z + B_p(K; R)) = a + B_{p-1}(A; R)$이다. $\varphi_{p-1}(a) = (\partial^{K_1}_p(d), \partial^{K_2}_p(e))$는 성분으로 보면 $j_{A^{(p-1)}, K_1^{(p-1)}}(a) = \partial^{K_1}_p(d)$이고 $-j_{A^{(p-1)}, K_2^{(p-1)}}(a) = \partial^{K_2}_p(e)$라는 것이다. 거꾸로 $a' \in C_{p-1}(A; R)$가 $j_{A^{(p-1)}, K_1^{(p-1)}}(a') = \partial^{K_1}_p(d)$를 만족하면 $j$가 단사이므로 $a' = a$이다. 따라서 진술의 $a$는 정확히 하나이고 위의 $a$와 같다.

**4의 증명.** $A \ne \emptyset$이면 $A$의 단체 $\sigma$가 있고, $\sigma$는 공집합이 아니므로 $v \in \sigma$가 있으며, [[abstract-simplicial-complex|단체 복합체]]의 정의의 (ii)에 의해 $\{v\} \in A$, 곧 $v \in V(A)$이다. $A \subseteq K_1 \subseteq K$, $A \subseteq K_2$이므로 $K_1$, $K_2$, $K$도 빈 복합체가 아니다. 아래에서 이 $v$를 쓴다.

먼저 $L$이 $M$의 부분 복합체이면 $\varepsilon^M \circ j_{L^{(0)}, M^{(0)}} = \varepsilon^L$이다. 두 함수는 모두 $C_0(L; R)$에서 $R$로의 $R$-준동형이고, 모든 $\sigma \in L^{(0)}$에서 사슬군의 (5)에 의해 $j_{L^{(0)}, M^{(0)}}(e_\sigma) = e_\sigma$이므로 둘 다 $e_\sigma$를 $1$로 보낸다. 사슬군의 (4)에 의해 둘은 같다. 또 [[augmentation-and-reduced-homology|첨가 사상과 축약 호몰로지]]의 (1)의 (ii)에 의해, 빈 복합체가 아닌 $M$과 $c \in C_0(M; R)$에서 $c + B_0(M; R) \in \tilde{H}_0(M; R)$인 것은 정확히 $\varepsilon^M(c) = 0$일 때이고, [[simplicial-homology|단체 호몰로지]]의 (5)에 의해 $H_0(M; R)$의 모든 원소는 이런 $c + B_0(M; R)$ 꼴이다.

(i) $\xi \in H_1(K; R)$라 하자. 단체 호몰로지의 (1)에 의해 $\xi = z + B_1(K; R)$인 $z \in Z_1(K; R)$가 있다. (3)의 $(d, e)$와 $a$를 잡으면 $\delta_1(\xi) = a + B_0(A; R)$이고, 첨가 사상과 축약 호몰로지의 (1)에 의해 $\varepsilon^{K_1} \circ \partial^{K_1}_1$은 영 준동형이므로
$$
\begin{aligned}
\varepsilon^A(a) &= \varepsilon^{K_1}\bigl(j_{A^{(0)}, K_1^{(0)}}(a)\bigr) \\
&= \varepsilon^{K_1}\bigl(\partial^{K_1}_1(d)\bigr) = 0
\end{aligned}
$$
이다. 따라서 $\delta_1(\xi) \in \tilde{H}_0(A; R)$이다. $c \in C_0(A; R)$이고 $\varepsilon^A(c) = 0$이면 $\varepsilon^{K_i}(\pm j_{A^{(0)}, K_i^{(0)}}(c)) = \pm \varepsilon^A(c) = 0$($i = 1, 2$)이므로 $\mu_0(c + B_0(A; R))$의 두 성분은 축약 호몰로지에 든다. $d \in C_0(K_1; R)$, $e \in C_0(K_2; R)$이고 $\varepsilon^{K_1}(d) = \varepsilon^{K_2}(e) = 0$이면
$$
\begin{aligned}
&\varepsilon^K\bigl(j_{K_1^{(0)}, K^{(0)}}(d) + j_{K_2^{(0)}, K^{(0)}}(e)\bigr) \\
&\quad = \varepsilon^{K_1}(d) + \varepsilon^{K_2}(e) = 0
\end{aligned}
$$
이므로 $\nu_0(d + B_0(K_1; R), e + B_0(K_2; R))$는 $\tilde{H}_0(K; R)$에 든다. 첨가 사상과 축약 호몰로지의 (1)의 (ii)에 의해 $\tilde{H}_0$들은 $H_0$들의 부분가군이고, [[direct-sum-of-modules|가군의 유한 직합]]의 (7)에 의해 $\tilde{H}_0(K_1; R) \oplus \tilde{H}_0(K_2; R)$는 $H_0(K_1; R) \oplus H_0(K_2; R)$의 부분가군이다. 가군 준동형과 동형사상의 (5)의 (i), (ii)에 의해 $\tilde{\delta}_1$, $\tilde{\mu}_0$, $\tilde{\nu}_0$은 $R$-준동형이다.

(ii) 각 자리를 보자. 제한과 공역 선언은 값을 바꾸지 않으므로 $\operatorname{Ker} \tilde{\delta}_1 = \operatorname{Ker} \delta_1$, $\operatorname{Ran} \tilde{\delta}_1 = \operatorname{Ran} \delta_1$이고, $\operatorname{Ker} \tilde{\mu}_0 = \operatorname{Ker} \mu_0 \cap \tilde{H}_0(A; R)$, $\operatorname{Ran} \tilde{\mu}_0 = \mu_0(\tilde{H}_0(A; R))$, $\operatorname{Ker} \tilde{\nu}_0 = \operatorname{Ker} \nu_0 \cap (\tilde{H}_0(K_1; R) \oplus \tilde{H}_0(K_2; R))$이다.

- $H_1(K; R)$에서: (2)에 의해 $\operatorname{Ran} \nu_1 = \operatorname{Ker} \delta_1 = \operatorname{Ker} \tilde{\delta}_1$이다.
- $\tilde{H}_0(A; R)$에서: (2)와 (i)에 의해 $\operatorname{Ran} \tilde{\delta}_1 = \operatorname{Ran} \delta_1 = \operatorname{Ker} \mu_0$이고, 이것은 $\tilde{H}_0(A; R)$에 들므로 $\operatorname{Ker} \mu_0 \cap \tilde{H}_0(A; R) = \operatorname{Ker} \tilde{\mu}_0$와 같다.
- $\tilde{H}_0(K_1; R) \oplus \tilde{H}_0(K_2; R)$에서: (2)에 의해 $\operatorname{Ran} \mu_0 = \operatorname{Ker} \nu_0$이므로 $\operatorname{Ran} \tilde{\mu}_0 \subseteq \operatorname{Ker} \tilde{\nu}_0$이다. 거꾸로 $x = (d + B_0(K_1; R), e + B_0(K_2; R))$가 $\operatorname{Ker} \tilde{\nu}_0$에 들면, $x \in \operatorname{Ker} \nu_0 = \operatorname{Ran} \mu_0$이므로 $\mu_0(c + B_0(A; R)) = x$인 $c \in C_0(A; R)$가 있다. 첫 성분을 보면 $j_{A^{(0)}, K_1^{(0)}}(c) + B_0(K_1; R) = d + B_0(K_1; R)$이고, 이것은 $\tilde{H}_0(K_1; R)$에 들므로 $\varepsilon^A(c) = \varepsilon^{K_1}(j_{A^{(0)}, K_1^{(0)}}(c)) = 0$이다. 따라서 $c + B_0(A; R) \in \tilde{H}_0(A; R)$이고 $x \in \operatorname{Ran} \tilde{\mu}_0$이다.
- $\tilde{H}_0(K; R)$에서(곧 $\tilde{\nu}_0$이 전사): $A^{(-1)} = \emptyset$이므로 단체 호몰로지의 (3)에 의해 $H_{-1}(A; R)$는 영가군이고, (2)에 의해 $\operatorname{Ran} \nu_0 = \operatorname{Ker} \delta_0 = H_0(K; R)$이다. $\zeta \in \tilde{H}_0(K; R)$라 하자. $\nu_0(d + B_0(K_1; R), e + B_0(K_2; R)) = \zeta$인 $d$, $e$가 있다. $\zeta = c + B_0(K; R)$로 쓰면 $\varepsilon^K(c) = 0$이고 $c - (j_{K_1^{(0)}, K^{(0)}}(d) + j_{K_2^{(0)}, K^{(0)}}(e)) \in B_0(K; R)$이며 $\varepsilon^K$는 $B_0(K; R)$에서 $0$이므로, $\varepsilon^{K_1}(d) + \varepsilon^{K_2}(e) = \varepsilon^K(c) = 0$이다. $r = \varepsilon^{K_1}(d)$라 하고
$$
\begin{aligned}
d' &= d - r e_{\{v\}} \in C_0(K_1; R), \\
e' &= e + r e_{\{v\}} \in C_0(K_2; R)
\end{aligned}
$$
로 두면($\{v\} \in A^{(0)} \subseteq K_1^{(0)}, K_2^{(0)}$) $\varepsilon^{K_1}(d') = r - r = 0$, $\varepsilon^{K_2}(e') = -r + r = 0$이다. 사슬군의 (5)에 의해 $j_{K_1^{(0)}, K^{(0)}}(e_{\{v\}})$와 $j_{K_2^{(0)}, K^{(0)}}(e_{\{v\}})$는 둘 다 $C_0(K; R)$의 $e_{\{v\}}$이므로 $j_{K_1^{(0)}, K^{(0)}}(d') + j_{K_2^{(0)}, K^{(0)}}(e') = j_{K_1^{(0)}, K^{(0)}}(d) + j_{K_2^{(0)}, K^{(0)}}(e)$이다. 따라서 $(d' + B_0(K_1; R), e' + B_0(K_2; R))$는 $\tilde{H}_0(K_1; R) \oplus \tilde{H}_0(K_2; R)$의 원소이고 $\tilde{\nu}_0$에 의해 $\zeta$로 간다. 가군의 완전열과 짧은 완전열의 (1)의 (ii)에 의해 열은 $\tilde{H}_0(K; R)$에서 완전하다.

(iii) $A$가 연결된 복합체이면 첨가 사상과 축약 호몰로지의 (3)에 의해 $\tilde{H}_0(A; R)$는 영가군이다. (i)에 의해 $\operatorname{Ker} \mu_0 = \operatorname{Ran} \delta_1 \subseteq \tilde{H}_0(A; R)$이므로 $\operatorname{Ker} \mu_0$은 영원뿐이고, [[kernel-and-image-of-module-homomorphism|가군 준동형의 핵과 상]]의 (3)에 의해 $\mu_0$은 단사이다. $\tilde{\delta}_1$의 공역이 영가군이므로 $\operatorname{Ran} \nu_1 = \operatorname{Ker} \tilde{\delta}_1 = H_1(K; R)$이고, $\nu_1$은 전사이다. $\operatorname{Ker} \tilde{\nu}_0 = \operatorname{Ran} \tilde{\mu}_0$은 영가군의 상이므로 영원뿐이고, (ii)에 의해 $\tilde{\nu}_0$은 전사이므로 전단사, 곧 동형사상이다.

(iv) 가군의 유한 직합의 (1)에 의해 두 영가군의 직합은 영가군이다. (ii)에 의해 $\operatorname{Ker} \tilde{\delta}_1 = \operatorname{Ran} \nu_1$은 영가군의 상이므로 영원뿐이고, $\operatorname{Ran} \tilde{\delta}_1 = \operatorname{Ker} \tilde{\mu}_0$은 공역이 영가군인 $\tilde{\mu}_0$의 핵이므로 $\tilde{H}_0(A; R)$ 전체이다. 따라서 $\tilde{\delta}_1$은 전단사이다.

**5의 증명.** 가군의 유한 직합의 (1)에 의해 $H_q(K_1; R) \oplus H_q(K_2; R)$는 $H_q(K_1; R)$와 $H_q(K_2; R)$가 둘 다 영가군이면 영가군이다. 영가군에서 나가는 준동형의 상은 영원뿐이고 영가군으로 가는 준동형의 핵은 정의역 전체이다(가군의 완전열과 짧은 완전열의 (1)의 첫 문장). 가군 준동형의 핵과 상의 (3)에 의해 핵이 영원뿐이면 단사이다.

(i) (2)에 의해 $\operatorname{Ker} \delta_p = \operatorname{Ran} \nu_p$이고 $\nu_p$의 정의역이 영가군이므로 이것은 영원뿐이다. 따라서 $\delta_p$는 단사이고, (2)에 의해 $\operatorname{Ran} \delta_p = \operatorname{Ker} \mu_{p-1}$이다. 가군 준동형의 핵과 상의 (6)의 (i)에 의해 $H_p(K; R) \cong \operatorname{Ran} \delta_p = \operatorname{Ker} \mu_{p-1}$이다.

(ii) $\mu_{p-1}$이 단사이면 (2)에 의해 $\operatorname{Ran} \delta_p = \operatorname{Ker} \mu_{p-1}$은 영원뿐이므로 $\operatorname{Ker} \delta_p = H_p(K; R)$이고, (2)에 의해 $\operatorname{Ran} \nu_p = H_p(K; R)$, 곧 $\nu_p$는 전사이다. (2)에 의해 $\operatorname{Ker} \nu_p = \operatorname{Ran} \mu_p$이므로, [[first-isomorphism-theorem-for-modules|가군의 제1 동형 정리]]의 (2)와 (3)을 $\nu_p$에 쓰면 진술의 함수가 정확히 하나 있고 동형사상이다.

(iii) (2)에 의해 $\operatorname{Ker} \nu_p = \operatorname{Ran} \mu_p$는 영가군 $H_p(A; R)$의 상이므로 영원뿐이고, $\operatorname{Ran} \nu_p = \operatorname{Ker} \delta_p$는 공역이 영가군 $H_{p-1}(A; R)$인 $\delta_p$의 핵이므로 $H_p(K; R)$ 전체이다. 따라서 $\nu_p$는 전단사이다.

(iv) (i)에 의해 $\delta_p$는 단사이고 $\operatorname{Ran} \delta_p = \operatorname{Ker} \mu_{p-1}$이다. $\mu_{p-1}$의 공역 $H_{p-1}(K_1; R) \oplus H_{p-1}(K_2; R)$가 영가군이므로 $\operatorname{Ker} \mu_{p-1} = H_{p-1}(A; R)$이고, $\delta_p$는 전단사이다.
:::

## 예시와 반례

:::example[삼각형의 둘레를 두 꼭짓점에서 잘라 계산하기]
$P$를 $\{0, 1, 2\}$ 위의 단체의 둘레라 하자([[simplicial-complex-examples|단체 복합체의 예]]의 (2)). 곧 $P$는 세 꼭짓점과 세 변 $\{0, 1\}$, $\{1, 2\}$, $\{0, 2\}$로 이루어진다.
$$
\begin{aligned}
K_1 &= \{\{0\}, \{1\}, \{2\}, \{0, 1\}, \{1, 2\}\}, \\
K_2 &= \{\{0\}, \{2\}, \{0, 2\}\}
\end{aligned}
$$
로 두면 $K_1 \cup K_2 = P$이고 $A = K_1 \cap K_2 = \{\{0\}, \{2\}\}$이다. $K_1$은 $\{\{0\}, \{2\}\}$ 위의 꼭짓점 $1$의 뿔 $\operatorname{Cone}_1(A)$이고 $K_2$는 $\{0, 2\}$ 위의 꽉 찬 단체이므로, [[cone-is-acyclic|뿔 연산자와 뿔의 비순환성]]의 (4)와 (5)에 의해 둘 다 비순환이다. 특히 $H_1(K_1; R)$, $H_1(K_2; R)$는 영가군이고, (5)의 (i)에 의해 $H_1(P; R) \cong \operatorname{Ker} \mu_0$이다.

$A^{(1)} = \emptyset$이므로 $B_0(A; R) = \{0\}$이고 $H_0(A; R)$의 원소는 $r e_{\{0\}} + s e_{\{2\}}$($r, s \in R$)의 류이다. $K_i$가 비순환이므로 $\tilde{H}_0(K_i; R)$는 영가군이고, [[augmentation-and-reduced-homology|첨가 사상과 축약 호몰로지]]의 (1)에 의해 $H_0(K_i; R)$의 원소 $c + B_0(K_i; R)$가 영원인 것은 정확히 $\varepsilon^{K_i}(c) = 0$일 때이다. $\mu_0$의 두 성분의 대표 $\pm(r e_{\{0\}} + s e_{\{2\}})$의 첨가 사상 값은 $\pm(r + s)$이므로, $\operatorname{Ker} \mu_0$은 $r + s = 0$인 류, 곧 $r(e_{\{0\}} - e_{\{2\}})$의 류 전체이다. [[chain-group|사슬군]]의 (2)에 의해 이 원소는 $r$이 정하므로 $H_1(P; R) \cong \operatorname{Ker} \mu_0 \cong R$이고, 이것은 [[homology-of-small-complexes|작은 복합체의 호몰로지]]의 (5)와 맞는다.

연결 준동형을 (3)으로 계산해 보자. 작은 복합체의 호몰로지의 $z = e_{\{0,1\}} + e_{\{1,2\}} - e_{\{0,2\}}$는 $\partial_1 z = (e_{\{1\}} - e_{\{0\}}) + (e_{\{2\}} - e_{\{1\}}) - (e_{\{2\}} - e_{\{0\}}) = 0$이므로 $P$의 $1$-순환이다. $d = e_{\{0,1\}} + e_{\{1,2\}} \in C_1(K_1; R)$, $e = -e_{\{0,2\}} \in C_1(K_2; R)$로 나누면 $\psi_1(d, e) = z$이고
$$
\partial^{K_1}_1(d) = e_{\{2\}} - e_{\{0\}}
$$
이므로 $a = e_{\{2\}} - e_{\{0\}} \in C_0(A; R)$이다. 실제로 $-\partial^{K_2}_1(e) = \partial^{K_2}_1(e_{\{0,2\}}) = e_{\{2\}} - e_{\{0\}}$도 $a$와 같다. 따라서 $\delta_1(z + B_1(P; R)) = (e_{\{2\}} - e_{\{0\}}) + B_0(A; R)$이고, 이것은 $\operatorname{Ker} \mu_0$의 원소 가운데 $r = -1$인 것이다. 둘레를 한 바퀴 도는 순환은 자른 두 점의 차이로 옮겨진다.
:::

:::counterexample[$A$가 빈 복합체이면 $\tilde{H}_0(K_1) \oplus \tilde{H}_0(K_2) \to \tilde{H}_0(K)$가 전사가 아닌 예]
$K_1 = \{\{0\}\}$, $K_2 = \{\{1\}\}$이라 하자. 그러면 $A = K_1 \cap K_2 = \emptyset$이고 $K = \{\{0\}, \{1\}\}$은 두 점으로 이루어진 복합체이다. 점 복합체는 비순환이므로([[augmentation-and-reduced-homology|첨가 사상과 축약 호몰로지]]의 (5)) $\tilde{H}_0(K_1; R)$, $\tilde{H}_0(K_2; R)$는 영가군이다. 반면 $K$는 $\{0, 1\}$ 위의 단체의 둘레이므로 [[graph-of-a-simplicial-complex|단체 복합체의 그래프와 연결]]의 (4)의 (ii)에 의해 연결된 복합체가 아니고, 첨가 사상과 축약 호몰로지의 (3)에 의해 $\tilde{H}_0(K; R)$는 영가군이 아니다. 따라서 $\nu_0$을 $\tilde{H}_0(K_1; R) \oplus \tilde{H}_0(K_2; R)$로 제한한 함수는 영가군에서 영가군이 아닌 가군으로 가므로 전사가 아니다. (4)의 (ii)의 끝 "$\to 0$"의 완전성은 $A \ne \emptyset$을 가정해야 한다. 이 예에서도 보통 호몰로지의 (2)는 성립한다. $H_0(A; R)$와 $H_{-1}(A; R)$가 영가군이므로 (5)의 (iii)에 의해 $\nu_0 : H_0(K_1; R) \oplus H_0(K_2; R) \to H_0(K; R)$는 동형사상이다.
:::

## 확인 질문

:::check[$K_1$과 $K_2$에 공통인 단체가 없으면 마이어–비토리스 완전열은 무엇을 말하는가?]
$A = \emptyset$이므로 모든 $p$에서 $C_p(A; R)$와 $H_p(A; R)$는 영가군이다. (5)의 (iii)에 의해 모든 $p$에서 $\nu_p : H_p(K_1; R) \oplus H_p(K_2; R) \to H_p(K; R)$는 동형사상이다. 이것은 [[homology-of-disjoint-union|꼭짓점이 서로소인 부분 복합체들의 호몰로지]]의 (3)을 두 조각에 쓴 것과 같은 결론이다.
:::

:::check[$K_1$, $K_2$가 연결된 복합체이고 $A$가 빈 복합체가 아니면 $K$는 연결된 복합체인가?]
그렇다. 첨가 사상과 축약 호몰로지의 (3)에 의해 $\tilde{H}_0(K_1; R)$, $\tilde{H}_0(K_2; R)$는 영가군이고, (4)의 (ii)에 의해 $\tilde{\nu}_0$이 전사이므로 $\tilde{H}_0(K; R)$도 영가군이다. 같은 항목의 (3)에 의해 $K$는 연결된 복합체이다. $A$가 연결되어 있을 필요는 없다.
:::
