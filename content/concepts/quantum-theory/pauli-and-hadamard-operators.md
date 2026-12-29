---
title: 파울리 작용소와 아다마르 작용소
title_en: Pauli Operators and the Hadamard Operator
aliases: [Pauli operators, Pauli matrices, 파울리 행렬, Hadamard operator, 아다마르 게이트, 위상 게이트, T 게이트, S 게이트]
kind: definition
field: quantum-theory
msc: ["81P68", "15A30"]
level: undergrad
summary: "큐비트의 상태공간 위의 작용소 𝖷, 𝖸, 𝖹, 𝖧, 𝖲, 𝖳 를 기준이 되는 두 벡터에서의 값으로 정한다. 파울리 작용소의 곱셈표와 아다마르 작용소로 감싼 곱을 계산하고, 𝖨, 𝖷, 𝖸, 𝖹 가 큐비트 위의 작용소 전체의 기저임을 대각합으로 증명한다."
requires: [quantum-register, rank-one-operators, matrices-and-linear-maps-over-a-field, complex-adjoint-map, complex-self-adjoint-map, unitary-map, trace-of-linear-map-over-a-field, basis-over-a-field, complex-conjugate, complex-exponential-function, trigonometric-values-and-pi-estimates]
proof: full
sources:
  - ref: watrous-quantum-information
    loc: "Lesson 1, Examples of unitary operations on qubits, pp.19–22; Lesson 3, Irrelevance of global phases, pp.86–87; Lesson 14, Properties of Pauli matrices, p.402"
    checked: original
    note: "pp.19–20 은 파울리 행렬, 아다마르 행렬, 위상 연산 S, T 를 행렬로 정하고, X 와 Z 의 기준 벡터에서의 값을 적는다. p.402 는 파울리 행렬이 유니터리이고 에르미트이며 항등행렬이 아닌 서로 다른 둘이 반교환한다는 것과 곱셈 규칙 XY = iZ, YZ = iX, ZX = iY 를 적는다. (1), (2)와 같은 내용이다. p.21 과 pp.86–87 은 기준 측정의 확률이 같은 |+⟩ 와 |−⟩ 를 아다마르 행렬을 쓴 뒤의 기준 측정으로 구별한다. 예시 '기준 측정에 보이지 않던 부호를 보이게 하기'와 같은 계산이다."
  - ref: de-wolf-quantum-computing
    loc: "부록 A.9, p.198; 1.4절 Elementary gates, p.9; 1장 연습문제 3, p.11; 17.3절 Magic square game, p.149; 20.2절 Clifford circuits, Figure 20.1, p.174"
    checked: original
    note: "부록 A.9 는 Y = iXZ, 서로 다른 두 파울리 행렬의 곱의 대각합이 0 이라는 것, 네 행렬이 정규화한 내적에 관하여 정규직교여서 모든 2 × 2 행렬이 그 일차결합이라는 것, 에르미트 행렬이면 계수가 실수라는 것을 적는다. (4)와 같은 내용이다. 이 항목은 네 작용소가 생성한다는 것을 차원을 세지 않고 식으로 보인다. p.9 는 위상 게이트와 T 게이트, 아다마르 변환을 정한다. 1장 연습문제 3 은 HXH = Z 를 보이라고 한다. (3)의 한 식이다. p.149 는 X = iZY, Y = iXZ, Z = iYX 를 적는다. (2)와 같은 내용이다. Figure 20.1 은 아다마르 행렬로 감쌀 때 X 와 Z 가 서로 바뀌고 Y 가 −Y 가 된다고 적는다. (3)의 세 식이다."
  - ref: gottesman-quantum-error-correction
    loc: "2.1절, Table 1, pp.3–4"
    checked: original
    note: "Table 1 은 I, X, Y, Z 를 행렬과 기준 벡터에서의 값으로 정하고 Y = iXZ 라고 적는다. p.3 은 X, Y, Z 가 둘씩 반교환한다고, p.4 는 네 행렬이 2 × 2 행렬의 공간을 생성한다고 적는다. (2), (4)와 이어진다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
큐비트, 레지스터 $\mathbb{Z}_2 = \{0, 1\}$의 상태공간 $\mathbb{C}^{\mathbb{Z}_2}$, $e_0$, $e_1$, 작용소의 합성의 줄임 $ST$, 항등사상 $\mathsf{I}$, 성분 $T(y, x)$는 [[quantum-register|레지스터와 상태공간]]의 것이다. $L(V, V)$와 그 연산은 [[matrices-and-linear-maps-over-a-field|체 위의 행렬과 선형사상]], 수반사상 $T^*$는 [[complex-adjoint-map|복소 내적공간 사이의 수반사상]], 자기수반은 [[complex-self-adjoint-map|복소 자기수반사상과 에르미트 행렬]], 유니터리 사상은 [[unitary-map|유니터리 사상]], 대각합 $\operatorname{tr}$은 [[trace-of-linear-map-over-a-field|체 위의 선형사상의 대각합]], 기저는 [[basis-over-a-field|체 위의 기저와 좌표]]의 것이다. 허수단위는 $i$이고 항등사상은 $\mathsf{I}$이다. 이 항목의 작용소는 모두 $L(\mathbb{C}^{\mathbb{Z}_2}, \mathbb{C}^{\mathbb{Z}_2})$의 원소이다. 자연수 $n$에 대하여 $T^n$은 $T$를 $n$번 합성한 것이다.

**작용소의 정의.** $\zeta = \tfrac{1}{\sqrt{2}}(1 + i)$로 둔다. 레지스터와 상태공간의 (3)의 (iii)에 의해 다음 값을 갖는 작용소 $\mathsf{X}$, $\mathsf{Y}$, $\mathsf{Z}$, $\mathsf{S}$, $\mathsf{T}$, $\mathsf{H}$가 하나씩 정해진다.
$$
\begin{aligned}
\mathsf{X}e_0 &= e_1, & \mathsf{X}e_1 &= e_0, \\
\mathsf{Y}e_0 &= ie_1, & \mathsf{Y}e_1 &= -ie_0, \\
\mathsf{Z}e_0 &= e_0, & \mathsf{Z}e_1 &= -e_1, \\
\mathsf{S}e_0 &= e_0, & \mathsf{S}e_1 &= ie_1, \\
\mathsf{T}e_0 &= e_0, & \mathsf{T}e_1 &= \zeta e_1,
\end{aligned}
$$
$$
\begin{aligned}
\mathsf{H}e_0 &= \tfrac{1}{\sqrt{2}}(e_0 + e_1), \\
\mathsf{H}e_1 &= \tfrac{1}{\sqrt{2}}(e_0 - e_1)
\end{aligned}
$$
$\mathsf{X}$, $\mathsf{Y}$, $\mathsf{Z}$를 **파울리 작용소**(Pauli operator), $\mathsf{H}$를 **아다마르 작용소**(Hadamard operator)라 한다. $(y, x)$ 성분을 $y$행 $x$열에 놓고 행과 열을 $0$, $1$의 차례로 적으면 다음과 같다.
$$
\begin{aligned}
\mathsf{X} &: \begin{pmatrix} 0 & 1 \\ 1 & 0 \end{pmatrix}, & \mathsf{Y} &: \begin{pmatrix} 0 & -i \\ i & 0 \end{pmatrix}, \\
\mathsf{Z} &: \begin{pmatrix} 1 & 0 \\ 0 & -1 \end{pmatrix}, & \mathsf{H} &: \tfrac{1}{\sqrt{2}} \begin{pmatrix} 1 & 1 \\ 1 & -1 \end{pmatrix}, \\
\mathsf{S} &: \begin{pmatrix} 1 & 0 \\ 0 & i \end{pmatrix}, & \mathsf{T} &: \begin{pmatrix} 1 & 0 \\ 0 & \zeta \end{pmatrix}
\end{aligned}
$$

다음이 성립한다.

1. (자기수반과 유니터리) $\mathsf{X}$, $\mathsf{Y}$, $\mathsf{Z}$, $\mathsf{H}$는 자기수반인 유니터리 사상이고 $\mathsf{X}^2 = \mathsf{Y}^2 = \mathsf{Z}^2 = \mathsf{H}^2 = \mathsf{I}$이다. $\mathsf{S}$와 $\mathsf{T}$는 유니터리 사상이다.
2. (파울리 작용소의 곱) $\mathsf{Y} = i\,\mathsf{X}\mathsf{Z}$이고
   $$
   \begin{aligned}
   \mathsf{X}\mathsf{Y} &= i\,\mathsf{Z} = -\mathsf{Y}\mathsf{X}, \\
   \mathsf{Y}\mathsf{Z} &= i\,\mathsf{X} = -\mathsf{Z}\mathsf{Y}, \\
   \mathsf{Z}\mathsf{X} &= i\,\mathsf{Y} = -\mathsf{X}\mathsf{Z}
   \end{aligned}
   $$
   이다. 곧 서로 다른 두 파울리 작용소 $P$, $Q$에서 $PQ = -QP$이다.
3. (아다마르 작용소로 감싸기) $\mathsf{H} = \tfrac{1}{\sqrt{2}}(\mathsf{X} + \mathsf{Z})$이고 $\mathsf{H}\mathsf{X}\mathsf{H} = \mathsf{Z}$, $\mathsf{H}\mathsf{Z}\mathsf{H} = \mathsf{X}$, $\mathsf{H}\mathsf{Y}\mathsf{H} = -\mathsf{Y}$이다.
4. (작용소의 기저) $P, Q \in \{\mathsf{I}, \mathsf{X}, \mathsf{Y}, \mathsf{Z}\}$이면 $\operatorname{tr}(P^*Q)$는 $P = Q$일 때 $2$이고 $P \ne Q$일 때 $0$이다. 특히 $\operatorname{tr} \mathsf{X} = \operatorname{tr} \mathsf{Y} = \operatorname{tr} \mathsf{Z} = 0$이다. 열 $\mathsf{I}, \mathsf{X}, \mathsf{Y}, \mathsf{Z}$는 $L(\mathbb{C}^{\mathbb{Z}_2}, \mathbb{C}^{\mathbb{Z}_2})$의 기저이다. 곧 모든 작용소 $T$는 복소수 $a$, $b$, $c$, $d$로
   $$
   T = a\,\mathsf{I} + b\,\mathsf{X} + c\,\mathsf{Y} + d\,\mathsf{Z}
   $$
   와 같이 꼭 한 가지로 쓰이고, 그 계수는
   $$
   \begin{aligned}
   a &= \tfrac{1}{2}\operatorname{tr} T, & b &= \tfrac{1}{2}\operatorname{tr}(\mathsf{X}T), \\
   c &= \tfrac{1}{2}\operatorname{tr}(\mathsf{Y}T), & d &= \tfrac{1}{2}\operatorname{tr}(\mathsf{Z}T)
   \end{aligned}
   $$
   이다. $T$가 자기수반인 것은 정확히 $a$, $b$, $c$, $d$가 모두 실수일 때이다.
5. (위상을 곱하는 작용소) $\zeta = \exp(i\pi/4)$이고 $\zeta^2 = i$, $\zeta^4 = -1$, $\zeta^8 = 1$, $|\zeta| = 1$이다. $\mathsf{T}^2 = \mathsf{S}$, $\mathsf{S}^2 = \mathsf{Z}$, $\mathsf{T}^4 = \mathsf{Z}$, $\mathsf{T}^8 = \mathsf{I}$이고 $\mathsf{T}^{-1} = \mathsf{T}^* = \mathsf{T}^7$, $\mathsf{S}^{-1} = \mathsf{S}^* = \mathsf{S}^3$이다.
:::

:::english
Qubits, the state space $\mathbb{C}^{\mathbb{Z}_2}$, $e_0$, $e_1$, $ST$, $\mathsf{I}$ and the entries $T(y, x)$ are as in the entry on registers and state spaces. The imaginary unit is $i$ and the identity is $\mathsf{I}$. All operators here belong to $L(\mathbb{C}^{\mathbb{Z}_2}, \mathbb{C}^{\mathbb{Z}_2})$, and $T^n$ is the $n$-fold composite of $T$.

**The operators.** Put $\zeta = \tfrac{1}{\sqrt{2}}(1 + i)$. The operators $\mathsf{X}$, $\mathsf{Y}$, $\mathsf{Z}$, $\mathsf{H}$, $\mathsf{S}$, $\mathsf{T}$ are the ones with the values at $e_0$ and $e_1$ displayed above. $\mathsf{X}$, $\mathsf{Y}$, $\mathsf{Z}$ are the **Pauli operators** and $\mathsf{H}$ is the **Hadamard operator**. The displayed matrices have the entry $(y, x)$ in row $y$ and column $x$, with rows and columns in the order $0$, $1$.

1. (Self-adjoint and unitary) $\mathsf{X}$, $\mathsf{Y}$, $\mathsf{Z}$, $\mathsf{H}$ are self-adjoint unitary maps, and $\mathsf{X}^2 = \mathsf{Y}^2 = \mathsf{Z}^2 = \mathsf{H}^2 = \mathsf{I}$. The maps $\mathsf{S}$ and $\mathsf{T}$ are unitary.
2. (Products of Pauli operators) $\mathsf{Y} = i\,\mathsf{X}\mathsf{Z}$, and $\mathsf{X}\mathsf{Y} = i\,\mathsf{Z} = -\mathsf{Y}\mathsf{X}$, $\mathsf{Y}\mathsf{Z} = i\,\mathsf{X} = -\mathsf{Z}\mathsf{Y}$, $\mathsf{Z}\mathsf{X} = i\,\mathsf{Y} = -\mathsf{X}\mathsf{Z}$. So $PQ = -QP$ for two different Pauli operators $P$, $Q$.
3. (Conjugation by the Hadamard operator) $\mathsf{H} = \tfrac{1}{\sqrt{2}}(\mathsf{X} + \mathsf{Z})$, and $\mathsf{H}\mathsf{X}\mathsf{H} = \mathsf{Z}$, $\mathsf{H}\mathsf{Z}\mathsf{H} = \mathsf{X}$, $\mathsf{H}\mathsf{Y}\mathsf{H} = -\mathsf{Y}$.
4. (A basis of the operators) For $P, Q \in \{\mathsf{I}, \mathsf{X}, \mathsf{Y}, \mathsf{Z}\}$, $\operatorname{tr}(P^*Q)$ is $2$ if $P = Q$ and $0$ if $P \ne Q$. In particular $\operatorname{tr} \mathsf{X} = \operatorname{tr} \mathsf{Y} = \operatorname{tr} \mathsf{Z} = 0$. The sequence $\mathsf{I}, \mathsf{X}, \mathsf{Y}, \mathsf{Z}$ is a basis of $L(\mathbb{C}^{\mathbb{Z}_2}, \mathbb{C}^{\mathbb{Z}_2})$: every operator $T$ is $a\,\mathsf{I} + b\,\mathsf{X} + c\,\mathsf{Y} + d\,\mathsf{Z}$ for exactly one choice of complex numbers $a$, $b$, $c$, $d$, namely $a = \tfrac{1}{2}\operatorname{tr} T$, $b = \tfrac{1}{2}\operatorname{tr}(\mathsf{X}T)$, $c = \tfrac{1}{2}\operatorname{tr}(\mathsf{Y}T)$, $d = \tfrac{1}{2}\operatorname{tr}(\mathsf{Z}T)$. The operator $T$ is self-adjoint exactly when $a$, $b$, $c$, $d$ are all real.
5. (Operators multiplying by a phase) $\zeta = \exp(i\pi/4)$, $\zeta^2 = i$, $\zeta^4 = -1$, $\zeta^8 = 1$ and $|\zeta| = 1$. Moreover $\mathsf{T}^2 = \mathsf{S}$, $\mathsf{S}^2 = \mathsf{Z}$, $\mathsf{T}^4 = \mathsf{Z}$, $\mathsf{T}^8 = \mathsf{I}$, $\mathsf{T}^{-1} = \mathsf{T}^* = \mathsf{T}^7$ and $\mathsf{S}^{-1} = \mathsf{S}^* = \mathsf{S}^3$.
:::

## 직관

$\mathsf{X}$는 두 자리 $0$과 $1$을 맞바꾸고, $\mathsf{Z}$는 자리 $1$에 적힌 수의 부호만 바꿉니다. 부호를 바꾸어도 기준 측정의 확률은 그대로이므로 $\mathsf{Z}$가 한 일은 기준 측정만으로는 보이지 않습니다. $\mathsf{Y}$는 둘을 이어서 한 것에 $i$를 곱한 것입니다. $i$를 곱하는 까닭은 $\mathsf{X}\mathsf{Z}$가 자기수반이 아니기 때문입니다.

$\mathsf{H}$는 두 관점을 바꾸어 줍니다. $\mathsf{H}$로 감싸면 자리를 맞바꾸는 일과 부호를 바꾸는 일이 서로 바뀝니다. 그래서 기준 측정에 보이지 않던 부호의 차이가 $\mathsf{H}$를 쓴 뒤에는 보일 수 있습니다.

(4)는 $2 \times 2$ 복소 행렬을 네 수로 적는 다른 방법입니다. 성분 네 개를 적는 대신 $\mathsf{I}$, $\mathsf{X}$, $\mathsf{Y}$, $\mathsf{Z}$의 계수를 적습니다. 대각합 $\operatorname{tr}(P^*Q)$가 내적처럼 움직여서, 계수를 하나씩 따로 읽어 낼 수 있습니다. 자기수반인 작용소는 실수 네 개로 적힙니다.

$\mathsf{Z}$, $\mathsf{S}$, $\mathsf{T}$는 모두 $e_1$에만 절댓값 $1$인 수를 곱합니다. 곱하는 수는 차례로 $-1$, $i$, $\zeta$이고, 뒤의 것을 두 번 쓰면 앞의 것이 됩니다.

## 증명

:::idea
모두 $e_0$과 $e_1$에서의 값을 비교하면 된다. 다만 (2)의 곱셈 규칙을 먼저 얻으면 (1)의 $\mathsf{H}^2$과 (3), (4)는 행렬을 쓰지 않고 규칙만으로 계산된다.
:::

:::hint
두 작용소가 $e_0$과 $e_1$에서 같은 값을 가지면 같은 작용소이다.
:::

:::hint
(4)에서 생성한다는 것은 $e_0e_0^*$, $e_1e_1^*$, $e_1e_0^*$, $e_0e_1^*$를 네 작용소로 쓰면 된다.
:::

:::proof
레지스터와 상태공간의 (3)의 (iii)에 의해 두 작용소는 $e_0$, $e_1$에서의 값이 같으면 같다. 성분은 같은 항목의 (2)의 (i)에 의해 $T(y, x) = (Te_x)(y)$이므로 적은 행렬은 값에서 바로 읽은 것이다.

**(2)와 파울리 작용소의 제곱** $\mathsf{X}^2$과 $\mathsf{Z}^2$은 $e_0$, $e_1$을 그대로 두므로 $\mathsf{I}$이다. $i\,\mathsf{X}\mathsf{Z}e_0 = i\,\mathsf{X}e_0 = ie_1$이고 $i\,\mathsf{X}\mathsf{Z}e_1 = -i\,\mathsf{X}e_1 = -ie_0$이므로 $\mathsf{Y} = i\,\mathsf{X}\mathsf{Z}$이다. 또 $\mathsf{Z}\mathsf{X}e_0 = -e_1 = -\mathsf{X}\mathsf{Z}e_0$이고 $\mathsf{Z}\mathsf{X}e_1 = e_0 = -\mathsf{X}\mathsf{Z}e_1$이므로 $\mathsf{Z}\mathsf{X} = -\mathsf{X}\mathsf{Z} = i\,(i\,\mathsf{X}\mathsf{Z}) = i\,\mathsf{Y}$이다. 이 식들과 $\mathsf{X}^2 = \mathsf{Z}^2 = \mathsf{I}$에서
$$
\begin{aligned}
\mathsf{X}\mathsf{Y} &= i\,\mathsf{X}\mathsf{X}\mathsf{Z} = i\,\mathsf{Z}, \\
\mathsf{Y}\mathsf{X} &= i\,\mathsf{X}\mathsf{Z}\mathsf{X} = -i\,\mathsf{X}\mathsf{X}\mathsf{Z} = -i\,\mathsf{Z}, \\
\mathsf{Y}\mathsf{Z} &= i\,\mathsf{X}\mathsf{Z}\mathsf{Z} = i\,\mathsf{X}, \\
\mathsf{Z}\mathsf{Y} &= i\,\mathsf{Z}\mathsf{X}\mathsf{Z} = -i\,\mathsf{X}\mathsf{Z}\mathsf{Z} = -i\,\mathsf{X}, \\
\mathsf{Y}^2 &= i\,(\mathsf{Y}\mathsf{X})\mathsf{Z} = i(-i)\,\mathsf{Z}\mathsf{Z} = \mathsf{I}
\end{aligned}
$$
이다.

**(3)의 첫 식과 (1)** $\tfrac{1}{\sqrt{2}}(\mathsf{X} + \mathsf{Z})$의 $e_0$에서의 값은 $\tfrac{1}{\sqrt{2}}(e_1 + e_0)$이고 $e_1$에서의 값은 $\tfrac{1}{\sqrt{2}}(e_0 - e_1)$이므로 이 작용소는 $\mathsf{H}$이다. (2)에 의해
$$
\mathsf{H}^2 = \tfrac{1}{2}(\mathsf{X}^2 + \mathsf{X}\mathsf{Z} + \mathsf{Z}\mathsf{X} + \mathsf{Z}^2) = \mathsf{I}
$$
이다. 레지스터와 상태공간의 (2)의 (iv)에 의해 $T^*$의 $(x, y)$ 성분은 $\overline{T(y, x)}$이다. 적은 행렬에서 $\mathsf{X}$, $\mathsf{Y}$, $\mathsf{Z}$, $\mathsf{H}$는 $(x, y)$ 성분이 $(y, x)$ 성분의 켤레와 같으므로 자기수반이다. $T$가 이 넷 가운데 하나이면 $T^*T = T^2 = \mathsf{I}$이므로 유니터리 사상의 (5)에 의해 $T$는 유니터리 사상이다.

$|i| = 1$이고, $\zeta\overline{\zeta} = \tfrac{1}{2}(1 + i)(1 - i) = 1$이므로 $|\zeta| = 1$이다. 따라서 $(e_0, ie_1)$과 $(e_0, \zeta e_1)$은 정규직교 족이고, 레지스터와 상태공간의 (3)의 (i)에 의해 $\mathsf{S}$와 $\mathsf{T}$는 유니터리 사상이다.

**(3)의 나머지** (2)에 의해 $\mathsf{X}\mathsf{X}\mathsf{X} = \mathsf{X}$, $\mathsf{X}\mathsf{X}\mathsf{Z} = \mathsf{Z}\mathsf{X}\mathsf{X} = \mathsf{Z}$, $\mathsf{Z}\mathsf{X}\mathsf{Z} = -\mathsf{X}$이므로
$$
\begin{aligned}
\mathsf{H}\mathsf{X}\mathsf{H} &= \tfrac{1}{2}(\mathsf{X} + \mathsf{Z})\mathsf{X}(\mathsf{X} + \mathsf{Z}) \\
&= \tfrac{1}{2}(\mathsf{X} + \mathsf{Z} + \mathsf{Z} - \mathsf{X}) = \mathsf{Z}
\end{aligned}
$$
이다. 양쪽을 $\mathsf{H}$로 감싸면 $\mathsf{H}^2 = \mathsf{I}$이므로 $\mathsf{X} = \mathsf{H}\mathsf{Z}\mathsf{H}$이다. 끝으로 $\mathsf{H}\mathsf{Y}\mathsf{H} = i\,(\mathsf{H}\mathsf{X}\mathsf{H})(\mathsf{H}\mathsf{Z}\mathsf{H}) = i\,\mathsf{Z}\mathsf{X} = i \cdot i\,\mathsf{Y} = -\mathsf{Y}$이다.

**(4)** 레지스터와 상태공간의 (2)의 (v)에 의해 대각합은 $(0, 0)$ 성분과 $(1, 1)$ 성분의 합이므로 $\operatorname{tr} \mathsf{I} = 2$이고 $\mathsf{X}$, $\mathsf{Y}$, $\mathsf{Z}$의 대각합은 $0$이다. $P$, $Q$가 네 작용소 가운데 있으면 $P^* = P$이다. $P = Q$이면 $P^*Q = P^2 = \mathsf{I}$이므로 대각합은 $2$이다. $P \ne Q$이면 $PQ$는 하나가 $\mathsf{I}$일 때 파울리 작용소이고, 둘 다 파울리 작용소일 때 (2)에 의해 파울리 작용소의 $i$배나 $-i$배이다. 대각합은 선형이므로 어느 쪽이든 $\operatorname{tr}(P^*Q) = 0$이다.

$T = a\,\mathsf{I} + b\,\mathsf{X} + c\,\mathsf{Y} + d\,\mathsf{Z}$이면 왼쪽에 네 작용소를 하나씩 합성하고 대각합을 취해 $\operatorname{tr} T = 2a$, $\operatorname{tr}(\mathsf{X}T) = 2b$, $\operatorname{tr}(\mathsf{Y}T) = 2c$, $\operatorname{tr}(\mathsf{Z}T) = 2d$를 얻는다. 따라서 이런 표현은 많아야 하나이고 계수는 진술의 식이다. 이런 표현이 있다는 것은 다음에서 나온다. $e_0$, $e_1$에서의 값을 비교하면
$$
\begin{aligned}
e_0e_0^* &= \tfrac{1}{2}(\mathsf{I} + \mathsf{Z}), \\
e_1e_1^* &= \tfrac{1}{2}(\mathsf{I} - \mathsf{Z}), \\
e_1e_0^* &= \tfrac{1}{2}(\mathsf{X} - i\,\mathsf{Y}), \\
e_0e_1^* &= \tfrac{1}{2}(\mathsf{X} + i\,\mathsf{Y})
\end{aligned}
$$
이고, [[rank-one-operators|두 벡터가 정하는 작용소와 직교사영]]의 (4)에 의해 모든 작용소는 왼쪽 네 작용소의 일차결합이다. 체 위의 기저와 좌표의 (1)에 의해 열 $\mathsf{I}, \mathsf{X}, \mathsf{Y}, \mathsf{Z}$는 기저이다.

수반사상의 (3)의 (i)에 의해 $T^* = \overline{a}\,\mathsf{I} + \overline{b}\,\mathsf{X} + \overline{c}\,\mathsf{Y} + \overline{d}\,\mathsf{Z}$이다. 표현이 하나뿐이므로 $T^* = T$인 것은 정확히 네 계수가 모두 자기 켤레와 같을 때, 곧 [[complex-conjugate|켤레복소수]]의 (4)에 의해 모두 실수일 때이다.

**(5)** [[trigonometric-values-and-pi-estimates|삼각함수의 값과 π 의 어림]]의 (1)에 의해 $\exp(i\pi/4) = \tfrac{\sqrt{2}}{2}(1 + i) = \zeta$이다. $\exp$는 [[complex-exponential-function|복소 지수함수]]이다. $\zeta^2 = \tfrac{1}{2}(1 + 2i - 1) = i$이므로 $\zeta^4 = -1$, $\zeta^8 = 1$이다. $\mathsf{T}^n$은 $e_0$을 그대로 두고 $e_1$을 $\zeta^ne_1$로 보내므로 $\mathsf{T}^2 = \mathsf{S}$, $\mathsf{T}^4 = \mathsf{S}^2 = \mathsf{Z}$, $\mathsf{T}^8 = \mathsf{I}$이다. $\mathsf{T}\,\mathsf{T}^7 = \mathsf{T}^7\,\mathsf{T} = \mathsf{I}$이므로 $\mathsf{T}^{-1} = \mathsf{T}^7$이고, $\mathsf{S}^4 = \mathsf{T}^8 = \mathsf{I}$이므로 $\mathsf{S}^{-1} = \mathsf{S}^3$이다. 유니터리 사상의 역이 수반사상이라는 것은 레지스터와 상태공간의 (3)의 (ii)이다.
:::

## 예시와 반례

:::example[작용소를 네 계수로 쓰기]
$Te_0 = e_0$, $Te_1 = 2e_0 + 3e_1$인 작용소 $T$를 (4)의 꼴로 써 봅시다. 성분은 $T(0, 0) = 1$, $T(0, 1) = 2$, $T(1, 0) = 0$, $T(1, 1) = 3$입니다. $a = \tfrac{1}{2}(1 + 3) = 2$이고 $d = \tfrac{1}{2}(1 - 3) = -1$입니다. $\operatorname{tr}(\mathsf{X}T) = T(1, 0) + T(0, 1) = 2$이므로 $b = 1$이고, $\operatorname{tr}(\mathsf{Y}T) = -i\,T(1, 0) + i\,T(0, 1) = 2i$이므로 $c = i$입니다. 따라서 $T = 2\,\mathsf{I} + \mathsf{X} + i\,\mathsf{Y} - \mathsf{Z}$입니다. $c$가 실수가 아니므로 $T$는 자기수반이 아닙니다.
:::

:::example[기준 측정에 보이지 않던 부호를 보이게 하기]
상태벡터 $\mathsf{H}e_0 = \tfrac{1}{\sqrt{2}}(e_0 + e_1)$과 $\mathsf{Z}\mathsf{H}e_0 = \tfrac{1}{\sqrt{2}}(e_0 - e_1)$은 기준 측정에서 두 결과의 확률이 모두 $\tfrac{1}{2}$입니다. 두 벡터에 $\mathsf{H}$를 쓰면 각각 $\mathsf{H}^2e_0 = e_0$과 $\mathsf{H}\mathsf{Z}\mathsf{H}e_0 = \mathsf{X}e_0 = e_1$이 됩니다. 이제 기준 측정의 결과는 앞의 것에서 확률 $1$로 $0$, 뒤의 것에서 확률 $1$로 $1$입니다.
:::

:::counterexample[제곱이 항등사상인 두 작용소의 합성]
$\mathsf{X}$와 $\mathsf{Z}$는 자기수반인 유니터리 사상이고 제곱이 $\mathsf{I}$이지만, $\mathsf{X}\mathsf{Z}$는 $(\mathsf{X}\mathsf{Z})^2 = -\mathsf{X}\mathsf{X}\mathsf{Z}\mathsf{Z} = -\mathsf{I}$이고 $(\mathsf{X}\mathsf{Z})^* = \mathsf{Z}\mathsf{X} = -\mathsf{X}\mathsf{Z}$여서 자기수반이 아닙니다. (1)의 성질은 합성으로 이어지지 않습니다.
:::

:::counterexample[유니터리이지만 자기수반이 아닌 작용소]
$\mathsf{S}$는 유니터리 사상이지만 $\mathsf{S}^* = \mathsf{S}^3 \ne \mathsf{S}$입니다. $\mathsf{S}^*e_1 = -ie_1$이고 $\mathsf{S}e_1 = ie_1$이기 때문입니다. 그래서 $\mathsf{S}$로 한 일을 되돌리려면 $\mathsf{S}$를 한 번 더 쓰는 것이 아니라 세 번 더 써야 합니다.
:::

## 확인 질문

:::check[$\mathsf{X}\mathsf{Y}\mathsf{Z}$는 어떤 작용소일까요?]
(2)에 의해 $\mathsf{X}\mathsf{Y} = i\,\mathsf{Z}$이므로 $\mathsf{X}\mathsf{Y}\mathsf{Z} = i\,\mathsf{Z}^2 = i\,\mathsf{I}$입니다. 모든 상태벡터를 전역 위상만 다른 상태벡터로 보냅니다.
:::

:::check[$\mathsf{T}^n = \mathsf{I}$인 가장 작은 자연수 $n$은 얼마일까요?]
$8$입니다. $\mathsf{T}^n = \mathsf{I}$인 것은 정확히 $\zeta^n = 1$일 때입니다. $\zeta^4 = -1$이고 $\zeta$, $\zeta^2 = i$, $\zeta^3 = i\zeta$는 모두 $1$이 아니며, $\zeta^5$, $\zeta^6$, $\zeta^7$은 이 셋에 $-1$을 곱한 $-\zeta$, $-i$, $-i\zeta$이므로 역시 $1$이 아닙니다. $\zeta^8 = 1$입니다.
:::
