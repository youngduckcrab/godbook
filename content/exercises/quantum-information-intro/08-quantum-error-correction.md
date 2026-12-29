---
written_by: Claude
status: reviewed
sources:
  - ref: de-wolf-quantum-computing
    loc: "21장 Exercises, Exercise 4, p.189–190 — 문제 '오류를 알아채기만 하는 짝수 길이의 부호'와 같은 발상(출처는 두 부호어로 된 4큐비트 부호에서 한 큐비트의 비트 뒤집힘과 위상 뒤집힘을 알아채는 절차를 묻는다. 이 문제는 길이가 짝수인 n 에서 차원이 2^{n−2}인 안정자 부호를 다룬다)"
  - ref: gottesman-quantum-error-correction
    loc: "p.8 — 문제 '자리를 아는 오류의 정정'과 '거리와 길이의 부등식'에 가까운 내용(출처는 자리를 아는 지움 오류와 거리의 관계를 설명하고, 부호화한 큐비트가 하나일 때 n ≤ 2d − 2인 부호가 없다는 것을 복제 불가능으로 설명한다. 이 문제는 두 정제의 관계로 증명한다)"
  - ref: de-wolf-quantum-computing
    loc: "21장 Exercises, Exercise 6, p.190 — 문제 '거리와 길이의 부등식'과 이웃한 사실(출처는 큐비트 하나를 2k개의 큐비트로 부호화하면서 k개까지의 오류를 정정하는 부호가 없음을 보이게 한다)"
  - ref: watrous-quantum-information
    loc: "16장, 가로지르는 게이트 구현의 설명, p.473 — 문제 '모든 자리에 놓은 아다마르 작용소'의 3과 같은 사실(출처는 스틴 부호의 일곱 큐비트에 모두 아다마르 게이트를 쓰는 것이 부호화된 큐비트에 아다마르 게이트를 쓰는 것과 같다고 적는다)"
added: 2026-12-29
---

$j$번째 자리에 놓은 $\mathsf{X}$, $\mathsf{Y}$, $\mathsf{Z}$를 $\mathsf{X}_j$, $\mathsf{Y}_j$, $\mathsf{Z}_j$로 쓴다. $\mathbf{1}$은 성분이 모두 $1$인 $\mathbb{Z}_2^n$의 원소이고, $\varepsilon_j$는 $j$번째 성분만 $1$인 원소이다.

:::exercise[다섯 큐비트 부호의 증후와 잘못된 복구]
다섯 큐비트 부호 $C$와 그 생성원
$$
\begin{aligned}
E_1 &= \mathsf{X} \otimes \mathsf{Z} \otimes \mathsf{Z} \otimes \mathsf{X} \otimes \mathsf{I}, \\
E_2 &= \mathsf{I} \otimes \mathsf{X} \otimes \mathsf{Z} \otimes \mathsf{Z} \otimes \mathsf{X}, \\
E_3 &= \mathsf{X} \otimes \mathsf{I} \otimes \mathsf{X} \otimes \mathsf{Z} \otimes \mathsf{Z}, \\
E_4 &= \mathsf{Z} \otimes \mathsf{X} \otimes \mathsf{I} \otimes \mathsf{X} \otimes \mathsf{Z}
\end{aligned}
$$
를 생각하자.

1. $\mathsf{Y}_3$, $\mathsf{Z}_4$, $\mathsf{X}_1\mathsf{X}_2$의 증후를 구하여라.
2. $\mathsf{X}_1\mathsf{X}_2$가 쓰였는데 증후를 보고 $\mathsf{Z}_4$로 고쳤다면 부호의 벡터는 처음대로 돌아오는가?
:::

:::solution
**1.** 텐서곱인 두 원소는, 두 인자가 모두 $\mathsf{I}$가 아니고 서로 다른 자리의 개수가 짝수이면 교환하고 홀수이면 $EF = -FE$이다([[pauli-group|파울리군]]의 (2)의 (ii)를 자리마다 본 것이다).

- $\mathsf{Y}_3$: 셋째 인자가 $\mathsf{Z}$, $\mathsf{Z}$, $\mathsf{X}$, $\mathsf{I}$이므로 증후는 $1110$이다.
- $\mathsf{Z}_4$: 넷째 인자가 $\mathsf{X}$, $\mathsf{Z}$, $\mathsf{Z}$, $\mathsf{X}$이므로 증후는 $1001$이다.
- $\mathsf{X}_1$의 증후는 첫째 인자 $\mathsf{X}$, $\mathsf{I}$, $\mathsf{X}$, $\mathsf{Z}$에서 $0001$이고, $\mathsf{X}_2$의 증후는 둘째 인자 $\mathsf{Z}$, $\mathsf{X}$, $\mathsf{I}$, $\mathsf{X}$에서 $1000$이다. [[stabilizer-code-error-correction|안정자 부호의 거리와 증후]]의 (4)의 (i)에 의해 $\mathsf{X}_1\mathsf{X}_2$의 증후는 그 합 $1001$이다.

**2.** 돌아오지 않는다. $\mathsf{Z}_4$와 $\mathsf{X}_1\mathsf{X}_2$의 증후가 같으므로 남는 작용소 $G = \mathsf{Z}_4\mathsf{X}_1\mathsf{X}_2$는 $N(S)$에 속한다. 이것이 $\widehat{S}$에 속하지 않음을 보이면 된다.

$F = \mathsf{X}^{\mathbf{1}}$을 보자. $E_l$마다 $\mathsf{Z}$인 인자가 둘이므로 $F$는 $E_1, \dots, E_4$와 교환하고, 따라서 $S$와 $\widehat{S}$의 모든 원소와 교환한다. 그런데 $G$의 $\mathsf{Z}$인 인자는 넷째 하나뿐이므로 $GF = -FG$이다. 그러므로 $G \notin \widehat{S}$이다. 안정자 부호의 거리와 증후의 (5)의 (i)에 의해, $C$의 어떤 단위벡터 $v$에서는 남은 벡터 $Gv$가 $C$에 속하면서 $v$와 전역 위상보다 더 다르다. 거리가 $3$인 부호는 $1$개 이하의 오류만 정정한다는 것과 맞는다.
:::

:::exercise[오류를 알아채기만 하는 짝수 길이의 부호]
$n$이 자연수이고 $E_1 = \mathsf{X}^{\mathbf{1}}$, $E_2 = \mathsf{Z}^{\mathbf{1}}$이다.

1. $n \ge 4$가 짝수이면 $E_1$, $E_2$가 독립인 생성원인 안정자 부호가 $[\![n, n - 2, 2]\!]$ 안정자 부호임을 보여라.
2. 1의 부호에서 무게가 $1$인 $E \in \mathcal{P}_n$이 쓰이면 증후가 반드시 $0$이 아님을 보여라. 이 부호는 $1$개 이하의 오류를 정정하는가?
3. $n$이 홀수이면 $E_1$과 $E_2$를 모두 고정하는 벡터는 $0$뿐임을 보여라.
4. $n = 2$를 1에서 뺀 까닭은 무엇인가?
:::

:::solution
**1.** $n$이 짝수이면 $\mathbf{1} \cdot \mathbf{1} = 0$이므로 [[pauli-group|파울리군]]의 (2)의 (ii)에 의해 $E_1E_2 = E_2E_1$이고, (2)의 (i)에 의해 $E_1^2 = E_2^2 = \mathsf{I}$이다. $(\mathbf{1}, 0)$과 $(0, \mathbf{1})$은 일차독립이므로 [[stabilizer-code|안정자 부호]]의 (4)에 의해 $E_1$, $E_2$는 $-\mathsf{I}$가 없는 부분군 $S$의 독립인 생성원이다. $r = 2 < n$이므로 $k = n - 2$이다.

거리는 [[stabilizer-code-error-correction|안정자 부호의 거리와 증후]]의 (3)으로 구한다. 파울리군의 (2)의 (ii)에 의해 $\mathsf{X}^a\mathsf{Z}^b$가 $E_1$과 교환하는 것은 정확히 $\mathbf{1} \cdot b = 0$일 때, $E_2$와 교환하는 것은 정확히 $a \cdot \mathbf{1} = 0$일 때이다. 곧 $N(S)$의 원소는 $a$와 $b$의 해밍 무게가 모두 짝수인 것의 상수배이다. 무게가 $1$인 원소에서는 $a$와 $b$가 $0$이거나 $\varepsilon_j$이고 둘 다 $0$은 아니므로 $N(S)$에 속하지 않는다. 무게가 $0$인 원소는 스칼라이고 $\widehat{S}$에 속한다. 한편 $\mathsf{X}_1\mathsf{X}_2$는 $N(S)$에 속하고 무게가 $2$이다. $\widehat{S}$의 원소는 $\mathsf{I}$, $E_1$, $E_2$, $E_1E_2$의 상수배이고 무게가 $0$이거나 $n \ge 4$이므로 $\mathsf{X}_1\mathsf{X}_2 \notin \widehat{S}$이다. 따라서 거리는 $2$이다.

**2.** 1에서 무게가 $1$인 $E$는 $N(S)$에 속하지 않으므로, 안정자 부호의 거리와 증후의 (4)의 (i)에 의해 $s(E) \ne 0$이다. (4)의 (ii)에 의해 $Ev$를 재면 확률 $1$로 $s(E)$가 나오므로 오류가 있었다는 것을 언제나 알아챈다. 그러나 $2 \cdot 1 < 2$가 아니므로 (3)에 의해 $1$개 이하의 오류를 정정하지는 못한다. 예컨대 $\mathsf{X}_1$과 $\mathsf{X}_2$는 증후가 같아서 어느 자리인지 알 수 없다.

**3.** $n$이 홀수이면 $\mathbf{1} \cdot \mathbf{1} = 1$이므로 $E_1E_2 = -E_2E_1$이다. $E_1v = v$이고 $E_2v = v$이면 $v = E_1E_2v = -E_2E_1v = -v$이므로 $v = 0$이다.

**4.** $n = 2$이면 $r = 2 = n$이어서 부호가 $1$차원이고 거리를 정하지 않는다. 1의 논증에서는 $\mathsf{X}_1\mathsf{X}_2 = E_1 \in S$가 되는 곳에서 어긋난다.
:::

:::exercise[자리를 아는 오류의 정정]
$C$가 $n$ 큐비트의 양자 부호이고 $\dim_{\mathbb{C}} C \ge 2$, $d = d(C)$라 하자.

1. $D \subseteq \{1, \dots, n\}$이 정해져 있고 $|D| \le d - 1$이면, $D$에만 작용하는 작용소 전체를 $C$에서 정정할 수 있음을 보여라.
2. 앞 문제의 $[\![n, n - 2, 2]\!]$ 부호와 $D = \{1\}$에서, 증후마다 무엇을 써서 고치는지 구하여라.
3. $1$의 $|D| \le d - 1$과, $t$개 이하의 오류를 정정하는 조건 $2t < d$가 다른 까닭을 설명하여라.
:::

:::solution
**1.** $\mathcal{E}$를 $D$에만 작용하는 작용소 전체의 집합이라 하자. $\mathsf{I} \in \mathcal{E}$이다. $E, F \in \mathcal{E}$이면 [[pauli-group|파울리군]]의 (6)에 의해 $E^*F$도 $D$에만 작용한다. $|D| < d$이므로 [[knill-laflamme-condition|양자 오류 정정 조건]]의 (4)의 (iii)에 의해 $PE^*FP \in \mathbb{C}P$이다. 같은 항목의 (2)에 의해 $C$에서 $\mathcal{E}$를 정정할 수 있다.

**2.** 생성원 $E_1 = \mathsf{X}^{\mathbf{1}}$, $E_2 = \mathsf{Z}^{\mathbf{1}}$에 대한 증후는 다음과 같다.

| 오류 | $E_1$과 | $E_2$와 | 증후 |
|---|---|---|---|
| $\mathsf{I}$ | 교환 | 교환 | $00$ |
| $\mathsf{X}_1$ | 교환 | $-1$ | $01$ |
| $\mathsf{Z}_1$ | $-1$ | 교환 | $10$ |
| $\mathsf{Y}_1$ | $-1$ | $-1$ | $11$ |

네 증후가 서로 다르므로 $T_{00} = \mathsf{I}$, $T_{01} = \mathsf{X}_1$, $T_{10} = \mathsf{Z}_1$, $T_{11} = \mathsf{Y}_1$로 고른다. [[stabilizer-code-error-correction|안정자 부호의 거리와 증후]]의 (5)의 (i)에 의해 이 복구는 네 작용소를 모두 정정하고, [[quantum-code-and-recovery|양자 부호와 오류의 이산화]]의 (2)의 (ii)에 의해 첫째 자리에만 작용하는 작용소를 모두 정정한다.

**3.** 자리를 모르면 $E$와 $F$가 서로 다른 자리의 집합 $D$, $D'$에 작용할 수 있다. 이때 $E^*F$는 원소가 $2t$개까지 될 수 있는 $D \cup D'$에 작용하므로 $2t < d$가 필요하다. 자리를 알면 $E$와 $F$가 같은 $D$에 작용하고 $E^*F$도 $D$에만 작용하므로 $|D| < d$로 충분하다.
:::

:::exercise[거리와 길이의 부등식]
$C$가 $n$ 큐비트의 양자 부호이고 $\dim_{\mathbb{C}} C \ge 2$, $d = d(C)$라 하자.

1. $n \ge 2d - 1$임을 보여라. ($n \le 2d - 2$라 가정하고 자리를 $d - 1$개 이하인 두 묶음으로 나눈다. $C$의 직교하는 두 단위벡터를 한 묶음으로 줄인 밀도작용소를 견주어라.)
2. $C$가 $1$개 이하의 오류를 정정하면 $n$은 $5$ 이상임을 보여라. $n = 5$인 그런 부호가 있는가?
:::

:::solution
**1.** $n \le 2d - 2$라 하자. [[knill-laflamme-condition|양자 오류 정정 조건]]의 (4)의 (i)에서 $d \le n$이므로 $d \le 2d - 2$, 곧 $d \ge 2$이고 $n \ge 2$이다. $D_1$을 앞의 $\lfloor n/2 \rfloor$개의 자리, $D_2$를 나머지 $\lceil n/2 \rceil$개의 자리라 하자. 둘 다 공집합이 아니고 원소는 $d - 1$개 이하이다. $D_1$의 큐비트를 합친 레지스터를 $X$, $D_2$의 것을 $Y$라 하고 $\mathbb{Z}_2^n = X \times Y$로 본다. $P = \operatorname{proj}_C$이고, $v, w \in C$를 서로 직교하는 단위벡터라 하자.

$M \in L(\mathbb{C}^X, \mathbb{C}^X)$이면 $M \otimes \mathsf{I}$는 $D_1$에만 작용하고 $|D_1| < d$이므로, 양자 오류 정정 조건의 (4)의 (iii)에 의해 $P(M \otimes \mathsf{I})P = cP$인 복소수 $c$가 있다. $Pv = v$, $Pw = w$이므로
$$
\begin{aligned}
\langle (M \otimes \mathsf{I})v, v \rangle &= c \\
&= \langle (M \otimes \mathsf{I})w, w \rangle
\end{aligned}
$$
이다. [[rank-one-operators|두 벡터가 정하는 작용소와 직교사영]]의 (3)에 의해 이것은 $\operatorname{tr}((M \otimes \mathsf{I})vv^*) = \operatorname{tr}((M \otimes \mathsf{I})ww^*)$이다. $M$이 무엇이든 그러하므로 [[partial-trace|부분대각합과 줄인 밀도작용소]]의 (4)에 의해 $\operatorname{tr}_Y(vv^*) = \operatorname{tr}_Y(ww^*)$이다.

곧 $v$와 $w$는 같은 밀도작용소의 $X \times Y$에서의 정제이다. [[purification-of-a-density-operator|정제]]의 (3)의 (ii)에 의해 $w = (\mathsf{I} \otimes U)v$인 유니터리 사상 $U \in L(\mathbb{C}^Y, \mathbb{C}^Y)$가 있다. $\mathsf{I} \otimes U$는 $D_2$에만 작용하고 $|D_2| < d$이므로 $P(\mathsf{I} \otimes U)P = c'P$인 복소수 $c'$이 있다. 그러면
$$
\begin{aligned}
1 = \langle w, w \rangle &= \langle (\mathsf{I} \otimes U)v, w \rangle \\
&= \langle P(\mathsf{I} \otimes U)Pv, w \rangle \\
&= c'\langle v, w \rangle = 0
\end{aligned}
$$
이 되어 모순이다. 따라서 $n \ge 2d - 1$이다.

**2.** 양자 오류 정정 조건의 (4)의 (ii)에 의해 $2 < d$, 곧 $d \ge 3$이므로 1에 의해 $n \ge 5$이다. [[stabilizer-code-error-correction|안정자 부호의 거리와 증후]]의 (6)의 $[\![5, 1, 3]\!]$ 안정자 부호가 $1$개 이하의 오류를 정정하고 차원이 $2$이므로 $n = 5$인 것이 있다. $\dim_{\mathbb{C}} C \ge 2$라는 조건은 빼지 못한다. 양자 오류 정정 조건의 (5)에 의해 $1$차원 부호는 길이가 $1$이어도 모든 오류를 정정한다.
:::

:::exercise[모든 자리에 놓은 아다마르 작용소]
$C_2 \subseteq C_1$이 길이 $n$인 이진 선형 부호이고 $\mathsf{H}^{\otimes n}$은 $n$ 큐비트의 아다마르 변환이다.

1. $a \in C_2$, $b \in C_1^\perp$이면 $\mathsf{H}^{\otimes n}\mathsf{X}^a\mathsf{Z}^b\mathsf{H}^{\otimes n} = \mathsf{X}^b\mathsf{Z}^a$임을 보여라.
2. $\mathsf{H}^{\otimes n}$이 $\operatorname{CSS}(C_1, C_2)$를 $\operatorname{CSS}(C_2^\perp, C_1^\perp)$로 보냄을 보여라.
3. 스틴 부호의 두 벡터
   $$
   \begin{aligned}
   f_0 &= \tfrac{1}{\sqrt{8}} \sum_{y \in C_7^\perp} e_y, \\
   f_1 &= \tfrac{1}{\sqrt{8}} \sum_{y \in C_7^\perp} e_{y + \mathbf{1}}
   \end{aligned}
   $$
   에서 $\mathsf{H}^{\otimes 7}f_0$과 $\mathsf{H}^{\otimes 7}f_1$을 구하여라.
:::

:::solution
**1.** $\mathsf{H}^{\otimes n}\mathsf{H}^{\otimes n} = \mathsf{I}$이므로 [[hadamard-transform-on-qubits|n 큐비트의 아다마르 변환]]의 (5)에 의해
$$
\begin{aligned}
&\mathsf{H}^{\otimes n}\mathsf{X}^a\mathsf{Z}^b\mathsf{H}^{\otimes n} \\
&\quad = (\mathsf{H}^{\otimes n}\mathsf{X}^a\mathsf{H}^{\otimes n})(\mathsf{H}^{\otimes n}\mathsf{Z}^b\mathsf{H}^{\otimes n}) \\
&\quad = \mathsf{Z}^a\mathsf{X}^b
\end{aligned}
$$
이다. [[pauli-group|파울리군]]의 (2)의 (i)에 의해 이것은 $(-1)^{a \cdot b}\mathsf{X}^b\mathsf{Z}^a$이고, $a \in C_2 \subseteq C_1$, $b \in C_1^\perp$이므로 $a \cdot b = 0$이다.

**2.** [[dual-code|쌍대 부호]]의 (5)에 의해 $C_1^\perp \subseteq C_2^\perp$이므로 오른쪽의 CSS 부호가 정해진다. (4)에 의해 $(C_2^\perp)^\perp = C_2$이므로 그 부분군은
$$
\begin{aligned}
S(C_2^\perp, C_1^\perp) = \{\mathsf{X}^b\mathsf{Z}^a :{} & b \in C_1^\perp, \\
& a \in C_2\}
\end{aligned}
$$
이다. 1에 의해 이것은 $S = S(C_1, C_2)$의 원소 $E$를 $\mathsf{H}^{\otimes n}E\mathsf{H}^{\otimes n}$으로 바꾼 것 전체이다. $\mathsf{H}^{\otimes n}E\mathsf{H}^{\otimes n}(\mathsf{H}^{\otimes n}v) = \mathsf{H}^{\otimes n}Ev$이므로, 모든 $E \in S$에서 $Ev = v$인 것은 정확히 $\mathsf{H}^{\otimes n}v$가 $S(C_2^\perp, C_1^\perp)$의 모든 원소로 고정될 때이다. $\mathsf{H}^{\otimes n}$이 전단사이므로 주장이 나온다.

**3.** $C_1 = C_7$, $C_2 = C_7^\perp$이면 $C_2^\perp = C_7$, $C_1^\perp = C_7^\perp$이므로 2에 의해 $\mathsf{H}^{\otimes 7}$은 스틴 부호를 자기 자신으로 보낸다.

$\mathbf{1} = 1111111 \in C_7$이다([[binary-hamming-code-examples|해밍 부호의 예]]의 (2)의 (iii)). $\mathbf{1} \cdot \mathbf{1} = 1$이므로 $\mathbf{1} \notin C_7^\perp$이다. $|C_7| = 16$, $|C_7^\perp| = 8$이고 $C_7^\perp \subseteq C_7$이므로 $C_7$은 겹치지 않는 $C_7^\perp$와 $\mathbf{1} + C_7^\perp$의 합집합이다.

$C = C_7^\perp$로 두고 n 큐비트의 아다마르 변환의 (4)의 (i)을 $z = 0$과 $z = \mathbf{1}$에서 쓰면
$$
\begin{aligned}
\mathsf{H}^{\otimes 7}f_0 &= \tfrac{1}{4} \sum_{y \in C_7} e_y, \\
\mathsf{H}^{\otimes 7}f_1 &= \tfrac{1}{4} \sum_{y \in C_7} (-1)^{\mathbf{1} \cdot y}e_y
\end{aligned}
$$
이다. $y \in C_7^\perp$이면 $\mathbf{1} \in C_7$이므로 $\mathbf{1} \cdot y = 0$이고, $y \in \mathbf{1} + C_7^\perp$이면 $\mathbf{1} \cdot y = 1$이다. $\tfrac{1}{4} = \tfrac{1}{\sqrt{2}} \cdot \tfrac{1}{\sqrt{8}}$이므로
$$
\begin{aligned}
\mathsf{H}^{\otimes 7}f_0 &= \tfrac{1}{\sqrt{2}}(f_0 + f_1), \\
\mathsf{H}^{\otimes 7}f_1 &= \tfrac{1}{\sqrt{2}}(f_0 - f_1)
\end{aligned}
$$
이다. 일곱 큐비트 각각에 $\mathsf{H}$를 쓴 것이 $f_0$, $f_1$을 큐비트의 $e_0$, $e_1$처럼 볼 때의 $\mathsf{H}$와 같은 일을 한다.
:::

:::exercise[토막의 수와 길이를 늘린 쇼어 부호]
$m$이 자연수이고 $n = m^2$이라 하자. 자리 $1, \dots, n$을 차례로 $m$개씩 끊어 토막 $B_1, \dots, B_m$이라 한다. $C_1$은 토막마다 성분이 모두 같은 $x \in \mathbb{Z}_2^n$ 전체이고, $C_2$는 $C_1$의 원소 가운데 성분이 모두 $1$인 토막의 개수가 짝수인 것 전체이다.

1. $C_1^\perp$와 $C_2^\perp$를 구하여라.
2. $\operatorname{CSS}(C_1, C_2)$가 $[\![m^2, 1, m]\!]$ 안정자 부호임을 보여라. $t \ge 0$이 정수일 때 $t$개 이하의 오류를 정정하는 이런 부호의 $m$은 얼마 이상이어야 하는가?
3. $m = 2$일 때 [[css-code|CSS 부호와 스틴 부호]]의 (2)의 기저 $f_D$를 적어라.
:::

:::solution
$\chi_i$를 $B_i$의 자리에서만 $1$인 원소라 하자. $C_1 = \operatorname{span}(\chi_1, \dots, \chi_m)$이고 $\chi_i$들은 일차독립이므로 $k_1 = m$이다. $C_2$는 계수의 합이 $0$인 일차결합 전체이므로 선형 부호이고 원소가 $2^{m-1}$개이다. 곧 $k_2 = m - 1$이다. $C_2$는 $\chi_1 + \chi_i$($2 \le i \le m$)들로 생성된다($m = 1$이면 $C_2 = \{0\}$이다).

**1.** $b \cdot \chi_i$는 $B_i$에 있는 $b$의 성분의 합이다. 이것을 $b$의 $B_i$에서의 홀짝이라 하자. [[dual-code|쌍대 부호]]의 (2)의 (i)에 의해 $C_1^\perp$는 모든 토막에서 홀짝이 $0$인 $b$ 전체이다. $b \in C_2^\perp$인 것은 정확히 모든 $i$에서 $b \cdot \chi_1 = b \cdot \chi_i$일 때이므로, $C_2^\perp$는 토막마다의 홀짝이 모두 같은 $b$ 전체이다($m = 1$이면 $\mathbb{Z}_2$ 전체이다).

**2.** CSS 부호와 스틴 부호의 (2)에 의해 차원은 $2^{k_1 - k_2} = 2$이므로 $k = 1$이다. 거리는 (4)로 구한다.

- $C_1 \setminus C_2$의 원소는 $1$로 찬 토막이 홀수 개이므로 해밍 무게가 $m$ 이상이고, $\chi_1$의 해밍 무게는 $m$이다.
- $C_2^\perp \setminus C_1^\perp$의 원소는 모든 토막에서 홀짝이 $1$이다. 토막마다 $1$이 하나 이상 있으므로 해밍 무게가 $m$ 이상이고, 토막마다 하나씩만 $1$인 원소의 해밍 무게는 $m$이다.

따라서 거리는 $m$이다. [[knill-laflamme-condition|양자 오류 정정 조건]]의 (4)의 (ii)에 의해 $t$개 이하의 오류를 정정하는 것은 정확히 $2t < m$, 곧 $m \ge 2t + 1$일 때이다. $m = 3$이면 쇼어의 아홉 큐비트 부호이고, $m = 1$이면 큐비트 하나를 그대로 쓰는 부호여서 거리가 $1$이다.

**3.** $m = 2$이면 $C_1 = \{0000, 1100, 0011, 1111\}$, $C_2 = \{0000, 1111\}$이다. $C_1$에 포함되는 $C_2$의 잉여류는 $C_2$와 $\{1100, 0011\}$이므로 기저는
$$
\tfrac{1}{\sqrt{2}}(e_{0000} + e_{1111}), \quad \tfrac{1}{\sqrt{2}}(e_{1100} + e_{0011})
$$
이다. 거리가 $2$이므로 오류 하나를 알아채지만 정정하지는 못한다.
:::
