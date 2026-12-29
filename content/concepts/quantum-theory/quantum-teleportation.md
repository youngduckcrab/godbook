---
title: 순간이동
title_en: Quantum Teleportation
aliases: [quantum teleportation, 양자 순간이동, 양자 전송, 양자 원격전송, teleportation protocol]
kind: method
field: quantum-theory
msc: ["81P45", "81P68"]
level: undergrad
summary: "벨 상태벡터를 나누어 가진 두 사람이 큐비트를 넘기지 않고 두 비트만 전해서 한 사람의 큐비트의 상태벡터를 다른 사람의 큐비트에 옮기는 방법이다. 네 결과의 확률이 모두 4분의 1이고 고친 뒤의 상태벡터가 부호까지 처음 것과 같음을 식으로 확인하고, 다른 레지스터와 얽힌 큐비트에도 그대로 됨을 보인다."
requires: [quantum-register, quantum-state-vector, projective-measurement, pauli-and-hadamard-operators, joint-register, partial-measurement-of-a-joint-register, bell-basis, no-cloning-theorem, integers-modulo-n, complex-adjoint-map, unitary-map]
sources:
  - ref: watrous-quantum-information
    loc: "Lesson 4, 4.1 Quantum teleportation, pp.96–104"
    checked: original
    note: "pp.97–98 의 방법은 CNOT 과 아다마르 작용소를 쓴 뒤 두 큐비트를 기준 측정으로 재고, 받는 쪽이 I, Z, X, ZX 가운데 하나를 쓰는 것이다. 이 항목의 (4)이다. pp.99–101 은 큐비트 하나를 두 계수로 적어 네 결과를 하나씩 확인하고, pp.102–104 는 다른 시스템 R 과 얽힌 경우를 같은 계산으로 확인한다. 이 항목은 벨 기저로 직접 재는 꼴을 먼저 두고 (1)의 식 하나에서 나머지를 얻는다. 벨 기저로 재면 부호까지 맞는 보정 작용소는 XZ 이다. 출처는 큐비트의 순서를 오른쪽부터 센다. p.98 과 p.101 은 끝난 뒤 보내는 쪽에 처음 상태가 남지 않아 복제 불가능 정리와 어긋나지 않는다고 적는다. 첫째 확인 질문과 같은 내용이다. p.101 은 네 결과의 확률이 두 계수와 상관없이 4분의 1 이라고 적는다. (2)와 같다."
  - ref: de-wolf-quantum-computing
    loc: "1.5절 Example: quantum teleportation, pp.10–11"
    checked: original
    note: "출처는 CNOT 과 아다마르 작용소를 쓴 뒤의 세 큐비트의 벡터를 네 항으로 적고, 결과에 따라 X 와 Z 를 차례로 쓰게 한다. p.11 은 다른 큐비트와 얽혀 있어도 그 얽힘이 지켜진다고 적고, 보내는 쪽의 큐비트에는 처음 벡터가 남지 않는다는 것을 복제 불가능과 이어 말한다. 이 항목의 (3)과 첫째 확인 질문에 해당한다."
  - ref: lomonaco-rosetta-stone
    loc: "12절 Quantum teleportation, pp.57–60"
    checked: original
    note: "출처는 (|01⟩ − |10⟩)/√2 를 나누어 갖고 시작하여, 세 큐비트의 벡터를 벨 기저로 나누어 쓴 뒤 유니터리 사상과 기준 측정으로 재고 결과마다 정한 유니터리 사상으로 고친다. p.59 의 각주는 그 대신 벨 기저로 바로 재어도 된다고 적는다. 이 항목의 (1), (2)와 같은 길이고 시작하는 벨 상태벡터가 다르다. p.57 은 처음 것이 없어지므로 복제 불가능 정리와 어긋나지 않는다고 적는다."
  - ref: sqir-verified-quantum-algorithms
    loc: "examples/Teleport.v:34, :106, :176 (teleport_correct)"
    checked: original
    note: "같은 이름의 정리 셋이 있다. 34행은 재는 대신 CNOT 과 제어 Z 를 쓰는 유니터리 회로, 106행은 측정이 든 회로의 밀도행렬, 176행은 측정의 결과마다의 벡터에 관한 진술이다. 뒤의 둘이 이 항목의 (4)의 방법에 해당한다. 176행은 결과가 스칼라배만큼 다를 수 있는 꼴로 적혀 있다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
큐비트 $\mathbb{Z}_2$, 레지스터, 작용소, $\mathsf{I}$는 [[quantum-register|레지스터와 상태공간]]의 것이고, 상태벡터, 전역 위상, 기준 측정은 [[quantum-state-vector|상태벡터와 전역 위상]], 측정 뒤 상태벡터는 [[projective-measurement|사영 측정]], $\mathsf{X}$, $\mathsf{Z}$, $\mathsf{H}$는 [[pauli-and-hadamard-operators|파울리 작용소와 아다마르 작용소]], $\otimes$와 자리 바꾸기는 [[joint-register|합친 레지스터와 텐서곱]], 일부 레지스터를 재는 것은 [[partial-measurement-of-a-joint-register|일부 레지스터의 측정]]의 것이다. $\beta_{ab}$, 벨 기저, $\mathsf{CNOT}$, $T^c$와 $(-1)^c$($c \in \mathbb{Z}_2$)는 [[bell-basis|벨 상태벡터]]의 것이고, 수반사상 $T^*$는 [[complex-adjoint-map|복소 내적공간 사이의 수반사상]]의 것이다. $a, b \in \mathbb{Z}_2$이고 $\sum_{a, b}$는 $\mathbb{Z}_2 \times \mathbb{Z}_2$ 위의 합이다.

**상황.** 큐비트 $Q$, $A$, $B$가 있다. 곧 $Q = A = B = \mathbb{Z}_2$이다. 보내는 사람이 $Q$와 $A$를, 받는 사람이 $B$를 갖고 있다. $Q$의 상태벡터는 $u$이고 $A \times B$의 상태벡터는 $\beta_{00}$이다. 곧 $Q \times A \times B$의 상태벡터는 $u \otimes \beta_{00}$이다. $u$가 무엇인지는 두 사람 모두 몰라도 된다.

**방법.** 다음 차례로 한다.

- (재기) 보내는 사람이 $Q \times A$를 벨 기저 $(\beta_{ab})_{(a, b) \in \mathbb{Z}_2 \times \mathbb{Z}_2}$로 잰다. 결과를 $(a, b)$라 한다.
- (알리기) 보내는 사람이 두 비트 $(a, b)$를 받는 사람에게 알린다.
- (고치기) 받는 사람이 자기 큐비트 $B$에 $\mathsf{X}^a\mathsf{Z}^b$를 쓴다. 곧 $\mathsf{Z}^b$를 먼저, $\mathsf{X}^a$를 나중에 쓴다.

다음이 성립한다.

1. (나누어 쓰기) 모든 $u \in \mathbb{C}^{\mathbb{Z}_2}$에서
   $$
   u \otimes \beta_{00} = \tfrac{1}{2}\sum_{a, b} \beta_{ab} \otimes (\mathsf{X}^a\mathsf{Z}^b)^*u
   $$
   이다. 왼쪽에서는 $u$가 $Q$의, 오른쪽에서는 $(\mathsf{X}^a\mathsf{Z}^b)^*u$가 $B$의 벡터이다.
2. (맞음) $u$가 큐비트의 상태벡터이면, 재기의 네 결과 $(a, b)$의 확률은 모두 $\tfrac{1}{4}$이다. 이 확률은 $u$에 달려 있지 않다. 결과가 $(a, b)$일 때 측정 뒤 상태벡터는 $\beta_{ab} \otimes (\mathsf{X}^a\mathsf{Z}^b)^*u$이고, 고친 뒤의 상태벡터는 $\beta_{ab} \otimes u$이다.
3. (다른 레지스터와 얽힌 큐비트) $R$가 레지스터이고 $\chi$가 $R \times Q$의 상태벡터라 하자. $R \times Q \times A \times B$의 상태벡터 $\chi \otimes \beta_{00}$에서 시작하여 $Q$, $A$, $B$에 같은 방법을 쓴다. 자리를 $Q \times A \times R \times B$의 순서로 옮겨 적으면, 네 결과 $(a, b)$의 확률은 모두 $\tfrac{1}{4}$이고, 결과가 $(a, b)$일 때 고친 뒤의 상태벡터는 $\beta_{ab} \otimes \chi$이다. 여기서 $\chi$는 $B = Q$이므로 $R \times B$의 상태벡터로 읽는다.
4. (기준 측정으로 재기) 재는 단계를 다음과 같이 바꾸어도 된다. 보내는 사람이 $Q \times A$에 $W = (\mathsf{H} \otimes \mathsf{I})\,\mathsf{CNOT}$을 쓰고 두 큐비트를 기준 측정으로 잰다. $Q$의 값을 $b$, $A$의 값을 $a$라 한다. 이때
   $$
   \begin{aligned}
   &(W \otimes \mathsf{I})(u \otimes \beta_{00}) \\
   &\quad = \tfrac{1}{2}\sum_{a, b} e_{(b, a)} \otimes (\mathsf{Z}^b\mathsf{X}^a)^*u
   \end{aligned}
   $$
   이다. $u$가 상태벡터이면 네 결과의 확률은 모두 $\tfrac{1}{4}$이고, 받는 사람이 $B$에 $\mathsf{Z}^b\mathsf{X}^a$를 쓰면 상태벡터는 $e_{(b, a)} \otimes u$가 된다.
5. (보정 작용소의 순서) $\mathsf{Z}^b\mathsf{X}^a = (-1)^{ab}\mathsf{X}^a\mathsf{Z}^b$이다. 따라서 (2)나 (4)에서 $\mathsf{X}$와 $\mathsf{Z}$를 쓰는 순서를 바꾸면 고친 뒤의 상태벡터는 적힌 것의 $(-1)^{ab}$배이고, 전역 위상만 다르다.
:::

:::english
The qubit $\mathbb{Z}_2$, registers, operators and $\mathsf{I}$ are as in the item on registers and state spaces; state vectors, global phase and the standard basis measurement are as in the item on state vectors; post-measurement state vectors are as in the item on projective measurements; $\mathsf{X}$, $\mathsf{Z}$, $\mathsf{H}$ are the Pauli and Hadamard operators; $\otimes$ and the permutation of factors are as in the item on joint registers, and measuring some of the registers is as in the item on measuring one part of a joint register. The vectors $\beta_{ab}$, the Bell basis, $\mathsf{CNOT}$, $T^c$ and $(-1)^c$ ($c \in \mathbb{Z}_2$) are those of the item on Bell state vectors, and $T^*$ is the adjoint. Here $a, b \in \mathbb{Z}_2$, and $\sum_{a, b}$ is the sum over $\mathbb{Z}_2 \times \mathbb{Z}_2$.

**Situation.** There are qubits $Q$, $A$, $B$; that is, $Q = A = B = \mathbb{Z}_2$. The sender holds $Q$ and $A$, and the receiver holds $B$. The state vector of $Q$ is $u$ and the state vector of $A \times B$ is $\beta_{00}$; that is, the state vector of $Q \times A \times B$ is $u \otimes \beta_{00}$. Neither of the two needs to know what $u$ is.

**Method.** Proceed in the following order.

- (Measuring) The sender measures $Q \times A$ in the Bell basis $(\beta_{ab})_{(a, b) \in \mathbb{Z}_2 \times \mathbb{Z}_2}$. Call the outcome $(a, b)$.
- (Informing) The sender tells the receiver the two bits $(a, b)$.
- (Correcting) The receiver applies $\mathsf{X}^a\mathsf{Z}^b$ to the qubit $B$; that is, first $\mathsf{Z}^b$ and then $\mathsf{X}^a$.

The following hold.

1. (Decomposition) For all $u \in \mathbb{C}^{\mathbb{Z}_2}$,
   $$
   u \otimes \beta_{00} = \tfrac{1}{2}\sum_{a, b} \beta_{ab} \otimes (\mathsf{X}^a\mathsf{Z}^b)^*u .
   $$
   On the left $u$ is a vector of $Q$, and on the right $(\mathsf{X}^a\mathsf{Z}^b)^*u$ is a vector of $B$.
2. (Correctness) If $u$ is a state vector of a qubit, then each of the four outcomes $(a, b)$ of the measuring step has probability $\tfrac{1}{4}$. This probability does not depend on $u$. If the outcome is $(a, b)$, the post-measurement state vector is $\beta_{ab} \otimes (\mathsf{X}^a\mathsf{Z}^b)^*u$, and the state vector after correcting is $\beta_{ab} \otimes u$.
3. (A qubit entangled with another register) Let $R$ be a register and $\chi$ a state vector of $R \times Q$. Start from the state vector $\chi \otimes \beta_{00}$ of $R \times Q \times A \times B$ and apply the same method to $Q$, $A$, $B$. Written with the factors moved to the order $Q \times A \times R \times B$, each of the four outcomes $(a, b)$ has probability $\tfrac{1}{4}$, and if the outcome is $(a, b)$ the state vector after correcting is $\beta_{ab} \otimes \chi$. Here $\chi$ is read as a state vector of $R \times B$, which is possible because $B = Q$.
4. (Using the standard basis measurement) The measuring step may be replaced by the following: the sender applies $W = (\mathsf{H} \otimes \mathsf{I})\,\mathsf{CNOT}$ to $Q \times A$ and measures both qubits with the standard basis measurement. Let $b$ be the value of $Q$ and $a$ the value of $A$. Then
   $$
   \begin{aligned}
   &(W \otimes \mathsf{I})(u \otimes \beta_{00}) \\
   &\quad = \tfrac{1}{2}\sum_{a, b} e_{(b, a)} \otimes (\mathsf{Z}^b\mathsf{X}^a)^*u .
   \end{aligned}
   $$
   If $u$ is a state vector, each of the four outcomes has probability $\tfrac{1}{4}$, and when the receiver applies $\mathsf{Z}^b\mathsf{X}^a$ to $B$ the state vector becomes $e_{(b, a)} \otimes u$.
5. (Order of the correcting operators) $\mathsf{Z}^b\mathsf{X}^a = (-1)^{ab}\mathsf{X}^a\mathsf{Z}^b$. Hence, if the order in which $\mathsf{X}$ and $\mathsf{Z}$ are applied is reversed in (2) or (4), the state vector after correcting is $(-1)^{ab}$ times the one stated, and differs only by a global phase.
:::

## 직관

(1)의 식은 같은 벡터를 두 가지로 묶어 읽은 것입니다. 왼쪽은 $Q$ 하나와 $A \times B$로 묶어 $u$가 $Q$에 있는 꼴이고, 오른쪽은 $Q \times A$와 $B$로 묶어 $u$가 조금 바뀐 채 $B$에 있는 꼴입니다. 아무 일도 하기 전에 이미 이렇게 쓸 수 있습니다. 보내는 사람이 벨 기저로 재면 네 항 가운데 하나만 남고, 두 비트는 어느 항이 남았는지를 알려 줍니다. 네 항에서 $u$가 바뀐 방법은 $u$와 상관없이 정해진 유니터리 사상이므로 되돌릴 수 있습니다.

네 결과가 $u$와 상관없이 똑같은 확률로 나온다는 것도 중요합니다. 보내는 사람은 재고 나서도 $u$에 관해 아무것도 알게 되지 않습니다. 이름은 순간이동이지만 받는 사람은 두 비트를 전해 듣기 전에는 네 작용소 가운데 어느 것으로 고칠지 알지 못합니다. 그 두 비트는 보통의 방법으로 전해야 합니다.

## 왜 올바른가

(1)에서 $y \in \mathbb{Z}_2$를 하나 잡고, $(q, x)$에서의 값이 $u(q)\,\beta_{00}(x, y)$인 $\mathbb{C}^{\mathbb{Z}_2 \times \mathbb{Z}_2}$의 벡터를 벨 기저로 전개합니다. 벨 기저는 정규직교 기저 족이므로([[bell-basis|벨 상태벡터]]의 (3)) [[quantum-register|레지스터와 상태공간]]의 (1)의 (iv)에 의해 $\beta_{ab}$의 계수는
$$
w_{ab}(y) = \sum_{(q, x) \in \mathbb{Z}_2 \times \mathbb{Z}_2} u(q)\,\beta_{00}(x, y)\,\overline{\beta_{ab}(q, x)}
$$
입니다. $T = \mathsf{X}^a\mathsf{Z}^b$로 두면 벨 상태벡터의 (2)에 의해 $\beta_{ab}(q, x) = \tfrac{1}{\sqrt{2}}T(q, x)$입니다. $\beta_{00}(x, y)$는 $x = y$일 때 $\tfrac{1}{\sqrt{2}}$이고 $x \ne y$일 때 $0$이므로
$$
\begin{aligned}
w_{ab}(y) &= \tfrac{1}{2}\sum_{q \in \mathbb{Z}_2} \overline{T(q, y)}\,u(q) \\
&= \tfrac{1}{2}(T^*u)(y)
\end{aligned}
$$
입니다. 마지막 등호는 레지스터와 상태공간의 (2)의 (iv)와 (i)입니다. 곧 $u \otimes \beta_{00}$의 $(q, x, y)$에서의 값은 $\sum_{a, b} \beta_{ab}(q, x)\,\tfrac{1}{2}\bigl((\mathsf{X}^a\mathsf{Z}^b)^*u\bigr)(y)$이고, 이것이 (1)의 식입니다.

(2)에서는 $\mathsf{X}^a\mathsf{Z}^b$가 [[unitary-map|유니터리 사상]]이므로 레지스터와 상태공간의 (3)의 (ii)에 의해 $(\mathsf{X}^a\mathsf{Z}^b)^*$도 유니터리 사상이고 $\mathsf{X}^a\mathsf{Z}^b(\mathsf{X}^a\mathsf{Z}^b)^* = \mathsf{I}$입니다. (1)은 [[partial-measurement-of-a-joint-register|일부 레지스터의 측정]]의 (1)의 (ii)에서 $w_{ab} = \tfrac{1}{2}(\mathsf{X}^a\mathsf{Z}^b)^*u$인 경우입니다. 따라서 결과 $(a, b)$의 확률은 $\lVert w_{ab} \rVert^2 = \tfrac{1}{4}\lVert u \rVert^2 = \tfrac{1}{4}$이고 측정 뒤 상태벡터는 $\beta_{ab} \otimes 2w_{ab}$입니다. 여기에 $\mathsf{I} \otimes \mathsf{X}^a\mathsf{Z}^b$를 쓰면 $\beta_{ab} \otimes u$입니다.

(3)에서 $r \in R$마다 $u_r(q) = \chi(r, q)$로 두면 [[joint-register|합친 레지스터와 텐서곱]]의 (1)의 (ii)에 의해 $\chi = \sum_{r \in R} e_r \otimes u_r$입니다. $u_r$는 상태벡터가 아닐 수 있지만 (1)은 모든 벡터에서 성립하므로
$$
\begin{aligned}
&\chi \otimes \beta_{00} \\
&\ = \tfrac{1}{2}\sum_{a, b}\sum_{r \in R} e_r \otimes \beta_{ab} \otimes (\mathsf{X}^a\mathsf{Z}^b)^*u_r
\end{aligned}
$$
입니다. 이제 세 레지스터 $R$, $Q \times A$, $B$에서 앞의 두 자리를 바꿉니다. 합친 레지스터와 텐서곱의 (6)의 (ii)에 의해 항마다 $e_r$와 $\beta_{ab}$의 자리가 바뀌어
$$
\tfrac{1}{2}\sum_{a, b} \beta_{ab} \otimes \bigl(\mathsf{I}_R \otimes (\mathsf{X}^a\mathsf{Z}^b)^*\bigr)\chi
$$
가 됩니다. $\mathsf{I}_R \otimes (\mathsf{X}^a\mathsf{Z}^b)^*$는 유니터리 사상이므로 (2)와 같은 까닭으로 네 확률은 모두 $\tfrac{1}{4}$입니다. $B$에 $\mathsf{X}^a\mathsf{Z}^b$를 쓰는 것은 $R \times B$에 $\mathsf{I}_R \otimes \mathsf{X}^a\mathsf{Z}^b$를 쓰는 것이므로 고친 뒤에는 $\beta_{ab} \otimes \chi$입니다.

(5)의 등식은 $\mathsf{Z}\mathsf{X} = -\mathsf{X}\mathsf{Z}$에서 나옵니다. $a = b = 1$일 때만 두 작용소가 자리를 바꾸므로 그때만 부호가 붙습니다. $(-1)^{ab}$는 실수이므로 $(\mathsf{Z}^b\mathsf{X}^a)^* = (-1)^{ab}(\mathsf{X}^a\mathsf{Z}^b)^*$이기도 합니다.

(4)의 식은 (1)의 양쪽에 $W \otimes \mathsf{I}$를 쓴 것입니다. 벨 상태벡터의 (5)에 의해 $W\beta_{ab} = (-1)^{ab}e_{(b, a)}$이고, 이 부호를 둘째 자리로 옮기면 $(-1)^{ab}(\mathsf{X}^a\mathsf{Z}^b)^*u = (\mathsf{Z}^b\mathsf{X}^a)^*u$입니다. 그 뒤는 (2)와 같습니다. 벨 기저로 잴 때와 기준 측정으로 잴 때 부호까지 맞는 보정 작용소의 순서가 서로 반대인 것은 이 부호 때문입니다.

## 예시와 반례

:::example[상태벡터 하나를 옮기기]
$u = \tfrac{1}{5}(3e_0 + 4i\,e_1)$이라 합시다. $(\mathsf{X}^a\mathsf{Z}^b)^* = \mathsf{Z}^b\mathsf{X}^a$이므로, 재고 난 뒤 고치기 전의 $B$의 상태벡터는 결과마다 다음과 같습니다.

- $(0, 0)$이면 $\tfrac{1}{5}(3e_0 + 4i\,e_1)$이고 고칠 것이 없습니다.
- $(0, 1)$이면 $\mathsf{Z}u = \tfrac{1}{5}(3e_0 - 4i\,e_1)$입니다. $\mathsf{Z}$를 쓰면 $u$입니다.
- $(1, 0)$이면 $\mathsf{X}u = \tfrac{1}{5}(4i\,e_0 + 3e_1)$입니다. $\mathsf{X}$를 쓰면 $u$입니다.
- $(1, 1)$이면 $\mathsf{Z}\mathsf{X}u = \tfrac{1}{5}(4i\,e_0 - 3e_1)$입니다. $\mathsf{Z}$를 쓰면 $\tfrac{1}{5}(4i\,e_0 + 3e_1)$이고 이어서 $\mathsf{X}$를 쓰면 $u$입니다.

마지막 경우에 순서를 바꾸어 $\mathsf{X}$를 먼저 쓰면 $\tfrac{1}{5}(-3e_0 + 4i\,e_1)$이고, 이어서 $\mathsf{Z}$를 쓰면 $\tfrac{1}{5}(-3e_0 - 4i\,e_1) = -u$입니다. (5)의 부호가 나타난 것입니다.
:::

:::example[얽힌 큐비트를 옮기기]
$R$도 큐비트이고 $\chi = \tfrac{1}{5}(3e_{(0,0)} + 4e_{(1,1)})$이라 합시다. $Q$에는 혼자만의 상태벡터가 없습니다. 재기의 결과가 $(1, 0)$이면 $R \times B$의 상태벡터는 $(\mathsf{I} \otimes \mathsf{X})\chi = \tfrac{1}{5}(3e_{(0,1)} + 4e_{(1,0)})$이고, 받는 사람이 $B$에 $\mathsf{X}$를 쓰면 $\chi$가 됩니다. 이제 $R$와 얽힌 것은 $Q$가 아니라 $B$입니다. $R$를 가진 사람은 아무 일도 하지 않았습니다.
:::

:::counterexample[결과를 전해 듣지 않고 그대로 쓰기]
고치는 단계를 빼면 $B$의 상태벡터가 $u$라고 말할 수 없습니다. $u = \tfrac{1}{\sqrt{2}}(e_0 + e_1)$이고 결과가 $(0, 1)$이면 고치기 전의 $B$의 상태벡터는 $\mathsf{Z}u = \tfrac{1}{\sqrt{2}}(e_0 - e_1)$입니다. 이것은 $u$와 직교합니다. 확률 $\tfrac{1}{4}$로 이런 일이 생깁니다.
:::

## 확인 질문

:::check[보내는 사람의 $u$가 받는 사람에게 생겼습니다. [[no-cloning-theorem|복제 불가능 정리]]와 모순일까요?]
모순이 아닙니다. (2)에 의해 끝난 뒤의 상태벡터는 $\beta_{ab} \otimes u$이고, 보내는 사람에게 남은 $Q \times A$의 상태벡터 $\beta_{ab}$에는 $u$가 나타나지 않습니다. $u$는 하나 더 생긴 것이 아니라 자리를 옮겼습니다.
:::

:::check[보내는 사람이 재었지만 받는 사람이 결과를 듣지 못한 채 $B$를 기준 측정으로 잰다면, $0$이 나올 확률은 $u$에 따라 달라질까요?]
달라지지 않고 언제나 $\tfrac{1}{2}$입니다. 일부 레지스터의 측정의 (3)의 (ii)와 (iii)에 의해, 결과를 모르는 채로 구한 $B$의 확률은 보내는 사람이 재지 않았을 때와 같습니다. 재지 않았을 때 $B$에서 $0$이 나올 확률은 $\beta_{00}$에서 구한 $\tfrac{1}{2}$입니다. 직접 더해도 같습니다. 네 결과에서 $0$이 나올 확률은 차례로 $|u(0)|^2$, $|u(0)|^2$, $|u(1)|^2$, $|u(1)|^2$이고, 그 평균은 $\tfrac{1}{2}$입니다.
:::
