---
title: 사영 측정
title_en: Projective Measurements
aliases: [projective measurement, 측정, 측정 뒤 상태벡터, post-measurement state, 정규직교 기저로 재기, 폰 노이만 측정]
kind: definition
field: quantum-theory
msc: ["81P15", "81P68"]
level: undergrad
summary: "더해서 항등사상이 되는 직교사영의 족을 사영 측정이라 하고, 상태벡터마다 결과의 확률과 측정 뒤의 상태벡터를 정한다. 서로 다른 사영의 합성은 영사상이고, 모든 사영 측정의 확률이 같은 두 상태벡터는 전역 위상만 다르다. 유니터리 사상을 쓴 뒤 재는 것과 같은 측정을 되풀이하는 것도 다룬다."
requires: [quantum-state-vector, rank-one-operators, quantum-register, sum-over-a-finite-set-in-an-abelian-group, sum-over-a-finite-set, discrete-probability-space, complex-adjoint-map, norm-in-complex-inner-product-space, unitary-map, matrices-and-linear-maps-over-a-field]
proof: full
sources:
  - ref: watrous-quantum-information
    loc: "Lesson 3, Projection matrices, pp.79–80; Projective measurements, pp.81–82; Irrelevance of global phases, pp.85–86; Lesson 9, 9.1 Density matrix basics, p.262; Lesson 14, Measurements from Pauli operations, p.406"
    checked: original
    note: "출처는 더해서 항등행렬이 되는 사영 행렬의 모임을 사영 측정이라 하고, 결과의 확률을 사영한 벡터의 노름의 제곱으로, 측정 뒤의 상태를 그 벡터를 정규화한 것으로 정한다. 기준 측정이 그 특수한 경우라고 적는다. (4)의 (i)과 같은 말이다. pp.85–86 은 전역 위상만 다른 두 상태가 유니터리 연산 뒤의 기준 측정에서 같은 확률을 준다는 것을 보인다. (5)의 한 방향과 이어진다. p.262 는 두 상태가 모든 측정에서 같은 결과의 통계를 주는 것과 밀도행렬이 같은 것이 같다고 적는다. (5)와 이어진다. p.406 은 Z ⊗ Z 를 재는 측정의 두 사영을 |00⟩, |11⟩ 과 |01⟩, |10⟩ 으로 나누어 적는다. 예시 '두 큐비트에서 두 값의 합을 재기'와 같은 측정이다."
  - ref: de-wolf-quantum-computing
    loc: "1.2.2절 Measurement, pp.4–5; 1장 연습문제 10, p.11"
    checked: original
    note: "출처는 사영의 합이 항등행렬이면 사영끼리 직교한다고 적는다. (1)의 첫 식과 같은 내용이고, 이 항목은 그것을 노름의 계산으로 증명한다. p.5 에는 정규직교 기저로 재는 것과, 기준이 되는 상태를 두 무리로 나누어 재는 측정이 있다. (4)의 (i), (ii)와 겹친다. 1장 연습문제 10 은 두 큐비트의 기준 벡터에서 두 비트의 합을 법 2 로 재는 사영 측정을 묻는다. 예시 '두 큐비트에서 두 값의 합을 재기'의 측정이다."
  - ref: lomonaco-rosetta-stone
    loc: "4.5절 Quantum measurement – General principles, p.15"
    checked: original
    note: "출처는 고윳값이 겹치지 않는 관측량을 잴 때의 확률과 측정 뒤의 상태를 정하고, 같은 측정을 되풀이하면 확률 1 로 같은 값이 나오고 상태가 그대로라고 적는다. (4)의 (i), (3)과 이어진다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
레지스터, 상태공간 $\mathbb{C}^X$, $\mathsf{I}$, 합성의 줄임 $ST$, 정규직교 기저 족은 [[quantum-register|레지스터와 상태공간]]의 것이고, $uv^*$와 직교사영은 [[rank-one-operators|두 벡터가 정하는 작용소와 직교사영]], 상태벡터, 기준 측정, 전역 위상은 [[quantum-state-vector|상태벡터와 전역 위상]]의 것이다. 작용소의 유한집합 위의 합은 [[sum-over-a-finite-set-in-an-abelian-group|아벨군 값의 유한집합 위의 합]]의 것이고, 이산 확률공간, 사건, 확률 질량 함수는 [[discrete-probability-space|이산 확률공간]]의 것이다. 영사상 $o$는 [[matrices-and-linear-maps-over-a-field|체 위의 행렬과 선형사상]], 수반사상은 [[complex-adjoint-map|복소 내적공간 사이의 수반사상]], 유니터리 사상은 [[unitary-map|유니터리 사상]]의 것이다. $X$, $Y$는 레지스터이다.

**사영 측정.** $A$가 공집합이 아닌 유한집합이고 $a \in A$마다 $\mathbb{C}^X$의 직교사영 $P_a$가 정해져 있다고 하자. $(P_a)_{a \in A}$가 $X$의 **사영 측정**(projective measurement)인 것은 정확히
$$
\sum_{a \in A} P_a = \mathsf{I}
$$
일 때이다. $A$의 원소를 이 측정의 **결과**라 한다. $P_a = o$인 $a$가 있어도 된다. $\psi$가 $X$의 상태벡터이고 $a \in A$일 때
$$
p_\psi(a) = \lVert P_a\psi \rVert^2
$$
을 $\psi$를 $(P_a)_{a \in A}$로 잴 때 **결과 $a$의 확률**이라 한다. $p_\psi(a) > 0$이면 상태벡터 $\lVert P_a\psi \rVert^{-1}P_a\psi$를 결과 $a$의 **측정 뒤 상태벡터**(post-measurement state vector)라 한다. $p_\psi(a) = 0$이면 측정 뒤 상태벡터를 정하지 않는다.

다음이 성립한다. 아래에서 $(P_a)_{a \in A}$는 $X$의 사영 측정이고 $\psi$, $\varphi$는 $X$의 상태벡터이다.

1. (서로 다른 결과의 사영) $a, b \in A$이고 $a \ne b$이면 $P_aP_b = o$이다. $E \subseteq A$일 때 $P_E = \sum_{a \in E} P_a$로 쓰면 $P_E$는 직교사영이고, $P_\emptyset = o$, $P_A = \mathsf{I}$이며, $E, F \subseteq A$이면 $P_EP_F = P_{E \cap F}$이다. 모든 $v \in \mathbb{C}^X$에서 $\lVert P_Ev \rVert^2 = \sum_{a \in E} \lVert P_av \rVert^2$이다.
2. (확률) $p_\psi(a) = \langle P_a\psi, \psi \rangle$이고, $(A, p_\psi)$는 이산 확률공간이다. 사건 $E \subseteq A$의 확률은 $\lVert P_E\psi \rVert^2 = \langle P_E\psi, \psi \rangle$이다.
3. (되풀이하기) $p_\psi(a) > 0$이고 $\psi_a$가 결과 $a$의 측정 뒤 상태벡터이면 $P_a\psi_a = \psi_a$이고 $p_{\psi_a}(a) = 1$이다. $\psi_a$를 같은 측정으로 잴 때 결과 $a$의 측정 뒤 상태벡터는 $\psi_a$이다.
4. (기저와 함수가 주는 측정)
   - (i) $(b_a)_{a \in A}$가 $\mathbb{C}^X$의 정규직교 기저 족이면 $(b_ab_a^*)_{a \in A}$는 사영 측정이다. 이 측정으로 재는 것을 $(b_a)_{a \in A}$**로 잰다**고 한다. 결과 $a$의 확률은 $|\langle \psi, b_a \rangle|^2$이고, 이것이 $0$보다 크면 측정 뒤 상태벡터는 $b_a$와 전역 위상만 다르다. 특히 $(e_x)_{x \in X}$로 잴 때 결과 $x$의 확률은 기준 측정의 확률 $m_\psi(x)$이다.
   - (ii) $g : X \to A$가 함수이고 $a \in A$마다 $Q_a = \sum_{x \in X,\, g(x) = a} e_xe_x^*$로 두면 $(Q_a)_{a \in A}$는 사영 측정이다. $(Q_a\psi)(x)$는 $g(x) = a$일 때 $\psi(x)$이고 $g(x) \ne a$일 때 $0$이다. 결과 $a$의 확률은 $\sum_{x \in X,\, g(x) = a} |\psi(x)|^2$이다. 이 측정을 "$g$의 값을 잰다"고 한다.
5. (모든 측정이 구별하지 못하는 상태벡터) $\psi$와 $\varphi$가 전역 위상만 다른 것은 정확히 $X$의 모든 사영 측정에서 $\psi$와 $\varphi$의 결과의 확률이 모두 같을 때이다. $\psi = c\varphi$이고 $p_\psi(a) > 0$이면 $\psi$의 측정 뒤 상태벡터는 $\varphi$의 측정 뒤 상태벡터의 $c$배이다.
6. (유니터리 사상을 쓴 뒤 재기) $|X| = |Y|$이고 $U \in L(\mathbb{C}^X, \mathbb{C}^Y)$가 유니터리 사상이며 $(R_a)_{a \in A}$가 $Y$의 사영 측정이라 하자.
   - (i) $(U^*R_aU)_{a \in A}$는 $X$의 사영 측정이다. $U\psi$를 $(R_a)_{a \in A}$로 잴 때와 $\psi$를 $(U^*R_aU)_{a \in A}$로 잴 때 결과의 확률은 같다. 그 확률이 $0$보다 큰 결과에서 앞의 측정 뒤 상태벡터는 뒤의 측정 뒤 상태벡터를 $U$로 보낸 것이다.
   - (ii) $(b_y)_{y \in Y}$가 $\mathbb{C}^X$의 정규직교 기저 족이고 모든 $y \in Y$에서 $Ub_y = e_y$이면, $\psi$를 $(b_y)_{y \in Y}$로 잴 때 결과 $y$의 확률은 $U\psi$의 기준 측정의 확률 $m_{U\psi}(y)$이다.
7. (차례로 재기) $B$가 공집합이 아닌 유한집합이고 $(Q_b)_{b \in B}$도 $X$의 사영 측정이라 하자. $(a, b) \in A \times B$에서의 값이 $\lVert Q_bP_a\psi \rVert^2$인 함수는 $A \times B$ 위의 이산 확률공간을 준다. $p_\psi(a) > 0$이고 $\psi_a$가 결과 $a$의 측정 뒤 상태벡터이면, $\psi_a$를 $(Q_b)_{b \in B}$로 잴 때 결과 $b$의 확률 $q$에 대하여 $\lVert Q_bP_a\psi \rVert^2 = p_\psi(a)\, q$이다.
:::

:::english
Registers, state spaces, $\mathsf{I}$ and orthonormal basis families are as in the entry on registers and state spaces; $uv^*$ and orthogonal projections are as in the entry on the operators determined by two vectors; state vectors, the standard basis measurement and global phase are as in the entry on state vectors. $X$, $Y$ are registers.

**Projective measurements.** Let $A$ be a nonempty finite set and let $P_a$ be an orthogonal projection on $\mathbb{C}^X$ for each $a \in A$. Then $(P_a)_{a \in A}$ is a **projective measurement** of $X$ exactly when $\sum_{a \in A} P_a = \mathsf{I}$. The elements of $A$ are its **outcomes**. It is allowed that $P_a = o$ for some $a$. For a state vector $\psi$ of $X$ and $a \in A$, $p_\psi(a) = \lVert P_a\psi \rVert^2$ is the **probability of the outcome $a$** when $\psi$ is measured by $(P_a)_{a \in A}$. If $p_\psi(a) > 0$, the state vector $\lVert P_a\psi \rVert^{-1}P_a\psi$ is the **post-measurement state vector** of the outcome $a$. If $p_\psi(a) = 0$, no post-measurement state vector is defined.

Let $(P_a)_{a \in A}$ be a projective measurement of $X$ and $\psi$, $\varphi$ state vectors of $X$.

1. (Projections of different outcomes) If $a, b \in A$ and $a \ne b$, then $P_aP_b = o$. For $E \subseteq A$ write $P_E = \sum_{a \in E} P_a$. Then $P_E$ is an orthogonal projection, $P_\emptyset = o$, $P_A = \mathsf{I}$, and $P_EP_F = P_{E \cap F}$ for $E, F \subseteq A$. For all $v \in \mathbb{C}^X$, $\lVert P_Ev \rVert^2 = \sum_{a \in E} \lVert P_av \rVert^2$.
2. (Probabilities) $p_\psi(a) = \langle P_a\psi, \psi \rangle$, and $(A, p_\psi)$ is a discrete probability space. The probability of an event $E \subseteq A$ is $\lVert P_E\psi \rVert^2 = \langle P_E\psi, \psi \rangle$.
3. (Repeating) If $p_\psi(a) > 0$ and $\psi_a$ is the post-measurement state vector of the outcome $a$, then $P_a\psi_a = \psi_a$ and $p_{\psi_a}(a) = 1$. When $\psi_a$ is measured by the same measurement, the post-measurement state vector of the outcome $a$ is $\psi_a$.
4. (Measurements from bases and functions)
   - (i) If $(b_a)_{a \in A}$ is an orthonormal basis family of $\mathbb{C}^X$, then $(b_ab_a^*)_{a \in A}$ is a projective measurement. Measuring by it is called measuring **in** $(b_a)_{a \in A}$. The probability of the outcome $a$ is $|\langle \psi, b_a \rangle|^2$, and if this is positive, the post-measurement state vector equals $b_a$ up to a global phase. In particular, measuring in $(e_x)_{x \in X}$ gives the outcome $x$ with the probability $m_\psi(x)$ of the standard basis measurement.
   - (ii) If $g : X \to A$ is a function and $Q_a = \sum_{x \in X,\, g(x) = a} e_xe_x^*$ for $a \in A$, then $(Q_a)_{a \in A}$ is a projective measurement. The value $(Q_a\psi)(x)$ is $\psi(x)$ if $g(x) = a$ and $0$ if $g(x) \ne a$. The probability of the outcome $a$ is $\sum_{x \in X,\, g(x) = a} |\psi(x)|^2$. This is called measuring the value of $g$.
5. (State vectors no measurement distinguishes) $\psi$ and $\varphi$ are equal up to a global phase exactly when, for every projective measurement of $X$, all outcomes have the same probabilities for $\psi$ and for $\varphi$. If $\psi = c\varphi$ and $p_\psi(a) > 0$, the post-measurement state vector of $\psi$ is $c$ times that of $\varphi$.
6. (Measuring after a unitary map) Let $|X| = |Y|$, let $U \in L(\mathbb{C}^X, \mathbb{C}^Y)$ be unitary and let $(R_a)_{a \in A}$ be a projective measurement of $Y$.
   - (i) $(U^*R_aU)_{a \in A}$ is a projective measurement of $X$. Measuring $U\psi$ by $(R_a)_{a \in A}$ and measuring $\psi$ by $(U^*R_aU)_{a \in A}$ give the same probabilities. For an outcome of positive probability, the former post-measurement state vector is the image under $U$ of the latter.
   - (ii) If $(b_y)_{y \in Y}$ is an orthonormal basis family of $\mathbb{C}^X$ with $Ub_y = e_y$ for all $y \in Y$, then the probability of the outcome $y$ when $\psi$ is measured in $(b_y)_{y \in Y}$ is the probability $m_{U\psi}(y)$ of the standard basis measurement of $U\psi$.
7. (Measuring in succession) Let $B$ be a nonempty finite set and $(Q_b)_{b \in B}$ another projective measurement of $X$. The function with value $\lVert Q_bP_a\psi \rVert^2$ at $(a, b) \in A \times B$ makes $A \times B$ a discrete probability space. If $p_\psi(a) > 0$, $\psi_a$ is the post-measurement state vector of the outcome $a$, and $q$ is the probability of the outcome $b$ when $\psi_a$ is measured by $(Q_b)_{b \in B}$, then $\lVert Q_bP_a\psi \rVert^2 = p_\psi(a)\, q$.
:::

## 직관

사영 측정은 상태공간을 서로 수직인 부분공간들로 나누어 놓고, 상태벡터가 어느 부분공간에 있느냐고 묻는 일입니다. 상태벡터가 여러 부분공간에 걸쳐 있으면 답은 하나로 정해지지 않고, 각 부분공간에 내린 그림자의 길이의 제곱이 그 답이 나올 확률입니다. 수직인 조각들의 길이의 제곱을 더하면 피타고라스 정리에 의해 $1$이 되므로 확률로 읽을 수 있습니다.

결과가 나온 뒤에는 상태벡터도 바뀐다고 정합니다. 결과 $a$가 나오면 그림자만 남기고, 길이를 다시 $1$로 맞춥니다. 그래서 같은 질문을 곧바로 되풀이하면 같은 답이 나옵니다. 반면에 다른 질문을 사이에 끼우면 (7)의 확률이 재는 순서에 따라 달라질 수 있습니다.

정의에서는 사영들이 서로 수직이라고 요구하지 않았습니다. 모두 더해 $\mathsf{I}$가 된다는 조건만으로 (1)이 따라 나옵니다. 어떤 부분공간의 벡터가 다른 부분공간에도 그림자를 남기면 길이의 제곱의 합이 처음보다 커지기 때문입니다.

(6)은 재는 장치를 바꾸는 대신 상태벡터를 먼저 돌려도 된다는 말입니다. 그래서 기준 측정 하나와 유니터리 사상만 있으면 어떤 정규직교 기저로 재는 확률도 얻을 수 있습니다.

## 증명

:::idea
(1)의 첫 식이 핵심이다. $v = P_bv$인 벡터에서 $\lVert v \rVert^2 = \sum_a \lVert P_av \rVert^2$을 쓰면 $a = b$인 항이 이미 왼쪽 전부이므로 다른 항은 모두 $0$이다. 나머지는 (1)과 직교사영의 성질에서 나온다. (5)는 $\varphi\varphi^*$와 $\mathsf{I} - \varphi\varphi^*$ 두 결과로 재어 본다.
:::

:::hint
$P$가 직교사영이면 $\langle Pv, v \rangle = \lVert Pv \rVert^2$이다. 이것을 모든 $a$에 대하여 더한다.
:::

:::hint
(5)에서 $\varphi$를 $\varphi\varphi^*$로 재면 확률이 $1$이다.
:::

:::proof
두 벡터가 정하는 작용소와 직교사영의 (5)를 이 증명에서 **사영의 성질**이라 부른다.

**(1)** $v \in \mathbb{C}^X$이면 사영의 성질의 (iv)와 $\sum_{a \in A} P_a = \mathsf{I}$에 의해
$$
\lVert v \rVert^2 = \sum_{a \in A} \langle P_av, v \rangle = \sum_{a \in A} \lVert P_av \rVert^2
$$
이다. $b \in A$, $w \in \mathbb{C}^X$이고 $v = P_bw$라 하자. $P_bv = v$이므로 오른쪽에서 $a = b$인 항은 $\lVert v \rVert^2$이고, 따라서 $b$와 다른 $a$에 대한 $\lVert P_av \rVert^2$의 합은 $0$이다. 항이 모두 $0$ 이상이므로 [[sum-over-a-finite-set|유한집합 위의 합]]의 (5)의 (iii)에 의해 항 하나하나가 $0$ 이하이고, $a \ne b$이면 $P_aP_bw = P_av = 0$이다. $w$는 임의이므로 $P_aP_b = o$이다.

$E, F \subseteq A$라 하자. 합성을 합에 나누어 쓰면(아벨군 값의 유한집합 위의 합의 (6)의 (iii)) $P_EP_F = \sum_{a \in E} \sum_{b \in F} P_aP_b$이고, $a \ne b$인 항은 $o$, $a = b$인 항은 $P_a$이므로 $P_EP_F = P_{E \cap F}$이다. 특히 $P_EP_E = P_E$이다. 수반은 합을 보존하므로 $(P_E)^* = P_E$이고, 사영의 성질의 (i)에 의해 $P_E$는 직교사영이다. $P_\emptyset$은 빈 합이므로 $o$이고 $P_A = \mathsf{I}$는 정의이다. 끝으로 사영의 성질의 (iv)를 $P_E$와 각 $P_a$에 쓰면
$$
\begin{aligned}
\lVert P_Ev \rVert^2 &= \langle P_Ev, v \rangle \\
&= \sum_{a \in E} \langle P_av, v \rangle = \sum_{a \in E} \lVert P_av \rVert^2
\end{aligned}
$$
이다.

**(2)** 첫 식은 사영의 성질의 (iv)이다. 모든 $a$에서 $0 \le p_\psi(a)$이고, (1)을 $E = A$에 쓰면 $\sum_{a \in A} p_\psi(a) = \lVert \psi \rVert^2 = 1$이다. $A$는 유한집합이므로 이산 확률공간의 (3)에 의해 $(A, p_\psi)$는 이산 확률공간이고, 사건 $E$의 확률은 $\sum_{a \in E} \lVert P_a\psi \rVert^2 = \lVert P_E\psi \rVert^2$이다.

**(3)** $P_aP_a = P_a$이므로 $P_a\psi_a = \lVert P_a\psi \rVert^{-1}P_aP_a\psi = \psi_a$이다. 따라서 $p_{\psi_a}(a) = \lVert \psi_a \rVert^2 = 1$이고, 측정 뒤 상태벡터는 $1^{-1}P_a\psi_a = \psi_a$이다.

**(4)** (i) $\mathbb{C}^X \ne \{0\}$이므로 $A \ne \emptyset$이다. $b_a$는 단위벡터이므로 사영의 성질의 (ii)에 의해 $b_ab_a^*$는 직교사영이고, 두 벡터가 정하는 작용소와 직교사영의 (4)에 의해 합은 $\mathsf{I}$이다. $(b_ab_a^*)\psi = \langle \psi, b_a \rangle\, b_a$이므로 확률은 $|\langle \psi, b_a \rangle|^2$이다. $c = \langle \psi, b_a \rangle \ne 0$이면 측정 뒤 상태벡터는 $(|c|^{-1}c)\, b_a$이고 $\bigl||c|^{-1}c\bigr| = 1$이다. 마지막 문장은 상태벡터와 전역 위상의 (1)이다.

(ii) $a \in A$라 하자. $(e_x)$ 가운데 $g(x) = a$인 $x$만 모은 족은 정규직교 족이므로 사영의 성질의 (ii)에 의해 $Q_a$는 직교사영이다. 아벨군 값의 유한집합 위의 합의 (8)에 의해 $\sum_{a \in A} Q_a = \sum_{x \in X} e_xe_x^* = \mathsf{I}$이다. $X \ne \emptyset$이고 $g$가 함수이므로 $A \ne \emptyset$이다. $Q_a\psi = \sum_{x \in X,\, g(x) = a} \psi(x)\, e_x$이므로 그 값은 진술과 같고, 노름의 제곱은 레지스터와 상태공간의 (1)의 (i)에 의해 $\sum_{x \in X,\, g(x) = a} |\psi(x)|^2$이다.

**(5)** $\psi = c\varphi$이고 $|c| = 1$이면 $P_a\psi = c\,P_a\varphi$이므로 $\lVert P_a\psi \rVert = \lVert P_a\varphi \rVert$이다. 따라서 확률이 같고, 확률이 $0$보다 크면 $\lVert P_a\psi \rVert^{-1}P_a\psi = c\, \lVert P_a\varphi \rVert^{-1}P_a\varphi$이다.

거꾸로 모든 사영 측정에서 확률이 같다고 하자. $R_1 = \varphi\varphi^*$, $R_2 = \mathsf{I} - \varphi\varphi^*$로 두면 사영의 성질의 (ii), (v)에 의해 둘 다 직교사영이고 합이 $\mathsf{I}$이므로 $(R_a)_{a \in \{1, 2\}}$는 사영 측정이다. 결과 $1$의 확률은 $\psi$에서 $\lVert \langle \psi, \varphi \rangle\, \varphi \rVert^2 = |\langle \psi, \varphi \rangle|^2$이고 $\varphi$에서 $|\langle \varphi, \varphi \rangle|^2 = 1$이다. 따라서 $|\langle \psi, \varphi \rangle| = 1$이고, 상태벡터와 전역 위상의 (3)의 (iii)에 의해 $\psi$와 $\varphi$는 전역 위상만 다르다.

**(6)** (i) 사영의 성질의 (vi)에 의해 $U^*R_aU$는 직교사영이고, $\sum_{a \in A} U^*R_aU = U^*\bigl(\sum_{a \in A} R_a\bigr)U = U^*U = \mathsf{I}$이다. 레지스터와 상태공간의 (3)의 (ii)에 의해 $UU^* = \mathsf{I}$이므로
$$
U(U^*R_aU)\psi = R_aU\psi
$$
이다. $U$는 노름을 보존하므로 $\lVert (U^*R_aU)\psi \rVert = \lVert R_aU\psi \rVert$이다. 이 값이 $0$보다 크면 그 역수를 위 식의 양쪽에 곱해 측정 뒤 상태벡터에 관한 문장을 얻는다.

(ii) $U$는 내적을 보존하므로 $\langle \psi, b_y \rangle = \langle U\psi, Ub_y \rangle = \langle U\psi, e_y \rangle$이다. (4)의 (i)과 상태벡터와 전역 위상의 (1)에 의해 두 확률은 같다.

**(7)** (1)을 $(Q_b)_{b \in B}$와 $v = P_a\psi$, $E = B$에 쓰면 $\sum_{b \in B} \lVert Q_bP_a\psi \rVert^2 = \lVert P_a\psi \rVert^2$이고, 이것을 $a$에 대하여 더하면 (2)에 의해 $1$이다. 유한집합 위의 합의 (7)에 의해 이것은 $A \times B$ 위의 합이고, $A \times B$는 유한집합이므로 이산 확률공간의 (3)에 의해 첫 문장이 나온다. $P_a\psi = \lVert P_a\psi \rVert\, \psi_a$이므로 $\lVert Q_bP_a\psi \rVert^2 = \lVert P_a\psi \rVert^2\, \lVert Q_b\psi_a \rVert^2 = p_\psi(a)\, q$이다.
:::

## 예시와 반례

:::example[두 큐비트에서 두 값의 합을 재기]
$X = \mathbb{Z}_2^2$이고 $g(x_1x_2) = x_1 + x_2 \in \mathbb{Z}_2$라 합시다. $g$의 값을 재는 측정은 $Q_0 = e_{00}e_{00}^* + e_{11}e_{11}^*$와 $Q_1 = e_{01}e_{01}^* + e_{10}e_{10}^*$로 이루어집니다. 상태벡터 $\psi = \tfrac{1}{\sqrt{6}}(e_{00} + 2e_{01} + ie_{11})$에서 결과 $0$의 확률은 $\tfrac{1}{6} + \tfrac{1}{6} = \tfrac{1}{3}$이고 측정 뒤 상태벡터는 $\tfrac{1}{\sqrt{2}}(e_{00} + ie_{11})$입니다. 결과 $1$의 확률은 $\tfrac{4}{6} = \tfrac{2}{3}$이고 측정 뒤 상태벡터는 $e_{01}$입니다. 결과 $0$에서는 $00$과 $11$의 계수의 비가 그대로 남습니다.
:::

:::example[다른 정규직교 기저로 재기]
큐비트에서 $b_0 = \tfrac{1}{5}(3e_0 + 4e_1)$, $b_1 = \tfrac{1}{5}(4e_0 - 3e_1)$은 정규직교 기저 족입니다. $e_0$을 이 족으로 재면 (4)의 (i)에 의해 결과 $0$의 확률은 $\tfrac{9}{25}$, 결과 $1$의 확률은 $\tfrac{16}{25}$입니다. 기준 측정에서는 $e_0$의 결과가 확률 $1$로 $0$이었습니다. 같은 상태벡터라도 어떤 측정을 하는지에 따라 결과가 확실하기도 하고 그렇지 않기도 합니다.
:::

:::counterexample[재는 순서를 바꾸면 확률이 달라지는 경우]
큐비트에서 $(P_0, P_1) = (e_0e_0^*, e_1e_1^*)$이고, $b_0 = \tfrac{1}{\sqrt{2}}(e_0 + e_1)$, $b_1 = \tfrac{1}{\sqrt{2}}(e_0 - e_1)$에 대하여 $(Q_0, Q_1) = (b_0b_0^*, b_1b_1^*)$라 합시다. $\psi = e_0$이면 $\lVert Q_1P_1\psi \rVert^2 = 0$입니다. 순서를 바꾸면 $Q_1\psi = \tfrac{1}{\sqrt{2}}b_1$이고 $P_1Q_1\psi = -\tfrac{1}{2}e_1$이므로 $\lVert P_1Q_1\psi \rVert^2 = \tfrac{1}{4}$입니다. 두 측정의 결과가 모두 $1$일 확률이 순서에 따라 $0$이기도 하고 $\tfrac{1}{4}$이기도 합니다.
:::

:::counterexample[합이 항등사상이지만 직교사영이 아닌 족]
$P_1 = P_2 = \tfrac{1}{2}\mathsf{I}$이면 합은 $\mathsf{I}$이지만 $P_1P_1 = \tfrac{1}{4}\mathsf{I} \ne P_1$이므로 사영 측정이 아닙니다. $P_1P_2 = \tfrac{1}{4}\mathsf{I} \ne o$여서 (1)도 성립하지 않습니다. 상태벡터 $\psi$에서 $\lVert P_1\psi \rVert^2 + \lVert P_2\psi \rVert^2 = \tfrac{1}{2}$이므로 노름의 제곱을 확률로 읽을 수도 없습니다.
:::

## 확인 질문

:::check[결과 집합 $A$의 원소가 하나뿐인 사영 측정은 무엇일까요?]
$A = \{a\}$이면 정의에 의해 $P_a = \mathsf{I}$입니다. 결과 $a$의 확률은 언제나 $1$이고 측정 뒤 상태벡터는 $\psi$ 자신입니다. 아무것도 묻지 않는 측정입니다.
:::

:::check[$|X| = n$이고 $X$의 사영 측정 $(P_a)_{a \in A}$의 모든 $P_a$가 $o$가 아니면, $A$의 원소는 많아야 몇 개일까요?]
$n$개입니다. [[rank-one-operators|두 벡터가 정하는 작용소와 직교사영]]의 (5)의 (iii)에 의해 $\operatorname{tr} P_a$는 $\operatorname{Ran} P_a$의 차원이고, $P_a \ne o$이면 $1$ 이상입니다. 대각합을 모두 더하면 $\operatorname{tr} \mathsf{I} = n$이므로 $|A| \le n$입니다. 정규직교 기저로 재는 측정에서 $|A| = n$입니다.
:::
