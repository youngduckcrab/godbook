---
title: 초고밀도 부호화
title_en: Superdense Coding
aliases: [superdense coding, dense coding, 초고밀도 코딩, 초밀집 부호화, 조밀 부호화]
kind: method
field: quantum-theory
msc: ["81P45", "81P68"]
level: undergrad
summary: "벨 상태벡터를 나누어 가진 두 사람 가운데 한 사람이 자기 큐비트에 파울리 작용소를 쓰고 그 큐비트 하나를 넘기면, 받은 사람이 두 비트를 확률 1로 읽어 내는 방법이다. 벨 기저로 재는 꼴과 기준 측정으로 재는 꼴을 모두 적고, 넘기는 큐비트만 재어서는 두 비트에 관해 아무것도 알 수 없음을 보인다."
requires: [quantum-register, rank-one-operators, quantum-state-vector, projective-measurement, pauli-and-hadamard-operators, joint-register, vector-operator-correspondence, partial-measurement-of-a-joint-register, bell-basis, integers-modulo-n, trace-of-linear-map-over-a-field, complex-adjoint-map]
sources:
  - ref: watrous-quantum-information
    loc: "Lesson 4, 4.2 Superdense coding, pp.104–107; Lesson 12, Superdense coding, p.358"
    checked: original
    note: "p.105 에 두 비트에 따라 Z 와 X 를 차례로 쓰고 큐비트를 보낸 뒤 CNOT, 아다마르 작용소, 기준 측정을 쓰는 방법이 있고, pp.106–107 이 네 벨 상태마다 결과를 확인한다. 비트가 둘 다 1 일 때 붙는 부호도 적혀 있다. 이 항목의 (1)과 (2)이다. 출처는 큐비트의 순서를 오른쪽부터 센다. p.105 는 얽힌 상태를 나눠 갖지 않으면 큐비트 하나로 한 비트보다 많이 보낼 수 없다는 홀레보의 정리를 증명 없이 말한다. 이 항목은 그 정리를 쓰지 않고, 반례 '얽혀 있지 않은 상태벡터로 시작하기'에서 네 경우를 확률 1 로 가려낼 수 없다는 것만 보인다. p.358 은 네 벨 상태의 한쪽 축소 상태가 같다는 것에서 한쪽의 유니터리 연산으로 서로 옮길 수 있음을 얻는다."
  - ref: de-wolf-quantum-computing
    loc: "1장 연습문제 14, 15, p.12"
    checked: original
    note: "연습문제 14 는 얽힘이 없으면 큐비트 하나로 많아야 한 비트를 알릴 수 있다고 적고, X 와 Z 를 쓰는 순서가 이 항목과 반대인 같은 방법을 단계로 나누어 묻는다. 연습문제 15 는 한쪽 큐비트에 파울리 작용소를 써서 얻는 네 벡터가 정규직교라는 것과 받는 쪽의 사영 측정을 묻는다. 15 의 (a)에 있는 대각합의 식은 이 항목의 (3)에 쓰는 식과 같은 종류이다."
  - ref: sqir-verified-quantum-algorithms
    loc: "examples/Superdense.v:24 (superdense_correct)"
    checked: original
    note: "출처의 회로는 벨 상태를 만들고, 한 큐비트에 X 와 Z 를 차례로 쓰고, CNOT 과 아다마르 작용소를 쓴다. 정리는 그 결과가 두 비트의 기준 벡터와 같다는 것이다. (2)에 해당하고, 쓰는 순서가 이 항목과 반대여서 부호가 붙지 않는다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
큐비트 $\mathbb{Z}_2$, $\mathsf{I}$, 작용소는 [[quantum-register|레지스터와 상태공간]]의 것이고, 직교사영은 [[rank-one-operators|두 벡터가 정하는 작용소와 직교사영]], 상태벡터와 기준 측정은 [[quantum-state-vector|상태벡터와 전역 위상]], 사영 측정은 [[projective-measurement|사영 측정]], $\mathsf{X}$, $\mathsf{Z}$, $\mathsf{H}$는 [[pauli-and-hadamard-operators|파울리 작용소와 아다마르 작용소]], $\otimes$는 [[joint-register|합친 레지스터와 텐서곱]], 한쪽 레지스터를 재는 것은 [[partial-measurement-of-a-joint-register|일부 레지스터의 측정]]의 것이다. $\beta_{ab}$, 벨 기저, $\mathsf{CNOT}$, $T^c$($c \in \mathbb{Z}_2$)는 [[bell-basis|벨 상태벡터]]의 것이고, $\operatorname{tr}$은 [[trace-of-linear-map-over-a-field|체 위의 선형사상의 대각합]]의 것이다.

**상황.** 큐비트 $A$, $B$가 있다. 곧 $A = B = \mathbb{Z}_2$이고, $A \times B$의 상태벡터는 $\beta_{00}$이다. 보내는 사람이 $A$를, 받는 사람이 $B$를 갖고 있다. 보내는 사람은 두 비트 $(a, b) \in \mathbb{Z}_2 \times \mathbb{Z}_2$를 알리려 한다.

**방법.** 다음 차례로 한다.

- (적기) 보내는 사람이 자기 큐비트 $A$에 $\mathsf{X}^a\mathsf{Z}^b$를 쓴다. 곧 $A \times B$에 $\mathsf{X}^a\mathsf{Z}^b \otimes \mathsf{I}$를 쓴다.
- (넘기기) 큐비트 $A$를 받는 사람에게 넘긴다. 이제 받는 사람이 $A \times B$를 모두 갖는다. 상태벡터는 바뀌지 않는다.
- (읽기) 받는 사람이 $A \times B$를 벨 기저 $(\beta_{cd})_{(c, d) \in \mathbb{Z}_2 \times \mathbb{Z}_2}$로 잰다.

다음이 성립한다.

1. (맞음) 적은 뒤의 상태벡터는 $\beta_{ab}$이다. 읽을 때 결과 $(a, b)$의 확률은 $1$이고, 측정 뒤 상태벡터는 $\beta_{ab}$이다.
2. (기준 측정으로 읽기) 읽는 단계를 다음과 같이 바꾸어도 된다. 받는 사람이 $A \times B$에 $W = (\mathsf{H} \otimes \mathsf{I})\,\mathsf{CNOT}$을 쓰고 두 큐비트를 기준 측정으로 잰다. $W$를 쓴 뒤의 상태벡터는 $(-1)^{ab}e_{(b, a)}$이고, 결과 $(b, a)$의 확률은 $1$이다. 곧 $A$의 값이 $b$이고 $B$의 값이 $a$이다.
3. (넘기는 큐비트만으로는 알 수 없음) $(P_k)_{k \in K}$가 큐비트 $A$의 사영 측정이라 하자. 적은 뒤에 $A$만 $(P_k)_{k \in K}$로 재면 결과 $k$의 확률은 $\tfrac{1}{2}\operatorname{tr} P_k$이다. 이 값은 $(a, b)$에 달려 있지 않다.
:::

:::english
The qubit $\mathbb{Z}_2$, $\mathsf{I}$ and operators are as in the item on registers and state spaces; orthogonal projections, state vectors, the standard basis measurement and projective measurements are as in the items of those names; $\mathsf{X}$, $\mathsf{Z}$, $\mathsf{H}$ are the Pauli and Hadamard operators; $\otimes$ is that of the item on joint registers, and measuring one of two registers is as in the item on measuring one part of a joint register. The vectors $\beta_{ab}$, the Bell basis, $\mathsf{CNOT}$ and $T^c$ ($c \in \mathbb{Z}_2$) are those of the item on Bell state vectors, and $\operatorname{tr}$ is the trace of a linear map.

**Situation.** There are qubits $A$, $B$; that is, $A = B = \mathbb{Z}_2$, and the state vector of $A \times B$ is $\beta_{00}$. The sender holds $A$ and the receiver holds $B$. The sender wants to communicate two bits $(a, b) \in \mathbb{Z}_2 \times \mathbb{Z}_2$.

**Method.** Proceed in the following order.

- (Writing) The sender applies $\mathsf{X}^a\mathsf{Z}^b$ to the qubit $A$; that is, $\mathsf{X}^a\mathsf{Z}^b \otimes \mathsf{I}$ is applied to $A \times B$.
- (Handing over) The qubit $A$ is handed to the receiver, who now holds all of $A \times B$. The state vector does not change.
- (Reading) The receiver measures $A \times B$ in the Bell basis $(\beta_{cd})_{(c, d) \in \mathbb{Z}_2 \times \mathbb{Z}_2}$.

The following hold.

1. (Correctness) The state vector after writing is $\beta_{ab}$. On reading, the outcome $(a, b)$ has probability $1$, and the post-measurement state vector is $\beta_{ab}$.
2. (Reading with the standard basis measurement) The reading step may be replaced by the following: the receiver applies $W = (\mathsf{H} \otimes \mathsf{I})\,\mathsf{CNOT}$ to $A \times B$ and measures both qubits with the standard basis measurement. The state vector after applying $W$ is $(-1)^{ab}e_{(b, a)}$, and the outcome $(b, a)$ has probability $1$. That is, the value of $A$ is $b$ and the value of $B$ is $a$.
3. (The qubit handed over reveals nothing alone) Let $(P_k)_{k \in K}$ be a projective measurement of the qubit $A$. If, after writing, only $A$ is measured with $(P_k)_{k \in K}$, then the probability of the outcome $k$ is $\tfrac{1}{2}\operatorname{tr} P_k$. This value does not depend on $(a, b)$.
:::

## 직관

받는 사람이 확률 $1$로 네 경우를 가리려면 네 경우의 상태벡터가 서로 직교하면 됩니다. 큐비트 하나의 상태공간은 차원이 $2$이므로 서로 직교하는 상태벡터가 두 개까지입니다. 두 큐비트의 상태공간은 차원이 $4$입니다. $\beta_{00}$에서 시작하면 한쪽 큐비트에만 손을 대고도 서로 직교하는 네 벡터 $\beta_{ab}$를 모두 만들 수 있습니다. 그래서 큐비트 하나를 넘기는 것으로 두 비트가 전해집니다.

두 비트가 넘긴 큐비트 안에 들어 있는 것은 아닙니다. (3)에 의해 그 큐비트만 보아서는 $(a, b)$에 관해 아무것도 알 수 없습니다. 두 비트는 두 큐비트가 함께 놓인 모양에 적혀 있어서, 미리 받아 둔 $B$가 있어야 읽힙니다. 미리 나누어 가진 $\beta_{00}$ 한 벌은 한 번 쓰면 없어지므로 다음 두 비트에는 새것이 필요합니다.

## 왜 올바른가

(1)에서 적은 뒤의 상태벡터는 $(\mathsf{X}^a\mathsf{Z}^b \otimes \mathsf{I})\beta_{00}$이고, 이것이 [[bell-basis|벨 상태벡터]]의 정의에 의해 $\beta_{ab}$입니다. 벨 상태벡터의 (3)에 의해 벨 기저는 정규직교 기저 족이므로, [[projective-measurement|사영 측정]]의 (4)의 (i)에 의해 결과 $(a, b)$의 확률은 $|\langle \beta_{ab}, \beta_{ab} \rangle|^2 = 1$입니다. 결과 $(a, b)$의 사영은 $\beta_{ab}\beta_{ab}^*$이고 이것은 $\beta_{ab}$를 그대로 두므로 측정 뒤 상태벡터도 $\beta_{ab}$입니다.

(2)에서 $W\beta_{ab} = (-1)^{ab}e_{(b, a)}$인 것은 벨 상태벡터의 (5)의 둘째 식입니다. 이 벡터의 $(b, a)$에서의 값은 절댓값이 $1$이므로 기준 측정의 확률은 $m_{W\beta_{ab}}(b, a) = 1$입니다. 부호 $(-1)^{ab}$는 전역 위상이어서 확률에 나타나지 않습니다.

(3)은 [[vector-operator-correspondence|벡터와 작용소의 대응]]의 (4)로 계산합니다. $T = \mathsf{X}^a\mathsf{Z}^b$로 두면 $T$는 유니터리 사상의 합성이므로 유니터리 사상입니다. $\beta_{00} = \omega_{\mathbb{Z}_2}$이고 $P_k$는 직교사영이므로 결과 $k$의 확률은
$$
\begin{aligned}
&\langle (P_k \otimes \mathsf{I})\beta_{ab}, \beta_{ab} \rangle \\
&\quad = \langle (T^*P_kT \otimes \mathsf{I})\beta_{00}, \beta_{00} \rangle \\
&\quad = \tfrac{1}{2}\operatorname{tr}(T^*P_kT)
\end{aligned}
$$
입니다. 첫 등호에서는 [[complex-adjoint-map|수반사상]]의 정의와 [[joint-register|합친 레지스터와 텐서곱]]의 (2)의 (iii), (iv)를, 둘째 등호에서는 대응의 (4)의 (iv)를 $\mathsf{I}^T = \mathsf{I}$와 함께 썼습니다. [[trace-of-linear-map-over-a-field|체 위의 선형사상의 대각합]]의 (3)의 (ii)와 $TT^* = \mathsf{I}$에 의해 $\operatorname{tr}(T^*P_kT) = \operatorname{tr}(P_kTT^*) = \operatorname{tr} P_k$입니다.

## 예시와 반례

:::example[두 비트 $(1, 1)$을 보내기]
보내는 사람이 $A$에 $\mathsf{X}\mathsf{Z}$를 씁니다. $\mathsf{Z}$를 먼저, $\mathsf{X}$를 나중에 쓰는 것입니다. $\mathsf{X}\mathsf{Z}e_0 = e_1$이고 $\mathsf{X}\mathsf{Z}e_1 = -e_0$이므로 $\beta_{00}$은
$$
\beta_{11} = \tfrac{1}{\sqrt{2}}(e_{(1,0)} - e_{(0,1)})
$$
로 바뀝니다. 받는 사람이 $\mathsf{CNOT}$을 쓰면 $\tfrac{1}{\sqrt{2}}(e_{(1,1)} - e_{(0,1)}) = -\tfrac{1}{\sqrt{2}}(e_0 - e_1) \otimes e_1$이고, 첫째 큐비트에 $\mathsf{H}$를 쓰면 $-e_{(1,1)}$입니다. 기준 측정에서 $A$의 값 $1$과 $B$의 값 $1$이 확률 $1$로 나옵니다.
:::

:::example[네 비트를 큐비트 둘로 보내기]
두 사람이 $\beta_{00}$을 두 벌 나누어 가졌고 네 비트 $1, 0, 0, 1$을 보낸다고 합시다. 두 비트씩 끊어 첫째 벌에는 $(a, b) = (1, 0)$, 둘째 벌에는 $(0, 1)$을 적습니다. 첫째 벌은 $\mathsf{X}$를 써서 $\beta_{10}$, 둘째 벌은 $\mathsf{Z}$를 써서 $\beta_{01}$이 됩니다. (2)의 방법으로 읽으면 첫째 벌에서는 $W\beta_{10} = e_{(0, 1)}$이므로 $A$의 값이 $0$, $B$의 값이 $1$입니다. $A$의 값이 $b$이고 $B$의 값이 $a$이므로 $(a, b) = (1, 0)$입니다. 나온 값을 $A$, $B$의 차례로 적어 $(0, 1)$로 읽으면 틀립니다. 둘째 벌에서는 $A$의 값이 $1$, $B$의 값이 $0$이므로 $(a, b) = (0, 1)$입니다.
:::

:::counterexample[얽혀 있지 않은 상태벡터로 시작하기]
$\beta_{00}$ 대신 곱 상태벡터 $u \otimes v$로 시작하면 이 방법은 되지 않습니다. 보내는 사람이 네 경우마다 유니터리 사상 $T_1, T_2, T_3, T_4$ 가운데 하나를 $A$에 쓴다고 합시다. 네 경우의 상태벡터는 $T_ku \otimes v$입니다. 어떤 사영 측정이 네 경우를 확률 $1$로 가려낸다면, 경우 $k$라고 답하게 하는 결과들의 사영을 더한 $P_k$에 대하여 $P_k(T_ku \otimes v) = T_ku \otimes v$입니다. 사영 측정의 (1)에 의해 $k \ne l$이면 $P_kP_l = o$이므로 네 상태벡터는 서로 직교해야 합니다. 그런데 $\langle T_ku \otimes v, T_lu \otimes v \rangle = \langle T_ku, T_lu \rangle$이므로 $T_1u, T_2u, T_3u, T_4u$가 $\mathbb{C}^{\mathbb{Z}_2}$의 정규직교 족이 됩니다. [[quantum-register|레지스터와 상태공간]]의 (1)의 (iii)에 의해 큐비트의 정규직교 족은 원소가 두 개까지이므로 그럴 수 없습니다.
:::

## 확인 질문

:::check[보내는 사람이 순서를 바꾸어 $\mathsf{Z}^b\mathsf{X}^a$를 쓰면 받는 사람은 여전히 $(a, b)$를 읽을 수 있을까요?]
읽을 수 있습니다. $\mathsf{Z}\mathsf{X} = -\mathsf{X}\mathsf{Z}$이므로 $\mathsf{Z}^b\mathsf{X}^a = (-1)^{ab}\mathsf{X}^a\mathsf{Z}^b$이고, 적은 뒤의 상태벡터는 $(-1)^{ab}\beta_{ab}$입니다. $\beta_{ab}$와 전역 위상만 다르므로 사영 측정의 (5)에 의해 모든 결과의 확률이 같습니다.
:::

:::check[받는 사람이 큐비트 $A$를 받기 전에 $B$를 기준 측정으로 재어 버렸다면 어떻게 될까요?]
두 비트를 모두 읽을 수는 없게 됩니다. $\beta_{00}$에서 $B$를 재어 $y$가 나오면 $A \times B$의 상태벡터는 $e_y \otimes e_y$이고, 여기에 적으면 $\mathsf{X}^a\mathsf{Z}^be_y \otimes e_y$입니다. 적은 뒤에 $B$를 재어 $y$가 나와도 같은 벡터입니다. 이것은 곱 상태벡터이고, 반례 '얽혀 있지 않은 상태벡터로 시작하기'에서 본 대로 네 경우를 확률 $1$로 가려내는 측정은 없습니다.
:::
