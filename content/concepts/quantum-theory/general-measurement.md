---
title: 일반 측정과 크라우스 족
title_en: General Measurements and Kraus Families
aliases: [general measurement, Kraus operators, Kraus family, 크라우스 작용소, POVM, positive operator-valued measure, 측정 작용소 족, 결과를 잊은 밀도작용소]
kind: definition
field: quantum-theory
msc: ["81P15", "81P47"]
level: undergrad
summary: "제곱의 합이 항등사상이 되는 작용소의 족을 크라우스 족이라 하고, 결과의 확률과 측정 뒤의 밀도작용소, 결과를 잊은 밀도작용소를 정한다. 확률은 양의 준정부호 작용소의 족만으로 정해진다. 사영 측정, 유니터리 사상, 레지스터를 붙이고 버리는 일이 모두 그 예이고, 이어서 한 두 측정은 하나의 측정이다."
requires: [density-operator, partial-trace, positive-semidefinite-complex-operator, projective-measurement, quantum-register, rank-one-operators, quantum-state-vector, joint-register, complex-adjoint-map, complex-self-adjoint-map, unitary-map, trace-of-linear-map-over-a-field, discrete-probability-space, sum-over-a-finite-set-in-an-abelian-group]
proof: full
sources:
  - ref: watrous-quantum-information
    loc: "Lesson 10, Kraus representations, pp.304–305; Lesson 11, Mathematical formulations of measurements, pp.322–334; Non-destructive measurements, pp.337–340"
    checked: original
    note: "출처는 일반 측정을 더해서 항등행렬이 되는 양의 준정부호 행렬의 모임으로 정하고, 측정 뒤의 상태까지 주는 것은 비파괴 측정이라는 이름으로 나누어 설명한다. 크라우스 행렬의 조건은 통로를 나타내는 방법으로 p.304 에 있고, p.340 은 같은 조건의 정사각행렬들로 비파괴 측정을 정하며 확률과 측정 뒤의 상태를 이 항목의 정의와 같은 식으로 적는다. 이 항목은 그것을 다른 레지스터로 가는 경우까지 넓혀 일반 측정의 정의로 삼고, 확률만 주는 족을 그 다음에 둔다. p.338 은 확률이 같은 비파괴 측정이 여럿이라고 적으며, '확률이 같아도 측정 뒤가 다른 두 측정'이 같은 발상이다. 한쪽 레지스터에만 쓰는 측정은 출처의 pp.331–333 에 있다."
  - ref: gottesman-quantum-error-correction
    loc: "2.1절, pp.4–5"
    checked: original
    note: "출처는 밀도행렬을 $\\sum E_i\\rho E_i^\\dagger$로 보내는 것을 가장 일반적인 양자 연산으로 적고, 상태벡터 $\\psi$를 확률 $|E_i\\psi|^2$으로 $E_i\\psi$로 보내는 것으로 읽는다. (1)의 (ii)가 이 읽기이다."
  - ref: de-wolf-quantum-computing
    loc: "1.2.2절 가운데 POVM measurement, p.6; 1장 연습문제 11, p.12; 15.1절 Mixed states and general measurements, p.128"
    checked: original
    note: "두 곳은 확률만 필요할 때의 측정을 더해서 항등행렬이 되는 양의 준정부호 행렬들로 정하고 POVM 이라 부른다. 이 항목의 측정 작용소 족이다. p.6 은 |0⟩ 과 |+⟩ 가운데 하나를 받아 틀리지 않게 가리되 모른다고 답할 수 있는 측정을 든다. '틀리지 않지만 모른다고 할 수 있는 측정'은 이 예와 결과의 이름만 다르고, 확률 1/4 과 3/4 도 같다. 연습문제 11 은 1/4 을 더 키울 수 있음을 보이라고 한다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
레지스터, 상태공간, 작용소, $\mathsf{I}$, 정규직교 기저 족은 [[quantum-register|레지스터와 상태공간]]의 것이고, $uv^*$는 [[rank-one-operators|두 벡터가 정하는 작용소와 직교사영]], 상태벡터는 [[quantum-state-vector|상태벡터와 전역 위상]], 사영 측정은 [[projective-measurement|사영 측정]], $\otimes$는 [[joint-register|합친 레지스터와 텐서곱]], 양의 준정부호와 제곱근은 [[positive-semidefinite-complex-operator|양의 준정부호 작용소]], 밀도작용소, 섞기, 사영 측정의 확률 $\operatorname{tr}(P_a\rho)$는 [[density-operator|밀도작용소]], $\operatorname{tr}_Y$와 줄인 밀도작용소는 [[partial-trace|부분대각합과 줄인 밀도작용소]]의 것이다. 수반사상 $T^*$는 [[complex-adjoint-map|복소 내적공간 사이의 수반사상]], 유니터리 사상은 [[unitary-map|유니터리 사상]], $\operatorname{tr}$은 [[trace-of-linear-map-over-a-field|체 위의 선형사상의 대각합]], 이산 확률공간은 [[discrete-probability-space|이산 확률공간]]의 것이다. $X$, $Y$, $Z$, $Z'$, $W$는 레지스터이다.

**크라우스 족.** $A$가 공집합이 아닌 유한집합이고 $a \in A$마다 $K_a \in L(\mathbb{C}^X, \mathbb{C}^Z)$가 정해져 있다고 하자. $(K_a)_{a \in A}$가 $X$에서 $Z$로의 **크라우스 족**(Kraus family)인 것은 정확히
$$
\sum_{a \in A} K_a^*K_a = \mathsf{I}_X
$$
일 때이다. 크라우스 족으로 재는 것을 $X$의 **일반 측정**(general measurement)이라 하고, $A$의 원소를 그 **결과**라 한다. $K_a = o$인 $a$가 있어도 된다. $\rho$가 $X$의 밀도작용소일 때
$$
p_\rho(a) = \operatorname{tr}(K_a\rho K_a^*)
$$
를 **결과 $a$의 확률**이라 한다. $p_\rho(a) > 0$이면 $p_\rho(a)^{-1}K_a\rho K_a^*$를 결과 $a$의 **측정 뒤 밀도작용소**라 하고, $p_\rho(a) = 0$이면 정하지 않는다. $\sum_{a \in A} K_a\rho K_a^*$를 **결과를 잊은 밀도작용소**라 한다.

**측정 작용소 족.** $a \in A$마다 $M_a \in L(\mathbb{C}^X, \mathbb{C}^X)$가 양의 준정부호이고 $\sum_{a \in A} M_a = \mathsf{I}$이면 $(M_a)_{a \in A}$를 $X$의 **측정 작용소 족**(positive operator-valued measure, POVM)이라 한다. 이것은 확률만 정하고 측정 뒤 밀도작용소는 정하지 않는다.

다음이 성립한다. 아래에서 $(K_a)_{a \in A}$는 $X$에서 $Z$로의 크라우스 족이고 $\rho$는 $X$의 밀도작용소이다.

1. (확률과 측정 뒤)
   - (i) $(A, p_\rho)$는 이산 확률공간이고 $p_\rho(a) = \operatorname{tr}(K_a^*K_a\rho)$이다. $p_\rho(a) > 0$이면 측정 뒤 밀도작용소는 $Z$의 밀도작용소이다. $p_\rho(a) = 0$이면 $K_a\rho K_a^* = o$이다.
   - (ii) $\rho = \psi\psi^*$이고 $\psi$가 $X$의 상태벡터이면 $p_\rho(a) = \lVert K_a\psi \rVert^2$이다. 이것이 $0$보다 크면 측정 뒤 밀도작용소는 상태벡터 $\lVert K_a\psi \rVert^{-1}K_a\psi$의 밀도작용소이다.
2. (결과를 잊기) 결과를 잊은 밀도작용소는 $Z$의 밀도작용소이다. $A_+ = \{a \in A : p_\rho(a) > 0\}$이라 하고 $a \in A_+$마다 결과 $a$의 측정 뒤 밀도작용소를 $\rho_a$라 하면 $\sum_{a \in A} K_a\rho K_a^* = \sum_{a \in A_+} p_\rho(a)\,\rho_a$이다. $\rho$가 섞은 것 $\sum_{k} q(k)\,\tau_k$이면, $p_\rho(a)$와 결과를 잊은 밀도작용소는 $\tau_k$에서 얻은 것을 같은 확률 $q(k)$로 평균한 것이다.
3. (확률만 볼 때)
   - (i) $M_a = K_a^*K_a$로 두면 $(M_a)_{a \in A}$는 $X$의 측정 작용소 족이고 $p_\rho(a) = \operatorname{tr}(M_a\rho)$이다.
   - (ii) $(M_a)_{a \in A}$가 $X$의 측정 작용소 족이면 $(\sqrt{M_a})_{a \in A}$는 $X$에서 $X$로의 크라우스 족이고, 그 결과 $a$의 확률은 $\operatorname{tr}(M_a\rho)$이다.
   - (iii) $(M_a)_{a \in A}$와 $(N_a)_{a \in A}$가 $X$의 측정 작용소 족이라 하자. $X$의 모든 상태벡터 $v$와 모든 $a \in A$에서 $\langle M_av, v \rangle = \langle N_av, v \rangle$이면 모든 $a$에서 $M_a = N_a$이다.
4. (예) 다음은 크라우스 족이다.
   - (i) $X$의 사영 측정 $(P_a)_{a \in A}$. $P_a^*P_a = P_a$이고, 결과의 확률과 측정 뒤 밀도작용소는 밀도작용소 항목에서 정한 것과 같다.
   - (ii) (유니터리 사상) 유니터리 사상 $V \in L(\mathbb{C}^X, \mathbb{C}^Z)$ 하나로 된 족. 결과는 하나이고 측정 뒤 밀도작용소는 $V\rho V^*$이다. $|X| < |Z|$여도 된다. 거꾸로 원소가 하나인 크라우스 족은 유니터리 사상 하나로 된 것이다.
   - (iii) (레지스터 붙이기) $w$가 $Y$의 상태벡터일 때 $Ju = u \otimes w$인 $J \in L(\mathbb{C}^X, \mathbb{C}^{X \times Y})$ 하나로 된 족. 측정 뒤 밀도작용소는 $\rho \otimes ww^*$이다.
   - (iv) (레지스터 버리기) $(c_k)_{k \in K}$가 $\mathbb{C}^Y$의 정규직교 기저 족이고 $J_ku = u \otimes c_k$일 때 $X \times Y$에서 $X$로의 족 $(J_k^*)_{k \in K}$. $X \times Y$의 밀도작용소 $\tau$에서 결과 $k$의 확률은 $\operatorname{tr}((\mathsf{I} \otimes c_kc_k^*)\tau)$이고, 결과를 잊은 밀도작용소는 $\operatorname{tr}_Y \tau$이다.
   - (v) (유니터리 사상을 확률로 고르기) $(K, q)$가 $K$가 유한집합인 이산 확률공간이고 $U_k \in L(\mathbb{C}^X, \mathbb{C}^Z)$가 유니터리 사상일 때 $(\sqrt{q(k)}\,U_k)_{k \in K}$. 결과 $k$의 확률은 $\rho$와 상관없이 $q(k)$이고, 결과를 잊은 밀도작용소는 $\sum_{k \in K} q(k)\,U_k\rho U_k^*$이다.
5. (합친 레지스터의 한쪽에 쓰기) $\tau$가 $X \times W$의 밀도작용소라 하자.
   - (i) $(K_a \otimes \mathsf{I}_W)_{a \in A}$는 $X \times W$에서 $Z \times W$로의 크라우스 족이다. $\tau$에서 결과 $a$의 확률은 줄인 밀도작용소 $\operatorname{tr}_W \tau$를 $(K_a)_{a \in A}$로 잴 때의 확률과 같고, $\operatorname{tr}_W\bigl((K_a \otimes \mathsf{I})\,\tau\,(K_a \otimes \mathsf{I})^*\bigr) = K_a(\operatorname{tr}_W \tau)K_a^*$이다.
   - (ii) $(L_b)_{b \in B}$가 $W$에서 $Z'$으로의 크라우스 족이면 $(K_a \otimes L_b)_{(a, b) \in A \times B}$는 $X \times W$에서 $Z \times Z'$으로의 크라우스 족이다.
6. (이어서 재기) $(L_b)_{b \in B}$가 $Z$에서 $Z'$으로의 크라우스 족이면 $(L_bK_a)_{(a, b) \in A \times B}$는 $X$에서 $Z'$으로의 크라우스 족이다. 그 결과 $(a, b)$의 확률을 $r(a, b)$라 하자.
   - (i) $p_\rho(a) = 0$이면 $r(a, b) = 0$이다. $p_\rho(a) > 0$이고 $\rho_a$가 결과 $a$의 측정 뒤 밀도작용소이면, $\rho_a$를 $(L_b)_{b \in B}$로 잴 때 결과 $b$의 확률 $s$에 대하여 $r(a, b) = p_\rho(a)\,s$이다. $r(a, b) > 0$이면 결과 $(a, b)$의 측정 뒤 밀도작용소는 $\rho_a$를 재어 $b$가 나온 뒤의 것과 같다.
   - (ii) 이 족의 결과를 잊은 밀도작용소는, $(K_a)_{a \in A}$의 결과를 잊은 밀도작용소를 $(L_b)_{b \in B}$로 재고 다시 결과를 잊은 것이다.
:::

:::english
Registers, state spaces, operators, $\mathsf{I}$, orthonormal basis families, $uv^*$, state vectors, projective measurements, $\otimes$, positive semidefinite operators and square roots, density operators, mixing, partial traces and reduced density operators are as in their entries. $X$, $Y$, $Z$, $Z'$, $W$ are registers.

**Kraus families.** Let $A$ be a nonempty finite set and $K_a \in L(\mathbb{C}^X, \mathbb{C}^Z)$ for each $a \in A$. Then $(K_a)_{a \in A}$ is a **Kraus family** from $X$ to $Z$ exactly when $\sum_{a \in A} K_a^*K_a = \mathsf{I}_X$. Measuring by a Kraus family is called a **general measurement** of $X$, and the elements of $A$ are its **outcomes**. It is allowed that $K_a = o$ for some $a$. For a density operator $\rho$ of $X$, $p_\rho(a) = \operatorname{tr}(K_a\rho K_a^*)$ is the **probability of the outcome $a$**. If $p_\rho(a) > 0$, then $p_\rho(a)^{-1}K_a\rho K_a^*$ is the **post-measurement density operator** of the outcome $a$; if $p_\rho(a) = 0$, none is defined. The operator $\sum_{a \in A} K_a\rho K_a^*$ is the **density operator with the outcome forgotten**.

**Measurement operator families.** If $M_a \in L(\mathbb{C}^X, \mathbb{C}^X)$ is positive semidefinite for each $a \in A$ and $\sum_{a \in A} M_a = \mathsf{I}$, then $(M_a)_{a \in A}$ is a **positive operator-valued measure** (POVM) of $X$. It determines probabilities only, not post-measurement density operators.

Let $(K_a)_{a \in A}$ be a Kraus family from $X$ to $Z$ and $\rho$ a density operator of $X$.

1. (Probabilities and post-measurement operators)
   - (i) $(A, p_\rho)$ is a discrete probability space and $p_\rho(a) = \operatorname{tr}(K_a^*K_a\rho)$. If $p_\rho(a) > 0$, the post-measurement density operator is a density operator of $Z$. If $p_\rho(a) = 0$, then $K_a\rho K_a^* = o$.
   - (ii) If $\rho = \psi\psi^*$ for a state vector $\psi$ of $X$, then $p_\rho(a) = \lVert K_a\psi \rVert^2$. If this is positive, the post-measurement density operator is that of the state vector $\lVert K_a\psi \rVert^{-1}K_a\psi$.
2. (Forgetting the outcome) The density operator with the outcome forgotten is a density operator of $Z$. Put $A_+ = \{a \in A : p_\rho(a) > 0\}$ and let $\rho_a$ be the post-measurement density operator of the outcome $a$ for $a \in A_+$. Then $\sum_{a \in A} K_a\rho K_a^* = \sum_{a \in A_+} p_\rho(a)\,\rho_a$. If $\rho$ is a mixture $\sum_{k} q(k)\,\tau_k$, then $p_\rho(a)$ and the density operator with the outcome forgotten are the averages, with the same probabilities $q(k)$, of those obtained from the $\tau_k$.
3. (Probabilities only)
   - (i) With $M_a = K_a^*K_a$, $(M_a)_{a \in A}$ is a POVM of $X$ and $p_\rho(a) = \operatorname{tr}(M_a\rho)$.
   - (ii) If $(M_a)_{a \in A}$ is a POVM of $X$, then $(\sqrt{M_a})_{a \in A}$ is a Kraus family from $X$ to $X$, and its outcome $a$ has probability $\operatorname{tr}(M_a\rho)$.
   - (iii) Let $(M_a)_{a \in A}$ and $(N_a)_{a \in A}$ be POVMs of $X$. If $\langle M_av, v \rangle = \langle N_av, v \rangle$ for all state vectors $v$ of $X$ and all $a \in A$, then $M_a = N_a$ for all $a$.
4. (Examples) The following are Kraus families.
   - (i) A projective measurement $(P_a)_{a \in A}$ of $X$. Here $P_a^*P_a = P_a$, and the probabilities and post-measurement density operators are those defined in the entry on density operators.
   - (ii) (Unitary maps) The family consisting of one unitary map $V \in L(\mathbb{C}^X, \mathbb{C}^Z)$. There is one outcome, and the post-measurement density operator is $V\rho V^*$. $|X| < |Z|$ is allowed. Conversely, a Kraus family with one element consists of one unitary map.
   - (iii) (Adjoining a register) For a state vector $w$ of $Y$, the family consisting of $J \in L(\mathbb{C}^X, \mathbb{C}^{X \times Y})$ with $Ju = u \otimes w$. The post-measurement density operator is $\rho \otimes ww^*$.
   - (iv) (Discarding a register) For an orthonormal basis family $(c_k)_{k \in K}$ of $\mathbb{C}^Y$ and $J_ku = u \otimes c_k$, the family $(J_k^*)_{k \in K}$ from $X \times Y$ to $X$. For a density operator $\tau$ of $X \times Y$, the outcome $k$ has probability $\operatorname{tr}((\mathsf{I} \otimes c_kc_k^*)\tau)$, and the density operator with the outcome forgotten is $\operatorname{tr}_Y \tau$.
   - (v) (Choosing a unitary map at random) For a discrete probability space $(K, q)$ with $K$ finite and unitary maps $U_k \in L(\mathbb{C}^X, \mathbb{C}^Z)$, the family $(\sqrt{q(k)}\,U_k)_{k \in K}$. The outcome $k$ has probability $q(k)$ whatever $\rho$ is, and the density operator with the outcome forgotten is $\sum_{k \in K} q(k)\,U_k\rho U_k^*$.
5. (Acting on one part of a joint register) Let $\tau$ be a density operator of $X \times W$.
   - (i) $(K_a \otimes \mathsf{I}_W)_{a \in A}$ is a Kraus family from $X \times W$ to $Z \times W$. The probability of the outcome $a$ for $\tau$ equals that for the reduced density operator $\operatorname{tr}_W \tau$ measured by $(K_a)_{a \in A}$, and $\operatorname{tr}_W((K_a \otimes \mathsf{I})\,\tau\,(K_a \otimes \mathsf{I})^*) = K_a(\operatorname{tr}_W \tau)K_a^*$.
   - (ii) If $(L_b)_{b \in B}$ is a Kraus family from $W$ to $Z'$, then $(K_a \otimes L_b)_{(a, b) \in A \times B}$ is a Kraus family from $X \times W$ to $Z \times Z'$.
6. (Measuring in succession) If $(L_b)_{b \in B}$ is a Kraus family from $Z$ to $Z'$, then $(L_bK_a)_{(a, b) \in A \times B}$ is a Kraus family from $X$ to $Z'$. Let $r(a, b)$ be the probability of its outcome $(a, b)$.
   - (i) If $p_\rho(a) = 0$, then $r(a, b) = 0$. If $p_\rho(a) > 0$, $\rho_a$ is the post-measurement density operator of the outcome $a$, and $s$ is the probability of the outcome $b$ when $\rho_a$ is measured by $(L_b)_{b \in B}$, then $r(a, b) = p_\rho(a)\,s$. If $r(a, b) > 0$, the post-measurement density operator of the outcome $(a, b)$ is the one obtained by measuring $\rho_a$ with outcome $b$.
   - (ii) The density operator with the outcome forgotten for this family is obtained by measuring the one for $(K_a)_{a \in A}$ by $(L_b)_{b \in B}$ and forgetting the outcome again.
:::

## 직관

사영 측정에서 쓴 것은 $\sum_a P_a = \mathsf{I}$와 $P_a = P_a^*P_a$뿐이었습니다. 확률의 합이 $1$이 되는 데는 $\sum_a K_a^*K_a = \mathsf{I}$이기만 하면 충분합니다. 이 조건은 어떤 상태벡터에서도 조각 $K_a\psi$들의 길이의 제곱의 합이 $1$이라는 말입니다. 조각들이 서로 수직이어야 할 까닭도, 처음과 같은 레지스터에 있어야 할 까닭도 없습니다.

조건을 이렇게 풀어 놓으면 따로 보이던 일들이 한 정의에 들어옵니다. 유니터리 사상은 결과가 하나뿐인 측정이고, 레지스터를 버리는 일은 그 레지스터를 재고 결과를 잊는 일입니다. 동전을 던져 유니터리 사상을 고르는 것도 측정입니다. 그리고 측정을 이어서 하면 다시 측정입니다.

확률만 궁금하면 $K_a$를 다 알 필요가 없고 $K_a^*K_a$만 알면 됩니다. 확률이 같은 두 측정이라도 측정 뒤에 남기는 것은 다를 수 있습니다.

## 증명

:::idea
$\operatorname{tr}(K_a\rho K_a^*) = \operatorname{tr}(K_a^*K_a\rho)$로 옮기면 모든 합이 $\sum_a K_a^*K_a = \mathsf{I}$로 계산된다. 예와 이어 하기는 이 합을 확인하는 일이다.
:::

:::hint
$K_a\rho K_a^*$는 양의 준정부호이고, 양의 준정부호인 작용소는 대각합이 $0$이면 $o$이다.
:::

:::hint
(6)에서 $(L_bK_a)^*(L_bK_a) = K_a^*(L_b^*L_b)K_a$를 $b$에 대하여 먼저 더한다.
:::

:::proof
이 증명에서 양의 준정부호 작용소를 **N**, 밀도작용소를 **D**, 부분대각합과 줄인 밀도작용소를 **T**, 합친 레지스터와 텐서곱을 **J**로 줄여 쓴다. 합성은 유한 합에 나누어 쓴다([[sum-over-a-finite-set-in-an-abelian-group|아벨군 값의 유한집합 위의 합]]의 (6)의 (iii)).

**(1)** (i) N 의 (2)의 (ii)에 의해 $K_a\rho K_a^*$는 양의 준정부호이므로 N 의 (4)의 (ii)에 의해 $p_\rho(a)$는 $0$ 이상인 실수이고, 이것이 $0$이면 $K_a\rho K_a^* = o$이다. N 의 (4)의 (i)에 의해 $p_\rho(a) = \operatorname{tr}(K_a^*K_a\rho)$이고, 더하면 $\operatorname{tr}\bigl((\sum_{a \in A} K_a^*K_a)\rho\bigr) = \operatorname{tr} \rho = 1$이다. $A$는 유한집합이므로 이산 확률공간의 (3)에 의해 $(A, p_\rho)$는 이산 확률공간이다. $p_\rho(a) > 0$이면 $p_\rho(a)^{-1}K_a\rho K_a^*$는 양의 준정부호이고 대각합이 $1$이다.

(ii) 두 벡터가 정하는 작용소와 직교사영의 (2)에 의해 $K_a\,\psi\psi^*K_a^* = (K_a\psi)(K_a\psi)^*$이고, 같은 항목의 (3)에 의해 그 대각합은 $\lVert K_a\psi \rVert^2$이다. 이것으로 나누면 $\lVert K_a\psi \rVert^{-1}K_a\psi$의 밀도작용소이다.

**(2)** (1)의 (i)에 의해 $a \notin A_+$인 항은 $o$이고 $a \in A_+$인 항은 $p_\rho(a)\,\rho_a$이므로 식이 성립한다. $\sum_{a \in A_+} p_\rho(a) = 1$이므로 D 의 (1)의 (i)에 의해 이것은 밀도작용소이다. 마지막 문장은 두 식이 $\rho$에 대하여 선형인 데서 나온다.

**(3)** (i) N 의 (2)의 (ii)에 의해 $K_a^*K_a$는 양의 준정부호이고 나머지는 정의와 (1)의 (i)이다.

(ii) $\sqrt{M_a}$는 자기수반이므로 $(\sqrt{M_a})^*\sqrt{M_a} = M_a$이고, 따라서 크라우스 족이다. 확률은 (i)이다.

(iii) $D_a = M_a - N_a$는 [[complex-self-adjoint-map|복소 자기수반사상과 에르미트 행렬]]의 (6)에 의해 자기수반이다. 두 벡터가 정하는 작용소와 직교사영의 (6)에 의해 $D_a = \sum_{j \in J} \mu_j\, b_jb_j^*$이고 $D_ab_j = \mu_jb_j$인 정규직교 기저 족 $(b_j)_{j \in J}$와 실수 $\mu_j$가 있다. $b_j$는 상태벡터이므로 $\mu_j = \langle D_ab_j, b_j \rangle = 0$이고 $D_a = o$이다.

**(4)** (i) $P_a^* = P_a$이고 $P_aP_a = P_a$이다. D 의 (2)의 (i)에 의해 $\operatorname{tr}(P_a\rho P_a) = \operatorname{tr}(P_a\rho)$이고, 측정 뒤 밀도작용소의 식은 같다.

(ii) 유니터리 사상의 (5)에 의해 $V$가 유니터리 사상인 것은 정확히 $V^*V = \mathsf{I}$일 때이다. 이때 확률은 $\operatorname{tr}(V^*V\rho) = 1$이다.

(iii) J 의 (1)의 (iii)에 의해 $\lVert u \otimes w \rVert = \lVert u \rVert$이므로 $J$는 유니터리 사상이다. $J\rho J^*$를 구하자. $J^*(u \otimes v) = \langle v, w \rangle\, u$이다. 실제로 모든 $u' \in \mathbb{C}^X$에서 $\langle Ju', u \otimes v \rangle = \langle u', u \rangle\langle w, v \rangle$이다. 따라서 $J\rho J^*(u \otimes v) = \rho u \otimes \langle v, w \rangle\, w = (\rho \otimes ww^*)(u \otimes v)$이고, J 의 (2)의 (i)에 의해 $J\rho J^* = \rho \otimes ww^*$이다.

(iv) T 의 (2)에 의해 $\sum_{k \in K} J_kJ_k^* = \mathsf{I}$이므로 $(J_k^*)_{k \in K}$는 크라우스 족이고, 결과를 잊은 밀도작용소는 $\sum_{k \in K} J_k^*\,\tau\,J_k = \operatorname{tr}_Y \tau$이다. $J_kJ_k^*(u \otimes v) = u \otimes \langle v, c_k \rangle\, c_k$이므로 $J_kJ_k^* = \mathsf{I} \otimes c_kc_k^*$이고, 확률은 (1)의 (i)에 의해 $\operatorname{tr}(J_kJ_k^*\tau)$이다.

(v) $\sum_{k \in K} q(k)\,U_k^*U_k = \sum_{k \in K} q(k)\,\mathsf{I} = \mathsf{I}$이고, 결과 $k$의 확률은 $q(k)\operatorname{tr}(U_k^*U_k\rho) = q(k)$이다.

**(5)** (i) J 의 (2)의 (iii), (iv)에 의해 $(K_a \otimes \mathsf{I})^*(K_a \otimes \mathsf{I}) = K_a^*K_a \otimes \mathsf{I}$이고, 더하면 $\mathsf{I} \otimes \mathsf{I} = \mathsf{I}$이다. 마지막 식은 T 의 (3)의 (i)이고, 양쪽의 대각합을 잡으면 T 의 (1)에 의해 확률이 같다.

(ii) $\sum_{(a, b)} K_a^*K_a \otimes L_b^*L_b = \bigl(\sum_{a \in A} K_a^*K_a\bigr) \otimes \bigl(\sum_{b \in B} L_b^*L_b\bigr) = \mathsf{I} \otimes \mathsf{I}$이다.

**(6)** $a$를 고정하면 $\sum_{b \in B} (L_bK_a)^*(L_bK_a) = K_a^*\bigl(\sum_{b \in B} L_b^*L_b\bigr)K_a = K_a^*K_a$이고, 이것을 $a$에 대하여 더하면 $\mathsf{I}$이다.

(i) $r(a, b) = \operatorname{tr}(L_b\,K_a\rho K_a^*\,L_b^*)$이다. $p_\rho(a) = 0$이면 (1)의 (i)에 의해 $K_a\rho K_a^* = o$이므로 $0$이다. $p_\rho(a) > 0$이면 $K_a\rho K_a^* = p_\rho(a)\,\rho_a$이므로 $r(a, b) = p_\rho(a)\operatorname{tr}(L_b\rho_aL_b^*) = p_\rho(a)\,s$이다. $r(a, b) > 0$이면 $s > 0$이고 $r(a, b)^{-1}L_bK_a\rho K_a^*L_b^* = s^{-1}L_b\rho_aL_b^*$이다.

(ii) $\sum_{(a, b)} L_bK_a\rho K_a^*L_b^* = \sum_{b \in B} L_b\bigl(\sum_{a \in A} K_a\rho K_a^*\bigr)L_b^*$이다.
:::

## 예시와 반례

:::example[한 방향으로만 넘어가는 측정]
큐비트에서 $K_0 = e_0e_0^* + \tfrac{4}{5}\,e_1e_1^*$, $K_1 = \tfrac{3}{5}\,e_0e_1^*$라 합시다. $K_0^*K_0 + K_1^*K_1 = e_0e_0^* + \bigl(\tfrac{16}{25} + \tfrac{9}{25}\bigr)e_1e_1^* = \mathsf{I}$이므로 크라우스 족입니다. $\psi = \tfrac{1}{\sqrt{2}}(e_0 + e_1)$에서 $K_1\psi = \tfrac{3}{5\sqrt{2}}\,e_0$이므로 결과 $1$의 확률은 $\tfrac{9}{50}$이고 측정 뒤 상태벡터는 $e_0$입니다. 결과 $0$의 확률은 $\tfrac{41}{50}$이고 측정 뒤 상태벡터는 $\tfrac{1}{\sqrt{41}}(5e_0 + 4e_1)$입니다. 결과 $0$이 나와도 상태벡터가 바뀝니다. $K_0$과 $K_1$은 직교사영이 아닙니다.
:::

:::example[틀리지 않지만 모른다고 할 수 있는 측정]
큐비트에서 $u = \tfrac{1}{\sqrt{2}}(e_0 + e_1)$, $u' = \tfrac{1}{\sqrt{2}}(e_0 - e_1)$이라 하고
$$
\begin{aligned}
M_1 &= \tfrac{1}{2}\,e_1e_1^*, \\
M_2 &= \tfrac{1}{2}\,u'u'^*, \\
M_3 &= \mathsf{I} - M_1 - M_2
\end{aligned}
$$
로 둡시다. 모든 단위벡터 $v$에서 $\langle M_1v, v \rangle$과 $\langle M_2v, v \rangle$은 $\tfrac{1}{2}$ 이하이므로 $\langle M_3v, v \rangle \ge 0$이고, 셋은 측정 작용소 족입니다. $e_0$에서 결과 $1$, $2$, $3$의 확률은 $0$, $\tfrac{1}{4}$, $\tfrac{3}{4}$이고 $u$에서는 $\tfrac{1}{4}$, $0$, $\tfrac{3}{4}$입니다. $e_0$이나 $u$ 가운데 하나를 받았다면 결과 $1$은 $u$라는 뜻이고 결과 $2$는 $e_0$이라는 뜻입니다. 결과 $3$에서는 말하지 않기로 하면 틀리는 일이 없습니다.
:::

:::counterexample[확률이 같아도 측정 뒤가 다른 두 측정]
큐비트에서 $(e_0e_0^*, e_1e_1^*)$와 $(e_0e_0^*, e_0e_1^*)$는 모두 크라우스 족이고, $K_a^*K_a$가 둘 다 $e_0e_0^*$, $e_1e_1^*$이므로 어떤 밀도작용소에서도 확률이 같습니다. 그러나 $e_1$을 재면 앞의 것은 $e_1$을, 뒤의 것은 $e_0$을 남깁니다. 측정 작용소 족은 측정 뒤 밀도작용소를 정하지 않습니다.
:::

:::counterexample[되풀이해도 같은 결과가 나오지 않는 일반 측정]
$K_1 = K_2 = \tfrac{1}{\sqrt{2}}\mathsf{I}$는 크라우스 족이고, 어떤 밀도작용소에서도 두 결과의 확률이 $\tfrac{1}{2}$씩이며 측정 뒤 밀도작용소는 처음 것 그대로입니다. 결과 $1$이 나온 뒤 다시 재면 결과 $1$의 확률은 $1$이 아니라 $\tfrac{1}{2}$입니다. 사영 측정에서는 되풀이하면 같은 결과가 확률 $1$로 나왔습니다.
:::

## 확인 질문

:::check[레지스터를 붙였다가 바로 버리면 밀도작용소는 어떻게 될까요?]
그대로입니다. (4)의 (iii)에 의해 $\rho$가 $\rho \otimes ww^*$이 되고, $Y$를 버리면 [[partial-trace|부분대각합과 줄인 밀도작용소]]의 (1)에 의해 $(\operatorname{tr} ww^*)\,\rho = \rho$입니다.
:::

:::check[크라우스 족 $(K_a)_{a \in A}$에서 결과 하나를 빼고 나머지만 모으면 크라우스 족일까요?]
뺀 $K_a$가 $o$일 때만 그렇습니다. 나머지의 $K_a^*K_a$의 합은 $\mathsf{I}$에서 뺀 것의 $K_a^*K_a$를 뺀 것이므로, $\mathsf{I}$인 것은 정확히 $K_a^*K_a = o$, 곧 $K_a = o$일 때입니다. 다른 경우에는 나머지 결과의 확률의 합이 $1$보다 작은 밀도작용소가 있습니다.
:::
