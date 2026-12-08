---
title: 바닥 함수
title_en: Floor Function
aliases: [바닥, 최대 정수 함수, 가우스 기호, floor function, floor, greatest integer function]
kind: definition
field: number-theory
msc: ["11"]
level: undergrad
summary: 실수 x 에 대하여 x 이하인 정수 가운데 가장 큰 것을 x 의 바닥 ⌊x⌋ 로 정한다. ⌊x⌋ ≤ x < ⌊x⌋ + 1 로 바닥이 정해진다는 것, 정수를 더할 때와 순서에 대한 성질, 정수의 판정, 나눗셈 정리의 몫과의 일치, 정수가 아닌 x 에서 1/(x − ⌊x⌋) > 1 을 함께 진술한다.
requires: [function, recursion-theorem, prime-number, well-ordering-principle, even-and-odd, division-theorem, real-number-arithmetic, real-order-axioms, order-properties-of-reals, archimedean-property]
sources:
  - ref: stein-elementary-number-theory
    loc: 5.3절 Infinite Continued Fractions, 5.3.1 소절 The Continued Fraction Procedure 첫 문단 (pp.101–102); 5.3.1 소절 Example 5.3.4 (p.103); 5.3.2 소절, Theorem 5.3.10 의 증명 (p.107); 2.3절, Algorithm 2.3.11 의 4단계 (p.35); 1.1.2 소절, Algorithm 1.1.12 와 그 뒤 문단 (p.5); 1.3절 Exercises, 1.10 (p.19); 5.7절, Theorem 5.7.1 의 (⇐) 증명 (p.120)
    checked: original
    note: "출처는 5.3.1 소절 첫머리(p.101 끝–p.102)에서 실수 x 를 a0 ∈ ℤ, 0 ≤ t0 < 1 인 x = a0 + t0 으로 쓰고 a0 을 x 의 floor 라 부르며 ⌊x⌋ 로도 쓴다고 적는다. 그런 a0 이 있고 하나뿐이라는 것은 증명하지 않는다. 이 항목은 바닥을 아르키메데스 성질의 (4)가 주는 정수로 정의하므로 있음과 유일성이 그 항목에서 이미 증명되어 있다. 출처 Algorithm 2.3.11(이진법으로 쓰기)의 4단계(p.35)는 ⌊m/2⌋ 를 'the greatest integer ≤ m/2' 라 적어 쓰며(그림으로 대조했다), 이것은 (1)의 '가장 큰 정수'와 (4)의 b = 2 인 경우와 같은 대상이다. 출처 Example 5.3.4(p.103)는 e 의 연분수의 첫 항 a0 = 2 를 'the floor of 2' 라 적는데, 문맥으로 보아 e 의 바닥이다. Theorem 5.3.10 의 증명 끝(p.107)은 a_{n+1} 을 1/t_n 의 'integer part' 라 부르고 그래서 1/t_n 이하라고 적으며, 이것도 같은 바닥이고 (1)의 첫 부등식을 쓴 것이다. 1.1.2 소절의 Algorithm 1.1.12(Division Algorithm, p.5)는 b ≠ 0 일 때 0 ≤ r < |b| 이고 a = bq + r 인 q, r 을 구한다고 적고, 바로 뒤 문단은 음수를 양수로 나눌 때에도 나머지를 양수(positive)로 만들므로 학교에서 배운 나눗셈과 다를 수 있다고 적는다. 반례 '소수점 아래를 버린 −2.5' 와 확인 질문 '정수 $a = -1$을 $b = 7$로 나눈 몫과 나머지는?' 은 이것과 같은 발상이다. 1.3절 연습문제 1.10(p.19)은 a = 300, b = 17 등에 나눗셈 알고리즘을 써서 q, r 을 구하라고 하며 이 확인 질문과 같은 종류의 계산이다. Theorem 5.7.1 의 (⇐) 증명(p.120)은 Lemma 5.7.5 를 n = ⌊√p⌋ 로 쓴다."
  - ref: oi-wiki-continued-fraction-pell
    loc: "连分数, 连分数表示的求法, continued-fraction.md:74–96; 连项式 소절의 예, continued-fraction.md:377"
    checked: original
    note: "출처는 실수의 연분수 표현을 구하는 절차에서 a_k = ⌊r_k⌋ 를 쓰고(85행), 유리수 p_k/q_k 에서는 a_k = ⌊p_k/q_k⌋ 와 r_{k+1} = q_k/(p_k mod q_k) 를 적으며(93행) 이 계산이 p 와 q 의 호제법이라고 적는다(96행). 이 문서와 pell-equation.md 는 바닥 기호 ⌊ ⌋ 를 정의 없이 쓴다(검색어 lfloor, 取整, floor, 整数部分). 377행은 분수를 取整하면 연분수의 첫 항을 얻는다고 적는다. (4)는 그 '⌊p_k/q_k⌋ 와 p_k mod q_k 가 나눗셈의 몫과 나머지'라는 것을 진술한 것이다."
status: reviewed
review_note: "2026-12-08 자기 검토와 지휘자의 확인"
added: 2026-12-08
---

:::statement
실수의 계산, $-a$, $a^{-1}$, $a/b$는 [[real-number-arithmetic|실수의 계산 법칙]]의 것이고, 순서는 [[real-order-axioms|실수의 순서 공리]]와 [[order-properties-of-reals|실수의 순서의 성질]]의 것이다. (K7)에 의해 정수는 실수이고, 실수 $x$에 대하여 "$x \in \mathbb{Z}$"는 $x$가 정수라는 뜻이다.

**정의.** 실수 $x$에 대하여 [[archimedean-property|아르키메데스 성질]]의 (4)에 의해 $n - 1 \le x < n$인 정수 $n$이 정확히 하나 있고, $n - 1$은 $x$ 이하인 정수 가운데 가장 큰 것이다. 이 정수 $n - 1$을 $x$의 **바닥**(floor)이라 하고 $\lfloor x \rfloor$로 쓴다. [[recursion-theorem|재귀 정리]]의 (1)에 의해 $x$에서의 값이 $\lfloor x \rfloor$인 함수 $\mathbb{R} \to \mathbb{Z}$가 있고, 이것을 **바닥 함수**(floor function)라 한다.

다음이 성립한다. 아래에서 $x$, $y$는 실수이다.

1. (바닥의 특징) $\lfloor x \rfloor \le x < \lfloor x \rfloor + 1$이다. 정수 $m$이 $m \le x < m + 1$을 만족하면 $m = \lfloor x \rfloor$이다. 또 모든 정수 $m$에 대하여 다음이 성립한다.
   - (i) $m \le x$인 것은 정확히 $m \le \lfloor x \rfloor$일 때이다.
   - (ii) $x < m$인 것은 정확히 $\lfloor x \rfloor < m$일 때이다.
2. (정수를 더하기와 순서) 정수 $k$에 대하여 $\lfloor x + k \rfloor = \lfloor x \rfloor + k$이다. $x \le y$이면 $\lfloor x \rfloor \le \lfloor y \rfloor$이다.
3. (정수의 판정) $0 \le x - \lfloor x \rfloor < 1$이다. $x \in \mathbb{Z}$인 것은 정확히 $\lfloor x \rfloor = x$일 때이다.
4. (나눗셈의 몫) 정수 $a$와 자연수 $b$에 대하여, $a$를 $b$로 나눈 [[division-theorem|나눗셈 정리]]의 몫은 $\left\lfloor \dfrac{a}{b} \right\rfloor$이고 나머지는 $a - b\left\lfloor \dfrac{a}{b} \right\rfloor$이다.
5. (정수가 아닌 수) $x \notin \mathbb{Z}$이면 $0 < x - \lfloor x \rfloor < 1$이고 $\dfrac{1}{x - \lfloor x \rfloor} > 1$이다.
:::

:::english
Arithmetic of real numbers, $-a$, $a^{-1}$ and $a/b$ are as in the entry on the arithmetic of real numbers, and the order is as in the entries on the order axioms and the order properties of real numbers. By (K7) integers are real numbers, and for a real number $x$, "$x \in \mathbb{Z}$" means that $x$ is an integer.

**Definition.** For a real number $x$, by (4) of the Archimedean property there is exactly one integer $n$ with $n - 1 \le x < n$, and $n - 1$ is the greatest integer that is at most $x$. This integer $n - 1$ is called the **floor** of $x$ and is written $\lfloor x \rfloor$. By (1) of the recursion theorem there is a function $\mathbb{R} \to \mathbb{Z}$ whose value at $x$ is $\lfloor x \rfloor$; it is called the **floor function**.

The following hold. Below, $x$ and $y$ are real numbers.

1. (Characterization) $\lfloor x \rfloor \le x < \lfloor x \rfloor + 1$. If an integer $m$ satisfies $m \le x < m + 1$, then $m = \lfloor x \rfloor$. Moreover, for every integer $m$:
   - (i) $m \le x$ holds exactly when $m \le \lfloor x \rfloor$.
   - (ii) $x < m$ holds exactly when $\lfloor x \rfloor < m$.
2. (Adding integers, and order) For an integer $k$, $\lfloor x + k \rfloor = \lfloor x \rfloor + k$. If $x \le y$, then $\lfloor x \rfloor \le \lfloor y \rfloor$.
3. (Detecting integers) $0 \le x - \lfloor x \rfloor < 1$. Moreover, $x \in \mathbb{Z}$ holds exactly when $\lfloor x \rfloor = x$.
4. (Quotient of division) For an integer $a$ and a natural number $b$, the quotient of $a$ divided by $b$ in the division theorem is $\left\lfloor \dfrac{a}{b} \right\rfloor$, and the remainder is $a - b\left\lfloor \dfrac{a}{b} \right\rfloor$.
5. (Non-integers) If $x \notin \mathbb{Z}$, then $0 < x - \lfloor x \rfloor < 1$ and $\dfrac{1}{x - \lfloor x \rfloor} > 1$.
:::

## 직관

수직선을 길이 $1$인 칸 "$m$ 이상 $m + 1$ 미만"($m$은 정수)으로 빈틈없이 나누면, 실수 $x$는 이 칸 가운데 꼭 하나에 들어갑니다. 그 칸의 왼쪽 끝 $m$이 $x$의 바닥입니다. 층마다 바닥이 있는 건물에 비유하면, 높이 $x$에 있는 사람이 서 있는 층의 바닥 높이가 $\lfloor x \rfloor$이고, 바닥에 딱 맞게 서 있으면($x$가 정수이면) 바닥 높이가 곧 $x$입니다. 비유의 "꼭 한 층에 있다"가 (1)의 유일성이고, "바닥 높이는 서 있는 높이 이하이고 위층 바닥보다는 낮다"가 $\lfloor x \rfloor \le x < \lfloor x \rfloor + 1$입니다.

바닥은 "소수점 아래를 버린 수"와 다릅니다. 음수에서는 버리면 $0$ 쪽으로 가지만 바닥은 늘 아래(왼쪽)로 갑니다. 그래서 (4)처럼 음의 정수 $a$를 나눌 때도 나눗셈 정리의 몫, 곧 나머지를 $0$ 이상으로 만드는 몫과 맞습니다.

(5)는 $x$가 정수가 아니면 $x$에서 바닥을 뺀 수가 $0$과 $1$ 사이에 있으므로 그 역수가 $1$보다 크다는 것입니다. 그 역수에서 다시 바닥을 뗄 수 있습니다.

## 증명

:::idea
바닥은 아르키메데스 성질의 (4)가 주는 정수이므로, 성질들은 "$m \le x < m + 1$인 정수 $m$은 하나뿐이다"와 "$\lfloor x \rfloor$는 $x$ 이하인 가장 큰 정수"에서 부등식을 옮겨 얻는다.
:::

:::hint
(2)의 첫 식은 $\lfloor x \rfloor + k$가 $x + k$에 대하여 (1)의 부등식을 만족한다는 것을 보이면 된다.
:::

:::hint
(4)는 나눗셈 정리의 $a = qb + r$의 양변을 $b$로 나누어 $q \le a/b < q + 1$을 얻는다.
:::

:::proof
증명에서 쓰는 정수의 성질: (Z1)–(Z3)은 [[prime-number|소수]]의 진술에서, (Z5)–(Z8)과 (L1)–(L3)은 [[well-ordering-principle|정렬 원리]]의 진술에서 받아들이거나 증명한 것이고, 정수의 합과 차가 정수라는 것은 [[even-and-odd|짝수와 홀수]]의 진술에서 받아들인 것이다. [[order-properties-of-reals|실수의 순서의 성질]]의 (10)에 의해 정수 사이의 부등식은 정수로 읽으나 실수로 읽으나 같으므로, 아래에서는 정수와 실수가 섞인 부등식을 실수의 순서로 다룬다. 실수의 순서의 성질의 번호는 "순서 (1)의 (v)"처럼 앞에 "순서"를 붙여 짚고, 앞에 아무것도 없는 번호는 이 항목의 번호이다.

**정의가 올바른 까닭.** [[archimedean-property|아르키메데스 성질]]의 (4)는 각 실수 $x$마다 $n - 1 \le x < n$인 정수 $n$이 정확히 하나라고 진술하므로, $n - 1$은 $x$로 하나로 정해진 정수이다. [[recursion-theorem|재귀 정리]]의 (1)("조건을 만족하는 원소가 정확히 하나임이 증명되어 있을 때 그 원소를 쓰는 것")에 의해 $x$에서의 값이 $\lfloor x \rfloor$인 함수 $\mathbb{R} \to \mathbb{Z}$가 있다.

**(1)** $n$을 정의의 정수라 하면 $\lfloor x \rfloor = n - 1$이고 $n = \lfloor x \rfloor + 1$이므로 $\lfloor x \rfloor \le x < \lfloor x \rfloor + 1$이다. 정수 $m$이 $m \le x < m + 1$을 만족하면 정수 $n' = m + 1$이 $n' - 1 \le x < n'$을 만족하므로, 아르키메데스 성질의 (4)의 유일성에 의해 $n' = n$이고, (Z7)로 양변에서 $1$을 빼면 $m = n - 1 = \lfloor x \rfloor$이다.

(i) $m \le \lfloor x \rfloor$이면 $\lfloor x \rfloor \le x$와 순서 (1)의 (v)에 의해 $m \le x$이다. 거꾸로 $m \le x$이면 $m$은 $x$ 이하인 정수이고, 아르키메데스 성질의 (4)에 의해 $\lfloor x \rfloor = n - 1$은 그런 정수 가운데 가장 큰 것이므로 $m \le \lfloor x \rfloor$이다.

(ii) $x < m$이면 $\lfloor x \rfloor \le x$와 순서 (1)의 (v)에 의해 $\lfloor x \rfloor < m$이다. 거꾸로 $\lfloor x \rfloor < m$이면 (Z1)에 의해 $\lfloor x \rfloor + 1 \le m$이고, $x < \lfloor x \rfloor + 1$과 순서 (1)의 (v)에 의해 $x < m$이다.

**(2)** $k$를 정수라 하자. $\lfloor x \rfloor + k$는 정수이다. (1)의 $\lfloor x \rfloor \le x$와 $x < \lfloor x \rfloor + 1$의 양변에 $k$를 더하면 순서 (2)의 (ii)와 (K1), (K2)에 의해 $\lfloor x \rfloor + k \le x + k < (\lfloor x \rfloor + k) + 1$이다. (1)의 유일성을 실수 $x + k$와 정수 $m = \lfloor x \rfloor + k$에 쓰면 $\lfloor x + k \rfloor = \lfloor x \rfloor + k$이다.

$x \le y$라 하자. $\lfloor x \rfloor \le x \le y$이므로 순서 (1)의 (v)에 의해 $\lfloor x \rfloor \le y$이고, (1)의 (i)을 실수 $y$와 정수 $m = \lfloor x \rfloor$에 쓰면 $\lfloor x \rfloor \le \lfloor y \rfloor$이다.

**(3)** (1)의 $\lfloor x \rfloor \le x$와 순서 (3)의 (i)에 의해 $0 \le x - \lfloor x \rfloor$이다. $x < \lfloor x \rfloor + 1$의 양변에 $-\lfloor x \rfloor$를 더하면 순서 (2)의 (ii)에 의해 $x - \lfloor x \rfloor < 1$이다.

$x \in \mathbb{Z}$이면 정수 $m = x$는 $m \le x$를 만족하고, (L3)에 의해 $x < x + 1 = m + 1$이므로 (1)의 유일성에 의해 $\lfloor x \rfloor = x$이다. 거꾸로 $\lfloor x \rfloor = x$이면 $x$는 정수 $\lfloor x \rfloor$와 같으므로 $x \in \mathbb{Z}$이다.

**(4)** 나눗셈 정리에 의해 $a = qb + r$, $0 \le r < b$인 정수 $q$, $r$이 정확히 한 쌍 있다. $b$는 자연수이므로 $0 < b$이고 $b \ne 0$이며, 순서 (6)의 (i)에 의해 $0 < b^{-1}$이다. (K3), (K2)와 $b b^{-1} = 1$에 의해
$$
\frac{a}{b} = (qb + r)b^{-1} = q + \frac{r}{b}
$$
이다. $r < b$의 양변에 $b^{-1}$을 곱하면 순서 (4)의 (i)에 의해 $r/b < 1$이고, $0 \le r$의 양변에 $b^{-1}$을 곱하면 순서 (4)의 (iii)과 (K9)에 의해 $0 \le r/b$이다. 양변에 $q$를 더하면 순서 (2)의 (ii)에 의해 $q \le a/b < q + 1$이다. (1)의 유일성에 의해 $q = \lfloor a/b \rfloor$이고, $a = qb + r$의 양변에서 $qb$를 빼면 $r = a - b\lfloor a/b \rfloor$이다((K1), (Z7)).

**(5)** $x \notin \mathbb{Z}$라 하고 $s = x - \lfloor x \rfloor$로 둔다. (3)에 의해 $0 \le s < 1$이다. $s = 0$이면 (K12)의 (v)에 의해 $x = \lfloor x \rfloor$이고, 이것은 (3)에 의해 $x \in \mathbb{Z}$와 같으므로 가정에 어긋난다. 따라서 $s \ne 0$이고, $0 \le s$는 "$0 < s$ 또는 $0 = s$"이므로 $0 < s$이다. $0 < s < 1$이므로 순서 (6)의 (ii)에 의해 $1^{-1} < s^{-1}$이고, $1 \cdot 1 = 1$이므로 (K8)의 (iii)에 의해 $1^{-1} = 1$이다. 따라서 $\dfrac{1}{s} = s^{-1} > 1$이다. $\blacksquare$
:::

## 예시와 반례

:::example[13/4 와 −13/4 의 바닥]
$\dfrac{13}{4} = 3 + \dfrac{1}{4}$이고 $3 \le \dfrac{13}{4} < 4$이므로 (1)에 의해 $\left\lfloor \dfrac{13}{4} \right\rfloor = 3$입니다. (4)로 보면 $13 = 3 \cdot 4 + 1$이므로 몫이 $3$, 나머지가 $1$입니다.

$-\dfrac{13}{4} = -4 + \dfrac{3}{4}$이고 $-4 \le -\dfrac{13}{4} < -3$이므로 $\left\lfloor -\dfrac{13}{4} \right\rfloor = -4$입니다. (4)로 보면 $-13 = (-4) \cdot 4 + 3$이고 $0 \le 3 < 4$이므로 몫이 $-4$, 나머지가 $3$입니다. (5)의 수는 $-\dfrac{13}{4} - (-4) = \dfrac{3}{4}$이고 그 역수는 $\dfrac{4}{3} > 1$입니다.
:::

:::counterexample[소수점 아래를 버린 −2.5]
$-2.5$에서 소수점 아래를 버리면 $-2$이지만, $-2 \le -2.5$가 아니므로 $-2$는 $-2.5$의 바닥이 아닙니다. $-3 \le -2.5 < -2$이므로 $\lfloor -2.5 \rfloor = -3$입니다. 양수 $2.5$에서는 버린 수 $2$와 바닥 $\lfloor 2.5 \rfloor = 2$가 같으므로, 두 수가 갈라지는 것은 이 예처럼 정수가 아닌 음수에서입니다.
:::

:::counterexample[바닥과 곱셈]
(2)는 정수를 더할 때의 성질이고, 곱에는 비슷한 식이 없습니다. $x = \dfrac{1}{2}$이면 $\lfloor 2x \rfloor = \lfloor 1 \rfloor = 1$이지만 $2\lfloor x \rfloor = 2 \cdot 0 = 0$입니다. 또 정수가 아닌 수를 더할 때도 깨집니다. $x = y = \dfrac{1}{2}$이면 $\lfloor x + y \rfloor = 1$이지만 $\lfloor x \rfloor + \lfloor y \rfloor = 0$입니다.
:::

## 확인 질문

:::check[$\lfloor x \rfloor = 5$인 실수 $x$ 전체의 집합은?]
(1)에 의해 $\lfloor x \rfloor = 5$인 것은 정확히 $5 \le x < 6$일 때입니다. ($5 \le x < 6$이면 (1)의 유일성에 의해 $\lfloor x \rfloor = 5$이고, 거꾸로 $\lfloor x \rfloor = 5$이면 (1)의 첫 부등식이 $5 \le x < 6$입니다.) 곧 $\{x \in \mathbb{R} : 5 \le x < 6\}$이고, $5$는 들어가고 $6$은 들어가지 않습니다.
:::

:::check[정수 $a = -1$을 $b = 7$로 나눈 몫과 나머지는?]
$-\dfrac{1}{7}$은 $-1 \le -\dfrac{1}{7} < 0$이므로 $\left\lfloor -\dfrac{1}{7} \right\rfloor = -1$이고, (4)에 의해 몫은 $-1$, 나머지는 $-1 - 7 \cdot (-1) = 6$입니다. 실제로 $-1 = (-1) \cdot 7 + 6$이고 $0 \le 6 < 7$입니다.
:::
