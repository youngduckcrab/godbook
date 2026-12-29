---
title: 호몰로지의 보편 계수 정리
title_en: The Universal Coefficient Theorem for Homology
aliases: [보편 계수 정리, 호몰로지 보편 계수 정리, 보편 계수 완전열, universal coefficient theorem, UCT, universal coefficient sequence, change of coefficients in homology]
kind: theorem
field: algebraic-topology
msc: ["55U20", "55N10", "18G35"]
level: undergrad
summary: "유클리드 정역 D 를 계수로 한 단체 호몰로지를 알면 다른 계수의 호몰로지가 정해진다. 계수를 바꾼 p번째 호몰로지는 p번째 호몰로지의 텐서곱과 p − 1번째 호몰로지의 Tor₁ 로 이루어진다. 둘을 잇는 짧은 완전열과 그 자연성, 갈라짐을 증명하고, 계수가 체일 때 베티 수와 꼬임 계수로 적은 차원 공식과 맞음을 보인다."
requires: [euclidean-domain, euclidean-domain-is-a-pid, field, characteristic-of-a-ring, ring-homomorphism, restriction-of-scalars, module, module-homomorphism, kernel-and-image-of-module-homomorphism, first-isomorphism-theorem-for-modules, torsion-submodule, exact-sequence-of-modules, split-exact-sequence, tensor-product-of-modules, tensor-product-of-module-homomorphisms, tensor-product-with-a-quotient-ring, tensor-product-and-direct-sums, right-exactness-of-tensor-product, extension-of-scalars, flat-module, flat-modules-over-special-rings, first-tor-module, six-term-sequence-for-tor, abstract-simplicial-complex, simplicial-map, chain-group, boundary-map, cycles-and-boundaries, simplicial-homology, chain-complex, chain-map-and-induced-map, chain-map-of-a-simplicial-map, cycles-form-a-direct-summand, betti-numbers-and-torsion-coefficients, homology-with-field-coefficients, six-vertex-projective-plane-complex]
proof: full
sources:
  - ref: postol-algebraic-topology-for-data-scientists
    loc: "Theorem 8.4.3, p. 178; Definition 4.1.17, p. 60; Definition 8.1.4 와 그 뒤의 문단, p. 166"
    checked: original
    note: "출처는 ℤ 위의 자유 사슬 복합체와 아벨군 G 에 대해 (2)의 완전열을 진술하고, 사슬 사상에 대해 자연스럽고 갈라진다고 적는다. 증명은 적지 않는다. 출처는 'It splits but not naturally.' 라고도 적지만, 이 항목은 갈라짐이 자연스럽지 않다는 것을 증명하지 않으므로 싣지 않는다. 이 항목은 단체 복합체의 사슬 복합체만 다루고 ℤ 를 유클리드 정역 D 로 넓혔다. 증명은 순환 가군이 사슬군의 직합 성분이라는 것과 Tor₁ 의 평탄 표시를 합쳐서 한다. Definition 8.1.4 는 사슬 복합체를 계수군과 텐서곱해 계수가 있는 호몰로지를 정하는 (1)의 (i)의 꼴이고, 그 뒤의 문단은 이것이 계수가 있는 단체 사슬의 복합체와 동형이라고 적는다. (5)의 (ii)에 해당한다."
  - ref: stacks-project-more-algebra
    loc: "Example 0H80, more-algebra.tex:15929–15942"
    checked: original
    note: "데데킨트 정역 위의 두 복합체에서 텐서곱 쪽과 Tor₁ 쪽으로 이루어진 짧은 완전열을 스펙트럼 열로 얻는 예이다. 한쪽 복합체가 가군 하나이면 (2)와 같은 모양이다. 이 항목은 스펙트럼 열을 쓰지 않는다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
$D$가 [[euclidean-domain|유클리드 정역]]이고 $K$가 [[abstract-simplicial-complex|단체 복합체]]이며 $N$이 [[module|가군]]의 뜻에서 $D$-가군, $p$와 $q$가 정수라 하자. $K = \emptyset$이어도 되고 $p$와 $q$는 음수여도 된다. 준동형, 동형사상, 항등함수 $i_M$은 [[module-homomorphism|가군 준동형과 동형사상]]의 것, $\operatorname{Ker}$와 $\operatorname{Ran}$은 [[kernel-and-image-of-module-homomorphism|가군 준동형의 핵과 상]]의 것, 짧은 완전열은 [[exact-sequence-of-modules|가군의 완전열과 짧은 완전열]]의 것, 갈라진다는 말은 [[split-exact-sequence|갈라지는 짧은 완전열]]의 것이다. 텐서곱은 [[tensor-product-of-modules|가군의 텐서곱]]의 것, 준동형의 텐서곱은 [[tensor-product-of-module-homomorphisms|준동형의 텐서곱]]의 것이다. 평탄 표시, $\operatorname{Tor}_\varepsilon(N)$, $\operatorname{Tor}_1^D$, 비교 동형사상 $c_\varepsilon : \operatorname{Tor}_1^D(M, N) \to \operatorname{Tor}_\varepsilon(N)$은 [[first-tor-module|첫째 꼬임곱 Tor₁]]의 것이다.

**기호.** $D$ 계수의 [[chain-group|사슬군]], [[boundary-map|경계 사상]], [[cycles-and-boundaries|순환과 경계]], [[simplicial-homology|단체 호몰로지]]를 다음과 같이 줄여 쓴다.
$$
\begin{gathered}
C_q = C_q(K; D), \quad \partial_q : C_q \to C_{q-1}, \\
Z_q = Z_q(K; D), \quad B_q = B_q(K; D), \\
H_q = H_q(K; D) = Z_q/B_q
\end{gathered}
$$
$j_q : B_q \to Z_q$와 $k_q : Z_q \to C_q$는 포함 함수, $\rho_q : Z_q \to H_q$는 표준 준동형이고, $\partial'_q : C_q \to B_{q-1}$은 $\partial_q$의 공역을 $B_{q-1}$로 줄인 것이다. 곧 $\partial_q = k_{q-1} \circ j_{q-1} \circ \partial'_q$이다.

1. (계수 가군)
   - (i) $D$-가군 $C_q \otimes_D N$과 준동형 $\partial_q \otimes i_N$은 [[chain-complex|R-가군의 사슬 복합체와 그 호몰로지]]의 뜻의 사슬 복합체를 이룬다. 이것을 $C(K; D) \otimes_D N$으로 쓰고, 그 $q$번째 호몰로지를 $H_q(C \otimes N)$으로 줄여 쓴다.
   - (ii) $\varepsilon_q : 0 \to B_q \xrightarrow{j_q} Z_q \xrightarrow{\rho_q} H_q \to 0$은 $H_q$의 평탄 표시이다. 따라서 $\operatorname{Tor}_{\varepsilon_q}(N) = \operatorname{Ker}(j_q \otimes i_N)$이고, 이것은 $B_q \otimes_D N$의 부분가군이다.
2. (보편 계수 완전열)
   - (i) 모든 $z \in Z_p$, $y \in N$에서 $\rho_p(z) \otimes y$를 $k_p(z) \otimes y$의 호몰로지류로 보내는 $D$-준동형 $\lambda : H_p \otimes_D N \to H_p(C \otimes N)$이 정확히 하나 있다.
   - (ii) $w \in \operatorname{Ker}(\partial_p \otimes i_N)$이면 $(\partial'_p \otimes i_N)(w) \in \operatorname{Tor}_{\varepsilon_{p-1}}(N)$이고, $w$의 호몰로지류를 이 값으로 보내는 $D$-준동형 $\mu : H_p(C \otimes N) \to \operatorname{Tor}_{\varepsilon_{p-1}}(N)$이 정확히 하나 있다.
   - (iii) $\tau = (c_{\varepsilon_{p-1}})^{-1} \circ \mu$로 두면
     $$
     \begin{aligned}
     0 &\to H_p \otimes_D N \xrightarrow{\ \lambda\ } H_p(C \otimes N) \\
     &\xrightarrow{\ \tau\ } \operatorname{Tor}_1^D(H_{p-1}, N) \to 0
     \end{aligned}
     $$
     은 $D$-가군의 짧은 완전열이다.
3. (자연성) (2)의 $\lambda$와 $\tau$를 $\lambda_{K,N}$, $\tau_{K,N}$으로 쓴다.
   - (i) $\psi : N \to N_1$이 $D$-준동형이면 $i_{C_p} \otimes \psi$는 순환을 순환으로, 경계를 경계로 보내고, 이것이 유도하는 $\psi_\bullet : H_p(C \otimes N) \to H_p(C \otimes N_1)$은
     $$
     \begin{aligned}
     &\psi_\bullet \circ \lambda_{K,N} = \lambda_{K,N_1} \circ (i_{H_p} \otimes \psi), \\
     &\tau_{K,N_1} \circ \psi_\bullet \\
     &\quad = \operatorname{Tor}_1^D(i_{H_{p-1}}, \psi) \circ \tau_{K,N}
     \end{aligned}
     $$
     을 만족한다.
   - (ii) $L$이 단체 복합체이고 $f : K \to L$이 [[simplicial-map|단체 사상]]이라 하자. $f_\#$이 [[chain-map-of-a-simplicial-map|단체 사상이 유도하는 사슬 사상]]의 것이고 $f_q = H_q(f_\#) : H_q(K; D) \to H_q(L; D)$이면, $(f_\#)_p \otimes i_N$이 유도하는 $f_\bullet : H_p(C(K; D) \otimes_D N) \to H_p(C(L; D) \otimes_D N)$은
     $$
     \begin{aligned}
     &f_\bullet \circ \lambda_{K,N} = \lambda_{L,N} \circ (f_p \otimes i_N), \\
     &\tau_{L,N} \circ f_\bullet \\
     &\quad = \operatorname{Tor}_1^D(f_{p-1}, i_N) \circ \tau_{K,N}
     \end{aligned}
     $$
     을 만족한다.
4. (갈라짐) $r \circ k_p = i_{Z_p}$인 $D$-준동형 $r : C_p \to Z_p$가 있다. 이런 $r$마다 $w \in \operatorname{Ker}(\partial_p \otimes i_N)$의 호몰로지류를 $\bigl((\rho_p \circ r) \otimes i_N\bigr)(w)$로 보내는 $D$-준동형 $\lambda'_r : H_p(C \otimes N) \to H_p \otimes_D N$이 정확히 하나 있고 $\lambda'_r \circ \lambda$는 항등함수이다. 따라서 (2)의 짧은 완전열은 갈라지고, $x$를 $(\lambda'_r(x), \tau(x))$로 보내는 함수는 동형사상
   $$
   \begin{aligned}
   &H_p(C \otimes N) \\
   &\ \to (H_p \otimes_D N) \oplus \operatorname{Tor}_1^D(H_{p-1}, N)
   \end{aligned}
   $$
   이다. 이 동형사상은 $r$를 정해야 정해지고, 이 항목은 그것이 (3)과 같은 자연성을 갖는다고 주장하지 않는다.
5. (계수환 바꾸기) $R$가 단위원을 갖는 가환환이고 $\eta : D \to R$가 $\eta(1) = 1$인 [[ring-homomorphism|환 준동형]]이라 하자. $R$-가군은 [[restriction-of-scalars|스칼라의 제한]]으로 $\eta$를 따라 $D$-가군으로도 본다. $s \in R$에 대하여 $m_s : R \to R$는 $m_s(a) = sa$인 $D$-준동형이다.
   - (i) $M$이 $D$-가군이면 $M \otimes_D R$는 $s(x \otimes a) = x \otimes sa$인 $R$-가군이고, $\operatorname{Tor}_1^D(M, R)$는 $s \in R$과 $t$의 스칼라배가 $\operatorname{Tor}_1^D(i_M, m_s)(t)$인 $R$-가군이다. 이 두 $R$-가군을 $\eta$를 따라 보면 처음의 $D$-가군이다.
   - (ii) $c \otimes a$를 $\sigma \in K^{(q)}$에서의 값이 $\eta(c(\sigma))a$인 사슬로 보내는 $D$-준동형 $\Phi_q : C_q(K; D) \otimes_D R \to C_q(K; R)$가 정확히 하나 있다. $\Phi_q$는 $R$-가군의 동형사상이고, $R$ 계수의 경계 사상을 $\partial^R_q$로 쓰면 $\partial^R_q \circ \Phi_q = \Phi_{q-1} \circ (\partial_q \otimes i_R)$이다. 따라서 $w$의 호몰로지류를 $\Phi_q(w)$의 호몰로지류로 보내는 함수 $H_q(C \otimes R) \to H_q(K; R)$는 동형사상이다.
   - (iii) (ii)의 동형사상으로 옮긴 $N = R$일 때의 (2)의 열
     $$
     \begin{aligned}
     0 &\to H_p(K; D) \otimes_D R \\
     &\to H_p(K; R) \\
     &\to \operatorname{Tor}_1^D(H_{p-1}(K; D), R) \\
     &\to 0
     \end{aligned}
     $$
     은 $R$-가군의 갈라지는 짧은 완전열이다. 따라서 $R$-가군으로
     $$
     \begin{aligned}
     &H_p(K; R) \\
     &\cong \bigl(H_p(K; D) \otimes_D R\bigr) \\
     &\ \oplus \operatorname{Tor}_1^D(H_{p-1}(K; D), R)
     \end{aligned}
     $$
     이다. 왼쪽 화살표는 $D$ 계수의 순환 $z$의 류와 $a \in R$에서 $(z + B_p(K; D)) \otimes a$를 $\sigma$에서의 값이 $\eta(z(\sigma))a$인 순환의 류로 보낸다.
6. (Tor₁ 이 사라지는 경우) $N$이나 $H_{p-1}(K; D)$가 [[flat-module|평탄]]하면 $\lambda : H_p(K; D) \otimes_D N \to H_p(C \otimes N)$은 동형사상이다. $D$-가군이 평탄한 것은 정확히 [[torsion-submodule|꼬임 부분가군]]의 뜻에서 꼬임 없는 가군일 때이다. $p \le 0$이면 $H_{p-1}(K; D)$는 영가군이므로 늘 이 경우이다. 특히 (5)의 $R$가 꼬임 없는 $D$-가군이면 모든 $p$에서 $H_p(K; R) \cong H_p(K; D) \otimes_D R$이다.
7. (체 계수) $D = \mathbb{Z}$이고 $R$가 [[field|체]] $F$이며 $\eta$가 정수 $m$을 $m \cdot 1$로 보내는 환 준동형이라 하자. $b_p(K)$와 꼬임 계수는 [[betti-numbers-and-torsion-coefficients|베티 수와 꼬임 계수]]의 것이고, $u_q$는 $K$의 차원 $q$의 꼬임 계수 가운데 $F$에서 $0$이 되는 것의 개수라 하자. 그러면
   $$
   \begin{aligned}
   &\dim_F \bigl(H_p(K) \otimes_{\mathbb{Z}} F\bigr) \\
   &\quad = b_p(K) + u_p, \\
   &\dim_F \operatorname{Tor}_1^{\mathbb{Z}}(H_{p-1}(K), F) \\
   &\quad = u_{p-1}
   \end{aligned}
   $$
   이고, 따라서 $\dim_F H_p(K; F) = b_p(K) + u_p + u_{p-1}$이다. 이것은 [[homology-with-field-coefficients|체 계수 호몰로지의 차원]]의 (3), (4)와 같다.
:::

:::english
Let $D$ be a Euclidean domain, let $K$ be a simplicial complex, let $N$ be a $D$-module in the sense of modules, and let $p$ and $q$ be integers. $K = \emptyset$ is allowed, and $p$ and $q$ may be negative. Homomorphisms, isomorphisms and identity functions $i_M$ are those of module homomorphisms, $\operatorname{Ker}$ and $\operatorname{Ran}$ are those of the kernel and image of a module homomorphism, short exact sequences are those of exact sequences of modules, and splitting is that of split short exact sequences. Tensor products are those of the tensor product of modules, and tensor products of homomorphisms are those of the tensor product of module homomorphisms. Flat presentations, $\operatorname{Tor}_\varepsilon(N)$, $\operatorname{Tor}_1^D$ and the comparison isomorphism $c_\varepsilon : \operatorname{Tor}_1^D(M, N) \to \operatorname{Tor}_\varepsilon(N)$ are those of the first torsion product Tor₁.

**Notation.** We abbreviate the chain groups, boundary maps, cycles and boundaries, and simplicial homology with coefficients in $D$ as follows.
$$
\begin{gathered}
C_q = C_q(K; D), \quad \partial_q : C_q \to C_{q-1}, \\
Z_q = Z_q(K; D), \quad B_q = B_q(K; D), \\
H_q = H_q(K; D) = Z_q/B_q
\end{gathered}
$$
$j_q : B_q \to Z_q$ and $k_q : Z_q \to C_q$ are the inclusion functions, $\rho_q : Z_q \to H_q$ is the canonical homomorphism, and $\partial'_q : C_q \to B_{q-1}$ is $\partial_q$ with its codomain restricted to $B_{q-1}$. That is, $\partial_q = k_{q-1} \circ j_{q-1} \circ \partial'_q$.

1. (Coefficient modules)
   - (i) The $D$-modules $C_q \otimes_D N$ and the homomorphisms $\partial_q \otimes i_N$ form a chain complex in the sense of chain complexes of $R$-modules and their homology. We write it $C(K; D) \otimes_D N$ and abbreviate its $q$-th homology to $H_q(C \otimes N)$.
   - (ii) $\varepsilon_q : 0 \to B_q \xrightarrow{j_q} Z_q \xrightarrow{\rho_q} H_q \to 0$ is a flat presentation of $H_q$. Hence $\operatorname{Tor}_{\varepsilon_q}(N) = \operatorname{Ker}(j_q \otimes i_N)$, which is a submodule of $B_q \otimes_D N$.
2. (The universal coefficient sequence)
   - (i) There is exactly one $D$-homomorphism $\lambda : H_p \otimes_D N \to H_p(C \otimes N)$ sending $\rho_p(z) \otimes y$ to the homology class of $k_p(z) \otimes y$ for all $z \in Z_p$, $y \in N$.
   - (ii) If $w \in \operatorname{Ker}(\partial_p \otimes i_N)$, then $(\partial'_p \otimes i_N)(w) \in \operatorname{Tor}_{\varepsilon_{p-1}}(N)$, and there is exactly one $D$-homomorphism $\mu : H_p(C \otimes N) \to \operatorname{Tor}_{\varepsilon_{p-1}}(N)$ sending the homology class of $w$ to this value.
   - (iii) With $\tau = (c_{\varepsilon_{p-1}})^{-1} \circ \mu$,
     $$
     \begin{aligned}
     0 &\to H_p \otimes_D N \xrightarrow{\ \lambda\ } H_p(C \otimes N) \\
     &\xrightarrow{\ \tau\ } \operatorname{Tor}_1^D(H_{p-1}, N) \to 0
     \end{aligned}
     $$
     is a short exact sequence of $D$-modules.
3. (Naturality) Write $\lambda_{K,N}$, $\tau_{K,N}$ for the $\lambda$ and $\tau$ of (2).
   - (i) If $\psi : N \to N_1$ is a $D$-homomorphism, then $i_{C_p} \otimes \psi$ sends cycles to cycles and boundaries to boundaries, and the induced $\psi_\bullet : H_p(C \otimes N) \to H_p(C \otimes N_1)$ satisfies
     $$
     \begin{aligned}
     &\psi_\bullet \circ \lambda_{K,N} = \lambda_{K,N_1} \circ (i_{H_p} \otimes \psi), \\
     &\tau_{K,N_1} \circ \psi_\bullet \\
     &\quad = \operatorname{Tor}_1^D(i_{H_{p-1}}, \psi) \circ \tau_{K,N}.
     \end{aligned}
     $$
   - (ii) Let $L$ be a simplicial complex and $f : K \to L$ a simplicial map. If $f_\#$ is that of the chain map induced by a simplicial map and $f_q = H_q(f_\#) : H_q(K; D) \to H_q(L; D)$, then the homomorphism $f_\bullet : H_p(C(K; D) \otimes_D N) \to H_p(C(L; D) \otimes_D N)$ induced by $(f_\#)_p \otimes i_N$ satisfies
     $$
     \begin{aligned}
     &f_\bullet \circ \lambda_{K,N} = \lambda_{L,N} \circ (f_p \otimes i_N), \\
     &\tau_{L,N} \circ f_\bullet \\
     &\quad = \operatorname{Tor}_1^D(f_{p-1}, i_N) \circ \tau_{K,N}.
     \end{aligned}
     $$
4. (Splitting) There is a $D$-homomorphism $r : C_p \to Z_p$ with $r \circ k_p = i_{Z_p}$. For each such $r$ there is exactly one $D$-homomorphism $\lambda'_r : H_p(C \otimes N) \to H_p \otimes_D N$ sending the homology class of $w \in \operatorname{Ker}(\partial_p \otimes i_N)$ to $\bigl((\rho_p \circ r) \otimes i_N\bigr)(w)$, and $\lambda'_r \circ \lambda$ is the identity function. Hence the short exact sequence of (2) splits, and the function sending $x$ to $(\lambda'_r(x), \tau(x))$ is an isomorphism
   $$
   \begin{aligned}
   &H_p(C \otimes N) \\
   &\ \to (H_p \otimes_D N) \oplus \operatorname{Tor}_1^D(H_{p-1}, N).
   \end{aligned}
   $$
   This isomorphism is determined only after $r$ is fixed, and we do not claim that it has a naturality like that of (3).
5. (Change of the coefficient ring) Let $R$ be a commutative ring with identity and $\eta : D \to R$ a ring homomorphism with $\eta(1) = 1$. By restriction of scalars, $R$-modules are also regarded as $D$-modules along $\eta$. For $s \in R$, $m_s : R \to R$ is the $D$-homomorphism with $m_s(a) = sa$.
   - (i) If $M$ is a $D$-module, then $M \otimes_D R$ is an $R$-module with $s(x \otimes a) = x \otimes sa$, and $\operatorname{Tor}_1^D(M, R)$ is an $R$-module in which the scalar multiple of $t$ by $s \in R$ is $\operatorname{Tor}_1^D(i_M, m_s)(t)$. Regarded along $\eta$, these two $R$-modules are the original $D$-modules.
   - (ii) There is exactly one $D$-homomorphism $\Phi_q : C_q(K; D) \otimes_D R \to C_q(K; R)$ sending $c \otimes a$ to the chain whose value at $\sigma \in K^{(q)}$ is $\eta(c(\sigma))a$. $\Phi_q$ is an isomorphism of $R$-modules, and writing $\partial^R_q$ for the boundary map with coefficients in $R$, we have $\partial^R_q \circ \Phi_q = \Phi_{q-1} \circ (\partial_q \otimes i_R)$. Hence the function $H_q(C \otimes R) \to H_q(K; R)$ sending the homology class of $w$ to that of $\Phi_q(w)$ is an isomorphism.
   - (iii) The sequence of (2) for $N = R$, carried over by the isomorphism of (ii),
     $$
     \begin{aligned}
     0 &\to H_p(K; D) \otimes_D R \\
     &\to H_p(K; R) \\
     &\to \operatorname{Tor}_1^D(H_{p-1}(K; D), R) \\
     &\to 0,
     \end{aligned}
     $$
     is a split short exact sequence of $R$-modules. Hence, as $R$-modules,
     $$
     \begin{aligned}
     &H_p(K; R) \\
     &\cong \bigl(H_p(K; D) \otimes_D R\bigr) \\
     &\ \oplus \operatorname{Tor}_1^D(H_{p-1}(K; D), R).
     \end{aligned}
     $$
     For a cycle $z$ with coefficients in $D$ and $a \in R$, the left arrow sends $(z + B_p(K; D)) \otimes a$ to the class of the cycle whose value at $\sigma$ is $\eta(z(\sigma))a$.
6. (When Tor₁ vanishes) If $N$ or $H_{p-1}(K; D)$ is flat, then $\lambda : H_p(K; D) \otimes_D N \to H_p(C \otimes N)$ is an isomorphism. A $D$-module is flat if and only if it is torsion-free. If $p \le 0$, then $H_{p-1}(K; D)$ is a zero module, so this case always applies. In particular, if the $R$ of (5) is a torsion-free $D$-module, then $H_p(K; R) \cong H_p(K; D) \otimes_D R$ for all $p$.
7. (Field coefficients) Let $D = \mathbb{Z}$, let $R$ be a field $F$, and let $\eta$ be the ring homomorphism sending an integer $m$ to $m \cdot 1$. $b_p(K)$ and torsion coefficients are those of Betti numbers and torsion coefficients, and let $u_q$ be the number of torsion coefficients of $K$ in dimension $q$ that become $0$ in $F$. Then
   $$
   \begin{aligned}
   &\dim_F \bigl(H_p(K) \otimes_{\mathbb{Z}} F\bigr) \\
   &\quad = b_p(K) + u_p, \\
   &\dim_F \operatorname{Tor}_1^{\mathbb{Z}}(H_{p-1}(K), F) \\
   &\quad = u_{p-1},
   \end{aligned}
   $$
   and hence $\dim_F H_p(K; F) = b_p(K) + u_p + u_{p-1}$. This agrees with (3) and (4) of the dimension of homology with field coefficients.
:::

## 직관

정수 계수로 호몰로지를 계산했다면 $\mathbb{Z}_2$ 계수로 다시 계산해야 할까요? 사슬군은 계수만 바꾸면 되므로 $C_p(K; \mathbb{Z}) \otimes_{\mathbb{Z}} \mathbb{Z}_2$입니다. 호몰로지도 $H_p(K) \otimes_{\mathbb{Z}} \mathbb{Z}_2$라면 편하겠지만, 그것으로는 모자랄 수 있습니다. 호몰로지는 순환을 경계로 나눈 몫이고, 순환은 핵입니다. 텐서곱은 몫은 지키지만 핵은 지키지 않을 수 있습니다.

모자라는 부분은 새로 생기는 순환입니다. 정수 계수에서는 경계가 $2z$였던 사슬 $c$가 $\mathbb{Z}_2$ 계수에서는 경계가 $0$이 되어 순환이 됩니다. $z$는 두 배하면 경계가 되는 순환, 곧 한 차원 아래의 호몰로지에 있는 꼬임입니다. 그래서 $H_p$에 더해지는 항이 $H_{p-1}$의 꼬임에서 오고, 그것을 정확히 모은 것이 $\operatorname{Tor}_1^{\mathbb{Z}}(H_{p-1}(K), \mathbb{Z}_2)$입니다.

증명이 잘 풀리는 까닭은 $D$ 위에서 $Z_q$와 $B_q$가 모두 유한한 기저를 갖기 때문입니다. $0 \to B_q \to Z_q \to H_q \to 0$이 그대로 $H_q$의 평탄 표시가 되고, 사슬군에서 순환을 떼어 낼 수 있습니다. 완전열과 두 화살표는 이렇게 떼어 내는 방법에 기대지 않고 정해집니다. 직합으로 적은 동형만 떼어 내는 방법 $r$를 정해야 나옵니다.

## 증명

:::idea
$0 \to Z_p \to C_p \to B_{p-1} \to 0$은 갈라지므로 $N$을 텐서곱해도 짧은 완전열이다. 이것으로 $\partial_p \otimes i_N$의 핵과 상을 $Z_p \otimes_D N$과 $B_{p-1} \otimes_D N$의 말로 적으면, 호몰로지에서 $Z_p \otimes_D N$ 쪽은 $H_p \otimes_D N$이 되고 남는 부분은 $j_{p-1} \otimes i_N$의 핵이 된다.
:::

:::hint
$k_{p-1} \otimes i_N$이 단사이면 $(\partial_p \otimes i_N)(w) = 0$은 $(\partial'_p \otimes i_N)(w)$에 대한 어떤 조건과 같은가?
:::

:::hint
(5)에서 $R$-가군으로 맞는지는 $\psi = m_s$에 (3)의 자연성을 써서 한꺼번에 확인할 수 있다.
:::

:::proof
준동형의 텐서곱의 합성은 모두 준동형의 텐서곱의 (2)로 계산한다. $N$을 고정하고 $i = i_N$으로 쓴다.

**(1)** (i) $\partial_{q-1} \circ \partial_q$는 영 준동형이므로 $(\partial_{q-1} \otimes i) \circ (\partial_q \otimes i) = (\partial_{q-1} \circ \partial_q) \otimes i$는 순수 텐서를 모두 $0$으로 보내고, 따라서 영 준동형이다. (ii) 가군의 완전열과 짧은 완전열의 (4)의 (i)에 의해 짧은 완전열이다. [[cycles-form-a-direct-summand|순환 가군은 사슬군의 직합 성분]]의 (2)의 (i)에 의해 $Z_q$에는 길이가 유한한 기저가 있으므로 평탄 가군의 (3)에 의해 $Z_q$는 평탄하다.

**(2)** $\partial'_p$는 전사이고 핵은 $Z_p$이므로
$$
0 \to Z_p \xrightarrow{\ k_p\ } C_p \xrightarrow{\ \partial'_p\ } B_{p-1} \to 0
$$
은 짧은 완전열이다. $B_{p-1}$에 길이가 유한한 기저가 있으므로 갈라지는 짧은 완전열의 (4)에 의해 이 열은 갈라진다. 이 열을 (가)라 하자. [[tensor-product-and-direct-sums|텐서곱과 직합]]의 (6)의 (i)에 의해 (가)에 $N$을 텐서곱한 열도 짧은 완전열이다. 곧 모든 $p$에서 $k_p \otimes i$는 단사이고 $\partial'_p \otimes i$는 전사이며 $\operatorname{Ran}(k_p \otimes i) = \operatorname{Ker}(\partial'_p \otimes i)$이다.

$\mathcal{Z} = \operatorname{Ker}(\partial_p \otimes i)$, $\mathcal{B} = \operatorname{Ran}(\partial_{p+1} \otimes i)$라 하자. $\partial_p \otimes i = (k_{p-1} \otimes i) \circ (j_{p-1} \otimes i) \circ (\partial'_p \otimes i)$이고 $k_{p-1} \otimes i$가 단사이므로, $w \in \mathcal{Z}$인 것은 정확히 $(\partial'_p \otimes i)(w) \in \operatorname{Ker}(j_{p-1} \otimes i) = \operatorname{Tor}_{\varepsilon_{p-1}}(N)$일 때이다. $\partial'_p \otimes i$는 전사이므로 $\mathcal{Z}$를 $\operatorname{Tor}_{\varepsilon_{p-1}}(N)$ 위로 보내고, 그 제한의 핵은 $\operatorname{Ran}(k_p \otimes i)$이다. 또 $\partial'_{p+1} \otimes i$가 전사이므로
$$
\mathcal{B} = (k_p \otimes i)\bigl(\operatorname{Ran}(j_p \otimes i)\bigr)
$$
이다. 따라서 $\mathcal{B} \subseteq \operatorname{Ran}(k_p \otimes i) \subseteq \mathcal{Z}$이다.

(ii) $\mathcal{B}$가 위의 제한의 핵에 포함되므로 $\mu$가 정확히 하나 있고, $\mu$는 전사이며 $\operatorname{Ker} \mu = \operatorname{Ran}(k_p \otimes i)/\mathcal{B}$이다.

(i) $B_p \xrightarrow{j_p} Z_p \xrightarrow{\rho_p} H_p \to 0$은 완전하므로 [[right-exactness-of-tensor-product|텐서곱의 오른쪽 완전성]]의 (1)에 의해 $\rho_p \otimes i$는 전사이고 핵은 $\operatorname{Ran}(j_p \otimes i)$이다. $v \in Z_p \otimes_D N$을 $(k_p \otimes i)(v) + \mathcal{B}$로 보내는 준동형을 $\kappa : Z_p \otimes_D N \to \mathcal{Z}/\mathcal{B}$라 하자. $k_p \otimes i$가 단사이므로 $\kappa(v) = 0$인 것은 정확히 $v \in \operatorname{Ran}(j_p \otimes i)$일 때이다. $\kappa$와 $\rho_p \otimes i$는 핵이 같고 $\rho_p \otimes i$가 전사이므로 [[first-isomorphism-theorem-for-modules|가군의 제1 동형 정리]]에 의해 $\lambda \circ (\rho_p \otimes i) = \kappa$인 준동형 $\lambda$가 정확히 하나 있고 $\lambda$는 단사이다. 순수 텐서에서 읽으면 진술의 식이고, $\rho_p(z) \otimes y$ 꼴의 원소가 $H_p \otimes_D N$을 생성하므로 그 식을 만족하는 준동형은 하나뿐이다.

(iii) $\lambda$는 단사이고 $\operatorname{Ran} \lambda = \operatorname{Ran} \kappa = \operatorname{Ran}(k_p \otimes i)/\mathcal{B} = \operatorname{Ker} \mu$이며 $\mu$는 전사이다. $c_{\varepsilon_{p-1}}$은 첫째 꼬임곱 Tor₁의 (3)의 (vi)에 의해 동형사상이므로 $\mu$를 $\tau$로 바꾸어도 짧은 완전열이다.

**(3)** (i) $(\partial_q \otimes i_{N_1}) \circ (i_{C_q} \otimes \psi) = (i_{C_{q-1}} \otimes \psi) \circ (\partial_q \otimes i_N)$이므로 앞의 말이 성립한다. 첫째 식은 $\rho_p(z) \otimes y$에서 양쪽이 모두 $k_p(z) \otimes \psi(y)$의 류인 것으로 확인된다. $(\partial'_p \otimes i_{N_1}) \circ (i_{C_p} \otimes \psi) = (i_{B_{p-1}} \otimes \psi) \circ (\partial'_p \otimes i_N)$이므로, $N$과 $N_1$에 대한 $\mu$를 $\mu_N$, $\mu_{N_1}$로 쓰면 $\mu_{N_1} \circ \psi_\bullet = \operatorname{Tor}_{\varepsilon_{p-1}}(\psi) \circ \mu_N$이다. 여기에 첫째 꼬임곱 Tor₁의 (4)의 (iv)의 둘째 식을 쓰면 둘째 식이 나온다.

(ii) $L$에 대한 기호에는 위첨자 $L$을 붙인다. $f_\#$은 [[chain-map-and-induced-map|사슬 사상과 유도 사상]]의 사슬 사상이므로 $(f_\#)_p \otimes i$는 순환을 순환으로, 경계를 경계로 보내고, 첫째 식은 $\rho_p(z) \otimes y$에서 확인된다. $(f_\#)_{p-1}$을 $Z_{p-1}$과 $B_{p-1}$로 제한한 것을 $h : Z_{p-1} \to Z^L_{p-1}$, $h_B : B_{p-1} \to B^L_{p-1}$이라 하자. $\rho^L_{p-1} \circ h = f_{p-1} \circ \rho_{p-1}$이고 $j^L_{p-1} \circ h_B = h \circ j_{p-1}$이므로, 첫째 꼬임곱 Tor₁의 (3)의 (ii)에 의해 표시 $\varepsilon_{p-1}$과 $\varepsilon^L_{p-1}$ 사이에서 $f_{p-1}$이 주는 준동형 $(f_{p-1})^N_{\varepsilon_{p-1},\varepsilon^L_{p-1}}$은 $h_B \otimes i$의 제한이다. $\partial'^L_p \circ (f_\#)_p = h_B \circ \partial'_p$이므로 $\mu^L \circ f_\bullet$은 이 준동형과 $\mu$의 합성이고, 그 항목의 (4)의 (iv)의 첫째 식에 의해 둘째 식이 나온다.

**(4)** (가)가 갈라지므로 갈라지는 짧은 완전열의 (1)의 (ii)에 의해 $r$가 있다. $r$ 하나를 놓고 보자. $\mathcal{B}$의 원소는 $(k_p \otimes i)((j_p \otimes i)(v))$ 꼴이고, $\rho_p \circ r \circ k_p \circ j_p = \rho_p \circ j_p$는 영 준동형이므로 $(\rho_p \circ r) \otimes i$는 $\mathcal{B}$에서 $0$이다. 따라서 $\lambda'_r$가 정확히 하나 있다. $\lambda'_r(\lambda(\rho_p(z) \otimes y)) = \rho_p(r(k_p(z))) \otimes y = \rho_p(z) \otimes y$이므로 $\lambda'_r \circ \lambda$는 항등함수이다. 나머지는 갈라지는 짧은 완전열의 (1)과 (2)의 (ii), (iii)이다.

**(5)** (i) 앞의 구조는 [[extension-of-scalars|스칼라의 확대]]의 (8)이고, $d \in D$이면 $\eta(d)(x \otimes a) = x \otimes \eta(d)a = d(x \otimes a)$이다. $m_{s + s'} = m_s + m_{s'}$, $m_{ss'} = m_s \circ m_{s'}$, $m_1 = i_R$이므로 첫째 꼬임곱 Tor₁의 (4)의 (i)과 (ii)에 의해 뒤의 스칼라배는 $R$-가군 구조이다. $d \in D$이면 $m_{\eta(d)} = d\,i_R$이므로 같은 (ii)에 의해 $\eta(d)$의 스칼라배는 $D$-가군에서의 $d$배이다.

(ii) $(c, a)$를 $\sigma$에서의 값이 $\eta(c(\sigma))a$인 사슬로 보내는 함수는 $D$-쌍선형이므로 $\Phi_q$가 정확히 하나 있고, $\Phi_q(c \otimes sa) = s\,\Phi_q(c \otimes a)$이므로 $\Phi_q$는 $R$-준동형이다. $K^{(q)}$의 원소를 한 번씩 늘어놓으면 사슬군의 (2)에 의해 $e_\sigma$들은 $C_q(K; D)$의 기저이다. 스칼라의 확대의 (5)에 의해 $R \otimes_D C_q(K; D)$에서 $1 \otimes e_\sigma$들은 $R$-가군의 기저이고, 자리를 바꾸는 동형사상은 순수 텐서에서 보듯이 $R$-준동형이므로 $e_\sigma \otimes 1$들은 $C_q(K; D) \otimes_D R$의 $R$-기저이다. $\Phi_q$는 이것을 $C_q(K; R)$의 기저 $e_\sigma$로 보내므로 동형사상이다.

두 사상의 등식은 $R$-기저 $e_\sigma \otimes 1$에서 확인하면 된다. $q \le 0$이면 두 경계 사상이 모두 영 준동형이다. $q \ge 1$이면 $\Phi_{q-1}(\partial_q(e_\sigma) \otimes 1)$의 $\tau' \in K^{(q-1)}$에서의 값은 $\eta(\partial_q(e_\sigma)(\tau'))$이다. 경계 사상의 (2)의 (ii)에 의해 $\partial_q(e_\sigma)(\tau')$은 $\tau' \not\subseteq \sigma$이면 $0$이고, $\tau' \subseteq \sigma$이면 $\sigma$와 $\tau'$으로 정해지는 $1$이나 $-1$이며, $R$에서도 같은 규칙이다. $\eta$는 $0$, $1$, $-1$을 $0$, $1$, $-1$로 보내므로 이 값은 $\partial^R_q(e_\sigma)(\tau')$이다. $\Phi_q$는 전단사이고 경계 사상과 맞으므로 순환 전체를 순환 전체로, 경계 전체를 경계 전체로 보낸다.

(iii) $H_p(C \otimes R)$에서 $s \in R$의 스칼라배는 $\psi = m_s$로 둔 (3)의 (i)의 $\psi_\bullet$이다. $\Phi_p((i_{C_p} \otimes m_s)(w)) = s\,\Phi_p(w)$이므로 (ii)의 동형사상은 $R$-가군의 동형사상이다. $\psi = m_s$로 둔 (3)의 (i)의 두 식은 $\lambda$와 $\tau$가 $R$-준동형이라는 말이다. $(\rho_p \circ r) \otimes i_R$는 $i_{C_p} \otimes m_s$와 교환되므로 (4)의 $\lambda'_r$도 $R$-준동형이다. 따라서 이 열은 $R$-가군의 짧은 완전열로서 갈라진다. 마지막 문장은 $\Phi_p(k_p(z) \otimes a)$를 읽은 것이다.

**(6)** $N$이나 $H_{p-1}$이 평탄하면 [[six-term-sequence-for-tor|Tor₁의 완전열과 평탄성]]의 (3)에 의해 $\operatorname{Tor}_1^D(H_{p-1}, N)$은 영가군이므로 (2)의 $\lambda$는 전사이다. $D$는 [[euclidean-domain-is-a-pid|유클리드 정역은 주 아이디얼 정역이다]]의 (3)에 의해 주 아이디얼 정역이므로 [[flat-modules-over-special-rings|국소환과 주 아이디얼 정역 위의 평탄 가군]]의 (4)에 의해 둘째 문장이 성립한다. $p \le 0$이면 $p - 1 < 0$이므로 단체 호몰로지의 (3)에 의해 $H_{p-1}$은 영가군이고, 영가군은 평탄하다. 마지막 문장은 (5)와 합친 것이다.

**(7)** $c_1, \dots, c_s$를 차원 $p$의 꼬임 계수라 하면 베티 수와 꼬임 계수의 (3)에 의해 $H_p(K) \cong \mathbb{Z}_{c_1} \oplus \cdots \oplus \mathbb{Z}_{c_s} \oplus \mathbb{Z}^{b_p(K)}$이다. 텐서곱과 직합의 (2)와 [[tensor-product-with-a-quotient-ring|R/I 와의 텐서곱]]의 (1), (2)에 의해 $H_p(K) \otimes_{\mathbb{Z}} F$는 $F/c_1F, \dots, F/c_sF$와 $b_p(K)$개의 $F$의 직합과 동형이다. 이 동형사상들은 순수 텐서에서의 값을 보면 $F$-준동형이다. $F/cF$는 $c$가 $F$에서 $0$이면 $F$와 동형이고, $0$이 아니면 $c$가 가역원이므로 영가군이다. 따라서 첫째 식이 나온다.

첫째 꼬임곱 Tor₁의 (4)의 (i)과 (5)에 의해 $\operatorname{Tor}_1^{\mathbb{Z}}(H_{p-1}(K), F)$는 차원 $p - 1$의 꼬임 계수 $c$마다의 $\operatorname{Tor}_1^{\mathbb{Z}}(\mathbb{Z}_c, F)$와 $b_{p-1}(K)$개의 $\operatorname{Tor}_1^{\mathbb{Z}}(\mathbb{Z}, F)$의 직합과 동형이고, 그 (4)의 (i)에 의해 이 동형사상은 $\operatorname{Tor}_1^{\mathbb{Z}}(i, m_s)$와 맞으므로 $F$-준동형이다. $\mathbb{Z}$는 평탄하므로 뒤의 것들은 영가군이다. $x$를 $cx$로 보내는 준동형과 $x$를 $[x]$로 보내는 준동형이 이루는 $\mathbb{Z}_c$의 평탄 표시 $\varepsilon : 0 \to \mathbb{Z} \to \mathbb{Z} \to \mathbb{Z}_c \to 0$을 쓰면, $x \otimes a$를 $xa$로 보내는 동형사상 $\mathbb{Z} \otimes_{\mathbb{Z}} F \to F$로 $\operatorname{Tor}_\varepsilon(F)$는 $\{a \in F : ca = 0\}$이 된다. 이것은 $c$가 $F$에서 $0$이면 $F$이고 아니면 $\{0\}$이다. $c_\varepsilon$은 그 항목의 (4)의 (iv)의 둘째 식에 의해 $\operatorname{Tor}_\varepsilon(m_s)$와 맞으므로 $F$-준동형이고, 둘째 식이 나온다.

(5)의 (iii)에 의해 $\dim_F H_p(K; F)$는 두 차원의 합이다. 꼬임 계수는 $2$ 이상이므로, [[characteristic-of-a-ring|환의 표수]] $\operatorname{char} F$가 $0$이면 $F$에서 $0$이 되는 것이 없어 $u_p = u_{p-1} = 0$이고, $\operatorname{char} F$가 소수 $\ell$이면 $u_q$는 차원 $q$의 꼬임 계수 가운데 $\ell$로 나누어떨어지는 것의 개수이다. 이것이 체 계수 호몰로지의 차원의 (3)과 (4)이다.
:::

## 예시와 반례

:::example[새로 생기는 순환을 손으로 보기]
$D = \mathbb{Z}$이고, 어떤 복합체에 $\partial_2(c) = 2z$인 $2$-사슬 $c$와 $1$-순환 $z$가 있다고 합시다. $N = \mathbb{Z}_2$이면 $(\partial_2 \otimes i)(c \otimes [1]) = 2z \otimes [1] = z \otimes [2] = 0$이므로 $c \otimes [1]$은 $C(K; \mathbb{Z}) \otimes_{\mathbb{Z}} \mathbb{Z}_2$의 순환입니다. $\mu$는 그 류를 $2z \otimes [1] \in B_1 \otimes_{\mathbb{Z}} \mathbb{Z}_2$로 보냅니다. $B_1$ 안에서는 $z$를 쓸 수 없을지도 모르므로 이 원소를 $z \otimes [2]$로 바꾸어 $0$이라고 할 수 없습니다. $Z_1 \otimes_{\mathbb{Z}} \mathbb{Z}_2$로 가면 $0$이 됩니다. $z$가 경계가 아니면서 $2z$가 경계일 때 생기는 이 차이를 $\operatorname{Tor}_1^{\mathbb{Z}}(H_1(K), \mathbb{Z}_2)$가 기록합니다.
:::

:::example[계수를 $\mathbb{Q}$와 $\mathbb{R}$로 바꾸기]
$\mathbb{Q}$와 $\mathbb{R}$은 꼬임 없는 $\mathbb{Z}$-가군이므로 (6)에 의해 $H_p(K; \mathbb{Q}) \cong H_p(K) \otimes_{\mathbb{Z}} \mathbb{Q}$이고 $H_p(K; \mathbb{R}) \cong H_p(K) \otimes_{\mathbb{Z}} \mathbb{R}$입니다. $H_p(K)$의 꼬임 부분은 사라지고 베티 수만 남습니다. 계수가 체라는 것만으로 이렇게 되는 것은 아닙니다. $\mathbb{Z}_2$도 체이지만 꼬임 없는 $\mathbb{Z}$-가군이 아니어서 $\operatorname{Tor}_1$ 항이 남을 수 있습니다.
:::

:::counterexample[$H_p(K; R)$는 $H_p(K; \mathbb{Z}) \otimes_{\mathbb{Z}} R$보다 클 수 있다]
[[six-vertex-projective-plane-complex|꼭짓점 여섯인 사영평면 모양 복합체]] $P$에서 $H_2(P; \mathbb{Z})$는 영가군이므로 $H_2(P; \mathbb{Z}) \otimes_{\mathbb{Z}} \mathbb{Z}_2$도 영가군입니다. 그러나 그 항목의 (3)의 (iii)에 의해 $H_2(P; \mathbb{Z}_2)$는 $2a = 0$인 $a \in \mathbb{Z}_2$ 전체, 곧 $\mathbb{Z}_2$와 동형입니다. 차이는 $\operatorname{Tor}_1^{\mathbb{Z}}(H_1(P; \mathbb{Z}), \mathbb{Z}_2)$이고, $H_1(P; \mathbb{Z}) \cong \mathbb{Z}_2$이므로 원소가 $2$개입니다.
:::

## 확인 질문

:::check[$H_1(K; R)$는 언제 $H_1(K; \mathbb{Z}) \otimes_{\mathbb{Z}} R$와 동형인가?]
$H_0(K; \mathbb{Z})$가 꼬임 없으면 (6)에 의해 모든 $R$에서 그렇습니다. 예컨대 $H_0(K; \mathbb{Z}) \cong \mathbb{Z}$이면 $\operatorname{Tor}_1^{\mathbb{Z}}(H_0(K; \mathbb{Z}), R)$는 영가군입니다. $H_1$의 꼬임은 $H_1(K; R)$에는 텐서곱으로, $H_2(K; R)$에는 $\operatorname{Tor}_1$로 나타납니다.
:::

:::check[$K = \emptyset$이면 (2)는 무엇을 말하는가?]
모든 $C_q$가 영가군이므로 $Z_q$, $B_q$, $H_q$도 영가군이고, 길이 $0$인 기저를 갖습니다. 세 항이 모두 영가군인 짧은 완전열입니다. $p < 0$일 때도 같습니다. $p = 0$이면 $\operatorname{Tor}_1^D(H_{-1}, N)$이 영가군이므로 $\lambda$가 동형사상입니다.
:::
