---
title: 여러 큐비트로 제어하는 게이트
title_en: Multiply Controlled Gates
aliases: [multiply controlled gate, 토폴리 게이트, Toffoli gate, CCNOT, controlled-controlled-NOT, C^k(U), 유니터리의 제곱근]
kind: theorem
field: quantum-theory
msc: ["81P68"]
level: undergrad
summary: "제어 큐비트 k 개가 정해진 비트열과 같을 때만 U 를 쓰는 게이트를 정한다. 제곱이 U 인 유니터리 사상 V 를 스펙트럼 정리로 찾고, 제어 큐비트를 하나 줄이는 항등식을 증명한다. 이것으로 한 큐비트의 U 를 k 개의 큐비트로 제어한 게이트를 작업 큐비트 없이 CNOT 과 한 큐비트 게이트의 회로로 만들고 그 크기의 상한을 적는다. 토폴리 게이트가 특별한 경우이다."
requires: [quantum-register, joint-register, rank-one-operators, pauli-and-hadamard-operators, bell-basis, quantum-circuit, controlled-gates, complex-adjoint-map, unitary-map, spectral-theorem-for-hermitian-and-unitary, eigenvalue-over-a-field, polar-form, addition-law-of-complex-exponential, matrices-and-linear-maps-over-a-field, mathematical-induction]
proof: full
sources:
  - ref: barenco-elementary-gates
    loc: "6.1절, Lemma 6.1, Corollary 6.2, pp.14–15; 7.2절, Lemma 7.5, Corollary 7.6, p.21; 8절, p.28"
    checked: original
    note: "Lemma 6.1 은 제어 비트가 둘일 때, Lemma 7.5 는 여럿일 때 제곱이 U 인 V 로 제어 비트를 하나 줄이는 회로이다. Lemma 7.5 의 증명은 Lemma 6.1 과 비슷하다는 한 문장이고, 이 항목은 네 경우를 계산한다. 직관의 p + q − (p ⊕ q) = 2pq 는 Lemma 6.1 다음의 글(pp.14–15)에 있는 식과 같다. Corollary 6.2 는 제어 비트가 둘일 때 16 개의 게이트로 된다고 적는데, 이웃한 한 비트 게이트를 합치고 지워서 얻은 수이다. 이 항목의 상한은 합치지 않고 센 것이라 더 크다. Corollary 7.6 은 게이트 수가 비트 수의 제곱에 비례하는 회로를 적고, 이 항목은 그것을 다루지 않는다. p.15 는 토폴리 게이트의 역이 자기 자신이라고 적고, 첫째 확인 질문과 같은 내용이다. p.28 은 제어 비트가 모두 1 이 아닐 때 NOT 을 앞뒤에 쓴다고 적고, (2)와 '비트열 01 로 제어하기'가 같은 방법이다."
  - ref: watrous-quantum-information
    loc: "Lesson 2, Controlled-unitary operations, p.62; Lesson 6, Toffoli gates, pp.177–178"
    checked: original
    note: "두 곳 모두 토폴리 게이트를 두 번 제어된 NOT 으로 정한다. pp.177–178 은 토폴리 게이트가 (a, b, c) 를 (a, b, c ⊕ ab) 로 보낸다고 적고, 그림 6.8 에 H, T, T†, CNOT 으로 된 회로를 싣는다. 이 항목은 그 회로를 싣지 않고 다른 회로를 준다."
  - ref: de-wolf-quantum-computing
    loc: "1장 연습문제 6, p.11; 2.1.2절, p.14"
    checked: original
    note: "연습문제 6 은 제곱이 X 인 유니터리 행렬 하나를 성분으로 주고 왜 NOT 의 제곱근이라 불리는지 묻는다. '토폴리 게이트의 회로'의 V 가 이 행렬이다. p.14 는 토폴리 게이트를 앞의 두 비트가 모두 1 일 때 셋째 비트를 뒤집는 것으로 정한다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
레지스터, 큐비트, $\mathbb{Z}_2^k$, $e_x$, 작용소, $\mathsf{I}$는 [[quantum-register|레지스터와 상태공간]]의 것이고, $uv^*$는 [[rank-one-operators|두 벡터가 정하는 작용소와 직교사영]], $\otimes$와 묶음을 같게 보는 약속은 [[joint-register|합친 레지스터와 텐서곱]], 유니터리 사상은 [[unitary-map|유니터리 사상]]의 것이다. $\mathsf{X}$는 [[pauli-and-hadamard-operators|파울리 작용소와 아다마르 작용소]], $\mathsf{CNOT}$은 [[bell-basis|벨 기저]], 제어 게이트 $C(U)$는 [[controlled-gates|제어 게이트]]의 것이다. 자리에 놓은 작용소 $A_J$, 한 큐비트 게이트, 양자 회로, 크기, 회로가 정하는 작용소는 [[quantum-circuit|양자 회로와 게이트]]의 것이다.

**여러 큐비트로 제어하는 게이트.** $k$가 자연수, $c \in \mathbb{Z}_2^k$, $Y$가 레지스터이고 $U \in L(\mathbb{C}^Y, \mathbb{C}^Y)$가 유니터리 사상일 때
$$
C_c(U) = \mathsf{I} + e_ce_c^* \otimes (U - \mathsf{I})
$$
인 $C_c(U) \in L(\mathbb{C}^{\mathbb{Z}_2^k \times Y}, \mathbb{C}^{\mathbb{Z}_2^k \times Y})$를 비트열 $c$로 $U$를 **제어한 게이트**(multiply controlled gate)라 한다. $c$의 성분이 모두 $1$이면 $C_c(U)$를 $C^k(U)$로 쓴다. $C^2(\mathsf{X})$를 **토폴리 게이트**(Toffoli gate)라 한다.

다음이 성립한다. 아래에서 $k$는 자연수, $c \in \mathbb{Z}_2^k$, $Y$는 레지스터이고 $U, U' \in L(\mathbb{C}^Y, \mathbb{C}^Y)$는 유니터리 사상이다.

1. (값과 계산 규칙)
   - (i) 모든 $x \in \mathbb{Z}_2^k$와 $v \in \mathbb{C}^Y$에서 $C_c(U)(e_x \otimes v)$는 $x = c$이면 $e_x \otimes Uv$이고 $x \ne c$이면 $e_x \otimes v$이다. $L(\mathbb{C}^{\mathbb{Z}_2^k \times Y}, \mathbb{C}^{\mathbb{Z}_2^k \times Y})$에서 이것을 만족하는 원소는 $C_c(U)$ 하나뿐이다.
   - (ii) $C_c(U)$는 유니터리 사상이고 $C_c(\mathsf{I}) = \mathsf{I}$, $C_c(UU') = C_c(U)C_c(U')$, $C_c(U)^* = C_c(U^*)$이다.
   - (iii) $C^1(U) = C(U)$이고, $k \ge 2$이면 $C^k(U) = C\bigl(C^{k-1}(U)\bigr)$이다.
   - (iv) $x \in \mathbb{Z}_2^k$, $b \in \mathbb{Z}_2$이면 $C^k(\mathsf{X})e_{(x, b)} = e_{(x, b + x_1x_2 \cdots x_k)}$이다. 특히 토폴리 게이트는 $e_{(a, b, d)}$를 $e_{(a, b, d + ab)}$로 보낸다($a, b, d \in \mathbb{Z}_2$).
2. (제어하는 비트열을 바꾸기) $D_c \in L(\mathbb{C}^{\mathbb{Z}_2^k \times Y}, \mathbb{C}^{\mathbb{Z}_2^k \times Y})$를 $c_j = 0$인 $j$마다 $\mathsf{X}_{(j)}$를 한 번씩 곱한 것이라 하자($c_j = 0$인 $j$가 없으면 $\mathsf{I}$). $D_c^2 = \mathsf{I}$이고 $C_c(U) = D_c\,C^k(U)\,D_c$이다.
3. (유니터리의 제곱근) $X$가 레지스터이고 $T \in L(\mathbb{C}^X, \mathbb{C}^X)$가 유니터리 사상이면 $V^2 = T$인 유니터리 사상 $V \in L(\mathbb{C}^X, \mathbb{C}^X)$가 있다.
4. (제어 큐비트 하나 줄이기) $k \ge 2$이고 $V \in L(\mathbb{C}^Y, \mathbb{C}^Y)$가 $V^2 = U$인 유니터리 사상이라 하자. $k$ 큐비트와 $Y$를 합친 레지스터에서 자리 $1, \dots, k$를 큐비트, 자리 $k + 1$을 $Y$라 하고
   $$
   \begin{aligned}
   E &= C^{k-1}(\mathsf{X})_{(1, \dots, k)}, \\
   F &= C^{k-1}(V)_{(1, \dots, k-1, k+1)}
   \end{aligned}
   $$
   로 두면
   $$
   \begin{aligned}
   C^k(U) &= F\,E\,C(V^*)_{(k, k+1)} \\
   &\qquad E\,C(V)_{(k, k+1)}
   \end{aligned}
   $$
   이다.
5. (회로) $U$가 한 큐비트의 유니터리 사상이고 $n$이 $n \ge k + 1$인 자연수이며 $J : \{1, \dots, k + 1\} \to \{1, \dots, n\}$이 단사라 하자. $z$를 $c_j = 0$인 $j$의 개수라 하자. $\mathsf{CNOT}$과 한 큐비트 게이트로 된 $n$ 큐비트의 양자 회로로서, 크기가 $4 \cdot 3^k - 6 + 2z$ 이하이고 $C_c(U)_J$를 정하는 것이 있다. 특히 $C^k(U)$를 정하는 크기가 $4 \cdot 3^k - 6$ 이하인 $k + 1$ 큐비트의 그런 회로가 있다.
:::

:::english
Registers, qubits, $\mathbb{Z}_2^k$, $e_x$ and $\mathsf{I}$ are as in the entry on registers, $uv^*$ as in the entry on rank-one operators, $\otimes$ and the convention on groupings as in the entry on joint registers, $\mathsf{X}$ as in the entry on Pauli operators, $\mathsf{CNOT}$ as in the entry on the Bell basis, and $C(U)$ as in the entry on controlled gates. Placed operators $A_J$, one-qubit gates, circuits, size and the operator defined by a circuit are as in the entry on quantum circuits.

**Multiply controlled gates.** For a natural number $k$, $c \in \mathbb{Z}_2^k$, a register $Y$ and a unitary map $U \in L(\mathbb{C}^Y, \mathbb{C}^Y)$, the operator $C_c(U) = \mathsf{I} + e_ce_c^* \otimes (U - \mathsf{I})$ on $\mathbb{C}^{\mathbb{Z}_2^k \times Y}$ is **$U$ controlled by the bit string $c$**. If all components of $c$ are $1$, it is written $C^k(U)$. The operator $C^2(\mathsf{X})$ is the **Toffoli gate**.

Let $k$ be a natural number, $c \in \mathbb{Z}_2^k$, $Y$ a register and $U, U' \in L(\mathbb{C}^Y, \mathbb{C}^Y)$ unitary maps.

1. (Values and rules)
   - (i) For $x \in \mathbb{Z}_2^k$ and $v \in \mathbb{C}^Y$, $C_c(U)(e_x \otimes v)$ is $e_x \otimes Uv$ if $x = c$ and $e_x \otimes v$ if $x \ne c$. $C_c(U)$ is the only operator with this property.
   - (ii) $C_c(U)$ is unitary, $C_c(\mathsf{I}) = \mathsf{I}$, $C_c(UU') = C_c(U)C_c(U')$ and $C_c(U)^* = C_c(U^*)$.
   - (iii) $C^1(U) = C(U)$, and $C^k(U) = C\bigl(C^{k-1}(U)\bigr)$ if $k \ge 2$.
   - (iv) For $x \in \mathbb{Z}_2^k$ and $b \in \mathbb{Z}_2$, $C^k(\mathsf{X})e_{(x, b)} = e_{(x, b + x_1x_2 \cdots x_k)}$. In particular the Toffoli gate sends $e_{(a, b, d)}$ to $e_{(a, b, d + ab)}$ for $a, b, d \in \mathbb{Z}_2$.
2. (Changing the controlling bit string) Let $D_c$ be the product of one $\mathsf{X}_{(j)}$ for each $j$ with $c_j = 0$ ($\mathsf{I}$ if there is no such $j$). Then $D_c^2 = \mathsf{I}$ and $C_c(U) = D_c\,C^k(U)\,D_c$.
3. (Square roots of unitaries) If $X$ is a register and $T \in L(\mathbb{C}^X, \mathbb{C}^X)$ is unitary, there is a unitary map $V \in L(\mathbb{C}^X, \mathbb{C}^X)$ with $V^2 = T$.
4. (Removing one control) Let $k \ge 2$ and let $V \in L(\mathbb{C}^Y, \mathbb{C}^Y)$ be unitary with $V^2 = U$. In the joint register of $k$ qubits (positions $1, \dots, k$) and $Y$ (position $k + 1$) put $E = C^{k-1}(\mathsf{X})_{(1, \dots, k)}$ and $F = C^{k-1}(V)_{(1, \dots, k-1, k+1)}$. Then $C^k(U) = F\,E\,C(V^*)_{(k, k+1)}\,E\,C(V)_{(k, k+1)}$.
5. (Circuits) Let $U$ be a one-qubit unitary map, $n \ge k + 1$ a natural number, $J : \{1, \dots, k + 1\} \to \{1, \dots, n\}$ an injection, and $z$ the number of $j$ with $c_j = 0$. There is a quantum circuit on $n$ qubits of $\mathsf{CNOT}$ and one-qubit gates, of size at most $4 \cdot 3^k - 6 + 2z$, that defines $C_c(U)_J$. In particular $C^k(U)$ is defined by such a circuit on $k + 1$ qubits of size at most $4 \cdot 3^k - 6$.
:::

## 직관

금고에 자물쇠가 $k$개 있고 모두 열려야 $U$가 작동한다고 생각하면 됩니다. 비트열 $c$는 각 자물쇠가 어느 쪽일 때 열린 것으로 치는지를 정합니다. 한쪽 방향만 다룰 수 있어도, 앞뒤로 $\mathsf{X}$를 써서 자물쇠의 방향을 뒤집으면 모든 $c$를 다룰 수 있습니다.

제어 큐비트를 하나 줄이는 방법은 "반씩 나누어 쓰기"입니다. $V$는 $U$의 절반입니다. $V$를 쓸 기회를 세 번 둡니다. 처음은 마지막 제어 비트가 $1$일 때 $V$, 다음은 다른 제어 비트들의 판정과 마지막 제어 비트가 어긋날 때 $V^*$, 끝은 다른 제어 비트들이 모두 $1$일 때 $V$입니다. 둘 다 참일 때만 $V$가 두 번 쌓여 $U$가 되고, 하나만 참이면 $V$와 $V^*$가 지워집니다. 비트로 말하면 정수로 읽은 $p$, $q$에서 $p + q - (p \oplus q) = 2pq$라는 것입니다. 여기서 $p \oplus q$는 둘 가운데 하나만 $1$일 때 $1$인 수입니다.

상한 $4 \cdot 3^k - 6$은 $k$가 하나 늘 때마다 약 세 배가 됩니다. 이 항목의 목적은 유한한 회로가 있음을 보이고 그 크기를 세는 것이며, 가장 짧은 회로를 찾는 것이 아닙니다.

## 증명

:::idea
제어 비트가 모두 기준 기저의 값일 때만 확인하면 된다. (4)는 앞의 $k - 1$개의 제어 비트가 모두 $1$인지와 $k$번째 제어 비트에 따라 네 경우로 나눈다. (5)는 (4)를 되풀이하고 크기의 점화식을 푼다.
:::

:::hint
유니터리 사상은 고유벡터의 정규직교 기저를 갖는다. 고윳값마다 제곱근을 하나 정하면 $V$가 나온다.
:::

:::hint
크기의 상한을 $s_k$로 쓰면 $s_1 = 6$, $s_k = 3s_{k-1} + 12$이다.
:::

:::proof
이 증명에서 레지스터와 상태공간을 **R**, 합친 레지스터와 텐서곱을 **D**, 양자 회로와 게이트를 **Q** 로 줄여 쓴다.

**(1)** (i) $e_ce_c^*e_x = e_x(c)\,e_c$는 $x = c$이면 $e_x$, 아니면 $0$이다. D 의 (2)의 (i)에 의해 $C_c(U)(e_x \otimes v)$는 $x = c$이면 $e_x \otimes v + e_x \otimes (Uv - v) = e_x \otimes Uv$이고 아니면 $e_x \otimes v$이다. $e_{(x, y)} = e_x \otimes e_y$이므로 유일성이 나온다.

(ii) (i)에 의해 $C_c(U)C_c(U')$은 $e_c \otimes v$를 $e_c \otimes UU'v$로 보내고 $x \ne c$이면 $e_x \otimes v$를 그대로 둔다. (i)의 유일성에 의해 이것은 $C_c(UU')$이다. $C_c(\mathsf{I}) = \mathsf{I}$는 정의에서 나온다. [[complex-adjoint-map|복소 내적공간 사이의 수반사상]]의 (3)과 D 의 (2)의 (iv), $e_ce_c^*$가 자기수반이라는 것(두 벡터가 정하는 작용소와 직교사영의 (1))에 의해 $C_c(U)^* = \mathsf{I} + e_ce_c^* \otimes (U^* - \mathsf{I}) = C_c(U^*)$이다. 따라서 $C_c(U)^*C_c(U) = C_c(U^*U) = \mathsf{I}$이고 유니터리 사상의 (5)에 의해 $C_c(U)$는 유니터리 사상이다.

(iii) $k = 1$이면 (i)과 제어 게이트의 (1)의 값이 같다. $k \ge 2$이고 $x \in \mathbb{Z}_2^k$를 $(x_1, x')$, $x' \in \mathbb{Z}_2^{k-1}$로 보면 $e_x \otimes v = e_{x_1} \otimes (e_{x'} \otimes v)$이다. $C(C^{k-1}(U))$는 $x_1 = 0$이면 이것을 그대로 두고, $x_1 = 1$이면 뒤의 인자에 $C^{k-1}(U)$를 쓴다. 곧 $x_1 = 1$이고 $x'$의 성분이 모두 $1$일 때만 $v$를 $Uv$로 바꾼다. (i)의 유일성에 의해 이것은 $C^k(U)$이다.

(iv) $\mathbb{Z}_2$에서 $x_1 \cdots x_k$는 모든 $x_j$가 $1$이면 $1$, 아니면 $0$이다. $\mathsf{X}e_b = e_{b+1}$이므로 (i)에서 나온다.

**(2)** Q 의 (4)에 의해 서로 다른 자리의 $\mathsf{X}_{(j)}$는 교환하므로 $D_c$는 곱하는 순서에 따라 달라지지 않고, $\mathsf{X}^2 = \mathsf{I}$이므로 $D_c^2 = \mathsf{I}$이다. $\mathbf{1} \in \mathbb{Z}_2^k$를 성분이 모두 $1$인 원소라 하면 $D_c(e_x \otimes v) = e_{x + c + \mathbf{1}} \otimes v$이다. $c_j = 0$이면 $x_j$를 $x_j + 1$로 바꾸고 $c_j = 1$이면 $x_j$를 그대로 두기 때문이다(덧셈은 성분마다 한다). $x + c + \mathbf{1} = \mathbf{1}$인 것은 정확히 $x = c$일 때이므로, $D_c\,C^k(U)\,D_c$는 $x = c$이면 $e_x \otimes v$를 $e_x \otimes Uv$로 보내고 아니면 그대로 둔다. (1)의 (i)의 유일성에 의해 이것은 $C_c(U)$이다.

**(3)** [[spectral-theorem-for-hermitian-and-unitary|에르미트 사상과 유니터리 사상의 스펙트럼 정리]]의 (2)에 의해 $T$의 고유벡터로 된 $\mathbb{C}^X$의 정규직교 기저 $b_1, \dots, b_m$이 있고, $Tb_a = \lambda_ab_a$로 쓰면 $|\lambda_a| = 1$이다($m = |X|$). [[polar-form|극형식과 편각]]의 (1)에 의해 $\lambda_a = \exp(i\theta_a)$인 $\theta_a \in [0, 2\pi)$가 정확히 하나 있다. $\mu_a = \exp(i\theta_a/2)$로 두면 [[addition-law-of-complex-exponential|복소 지수함수의 덧셈 법칙]]의 (1), (5)에 의해 $\mu_a^2 = \lambda_a$이고 $|\mu_a| = 1$이다. $(\mu_ab_a)_{1 \le a \le m}$은 정규직교 족이므로 R 의 (3)의 (iii)에 의해 모든 $a$에서 $Vb_a = \mu_ab_a$인 유니터리 사상 $V$가 있다. $V^2b_a = \mu_a^2b_a = Tb_a$이므로 같은 번호의 유일성에 의해 $V^2 = T$이다.

**(4)** $x \in \mathbb{Z}_2^k$를 $(p, q)$, $p \in \mathbb{Z}_2^{k-1}$, $q \in \mathbb{Z}_2$로 보고 $\varepsilon = p_1 \cdots p_{k-1} \in \mathbb{Z}_2$로 둔다. Q 의 (1)의 (i)과 (1)에 의해, $V^0 = \mathsf{I}$, $V^1 = V$ 등으로 쓰면 모든 $v \in \mathbb{C}^Y$에서
$$
\begin{aligned}
E(e_p \otimes e_q \otimes v) &= e_p \otimes e_{q + \varepsilon} \otimes v, \\
F(e_p \otimes e_q \otimes v) &= e_p \otimes e_q \otimes V^{\varepsilon}v
\end{aligned}
$$
이고, $C(V)_{(k, k+1)}$은 $e_p \otimes e_q \otimes v$를 $e_p \otimes e_q \otimes V^qv$로 보내며 $C(V^*)_{(k, k+1)}$도 $V$를 $V^*$로 바꾸면 그렇다. 여기서 지수 $\varepsilon$, $q$, $q + \varepsilon$은 $\mathbb{Z}_2$의 원소 $0$, $1$을 정수 $0$, $1$로 읽은 것이다. 따라서 오른쪽은 $e_p \otimes e_q \otimes v$를
$$
e_p \otimes e_{q + \varepsilon + \varepsilon} \otimes V^{\varepsilon}(V^*)^{q + \varepsilon}V^qv
$$
로 보낸다. $\varepsilon + \varepsilon = 0$이므로 $k$번째 큐비트는 $e_q$로 돌아온다. 마지막 인자는 다음과 같다.

- $\varepsilon = 0$, $q = 0$이면 $v$이다.
- $\varepsilon = 0$, $q = 1$이면 $V^*Vv = v$이다.
- $\varepsilon = 1$, $q = 0$이면 $VV^*v = v$이다.
- $\varepsilon = 1$, $q = 1$이면 $q + \varepsilon = 0$이므로 $VVv = Uv$이다.

$\varepsilon = q = 1$인 것은 정확히 $x$의 성분이 모두 $1$일 때이므로 (1)의 (i)의 유일성에 의해 오른쪽은 $C^k(U)$이다. $VV^* = \mathsf{I}$는 R 의 (3)의 (ii)이다.

**(5)** $s_k = 4 \cdot 3^k - 6$으로 둔다. $s_1 = 6$이고 $k \ge 2$이면 $3s_{k-1} + 12 = 4 \cdot 3^k - 18 + 12 = s_k$이다. 먼저 $k$에 대한 [[mathematical-induction|수학적 귀납법]]으로, 모든 한 큐비트의 유니터리 사상 $U$에 대하여 $C^k(U)$를 정하는 크기가 $s_k$ 이하인 $\mathsf{CNOT}$과 한 큐비트 게이트의 회로가 있음을 보인다. $k = 1$이면 제어 게이트의 (5)이다. $k \ge 2$이면 (3)에 의해 $V^2 = U$인 한 큐비트의 유니터리 사상 $V$가 있고, (4)에 의해 $C^k(U)$는 크기가 $5$인 회로
$$
\begin{aligned}
\bigl(&(C(V), (k, k+1)), \\
&(C^{k-1}(\mathsf{X}), (1, \dots, k)), \\
&(C(V^*), (k, k+1)), \\
&(C^{k-1}(\mathsf{X}), (1, \dots, k)), \\
&(C^{k-1}(V), (1, \dots, k-1, k+1))\bigr)
\end{aligned}
$$
가 정하는 작용소이다. 제어 게이트의 (5)에 의해 $C(V)$와 $C(V^*)$는 각각 크기가 $6$인 회로로, 귀납 가정에 의해 $C^{k-1}(\mathsf{X})$와 $C^{k-1}(V)$는 각각 크기가 $s_{k-1}$ 이하인 회로로 정해진다. Q 의 (6)의 (iv)에 의해 게이트를 이 회로들로 바꾸면 크기가 $3s_{k-1} + 12 = s_k$ 이하인 회로를 얻는다.

(2)의 $D_c$는 크기가 $z$인 한 큐비트 게이트의 회로가 정하므로, Q 의 (6)의 (i)에 의해 $C_c(U)$는 크기가 $s_k + 2z$ 이하인 $k + 1$ 큐비트의 회로가 정한다. Q 의 (6)의 (iii)에 의해 이 회로를 자리 $J$에 놓으면 $C_c(U)_J$를 정하는 같은 크기의 $n$ 큐비트의 회로가 된다.
:::

## 예시와 반례

:::example[토폴리 게이트의 회로]
$\mathsf{X}$의 제곱근을 하나 잡겠습니다. $\mathsf{S}^2 = \mathsf{Z}$이고 $\mathsf{H}\mathsf{Z}\mathsf{H} = \mathsf{X}$이므로 $V = \mathsf{H}\mathsf{S}\mathsf{H}$는 유니터리 사상이고 $V^2 = \mathsf{X}$입니다. (4)에서 $k = 2$로 두면 $C^1(\mathsf{X}) = \mathsf{CNOT}$이므로
$$
\begin{aligned}
C^2(\mathsf{X}) &= C(V)_{(1, 3)}\,\mathsf{CNOT}_{(1, 2)} \\
&\qquad C(V^*)_{(2, 3)}\,\mathsf{CNOT}_{(1, 2)} \\
&\qquad C(V)_{(2, 3)}
\end{aligned}
$$
입니다. $C(V)$와 $C(V^*)$를 크기가 $6$인 회로로 바꾸면 크기가 $3 \cdot 6 + 2 = 20$인 회로가 됩니다. (5)의 상한은 $k = 2$에서 $30$인데, 이 경우에는 $C^1(\mathsf{X})$가 이미 게이트 하나여서 더 적게 듭니다.
:::

:::example[비트열 01 로 제어하기]
$c = 01$이면 $D_c = \mathsf{X}_{(1)}$이고
$$
C_{01}(U) = \mathsf{X}_{(1)}\,C^2(U)\,\mathsf{X}_{(1)}
$$
입니다. $e_{01} \otimes v$는 $e_{11} \otimes v$, $e_{11} \otimes Uv$, $e_{01} \otimes Uv$로 옮겨 가고, $e_{11} \otimes v$는 $e_{01} \otimes v$가 되어 $C^2(U)$를 그대로 지난 뒤 $e_{11} \otimes v$로 돌아옵니다.
:::

:::counterexample[제곱근은 하나가 아니다]
$V^2 = \mathsf{I}$인 유니터리 사상은 $\mathsf{I}$ 말고도 $-\mathsf{I}$, $\mathsf{X}$, $\mathsf{Z}$, $\mathsf{H}$ 등이 있습니다. (3)은 하나가 있다는 것만 말하고, (4)는 그 가운데 어느 것에서도 성립합니다. $U = \mathsf{I}$이고 $V = \mathsf{Z}$일 때도 (4)의 오른쪽은 $\mathsf{I}$입니다.
:::

:::counterexample[가운데의 $V^*$를 $V$로 바꾼 경우]
(4)의 식에서 $C(V^*)$를 $C(V)$로 바꾸면, $\varepsilon = 0$이고 $q = 1$일 때 마지막 인자가 $V^2v = Uv$가 됩니다. $U \ne \mathsf{I}$이면 이것은 $C^k(U)$가 아닙니다.
:::

## 확인 질문

:::check[토폴리 게이트의 역은 무엇일까요?]
자기 자신입니다. (1)의 (ii)에 의해 $C^2(\mathsf{X})C^2(\mathsf{X}) = C^2(\mathsf{X}^2) = C^2(\mathsf{I}) = \mathsf{I}$입니다.
:::

:::check[$k$ 큐비트에서 성분이 모두 $1$인 $x$의 $e_x$에만 $-1$을 곱하는 작용소는 $k \ge 2$일 때 무엇일까요?]
$C^{k-1}(\mathsf{Z})$입니다. 앞의 $k - 1$개의 성분이 모두 $1$일 때만 마지막 큐비트에 $\mathsf{Z}$를 쓰고, $\mathsf{Z}$는 $e_1$에만 $-1$을 곱하기 때문입니다. (5)에 의해 작업 큐비트 없이 $\mathsf{CNOT}$과 한 큐비트 게이트로 만들 수 있습니다.
:::
