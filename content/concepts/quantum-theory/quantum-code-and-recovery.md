---
title: 양자 부호와 오류의 이산화
title_en: Quantum Codes, Recovery and Discretization of Errors
aliases: [quantum code, quantum error-correcting code, 양자 부호, recovery operation, 복구, discretization of errors, 오류의 이산화, correctable errors, 양자 오류 정정]
kind: definition
field: quantum-theory
msc: ["81P73", "81P47"]
level: undergrad
summary: "상태공간의 부분공간을 양자 부호라 하고, 크라우스 족으로 주는 복구가 어떤 작용소를 정정한다는 말을 정한다. 한 복구가 정정하는 작용소 전체는 부분공간이므로, 파울리군의 원소 유한 개만 정정하면 그 일차결합인 모든 오류를 정정한다. 증후를 재고 그 결과에 따라 고치는 일이 복구가 된다는 것도 보인다."
requires: [general-measurement, pauli-group, density-operator, positive-semidefinite-complex-operator, projective-measurement, quantum-register, rank-one-operators, quantum-state-vector, unitary-map, complex-adjoint-map, span-and-independence-over-a-field, dimension-over-a-field]
proof: full
sources:
  - ref: knill-laflamme-theory-of-codes
    loc: "3.1절, 정리 3.1, pp.10–13"
    checked: original
    note: "출처는 복구를 크라우스 족으로 주고, 부호의 상태벡터에서 벗어난 정도의 최댓값으로 정한 오차가 $0$일 때 정정한다고 한다. 정리 3.1 은 그것이 부호 위에서 $R_rA_a = \\lambda_{ra} I$라는 것과 같고 정정되는 작용소 전체가 일차결합에 닫혀 있다고 말한다. 이 항목은 이 식을 정의로 삼고, 밀도작용소가 돌아온다는 조건과 같다는 것을 (1)에서 증명한다."
  - ref: gottesman-quantum-error-correction
    loc: "2.1절, 정리 2, pp.4–5"
    checked: original
    note: "출처는 두 오류를 정정하면 그 일차결합도 정정한다는 것과, 무게 $t$인 파울리 오류를 모두 정정하면 큐비트 $t$개의 오류를 모두 정정한다는 것을 예로 설명한다. (2)가 이것이다. p.4 는 각도가 정해지지 않은 위상 회전을 $I$와 $Z$의 일차결합으로 적어 고쳐지는 과정을 보인다. 예시 '각도를 모르는 오류'와 같은 발상이다. pp.4–5 는 일반적인 양자 연산으로 생기는 오류도 같은 까닭으로 고쳐진다고 설명한다((3))."
  - ref: watrous-quantum-information
    loc: "Lesson 13, Discretization of errors, pp.396–400"
    checked: original
    note: "출처는 아홉 큐비트 부호에서 한 큐비트의 유니터리 오류와 임의의 통로가 증후를 재면 파울리 오류 가운데 하나로 바뀐다고 설명한다. 이 항목은 어느 양자 부호와 복구에서도 성립하는 꼴로 적는다."
  - ref: de-wolf-quantum-computing
    loc: "21.3절 Quantum errors, pp.184–185; 21.4절 Quantum error-correcting codes, pp.185–187"
    checked: original
    note: "p.185 는 $e_1$에 작은 위상을 붙이는 오류를 $I$와 $Z$의 일차결합으로 적고, $X$, $Z$, $Y$를 고치면 한 큐비트의 모든 유니터리 오류를 고친다고 적는다. 앞의 것은 예시 '각도를 모르는 오류'와 같은 오류이고, 뒤의 것은 (2)의 (ii)이다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
레지스터, 상태공간, 작용소, $\mathsf{I}$는 [[quantum-register|레지스터와 상태공간]]의 것이고, $vv^*$와 $\operatorname{proj}_C$는 [[rank-one-operators|두 벡터가 정하는 작용소와 직교사영]], 상태벡터는 [[quantum-state-vector|상태벡터와 전역 위상]], 사영 측정은 [[projective-measurement|사영 측정]], 밀도작용소와 섞기는 [[density-operator|밀도작용소]], 크라우스 족, 결과의 확률, 측정 뒤 밀도작용소, 결과를 잊은 밀도작용소는 [[general-measurement|일반 측정과 크라우스 족]]의 것이다. $\mathcal{P}_n$, 무게, 자리의 집합에만 작용한다는 말은 [[pauli-group|파울리군]]의 것이고, 부분공간은 [[span-and-independence-over-a-field|체 위의 생성과 일차독립]], 차원은 [[dimension-over-a-field|체 위의 차원]], 수반사상은 [[complex-adjoint-map|복소 내적공간 사이의 수반사상]], 유니터리 사상은 [[unitary-map|유니터리 사상]]의 것이다. $X$는 레지스터이다.

**양자 부호.** $\mathbb{C}^X$의 부분공간 $C \ne \{0\}$을 $X$의 **양자 부호**(quantum code)라 한다. $X = \mathbb{Z}_2^n$이면 **$n$ 큐비트의 양자 부호**라 한다.

**복구와 정정.** $X$에서 $X$로의 크라우스 족 $\mathcal{R} = (R_j)_{j \in J}$를 **복구**(recovery)라 한다. $C$가 $X$의 양자 부호이고 $E \in L(\mathbb{C}^X, \mathbb{C}^X)$라 하자. $j \in J$마다 복소수 $\lambda_j$가 있어 모든 $v \in C$에서
$$
R_jEv = \lambda_jv
$$
이면 $\mathcal{R}$이 $C$에서 $E$를 **정정한다**(corrects)고 한다. $\mathcal{E}$가 $L(\mathbb{C}^X, \mathbb{C}^X)$의 부분집합일 때, $\mathcal{E}$의 모든 원소를 정정하는 복구 하나가 있으면 $C$에서 $\mathcal{E}$를 **정정할 수 있다**(correctable)고 한다. 원소마다 다른 복구를 쓰는 것이 아니다.

**$t$개 이하의 오류.** $C$가 $n$ 큐비트의 양자 부호이고 $t$가 $0$ 이상인 정수라 하자. $|D| \le t$인 자리의 집합 $D$ 하나에만 작용하는 작용소를 그런 $D$ 모두에 걸쳐 모은 집합을 $C$에서 정정할 수 있으면, 곧 한 복구가 그런 작용소를 모두 정정하면 $C$가 **$t$개 이하의 오류를 정정한다**고 한다. 여러 자리의 집합 가운데 어느 것에 오류가 생겼는지는 미리 알려 주지 않는다.

다음이 성립한다. 아래에서 $C$는 $X$의 양자 부호이고 $\mathcal{R} = (R_j)_{j \in J}$는 복구이다.

1. (밀도작용소로 쓴 조건) $E \in L(\mathbb{C}^X, \mathbb{C}^X)$에 대하여 다음 둘은 서로 같다.
   - (가) $\mathcal{R}$이 $C$에서 $E$를 정정한다.
   - (나) $v \in C$마다 복소수 $c(v)$가 있어 $\sum_{j \in J} R_jE\,vv^*\,E^*R_j^* = c(v)\,vv^*$이다.

   이때 $C$의 모든 단위벡터 $v$에서 $\lVert Ev \rVert^2 = \sum_{j \in J} |\lambda_j|^2 = c(v)$이다. 곧 $\lVert Ev \rVert$는 $C$의 단위벡터 $v$에 달려 있지 않다.
2. (이산화)
   - (i) $\mathcal{R}$이 $C$에서 정정하는 작용소 전체의 집합은 $L(\mathbb{C}^X, \mathbb{C}^X)$의 부분공간이다. 따라서 $\mathcal{R}$이 $E_1, \dots, E_m$을 정정하면 그 일차결합을 모두 정정한다.
   - (ii) $X = \mathbb{Z}_2^n$이고 $D \subseteq \{1, \dots, n\}$이라 하자. $\mathcal{R}$이 받침이 $D$에 들어 있는 $\mathcal{P}_n$의 원소를 모두 정정하면 $D$에만 작용하는 작용소를 모두 정정한다. 특히 $j$번째 자리의 $\mathsf{I}$, $\mathsf{X}$, $\mathsf{Y}$, $\mathsf{Z}$를 정정하면 $j$번째 자리에만 작용하는 작용소를 모두 정정한다.
   - (iii) $n$ 큐비트의 양자 부호 $C$가 $t$개 이하의 오류를 정정하는 것은 정확히 무게가 $t$ 이하인 $\mathcal{P}_n$의 원소 전체의 집합을 $C$에서 정정할 수 있을 때이다.
3. (잡음 뒤의 복구) $(E_l)_{l \in L}$이 $X$에서 $X$로의 크라우스 족이고 $\mathcal{R}$이 $C$에서 모든 $E_l$을 정정한다고 하자. $\rho$가 $\operatorname{Ran} \rho \subseteq C$인 $X$의 밀도작용소이면
   $$
   \sum_{(l, j) \in L \times J} R_jE_l\,\rho\,E_l^*R_j^* = \rho
   $$
   이다. 곧 $\rho$를 $(E_l)_{l \in L}$로 재고 결과를 잊은 뒤, 다시 $\mathcal{R}$로 재고 결과를 잊으면 $\rho$로 돌아온다. 특히 $v \in C$가 단위벡터이고 $\rho = vv^*$이면 $vv^*$로 돌아온다.
4. (결과를 볼 때) $\mathcal{R}$이 $C$에서 $E$를 정정하고 $\lambda_j$가 정의의 것이며, $v \in C$가 단위벡터이고 $Ev \ne 0$이라 하자. 상태벡터 $\lVert Ev \rVert^{-1}Ev$를 $\mathcal{R}$로 잴 때 결과 $j$의 확률은 $\lVert Ev \rVert^{-2}|\lambda_j|^2$이고, 이것은 $v$에 달려 있지 않다. 이 확률이 $0$보다 크면 측정 뒤 밀도작용소는 $vv^*$이다.
5. (증후를 재고 고치기) $Z$, $Z'$이 레지스터이고 $(K_a)_{a \in A}$가 $X$에서 $Z$로의 크라우스 족이라 하자.
   - (i) $a \in A$마다 $(L^a_b)_{b \in B_a}$가 $Z$에서 $Z'$으로의 크라우스 족이고 $\Gamma = \{(a, b) : a \in A,\ b \in B_a\}$이면, $(L^a_bK_a)_{(a, b) \in \Gamma}$는 $X$에서 $Z'$으로의 크라우스 족이다.
   - (ii) $(P_a)_{a \in A}$가 $X$의 사영 측정이고 $a \in A$마다 $U_a \in L(\mathbb{C}^X, \mathbb{C}^X)$가 유니터리 사상이면 $(U_aP_a)_{a \in A}$는 복구이다. $E \in L(\mathbb{C}^X, \mathbb{C}^X)$이고, $a_0 \in A$와 $\lambda \in \mathbb{C}$가 있어 모든 $v \in C$에서 $P_{a_0}Ev = Ev$이고 $U_{a_0}Ev = \lambda v$이면, 이 복구는 $C$에서 $E$를 정정한다. 이때 $v \in C$가 단위벡터이고 $Ev \ne 0$이면 $\lVert Ev \rVert^{-1}Ev$를 잴 때 결과는 확률 $1$로 $a_0$이다.
6. (유니터리 사상으로 옮기기) $W \in L(\mathbb{C}^X, \mathbb{C}^X)$가 유니터리 사상이면 $WC = \{Wv : v \in C\}$는 $C$와 차원이 같은 양자 부호이고, $\mathcal{R}$이 $C$에서 $E$를 정정하면 복구 $(WR_jW^*)_{j \in J}$는 $WC$에서 $WEW^*$를 정정한다.
:::

:::english
Registers, state spaces, operators, $\mathsf{I}$, $vv^*$, $\operatorname{proj}_C$, state vectors, projective measurements, density operators, mixing, Kraus families with outcome probabilities, post-measurement density operators and density operators with the outcome forgotten, $\mathcal{P}_n$, weights, operators acting only on a set of positions, subspaces, dimensions, adjoints and unitary maps are as in their entries. $X$ is a register.

**Quantum codes.** A subspace $C \ne \{0\}$ of $\mathbb{C}^X$ is called a **quantum code** of $X$; if $X = \mathbb{Z}_2^n$, a quantum code on $n$ qubits.

**Recovery and correction.** A Kraus family $\mathcal{R} = (R_j)_{j \in J}$ from $X$ to $X$ is called a **recovery**. Let $C$ be a quantum code of $X$ and $E \in L(\mathbb{C}^X, \mathbb{C}^X)$. If for each $j \in J$ there is a complex number $\lambda_j$ with $R_jEv = \lambda_jv$ for all $v \in C$, we say that $\mathcal{R}$ **corrects** $E$ on $C$. A subset $\mathcal{E}$ of $L(\mathbb{C}^X, \mathbb{C}^X)$ is **correctable** on $C$ if one single recovery corrects all its elements; it is not allowed to use different recoveries for different elements.

**At most $t$ errors.** Let $C$ be a quantum code on $n$ qubits and $t \ge 0$ an integer. We say that $C$ **corrects at most $t$ errors** if the set of all operators that act only on one set $D$ of positions with $|D| \le t$, collected over all such $D$, is correctable on $C$, that is, if one recovery corrects them all. It is not told in advance on which set of positions the error occurred.

Let $C$ be a quantum code of $X$ and $\mathcal{R} = (R_j)_{j \in J}$ a recovery.

1. (The condition in terms of density operators) For $E \in L(\mathbb{C}^X, \mathbb{C}^X)$ the following are equivalent: (가) $\mathcal{R}$ corrects $E$ on $C$; (나) for each $v \in C$ there is a complex number $c(v)$ with $\sum_{j \in J} R_jE\,vv^*\,E^*R_j^* = c(v)\,vv^*$. In this case $\lVert Ev \rVert^2 = \sum_{j \in J} |\lambda_j|^2 = c(v)$ for every unit vector $v$ of $C$; that is, $\lVert Ev \rVert$ does not depend on the unit vector $v$ of $C$.
2. (Discretization)
   - (i) The set of all operators corrected by $\mathcal{R}$ on $C$ is a subspace of $L(\mathbb{C}^X, \mathbb{C}^X)$. Hence if $\mathcal{R}$ corrects $E_1, \dots, E_m$, it corrects all their linear combinations.
   - (ii) Let $X = \mathbb{Z}_2^n$ and $D \subseteq \{1, \dots, n\}$. If $\mathcal{R}$ corrects all elements of $\mathcal{P}_n$ with support in $D$, it corrects all operators acting only on $D$. In particular, if it corrects $\mathsf{I}$, $\mathsf{X}$, $\mathsf{Y}$, $\mathsf{Z}$ at position $j$, it corrects all operators acting only on position $j$.
   - (iii) A quantum code $C$ on $n$ qubits corrects at most $t$ errors exactly when the set of all elements of $\mathcal{P}_n$ of weight at most $t$ is correctable on $C$.
3. (Recovery after noise) Let $(E_l)_{l \in L}$ be a Kraus family from $X$ to $X$ such that $\mathcal{R}$ corrects every $E_l$ on $C$. If $\rho$ is a density operator of $X$ with $\operatorname{Ran} \rho \subseteq C$, then $\sum_{(l, j) \in L \times J} R_jE_l\,\rho\,E_l^*R_j^* = \rho$. That is, measuring $\rho$ by $(E_l)_{l \in L}$ and forgetting the outcome, and then measuring by $\mathcal{R}$ and forgetting the outcome, returns $\rho$. In particular $vv^*$ is returned for a unit vector $v \in C$.
4. (Looking at the outcome) Let $\mathcal{R}$ correct $E$ on $C$ with $\lambda_j$ as in the definition, and let $v \in C$ be a unit vector with $Ev \ne 0$. When the state vector $\lVert Ev \rVert^{-1}Ev$ is measured by $\mathcal{R}$, the outcome $j$ has probability $\lVert Ev \rVert^{-2}|\lambda_j|^2$, which does not depend on $v$. If this is positive, the post-measurement density operator is $vv^*$.
5. (Measuring a syndrome and correcting) Let $Z$, $Z'$ be registers and $(K_a)_{a \in A}$ a Kraus family from $X$ to $Z$.
   - (i) If $(L^a_b)_{b \in B_a}$ is a Kraus family from $Z$ to $Z'$ for each $a \in A$ and $\Gamma = \{(a, b) : a \in A,\ b \in B_a\}$, then $(L^a_bK_a)_{(a, b) \in \Gamma}$ is a Kraus family from $X$ to $Z'$.
   - (ii) If $(P_a)_{a \in A}$ is a projective measurement of $X$ and $U_a \in L(\mathbb{C}^X, \mathbb{C}^X)$ is unitary for each $a \in A$, then $(U_aP_a)_{a \in A}$ is a recovery. If $E \in L(\mathbb{C}^X, \mathbb{C}^X)$ and there are $a_0 \in A$ and $\lambda \in \mathbb{C}$ with $P_{a_0}Ev = Ev$ and $U_{a_0}Ev = \lambda v$ for all $v \in C$, then this recovery corrects $E$ on $C$. In this case, for a unit vector $v \in C$ with $Ev \ne 0$, measuring $\lVert Ev \rVert^{-1}Ev$ gives the outcome $a_0$ with probability $1$.
6. (Transport by a unitary map) If $W \in L(\mathbb{C}^X, \mathbb{C}^X)$ is unitary, then $WC = \{Wv : v \in C\}$ is a quantum code of the same dimension as $C$, and if $\mathcal{R}$ corrects $E$ on $C$, then the recovery $(WR_jW^*)_{j \in J}$ corrects $WEW^*$ on $WC$.
:::

## 직관

양자 부호는 쓰기로 약속한 상태벡터들이 사는 부분공간입니다. 큰 공간의 일부만 쓰기 때문에, 오류가 생겨 약속한 곳을 벗어나면 되돌릴 여지가 생깁니다. 되돌리는 일은 측정이고 결과가 여럿일 수 있습니다. 어느 결과가 나오든 처음의 벡터가 상수배로만 달라져 있으면 정정한 것입니다. 상수 $\lambda_j$가 $v$와 상관없어야 한다는 것이 중요합니다. 상수가 $v$에 따라 달라진다면 결과가 $v$에 관해 무언가를 말해 주는 셈입니다.

복제할 수 없으니 베껴 둘 수 없고, 재면 바뀌니 들여다볼 수도 없습니다. 오류의 종류마저 끝없이 많습니다. 그런데도 정정이 가능한 까닭은 (2)에 있습니다. 정정한다는 조건이 $E$에 대하여 선형이므로, 유한 개의 오류를 정정하는 복구는 그 일차결합을 저절로 모두 정정합니다.

"모든 오류를 정정한다"는 말은 이 항목에서 언제나 정해 놓은 집합의 작용소를 $C$의 벡터에 쓴 경우를 뜻합니다. 그 집합 밖의 오류에 관해서는 아무 말도 하지 않습니다.

## 증명

:::idea
(1)의 어려운 쪽에서는 양의 준정부호 작용소의 합이 $vv^*$의 배수이면 항마다 그렇다는 것을 써서 $R_jEv$가 $v$의 배수임을 얻고, 배수가 $v$와 상관없다는 것을 선형성으로 보인다. 나머지는 정의의 식을 더하거나 이어 쓰는 일이다.
:::

:::hint
모든 $v \in C$가 $T$의 고유벡터이거나 $0$이면, 일차독립인 $v$, $w$와 $v + w$를 견준다.
:::

:::hint
$\sum_j \lVert R_ju \rVert^2 = \lVert u \rVert^2$이다.
:::

:::proof
이 증명에서 일반 측정과 크라우스 족을 **G**로 줄여 쓴다. $\sum_{j \in J} R_j^*R_j = \mathsf{I}$이므로 모든 $u \in \mathbb{C}^X$에서 $\sum_{j \in J} \lVert R_ju \rVert^2 = \sum_{j \in J} \langle R_j^*R_ju, u \rangle = \lVert u \rVert^2$이다. 이것을 **(다)** 라 하자.

**(1)** (가)이면 $R_jE\,vv^*\,E^*R_j^* = (R_jEv)(R_jEv)^* = |\lambda_j|^2vv^*$이므로 (나)가 $c(v) = \sum_{j \in J} |\lambda_j|^2$로 성립한다. $v \in C$가 단위벡터이면 (다)에 의해 $\lVert Ev \rVert^2 = \sum_{j \in J} \lVert \lambda_jv \rVert^2 = \sum_{j \in J} |\lambda_j|^2$이고, $vv^* \ne o$이므로 (나)의 $c(v)$는 이 값 하나뿐이다.

(나)를 가정하자. $v \in C$가 단위벡터이고 $w_j = R_jEv$라 하자. 양쪽의 대각합을 잡으면 $c(v) = \sum_{j \in J} \lVert w_j \rVert^2$이므로 $c(v)$는 $0$ 이상인 실수이다. $w_jw_j^*$는 양의 준정부호이고 합이 $c(v)\,vv^*$이므로 [[positive-semidefinite-complex-operator|양의 준정부호 작용소]]의 (3)의 (iii)에 의해 $j$마다 $w_jw_j^* = c_j\,vv^*$인 $c_j \ge 0$이 있다. $w_j \ne 0$이면 양쪽을 $w_j$에 써서 $\lVert w_j \rVert^2w_j = c_j\langle w_j, v \rangle\,v$를 얻으므로 $w_j$는 $v$의 배수이다. $w_j = 0$이어도 그렇다. 배수를 하면 $C$의 모든 벡터 $v$에서 $R_jEv$는 $v$의 배수이다.

$j$를 고정하고 $T = R_jE$라 하자. $v \in C$, $v \ne 0$마다 $Tv = \mu(v)v$인 복소수 $\mu(v)$가 하나 있다. $v, w \in C$가 $0$이 아니라 하자. $w = \alpha v$이면 $Tw = \alpha\mu(v)v = \mu(v)w$이므로 $\mu(w) = \mu(v)$이다. $v$, $w$가 일차독립이면 $\mu(v + w)(v + w) = T(v + w) = \mu(v)v + \mu(w)w$이므로 $\mu(v) = \mu(v + w) = \mu(w)$이다. 따라서 $\mu$의 값은 하나이고 이것이 $\lambda_j$이다.

**(2)** (i) $o$는 $\lambda_j = 0$으로 정정된다. $R_jEv = \lambda_jv$이고 $R_jE'v = \lambda'_jv$이면 $R_j(\alpha E + E')v = (\alpha\lambda_j + \lambda'_j)v$이다.

(ii) 파울리군의 (6)에 의해 $D$에만 작용하는 작용소는 받침이 $D$에 들어 있는 $\mathsf{X}^a\mathsf{Z}^b$들의 일차결합이므로 (i)에서 나온다. $D = \{j\}$일 때 그런 것은 파울리군의 (1)에 의해 $j$번째 자리의 $\mathsf{I}$, $\mathsf{X}$, $\mathsf{Z}$, $-i\,\mathsf{Y}$이다.

(iii) 무게가 $t$ 이하인 $E \in \mathcal{P}_n$은 $|D| \le t$인 $D = \operatorname{supp}(E)$에만 작용하므로 한 방향은 정의이다. 거꾸로 $\mathcal{R}$이 무게가 $t$ 이하인 원소를 모두 정정하면, $|D| \le t$인 $D$마다 (ii)에 의해 $D$에만 작용하는 작용소를 모두 정정한다.

**(3)** 먼저 $\rho = vv^*$이고 $v \in C$가 단위벡터라 하자. $R_jE_lv = \lambda_{jl}v$이면 왼쪽은 $\bigl(\sum_{(l, j)} |\lambda_{jl}|^2\bigr)vv^*$이다. G 의 (6)에 의해 $(R_jE_l)_{(l, j)}$는 크라우스 족이므로 G 의 (2)에 의해 이것은 밀도작용소이고, 대각합이 $1$이므로 $vv^*$이다. 일반의 $\rho$는 밀도작용소의 (1)의 (ii)에 의해 고유벡터인 상태벡터 $v_k$들의 $v_kv_k^*$를 양수 $q(k)$로 섞은 것으로 쓸 수 있다(확률이 $0$인 항은 뺀다). $\rho v_k = q(k)v_k$이므로 $v_k \in \operatorname{Ran} \rho \subseteq C$이고, 양쪽이 $\rho$에 대하여 선형이므로 식이 성립한다.

**(4)** G 의 (1)의 (ii)에 의해 확률은 $\lVert Ev \rVert^{-2}\lVert R_jEv \rVert^2 = \lVert Ev \rVert^{-2}|\lambda_j|^2$이고, (1)에 의해 $\lVert Ev \rVert$는 단위벡터 $v \in C$에 달려 있지 않다. 확률이 $0$보다 크면 측정 뒤 상태벡터는 $|\lambda_j|^{-1}\lambda_jv$이고 그 밀도작용소는 $vv^*$이다.

**(5)** (i) $a$를 고정하면 $\sum_{b \in B_a} (L^a_bK_a)^*(L^a_bK_a) = K_a^*\bigl(\sum_{b \in B_a} (L^a_b)^*L^a_b\bigr)K_a = K_a^*K_a$이고, $a$에 대하여 더하면 $\mathsf{I}$이다. $A$와 모든 $B_a$는 공집합이 아니므로 $\Gamma$도 공집합이 아닌 유한집합이다.

(ii) G 의 (4)의 (i)과 (ii)에 의해 $(P_a)_{a \in A}$는 크라우스 족이고 $U_a$ 하나로 된 족도 그렇다. (i)에서 $B_a$를 원소가 하나인 집합으로 두면 첫 문장이 나온다. $a \ne a_0$이면 $P_aP_{a_0} = o$이므로([[projective-measurement|사영 측정]]의 (1)) $U_aP_aEv = U_aP_aP_{a_0}Ev = 0$이고, $U_{a_0}P_{a_0}Ev = \lambda v$이다. 곧 $\lambda_{a_0} = \lambda$이고 나머지는 $0$이다. 마지막 문장은 (4)와 (1)이다.

**(6)** $W$는 동형사상이므로 $WC$는 $C$와 차원이 같은 부분공간이다. $\sum_{j \in J} (WR_jW^*)^*(WR_jW^*) = W\bigl(\sum_{j \in J} R_j^*R_j\bigr)W^* = \mathsf{I}$이고, $v \in C$이면 $(WR_jW^*)(WEW^*)Wv = WR_jEv = \lambda_jWv$이다.
:::

## 예시와 반례

:::example[각도를 모르는 오류]
복구 $\mathcal{R}$이 $C$에서 $\mathsf{I}$와 첫째 자리의 $\mathsf{Z}$를 정정한다고 합시다. 첫째 큐비트에 $e_0$을 $e_0$으로, $e_1$을 $e^{i\theta}e_1$로 보내는 유니터리 사상이 쓰였다면 그 작용소는 $\tfrac{1}{2}(1 + e^{i\theta})\,\mathsf{I} + \tfrac{1}{2}(1 - e^{i\theta})\,\mathsf{Z}$를 첫째 자리에 놓은 것입니다. (2)에 의해 $\theta$를 몰라도 같은 $\mathcal{R}$이 정정합니다. 각도마다 다른 복구를 마련할 필요가 없습니다.
:::

:::example[상태벡터 하나만 쓰는 부호]
$C = \operatorname{span}(w)$이고 $w$가 단위벡터이면 어떤 작용소든 모두 한꺼번에 정정할 수 있습니다. $R_x = we_x^*$($x \in X$)로 두면 $\sum_x R_x^*R_x = \sum_x e_xe_x^* = \mathsf{I}$이고, $R_xEw = \langle Ew, e_x \rangle\,w$입니다. 무엇이 왔든 버리고 $w$를 새로 만드는 복구입니다. 차원이 $1$인 부호에는 지켜야 할 정보가 없습니다.
:::

:::counterexample[따로는 정정되지만 함께는 정정되지 않는 두 오류]
큐비트 전체 $C = \mathbb{C}^{\mathbb{Z}_2}$에서 $\mathsf{I}$는 복구 $(\mathsf{I})$가, $\mathsf{X}$는 복구 $(\mathsf{X})$가 정정합니다. 그러나 둘을 함께 정정하는 복구는 없습니다. $R_jv = \lambda_jv$이고 $R_j\mathsf{X}v = \mu_jv$이면 $R_j = \lambda_j\,\mathsf{I}$이므로 $\lambda_j\mathsf{X} = \mu_j\,\mathsf{I}$이고, 모든 $j$에서 $\lambda_j = 0$이 되어 $\sum_j R_j^*R_j = o$입니다. 그래서 정의에서 복구 하나가 모두 정정할 것을 요구합니다.
:::

:::counterexample[벡터마다는 돌아오지만 정정이 아닌 경우]
큐비트 전체를 부호로 두고 $E = \mathsf{I}$, $\mathcal{R} = (e_0e_0^*, e_1e_1^*)$이라 합시다. $e_0$과 $e_1$은 각각 확률 $1$로 그대로 남습니다. 하지만 $v = \tfrac{1}{\sqrt{2}}(e_0 + e_1)$에서는 $\sum_j R_jvv^*R_j^* = \tfrac{1}{2}\mathsf{I}$이므로 돌아오지 않습니다. 기저의 벡터만 확인해서는 안 되고 $C$의 모든 벡터에서 조건을 확인해야 합니다.
:::

## 확인 질문

:::check[복구가 $E$를 정정하면 $\lambda_j$는 언제 모두 $0$일까요?]
$C$의 모든 벡터에서 $Ev = 0$일 때입니다. (1)에 의해 단위벡터 $v \in C$에서 $\sum_j |\lambda_j|^2 = \lVert Ev \rVert^2$이기 때문입니다. $C$를 $0$으로 보내는 작용소는 어떤 복구로도 정정된다고 말하지만, 그 오류가 일어날 확률이 $0$이라 (4)에서 다룰 일이 없습니다.
:::

:::check[증후를 재고 고치는 복구에서 결과 $a_0$은 $v$에 관해 무엇을 알려 줄까요?]
아무것도 알려 주지 않습니다. (4)에 의해 결과의 확률은 단위벡터 $v \in C$에 달려 있지 않습니다. 결과는 어떤 오류가 생겼는지만 말해 줍니다.
:::
