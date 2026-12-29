---
title: 밀도작용소
title_en: Density Operators
aliases: [density operator, density matrix, 밀도행렬, 순수한 밀도작용소, pure density operator, mixed state, 최대로 섞인 밀도작용소, 측정 뒤 밀도작용소, post-measurement density operator]
kind: definition
field: quantum-theory
msc: ["81P16", "81P15"]
level: undergrad
summary: "양의 준정부호이고 대각합이 1인 작용소를 밀도작용소라 한다. 상태벡터를 확률로 섞은 것이 정확히 밀도작용소임을 보이고, 사영 측정의 확률과 측정 뒤의 밀도작용소를 정한다. 순수한 것의 판정과, 모든 사영 측정의 확률이 밀도작용소를 정한다는 것을 증명한다."
requires: [positive-semidefinite-complex-operator, quantum-register, rank-one-operators, quantum-state-vector, projective-measurement, joint-register, complex-adjoint-map, complex-self-adjoint-map, unitary-map, trace-of-linear-map-over-a-field, rank-nullity-over-a-field, discrete-probability-space, sum-over-a-finite-set]
proof: full
sources:
  - ref: watrous-quantum-information
    loc: "Lesson 9, Density matrix basics, pp.257–262; Convex combinations of density matrices, pp.262–268"
    checked: original
    note: "출처는 대각합이 1인 양의 준정부호 행렬을 밀도행렬이라 정하고, 상태벡터가 정하는 것을 순수 상태라 부른다. 전역 위상만 다른 상태벡터의 밀도행렬이 같다는 것, 서로 다른 섞음이 같은 밀도행렬을 줄 수 있다는 것, 스펙트럼 정리로 밀도행렬을 순수 상태의 볼록 결합으로 쓰는 것을 다룬다. p.262 에는 어떤 측정으로도 확률이 갈리지 않는 두 상태의 밀도행렬은 같다는 취지의 말이 증명 없이 있다. (5)의 증명은 한 벡터가 정하는 사영만으로 이 항목에서 썼다. p.263 은 |0⟩ 과 |+⟩ 를 반씩 섞은 행렬을 구하고 상태벡터끼리 평균하면 상태벡터가 아니게 된다고 적는다. '두 상태벡터를 섞기'는 같은 발상이다. pp.263–264 는 |0⟩, |1⟩ 을 섞은 것과 |+⟩, |−⟩ 를 섞은 것이 같다는 것이고, '다르게 섞었지만 같은 밀도작용소'와 (6)이 이것과 이어진다."
  - ref: de-wolf-quantum-computing
    loc: "15.1절 Mixed states and general measurements, pp.127–128"
    checked: original
    note: "출처는 밀도행렬 전체가 대각합이 1인 양의 준정부호 행렬 전체와 같다고 적고, 순수한 것은 정확히 계수가 1인 것이라고 적는다. 사영 측정의 확률 $\\operatorname{Tr}(P_i\\rho)$와 측정 뒤의 상태 $P_i\\rho P_i/p_i$, 유니터리 행렬로 옮기기도 여기에 있다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
레지스터, 상태공간 $\mathbb{C}^X$, 작용소의 성분, $\mathsf{I}$, 정규직교 기저 족은 [[quantum-register|레지스터와 상태공간]]의 것이고, $uv^*$와 직교사영은 [[rank-one-operators|두 벡터가 정하는 작용소와 직교사영]], 상태벡터와 전역 위상은 [[quantum-state-vector|상태벡터와 전역 위상]], 사영 측정 $(P_a)_{a \in A}$와 확률 $p_\psi(a)$, 측정 뒤 상태벡터는 [[projective-measurement|사영 측정]], $\otimes$는 [[joint-register|합친 레지스터와 텐서곱]], 양의 준정부호와 "$0$ 이상인 실수이다"라는 말은 [[positive-semidefinite-complex-operator|양의 준정부호 작용소]]의 것이다. 수반사상 $T^*$는 [[complex-adjoint-map|복소 내적공간 사이의 수반사상]], 유니터리 사상은 [[unitary-map|유니터리 사상]], $\operatorname{tr}$은 [[trace-of-linear-map-over-a-field|체 위의 선형사상의 대각합]], $\operatorname{rank}$는 [[rank-nullity-over-a-field|체 위의 차원 정리]], 이산 확률공간은 [[discrete-probability-space|이산 확률공간]]의 것이다. $X$, $Y$는 레지스터이다.

**밀도작용소.** $\rho \in L(\mathbb{C}^X, \mathbb{C}^X)$가 $X$의 **밀도작용소**(density operator)인 것은 정확히 $\rho$가 양의 준정부호이고 $\operatorname{tr} \rho = 1$일 때이다. $X$의 상태벡터 $\psi$가 있어 $\rho = \psi\psi^*$이면 $\rho$는 **순수하다**(pure)고 하고, $\psi\psi^*$를 $\psi$의 밀도작용소라 한다. 아래 (1)에 의해 이것은 밀도작용소이다.

**재기.** $\rho$가 $X$의 밀도작용소이고 $(P_a)_{a \in A}$가 $X$의 사영 측정이며 $a \in A$일 때
$$
p_\rho(a) = \operatorname{tr}(P_a\rho)
$$
를 $\rho$를 $(P_a)_{a \in A}$로 잴 때 **결과 $a$의 확률**이라 한다. $p_\rho(a) > 0$이면 $p_\rho(a)^{-1}P_a\rho P_a$를 결과 $a$의 **측정 뒤 밀도작용소**(post-measurement density operator)라 한다. $p_\rho(a) = 0$이면 측정 뒤 밀도작용소를 정하지 않는다.

다음이 성립한다. 아래에서 $\rho$, $\tau$는 $X$의 밀도작용소이고 $(P_a)_{a \in A}$는 $X$의 사영 측정이다.

1. (섞기) $K$가 유한집합이고 $(K, q)$가 이산 확률공간이라 하자.
   - (i) $\psi$가 $X$의 상태벡터이면 $\psi\psi^*$는 밀도작용소이다. $k \in K$마다 $\rho_k$가 $X$의 밀도작용소이면 $\sum_{k \in K} q(k)\,\rho_k$도 $X$의 밀도작용소이다. 이것을 $\rho_k$들을 확률 $q(k)$로 **섞은** 것이라 한다.
   - (ii) $\mathbb{C}^X$의 정규직교 기저 족 $(b_j)_{j \in J}$와 이산 확률공간 $(J, \lambda)$가 있어 $\rho = \sum_{j \in J} \lambda(j)\, b_jb_j^*$이다. 따라서 $X$의 밀도작용소는 정확히 $X$의 상태벡터들의 밀도작용소를 섞은 것이다.
2. (확률과 측정 뒤)
   - (i) $(A, p_\rho)$는 이산 확률공간이고 $p_\rho(a) = \operatorname{tr}(P_a\rho P_a)$이다. $p_\rho(a) > 0$이면 측정 뒤 밀도작용소는 $X$의 밀도작용소이다. $(e_xe_x^*)_{x \in X}$로 재면 결과 $x$의 확률은 $\rho(x, x)$이고, $v$가 상태벡터이면 $\operatorname{tr}(vv^*\rho) = \langle \rho v, v \rangle$이다.
   - (ii) $\rho = \psi\psi^*$이고 $\psi$가 상태벡터이면 $p_\rho(a) = p_\psi(a)$이다. 이것이 $0$보다 크고 $\psi_a$가 결과 $a$의 측정 뒤 상태벡터이면 측정 뒤 밀도작용소는 $\psi_a\psi_a^*$이다.
   - (iii) $\rho = \sum_{k \in K} q(k)\,\rho_k$가 (1)의 (i)과 같이 섞은 것이면 $p_\rho(a) = \sum_{k \in K} q(k)\, p_{\rho_k}(a)$이다.
3. (유니터리 사상) $|X| = |Y|$이고 $U \in L(\mathbb{C}^X, \mathbb{C}^Y)$가 유니터리 사상이면 $U\rho U^*$는 $Y$의 밀도작용소이다. $\psi$가 상태벡터이면 $U(\psi\psi^*)U^* = (U\psi)(U\psi)^*$이다. $(R_a)_{a \in A}$가 $Y$의 사영 측정이면 $U\rho U^*$를 $(R_a)_{a \in A}$로 잴 때와 $\rho$를 $(U^*R_aU)_{a \in A}$로 잴 때 결과의 확률이 같다.
4. (순수한 밀도작용소)
   - (i) $\operatorname{tr}(\rho\rho)$는 실수이고 $0 < \operatorname{tr}(\rho\rho) \le 1$이다. $\rho$가 순수한 것, $\rho\rho = \rho$인 것, $\operatorname{tr}(\rho\rho) = 1$인 것, $\operatorname{rank} \rho = 1$인 것은 서로 같다.
   - (ii) 상태벡터 $\psi$, $\varphi$에 대하여 $\psi\psi^* = \varphi\varphi^*$인 것은 정확히 $\psi$와 $\varphi$가 전역 위상만 다를 때이다.
   - (iii) $\rho$가 순수하고 $\rho = \sum_{k \in K} q(k)\,\rho_k$가 (1)의 (i)과 같이 섞은 것이면, $q(k) > 0$인 모든 $k \in K$에서 $\rho_k = \rho$이다.
5. (확률이 밀도작용소를 정한다) 다음 셋은 서로 같다.
   - (가) $\rho = \tau$이다.
   - (나) $X$의 모든 사영 측정에서 $\rho$와 $\tau$의 결과의 확률이 모두 같다.
   - (다) $X$의 모든 상태벡터 $v$에서 $\langle \rho v, v \rangle = \langle \tau v, v \rangle$이다. 곧 두 결과의 사영 측정 $vv^*$, $\mathsf{I} - vv^*$에서 확률이 같다.
6. (고르게 섞인 것) $|X|^{-1}\mathsf{I}$는 $X$의 밀도작용소이다. $\mathbb{C}^X$의 어느 정규직교 기저 족 $(b_j)_{j \in J}$에서도 $|X|^{-1}\mathsf{I} = \sum_{j \in J} |X|^{-1}\, b_jb_j^*$이고, $(b_j)_{j \in J}$로 재면 결과의 확률은 모두 $|X|^{-1}$이다.
7. (텐서곱) $\tau'$이 $Y$의 밀도작용소이면 $\rho \otimes \tau'$은 $X \times Y$의 밀도작용소이다. $(Q_b)_{b \in B}$가 $Y$의 사영 측정이면 $\operatorname{tr}\bigl((P_a \otimes Q_b)(\rho \otimes \tau')\bigr) = p_\rho(a)\, p_{\tau'}(b)$이다. $u$가 $X$의, $v$가 $Y$의 상태벡터이면 $(u \otimes v)(u \otimes v)^* = uu^* \otimes vv^*$이다.
:::

:::english
Registers, state spaces, entries of operators, $\mathsf{I}$ and orthonormal basis families are as in the entry on registers and state spaces; $uv^*$ and orthogonal projections are as in the entry on the operators determined by two vectors; state vectors and global phase, projective measurements $(P_a)_{a \in A}$ with $p_\psi(a)$ and post-measurement state vectors, $\otimes$, and positive semidefinite operators are as in their entries. $X$, $Y$ are registers.

**Density operators.** $\rho \in L(\mathbb{C}^X, \mathbb{C}^X)$ is a **density operator** of $X$ exactly when $\rho$ is positive semidefinite and $\operatorname{tr} \rho = 1$. If $\rho = \psi\psi^*$ for some state vector $\psi$ of $X$, then $\rho$ is called **pure**, and $\psi\psi^*$ is called the density operator of $\psi$. It is a density operator by (1) below.

**Measuring.** Let $\rho$ be a density operator of $X$, $(P_a)_{a \in A}$ a projective measurement of $X$ and $a \in A$. Then $p_\rho(a) = \operatorname{tr}(P_a\rho)$ is the **probability of the outcome $a$** when $\rho$ is measured by $(P_a)_{a \in A}$. If $p_\rho(a) > 0$, then $p_\rho(a)^{-1}P_a\rho P_a$ is the **post-measurement density operator** of the outcome $a$. If $p_\rho(a) = 0$, no post-measurement density operator is defined.

Let $\rho$, $\tau$ be density operators of $X$ and $(P_a)_{a \in A}$ a projective measurement of $X$.

1. (Mixing) Let $K$ be a finite set and $(K, q)$ a discrete probability space.
   - (i) If $\psi$ is a state vector of $X$, then $\psi\psi^*$ is a density operator. If $\rho_k$ is a density operator of $X$ for each $k \in K$, so is $\sum_{k \in K} q(k)\,\rho_k$. It is said to be obtained by **mixing** the $\rho_k$ with probabilities $q(k)$.
   - (ii) There are an orthonormal basis family $(b_j)_{j \in J}$ of $\mathbb{C}^X$ and a discrete probability space $(J, \lambda)$ with $\rho = \sum_{j \in J} \lambda(j)\, b_jb_j^*$. Hence the density operators of $X$ are exactly the mixtures of density operators of state vectors of $X$.
2. (Probabilities and post-measurement operators)
   - (i) $(A, p_\rho)$ is a discrete probability space and $p_\rho(a) = \operatorname{tr}(P_a\rho P_a)$. If $p_\rho(a) > 0$, the post-measurement density operator is a density operator of $X$. Measuring by $(e_xe_x^*)_{x \in X}$ gives the outcome $x$ with probability $\rho(x, x)$, and $\operatorname{tr}(vv^*\rho) = \langle \rho v, v \rangle$ for every state vector $v$.
   - (ii) If $\rho = \psi\psi^*$ for a state vector $\psi$, then $p_\rho(a) = p_\psi(a)$. If this is positive and $\psi_a$ is the post-measurement state vector of the outcome $a$, the post-measurement density operator is $\psi_a\psi_a^*$.
   - (iii) If $\rho = \sum_{k \in K} q(k)\,\rho_k$ is a mixture as in (i) of (1), then $p_\rho(a) = \sum_{k \in K} q(k)\, p_{\rho_k}(a)$.
3. (Unitary maps) If $|X| = |Y|$ and $U \in L(\mathbb{C}^X, \mathbb{C}^Y)$ is unitary, then $U\rho U^*$ is a density operator of $Y$. For a state vector $\psi$, $U(\psi\psi^*)U^* = (U\psi)(U\psi)^*$. If $(R_a)_{a \in A}$ is a projective measurement of $Y$, measuring $U\rho U^*$ by $(R_a)_{a \in A}$ and measuring $\rho$ by $(U^*R_aU)_{a \in A}$ give the same probabilities.
4. (Pure density operators)
   - (i) $\operatorname{tr}(\rho\rho)$ is real and $0 < \operatorname{tr}(\rho\rho) \le 1$. The conditions that $\rho$ is pure, that $\rho\rho = \rho$, that $\operatorname{tr}(\rho\rho) = 1$, and that $\operatorname{rank} \rho = 1$ are equivalent.
   - (ii) For state vectors $\psi$, $\varphi$, $\psi\psi^* = \varphi\varphi^*$ exactly when $\psi$ and $\varphi$ are equal up to a global phase.
   - (iii) If $\rho$ is pure and $\rho = \sum_{k \in K} q(k)\,\rho_k$ is a mixture as in (i) of (1), then $\rho_k = \rho$ for all $k \in K$ with $q(k) > 0$.
5. (The probabilities determine the density operator) The following three are equivalent.
   - (a) $\rho = \tau$.
   - (b) For every projective measurement of $X$, all outcomes have the same probabilities for $\rho$ and for $\tau$.
   - (c) $\langle \rho v, v \rangle = \langle \tau v, v \rangle$ for every state vector $v$ of $X$. That is, the probabilities agree for the two-outcome projective measurements $vv^*$, $\mathsf{I} - vv^*$.
6. (The even mixture) $|X|^{-1}\mathsf{I}$ is a density operator of $X$. For every orthonormal basis family $(b_j)_{j \in J}$ of $\mathbb{C}^X$, $|X|^{-1}\mathsf{I} = \sum_{j \in J} |X|^{-1}\, b_jb_j^*$, and measuring in $(b_j)_{j \in J}$ gives every outcome with probability $|X|^{-1}$.
7. (Tensor products) If $\tau'$ is a density operator of $Y$, then $\rho \otimes \tau'$ is a density operator of $X \times Y$. If $(Q_b)_{b \in B}$ is a projective measurement of $Y$, then $\operatorname{tr}\bigl((P_a \otimes Q_b)(\rho \otimes \tau')\bigr) = p_\rho(a)\, p_{\tau'}(b)$. For state vectors $u$ of $X$ and $v$ of $Y$, $(u \otimes v)(u \otimes v)^* = uu^* \otimes vv^*$.
:::

## 직관

동전을 던져 앞면이면 상태벡터 $\psi_1$을, 뒷면이면 $\psi_2$를 준비했는데 동전의 결과는 모른다고 합시다. 이런 상황은 상태벡터 하나로 적을 수 없습니다. 벡터를 확률로 평균하면 단위벡터가 아닐 수 있고, 전역 위상을 바꾸기만 해도 평균이 달라집니다. 대신 $\psi_k\psi_k^*$를 평균하면 두 문제가 모두 없어집니다. 어떤 사영 측정을 하더라도 결과의 확률은 이 평균 하나로 계산됩니다.

(5)는 거꾸로 말합니다. 밀도작용소가 다르면 확률이 다른 측정이 있습니다. 그것도 상태벡터 하나를 골라 "이 방향인가"를 묻는 두 결과의 측정이면 충분합니다. 그러므로 밀도작용소는 측정으로 알 수 있는 것을 빠짐없이, 그리고 남는 것 없이 담습니다. 어떤 상태벡터들을 섞었는지는 밀도작용소에 남지 않습니다. (6)은 그 극단적인 경우로, 어느 정규직교 기저를 고르게 섞어도 같은 밀도작용소가 됩니다.

순수한 밀도작용소는 상태벡터 하나로 적을 수 있는 경우입니다. (4)의 (iii)은 순수한 것은 자기 자신 말고 다른 것을 섞어서는 얻을 수 없다는 뜻입니다.

## 증명

:::idea
밀도작용소를 정규직교 기저 족으로 $\sum_j \lambda_j\, b_jb_j^*$라 쓰면, 양의 준정부호라는 조건은 $\lambda_j \ge 0$이고 대각합의 조건은 $\sum_j \lambda_j = 1$이다. 곧 $\lambda_j$들이 확률이 된다. (5)는 자기수반인 작용소 $\rho - \tau$의 고윳값이 모두 $0$임을 보이는 일이다.
:::

:::hint
$\rho = \sum_j \lambda_j\, b_jb_j^*$이면 $\operatorname{tr}(\rho\rho) = \sum_j \lambda_j^2$이다. $\sum_j \lambda_j(1 - \lambda_j)$를 본다.
:::

:::hint
(5)에서 $\rho - \tau$의 고유벡터를 $v$로 잡는다.
:::

:::proof
이 증명에서 두 벡터가 정하는 작용소와 직교사영을 **O**, 양의 준정부호 작용소를 **N**, 합친 레지스터와 텐서곱을 **J**로 줄여 쓴다.

**(1)** (i) N 의 (2)의 (i)에 의해 $\psi\psi^*$와 $\sum_{k \in K} q(k)\,\rho_k$는 양의 준정부호이다. $\operatorname{tr}(\psi\psi^*) = \lVert \psi \rVert^2 = 1$이고, 대각합은 선형이므로 $\operatorname{tr} \sum_{k \in K} q(k)\,\rho_k = \sum_{k \in K} q(k) = 1$이다.

(ii) N 의 (1)의 (다)와 (4)의 (ii)에 의해 정규직교 기저 족 $(b_j)_{j \in J}$와 $0$ 이상인 실수 $\lambda(j)$가 있어 $\rho = \sum_{j \in J} \lambda(j)\, b_jb_j^*$이고 $\sum_{j \in J} \lambda(j) = 1$이다. $J$는 유한집합이므로 이산 확률공간의 (3)에 의해 $(J, \lambda)$는 이산 확률공간이다. $b_j$는 상태벡터이다. 거꾸로는 (i)이다.

**(2)** (i) $P_aP_a = P_a$이므로 N 의 (4)의 (i)에 의해 $\operatorname{tr}(P_a\rho P_a) = \operatorname{tr}(P_aP_a\rho) = p_\rho(a)$이다. $P_a\rho P_a = P_a\rho P_a^*$는 N 의 (2)의 (ii)에 의해 양의 준정부호이므로 $p_\rho(a)$는 $0$ 이상인 실수이고, $\sum_{a \in A} p_\rho(a) = \operatorname{tr}\bigl((\sum_{a \in A} P_a)\rho\bigr) = \operatorname{tr} \rho = 1$이다. 따라서 $(A, p_\rho)$는 이산 확률공간이다. $p_\rho(a) > 0$이면 $p_\rho(a)^{-1}P_a\rho P_a$는 양의 준정부호이고 대각합이 $1$이다. O 의 (3)에 의해 $\operatorname{tr}(vv^*\rho) = \operatorname{tr}(\rho\, vv^*) = \langle \rho v, v \rangle$이고, $v = e_x$이면 이 값은 $\rho(x, x)$이다.

(ii) O 의 (3)과 사영 측정의 (2)에 의해 $\operatorname{tr}(P_a\,\psi\psi^*) = \langle P_a\psi, \psi \rangle = p_\psi(a)$이다. O 의 (2)에 의해 $P_a(\psi\psi^*)P_a = (P_a\psi)(P_a\psi)^*$이고, $P_a\psi = \lVert P_a\psi \rVert\, \psi_a$이므로 이것은 $p_\psi(a)\, \psi_a\psi_a^*$이다.

(iii) 합성과 대각합의 선형성에서 나온다.

**(3)** N 의 (2)의 (ii)에 의해 $U\rho U^*$는 양의 준정부호이고, N 의 (4)의 (i)에 의해 $\operatorname{tr}(U\rho U^*) = \operatorname{tr}(U^*U\rho) = \operatorname{tr} \rho = 1$이다. 둘째 문장은 O 의 (2)이다. 사영 측정의 (6)의 (i)에 의해 $(U^*R_aU)_{a \in A}$는 사영 측정이고, 다시 N 의 (4)의 (i)에 의해 $\operatorname{tr}(R_aU\rho U^*) = \operatorname{tr}(U^*R_aU\rho)$이다.

**(4)** (i) (1)의 (ii)와 같이 $\rho = \sum_{j \in J} \lambda_j\, b_jb_j^*$로 쓰자. $j \ne l$이면 $(b_jb_j^*)(b_lb_l^*) = o$이므로 $\rho\rho = \sum_{j \in J} \lambda_j^2\, b_jb_j^*$이고 $\operatorname{tr}(\rho\rho) = \sum_{j \in J} \lambda_j^2$이다. $\lambda_j$는 $0$ 이상 $1$ 이하이고 합이 $1$이므로 $0$이 아닌 것이 있어 $\operatorname{tr}(\rho\rho) > 0$이고, $\lambda_j^2 \le \lambda_j$이므로 $\operatorname{tr}(\rho\rho) \le 1$이다.

$\rho = \psi\psi^*$이면 $\rho\rho = \lVert \psi \rVert^2\,\psi\psi^* = \rho$이다. $\rho\rho = \rho$이면 $\operatorname{tr}(\rho\rho) = \operatorname{tr} \rho = 1$이다. $\operatorname{tr}(\rho\rho) = 1$이면 $\sum_{j \in J} \lambda_j(1 - \lambda_j) = 0$이고 항이 모두 $0$ 이상이므로, [[sum-over-a-finite-set|유한집합 위의 합]]의 (5)의 (iii)에 의해 $\lambda_j$는 모두 $0$이거나 $1$이다. 합이 $1$이므로 $\lambda_j = 1$인 $j$는 정확히 하나이고 $\rho = b_jb_j^*$는 순수하다.

$\rho = \psi\psi^*$이면 $\operatorname{Ran} \rho$는 $\psi$의 스칼라배 전체이므로 $\operatorname{rank} \rho = 1$이다. 거꾸로 $\operatorname{rank} \rho = 1$이라 하자. $\lambda_j > 0$이면 $b_j = \rho(\lambda_j^{-1}b_j) \in \operatorname{Ran} \rho$이고 $b_j$들은 일차독립이므로, $\lambda_j > 0$인 $j$는 하나보다 많지 않다. 합이 $1$이므로 그런 $j$가 정확히 하나 있고 $\lambda_j = 1$이다. 따라서 $\rho = b_jb_j^*$이다.

(ii) 상태벡터와 전역 위상의 (3)의 (iii)이다.

(iii) $\rho = \psi\psi^*$라 하자. $q(k)\,\rho_k$는 양의 준정부호이고 합이 $\psi\psi^*$이므로 N 의 (3)의 (iii)에 의해 $q(k)\,\rho_k = c_k\,\psi\psi^*$인 실수 $c_k$가 있다. 대각합을 잡으면 $c_k = q(k)$이다. $q(k) > 0$이면 $\rho_k = \psi\psi^*$이다.

**(5)** (가)이면 (나)이다. (나)이면, 상태벡터 $v$에 대하여 $vv^*$와 $\mathsf{I} - vv^*$는 O 의 (5)의 (ii), (v)에 의해 직교사영이고 합이 $\mathsf{I}$이므로 사영 측정이고, (2)의 (i)에 의해 $vv^*$ 쪽의 확률은 $\langle \rho v, v \rangle$와 $\langle \tau v, v \rangle$이다. 따라서 (다)이다. 이 둘이 같으면 다른 결과의 확률 $1 - \langle \rho v, v \rangle$와 $1 - \langle \tau v, v \rangle$도 같으므로 (다)의 둘째 문장이 맞다.

(다)라 하고 $D = \rho - \tau$로 두자. $D$는 [[complex-self-adjoint-map|복소 자기수반사상과 에르미트 행렬]]의 (6)에 의해 자기수반이므로 O 의 (6)에 의해 정규직교 기저 족 $(b_j)_{j \in J}$와 실수 $\mu_j$로 $D = \sum_{j \in J} \mu_j\, b_jb_j^*$이고 $Db_j = \mu_jb_j$이다. $b_j$는 상태벡터이므로 $\mu_j = \langle Db_j, b_j \rangle = \langle \rho b_j, b_j \rangle - \langle \tau b_j, b_j \rangle = 0$이다. 따라서 $D = o$이고 $\rho = \tau$이다.

**(6)** O 의 (4)에 의해 $\mathsf{I} = \sum_{j \in J} b_jb_j^*$이고 $|J| = |X|$이므로 식이 성립한다. 이것은 (1)의 (i)과 같이 섞은 것이므로 밀도작용소이다. 결과 $j$의 확률은 $\langle |X|^{-1}b_j, b_j \rangle = |X|^{-1}$이다.

**(7)** N 의 (2)의 (iii)에 의해 $\rho \otimes \tau'$은 양의 준정부호이고, J 의 (2)의 (iv)에 의해 대각합은 $1 \cdot 1 = 1$이다. J 의 (2)의 (iii), (iv)에 의해 $\operatorname{tr}(P_a\rho \otimes Q_b\tau') = \operatorname{tr}(P_a\rho)\operatorname{tr}(Q_b\tau')$이다. 마지막 식은 J 의 (2)의 (iv)이다.
:::

## 예시와 반례

:::example[두 상태벡터를 섞기]
큐비트에서 $v = \tfrac{1}{\sqrt{2}}(e_0 + ie_1)$이라 하고 $e_0$을 확률 $\tfrac{2}{3}$, $v$를 확률 $\tfrac{1}{3}$로 섞읍시다. $(y, x)$ 성분을 $y$행 $x$열에 적으면
$$
\begin{aligned}
\rho &: \tfrac{2}{3}\begin{pmatrix} 1 & 0 \\ 0 & 0 \end{pmatrix} + \tfrac{1}{6}\begin{pmatrix} 1 & -i \\ i & 1 \end{pmatrix} \\
&\quad = \tfrac{1}{6}\begin{pmatrix} 5 & -i \\ i & 1 \end{pmatrix}
\end{aligned}
$$
입니다. 기준 측정의 확률은 대각성분 $\tfrac{5}{6}$, $\tfrac{1}{6}$입니다. $\operatorname{tr}(\rho\rho) = \tfrac{1}{36}(25 + 1 + 1 + 1) = \tfrac{7}{9} < 1$이므로 $\rho$는 순수하지 않습니다.
:::

:::example[다르게 섞었지만 같은 밀도작용소]
큐비트에서 $v_+ = \tfrac{1}{2}(\sqrt{3}\,e_0 + e_1)$, $v_- = \tfrac{1}{2}(\sqrt{3}\,e_0 - e_1)$이라 합시다. 두 상태벡터를 확률 $\tfrac{1}{2}$씩 섞으면 대각이 아닌 성분이 지워져
$$
\begin{aligned}
&\tfrac{1}{2}\,v_+v_+^* + \tfrac{1}{2}\,v_-v_-^* \\
&\quad = \tfrac{3}{4}\,e_0e_0^* + \tfrac{1}{4}\,e_1e_1^*
\end{aligned}
$$
입니다. 이것은 $e_0$과 $e_1$을 확률 $\tfrac{3}{4}$, $\tfrac{1}{4}$로 섞은 것이기도 합니다. (5)에 의해 어떤 사영 측정으로도 두 방법을 구별할 수 없습니다.
:::

:::counterexample[섞은 것과 더한 상태벡터]
큐비트에서 $\psi = \tfrac{1}{\sqrt{2}}(e_0 + e_1)$의 밀도작용소 $\psi\psi^*$와, $e_0$과 $e_1$을 반씩 섞은 $\tfrac{1}{2}\mathsf{I}$는 다릅니다. 기준 측정에서는 둘 다 결과의 확률이 $\tfrac{1}{2}$씩이지만, $\psi\psi^*$와 $\mathsf{I} - \psi\psi^*$로 재면 첫째 결과의 확률이 앞의 것에서는 $1$이고 뒤의 것에서는 $\tfrac{1}{2}$입니다. 기준 측정 하나로는 밀도작용소가 정해지지 않습니다.
:::

:::counterexample[대각합이 1이지만 밀도작용소가 아닌 작용소]
$\tfrac{3}{2}\,e_0e_0^* - \tfrac{1}{2}\,e_1e_1^*$는 자기수반이고 대각합이 $1$이지만 고윳값 $-\tfrac{1}{2}$을 가지므로 밀도작용소가 아닙니다. 기준 측정의 확률의 식에 넣으면 결과 $1$에서 $-\tfrac{1}{2}$이 나옵니다.
:::

## 확인 질문

:::check[원소가 하나인 레지스터의 밀도작용소는 무엇일까요?]
$|X| = 1$이면 작용소는 모두 $\mathsf{I}$의 스칼라배이고 대각합이 그 스칼라입니다. 따라서 밀도작용소는 $\mathsf{I}$ 하나이고, 순수합니다.
:::

:::check[밀도작용소 $\rho$를 기준 측정으로 잴 때 결과 $x$의 확률이 $1$이면 $\rho$는 무엇일까요?]
$\rho = e_xe_x^*$입니다. $y \ne x$이면 $\rho(y, y) = \langle \rho e_y, e_y \rangle = 0$이므로 [[positive-semidefinite-complex-operator|양의 준정부호 작용소]]의 (3)의 (i)에 의해 $\rho e_y = 0$입니다. $\rho$는 자기수반이므로 $\rho(y, x) = \overline{\rho(x, y)} = 0$이기도 하고, 남는 성분은 $\rho(x, x) = 1$뿐입니다.
:::
