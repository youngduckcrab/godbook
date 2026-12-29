---
title: 합친 레지스터와 텐서곱
title_en: Joint Registers and Tensor Products
aliases: [joint register, compound system, 합친 레지스터, 벡터의 텐서곱, 작용소의 텐서곱, 크로네커 곱, Kronecker product, 맞바꿈 사상, swap operator, 레지스터의 묶음, 되묶는 전단사]
kind: proposition
field: quantum-theory
msc: ["81P68", "15A69"]
level: undergrad
summary: "두 레지스터를 합친 레지스터는 곱집합이다. 그 상태공간에서 벡터의 텐서곱과 작용소의 텐서곱을 값과 성분의 곱으로 정하고, 합성, 수반, 내적, 대각합이 자리마다 계산됨을 보인다. 이 사이트의 벡터공간의 텐서곱과의 관계, 셋 이상의 레지스터를 묶는 방법이 상관없다는 것, 자리를 바꾸는 사상도 다룬다."
requires: [quantum-register, rank-one-operators, quantum-state-vector, projective-measurement, sum-over-a-finite-set-in-an-abelian-group, product-over-a-finite-set-in-a-commutative-ring, function-space-on-a-finite-set, complex-conjugate, modulus-of-complex-number, norm-in-complex-inner-product-space, complex-adjoint-map, complex-self-adjoint-map, unitary-map, trace-of-linear-map-over-a-field, tensor-product-of-vector-spaces, universal-property-of-tensor-product, tensor-product-of-linear-maps, operations-on-countable-sets, cartesian-product, injective-surjective-bijective, discrete-probability-space, random-variable-and-its-distribution, independent-random-variables]
proof: full
sources:
  - ref: watrous-quantum-information
    loc: "Lesson 2, Independence and tensor products for three or more systems, p.33; Tensor products of matrices, pp.41–42; Independent operations (continued), pp.42–43; Quantum states, pp.43–44; Tensor products of quantum state vectors, p.45; Entangled states, p.46; Partial measurements for three or more systems, pp.53–54; Independent unitary operations, pp.58–60; The swap operation, pp.60–61; Lesson 3, Non-orthogonal states cannot be perfectly discriminated, p.91"
    checked: original
    note: "출처는 두 행렬의 텐서곱을 성분의 곱으로 정하고, 벡터의 텐서곱에서의 값으로 정해지는 하나뿐인 행렬이라고 적는다. (2)의 (i)과 같은 말이다. 곱을 보존한다는 것과 노름이 곱이라는 것도 있다. 출처는 셋 이상의 텐서곱을 성분의 곱으로 적고 두 인자의 텐서곱을 되풀이하여 정해도 된다고 적는다(p.33, p.42). 이 항목은 묶는 방법 사이의 전단사를 따로 정해 증명한다. 증명은 이 항목의 기호로 새로 썼다. p.46 은 성분의 값을 견주어 두 벡터의 텐서곱이 아닌 상태를 보인다. 반례 '두 벡터의 텐서곱으로 쓸 수 없는 상태벡터'와 같은 발상이다. p.54 는 자리의 이름을 붙여 텐서곱의 순서를 바꾸어 계산한다. (6)의 (ii)와 이어진다. pp.58–60 은 텐서곱의 켤레전치, 유니터리 행렬들의 텐서곱이 유니터리라는 것, 한 시스템에만 쓴 연산을 항등행렬과의 텐서곱으로 적는 것을 다룬다. (2)의 (iv), (v)와 예시 '두 큐비트의 한 자리에만 쓴 작용소'에 해당한다. pp.60–61 의 맞바꿈 연산은 두 시스템의 고전 상태의 집합이 같을 때의 (6)의 (i)이다. p.91 은 텐서곱의 내적이 내적의 곱이라고 적는다. (1)의 (iii)이다."
  - ref: de-wolf-quantum-computing
    loc: "1.2.1절, p.3; 1.3절 Qubits and quantum memory, p.7; 1장 연습문제 8, p.11; 부록 A.6 Tensor products, pp.196–197; A.7, p.197; A.10, p.198"
    checked: original
    note: "p.3 은 두 정규직교 기저의 텐서곱이 합친 공간을 생성한다고 적는다. (1)의 (ii), (iv)와 이어진다. 부록 A.6 은 크로네커 곱의 성질을 증명 없이 늘어놓고, A.7 에 텐서곱의 대각합이 대각합의 곱이라는 식이 있다. p.7 은 n 큐비트의 기준 벡터의 내적을 자리마다의 내적의 곱으로 적는다. (7)의 (iii)의 특별한 경우이다. 1장 연습문제 8 은 EPR 쌍이 두 큐비트의 텐서곱이 아님을 보이라고 한다. 반례 '두 벡터의 텐서곱으로 쓸 수 없는 상태벡터'와 같은 발상이다. A.10 은 |v⟩⟨v| 와 |w⟩⟨w| 의 텐서곱을 v ⊗ w 로 된 같은 꼴로 적는다. (2)의 (iv)의 마지막 식의 특별한 경우이다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
레지스터, 상태공간 $\mathbb{C}^X$, 한 점의 함수 $e_x$, 작용소와 그 성분 $T(y, x)$, 줄임 $ST$, $\mathsf{I}$, 정규직교 족, 전단사 $\theta$가 주는 $U_\theta$, $\mathbb{Z}_2^n$은 [[quantum-register|레지스터와 상태공간]]의 것이다. $uv^*$와 직교사영은 [[rank-one-operators|두 벡터가 정하는 작용소와 직교사영]], 상태벡터와 기준 측정의 확률 $m_\psi$는 [[quantum-state-vector|상태벡터와 전역 위상]], 사영 측정은 [[projective-measurement|사영 측정]]의 것이다. 자기수반은 [[complex-self-adjoint-map|복소 자기수반사상과 에르미트 행렬]], 수반사상 $T^*$는 [[complex-adjoint-map|복소 내적공간 사이의 수반사상]], 유니터리 사상은 [[unitary-map|유니터리 사상]], $\operatorname{tr}$은 [[trace-of-linear-map-over-a-field|체 위의 선형사상의 대각합]]의 것이다. 곱집합은 [[cartesian-product|순서쌍과 곱집합]], 유한집합 위의 곱 $\prod$는 [[product-over-a-finite-set-in-a-commutative-ring|가환환 값의 유한집합 위의 곱]], $\operatorname{Seq}(X_1, \dots, X_n)$은 [[operations-on-countable-sets|가산집합의 부분집합·상·곱집합]]의 것이다. $X$, $Y$, $Z$와 $X'$, $Y'$, $X''$, $Y''$은 레지스터이다.

**합친 레지스터.** $X \times Y$는 공집합이 아니고, [[sum-over-a-finite-set-in-an-abelian-group|아벨군 값의 유한집합 위의 합]]의 (9)에 의해 원소가 $|X|\,|Y|$개인 유한집합이므로 레지스터이다. 이것을 $X$와 $Y$를 **합친 레지스터**(joint register)라 한다. $\psi \in \mathbb{C}^{X \times Y}$의 $(x, y)$에서의 값은 $\psi(x, y)$로 쓴다.

**벡터의 텐서곱.** $u \in \mathbb{C}^X$, $v \in \mathbb{C}^Y$일 때 $(x, y)$에서의 값이
$$
(u \otimes v)(x, y) = u(x)\, v(y)
$$
인 $u \otimes v \in \mathbb{C}^{X \times Y}$를 $u$와 $v$의 **텐서곱**이라 한다.

**작용소의 텐서곱.** $A \in L(\mathbb{C}^X, \mathbb{C}^{X'})$, $B \in L(\mathbb{C}^Y, \mathbb{C}^{Y'})$일 때 성분이
$$
\begin{aligned}
&(A \otimes B)\bigl((x', y'), (x, y)\bigr) \\
&\quad = A(x', x)\, B(y', y)
\end{aligned}
$$
인 작용소 $A \otimes B \in L(\mathbb{C}^{X \times Y}, \mathbb{C}^{X' \times Y'})$을 $A$와 $B$의 **텐서곱**이라 한다. 이런 작용소는 레지스터와 상태공간의 (2)의 (ii)에 의해 정확히 하나 있다. $\otimes$는 덧셈보다 먼저 계산하고, $Au \otimes Bv$는 $(Au) \otimes (Bv)$, $A'A \otimes B'B$는 $(A'A) \otimes (B'B)$이다.

**같은 기호의 두 뜻.** [[tensor-product-of-vector-spaces|벡터공간의 텐서곱]]은 쌍선형 범함수들의 공간이어서 $\mathbb{C}^{X \times Y}$와 글자 그대로 같은 집합이 아니다. 이 항목과 이것을 쓰는 항목에서 상태공간의 벡터와 작용소에 쓴 $\otimes$는 언제나 위에서 정한 것이다. 두 뜻의 관계는 (3)에서만 다룬다.

**여러 레지스터의 묶음.** $n$이 자연수이고 $X_1, \dots, X_n$이 레지스터라 하자. 이 레지스터들의 **묶음**과 그 원소의 **$i$번째 성분**($1 \le i \le n$)을 다음 규칙으로 정한다.

- $\operatorname{Seq}(X_1, \dots, X_n)$, 곧 모든 $i$에서 값이 $X_i$에 속하는 $\{1, \dots, n\}$ 위의 함수 전체의 집합은 묶음이다(함수의 공역은 $X_1, \dots, X_n$의 합집합으로 둔다). $x$의 $i$번째 성분은 $x(i)$이다.
- $n = 1$이면 $X_1$도 묶음이고, 그 원소의 첫째 성분은 원소 자신이다.
- $1 \le k < n$이고 $P$가 $X_1, \dots, X_k$의 묶음, $Q$가 $X_{k+1}, \dots, X_n$의 묶음이면 $P \times Q$는 묶음이다. $(p, q)$의 $i$번째 성분은 $i \le k$이면 $p$의 $i$번째 성분, $i > k$이면 $q$의 $i - k$번째 성분이다.

이 규칙을 유한 번 써서 얻는 것만 묶음이고, 묶음이라 할 때는 얻은 방법까지 함께 이른다. $p$의 $i$번째 성분을 $p_i$로 쓴다. 예컨대 $(X \times Y) \times Z$와 $X \times (Y \times Z)$는 모두 $X, Y, Z$의 묶음이고, $\mathbb{Z}_2^n$은 $n$개의 $\mathbb{Z}_2$의 묶음 $\operatorname{Seq}(\mathbb{Z}_2, \dots, \mathbb{Z}_2)$이다.

$N = \{1, \dots, n\}$이라 하자. $P$가 $X_1, \dots, X_n$의 묶음이고 $u_i \in \mathbb{C}^{X_i}$($i \in N$)이면, $p \in P$에서의 값이 $\prod_{i \in N} u_i(p_i)$인 $\mathbb{C}^P$의 원소를 $u_1 \otimes \cdots \otimes u_n$으로 쓴다. $P'$이 레지스터 $X_1', \dots, X_n'$의 묶음이고 $A_i \in L(\mathbb{C}^{X_i}, \mathbb{C}^{X_i'})$이면, $(p', p)$ 성분이 $\prod_{i \in N} A_i(p_i', p_i)$인 $L(\mathbb{C}^P, \mathbb{C}^{P'})$의 원소를 $A_1 \otimes \cdots \otimes A_n$으로 쓴다. $n = 2$이고 $P = X_1 \times X_2$, $P' = X_1' \times X_2'$이면 위에서 정한 것과 같다.

다음이 성립한다.

1. (벡터) $u, u' \in \mathbb{C}^X$, $v, v' \in \mathbb{C}^Y$, $\alpha \in \mathbb{C}$라 하자.
   - (i) $(\alpha u + u') \otimes v = \alpha(u \otimes v) + u' \otimes v$이고 $u \otimes (\alpha v + v') = \alpha(u \otimes v) + u \otimes v'$이다. 따라서 유한집합 위의 합은 자리마다 $\otimes$ 밖으로 나온다.
   - (ii) $x \in X$, $y \in Y$이면 $e_x \otimes e_y = e_{(x, y)}$이다. $\psi \in \mathbb{C}^{X \times Y}$이면 $\psi = \sum_{x \in X} e_x \otimes w_x$인 $w_x \in \mathbb{C}^Y$($x \in X$)가 정확히 한 벌 있고 $w_x(y) = \psi(x, y)$이며, $\psi = \sum_{y \in Y} v_y \otimes e_y$인 $v_y \in \mathbb{C}^X$($y \in Y$)가 정확히 한 벌 있고 $v_y(x) = \psi(x, y)$이다.
   - (iii) $\langle u \otimes v, u' \otimes v' \rangle = \langle u, u' \rangle\, \langle v, v' \rangle$이고 $\lVert u \otimes v \rVert = \lVert u \rVert\, \lVert v \rVert$이다. $u \otimes v = 0$인 것은 정확히 $u = 0$이거나 $v = 0$일 때이다. $u$와 $v$가 상태벡터이면 $u \otimes v$는 $X \times Y$의 상태벡터이다.
   - (iv) $(b_a)_{a \in A}$가 $\mathbb{C}^X$의 정규직교 족, $(c_k)_{k \in K}$가 $\mathbb{C}^Y$의 정규직교 족이면 $(b_a \otimes c_k)_{(a, k) \in A \times K}$는 $\mathbb{C}^{X \times Y}$의 정규직교 족이다. 앞의 둘이 $\mathbb{C}^X$와 $\mathbb{C}^Y$의 정규직교 기저 족이면 뒤의 것은 $\mathbb{C}^{X \times Y}$의 정규직교 기저 족이다.
2. (작용소) $A, \tilde{A} \in L(\mathbb{C}^X, \mathbb{C}^{X'})$, $B, \tilde{B} \in L(\mathbb{C}^Y, \mathbb{C}^{Y'})$, $\alpha \in \mathbb{C}$라 하자.
   - (i) 모든 $u \in \mathbb{C}^X$, $v \in \mathbb{C}^Y$에서 $(A \otimes B)(u \otimes v) = Au \otimes Bv$이다. 모든 $u$, $v$에서 이 식을 만족하는 $L(\mathbb{C}^{X \times Y}, \mathbb{C}^{X' \times Y'})$의 원소는 $A \otimes B$ 하나뿐이다.
   - (ii) $(\alpha A + \tilde{A}) \otimes B = \alpha(A \otimes B) + \tilde{A} \otimes B$이고 $A \otimes (\alpha B + \tilde{B}) = \alpha(A \otimes B) + A \otimes \tilde{B}$이다. $\mathsf{I}_X \otimes \mathsf{I}_Y = \mathsf{I}_{X \times Y}$이다.
   - (iii) $A' \in L(\mathbb{C}^{X'}, \mathbb{C}^{X''})$, $B' \in L(\mathbb{C}^{Y'}, \mathbb{C}^{Y''})$이면 $(A' \otimes B')(A \otimes B) = A'A \otimes B'B$이다. 특히
     $$
     \begin{aligned}
     A \otimes B &= (A \otimes \mathsf{I}_{Y'})(\mathsf{I}_X \otimes B) \\
     &= (\mathsf{I}_{X'} \otimes B)(A \otimes \mathsf{I}_Y)
     \end{aligned}
     $$
     이다.
   - (iv) $(A \otimes B)^* = A^* \otimes B^*$이다. $X' = X$, $Y' = Y$이면 $\operatorname{tr}(A \otimes B) = \operatorname{tr} A \cdot \operatorname{tr} B$이다. $u \in \mathbb{C}^{X'}$, $w \in \mathbb{C}^X$, $v \in \mathbb{C}^{Y'}$, $z \in \mathbb{C}^Y$이면 $uw^* \otimes vz^* = (u \otimes v)(w \otimes z)^*$이다.
   - (v) $A$와 $B$가 유니터리 사상이면 $A \otimes B$도 유니터리 사상이다. $X' = X$, $Y' = Y$이고 $A$와 $B$가 직교사영이면 $A \otimes B$도 직교사영이고, $A$와 $B$가 자기수반이면 $A \otimes B$도 자기수반이다.
3. (벡터공간의 텐서곱과의 관계) 이 번호에서만 벡터공간 $\mathbb{C}^X$와 $\mathbb{C}^Y$의 [[tensor-product-of-vector-spaces|텐서곱]]을 $\mathcal{T}_{X, Y}$로, 그 순수 텐서를 $t(u, v)$로, [[tensor-product-of-linear-maps|선형사상의 텐서곱]]을 $t(A, B) \in L(\mathcal{T}_{X, Y}, \mathcal{T}_{X', Y'})$로 쓴다. 모든 $u \in \mathbb{C}^X$, $v \in \mathbb{C}^Y$에서 $\kappa_{X, Y}(t(u, v)) = u \otimes v$인 선형사상 $\kappa_{X, Y} : \mathcal{T}_{X, Y} \to \mathbb{C}^{X \times Y}$가 정확히 하나 있다. 이것은 동형사상이고, (2)의 $A$, $B$에 대하여 $\kappa_{X', Y'} \circ t(A, B) = (A \otimes B) \circ \kappa_{X, Y}$이다.
4. (전단사로 옮기기) $\theta : X \to X'$과 $\eta : Y \to Y'$이 전단사이고 $\psi, \varphi \in \mathbb{C}^X$, $T \in L(\mathbb{C}^X, \mathbb{C}^Y)$라 하자.
   - (i) 모든 $x \in X$에서 $(U_\theta\psi)(\theta(x)) = \psi(x)$이고, $\langle U_\theta\psi, U_\theta\varphi \rangle = \langle \psi, \varphi \rangle$이다. $\psi$가 $X$의 상태벡터인 것은 정확히 $U_\theta\psi$가 $X'$의 상태벡터일 때이고, 이때 $m_{U_\theta\psi}(\theta(x)) = m_\psi(x)$이다.
   - (ii) $U_\eta TU_\theta^*$의 $(\eta(y), \theta(x))$ 성분은 $T(y, x)$이고, $(U_\eta TU_\theta^*)(U_\theta\psi) = U_\eta(T\psi)$이다. $\zeta : Z \to Z'$도 전단사이고 $S \in L(\mathbb{C}^Y, \mathbb{C}^Z)$이면 $(U_\zeta SU_\eta^*)(U_\eta TU_\theta^*) = U_\zeta(ST)U_\theta^*$이다($Z'$도 레지스터이다). $(U_\eta TU_\theta^*)^* = U_\theta T^*U_\eta^*$이고 $U_\theta\mathsf{I}_XU_\theta^* = \mathsf{I}_{X'}$이다. $T$가 유니터리 사상인 것은 정확히 $U_\eta TU_\theta^*$가 유니터리 사상일 때이다. $Y = X$, $Y' = X'$이고 $\eta = \theta$이면 $\operatorname{tr}(U_\theta TU_\theta^*) = \operatorname{tr} T$이고, $T$가 직교사영인 것은 정확히 $U_\theta TU_\theta^*$가 직교사영일 때이다.
   - (iii) $(P_a)_{a \in A}$가 $X$의 사영 측정이면 $(U_\theta P_aU_\theta^*)_{a \in A}$는 $X'$의 사영 측정이다. $X$의 상태벡터 $\psi$를 앞의 것으로 잴 때와 $U_\theta\psi$를 뒤의 것으로 잴 때 결과의 확률은 같고, 그 확률이 $0$보다 큰 결과에서 뒤의 측정 뒤 상태벡터는 앞의 측정 뒤 상태벡터를 $U_\theta$로 보낸 것이다.
5. (묶는 방법은 상관없다) $X_1, \dots, X_n$과 $X_1', \dots, X_n'$이 레지스터라 하자.
   - (i) $X_1, \dots, X_n$의 묶음은 레지스터이다. $P$, $Q$가 $X_1, \dots, X_n$의 묶음이면, 모든 $p \in P$와 $i \in N$에서 $\rho(p)_i = p_i$인 함수 $\rho : P \to Q$가 정확히 하나 있고 전단사이다. 이것을 **되묶는 전단사**라 하고 $\rho_{QP}$로 쓴다. $R$도 이 레지스터들의 묶음이면 $\rho_{RQ} \circ \rho_{QP} = \rho_{RP}$이다. 특히 $((x, y), z)$는 $(x, (y, z))$로, $(x, y) \in \mathbb{Z}_2^m \times \mathbb{Z}_2^n$은 이어 쓴 $x_1 \cdots x_my_1 \cdots y_n \in \mathbb{Z}_2^{m+n}$으로 되묶인다.
   - (ii) $P$, $Q$가 $X_1, \dots, X_n$의 묶음이고 $P'$, $Q'$이 $X_1', \dots, X_n'$의 묶음이며 $u_i \in \mathbb{C}^{X_i}$, $A_i \in L(\mathbb{C}^{X_i}, \mathbb{C}^{X_i'})$이라 하자. $\rho = \rho_{QP}$, $\rho' = \rho_{Q'P'}$이면 $U_\rho$는 $\mathbb{C}^P$의 $u_1 \otimes \cdots \otimes u_n$을 $\mathbb{C}^Q$의 $u_1 \otimes \cdots \otimes u_n$으로 보내고, $L(\mathbb{C}^P, \mathbb{C}^{P'})$의 $A_1 \otimes \cdots \otimes A_n$을 $T$라 하면 $U_{\rho'}TU_\rho^*$는 $L(\mathbb{C}^Q, \mathbb{C}^{Q'})$의 $A_1 \otimes \cdots \otimes A_n$이다.
   - (iii) $1 \le k < n$이고 $P$가 $X_1, \dots, X_k$의 묶음, $Q$가 $X_{k+1}, \dots, X_n$의 묶음이면 $\mathbb{C}^{P \times Q}$에서
     $$
     \begin{aligned}
     &(u_1 \otimes \cdots \otimes u_k) \\
     &\qquad \otimes (u_{k+1} \otimes \cdots \otimes u_n) \\
     &\quad = u_1 \otimes \cdots \otimes u_n
     \end{aligned}
     $$
     이고, 작용소에서도 같은 식이 성립한다.
   - (iv) (같게 보는 약속) $P$와 $Q$가 같은 레지스터들을 같은 순서로 묶은 것이면, $\psi \in \mathbb{C}^P$와 $U_{\rho_{QP}}\psi \in \mathbb{C}^Q$를 같은 것으로 보고 같은 글자로 쓴다. 작용소 $T$와 $U_{\rho'}TU_\rho^*$, 사영 측정과 그것을 옮긴 것도 그렇게 한다. (i)에 의해 여러 번 되묶어도 결과는 처음과 끝의 묶음에만 달려 있고, (4)에 의해 값, 성분, 내적, 합성, 수반, 유니터리 사상, 측정의 확률과 측정 뒤 상태벡터에 관한 말은 어느 묶음에서 하든 같다. 그래서 $X \times Y \times Z$, $u \otimes v \otimes w$, $A \otimes B \otimes C$를 괄호 없이 쓰고, $\mathbb{Z}_2^m \times \mathbb{Z}_2^n$과 $\mathbb{Z}_2^{m+n}$을 같은 레지스터로 본다. 자리의 순서를 바꾸는 것은 이 약속에 들지 않는다.
6. (자리 바꾸기)
   - (i) $\sigma(x, y) = (y, x)$인 $\sigma : X \times Y \to Y \times X$는 전단사이다. $U_\sigma$를 **맞바꿈 사상**(swap operator)이라 한다. $u \in \mathbb{C}^X$, $v \in \mathbb{C}^Y$이면 $U_\sigma(u \otimes v) = v \otimes u$이다. (2)의 $A$, $B$와 $\sigma'(x', y') = (y', x')$인 $\sigma' : X' \times Y' \to Y' \times X'$에 대하여 $U_{\sigma'}(A \otimes B)U_\sigma^* = B \otimes A$이다. $Y = X$이면 $U_\sigma^* = U_\sigma$이고 $U_\sigma U_\sigma = \mathsf{I}$이다.
   - (ii) $\pi : N \to N$이 전단사이고 $P$가 $X_1, \dots, X_n$의 묶음, $Q$가 $X_{\pi(1)}, \dots, X_{\pi(n)}$의 묶음이면, 모든 $p \in P$와 $j \in N$에서 $\theta(p)_j = p_{\pi(j)}$인 함수 $\theta : P \to Q$가 정확히 하나 있고 전단사이다. $u_i \in \mathbb{C}^{X_i}$이면 $U_\theta(u_1 \otimes \cdots \otimes u_n) = u_{\pi(1)} \otimes \cdots \otimes u_{\pi(n)}$이다. $A_i \in L(\mathbb{C}^{X_i}, \mathbb{C}^{X_i'})$이고 $X_1', \dots, X_n'$의 묶음에서 같은 방법으로 정한 전단사를 $\theta'$이라 하면 $U_{\theta'}(A_1 \otimes \cdots \otimes A_n)U_\theta^* = A_{\pi(1)} \otimes \cdots \otimes A_{\pi(n)}$이다.
7. (여러 인자) $P$가 $X_1, \dots, X_n$의 묶음, $P'$이 $X_1', \dots, X_n'$의 묶음, $P''$이 $X_1'', \dots, X_n''$의 묶음이고 $u_i, v_i \in \mathbb{C}^{X_i}$, $A_i \in L(\mathbb{C}^{X_i}, \mathbb{C}^{X_i'})$, $B_i \in L(\mathbb{C}^{X_i'}, \mathbb{C}^{X_i''})$이라 하자.
   - (i) $p \in P$이면 $e_p = e_{p_1} \otimes \cdots \otimes e_{p_n}$이다. 특히 $x \in \mathbb{Z}_2^n$이면 $e_x = e_{x_1} \otimes \cdots \otimes e_{x_n}$이다. $u_1 \otimes \cdots \otimes u_n$과 $A_1 \otimes \cdots \otimes A_n$은 다른 인자를 고정하면 인자 하나마다 선형이다.
   - (ii) 다음 식이 성립한다.
     $$
     \begin{aligned}
     &(A_1 \otimes \cdots \otimes A_n) \\
     &\qquad (u_1 \otimes \cdots \otimes u_n) \\
     &\quad = A_1u_1 \otimes \cdots \otimes A_nu_n, \\
     &(B_1 \otimes \cdots \otimes B_n) \\
     &\qquad (A_1 \otimes \cdots \otimes A_n) \\
     &\quad = B_1A_1 \otimes \cdots \otimes B_nA_n, \\
     &(A_1 \otimes \cdots \otimes A_n)^* \\
     &\quad = A_1^* \otimes \cdots \otimes A_n^*
     \end{aligned}
     $$
     $\mathsf{I}_{X_1} \otimes \cdots \otimes \mathsf{I}_{X_n} = \mathsf{I}_P$이다.
   - (iii) $\langle u_1 \otimes \cdots \otimes u_n, v_1 \otimes \cdots \otimes v_n \rangle = \prod_{i \in N} \langle u_i, v_i \rangle$이고 $\lVert u_1 \otimes \cdots \otimes u_n \rVert = \prod_{i \in N} \lVert u_i \rVert$이다. $P' = P$이고 모든 $i$에서 $X_i' = X_i$이면 $\operatorname{tr}(A_1 \otimes \cdots \otimes A_n) = \prod_{i \in N} \operatorname{tr} A_i$이다.
   - (iv) 상태벡터들의 텐서곱은 상태벡터, 유니터리 사상들의 텐서곱은 유니터리 사상, 직교사영들의 텐서곱은 직교사영이다.
8. (텐서곱의 기준 측정) $u$가 $X$의, $v$가 $Y$의 상태벡터이면 모든 $(x, y) \in X \times Y$에서 $m_{u \otimes v}(x, y) = m_u(x)\, m_v(y)$이다. 이산 확률공간 $(X \times Y, m_{u \otimes v})$에서 $(x, y)$에서의 값이 각각 $x$, $y$인 두 좌표 함수는 [[independent-random-variables|독립]]이고 각각 $(X, m_u)$, $(Y, m_v)$를 [[random-variable-and-its-distribution|따른다]].
:::

:::english
Registers, state spaces, entries of operators, $\mathsf{I}$, orthonormal families, the unitary map $U_\theta$ of a bijection $\theta$ and $\mathbb{Z}_2^n$ are as in the entry on registers and state spaces; $uv^*$, orthogonal projections, state vectors, $m_\psi$ and projective measurements are as in the earlier entries. $\operatorname{Seq}(X_1, \dots, X_n)$ is the set of functions $x$ on $\{1, \dots, n\}$ with $x(i) \in X_i$ for all $i$. $X$, $Y$, $Z$, $X'$, $Y'$, $X''$, $Y''$ are registers.

**Joint registers.** $X \times Y$ is a nonempty finite set with $|X|\,|Y|$ elements, hence a register, called the **joint register** of $X$ and $Y$. The value of $\psi \in \mathbb{C}^{X \times Y}$ at $(x, y)$ is written $\psi(x, y)$.

**Tensor products of vectors.** For $u \in \mathbb{C}^X$, $v \in \mathbb{C}^Y$, the **tensor product** $u \otimes v \in \mathbb{C}^{X \times Y}$ has the value $u(x)\, v(y)$ at $(x, y)$.

**Tensor products of operators.** For $A \in L(\mathbb{C}^X, \mathbb{C}^{X'})$, $B \in L(\mathbb{C}^Y, \mathbb{C}^{Y'})$, the **tensor product** $A \otimes B \in L(\mathbb{C}^{X \times Y}, \mathbb{C}^{X' \times Y'})$ is the unique operator whose $((x', y'), (x, y))$ entry is $A(x', x)\, B(y', y)$. $\otimes$ is evaluated before addition, and $Au \otimes Bv$ and $A'A \otimes B'B$ mean $(Au) \otimes (Bv)$ and $(A'A) \otimes (B'B)$.

**Two meanings of one symbol.** The tensor product of vector spaces is a space of bilinear functionals and is not literally the set $\mathbb{C}^{X \times Y}$. In this entry and in the entries using it, $\otimes$ between vectors or operators of state spaces always has the meaning above. The relation between the two meanings is treated only in (3).

**Bundles of several registers.** Let $n$ be a positive integer and $X_1, \dots, X_n$ registers. The **bundles** of these registers and the **$i$th component** ($1 \le i \le n$) of an element of a bundle are given by the following rules.

- $\operatorname{Seq}(X_1, \dots, X_n)$ is a bundle; the $i$th component of $x$ is $x(i)$. (The codomain of the functions is taken to be the union of $X_1, \dots, X_n$.)
- If $n = 1$, then $X_1$ is also a bundle, and the first component of an element is the element itself.
- If $1 \le k < n$, $P$ is a bundle of $X_1, \dots, X_k$ and $Q$ is a bundle of $X_{k+1}, \dots, X_n$, then $P \times Q$ is a bundle. The $i$th component of $(p, q)$ is the $i$th component of $p$ if $i \le k$ and the $(i-k)$th component of $q$ if $i > k$.

Only what is obtained by finitely many uses of these rules is a bundle, and a bundle comes with the way it was obtained. The $i$th component of $p$ is written $p_i$. For example, $(X \times Y) \times Z$ and $X \times (Y \times Z)$ are bundles of $X, Y, Z$, and $\mathbb{Z}_2^n$ is the bundle $\operatorname{Seq}(\mathbb{Z}_2, \dots, \mathbb{Z}_2)$ of $n$ copies of $\mathbb{Z}_2$.

Let $N = \{1, \dots, n\}$. If $P$ is a bundle of $X_1, \dots, X_n$ and $u_i \in \mathbb{C}^{X_i}$, then $u_1 \otimes \cdots \otimes u_n \in \mathbb{C}^P$ has the value $\prod_{i \in N} u_i(p_i)$ at $p$. If $P'$ is a bundle of registers $X_1', \dots, X_n'$ and $A_i \in L(\mathbb{C}^{X_i}, \mathbb{C}^{X_i'})$, then $A_1 \otimes \cdots \otimes A_n \in L(\mathbb{C}^P, \mathbb{C}^{P'})$ has the $(p', p)$ entry $\prod_{i \in N} A_i(p_i', p_i)$. For $n = 2$, $P = X_1 \times X_2$ and $P' = X_1' \times X_2'$ these agree with the definitions above.

The following hold.

1. (Vectors) Let $u, u' \in \mathbb{C}^X$, $v, v' \in \mathbb{C}^Y$, $\alpha \in \mathbb{C}$.
   - (i) $(\alpha u + u') \otimes v = \alpha(u \otimes v) + u' \otimes v$ and $u \otimes (\alpha v + v') = \alpha(u \otimes v) + u \otimes v'$. Hence sums over finite sets come out of each place of $\otimes$.
   - (ii) $e_x \otimes e_y = e_{(x, y)}$ for $x \in X$, $y \in Y$. If $\psi \in \mathbb{C}^{X \times Y}$, there is exactly one family $w_x \in \mathbb{C}^Y$ ($x \in X$) with $\psi = \sum_{x \in X} e_x \otimes w_x$, namely $w_x(y) = \psi(x, y)$, and exactly one family $v_y \in \mathbb{C}^X$ ($y \in Y$) with $\psi = \sum_{y \in Y} v_y \otimes e_y$, namely $v_y(x) = \psi(x, y)$.
   - (iii) $\langle u \otimes v, u' \otimes v' \rangle = \langle u, u' \rangle\, \langle v, v' \rangle$ and $\lVert u \otimes v \rVert = \lVert u \rVert\, \lVert v \rVert$. $u \otimes v = 0$ exactly when $u = 0$ or $v = 0$. If $u$ and $v$ are state vectors, $u \otimes v$ is a state vector of $X \times Y$.
   - (iv) If $(b_a)_{a \in A}$ and $(c_k)_{k \in K}$ are orthonormal families of $\mathbb{C}^X$ and $\mathbb{C}^Y$, then $(b_a \otimes c_k)_{(a, k) \in A \times K}$ is an orthonormal family of $\mathbb{C}^{X \times Y}$. If the former two are orthonormal basis families of $\mathbb{C}^X$ and $\mathbb{C}^Y$, the latter is one of $\mathbb{C}^{X \times Y}$.
2. (Operators) Let $A, \tilde{A} \in L(\mathbb{C}^X, \mathbb{C}^{X'})$, $B, \tilde{B} \in L(\mathbb{C}^Y, \mathbb{C}^{Y'})$, $\alpha \in \mathbb{C}$.
   - (i) $(A \otimes B)(u \otimes v) = Au \otimes Bv$ for all $u \in \mathbb{C}^X$, $v \in \mathbb{C}^Y$, and $A \otimes B$ is the only element of $L(\mathbb{C}^{X \times Y}, \mathbb{C}^{X' \times Y'})$ satisfying this for all $u$, $v$.
   - (ii) $(\alpha A + \tilde{A}) \otimes B = \alpha(A \otimes B) + \tilde{A} \otimes B$ and $A \otimes (\alpha B + \tilde{B}) = \alpha(A \otimes B) + A \otimes \tilde{B}$. $\mathsf{I}_X \otimes \mathsf{I}_Y = \mathsf{I}_{X \times Y}$.
   - (iii) If $A' \in L(\mathbb{C}^{X'}, \mathbb{C}^{X''})$, $B' \in L(\mathbb{C}^{Y'}, \mathbb{C}^{Y''})$, then $(A' \otimes B')(A \otimes B) = A'A \otimes B'B$. In particular
     $$
     \begin{aligned}
     A \otimes B &= (A \otimes \mathsf{I}_{Y'})(\mathsf{I}_X \otimes B) \\
     &= (\mathsf{I}_{X'} \otimes B)(A \otimes \mathsf{I}_Y).
     \end{aligned}
     $$
   - (iv) $(A \otimes B)^* = A^* \otimes B^*$. If $X' = X$, $Y' = Y$, then $\operatorname{tr}(A \otimes B) = \operatorname{tr} A \cdot \operatorname{tr} B$. If $u \in \mathbb{C}^{X'}$, $w \in \mathbb{C}^X$, $v \in \mathbb{C}^{Y'}$, $z \in \mathbb{C}^Y$, then $uw^* \otimes vz^* = (u \otimes v)(w \otimes z)^*$.
   - (v) If $A$ and $B$ are unitary, so is $A \otimes B$. If $X' = X$, $Y' = Y$ and $A$, $B$ are orthogonal projections, so is $A \otimes B$; if $A$, $B$ are self-adjoint, so is $A \otimes B$.
3. (Relation to the tensor product of vector spaces) Only in this item, write $\mathcal{T}_{X, Y}$ for the tensor product of the vector spaces $\mathbb{C}^X$ and $\mathbb{C}^Y$, $t(u, v)$ for its pure tensors and $t(A, B) \in L(\mathcal{T}_{X, Y}, \mathcal{T}_{X', Y'})$ for the tensor product of linear maps. There is exactly one linear map $\kappa_{X, Y} : \mathcal{T}_{X, Y} \to \mathbb{C}^{X \times Y}$ with $\kappa_{X, Y}(t(u, v)) = u \otimes v$ for all $u \in \mathbb{C}^X$, $v \in \mathbb{C}^Y$. It is an isomorphism, and $\kappa_{X', Y'} \circ t(A, B) = (A \otimes B) \circ \kappa_{X, Y}$ for $A$, $B$ as in (2).
4. (Transport along bijections) Let $\theta : X \to X'$ and $\eta : Y \to Y'$ be bijections, $\psi, \varphi \in \mathbb{C}^X$ and $T \in L(\mathbb{C}^X, \mathbb{C}^Y)$.
   - (i) $(U_\theta\psi)(\theta(x)) = \psi(x)$ for all $x \in X$, and $\langle U_\theta\psi, U_\theta\varphi \rangle = \langle \psi, \varphi \rangle$. $\psi$ is a state vector of $X$ exactly when $U_\theta\psi$ is a state vector of $X'$, and then $m_{U_\theta\psi}(\theta(x)) = m_\psi(x)$.
   - (ii) The $(\eta(y), \theta(x))$ entry of $U_\eta TU_\theta^*$ is $T(y, x)$, and $(U_\eta TU_\theta^*)(U_\theta\psi) = U_\eta(T\psi)$. If $\zeta : Z \to Z'$ is also a bijection of registers and $S \in L(\mathbb{C}^Y, \mathbb{C}^Z)$, then $(U_\zeta SU_\eta^*)(U_\eta TU_\theta^*) = U_\zeta(ST)U_\theta^*$. Moreover $(U_\eta TU_\theta^*)^* = U_\theta T^*U_\eta^*$ and $U_\theta\mathsf{I}_XU_\theta^* = \mathsf{I}_{X'}$. $T$ is unitary exactly when $U_\eta TU_\theta^*$ is. If $Y = X$, $Y' = X'$ and $\eta = \theta$, then $\operatorname{tr}(U_\theta TU_\theta^*) = \operatorname{tr} T$, and $T$ is an orthogonal projection exactly when $U_\theta TU_\theta^*$ is.
   - (iii) If $(P_a)_{a \in A}$ is a projective measurement of $X$, then $(U_\theta P_aU_\theta^*)_{a \in A}$ is one of $X'$. Measuring a state vector $\psi$ by the former and $U_\theta\psi$ by the latter gives the same probabilities, and for an outcome of positive probability the latter post-measurement state vector is the image under $U_\theta$ of the former.
5. (The way of bundling does not matter) Let $X_1, \dots, X_n$ and $X_1', \dots, X_n'$ be registers.
   - (i) Every bundle of $X_1, \dots, X_n$ is a register. If $P$, $Q$ are bundles of $X_1, \dots, X_n$, there is exactly one function $\rho : P \to Q$ with $\rho(p)_i = p_i$ for all $p \in P$, $i \in N$, and it is a bijection. It is called the **rebundling bijection** and written $\rho_{QP}$. If $R$ is another bundle of these registers, $\rho_{RQ} \circ \rho_{QP} = \rho_{RP}$. In particular $((x, y), z)$ goes to $(x, (y, z))$, and $(x, y) \in \mathbb{Z}_2^m \times \mathbb{Z}_2^n$ goes to the concatenation $x_1 \cdots x_my_1 \cdots y_n \in \mathbb{Z}_2^{m+n}$.
   - (ii) Let $P$, $Q$ be bundles of $X_1, \dots, X_n$, let $P'$, $Q'$ be bundles of $X_1', \dots, X_n'$, and let $u_i \in \mathbb{C}^{X_i}$, $A_i \in L(\mathbb{C}^{X_i}, \mathbb{C}^{X_i'})$. With $\rho = \rho_{QP}$ and $\rho' = \rho_{Q'P'}$, $U_\rho$ sends $u_1 \otimes \cdots \otimes u_n$ of $\mathbb{C}^P$ to $u_1 \otimes \cdots \otimes u_n$ of $\mathbb{C}^Q$, and if $T$ is $A_1 \otimes \cdots \otimes A_n$ of $L(\mathbb{C}^P, \mathbb{C}^{P'})$, then $U_{\rho'}TU_\rho^*$ is $A_1 \otimes \cdots \otimes A_n$ of $L(\mathbb{C}^Q, \mathbb{C}^{Q'})$.
   - (iii) If $1 \le k < n$, $P$ is a bundle of $X_1, \dots, X_k$ and $Q$ is a bundle of $X_{k+1}, \dots, X_n$, then in $\mathbb{C}^{P \times Q}$
     $$
     \begin{aligned}
     &(u_1 \otimes \cdots \otimes u_k) \\
     &\qquad \otimes (u_{k+1} \otimes \cdots \otimes u_n) \\
     &\quad = u_1 \otimes \cdots \otimes u_n,
     \end{aligned}
     $$
     and the same formula holds for operators.
   - (iv) (Convention of identification) If $P$ and $Q$ bundle the same registers in the same order, $\psi \in \mathbb{C}^P$ and $U_{\rho_{QP}}\psi \in \mathbb{C}^Q$ are regarded as the same and written with the same letter. The same is done for operators $T$ and $U_{\rho'}TU_\rho^*$ and for projective measurements and their transports. By (i) the result of repeated rebundling depends only on the first and the last bundle, and by (4) statements about values, entries, inner products, composition, adjoints, unitary maps, probabilities of measurements and post-measurement state vectors are the same in every bundle. So $X \times Y \times Z$, $u \otimes v \otimes w$, $A \otimes B \otimes C$ are written without parentheses, and $\mathbb{Z}_2^m \times \mathbb{Z}_2^n$ and $\mathbb{Z}_2^{m+n}$ are regarded as the same register. Changing the order of the places is not covered by this convention.
6. (Changing places)
   - (i) $\sigma : X \times Y \to Y \times X$, $\sigma(x, y) = (y, x)$, is a bijection. $U_\sigma$ is called the **swap operator**. $U_\sigma(u \otimes v) = v \otimes u$ for $u \in \mathbb{C}^X$, $v \in \mathbb{C}^Y$. For $A$, $B$ as in (2) and $\sigma' : X' \times Y' \to Y' \times X'$, $\sigma'(x', y') = (y', x')$, $U_{\sigma'}(A \otimes B)U_\sigma^* = B \otimes A$. If $Y = X$, then $U_\sigma^* = U_\sigma$ and $U_\sigma U_\sigma = \mathsf{I}$.
   - (ii) Let $\pi : N \to N$ be a bijection, $P$ a bundle of $X_1, \dots, X_n$ and $Q$ a bundle of $X_{\pi(1)}, \dots, X_{\pi(n)}$. There is exactly one function $\theta : P \to Q$ with $\theta(p)_j = p_{\pi(j)}$ for all $p \in P$, $j \in N$, and it is a bijection. $U_\theta(u_1 \otimes \cdots \otimes u_n) = u_{\pi(1)} \otimes \cdots \otimes u_{\pi(n)}$ for $u_i \in \mathbb{C}^{X_i}$. If $A_i \in L(\mathbb{C}^{X_i}, \mathbb{C}^{X_i'})$ and $\theta'$ is the bijection defined in the same way for bundles of $X_1', \dots, X_n'$, then $U_{\theta'}(A_1 \otimes \cdots \otimes A_n)U_\theta^* = A_{\pi(1)} \otimes \cdots \otimes A_{\pi(n)}$.
7. (Several factors) Let $P$, $P'$, $P''$ be bundles of $X_1, \dots, X_n$, of $X_1', \dots, X_n'$ and of $X_1'', \dots, X_n''$, and let $u_i, v_i \in \mathbb{C}^{X_i}$, $A_i \in L(\mathbb{C}^{X_i}, \mathbb{C}^{X_i'})$, $B_i \in L(\mathbb{C}^{X_i'}, \mathbb{C}^{X_i''})$.
   - (i) $e_p = e_{p_1} \otimes \cdots \otimes e_{p_n}$ for $p \in P$. In particular $e_x = e_{x_1} \otimes \cdots \otimes e_{x_n}$ for $x \in \mathbb{Z}_2^n$. $u_1 \otimes \cdots \otimes u_n$ and $A_1 \otimes \cdots \otimes A_n$ are linear in each factor when the others are fixed.
   - (ii) The following hold.
     $$
     \begin{aligned}
     &(A_1 \otimes \cdots \otimes A_n) \\
     &\qquad (u_1 \otimes \cdots \otimes u_n) \\
     &\quad = A_1u_1 \otimes \cdots \otimes A_nu_n, \\
     &(B_1 \otimes \cdots \otimes B_n) \\
     &\qquad (A_1 \otimes \cdots \otimes A_n) \\
     &\quad = B_1A_1 \otimes \cdots \otimes B_nA_n, \\
     &(A_1 \otimes \cdots \otimes A_n)^* \\
     &\quad = A_1^* \otimes \cdots \otimes A_n^*
     \end{aligned}
     $$
     Also $\mathsf{I}_{X_1} \otimes \cdots \otimes \mathsf{I}_{X_n} = \mathsf{I}_P$.
   - (iii) $\langle u_1 \otimes \cdots \otimes u_n, v_1 \otimes \cdots \otimes v_n \rangle = \prod_{i \in N} \langle u_i, v_i \rangle$ and $\lVert u_1 \otimes \cdots \otimes u_n \rVert = \prod_{i \in N} \lVert u_i \rVert$. If $P' = P$ and $X_i' = X_i$ for all $i$, then $\operatorname{tr}(A_1 \otimes \cdots \otimes A_n) = \prod_{i \in N} \operatorname{tr} A_i$.
   - (iv) A tensor product of state vectors is a state vector, one of unitary maps is unitary, and one of orthogonal projections is an orthogonal projection.
8. (Standard basis measurement of a tensor product) If $u$, $v$ are state vectors of $X$, $Y$, then $m_{u \otimes v}(x, y) = m_u(x)\, m_v(y)$ for all $(x, y) \in X \times Y$. In the discrete probability space $(X \times Y, m_{u \otimes v})$ the two coordinate functions, with values $x$ and $y$ at $(x, y)$, are independent and follow $(X, m_u)$ and $(Y, m_v)$ respectively.
:::

## 직관

레지스터 두 개를 나란히 놓으면 전체의 자리는 첫째의 자리와 둘째의 자리로 된 순서쌍입니다. 그래서 합친 상태공간은 새로 정할 것 없이 $\mathbb{C}^{X \times Y}$이고, 그 벡터는 $X$의 원소로 행을, $Y$의 원소로 열을 매긴 복소수의 표입니다. $u \otimes v$는 행의 수와 열의 수를 곱해 만든 표입니다. 구구단 표처럼 모든 행이 한 줄 $v$의 상수배인 특별한 표입니다. 자리가 둘 이상인 두 레지스터를 합치면 이렇게 만들 수 없는 표도 있습니다.

$A \otimes B$는 첫째 자리에는 $A$를, 둘째 자리에는 $B$를 따로따로 쓰는 작용소입니다. (2)의 (iii)은 첫째 자리에 하는 일과 둘째 자리에 하는 일의 순서를 바꾸어도 된다는 말입니다. 합성, 수반, 대각합을 모두 자리마다 따로 계산할 수 있는 것은 성분이 곱으로 되어 있고, 곱집합 위에서 곱을 더하면 두 합의 곱이 되기 때문입니다.

(5)는 괄호에 관한 것입니다. 엄밀하게는 $((x, y), z)$와 $(x, (y, z))$가 다른 대상이고, 두 비트의 열 $(0, 1)$을 순서쌍으로 볼 때와 함수로 볼 때도 다른 대상입니다. 그러나 어느 쪽이든 차례로 놓인 성분은 같습니다. 성분을 그대로 두는 전단사가 하나뿐이므로, 어떤 길로 괄호를 옮겨도 같은 곳에 닿습니다. 이것을 한 번 확인해 두면 괄호를 지우고 써도 아무 모호함이 없습니다. 자리의 순서를 바꾸는 것은 다릅니다. $e_0 \otimes e_1$과 $e_1 \otimes e_0$은 서로 다른 벡터이고, 둘을 잇는 것이 맞바꿈 사상입니다.

## 증명

:::idea
모든 식을 값이나 성분으로 내려 적으면 곱집합 위의 합이 두 합의 곱으로 나뉜다. (3)은 텐서곱의 보편 성질로 사상을 얻고 기저가 기저로 가는지 본다. (5)는 묶음의 원소가 성분들로 정확히 하나 정해진다는 것 하나에서 나오고, (7)은 마지막 인자를 떼어 (1), (2)로 돌아간다.
:::

:::hint
$\sum_{(x, y)} f(x)g(y) = \bigl(\sum_x f(x)\bigr)\bigl(\sum_y g(y)\bigr)$를 내적과 합성에 쓴다.
:::

:::hint
(5)에서 $x_1 \in X_1, \dots, x_n \in X_n$을 아무렇게나 고르면 그것을 성분으로 갖는 $P$의 원소가 정확히 하나 있음을 $n$에 대한 귀납법으로 보인다.
:::

:::proof
이 증명에서 레지스터와 상태공간을 **R**, 두 벡터가 정하는 작용소와 직교사영을 **O**, 아벨군 값의 유한집합 위의 합을 **S**, 가환환 값의 유한집합 위의 곱을 **M** 으로 줄여 쓴다. 두 벡터가 같은 것은 [[function-space-on-a-finite-set|유한집합 위의 함수의 공간]]의 (1)에 의해 모든 값이 같을 때이고, 두 작용소가 같은 것은 R 의 (2)의 (ii)에 의해 모든 성분이 같을 때이다.

**(1)** (i) $(x, y)$에서의 값은 각각 $(\alpha u(x) + u'(x))v(y)$와 $u(x)(\alpha v(y) + v'(y))$이므로 분배법칙에서 나온다. 따라서 $v$를 고정할 때 $u$에서의 값이 $u \otimes v$인 함수와 $u$를 고정할 때 $v$에서의 값이 $u \otimes v$인 함수는 선형사상이고, S 의 (5)의 (i)에 의해 유한집합 위의 합을 보존한다.

(ii) $(e_x \otimes e_y)(x_1, y_1) = e_x(x_1)e_y(y_1)$은 $x_1 = x$이고 $y_1 = y$일 때 $1$, 아니면 $0$이다. $w_x \in \mathbb{C}^Y$($x \in X$)가 아무 벡터들이면 $\sum_{x \in X} e_x \otimes w_x$의 $(x_1, y)$에서의 값은 $\sum_{x \in X} e_x(x_1)w_x(y)$이고, S 의 (4)의 (iv)에 의해 $w_{x_1}(y)$이다. 그러므로 이 합이 $\psi$인 것은 정확히 모든 $x$, $y$에서 $w_x(y) = \psi(x, y)$일 때이다. $v_y$에 대한 것도 같다.

(iii) 켤레는 곱을 보존하므로([[complex-conjugate|켤레복소수]]의 (2)) S 의 (10)에 의해
$$
\begin{aligned}
&\langle u \otimes v, u' \otimes v' \rangle \\
&\quad = \sum_{(x, y) \in X \times Y} u(x)\overline{u'(x)}\; v(y)\overline{v'(y)} \\
&\quad = \langle u, u' \rangle\, \langle v, v' \rangle
\end{aligned}
$$
이다. $u' = u$, $v' = v$로 두면 $\lVert u \otimes v \rVert^2 = \bigl(\lVert u \rVert\, \lVert v \rVert\bigr)^2$이고, 두 수는 $0$ 이상이므로 $\lVert u \otimes v \rVert = \lVert u \rVert\, \lVert v \rVert$이다. 이 값이 $0$인 것은 정확히 $\lVert u \rVert = 0$이거나 $\lVert v \rVert = 0$일 때이므로, [[norm-in-complex-inner-product-space|복소 내적공간의 노름]]의 (1)에 의해 둘째 문장이 나온다. 두 노름이 $1$이면 곱도 $1$이다.

(iv) (iii)에 의해 $\langle b_a \otimes c_k, b_{a'} \otimes c_{k'} \rangle = \langle b_a, b_{a'} \rangle\, \langle c_k, c_{k'} \rangle$이고, 이것은 $a = a'$이고 $k = k'$일 때 $1$, 아니면 $0$이다. 둘 다 정규직교 기저 족이면 R 의 (1)의 (iii)에 의해 $|A| = |X|$, $|K| = |Y|$이므로 $|A \times K| = |X \times Y|$이고, 다시 R 의 (1)의 (iii)에 의해 정규직교 기저 족이다.

**(2)** (i) R 의 (2)의 (i)과 S 의 (10)에 의해 $(A \otimes B)(u \otimes v)$의 $(x', y')$에서의 값은
$$
\begin{aligned}
&\sum_{(x, y) \in X \times Y} A(x', x)u(x)\; B(y', y)v(y) \\
&\quad = (Au)(x')\, (Bv)(y')
\end{aligned}
$$
이다. $T$도 모든 $u$, $v$에서 $T(u \otimes v) = Au \otimes Bv$이면 (1)의 (ii)에 의해 모든 $e_{(x, y)}$에서 $T$와 $A \otimes B$의 값이 같으므로 $T = A \otimes B$이다.

(ii) 성분을 견주면 분배법칙이다. $\mathsf{I}_X(x', x)\, \mathsf{I}_Y(y', y)$는 $(x', y') = (x, y)$일 때 $1$, 아니면 $0$이다.

(iii) (i)을 두 번 쓰면 모든 $u$, $v$에서 $(A' \otimes B')(A \otimes B)(u \otimes v) = A'Au \otimes B'Bv$이므로, (i)의 유일성에 의해 첫 식이 나온다. 나머지는 이 식에 항등사상을 넣은 것이다.

(iv) R 의 (2)의 (iv)에 의해 $(A \otimes B)^*$의 $((x, y), (x', y'))$ 성분은 $\overline{A(x', x)B(y', y)} = A^*(x, x')\, B^*(y, y')$이다. R 의 (2)의 (v)와 S 의 (10)에 의해 $\operatorname{tr}(A \otimes B) = \sum_{(x, y)} A(x, x)B(y, y) = \operatorname{tr} A \cdot \operatorname{tr} B$이다. O 의 (1)에 의해 $uw^* \otimes vz^*$와 $(u \otimes v)(w \otimes z)^*$의 $((x', y'), (x, y))$ 성분은 모두 $u(x')\overline{w(x)}\, v(y')\overline{z(y)}$이다.

(v) $A$, $B$가 유니터리 사상이면 (iii), (iv)에 의해 $(A \otimes B)^*(A \otimes B) = A^*A \otimes B^*B = \mathsf{I}_X \otimes \mathsf{I}_Y = \mathsf{I}$이므로, 유니터리 사상의 (5)에 의해 $A \otimes B$는 유니터리 사상이다. $A^* = A$, $B^* = B$이면 (iv)에 의해 $(A \otimes B)^* = A \otimes B$이고, 여기에 $AA = A$, $BB = B$이면 (iii)에 의해 $(A \otimes B)(A \otimes B) = A \otimes B$이므로 O 의 (5)의 (i)에 의해 직교사영이다.

**(3)** (1)의 (i)에 의해 $(u, v)$에서의 값이 $u \otimes v$인 함수는 쌍선형사상이므로, [[universal-property-of-tensor-product|텐서곱의 보편 성질]]의 (1)에 의해 $\kappa = \kappa_{X, Y}$가 정확히 하나 있다. $h$를 $X$의 나열, $g$를 $Y$의 나열이라 하고 $b_i = e_{h(i)}$, $c_j = e_{g(j)}$로 두면 유한집합 위의 함수의 공간의 (4)에 의해 이들은 각각 $\mathbb{C}^X$와 $\mathbb{C}^Y$의 기저이다. 벡터공간의 텐서곱의 (2)의 (i)에 의해 $D \in \mathcal{T}_{X, Y}$는 스칼라 $a_{i,j}$로 $D = \sum_{i,j} a_{i,j}\, t(b_i, c_j)$로 쓰이고, $\kappa(D) = \sum_{i,j} a_{i,j}\, e_{(h(i), g(j))}$이다. $\kappa(D)$의 $(h(i), g(j))$에서의 값이 $a_{i,j}$이므로 $\kappa(D) = 0$이면 $D = 0$이다. 곧 $\kappa$는 단사이다. 모든 $(x, y)$는 $(h(i), g(j))$ 꼴이므로 스칼라 $a_{i,j}$를 고르면 $\mathbb{C}^{X \times Y}$의 모든 원소를 얻는다. 곧 $\kappa$는 전사이다.

[[tensor-product-of-linear-maps|선형사상의 텐서곱과 그 대각합]]의 (1)의 (i)에 의해 $t(A, B)(t(u, v)) = t(Au, Bv)$이므로, $\kappa_{X', Y'} \circ t(A, B)$와 $(A \otimes B) \circ \kappa_{X, Y}$는 모든 $t(u, v)$에서 $Au \otimes Bv$를 값으로 갖는다. 텐서곱의 보편 성질의 (4)에 의해 둘은 같다.

**(4)** (i) 첫 식은 R 의 (4)의 $(U_\theta\psi)(x') = \psi(\theta^{-1}(x'))$에 $x' = \theta(x)$를 넣은 것이다. $U_\theta$는 유니터리 사상이므로 내적과 노름을 보존하고, 첫 식의 절댓값의 제곱에서 마지막 식이 나온다.

(ii) R 의 (4)와 (2)의 (i)에 의해
$$
\begin{aligned}
&\langle U_\eta TU_\theta^*e_{\theta(x)}, e_{\eta(y)} \rangle \\
&\quad = \langle U_\eta Te_x, U_\eta e_y \rangle = T(y, x)
\end{aligned}
$$
이다. $U_\theta^*U_\theta = \mathsf{I}_X$, $U_\eta^*U_\eta = \mathsf{I}_Y$, $U_\theta U_\theta^* = \mathsf{I}_{X'}$에서 둘째, 셋째, 다섯째 식이 나오고, 넷째 식은 수반사상의 (3)의 (ii), (iii)이다. $V = U_\eta TU_\theta^*$이면 $V^*V = U_\theta T^*TU_\theta^*$이고 $U_\theta^*(V^*V)U_\theta = T^*T$이므로, $V^*V = \mathsf{I}_{X'}$인 것과 $T^*T = \mathsf{I}_X$인 것은 같다. 유니터리 사상의 (5)에 의해 $T$와 $V$ 가운데 하나가 유니터리 사상이면 다른 하나도 그렇다. $\eta = \theta$이면 체 위의 선형사상의 대각합의 (3)의 (ii)에 의해 $\operatorname{tr}(U_\theta TU_\theta^*) = \operatorname{tr}(TU_\theta^*U_\theta) = \operatorname{tr} T$이다. 또 $V^* = U_\theta T^*U_\theta^*$이고 $VV = U_\theta TTU_\theta^*$이며 $T = U_\theta^*VU_\theta$이므로, $V^* = V$, $VV = V$인 것은 정확히 $T^* = T$, $TT = T$일 때이다. O 의 (5)의 (i)을 쓴다.

(iii) $U = U_\theta^* = U_{\theta^{-1}}$는 $\mathbb{C}^{X'}$에서 $\mathbb{C}^X$로의 유니터리 사상이고 $|X'| = |X|$이다. 사영 측정의 (6)의 (i)을 이 $U$와 상태벡터 $U_\theta\psi$에 쓰면, $U^*P_aU = U_\theta P_aU_\theta^*$는 $X'$의 사영 측정을 이루고, $UU_\theta\psi = \psi$를 $(P_a)$로 잴 때와 $U_\theta\psi$를 $(U_\theta P_aU_\theta^*)$로 잴 때 확률이 같으며, 앞의 측정 뒤 상태벡터는 뒤의 것을 $U_\theta^*$로 보낸 것이다. 양쪽에 $U_\theta$를 쓴다.

**(5)** 먼저 다음을 보인다. **$P$가 $X_1, \dots, X_n$의 묶음이면 $P$는 유한집합이고, $x_i \in X_i$($i \in N$)를 어떻게 고르든 모든 $i$에서 $p_i = x_i$인 $p \in P$가 정확히 하나 있다.** $n$에 대한 귀납법을 쓴다. $P = \operatorname{Seq}(X_1, \dots, X_n)$이면 그런 $p$는 $i$에서의 값이 $x_i$인 함수 하나뿐이다. 유한하다는 것은, $n = 1$이면 $X_1$과의 전단사가 있어서이고, $n > 1$이면 가산집합의 부분집합·상·곱집합의 (4)의 (ii)에 의해 $\operatorname{Seq}(X_1, \dots, X_{n-1}) \times X_n$과의 전단사가 있어서 S 의 (9)와 귀납 가정에서 나온다. $n = 1$이고 $P = X_1$이면 분명하다. $P = P_1 \times P_2$이고 $P_1$이 $X_1, \dots, X_k$의, $P_2$가 $X_{k+1}, \dots, X_n$의 묶음이면, 두 인자는 레지스터의 개수가 $n$보다 작으므로 귀납 가정에 의해 $P_1$, $P_2$는 유한하고 $x_1, \dots, x_k$를 성분으로 갖는 $p_1 \in P_1$과 $x_{k+1}, \dots, x_n$을 성분으로 갖는 $p_2 \in P_2$가 하나씩 있다. 조건을 만족하는 원소는 $(p_1, p_2)$ 하나뿐이다.

(i) $X_i \ne \emptyset$이므로 위에서 보인 것에 의해 $P$는 공집합이 아닌 유한집합이다. $p \in P$마다 $p_1, \dots, p_n$을 성분으로 갖는 $Q$의 원소가 정확히 하나 있으므로 $\rho_{QP}$가 정확히 하나 있다. $\rho_{RQ} \circ \rho_{QP}$는 성분을 그대로 두므로 $\rho_{RP}$이다. 특히 $\rho_{PQ} \circ \rho_{QP} = \rho_{PP}$는 항등함수이고 순서를 바꾸어도 그러므로 $\rho_{QP}$는 [[injective-surjective-bijective|전단사]]이다. 두 예는 양쪽의 성분을 차례로 적어 보면 된다.

(ii) $q \in Q$이고 $p = \rho^{-1}(q)$이면 $p_i = q_i$이므로, $\mathbb{C}^P$의 $u_1 \otimes \cdots \otimes u_n$을 $U_\rho$로 보낸 것의 $q$에서의 값은 R 의 (4)에 의해 $\prod_{i \in N} u_i(p_i) = \prod_{i \in N} u_i(q_i)$이다. 작용소에서는 (4)의 (ii)에 의해 $U_{\rho'}TU_\rho^*$의 $(\rho'(p'), \rho(p))$ 성분이 $T(p', p) = \prod_{i \in N} A_i(p_i', p_i)$이고, 되묶어도 성분은 그대로이다.

(iii) $(p, q) \in P \times Q$에서의 왼쪽의 값은 $\prod_{i=1, \dots, k} u_i(p_i)$와 $\prod_{j = 1, \dots, n-k} u_{k+j}(q_j)$의 곱이다. M 의 (3)으로 둘째 곱의 첨자를 $i = k + j$로 옮기고 M 의 (6)의 (i)로 두 곱을 합치면 $\prod_{i \in N} u_i\bigl((p, q)_i\bigr)$이다. 작용소의 성분에서도 같다.

(iv)는 약속이고, 거기에 적은 까닭은 (i)과 (4)이다.

**(6)** (ii)를 먼저 보인다. $\theta$가 정확히 하나 있다는 것은 (5)의 증명의 첫 주장을 $Q$에 쓴 것이다. $q \in Q$이면 $j = \pi^{-1}(i)$번째 성분 $q_{\pi^{-1}(i)}$는 $X_i$에 속하므로, 같은 주장을 $P$에 쓰면 모든 $i$에서 $p_i = q_{\pi^{-1}(i)}$인 $p$, 곧 $\theta(p) = q$인 $p$가 정확히 하나 있다. 따라서 $\theta$는 전단사이다. $q = \theta(p)$에서 $U_\theta(u_1 \otimes \cdots \otimes u_n)$의 값은 (4)의 (i)과 M 의 (3)에 의해
$$
\begin{aligned}
\prod_{i \in N} u_i(p_i) &= \prod_{j \in N} u_{\pi(j)}(p_{\pi(j)}) \\
&= \prod_{j \in N} u_{\pi(j)}(q_j)
\end{aligned}
$$
이다. 작용소에서는 (4)의 (ii)에 의해 $(\theta'(p'), \theta(p))$ 성분이 $\prod_{i \in N} A_i(p_i', p_i)$이고 같은 방법으로 첨자를 옮긴다.

(i)은 $n = 2$이고 $\pi(1) = 2$, $\pi(2) = 1$이며 묶음을 $X \times Y$, $Y \times X$와 $X' \times Y'$, $Y' \times X'$로 둔 (ii)이다. $Y = X$이면 $\sigma^{-1} = \sigma$이므로 R 의 (4)에 의해 $U_\sigma^* = U_\sigma$이고 $U_\sigma U_\sigma = \mathsf{I}$이다.

**(7)** (i) $q \in P$에서 $\prod_{i \in N} e_{p_i}(q_i)$는 모든 $i$에서 $q_i = p_i$일 때 $1$이고, 아니면 값이 $0$인 인자가 있으므로 $0$이다. 앞의 것은 (5)의 (i)에 의해 $q = p$일 때이다. $k \in N$번째 인자를 M 의 (6)의 (iii)으로 떼어 내면 값과 성분은 그 인자의 값과 성분에 나머지 인자로 정해지는 수를 곱한 것이므로 선형이다.

(ii)–(iv) $n$에 대한 귀납법을 쓴다. (5)의 (ii)와 (4)에 의해 묶음을 바꾸어도 각 문장의 참은 바뀌지 않는다. 그러므로 $n = 1$에서는 묶음을 $X_1$, $X_1'$, $X_1''$로, $n > 1$에서는 앞의 $n - 1$개의 묶음과 마지막 레지스터의 곱집합으로 잡아도 된다. $n = 1$이면 분명하다. $n > 1$이면 (5)의 (iii)에 의해 $u_1 \otimes \cdots \otimes u_n = (u_1 \otimes \cdots \otimes u_{n-1}) \otimes u_n$이고 작용소도 같다. (1)의 (iii)과 (2)의 (i)–(v)를 이 두 인자에 쓰고, 첫 인자에 귀납 가정을 쓴 뒤 M 의 (6)의 (iii)으로 곱을 합친다.

**(8)** [[modulus-of-complex-number|복소수의 절댓값]]의 (3)에 의해 $|u(x)v(y)|^2 = |u(x)|^2\, |v(y)|^2$이다. $(X \times Y, m_{u \otimes v})$에서 첫째 좌표가 $x$일 확률은 [[discrete-probability-space|이산 확률공간]]의 (3)에 의해 $\sum_{y \in Y} m_u(x)m_v(y) = m_u(x)$이고, 같은 까닭으로 둘째 좌표가 $y$일 확률은 $m_v(y)$이다. 두 좌표가 각각 $x$, $y$일 확률은 $m_{u \otimes v}(x, y)$이고 이것은 두 확률의 곱이다.
:::

## 예시와 반례

:::example[큐비트와 원소가 셋인 레지스터]
$X = \mathbb{Z}_2$, $Y = \{1, 2, 3\}$이고 $u = \tfrac{1}{\sqrt{5}}(e_0 + 2ie_1)$, $v = \tfrac{1}{3}(2e_1 - e_2 + 2e_3)$이라 합시다. 둘 다 상태벡터이고
$$
\begin{aligned}
u \otimes v = \tfrac{1}{3\sqrt{5}}\bigl(&2e_{(0,1)} - e_{(0,2)} + 2e_{(0,3)} \\
&+ 4ie_{(1,1)} - 2ie_{(1,2)} \\
&+ 4ie_{(1,3)}\bigr)
\end{aligned}
$$
입니다. 절댓값의 제곱을 더하면 $\tfrac{1}{45}(4 + 1 + 4 + 16 + 4 + 16) = 1$입니다. $(1, 3)$의 확률은 $\tfrac{16}{45}$이고, 이것은 $u$에서 $1$의 확률 $\tfrac{4}{5}$와 $v$에서 $3$의 확률 $\tfrac{4}{9}$의 곱입니다.
:::

:::example[두 큐비트의 한 자리에만 쓴 작용소]
큐비트에서 $F = e_1e_0^* + e_0e_1^*$는 $e_0$과 $e_1$을 맞바꿉니다. $\mathbb{Z}_2^2$를 $00, 01, 10, 11$의 순서로 늘어놓으면 $F \otimes \mathsf{I}$와 $\mathsf{I} \otimes F$의 행렬은 각각
$$
\begin{pmatrix} 0 & 0 & 1 & 0 \\ 0 & 0 & 0 & 1 \\ 1 & 0 & 0 & 0 \\ 0 & 1 & 0 & 0 \end{pmatrix},\quad
\begin{pmatrix} 0 & 1 & 0 & 0 \\ 1 & 0 & 0 & 0 \\ 0 & 0 & 0 & 1 \\ 0 & 0 & 1 & 0 \end{pmatrix}
$$
입니다. 앞의 것은 $e_{01}$을 $e_{11}$로, 뒤의 것은 $e_{01}$을 $e_{00}$으로 보냅니다. 앞의 행렬은 $F$의 성분마다 그 수를 곱한 $2 \times 2$ 단위행렬을 놓은 것이고, 뒤의 행렬은 단위행렬의 성분마다 그 수를 곱한 $F$의 행렬을 놓은 것입니다.
:::

:::counterexample[두 벡터의 텐서곱으로 쓸 수 없는 상태벡터]
$\psi = \tfrac{1}{\sqrt{3}}(e_{00} + e_{01} - e_{10})$은 $\mathbb{Z}_2^2$의 상태벡터입니다. $\psi = u \otimes v$이면
$$
\begin{aligned}
\psi(0,0)\,\psi(1,1) &= u(0)v(0)u(1)v(1) \\
&= \psi(0,1)\,\psi(1,0)
\end{aligned}
$$
이어야 합니다. 그런데 왼쪽은 $0$이고 오른쪽은 $-\tfrac{1}{3}$입니다. 그러므로 $\psi$는 어떤 $u$, $v$로도 $u \otimes v$로 쓰이지 않습니다. (1)의 (ii)에 의해 이런 벡터도 텐서곱의 합으로는 쓰입니다.
:::

:::counterexample[텐서곱이 두 인자를 정하지 못함]
$u$, $v$가 상태벡터이면 $(iu) \otimes (-iv) = u \otimes v$입니다. $iu \ne u$이므로 $u \otimes v$만 보고 $u$를 되찾을 수는 없습니다. 상태벡터 $u$, $u'$, $v$, $v'$이 $u \otimes v = u' \otimes v'$이면 $\langle u, u' \rangle\, \langle v, v' \rangle = 1$이고 두 인자의 절댓값은 $1$ 이하이므로 모두 $1$입니다. 그래서 $u$와 $u'$은 전역 위상만 다르고, 잃는 것은 이것뿐입니다.
:::

## 확인 질문

:::check[원소가 하나인 레지스터 $Y = \{c\}$를 $X$와 합치면 상태벡터에는 무엇이 달라질까요?]
$x$를 $(x, c)$로 보내는 전단사가 있고, (1)의 (ii)에 의해 모든 $\psi \in \mathbb{C}^{X \times Y}$는 $\psi = v_c \otimes e_c$ 한 가지로 쓰입니다. $v_c(x) = \psi(x, c)$이므로 $\psi$와 $v_c$는 같은 값을 다른 이름의 자리에 적은 것이고, 기준 측정의 확률도 같습니다. 새로 생기는 것이 없습니다.
:::

:::check[$X \times X$의 맞바꿈 사상 $U_\sigma$의 대각합은 얼마일까요?]
$|X|$입니다. $U_\sigma$의 $((x, y), (x, y))$ 성분은 $(y, x) = (x, y)$일 때, 곧 $x = y$일 때 $1$이고 아니면 $0$입니다. 대각합은 이 성분들의 합이므로 $x = y$인 순서쌍의 개수입니다.
:::
