---
title: 왼쪽 유한 길이인 환과 가군
title_en: Rings of Finite Left Length and Their Modules
aliases: [왼쪽 유한 길이인 환, 멱등원 들어올리기, 유한생성 가군의 반단순 판정, 한쪽 역원과 역원, ring of finite left length, lifting idempotents, Dedekind-finite]
kind: theorem
field: ring-theory
msc: ["16P20", "16N20"]
level: undergrad
summary: 환이 왼쪽 가군으로 유한 길이이면 유한생성 가군은 모두 유한 길이이고, 그런 가군이 반단순인 것은 근기의 작용이 0일 때이다. 멱영 아이디얼로 나눈 몫환의 멱등원은 원래 환의 멱등원으로 들어올려지고, 한쪽 역원은 역원이 된다.
requires: [ring, center-and-opposite-ring, division-ring, matrix-ring-over-a-ring, direct-product-of-rings, quotient-ring, jacobson-radical, radical-and-simple-modules, rings-with-the-minimal-condition, left-module, homomorphism-of-left-modules, direct-sum-of-left-modules, endomorphism-ring-of-a-left-module, composition-series-of-a-left-module, semisimple-module, semisimple-ring, artin-wedderburn-theorem]
proof: full
sources:
  - ref: etingof-introduction-to-representation-theory
    loc: "2.5절, Theorem 2.12, p.26; 7.2절, Proposition 7.3, p.106–107"
    checked: original
    note: "유한차원 대수를 근기로 나눈 몫이 기약 표현의 자기준동형 대수의 직합이라는 정리이다. (3)은 이것을 왼쪽 유한 길이인 환으로 넓힌 꼴이고, 여기서는 아르틴–웨더번 정리에서 얻는다. Proposition 7.3 은 멱영 아이디얼에 대한 몫환의 멱등원이 올라간다는 것과, 올린 것이 1 + I 의 원소에 의한 켤레를 빼면 하나라는 것이다. 앞부분이 (4)이다. 출처는 I² = 0 인 경우를 먼저 풀고 귀납하며, 이 항목은 식 하나를 되풀이한다."
  - ref: mathlib4-noncommutative-algebra
    loc: "Mathlib/RingTheory/Artinian/Module.lean:644"
    checked: original
    note: "근기가 멱영이고 근기로 나눈 몫환이 반단순환이라는 성질이다. (1)–(3)의 바탕이 되고, (4)를 근기에 쓸 수 있게 한다."
  - ref: bresar-shulman-frobenius-theorem
    loc: "4절 앞부분, p.6; Example 4.10, p.10"
    checked: original
    note: "Example 4.10 은 b 를 3b² − 2b³ 으로 바꾸면 b² − b 가 그 제곱의 배수로 바뀐다는 계산을 되풀이하여 멱등원을 올린다. (4)의 증명과 같은 식이고 같은 논법이다. 출처는 모든 원소가 멱영인 아이디얼에서 말한다. 4절 앞부분에는 다항식환을 X² − X 로 나눈 몫의 멱등원 X + I 가 올라가지 않는다는 예가 있으며, 반례 '멱영이 아닌 아이디얼에서는 멱등원이 올라가지 않을 수 있다'와 같은 발상이다."
  - ref: coquand-lombardi-neuwirth-central-simple-algebras
    loc: "Lemma 1.3, p.5"
    checked: original
    note: "유한차원 대수에서 오른쪽 역원을 갖는 원소가 가역이라는 것을 곱하는 사상의 단사와 전사로 증명한다. (5)는 차원 대신 길이를 세는 같은 발상이다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
$R$이 단위원 $1 \ne 0$을 갖는 [[ring|환]]이라 하자. [[left-module|왼쪽 가군]]의 유한생성, [[homomorphism-of-left-modules|왼쪽 가군의 준동형]], [[endomorphism-ring-of-a-left-module|자기준동형환]] $\operatorname{End}_R$, [[semisimple-module|반단순가군]]을 쓴다. 유한 길이와 중복도 $[M : S]$는 [[composition-series-of-a-left-module|왼쪽 가군의 조성열과 조르당–횔더 정리]]의 것이고, 멱영 아이디얼은 [[rings-with-the-minimal-condition|극소 조건과 근기]]의 것, 멱등원과 반대환은 [[center-and-opposite-ring|환의 중심과 중심화, 반대환]]의 것이다. $J = \operatorname{Jac}(R)$은 [[jacobson-radical|제이컵슨 근기]]이다.

(4)를 뺀 나머지에서는 왼쪽 $R$-가군 $R$이 유한 길이라고 하자. 이때 $R$은 왼쪽 $R$-가군으로 극대 조건과 극소 조건을 모두 가지므로, 극소 조건과 근기 항목의 (1)–(5)가 모두 성립한다.

1. (유한생성과 유한 길이) 왼쪽 $R$-가군 $M$이 유한생성인 것은 정확히 유한 길이일 때이다. 따라서 유한생성 왼쪽 $R$-가군의 부분가군은 유한생성이다.
2. (반단순가군의 판정) $M$이 유한생성 왼쪽 $R$-가군이라 하자.
   - (i) $M$이 반단순가군인 것은 정확히 $JM = \{0\}$일 때이다.
   - (ii) $M/JM$은 반단순가군이다. $N$이 $M$의 부분가군이면, $M/N$이 반단순가군인 것은 정확히 $JM \subseteq N$일 때이다.
3. (근기로 나눈 몫환) $S_1, \dots, S_r$이 어느 둘도 동형이 아닌 단순 왼쪽 $R$-가군이고 모든 단순 왼쪽 $R$-가군이 이 가운데 하나와 동형이라 하자. $n_i = [R/J : S_i]$, $D_i = \operatorname{End}_R(S_i)^{\mathrm{op}}$라 하면 $n_i \ge 1$이고 $D_i$는 [[division-ring|나눗셈환]]이며
   $$
   R/J \cong \prod_{i=1}^{r} M_{n_i \times n_i}(D_i)
   $$
   이다. 오른쪽은 [[matrix-ring-over-a-ring|환 위의 행렬환]]의 [[direct-product-of-rings|직곱]]이다.
4. (멱등원 들어올리기) $R$이 유한 길이라고 가정하지 않는다. $I$가 $R$의 멱영인 양쪽 아이디얼이고 $a \in R$이 $a^2 - a \in I$를 만족하면, $e^2 = e$이고 $e - a \in I$인 $e \in R$이 있다. 곧 [[quotient-ring|몫환]] $R/I$의 모든 멱등원은 $R$의 어떤 멱등원 $e$에 대하여 $e + I$이다. $R$이 왼쪽 가군으로 극소 조건을 가지면 $I = J$에 쓸 수 있다.
5. (한쪽 역원) $x, y \in R$이고 $xy = 1$이면 $yx = 1$이다. 따라서 $R$의 원소는 왼쪽 역원이나 오른쪽 역원을 가지면 가역원이다.
:::

:::english
Let $R$ be a ring with identity $1 \ne 0$. We use finite generation for left modules, homomorphisms of left modules, endomorphism rings $\operatorname{End}_R$, and semisimple modules. Finite length and the multiplicity $[M : S]$ are those of the entry on composition series of a left module, nilpotent ideals are those of the entry on the minimal condition and the radical, and idempotents and the opposite ring are those of the entry on the center and the opposite ring. $J = \operatorname{Jac}(R)$ is the Jacobson radical.

Except in (4), suppose that the left $R$-module $R$ has finite length. Then $R$ satisfies both the maximal and the minimal condition as a left $R$-module, so (1)–(5) of the entry on the minimal condition and the radical all hold.

1. (Finite generation and finite length) A left $R$-module $M$ is finitely generated exactly when it has finite length. Hence submodules of finitely generated left $R$-modules are finitely generated.
2. (Criterion for semisimple modules) Let $M$ be a finitely generated left $R$-module.
   - (i) $M$ is semisimple exactly when $JM = \{0\}$.
   - (ii) $M/JM$ is semisimple. If $N$ is a submodule of $M$, then $M/N$ is semisimple exactly when $JM \subseteq N$.
3. (The quotient by the radical) Let $S_1, \dots, S_r$ be simple left $R$-modules, no two of them isomorphic, such that every simple left $R$-module is isomorphic to one of them. Put $n_i = [R/J : S_i]$ and $D_i = \operatorname{End}_R(S_i)^{\mathrm{op}}$. Then $n_i \ge 1$, $D_i$ is a division ring, and
   $$
   R/J \cong \prod_{i=1}^{r} M_{n_i \times n_i}(D_i).
   $$
   The right-hand side is a direct product of matrix rings.
4. (Lifting idempotents) Here $R$ is not assumed to have finite length. If $I$ is a nilpotent two-sided ideal of $R$ and $a \in R$ satisfies $a^2 - a \in I$, then there is $e \in R$ with $e^2 = e$ and $e - a \in I$. In other words, every idempotent of the quotient ring $R/I$ is $e + I$ for some idempotent $e$ of $R$. If $R$ satisfies the minimal condition as a left module, this applies to $I = J$.
5. (One-sided inverses) If $x, y \in R$ and $xy = 1$, then $yx = 1$. Hence an element of $R$ with a left inverse or a right inverse is a unit.
:::

## 직관

왼쪽 가군으로 유한 길이인 환에서는 유한생성 가군도 모두 유한 길이입니다. 체 위의 유한생성 벡터공간이 유한차원인 것과 같은 상황입니다. 다만 $k$ 위의 차원 대신 조성열의 길이를 셉니다. (5)도 이 셈에서 나옵니다. 길이가 유한하면 자기 자신으로 가는 전사 준동형은 단사입니다. 유한차원 공간의 선형사상과 같습니다.

반단순이 아닌 환을 다루는 방법은 $R/J$에서 얻은 것을 $R$로 끌어올리는 것입니다. (2)와 (3)은 $R/J$에서 보이는 것을 적었고, (4)는 $R/J$의 멱등원을 $R$로 올립니다. $a^2$과 $a$의 차이가 $J$에 속하는 $a$를 조금씩 고쳐 차이를 $J^2$, $J^4$, $J^8$, …로 보냅니다. $J$가 멱영이므로 몇 번 만에 차이가 $0$이 됩니다. 방정식 $t^2 - t = 0$의 근사해를 고쳐 가는 뉴턴의 방법과 닮았습니다.

## 증명

:::idea
(4)에서는 $a$를 $3a^2 - 2a^3$으로 바꾸면 $a^2 - a$가 그 제곱의 배수로 바뀐다. (5)에서는 $r$을 $ry$로 보내는 준동형 $R \to R$의 길이를 센다.
:::

:::hint
$z = a^2 - a$, $b = 3a^2 - 2a^3$이라 하고 $b - a$와 $b^2 - b$를 $z$로 나타내 보라. $a$와 $z$는 교환한다.
:::

:::proof
**1의 증명.** $M$이 유한 길이이면 [[composition-series-of-a-left-module|왼쪽 가군의 조성열과 조르당–횔더 정리]]의 (4)의 (i)과 (iii)에 의해 $M$과 그 부분가군은 유한생성이다. $M = Rx_1 + \cdots + Rx_n$이라 하자. $(r_1, \dots, r_n)$을 $r_1x_1 + \cdots + r_nx_n$으로 보내는 함수는 [[direct-sum-of-left-modules|왼쪽 가군의 유한 직합]]의 (1)의 (ii)에 의해 전사 $R$-준동형 $R^n \to M$이다. 조성열 항목의 (3)의 (iii)에 의해 $R^n$은 유한 길이이고, 같은 항목의 (3)의 (i)에 의해 그 몫가군과 동형인 $M$도 유한 길이이다.

**2의 증명.** (i) $M$이 반단순가군이면 [[radical-and-simple-modules|근기와 단순가군, 나카야마 보조정리]]의 (5)의 (i)에 의해 $JM = \{0\}$이다. $JM = \{0\}$이면 $M$은 유한생성 왼쪽 $R/J$-가군이다. [[rings-with-the-minimal-condition|극소 조건과 근기]]의 (2)와 [[semisimple-ring|반단순환]]의 (1)에 의해 $M$은 반단순 왼쪽 $R/J$-가군이고, [[semisimple-module|반단순가군]]의 (4)에 의해 왼쪽 $R$-가군으로도 그렇다.

(ii) $M/N$은 유한생성이고, $J(M/N) = \{0\}$인 것은 $JM \subseteq N$이라는 것이다. (i)을 $M/N$에 쓰면 둘째 문장이 나오고, $N = JM$으로 두면 첫 문장이 나온다.

**3의 증명.** 극소 조건과 근기 항목의 (4)의 (i)에 의해 $S_1, \dots, S_r$은 왼쪽 $R/J$-가군으로 보아 단순 왼쪽 $R/J$-가군의 종류를 하나씩 모두 담는다. $R/J$는 반단순환이므로 [[artin-wedderburn-theorem|아르틴–웨더번 정리]]의 (2)를 쓴다. 조성열 항목의 (1)의 (iii)에 의해 $R/J$의 조성열은 왼쪽 $R$-가군으로 보나 왼쪽 $R/J$-가군으로 보나 같으므로 중복도가 같고, 왼쪽 가군의 준동형의 (7)에 의해 $\operatorname{End}_{R/J}(S_i) = \operatorname{End}_R(S_i)$이다.

**4의 증명.** $I$의 원소 $n$개의 곱이 모두 $0$이라 하자. $a \in R$에 대하여 $z = a^2 - a$, $b = 3a^2 - 2a^3$이라 하자. 모두 $a$의 식이므로 서로 교환하고
$$
\begin{aligned}
b - a &= (1 - 2a)(a^2 - a) \\
&= (1 - 2a)z, \\
b^2 - b &= a^2(3 - 2a) \\
&\quad \cdot \bigl(-(1 - a)^2(1 + 2a)\bigr) \\
&= -z^2(3 + 4a - 4a^2) \\
&= z^2(4z - 3)
\end{aligned}
$$
이다. $a_0 = a$, $a_{j+1} = 3a_j^2 - 2a_j^3$으로 정하고 $z_j = a_j^2 - a_j$라 하자. $z_0 \in I$이고, 위의 식에 의해 $z_j$는 $z_0^{2^j}$에 $R$의 원소를 곱한 것이며 $a_{j+1} - a_j$는 $z_j$에 $R$의 원소를 곱한 것이다. 따라서 모든 $j$에서 $a_j - a \in I$이다. $2^n \ge n$이므로 $z_n = 0$이다. $e = a_n$이면 $e^2 = e$이고 $e - a \in I$이다.

$R/I$의 멱등원 $a + I$는 $a^2 - a \in I$라는 것이므로 둘째 문장이 나온다. 마지막 문장은 극소 조건과 근기 항목의 (1)의 (i)이다.

**5의 증명.** $xy = 1$이라 하고, $r$을 $ry$로 보내는 함수를 $\rho : R \to R$라 하자. $\rho$는 왼쪽 $R$-가군의 준동형이고, 모든 $r$에서 $\rho(rx) = rxy = r$이므로 전사이다. $R$이 유한 길이이므로 조성열 항목의 (3)의 (iv)에 의해 $\rho$는 단사이다. $\rho(yx - 1) = y(xy) - y = 0$이므로 $yx = 1$이다.
:::

## 예시와 반례

:::example[$\mathbb{Z}_{100}$의 멱등원을 $\mathbb{Z}_{10}$에서 올리기]
$I = \{[0], [10], \dots, [90]\}$은 $\mathbb{Z}_{100}$의 아이디얼이고 $I^2 = \{[0]\}$이며 몫은 $\mathbb{Z}_{10}$과 동형입니다. $\mathbb{Z}_{10}$에서 $[5]$는 멱등원입니다. $a = 5$이면 $3a^2 - 2a^3 = 75 - 250 = -175$이고, $100$을 법으로 $25$와 같습니다. $25^2 = 625$이므로 $[25]$는 $\mathbb{Z}_{100}$의 멱등원입니다. $a = 6$이면 $108 - 432 = -324$이고 $100$을 법으로 $76$과 같습니다. $76^2 = 5776$이므로 $[76]$도 멱등원입니다.
:::

:::counterexample[멱영이 아닌 아이디얼에서는 멱등원이 올라가지 않을 수 있다]
$\mathbb{Z}$의 아이디얼 $6\mathbb{Z}$에서 $3^2 - 3 = 6 \in 6\mathbb{Z}$이므로 $3 + 6\mathbb{Z}$는 멱등원입니다. 그러나 $\mathbb{Z}$의 멱등원은 $0$과 $1$뿐이고 어느 것도 $6$을 법으로 $3$과 같지 않습니다.
:::

:::counterexample[유한 길이가 아니면 한쪽 역원만 있을 수 있다]
$V$를 실수의 수열 $(a_1, a_2, a_3, \dots)$ 전체의 공간이라 하고, $V$에서 $V$로의 선형사상 전체의 환을 생각합시다. $y$는 수열을 $(0, a_1, a_2, \dots)$로 밀고 $x$는 $(a_2, a_3, \dots)$로 당깁니다. $xy$는 항등함수이지만 $yx$는 첫 항을 $0$으로 바꾸므로 항등함수가 아닙니다. (5)에 의해 이 환은 왼쪽 가군으로 유한 길이가 아닙니다.
:::

## 확인 질문

:::check[$R/J$의 멱등원이 $0$과 $1$뿐이면 $R$의 멱등원은 무엇인가?]
$0$과 $1$뿐입니다. $e$가 $R$의 멱등원이면 $e \in J$이거나 $1 - e \in J$입니다. $e \in J$이면 $1 - e$는 가역원이고 $(1 - e)e = 0$이므로 $e = 0$입니다. $1 - e$도 멱등원이므로 둘째 경우에는 $e = 1$입니다. 이 답에는 유한 길이를 쓰지 않았습니다.
:::

:::check[$\mathbb{Z}_8$-가군 $\mathbb{Z}_8$에서 몫이 반단순가군인 부분가군은 어떤 것들인가?]
$J = \{[0], [2], [4], [6]\}$을 포함하는 부분가군, 곧 $J$와 $\mathbb{Z}_8$입니다. (2)의 (ii)에서 $JM = J$이기 때문입니다.
:::
