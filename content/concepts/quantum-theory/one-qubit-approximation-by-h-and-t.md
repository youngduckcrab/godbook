---
title: H 와 T 로 한 큐비트 유니터리 어림하기
title_en: Approximating One-Qubit Unitaries by H and T
aliases: [Clifford+T, density of H and T, H 와 T 의 조밀성, 무리수 각의 회전, irrational rotation]
kind: theorem
field: quantum-theory
msc: ["81P68", "11R04", "22E40"]
level: undergrad
summary: "아다마르 작용소 𝖧 와 위상 작용소 𝖳 의 곱으로 한 큐비트의 모든 유니터리 사상을 절댓값 1 인 수를 곱하는 것까지 원하는 만큼 어림한다. 곱 하나가 각이 원주율의 무리수 배인 회전 작용소임을 대수적 정수로 보이고, 축이 반교환하는 두 회전으로 모든 유니터리 사상을 쓴다. 정확히는 만들 수 없는 유니터리 사상의 예도 준다."
requires: [quantum-register, rank-one-operators, pauli-and-hadamard-operators, one-qubit-gate-decomposition, accumulation-of-gate-errors, complex-self-adjoint-map, complex-adjoint-map, unitary-map, determinant-over-a-field, cosine-and-sine, trigonometric-addition-formulas, trigonometric-values-and-pi-estimates, addition-law-of-complex-exponential, polar-form, complex-conjugate, roots-of-unity, algebraic-integer, algebraic-integers-form-a-ring, rational-algebraic-integers, rational-and-irrational-numbers, dirichlet-approximation-theorem, floor-function, archimedean-property, norm-in-complex-inner-product-space, matrices-and-linear-maps-over-a-field]
proof: full
sources:
  - ref: boykin-universal-quantum-computing
    loc: "3절 A Proof of Universality, p.4"
    checked: original
    note: "출처는 σz 와 σx 의 1/4 제곱의 곱과, 그것을 H 의 1/2 제곱으로 감싼 것이 서로 직교하는 두 축의 회전이고 각이 π 의 무리수 배임을 써서 조밀성을 보인다. (1)–(4)는 이 줄거리를 따른다. 출처는 무리수인 것을 최소다항식이 원분다항식이 아니라는 것으로 보이고, 이 항목은 대수적 정수로 보인다. 각의 어림은 출처가 한 줄로 적고 이 항목은 디리클레의 근사 정리로 증명한다. (3)의 게이트 열은 이 항목에서 구한 것이다."
  - ref: de-wolf-quantum-computing
    loc: "2.2절 Universality of various sets of elementary gates, p.16"
    checked: original
    note: "(2)번으로 CNOT, 아다마르, T 의 모음이 근사의 뜻에서 만능임을 증명 없이 적고, 게이트 수에 관한 솔로베이–키타예프 정리를 소개한다. 이 항목은 게이트 수를 다루지 않는다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
한 큐비트의 작용소와 성분은 [[quantum-register|레지스터와 상태공간]], $\mathsf{X}$, $\mathsf{Y}$, $\mathsf{Z}$, $\mathsf{H}$, $\mathsf{S}$, $\mathsf{T}$와 $\zeta = \exp(i\pi/4)$는 [[pauli-and-hadamard-operators|파울리 작용소와 아다마르 작용소]], 회전 작용소 $R_N(t)$와 한 큐비트의 $R_x$, $R_y$, $R_z$는 [[one-qubit-gate-decomposition|한 큐비트 유니터리의 분해]], "$\varepsilon$ 안에 있다"는 [[accumulation-of-gate-errors|게이트 오차의 누적]]의 것이다. 자기수반은 [[complex-self-adjoint-map|복소 자기수반사상과 에르미트 행렬]], 유니터리 사상은 [[unitary-map|유니터리 사상]], 무리수는 [[rational-and-irrational-numbers|유리수와 무리수]]의 것이다. "$\mathsf{H}$와 $\mathsf{T}$의 곱"은 각 항이 $\mathsf{H}$이거나 $\mathsf{T}$인 유한열의 곱이고, 빈 열의 곱은 $\mathsf{I}$이다. $\mathsf{T}^{-1} = \mathsf{T}^7$이므로 $\mathsf{H}$, $\mathsf{T}$, $\mathsf{T}^{-1}$의 곱은 $\mathsf{H}$와 $\mathsf{T}$의 곱이다.

$c_0 = \cos(\pi/8)$, $s_0 = \sin(\pi/8)$로 두고
$$
W = \mathsf{T}^{-1}\mathsf{H}\mathsf{T}\mathsf{H}, \qquad K = \tfrac{1}{\sqrt{2}}(\mathsf{I} - i\mathsf{H})
$$
로 둔다.

1. ($W$는 회전 작용소) $c_0^2 = \tfrac{1}{2} + \tfrac{1}{2\sqrt{2}}$이다. $\cos\lambda = c_0^2$이고 $\sin\lambda = \sqrt{1 - c_0^4} > 0$인 실수 $\lambda$가 있다. 이런 $\lambda$ 하나에 대하여
   $$
   N = \frac{1}{\sin\lambda}\bigl(c_0s_0(\mathsf{X} - \mathsf{Z}) - s_0^2\,\mathsf{Y}\bigr)
   $$
   로 두면 $N$은 자기수반이고 $N^2 = \mathsf{I}$, $\mathsf{H}N = -N\mathsf{H}$이며 $W = R_N(2\lambda)$이다. 따라서 $k \ge 0$인 모든 정수 $k$에서 $W^k = R_N(2k\lambda)$이다.
2. (무리수 각) $\lambda / (2\pi)$는 무리수이다.
3. (둘째 축) $K = R_{\mathsf{H}}(\pi/2)$는 유니터리 사상이고 $K = \zeta^{-1}\,\mathsf{T}^2\mathsf{H}\mathsf{T}\mathsf{H}\mathsf{T}^2\mathsf{H}\mathsf{T}^{-1}\mathsf{H}\mathsf{T}^{-2}$이다. $M = KNK^*$로 두면 $M = -i\mathsf{H}N$이고, $M$은 자기수반이며 $M^2 = \mathsf{I}$, $NM = -MN$이다. $k \ge 0$인 모든 정수 $k$에서 $KW^kK^* = R_M(2k\lambda)$이다.
4. (반교환하는 두 축) $N_1, M_1 \in L(\mathbb{C}^{\mathbb{Z}_2}, \mathbb{C}^{\mathbb{Z}_2})$가 자기수반이고 $N_1^2 = M_1^2 = \mathsf{I}$, $N_1M_1 = -M_1N_1$이라 하자. $QN_1Q^* = \mathsf{Z}$이고 $QM_1Q^* = \mathsf{Y}$인 한 큐비트의 유니터리 사상 $Q$가 있다. 행렬식이 $1$인 한 큐비트의 유니터리 사상은 모두 실수 $\beta$, $\gamma$, $\delta$로 $R_{N_1}(\beta)R_{M_1}(\gamma)R_{N_1}(\delta)$라 쓰인다.
5. (각의 어림) $x$가 무리수, $y$가 실수, $\eta > 0$이 실수이면 $k \ge 0$인 정수 $k$와 정수 $p$가 있어 $|kx - y - p| \le \eta$이다.
6. (한 큐비트 유니터리의 어림) $U$가 한 큐비트의 유니터리 사상이고 $\varepsilon > 0$이면, $\mathsf{H}$와 $\mathsf{T}$의 곱 $V$와 $|\mu| = 1$인 복소수 $\mu$가 있어 $U$와 $\mu V$가 $\varepsilon$ 안에 있다.

곱의 길이가 $\varepsilon$에 따라 얼마나 길어지는지는 이 항목에서 다루지 않는다.
:::

:::english
One-qubit operators and entries are as in the entry on registers; $\mathsf{X}$, $\mathsf{Y}$, $\mathsf{Z}$, $\mathsf{H}$, $\mathsf{S}$, $\mathsf{T}$ and $\zeta = \exp(i\pi/4)$ as in the entry on Pauli operators; rotation operators $R_N(t)$, $R_x$, $R_y$, $R_z$ as in the entry on one-qubit unitaries; "within $\varepsilon$" as in the entry on gate errors. A "product of $\mathsf{H}$ and $\mathsf{T}$" is the product of a finite sequence of terms each equal to $\mathsf{H}$ or $\mathsf{T}$; the empty product is $\mathsf{I}$. Since $\mathsf{T}^{-1} = \mathsf{T}^7$, products of $\mathsf{H}$, $\mathsf{T}$, $\mathsf{T}^{-1}$ are products of $\mathsf{H}$ and $\mathsf{T}$.

Put $c_0 = \cos(\pi/8)$, $s_0 = \sin(\pi/8)$, $W = \mathsf{T}^{-1}\mathsf{H}\mathsf{T}\mathsf{H}$ and $K = \tfrac{1}{\sqrt{2}}(\mathsf{I} - i\mathsf{H})$.

1. ($W$ is a rotation operator) $c_0^2 = \tfrac{1}{2} + \tfrac{1}{2\sqrt{2}}$. There is a real $\lambda$ with $\cos\lambda = c_0^2$ and $\sin\lambda = \sqrt{1 - c_0^4} > 0$. For such a $\lambda$ let $N = \frac{1}{\sin\lambda}\bigl(c_0s_0(\mathsf{X} - \mathsf{Z}) - s_0^2\,\mathsf{Y}\bigr)$. Then $N$ is self-adjoint, $N^2 = \mathsf{I}$, $\mathsf{H}N = -N\mathsf{H}$ and $W = R_N(2\lambda)$. Hence $W^k = R_N(2k\lambda)$ for all integers $k \ge 0$.
2. (Irrational angle) $\lambda / (2\pi)$ is irrational.
3. (Second axis) $K = R_{\mathsf{H}}(\pi/2)$ is unitary and $K = \zeta^{-1}\,\mathsf{T}^2\mathsf{H}\mathsf{T}\mathsf{H}\mathsf{T}^2\mathsf{H}\mathsf{T}^{-1}\mathsf{H}\mathsf{T}^{-2}$. Put $M = KNK^*$. Then $M = -i\mathsf{H}N$, $M$ is self-adjoint, $M^2 = \mathsf{I}$, $NM = -MN$, and $KW^kK^* = R_M(2k\lambda)$ for all integers $k \ge 0$.
4. (Two anticommuting axes) Let $N_1, M_1 \in L(\mathbb{C}^{\mathbb{Z}_2}, \mathbb{C}^{\mathbb{Z}_2})$ be self-adjoint with $N_1^2 = M_1^2 = \mathsf{I}$ and $N_1M_1 = -M_1N_1$. There is a one-qubit unitary map $Q$ with $QN_1Q^* = \mathsf{Z}$ and $QM_1Q^* = \mathsf{Y}$. Every one-qubit unitary map of determinant $1$ is $R_{N_1}(\beta)R_{M_1}(\gamma)R_{N_1}(\delta)$ for some real $\beta$, $\gamma$, $\delta$.
5. (Approximating angles) If $x$ is irrational, $y$ real and $\eta > 0$ real, there are integers $k \ge 0$ and $p$ with $|kx - y - p| \le \eta$.
6. (Approximating one-qubit unitaries) If $U$ is a one-qubit unitary map and $\varepsilon > 0$, there are a product $V$ of $\mathsf{H}$ and $\mathsf{T}$ and a complex $\mu$ with $|\mu| = 1$ such that $U$ and $\mu V$ are within $\varepsilon$.

How the length of the product grows with $\varepsilon$ is not treated in this entry.
:::

## 직관

둘레가 $1$인 원 위를 한 걸음에 $x$만큼 걷는다고 합시다. $x$가 유리수이면 언젠가 출발점으로 돌아와 같은 자리만 밟습니다. $x$가 무리수이면 같은 자리를 다시 밟지 않고, 충분히 걸으면 원 위의 어떤 점에도 원하는 만큼 가까이 갑니다. (5)가 그것입니다.

$\mathsf{H}$를 두 번 쓰면 $\mathsf{I}$이고 $\mathsf{T}$를 여덟 번 쓰면 $\mathsf{I}$이므로, 하나만 되풀이해서는 새로운 것이 나오지 않습니다. 둘을 섞은 $W$는 다릅니다. $W$를 되풀이하면 걸음의 크기가 한 바퀴의 무리수 배인 회전이 됩니다. 그래서 한 축에 대한 모든 회전 작용소를 어림할 수 있습니다.

축이 하나뿐이면 부족합니다. $R_z$와 $R_y$처럼 반교환하는 두 축이 있어야 모든 유니터리 사상을 쓸 수 있습니다. 둘째 축은 $W$를 $K$로 감싸 얻습니다. $\mathsf{H}$로 감싸면 될 것 같지만 안 됩니다. $\mathsf{H}W\mathsf{H}$는 $W$의 역이어서 축이 새로 생기지 않습니다. $K$는 $\mathsf{H}$를 축으로 하는 각 $\pi/2$의 회전 작용소이고, 말하자면 $\mathsf{H}$의 절반입니다.

## 증명

:::idea
$W$의 각이 $\pi$의 유리수 배이면 $2\cos\lambda$는 1 의 거듭제곱근 둘의 합이어서 대수적 정수이다. 그런데 $2\cos\lambda = 1 + 1/\sqrt{2}$이고 $1/\sqrt{2}$은 대수적 정수가 아니다.
:::

:::hint
$\mathsf{T} = \exp(i\pi/8)R_z(\pi/4)$이고 $\mathsf{H}\mathsf{T}\mathsf{H} = \exp(i\pi/8)R_x(\pi/4)$이므로 $W = R_z(-\pi/4)R_x(\pi/4)$이다.
:::

:::hint
$N\mathsf{H} = -\mathsf{H}N$이면 $NK^* = KN$이다. 그래서 $KNK^* = K^2N$이다.
:::

:::hint
(4)에서는 $N_1a = a$인 상태벡터 $a$를 찾고 $b = -iM_1a$로 둔다.
:::

:::proof
이 증명에서 한 큐비트 유니터리의 분해를 **E** 로 줄여 쓴다. 파울리 작용소의 곱과 $\mathsf{H}$로 감싸기는 파울리 작용소와 아다마르 작용소의 (2), (3)이다.

**(1)** [[trigonometric-values-and-pi-estimates|삼각함수의 값과 원주율의 어림]]의 (1)과 [[trigonometric-addition-formulas|삼각함수의 덧셈정리]]의 (3)에 의해 $2c_0^2 - 1 = \cos(\pi/4) = 1/\sqrt{2}$이고 첫 식이 나온다. $0 < c_0^2 < 1$이므로 $1 - c_0^4 > 0$이다. $c_0^2 + i\sqrt{1 - c_0^4}$은 절댓값이 $1$이므로 [[polar-form|극형식과 편각]]의 (1), (4)에 의해 $\lambda$가 있다.

E 의 (2)와 $\mathsf{H}^2 = \mathsf{I}$에 의해 $\mathsf{T}^{-1} = \exp(-i\pi/8)R_z(-\pi/4)$, $\mathsf{H}\mathsf{T}\mathsf{H} = \exp(i\pi/8)R_x(\pi/4)$이다. $\mathsf{Z}\mathsf{X} = i\mathsf{Y}$이므로
$$
\begin{aligned}
W &= R_z(-\pi/4)R_x(\pi/4) \\
&= (c_0\mathsf{I} + is_0\mathsf{Z})(c_0\mathsf{I} - is_0\mathsf{X}) \\
&= c_0^2\,\mathsf{I} - ic_0s_0(\mathsf{X} - \mathsf{Z}) + is_0^2\,\mathsf{Y}
\end{aligned}
$$
이다. $A = c_0s_0(\mathsf{X} - \mathsf{Z}) - s_0^2\,\mathsf{Y}$로 두면 $W = c_0^2\,\mathsf{I} - iA$이다. $A$는 자기수반인 작용소의 실수 계수 일차결합이므로 자기수반이다. 서로 다른 두 파울리 작용소는 곱의 순서를 바꾸면 부호가 바뀌므로 $A^2$에서 서로 다른 것의 곱은 지워지고, $c_0^2 + s_0^2 = 1$을 쓰면
$$
\begin{aligned}
A^2 &= (2c_0^2s_0^2 + s_0^4)\,\mathsf{I} \\
&= (1 - c_0^2)(1 + c_0^2)\,\mathsf{I} \\
&= (\sin\lambda)^2\,\mathsf{I}
\end{aligned}
$$
이다. 따라서 $N = (\sin\lambda)^{-1}A$는 자기수반이고 $N^2 = \mathsf{I}$이며 $W = \cos\lambda\,\mathsf{I} - i\sin\lambda\,N = R_N(2\lambda)$이다. $\mathsf{H}\mathsf{X}\mathsf{H} = \mathsf{Z}$, $\mathsf{H}\mathsf{Z}\mathsf{H} = \mathsf{X}$, $\mathsf{H}\mathsf{Y}\mathsf{H} = -\mathsf{Y}$이므로 $\mathsf{H}A\mathsf{H} = -A$이고 $\mathsf{H}N = -N\mathsf{H}$이다. 마지막 문장은 E 의 (1)의 (i)을 되풀이한 것이다.

**(2)** $\lambda/(2\pi)$가 유리수라 하고 $\lambda/(2\pi) = p/q$($p$는 정수, $q$는 자연수)로 쓰자. $\omega = \exp(i\lambda) = \exp(2\pi ip/q)$는 [[roots-of-unity|1 의 거듭제곱근]]의 (1)에 의해 $\omega^q = 1$이고, $\overline{\omega}$도 그렇다. [[algebraic-integer|대수적 정수]]의 (5)에 의해 둘은 대수적 정수이다. 코사인과 사인의 (1), (3)에 의해
$$
\omega + \overline{\omega} = 2\cos\lambda = 1 + \tfrac{1}{\sqrt{2}}
$$
이므로, [[algebraic-integers-form-a-ring|대수적 정수의 환]]의 (1)에 의해 $1/\sqrt{2}$과 그 제곱 $1/2$도 대수적 정수이다. $1/2$은 정수가 아닌 유리수이므로 이것은 [[rational-algebraic-integers|유리수인 대수적 정수]]의 (1)에 어긋난다.

**(3)** $\cos(\pi/4) = \sin(\pi/4) = 1/\sqrt{2}$이고 $\mathsf{H}$는 자기수반이며 $\mathsf{H}^2 = \mathsf{I}$이므로 $K = R_{\mathsf{H}}(\pi/2)$이다. E 의 (1)의 (i)에 의해 $K$는 유니터리 사상이고 $K^* = R_{\mathsf{H}}(-\pi/2)$이다.

게이트 열을 확인한다. $P = \mathsf{T}^2\mathsf{H}\mathsf{T}\mathsf{H}\mathsf{T}^2\mathsf{H}\mathsf{T}^{-1}\mathsf{H}\mathsf{T}^{-2}$라 하자. $\mathsf{T}^2 = \mathsf{S} = \exp(i\pi/4)R_z(\pi/2)$이고 $\mathsf{H}\mathsf{T}^{-1}\mathsf{H} = \exp(-i\pi/8)R_x(-\pi/4)$이므로, 가운데의 $\mathsf{T}^2$만 고쳐 쓰면
$$
\begin{aligned}
P = \zeta\,\mathsf{S}\,&R_x(\pi/4)\,R_z(\pi/2) \\
&R_x(-\pi/4)\,\mathsf{S}^*
\end{aligned}
$$
이다. E 의 (1)의 (iii)에 의해 $P = \zeta R_{Q_0}(\pi/2)$이고 $Q_0 = \mathsf{S}R_x(\pi/4)\mathsf{Z}R_x(-\pi/4)\mathsf{S}^*$이다. $\mathsf{Z}\mathsf{X} = -\mathsf{X}\mathsf{Z}$이므로 $\mathsf{Z}R_x(-\pi/4) = R_x(\pi/4)\mathsf{Z}$이고, $\mathsf{X}\mathsf{Z} = -i\mathsf{Y}$이므로
$$
\begin{aligned}
&R_x(\pi/4)\mathsf{Z}R_x(-\pi/4) \\
&\quad = R_x(\pi/2)\mathsf{Z} \\
&\quad = \tfrac{1}{\sqrt{2}}(\mathsf{Z} - i\mathsf{X}\mathsf{Z}) \\
&\quad = \tfrac{1}{\sqrt{2}}(\mathsf{Z} - \mathsf{Y})
\end{aligned}
$$
이다. $\mathsf{S}$는 $e_0$을 그대로 두고 $e_1$에 $i$를 곱하므로 성분을 계산하면 $\mathsf{S}\mathsf{Z}\mathsf{S}^* = \mathsf{Z}$, $\mathsf{S}\mathsf{Y}\mathsf{S}^* = -\mathsf{X}$이다. 따라서 $Q_0 = \tfrac{1}{\sqrt{2}}(\mathsf{Z} + \mathsf{X}) = \mathsf{H}$이고 $P = \zeta K$이다.

$N\mathsf{H} = -\mathsf{H}N$이므로 $NK^* = \tfrac{1}{\sqrt{2}}(N + iN\mathsf{H}) = \tfrac{1}{\sqrt{2}}(N - i\mathsf{H}N) = KN$이다. $K^2 = \tfrac{1}{2}(\mathsf{I} - 2i\mathsf{H} - \mathsf{H}^2) = -i\mathsf{H}$이므로 $M = K^2N = -i\mathsf{H}N$이다. E 의 (1)의 (iii)에 의해 $M$은 자기수반이고 $M^2 = \mathsf{I}$이며 $KR_N(t)K^* = R_M(t)$이다. $t = 2k\lambda$로 두면 마지막 문장이 나온다. 또 $NM = -iN\mathsf{H}N = i\mathsf{H}N^2 = i\mathsf{H}$이고 $MN = -i\mathsf{H}N^2 = -i\mathsf{H}$이므로 $NM = -MN$이다.

**(4)** $N_1 = -\mathsf{I}$이면 $N_1M_1 = -M_1N_1$에서 $M_1 = 0$이 되어 $M_1^2 = \mathsf{I}$에 어긋난다. 그러므로 $(\mathsf{I} + N_1)w \ne 0$인 $w$가 있다. $a$를 $(\mathsf{I} + N_1)w$를 정규화한 상태벡터라 하면 $N_1(\mathsf{I} + N_1) = \mathsf{I} + N_1$이므로 $N_1a = a$이다. $b = -iM_1a$로 두자. $M_1^*M_1 = M_1^2 = \mathsf{I}$이므로 $M_1$은 유니터리 사상이고 $\lVert b \rVert = 1$이다. $N_1b = -iN_1M_1a = iM_1N_1a = -b$이다. $N_1$이 자기수반이므로 $\langle a, b \rangle = \langle N_1a, b \rangle = \langle a, N_1b \rangle = -\langle a, b \rangle$이고 $\langle a, b \rangle = 0$이다. 레지스터와 상태공간의 (1)의 (iii)에 의해 $a$, $b$는 정규직교 기저 족이고, 그 항목의 (3)의 (iii)에 의해 $Qa = e_0$, $Qb = e_1$인 유니터리 사상 $Q$가 있다. 그러면
$$
\begin{aligned}
QN_1Q^*e_0 &= Qa = e_0, \\
QN_1Q^*e_1 &= -Qb = -e_1, \\
QM_1Q^*e_0 &= QM_1a = iQb = ie_1, \\
QM_1Q^*e_1 &= -iQM_1^2a = -ie_0
\end{aligned}
$$
이므로 $QN_1Q^* = \mathsf{Z}$, $QM_1Q^* = \mathsf{Y}$이다.

$U$가 행렬식이 $1$인 유니터리 사상이면 $QUQ^*$도 유니터리 사상이고, 체 위의 행렬식의 (6)의 (i)([[determinant-over-a-field|체 위의 행렬식의 유일성, 곱, 가역성]])에 의해 행렬식이 $1$이다. E 의 (4)에 의해 $QUQ^* = R_z(\beta)R_y(\gamma)R_z(\delta)$이고, E 의 (1)의 (iii)을 $Q^*$로 쓰면 $Q^*R_z(t)Q = R_{N_1}(t)$, $Q^*R_y(t)Q = R_{M_1}(t)$이므로 $U = R_{N_1}(\beta)R_{M_1}(\gamma)R_{N_1}(\delta)$이다.

**(5)** [[archimedean-property|아르키메데스 성질]]의 (3)에 의해 $1/(L + 1) < \eta$인 자연수 $L$이 있다. [[dirichlet-approximation-theorem|디리클레의 근사 정리]]의 (1), (3)에 의해 자연수 $q$와 정수 $r$이 있어 $\delta = qx - r$로 두면 $0 < |\delta| < \eta$이다. $\lfloor \cdot \rfloor$는 [[floor-function|바닥 함수]]이다.

$\delta > 0$이면 $y' = y - \lfloor y \rfloor \ge 0$, $j = \lfloor y'/\delta \rfloor \ge 0$으로 둔다. $0 \le y' - j\delta < \delta < \eta$이다. $k = jq$, $p = jr - \lfloor y \rfloor$로 두면 $kx - y - p = j\delta - y'$이므로 된다. $\delta < 0$이면 $y' = \lfloor y \rfloor + 1 - y > 0$, $j = \lfloor y'/|\delta| \rfloor \ge 0$으로 둔다. $0 \le y' - j|\delta| < |\delta| < \eta$이다. $k = jq$, $p = jr - \lfloor y \rfloor - 1$로 두면 $kx - y - p = j\delta + y' = y' - j|\delta|$이다.

**(6)** 먼저 모든 실수 $t$와 $\varepsilon' > 0$에 대하여 $R_N(t)$와 $W^k$가 $\varepsilon'$ 안에 있는 정수 $k \ge 0$이 있음을 보인다. (2)와 (5)를 $x = \lambda/(2\pi)$, $y = t/(4\pi)$, $\eta = \varepsilon'/(4\pi)$로 쓰면 $|2k\lambda - t - 4\pi p| \le \varepsilon'$인 $k \ge 0$과 정수 $p$가 있다. E 의 (1)의 (i)에 의해 $R_N(4\pi) = R_N(2\pi)^2 = \mathsf{I}$이므로 $R_N(t + 4\pi p) = R_N(t)$이다. 게이트 오차의 누적의 (6)에 의해 $R_N(t)$와 $R_N(2k\lambda) = W^k$는 $\varepsilon'$ 안에 있다. 그 항목의 (1)의 (iii)에 의해 $K$로 감싸면 $R_M(t) = KR_N(t)K^*$와 $KW^kK^*$도 $\varepsilon'$ 안에 있다.

$U$가 한 큐비트의 유니터리 사상이라 하자. E 의 (3)과 극형식과 편각의 (1)에 의해 $\det U = \mu^2$이고 $|\mu| = 1$인 복소수 $\mu$가 있다. $\mu^{-1}U$는 유니터리 사상이고 E 의 (3)의 식에 의해 행렬식이 $1$이다. (1), (3)에 의해 $N$과 $M$은 (4)의 가정을 만족하므로 $\mu^{-1}U = R_N(\beta)R_M(\gamma)R_N(\delta)$이다. 위의 사실을 $\varepsilon' = \varepsilon/3$으로 세 번 쓰고 게이트 오차의 누적의 (2)를 쓰면, $\mu^{-1}U$와
$$
V = W^{k_1}\,KW^{k_2}K^*\,W^{k_3}
$$
이 $\varepsilon$ 안에 있는 정수 $k_1, k_2, k_3 \ge 0$이 있다. $K = \zeta^{-1}P$이고 $|\zeta| = 1$이므로 $KW^{k_2}K^* = PW^{k_2}P^{-1}$이다. $W$, $P$, $P^{-1}$은 $\mathsf{H}$, $\mathsf{T}$, $\mathsf{T}^{-1}$의 곱이므로 $V$는 $\mathsf{H}$와 $\mathsf{T}$의 곱이다. 게이트 오차의 누적의 (1)의 (iii)에 의해 $U$와 $\mu V$는 $\varepsilon$ 안에 있다.
:::

## 예시와 반례

:::example[정확히 만들 수 있는 것]
$\mathsf{S} = \mathsf{T}^2$, $\mathsf{Z} = \mathsf{T}^4$, $\mathsf{X} = \mathsf{H}\mathsf{T}^4\mathsf{H}$이고, $\mathsf{Y} = \mathsf{S}\mathsf{X}\mathsf{S}^{-1} = \mathsf{T}^2\mathsf{H}\mathsf{T}^4\mathsf{H}\mathsf{T}^6$입니다. 이런 것에는 어림이 필요 없습니다.
:::

:::counterexample[아다마르 작용소로 감싸면 새 축이 생기지 않는 까닭]
$\mathsf{H}N\mathsf{H} = -N$이므로 한 큐비트 유니터리의 분해의 (1)의 (iii)에 의해 $\mathsf{H}W\mathsf{H} = R_{-N}(2\lambda) = R_N(-2\lambda) = W^{-1}$입니다. 직접 곱해도 $\mathsf{H}\mathsf{T}^{-1}\mathsf{H}\mathsf{T}$는 $W = \mathsf{T}^{-1}\mathsf{H}\mathsf{T}\mathsf{H}$의 역입니다. 그래서 $W$와 $\mathsf{H}W\mathsf{H}$만으로는 $N$이 정하는 회전 작용소만 나옵니다.
:::

:::counterexample[감싼 것의 축이 수직이 아닌 다른 곱]
$W' = \mathsf{T}\mathsf{H}\mathsf{T}\mathsf{H}$는 $\exp(i\pi/4)R_z(\pi/4)R_x(\pi/4)$이고, (1)과 같이 계산하면 절댓값이 $1$인 수를 빼고
$$
c_0^2\,\mathsf{I} - i\bigl(c_0s_0(\mathsf{X} + \mathsf{Z}) + s_0^2\,\mathsf{Y}\bigr)
$$
입니다. $A' = c_0s_0(\mathsf{X} + \mathsf{Z}) + s_0^2\,\mathsf{Y}$라 하면 $\mathsf{H}A'\mathsf{H} = c_0s_0(\mathsf{X} + \mathsf{Z}) - s_0^2\,\mathsf{Y}$입니다. 두 작용소를 두 순서로 곱해 더하면 $2(2c_0^2s_0^2 - s_0^4)\,\mathsf{I}$이고, $2c_0^2 > 1 > s_0^2$이므로 이것은 $0$이 아닙니다. 곧 $W'$과 $\mathsf{H}W'\mathsf{H}$의 두 축은 반교환하지 않습니다. 그래서 이 둘에는 (4)를 쓸 수 없습니다.
:::

:::counterexample[정확히는 만들 수 없는 유니터리]
$e_0$을 $e_0$으로, $e_1$을 $we_1$로 보내는 $U$에서 $w = (3 + 4i)/5$라 합시다. $|w| = 1$이므로 유니터리 사상입니다. $U = \mu V$이고 $V$가 $\mathsf{H}$ $k$개와 $\mathsf{T}$ 몇 개의 곱이며 $|\mu| = 1$이라 가정합시다. $V(1, 1)\,\overline{V(0, 0)} = w$입니다. $\sqrt{2}\,\mathsf{H}$와 $\mathsf{T}$의 성분은 $0$, $1$, $-1$, $\zeta$ 가운데 하나여서 대수적 정수이므로, $V$의 성분에 $(\sqrt{2})^k$을 곱한 것은 대수적 정수입니다. 켤레도 그러하므로 $2^kw$와 $2^k\overline{w}$는 대수적 정수이고, 그 합 $2^k \cdot 6/5$도 대수적 정수입니다. 그런데 이것은 정수가 아닌 유리수이므로 모순입니다. (6)의 어림에서 $\varepsilon = 0$으로 둘 수는 없습니다.
:::

## 확인 질문

:::check[$\mathsf{H}$와 $\mathsf{S}$만으로도 (2)와 같은 무리수 각이 나올까요? $\mathsf{S}^{-1}\mathsf{H}\mathsf{S}\mathsf{H}$로 살펴보세요.]
이 곱에서는 나오지 않습니다. $R_z(-\pi/2)R_x(\pi/2)$이고, (1)의 계산에서 $c_0$, $s_0$ 자리에 $\cos(\pi/4) = \sin(\pi/4) = 1/\sqrt{2}$을 넣으면 $\mathsf{I}$의 계수가 $1/2 = \cos(\pi/3)$입니다. 각이 $2\pi/3$인 회전 작용소이므로 세 번 쓰면 $-\mathsf{I}$입니다.
:::

:::check[(5)에서 $x$가 유리수이면 어떻게 될까요?]
성립하지 않을 수 있습니다. $x = 1/2$이면 $kx - p$는 $1/2$의 정수배뿐이므로 $y = 1/4$, $\eta = 1/8$에서는 그런 $k$, $p$가 없습니다.
:::
