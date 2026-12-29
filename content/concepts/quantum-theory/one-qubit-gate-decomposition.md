---
title: 한 큐비트 유니터리의 분해
title_en: Decomposition of One-Qubit Unitaries
aliases: [ZYZ decomposition, Euler angles, 회전 작용소, rotation operator, R_x, R_y, R_z, 오일러 각, ABC decomposition, 한 큐비트 게이트]
kind: theorem
field: quantum-theory
msc: ["81P68", "15A23"]
level: undergrad
summary: "제곱이 항등사상인 자기수반 작용소 N 마다 각 t 의 회전 작용소를 정하고, 한 큐비트의 모든 유니터리 사상을 절댓값 1 인 수와 두 축의 회전 작용소 셋의 곱으로 쓴다. 행렬식이 1 이면 앞에 곱하는 수가 필요 없다. 제어 게이트를 만들 때 쓰는, 𝖷 를 두 번 끼워 넣은 분해도 얻는다."
requires: [quantum-register, pauli-and-hadamard-operators, complex-adjoint-map, complex-self-adjoint-map, unitary-map, determinant-over-a-commutative-ring, determinant-over-a-field, cosine-and-sine, trigonometric-addition-formulas, addition-law-of-complex-exponential, polar-form, modulus-of-complex-number, complex-conjugate, matrices-and-linear-maps-over-a-field]
proof: full
sources:
  - ref: barenco-elementary-gates
    loc: "4절 Matrix Properties, Lemma 4.1–4.3, pp.8–10; 5.1절, p.12"
    checked: original
    note: "Lemma 4.1 은 네 각으로 쓰는 분해와 행렬식이 1 일 때의 분해이고, Lemma 4.2 는 각의 덧셈과 X 로 감싸면 각의 부호가 바뀐다는 것, Lemma 4.3 은 (6)의 A₁, A₂, A₃ 이다(출처의 글자는 A, B, C). 출처의 R_y 는 (0, 1) 자리의 사인에 음의 부호가 없고 R_z 는 (0, 0) 자리에 exp(iα/2) 를 둔다. 곧 출처의 R_y(θ), R_z(α) 는 이 항목의 R_y(−θ), R_z(−α) 이다. 출처는 유니터리 행렬이 그런 꼴이라는 것을 열과 행의 직교에서 바로 적는다. 이 항목은 성분의 꼴 (4)의 (나)와 각의 존재를 나누어 증명한다. (2)의 첫 두 식은 Lemma 4.2 에 있다. p.12 는 R_x 를 R_z(π/2), R_y, R_z(−π/2) 의 곱으로 적는다. 부호의 약속을 바꾸면 첫째 확인 질문의 식이다."
  - ref: de-wolf-quantum-computing
    loc: "1장 연습문제 5, p.11; 2장 연습문제 5, 6, p.20"
    checked: original
    note: "1장 연습문제 5 는 아다마르 연산으로 감싸면 회전의 각의 부호가 바뀐다는 것이고 (2)의 다섯째 식과 같은 내용이다. 2장 연습문제 5 는 한 큐비트의 유니터리 변환을 절댓값 1 인 수, 대각행렬 둘, 회전행렬 하나의 곱으로 쓰라고 한다. (5)와 이어진다. 2장 연습문제 6 은 (6)의 분해를 증명 없이 써서 제어 게이트를 만들라고 한다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
큐비트, 레지스터, 작용소, 성분 $T(y, x)$, 줄임 $ST$, $\mathsf{I}$는 [[quantum-register|레지스터와 상태공간]]의 것이고, $\mathsf{X}$, $\mathsf{Y}$, $\mathsf{Z}$, $\mathsf{H}$, $\mathsf{S}$, $\mathsf{T}$는 [[pauli-and-hadamard-operators|파울리 작용소와 아다마르 작용소]]의 것이다. 자기수반은 [[complex-self-adjoint-map|복소 자기수반사상과 에르미트 행렬]], 수반사상은 [[complex-adjoint-map|복소 내적공간 사이의 수반사상]], 유니터리 사상은 [[unitary-map|유니터리 사상]], 선형사상의 행렬식 $\det T$는 [[determinant-over-a-field|체 위의 행렬식의 유일성, 곱, 가역성]]의 것이다. $\cos$과 $\sin$은 [[cosine-and-sine|코사인과 사인]]의 것이고, $\exp(it)$는 그 항목의 (1)의 $\cos t + i \sin t$이다.

**회전 작용소.** $X$가 레지스터이고 $N \in L(\mathbb{C}^X, \mathbb{C}^X)$가 자기수반이며 $N^2 = \mathsf{I}$라 하자. 실수 $t$에 대하여
$$
R_N(t) = \cos(t/2)\,\mathsf{I} - i \sin(t/2)\,N
$$
를 $N$이 정하는 각 $t$의 **회전 작용소**(rotation operator)라 한다. 큐비트에서 $R_{\mathsf{X}}(t)$, $R_{\mathsf{Y}}(t)$, $R_{\mathsf{Z}}(t)$를 $R_x(t)$, $R_y(t)$, $R_z(t)$로 쓴다. 첨자 $x$, $y$, $z$는 이름의 일부이고 변수가 아니다. 성분을 행과 열을 $0$, $1$의 차례로 하여 적으면 다음과 같다.
$$
\begin{aligned}
R_x(t) &: \begin{pmatrix} \cos(t/2) & -i\sin(t/2) \\ -i\sin(t/2) & \cos(t/2) \end{pmatrix}, \\
R_y(t) &: \begin{pmatrix} \cos(t/2) & -\sin(t/2) \\ \sin(t/2) & \cos(t/2) \end{pmatrix}, \\
R_z(t) &: \begin{pmatrix} \exp(-it/2) & 0 \\ 0 & \exp(it/2) \end{pmatrix}
\end{aligned}
$$

다음이 성립한다. 아래에서 $s$, $t$는 실수이다.

1. (회전 작용소의 계산) $X$, $N$은 위와 같다.
   - (i) $R_N(0) = \mathsf{I}$, $R_N(2\pi) = -\mathsf{I}$이고 $R_N(s)R_N(t) = R_N(s + t)$이다. $R_N(t)$는 유니터리 사상이고 $R_N(t)^* = R_N(t)^{-1} = R_N(-t)$이다.
   - (ii) $v \in \mathbb{C}^X$이고 $Nv = v$이면 $R_N(t)v = \exp(-it/2)\,v$이고, $Nv = -v$이면 $R_N(t)v = \exp(it/2)\,v$이다.
   - (iii) $Y$가 레지스터이고 $|Y| = |X|$이며 $M \in L(\mathbb{C}^X, \mathbb{C}^Y)$가 유니터리 사상이면, $MNM^*$는 자기수반이고 $(MNM^*)^2 = \mathsf{I}$이며 $M R_N(t) M^* = R_{MNM^*}(t)$이다.
   - (iv) $N' \in L(\mathbb{C}^X, \mathbb{C}^X)$도 자기수반이고 $N'^2 = \mathsf{I}$이며 $N'N = -NN'$이면 $N' R_N(t) N' = R_N(-t)$이다.
2. (큐비트에서의 규칙) $\mathsf{X}R_y(t)\mathsf{X} = R_y(-t)$, $\mathsf{X}R_z(t)\mathsf{X} = R_z(-t)$, $\mathsf{H}R_x(t)\mathsf{H} = R_z(t)$, $\mathsf{H}R_z(t)\mathsf{H} = R_x(t)$, $\mathsf{H}R_y(t)\mathsf{H} = R_y(-t)$이다. $\exp(it/2)R_z(t)$는 $e_0$을 $e_0$으로, $e_1$을 $\exp(it)e_1$로 보낸다. 특히 $\mathsf{Z} = iR_z(\pi)$, $\mathsf{S} = \exp(i\pi/4)R_z(\pi/2)$, $\mathsf{T} = \exp(i\pi/8)R_z(\pi/4)$이다.
3. (행렬식) $T \in L(\mathbb{C}^{\mathbb{Z}_2}, \mathbb{C}^{\mathbb{Z}_2})$이면 $\det T = T(0, 0)\,T(1, 1) - T(0, 1)\,T(1, 0)$이다. $\det R_x(t) = \det R_y(t) = \det R_z(t) = 1$이다. $T$가 유니터리 사상이면 $|\det T| = 1$이다.
4. (행렬식이 $1$일 때) $W \in L(\mathbb{C}^{\mathbb{Z}_2}, \mathbb{C}^{\mathbb{Z}_2})$라 하자. 다음 셋은 서로 같다.
   - (가) $W$는 유니터리 사상이고 $\det W = 1$이다.
   - (나) $|a|^2 + |b|^2 = 1$인 복소수 $a$, $b$가 있어 $We_0 = ae_0 + be_1$이고 $We_1 = -\overline{b}\,e_0 + \overline{a}\,e_1$이다.
   - (다) 실수 $\beta$, $\gamma$, $\delta$가 있어 $W = R_z(\beta)R_y(\gamma)R_z(\delta)$이다.
5. (분해) $U \in L(\mathbb{C}^{\mathbb{Z}_2}, \mathbb{C}^{\mathbb{Z}_2})$가 유니터리 사상인 것은 정확히 실수 $\alpha$, $\beta$, $\gamma$, $\delta$가 있어
   $$
   U = \exp(i\alpha)\, R_z(\beta)R_y(\gamma)R_z(\delta)
   $$
   일 때이다. $U$가 유니터리 사상이면 $\det U = \exp(2i\alpha)$인 아무 실수 $\alpha$에 대하여도 그런 $\beta$, $\gamma$, $\delta$가 있다.
6. ($\mathsf{X}$를 두 번 끼운 분해) $\alpha$, $\beta$, $\gamma$, $\delta$가 실수이고 $U = \exp(i\alpha)R_z(\beta)R_y(\gamma)R_z(\delta)$라 하자.
   $$
   \begin{aligned}
   A_1 &= R_z(\beta)R_y(\gamma/2), \\
   A_2 &= R_y(-\gamma/2)R_z(-(\beta + \delta)/2), \\
   A_3 &= R_z((\delta - \beta)/2)
   \end{aligned}
   $$
   로 두면 $A_1$, $A_2$, $A_3$는 행렬식이 $1$인 유니터리 사상이고
   $$
   \begin{aligned}
   A_1A_2A_3 &= \mathsf{I}, \\
   \exp(i\alpha)\,A_1\mathsf{X}A_2\mathsf{X}A_3 &= U
   \end{aligned}
   $$
   이다.
:::

:::english
Qubits, registers, operators, entries $T(y, x)$ and $\mathsf{I}$ are as in the entry on registers, and $\mathsf{X}$, $\mathsf{Y}$, $\mathsf{Z}$, $\mathsf{H}$, $\mathsf{S}$, $\mathsf{T}$ are as in the entry on Pauli operators. The determinant $\det T$ is that of a linear map over a field, and $\exp(it) = \cos t + i \sin t$.

**Rotation operators.** Let $X$ be a register and $N \in L(\mathbb{C}^X, \mathbb{C}^X)$ self-adjoint with $N^2 = \mathsf{I}$. For real $t$ the operator $R_N(t) = \cos(t/2)\,\mathsf{I} - i \sin(t/2)\,N$ is the **rotation operator** of $N$ with angle $t$. On a qubit, $R_{\mathsf{X}}(t)$, $R_{\mathsf{Y}}(t)$, $R_{\mathsf{Z}}(t)$ are written $R_x(t)$, $R_y(t)$, $R_z(t)$; the subscripts are part of the names. Their entries, with rows and columns in the order $0$, $1$, are displayed above.

Let $s$, $t$ be real.

1. (Rules for rotation operators) Let $X$, $N$ be as above.
   - (i) $R_N(0) = \mathsf{I}$, $R_N(2\pi) = -\mathsf{I}$ and $R_N(s)R_N(t) = R_N(s + t)$. The operator $R_N(t)$ is unitary, and $R_N(t)^* = R_N(t)^{-1} = R_N(-t)$.
   - (ii) For $v \in \mathbb{C}^X$, if $Nv = v$ then $R_N(t)v = \exp(-it/2)\,v$, and if $Nv = -v$ then $R_N(t)v = \exp(it/2)\,v$.
   - (iii) If $Y$ is a register with $|Y| = |X|$ and $M \in L(\mathbb{C}^X, \mathbb{C}^Y)$ is unitary, then $MNM^*$ is self-adjoint, $(MNM^*)^2 = \mathsf{I}$, and $M R_N(t) M^* = R_{MNM^*}(t)$.
   - (iv) If $N' \in L(\mathbb{C}^X, \mathbb{C}^X)$ is also self-adjoint with $N'^2 = \mathsf{I}$, and $N'N = -NN'$, then $N' R_N(t) N' = R_N(-t)$.
2. (Rules on a qubit) $\mathsf{X}R_y(t)\mathsf{X} = R_y(-t)$, $\mathsf{X}R_z(t)\mathsf{X} = R_z(-t)$, $\mathsf{H}R_x(t)\mathsf{H} = R_z(t)$, $\mathsf{H}R_z(t)\mathsf{H} = R_x(t)$, $\mathsf{H}R_y(t)\mathsf{H} = R_y(-t)$. The operator $\exp(it/2)R_z(t)$ sends $e_0$ to $e_0$ and $e_1$ to $\exp(it)e_1$. In particular $\mathsf{Z} = iR_z(\pi)$, $\mathsf{S} = \exp(i\pi/4)R_z(\pi/2)$ and $\mathsf{T} = \exp(i\pi/8)R_z(\pi/4)$.
3. (Determinants) For $T \in L(\mathbb{C}^{\mathbb{Z}_2}, \mathbb{C}^{\mathbb{Z}_2})$, $\det T = T(0, 0)\,T(1, 1) - T(0, 1)\,T(1, 0)$. We have $\det R_x(t) = \det R_y(t) = \det R_z(t) = 1$. If $T$ is unitary, then $|\det T| = 1$.
4. (Determinant one) For $W \in L(\mathbb{C}^{\mathbb{Z}_2}, \mathbb{C}^{\mathbb{Z}_2})$ the following are equivalent. (a) $W$ is unitary and $\det W = 1$. (b) There are complex $a$, $b$ with $|a|^2 + |b|^2 = 1$, $We_0 = ae_0 + be_1$ and $We_1 = -\overline{b}\,e_0 + \overline{a}\,e_1$. (c) $W = R_z(\beta)R_y(\gamma)R_z(\delta)$ for some real $\beta$, $\gamma$, $\delta$.
5. (Decomposition) An operator $U \in L(\mathbb{C}^{\mathbb{Z}_2}, \mathbb{C}^{\mathbb{Z}_2})$ is unitary exactly when $U = \exp(i\alpha)\, R_z(\beta)R_y(\gamma)R_z(\delta)$ for some real $\alpha$, $\beta$, $\gamma$, $\delta$. If $U$ is unitary, such $\beta$, $\gamma$, $\delta$ exist for every real $\alpha$ with $\det U = \exp(2i\alpha)$.
6. (Decomposition with two $\mathsf{X}$) Let $\alpha$, $\beta$, $\gamma$, $\delta$ be real and $U = \exp(i\alpha)R_z(\beta)R_y(\gamma)R_z(\delta)$. Put $A_1 = R_z(\beta)R_y(\gamma/2)$, $A_2 = R_y(-\gamma/2)R_z(-(\beta + \delta)/2)$ and $A_3 = R_z((\delta - \beta)/2)$. Then $A_1$, $A_2$, $A_3$ are unitary with determinant $1$, $A_1A_2A_3 = \mathsf{I}$ and $\exp(i\alpha)\,A_1\mathsf{X}A_2\mathsf{X}A_3 = U$.
:::

## 직관

금고의 다이얼을 떠올려 봅시다. 다이얼 하나를 돌린 각이 $t$이고, 같은 다이얼을 두 번 돌리면 각이 더해집니다. $R_N(s)R_N(t) = R_N(s + t)$가 그것입니다. 축이 다른 다이얼 둘, 곧 $R_z$와 $R_y$만 있으면 한 큐비트의 유니터리 사상을 절댓값 $1$인 수를 곱하는 것만 빼고 모두 만들 수 있다는 것이 (5)입니다. 다이얼은 세 번만 돌리면 됩니다.

행렬식이 $1$인 유니터리 사상은 첫째 열 $(a, b)$만으로 정해집니다. $|a|$와 $|b|$는 제곱의 합이 $1$이므로 각 하나로 쓰이고, 이것이 $R_y$의 각입니다. $a$와 $b$가 $0$이 아닐 때 그 편각 두 개는 양쪽에 곱한 $R_z$의 각으로 맞춥니다.

각을 $t/2$로 쓰는 것은 흔한 약속입니다. 그 대가로 각 $2\pi$의 회전 작용소가 $\mathsf{I}$가 아니라 $-\mathsf{I}$입니다. 각 $4\pi$에서야 $\mathsf{I}$로 돌아옵니다.

(6)은 스위치와 같습니다. 두 $\mathsf{X}$를 빼면 $A_1$, $A_2$, $A_3$가 서로 지워져 아무 일도 하지 않고, $\mathsf{X}$를 끼우면 가운데의 회전이 방향을 바꾸어 지워지지 않고 더해집니다. $\mathsf{X}$를 쓸지 말지를 다른 큐비트가 정하게 하면 $U$를 쓸지 말지도 그 큐비트가 정하게 됩니다.

## 증명

:::idea
회전 작용소의 규칙은 $N^2 = \mathsf{I}$와 삼각함수의 덧셈정리에서 나온다. 행렬식이 $1$인 유니터리 사상의 둘째 열은 첫째 열로 정해지므로, 첫째 열의 두 수를 극형식으로 쓰고 $R_z(\beta)R_y(\gamma)R_z(\delta)$의 첫째 열과 견준다.
:::

:::hint
$R_z(\beta)R_y(\gamma)R_z(\delta)e_0 = \exp(-i(\beta + \delta)/2)\cos(\gamma/2)\,e_0 + \exp(i(\beta - \delta)/2)\sin(\gamma/2)\,e_1$이다.
:::

:::hint
(6)에서는 $\mathsf{X}A_2\mathsf{X} = (\mathsf{X}R_y(-\gamma/2)\mathsf{X})(\mathsf{X}R_z(-(\beta + \delta)/2)\mathsf{X})$로 나눈다.
:::

:::proof
**(1)** (i) $\cos 0 = 1$, $\sin 0 = 0$이므로 $R_N(0) = \mathsf{I}$이다. [[polar-form|극형식과 편각]]의 (6)에 의해 $\pi$는 $-1$의 편각이므로 $\exp(i\pi) = -1$, 곧 $\cos\pi = -1$, $\sin\pi = 0$이고 $R_N(2\pi) = -\mathsf{I}$이다. $N^2 = \mathsf{I}$이므로
$$
\begin{aligned}
&R_N(s)R_N(t) \\
&\quad = \bigl(\cos(s/2)\cos(t/2) \\
&\qquad\quad - \sin(s/2)\sin(t/2)\bigr)\mathsf{I} \\
&\qquad - i\bigl(\sin(s/2)\cos(t/2) \\
&\qquad\quad + \cos(s/2)\sin(t/2)\bigr)N
\end{aligned}
$$
이고, [[trigonometric-addition-formulas|삼각함수의 덧셈정리]]의 (1)에 의해 이것은 $R_N(s + t)$이다. 수반사상의 (3)에 의해 $R_N(t)^* = \cos(t/2)\,\mathsf{I} + i\sin(t/2)\,N^* = \cos(t/2)\,\mathsf{I} + i\sin(t/2)\,N$이고, 코사인과 사인의 (3)에 의해 이것은 $R_N(-t)$이다. $R_N(-t)R_N(t) = R_N(0) = \mathsf{I}$이고 순서를 바꾸어도 그러므로, 유니터리 사상의 (5)에 의해 $R_N(t)$는 유니터리 사상이고 $R_N(t)^{-1} = R_N(-t)$이다.

(ii) $Nv = v$이면 $R_N(t)v = (\cos(t/2) - i\sin(t/2))v$이고, $Nv = -v$이면 $R_N(t)v = (\cos(t/2) + i\sin(t/2))v$이다.

(iii) 레지스터와 상태공간의 (3)의 (ii)에 의해 $M^*M = \mathsf{I}$이고 $MM^* = \mathsf{I}$이다. 수반사상의 (3)에 의해 $(MNM^*)^* = MN^*M^* = MNM^*$이고, $(MNM^*)^2 = MN^2M^* = \mathsf{I}$이다. $MR_N(t)M^* = \cos(t/2)\,MM^* - i\sin(t/2)\,MNM^*$이므로 마지막 식이 나온다.

(iv) $N'NN' = -NN'N' = -N$이므로 $N'R_N(t)N' = \cos(t/2)\,\mathsf{I} + i\sin(t/2)\,N = R_N(-t)$이다.

**(2)** 파울리 작용소와 아다마르 작용소의 (1), (2)에 의해 $\mathsf{X}$, $\mathsf{Y}$, $\mathsf{Z}$는 자기수반이고 제곱이 $\mathsf{I}$이며 $\mathsf{X}\mathsf{Y} = -\mathsf{Y}\mathsf{X}$, $\mathsf{X}\mathsf{Z} = -\mathsf{Z}\mathsf{X}$이다. 회전 작용소의 정의의 세 행렬은 그 항목에 적힌 성분을 넣은 것이고, $R_z$에서는 (ii)를 $e_0$, $e_1$에 쓴다. 첫 두 식은 (1)의 (iv)이다. $\mathsf{H}^* = \mathsf{H}$이고, 그 항목의 (3)에 의해 $\mathsf{H}\mathsf{X}\mathsf{H} = \mathsf{Z}$, $\mathsf{H}\mathsf{Z}\mathsf{H} = \mathsf{X}$, $\mathsf{H}\mathsf{Y}\mathsf{H} = -\mathsf{Y}$이므로 (1)의 (iii)에서 다음 두 식이 나오고, $\mathsf{H}R_y(t)\mathsf{H} = \cos(t/2)\,\mathsf{I} + i\sin(t/2)\,\mathsf{Y} = R_y(-t)$이다. [[addition-law-of-complex-exponential|복소 지수함수의 덧셈 법칙]]의 (1)에 의해 $\exp(it/2)\exp(-it/2) = 1$이고 $\exp(it/2)\exp(it/2) = \exp(it)$이므로 $\exp(it/2)R_z(t)$에 관한 문장이 나온다. $t = \pi$, $\pi/2$, $\pi/4$일 때 $\exp(it)$는 차례로 $-1$, $i$, $\exp(i\pi/4) = \zeta$이다(극형식과 편각의 (6), 파울리 작용소와 아다마르 작용소의 (5)). $t = \pi$일 때 앞에 곱한 수는 $\exp(i\pi/2) = i$이다.

**(3)** 레지스터와 상태공간의 (2)의 (vi)에 의해 기저 $e_0, e_1$에 관한 $T$의 행렬은 성분 $T(y, x)$를 $0$, $1$의 차례로 적은 $2 \times 2$ 행렬이고, 체 위의 행렬식의 (6)에 의해 $\det T$는 이 행렬의 행렬식이다. [[determinant-over-a-commutative-ring|가환환 위의 행렬식]]의 첫째 열 전개에 의해 그 값은 $T(0, 0)T(1, 1) - T(1, 0)T(0, 1)$이다. 회전 작용소의 행렬식은 $(\cos(t/2))^2 + (\sin(t/2))^2 = 1$이거나 $\exp(-it/2)\exp(it/2) = 1$이다.

$T$가 유니터리 사상이라 하고 $a = T(0, 0)$, $b = T(1, 0)$, $p = T(0, 1)$, $q = T(1, 1)$, $D = aq - pb$라 하자. 레지스터와 상태공간의 (3)의 (i)에 의해
$$
\begin{aligned}
|a|^2 + |b|^2 &= 1, \\
\overline{a}\,p + \overline{b}\,q &= 0, \\
|p|^2 + |q|^2 &= 1
\end{aligned}
$$
이다. 따라서
$$
\begin{aligned}
p &= (a\overline{a} + b\overline{b})\,p = -a\overline{b}\,q + b\overline{b}\,p \\
&= -\overline{b}\,D, \\
q &= (a\overline{a} + b\overline{b})\,q = a\overline{a}\,q - b\overline{a}\,p \\
&= \overline{a}\,D
\end{aligned}
$$
이다. [[modulus-of-complex-number|복소수의 절댓값]]의 (2), (3)에 의해 $1 = |p|^2 + |q|^2 = (|b|^2 + |a|^2)\,|D|^2 = |D|^2$이므로 $|D| = 1$이다. 이 계산을 (4)에서 다시 쓴다.

**(4)** (가) $\Rightarrow$ (나): (3)의 계산에서 $D = 1$이면 $p = -\overline{b}$이고 $q = \overline{a}$이다.

(나) $\Rightarrow$ (다): $|a| + i|b|$는 절댓값이 $1$인 복소수이므로 극형식과 편각의 (1), (4)에 의해 $\cos\varphi = |a|$, $\sin\varphi = |b|$인 실수 $\varphi$가 있다. 또 $a = |a|\exp(-i\mu)$, $b = |b|\exp(i\nu)$인 실수 $\mu$, $\nu$가 있다. $a \ne 0$이면 $-\mu$를 $a$의 편각으로 잡고 $a = 0$이면 $\mu = 0$으로 둔다. $b \ne 0$이면 $\nu$를 $b$의 편각으로 잡고 $b = 0$이면 $\nu = 0$으로 둔다. $\beta = \mu + \nu$, $\gamma = 2\varphi$, $\delta = \mu - \nu$로 두고 $W' = R_z(\beta)R_y(\gamma)R_z(\delta)$라 하자. 그러면 $(\beta + \delta)/2 = \mu$, $(\beta - \delta)/2 = \nu$이므로
$$
\begin{aligned}
W'e_0 &= \exp(-i\delta/2)R_z(\beta) \\
&\qquad \bigl(\cos\varphi\, e_0 + \sin\varphi\, e_1\bigr) \\
&= \exp(-i\mu)\,|a|\,e_0 \\
&\qquad + \exp(i\nu)\,|b|\,e_1 \\
&= ae_0 + be_1 = We_0
\end{aligned}
$$
이다. $W'$은 세 유니터리 사상의 합성이므로 유니터리 사상이고, 체 위의 행렬식의 (6)의 (i)과 (3)에 의해 $\det W' = 1$이다. (가) $\Rightarrow$ (나)를 $W'$에 쓰면 $W'$의 둘째 열도 첫째 열에서 같은 식으로 정해지므로 $W'e_1 = -\overline{b}\,e_0 + \overline{a}\,e_1 = We_1$이다. 따라서 $W = W'$이다.

(다) $\Rightarrow$ (가): 방금 $W'$에 대하여 쓴 이유와 같이, 행렬식이 $1$인 유니터리 사상 셋의 합성은 유니터리 사상이고 행렬식이 $1$이다.

**(5)** 오른쪽 꼴의 $U$는 유니터리 사상과 절댓값이 $1$인 수의 곱이므로 유니터리 사상의 (8), (9)에 의해 유니터리 사상이다. 거꾸로 $U$가 유니터리 사상이면 (3)에 의해 $|\det U| = 1$이므로, 극형식과 편각의 (1)에 의해 $\det U = \exp(i\varphi)$인 실수 $\varphi$가 있고 $\alpha = \varphi/2$는 $\det U = \exp(2i\alpha)$를 만족한다. $\alpha$가 이 식을 만족하는 아무 실수라 하고 $W = \exp(-i\alpha)U$로 두자. $W$는 유니터리 사상이고 (3)의 식에 의해 $\det W = \exp(-i\alpha)^2\det U = 1$이다. (4)에 의해 $W = R_z(\beta)R_y(\gamma)R_z(\delta)$이고 $U = \exp(i\alpha)W$이다.

**(6)** $A_1$, $A_2$, $A_3$가 행렬식이 $1$인 유니터리 사상인 것은 (1)의 (i), (3)과 행렬식의 곱셈에서 나온다. $R_z(0) = R_y(0) = \mathsf{I}$이고 $-(\beta + \delta)/2 + (\delta - \beta)/2 = -\beta$이므로 (1)의 (i)에 의해
$$
\begin{aligned}
A_1A_2A_3 &= R_z(\beta)R_y(\gamma/2)R_y(-\gamma/2) \\
&\qquad R_z(-\beta) = \mathsf{I}
\end{aligned}
$$
이다. $\mathsf{X}^2 = \mathsf{I}$이므로 (2)에 의해 $\mathsf{X}A_2\mathsf{X} = R_y(\gamma/2)R_z((\beta + \delta)/2)$이고, $(\beta + \delta)/2 + (\delta - \beta)/2 = \delta$이므로
$$
\begin{aligned}
A_1\mathsf{X}A_2\mathsf{X}A_3 &= R_z(\beta)R_y(\gamma/2)R_y(\gamma/2) \\
&\qquad R_z(\delta) \\
&= R_z(\beta)R_y(\gamma)R_z(\delta)
\end{aligned}
$$
이다. 양쪽에 $\exp(i\alpha)$를 곱하면 $U$이다.
:::

## 예시와 반례

:::example[아다마르 작용소의 분해]
$\det \mathsf{H} = -\tfrac{1}{2} - \tfrac{1}{2} = -1 = \exp(i\pi)$이므로 $\alpha = \pi/2$로 잡습니다. $W = -i\mathsf{H}$의 첫째 열은 $a = b = -\tfrac{i}{\sqrt{2}}$입니다. $|a| = |b| = \tfrac{1}{\sqrt{2}}$에서 $\varphi = \pi/4$이고, $\exp(-i\mu) = -i$, $\exp(i\nu) = -i$에서 $\mu = \pi/2$, $\nu = -\pi/2$입니다. 따라서 $\beta = 0$, $\gamma = \pi/2$, $\delta = \pi$이고
$$
\mathsf{H} = i\,R_y(\pi/2)R_z(\pi)
$$
입니다. $iR_z(\pi) = \mathsf{Z}$이므로 $\mathsf{H} = R_y(\pi/2)\mathsf{Z}$라고도 쓸 수 있습니다.
:::

:::example[성분에 0 이 있는 경우]
$\mathsf{X}$에서는 $\det \mathsf{X} = -1$이고 $\alpha = \pi/2$로 잡으면 $W = -i\mathsf{X}$의 첫째 열은 $a = 0$, $b = -i$입니다. $\varphi = \pi/2$, $\nu = -\pi/2$이고 $\mu$는 아무 실수나 됩니다. $\mu = 0$으로 두면 $\beta = -\pi/2$, $\gamma = \pi$, $\delta = \pi/2$이므로
$$
\mathsf{X} = i\,R_z(-\pi/2)R_y(\pi)R_z(\pi/2)
$$
입니다. $\mathsf{X} = iR_x(\pi)$이기도 합니다.
:::

:::counterexample[각이 하나로 정해지지 않는 유니터리]
모든 실수 $\beta$에서 $R_z(\beta)R_y(0)R_z(-\beta) = \mathsf{I}$입니다. 그러므로 $\mathsf{I}$를 (4)의 (다)의 꼴로 쓰는 방법은 하나가 아닙니다. (4)와 (5)는 각이 있다는 것만 말합니다.
:::

:::counterexample[앞에 곱하는 수를 뺀 경우]
$\mathsf{Z}$는 $R_z(\beta)R_y(\gamma)R_z(\delta)$ 꼴로 쓰이지 않습니다. 이 꼴의 작용소는 행렬식이 $1$인데 $\det \mathsf{Z} = -1$이기 때문입니다. $\mathsf{Z} = iR_z(\pi)$처럼 $i$나 $-i$를 앞에 곱해야 합니다.
:::

## 확인 질문

:::check[$R_x(t)$를 $R_z$와 $R_y$로 쓰면 어떻게 될까요?]
$R_z(-\pi/2)R_y(t)R_z(\pi/2)$입니다. $M = R_z(-\pi/2)$로 두면 (1)의 (iii)에 의해 이 작용소는 $R_{M\mathsf{Y}M^*}(t)$입니다. $\mathsf{Y}\mathsf{Z} = -\mathsf{Z}\mathsf{Y}$이므로 $\mathsf{Y}M^* = M\mathsf{Y}$이고, $M\mathsf{Y}M^* = M^2\mathsf{Y} = R_z(-\pi)\mathsf{Y} = i\mathsf{Z}\mathsf{Y}$입니다. $\mathsf{Z}\mathsf{Y} = -i\mathsf{X}$이므로 이것은 $\mathsf{X}$입니다.
:::

:::check[$R_y(t)$가 $-\mathsf{I}$와 같은 실수 $t$는 무엇일까요?]
$\cos(t/2) = -1$이고 $\sin(t/2) = 0$인 $t$입니다. $\pi$가 $-1$의 편각이므로 $t/2 - \pi$가 $2\pi$의 정수배일 때, 곧 정수 $m$으로 $t = 2\pi + 4\pi m$일 때입니다.
:::
