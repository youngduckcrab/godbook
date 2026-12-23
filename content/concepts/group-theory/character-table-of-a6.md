---
title: A₆ 의 지표표
title_en: Character Table of A₆
aliases: [A6 의 지표표, 교대군 A₆ 의 지표표, A₆ 의 기약 지표, character table of A6, character table of the alternating group on six letters]
kind: theorem
field: group-theory
msc: ["20C15", "20C30"]
level: undergrad
summary: "교대군 A₆ 의 켤레류와 기약 지표는 각각 일곱이다. S₆ 의 기약 지표 다섯 쌍은 A₆ 에서 기약으로 남고, 자기켤레 분할 (3,2,1) 의 16차원 지표는 서로 다른 두 8차원 기약 지표로 갈라진다. 두 지표는 길이 5인 순환치환의 두 켤레류에서 값 (1 + √5)/2 와 (1 − √5)/2 를 맞바꾼다."
requires: [symmetric-group, alternating-group, character-table-of-s6, conjugacy-classes-in-a-subgroup-of-index-two, integer-partition, specht-representation, restriction-of-characters, irreducible-characters, regular-representation-decomposition, character-table-of-a5, complex-field, split-classes-and-self-conjugate-partitions, specht-representations-restricted-to-alternating-group, young-diagram, character-of-inverse, class-function, conjugacy-classes-of-s5-and-a5, linear-characters]
proof: full
sources:
  - ref: singh-representation-theory-of-finite-groups
    loc: "14.1. Character Table of A5, Proposition 14.5, Exercise 14.6 뒤의 Remark (pp.66–68)"
    checked: original
    note: "출처는 A₅ 의 표를 S₅ 의 표에서 얻는다. 갈라지는 지표의 두 조각에 대하여 길이 5 인 순환치환의 두 켤레류에서의 값 a₃, a₄ 를, 합이 1 이라는 것, 실수라는 것(Proposition 14.5), 노름에서 나오는 a₃² + a₄² = 3 으로 구한다. 이 항목은 같은 방법을 S₆ 과 A₆ 에 쓰고, 두 값이 A₅ 에서와 같은 두 수가 된다. Remark 는 대칭군의 지표의 값은 늘 정수이지만 교대군에서는 그렇지 않다고 적고 A₄ 와 A₅ 를 든다. '정수가 아닌 지표의 값'은 같은 일을 A₆ 에서 본 것이다."
  - ref: etingof-introduction-to-representation-theory
    loc: "3.8 Character tables, examples, Example 3.15 (pp.41–42)"
    checked: original
    note: "출처의 A₅ 의 표에서 두 3차원 표현의 (12345), (13245) 에서의 값이 (1 ± √5)/2 이다. 예 '$\\zeta_1$을 $A_5$로 제한하기'가 이 항목의 값과 A₅ 의 표를 잇는다. 출처는 그 두 표현이 S₅ 의 (12)로 켤레를 취해 서로 바뀐다고 적으며, (4)에 해당하는 A₅ 의 사실이다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
$S_6$은 [[symmetric-group|대칭군]], $A_6$과 짝치환·홀치환은 [[alternating-group|교대군]]의 것이고, $S_6$의 켤레류 $\mathcal{E}_1, \dots, \mathcal{E}_6$은 [[character-table-of-s6|S₆ 의 지표표]]의 것이다. 군 $A_6$에서의 켤레류 $\operatorname{cl}_{A_6}(\sigma)$는 [[conjugacy-classes-in-a-subgroup-of-index-two|왼쪽 잉여류가 둘인 부분군의 켤레류]]의 표기이다. $\chi^\lambda$는 $6$의 [[integer-partition|분할]] $\lambda$의 [[specht-representation|슈페히트 표현]]의 지표, $\chi^\lambda|_{A_6}$은 [[restriction-of-characters|제한한 지표]], $\operatorname{Irr}(A_6)$은 [[irreducible-characters|기약 지표 전체]], $d_\psi$는 [[regular-representation-decomposition|정칙 표현의 분해]]의 것이다. 실수 $\alpha = \frac{1 + \sqrt{5}}{2}$, $\beta = \frac{1 - \sqrt{5}}{2}$는 [[character-table-of-a5|A₅ 의 지표표]]의 것이고, 실수를 복소수 자리에 쓰는 것은 [[complex-field|복소수체]]의 (3)의 약속을 따른다.

$S_6$의 원소 $\gamma = (1\ 2\ 3\ 4\ 5)$와 $\gamma' = (1\ 3\ 4\ 5\ 2)$에 대하여
$$
\begin{gathered}
\mathcal{F}_j = \mathcal{E}_j \quad (1 \le j \le 5), \\
\mathcal{F}_6 = \operatorname{cl}_{A_6}(\gamma), \quad \mathcal{F}_7 = \operatorname{cl}_{A_6}(\gamma')
\end{gathered}
$$
으로 둔다. 이 이름들은 이 항목과 이 항목을 인용하는 항목에서 쓴다.

1. (켤레류) 군 $A_6$의 켤레류는 정확히 $\mathcal{F}_1, \dots, \mathcal{F}_7$의 일곱이고 서로 다르다. 원소의 개수는 차례로 $1$, $45$, $40$, $40$, $90$, $72$, $72$이다. $\mathcal{E}_6 = \mathcal{F}_6 \cup \mathcal{F}_7$이다.
2. (기약 지표) $\chi^{(3, 2, 1)}|_{A_6}$은 $\operatorname{Irr}(A_6)$의 서로 다른 두 원소의 합이다. 그 둘 가운데 $\gamma$에서의 값이 $\alpha$인 것이 정확히 하나 있고, 그것을 $\zeta_1$, 다른 것을 $\zeta_2$로 쓴다. $\operatorname{Irr}(A_6)$의 원소는 정확히
   $$
   \begin{gathered}
   \chi^{(6)}|_{A_6},\ \chi^{(5, 1)}|_{A_6},\ \chi^{(3^2)}|_{A_6}, \\
   \chi^{(4, 2)}|_{A_6},\ \chi^{(4, 1^2)}|_{A_6},\ \zeta_1,\ \zeta_2
   \end{gathered}
   $$
   의 일곱이고 서로 다르며, $d$는 차례로 $1$, $5$, $5$, $9$, $10$, $8$, $8$이다.
3. (지표표) 값은 다음 두 표와 같고 모두 실수이다. 표의 행의 머리에서만 $\chi^\lambda|_{A_6}$을 줄여 $\chi^\lambda$로 적는다.

   |  | $\mathcal{F}_1$ | $\mathcal{F}_2$ | $\mathcal{F}_3$ | $\mathcal{F}_4$ |
   |---|---|---|---|---|
   | $\chi^{(6)}$ | $1$ | $1$ | $1$ | $1$ |
   | $\chi^{(5, 1)}$ | $5$ | $1$ | $2$ | $-1$ |
   | $\chi^{(3^2)}$ | $5$ | $1$ | $-1$ | $2$ |
   | $\chi^{(4, 2)}$ | $9$ | $1$ | $0$ | $0$ |
   | $\chi^{(4, 1^2)}$ | $10$ | $-2$ | $1$ | $1$ |
   | $\zeta_1$ | $8$ | $0$ | $-1$ | $-1$ |
   | $\zeta_2$ | $8$ | $0$ | $-1$ | $-1$ |

   |  | $\mathcal{F}_5$ | $\mathcal{F}_6$ | $\mathcal{F}_7$ |
   |---|---|---|---|
   | $\chi^{(6)}$ | $1$ | $1$ | $1$ |
   | $\chi^{(5, 1)}$ | $-1$ | $0$ | $0$ |
   | $\chi^{(3^2)}$ | $-1$ | $0$ | $0$ |
   | $\chi^{(4, 2)}$ | $1$ | $-1$ | $-1$ |
   | $\chi^{(4, 1^2)}$ | $0$ | $0$ | $0$ |
   | $\zeta_1$ | $0$ | $\alpha$ | $\beta$ |
   | $\zeta_2$ | $0$ | $\beta$ | $\alpha$ |
4. (홀치환으로 켤레를 취하면) 모든 홀치환 $\rho \in S_6$과 모든 $g \in A_6$에서 $\zeta_2(g) = \zeta_1(\rho^{-1}g\rho)$이고 $\zeta_1(g) = \zeta_2(\rho^{-1}g\rho)$이다.
:::

:::english
$S_6$ is the symmetric group, $A_6$ and even and odd permutations are those of the entry on alternating groups, and the conjugacy classes $\mathcal{E}_1, \dots, \mathcal{E}_6$ of $S_6$ are those of the entry on the character table of $S_6$. A conjugacy class $\operatorname{cl}_{A_6}(\sigma)$ in the group $A_6$ is in the notation of the entry on conjugacy classes in a subgroup with two left cosets. $\chi^\lambda$ is the character of the Specht representation of a partition $\lambda$ of $6$, $\chi^\lambda|_{A_6}$ is its restriction, $\operatorname{Irr}(A_6)$ is the set of irreducible characters, and $d_\psi$ is as in the decomposition of the regular representation. The real numbers $\alpha = \frac{1 + \sqrt{5}}{2}$ and $\beta = \frac{1 - \sqrt{5}}{2}$ are those of the entry on the character table of $A_5$, and real numbers used in place of complex numbers follow the convention of (3) of the complex field.

For the elements $\gamma = (1\ 2\ 3\ 4\ 5)$ and $\gamma' = (1\ 3\ 4\ 5\ 2)$ of $S_6$ put $\mathcal{F}_j = \mathcal{E}_j$ for $1 \le j \le 5$, $\mathcal{F}_6 = \operatorname{cl}_{A_6}(\gamma)$ and $\mathcal{F}_7 = \operatorname{cl}_{A_6}(\gamma')$. These names are used in this entry and in entries that cite it.

1. (Conjugacy classes) The conjugacy classes of the group $A_6$ are exactly the seven classes $\mathcal{F}_1, \dots, \mathcal{F}_7$, and they are distinct. Their numbers of elements are $1$, $45$, $40$, $40$, $90$, $72$, $72$ in this order. Also $\mathcal{E}_6 = \mathcal{F}_6 \cup \mathcal{F}_7$.
2. (Irreducible characters) $\chi^{(3, 2, 1)}|_{A_6}$ is the sum of two distinct elements of $\operatorname{Irr}(A_6)$. Exactly one of the two has the value $\alpha$ at $\gamma$; write $\zeta_1$ for it and $\zeta_2$ for the other. The elements of $\operatorname{Irr}(A_6)$ are exactly the seven characters $\chi^{(6)}|_{A_6}$, $\chi^{(5, 1)}|_{A_6}$, $\chi^{(3^2)}|_{A_6}$, $\chi^{(4, 2)}|_{A_6}$, $\chi^{(4, 1^2)}|_{A_6}$, $\zeta_1$, $\zeta_2$; they are distinct, and $d$ is $1$, $5$, $5$, $9$, $10$, $8$, $8$ in this order.
3. (Character table) The values are those in the two tables, and all of them are real. In the row headings of the tables only, $\chi^\lambda|_{A_6}$ is abbreviated to $\chi^\lambda$.
4. (Conjugation by odd permutations) For all odd $\rho \in S_6$ and all $g \in A_6$, $\zeta_2(g) = \zeta_1(\rho^{-1}g\rho)$ and $\zeta_1(g) = \zeta_2(\rho^{-1}g\rho)$.
:::

## 직관

$A_6$의 표는 $S_6$의 표에서 거의 다 읽을 수 있습니다. 짝치환의 열 여섯 개만 남기면 부호를 곱한 짝끼리 같은 행이 되어, 자기켤레가 아닌 열 개의 분할이 다섯 행으로 줄어듭니다. $(3, 2, 1)$ 하나만 따로 다룹니다. 이 지표는 홀치환에서 모두 $0$이어서, $A_6$에서는 차원이 $8$인 두 지표로 갈라집니다. 켤레류 쪽에서도 길이 $5$인 순환치환의 켤레류 하나만 둘로 갈라집니다. 행 하나와 열 하나가 함께 둘이 되어 표는 다시 정사각형입니다.

두 조각은 갈라지지 않은 열에서 값이 같으므로 $\chi^{(3, 2, 1)}$의 값의 절반입니다. 새로 구할 것은 길이 $5$인 순환치환의 두 열에서의 값 두 개뿐입니다. 합은 $1$이고, 노름이 $1$이라는 조건이 제곱의 합 $3$을 줍니다. $A_5$에서 풀었던 것과 같은 이차방정식이 나옵니다.

## 증명

:::idea
켤레류는 순환형의 분할의 항이 서로 다른 홀수인지로, 기약 지표는 분할이 자기켤레인지로 갈라짐을 읽는다. $(3, 2, 1)$의 두 조각의 $\gamma$에서의 값 $a$, $b$는 $a + b = 1$과 노름에서 얻는 $a^2 + b^2 = 3$으로 정한다.
:::

:::hint
- $\mathcal{E}_1, \dots, \mathcal{E}_6$의 순환형의 분할 가운데 항이 서로 다른 홀수인 것은 무엇인가?
- $\gamma^{-1}$은 $A_6$에서 $\gamma$와 켤레이다. 그래서 지표의 $\gamma$에서의 값은 실수이다.
- 원소가 $72$개인 두 켤레류에서 $\zeta_1$의 값은 $a$와 $b$이다.
:::

:::proof
**1의 증명.** S₆ 의 지표표의 (1)에 의해 짝치환인 $S_6$의 켤레류는 $\mathcal{E}_1, \dots, \mathcal{E}_6$이고 순환형의 분할은 차례로 $(1^6)$, $(2^2, 1^2)$, $(3, 1^3)$, $(3^2)$, $(4, 2)$, $(5, 1)$이다. 이 가운데 항이 서로 다른 홀수인 것은 $(5, 1)$뿐이다. [[split-classes-and-self-conjugate-partitions|갈라지는 켤레류와 자기켤레 분할]]의 (1)에 의해 $\mathcal{E}_1, \dots, \mathcal{E}_5$는 $A_6$의 켤레류이고, $\mathcal{E}_6$은 $A_6$의 서로 다른 두 켤레류의 합집합이다. $\gamma \in \mathcal{E}_6$이고
$$
(1\ 2)\,\gamma\,(1\ 2)^{-1} = (2\ 1\ 3\ 4\ 5) = \gamma'
$$
이며 $(1\ 2)$는 홀치환이다. 왼쪽 잉여류가 둘인 부분군의 켤레류의 (4)에 의해 그 둘은 $\mathcal{F}_6$과 $\mathcal{F}_7$이고, 원소를 각각 $144/2 = 72$개 갖는다. 그 항목의 (5)에 의해 $A_6$의 켤레류는 이것이 전부이다. 나머지 개수는 S₆ 의 지표표의 (1)의 것이다.

**2, 3의 증명.** [[specht-representations-restricted-to-alternating-group|슈페히트 표현의 교대군으로의 제한]]을 $n = 6$으로 쓰고, 아래에서 '제한 정리'라 부른다.

*기약으로 남는 다섯.* $6$의 분할 열한 개에서 $(3, 2, 1)$은 자기켤레이고, 나머지는
$$
\begin{aligned}
(6)' &= (1^6), & (5, 1)' &= (2, 1^4), \\
(3^2)' &= (2^3), & (4, 2)' &= (2^2, 1^2), \\
(4, 1^2)' &= (3, 1^3)
\end{aligned}
$$
로 켤레끼리 다섯 쌍을 이룬다([[young-diagram|영 그림과 켤레 분할]]의 (3)). 제한 정리의 (1)에 의해 쌍의 두 지표는 $A_6$에서 같은 지표가 되고 그것은 $\operatorname{Irr}(A_6)$의 원소이다. $(6)$, $(5, 1)$, $(3^2)$, $(4, 2)$, $(4, 1^2)$의 것을 적으면 다섯이고, 값은 S₆ 의 지표표의 (3)의 표에서 읽는다. $\gamma, \gamma' \in \mathcal{E}_6$이므로 $\mathcal{F}_6$과 $\mathcal{F}_7$에서는 모두 $\mathcal{E}_6$의 값이다.

*갈라지는 하나.* $(3, 2, 1)$은 자기켤레이므로 제한 정리의 (2)에 의해 $\chi^{(3, 2, 1)}|_{A_6} = \psi_1 + \psi_2$인 서로 다른 $\psi_1, \psi_2 \in \operatorname{Irr}(A_6)$이 있고, 이런 쓰기는 차례를 빼면 하나뿐이다. (1)에 의해 $\mathcal{F}_1, \dots, \mathcal{F}_5$는 $S_6$의 켤레류이기도 하므로, 제한 정리의 (2)의 (iii)에 의해 여기서 $\psi_1$과 $\psi_2$의 값은 모두 $\chi^{(3, 2, 1)}$의 값 $16$, $0$, $-2$, $-2$, $0$의 절반이다. 곧 $8$, $0$, $-1$, $-1$, $0$이다.

$a = \psi_1(\gamma)$, $b = \psi_2(\gamma)$라 하자. $\chi^{(3, 2, 1)}(\gamma) = 1$이므로 $a + b = 1$이다. $x = (1\ 2)$라 하면 $x^{-1}\gamma x = \gamma'$이므로 제한 정리의 (2)의 (ii)에 의해 $\psi_1(\gamma') = b$, $\psi_2(\gamma') = a$이다.

*실수.* $y = (1\ 5)(2\ 4)$는 짝치환이고, $y\gamma y^{-1}$은 $5$를 $4$로, $4$를 $3$으로, $3$을 $2$로, $2$를 $1$로, $1$을 $5$로 보내고 $6$을 고정한다. 곧 $y\gamma y^{-1} = \gamma^{-1}$이고 $\gamma^{-1} \in \operatorname{cl}_{A_6}(\gamma)$이다. [[character-of-inverse|역원에서의 지표]]의 (4)의 (i)에 의해 $a$와 $b$는 실수이다.

*노름.* $\psi_1 \in \operatorname{Irr}(A_6)$이므로 $\langle \psi_1, \psi_1 \rangle_{A_6} = 1$이다. $|A_6| = 360$이고, [[class-function|류함수와 그 내적]]의 (5)로 계산하면
$$
\begin{aligned}
360 &= 64 + 45 \cdot 0 + 40 \cdot 1 + 40 \cdot 1 \\
&\qquad + 90 \cdot 0 + 72a^2 + 72b^2 \\
&= 144 + 72(a^2 + b^2)
\end{aligned}
$$
이므로 $a^2 + b^2 = 3$이다. $b = 1 - a$를 넣으면 $2a^2 - 2a + 1 = 3$, 곧 $a^2 - a - 1 = 0$이다. [[character-table-of-a5|A₅ 의 지표표]]의 (2)에 의해 $a \in \{\alpha, \beta\}$이고, $\alpha + \beta = 1$이므로 $b$는 나머지 하나이다. $\alpha \ne \beta$이므로 $\psi_1$, $\psi_2$ 가운데 $\gamma$에서의 값이 $\alpha$인 것은 정확히 하나이다. 그것이 $\zeta_1$이고, $\zeta_1(\gamma) = \alpha$, $\zeta_1(\gamma') = \beta$, $\zeta_2(\gamma) = \beta$, $\zeta_2(\gamma') = \alpha$이다.

*전부이다.* 제한 정리의 (4)에 의해 $\operatorname{Irr}(A_6)$의 원소는 위의 일곱뿐이다. $\zeta_1 \ne \zeta_2$이고, 제한 정리의 (4)의 마지막 문장에 의해 서로 다른 쌍에서 나온 것은 다르므로 일곱은 서로 다르다. $d$는 $\mathcal{F}_1$에서의 값이다. 표의 값은 정수이거나 $\alpha$, $\beta$이므로 모두 실수이다.

**4의 증명.** 제한 정리의 (2)의 (ii)이다.
:::

## 예시와 반례

:::example[차원의 제곱의 합]
$$
\begin{aligned}
&1 + 25 + 25 + 81 + 100 \\
&\quad + 64 + 64 = 360
\end{aligned}
$$
이고 $|A_6| = 360$입니다. [[regular-representation-decomposition|정칙 표현의 분해]]의 (2)와 맞습니다. 그 (2)의 마지막 등식을 $\gamma$에서 확인하면 $1 + 0 + 0 - 9 + 0 + 8\alpha + 8\beta = -8 + 8 = 0$입니다.
:::

:::example[$\zeta_1$을 $A_5$로 제한하기]
$A_5$를 $6$을 고정하는 짝치환 전체로 봅니다. $A_5$의 켤레류 $\mathcal{D}_1, \dots, \mathcal{D}_5$에서 $\zeta_1$의 값은 $8$, $0$, $-1$, $\alpha$, $\beta$입니다. [[character-table-of-a5|A₅ 의 지표표]]에서 $\psi|_{A_5}$의 값은 $5$, $1$, $-1$, $0$, $0$이고 $\eta_1$의 값은 $3$, $-1$, $0$, $\alpha$, $\beta$입니다. 둘을 더하면 $\zeta_1$의 값이므로, $\zeta_1$의 제한은 $5$차원 기약 지표와 $3$차원 기약 지표의 합입니다. $\zeta_2$에서는 $\eta_1$ 대신 $\eta_2$가 나옵니다.
:::

:::counterexample[$A_6$에서 켤레가 아닌 $\gamma$와 $\gamma^2$]
$S_6$에서는 $\gamma = (1\ 2\ 3\ 4\ 5)$와 $\gamma^2 = (1\ 3\ 5\ 2\ 4)$가 순환형이 같아서 켤레입니다. $A_6$에서는 그렇지 않습니다. [[conjugacy-classes-of-s5-and-a5|S₅ 와 A₅ 의 켤레류]]의 (6)에 의해 $\gamma^2$은 $A_5$에서 $\gamma'$과 켤레이므로 $\gamma^2 \in \mathcal{F}_7$이고, $\zeta_1(\gamma) = \alpha \ne \beta = \zeta_1(\gamma^2)$입니다.
:::

:::counterexample[정수가 아닌 지표의 값]
$S_6$의 지표표의 값은 모두 정수이지만 $A_6$에서는 $\zeta_1(\gamma) = \alpha$처럼 정수가 아닌 값이 나옵니다. 정수가 아닌 값은 갈라진 지표와 갈라진 켤레류가 만나는 네 칸에만 있습니다.
:::

## 확인 질문

:::check[$A_6$의 $1$차원 지표는 몇 개인가요?]
하나입니다. $\mathcal{F}_1$에서의 값이 $1$인 것은 $\chi^{(6)}|_{A_6} = u_{A_6}$뿐이고, 기약 지표 가운데 항등원에서의 값이 $1$인 것이 $1$차원 지표입니다([[linear-characters|1차원 지표]]의 (3)).
:::

:::check[$\chi^{(5, 1)}|_{A_6}$과 $\chi^{(3^2)}|_{A_6}$은 어디서 다른가요?]
$\mathcal{F}_3$과 $\mathcal{F}_4$에서만 다릅니다. 앞의 것은 $2$, $-1$이고 뒤의 것은 $-1$, $2$입니다. 두 켤레류의 원소의 개수가 $40$으로 같으므로 내적은 $\frac{1}{360}(25 + 45 - 80 - 80 + 90) = 0$이 됩니다.
:::

:::check[$\zeta_1$의 $\gamma$에서의 값을 구할 때, 실수라는 것은 왜 확인해야 하나요?]
노름에는 $a^2$이 아니라 $a\overline{a}$가 들어갑니다. $a$가 실수여야 $a\overline{a} = a^2$이고, 그래야 $a^2 + b^2 = 3$을 얻습니다.
:::
