---
title: 양자 회로와 게이트
title_en: Quantum Circuits and Gates
aliases: [quantum circuit, quantum gate, 게이트, 양자 게이트, 회로의 크기, circuit size, 작업 큐비트, workspace qubit, ancilla, 보조 큐비트, 자리에 놓은 작용소]
kind: definition
field: quantum-theory
msc: ["81P68", "68Q12"]
level: undergrad
summary: "여러 레지스터 가운데 몇 자리에만 쓰는 작용소를 성분으로 정하고, 그런 유니터리 사상을 차례로 쓰는 유한열을 양자 회로라 한다. 자리에 놓는 일이 합성, 수반, 유니터리를 지키고, 겹치지 않는 자리의 작용소가 서로 교환함을 보인다. 회로를 잇기, 거꾸로 읽기, 큰 회로 안에 넣기와 작업 큐비트를 쓰는 뜻도 다룬다."
requires: [quantum-register, joint-register, pauli-and-hadamard-operators, bell-basis, complex-adjoint-map, unitary-map, matrices-and-linear-maps-over-a-field, operations-on-countable-sets, injective-surjective-bijective, inverse-function, function-composition, disjoint-union-count, recursion-theorem, mathematical-induction]
proof: full
sources:
  - ref: watrous-quantum-information
    loc: "Lesson 3, Quantum circuits, pp.67–69, 72–73; Lesson 6, Universal gate sets, pp.163–164; Cleaning up the garbage, p.181"
    checked: original
    note: "출처는 회로를 그림으로 설명하고, 왼쪽의 게이트부터 쓰므로 합성에서는 차례가 거꾸로 적힌다는 것을 p.67 의 예 THSH 로 보인다. 이 항목은 회로를 유한열로 정하고 게이트를 놓는 자리를 단사로 적는다. p.68 의 약속은 그림의 맨 위 큐비트가 곱집합의 맨 오른쪽 자리에 온다는 것이고, 이 항목은 자리의 번호를 곱집합의 왼쪽부터 매긴다. pp.68–69 의 회로는 한 큐비트에 아다마르 연산을 쓰고 그 큐비트로 다른 큐비트를 제어하는 것이다. '게이트의 차례와 두 큐비트의 회로'의 처음 두 게이트가 같은 발상이다. p.164 는 게이트의 모음을 정한다. p.181 은 게이트를 역으로 바꾸고 차례를 뒤집어 회로를 거꾸로 할 수 있다고 적고((6)의 (ii)), 되돌리지 않은 큐비트가 간섭을 망칠 수 있다고 적는다."
  - ref: de-wolf-quantum-computing
    loc: "2.1.2절 Quantum circuits, pp.14–16; 2장 연습문제 11, p.21"
    checked: original
    note: "2.1.2절은 게이트를 적은 수의 큐비트 위의 유니터리 변환으로 정하고, 나란히 쓰면 텐서곱, 차례로 쓰면 행렬의 곱이라고 적는다. p.15 는 처음에 0 인 작업 큐비트와, 게이트의 차례를 뒤집고 역을 취하면 역의 회로가 된다는 것을 적는다. (6)의 (ii)와 같은 내용이다. p.16 의 Figure 2.1(설명은 p.15)은 두 큐비트에 H, CNOT, Z 를 차례로 쓰는 회로이고, '게이트의 차례와 두 큐비트의 회로'는 이것과 같은 발상이다. 연습문제 11 은 작업 큐비트를 되돌리지 않으면 간섭이 사라지는 예이다. '작업 큐비트를 되돌리지 않은 회로'와 이어지는 발상이다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
레지스터, 상태공간 $\mathbb{C}^X$, $e_x$, 작용소와 그 성분 $T(y, x)$, 줄임 $ST$, $\mathsf{I}$, 전단사 $\theta$가 주는 $U_\theta$, 큐비트, $\mathbb{Z}_2^n$은 [[quantum-register|레지스터와 상태공간]]의 것이다. 벡터와 작용소의 $\otimes$, 묶음, 묶음을 같게 보는 약속은 [[joint-register|합친 레지스터와 텐서곱]]의 것이고, $\operatorname{Seq}(X_1, \dots, X_n)$은 [[operations-on-countable-sets|가산집합의 부분집합·상·곱집합]]의 것이다. 수반사상 $T^*$는 [[complex-adjoint-map|복소 내적공간 사이의 수반사상]], 유니터리 사상은 [[unitary-map|유니터리 사상]]의 것이다.

이 항목에서 $n$은 자연수, $N = \{1, \dots, n\}$이고 $X_1, \dots, X_n$은 레지스터이며
$$
X = \operatorname{Seq}(X_1, \dots, X_n)
$$
이다. $x \in X$의 $i$번째 성분을 $x_i$로 쓰고, 첨자 $i$를 **자리**라 한다. $X_1 = \dots = X_n = \mathbb{Z}_2$이면 $X = \mathbb{Z}_2^n$이다. 이때 이 항목의 말은 $n$ 큐비트에 관한 것이다.

**자리의 목록.** $k$가 $k \le n$인 자연수이고 $J : \{1, \dots, k\} \to N$이 단사일 때 $J$를 $(J(1), \dots, J(k))$로도 쓴다. $X_J = \operatorname{Seq}(X_{J(1)}, \dots, X_{J(k)})$로 둔다. $x \in X$이면 $x \circ J$는 $j$번째 성분이 $x_{J(j)}$인 $X_J$의 원소이다. $x, x' \in X$가 **$J$ 밖에서 같다**는 것은 $J$의 값이 아닌 모든 $i \in N$에서 $x_i = x'_i$라는 뜻이다. $w \in X_J$일 때, $J$ 밖에서 $x$와 같고 $x^{J, w} \circ J = w$인 $X$의 원소를 $x^{J, w}$로 쓴다. $J$가 단사이므로 이런 원소는 정확히 하나 있다. 곧 $x^{J, w}$는 $x$의 $J(j)$번째 성분을 $w_j$로 바꾼 것이다.

**자리에 놓은 작용소.** $A \in L(\mathbb{C}^{X_J}, \mathbb{C}^{X_J})$일 때, $(x', x)$ 성분이 다음과 같은 작용소 $A_J \in L(\mathbb{C}^X, \mathbb{C}^X)$를 $A$를 **자리 $J$에 놓은 작용소**라 한다.
$$
\begin{aligned}
&A_J(x', x) \\
&\quad = \begin{cases} A(x' \circ J, x \circ J) & (\text{같을 때}) \\ 0 & (\text{아닐 때}) \end{cases}
\end{aligned}
$$
여기서 "같을 때"는 $x'$과 $x$가 $J$ 밖에서 같을 때라는 뜻이다.
$k = 1$이면 $\operatorname{Seq}(X_i)$와 $X_i$를 같게 보므로, $A \in L(\mathbb{C}^{X_i}, \mathbb{C}^{X_i})$를 $i$번째 자리에 놓은 것은 $A_{(i)}$이다.

**묶음과 섞인 레지스터.** 합친 레지스터와 텐서곱의 (5)의 (iv)의 약속에 따라, $X_1, \dots, X_n$의 다른 묶음과 $X$를 같은 레지스터로 보고, $X_{J(1)}, \dots, X_{J(k)}$의 다른 묶음 위의 작용소도 $J$에 놓는다. 레지스터 $X_i$는 큐비트가 아니어도 된다. 예컨대 $m$ 큐비트와 레지스터 $Y$를 합친 $\mathbb{Z}_2^m \times Y$는 $n = m + 1$, $X_1 = \dots = X_m = \mathbb{Z}_2$, $X_{m+1} = Y$인 경우이고, $\mathbb{Z}_2 \times Y$의 작용소 $A$를 $i$번째 큐비트와 $Y$에 쓴 것은 $A_{(i, m+1)}$이다.

**양자 회로.** $X_1, \dots, X_n$ 위의 **양자 회로**(quantum circuit)는 유한열
$$
c = \bigl((G_1, J_1), \dots, (G_g, J_g)\bigr) \qquad (g \ge 0)
$$
로서, 모든 $t \in \{1, \dots, g\}$에서 $J_t$가 어떤 $\{1, \dots, k_t\}$($1 \le k_t \le n$)에서 $N$으로의 단사이고 $G_t \in L(\mathbb{C}^{X_{J_t}}, \mathbb{C}^{X_{J_t}})$가 유니터리 사상인 것이다. $G_t$를 이 회로의 $t$번째 **게이트**(gate), $g$를 회로의 **크기**(size)라 한다. $V_0 = \mathsf{I}$, $V_t = (G_t)_{J_t}V_{t-1}$($1 \le t \le g$)로 두고 $V_c = V_g$를 회로 $c$가 **정하는 작용소**라 한다. 곧
$$
V_c = (G_g)_{J_g} \cdots (G_2)_{J_2}(G_1)_{J_1}
$$
이다. 먼저 쓰는 게이트가 곱의 오른쪽에 온다. $g = 0$인 **빈 회로**가 정하는 작용소는 $\mathsf{I}$이다.

$X_1 = \dots = X_n = \mathbb{Z}_2$이면 $c$를 **$n$ 큐비트의 양자 회로**라 한다. 이때 게이트 $G_t$는 $k_t$ 큐비트의 유니터리 사상이다. $L(\mathbb{C}^{\mathbb{Z}_2}, \mathbb{C}^{\mathbb{Z}_2})$의 유니터리 사상을 **한 큐비트 게이트**라 한다. $\mathcal{G}$가 유니터리 사상들의 집합이고 $c$의 모든 게이트가 $\mathcal{G}$에 속하면 $c$를 **$\mathcal{G}$ 위의 회로**라 한다. $\mathcal{G}$의 원소를 늘어놓아 "$\mathsf{CNOT}$과 한 큐비트 게이트의 회로"처럼도 말한다. 여기서 [[bell-basis|벨 기저]]의 $\mathsf{CNOT}$은 두 큐비트의 작용소이고 $\mathsf{CNOT}\,e_{(a, b)} = e_{(a, a+b)}$이다.

**작업 큐비트.** $n$, $a$가 자연수이고 $U$가 $n$ 큐비트의, $V$가 $n + a$ 큐비트의 유니터리 사상이라 하자. $0 \in \mathbb{Z}_2^a$를 모든 성분이 $0$인 원소라 하고 $\mathbb{Z}_2^{n+a}$를 $\mathbb{Z}_2^n \times \mathbb{Z}_2^a$로 본다. 모든 $u \in \mathbb{C}^{\mathbb{Z}_2^n}$에서
$$
V(u \otimes e_0) = Uu \otimes e_0
$$
이면 $V$가 **작업 큐비트** $a$개를 써서 $U$를 **구현한다**(implements $U$ with $a$ workspace qubits)고 한다. 회로 $c$가 정하는 $V_c$가 그러하면 $c$가 $U$를 구현한다고 한다. 곧 뒤의 $a$ 큐비트는 $e_0$으로 시작해 $e_0$으로 돌아온다. 뒤의 $a$ 큐비트가 $e_0$이 아닐 때 $V$가 무엇을 하는지는 묻지 않는다.

다음이 성립한다. 아래에서 $J : \{1, \dots, k\} \to N$은 단사이고 $A, B \in L(\mathbb{C}^{X_J}, \mathbb{C}^{X_J})$, $\alpha \in \mathbb{C}$이다.

1. (계산 규칙)
   - (i) $x \in X$이고 $\psi \in \mathbb{C}^X$이면
     $$
     \begin{aligned}
     &A_Je_x \\
     &\quad = \sum_{w \in X_J} A(w, x \circ J)\, e_{x^{J, w}}, \\
     &(A_J\psi)(x) \\
     &\quad = \sum_{w \in X_J} A(x \circ J, w)\, \psi(x^{J, w})
     \end{aligned}
     $$
     이다. 특히 $Ae_{x \circ J} = \gamma e_w$이고 $\gamma \in \mathbb{C}$이면 $A_Je_x = \gamma e_{x^{J, w}}$이다.
   - (ii) $(\alpha A + B)_J = \alpha A_J + B_J$, $\mathsf{I}_J = \mathsf{I}$, $(AB)_J = A_JB_J$, $(A^*)_J = (A_J)^*$이다.
   - (iii) $A_J = B_J$이면 $A = B$이다. $A_J$가 유니터리 사상인 것은 정확히 $A$가 유니터리 사상일 때이다.
2. (텐서곱과의 관계)
   - (i) 모든 $j$에서 $J(j) = j$라 하자. $k = n$이면 $A_J = A$이고, $k < n$이면 $X = X_J \times \operatorname{Seq}(X_{k+1}, \dots, X_n)$으로 볼 때 $A_J = A \otimes \mathsf{I}$이다. $k < n$이고 모든 $j$에서 $J(j) = n - k + j$이면 $X = \operatorname{Seq}(X_1, \dots, X_{n-k}) \times X_J$로 볼 때 $A_J = \mathsf{I} \otimes A$이다.
   - (ii) $A_i \in L(\mathbb{C}^{X_i}, \mathbb{C}^{X_i})$($i \in N$)이면 $(A_i)_{(i)}$는 $i$번째 인자가 $A_i$이고 나머지 인자가 $\mathsf{I}$인 텐서곱이고, $A_1 \otimes \cdots \otimes A_n = (A_1)_{(1)}(A_2)_{(2)} \cdots (A_n)_{(n)}$이다.
3. (이어 놓기) $m$이 $m \le n$인 자연수이고 $K : \{1, \dots, m\} \to N$과 $J' : \{1, \dots, k\} \to \{1, \dots, m\}$이 단사라 하자. 그러면 $(X_K)_{J'} = X_{K \circ J'}$이고, $A \in L(\mathbb{C}^{X_{K \circ J'}}, \mathbb{C}^{X_{K \circ J'}})$이면 $(A_{J'})_K = A_{K \circ J'}$이다. 왼쪽의 $A_{J'}$은 $X_K$의 자리 $J'$에 놓은 것이다.
4. (겹치지 않는 자리) $K : \{1, \dots, l\} \to N$이 단사이고 $J$와 $K$에 공통인 값이 없으며 $C \in L(\mathbb{C}^{X_K}, \mathbb{C}^{X_K})$라 하자. $L = (J(1), \dots, J(k), K(1), \dots, K(l))$로 두면
   $$
   A_JC_K = C_KA_J = (A \otimes C)_L
   $$
   이다.
5. (자리의 순서) $\pi : N \to N$이 전단사이고 $\theta : X \to X_\pi$가 $\theta(x) = x \circ \pi$인 전단사라 하자.
   - (i) $A \in L(\mathbb{C}^{X_\pi}, \mathbb{C}^{X_\pi})$이면 $A_\pi = U_\theta^*AU_\theta$이다.
   - (ii) $A \in L(\mathbb{C}^{X_J}, \mathbb{C}^{X_J})$이면 $U_\theta A_JU_\theta^* = A_{\pi^{-1} \circ J}$이다. 오른쪽은 $X_\pi$의 자리 $\pi^{-1} \circ J$에 놓은 것이다.
   - (iii) $k < n$이면 $1 \le j \le k$인 모든 $j$에서 $\pi(j) = J(j)$인 전단사 $\pi : N \to N$이 있다. 이 $\pi$에서 $U_\theta A_JU_\theta^* = A \otimes \mathsf{I}$이다.
6. (회로의 계산) $c$, $c'$이 $X_1, \dots, X_n$ 위의 양자 회로이고 크기가 $g$, $g'$이라 하자.
   - (i) (잇기) $V_c$는 유니터리 사상이다. $c$ 뒤에 $c'$을 이어 적은 열은 크기가 $g + g'$인 회로이고 $V_{c'}V_c$를 정한다.
   - (ii) (거꾸로 읽기) $c^* = \bigl((G_g^*, J_g), \dots, (G_1^*, J_1)\bigr)$은 크기가 $g$인 회로이고 $V_{c^*} = V_c^* = V_c^{-1}$이다.
   - (iii) (큰 회로에 넣기) $K : \{1, \dots, m\} \to N$이 단사이고 $d = \bigl((D_1, L_1), \dots, (D_h, L_h)\bigr)$가 $X_{K(1)}, \dots, X_{K(m)}$ 위의 양자 회로이면 $d_K = \bigl((D_1, K \circ L_1), \dots, (D_h, K \circ L_h)\bigr)$는 $X_1, \dots, X_n$ 위의 크기가 $h$인 양자 회로이고 $V_{d_K} = (V_d)_K$이다.
   - (iv) (게이트를 회로로 바꾸기) $t \in \{1, \dots, g\}$마다 $d_t$가 $X_{J_t(1)}, \dots, X_{J_t(k_t)}$ 위의 크기가 $h_t$인 양자 회로이고 $V_{d_t} = G_t$이면, 회로 $(d_1)_{J_1}, \dots, (d_g)_{J_g}$를 차례로 이어 적은 회로는 크기가 $h_1 + \dots + h_g$이고 $V_c$를 정한다. $\mathcal{G}$가 유니터리 사상들의 집합이고 모든 $d_t$가 $\mathcal{G}$ 위의 회로이면 이 회로도 $\mathcal{G}$ 위의 회로이다.
7. (작업 큐비트의 계산) $n$, $a$, $b$가 자연수이고 $U$, $U'$이 $n$ 큐비트의, $V$, $V'$이 $n + a$ 큐비트의 유니터리 사상이라 하자.
   - (i) 모든 $x \in \mathbb{Z}_2^n$에서 $V(e_x \otimes e_0) = Ue_x \otimes e_0$이면 $V$는 $U$를 구현한다.
   - (ii) $V$가 $U$를, $V'$이 $U'$을 구현하면 $V'V$는 $U'U$를, $V^*$는 $U^*$를 구현한다.
   - (iii) $V$가 작업 큐비트 $a$개를 써서 $U$를 구현하면 $V \otimes \mathsf{I}$는 작업 큐비트 $a + b$개를 써서 $U$를 구현한다. $U \otimes \mathsf{I}$는 작업 큐비트 $a$개를 써서 $U$를 구현한다.
:::

:::english
Registers, state spaces, $e_x$, entries $T(y, x)$, $\mathsf{I}$, $U_\theta$ and $\mathbb{Z}_2^n$ are as in the entry on registers; $\otimes$, groupings and the convention identifying groupings are as in the entry on joint registers. Here $n$ is a natural number, $N = \{1, \dots, n\}$, $X_1, \dots, X_n$ are registers and $X = \operatorname{Seq}(X_1, \dots, X_n)$. The $i$-th component of $x \in X$ is $x_i$, and the index $i$ is called a **position**. If $X_1 = \dots = X_n = \mathbb{Z}_2$, then $X = \mathbb{Z}_2^n$.

**Lists of positions.** For a natural number $k \le n$ and an injection $J : \{1, \dots, k\} \to N$, also written $(J(1), \dots, J(k))$, put $X_J = \operatorname{Seq}(X_{J(1)}, \dots, X_{J(k)})$. For $x \in X$, $x \circ J \in X_J$ has $j$-th component $x_{J(j)}$. Elements $x, x' \in X$ **agree outside $J$** if $x_i = x'_i$ for every $i \in N$ that is not a value of $J$. For $w \in X_J$, $x^{J, w}$ is the unique element of $X$ that agrees with $x$ outside $J$ and satisfies $x^{J, w} \circ J = w$.

**Operators placed at positions.** For $A \in L(\mathbb{C}^{X_J}, \mathbb{C}^{X_J})$, the operator $A_J \in L(\mathbb{C}^X, \mathbb{C}^X)$, called $A$ **placed at $J$**, has $(x', x)$ entry $A(x' \circ J, x \circ J)$ if $x'$ and $x$ agree outside $J$, and $0$ otherwise. For $k = 1$ we identify $\operatorname{Seq}(X_i)$ with $X_i$ and write $A_{(i)}$.

**Groupings and mixed registers.** By the identification convention, any grouping of $X_1, \dots, X_n$ is regarded as the same register as $X$, and operators on any grouping of $X_{J(1)}, \dots, X_{J(k)}$ are placed at $J$. The $X_i$ need not be qubits. For instance $\mathbb{Z}_2^m \times Y$ is the case $n = m + 1$, $X_1 = \dots = X_m = \mathbb{Z}_2$, $X_{m+1} = Y$, and an operator $A$ of $\mathbb{Z}_2 \times Y$ applied to the $i$-th qubit and $Y$ is $A_{(i, m+1)}$.

**Quantum circuits.** A **quantum circuit** on $X_1, \dots, X_n$ is a finite sequence $c = \bigl((G_1, J_1), \dots, (G_g, J_g)\bigr)$ with $g \ge 0$, where each $J_t$ is an injection from some $\{1, \dots, k_t\}$ with $1 \le k_t \le n$ to $N$ and each $G_t \in L(\mathbb{C}^{X_{J_t}}, \mathbb{C}^{X_{J_t}})$ is a unitary map. $G_t$ is the $t$-th **gate** and $g$ is the **size**. Put $V_0 = \mathsf{I}$, $V_t = (G_t)_{J_t}V_{t-1}$; the operator **defined by** $c$ is $V_c = V_g = (G_g)_{J_g} \cdots (G_1)_{J_1}$. The gate used first stands rightmost. The **empty circuit** defines $\mathsf{I}$.

If $X_1 = \dots = X_n = \mathbb{Z}_2$, $c$ is a **quantum circuit on $n$ qubits**. Unitary maps in $L(\mathbb{C}^{\mathbb{Z}_2}, \mathbb{C}^{\mathbb{Z}_2})$ are **one-qubit gates**. If all gates of $c$ belong to a set $\mathcal{G}$ of unitary maps, $c$ is a **circuit over $\mathcal{G}$**; we also say, for instance, "a circuit of $\mathsf{CNOT}$ and one-qubit gates", where $\mathsf{CNOT}\,e_{(a, b)} = e_{(a, a+b)}$ is the operator of the entry on the Bell basis.

**Workspace qubits.** Let $n$, $a$ be natural numbers, $U$ a unitary map on $n$ qubits and $V$ one on $n + a$ qubits, let $0 \in \mathbb{Z}_2^a$ have all components $0$, and regard $\mathbb{Z}_2^{n+a}$ as $\mathbb{Z}_2^n \times \mathbb{Z}_2^a$. If $V(u \otimes e_0) = Uu \otimes e_0$ for all $u \in \mathbb{C}^{\mathbb{Z}_2^n}$, then $V$ **implements** $U$ with $a$ **workspace qubits**; a circuit $c$ implements $U$ if $V_c$ does. Thus the last $a$ qubits start in $e_0$ and return to $e_0$. Nothing is asked about $V$ when the last $a$ qubits are not in $e_0$.

Let $J : \{1, \dots, k\} \to N$ be injective, $A, B \in L(\mathbb{C}^{X_J}, \mathbb{C}^{X_J})$ and $\alpha \in \mathbb{C}$.

1. (Rules)
   - (i) For $x \in X$ and $\psi \in \mathbb{C}^X$, $A_Je_x = \sum_{w \in X_J} A(w, x \circ J)\, e_{x^{J, w}}$ and $(A_J\psi)(x) = \sum_{w \in X_J} A(x \circ J, w)\, \psi(x^{J, w})$. In particular, if $Ae_{x \circ J} = \gamma e_w$ with $\gamma \in \mathbb{C}$, then $A_Je_x = \gamma e_{x^{J, w}}$.
   - (ii) $(\alpha A + B)_J = \alpha A_J + B_J$, $\mathsf{I}_J = \mathsf{I}$, $(AB)_J = A_JB_J$, $(A^*)_J = (A_J)^*$.
   - (iii) If $A_J = B_J$, then $A = B$. The operator $A_J$ is unitary exactly when $A$ is.
2. (Tensor products)
   - (i) Let $J(j) = j$ for all $j$. If $k = n$, then $A_J = A$; if $k < n$, then $A_J = A \otimes \mathsf{I}$ for $X = X_J \times \operatorname{Seq}(X_{k+1}, \dots, X_n)$. If $k < n$ and $J(j) = n - k + j$ for all $j$, then $A_J = \mathsf{I} \otimes A$ for $X = \operatorname{Seq}(X_1, \dots, X_{n-k}) \times X_J$.
   - (ii) If $A_i \in L(\mathbb{C}^{X_i}, \mathbb{C}^{X_i})$ for $i \in N$, then $(A_i)_{(i)}$ is the tensor product with $i$-th factor $A_i$ and all other factors $\mathsf{I}$, and $A_1 \otimes \cdots \otimes A_n = (A_1)_{(1)}(A_2)_{(2)} \cdots (A_n)_{(n)}$.
3. (Placing twice) Let $m \le n$ be a natural number and $K : \{1, \dots, m\} \to N$, $J' : \{1, \dots, k\} \to \{1, \dots, m\}$ injections. Then $(X_K)_{J'} = X_{K \circ J'}$, and $(A_{J'})_K = A_{K \circ J'}$ for $A \in L(\mathbb{C}^{X_{K \circ J'}}, \mathbb{C}^{X_{K \circ J'}})$, where $A_{J'}$ is placed at $J'$ in $X_K$.
4. (Disjoint positions) Let $K : \{1, \dots, l\} \to N$ be an injection having no value in common with $J$, and $C \in L(\mathbb{C}^{X_K}, \mathbb{C}^{X_K})$. With $L = (J(1), \dots, J(k), K(1), \dots, K(l))$ we have $A_JC_K = C_KA_J = (A \otimes C)_L$.
5. (Order of positions) Let $\pi : N \to N$ be a bijection and $\theta : X \to X_\pi$ the bijection $\theta(x) = x \circ \pi$.
   - (i) If $A \in L(\mathbb{C}^{X_\pi}, \mathbb{C}^{X_\pi})$, then $A_\pi = U_\theta^*AU_\theta$.
   - (ii) If $A \in L(\mathbb{C}^{X_J}, \mathbb{C}^{X_J})$, then $U_\theta A_JU_\theta^* = A_{\pi^{-1} \circ J}$, placed at $\pi^{-1} \circ J$ in $X_\pi$.
   - (iii) If $k < n$, there is a bijection $\pi : N \to N$ with $\pi(j) = J(j)$ for $1 \le j \le k$. For this $\pi$, $U_\theta A_JU_\theta^* = A \otimes \mathsf{I}$.
6. (Circuits) Let $c$, $c'$ be quantum circuits on $X_1, \dots, X_n$ of sizes $g$, $g'$.
   - (i) (Concatenation) $V_c$ is unitary. The sequence $c$ followed by $c'$ is a circuit of size $g + g'$ and defines $V_{c'}V_c$.
   - (ii) (Reversal) $c^* = \bigl((G_g^*, J_g), \dots, (G_1^*, J_1)\bigr)$ is a circuit of size $g$, and $V_{c^*} = V_c^* = V_c^{-1}$.
   - (iii) (Embedding) If $K : \{1, \dots, m\} \to N$ is injective and $d = \bigl((D_1, L_1), \dots, (D_h, L_h)\bigr)$ is a quantum circuit on $X_{K(1)}, \dots, X_{K(m)}$, then $d_K = \bigl((D_1, K \circ L_1), \dots, (D_h, K \circ L_h)\bigr)$ is a quantum circuit on $X_1, \dots, X_n$ of size $h$, and $V_{d_K} = (V_d)_K$.
   - (iv) (Replacing gates by circuits) If for each $t \in \{1, \dots, g\}$ a quantum circuit $d_t$ on $X_{J_t(1)}, \dots, X_{J_t(k_t)}$ of size $h_t$ has $V_{d_t} = G_t$, then the concatenation of $(d_1)_{J_1}, \dots, (d_g)_{J_g}$ in this order has size $h_1 + \dots + h_g$ and defines $V_c$. If $\mathcal{G}$ is a set of unitary maps and all $d_t$ are circuits over $\mathcal{G}$, so is this circuit.
7. (Workspace qubits) Let $n$, $a$, $b$ be natural numbers, $U$, $U'$ unitary maps on $n$ qubits and $V$, $V'$ unitary maps on $n + a$ qubits.
   - (i) If $V(e_x \otimes e_0) = Ue_x \otimes e_0$ for all $x \in \mathbb{Z}_2^n$, then $V$ implements $U$.
   - (ii) If $V$ implements $U$ and $V'$ implements $U'$, then $V'V$ implements $U'U$ and $V^*$ implements $U^*$.
   - (iii) If $V$ implements $U$ with $a$ workspace qubits, then $V \otimes \mathsf{I}$ implements $U$ with $a + b$ workspace qubits. The map $U \otimes \mathsf{I}$ implements $U$ with $a$ workspace qubits.
:::

## 직관

큰 유니터리 사상을 한 번에 쓰는 대신 작은 것을 여러 번 써서 만드는 방법이 양자 회로입니다. 악보에 비유할 수 있습니다. 악보의 줄이 자리 $1, \dots, n$이고, 음표 하나가 게이트 $G_t$이며, 음표가 어느 줄에 걸치는지가 $J_t$입니다. 악보는 왼쪽에서 오른쪽으로 읽습니다. 그런데 작용소의 합성은 오른쪽 것을 먼저 쓰므로, 그림을 식으로 옮기면 차례가 거꾸로 적힙니다.

$A_J$는 $J$에 든 자리만 보고 $A$가 하는 일을 하고 나머지 자리는 그대로 둡니다. $J$ 밖의 성분이 달라지는 곳에서 $A_J$의 성분이 $0$인 것이 "그대로 둔다"는 뜻입니다. $J$는 집합이 아니라 목록입니다. $\mathsf{CNOT}_{(1, 2)}$와 $\mathsf{CNOT}_{(2, 1)}$은 같은 두 자리에 쓰지만 서로 다른 작용소입니다.

책에서는 회로를 그림으로 그리고 $A \otimes \mathsf{I}$ 같은 식으로 옮깁니다. 이웃하지 않은 자리에 쓰는 게이트는 텐서곱 하나로 적기 어려워서, 이 항목은 성분으로 정의를 적었습니다. (2)와 (5)가 두 방법을 잇습니다.

작업 큐비트는 계산에 쓰는 메모지입니다. 처음에 비어 있고 끝날 때 다시 비워 놓아야 합니다. 비우지 않으면 메모지와 본래의 큐비트가 곱으로 나뉘지 않을 수 있고, 그때는 메모지를 치워도 본래의 큐비트에 $U$를 쓴 것과 같지 않습니다. 반례에서 봅니다.

## 증명

:::idea
$x'$이 $J$ 밖에서 $x$와 같다는 것은 $x' = x^{J, w}$인 $w$가 있다는 것이다. 그래서 $J$ 밖의 성분을 고정하면 $A_J$의 계산은 $A$의 계산과 글자만 다르다. 회로에 관한 것은 모두 이 규칙에서 귀납법으로 나온다.
:::

:::hint
$(x^{J, w})^{J, w'} = x^{J, w'}$이다. 이것으로 $A_JB_Je_x$를 계산한다.
:::

:::hint
(4)는 $X_L$에서 $A \otimes C = (A \otimes \mathsf{I})(\mathsf{I} \otimes C) = (\mathsf{I} \otimes C)(A \otimes \mathsf{I})$라는 것을 (3)으로 $X$에 옮기면 나온다.
:::

:::proof
이 증명에서 레지스터와 상태공간을 **R**, 합친 레지스터와 텐서곱을 **D** 로 줄여 쓴다. 두 작용소가 같은 것은 R 의 (2)의 (ii)에 의해 모든 성분이 같을 때이다. $x^{J, w}$의 정의에서 다음이 나온다.

- (가) $x, x' \in X$가 $J$ 밖에서 같은 것은 정확히 $x' = x^{J, w}$인 $w \in X_J$가 있을 때이고, 이때 $w = x' \circ J$이다. 따라서 $w \ne w'$이면 $x^{J, w} \ne x^{J, w'}$이다.
- (나) $w, w' \in X_J$이면 $(x^{J, w})^{J, w'} = x^{J, w'}$이다. $x^{J, x \circ J} = x$이다.

**(1)** (i) $A_Je_x$의 $x'$에서의 값은 R 의 (2)의 성분의 정의에 의해 $A_J(x', x)$이다. 이것은 $x' = x^{J, w}$ 꼴이면 $A(w, x \circ J)$이고 아니면 $0$이므로 (가)에 의해 첫 식이 나온다. R 의 (2)의 (i)에 의해 $(A_J\psi)(x) = \sum_{x' \in X} A_J(x, x')\, \psi(x')$이고, $0$이 아닐 수 있는 항은 $x' = x^{J, w}$인 것뿐이며 그 항은 $A(x \circ J, w)\, \psi(x^{J, w})$이다. $Ae_{x \circ J} = \gamma e_w$이면 $A(w', x \circ J)$는 $w' = w$일 때 $\gamma$, 아니면 $0$이다.

(ii) 첫 식은 성분을 견주면 나온다. $\mathsf{I}_J(x', x)$는 $J$ 밖에서 같고 $x' \circ J = x \circ J$일 때, 곧 $x' = x$일 때 $1$이고 아니면 $0$이다. (i)과 (나)에 의해
$$
\begin{aligned}
A_JB_Je_x &= \sum_{w \in X_J} B(w, x \circ J)\, A_Je_{x^{J, w}} \\
&= \sum_{w \in X_J} \sum_{w' \in X_J} A(w', w) \\
&\qquad\quad B(w, x \circ J)\, e_{x^{J, w'}}
\end{aligned}
$$
이다. R 의 (2)의 (iii)에 의해 $e_{x^{J, w'}}$의 계수는 $(AB)(w', x \circ J)$이므로 이 벡터는 $(AB)_Je_x$이다. R 의 (2)의 (iv)에 의해 $(A_J)^*(x, x') = \overline{A_J(x', x)}$이고, 이것은 $J$ 밖에서 같으면 $\overline{A(x' \circ J, x \circ J)} = A^*(x \circ J, x' \circ J)$, 아니면 $0$이다. 곧 $(A^*)_J(x, x')$이다.

(iii) $X \ne \emptyset$이므로 $x \in X$를 하나 잡는다. $w, w' \in X_J$이면 (나)에 의해 $x^{J, w'}$은 $(x^{J, w})^{J, w'}$이므로 $x^{J, w}$와 $J$ 밖에서 같다. 따라서 $A_J(x^{J, w'}, x^{J, w}) = A(w', w)$이다. 그러므로 $A_J = B_J$이면 $A = B$이다. (ii)에 의해 $A_J^*A_J = (A^*A)_J$이고, 이것이 $\mathsf{I} = \mathsf{I}_J$인 것은 방금 보인 것에 의해 정확히 $A^*A = \mathsf{I}$일 때이다. 유니터리 사상의 (5)에 의해 둘째 문장이 나온다.

**(2)** (i) $k = n$이면 $J$ 밖의 자리가 없고 $x \circ J = x$이므로 $A_J = A$이다. $k < n$이고 $J(j) = j$이면, $x \in X$를 앞의 $k$개의 성분 $p = x \circ J$와 나머지 성분 $q$의 쌍 $(p, q)$로 볼 때 $x' = (p', q')$과 $x$가 $J$ 밖에서 같은 것은 $q' = q$라는 것이다. 따라서 $A_J(x', x) = A(p', p)\, \mathsf{I}(q', q)$이고, 이것은 $A \otimes \mathsf{I}$의 성분이다. $J(j) = n - k + j$이면 $x \circ J$가 뒤의 $k$개의 성분이고, 앞의 $n - k$개의 성분을 $q$로 두면 $A_J(x', x) = \mathsf{I}(q', q)\, A(x' \circ J, x \circ J)$이다.

(ii) D 에서 정한 텐서곱의 성분은 $\prod_{i \in N}$ 꼴의 곱이다. $i$번째 인자가 $A_i$이고 나머지가 $\mathsf{I}$이면 이 곱은 $x$와 $x'$이 자리 $(i)$ 밖에서 같을 때 $A_i(x'_i, x_i)$, 아니면 $0$이다. 곧 $(A_i)_{(i)}(x', x)$이다. $0 \le r \le n$인 정수 $r$에서 처음 $r$개의 인자가 $A_1, \dots, A_r$이고 나머지가 $\mathsf{I}$인 텐서곱을 $E_r$이라 하자. $E_0 = \mathsf{I}$이고, D 의 (7)의 (ii)에 의해 $r \ge 1$이면 $E_r = E_{r-1}(A_r)_{(r)}$이다. $r$에 대한 [[mathematical-induction|수학적 귀납법]]으로 $E_n = (A_1)_{(1)} \cdots (A_n)_{(n)}$이다.

**(3)** $K$와 $J'$이 단사이므로 $K \circ J'$도 단사이다. $(X_K)_{J'}$과 $X_{K \circ J'}$은 모두 $j$번째 인자가 $X_{K(J'(j))}$이다. $x, x' \in X$라 하자. $(A_{J'})_K(x', x)$가 정의에서 $0$으로 정해지지 않는 것은 $x$, $x'$이 $K$ 밖에서 같고 $x \circ K$, $x' \circ K$가 $J'$ 밖에서 같을 때이다. 뒤의 조건은 $J'$의 값이 아닌 $l \in \{1, \dots, m\}$마다 $x_{K(l)} = x'_{K(l)}$이라는 것이다. $K$가 단사이므로 $K \circ J'$의 값이 아닌 $i \in N$은 $K$의 값이 아니거나, $J'$의 값이 아닌 $l$로 $i = K(l)$로 쓰이는 것이다. 그러므로 두 조건을 합친 것은 $x$, $x'$이 $K \circ J'$ 밖에서 같다는 것이다. 이때 성분은 $A(x' \circ K \circ J', x \circ K \circ J')$이고 $A_{K \circ J'}$의 성분과 같다.

**(4)** $J$와 $K$에 공통인 값이 없으므로 $L : \{1, \dots, k + l\} \to N$은 단사이고, $X_L$은 $X_J \times X_K$로 볼 수 있다. $j \in \{1, \dots, k\}$에서 $J_0(j) = j$, $j \in \{1, \dots, l\}$에서 $K_0(j) = k + j$로 두면 $L \circ J_0 = J$이고 $L \circ K_0 = K$이다. (2)의 (i)을 $X_L$에 쓰면 $A \otimes \mathsf{I} = A_{J_0}$, $\mathsf{I} \otimes C = C_{K_0}$이고, (3)에 의해 $(A \otimes \mathsf{I})_L = A_J$, $(\mathsf{I} \otimes C)_L = C_K$이다. D 의 (2)의 (iii)에 의해 $A \otimes C = (A \otimes \mathsf{I})(\mathsf{I} \otimes C) = (\mathsf{I} \otimes C)(A \otimes \mathsf{I})$이므로 (1)의 (ii)로 진술의 식을 얻는다.

**(5)** $\theta$가 전단사라는 것은 D 의 (6)의 (ii)이다. (i) $U_\theta^*AU_\theta = U_{\theta^{-1}}AU_{\theta^{-1}}^*$이고(R 의 (4)), D 의 (4)의 (ii)에 의해 그 $(x', x)$ 성분은 $A(\theta(x'), \theta(x)) = A(x' \circ \pi, x \circ \pi)$이다. $\pi$가 전사여서 $\pi$ 밖의 자리가 없으므로 이것은 $A_\pi(x', x)$이다.

(ii) $J' = \pi^{-1} \circ J$로 두면 $\pi \circ J' = J$이므로 (3)에 의해 $(A_{J'})_\pi = A_J$이다. (i)에 의해 $A_J = U_\theta^*A_{J'}U_\theta$이고, 양쪽을 $U_\theta$와 $U_\theta^*$로 감싸면 된다.

(iii) $J$가 단사이므로 $J$의 값의 집합 $S$는 원소가 $k$개이고, [[disjoint-union-count|서로소인 합집합의 원소의 개수]]의 (2)에 의해 $N - S$는 원소가 $n - k$개이다. $h : \{1, \dots, n - k\} \to N - S$를 전단사라 하고 $j \le k$이면 $\pi(j) = J(j)$, $1 \le j \le n - k$이면 $\pi(k + j) = h(j)$로 둔다. $\pi$는 $N$에서 $N$으로의 전단사이다. 이때 $1 \le j \le k$에서 $(\pi^{-1} \circ J)(j) = j$이므로 (ii)와 (2)의 (i)에 의해 $U_\theta A_JU_\theta^* = A \otimes \mathsf{I}$이다.

**(6)** (i) (1)의 (iii)에 의해 $(G_t)_{J_t}$는 유니터리 사상이고, 유니터리 사상의 합성은 유니터리 사상의 (8)에 의해 유니터리 사상이므로 $t$에 대한 귀납법으로 $V_t$도 유니터리 사상이다. 이어 적은 열이 회로인 것은 정의에서 바로 나온다. $c'$의 처음 $t$개의 게이트가 정하는 작용소를 $V'_t$이라 하면, 이어 적은 회로의 처음 $g + t$개의 게이트가 정하는 작용소가 $V'_tV_c$라는 것이 $t$에 대한 귀납법으로 나온다. $t = 0$이면 $V_c$이고, $t \ge 1$이면 $(G'_t)_{J'_t}V'_{t-1}V_c = V'_tV_c$이다.

(ii) R 의 (3)의 (ii)에 의해 $G_t^*$는 유니터리 사상이므로 $c^*$는 회로이다. 크기 $g$에 대한 귀납법으로 $V_{c^*} = V_c^*$를 보인다. $g = 0$이면 양쪽이 $\mathsf{I}$이다. $g \ge 1$이고 $c$의 처음 $g - 1$개의 게이트로 된 회로를 $c_1$이라 하면 $V_c = (G_g)_{J_g}V_{c_1}$이다. $c^*$는 크기가 $1$인 회로 $\bigl((G_g^*, J_g)\bigr)$ 뒤에 $c_1^*$를 이어 적은 것이므로, (i)과 귀납 가정과 (1)의 (ii)에 의해 $V_{c^*} = V_{c_1}^*\bigl((G_g)_{J_g}\bigr)^* = \bigl((G_g)_{J_g}V_{c_1}\bigr)^* = V_c^*$이다. R 의 (3)의 (ii)에 의해 $V_c^* = V_c^{-1}$이다.

(iii) (3)에 의해 $D_t$는 $X_{K \circ L_t}$ 위의 유니터리 사상이고 $(D_t)_{K \circ L_t} = \bigl((D_t)_{L_t}\bigr)_K$이다. $h$에 대한 귀납법으로, $h = 0$이면 $\mathsf{I}_K = \mathsf{I}$이고 $h \ge 1$이면 (1)의 (ii)에 의해 마지막 게이트의 작용소와 앞부분의 작용소의 곱을 자리 $K$에 놓은 것이 각각을 놓은 것의 곱이므로 $V_{d_K} = (V_d)_K$이다.

(iv) (iii)에 의해 $(d_t)_{J_t}$는 크기가 $h_t$이고 $(V_{d_t})_{J_t} = (G_t)_{J_t}$를 정하는 회로이다. (i)을 되풀이하면 이들을 차례로 이어 적은 회로는 $(G_g)_{J_g} \cdots (G_1)_{J_1} = V_c$를 정하고 크기는 $h_t$들의 합이다. $(d_t)_{J_t}$의 게이트는 $d_t$의 게이트이므로 마지막 문장도 나온다.

**(7)** (i) $u = \sum_{x} u(x)e_x$이고 $\otimes$가 첫 인자에 대하여 선형이므로(D 의 (1)의 (i)) $V(u \otimes e_0) = \sum_{x} u(x)\, (Ue_x \otimes e_0) = Uu \otimes e_0$이다.

(ii) $V'V(u \otimes e_0) = V'(Uu \otimes e_0) = U'Uu \otimes e_0$이다. 또 $u$ 대신 $U^*u$를 넣으면 $V(U^*u \otimes e_0) = UU^*u \otimes e_0 = u \otimes e_0$이고, 양쪽에 $V^* = V^{-1}$을 쓰면 $V^*(u \otimes e_0) = U^*u \otimes e_0$이다.

(iii) D 의 (7)의 (i)에 의해 $\mathbb{Z}_2^{a+b} = \mathbb{Z}_2^a \times \mathbb{Z}_2^b$에서 $e_0 = e_0 \otimes e_0$이므로 $(V \otimes \mathsf{I})(u \otimes e_0 \otimes e_0) = V(u \otimes e_0) \otimes e_0 = Uu \otimes e_0 \otimes e_0$이다. 또 $(U \otimes \mathsf{I})(u \otimes e_0) = Uu \otimes e_0$이다. 두 작용소가 유니터리 사상인 것은 D 의 (2)의 (v)이다.
:::

## 예시와 반례

:::example[떨어져 있는 두 자리에 놓은 게이트]
$n = 3$이고 $J = (3, 1)$이라 합시다. $x = x_1x_2x_3 \in \mathbb{Z}_2^3$이면 $x \circ J = x_3x_1$입니다. $\mathsf{CNOT}\,e_{(x_3, x_1)} = e_{(x_3, x_3 + x_1)}$이므로 (1)의 (i)에 의해
$$
\begin{aligned}
&\mathsf{CNOT}_{(3, 1)}e_{x_1x_2x_3} \\
&\quad = e_{(x_1 + x_3)\, x_2\, x_3}
\end{aligned}
$$
입니다. 셋째 큐비트가 $1$일 때 첫째 큐비트를 뒤집고, 둘째 큐비트는 보지도 건드리지도 않습니다.
:::

:::example[게이트의 차례와 두 큐비트의 회로]
[[pauli-and-hadamard-operators|파울리 작용소와 아다마르 작용소]]의 $\mathsf{H}$와 $\mathsf{S}$로 만든 크기가 $3$인 회로
$$
\begin{aligned}
c = \bigl(&(\mathsf{H}, (2)),\ (\mathsf{CNOT}, (2, 1)), \\
&(\mathsf{S}, (1))\bigr)
\end{aligned}
$$
가 정하는 작용소는 $\mathsf{S}_{(1)}\mathsf{CNOT}_{(2, 1)}\mathsf{H}_{(2)}$입니다. $e_{00}$은 차례로
$$
\begin{aligned}
&\tfrac{1}{\sqrt{2}}(e_{00} + e_{01}), \\
&\tfrac{1}{\sqrt{2}}(e_{00} + e_{11}), \\
&\tfrac{1}{\sqrt{2}}(e_{00} + ie_{11})
\end{aligned}
$$
로 옮겨 갑니다. 세 게이트를 반대 차례로 쓰면 $\mathsf{S}$와 $\mathsf{CNOT}$이 $e_{00}$을 그대로 두므로 결과는 $\tfrac{1}{\sqrt{2}}(e_{00} + e_{01})$이고, 앞의 것과 다릅니다. $V_c$의 역은 게이트의 차례를 뒤집을 뿐 아니라 $\mathsf{S}$를 $\mathsf{S}^*$로 바꾸어야 얻습니다.
:::

:::example[작업 큐비트 하나로 두 큐비트의 합을 다루기]
두 큐비트의 유니터리 사상 $U$가 $e_{00}$과 $e_{11}$을 그대로 두고 $e_{01}$과 $e_{10}$에는 $i$를 곱한다고 합시다. 셋째 큐비트를 작업 큐비트로 삼아 게이트 $\mathsf{CNOT}_{(1, 3)}$, $\mathsf{CNOT}_{(2, 3)}$, $\mathsf{S}_{(3)}$, $\mathsf{CNOT}_{(2, 3)}$, $\mathsf{CNOT}_{(1, 3)}$을 차례로 씁니다. $e_{(a, b, 0)}$은 두 게이트 뒤에 $e_{(a, b, a + b)}$가 되고, $\mathsf{S}$는 $a + b = 1$일 때만 $i$를 곱하며, 나머지 두 게이트가 셋째 큐비트를 $0$으로 되돌립니다. (7)의 (i)에 의해 이 회로는 작업 큐비트 $1$개를 써서 $U$를 구현합니다.
:::

:::counterexample[작업 큐비트를 되돌리지 않은 회로]
위의 회로에서 마지막 두 게이트를 빼면 $\tfrac{1}{\sqrt{2}}(e_{00} + e_{01}) \otimes e_0$은
$$
\tfrac{1}{\sqrt{2}}(e_{000} + ie_{011})
$$
로 갑니다. 이 벡터는 $v \otimes e_0$ 꼴이 아닙니다. $v \otimes e_0$의 $011$에서의 값은 $v(01)\, e_0(1) = 0$이어야 하기 때문입니다. 따라서 이 회로는 $U$를 구현하지 않습니다. 기준 기저의 벡터마다 앞의 두 큐비트에 옳은 수가 곱해지지만 셋째 큐비트에 $a + b$가 남습니다.
:::

:::counterexample[자리의 목록을 집합으로 보면 생기는 잘못]
$\mathsf{CNOT}_{(1, 2)}e_{10} = e_{11}$이지만 $\mathsf{CNOT}_{(2, 1)}e_{10} = e_{10}$입니다. 두 목록의 값의 집합은 $\{1, 2\}$로 같아도 작용소는 다릅니다.
:::

## 확인 질문

:::check[$\mathsf{H}_{(1)}$과 $\mathsf{CNOT}_{(2, 3)}$은 교환할까요? $\mathsf{H}_{(1)}$과 $\mathsf{CNOT}_{(1, 2)}$는 어떨까요?]
앞의 둘은 자리가 겹치지 않으므로 (4)에 의해 교환합니다. 뒤의 둘은 교환하지 않습니다. $e_{00}$에서 $\mathsf{CNOT}_{(1, 2)}\mathsf{H}_{(1)}$의 값은 $\tfrac{1}{\sqrt{2}}(e_{00} + e_{11})$이고 $\mathsf{H}_{(1)}\mathsf{CNOT}_{(1, 2)}$의 값은 $\tfrac{1}{\sqrt{2}}(e_{00} + e_{10})$입니다.
:::

:::check[$n = 3$일 때 $\mathsf{X}_{(2)}$의 $(101, 111)$ 성분과 $(101, 011)$ 성분은 얼마일까요?]
차례로 $1$과 $0$입니다. $101$과 $111$은 둘째 자리 밖에서 같으므로 성분은 $\mathsf{X}(0, 1) = 1$입니다. $101$과 $011$은 첫째 자리가 다르므로 성분은 정의에 의해 $0$입니다.
:::
