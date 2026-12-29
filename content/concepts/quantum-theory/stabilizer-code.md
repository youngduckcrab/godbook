---
title: 안정자 부호
title_en: Stabilizer Codes
aliases: [stabilizer code, stabilizer formalism, 안정자 부호, stabilizer group of a code, stabilizer generators, 안정자 부호의 생성원, 독립인 생성원]
kind: theorem
field: quantum-theory
msc: ["81P73", "94B60"]
level: undergrad
summary: "파울리군의 부분군이 고정하는 벡터 전체로 양자 부호를 만든다. 부분군에 −I 가 없으면 가환이고, 부호로의 직교사영은 부분군의 원소의 평균이며, 차원은 2의 n제곱을 부분군의 원소의 개수로 나눈 값이다. 독립인 생성원의 개수가 하나로 정해진다는 것과 부호가 부분군을 정한다는 것도 증명한다."
requires: [pauli-group, group, subgroup, quantum-code-and-recovery, rank-one-operators, quantum-register, trace-of-linear-map-over-a-field, complex-self-adjoint-map, span-and-independence-over-a-field, dimension-over-a-field, number-of-elements-is-unique, three-qubit-repetition-code, shor-nine-qubit-code, bell-basis, stabilizer-and-fixed-points]
proof: full
sources:
  - ref: watrous-quantum-information
    loc: "Lesson 14, 14.3절 Stabilizer codes, pp.414–422; pp.401, 404, 410"
    checked: original
    note: "출처는 서로 교환하고, 하나라도 빼면 생성하는 집합이 작아지며, 함께 고정하는 벡터가 있는 파울리 연산들로 부호를 정하고, 차원을 사영의 대각합으로 구한다. 이 항목은 부분군에서 출발하고, 출처가 가정에 넣은 교환을 $-\\mathsf{I}$가 없다는 것에서 끌어낸다. 세 큐비트 부호와 아홉 큐비트 부호의 생성원((6))은 pp.416–417 에 있다. 예시 '벨 상태벡터'의 생성원은 pp.419–420 에, 두 생성원의 곱이 $-Y \\otimes Y$라는 것은 p.404 에 있다. 반례 '교환하고 제곱이 항등사상이지만 부호가 되지 않는 경우'는 p.416 에서 함께 고정하는 벡터를 따로 가정하는 까닭과 같은 이야기이다. 생성원을 여러 가지로 고를 수 있다는 말은 p.410 에, 안정자 부호가 아닌 부호가 있다는 말은 p.401 에 있다. 앞의 것은 확인 질문 '독립인 생성원을 다르게 고르면 부호가 달라질까요?'와, 뒤의 것은 반례 '안정자 부호가 아닌 양자 부호'와 겹친다."
  - ref: gottesman-quantum-error-correction
    loc: "2.3절, pp.8–10; 3.3절, p.14"
    checked: original
    note: "출처는 파울리군의 가환 부분군이 고정하는 벡터 전체로 부호를 정하고, 자명하지 않으려면 가환이고 $-1$이 없어야 한다고 설명한다. 차원은 오류가 부호를 옮긴 부분공간의 개수를 세어 구한다(p.10). 이 항목은 대각합으로 구한다. 아홉 큐비트 부호의 생성원 여덟 개((6)의 (ii))는 p.9 의 표 2 에 있다. 안정자 부호가 아닌 부호가 있다는 말은 p.14 에 있다."
  - ref: de-wolf-quantum-computing
    loc: "20.1절 Stabilizer states, p.173; 20장 연습문제 1, 4 (a), pp.180–181"
    checked: original
    note: "$n$개의 독립인 파울리 원소가 고정하는 상태벡터를 다룬다. 원소를 하나 더할 때마다 고정되는 부분공간의 차원이 절반이 된다는 설명이 (3)의 (i)의 $2^{n-r}$이고, $r = n$이면 $1$차원이다. 연습문제 1 은 예시 '벨 상태벡터'와 같은 것을 묻는다. 연습문제 4 의 (a)는 (4)의 (ii)처럼 파울리 원소를 상수를 빼고 이진열로 적는다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
$\mathcal{P}_n$, $\mathsf{X}^a$, $\mathsf{Z}^b$, $\mathcal{P}_n$의 스칼라는 [[pauli-group|파울리군]]의 것이고, 군과 가환군은 [[group|군]], 부분군은 [[subgroup|부분군]]의 뜻이다. 양자 부호는 [[quantum-code-and-recovery|양자 부호와 오류의 이산화]], $\mathsf{I}$와 작용소는 [[quantum-register|레지스터와 상태공간]], $\operatorname{proj}$는 [[rank-one-operators|두 벡터가 정하는 작용소와 직교사영]], 자기수반은 [[complex-self-adjoint-map|복소 자기수반사상과 에르미트 행렬]]의 것이다. 차원은 [[dimension-over-a-field|체 위의 차원]], 일차독립은 [[span-and-independence-over-a-field|체 위의 생성과 일차독립]], 원소의 개수는 [[number-of-elements-is-unique|원소의 개수]]의 것이다.

$n$은 자연수이고 $S$는 $\mathcal{P}_n$의 부분군이다.
$$
\begin{aligned}
C_S = \{v \in \mathbb{C}^{\mathbb{Z}_2^n} :{} & \text{모든 } E \in S\text{에서} \\
& Ev = v\}
\end{aligned}
$$
로 둔다. $C_S$는 부분공간이다. $-\mathsf{I} \notin S$이면 아래 (2)에 의해 $C_S \ne \{0\}$이고, 이때 $C_S$를 $S$가 정하는 **안정자 부호**(stabilizer code)라 한다.

**독립인 생성원.** $r$이 $0$ 이상인 정수이고 $E_1, \dots, E_r$이 $S$의 원소라 하자. $u \in \mathbb{Z}_2^r$에 대하여 $E^u = E_1^{u_1}E_2^{u_2} \cdots E_r^{u_r}$로 쓴다($E_l^0 = \mathsf{I}$, $E_l^1 = E_l$). $S$의 모든 원소가 $E^u$의 꼴로 꼭 한 가지로 쓰일 때 $E_1, \dots, E_r$을 $S$의 **독립인 생성원**(independent generators)이라 한다. $r = 0$이면 $S = \{\mathsf{I}\}$라는 뜻이다.

다음이 성립한다.

1. ($-\mathsf{I}$가 없는 부분군) $-\mathsf{I} \notin S$이면 다음이 성립한다. $S$는 가환군이다. $S$의 원소는 모두 자기수반이고 제곱이 $\mathsf{I}$이다. $S$에 있는 스칼라는 $\mathsf{I}$뿐이다. $E, F \in S$이고 $E = \gamma F$인 복소수 $\gamma$가 있으면 $E = F$이다.
2. (사영과 차원) $-\mathsf{I} \notin S$이면
   $$
   \begin{aligned}
   \operatorname{proj}_{C_S} &= \frac{1}{|S|}\sum_{E \in S} E, \\
   \dim_{\mathbb{C}} C_S &= \frac{2^n}{|S|}
   \end{aligned}
   $$
   이다. $-\mathsf{I} \in S$이면 $C_S = \{0\}$이다.
3. (생성원의 개수) $-\mathsf{I} \notin S$라 하자.
   - (i) $S$에는 독립인 생성원이 있다. $E_1, \dots, E_r$이 독립인 생성원이면 $|S| = 2^r$이고 $0 \le r \le n$이며 $\dim_{\mathbb{C}} C_S = 2^{n-r}$이다. 따라서 $r$은 $S$로 정해진다.
   - (ii) $E_1, \dots, E_r$이 $S$의 독립인 생성원이면, $v \in C_S$인 것은 정확히 모든 $l \in \{1, \dots, r\}$에서 $E_lv = v$일 때이다.
   - (iii) $r = 0$인 것은 정확히 $S = \{\mathsf{I}\}$일 때이고 이때 $C_S = \mathbb{C}^{\mathbb{Z}_2^n}$이다. $r = n$인 것은 정확히 $C_S$가 $1$차원일 때이다.
4. (생성원에서 시작하기) $r$이 자연수이고 $E_1, \dots, E_r \in \mathcal{P}_n$이 서로 교환하며 모든 $l$에서 $E_l^2 = \mathsf{I}$라 하자.
   - (i) $S = \{E^u : u \in \mathbb{Z}_2^r\}$은 $\mathcal{P}_n$의 부분군이다. $u \ne 0$인 모든 $u$에서 $E^u$가 스칼라가 아니면, $-\mathsf{I} \notin S$이고 $E_1, \dots, E_r$은 $S$의 독립인 생성원이다.
   - (ii) $E_l = \gamma_l\,\mathsf{X}^{a_l}\mathsf{Z}^{b_l}$이라 하자. $u \ne 0$인 모든 $u$에서 $E^u$가 스칼라가 아닌 것은 정확히 $\mathbb{Z}_2^n \times \mathbb{Z}_2^n$의 원소 $(a_1, b_1), \dots, (a_r, b_r)$이 $\mathbb{Z}_2$ 위에서 일차독립일 때이다.
5. (부호가 부분군을 정한다) $-\mathsf{I} \notin S$라 하자. $E \in \mathcal{P}_n$이고 모든 $v \in C_S$에서 $Ev = v$이면 $E \in S$이다. 곧 $S = \{E \in \mathcal{P}_n : \text{모든 } v \in C_S\text{에서 } Ev = v\}$이다. 따라서 $S'$도 $-\mathsf{I}$가 없는 $\mathcal{P}_n$의 부분군이고 $C_S = C_{S'}$이면 $S = S'$이다.
6. (앞의 두 부호)
   - (i) $n = 3$에서 $\mathsf{Z}_1\mathsf{Z}_2$, $\mathsf{Z}_2\mathsf{Z}_3$은 $S = \{\mathsf{I}, \mathsf{Z}_1\mathsf{Z}_2, \mathsf{Z}_2\mathsf{Z}_3, \mathsf{Z}_1\mathsf{Z}_3\}$의 독립인 생성원이고, $C_S = \operatorname{span}_{\mathbb{C}}(e_{000}, e_{111})$은 [[three-qubit-repetition-code|세 큐비트 부호]]이다.
   - (ii) $n = 9$에서 여덟 원소 $\mathsf{Z}_1\mathsf{Z}_2$, $\mathsf{Z}_2\mathsf{Z}_3$, $\mathsf{Z}_4\mathsf{Z}_5$, $\mathsf{Z}_5\mathsf{Z}_6$, $\mathsf{Z}_7\mathsf{Z}_8$, $\mathsf{Z}_8\mathsf{Z}_9$, $\mathsf{X}_1\mathsf{X}_2\mathsf{X}_3\mathsf{X}_4\mathsf{X}_5\mathsf{X}_6$, $\mathsf{X}_4\mathsf{X}_5\mathsf{X}_6\mathsf{X}_7\mathsf{X}_8\mathsf{X}_9$는 이들의 곱 전체의 독립인 생성원이고, 그 안정자 부호는 [[shor-nine-qubit-code|쇼어의 아홉 큐비트 부호]]이다.
:::

:::english
$\mathcal{P}_n$, $\mathsf{X}^a$, $\mathsf{Z}^b$, scalars of $\mathcal{P}_n$, groups, commutative groups, subgroups, quantum codes, $\mathsf{I}$ and operators, $\operatorname{proj}$, self-adjointness, dimension, linear independence and the number of elements are as in their entries.

Let $n$ be a natural number, $S$ a subgroup of $\mathcal{P}_n$, and $C_S = \{v \in \mathbb{C}^{\mathbb{Z}_2^n} : Ev = v \text{ for all } E \in S\}$, which is a subspace. If $-\mathsf{I} \notin S$, then $C_S \ne \{0\}$ by (2), and $C_S$ is called the **stabilizer code** defined by $S$.

**Independent generators.** Let $r \ge 0$ be an integer and $E_1, \dots, E_r \in S$. For $u \in \mathbb{Z}_2^r$ write $E^u = E_1^{u_1}E_2^{u_2} \cdots E_r^{u_r}$. If every element of $S$ is uniquely of the form $E^u$, then $E_1, \dots, E_r$ are called **independent generators** of $S$. For $r = 0$ this means $S = \{\mathsf{I}\}$.

The following hold.

1. (Subgroups without $-\mathsf{I}$) If $-\mathsf{I} \notin S$, then $S$ is commutative, all its elements are self-adjoint with square $\mathsf{I}$, the only scalar in $S$ is $\mathsf{I}$, and if $E, F \in S$ satisfy $E = \gamma F$ for a complex number $\gamma$, then $E = F$.
2. (Projection and dimension) If $-\mathsf{I} \notin S$, then $\operatorname{proj}_{C_S} = \frac{1}{|S|}\sum_{E \in S} E$ and $\dim_{\mathbb{C}} C_S = \frac{2^n}{|S|}$. If $-\mathsf{I} \in S$, then $C_S = \{0\}$.
3. (The number of generators) Let $-\mathsf{I} \notin S$.
   - (i) $S$ has independent generators. If $E_1, \dots, E_r$ are independent generators, then $|S| = 2^r$, $0 \le r \le n$ and $\dim_{\mathbb{C}} C_S = 2^{n-r}$. Hence $r$ is determined by $S$.
   - (ii) If $E_1, \dots, E_r$ are independent generators of $S$, then $v \in C_S$ exactly when $E_lv = v$ for all $l \in \{1, \dots, r\}$.
   - (iii) $r = 0$ exactly when $S = \{\mathsf{I}\}$, and then $C_S = \mathbb{C}^{\mathbb{Z}_2^n}$. $r = n$ exactly when $C_S$ is one-dimensional.
4. (Starting from generators) Let $r$ be a natural number and let $E_1, \dots, E_r \in \mathcal{P}_n$ commute with one another and satisfy $E_l^2 = \mathsf{I}$ for all $l$.
   - (i) $S = \{E^u : u \in \mathbb{Z}_2^r\}$ is a subgroup of $\mathcal{P}_n$. If $E^u$ is not a scalar for any $u \ne 0$, then $-\mathsf{I} \notin S$ and $E_1, \dots, E_r$ are independent generators of $S$.
   - (ii) Let $E_l = \gamma_l\,\mathsf{X}^{a_l}\mathsf{Z}^{b_l}$. $E^u$ is not a scalar for any $u \ne 0$ exactly when $(a_1, b_1), \dots, (a_r, b_r) \in \mathbb{Z}_2^n \times \mathbb{Z}_2^n$ are linearly independent over $\mathbb{Z}_2$.
5. (The code determines the subgroup) Let $-\mathsf{I} \notin S$. If $E \in \mathcal{P}_n$ and $Ev = v$ for all $v \in C_S$, then $E \in S$. That is, $S = \{E \in \mathcal{P}_n : Ev = v \text{ for all } v \in C_S\}$. Hence if $S'$ is also a subgroup of $\mathcal{P}_n$ without $-\mathsf{I}$ and $C_S = C_{S'}$, then $S = S'$.
6. (The two earlier codes)
   - (i) For $n = 3$, $\mathsf{Z}_1\mathsf{Z}_2$ and $\mathsf{Z}_2\mathsf{Z}_3$ are independent generators of $S = \{\mathsf{I}, \mathsf{Z}_1\mathsf{Z}_2, \mathsf{Z}_2\mathsf{Z}_3, \mathsf{Z}_1\mathsf{Z}_3\}$, and $C_S = \operatorname{span}_{\mathbb{C}}(e_{000}, e_{111})$ is the three-qubit code.
   - (ii) For $n = 9$, the eight elements $\mathsf{Z}_1\mathsf{Z}_2$, $\mathsf{Z}_2\mathsf{Z}_3$, $\mathsf{Z}_4\mathsf{Z}_5$, $\mathsf{Z}_5\mathsf{Z}_6$, $\mathsf{Z}_7\mathsf{Z}_8$, $\mathsf{Z}_8\mathsf{Z}_9$, $\mathsf{X}_1\mathsf{X}_2\mathsf{X}_3\mathsf{X}_4\mathsf{X}_5\mathsf{X}_6$, $\mathsf{X}_4\mathsf{X}_5\mathsf{X}_6\mathsf{X}_7\mathsf{X}_8\mathsf{X}_9$ are independent generators of the set of all their products, and its stabilizer code is Shor's nine-qubit code.
:::

## 직관

아홉 큐비트 부호의 벡터를 성분으로 적으면 $512$개의 수가 필요합니다. 그런데 이 부호는 "어떤 여덟 작용소를 써도 그대로인 벡터 전체"라고 한 줄로 말할 수 있습니다. 벡터를 적는 대신 벡터를 바꾸지 않는 작용소를 적는 것입니다. 파울리군의 원소는 비트열 둘과 상수 하나로 적히므로, 부호에 관한 물음이 $\mathbb{Z}_2$ 위의 계산으로 바뀝니다.

군이 원소를 옮길 때 한 원소를 그대로 두는 것들의 모임을 [[stabilizer-and-fixed-points|안정자]]라 하는데, (5)는 $S$가 바로 $C_S$의 벡터를 모두 그대로 두는 것 전체라는 말입니다. 이름은 여기서 왔습니다.

생성원을 하나 더할 때마다 차원은 반으로 줄어듭니다. 새로 넣은 원소의 대각합이 $0$이어서 고윳값 $1$과 $-1$이 남은 공간을 똑같이 나누기 때문입니다.

## 증명

:::idea
$S$의 원소를 모두 더해 $|S|$로 나눈 것은 자기수반이고 제곱해도 그대로이며, 그 상이 $C_S$이다. 스칼라가 아닌 원소의 대각합이 $0$이므로 이 사영의 대각합은 $\mathsf{I}$의 몫만 남는다. (5)도 대각합으로 가려낸다.
:::

:::hint
$E, F \in S$가 $EF = -FE$를 만족하면 $EFE^{-1}F^{-1} = -\mathsf{I}$이다.
:::

:::hint
(3)에서는 부분군 $S_i \ne S$에 $S_i$에 없는 원소를 하나 더 넣으면 원소의 개수가 두 배가 된다.
:::

:::proof
이 증명에서 파울리군을 **G**로 줄여 쓴다. $C_S$는 연립방정식의 해의 집합이므로 부분공간이다. $P = |S|^{-1}\sum_{E \in S} E$로 둔다.

**(1)** $E \in S$이면 G 의 (3)의 (ii)에 의해 $E^2$은 $\mathsf{I}$이거나 $-\mathsf{I}$이고 $S$에 속하므로 $E^2 = \mathsf{I}$이며 $E^* = E$이다. $E, F \in S$이면 G 의 (2)의 (ii)에 의해 $EF = FE$이거나 $EF = -FE$이다. 뒤의 경우 $(EF)(FE)^{-1} = -\mathsf{I} \in S$이므로 모순이다. $\gamma\,\mathsf{I} \in S$이면 $\gamma^2 = 1$이고 $\gamma \ne -1$이므로 $\gamma = 1$이다. $E = \gamma F$이면 $EF = \gamma F^2 = \gamma\,\mathsf{I} \in S$이므로 $\gamma = 1$이다.

**(2)** $-\mathsf{I} \in S$이고 $v \in C_S$이면 $-v = v$이므로 $v = 0$이다. $-\mathsf{I} \notin S$라 하자. (1)에 의해 $P^* = P$이다. $F \in S$이면 $E$가 $S$를 한 번씩 지날 때 $FE$도 그러하므로 $FP = P$이고, 따라서 $PP = P$이다. 그러므로 $P$는 직교사영이다(두 벡터가 정하는 작용소와 직교사영의 (5)의 (i)). $FPw = Pw$이므로 $\operatorname{Ran} P \subseteq C_S$이고, $v \in C_S$이면 $Pv = v$이므로 $\operatorname{Ran} P = C_S$이다. (1)과 G 의 (4)의 (i)에 의해 $\mathsf{I}$ 아닌 $S$의 원소의 대각합은 $0$이므로, [[trace-of-linear-map-over-a-field|체 위의 선형사상의 대각합]]의 (3)의 (i)에 의해 $\operatorname{tr} P = |S|^{-1}2^n$이다. 이것은 두 벡터가 정하는 작용소와 직교사영의 (5)의 (iii)에 의해 $\dim_{\mathbb{C}} C_S$이다. 특히 $C_S \ne \{0\}$이다.

**(3)** (i) $S_0 = \{\mathsf{I}\}$에서 시작한다. $E_1, \dots, E_i$가 부분군 $S_i \subseteq S$의 독립인 생성원이고 $S_i \ne S$이면 $E_{i+1} \in S$, $E_{i+1} \notin S_i$를 하나 잡고 $S_{i+1} = S_i \cup \{FE_{i+1} : F \in S_i\}$로 둔다. $S$는 가환이고 원소의 제곱이 $\mathsf{I}$이므로 $S_{i+1}$은 부분군이다. $F = F'E_{i+1}$인 $F, F' \in S_i$가 있으면 $E_{i+1} = F'F \in S_i$가 되어 모순이므로 두 집합은 서로소이고, $F$에 $FE_{i+1}$을 대응시키는 함수는 단사이다. 따라서 $E_1, \dots, E_{i+1}$은 $S_{i+1}$의 독립인 생성원이고 $|S_{i+1}| = 2|S_i|$이다. $S$는 유한집합이므로 어떤 $r$에서 $S_r = S$이다. 독립인 생성원이 $r$개이면 $S$의 원소는 $u \in \mathbb{Z}_2^r$과 하나씩 짝지어지므로 $|S| = 2^r$이다. (2)에 의해 $2^{n-r} = \dim_{\mathbb{C}} C_S \ge 1$이므로 $r \le n$이다.

(ii) $E_lv = v$가 모든 $l$에서 성립하면 $E^uv = v$이다. 거꾸로는 $E_l \in S$이기 때문이다.

(iii) (i)의 $|S| = 2^r$과 $\dim_{\mathbb{C}} C_S = 2^{n-r}$에서 나온다.

**(4)** (i) 서로 교환하고 제곱이 $\mathsf{I}$이므로 $E^uE^{u'} = E^{u + u'}$이다. 따라서 $S$는 곱에 닫혀 있고 $\mathsf{I} = E^0$을 가지며 $E^u$의 역원은 $E^u$이다. $u \ne 0$이면 $E^u$가 스칼라가 아니라고 하자. $-\mathsf{I}$는 $E^0$이 아니므로 $S$에 없다. $E^u = E^{u'}$이면 $E^{u + u'} = \mathsf{I}$이므로 $u + u' = 0$, 곧 $u = u'$이다.

(ii) G 의 (2)의 (i)에 의해 $E^u$는 $a = \sum_{l=1}^{r} u_la_l$, $b = \sum_{l=1}^{r} u_lb_l$일 때 $\mathsf{X}^a\mathsf{Z}^b$의 상수배이고, G 의 (5)의 (i)에 의해 스칼라인 것은 정확히 $a = b = 0$일 때이다. 이것이 $u \ne 0$에서 일어나지 않는다는 것이 일차독립의 뜻이다.

**(5)** $Ev = v$가 모든 $v \in C_S$에서 성립하면 $EP = P$이다. 대각합을 잡으면
$$
\begin{aligned}
\frac{1}{|S|}\sum_{F \in S} \operatorname{tr}(EF) &= \operatorname{tr} P \\
&= \dim_{\mathbb{C}} C_S > 0
\end{aligned}
$$
이므로 $\operatorname{tr}(EF) \ne 0$인 $F \in S$가 있다. G 의 (4)의 (i)에 의해 $EF = \gamma\,\mathsf{I}$이고, $F^2 = \mathsf{I}$이므로 $E = \gamma F$이다. $C_S$의 $0$이 아닌 벡터 $v$에서 $v = Ev = \gamma Fv = \gamma v$이므로 $\gamma = 1$이고 $E = F \in S$이다. 거꾸로 $S$의 원소는 $C_S$의 정의에 의해 $C_S$의 벡터를 고정한다.

**(6)** (i) 두 원소는 교환하고 제곱이 $\mathsf{I}$이며 지수 $(0, 110)$, $(0, 011)$은 일차독립이므로 (4)를 쓸 수 있다. (3)에 의해 $C_S$는 $2$차원이고, $e_{000}$과 $e_{111}$은 두 원소가 고정한다.

(ii) $\mathsf{Z}$로 된 여섯은 서로, $\mathsf{X}$로 된 둘도 서로 교환한다. $\mathsf{Z}$로 된 것과 $\mathsf{X}$로 된 것은 자리를 $0$개나 $2$개 함께 쓰므로 G 의 (2)의 (ii)에 의해 교환한다. 제곱은 $\mathsf{I}$이다. $\mathsf{Z}$로 된 여섯의 지수는 토막마다 $110$, $011$이므로 일차독립이고, $\mathsf{X}$로 된 둘의 지수도 일차독립이며, 앞의 것은 $a = 0$이고 뒤의 것은 $b = 0$이므로 여덟이 일차독립이다. (3)에 의해 안정자 부호는 $2^{9-8} = 2$차원이다. $\mathsf{Z}_j\mathsf{Z}_k$에서 $j$, $k$가 같은 토막에 있으면 쇼어의 아홉 큐비트 부호의 (2)의 (iii)에 의해 그 부호의 벡터를 고정한다. 토막의 세 자리에 $\mathsf{X}$를 놓은 것은 $g_s$를 $(-1)^sg_s$로 보내므로, 두 토막에 놓은 것은 $w_s$를 고정한다. 따라서 $2$차원인 두 부분공간은 같다.
:::

## 예시와 반례

:::example[벨 상태벡터]
$n = 2$에서 $\mathsf{X} \otimes \mathsf{X}$와 $\mathsf{Z} \otimes \mathsf{Z}$는 교환하고 지수 $(11, 00)$, $(00, 11)$이 일차독립입니다. $r = n = 2$이므로 안정자 부호는 $1$차원이고, [[bell-basis|벨 상태벡터]] $\beta_{00}$이 생성합니다. 넷째 원소는 $(\mathsf{X} \otimes \mathsf{X})(\mathsf{Z} \otimes \mathsf{Z}) = -\mathsf{Y} \otimes \mathsf{Y}$입니다. 앞에 $-1$이 붙은 원소가 있어도 $-\mathsf{I}$만 없으면 됩니다.
:::

:::example[네 큐비트의 부호]
$n = 4$에서 네 자리에 모두 $\mathsf{X}$를 놓은 것과 모두 $\mathsf{Z}$를 놓은 것은 자리를 넷 함께 쓰므로 교환합니다. 이 둘이 독립인 생성원인 안정자 부호의 차원은 $2^{4-2} = 4$입니다. $e_{0000} + e_{1111}$, $e_{0011} + e_{1100}$, $e_{0101} + e_{1010}$, $e_{0110} + e_{1001}$이 기저입니다.
:::

:::counterexample[교환하고 제곱이 항등사상이지만 부호가 되지 않는 경우]
$n = 2$에서 $\mathsf{X} \otimes \mathsf{X}$, $\mathsf{Z} \otimes \mathsf{Z}$, $\mathsf{Y} \otimes \mathsf{Y}$는 서로 교환하고 제곱이 $\mathsf{I}$입니다. 그러나 셋의 곱은 $-\mathsf{I}$입니다. 셋을 모두 고정하는 벡터는 $0$뿐입니다. 생성원끼리 교환하는지만 보아서는 모자랍니다.
:::

:::counterexample[안정자 부호가 아닌 양자 부호]
큐비트의 $1$차원 부호 $\operatorname{span}(e_0 + e^{i\pi/4}e_1)$은 안정자 부호가 아닙니다. $n = 1$에서 $1$차원이려면 $|S| = 2$이고, (1)에 의해 $S = \{\mathsf{I}, E\}$에서 $E$는 $\mathsf{X}$, $\mathsf{Y}$, $\mathsf{Z}$나 그 $-1$배입니다. 이 여섯이 고정하는 벡터는 $e_0$, $e_1$, $e_0 \pm e_1$, $e_0 \pm ie_1$의 상수배이고, $e_0 + e^{i\pi/4}e_1$은 거기에 없습니다.
:::

## 확인 질문

:::check[$S = \{\mathsf{I}, i\,\mathsf{I}, -\mathsf{I}, -i\,\mathsf{I}\}$이면 $C_S$는 무엇일까요?]
$\{0\}$입니다. $S$는 가환인 부분군이지만 $-\mathsf{I} \in S$입니다. 가환이라는 것만으로는 $C_S \ne \{0\}$이 나오지 않습니다.
:::

:::check[독립인 생성원을 다르게 고르면 부호가 달라질까요?]
같은 $S$의 것이면 달라지지 않습니다. 예컨대 $\mathsf{Z}_1\mathsf{Z}_2$, $\mathsf{Z}_2\mathsf{Z}_3$ 대신 $\mathsf{Z}_1\mathsf{Z}_2$, $\mathsf{Z}_1\mathsf{Z}_3$을 골라도 같은 부분군이고 부호도 같습니다. 개수 $r$도 같습니다.
:::
