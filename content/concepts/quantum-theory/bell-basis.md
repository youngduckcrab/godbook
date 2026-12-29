---
title: 벨 상태벡터
title_en: Bell State Vectors
aliases: [Bell states, Bell basis, 벨 기저, 벨 상태, EPR pair, EPR 쌍, CNOT, controlled-NOT, 제어된 NOT, 𝖢𝖭𝖮𝖳]
kind: proposition
field: quantum-theory
msc: ["81P40", "81P68"]
level: undergrad
summary: "두 큐비트의 네 벨 상태벡터를 한 큐비트에 파울리 작용소를 써서 정의하고, 이들이 얽힌 상태벡터로 된 정규직교 기저임을 증명한다. 𝖢𝖭𝖮𝖳 을 정의해 기준 기저를 이 기저로 옮기고, 벨 기저로 재는 것을 𝖢𝖭𝖮𝖳 과 아다마르 작용소를 쓴 뒤의 기준 측정으로 바꾼다."
requires: [quantum-register, rank-one-operators, quantum-state-vector, projective-measurement, pauli-and-hadamard-operators, joint-register, vector-operator-correspondence, schmidt-decomposition, entangled-state-vector, integers-modulo-n, unitary-map]
proof: full
sources:
  - ref: watrous-quantum-information
    loc: "Lesson 2, Bell states, p.47; Unitary operations, pp.60–61; Lesson 3, 3.1 Circuits, pp.67–70; Orthogonal and orthonormal sets, p.77; Lesson 12, Superdense coding, p.358"
    checked: original
    note: "출처 p.47 은 네 벡터를 기준 기저의 두 항씩으로 적는다. 이 항목은 파울리 작용소로 네 벡터를 정하고 (2)에서 그런 꼴을 얻는다. 출처의 ϕ⁺, ϕ⁻, ψ⁺ 는 차례로 β₀₀, β₀₁, β₁₀ 과 같고, 출처의 ψ⁻ 는 적힌 대로 견주면 −β₁₁ 이다. p.47 은 |00⟩ 을 두 벨 상태의 일차결합으로 적는다. 반례 '얽힌 상태벡터의 일차결합이 곱 상태벡터일 수 있음'의 식이다. p.60 은 CNOT 이 유니터리 연산의 텐서곱으로 쓰이지 않는다고, p.61 은 CNOT 이 (1)의 (ii)의 꼴이라고 적는다. p.77 은 벨 기저를 정규직교 기저의 예로 든다. (3)과 이어진다. pp.67–70 은 아다마르 작용소와 CNOT 으로 된 회로가 기준 기저를 벨 상태로 옮기는 것을 계산하고, 하나에서 부호가 붙는 것을 적는다. (5)에서 a = b = 1 일 때의 부호이다. 출처는 큐비트의 순서를 오른쪽부터 세어 제어하는 큐비트가 오른쪽에 있고, 이 항목은 왼쪽에 둔다. p.358 은 네 벨 상태의 한쪽 축소 상태가 모두 같다고 적는다. 첫째 확인 질문과 이어진다."
  - ref: de-wolf-quantum-computing
    loc: "1.3절 Qubits and quantum memory, p.8; 1.4절 Elementary gates, pp.9–10; 1장 연습문제 14, 15, p.12; 17장 연습문제 1, 3, p.151"
    checked: original
    note: "p.8 의 EPR 쌍이 (a, b) = (0, 0)일 때의 벡터이고, pp.9–10 에 CNOT 의 정의와 행렬이 있다. p.12 의 연습문제는 한쪽에 쓴 파울리 작용소로 얻는 네 벡터가 정규직교임과, CNOT 과 아다마르 작용소를 쓴 뒤의 측정을 묻는다. 이 항목의 (3), (5), (6)에 해당한다. p.151 의 연습문제는 작용소를 다른 쪽의 전치로 옮기는 식과 켤레를 함께 쓴 유니터리 작용소가 이 벡터를 그대로 둔다는 것을 묻는다. (4)의 (i)에 해당한다."
  - ref: lomonaco-rosetta-stone
    loc: "10.5절, p.53; 12절 Quantum teleportation, p.58"
    checked: original
    note: "p.53 은 (|0⟩ − |1⟩)/√2 와 |0⟩ 의 텐서곱에 CNOT 을 써서 (|00⟩ − |11⟩)/√2 를 얻는다. (5)의 첫 식에서 a = 0, b = 1 인 경우이다. p.58 은 벨 기저의 네 벡터를 적는다. 넷은 차례로 β₁₁, β₁₀, β₀₁, β₀₀ 이다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
큐비트 $\mathbb{Z}_2 = \{0, 1\}$, 작용소와 줄임 $ST$, $\mathsf{I}$, 전단사 $\theta$가 주는 $U_\theta$, 정규직교 기저 족은 [[quantum-register|레지스터와 상태공간]]의 것이고, $uv^*$는 [[rank-one-operators|두 벡터가 정하는 작용소와 직교사영]], 상태벡터, 전역 위상, 기준 측정의 확률 $m_\psi$는 [[quantum-state-vector|상태벡터와 전역 위상]], 정규직교 기저 족으로 재는 것은 [[projective-measurement|사영 측정]], $\mathsf{X}$, $\mathsf{Z}$, $\mathsf{H}$는 [[pauli-and-hadamard-operators|파울리 작용소와 아다마르 작용소]]의 것이다. $\otimes$는 [[joint-register|합친 레지스터와 텐서곱]], 전치 $A^T$, 켤레 $\overline{U}$, $\operatorname{Op}$, $\omega_{\mathbb{Z}_2}$는 [[vector-operator-correspondence|벡터와 작용소의 대응]], 슈미트 계수는 [[schmidt-decomposition|슈미트 분해]], 얽힌 상태벡터는 [[entangled-state-vector|곱 상태벡터와 얽힌 상태벡터]]의 것이다. 유니터리 사상은 [[unitary-map|유니터리 사상]]의 것이다.

$\mathbb{Z}_2$의 원소의 합은 [[integers-modulo-n|법 2의 정수]]의 덧셈이다. $a, b \in \mathbb{Z}_2$의 곱 $ab$도 그 항목의 것이다. $c \in \mathbb{Z}_2$일 때 $(-1)^c$는 $c = 0$이면 $1$, $c = 1$이면 $-1$이다. 큐비트의 작용소 $T$에 대하여 $T^c$는 $c = 0$이면 $\mathsf{I}$, $c = 1$이면 $T$이다.

**$\mathsf{CNOT}$.** 함수 $\theta : \mathbb{Z}_2 \times \mathbb{Z}_2 \to \mathbb{Z}_2 \times \mathbb{Z}_2$, $\theta(a, b) = (a, a + b)$는 $\theta \circ \theta$가 항등함수이므로 전단사이다. $U_\theta$를 $\mathsf{CNOT}$(controlled-NOT)으로 쓴다. 곧 모든 $a, b \in \mathbb{Z}_2$에서
$$
\mathsf{CNOT}\,e_{(a, b)} = e_{(a, a + b)}
$$
이다. 첫째 큐비트를 **제어 큐비트**(control qubit), 둘째 큐비트를 **표적 큐비트**(target qubit)라 한다.

**벨 상태벡터.** $\beta_{00} = \omega_{\mathbb{Z}_2} = \tfrac{1}{\sqrt{2}}(e_{(0,0)} + e_{(1,1)})$이라 하고, $a, b \in \mathbb{Z}_2$일 때
$$
\beta_{ab} = (\mathsf{X}^a\mathsf{Z}^b \otimes \mathsf{I})\,\beta_{00}
$$
으로 둔다. 네 벡터 $\beta_{00}$, $\beta_{01}$, $\beta_{10}$, $\beta_{11}$을 **벨 상태벡터**(Bell state vectors)라 한다.

다음이 성립한다. 아래에서 $a, b, c, d \in \mathbb{Z}_2$이다.

1. ($\mathsf{CNOT}$의 성질)
   - (i) $\mathsf{CNOT}$은 유니터리 사상이고 $\mathsf{CNOT}^* = \mathsf{CNOT}$, $\mathsf{CNOT}\,\mathsf{CNOT} = \mathsf{I}$이다. 모든 $\psi \in \mathbb{C}^{\mathbb{Z}_2 \times \mathbb{Z}_2}$에서 $(\mathsf{CNOT}\,\psi)(a, b) = \psi(a, a + b)$이다.
   - (ii) $\mathsf{CNOT} = e_0e_0^* \otimes \mathsf{I} + e_1e_1^* \otimes \mathsf{X}$이다.
   - (iii) $\mathsf{CNOT} = A \otimes B$인 큐비트의 작용소 $A$, $B$는 없다.
2. (성분) $\operatorname{Op}(\beta_{ab}) = \tfrac{1}{\sqrt{2}}\mathsf{X}^a\mathsf{Z}^b$이고
   $$
   \beta_{ab} = \tfrac{1}{\sqrt{2}}\bigl(e_{(a, 0)} + (-1)^b e_{(a + 1, 1)}\bigr)
   $$
   이다. 곧 다음과 같다.
   $$
   \begin{aligned}
   \beta_{00} &= \tfrac{1}{\sqrt{2}}(e_{(0,0)} + e_{(1,1)}), \\
   \beta_{01} &= \tfrac{1}{\sqrt{2}}(e_{(0,0)} - e_{(1,1)}), \\
   \beta_{10} &= \tfrac{1}{\sqrt{2}}(e_{(1,0)} + e_{(0,1)}), \\
   \beta_{11} &= \tfrac{1}{\sqrt{2}}(e_{(1,0)} - e_{(0,1)})
   \end{aligned}
   $$
3. (벨 기저) $(\beta_{ab})_{(a, b) \in \mathbb{Z}_2 \times \mathbb{Z}_2}$는 $\mathbb{C}^{\mathbb{Z}_2 \times \mathbb{Z}_2}$의 정규직교 기저 족이다. 이것을 **벨 기저**(Bell basis)라 한다. 네 벡터의 슈미트 계수는 모두 $\tfrac{1}{\sqrt{2}}, \tfrac{1}{\sqrt{2}}$이고, 네 벡터는 모두 얽힌 상태벡터이다.
4. (한 큐비트에 쓴 작용소)
   - (i) $A \in L(\mathbb{C}^{\mathbb{Z}_2}, \mathbb{C}^{\mathbb{Z}_2})$이면 $(A \otimes \mathsf{I})\beta_{00} = (\mathsf{I} \otimes A^T)\beta_{00}$이다. $U$가 큐비트의 유니터리 사상이면 $(U \otimes \overline{U})\beta_{00} = \beta_{00}$이다.
   - (ii) $\beta_{ab} = (-1)^{ab}(\mathsf{I} \otimes \mathsf{X}^a\mathsf{Z}^b)\beta_{00}$이다.
   - (iii) $(\mathsf{X}^c\mathsf{Z}^d \otimes \mathsf{I})\beta_{ab} = (-1)^{da}\beta_{a+c,\, b+d}$이다.
5. (기준 기저에서 벨 기저로)
   $$
   \begin{aligned}
   \mathsf{CNOT}(\mathsf{H} \otimes \mathsf{I})\,e_{(b, a)} &= (-1)^{ab}\beta_{ab}, \\
   (\mathsf{H} \otimes \mathsf{I})\,\mathsf{CNOT}\,\beta_{ab} &= (-1)^{ab}e_{(b, a)}
   \end{aligned}
   $$
   이다. 부호가 $-1$인 것은 정확히 $a = b = 1$일 때이다.
6. (벨 기저로 재기) $W = (\mathsf{H} \otimes \mathsf{I})\,\mathsf{CNOT}$이라 하면 $W$는 유니터리 사상이고 $\beta_{ab}\beta_{ab}^* = W^*e_{(b, a)}e_{(b, a)}^*W$이다. $\psi$가 두 큐비트의 상태벡터이면, $\psi$를 벨 기저로 잴 때 결과 $(a, b)$의 확률은
   $$
   |\langle \psi, \beta_{ab} \rangle|^2 = m_{W\psi}(b, a)
   $$
   이다.
:::

:::english
The qubit $\mathbb{Z}_2 = \{0, 1\}$, operators and the abbreviation $ST$, $\mathsf{I}$, the operator $U_\theta$ given by a bijection $\theta$, and orthonormal basis families are as in the item on registers and state spaces; $uv^*$ is the operator determined by two vectors; state vectors, global phase and the probabilities $m_\psi$ of the standard measurement are as in the item on state vectors; measuring in an orthonormal basis family is as in the item on projective measurements; $\mathsf{X}$, $\mathsf{Z}$, $\mathsf{H}$ are the Pauli and Hadamard operators. The product $\otimes$ is that of the item on joint registers; the transpose $A^T$, the conjugate $\overline{U}$, $\operatorname{Op}$ and $\omega_{\mathbb{Z}_2}$ are those of the correspondence between vectors and operators; Schmidt coefficients and entangled state vectors are as in the items of those names. Unitary maps have their usual meaning.

Sums and products $ab$ of elements of $\mathbb{Z}_2$ are taken in the integers modulo $2$. For $c \in \mathbb{Z}_2$, $(-1)^c$ is $1$ if $c = 0$ and $-1$ if $c = 1$. For an operator $T$ of a qubit, $T^c$ is $\mathsf{I}$ if $c = 0$ and $T$ if $c = 1$.

**$\mathsf{CNOT}$.** The function $\theta : \mathbb{Z}_2 \times \mathbb{Z}_2 \to \mathbb{Z}_2 \times \mathbb{Z}_2$, $\theta(a, b) = (a, a + b)$, is a bijection because $\theta \circ \theta$ is the identity. We write $\mathsf{CNOT}$ (controlled-NOT) for $U_\theta$. That is, for all $a, b \in \mathbb{Z}_2$,
$$
\mathsf{CNOT}\,e_{(a, b)} = e_{(a, a + b)} .
$$
The first qubit is called the **control qubit** and the second the **target qubit**.

**Bell state vectors.** Put $\beta_{00} = \omega_{\mathbb{Z}_2} = \tfrac{1}{\sqrt{2}}(e_{(0,0)} + e_{(1,1)})$ and, for $a, b \in \mathbb{Z}_2$,
$$
\beta_{ab} = (\mathsf{X}^a\mathsf{Z}^b \otimes \mathsf{I})\,\beta_{00} .
$$
The four vectors $\beta_{00}$, $\beta_{01}$, $\beta_{10}$, $\beta_{11}$ are called the **Bell state vectors**.

The following hold for $a, b, c, d \in \mathbb{Z}_2$.

1. (Properties of $\mathsf{CNOT}$)
   - (i) $\mathsf{CNOT}$ is unitary, $\mathsf{CNOT}^* = \mathsf{CNOT}$ and $\mathsf{CNOT}\,\mathsf{CNOT} = \mathsf{I}$. For all $\psi \in \mathbb{C}^{\mathbb{Z}_2 \times \mathbb{Z}_2}$ we have $(\mathsf{CNOT}\,\psi)(a, b) = \psi(a, a + b)$.
   - (ii) $\mathsf{CNOT} = e_0e_0^* \otimes \mathsf{I} + e_1e_1^* \otimes \mathsf{X}$.
   - (iii) There are no operators $A$, $B$ of a qubit with $\mathsf{CNOT} = A \otimes B$.
2. (Entries) $\operatorname{Op}(\beta_{ab}) = \tfrac{1}{\sqrt{2}}\mathsf{X}^a\mathsf{Z}^b$ and
   $$
   \beta_{ab} = \tfrac{1}{\sqrt{2}}\bigl(e_{(a, 0)} + (-1)^b e_{(a + 1, 1)}\bigr) .
   $$
   That is,
   $$
   \begin{aligned}
   \beta_{00} &= \tfrac{1}{\sqrt{2}}(e_{(0,0)} + e_{(1,1)}), \\
   \beta_{01} &= \tfrac{1}{\sqrt{2}}(e_{(0,0)} - e_{(1,1)}), \\
   \beta_{10} &= \tfrac{1}{\sqrt{2}}(e_{(1,0)} + e_{(0,1)}), \\
   \beta_{11} &= \tfrac{1}{\sqrt{2}}(e_{(1,0)} - e_{(0,1)}) .
   \end{aligned}
   $$
3. (Bell basis) $(\beta_{ab})_{(a, b) \in \mathbb{Z}_2 \times \mathbb{Z}_2}$ is an orthonormal basis family of $\mathbb{C}^{\mathbb{Z}_2 \times \mathbb{Z}_2}$, called the **Bell basis**. The Schmidt coefficients of each of the four vectors are $\tfrac{1}{\sqrt{2}}, \tfrac{1}{\sqrt{2}}$, and all four are entangled state vectors.
4. (Operators applied to one qubit)
   - (i) If $A \in L(\mathbb{C}^{\mathbb{Z}_2}, \mathbb{C}^{\mathbb{Z}_2})$, then $(A \otimes \mathsf{I})\beta_{00} = (\mathsf{I} \otimes A^T)\beta_{00}$. If $U$ is a unitary map of a qubit, then $(U \otimes \overline{U})\beta_{00} = \beta_{00}$.
   - (ii) $\beta_{ab} = (-1)^{ab}(\mathsf{I} \otimes \mathsf{X}^a\mathsf{Z}^b)\beta_{00}$.
   - (iii) $(\mathsf{X}^c\mathsf{Z}^d \otimes \mathsf{I})\beta_{ab} = (-1)^{da}\beta_{a+c,\, b+d}$.
5. (From the standard basis to the Bell basis)
   $$
   \begin{aligned}
   \mathsf{CNOT}(\mathsf{H} \otimes \mathsf{I})\,e_{(b, a)} &= (-1)^{ab}\beta_{ab}, \\
   (\mathsf{H} \otimes \mathsf{I})\,\mathsf{CNOT}\,\beta_{ab} &= (-1)^{ab}e_{(b, a)} .
   \end{aligned}
   $$
   The sign is $-1$ exactly when $a = b = 1$.
6. (Measuring in the Bell basis) Put $W = (\mathsf{H} \otimes \mathsf{I})\,\mathsf{CNOT}$. Then $W$ is unitary and $\beta_{ab}\beta_{ab}^* = W^*e_{(b, a)}e_{(b, a)}^*W$. If $\psi$ is a state vector of two qubits, then the probability of the outcome $(a, b)$ when $\psi$ is measured in the Bell basis is
   $$
   |\langle \psi, \beta_{ab} \rangle|^2 = m_{W\psi}(b, a) .
   $$
:::

## 직관

$\beta_{ab}$의 두 첨자는 두 가지 물음의 답입니다. $a$는 기준 기저에서 두 큐비트의 값이 같은지($a = 0$) 다른지($a = 1$)를, $b$는 두 항이 더해졌는지 빠졌는지를 말합니다. 네 벡터는 $\beta_{00}$의 첫째 큐비트에만 작용소를 써서 모두 얻어집니다. 한쪽 큐비트만 만져서 서로 직교하는 네 상태벡터를 만들 수 있다는 점이 곱 상태벡터와 다릅니다. $u \otimes v$에서 첫째 큐비트에 유니터리 사상을 쓰면 $u' \otimes v$ 꼴이 되고, 이런 꼴로 서로 직교하는 것은 두 개까지입니다.

$\mathsf{CNOT}$은 기준 기저에서 첫째 큐비트가 $1$일 때만 둘째 큐비트를 뒤집습니다. $\beta_{ab}$에 $\mathsf{CNOT}$을 쓰면 둘째 큐비트에 두 값의 합 $a$가 적히고, 첫째 큐비트에는 부호 $b$의 정보만 남습니다. $\mathsf{H}$가 그 부호를 기준 기저의 값으로 바꿉니다. 그래서 얽힌 상태벡터로 된 기저로 재는 일을 큐비트마다의 기준 측정으로 할 수 있습니다.

## 증명

:::idea
$\operatorname{Op}(\beta_{ab})$가 $\mathsf{X}^a\mathsf{Z}^b$의 상수배이므로 벡터에 관한 말을 파울리 작용소의 계산으로 바꾼다. (5)는 기준 기저의 벡터에서 직접 계산하고, (6)은 유니터리 사상이 내적을 보존한다는 것에서 얻는다.
:::

:::hint
$\mathsf{X}^a\mathsf{Z}^b$로 $e_0$과 $e_1$을 옮기면 어디로 가는가?
:::

:::hint
$a \ne a'$이면 $\beta_{ab}$와 $\beta_{a'b'}$은 $0$이 아닌 자리가 겹치지 않는다. $a = a'$일 때만 부호를 따지면 된다.
:::

:::hint
$\mathsf{CNOT}$이 $A \otimes B$ 꼴이면 곱 상태벡터를 어떤 벡터로 보내야 하는가?
:::

:::proof
이 증명에서 레지스터와 상태공간을 **R**, 합친 레지스터와 텐서곱을 **J**, 벡터와 작용소의 대응을 **C**, 곱 상태벡터와 얽힌 상태벡터를 **E** 로 줄여 쓴다. $\mathbb{Z}_2$에서 $c + c = 0$이고, $c, d \in \mathbb{Z}_2$의 네 경우를 보면 $(-1)^{c + d} = (-1)^c(-1)^d$이다. 파울리 작용소와 아다마르 작용소의 (1)의 $\mathsf{X}^2 = \mathsf{Z}^2 = \mathsf{I}$에 의해 $\mathsf{X}^c\mathsf{X}^d = \mathsf{X}^{c+d}$이고 $\mathsf{Z}^c\mathsf{Z}^d = \mathsf{Z}^{c+d}$이다. 정의에 의해 $\mathsf{X}^ae_c = e_{a + c}$이고 $\mathsf{Z}^be_c = (-1)^{bc}e_c$이다.

**(2)** C 의 (4)의 (ii)에 의해 $\operatorname{Op}(\beta_{ab}) = \tfrac{1}{\sqrt{2}}\mathsf{X}^a\mathsf{Z}^b$이다. $\mathsf{X}^a\mathsf{Z}^be_0 = e_a$이고 $\mathsf{X}^a\mathsf{Z}^be_1 = (-1)^be_{a+1}$이므로 J 의 (2)의 (i)과 (1)의 (ii)에 의해
$$
\begin{aligned}
\beta_{ab} &= \tfrac{1}{\sqrt{2}}\bigl(\mathsf{X}^a\mathsf{Z}^be_0 \otimes e_0 \\
&\qquad + \mathsf{X}^a\mathsf{Z}^be_1 \otimes e_1\bigr) \\
&= \tfrac{1}{\sqrt{2}}\bigl(e_{(a, 0)} + (-1)^be_{(a+1, 1)}\bigr)
\end{aligned}
$$
이다.

**(3)** (2)에 의해 $\beta_{ab}$의 $(x, y)$에서의 값은 $x + y \ne a$이면 $0$이다. 따라서 $a \ne a'$이면 $\langle \beta_{ab}, \beta_{a'b'} \rangle = 0$이다. $a = a'$이면
$$
\langle \beta_{ab}, \beta_{ab'} \rangle = \tfrac{1}{2}\bigl(1 + (-1)^{b + b'}\bigr)
$$
이고, 이것은 $b = b'$이면 $1$, $b \ne b'$이면 $0$이다. 네 벡터의 족이 정규직교 족이고 $|\mathbb{Z}_2 \times \mathbb{Z}_2| = 4$이므로 R 의 (1)의 (iii)에 의해 정규직교 기저 족이다. $\beta_{ab} = \tfrac{1}{\sqrt{2}}\,e_a \otimes e_0 + \tfrac{1}{\sqrt{2}}\,\bigl((-1)^be_{a+1}\bigr) \otimes e_1$이고 $e_a, (-1)^be_{a+1}$과 $e_0, e_1$은 정규직교 열이므로 이것은 슈미트 분해이다. 계수가 두 개이므로 E 의 (1)에 의해 얽힌 상태벡터이다.

**(1)** (i) $\theta^{-1} = \theta$이므로 R 의 (4)에 의해 $U_\theta$는 유니터리 사상이고 $(U_\theta)^* = U_{\theta^{-1}} = U_\theta$이며 $U_\theta U_\theta = U_{\theta \circ \theta} = \mathsf{I}$이다. 또 $(U_\theta\psi)(a, b) = \psi(\theta^{-1}(a, b)) = \psi(a, a + b)$이다.

(ii) 오른쪽을 $e_{(a, b)} = e_a \otimes e_b$에 쓰면 J 의 (2)의 (i)에 의해 $a = 0$일 때 $e_0 \otimes e_b$, $a = 1$일 때 $e_1 \otimes \mathsf{X}e_b = e_1 \otimes e_{1 + b}$이다. 두 경우 모두 $e_{(a, a+b)}$이므로 R 의 (2)의 (ii)에 의해 두 작용소는 같다.

(iii) $\mathsf{CNOT}\bigl(\tfrac{1}{\sqrt{2}}(e_0 + e_1) \otimes e_0\bigr) = \tfrac{1}{\sqrt{2}}(e_{(0,0)} + e_{(1,1)}) = \beta_{00}$이다. $\mathsf{CNOT} = A \otimes B$이면 왼쪽은 J 의 (2)의 (i)에 의해 $\tfrac{1}{\sqrt{2}}A(e_0 + e_1) \otimes Be_0$이므로, E 의 (1)의 (나)에 의해 $\beta_{00}$은 곱 상태벡터이다. 이것은 (3)에 모순이다.

**(4)** (i) $\beta_{00} = \omega_{\mathbb{Z}_2}$이므로 C 의 (4)의 (ii), (iii)을 $X = \mathbb{Z}_2$에 쓴 것이다.

(ii) $\mathsf{X}$와 $\mathsf{Z}$의 행렬에서 $\mathsf{X}^T = \mathsf{X}$, $\mathsf{Z}^T = \mathsf{Z}$이므로 C 의 (1)의 (iii)에 의해 $(\mathsf{X}^a\mathsf{Z}^b)^T = \mathsf{Z}^b\mathsf{X}^a$이다. $\mathsf{Z}\mathsf{X} = -\mathsf{X}\mathsf{Z}$이므로 $\mathsf{Z}^b\mathsf{X}^a = (-1)^{ab}\mathsf{X}^a\mathsf{Z}^b$이다. (i)에 $A = \mathsf{X}^a\mathsf{Z}^b$를 넣는다.

(iii) 앞의 식에 의해 $\mathsf{X}^c\mathsf{Z}^d\mathsf{X}^a\mathsf{Z}^b = (-1)^{da}\mathsf{X}^{c}\mathsf{X}^{a}\mathsf{Z}^{d}\mathsf{Z}^{b} = (-1)^{da}\mathsf{X}^{a+c}\mathsf{Z}^{b+d}$이다. J 의 (2)의 (ii), (iii)을 쓴다.

**(5)** $\mathsf{H}e_b = \tfrac{1}{\sqrt{2}}(e_0 + (-1)^be_1)$이므로
$$
\begin{aligned}
&\mathsf{CNOT}(\mathsf{H} \otimes \mathsf{I})\,e_{(b, a)} \\
&\quad = \tfrac{1}{\sqrt{2}}\bigl(e_{(0, a)} + (-1)^be_{(1, a+1)}\bigr)
\end{aligned}
$$
이다. $a = 0$이면 (2)에 의해 이것은 $\beta_{0b}$이다. $a = 1$이면 $\tfrac{1}{\sqrt{2}}(e_{(0,1)} + (-1)^be_{(1,0)}) = (-1)^b\,\tfrac{1}{\sqrt{2}}(e_{(1,0)} + (-1)^be_{(0,1)}) = (-1)^b\beta_{1b}$이다. 두 경우를 묶으면 첫 식이다. $\mathsf{H}\mathsf{H} = \mathsf{I}$와 (1)의 (i)에 의해 $(\mathsf{H} \otimes \mathsf{I})\,\mathsf{CNOT}\,\mathsf{CNOT}(\mathsf{H} \otimes \mathsf{I}) = \mathsf{I}$이므로, 첫 식의 양쪽에 $(\mathsf{H} \otimes \mathsf{I})\,\mathsf{CNOT}$을 쓰고 $(-1)^{ab}$를 곱하면 둘째 식이다.

**(6)** J 의 (2)의 (v)에 의해 $\mathsf{H} \otimes \mathsf{I}$는 유니터리 사상이고, 유니터리 사상의 합성은 내적을 보존하므로 $W$는 유니터리 사상이다. R 의 (3)의 (ii)에 의해 $W^* = W^{-1}$이므로 (5)에서 $W^*e_{(b,a)} = (-1)^{ab}\beta_{ab}$이다. 두 벡터가 정하는 작용소와 직교사영의 (2)에 의해
$$
\begin{aligned}
W^*e_{(b,a)}e_{(b,a)}^*W &= (W^*e_{(b,a)})(W^*e_{(b,a)})^* \\
&= \beta_{ab}\beta_{ab}^*
\end{aligned}
$$
이다. 부호는 두 번 곱해져 없어진다. 사영 측정의 (4)의 (i)에 의해 결과 $(a, b)$의 확률은 $|\langle \psi, \beta_{ab} \rangle|^2$이고
$$
\begin{aligned}
|\langle \psi, \beta_{ab} \rangle| &= |\langle W\psi, W\beta_{ab} \rangle| \\
&= |\langle W\psi, e_{(b,a)} \rangle|
\end{aligned}
$$
이다. 이 값의 제곱은 $|(W\psi)(b, a)|^2 = m_{W\psi}(b, a)$이다.
:::

## 예시와 반례

:::example[벨 기저로 재기]
$\psi = \tfrac{1}{5}(3e_{00} + 4e_{11})$을 벨 기저로 잽시다. $\langle \psi, \beta_{00} \rangle = \tfrac{7}{5\sqrt{2}}$, $\langle \psi, \beta_{01} \rangle = -\tfrac{1}{5\sqrt{2}}$이고 나머지 두 내적은 $0$이므로, 결과 $(0, 0)$의 확률은 $\tfrac{49}{50}$, 결과 $(0, 1)$의 확률은 $\tfrac{1}{50}$입니다. (6)으로 계산하면 $\mathsf{CNOT}\,\psi = \tfrac{1}{5}(3e_0 + 4e_1) \otimes e_0$이고 $W\psi = \tfrac{1}{5\sqrt{2}}(7e_0 - e_1) \otimes e_0$입니다. 기준 측정에서 $(b, a) = (0, 0)$과 $(1, 0)$이 나올 확률이 차례로 $\tfrac{49}{50}$, $\tfrac{1}{50}$이어서 같은 답입니다. 첨자의 순서가 뒤바뀌는 데에 주의합니다.
:::

:::example[둘째 큐비트에만 작용소를 쓰기]
$\beta_{00}$의 둘째 큐비트에 $\mathsf{X}\mathsf{Z}$를 쓰면 $\mathsf{X}\mathsf{Z}e_0 = e_1$, $\mathsf{X}\mathsf{Z}e_1 = -e_0$이므로 $\tfrac{1}{\sqrt{2}}(e_{01} - e_{10}) = -\beta_{11}$입니다. (4)의 (ii)에서 $a = b = 1$인 경우입니다. 첫째 큐비트에 쓴 $\beta_{11}$과 전역 위상만 다르므로 어느 측정으로도 둘을 구별하지 못합니다.
:::

:::counterexample[얽힌 상태벡터의 일차결합이 곱 상태벡터일 수 있음]
$\tfrac{1}{\sqrt{2}}(\beta_{00} + \beta_{01}) = e_{00}$입니다. 벨 상태벡터는 모두 얽혀 있지만 이들의 일차결합인 $e_{00}$은 곱 상태벡터입니다. 벨 기저는 기저이므로 곱 상태벡터도 모두 벨 상태벡터의 일차결합입니다.
:::

## 확인 질문

:::check[$\beta_{ab}$의 첫째 큐비트만 기준 측정으로 재면 $a$와 $b$에 관해 무엇을 알 수 있을까요?]
아무것도 알 수 없습니다. (2)에 의해 $\beta_{ab}$에서 첫째 큐비트의 값이 $a$인 항과 $a + 1$인 항의 계수는 절댓값이 모두 $\tfrac{1}{\sqrt{2}}$입니다. 그래서 네 벡터 모두에서 $0$과 $1$이 확률 $\tfrac{1}{2}$씩으로 나옵니다.
:::

:::check[$U$가 큐비트의 유니터리 사상일 때 $(U \otimes U)\beta_{11}$은 어떤 벡터일까요?]
$\beta_{11}$과 전역 위상만 다릅니다. 벡터와 작용소의 대응의 (3)과 (2)에 의해 작용소로 읽으면 $\tfrac{1}{\sqrt{2}}U\mathsf{X}\mathsf{Z}U^T$입니다. $(\mathsf{X}\mathsf{Z})^T = \mathsf{Z}\mathsf{X} = -\mathsf{X}\mathsf{Z}$이므로 $N = U\mathsf{X}\mathsf{Z}U^T$도 $N^T = -N$을 만족합니다. 이런 큐비트의 작용소는 대각성분이 $0$이고 나머지 두 성분의 부호가 반대이므로 $c\,\mathsf{X}\mathsf{Z}$ 꼴입니다. 곧 $(U \otimes U)\beta_{11} = c\beta_{11}$이고, 노름을 견주면 $|c| = 1$입니다.
:::
