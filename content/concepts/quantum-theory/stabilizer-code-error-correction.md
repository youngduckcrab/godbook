---
title: 안정자 부호의 거리와 증후
title_en: Distance and Syndromes of Stabilizer Codes
aliases: [distance of a stabilizer code, syndrome of a Pauli error, 안정자 부호의 증후, stabilizer error correction, five-qubit code, 다섯 큐비트 부호, centralizer of the stabilizer]
kind: theorem
field: quantum-theory
msc: ["81P73", "94B60"]
level: undergrad
summary: "안정자 부호를 정하는 부분군의 모든 원소와 교환하는 파울리군의 원소를 세고, 파울리군의 원소가 부호에 하는 일을 세 가지로 가른다. 거리를 무게로 구하는 식, 증후를 재고 고치는 복구가 정정하는 원소를 정확히 증명한다. 다섯 큐비트로 큐비트 하나를 지키는 거리 3 의 부호를 예로 든다."
requires: [stabilizer-code, pauli-group, knill-laflamme-condition, quantum-code-and-recovery, projective-measurement, subgroup, centralizer-and-normalizer, left-coset, lagrange-theorem, rank-one-operators, quantum-register, shor-nine-qubit-code, dimension-over-a-field, three-qubit-repetition-code]
proof: full
sources:
  - ref: gottesman-quantum-error-correction
    loc: "2.3절, 정리 5, pp.8–10; 3.1절, 다섯 큐비트 부호와 보조정리 1, pp.12–13; 3.4절, p.15"
    checked: original
    note: "출처는 거리를 $N(S) \\setminus S$의 최소 무게로 적는다. 파울리군에 $\\pm 1$, $\\pm i$배가 들어 있으므로 이 항목은 $S$의 원소의 상수배를 모두 뺀다. 다섯 큐비트 부호의 거리는 출처가 독자에게 맡긴 것을 증후의 표로 확인한다. 모든 증후가 어떤 파울리 원소에서 나온다는 것((4)의 (i))은 pp.12–13 의 보조정리 1 이고, $N(S)$의 원소의 개수((1))는 p.15 에 있다. 예시 '증후가 같아도 괜찮은 두 오류'의 $\\mathsf{Z}_1$과 $\\mathsf{Z}_2$는 p.9 에서 같은 까닭으로 다룬다."
  - ref: watrous-quantum-information
    loc: "Lesson 14, 14.3절, Detecting errors, Distance of a stabilizer code, Correcting errors, pp.425–431; pp.412, 414, 419"
    checked: original
    note: "출처는 오류가 생성원과 교환하지 않는 경우, 안정자의 원소에 비례하는 경우, 교환하지만 비례하지 않는 경우를 갈라 설명하고, 증후마다 무게가 가장 작은 것을 골라 고치는 방법을 적는다. 이 항목은 그것을 복구로 적고 정정하는 원소를 정확히 정한다. 거리((3))는 p.426 에 있고, 고치는 작용소와 오류의 곱이 안정자의 원소에 비례하면 고쳐진다는 말((5)의 (i))은 p.428 에 있다. 다섯 큐비트 부호의 생성원은 p.419 에 있다. 예시 '세 큐비트 부호의 증후'는 p.412 의 표와 겹친다. 반례 '증후가 같아서 잘못 고치는 두 오류'에서 남는 $\\mathsf{X}_1\\mathsf{X}_2\\mathsf{X}_3$은 pp.414, 426 에서 증후로 드러나지 않는 오류의 예이다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
$\mathcal{P}_n$, 스칼라, 무게 $\operatorname{wt}$는 [[pauli-group|파울리군]]의 것이고, $C_S$, 안정자 부호, 독립인 생성원은 [[stabilizer-code|안정자 부호]]의 것이다. $PTP \in \mathbb{C}P$와 거리 $d(C)$는 [[knill-laflamme-condition|양자 오류 정정 조건]], 복구, 정정한다, 정정할 수 있다, $t$개 이하의 오류를 정정한다는 말은 [[quantum-code-and-recovery|양자 부호와 오류의 이산화]]의 것이다. 사영 측정은 [[projective-measurement|사영 측정]], $\operatorname{proj}$는 [[rank-one-operators|두 벡터가 정하는 작용소와 직교사영]], $\mathsf{I}$는 [[quantum-register|레지스터와 상태공간]], 부분군은 [[subgroup|부분군]], 정규화 부분군 $N_G(H)$는 [[centralizer-and-normalizer|중심화 부분군과 정규화 부분군]]의 것이고, 차원은 [[dimension-over-a-field|체 위의 차원]]의 것이다.

$n$은 자연수, $S$는 $-\mathsf{I} \notin S$인 $\mathcal{P}_n$의 부분군, $C = C_S$, $P = \operatorname{proj}_C$이고 $r$은 $S$의 독립인 생성원의 개수이다. 곧 $|S| = 2^r$, $\dim_{\mathbb{C}} C = 2^{n-r}$이다.
$$
\begin{aligned}
N(S) = \{E \in \mathcal{P}_n :{} & \text{모든 } F \in S\text{에서} \\
& EF = FE\}, \\
\widehat{S} = \{\gamma F :{} & F \in S, \\
& \gamma \in \{1, i, -1, -i\}\}
\end{aligned}
$$
로 둔다. $N(S)$를 $S$의 **중심화 부분군**(centralizer)이라 한다. 다음이 성립한다.

1. (두 부분군) $N(S)$와 $\widehat{S}$는 $\mathcal{P}_n$의 부분군이고 $S \subseteq \widehat{S} \subseteq N(S)$이다. 원소의 개수는 $|\widehat{S}| = 4 \cdot 2^r$, $|N(S)| = 4 \cdot 2^{2n-r}$이다. 따라서 $\widehat{S} = N(S)$인 것은 정확히 $r = n$일 때이다. 또 $N(S)$는 정규화 부분군 $N_{\mathcal{P}_n}(S)$와 같다.
2. (부호에 하는 일) $E \in \mathcal{P}_n$이면 다음 셋 가운데 정확히 하나가 성립한다.
   - (i) $E \in \widehat{S}$이다. 이때 $E = \gamma F$, $F \in S$이면 모든 $v \in C$에서 $Ev = \gamma v$이고 $PEP = \gamma P$이다.
   - (ii) $E \in N(S)$이고 $E \notin \widehat{S}$이다. 이때 $v \in C$이면 $Ev \in C$이고, $PEP \notin \mathbb{C}P$이다.
   - (iii) $E \notin N(S)$이다. 이때 $EF = -FE$인 $F \in S$가 있고 $PEP = o$이다.
3. (거리) $r < n$이라 하자. $N(S) \setminus \widehat{S}$는 공집합이 아니고, $d(C)$는 그 원소의 무게 가운데 가장 작은 것이다. $t$가 $0$ 이상인 정수일 때 $C$가 $t$개 이하의 오류를 정정하는 것은 정확히 $2t < d(C)$일 때이다. $r = n$이면 $C$는 $1$차원이고 거리를 정하지 않는다. $r < n$이고 $k = n - r$, $d = d(C)$일 때 $C$를 $[\![n, k, d]\!]$ **안정자 부호**라 한다.
4. (증후) $r \ge 1$이고 $E_1, \dots, E_r$이 $S$의 독립인 생성원이라 하자. $E \in \mathcal{P}_n$에 대하여, $EE_l = E_lE$이면 $s_l = 0$, $EE_l = -E_lE$이면 $s_l = 1$로 정한 $s(E) = (s_1, \dots, s_r) \in \mathbb{Z}_2^r$을 $E$의 **증후**(syndrome)라 한다. $s \in \mathbb{Z}_2^r$에 대하여
   $$
   \begin{aligned}
   P_s ={} & \tfrac{1}{2}\bigl(\mathsf{I} + (-1)^{s_1}E_1\bigr) \cdots \\
   & \tfrac{1}{2}\bigl(\mathsf{I} + (-1)^{s_r}E_r\bigr)
   \end{aligned}
   $$
   로 둔다.
   - (i) $E, F \in \mathcal{P}_n$이면 $s(EF) = s(E) + s(F)$이고 $s(E^*) = s(E)$이다. $s(E) = 0$인 것은 정확히 $E \in N(S)$일 때이고, $s(E) = s(F)$인 것은 정확히 $F^*E \in N(S)$일 때이다. $\mathbb{Z}_2^r$의 모든 원소는 어떤 $E \in \mathcal{P}_n$의 증후이다.
   - (ii) $(P_s)_{s \in \mathbb{Z}_2^r}$은 사영 측정이고 $P_0 = P$이다. $E \in \mathcal{P}_n$이면 $EPE^* = P_{s(E)}$이다. 따라서 $v \in C$가 단위벡터일 때 $Ev$를 $(P_s)$로 재면 확률 $1$로 결과가 $s(E)$이고 측정 뒤 상태벡터는 $Ev$이다.
   - (iii) (증후가 같은 두 원소) $s(E) = s(F)$라 하자. $F^*E \in \widehat{S}$이면 $\gamma \in \{1, i, -1, -i\}$가 있어 모든 $v \in C$에서 $Ev = \gamma Fv$이다. $F^*E \notin \widehat{S}$이면 $C$에서 $\{E, F\}$를 정정할 수 없다.
5. (증후를 재고 고치기) (4)에 더하여 $s \in \mathbb{Z}_2^r$마다 증후가 $s$인 $T_s \in \mathcal{P}_n$을 하나씩 고르자. $\mathcal{R} = (T_s^*P_s)_{s \in \mathbb{Z}_2^r}$은 복구이다.
   - (i) $E \in \mathcal{P}_n$의 증후가 $s$라 하자. $\mathcal{R}$이 $C$에서 $E$를 정정하는 것은 정확히 $T_s^*E \in \widehat{S}$일 때이다. $T_s^*E \notin \widehat{S}$이면 단위벡터 $v \in C$에서 $Ev$를 $\mathcal{R}$로 잴 때 확률 $1$로 $T_s^*Ev$가 남고, 이것은 $C$의 벡터이지만 $T_s^*Ev$와 $v$가 전역 위상보다 더 다른 단위벡터 $v \in C$가 있다.
   - (ii) $r < n$이고 $T_s$를 모두 증후가 $s$인 원소 가운데 무게가 가장 작은 것으로 골랐다고 하자. $t$가 $0$ 이상인 정수이고 $2t < d(C)$이면 $\mathcal{R}$은 $|D| \le t$인 모든 $D$에서 $D$에만 작용하는 작용소를 모두 정정한다.
6. (다섯 큐비트 부호) $n = 5$에서 네 원소
   $$
   \begin{aligned}
   E_1 &= \mathsf{X} \otimes \mathsf{Z} \otimes \mathsf{Z} \otimes \mathsf{X} \otimes \mathsf{I}, \\
   E_2 &= \mathsf{I} \otimes \mathsf{X} \otimes \mathsf{Z} \otimes \mathsf{Z} \otimes \mathsf{X}, \\
   E_3 &= \mathsf{X} \otimes \mathsf{I} \otimes \mathsf{X} \otimes \mathsf{Z} \otimes \mathsf{Z}, \\
   E_4 &= \mathsf{Z} \otimes \mathsf{X} \otimes \mathsf{I} \otimes \mathsf{X} \otimes \mathsf{Z}
   \end{aligned}
   $$
   는 이들의 곱 전체의 독립인 생성원이고, 그 안정자 부호는 $[\![5, 1, 3]\!]$ 안정자 부호이다. 따라서 $1$개 이하의 오류를 정정한다.
:::

:::english
$\mathcal{P}_n$, scalars, the weight $\operatorname{wt}$, $C_S$, stabilizer codes, independent generators, $PTP \in \mathbb{C}P$, the distance $d(C)$, recoveries, the words corrects, correctable and corrects at most $t$ errors, projective measurements, $\operatorname{proj}$, $\mathsf{I}$, subgroups, the normalizer $N_G(H)$ and dimension are as in their entries.

Let $n$ be a natural number, $S$ a subgroup of $\mathcal{P}_n$ with $-\mathsf{I} \notin S$, $C = C_S$, $P = \operatorname{proj}_C$, and $r$ the number of independent generators of $S$, so that $|S| = 2^r$ and $\dim_{\mathbb{C}} C = 2^{n-r}$. Put $N(S) = \{E \in \mathcal{P}_n : EF = FE \text{ for all } F \in S\}$, the **centralizer** of $S$, and $\widehat{S} = \{\gamma F : F \in S,\ \gamma \in \{1, i, -1, -i\}\}$. The following hold.

1. (Two subgroups) $N(S)$ and $\widehat{S}$ are subgroups of $\mathcal{P}_n$ with $S \subseteq \widehat{S} \subseteq N(S)$, $|\widehat{S}| = 4 \cdot 2^r$ and $|N(S)| = 4 \cdot 2^{2n-r}$. Hence $\widehat{S} = N(S)$ exactly when $r = n$. Moreover, $N(S)$ equals the normalizer $N_{\mathcal{P}_n}(S)$.
2. (Action on the code) For $E \in \mathcal{P}_n$ exactly one of the following holds.
   - (i) $E \in \widehat{S}$. If $E = \gamma F$ with $F \in S$, then $Ev = \gamma v$ for all $v \in C$ and $PEP = \gamma P$.
   - (ii) $E \in N(S)$ and $E \notin \widehat{S}$. Then $Ev \in C$ for $v \in C$, and $PEP \notin \mathbb{C}P$.
   - (iii) $E \notin N(S)$. Then $EF = -FE$ for some $F \in S$, and $PEP = o$.
3. (Distance) Let $r < n$. Then $N(S) \setminus \widehat{S}$ is nonempty and $d(C)$ is the smallest weight of its elements. For an integer $t \ge 0$, $C$ corrects at most $t$ errors exactly when $2t < d(C)$. If $r = n$, $C$ is one-dimensional and no distance is defined. If $r < n$, $k = n - r$ and $d = d(C)$, then $C$ is called an $[\![n, k, d]\!]$ **stabilizer code**.
4. (Syndromes) Let $r \ge 1$ and let $E_1, \dots, E_r$ be independent generators of $S$. For $E \in \mathcal{P}_n$ put $s_l = 0$ if $EE_l = E_lE$ and $s_l = 1$ if $EE_l = -E_lE$; $s(E) = (s_1, \dots, s_r) \in \mathbb{Z}_2^r$ is the **syndrome** of $E$. For $s \in \mathbb{Z}_2^r$ let $P_s$ be the product of the operators $\tfrac{1}{2}(\mathsf{I} + (-1)^{s_l}E_l)$, $l = 1, \dots, r$.
   - (i) For $E, F \in \mathcal{P}_n$, $s(EF) = s(E) + s(F)$ and $s(E^*) = s(E)$. $s(E) = 0$ exactly when $E \in N(S)$, and $s(E) = s(F)$ exactly when $F^*E \in N(S)$. Every element of $\mathbb{Z}_2^r$ is the syndrome of some $E \in \mathcal{P}_n$.
   - (ii) $(P_s)_{s \in \mathbb{Z}_2^r}$ is a projective measurement and $P_0 = P$. For $E \in \mathcal{P}_n$, $EPE^* = P_{s(E)}$. Hence for a unit vector $v \in C$, measuring $Ev$ by $(P_s)$ gives the outcome $s(E)$ with probability $1$, and the post-measurement state vector is $Ev$.
   - (iii) (Two elements with the same syndrome) Let $s(E) = s(F)$. If $F^*E \in \widehat{S}$, there is $\gamma \in \{1, i, -1, -i\}$ with $Ev = \gamma Fv$ for all $v \in C$. If $F^*E \notin \widehat{S}$, then $\{E, F\}$ is not correctable on $C$.
5. (Measuring the syndrome and correcting) In addition to (4), choose for each $s \in \mathbb{Z}_2^r$ an element $T_s \in \mathcal{P}_n$ with syndrome $s$. Then $\mathcal{R} = (T_s^*P_s)_{s \in \mathbb{Z}_2^r}$ is a recovery.
   - (i) Let $E \in \mathcal{P}_n$ have syndrome $s$. $\mathcal{R}$ corrects $E$ on $C$ exactly when $T_s^*E \in \widehat{S}$. If $T_s^*E \notin \widehat{S}$, then for a unit vector $v \in C$, measuring $Ev$ by $\mathcal{R}$ leaves $T_s^*Ev$ with probability $1$; this is a vector of $C$, but for some unit vector $v \in C$ it does not differ from $v$ only by a global phase.
   - (ii) Let $r < n$ and let every $T_s$ be chosen of smallest weight among the elements with syndrome $s$. If $t \ge 0$ is an integer with $2t < d(C)$, then $\mathcal{R}$ corrects all operators acting only on $D$, for all $D$ with $|D| \le t$.
6. (The five-qubit code) For $n = 5$, the four elements $E_1 = \mathsf{X} \otimes \mathsf{Z} \otimes \mathsf{Z} \otimes \mathsf{X} \otimes \mathsf{I}$, $E_2 = \mathsf{I} \otimes \mathsf{X} \otimes \mathsf{Z} \otimes \mathsf{Z} \otimes \mathsf{X}$, $E_3 = \mathsf{X} \otimes \mathsf{I} \otimes \mathsf{X} \otimes \mathsf{Z} \otimes \mathsf{Z}$, $E_4 = \mathsf{Z} \otimes \mathsf{X} \otimes \mathsf{I} \otimes \mathsf{X} \otimes \mathsf{Z}$ are independent generators of the set of all their products, and its stabilizer code is a $[\![5, 1, 3]\!]$ stabilizer code. Hence it corrects at most $1$ error.
:::

## 직관

안정자 부호에 파울리군의 원소 $E$가 쓰이면 세 가지 일 가운데 하나가 일어납니다. $E$가 $S$의 원소의 상수배이면 부호의 벡터는 그대로입니다. $E$와 교환하지 않는 $F \in S$가 있으면 $E$는 부호를 수직인 다른 자리로 통째로 옮깁니다. 남은 경우가 문제입니다. $E$가 $S$와 모두 교환하지만 $S$에 없으면, $E$는 부호 안에서 벡터를 다른 벡터로 바꿉니다. 거리는 이 셋째 일을 하는 데 필요한 자리의 수입니다.

증후는 어느 생성원과 교환하지 않는지를 적은 비트열입니다. 증후를 재서 아는 것은 $E$ 자신이 아니라 $E$가 부호를 옮긴 자리입니다. 증후가 같은 원소는 언제나 여럿입니다. 그 가운데 하나를 골라 되돌렸을 때 결과가 맞는지는 고른 것과 실제의 것이 $S$의 원소만큼만 다른지에 달려 있습니다. 다르게 고르면 벡터가 부호 안으로 돌아오기는 해도 다른 벡터가 될 수 있고, 증후만으로는 그것을 알아차릴 수 없습니다.

거리가 $2t$보다 크면 무게가 $t$ 이하인 원소끼리는 이런 일이 생기지 않습니다. 그래서 증후마다 무게가 가장 작은 것을 고르면 됩니다.

## 증명

:::idea
$F \in S$가 $EF = -FE$이면 $PEP = -PEP$를 얻는다. $E \in N(S) \setminus \widehat{S}$이면 $EP$의 대각합이 $0$이므로 $P$의 상수배가 아니다. $N(S)$의 원소는 $E$와 $F$가 교환하면 $1$, 아니면 $-1$로 둔 값을 두 순서로 더해 센다.
:::

:::hint
스칼라가 아닌 $F$에 대해서는 $\mathcal{P}_n$의 원소의 절반이 $F$와 교환하고 절반은 부호가 바뀐다.
:::

:::hint
$s(T_s) = s(E)$이면 $T_s^*E \in N(S)$이다. (2)의 세 경우 가운데 둘만 남는다.
:::

:::proof
이 증명에서 파울리군을 **G**, 안정자 부호를 **A**, 양자 오류 정정 조건을 **L**, 양자 부호와 오류의 이산화를 **K**로 줄여 쓴다. $E, F \in \mathcal{P}_n$에 대하여 $EF = FE$이면 $\chi(E, F) = 1$, $EF = -FE$이면 $\chi(E, F) = -1$로 두자. G 의 (2)의 (ii)에 의해 둘 가운데 하나이고, $E(FF') = \chi(E, F)\chi(E, F')\,(FF')E$이므로 $\chi(E, FF') = \chi(E, F)\chi(E, F')$이며 $\chi(E, F) = \chi(F, E)$이다.

**(1)** $N(S)$는 $\mathsf{I}$를 갖고 곱과 역원에 닫혀 있다. $\widehat{S}$도 그렇다. $S$는 가환이므로(A 의 (1)) $\widehat{S} \subseteq N(S)$이다. $\gamma F = \gamma'F'$이면 A 의 (1)에 의해 $F = F'$이고 $\gamma = \gamma'$이므로 $|\widehat{S}| = 4 \cdot 2^r$이다.

$\sum_{E \in \mathcal{P}_n} \sum_{F \in S} \chi(E, F)$를 두 순서로 구한다. $E \in N(S)$이면 안쪽 합은 $|S|$이다. $E \notin N(S)$이면 $\chi(E, F_0) = -1$인 $F_0 \in S$가 있고, $F$를 $F_0F$로 바꾸어 더해도 합이 같으므로 안쪽 합은 자신의 $-1$배, 곧 $0$이다. 따라서 합은 $|N(S)| \cdot |S|$이다. 순서를 바꾸면 $F = \mathsf{I}$에서 $|\mathcal{P}_n|$이다. $F \ne \mathsf{I}$이면 $F$는 스칼라가 아니므로 G 의 (3)의 (iii)에 의해 $\chi(E_0, F) = -1$인 $E_0 \in \mathcal{P}_n$이 있고, 같은 까닭으로 합이 $0$이다. 그러므로 $|N(S)| \cdot 2^r = 4^{n+1}$이고 $|N(S)| = 4 \cdot 2^{2n-r}$이다. $r \le n$이므로 두 개수가 같은 것은 정확히 $r = n$일 때이다.

$E \in N(S)$이면 $EFE^{-1} = F$이므로 $E$는 $N_{\mathcal{P}_n}(S)$에 속한다. 거꾸로 $E$가 거기에 속하고 $F \in S$이면 $EFE^{-1} = \chi(E, F)F \in S$이고, A 의 (1)에 의해 $\chi(E, F) = 1$이다.

**(2)** $\widehat{S} \subseteq N(S)$이므로 정확히 하나가 성립한다. (i)은 $F$가 $C$의 벡터를 고정하는 데서 나온다.

(ii) $v \in C$이고 $F \in S$이면 $FEv = EFv = Ev$이므로 $Ev \in C$이고 $PEP = EP$이다. $EP = cP$라 하자. $F \in S$이면 $EF$는 스칼라가 아니다($EF = \gamma\,\mathsf{I}$이면 $E = \gamma F \in \widehat{S}$이다). 따라서 A 의 (2)와 G 의 (4)의 (i)에 의해 $\operatorname{tr}(EP) = |S|^{-1}\sum_{F \in S} \operatorname{tr}(EF) = 0$이고, $\operatorname{tr} P > 0$이므로 $c = 0$이다. 그런데 $E$는 동형사상이고 $P \ne o$이므로 $EP \ne o$이다. 모순이다.

(iii) G 의 (2)의 (ii)에 의해 그런 $F \in S$가 있다. $FP = PF = P$이므로 $PEP = PEFP = -PFEP = -PEP$이고 $PEP = o$이다.

**(3)** (1)에 의해 $|N(S)| > |\widehat{S}|$이다. (2)에 의해 $PEP \notin \mathbb{C}P$인 $E \in \mathcal{P}_n$은 정확히 $N(S) \setminus \widehat{S}$의 원소이므로 L 의 (4)의 정의와 (ii)에서 나온다.

**(4)** (i) $\chi(EF, E_l) = \chi(E, E_l)\chi(F, E_l)$이므로 $s(EF) = s(E) + s(F)$이다. $EE^* = \mathsf{I}$이므로 $s(E^*) = s(E)$이다. $S$의 원소는 $E_l$들의 곱이므로 $s(E) = 0$인 것은 정확히 $E \in N(S)$일 때이고, $s(F^*E) = s(F) + s(E)$에서 셋째 문장이 나온다. 이것은 [[left-coset|잉여류]]의 (3)에 의해 $E$와 $F$가 $N(S)$의 같은 왼쪽 잉여류에 속한다는 것과 같으므로, 서로 다른 증후의 개수는 [[lagrange-theorem|라그랑주 정리]]의 (1)에 의해 $4^{n+1} / |N(S)| = 2^r$이다. 이것은 $|\mathbb{Z}_2^r|$이다.

(ii) $E_l$은 자기수반이고 제곱이 $\mathsf{I}$이며 서로 교환한다. 따라서 $\tfrac{1}{2}(\mathsf{I} \pm E_l)$은 자기수반이고 제곱이 자신과 같으며 서로 교환하고, 그 곱 $P_s$도 자기수반이고 제곱이 자신과 같다. 곧 $P_s$는 직교사영이다. $s$에 대하여 모두 더하면 $l$마다 $\tfrac{1}{2}(\mathsf{I} + E_l) + \tfrac{1}{2}(\mathsf{I} - E_l) = \mathsf{I}$를 곱한 것이므로 $\mathsf{I}$이다. $P_0$을 전개하면 $2^{-r}\sum_{u \in \mathbb{Z}_2^r} E^u = |S|^{-1}\sum_{F \in S} F = P$이다. $EE_lE^* = (-1)^{s_l}E_l$이므로 $EPE^* = EP_0E^* = P_{s(E)}$이다. $v \in C$이면 $P_{s(E)}Ev = EPE^*Ev = Ev$이다.

(iii) $F^*E \in N(S)$이다. $F^*E = \gamma F'$, $F' \in S$이면 $Ev = \gamma FF'v = \gamma Fv$이다. $F^*E \notin \widehat{S}$이면 (2)의 (ii)에 의해 $PF^*EP \notin \mathbb{C}P$이므로 L 의 (2)에 의해 정정할 수 없다.

**(5)** (4)의 (ii)와 K 의 (5)의 (ii)에 의해 $\mathcal{R}$은 복구이다.

(i) $v \in C$이면 $P_sEv = Ev$이고 $s' \ne s$이면 $P_{s'}Ev = 0$이다. 따라서 $\mathcal{R}$이 $E$를 정정하는 것은 정확히 $T_s^*Ev = \lambda v$인 복소수 $\lambda$가 $v \in C$와 상관없이 있을 때이다. $T_s^*E \in N(S)$이므로 (2)에 의해 이것은 정확히 $T_s^*E \in \widehat{S}$일 때이다. $T_s^*E \notin \widehat{S}$이면 (2)의 (ii)에 의해 $T_s^*Ev \in C$이다. 모든 단위벡터 $v \in C$에서 $T_s^*Ev$가 $v$와 전역 위상만 다르다면 $T_s^*E\,vv^*(T_s^*E)^* = vv^*$이다. 그러면 원소가 하나인 복구 $(\mathsf{I})$에 K 의 (1)을 써서 $T_s^*Ev = \lambda v$인 $\lambda$를 얻으므로 $PT_s^*EP \in \mathbb{C}P$가 되어 모순이다.

(ii) $\operatorname{wt}(E) \le t$이고 $s = s(E)$라 하자. $\operatorname{wt}(T_s) \le \operatorname{wt}(E) \le t$이므로 G 의 (5)에 의해 $\operatorname{wt}(T_s^*E) \le 2t < d(C)$이다. $T_s^*E \in N(S)$이므로 (3)에 의해 $T_s^*E \in \widehat{S}$이고, (i)에 의해 $\mathcal{R}$은 $E$를 정정한다. K 의 (2)의 (ii)를 쓴다.

**(6)** 네 원소는 제곱이 $\mathsf{I}$이다. 어느 둘을 골라도 한쪽이 $\mathsf{X}$이고 다른 쪽이 $\mathsf{Z}$인 자리가 정확히 둘이므로 서로 교환한다. 무게가 $1$인 원소를 상수를 빼고 적으면 $j$번째 자리의 $\mathsf{X}_j$, $\mathsf{Z}_j$, $\mathsf{X}_j\mathsf{Z}_j$이고, $E_1, \dots, E_4$와 교환하는지를 차례로 적은 증후는 아래와 같다.

| $j$ | $\mathsf{X}_j$ | $\mathsf{Z}_j$ | $\mathsf{X}_j\mathsf{Z}_j$ |
|---|---|---|---|
| $1$ | $0001$ | $1010$ | $1011$ |
| $2$ | $1000$ | $0101$ | $1101$ |
| $3$ | $1100$ | $0010$ | $1110$ |
| $4$ | $0110$ | $1001$ | $1111$ |
| $5$ | $0011$ | $0100$ | $0111$ |

$\mathsf{X}_1$은 $E_4$와만, $\mathsf{X}_2$는 $E_1$과만, $\mathsf{Z}_3$은 $E_3$과만, $\mathsf{Z}_5$는 $E_2$와만 부호가 바뀐다. 따라서 $u \ne 0$이고 $u_l = 1$이면 이 넷 가운데 $E^u$와 교환하지 않는 것이 있어 $E^u$는 스칼라가 아니다. A 의 (4)와 (3)에 의해 네 원소는 독립인 생성원이고 $\dim_{\mathbb{C}} C = 2$이다.

표의 열다섯 증후는 $0000$이 아니고 서로 다르다. 그러므로 무게가 $1$인 원소는 $N(S)$에 없고, 무게가 $2$인 원소는 다른 두 자리의 무게가 $1$인 원소의 곱이어서 증후가 $0000$이 아니므로 역시 $N(S)$에 없다. 따라서 $d(C) \ge 3$이다. $E = \mathsf{X}_1\mathsf{X}_2\mathsf{Z}_4$의 증후는 $0001 + 1000 + 1001 = 0000$이므로 $E \in N(S)$이다. $F = \mathsf{X}_1\mathsf{X}_2\mathsf{X}_3\mathsf{X}_4\mathsf{X}_5$의 증후도 첫 열의 합 $0000$이므로 $F \in N(S)$이다. $E$와 $F$에 놓인 것이 교환하지 않는 자리는 넷째뿐이므로 $EF = -FE$이다. $\widehat{S}$의 원소는 $N(S)$의 모든 원소와 교환하므로 $E \notin \widehat{S}$이다. $E$의 무게가 $3$이므로 $d(C) = 3$이다.
:::

## 예시와 반례

:::example[세 큐비트 부호의 증후]
[[three-qubit-repetition-code|세 큐비트 부호]]에서 $E_1 = \mathsf{Z}_1\mathsf{Z}_2$, $E_2 = \mathsf{Z}_2\mathsf{Z}_3$이면 $\mathsf{X}_1$, $\mathsf{X}_2$, $\mathsf{X}_3$의 증후는 $10$, $11$, $01$입니다. $\mathsf{Z}_1$의 증후는 $00$이고, $\mathsf{Z}_1$은 $N(S)$에 있지만 $\widehat{S}$에는 없습니다. 무게가 $1$이므로 거리는 $1$입니다.
:::

:::example[증후가 같아도 괜찮은 두 오류]
[[shor-nine-qubit-code|쇼어의 아홉 큐비트 부호]]에서 $\mathsf{Z}_1$과 $\mathsf{Z}_2$의 증후는 같습니다. $\mathsf{Z}_1^*\mathsf{Z}_2 = \mathsf{Z}_1\mathsf{Z}_2 \in S$이므로 둘은 그 양자 부호의 벡터에 같은 일을 합니다. $T_s$로 어느 쪽을 골라도 둘 다 정정합니다.
:::

:::counterexample[증후가 같아서 잘못 고치는 두 오류]
세 큐비트 부호에서 $\mathsf{X}_1$과 $\mathsf{X}_2\mathsf{X}_3$의 증후는 모두 $10$입니다. $T_{10} = \mathsf{X}_1$로 고르고 실제로는 $\mathsf{X}_2\mathsf{X}_3$이 쓰였다면 $\mathsf{X}_1\mathsf{X}_2\mathsf{X}_3v$가 남습니다. $\alpha e_{000} + \beta e_{111}$이 $\alpha e_{111} + \beta e_{000}$으로 바뀐 것입니다. 증후를 한 번 더 재면 $00$이 나올 뿐입니다.
:::

:::counterexample[$S$만 빼고 상수배를 빼지 않은 경우]
$N(S) \setminus S$에는 $-\mathsf{I}$와 $i\,\mathsf{I}$가 들어 있고 이들의 무게는 $0$입니다. 거리를 $N(S) \setminus S$의 가장 작은 무게로 정하면 모든 안정자 부호에서 $0$이 되어 버립니다. 그래서 $\widehat{S}$를 뺍니다.
:::

## 확인 질문

:::check[다섯 큐비트 부호에서 증후 열여섯 개는 어떻게 쓰일까요?]
$0000$은 $\mathsf{I}$의 것이고 나머지 열다섯은 무게가 $1$인 열다섯 원소에 하나씩 갑니다. 그래서 $T_s$를 무게가 가장 작은 것으로 고르면 상수배를 빼고 하나로 정해집니다.
:::

:::check[증후가 $0$이면 오류가 없었다고 말해도 될까요?]
안 됩니다. $s(E) = 0$은 $E \in N(S)$라는 뜻입니다. $E \in \widehat{S}$이면 부호의 벡터가 그대로이지만, $E \in N(S) \setminus \widehat{S}$이면 부호 안에서 바뀌었을 수 있습니다. 거리가 정해진 부호에서 무게가 $d(C)$보다 작은 $E$만 생각할 때는 증후가 $0$이면 $E \in \widehat{S}$입니다.
:::
