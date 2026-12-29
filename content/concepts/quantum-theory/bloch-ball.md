---
title: 블로흐 공
title_en: The Bloch Ball
aliases: [Bloch ball, Bloch sphere, Bloch vector, 블로흐 구면, 블로흐 벡터, 큐비트의 밀도작용소]
kind: theorem
field: quantum-theory
msc: ["81P16"]
level: undergrad
summary: "큐비트의 밀도작용소는 파울리 작용소로 전개한 세 실수 계수로 정해지고, 그 점들은 반지름이 1인 닫힌 공을 이룬다. 순수한 밀도작용소는 정확히 공의 경계에 있다. 섞기는 점의 평균, 직교하는 상태벡터는 마주 보는 두 점, 유니터리 사상은 내적을 보존하는 선형사상에 대응한다."
requires: [density-operator, positive-semidefinite-complex-operator, pauli-and-hadamard-operators, quantum-register, rank-one-operators, quantum-state-vector, unitary-map, complex-self-adjoint-map, eigenvalue-over-a-field, trace-of-linear-map-over-a-field, discrete-probability-space, real-function-space, square-root-exists, complex-conjugate]
proof: full
sources:
  - ref: watrous-quantum-information
    loc: "Lesson 9, Bloch sphere, pp.269–276"
    checked: original
    note: "출처는 큐비트의 순수 상태를 두 각으로 매개화하고 그 밀도행렬을 파울리 행렬로 전개해 구면의 점으로 나타내고, 여러 순수 상태의 자리를 보인 뒤, 밀도행렬의 볼록 결합이 점의 볼록 결합에 대응하므로 섞인 상태는 공의 안쪽에 놓인다고 설명한다. 이 항목은 각을 쓰지 않고 파울리 작용소의 대각합으로 좌표를 정한다. '축 위의 여섯 점'은 pp.272–273 의 예와 같은 여섯 상태이다. pp.275–276 은 |0⟩ 과 |+⟩ 를 반씩 섞은 점을 고유벡터 둘을 섞은 것으로도 적으며, '섞은 점의 고윳값'과 둘째 확인 질문이 같은 발상이다."
  - ref: de-wolf-quantum-computing
    loc: "15장 연습문제 1, pp.132–133"
    checked: original
    note: "연습문제는 큐비트의 밀도행렬을 파울리 행렬로 전개한 실수 계수, 제곱의 대각합, 계수의 제곱의 합이 1 이하라는 것, 순수한 경우가 정확히 등호라는 것을 묻는다. (1)–(4)의 내용과 겹치며, 증명은 이 항목에서 썼다. 문제 뒤의 설명은 한 큐비트 게이트가 구면의 회전에 해당한다고 적고, (6)이 이것과 이어진다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
큐비트의 상태공간 $\mathbb{C}^{\mathbb{Z}_2}$, 작용소의 성분, $\mathsf{I}$는 [[quantum-register|레지스터와 상태공간]]의 것이고, 파울리 작용소 $\mathsf{X}$, $\mathsf{Y}$, $\mathsf{Z}$는 [[pauli-and-hadamard-operators|파울리 작용소와 아다마르 작용소]], $uv^*$와 직교사영은 [[rank-one-operators|두 벡터가 정하는 작용소와 직교사영]], 상태벡터와 전역 위상은 [[quantum-state-vector|상태벡터와 전역 위상]], 밀도작용소, 순수하다는 말, 섞기는 [[density-operator|밀도작용소]]의 것이다. 자기수반은 [[complex-self-adjoint-map|복소 자기수반사상과 에르미트 행렬]], 유니터리 사상은 [[unitary-map|유니터리 사상]], 고윳값은 [[eigenvalue-over-a-field|체 위의 고윳값과 대각화]], $\operatorname{tr}$은 [[trace-of-linear-map-over-a-field|체 위의 선형사상의 대각합]], 이산 확률공간은 [[discrete-probability-space|이산 확률공간]], $\mathbb{R}^3$은 [[real-function-space|실숫값 함수의 공간과 ℝⁿ]], 제곱근은 [[square-root-exists|제곱근의 존재]], $\overline{z}$, $\operatorname{Re}$, $\operatorname{Im}$은 [[complex-conjugate|켤레복소수]]의 것이다.

$r = (r_1, r_2, r_3)$과 $s = (s_1, s_2, s_3)$이 $\mathbb{R}^3$의 원소일 때 $r \cdot s = r_1s_1 + r_2s_2 + r_3s_3$, $|r| = \sqrt{r \cdot r}$로 쓰고
$$
\rho_r = \tfrac{1}{2}(\mathsf{I} + r_1\mathsf{X} + r_2\mathsf{Y} + r_3\mathsf{Z})
$$
로 둔다. $\{r \in \mathbb{R}^3 : |r| \le 1\}$을 **블로흐 공**(Bloch ball)이라 한다. 다음이 성립한다.

1. (좌표) $\rho_r$는 자기수반이고 대각합이 $1$이다. 거꾸로 $T \in L(\mathbb{C}^{\mathbb{Z}_2}, \mathbb{C}^{\mathbb{Z}_2})$가 자기수반이고 $\operatorname{tr} T = 1$이면 $T = \rho_r$인 $r \in \mathbb{R}^3$이 정확히 하나 있고
   $$
   \begin{aligned}
   r_1 &= \operatorname{tr}(\mathsf{X}T), \\
   r_2 &= \operatorname{tr}(\mathsf{Y}T), \\
   r_3 &= \operatorname{tr}(\mathsf{Z}T)
   \end{aligned}
   $$
   이다.
2. (고윳값과 대각합) $r, s \in \mathbb{R}^3$이면 $\operatorname{tr}(\rho_r\rho_s) = \tfrac{1}{2}(1 + r \cdot s)$이다. $n \in \mathbb{R}^3$이고 $|n| = 1$이면 $\rho_n$과 $\rho_{-n}$은 합이 $\mathsf{I}$이고 상의 차원이 $1$인 직교사영이다. $r = |r|\,n$이면
   $$
   \rho_r = \tfrac{1}{2}(1 + |r|)\,\rho_n + \tfrac{1}{2}(1 - |r|)\,\rho_{-n}
   $$
   이고, $\rho_r$의 고윳값은 $\tfrac{1}{2}(1 + |r|)$과 $\tfrac{1}{2}(1 - |r|)$이다. 모든 $r$에 이런 $n$이 있다.
3. (블로흐 공) $\rho_r$가 밀도작용소인 것은 정확히 $|r| \le 1$일 때이다. 따라서 $r$에 $\rho_r$를 대응시키는 것은 블로흐 공에서 큐비트의 밀도작용소 전체로의 전단사이다. 밀도작용소 $\rho = \rho_r$의 $r$를 $\rho$의 **블로흐 벡터**(Bloch vector)라 한다.
4. (경계) 밀도작용소 $\rho_r$가 순수한 것은 정확히 $|r| = 1$일 때이다.
   - (i) $\psi = \alpha e_0 + \beta e_1$이 상태벡터이면 $\psi\psi^*$의 블로흐 벡터 $r$는
     $$
     \begin{aligned}
     r_1 &= 2\operatorname{Re}(\overline{\alpha}\beta), \\
     r_2 &= 2\operatorname{Im}(\overline{\alpha}\beta), \\
     r_3 &= |\alpha|^2 - |\beta|^2
     \end{aligned}
     $$
     이다. $|n| = 1$이면 $\rho_n = \psi\psi^*$인 상태벡터 $\psi$가 있고, 그런 $\psi$끼리는 전역 위상만 다르다.
   - (ii) $\psi$, $\varphi$가 상태벡터이고 $r$, $s$가 $\psi\psi^*$, $\varphi\varphi^*$의 블로흐 벡터이면 $|\langle \psi, \varphi \rangle|^2 = \tfrac{1}{2}(1 + r \cdot s)$이다. $\langle \psi, \varphi \rangle = 0$인 것은 정확히 $s = -r$일 때이다.
5. (섞기와 재기) $K$가 유한집합, $(K, q)$가 이산 확률공간이고 $k \in K$마다 $r^{(k)}$가 블로흐 공의 점이면 $\sum_{k \in K} q(k)\,\rho_{r^{(k)}} = \rho_t$이다. 여기서 $t = \sum_{k \in K} q(k)\,r^{(k)}$이고 $|t| \le 1$이다. $|r| \le 1$, $|n| = 1$이면 밀도작용소 $\rho_r$를 두 결과의 사영 측정 $\rho_n$, $\rho_{-n}$으로 잴 때 $\rho_n$ 쪽의 확률은 $\tfrac{1}{2}(1 + r \cdot n)$이다.
6. (유니터리 사상) $U \in L(\mathbb{C}^{\mathbb{Z}_2}, \mathbb{C}^{\mathbb{Z}_2})$가 유니터리 사상이면, 모든 $r \in \mathbb{R}^3$에서 $U\rho_rU^* = \rho_{R(r)}$인 함수 $R : \mathbb{R}^3 \to \mathbb{R}^3$이 정확히 하나 있다. $R$는 선형사상이고 모든 $r, s \in \mathbb{R}^3$에서 $R(r) \cdot R(s) = r \cdot s$이다.
:::

:::english
The state space $\mathbb{C}^{\mathbb{Z}_2}$ of a qubit, entries of operators and $\mathsf{I}$ are as in the entry on registers and state spaces; the Pauli operators $\mathsf{X}$, $\mathsf{Y}$, $\mathsf{Z}$, the operators $uv^*$, orthogonal projections, state vectors, global phase, density operators, purity and mixing are as in their entries.

For $r = (r_1, r_2, r_3)$ and $s = (s_1, s_2, s_3)$ in $\mathbb{R}^3$ write $r \cdot s = r_1s_1 + r_2s_2 + r_3s_3$ and $|r| = \sqrt{r \cdot r}$, and let $\rho_r = \tfrac{1}{2}(\mathsf{I} + r_1\mathsf{X} + r_2\mathsf{Y} + r_3\mathsf{Z})$. The set $\{r \in \mathbb{R}^3 : |r| \le 1\}$ is called the **Bloch ball**. The following hold.

1. (Coordinates) $\rho_r$ is self-adjoint with trace $1$. Conversely, if $T \in L(\mathbb{C}^{\mathbb{Z}_2}, \mathbb{C}^{\mathbb{Z}_2})$ is self-adjoint and $\operatorname{tr} T = 1$, there is exactly one $r \in \mathbb{R}^3$ with $T = \rho_r$, and $r_1 = \operatorname{tr}(\mathsf{X}T)$, $r_2 = \operatorname{tr}(\mathsf{Y}T)$, $r_3 = \operatorname{tr}(\mathsf{Z}T)$.
2. (Eigenvalues and traces) For $r, s \in \mathbb{R}^3$, $\operatorname{tr}(\rho_r\rho_s) = \tfrac{1}{2}(1 + r \cdot s)$. If $n \in \mathbb{R}^3$ and $|n| = 1$, then $\rho_n$ and $\rho_{-n}$ are orthogonal projections with one-dimensional range and sum $\mathsf{I}$. If $r = |r|\,n$, then $\rho_r = \tfrac{1}{2}(1 + |r|)\,\rho_n + \tfrac{1}{2}(1 - |r|)\,\rho_{-n}$, and the eigenvalues of $\rho_r$ are $\tfrac{1}{2}(1 + |r|)$ and $\tfrac{1}{2}(1 - |r|)$. Every $r$ has such an $n$.
3. (The Bloch ball) $\rho_r$ is a density operator exactly when $|r| \le 1$. Hence assigning $\rho_r$ to $r$ is a bijection from the Bloch ball onto the set of density operators of a qubit. For a density operator $\rho = \rho_r$, $r$ is called the **Bloch vector** of $\rho$.
4. (The boundary) A density operator $\rho_r$ is pure exactly when $|r| = 1$.
   - (i) If $\psi = \alpha e_0 + \beta e_1$ is a state vector, the Bloch vector of $\psi\psi^*$ is $\bigl(2\operatorname{Re}(\overline{\alpha}\beta),\ 2\operatorname{Im}(\overline{\alpha}\beta),\ |\alpha|^2 - |\beta|^2\bigr)$. If $|n| = 1$, there is a state vector $\psi$ with $\rho_n = \psi\psi^*$, and any two such $\psi$ are equal up to a global phase.
   - (ii) If $\psi$, $\varphi$ are state vectors and $r$, $s$ are the Bloch vectors of $\psi\psi^*$, $\varphi\varphi^*$, then $|\langle \psi, \varphi \rangle|^2 = \tfrac{1}{2}(1 + r \cdot s)$. Moreover $\langle \psi, \varphi \rangle = 0$ exactly when $s = -r$.
5. (Mixing and measuring) If $K$ is a finite set, $(K, q)$ is a discrete probability space and $r^{(k)}$ is a point of the Bloch ball for each $k \in K$, then $\sum_{k \in K} q(k)\,\rho_{r^{(k)}} = \rho_t$, where $t = \sum_{k \in K} q(k)\,r^{(k)}$ and $|t| \le 1$. If $|r| \le 1$ and $|n| = 1$, measuring the density operator $\rho_r$ by the two-outcome projective measurement $\rho_n$, $\rho_{-n}$ gives the outcome of $\rho_n$ with probability $\tfrac{1}{2}(1 + r \cdot n)$.
6. (Unitary maps) If $U \in L(\mathbb{C}^{\mathbb{Z}_2}, \mathbb{C}^{\mathbb{Z}_2})$ is unitary, there is exactly one function $R : \mathbb{R}^3 \to \mathbb{R}^3$ with $U\rho_rU^* = \rho_{R(r)}$ for all $r \in \mathbb{R}^3$. $R$ is linear, and $R(r) \cdot R(s) = r \cdot s$ for all $r, s \in \mathbb{R}^3$.
:::

## 직관

큐비트의 상태벡터에는 복소수가 두 개 있어서 그대로 그리려면 실수 네 개가 필요합니다. 길이가 $1$이라는 조건과 전역 위상을 빼면 둘이 남고, 이것이 구면 위의 점의 자유도입니다. 이 정리는 그 구면을 밀도작용소로 얻습니다. 파울리 작용소와의 곱의 대각합 세 개가 좌표이고, 섞인 밀도작용소는 구면의 안쪽을 채웁니다.

공 안의 자리는 측정으로 읽힙니다. 점 $r$에서 방향 $n$으로 재는 확률은 $r$를 그 방향에 내린 그림자의 길이 $r \cdot n$만으로 정해집니다. 원점은 어느 방향으로 재도 확률이 반씩인 $\tfrac{1}{2}\mathsf{I}$입니다. 원점에서 멀수록 한쪽으로 치우치고, 구면에 닿으면 확률이 $1$인 방향이 생깁니다.

상태공간의 각과 공에서의 각은 다릅니다. 직교하는 두 상태벡터는 공에서 직각이 아니라 정반대에 놓입니다.

## 증명

:::idea
$M = r_1\mathsf{X} + r_2\mathsf{Y} + r_3\mathsf{Z}$로 두면 서로 다른 파울리 작용소의 곱이 부호만 다르게 지워져 $MM = |r|^2\,\mathsf{I}$이다. 길이가 $1$인 방향에서는 $\tfrac{1}{2}(\mathsf{I} \pm M)$이 직교사영이 되고, 일반의 $r$는 이 두 사영의 결합이다.
:::

:::hint
$|n| = 1$일 때 $\rho_n\rho_n$을 계산한다.
:::

:::hint
순수한지는 $\operatorname{tr}(\rho\rho) = 1$인지로 판정한다.
:::

:::proof
이 증명에서 파울리 작용소와 아다마르 작용소를 **P**, 두 벡터가 정하는 작용소와 직교사영을 **O**, 밀도작용소를 **D**, [[positive-semidefinite-complex-operator|양의 준정부호 작용소]]를 **N**으로 줄여 쓴다. $r \in \mathbb{R}^3$일 때 $M_r = r_1\mathsf{X} + r_2\mathsf{Y} + r_3\mathsf{Z}$로 쓴다. $\rho_r = \tfrac{1}{2}(\mathsf{I} + M_r)$이다.

**(1)** P 의 (4)에 의해 $\rho_r$는 자기수반이고 $\operatorname{tr} \rho_r = \tfrac{1}{2}\operatorname{tr} \mathsf{I} = 1$이다. $T$가 자기수반이고 $\operatorname{tr} T = 1$이면, P 의 (4)에 의해 $T = a\,\mathsf{I} + b\,\mathsf{X} + c\,\mathsf{Y} + d\,\mathsf{Z}$로 꼭 한 가지로 쓰이고 $a = \tfrac{1}{2}$, $b = \tfrac{1}{2}\operatorname{tr}(\mathsf{X}T)$, $c = \tfrac{1}{2}\operatorname{tr}(\mathsf{Y}T)$, $d = \tfrac{1}{2}\operatorname{tr}(\mathsf{Z}T)$이며 이들은 실수이다. $r = (2b, 2c, 2d)$가 원하는 것이고, 전개가 한 가지이므로 $r$는 하나뿐이다.

**(2)** P 의 (4)에 의해 $\operatorname{tr} M_r = 0$이고 $\operatorname{tr}(M_rM_s) = 2\, r \cdot s$이다. 따라서
$$
\begin{aligned}
\operatorname{tr}(\rho_r\rho_s) &= \tfrac{1}{4}\operatorname{tr}(\mathsf{I} + M_r + M_s + M_rM_s) \\
&= \tfrac{1}{4}(2 + 2\, r \cdot s)
\end{aligned}
$$
이다. P 의 (1)에 의해 파울리 작용소의 제곱은 $\mathsf{I}$이고, P 의 (2)에 의해 서로 다른 두 파울리 작용소의 곱은 순서를 바꾸면 부호가 바뀐다. 그래서 $M_rM_r$를 펼치면 서로 다른 것끼리의 곱이 둘씩 지워지고 $M_rM_r = |r|^2\,\mathsf{I}$이다.

$|n| = 1$이면 $\rho_n\rho_n = \tfrac{1}{4}(\mathsf{I} + 2M_n + \mathsf{I}) = \rho_n$이고 $\rho_n$은 자기수반이므로 O 의 (5)의 (i)에 의해 직교사영이다. O 의 (5)의 (iii)에 의해 그 상의 차원은 $\operatorname{tr} \rho_n = 1$이다. $|-n| = 1$이므로 $\rho_{-n}$도 그렇고, $M_{-n} = -M_n$이므로 $\rho_n + \rho_{-n} = \mathsf{I}$, $\rho_n - \rho_{-n} = M_n$이다. $r = |r|\,n$이면 $M_r = |r|\,M_n$이므로
$$
\begin{aligned}
\rho_r &= \tfrac{1}{2}(\rho_n + \rho_{-n}) + \tfrac{1}{2}|r|(\rho_n - \rho_{-n}) \\
&= \tfrac{1}{2}(1 + |r|)\,\rho_n + \tfrac{1}{2}(1 - |r|)\,\rho_{-n}
\end{aligned}
$$
이다. $r \ne 0$이면 $n = |r|^{-1}r$, $r = 0$이면 $n = (0, 0, 1)$이 조건을 만족한다.

$b$와 $b'$을 $\operatorname{Ran} \rho_n$과 $\operatorname{Ran} \rho_{-n}$의 단위벡터라 하자. $\rho_{-n}b = b - \rho_nb = 0$이고 마찬가지로 $\rho_nb' = 0$이다. 따라서 $\langle b, b' \rangle = \langle \rho_nb, b' \rangle = \langle b, \rho_nb' \rangle = 0$이고, $b, b'$은 $\mathbb{C}^{\mathbb{Z}_2}$의 정규직교 기저이다. $\rho_rb = \tfrac{1}{2}(1 + |r|)\,b$, $\rho_rb' = \tfrac{1}{2}(1 - |r|)\,b'$이므로 두 수는 고윳값이다. $v = \gamma b + \delta b' \ne 0$이고 $\rho_rv = \mu v$이면 $\gamma \ne 0$일 때 $\mu = \tfrac{1}{2}(1 + |r|)$, $\delta \ne 0$일 때 $\mu = \tfrac{1}{2}(1 - |r|)$이므로 다른 고윳값은 없다.

**(3)** (1)에 의해 $\rho_r$는 자기수반이고 대각합이 $1$이므로, N 의 (1)의 (나)에 의해 $\rho_r$가 밀도작용소인 것은 정확히 두 고윳값이 $0$ 이상일 때이다. $1 + |r| > 0$이므로 이것은 $|r| \le 1$과 같다. 밀도작용소는 자기수반이고 대각합이 $1$이므로 (1)에 의해 전단사이다.

**(4)** D 의 (4)의 (i)에 의해 밀도작용소 $\rho_r$가 순수한 것은 정확히 $\operatorname{tr}(\rho_r\rho_r) = \tfrac{1}{2}(1 + |r|^2) = 1$일 때, 곧 $|r| = 1$일 때이다.

(i) $T = \psi\psi^*$이고 $w = \overline{\alpha}\beta$라 하자. O 의 (1)에 의해 $T(0, 0) = |\alpha|^2$, $T(1, 1) = |\beta|^2$, $T(1, 0) = \beta\overline{\alpha} = w$, $T(0, 1) = \overline{w}$이다. 레지스터와 상태공간의 (2)로 대각합을 성분으로 계산하면
$$
\begin{aligned}
\operatorname{tr}(\mathsf{X}T) &= T(1, 0) + T(0, 1) = w + \overline{w}, \\
\operatorname{tr}(\mathsf{Y}T) &= -i\,T(1, 0) + i\,T(0, 1) \\
&= -i(w - \overline{w}), \\
\operatorname{tr}(\mathsf{Z}T) &= |\alpha|^2 - |\beta|^2
\end{aligned}
$$
이다. 켤레복소수의 (3)에 의해 앞의 둘은 $2\operatorname{Re} w$와 $2\operatorname{Im} w$이다. 뒤의 문장: $|n| = 1$이면 $\rho_n$은 순수하므로 그런 $\psi$가 있고, D 의 (4)의 (ii)에 의해 그런 것끼리는 전역 위상만 다르다.

(ii) O 의 (2)와 (3)에 의해 $\operatorname{tr}(\psi\psi^*\,\varphi\varphi^*) = \langle \varphi, \psi \rangle\operatorname{tr}(\psi\varphi^*) = \langle \varphi, \psi \rangle\langle \psi, \varphi \rangle = |\langle \psi, \varphi \rangle|^2$이다. (2)에 의해 이 값은 $\tfrac{1}{2}(1 + r \cdot s)$이다. $|r| = |s| = 1$이므로 $(r + s) \cdot (r + s) = 2 + 2\, r \cdot s$이고, 이것이 $0$인 것은 정확히 $s = -r$일 때이다. 따라서 $\langle \psi, \varphi \rangle = 0$, $r \cdot s = -1$, $s = -r$는 서로 같다.

**(5)** $\sum_{k \in K} q(k) = 1$이고 $M_r$는 $r$에 대하여 $\mathbb{R}$ 위에서 선형이므로 첫 식이 성립한다. D 의 (1)의 (i)에 의해 왼쪽은 밀도작용소이므로 (3)에 의해 $|t| \le 1$이다. (2)에 의해 $\rho_n$, $\rho_{-n}$은 사영 측정이고 $\operatorname{tr}(\rho_n\rho_r) = \tfrac{1}{2}(1 + r \cdot n)$이다.

**(6)** $U\rho_rU^*$는 자기수반이고, N 의 (4)의 (i)에 의해 대각합이 $\operatorname{tr}(U^*U\rho_r) = 1$이므로 (1)에 의해 $R(r)$가 정확히 하나 정해진다. $UU^* = \mathsf{I}$이므로 $U\rho_rU^* = \tfrac{1}{2}(\mathsf{I} + UM_rU^*)$, 곧 $M_{R(r)} = UM_rU^*$이다. 오른쪽은 $r$에 대하여 $\mathbb{R}$ 위에서 선형이고 $M_s$는 $s$를 정하므로 $R$는 선형사상이다. $U\rho_rU^*\,U\rho_sU^* = U\rho_r\rho_sU^*$이므로 $\operatorname{tr}(\rho_{R(r)}\rho_{R(s)}) = \operatorname{tr}(\rho_r\rho_s)$이고, (2)에 의해 $R(r) \cdot R(s) = r \cdot s$이다.
:::

## 예시와 반례

:::example[축 위의 여섯 점]
$e_0$과 $e_1$의 점은 $(0, 0, 1)$과 $(0, 0, -1)$입니다. $\tfrac{1}{\sqrt{2}}(e_0 + e_1)$과 $\tfrac{1}{\sqrt{2}}(e_0 - e_1)$의 점은 $(1, 0, 0)$과 $(-1, 0, 0)$이고, $\tfrac{1}{\sqrt{2}}(e_0 + ie_1)$과 $\tfrac{1}{\sqrt{2}}(e_0 - ie_1)$의 점은 $(0, 1, 0)$과 $(0, -1, 0)$입니다. 짝마다 두 상태벡터가 직교하고 두 점은 마주 봅니다.
:::

:::example[섞은 점의 고윳값]
$e_0$을 확률 $\tfrac{2}{3}$, $\tfrac{1}{\sqrt{2}}(e_0 + ie_1)$을 확률 $\tfrac{1}{3}$로 섞은 밀도작용소의 블로흐 벡터는 $\tfrac{2}{3}(0, 0, 1) + \tfrac{1}{3}(0, 1, 0) = (0, \tfrac{1}{3}, \tfrac{2}{3})$입니다. 길이는 $\tfrac{\sqrt{5}}{3}$이므로 고윳값은 $\tfrac{1}{2}\bigl(1 \pm \tfrac{\sqrt{5}}{3}\bigr)$이고, 제곱의 대각합은 $\tfrac{1}{2}\bigl(1 + \tfrac{5}{9}\bigr) = \tfrac{7}{9}$입니다.
:::

:::example[아다마르 작용소가 하는 일]
[[pauli-and-hadamard-operators|파울리 작용소와 아다마르 작용소]]의 (3)에 의해 $U = \mathsf{H}$이면 $\mathsf{H}(r_1\mathsf{X} + r_2\mathsf{Y} + r_3\mathsf{Z})\mathsf{H} = r_3\mathsf{X} - r_2\mathsf{Y} + r_1\mathsf{Z}$이므로 (6)의 $R$는 $R(r) = (r_3, -r_2, r_1)$입니다. $(0, 0, 1)$은 $(1, 0, 0)$으로 가고, 이것은 $\mathsf{H}e_0 = \tfrac{1}{\sqrt{2}}(e_0 + e_1)$과 맞습니다.
:::

:::counterexample[공 밖의 점]
$r = (1, 0, 1)$이면 $|r| = \sqrt{2}$이고 $\rho_r$의 고윳값 하나가 $\tfrac{1}{2}(1 - \sqrt{2}) < 0$이므로 $\rho_r$는 밀도작용소가 아닙니다. 좌표 하나하나는 $-1$ 이상 $1$ 이하입니다. 세 좌표가 따로따로 이 범위에 드는 것만으로는 모자랍니다.
:::

## 확인 질문

:::check[큐비트의 상태벡터 $\psi$에서 $\mathsf{X}$, $\mathsf{Y}$, $\mathsf{Z}$에 대한 $\langle \mathsf{X}\psi, \psi \rangle$, $\langle \mathsf{Y}\psi, \psi \rangle$, $\langle \mathsf{Z}\psi, \psi \rangle$의 제곱의 합은 얼마일까요?]
$1$입니다. $\operatorname{tr}(\mathsf{X}\,\psi\psi^*) = \langle \mathsf{X}\psi, \psi \rangle$이고 다른 둘도 같으므로, 세 수는 (1)에 의해 $\psi\psi^*$의 블로흐 벡터의 좌표입니다. $\psi\psi^*$는 순수하므로 (4)에 의해 그 길이는 $1$입니다.
:::

:::check[블로흐 벡터가 $r$이고 $0 < |r| < 1$인 밀도작용소를 두 순수한 밀도작용소를 섞어 얻는 방법은 하나뿐일까요?]
아닙니다. 점 $r$를 지나는 직선은 어느 것이든 구면과 두 점에서 만나고, $r$는 그 두 점을 잇는 선분 위에 있으므로 (5)에 의해 그 두 점의 밀도작용소를 섞은 것입니다. 직선이 여럿이므로 방법도 여럿입니다. 두 점이 마주 보는 경우, 곧 직교하는 두 상태벡터를 섞는 경우는 직선이 원점을 지나야 하므로 $|r|^{-1}r$와 $-|r|^{-1}r$를 섞는 방법 하나입니다.
:::
