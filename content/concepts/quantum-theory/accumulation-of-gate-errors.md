---
title: 게이트 오차의 누적
title_en: Accumulation of Gate Errors
aliases: [approximation of unitaries, 유니터리의 어림, error accumulation, ε 안에 있다, hybrid argument]
kind: proposition
field: quantum-theory
msc: ["81P68", "15A60"]
level: undergrad
summary: "두 작용소가 모든 상태벡터를 ε 이하로만 다르게 보낼 때 ε 안에 있다고 한다. 유니터리 사상을 차례로 쓰면 오차가 많아야 더해지고, 작용소를 큰 레지스터의 자리에 놓아도 오차가 커지지 않음을 증명한다. 회로의 게이트를 어림한 것으로 바꿀 때 측정 결과의 확률이 얼마나 달라지는지도 어림한다."
requires: [quantum-register, joint-register, quantum-state-vector, projective-measurement, distinguishing-state-vectors, quantum-circuit, one-qubit-gate-decomposition, controlled-gates, rank-one-operators, unitary-map, norm-in-complex-inner-product-space, triangle-inequality-in-complex-inner-product-space, modulus-of-complex-number, cosine-and-sine, derivatives-of-cosine-and-sine, addition-law-of-complex-exponential, matrices-and-linear-maps-over-a-field, mathematical-induction]
proof: full
sources:
  - ref: watrous-quantum-information
    loc: "Lesson 6, Universal gate sets, pp.163–164"
    checked: original
    note: "p.164 는 게이트의 모음으로 유니터리 연산을 원하는 정밀도로 어림한다는 말을 한다. 어림의 뜻을 식으로 적지는 않는다."
  - ref: de-wolf-quantum-computing
    loc: "2.2절, p.16; 4장 연습문제 3, 4, p.35"
    checked: original
    note: "p.16 은 어림의 오차 ε 을 말한다. 4장 연습문제 3 은 실수 성분인 두 상태벡터의 거리와 확률의 차를, 연습문제 4 는 작용소 노름으로 잰 거리와 게이트를 뺄 때 오차가 더해지는 것을 묻는다. 연습문제 4 의 앞 물음들은 위상 게이트, 그것을 제어한 것, 다른 큐비트로 넓힌 것이 항등행렬에서 떨어진 거리를 묻는다. (2), (3), (5), (6)과 다루는 사실이 겹친다. 이 항목의 진술, 증명, 예는 연습문제를 옮긴 것이 아니며 작용소 노름을 쓰지 않는다."
  - ref: barenco-elementary-gates
    loc: "7.3절, pp.22–23"
    checked: original
    note: "두 회로가 ε 안에서 어림한다는 말을 유클리드 노름이 정하는 유니터리 변환의 거리로 정한다. 이 항목의 어림과 같은 뜻이다. p.23 은 이때 어느 사건이든 확률의 차가 2ε 이하라고 증명 없이 적고, (5)는 ε 이하임을 증명한다."
  - ref: bennett-strengths-and-weaknesses
    loc: "3.1절, Theorem 3.1, p.7"
    checked: original
    note: "거리가 ε 이내인 두 상태벡터를 관측한 결과의 분포는 전변동 거리가 4ε 이하라는 것을 다른 논문에서 인용해 적는다. 각주 7 의 전변동 거리는 확률의 차의 절댓값을 1/2 을 곱하지 않고 더한 것이다. (5)는 사건 하나의 확률의 차를 어림한다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
레지스터, 작용소, $\mathsf{I}$는 [[quantum-register|레지스터와 상태공간]], 상태벡터는 [[quantum-state-vector|상태벡터와 전역 위상]], 사영 측정과 사건의 확률은 [[projective-measurement|사영 측정]]의 것이고, 노름은 [[norm-in-complex-inner-product-space|복소 내적공간의 노름]], $|z|$는 [[modulus-of-complex-number|복소수의 절댓값]], 유니터리 사상은 [[unitary-map|유니터리 사상]], $\otimes$는 [[joint-register|합친 레지스터와 텐서곱]]의 것이다. 자리에 놓은 작용소 $A_J$, 양자 회로와 $V_c$는 [[quantum-circuit|양자 회로와 게이트]], $R_N(t)$는 [[one-qubit-gate-decomposition|한 큐비트 유니터리의 분해]], $C(U)$와 $\mathsf{P}(\alpha)$는 [[controlled-gates|제어 게이트]]의 것이다.

**어림.** $X$, $Y$가 레지스터이고 $A, B \in L(\mathbb{C}^X, \mathbb{C}^Y)$이며 $\varepsilon \ge 0$이 실수라 하자. $X$의 모든 상태벡터 $v$에서
$$
\lVert Av - Bv \rVert \le \varepsilon
$$
이면 $A$와 $B$가 **$\varepsilon$ 안에 있다**고 한다.

다음이 성립한다. 아래에서 $X$, $Y$, $Z$는 레지스터, $A, B, D \in L(\mathbb{C}^X, \mathbb{C}^Y)$이고 $\varepsilon, \varepsilon' \ge 0$은 실수이다.

1. (기본 성질)
   - (i) $A$와 $B$가 $\varepsilon$ 안에 있는 것은 정확히 모든 $w \in \mathbb{C}^X$에서 $\lVert Aw - Bw \rVert \le \varepsilon \lVert w \rVert$일 때이다. $A$와 $B$가 $0$ 안에 있는 것은 정확히 $A = B$일 때이다.
   - (ii) $A$와 $B$가 $\varepsilon$ 안에 있고 $B$와 $D$가 $\varepsilon'$ 안에 있으면 $A$와 $D$는 $\varepsilon + \varepsilon'$ 안에 있다.
   - (iii) $A$와 $B$가 $\varepsilon$ 안에 있다고 하자. $S \in L(\mathbb{C}^Y, \mathbb{C}^Z)$와 $R \in L(\mathbb{C}^Z, \mathbb{C}^X)$가 유니터리 사상이면 $SA$와 $SB$, $AR$과 $BR$은 각각 $\varepsilon$ 안에 있다. $\lambda$가 $|\lambda| = 1$인 복소수이면 $\lambda A$와 $\lambda B$도 $\varepsilon$ 안에 있다.
2. (차례로 쓰기) $r$이 자연수이고 $U_1, \dots, U_r, V_1, \dots, V_r \in L(\mathbb{C}^X, \mathbb{C}^X)$가 유니터리 사상이며 모든 $t$에서 $U_t$와 $V_t$가 $\varepsilon_t$ 안에 있으면, $U_r \cdots U_1$과 $V_r \cdots V_1$은 $\varepsilon_1 + \dots + \varepsilon_r$ 안에 있다.
3. (자리에 놓기) $n$이 자연수, $X_1, \dots, X_n$이 레지스터이고 $J : \{1, \dots, k\} \to \{1, \dots, n\}$이 단사이며 $X_J = \operatorname{Seq}(X_{J(1)}, \dots, X_{J(k)})$라 하자. $A', B' \in L(\mathbb{C}^{X_J}, \mathbb{C}^{X_J})$이면, $A'$과 $B'$이 $\varepsilon$ 안에 있는 것은 정확히 $A'_J$와 $B'_J$가 $\varepsilon$ 안에 있을 때이다. $U$와 $V$가 $L(\mathbb{C}^X, \mathbb{C}^X)$의 유니터리 사상이면, $U$와 $V$가 $\varepsilon$ 안에 있는 것은 정확히 $C(U)$와 $C(V)$가 $\varepsilon$ 안에 있을 때이다.
4. (회로) $c = \bigl((G_1, J_1), \dots, (G_g, J_g)\bigr)$와 $c' = \bigl((G'_1, J_1), \dots, (G'_g, J_g)\bigr)$이 같은 레지스터들 위의 양자 회로이고 $g \ge 1$이라 하자. 절댓값이 $1$인 복소수 $\lambda_1, \dots, \lambda_g$가 있어 모든 $t$에서 $G_t$와 $\lambda_tG'_t$가 $\varepsilon_t$ 안에 있으면, $V_c$와 $\lambda_1 \cdots \lambda_g V_{c'}$은 $\varepsilon_1 + \dots + \varepsilon_g$ 안에 있다.
5. (결과의 확률) $U, V \in L(\mathbb{C}^X, \mathbb{C}^Y)$가 유니터리 사상이고 $\lambda$가 $|\lambda| = 1$인 복소수이며 $U$와 $\lambda V$가 $\varepsilon$ 안에 있다고 하자. $v$가 $X$의 상태벡터이고 $(P_a)_{a \in \Omega}$가 $Y$의 사영 측정이면, 모든 사건 $E \subseteq \Omega$에서 $Uv$를 잴 때 $E$의 확률과 $Vv$를 잴 때 $E$의 확률의 차의 절댓값은 $\varepsilon$ 이하이다.
6. (각) $s$, $t$가 실수라 하자. $N \in L(\mathbb{C}^X, \mathbb{C}^X)$가 자기수반이고 $N^2 = \mathsf{I}$이면 $R_N(s)$와 $R_N(t)$는 $|s - t|$ 안에 있다. $\mathsf{P}(s)$와 $\mathsf{P}(t)$도 $|s - t|$ 안에 있다.
:::

:::english
Registers, operators, state vectors, projective measurements, norms, unitary maps and $\otimes$ are as in the earlier entries. Placed operators $A_J$, circuits and $V_c$ are as in the entry on quantum circuits, $R_N(t)$ as in the entry on one-qubit unitaries, and $C(U)$, $\mathsf{P}(\alpha)$ as in the entry on controlled gates.

**Approximation.** Let $X$, $Y$ be registers, $A, B \in L(\mathbb{C}^X, \mathbb{C}^Y)$ and $\varepsilon \ge 0$ real. If $\lVert Av - Bv \rVert \le \varepsilon$ for every state vector $v$ of $X$, we say that $A$ and $B$ are **within $\varepsilon$**.

Let $X$, $Y$, $Z$ be registers, $A, B, D \in L(\mathbb{C}^X, \mathbb{C}^Y)$ and $\varepsilon, \varepsilon' \ge 0$ real.

1. (Basic properties)
   - (i) $A$ and $B$ are within $\varepsilon$ exactly when $\lVert Aw - Bw \rVert \le \varepsilon \lVert w \rVert$ for all $w \in \mathbb{C}^X$. They are within $0$ exactly when $A = B$.
   - (ii) If $A$ and $B$ are within $\varepsilon$ and $B$ and $D$ within $\varepsilon'$, then $A$ and $D$ are within $\varepsilon + \varepsilon'$.
   - (iii) Let $A$ and $B$ be within $\varepsilon$. If $S \in L(\mathbb{C}^Y, \mathbb{C}^Z)$ and $R \in L(\mathbb{C}^Z, \mathbb{C}^X)$ are unitary, then $SA$ and $SB$ are within $\varepsilon$, and so are $AR$ and $BR$. If $|\lambda| = 1$, then $\lambda A$ and $\lambda B$ are within $\varepsilon$.
2. (Composition) Let $U_1, \dots, U_r, V_1, \dots, V_r \in L(\mathbb{C}^X, \mathbb{C}^X)$ be unitary, $r$ a natural number, with $U_t$ and $V_t$ within $\varepsilon_t$ for all $t$. Then $U_r \cdots U_1$ and $V_r \cdots V_1$ are within $\varepsilon_1 + \dots + \varepsilon_r$.
3. (Placing) Let $X_1, \dots, X_n$ be registers, $J : \{1, \dots, k\} \to \{1, \dots, n\}$ an injection and $A', B' \in L(\mathbb{C}^{X_J}, \mathbb{C}^{X_J})$, where $X_J = \operatorname{Seq}(X_{J(1)}, \dots, X_{J(k)})$. Then $A'$ and $B'$ are within $\varepsilon$ exactly when $A'_J$ and $B'_J$ are. For unitary $U, V \in L(\mathbb{C}^X, \mathbb{C}^X)$, $U$ and $V$ are within $\varepsilon$ exactly when $C(U)$ and $C(V)$ are.
4. (Circuits) Let $c = \bigl((G_1, J_1), \dots, (G_g, J_g)\bigr)$ and $c' = \bigl((G'_1, J_1), \dots, (G'_g, J_g)\bigr)$ be circuits on the same registers, $g \ge 1$. If there are $\lambda_1, \dots, \lambda_g$ of modulus $1$ with $G_t$ and $\lambda_tG'_t$ within $\varepsilon_t$ for all $t$, then $V_c$ and $\lambda_1 \cdots \lambda_g V_{c'}$ are within $\varepsilon_1 + \dots + \varepsilon_g$.
5. (Probabilities) Let $U, V \in L(\mathbb{C}^X, \mathbb{C}^Y)$ be unitary, $|\lambda| = 1$, and $U$ and $\lambda V$ within $\varepsilon$. If $v$ is a state vector of $X$ and $(P_a)_{a \in \Omega}$ a projective measurement of $Y$, then for every event $E \subseteq \Omega$ the probabilities of $E$ when measuring $Uv$ and when measuring $Vv$ differ by at most $\varepsilon$.
6. (Angles) Let $s$, $t$ be real. If $N \in L(\mathbb{C}^X, \mathbb{C}^X)$ is self-adjoint with $N^2 = \mathsf{I}$, then $R_N(s)$ and $R_N(t)$ are within $|s - t|$. Also $\mathsf{P}(s)$ and $\mathsf{P}(t)$ are within $|s - t|$.
:::

## 직관

길을 안내받아 걷는데 갈림길마다 방향이 아주 조금씩 틀렸다고 합시다. 틀린 정도가 매번 $\varepsilon$ 이하이면 $r$번 뒤의 위치는 많아야 $r\varepsilon$만큼 어긋납니다. 일반적인 계산에서는 작은 오차가 다음 단계에서 크게 불어날 수 있습니다. 여기서는 그런 일이 없습니다. 유니터리 사상은 두 벡터 사이의 거리를 바꾸지 않으므로, 이미 생긴 오차는 그대로 있고 새 오차만 더해집니다.

(3)은 한두 큐비트짜리 게이트의 오차를 그 큐비트들만 보고 재도 된다는 것입니다. 큰 레지스터의 상태벡터는 $J$ 밖의 자리의 값에 따라 여러 조각으로 나뉘고, 게이트는 조각마다 따로 작용합니다. 조각마다 오차의 비율이 $\varepsilon$ 이하이므로 전체도 그렇습니다.

(5)는 회로의 게이트를 조금 다른 것으로 바꾸어도 측정 결과의 확률이 조금만 달라진다는 것입니다. $\lambda$가 들어간 것은 전역 위상이 확률에 영향을 주지 않기 때문입니다.

## 증명

:::idea
유니터리 사상은 노름을 바꾸지 않는다. $U_2U_1 - V_2V_1 = U_2(U_1 - V_1) + (U_2 - V_2)V_1$로 나누면 각 항의 노름이 한 단계의 오차이다.
:::

:::hint
(3)에서는 자리의 순서를 바꾸어 $A'_J$를 $A' \otimes \mathsf{I}$로 고친 뒤 $\psi = \sum_q w_q \otimes e_q$로 쓴다.
:::

:::proof
이 증명에서 복소 내적공간의 노름을 **M**, 합친 레지스터와 텐서곱을 **D**, 양자 회로와 게이트를 **Q** 로 줄여 쓴다.

**(1)** (i) 상태벡터는 노름이 $1$인 벡터이므로 한쪽은 분명하다. $A$와 $B$가 $\varepsilon$ 안에 있다고 하자. $w = 0$이면 양쪽이 $0$이다. $w \ne 0$이면 M 의 (4)에 의해 $v = \lVert w \rVert^{-1}w$는 상태벡터이고, M 의 (3)에 의해 $\lVert Aw - Bw \rVert = \lVert w \rVert\, \lVert Av - Bv \rVert \le \varepsilon \lVert w \rVert$이다. $\varepsilon = 0$이면 모든 $w$에서 $Aw = Bw$이다.

(ii) [[triangle-inequality-in-complex-inner-product-space|복소 내적공간의 삼각부등식]]의 (3)에 의해 $\lVert Av - Dv \rVert \le \lVert Av - Bv \rVert + \lVert Bv - Dv \rVert$이다.

(iii) 유니터리 사상은 노름을 보존하므로(유니터리 사상의 (1)) $\lVert SAv - SBv \rVert = \lVert Av - Bv \rVert$이고, $Rv$는 상태벡터이므로 $\lVert ARv - BRv \rVert \le \varepsilon$이다. 마지막 문장은 M 의 (3)이다.

**(2)** $r$에 대한 [[mathematical-induction|수학적 귀납법]]으로 보인다. $r = 1$이면 가정이다. $r \ge 2$이고 $U' = U_{r-1} \cdots U_1$, $V' = V_{r-1} \cdots V_1$이라 하면, 귀납 가정과 (1)의 (iii)에 의해 $U_rU'$과 $U_rV'$은 $\varepsilon_1 + \dots + \varepsilon_{r-1}$ 안에 있고, $U_rV'$과 $V_rV'$은 $\varepsilon_r$ 안에 있다. (1)의 (ii)를 쓴다.

**(3)** 먼저 $X$, $Y$가 레지스터이고 $A, B \in L(\mathbb{C}^X, \mathbb{C}^X)$일 때, $A$와 $B$가 $\varepsilon$ 안에 있는 것은 정확히 $A \otimes \mathsf{I}_Y$와 $B \otimes \mathsf{I}_Y$가 $\varepsilon$ 안에 있을 때임을 보인다. $T = A - B$로 두면 D 의 (2)의 (ii)에 의해 $A \otimes \mathsf{I} - B \otimes \mathsf{I} = T \otimes \mathsf{I}$이다. $\psi \in \mathbb{C}^{X \times Y}$는 D 의 (1)의 (ii)에 의해 $\sum_{y \in Y} w_y \otimes e_y$($w_y \in \mathbb{C}^X$, $w_y(x) = \psi(x, y)$)로 쓰인다. 노름의 제곱은 값의 절댓값의 제곱의 합이므로(레지스터와 상태공간의 (1)의 (i))
$$
\begin{aligned}
\lVert \psi \rVert^2 &= \sum_{y \in Y} \lVert w_y \rVert^2, \\
\lVert (T \otimes \mathsf{I})\psi \rVert^2 &= \sum_{y \in Y} \lVert Tw_y \rVert^2
\end{aligned}
$$
이다. 뒤의 식은 $(T \otimes \mathsf{I})\psi = \sum_{y} Tw_y \otimes e_y$에 앞의 식을 쓴 것이다. $A$와 $B$가 $\varepsilon$ 안에 있으면 (1)의 (i)에 의해 $\lVert Tw_y \rVert^2 \le \varepsilon^2 \lVert w_y \rVert^2$이므로 $\lVert (T \otimes \mathsf{I})\psi \rVert \le \varepsilon \lVert \psi \rVert$이다. 거꾸로는 $y \in Y$를 하나 잡고 $\psi = w \otimes e_y$로 두면 $\lVert Tw \rVert \le \varepsilon \lVert w \rVert$이다.

$k < n$이면 Q 의 (5)의 (iii)에 의해 전단사 $\theta$가 있어 $U_\theta A'_JU_\theta^* = A' \otimes \mathsf{I}$이고 $U_\theta B'_JU_\theta^* = B' \otimes \mathsf{I}$이다. $k = n$이면 $J$가 전단사이므로 Q 의 (5)의 (i)에 의해 전단사 $\theta$가 있어 $U_\theta A'_JU_\theta^* = A'$이고 $B'$도 그렇다. (1)의 (iii)에 의해 $U_\theta$로 감싸거나 되돌려도 $\varepsilon$ 안에 있다는 것은 바뀌지 않으므로 첫 주장이 나온다.

$C(U)$와 $C(V)$에 대해서는, $w = e_0 \otimes w_0 + e_1 \otimes w_1$로 쓰면 제어 게이트의 (1)에 의해 $C(U)w - C(V)w = e_1 \otimes (Uw_1 - Vw_1)$이다. 이 벡터의 노름은 $\lVert Uw_1 - Vw_1 \rVert$이고 $\lVert w_1 \rVert \le \lVert w \rVert$이므로 한쪽이 나온다. 거꾸로는 $w_0 = 0$으로 둔다.

**(4)** Q 의 (1)의 (ii)에 의해 $(\lambda_tG'_t)_{J_t} = \lambda_t(G'_t)_{J_t}$이므로 (3)에 의해 $(G_t)_{J_t}$와 $\lambda_t(G'_t)_{J_t}$는 $\varepsilon_t$ 안에 있다. 이들은 유니터리 사상이므로(Q 의 (1)의 (iii), 유니터리 사상의 (8), (9)) (2)를 쓴다. $\lambda_t(G'_t)_{J_t}$들의 곱은 $\lambda_1 \cdots \lambda_g V_{c'}$이다.

**(5)** $Uv$와 $\lambda Vv$는 $Y$의 상태벡터이고 $\lVert Uv - \lambda Vv \rVert \le \varepsilon$이다. [[distinguishing-state-vectors|상태벡터의 구별]]의 (2)에 의해 두 상태벡터를 잴 때 $E$의 확률은 $\varepsilon$ 이하로 다르다. 확률은 $\lVert P_E(\lambda Vv) \rVert^2 = \lVert P_EVv \rVert^2$이므로 $\lambda Vv$와 $Vv$에서 같다.

**(6)** $v$가 $X$의 상태벡터이면 $Nv$도 노름이 $1$이다. $N^*N = N^2 = \mathsf{I}$여서 $N$이 유니터리 사상이기 때문이다(유니터리 사상의 (5)). 삼각부등식과 [[derivatives-of-cosine-and-sine|코사인과 사인의 도함수]]의 (3)에 의해
$$
\begin{aligned}
&\lVert R_N(s)v - R_N(t)v \rVert \\
&\quad \le |\cos(s/2) - \cos(t/2)| \\
&\qquad + |\sin(s/2) - \sin(t/2)| \\
&\quad \le \tfrac{1}{2}|s - t| + \tfrac{1}{2}|s - t|
\end{aligned}
$$
이다. 다음으로 $\mathsf{P}(s)v - \mathsf{P}(t)v = (\exp(is) - \exp(it))\,v(1)\,e_1$이고 $|v(1)| \le 1$이다. $u = (s - t)/2$로 두면 [[addition-law-of-complex-exponential|복소 지수함수의 덧셈 법칙]]의 (1), (5)와 [[cosine-and-sine|코사인과 사인]]의 (1), (3)에 의해
$$
\begin{aligned}
&|\exp(is) - \exp(it)| \\
&\quad = |\exp(iu) - \exp(-iu)| \\
&\quad = 2|\sin u| \le 2|u| = |s - t|
\end{aligned}
$$
이다. 첫 등호는 절댓값이 $1$인 $\exp(i(s + t)/2)$로 묶은 것이고, 부등호는 코사인과 사인의 도함수의 (3)이다.
:::

## 예시와 반례

:::example[각을 눈금에 맞추기]
$m$이 자연수이고, 회로의 게이트 가운데 $r$개가 $R_z(t)$ 꼴이라 합시다. 각 $t$를 가장 가까운 $2\pi/m$의 정수배로 바꾸면 $t$는 $\pi/m$ 이하로 달라집니다. (6)과 (4)에 의해 바꾼 회로가 정하는 작용소는 처음 것과 $r\pi/m$ 안에 있습니다. $r = 10$이고 $m = 10000$이면 $0.0032$보다 작습니다.
:::

:::example[오차가 정말로 더해지는 경우]
$U_1 = \dots = U_r = \mathsf{I}$이고 $V_1 = \dots = V_r = \mathsf{P}(t)$이면 곱은 $\mathsf{I}$와 $\mathsf{P}(rt)$입니다. $e_1$에서의 차의 노름은 한 단계에서 $2|\sin(t/2)|$, $r$단계 뒤에 $2|\sin(rt/2)|$입니다. $r = 2$이고 $t = \pi/3$이면 $1$과 $\sqrt{3}$입니다. $t$가 $0$에 가까우면 뒤의 것은 앞의 것의 $r$배에 가까우므로, 모든 경우에 통하는 어림으로는 (2)를 크게 줄일 수 없습니다.
:::

:::counterexample[기준 기저에서만 잰 오차]
두 큐비트에서 $h = \tfrac{1}{2}(e_{00} + e_{01} + e_{10} + e_{11})$이고 $V = \mathsf{I} - 2hh^*$라 합시다. $V$는 자기수반이고 $V^2 = \mathsf{I}$이므로 유니터리 사상입니다. 기준 기저의 벡터마다 $e_x - Ve_x = 2\langle e_x, h \rangle h = h$이므로 차의 노름은 $1$입니다. 그러나 $h - Vh = 2h$의 노름은 $2$입니다. 그러므로 $\mathsf{I}$와 $V$는 $1$ 안에 있지 않습니다. 정의에서 기준 기저만 보지 않고 모든 상태벡터를 보는 까닭입니다.
:::

:::counterexample[확률이 모두 같아도 가깝지 않은 두 작용소]
$\mathsf{I}$와 $-\mathsf{I}$는 어떤 상태벡터를 어떻게 재어도 결과의 확률이 같습니다. 그러나 모든 상태벡터 $v$에서 $\lVert v - (-v) \rVert = 2$이므로 $1$ 안에 있지 않습니다. (5)에서 $\lambda$를 허락한 것은 이런 경우를 담기 위해서입니다.
:::

## 확인 질문

:::check[두 유니터리 사상은 언제나 $2$ 안에 있을까요?]
네. 상태벡터 $v$에서 $\lVert Uv - Vv \rVert \le \lVert Uv \rVert + \lVert Vv \rVert = 2$입니다.
:::

:::check[게이트가 $1000$개인 회로에서 결과의 확률을 $0.01$ 이하로만 달라지게 하려면 게이트마다 오차를 얼마로 하면 충분할까요?]
$0.01 / 1000 = 0.00001$입니다. (4)에 의해 회로 전체는 $0.01$ 안에 있고, (5)에 의해 모든 사건의 확률이 $0.01$ 이하로 다릅니다.
:::
