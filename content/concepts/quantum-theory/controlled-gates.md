---
title: 제어 게이트
title_en: Controlled Gates
aliases: [controlled gate, controlled-U, 제어 유니터리, controlled unitary, CNOT, controlled-Z, CZ, 위상 게이트, phase gate, 제어 큐비트]
kind: proposition
field: quantum-theory
msc: ["81P68"]
level: undergrad
summary: "큐비트 하나가 1 일 때만 유니터리 사상 U 를 쓰는 제어 게이트를 아무 레지스터의 U 에 대하여 정하고 계산 규칙을 정리한다. CNOT, 제어된 𝖹, 맞바꿈 사상의 관계를 보이고, 한 큐비트의 U 로 만든 제어 게이트를 CNOT 두 개와 한 큐비트 게이트 네 개의 회로로 쓴다. 회로 전체를 제어하는 방법도 보인다."
requires: [quantum-register, joint-register, rank-one-operators, pauli-and-hadamard-operators, bell-basis, quantum-circuit, one-qubit-gate-decomposition, complex-adjoint-map, unitary-map, matrices-and-linear-maps-over-a-field, addition-law-of-complex-exponential, cosine-and-sine, mathematical-induction]
proof: full
sources:
  - ref: watrous-quantum-information
    loc: "Lesson 2, The swap operation, Controlled-unitary operations, pp.60–62; Lesson 5, Further remarks on the phase kickback, pp.136–137; Lesson 6, pp.180–181"
    checked: original
    note: "출처는 큐비트 하나와 아무 계 R 에 대하여 제어된 유니터리 연산을 사영 두 개의 식으로 정한다. 이 항목의 정의와 같다. pp.136–137 은 표적이 X 의 고윳값 −1 의 고유벡터일 때 제어하는 쪽의 부호가 바뀌는 것을 설명한다. (4)와 '제어 큐비트가 바뀌는 경우'가 같은 발상이다. p.180 은 맞바꿈이 CNOT 셋으로 된다고 적고 p.181 의 그림 6.11 에 회로를 싣는다. (3)의 (iv)와 같은 내용이다."
  - ref: barenco-elementary-gates
    loc: "5.1절, Lemma 5.1, 5.2, Corollary 5.3, Lemma 5.4, pp.10–12; Corollary 5.6 다음의 글, p.14"
    checked: original
    note: "Lemma 5.1 은 행렬식이 1 인 경우의 회로, Lemma 5.2 는 절댓값 1 인 수를 제어 큐비트로 옮기는 것, Corollary 5.3 은 둘을 합쳐 한 비트 게이트 많아야 넷과 XOR 둘로 된다는 것이다. (5)와 같은 내용이다. 출처의 회전 행렬은 각의 부호가 이 사이트와 반대이다. p.14 에 제어된 σz 가 두 비트에 대하여 대칭이라는 말이 있다. Lemma 5.4 는 XOR 둘 사이와 앞에 한 비트 게이트를 하나씩만 두는 회로로 되는 행렬의 꼴이다. '제어된 회전 작용소'의 더 짧은 회로가 그 특별한 경우이다."
  - ref: de-wolf-quantum-computing
    loc: "1.4절 Elementary gates, pp.9–10; 1장 연습문제 4, p.11; 2장 연습문제 2, 3, 6, 7, p.20"
    checked: original
    note: "1.4절은 CNOT 과 제어된 U 를 정한다. 1장 연습문제 4 는 (3)의 (iii)의 둘째 식, 2장 연습문제 2 는 (3)의 (iii)의 첫째 식, 연습문제 3 은 (3)의 (iv), 연습문제 6 은 행렬식이 1 일 때의 (5)와 같은 내용이다. 연습문제 7 은 회로 전체를 제어하는 문제이고 (2)의 (iv)와 이어진다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
레지스터, 큐비트, $e_x$, 작용소, 줄임 $ST$, $\mathsf{I}$, 전단사가 주는 $U_\theta$는 [[quantum-register|레지스터와 상태공간]]의 것이고, $uv^*$는 [[rank-one-operators|두 벡터가 정하는 작용소와 직교사영]], $\otimes$와 맞바꿈 사상 $U_\sigma$는 [[joint-register|합친 레지스터와 텐서곱]], 유니터리 사상은 [[unitary-map|유니터리 사상]]의 것이다. $\mathsf{X}$, $\mathsf{Z}$, $\mathsf{H}$는 [[pauli-and-hadamard-operators|파울리 작용소와 아다마르 작용소]], $\mathsf{CNOT}$은 [[bell-basis|벨 기저]], $R_z$는 [[one-qubit-gate-decomposition|한 큐비트 유니터리의 분해]]의 것이다. 자리에 놓은 작용소 $A_J$, 양자 회로와 그 크기, 회로 $c$가 정하는 작용소 $V_c$는 [[quantum-circuit|양자 회로와 게이트]]의 것이다.

**제어 게이트.** $Y$가 레지스터이고 $U \in L(\mathbb{C}^Y, \mathbb{C}^Y)$가 유니터리 사상일 때
$$
C(U) = e_0e_0^* \otimes \mathsf{I} + e_1e_1^* \otimes U
$$
로 정한 $C(U) \in L(\mathbb{C}^{\mathbb{Z}_2 \times Y}, \mathbb{C}^{\mathbb{Z}_2 \times Y})$를 $U$의 **제어 게이트**(controlled gate)라 하고, 제어된 $U$라고도 한다. 첫째 자리의 큐비트를 **제어 큐비트**(control qubit), $Y$를 **표적**(target)이라 한다. $Y$는 큐비트가 아니어도 된다.

**위상 게이트.** 실수 $\alpha$에 대하여 $e_0$을 $e_0$으로, $e_1$을 $\exp(i\alpha)e_1$로 보내는 한 큐비트의 작용소를 $\mathsf{P}(\alpha)$로 쓰고 **위상 게이트**(phase gate)라 한다. 한 큐비트 유니터리의 분해의 (2)에 의해 $\mathsf{P}(\alpha) = \exp(i\alpha/2)R_z(\alpha)$이고, 이것은 유니터리 사상이다.

다음이 성립한다. 아래에서 $Y$는 레지스터이고 $U, U' \in L(\mathbb{C}^Y, \mathbb{C}^Y)$는 유니터리 사상이다.

1. (값) 모든 $v \in \mathbb{C}^Y$에서 $C(U)(e_0 \otimes v) = e_0 \otimes v$이고 $C(U)(e_1 \otimes v) = e_1 \otimes Uv$이다. 이 두 식을 모든 $v$에서 만족하는 $L(\mathbb{C}^{\mathbb{Z}_2 \times Y}, \mathbb{C}^{\mathbb{Z}_2 \times Y})$의 원소는 $C(U)$ 하나뿐이다. $C(U) = C(U')$이면 $U = U'$이다.
2. (계산 규칙)
   - (i) $C(U)$는 유니터리 사상이고 $C(\mathsf{I}) = \mathsf{I}$, $C(UU') = C(U)C(U')$, $C(U)^* = C(U^*)$이다.
   - (ii) $W \in L(\mathbb{C}^Y, \mathbb{C}^Y)$가 유니터리 사상이면 $(\mathsf{I} \otimes W)C(U)(\mathsf{I} \otimes W^*) = C(WUW^*)$이다.
   - (iii) $\alpha$가 실수이면 $C(\exp(i\alpha)\mathsf{I}) = \mathsf{P}(\alpha) \otimes \mathsf{I}$이고 $C(\exp(i\alpha)U) = (\mathsf{P}(\alpha) \otimes \mathsf{I})C(U)$이다.
   - (iv) (회로를 제어하기) $X_1, \dots, X_n$이 레지스터이고 $c = \bigl((G_1, J_1), \dots, (G_g, J_g)\bigr)$가 그 위의 양자 회로라 하자. $t \in \{1, \dots, g\}$마다 $J_t$의 정의역이 $\{1, \dots, k_t\}$일 때 $J_t^+ = (1, J_t(1) + 1, \dots, J_t(k_t) + 1)$로 둔다. 그러면 $\bigl((C(G_1), J_1^+), \dots, (C(G_g), J_g^+)\bigr)$는 $\mathbb{Z}_2, X_1, \dots, X_n$ 위의 크기가 $g$인 양자 회로이고 $C(V_c)$를 정한다.
3. (두 큐비트) 아래에서 $a, b \in \mathbb{Z}_2$이다.
   - (i) $C(\mathsf{X}) = \mathsf{CNOT}$이다.
   - (ii) $C(\mathsf{Z})e_{(a, b)}$는 $a = b = 1$이면 $-e_{(a, b)}$이고 아니면 $e_{(a, b)}$이다. 따라서 $C(\mathsf{Z})_{(1, 2)} = C(\mathsf{Z})_{(2, 1)}$이다. 더 일반적으로 모든 실수 $\alpha$에서 $C(\mathsf{P}(\alpha))_{(1, 2)} = C(\mathsf{P}(\alpha))_{(2, 1)}$이다.
   - (iii) $\mathsf{CNOT} = (\mathsf{I} \otimes \mathsf{H})C(\mathsf{Z})(\mathsf{I} \otimes \mathsf{H})$이고 $\mathsf{CNOT}_{(2, 1)} = (\mathsf{H} \otimes \mathsf{H})\mathsf{CNOT}(\mathsf{H} \otimes \mathsf{H})$이다.
   - (iv) 두 큐비트의 맞바꿈 사상은 $U_\sigma = \mathsf{CNOT}_{(1, 2)}\mathsf{CNOT}_{(2, 1)}\mathsf{CNOT}_{(1, 2)}$이다.
4. (고유벡터를 표적에 두기) $\alpha$가 실수이고 $v \in \mathbb{C}^Y$가 $Uv = \exp(i\alpha)v$를 만족하면, 모든 $u \in \mathbb{C}^{\mathbb{Z}_2}$에서 $C(U)(u \otimes v) = \mathsf{P}(\alpha)u \otimes v$이다.
5. ($\mathsf{CNOT}$과 한 큐비트 게이트로 만들기) $U$가 한 큐비트의 유니터리 사상이라 하자. 한 큐비트 유니터리의 분해의 (5)에 의해 $U = \exp(i\alpha)R_z(\beta)R_y(\gamma)R_z(\delta)$인 실수 $\alpha$, $\beta$, $\gamma$, $\delta$가 있고, 그 항목의 (6)의 $A_1$, $A_2$, $A_3$에 대하여
   $$
   \begin{aligned}
   C(U) &= (\mathsf{P}(\alpha) \otimes A_1)\,\mathsf{CNOT} \\
   &\qquad (\mathsf{I} \otimes A_2)\,\mathsf{CNOT}\,(\mathsf{I} \otimes A_3)
   \end{aligned}
   $$
   이다. 따라서 $C(U)$는 $\mathsf{CNOT}$ $2$개와 한 큐비트 게이트 $4$개로 된 크기가 $6$인 두 큐비트의 양자 회로가 정하는 작용소이다. $\det U = 1$이면 $\mathsf{CNOT}$ $2$개와 한 큐비트 게이트 $3$개로 된 크기가 $5$인 회로가 $C(U)$를 정한다.
:::

:::english
Registers, qubits, $e_x$ and $\mathsf{I}$ are as in the entry on registers; $\otimes$ and the swap operator $U_\sigma$ are as in the entry on joint registers; $\mathsf{X}$, $\mathsf{Z}$, $\mathsf{H}$ are as in the entry on Pauli operators, $\mathsf{CNOT}$ as in the entry on the Bell basis, $R_z$ as in the entry on one-qubit unitaries. Placed operators $A_J$, quantum circuits, their size, and the operator $V_c$ defined by a circuit $c$ are as in the entry on quantum circuits.

**Controlled gates.** For a register $Y$ and a unitary map $U \in L(\mathbb{C}^Y, \mathbb{C}^Y)$, the operator $C(U) = e_0e_0^* \otimes \mathsf{I} + e_1e_1^* \otimes U$ on $\mathbb{C}^{\mathbb{Z}_2 \times Y}$ is the **controlled gate** of $U$, or **controlled $U$**. The qubit in the first position is the **control qubit** and $Y$ is the **target**. $Y$ need not be a qubit.

**Phase gates.** For real $\alpha$, $\mathsf{P}(\alpha)$ is the one-qubit operator with $e_0 \to e_0$ and $e_1 \to \exp(i\alpha)e_1$, called a **phase gate**. We have $\mathsf{P}(\alpha) = \exp(i\alpha/2)R_z(\alpha)$, which is unitary.

Let $Y$ be a register and $U, U' \in L(\mathbb{C}^Y, \mathbb{C}^Y)$ unitary maps.

1. (Values) For all $v \in \mathbb{C}^Y$, $C(U)(e_0 \otimes v) = e_0 \otimes v$ and $C(U)(e_1 \otimes v) = e_1 \otimes Uv$, and $C(U)$ is the only operator on $\mathbb{C}^{\mathbb{Z}_2 \times Y}$ with these two properties. If $C(U) = C(U')$, then $U = U'$.
2. (Rules)
   - (i) $C(U)$ is unitary, $C(\mathsf{I}) = \mathsf{I}$, $C(UU') = C(U)C(U')$ and $C(U)^* = C(U^*)$.
   - (ii) If $W \in L(\mathbb{C}^Y, \mathbb{C}^Y)$ is unitary, then $(\mathsf{I} \otimes W)C(U)(\mathsf{I} \otimes W^*) = C(WUW^*)$.
   - (iii) For real $\alpha$, $C(\exp(i\alpha)\mathsf{I}) = \mathsf{P}(\alpha) \otimes \mathsf{I}$ and $C(\exp(i\alpha)U) = (\mathsf{P}(\alpha) \otimes \mathsf{I})C(U)$.
   - (iv) (Controlling a circuit) Let $c = \bigl((G_1, J_1), \dots, (G_g, J_g)\bigr)$ be a quantum circuit on registers $X_1, \dots, X_n$. For $J_t$ with domain $\{1, \dots, k_t\}$ put $J_t^+ = (1, J_t(1) + 1, \dots, J_t(k_t) + 1)$. Then $\bigl((C(G_1), J_1^+), \dots, (C(G_g), J_g^+)\bigr)$ is a quantum circuit of size $g$ on $\mathbb{Z}_2, X_1, \dots, X_n$ and defines $C(V_c)$.
3. (Two qubits) Let $a, b \in \mathbb{Z}_2$.
   - (i) $C(\mathsf{X}) = \mathsf{CNOT}$.
   - (ii) $C(\mathsf{Z})e_{(a, b)}$ is $-e_{(a, b)}$ if $a = b = 1$ and $e_{(a, b)}$ otherwise. Hence $C(\mathsf{Z})_{(1, 2)} = C(\mathsf{Z})_{(2, 1)}$. More generally $C(\mathsf{P}(\alpha))_{(1, 2)} = C(\mathsf{P}(\alpha))_{(2, 1)}$ for every real $\alpha$.
   - (iii) $\mathsf{CNOT} = (\mathsf{I} \otimes \mathsf{H})C(\mathsf{Z})(\mathsf{I} \otimes \mathsf{H})$ and $\mathsf{CNOT}_{(2, 1)} = (\mathsf{H} \otimes \mathsf{H})\mathsf{CNOT}(\mathsf{H} \otimes \mathsf{H})$.
   - (iv) The swap operator of two qubits is $U_\sigma = \mathsf{CNOT}_{(1, 2)}\mathsf{CNOT}_{(2, 1)}\mathsf{CNOT}_{(1, 2)}$.
4. (An eigenvector in the target) If $\alpha$ is real and $v \in \mathbb{C}^Y$ satisfies $Uv = \exp(i\alpha)v$, then $C(U)(u \otimes v) = \mathsf{P}(\alpha)u \otimes v$ for all $u \in \mathbb{C}^{\mathbb{Z}_2}$.
5. (Circuits of $\mathsf{CNOT}$ and one-qubit gates) Let $U$ be a one-qubit unitary map. Write $U = \exp(i\alpha)R_z(\beta)R_y(\gamma)R_z(\delta)$ with real $\alpha$, $\beta$, $\gamma$, $\delta$, and let $A_1$, $A_2$, $A_3$ be the operators of part (6) of the entry on one-qubit unitaries. Then $C(U) = (\mathsf{P}(\alpha) \otimes A_1)\,\mathsf{CNOT}\,(\mathsf{I} \otimes A_2)\,\mathsf{CNOT}\,(\mathsf{I} \otimes A_3)$. Hence $C(U)$ is defined by a two-qubit quantum circuit of size $6$ with $2$ gates $\mathsf{CNOT}$ and $4$ one-qubit gates. If $\det U = 1$, a circuit of size $5$ with $2$ gates $\mathsf{CNOT}$ and $3$ one-qubit gates defines $C(U)$.
:::

## 직관

기찻길의 선로 전환기를 생각해 봅시다. 전환기가 $0$ 쪽이면 기차가 그냥 지나가고, $1$ 쪽이면 정비소 $U$를 거쳐 갑니다. 제어 큐비트가 전환기, 표적이 기차입니다. 비유가 맞지 않는 곳도 있습니다. 제어 큐비트는 $e_0$과 $e_1$의 일차결합일 수 있고, 그때 두 경우가 함께 일차결합으로 나타납니다. 그래서 $\mathsf{CNOT}$은 곱인 상태벡터를 얽힌 상태벡터로 보낼 수 있습니다.

기준 기저의 벡터만 보면 제어 큐비트는 그대로입니다. 그러나 일차결합까지 보면 제어 큐비트도 바뀔 수 있습니다. (4)가 가장 분명한 경우입니다. 표적이 $U$의 고유벡터이면 표적은 그대로이고 고윳값이 제어 큐비트 쪽에 곱해집니다. (3)의 (ii)의 대칭도 같은 이야기입니다. $C(\mathsf{Z})$에서는 어느 쪽이 제어이고 어느 쪽이 표적인지 구별할 수 없습니다.

$U$에 절댓값이 $1$인 수를 곱해도 상태벡터가 정하는 확률은 바뀌지 않지만, 제어 게이트에서는 바뀔 수 있습니다. (2)의 (iii)에서 그 수가 제어 큐비트의 위상 게이트가 되기 때문입니다.

(5)는 한 큐비트 유니터리의 분해에서 얻은 곱을 스위치로 쓰는 것입니다. $\mathsf{X}$ 두 개를 $\mathsf{CNOT}$ 두 개로 바꾸면 제어 큐비트가 스위치를 켜고 끕니다.

## 증명

:::idea
제어 큐비트가 $e_0$일 때와 $e_1$일 때를 따로 계산하면 $C(U)$에 관한 식은 모두 $\mathsf{I}$와 $U$에 관한 식 두 개로 나뉜다.
:::

:::hint
두 작용소가 모든 $a \in \mathbb{Z}_2$와 $v \in \mathbb{C}^Y$에서 $e_a \otimes v$를 같은 벡터로 보내면 같다.
:::

:::hint
(5)에서는 오른쪽을 $e_0 \otimes v$와 $e_1 \otimes v$에 써 본다. 앞의 것에서는 $A_1A_2A_3$, 뒤의 것에서는 $A_1\mathsf{X}A_2\mathsf{X}A_3$이 나온다.
:::

:::proof
이 증명에서 합친 레지스터와 텐서곱을 **D**, 양자 회로와 게이트를 **Q** 로 줄여 쓴다. $\mathbb{C}^{\mathbb{Z}_2 \times Y}$의 기저 $e_{(a, y)}$는 $e_a \otimes e_y$이므로(D 의 (1)의 (ii)), 모든 $a \in \mathbb{Z}_2$와 $v \in \mathbb{C}^Y$에서 $e_a \otimes v$를 같은 벡터로 보내는 두 작용소는 같다. 이것을 **(판정)** 이라 한다.

**(1)** 두 벡터가 정하는 작용소와 직교사영의 정의에 의해 $e_ae_a^*u = u(a)e_a$이므로 $e_0e_0^*e_0 = e_0$, $e_1e_1^*e_0 = 0$이고 $e_0$과 $e_1$을 바꾸어도 그렇다. D 의 (2)의 (i)에 의해 두 식이 나온다. 유일성은 (판정)이다. $C(U) = C(U')$이면 모든 $v$에서 $e_1 \otimes (Uv - U'v) = 0$이고, D 의 (1)의 (iii)에 의해 $Uv = U'v$이다.

**(2)** (i) (1)에 의해 $C(U)C(U')$은 $e_0 \otimes v$를 그대로 두고 $e_1 \otimes v$를 $e_1 \otimes UU'v$로 보내므로 (1)의 유일성에 의해 $C(UU')$이다. $C(\mathsf{I}) = \mathsf{I}$도 같다. 두 벡터가 정하는 작용소와 직교사영의 (1)에 의해 $e_ae_a^*$는 자기수반이므로 D 의 (2)의 (iv)와 [[complex-adjoint-map|복소 내적공간 사이의 수반사상]]의 (3)에 의해 $C(U)^* = e_0e_0^* \otimes \mathsf{I} + e_1e_1^* \otimes U^* = C(U^*)$이다. 여기서 $U^*$는 레지스터와 상태공간의 (3)의 (ii)에 의해 유니터리 사상이다. 따라서 $C(U)^*C(U) = C(U^*U) = C(\mathsf{I}) = \mathsf{I}$이고, 유니터리 사상의 (5)에 의해 $C(U)$는 유니터리 사상이다.

(ii) 왼쪽은 $e_0 \otimes v$를 $e_0 \otimes WW^*v = e_0 \otimes v$로, $e_1 \otimes v$를 $e_1 \otimes WUW^*v$로 보낸다.

(iii) 두 작용소는 $e_0 \otimes v$를 그대로 두고 $e_1 \otimes v$를 $\exp(i\alpha)(e_1 \otimes v)$로 보낸다. 둘째 식은 $\exp(i\alpha)U = (\exp(i\alpha)\mathsf{I})U$와 (i)에서 나온다.

(iv) $J_t$가 단사이고 값이 $1$ 이상이므로 $J_t^+$는 $\{1, \dots, k_t + 1\}$에서 $\{1, \dots, n + 1\}$로의 단사이다. $X = \operatorname{Seq}(X_1, \dots, X_n)$으로 둔다. 먼저 $J = J_t$, $G = G_t$일 때 $C(G)_{J^+} = C(G_J)$임을 보인다. $\mathbb{Z}_2 \times X$의 기저의 원소를 $(a, x)$로 쓰자. $(a, x) \circ J^+ = (a, x \circ J)$이고, $(a', x')$과 $(a, x)$가 $J^+$ 밖에서 같은 것은 $x'$과 $x$가 $J$ 밖에서 같다는 것이다. 그러므로 두 작용소의 $\bigl((a', x'), (a, x)\bigr)$ 성분은 모두 다음과 같다. $a' \ne a$이거나 $x'$과 $x$가 $J$ 밖에서 같지 않으면 $0$이다. $a' = a = 0$이고 $J$ 밖에서 같으면 $\mathsf{I}(x' \circ J, x \circ J)$이고, 이것은 $\mathsf{I}(x', x)$와 같다. $a' = a = 1$이고 $J$ 밖에서 같으면 $G(x' \circ J, x \circ J) = G_J(x', x)$이다. 따라서 두 작용소는 같다. 이제 (i)을 되풀이하면
$$
\begin{aligned}
&C(G_g)_{J_g^+} \cdots C(G_1)_{J_1^+} \\
&\quad = C\bigl((G_g)_{J_g} \cdots (G_1)_{J_1}\bigr) = C(V_c)
\end{aligned}
$$
이다. $g = 0$이면 양쪽이 $\mathsf{I}$이다. 되풀이는 $g$에 대한 [[mathematical-induction|수학적 귀납법]]이다.

**(3)** (i) 벨 기저의 (1)의 (ii)의 식이 $C(\mathsf{X})$의 정의이다.

(ii) $\mathsf{Z} = \mathsf{P}(\pi)$이므로($\exp(i\pi) = -1$) $\mathsf{P}(\alpha)$에 대하여 보인다. (1)에 의해 $C(\mathsf{P}(\alpha))$는 $a = b = 1$이면 $e_{(a, b)}$에 $\exp(i\alpha)$를 곱하고 아니면 그대로 둔다. Q 의 (1)의 (i)에 의해 $C(\mathsf{P}(\alpha))_{(2, 1)}$은 $e_{(a, b)}$에 "$b = a = 1$이면 $\exp(i\alpha)$, 아니면 $1$"을 곱한다. 둘은 같다.

(iii) $\mathsf{H}^* = \mathsf{H}$, $\mathsf{H}^2 = \mathsf{I}$, $\mathsf{H}\mathsf{Z}\mathsf{H} = \mathsf{X}$이므로 첫째 식은 (2)의 (ii)와 (i)이다. 이 식을 자리 $(2, 1)$에 놓으면 Q 의 (1)의 (ii), (2)의 (i), (3)과 위의 (ii)에 의해
$$
\begin{aligned}
\mathsf{CNOT}_{(2, 1)} &= (\mathsf{H} \otimes \mathsf{I})\,C(\mathsf{Z})\,(\mathsf{H} \otimes \mathsf{I})
\end{aligned}
$$
이다. 첫째 식에서 $C(\mathsf{Z}) = (\mathsf{I} \otimes \mathsf{H})\mathsf{CNOT}(\mathsf{I} \otimes \mathsf{H})$이므로 이것을 넣고 D 의 (2)의 (iii)을 쓰면 둘째 식이 나온다.

(iv) $e_{(a, b)}$는 오른쪽의 세 작용소에 의해 차례로 $e_{(a, a + b)}$, $e_{(a + a + b, a + b)} = e_{(b, a + b)}$, $e_{(b, b + a + b)} = e_{(b, a)}$로 옮겨 간다. $\mathbb{Z}_2$에서 $a + a = b + b = 0$이기 때문이다. 이것은 $U_\sigma e_{(a, b)}$이다.

**(4)** $u = u(0)e_0 + u(1)e_1$이므로 (1)에 의해 $C(U)(u \otimes v) = u(0)\, e_0 \otimes v + u(1)\exp(i\alpha)\, e_1 \otimes v = \mathsf{P}(\alpha)u \otimes v$이다.

**(5)** 오른쪽을 $R$이라 하자. (3)의 (i)과 (1)에 의해 $\mathsf{CNOT}$은 $e_0 \otimes v$를 그대로 두고 $e_1 \otimes v$를 $e_1 \otimes \mathsf{X}v$로 보낸다. 따라서
$$
\begin{aligned}
R(e_0 \otimes v) &= e_0 \otimes A_1A_2A_3v, \\
R(e_1 \otimes v) &= \exp(i\alpha)\,e_1 \\
&\qquad \otimes A_1\mathsf{X}A_2\mathsf{X}A_3v
\end{aligned}
$$
이다. 한 큐비트 유니터리의 분해의 (6)에 의해 앞의 것은 $e_0 \otimes v$이고 뒤의 것은 $e_1 \otimes Uv$이므로 (1)의 유일성에 의해 $R = C(U)$이다. Q 의 (2)와 D 의 (2)의 (iii)에 의해 $\mathsf{P}(\alpha) \otimes A_1 = \mathsf{P}(\alpha)_{(1)}(A_1)_{(2)}$이므로 $R$은 다음 회로가 정하는 작용소이다.
$$
\begin{aligned}
\bigl(&(A_3, (2)),\ (\mathsf{CNOT}, (1, 2)), \\
&(A_2, (2)),\ (\mathsf{CNOT}, (1, 2)), \\
&(A_1, (2)),\ (\mathsf{P}(\alpha), (1))\bigr)
\end{aligned}
$$
$\det U = 1$이면 $\alpha = 0$으로 잡을 수 있고(한 큐비트 유니터리의 분해의 (4)), $\mathsf{P}(0) = \mathsf{I}$이므로 마지막 게이트를 뺀다.
:::

## 예시와 반례

:::example[제어된 회전 작용소]
$U = R_z(t)$이면 $\alpha = \gamma = \delta = 0$, $\beta = t$로 둘 수 있습니다. 그러면 $A_1 = R_z(t)$, $A_2 = A_3 = R_z(-t/2)$입니다. 이 경우에는 더 짧은 회로도 있습니다. $\mathsf{X}R_z(-t/2)\mathsf{X} = R_z(t/2)$이므로
$$
\begin{aligned}
C(R_z(t)) &= \mathsf{CNOT}\,(\mathsf{I} \otimes R_z(-t/2)) \\
&\qquad \mathsf{CNOT}\,(\mathsf{I} \otimes R_z(t/2))
\end{aligned}
$$
입니다. 제어 큐비트가 $e_0$이면 두 회전이 지워지고, $e_1$이면 더해집니다.
:::

:::example[표적이 큐비트가 아닌 경우]
$Y = \{0, 1, 2\}$이고 전단사 $\theta : Y \to Y$가 $0$을 $1$로, $1$을 $2$로, $2$를 $0$으로 보낸다고 합시다. $C(U_\theta)$는 $e_{(0, y)}$를 그대로 두고 $e_{(1, y)}$를 $e_{(1, \theta(y))}$로 보냅니다. $v = \tfrac{1}{\sqrt{3}}(e_0 + e_1 + e_2)$이면 $U_\theta v = v$이므로 (4)에서 $\alpha = 0$이고, 모든 $u$에서 $C(U_\theta)(u \otimes v) = u \otimes v$입니다.
:::

:::counterexample[제어 큐비트가 바뀌는 경우]
$w = \tfrac{1}{\sqrt{2}}(e_0 - e_1)$이면 $\mathsf{X}w = -w = \exp(i\pi)w$이므로 (4)에 의해 $\mathsf{CNOT}(u \otimes w) = \mathsf{Z}u \otimes w$입니다. $u = \tfrac{1}{\sqrt{2}}(e_0 + e_1)$이면 제어 큐비트가 $\mathsf{Z}u = \tfrac{1}{\sqrt{2}}(e_0 - e_1)$로 바뀌고 표적은 그대로입니다. "제어 큐비트는 바뀌지 않는다"는 말은 기준 기저의 벡터에서만 맞습니다.
:::

:::counterexample[−1 을 버리면 달라지는 제어 게이트]
$-\mathsf{I}$와 $\mathsf{I}$는 한 큐비트의 상태벡터를 전역 위상만 다르게 보냅니다. 그러나 $C(-\mathsf{I}) = \mathsf{Z} \otimes \mathsf{I}$이고 $C(\mathsf{I}) = \mathsf{I}$입니다. 첫째 큐비트가 $\tfrac{1}{\sqrt{2}}(e_0 + e_1)$일 때 두 결과는 서로 직교합니다.
:::

## 확인 질문

:::check[$C(\mathsf{S})$를 두 번 쓰면 무엇이 될까요?]
(2)의 (i)에 의해 $C(\mathsf{S})C(\mathsf{S}) = C(\mathsf{S}^2) = C(\mathsf{Z})$입니다.
:::

:::check[$\mathsf{CNOT}\,(\mathsf{X} \otimes \mathsf{I})\,\mathsf{CNOT}$은 무엇일까요?]
$\mathsf{X} \otimes \mathsf{X}$입니다. $e_{(a, b)}$는 차례로 $e_{(a, a + b)}$, $e_{(a + 1, a + b)}$, $e_{(a + 1, a + 1 + a + b)} = e_{(a + 1, b + 1)}$로 옮겨 갑니다. 제어 큐비트를 뒤집는 것이 $\mathsf{CNOT}$을 지나면서 두 큐비트를 모두 뒤집는 것이 되었습니다.
:::
