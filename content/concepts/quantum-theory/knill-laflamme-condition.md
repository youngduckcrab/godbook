---
title: 양자 오류 정정 조건
title_en: The Quantum Error-Correction Condition (Knill–Laflamme)
aliases: [Knill–Laflamme condition, Knill-Laflamme theorem, 닐–라플람 조건, quantum error-correction criterion, distance of a quantum code, 양자 부호의 거리]
kind: theorem
field: quantum-theory
msc: ["81P73", "94B60"]
level: undergrad
summary: "작용소 유한 개를 한 복구로 모두 정정할 수 있는 것은 정확히 부호로의 직교사영 사이에 끼운 곱들이 모두 그 사영의 상수배일 때이다. 이것으로 n 큐비트의 부호가 t 개 이하의 오류를 정정하는 조건을 파울리군의 원소의 무게로 적고, 부호의 거리를 정해 거리가 2t 보다 큰 것과 같다는 것을 증명한다."
requires: [quantum-code-and-recovery, pauli-group, general-measurement, positive-semidefinite-complex-operator, rank-one-operators, quantum-register, complex-adjoint-map, span-and-independence-over-a-field, dimension-over-a-field, rank-nullity-over-a-field, three-qubit-repetition-code]
proof: full
sources:
  - ref: knill-laflamme-theory-of-codes
    loc: "3.2절, 정리 3.2, pp.13–16; 5.2절, p.26"
    checked: original
    note: "출처는 부호의 정규직교 기저 $|i_L\\rangle$와 작용소 $A_a$, $A_b$의 내적으로 조건 (19), (20)을 적고, 부분공간의 정규직교 기저와 유니터리 작용소로 복구를 만든다. (1)의 (다)가 이 조건을 기저 없이 적은 것이다. 이 항목은 계수의 작용소를 대각화해 작용소의 결합으로 복구를 만든다. p.16 은 두 큐비트의 부호에서 상호작용 작용소 셋을 복구 작용소 둘로 고치는 예를 든다. 복구의 원소가 오류의 개수보다 적어도 된다는 점이 예시 '서로 다른 오류가 부호 위에서 같은 경우'와 통한다. p.26 의 정리 5.2 는 $e$개의 오류를 정정하는 조건을 큐비트 $2e$개의 축소 밀도 행렬로 적는다. (3)과 같은 조건의 다른 꼴이다."
  - ref: gottesman-quantum-error-correction
    loc: "2.2절, 정리 3, pp.5–7"
    checked: original
    note: "출처는 오류의 선형공간에 대한 조건으로 적고 계수의 행렬을 대각화하는 증명을 짧게 준다. $t$개의 오류를 정정하는 조건을 무게 $2t$인 작용소로 적는 것은 p.7 의 식 (34)이고, 같은 쪽에서 거리를 식 (34)를 어기는 작용소의 가장 작은 무게로 정한다. (4)의 거리가 이것이다. p.5 는 아홉 큐비트 부호의 $Z_1$과 $Z_2$가 부호 위에서 같은 일을 한다는 것을 들고, 예시 '서로 다른 오류가 부호 위에서 같은 경우'가 같은 발상이다. 직교하는 것만으로는 모자란다는 설명은 p.6 의 식 (28) 둘레에 있고 반례 '직교하기만 해서는 모자라는 경우'와 겹친다."
  - ref: de-wolf-quantum-computing
    loc: "21장 연습문제 4, pp.189–190"
    checked: original
    note: "한 큐비트의 오류를 알아채기만 하고 자리는 알아내지 못하는 네 큐비트 부호를 다룬다. 확인 질문 '거리가 $2$인 부호는 몇 개의 오류를 정정할까요?'와 같은 이야기이다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
레지스터, 작용소, $\mathsf{I}$는 [[quantum-register|레지스터와 상태공간]]의 것이고, $\operatorname{proj}_C$와 직교사영은 [[rank-one-operators|두 벡터가 정하는 작용소와 직교사영]], 양의 준정부호는 [[positive-semidefinite-complex-operator|양의 준정부호 작용소]], 크라우스 족은 [[general-measurement|일반 측정과 크라우스 족]]의 것이다. 양자 부호, 복구, 정정한다, 정정할 수 있다, $t$개 이하의 오류를 정정한다는 말은 [[quantum-code-and-recovery|양자 부호와 오류의 이산화]]의 것이고, $\mathcal{P}_n$, 무게 $\operatorname{wt}$, 자리의 집합에만 작용한다는 말은 [[pauli-group|파울리군]]의 것이다. 수반사상은 [[complex-adjoint-map|복소 내적공간 사이의 수반사상]], 부분공간과 일차결합은 [[span-and-independence-over-a-field|체 위의 생성과 일차독립]], 차원은 [[dimension-over-a-field|체 위의 차원]], $\operatorname{rank}$는 [[rank-nullity-over-a-field|체 위의 차원 정리]]의 것이다.

$X$는 레지스터, $C$는 $X$의 양자 부호이고 $P = \operatorname{proj}_C$이다. $T \in L(\mathbb{C}^X, \mathbb{C}^X)$에 대하여 $PTP = \gamma P$인 복소수 $\gamma$가 있으면 $PTP \in \mathbb{C}P$로 쓴다. $C \ne \{0\}$이므로 $P \ne o$이고, 이런 $\gamma$는 있으면 하나뿐이다. 다음이 성립한다.

1. (정정할 수 있는 조건) $A$가 공집합이 아닌 유한집합이고 $a \in A$마다 $E_a \in L(\mathbb{C}^X, \mathbb{C}^X)$가 정해져 있다고 하자. 다음 셋은 서로 같다.
   - (가) $C$에서 $\{E_a : a \in A\}$를 정정할 수 있다.
   - (나) $a, b \in A$마다 복소수 $c_{ab}$가 있어 $PE_a^*E_bP = c_{ab}P$이다.
   - (다) $a, b \in A$마다 복소수 $c_{ab}$가 있어 모든 $v, w \in C$에서 $\langle E_bv, E_aw \rangle = c_{ab}\langle v, w \rangle$이다.

   (나)와 (다)의 $c_{ab}$는 같은 수이고 $C$와 $E_a$들로 정해진다. $(a, b)$ 성분이 $c_{ab}$인 $\Gamma \in L(\mathbb{C}^A, \mathbb{C}^A)$는 양의 준정부호이고, $E_a$들을 모두 정정하는 복구로 원소가 $\operatorname{rank} \Gamma + 1$개인 것이 있다.
2. (작용소의 집합) $\mathcal{E}$가 $L(\mathbb{C}^X, \mathbb{C}^X)$의 공집합이 아닌 부분집합이라 하자. $\mathcal{E}$는 무한집합이어도 된다. $C$에서 $\mathcal{E}$를 정정할 수 있는 것은 정확히 모든 $E, F \in \mathcal{E}$에서 $PE^*FP \in \mathbb{C}P$일 때이다.
3. (무게로 쓴 조건) $X = \mathbb{Z}_2^n$이고 $t$가 $0$ 이상인 정수라 하자. $C$가 $t$개 이하의 오류를 정정하는 것은 정확히 무게가 $2t$ 이하인 모든 $E \in \mathcal{P}_n$에서 $PEP \in \mathbb{C}P$일 때이다.
4. (거리) $X = \mathbb{Z}_2^n$이고 $\dim_{\mathbb{C}} C \ge 2$라 하자. $PEP \notin \mathbb{C}P$인 $E \in \mathcal{P}_n$이 있다. 이런 $E$의 무게 가운데 가장 작은 것을 $C$의 **거리**(distance)라 하고 $d(C)$로 쓴다.
   - (i) $1 \le d(C) \le n$이다.
   - (ii) $t$가 $0$ 이상인 정수일 때 $C$가 $t$개 이하의 오류를 정정하는 것은 정확히 $2t < d(C)$일 때이다.
   - (iii) $D \subseteq \{1, \dots, n\}$이고 $|D| < d(C)$이면, $D$에만 작용하는 모든 $T$에서 $PTP \in \mathbb{C}P$이다. 거꾸로 $|D| = d(C)$인 어떤 $D$와 $D$에만 작용하는 어떤 $T$에서는 $PTP \notin \mathbb{C}P$이다.
5. ($1$차원 부호) $\dim_{\mathbb{C}} C = 1$이면 모든 $T \in L(\mathbb{C}^X, \mathbb{C}^X)$에서 $PTP \in \mathbb{C}P$이다. 따라서 $C$에서 $L(\mathbb{C}^X, \mathbb{C}^X)$ 전체를 정정할 수 있고, $X = \mathbb{Z}_2^n$이면 모든 $t$에서 $t$개 이하의 오류를 정정한다. 이때 거리는 정하지 않는다.
:::

:::english
Registers, operators, $\mathsf{I}$, $\operatorname{proj}_C$ and orthogonal projections, positive semidefinite operators, Kraus families, quantum codes, recoveries, the words corrects, correctable and corrects at most $t$ errors, $\mathcal{P}_n$, the weight $\operatorname{wt}$, operators acting only on a set of positions, adjoints, subspaces, dimension and rank are as in their entries.

Let $X$ be a register, $C$ a quantum code of $X$ and $P = \operatorname{proj}_C$. For $T \in L(\mathbb{C}^X, \mathbb{C}^X)$ we write $PTP \in \mathbb{C}P$ if there is a complex number $\gamma$ with $PTP = \gamma P$. Since $C \ne \{0\}$, $P \ne o$, and there is at most one such $\gamma$. The following hold.

1. (The condition) Let $A$ be a nonempty finite set and $E_a \in L(\mathbb{C}^X, \mathbb{C}^X)$ for $a \in A$. The following are equivalent.
   - (가) $\{E_a : a \in A\}$ is correctable on $C$.
   - (나) For all $a, b \in A$ there is a complex number $c_{ab}$ with $PE_a^*E_bP = c_{ab}P$.
   - (다) For all $a, b \in A$ there is a complex number $c_{ab}$ with $\langle E_bv, E_aw \rangle = c_{ab}\langle v, w \rangle$ for all $v, w \in C$.

   The numbers $c_{ab}$ in (나) and (다) are the same and are determined by $C$ and the $E_a$. The operator $\Gamma \in L(\mathbb{C}^A, \mathbb{C}^A)$ with $(a, b)$ entry $c_{ab}$ is positive semidefinite, and there is a recovery with $\operatorname{rank} \Gamma + 1$ elements correcting all the $E_a$.
2. (Sets of operators) Let $\mathcal{E}$ be a nonempty, possibly infinite, subset of $L(\mathbb{C}^X, \mathbb{C}^X)$. $\mathcal{E}$ is correctable on $C$ exactly when $PE^*FP \in \mathbb{C}P$ for all $E, F \in \mathcal{E}$.
3. (The condition in terms of weights) Let $X = \mathbb{Z}_2^n$ and let $t \ge 0$ be an integer. $C$ corrects at most $t$ errors exactly when $PEP \in \mathbb{C}P$ for all $E \in \mathcal{P}_n$ of weight at most $2t$.
4. (Distance) Let $X = \mathbb{Z}_2^n$ and $\dim_{\mathbb{C}} C \ge 2$. There is $E \in \mathcal{P}_n$ with $PEP \notin \mathbb{C}P$. The smallest weight of such $E$ is called the **distance** of $C$ and written $d(C)$.
   - (i) $1 \le d(C) \le n$.
   - (ii) For an integer $t \ge 0$, $C$ corrects at most $t$ errors exactly when $2t < d(C)$.
   - (iii) If $D \subseteq \{1, \dots, n\}$ and $|D| < d(C)$, then $PTP \in \mathbb{C}P$ for all $T$ acting only on $D$. Conversely, for some $D$ with $|D| = d(C)$ and some $T$ acting only on $D$, $PTP \notin \mathbb{C}P$.
5. (One-dimensional codes) If $\dim_{\mathbb{C}} C = 1$, then $PTP \in \mathbb{C}P$ for all $T \in L(\mathbb{C}^X, \mathbb{C}^X)$. Hence the whole of $L(\mathbb{C}^X, \mathbb{C}^X)$ is correctable on $C$, and if $X = \mathbb{Z}_2^n$, $C$ corrects at most $t$ errors for every $t$. In this case no distance is defined.
:::

## 직관

어떤 부호가 오류를 정정하는지 알려면 복구를 찾아야 할 것 같지만, 이 정리는 복구를 찾지 않고도 판정하게 해 줍니다. 조건 (다)를 읽어 봅시다. $v$와 $w$가 직교하면 오류를 입은 $E_bv$와 $E_aw$도 직교해야 합니다. 그렇지 않으면 서로 다른 벡터가 오류 뒤에 뒤섞여 가려낼 수 없습니다. 또 $v = w$일 때의 값이 단위벡터 $v$에 달려 있지 않아야 합니다. 달려 있다면 오류의 크기가 $v$에 관해 무언가를 새어 나가게 한 것입니다.

$c_{ab}$가 $a \ne b$에서 $0$이면 오류마다 $C$를 옮긴 자리가 서로 수직이어서, 어느 자리에 있는지 재고 되돌리면 됩니다. 일반의 경우에는 오류들을 알맞게 섞어 새 오류 $F_k$로 바꾸면 이 경우가 됩니다. 그중에는 $C$를 $0$으로 보내는 것도 있을 수 있는데, 그런 것은 걱정하지 않아도 됩니다. 서로 다른 오류가 $C$ 위에서 같은 일을 하더라도 문제가 되지 않습니다.

거리는 $C$에서 바라볼 때 상수배와 구별되는 작용이 처음으로 나타나는 자리의 수입니다. 자리를 그보다 적게 건드려서는 $C$의 벡터에 관해 아무것도 알아낼 수 없고, $C$ 안에서 벡터를 상수배가 아닌 것으로 바꿀 수도 없습니다. $t$개의 오류 둘을 견주면 많아야 $2t$ 자리가 관계되므로, 거리가 $2t$보다 크면 $t$개의 오류를 정정합니다.

## 증명

:::idea
복구가 있으면 $\sum_j R_j^*R_j = \mathsf{I}$를 $PE_a^*E_bP$ 가운데에 끼워 넣는다. 거꾸로는 $\Gamma$를 대각화해 $PF_k^*F_lP = d_k\delta_{kl}P$인 작용소 $F_k$를 만들고, $d_k > 0$인 $k$마다 $R_k = d_k^{-1/2}PF_k^*$로 두고 나머지 자리를 직교사영 하나로 채운다.
:::

:::hint
$E_a$는 $F_k$들의 일차결합이므로 $F_k$를 정정하면 된다.
:::

:::hint
(3)에서는 무게가 $2t$ 이하인 원소를 무게가 $t$ 이하인 둘의 곱으로 나눈다. (4)에서는 $\mathcal{P}_n$의 원소가 모든 작용소를 생성한다는 것을 쓴다.
:::

:::proof
이 증명에서 양자 부호와 오류의 이산화를 **K**, 두 벡터가 정하는 작용소와 직교사영을 **O**로 줄여 쓴다. $v \in C$인 것은 정확히 $Pv = v$일 때이다(O 의 (5)의 (i)).

**(1)의 (나)와 (다)** $v, w \in \mathbb{C}^X$이면
$$
\begin{aligned}
\langle PE_a^*E_bPv, w \rangle &= \langle E_bPv, E_aPw \rangle, \\
\langle c_{ab}Pv, w \rangle &= c_{ab}\langle Pv, Pw \rangle
\end{aligned}
$$
이다. $Pv$와 $Pw$는 $C$의 모든 벡터가 될 수 있으므로 같은 $c_{ab}$로 (나)와 (다)가 같다. 단위벡터 $v \in C$를 잡으면 $c_{ab} = \langle E_bv, E_av \rangle$이므로 $c_{ab}$는 정해진다.

**(1)의 (가)이면 (나)** 복구 $(R_j)_{j \in J}$가 모든 $E_a$를 정정하고 $v \in C$에서 $R_jE_av = \lambda_{ja}v$라 하자. 그러면 $R_jE_aP = \lambda_{ja}P$이다. $\sum_{j \in J} R_j^*R_j = \mathsf{I}$이므로
$$
\begin{aligned}
PE_a^*E_bP &= \sum_{j \in J} (R_jE_aP)^*(R_jE_bP) \\
&= \Bigl(\sum_{j \in J} \overline{\lambda_{ja}}\,\lambda_{jb}\Bigr)P
\end{aligned}
$$
이다.

**(1)의 (나)이면 (가)** 먼저 $\Gamma$가 양의 준정부호임을 보이자. $z \in \mathbb{C}^A$이고 $v \in C$가 단위벡터이면
$$
\begin{aligned}
\langle \Gamma z, z \rangle &= \sum_{a \in A} \sum_{b \in A} c_{ab}\,z(b)\,\overline{z(a)} \\
&= \Bigl\lVert \sum_{a \in A} z(a)\,E_av \Bigr\rVert^2 \ge 0
\end{aligned}
$$
이다. 따라서 [[positive-semidefinite-complex-operator|양의 준정부호 작용소]]의 (1)의 (다)에 의해 $\mathbb{C}^A$의 정규직교 기저 족 $(g_k)_{k \in K}$와 $0$ 이상인 실수 $d_k$가 있어 $\Gamma = \sum_{k \in K} d_k\,g_kg_k^*$이고 $\Gamma g_k = d_kg_k$이다. $k \in K$에 대하여
$$
F_k = \sum_{a \in A} g_k(a)\,E_a
$$
로 두면
$$
\begin{aligned}
PF_k^*F_lP &= \sum_{a \in A} \sum_{b \in A} \overline{g_k(a)}\,g_l(b)\,c_{ab}P \\
&= \langle \Gamma g_l, g_k \rangle P
\end{aligned}
$$
이다. 이것은 $k = l$이면 $d_kP$이고 $k \ne l$이면 $o$이다. 이것을 **(라)** 라 하자. 또 $\sum_{k \in K} g_kg_k^* = \mathsf{I}$의 성분을 읽으면 $\sum_{k \in K} g_k(b)\,\overline{g_k(a)}$는 $a = b$이면 $1$, 아니면 $0$이므로 $E_a = \sum_{k \in K} \overline{g_k(a)}\,F_k$이다. K 의 (2)의 (i)에 의해 모든 $F_l$을 정정하는 복구를 찾으면 된다.

$K_+ = \{k \in K : d_k > 0\}$이라 하고, $k \in K_+$에 대하여 $R_k = d_k^{-1/2}PF_k^*$, $Q_k = R_k^*R_k = d_k^{-1}F_kPF_k^*$로 둔다. $Q_k$는 자기수반이고, (라)에 의해 $k, l \in K_+$에서
$$
\begin{aligned}
Q_kQ_l &= (d_kd_l)^{-1}F_k(PF_k^*F_lP)F_l^*
\end{aligned}
$$
는 $k = l$이면 $d_k^{-1}F_kPF_k^* = Q_k$, $k \ne l$이면 $o$이다. 그러므로 $Q = \sum_{k \in K_+} Q_k$는 자기수반이고 $QQ = Q$이며, $R_0 = \mathsf{I} - Q$는 직교사영이다. 여기서 $0$은 $K_+$에 없는 첨자이다. $R_0^*R_0 = R_0$이므로
$$
R_0^*R_0 + \sum_{k \in K_+} R_k^*R_k = \mathsf{I}
$$
이고, $(R_k)_{k \in K_+ \cup \{0\}}$은 $X$에서 $X$로의 크라우스 족, 곧 복구이다. $K_+ = \emptyset$이면 $R_0 = \mathsf{I}$ 하나이다.

$v \in C$이고 $l \in K$라 하자. $k \in K_+$이면 (라)에 의해 $R_kF_lv = d_k^{-1/2}PF_k^*F_lPv$는 $k = l$이면 $\sqrt{d_k}\,v$, 아니면 $0$이다. $R_0F_lv$를 구하자. $d_l = 0$이면 (라)에 의해 $\lVert F_lv \rVert^2 = \langle PF_l^*F_lPv, v \rangle = 0$이므로 $F_lv = 0$이고 $R_0F_lv = 0$이다. $d_l > 0$이면
$$
\begin{aligned}
QF_lv &= \sum_{k \in K_+} R_k^*(R_kF_lv) \\
&= \sqrt{d_l}\,R_l^*v \\
&= F_lPv = F_lv
\end{aligned}
$$
이므로 다시 $R_0F_lv = 0$이다. 따라서 이 복구는 모든 $F_l$을, 그러므로 모든 $E_a$를 정정한다. $\operatorname{Ran} \Gamma$의 기저는 $(g_k)_{k \in K_+}$이므로 $|K_+| = \operatorname{rank} \Gamma$이고 복구의 원소는 $\operatorname{rank} \Gamma + 1$개이다.

**(2)** 정정할 수 있으면 $E, F \in \mathcal{E}$에 대하여 $\{E, F\}$에 (1)을 써서 조건을 얻는다. 거꾸로 조건이 성립한다고 하자. $\mathcal{E}$의 원소로 된 일차독립인 열의 길이는 [[dimension-over-a-field|체 위의 차원]]의 (5)의 (i)에 의해 $|X|^2$ 이하이다. 길이가 가장 긴 것을 잡으면, 그 열의 생성에 없는 $\mathcal{E}$의 원소를 덧붙여 더 긴 일차독립인 열을 만들 수 없으므로 $\mathcal{E}$의 원소는 모두 그 열의 일차결합이다. 이 열이 빈 열이면 $\mathcal{E} = \{o\}$이고 복구 $(\mathsf{I})$가 $o$를 정정한다. 아니면 (1)에 의해 열의 원소를 모두 정정하는 복구가 있고, K 의 (2)의 (i)에 의해 그것이 $\mathcal{E}$의 모든 원소를 정정한다.

**(3)** K 의 (2)의 (iii)에 의해 $C$가 $t$개 이하의 오류를 정정하는 것은 정확히 무게가 $t$ 이하인 $\mathcal{P}_n$의 원소 전체를 정정할 수 있을 때이고, (2)에 의해 정확히 무게가 $t$ 이하인 모든 $F, G \in \mathcal{P}_n$에서 $PF^*GP \in \mathbb{C}P$일 때이다. $F^*G$는 파울리군의 (5)에 의해 무게가 $2t$ 이하인 $\mathcal{P}_n$의 원소이다. 거꾸로 무게가 $2t$ 이하인 $E \in \mathcal{P}_n$은 파울리군의 (5)의 (iii)에 의해 무게가 $t$ 이하인 두 원소의 곱 $F'G$이고, $F = F'^*$의 무게도 $t$ 이하이며 $F^*G = E$이다. 따라서 두 조건은 같다.

**(4)** 모든 $E \in \mathcal{P}_n$에서 $PEP \in \mathbb{C}P$라 하자. $PTP$는 $T$에 대하여 선형이고 파울리군의 (4)의 (iii)에 의해 모든 작용소는 $\mathcal{P}_n$의 원소의 일차결합이므로, 모든 $T$에서 $PTP \in \mathbb{C}P$이다. 단위벡터 $u \in C$를 잡으면 $P(uu^*)P = uu^* = \gamma P$이다. $u \ne 0$이므로 $\gamma \ne 0$이고 $C = \operatorname{Ran} P = \operatorname{Ran} uu^*$는 $1$차원이다. 이것은 $\dim_{\mathbb{C}} C \ge 2$에 어긋난다.

(i) 무게가 $0$인 $E$는 스칼라이므로 $PEP \in \mathbb{C}P$이다. 무게는 언제나 $n$ 이하이다.

(ii) $2t < d(C)$이면 무게가 $2t$ 이하인 $E$는 모두 $PEP \in \mathbb{C}P$이고, $2t \ge d(C)$이면 무게가 $d(C)$이고 $PEP \notin \mathbb{C}P$인 $E$가 있다. (3)을 쓴다.

(iii) 파울리군의 (6)에 의해 $T$는 받침이 $D$에 들어 있는 $\mathcal{P}_n$의 원소의 일차결합이고, 이들의 무게는 $|D|$ 이하여서 $d(C)$보다 작으므로 앞 문장이 나온다. 뒤 문장은 $PEP \notin \mathbb{C}P$이고 무게가 $d(C)$인 $E$를 $T$로, 그 받침을 $D$로 두면 된다.

**(5)** 단위벡터 $u \in C$에서 $P = uu^*$이므로 O 의 (2)에 의해 $PTP = \langle Tu, u \rangle P$이다. 나머지는 (2)와 (3)이다.
:::

## 예시와 반례

:::example[세 큐비트 부호]
[[three-qubit-repetition-code|세 큐비트 부호]] $C = \operatorname{span}(e_{000}, e_{111})$에서 $E_0 = \mathsf{I}$이고 $E_j$가 $j$번째 자리의 $\mathsf{X}$이면 $E_aC$ 넷이 서로 수직이므로 $PE_a^*E_bP$는 $a = b$이면 $P$, 아니면 $o$입니다. $\Gamma = \mathsf{I}$이고 복구의 $R_0$은 $o$입니다. 한편 첫째 자리의 $\mathsf{Z}$를 $E$라 하면 $PEP = EP$는 $e_{000}$을 $e_{000}$으로, $e_{111}$을 $-e_{111}$로 보내므로 $P$의 상수배가 아닙니다. 그래서 $d(C) = 1$입니다.
:::

:::example[서로 다른 오류가 부호 위에서 같은 경우]
두 큐비트의 $C = \operatorname{span}(e_{00}, e_{11})$에서 첫째 자리의 $\mathsf{Z}$를 $E_1$, 둘째 자리의 $\mathsf{Z}$를 $E_2$라 하면, $C$의 모든 $v$에서 $E_1v = E_2v$입니다. $c_{ab}$는 모두 $1$이고 $\Gamma$의 고윳값은 $2$와 $0$입니다. $F_1 = \tfrac{1}{\sqrt{2}}(E_1 + E_2)$, $F_2 = \tfrac{1}{\sqrt{2}}(E_1 - E_2)$이고 $F_2$는 $C$를 $0$으로 보냅니다. 복구는 $R_1 = \tfrac{1}{2}P(E_1 + E_2)$와 $R_0 = \mathsf{I} - P$이고, $R_1E_1v = R_1E_2v = v$입니다. 두 오류를 구별하지 못해도 정정할 수 있습니다.
:::

:::counterexample[직교하기만 해서는 모자라는 경우]
큐비트 전체 $C = \mathbb{C}^{\mathbb{Z}_2}$에서 $E = e_0e_0^* + \tfrac{1}{2}\,e_1e_1^*$ 하나를 생각합시다. $Ee_0$과 $Ee_1$은 직교합니다. 그러나 $E^*E = e_0e_0^* + \tfrac{1}{4}\,e_1e_1^*$는 $\mathsf{I}$의 상수배가 아니므로 정정할 수 없습니다. $e_0$과 $e_1$에서 노름이 다르게 줄어들어, $e_0 + e_1$은 $e_0 + \tfrac{1}{2}e_1$로 기울어집니다.
:::

:::counterexample[따로 확인해서는 모자라는 경우]
큐비트 전체에서 $E_1 = \mathsf{I}$, $E_2 = \mathsf{X}$이면 $PE_1^*E_1P = PE_2^*E_2P = P$이지만 $PE_1^*E_2P = \mathsf{X}$는 $P = \mathsf{I}$의 상수배가 아닙니다. 하나씩은 정정할 수 있고 둘을 함께는 정정할 수 없습니다. 조건에는 $a \ne b$인 쌍이 꼭 들어가야 합니다.
:::

## 확인 질문

:::check[거리가 $2$인 부호는 몇 개의 오류를 정정할까요?]
$2t < 2$인 정수 $t \ge 0$은 $0$뿐이므로 $0$개입니다. 그래도 쓸모가 없는 것은 아닙니다. 무게 $1$인 $E \in \mathcal{P}_n$마다 $PEP$가 $P$의 상수배이므로, $C$로의 사영 측정 $(P, \mathsf{I} - P)$에서 결과 $P$가 나오면 $v$가 돌아와 있습니다. 고치지는 못해도 벗어났다는 것은 알아챕니다.
:::

:::check[큐비트 하나를 그대로 쓰는 부호 $C = \mathbb{C}^{\mathbb{Z}_2}$의 거리는 얼마일까요?]
$1$입니다. $P = \mathsf{I}$이고 $P\mathsf{X}P = \mathsf{X}$는 $\mathsf{I}$의 상수배가 아닙니다. 같은 까닭으로 $n$ 큐비트 전체의 거리도 $1$입니다.
:::
