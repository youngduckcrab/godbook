---
title: SO(3)의 기약 연속 표현
title_en: Irreducible Continuous Representations of SO(3)
aliases: [SO(3) 의 기약 표현의 분류, 회전군의 기약 연속 표현, irreducible representations of SO(3), irreducible representations of the rotation group, integer spin and half-integer spin]
kind: theorem
field: lie-groups
msc: ["22E45", "22E47"]
level: undergrad
summary: SU(2) 의 기약 연속 표현 Σ_m 가운데 두 겹 준동형을 거쳐 SO(3) 의 표현이 되는 것은 m 이 짝수인 것뿐이다. 그래서 SO(3) 의 기약 연속 표현의 차원은 홀수이고, 홀수 차원마다 동형을 무시하면 하나씩 있다. 3차원인 것은 ℝ³ 의 회전을 복소수로 옮긴 것이다.
requires: [set, function, function-composition, group-homomorphism, homomorphism-kernel-and-image, complex-field, complex-exponential-function, cosine-and-sine, vector-space-over-a-field, linear-maps-over-a-field, matrix-over-a-ring, matrix-product-over-a-ring, matrices-and-linear-maps-over-a-field, eigenvalue-over-a-field, rotation-group, rotation-about-an-axis, special-unitary-group, quaternion, conjugation-by-unit-quaternions, su2-to-so3, compactness-of-matrix-groups, unitary-groups-are-path-connected, lie-algebra, lie-algebras-of-classical-groups, continuous-homomorphism-of-matrix-groups, derivative-of-a-continuous-homomorphism, su2-and-so3-lie-algebras, lie-algebra-examples, representation-of-a-lie-algebra, sl2-weight-vectors, irreducible-representations-of-sl2, continuous-representation-and-lie-algebra, irreducible-representations-of-su2]
proof: full
sources:
  - ref: hall-groups-and-representations
    loc: "5장 Basic Representation Theory, 3절 Examples of Representations, 3.1소절, p.70; 8절 Group Versus Lie Algebra Representations, p.88–89 의 SO(3) 에 관한 글, Proposition 5.31, p.89, 증명, p.89–90, Lemma 5.32, (5.12), p.90; 9절 Covering Groups, Theorem 5.41, p.96; 10절 Exercises, 연습문제 4, p.96, 연습문제 7, p.97, 연습문제 16, 17, 19, p.99"
    checked: original
    note: "Proposition 5.31 은 𝔰𝔬(3) 의 기약 표현 σ_m 이 m 이 짝수일 때 SO(3) 의 표현에서 오고 홀수이면 오지 않는다는 것으로, (5)의 마지막 문장이다. (5)의 앞부분, 곧 𝔰𝔬(3) 의 기약 표현이 σ_m = π_m ∘ φ 꼴이라는 것은 그 앞의 글(p.89)에 있다. 짝수일 때의 증명은 Π_m(−I) = I 이므로 Σ_m(R) = Π_m(U) 로 정할 수 있다는 것이고, (1)과 같은 생각이다. 출처가 'It is easy to see' 로 넘기는 부분을 이 항목은 콤팩트한 군에서 나가는 준동형의 정리로 보인다. 홀수일 때 출처는 exp(2πF₁) = I 와 exp(2πσ_m(F₁)) = −I 를 비교하고, 이 항목은 −𝟏 에서의 값을 비교한다. m = 1 인 경우가 연습문제 7 이다. 이 항목의 둘째 확인 질문은 m = 1 일 때 p.89–90 의 계산과 연습문제 7 의 힌트를 따른다. 출처의 F₁ 은 이 사이트의 K_{e₁} 이다. p.89 는 l = m/2 가 정수인 것을 'integer spin', 나머지를 'half-integer spin' 이라 부르는 물리 문헌의 이름을 소개한다. Theorem 5.41(증명은 연습문제 19)은 리 대수의 표현이 G 의 표현에서 오는 것과 덮는 군의 표현의 핵이 덮는 준동형의 핵을 포함하는 것이 같다는 것으로, (1)의 조건 Ker Φ_rot ⊆ Ker Σ_m 의 일반형이다. (4)의 표준 표현은 3.1소절이 ℝ³ 위의 것으로 들고, 연습문제 4 는 그것이 딸림 표현과 동형임을 보이라고 한다. 첫째 예시에 나오는 회전의 고윳값 exp(iθ), 1, exp(−iθ) 는 연습문제 16 의 힌트에 있다."
  - ref: etingof-lie-groups
    loc: "35절 Representations of compact Lie groups, 35.4 An alternative formulation of the Peter-Weyl theorem, Exercise 35.7 (ii), p.181; 32.5절 Representations of complex, real and quaternionic type, Example 32.13, p.167; 38.2절 Bound states, p.195–196; 39.3절 Spin, p.199–200"
    checked: original
    note: "'the irreducible representations are L_{2m} for m ≥ 0' 라고 증명 없이 쓴다. (2)와 같은 사실이고, 출처의 L_{2m} 은 차원이 2m + 1 인 표현이므로(L_n 의 차원이 n + 1 이라는 것은 Example 32.13) 이 항목의 Σ′_{2m} 에 대응한다. p.195–196 은 구면 위의 함수의 공간을 L_{2ℓ} 들로 쪼개고, L_{2ℓ} 안에서 한 축 둘레의 각 θ 에 exp(imθ) 로 따르는 함수를 −ℓ ≤ m ≤ ℓ 마다 하나씩 든다. 이 지수들은 (3)의 지수들과 같다. p.200 은 L_n 의 n 이 홀수인 것들의 합이 SO(3) 의 표현이 아니라 −Id 가 −1 로 작용하는 SU(2) 의 표현이라고 적는다((1))."
status: reviewed
review_note: "2026-12-22 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-22
added: 2026-12-22
---

:::statement
$\Phi_{\mathrm{rot}} : \operatorname{SU}(2) \to \operatorname{SO}(3)$은 [[conjugation-by-unit-quaternions|단위 사원수의 켤레 작용]], $\operatorname{Rot}(u, \theta)$와 $K_v$는 [[rotation-about-an-axis|축과 각으로 정한 회전]], $\mathfrak{su}(2)$와 $\mathfrak{so}(3)$은 [[lie-algebras-of-classical-groups|고전적인 행렬군의 리 대수]]의 것이다. 연속 표현, 기약, 동형 $\cong$, 자명한 연속 표현과 표준 연속 표현, $\Sigma_*$는 [[continuous-representation-and-lie-algebra|연속 표현과 리 대수의 표현]]의 것이고, $\Sigma_m$과 $\mathbb{C}^{m+1}$의 기저 $u_0, \dots, u_m$은 [[irreducible-representations-of-su2|SU(2)의 기약 연속 표현]]의 것이다. $m$은 $0$ 이상인 정수이다. $\operatorname{SO}(3)$은 $\mathbb{R}$ 위의 닫힌 행렬군이고, 그 연속 표현의 값은 복소 행렬이다. 정수와 실수를 복소수 자리에 쓰면 [[complex-field|복소수체]]의 (3)의 약속으로 읽는다.

1. (짝수인 $m$) $\Sigma_m = \Sigma' \circ \Phi_{\mathrm{rot}}$인 함수 $\Sigma' : \operatorname{SO}(3) \to GL_{m+1}(\mathbb{C})$가 있는 것은 정확히 $m$이 짝수일 때이다. $m$이 짝수이면 그런 $\Sigma'$은 정확히 하나이고 $\operatorname{SO}(3)$의 $m + 1$차원 연속 표현이다. 이것을 $\Sigma'_m$으로 쓴다.
2. (분류)
   - (i) $m$이 짝수이면 $\Sigma'_m$은 기약이다.
   - (ii) $\Sigma$가 $\operatorname{SO}(3)$의 $N$차원 기약 연속 표현이면 $N$은 홀수이고 $\Sigma \cong \Sigma'_{N-1}$이다. 따라서 $\operatorname{SO}(3)$의 두 기약 연속 표현이 동형인 것은 정확히 차원이 같을 때이다.
3. (한 축 둘레의 회전) $m$이 짝수이고 $\theta$가 실수이면 $0 \le k \le m$에서
   $$
   \begin{aligned}
   &\Sigma'_m(\operatorname{Rot}(e_1, \theta))u_k \\
   &\quad = \exp\Bigl(i\bigl(\tfrac{m}{2} - k\bigr)\theta\Bigr)u_k
   \end{aligned}
   $$
   이다.
4. (작은 $m$) $\Sigma'_0$은 $1$차원 자명한 연속 표현이다. $Q$에서의 값이 $\iota(Q)$인 $\operatorname{SO}(3)$의 표준 연속 표현은 기약이고 $\Sigma'_2$와 동형이다.
5. (리 대수의 표현과의 비교) $m$마다
   $$
   \rho_m = (\Sigma_m)_* \circ \operatorname{Lie}(\Phi_{\mathrm{rot}})^{-1}
   $$
   은 리 대수 $\mathfrak{so}(3)$의 $m + 1$차원 기약 표현이고, $\mathfrak{so}(3)$의 모든 기약 표현은 정확히 한 $m$에 대하여 $\rho_m$과 표현으로서 동형이다. $\rho_m$이 $\operatorname{SO}(3)$의 어떤 연속 표현 $\Sigma$의 $\Sigma_*$와 표현으로서 동형인 것은 정확히 $m$이 짝수일 때이다.
:::

:::english
Let $\Phi_{\mathrm{rot}} : \operatorname{SU}(2) \to \operatorname{SO}(3)$ be the conjugation action of unit quaternions, $\operatorname{Rot}(u, \theta)$ the rotation with axis $u$ and angle $\theta$, $K_v$ the matrix of the cross product with $v$, and $\mathfrak{su}(2)$, $\mathfrak{so}(3)$ the Lie algebras of the two groups. Continuous representations, irreducibility, isomorphism $\cong$, trivial and standard continuous representations and $\Sigma_*$ are those of the entry on continuous representations and representations of the Lie algebra; $\Sigma_m$ and the basis $u_0, \dots, u_m$ of $\mathbb{C}^{m+1}$ are those of the entry on irreducible continuous representations of $\operatorname{SU}(2)$. Here $m$ is an integer with $m \ge 0$. $\operatorname{SO}(3)$ is a closed matrix group over $\mathbb{R}$, and its continuous representations take complex matrices as values. Integers and real numbers written in place of complex numbers are read through $\iota : \mathbb{R} \to \mathbb{C}$.

1. (Even $m$) There is a function $\Sigma' : \operatorname{SO}(3) \to GL_{m+1}(\mathbb{C})$ with $\Sigma_m = \Sigma' \circ \Phi_{\mathrm{rot}}$ exactly when $m$ is even. If $m$ is even, there is exactly one such $\Sigma'$, and it is an $(m + 1)$-dimensional continuous representation of $\operatorname{SO}(3)$. It is written $\Sigma'_m$.
2. (Classification)
   - (i) If $m$ is even, $\Sigma'_m$ is irreducible.
   - (ii) If $\Sigma$ is an $N$-dimensional irreducible continuous representation of $\operatorname{SO}(3)$, then $N$ is odd and $\Sigma \cong \Sigma'_{N-1}$. Hence two irreducible continuous representations of $\operatorname{SO}(3)$ are isomorphic exactly when they have the same dimension.
3. (Rotations about one axis) If $m$ is even and $\theta$ is a real number, then for $0 \le k \le m$
   $$
   \begin{aligned}
   &\Sigma'_m(\operatorname{Rot}(e_1, \theta))u_k \\
   &\quad = \exp\Bigl(i\bigl(\tfrac{m}{2} - k\bigr)\theta\Bigr)u_k.
   \end{aligned}
   $$
4. (Small $m$) $\Sigma'_0$ is the $1$-dimensional trivial continuous representation. The standard continuous representation of $\operatorname{SO}(3)$, whose value at $Q$ is $\iota(Q)$, is irreducible and isomorphic to $\Sigma'_2$.
5. (Comparison with representations of the Lie algebra) For each $m$,
   $$
   \rho_m = (\Sigma_m)_* \circ \operatorname{Lie}(\Phi_{\mathrm{rot}})^{-1}
   $$
   is an $(m + 1)$-dimensional irreducible representation of the Lie algebra $\mathfrak{so}(3)$, and every irreducible representation of $\mathfrak{so}(3)$ is isomorphic as a representation to $\rho_m$ for exactly one $m$. $\rho_m$ is isomorphic as a representation to $\Sigma_*$ for some continuous representation $\Sigma$ of $\operatorname{SO}(3)$ exactly when $m$ is even.
:::

## 직관

회전 하나에는 단위 사원수가 $U$와 $-U$ 둘 있습니다. $\operatorname{SU}(2)$의 표현을 회전에 대한 표현으로 읽으려면 이 둘에서 값이 같아야 합니다. $\Sigma_m$에서 부호는 $m$차 다항함수의 변수에 $-1$을 곱한 만큼, 곧 $(-1)^m$만큼 나타나므로, $m$이 짝수일 때만 회전마다 값이 하나로 정해집니다. 그때 차원 $m + 1$은 홀수입니다.

거꾸로 $\operatorname{SO}(3)$의 표현은 $\Phi_{\mathrm{rot}}$를 거쳐 언제나 $\operatorname{SU}(2)$의 표현으로 읽을 수 있습니다. $\Phi_{\mathrm{rot}}$가 전사이므로 나오는 행렬이 모두 같고, 기약인지도 그대로입니다. 그래서 새로 분류할 것이 없고 $\operatorname{SU}(2)$의 목록에서 짝수인 것만 남기면 됩니다.

(5)는 리 대수가 놓치는 것을 보여 줍니다. 두 군의 리 대수는 동형이므로 $\mathfrak{so}(3)$에는 짝수 차원의 기약 표현도 있습니다. 그런 표현을 군으로 옮기려 하면 한 바퀴 돌았을 때 항등행렬이 아니라 $-1$배로 돌아옵니다. 물리학에서는 $m/2$를 스핀이라 부르고, $m/2$가 정수가 아닌 것을 반정수 스핀이라 합니다.

## 증명

:::idea
$\Phi_{\mathrm{rot}}$는 콤팩트한 군에서 나가는 전사인 연속 준동형이고 핵이 $\{\mathbf{1}, -\mathbf{1}\}$이다. 그러므로 $-\mathbf{1}$에서 단위행렬이 되는 연속 준동형만, 그리고 그런 것은 모두, $\operatorname{SO}(3)$을 거쳐 간다. (4)는 $\mathbb{C}^3$에서 $H$의 고윳값이 $2$이고 $X$로 사라지는 벡터를 찾으면 차원으로 끝난다.
:::

:::hint
$\Sigma_m(-\mathbf{1})$은 무엇인가?
:::

:::hint
$\Sigma$가 $\operatorname{SO}(3)$의 기약 연속 표현이면 $\Sigma \circ \Phi_{\mathrm{rot}}$는 $\operatorname{SU}(2)$의 기약 연속 표현이다. $-\mathbf{1}$에서의 값은?
:::

:::hint
(4)에서 $H = -i\,\mathbf{i}$이고 $\mathbf{i} = \widehat{e_1}$이다. $-2i\,\iota(K_{e_1})$의 고유벡터를 구하라.
:::

:::proof
[[continuous-representation-and-lie-algebra|연속 표현과 리 대수의 표현]]을 "연속 표현 항목", [[irreducible-representations-of-su2|SU(2)의 기약 연속 표현]]을 "SU(2) 항목"으로 줄여 부른다. $\Phi_{\mathrm{rot}}$는 전사이고 $\operatorname{Ker} \Phi_{\mathrm{rot}} = \{\mathbf{1}, -\mathbf{1}\}$이다([[su2-to-so3|SU(2) 에서 SO(3) 로의 두 겹 준동형]]의 (2), (3)).

**1의 증명.** $\Sigma_m = \Sigma' \circ \Phi_{\mathrm{rot}}$인 함수 $\Sigma'$이 있으면 $\Phi_{\mathrm{rot}}(-\mathbf{1}) = \Phi_{\mathrm{rot}}(\mathbf{1})$이므로 $\Sigma_m(-\mathbf{1}) = \Sigma_m(\mathbf{1}) = I_{m+1}$이다. SU(2) 항목의 (3)에 의해 $\Sigma_m(-\mathbf{1}) = (-1)^m I_{m+1}$이므로 $m$은 짝수이다. 거꾸로 $m$이 짝수이면 $\operatorname{Ker} \Phi_{\mathrm{rot}} \subseteq \operatorname{Ker} \Sigma_m$이다. $\operatorname{SU}(2)$는 콤팩트하므로([[compactness-of-matrix-groups|행렬군의 콤팩트성]]의 (2)) [[continuous-homomorphism-of-matrix-groups|행렬군의 연속 준동형]]의 (4)의 (iii)에 의해 그런 $\Sigma'$이 정확히 하나 있고 연속 준동형이다.

**2의 증명.** (i) $\Sigma'_m \circ \Phi_{\mathrm{rot}} = \Sigma_m$은 기약이고(SU(2) 항목의 (5)) $\Phi_{\mathrm{rot}}$는 전사이므로, 연속 표현 항목의 (8)의 (i)에 의해 $\Sigma'_m$은 기약이다.

(ii) 같은 (8)의 (i)에 의해 $\Sigma \circ \Phi_{\mathrm{rot}}$는 $\operatorname{SU}(2)$의 $N$차원 기약 연속 표현이다. SU(2) 항목의 (6)에 의해 $m = N - 1$일 때 $\Sigma \circ \Phi_{\mathrm{rot}} \cong \Sigma_m$이다. $P$가 가역인 얽힘 행렬이면
$$
\begin{aligned}
\Sigma_m(-\mathbf{1}) &= P\,\Sigma(\Phi_{\mathrm{rot}}(-\mathbf{1}))P^{-1} \\
&= P\,I_N P^{-1} = I_N
\end{aligned}
$$
이므로 $m$은 짝수이고 $N$은 홀수이다. $\Sigma \circ \Phi_{\mathrm{rot}} \cong \Sigma'_m \circ \Phi_{\mathrm{rot}}$이므로 연속 표현 항목의 (8)의 (ii)에 의해 $\Sigma \cong \Sigma'_m$이다. 차원이 같은 두 기약 연속 표현은 같은 $\Sigma'_{N-1}$과 동형이고, 동형이면 차원이 같다.

**3의 증명.** $\zeta = \exp(i\theta/2)$로 두면 $|\zeta| = 1$이고 $\zeta = \cos\frac{\theta}{2} + i\sin\frac{\theta}{2}$이므로
$$
\begin{aligned}
&\operatorname{diag}(\zeta, \overline{\zeta}) \\
&\quad = \cos\tfrac{\theta}{2}\,\mathbf{1} + \sin\tfrac{\theta}{2}\,\mathbf{i}
\end{aligned}
$$
이다. $\mathbf{i} = \widehat{e_1}$이므로 두 겹 준동형의 (1)에 의해 $\Phi_{\mathrm{rot}}$는 이것을 $\operatorname{Rot}(e_1, \theta)$로 보낸다. 따라서 $\Sigma'_m(\operatorname{Rot}(e_1, \theta))u_k = \Sigma_m(\operatorname{diag}(\zeta, \overline{\zeta}))u_k = \zeta^{m-2k}u_k$이고, $\zeta^{m-2k} = \exp(i(m - 2k)\theta/2)$이다.

**4의 증명.** $\Sigma_0$이 자명하므로 $\Sigma'_0$도 자명하다. $\operatorname{SO}(3)$의 표준 연속 표현을 $\Sigma$라 하고 $\Sigma'' = \Sigma \circ \Phi_{\mathrm{rot}}$라 하자. 이것은 $\operatorname{SU}(2)$의 $3$차원 연속 표현이다. 연속 표현 항목의 (3), (8)과 [[su2-and-so3-lie-algebras|𝔰𝔲(2) 와 𝔰𝔬(3)]]의 (3)에 의해 $v \in \mathbb{R}^3$에서
$$
\Sigma''_*(\widehat{v}) = 2T_{\iota(K_v)}
$$
이다. $\mathfrak{sl}_2(\mathbb{C})$의 원소로서 $H = -i\,\mathbf{i} = -i\,\widehat{e_1}$이므로 $\mathsf{h} = \Sigma''^{\,\mathbb{C}}_*(H)$는 행렬 $-2i\,\iota(K_{e_1})$의 사상이다. $K_{e_1}$은 $(x_1, x_2, x_3)$을 $(0, -x_3, x_2)$로 보내므로 $w = (0, 1, -i) \in \mathbb{C}^3$에 대하여
$$
\begin{aligned}
\mathsf{h}w &= -2i\,(0, i, 1) \\
&= (0, 2, -2i) = 2w
\end{aligned}
$$
이다. $\mathsf{e} = \Sigma''^{\,\mathbb{C}}_*(X)$라 하자. [[sl2-weight-vectors|sl₂(ℂ)의 표현과 H의 고유벡터]]의 (1)에 의해 $\mathsf{e}w$는 $0$이거나 고윳값 $4$에 속하는 $\mathsf{h}$의 고유벡터이다. 그런데 $K_{e_1}K_{e_1}K_{e_1} = -K_{e_1}$이므로([[rotation-about-an-axis|축과 각으로 정한 회전]]의 (1)의 (iii)) $\mathsf{h} \circ \mathsf{h} \circ \mathsf{h} = 4\mathsf{h}$이고, $\mathsf{h}$의 고윳값 $\lambda$는 $\lambda^3 = 4\lambda$를 만족한다. $4^3 \ne 4 \cdot 4$이므로 $4$는 고윳값이 아니고 $\mathsf{e}w = 0$이다. $w \ne 0$이고 차원이 $3 = 2 + 1$이므로 [[irreducible-representations-of-sl2|sl₂(ℂ)의 기약 표현]]의 (4)에 의해 $\Sigma''^{\,\mathbb{C}}_* \cong \mathcal{V}_2$이고, 이것은 기약 표현이다. 연속 표현 항목의 (7)에 의해 $\Sigma''$은 기약이고, (8)의 (i)에 의해 $\Sigma$도 기약이다. 차원이 $3$이므로 (2)의 (ii)에 의해 $\Sigma \cong \Sigma'_2$이다.

**5의 증명.** $\operatorname{Lie}(\Phi_{\mathrm{rot}}) : \mathfrak{su}(2) \to \mathfrak{so}(3)$은 리 대수의 동형사상이다(𝔰𝔲(2) 와 𝔰𝔬(3) 의 (3)). 따라서 $\rho_m$은 표현이고([[representation-of-a-lie-algebra|리 대수의 표현]]의 (2)의 (iii)), $\rho_m$의 값 전체는 $(\Sigma_m)_*$의 값 전체와 같으므로 불변 부분공간도 같다. SU(2) 항목의 (5)와 연속 표현 항목의 (4)의 (ii)에 의해 $(\Sigma_m)_*$는 기약 표현이고($\operatorname{SU}(2)$는 [[unitary-groups-are-path-connected|유니터리 군의 경로연결성]]의 (3)에 의해 연결이다) $\rho_m$도 그렇다. $\rho$가 $\mathfrak{so}(3)$의 기약 표현이면 같은 까닭으로 $\rho \circ \operatorname{Lie}(\Phi_{\mathrm{rot}})$는 $\mathfrak{su}(2)$의 기약 표현이고, SU(2) 항목의 (6)의 (ii)에 의해 어떤 $m$의 $(\Sigma_m)_*$와 동형이다. 그 얽힘 사상은 $\rho$에서 $\rho_m$으로의 얽힘 사상이기도 하다. 차원이 $m$을 정한다.

$m$이 짝수이면 $\Sigma'_m \circ \Phi_{\mathrm{rot}} = \Sigma_m$이므로 연속 표현 항목의 (8)에 의해 $(\Sigma'_m)_* \circ \operatorname{Lie}(\Phi_{\mathrm{rot}}) = (\Sigma_m)_*$, 곧 $(\Sigma'_m)_* = \rho_m$이다. 거꾸로 $\operatorname{SO}(3)$의 연속 표현 $\Sigma$의 $\Sigma_*$가 $\rho_m$과 동형이라 하자. $\rho_m$이 기약 표현이므로 $\Sigma_*$도 기약 표현이고, 연속 표현 항목의 (4)의 (i)에 의해 $\Sigma$는 $m + 1$차원 기약 연속 표현이다. (2)의 (ii)에 의해 $m + 1$은 홀수이다.
:::

## 예시와 반례

:::example[$\Sigma_2$와 3차원 회전을 잇는 행렬]
(4)의 동형을 식으로 적을 수 있습니다. $w = (0, 1, -i)$에서 시작해
$$
C = \begin{pmatrix} 0 & -i & 0 \\ 1 & 0 & 1 \\ -i & 0 & i \end{pmatrix}
$$
로 두면 $\det C = -2$이고, 모든 $U \in \operatorname{SU}(2)$에서 $C\,\Sigma_2(U) = \iota(\Phi_{\mathrm{rot}}(U))\,C$입니다. 예컨대 $U = \operatorname{diag}(\zeta, \overline{\zeta})$이고 $\zeta = \exp(i\theta/2)$이면 $\Sigma_2(U) = \operatorname{diag}(\exp(i\theta), 1, \exp(-i\theta))$입니다. 이에 맞게 $C$의 첫째 열 $w$는 $\iota(\operatorname{Rot}(e_1, \theta))$에 의해 $\exp(i\theta)$배가 되고, 둘째 열 $-ie_1$은 그대로이며, 셋째 열 $(0, 1, i)$는 $\exp(-i\theta)$배가 됩니다.
:::

:::example[5차원 표현에서 반 바퀴 회전]
$m = 4$이면 (3)에 의해 $\Sigma'_4(\operatorname{Rot}(e_1, \theta))$는 대각성분이 $\exp(2i\theta)$, $\exp(i\theta)$, $1$, $\exp(-i\theta)$, $\exp(-2i\theta)$인 대각행렬입니다. $\theta = \pi$이면 $\operatorname{diag}(1, -1, 1, -1, 1)$이고, $\theta = 2\pi$이면 $I_5$입니다. $\operatorname{Rot}(e_1, 2\pi) = I_3$과 맞습니다.
:::

:::counterexample[O(3)에는 1차원 기약 연속 표현이 둘 이상 있다]
(2)에서 $\operatorname{SO}(3)$을 $\operatorname{O}(3)$으로 바꾸면 성립하지 않습니다. $\operatorname{O}(3)$의 $1$차원 자명한 연속 표현과, $Q$에서의 값이 성분이 $\iota(\det Q)$인 $1 \times 1$ 행렬인 $1$차원 연속 표현은 모두 기약이고 차원이 같습니다. 그러나 $-I_3$에서의 값의 성분이 $1$과 $-1$로 다르고 $1 \times 1$ 행렬은 서로 교환하므로 동형이 아닙니다.
:::

:::counterexample[회전마다 단위 사원수를 골라 $\Sigma_1$을 쓰면 준동형이 되지 않는다]
회전 $Q$마다 $\Phi_{\mathrm{rot}}(s(Q)) = Q$인 $s(Q) \in \operatorname{SU}(2)$를 정하는 어떤 함수 $s$가 있다고 하고 $\Sigma(Q) = \Sigma_1(s(Q))$로 둡시다. $Q = \operatorname{Rot}(e_1, \pi)$이면 $s(Q)$는 $\mathbf{i}$이거나 $-\mathbf{i}$이고, 어느 쪽이든 $\Sigma(Q)\Sigma(Q) = \Sigma_1(\mathbf{i}^2) = \Sigma_1(-\mathbf{1}) = -I_2$입니다. $QQ = I_3$이므로 $\Sigma$가 준동형이라면 이 값은 $I_2$여야 합니다. 따라서 연속을 요구하지 않아도 준동형이 되지 않습니다.
:::

## 확인 질문

:::check[$\Sigma$가 SO(3)의 7차원 기약 연속 표현이면, 축이 $u$이고 각이 $\pi/3$인 회전에서의 값의 고윳값은 무엇인가?]
$j = 3, 2, 1, 0, -1, -2, -3$에 대한 $\exp(ij\pi/3)$이고, 서로 다른 값은 여섯입니다. (2)에 의해 $\Sigma \cong \Sigma'_6$이므로 $\Sigma_6(U)$의 고윳값을 구하면 됩니다. 여기서 $\Phi_{\mathrm{rot}}(U) = \operatorname{Rot}(u, \pi/3)$인 $U = \cos\frac{\pi}{6}\,\mathbf{1} + \sin\frac{\pi}{6}\,\widehat{u}$는 [[unitary-groups-are-path-connected|유니터리 군의 경로연결성]]의 (2)에 의해 어떤 $V \in \operatorname{U}(2)$와 $|\zeta| = 1$인 $\zeta$로 $V\operatorname{diag}(\zeta, \overline{\zeta})V^*$로 쓸 수 있습니다. $V$에 절댓값이 $1$인 수를 곱해도 이 식은 그대로이므로 $\det V = 1$, 곧 $V \in \operatorname{SU}(2)$로 잡을 수 있고, $\Sigma_6(U)$는 $\Sigma_6(\operatorname{diag}(\zeta, \overline{\zeta}))$와 닮았습니다. $\zeta + \overline{\zeta} = \operatorname{tr} U = 2\cos\frac{\pi}{6}$이므로 $\zeta$는 $\exp(i\pi/6)$이거나 그 켤레입니다. 그러므로 $\Sigma_6(U)$의 고윳값은 $\zeta^{6-2k}$($0 \le k \le 6$)이고, 이것은 위의 일곱 수입니다. $j = 3$과 $j = -3$에서는 둘 다 $-1$입니다.
:::

:::check[$\rho_1$이 SO(3)의 연속 표현에서 오지 않는다는 것을 한 바퀴 회전만으로 보일 수 있는가?]
보일 수 있습니다. $\Sigma_*$가 $\rho_1$과 동형인 $\operatorname{SO}(3)$의 연속 표현 $\Sigma$가 있다고 합시다. $I_3 = \operatorname{Rot}(e_1, 2\pi) = \exp(2\pi K_{e_1})$이므로([[lie-algebra-examples|행렬군의 리 대수의 예]]의 (4)) $\Sigma(I_3) = \exp(2\pi\operatorname{Lie}(\Sigma)K_{e_1})$입니다. $\rho_1(K_{e_1}) = (\Sigma_1)_*(\frac{1}{2}\mathbf{i})$는 SU(2) 항목의 (4)에 의해 $u_0$을 $\frac{i}{2}u_0$으로, $u_1$을 $-\frac{i}{2}u_1$로 보냅니다. 그래서 $\operatorname{Lie}(\Sigma)K_{e_1}$은 $\operatorname{diag}(\frac{i}{2}, -\frac{i}{2})$와 닮았고, 그 $2\pi$배의 지수는 $\operatorname{diag}(\exp(i\pi), \exp(-i\pi)) = -I_2$입니다. $\Sigma(I_3) = I_2$와 어긋납니다.
:::
