---
title: 일반 측정의 실현
title_en: Realizing General Measurements (Naimark Dilation)
aliases: [Naimark's theorem, Neumark's theorem, Naimark dilation, 나이마르크 정리, 나이마르크 확장, 일반 측정의 유니터리 실현]
kind: theorem
field: quantum-theory
msc: ["81P15", "47A20"]
level: undergrad
summary: "모든 일반 측정은 작업 레지스터를 붙이고, 유니터리 사상을 쓰고, 작업 레지스터를 기준 측정으로 재는 것으로 얻어진다. 확률뿐 아니라 측정 뒤의 밀도작용소까지 같다. 처음과 나중의 레지스터가 다른 경우와, 확률만 주는 측정 작용소 족의 경우도 다룬다."
requires: [general-measurement, density-operator, partial-trace, positive-semidefinite-complex-operator, projective-measurement, quantum-register, rank-one-operators, joint-register, partial-measurement-of-a-joint-register, complex-adjoint-map, unitary-map]
proof: full
sources:
  - ref: watrous-quantum-information
    loc: "Lesson 11, Naimark's theorem, pp.334–340"
    checked: original
    note: "출처는 양의 준정부호 행렬의 모임 $\\{P_a\\}$에서 시작해 $\\sqrt{P_a}$를 첫째 열의 블록으로 갖는 유니터리 행렬을 그람–슈미트 과정으로 채우고, 작업 레지스터를 앞자리에 둔다. pp.338–339 에는 이 실현에서 얻는 측정 뒤의 상태가 있다. 이 항목은 크라우스 족에서 시작하고 작업 레지스터를 뒷자리에 두며, 제곱근을 쓰는 경우는 (4)에 둔다. pp.339–340 은 다른 유니터리 행렬을 골라도 확률은 같고 측정 뒤의 상태가 달라질 수 있다고 적고, p.340 은 첫째 열의 블록이 크라우스 행렬인 유니터리 행렬을 적는다. 뒤의 것은 (3)의 (i)과 같은 구성이다."
  - ref: de-wolf-quantum-computing
    loc: "1.2.2절, 각주 5, p.6"
    checked: original
    note: "각주는 모든 POVM 을 조금 더 큰 공간의 사영 측정으로 확률이 똑같게 흉내 낼 수 있고 이것이 노이마르크 정리에서 나온다고 증명 없이 적는다. (4)와 같은 내용이다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
레지스터, 상태공간, $\mathsf{I}$, 한 점의 함수 $e_x$는 [[quantum-register|레지스터와 상태공간]]의 것이고, $uv^*$와 직교사영은 [[rank-one-operators|두 벡터가 정하는 작용소와 직교사영]], 사영 측정은 [[projective-measurement|사영 측정]], $\otimes$는 [[joint-register|합친 레지스터와 텐서곱]], 한쪽 레지스터를 기준 측정으로 재는 것은 [[partial-measurement-of-a-joint-register|일부 레지스터의 측정]], 밀도작용소와 측정 뒤 밀도작용소는 [[density-operator|밀도작용소]], $\operatorname{tr}_A$는 [[partial-trace|부분대각합과 줄인 밀도작용소]], 크라우스 족, 결과의 확률, 결과를 잊은 밀도작용소, 측정 작용소 족은 [[general-measurement|일반 측정과 크라우스 족]]의 것이다. 제곱근은 [[positive-semidefinite-complex-operator|양의 준정부호 작용소]], 수반사상은 [[complex-adjoint-map|복소 내적공간 사이의 수반사상]]의 것이고, 유니터리 사상은 [[unitary-map|유니터리 사상]]의 뜻으로 전사가 아니어도 된다.

$X$, $Z$는 레지스터이고 $A$는 공집합이 아닌 유한집합이다. $A$도 레지스터로 본다. $Z \times A$의 밀도작용소에서 $A$를 기준 측정으로 잰다는 것은 사영 측정 $(\mathsf{I}_Z \otimes e_ae_a^*)_{a \in A}$로 잰다는 뜻이다. $X \times A$에서도 같다. 다음이 성립한다.

1. (크라우스 족과 유니터리 사상) $a \in A$마다 $K_a \in L(\mathbb{C}^X, \mathbb{C}^Z)$가 정해져 있을 때 모든 $v \in \mathbb{C}^X$에서
   $$
   Vv = \sum_{a \in A} K_av \otimes e_a
   $$
   인 $V \in L(\mathbb{C}^X, \mathbb{C}^{Z \times A})$를 두자. $V$가 유니터리 사상인 것은 정확히 $(K_a)_{a \in A}$가 크라우스 족일 때이다. $L(\mathbb{C}^X, \mathbb{C}^{Z \times A})$의 원소는 모두 이 꼴이고, $K_a$들은 $V$로 정해진다.
2. (재면 같다) $(K_a)_{a \in A}$가 크라우스 족이고 $V$가 (1)의 것이며 $\rho$가 $X$의 밀도작용소라 하자. $V\rho V^*$는 $Z \times A$의 밀도작용소이고, 모든 $a \in A$에서
   $$
   \begin{aligned}
   &(\mathsf{I} \otimes e_ae_a^*)\,V\rho V^*\,(\mathsf{I} \otimes e_ae_a^*) \\
   &\quad = K_a\rho K_a^* \otimes e_ae_a^*
   \end{aligned}
   $$
   이다. 따라서 $V\rho V^*$에서 $A$를 기준 측정으로 잴 때 결과 $a$의 확률은 $\rho$를 $(K_a)_{a \in A}$로 잴 때 결과 $a$의 확률과 같다. 이것이 $0$보다 크고 $\rho_a$가 $(K_a)_{a \in A}$의 측정 뒤 밀도작용소이면, 앞의 측정 뒤 밀도작용소는 $\rho_a \otimes e_ae_a^*$이다. 또 $\operatorname{tr}_A(V\rho V^*) = \sum_{a \in A} K_a\rho K_a^*$이다.
3. (작업 레지스터를 붙여 실현하기) $(K_a)_{a \in A}$와 $V$는 (2)와 같다.
   - (i) $Z = X$이고 $a_0 \in A$라 하자. 유니터리 사상 $U \in L(\mathbb{C}^{X \times A}, \mathbb{C}^{X \times A})$가 있어 모든 $v \in \mathbb{C}^X$에서 $U(v \otimes e_{a_0}) = \sum_{a \in A} K_av \otimes e_a$이다. 이런 $U$에서는 $X$의 모든 밀도작용소 $\rho$에 대하여 $U(\rho \otimes e_{a_0}e_{a_0}^*)U^* = V\rho V^*$이다. 곧 $A$를 $e_{a_0}$으로 붙이고 $U$를 쓴 뒤 $A$를 기준 측정으로 재면 (2)의 확률과 측정 뒤 밀도작용소를 얻는다.
   - (ii) $Z$가 $X$와 달라도 된다고 하자. $x_0 \in X$, $z_0 \in Z$, $a_0 \in A$를 정하면 유니터리 사상 $U \in L(\mathbb{C}^{X \times (Z \times A)}, \mathbb{C}^{(Z \times A) \times X})$가 있어 모든 $v \in \mathbb{C}^X$에서
     $$
     U(v \otimes e_{(z_0, a_0)}) = Vv \otimes e_{x_0}
     $$
     이다. 곧 레지스터 $Z \times A$를 $e_{(z_0, a_0)}$으로 붙이고 $U$를 쓴 뒤 마지막 자리 $X$를 버리면 $V\rho V^*$를 얻는다.
4. (확률만 볼 때) $(M_a)_{a \in A}$가 $X$의 측정 작용소 족이고 $a_0 \in A$라 하자. $Jv = v \otimes e_{a_0}$인 $J \in L(\mathbb{C}^X, \mathbb{C}^{X \times A})$를 두면, $X \times A$의 사영 측정 $(P_a)_{a \in A}$가 있어 모든 $a \in A$에서
   $$
   M_a = J^*P_aJ
   $$
   이고, $X$의 모든 밀도작용소 $\rho$에서 $\operatorname{tr}(M_a\rho) = \operatorname{tr}\bigl(P_a(\rho \otimes e_{a_0}e_{a_0}^*)\bigr)$이다. $K_a = \sqrt{M_a}$에 (3)의 (i)을 써서 얻은 $U$로 $P_a = U^*(\mathsf{I} \otimes e_ae_a^*)U$로 둘 수 있다.
5. (거꾸로) $W$가 레지스터이고 $w$가 $W$의 상태벡터이며 $|X \times W| = |Z \times A|$이고 $U \in L(\mathbb{C}^{X \times W}, \mathbb{C}^{Z \times A})$가 유니터리 사상이라 하자. $W$를 $w$로 붙이고 $U$를 쓴 뒤 $A$를 기준 측정으로 재는 일은 $X$에서 $Z$로의 크라우스 족이 준다. 곧 모든 $v \in \mathbb{C}^X$에서 $U(v \otimes w) = \sum_{a \in A} K_av \otimes e_a$인 $(K_a)_{a \in A}$가 정확히 하나 있고 크라우스 족이다.
:::

:::english
Registers, state spaces, $\mathsf{I}$, $e_x$, $uv^*$, orthogonal projections, projective measurements, $\otimes$, density operators and post-measurement density operators, $\operatorname{tr}_A$, Kraus families, outcome probabilities, the density operator with the outcome forgotten, POVMs and square roots are as in their entries. A unitary map need not be surjective.

$X$, $Z$ are registers and $A$ is a nonempty finite set, also regarded as a register. Measuring $A$ in the standard basis for a density operator of $Z \times A$ means measuring by the projective measurement $(\mathsf{I}_Z \otimes e_ae_a^*)_{a \in A}$, and similarly for $X \times A$. The following hold.

1. (Kraus families and unitary maps) Given $K_a \in L(\mathbb{C}^X, \mathbb{C}^Z)$ for $a \in A$, let $V \in L(\mathbb{C}^X, \mathbb{C}^{Z \times A})$ be given by $Vv = \sum_{a \in A} K_av \otimes e_a$ for all $v \in \mathbb{C}^X$. Then $V$ is unitary exactly when $(K_a)_{a \in A}$ is a Kraus family. Every element of $L(\mathbb{C}^X, \mathbb{C}^{Z \times A})$ is of this form, and the $K_a$ are determined by $V$.
2. (Measuring gives the same) Let $(K_a)_{a \in A}$ be a Kraus family, $V$ as in (1), and $\rho$ a density operator of $X$. Then $V\rho V^*$ is a density operator of $Z \times A$, and $(\mathsf{I} \otimes e_ae_a^*)\,V\rho V^*\,(\mathsf{I} \otimes e_ae_a^*) = K_a\rho K_a^* \otimes e_ae_a^*$ for all $a \in A$. Hence, when $A$ is measured in the standard basis for $V\rho V^*$, the outcome $a$ has the same probability as when $\rho$ is measured by $(K_a)_{a \in A}$. If this is positive and $\rho_a$ is the post-measurement density operator for $(K_a)_{a \in A}$, then the former post-measurement density operator is $\rho_a \otimes e_ae_a^*$. Moreover $\operatorname{tr}_A(V\rho V^*) = \sum_{a \in A} K_a\rho K_a^*$.
3. (Realization with a workspace register) Let $(K_a)_{a \in A}$ and $V$ be as in (2).
   - (i) Let $Z = X$ and $a_0 \in A$. There is a unitary map $U \in L(\mathbb{C}^{X \times A}, \mathbb{C}^{X \times A})$ with $U(v \otimes e_{a_0}) = \sum_{a \in A} K_av \otimes e_a$ for all $v \in \mathbb{C}^X$. For such $U$, $U(\rho \otimes e_{a_0}e_{a_0}^*)U^* = V\rho V^*$ for every density operator $\rho$ of $X$. That is, adjoining $A$ in $e_{a_0}$, applying $U$ and measuring $A$ in the standard basis gives the probabilities and post-measurement density operators of (2).
   - (ii) Let $Z$ be allowed to differ from $X$. Given $x_0 \in X$, $z_0 \in Z$, $a_0 \in A$, there is a unitary map $U \in L(\mathbb{C}^{X \times (Z \times A)}, \mathbb{C}^{(Z \times A) \times X})$ with $U(v \otimes e_{(z_0, a_0)}) = Vv \otimes e_{x_0}$ for all $v \in \mathbb{C}^X$. That is, adjoining the register $Z \times A$ in $e_{(z_0, a_0)}$, applying $U$ and discarding the last position $X$ gives $V\rho V^*$.
4. (Probabilities only) Let $(M_a)_{a \in A}$ be a POVM of $X$ and $a_0 \in A$, and let $J \in L(\mathbb{C}^X, \mathbb{C}^{X \times A})$ be given by $Jv = v \otimes e_{a_0}$. There is a projective measurement $(P_a)_{a \in A}$ of $X \times A$ with $M_a = J^*P_aJ$ for all $a \in A$, and then $\operatorname{tr}(M_a\rho) = \operatorname{tr}(P_a(\rho \otimes e_{a_0}e_{a_0}^*))$ for every density operator $\rho$ of $X$. One may take $P_a = U^*(\mathsf{I} \otimes e_ae_a^*)U$ with $U$ obtained from (i) of (3) for $K_a = \sqrt{M_a}$.
5. (Conversely) Let $W$ be a register, $w$ a state vector of $W$, $|X \times W| = |Z \times A|$, and $U \in L(\mathbb{C}^{X \times W}, \mathbb{C}^{Z \times A})$ unitary. Adjoining $W$ in $w$, applying $U$ and measuring $A$ in the standard basis is given by a Kraus family from $X$ to $Z$. That is, there is exactly one $(K_a)_{a \in A}$ with $U(v \otimes w) = \sum_{a \in A} K_av \otimes e_a$ for all $v \in \mathbb{C}^X$, and it is a Kraus family.
:::

## 직관

일반 측정의 정의는 사영 측정보다 넓어 보입니다. 이 정리는 새로운 장치가 필요하지 않다고 말합니다. 작업 레지스터를 하나 붙이고, 유니터리 사상을 한 번 쓰고, 붙인 레지스터만 기준 측정으로 재면 됩니다.

방법은 결과를 적을 자리를 미리 마련하는 것입니다. $v$를 $\sum_a K_av \otimes e_a$로 보내면 조각 $K_av$마다 이름표 $e_a$가 붙습니다. 이름표들이 서로 수직이므로 이 벡터의 길이의 제곱은 $\sum_a \lVert K_av \rVert^2$이고, 크라우스 족의 조건은 이것이 $\lVert v \rVert^2$과 같다는 말입니다. 길이를 지키는 선형사상은 더 큰 공간의 유니터리 사상으로 늘릴 수 있습니다.

(4)는 같은 이야기를 확률만으로 적은 것입니다. 측정 작용소 $M_a$는 큰 공간의 직교사영 $P_a$를 작은 공간에서 바라본 모습입니다. 큰 공간에서는 서로 수직인 사영들이 작은 공간에서는 수직이 아닌 양의 준정부호 작용소로 보입니다.

## 증명

:::idea
$V^*V = \sum_a K_a^*K_a$이므로 (1)이 나온다. $U$는 정규직교 족 $(e_x \otimes e_{a_0})_x$를 정규직교 족 $(Ve_x)_x$로 보내는 유니터리 사상이고, 차원이 같은 공간 사이에는 이런 것이 언제나 있다.
:::

:::hint
$\langle Vu, Vv \rangle$를 $e_a$들의 직교로 계산한다.
:::

:::hint
$J_au = u \otimes e_a$로 두면 $(\mathsf{I} \otimes e_ae_a^*)V = J_aK_a$이다.
:::

:::proof
이 증명에서 레지스터와 상태공간을 **R**, 합친 레지스터와 텐서곱을 **J**, 일반 측정과 크라우스 족을 **G**로 줄여 쓴다. $u \in \mathbb{C}^Z$, $a \in A$일 때 $J_au = u \otimes e_a$인 $J_a \in L(\mathbb{C}^Z, \mathbb{C}^{Z \times A})$를 둔다. 그러면 $V = \sum_{a \in A} J_aK_a$이다.

**(1)** J 의 (1)의 (iii)에 의해 모든 $u, v \in \mathbb{C}^X$에서
$$
\begin{aligned}
\langle Vu, Vv \rangle &= \sum_{a \in A} \sum_{b \in A} \langle K_au, K_bv \rangle\, \langle e_a, e_b \rangle \\
&= \sum_{a \in A} \langle K_a^*K_au, v \rangle
\end{aligned}
$$
이다. 따라서 $V^*V = \sum_{a \in A} K_a^*K_a$이고, 유니터리 사상의 (5)에 의해 $V$가 유니터리 사상인 것은 정확히 이것이 $\mathsf{I}$일 때이다.

$V \in L(\mathbb{C}^X, \mathbb{C}^{Z \times A})$가 아무 원소이면 J 의 (1)의 (ii)에 의해 $v$마다 $Vv = \sum_{a \in A} u_a \otimes e_a$인 $u_a \in \mathbb{C}^Z$가 정확히 한 벌 있고 $u_a(z) = (Vv)(z, a)$이다. 이 식에 의해 $u_a$는 $v$에 대하여 선형이므로 $K_av = u_a$인 $K_a \in L(\mathbb{C}^X, \mathbb{C}^Z)$가 정확히 하나 있다.

**(2)** G 의 (4)의 (ii)에 의해 $V\rho V^*$는 밀도작용소이다. $(\mathsf{I} \otimes e_ae_a^*)(u \otimes e_b)$는 $b = a$이면 $u \otimes e_a$, $b \ne a$이면 $0$이므로 $(\mathsf{I} \otimes e_ae_a^*)V = J_aK_a$이다. $\mathsf{I} \otimes e_ae_a^*$는 자기수반이므로 진술의 식의 왼쪽은 $J_a(K_a\rho K_a^*)J_a^*$이다. $J_a^*(u \otimes v) = \langle v, e_a \rangle\, u$이므로 모든 $T \in L(\mathbb{C}^Z, \mathbb{C}^Z)$에서 $J_aTJ_a^*(u \otimes v) = Tu \otimes \langle v, e_a \rangle\, e_a$, 곧 $J_aTJ_a^* = T \otimes e_ae_a^*$이다. 이것으로 식이 나온다. 양쪽의 대각합을 잡으면 밀도작용소의 (2)의 (i)에 의해 왼쪽은 $A$를 잴 때 결과 $a$의 확률이고, 오른쪽은 $\operatorname{tr}(K_a\rho K_a^*)$이다. 이 확률로 나누면 측정 뒤 밀도작용소에 관한 문장이 나온다. 부분대각합과 줄인 밀도작용소의 (2)에 의해 $\operatorname{tr}_A(V\rho V^*) = \sum_{a \in A} J_a^*V\rho V^*J_a$이고, 그 항목의 (2)에 의해 $J_a^*J_a = \mathsf{I}$, $b \ne a$이면 $J_a^*J_b = o$이므로 $J_a^*V = K_a$이다.

**(3)** (i) $(e_x \otimes e_{a_0})_{x \in X}$는 $\mathbb{C}^{X \times A}$의 정규직교 족이고, $V$는 내적을 보존하므로 $(Ve_x)_{x \in X}$도 $\mathbb{C}^{X \times A}$의 정규직교 족이다. R 의 (3)의 (iv)에 의해 모든 $x \in X$에서 $U(e_x \otimes e_{a_0}) = Ve_x$인 유니터리 사상 $U$가 있다. 두 쪽 모두 선형이므로 모든 $v$에서 $U(v \otimes e_{a_0}) = Vv$이다. $Jv = v \otimes e_{a_0}$이라 하면 $UJ = V$이고, G 의 (4)의 (iii)에 의해 $J\rho J^* = \rho \otimes e_{a_0}e_{a_0}^*$이므로 $U(\rho \otimes e_{a_0}e_{a_0}^*)U^* = V\rho V^*$이다.

(ii) $X \times (Z \times A)$와 $(Z \times A) \times X$는 원소의 개수가 같다. $(e_x \otimes e_{(z_0, a_0)})_{x \in X}$와 $(Ve_x \otimes e_{x_0})_{x \in X}$는 J 의 (1)의 (iii)에 의해 두 공간의 정규직교 족이므로, 다시 R 의 (3)의 (iv)에 의해 앞의 것을 뒤의 것으로 보내는 유니터리 사상 $U$가 있고 선형성에 의해 식이 모든 $v$에서 성립한다. G 의 (4)의 (iii)을 두 번 쓰면
$$
\begin{aligned}
&U(\rho \otimes e_{(z_0, a_0)}e_{(z_0, a_0)}^*)U^* \\
&\quad = V\rho V^* \otimes e_{x_0}e_{x_0}^*
\end{aligned}
$$
이고, 부분대각합과 줄인 밀도작용소의 (1)에 의해 $X$를 버리면 $V\rho V^*$이다.

**(4)** G 의 (3)의 (ii)에 의해 $(\sqrt{M_a})_{a \in A}$는 크라우스 족이다. (3)의 (i)의 $U$를 잡고 $P_a = U^*(\mathsf{I} \otimes e_ae_a^*)U$로 두면 사영 측정의 (6)의 (i)에 의해 $(P_a)_{a \in A}$는 사영 측정이다. $UJ = V$이므로 모든 $u, v \in \mathbb{C}^X$에서
$$
\begin{aligned}
\langle J^*P_aJu, v \rangle &= \langle (\mathsf{I} \otimes e_ae_a^*)Vu, Vv \rangle \\
&= \langle \sqrt{M_a}\,u \otimes e_a, Vv \rangle \\
&= \langle \sqrt{M_a}\,u, \sqrt{M_a}\,v \rangle \\
&= \langle M_au, v \rangle
\end{aligned}
$$
이고 $J^*P_aJ = M_a$이다. 확률의 식은 양의 준정부호 작용소의 (4)의 (i)에 의해 $\operatorname{tr}(J^*P_aJ\rho) = \operatorname{tr}(P_aJ\rho J^*)$이므로 $M_a = J^*P_aJ$인 어느 $(P_a)_{a \in A}$에서도 성립한다.

**(5)** $J_wv = v \otimes w$로 두면 G 의 (4)의 (iii)과 (ii)에 의해 $J_w$는 유니터리 사상이고, 유니터리 사상의 (8)에 의해 $V = UJ_w$도 그렇다. (1)에 의해 $V$는 크라우스 족 하나로 진술의 꼴로 쓰인다. 재는 일에 관한 말은 (2)이다.
:::

## 예시와 반례

:::example[큐비트 두 개로 실현하기]
$K_0 = e_0e_0^* + \tfrac{4}{5}\,e_1e_1^*$, $K_1 = \tfrac{3}{5}\,e_0e_1^*$는 큐비트의 크라우스 족입니다. $a_0 = 0$으로 두면 $U$의 조건은 $Ue_{00} = e_{00}$과 $Ue_{10} = \tfrac{4}{5}\,e_{10} + \tfrac{3}{5}\,e_{01}$입니다. 나머지를 $Ue_{01} = \tfrac{4}{5}\,e_{01} - \tfrac{3}{5}\,e_{10}$, $Ue_{11} = e_{11}$로 정하면 네 벡터가 정규직교 기저이므로 $U$는 유니터리 사상입니다. 둘째 큐비트를 $e_0$으로 붙이고 $U$를 쓴 뒤 둘째 큐비트를 재면, $e_1$에서 시작할 때 확률 $\tfrac{9}{25}$로 결과 $1$이 나오고 첫째 큐비트는 $e_0$이 됩니다.
:::

:::example[동전 던지기를 측정으로]
큐비트의 측정 작용소 족 $M_0 = M_1 = \tfrac{1}{2}\mathsf{I}$에서 $\sqrt{M_a} = \tfrac{1}{\sqrt{2}}\mathsf{I}$이므로 (3)의 (i)의 조건은 $U(v \otimes e_0) = v \otimes \tfrac{1}{\sqrt{2}}(e_0 + e_1)$입니다. $Ue_{x1} = e_x \otimes \tfrac{1}{\sqrt{2}}(e_0 - e_1)$로 정하면 됩니다. 첫째 큐비트는 건드리지 않고 작업 큐비트를 따로 재는 셈이고, 그 결과는 첫째 큐비트에 대하여 아무것도 말해 주지 않습니다.
:::

:::counterexample[작업 레지스터 없이는 되지 않는 경우]
작업 레지스터를 붙이지 않고 $X$에 유니터리 사상 $U$를 쓴 뒤 $X$의 사영 측정 $(Q_a)_{a \in A}$로만 재면, 결과 $a$의 확률은 $\operatorname{tr}(U^*Q_aU\rho)$입니다. 이것이 모든 밀도작용소 $\rho$에서 $\operatorname{tr}(\tfrac{1}{2}\rho)$와 같다면 [[general-measurement|일반 측정과 크라우스 족]]의 (3)의 (iii)에 의해 $U^*Q_aU = \tfrac{1}{2}\mathsf{I}$이어야 합니다. 왼쪽은 직교사영이고 $\tfrac{1}{2}\mathsf{I}$는 직교사영이 아니므로 그런 $U$와 $(Q_a)$는 없습니다.
:::

:::counterexample[크라우스 족의 조건이 깨진 경우]
큐비트에서 $K_0 = K_1 = \mathsf{I}$이면 $K_0^*K_0 + K_1^*K_1 = 2\,\mathsf{I}$입니다. $v \otimes e_0$을 $v \otimes e_0 + v \otimes e_1$로 보내는 사상은 노름을 $\sqrt{2}$배로 늘리므로 유니터리 사상으로 늘릴 수 없습니다.
:::

## 확인 질문

:::check[(3)의 (i)의 $U$는 하나뿐일까요?]
$|A| = 1$이면 하나뿐입니다. $|A| \ge 2$이면 여럿입니다. 조건은 $v \otimes e_{a_0}$ 꼴의 벡터에서의 값만 정하고, 그 직교 여공간은 $\{0\}$이 아니기 때문입니다. $U$를 바꾸어도 $e_{a_0}$으로 붙여서 시작하는 한 결과의 확률과 측정 뒤 밀도작용소는 같습니다.
:::

:::check[(3)의 (i)에서 $A$를 재는 대신 버리면 $X$에는 무엇이 남을까요?]
$V\rho V^*$에서 $A$를 버린 것은 (2)에 의해 $\sum_{a \in A} K_a\rho K_a^*$, 곧 결과를 잊은 밀도작용소입니다. 재고 나서 결과를 잊는 것과 재지 않고 버리는 것이 $X$ 쪽에서는 같습니다.
:::
