---
title: 근의 값매김과 열대 근
title_en: Valuations of Roots and Tropical Roots
aliases: [근의 값매김, 뉴턴 다각형 정리, valuations of roots, Newton polygon theorem]
kind: theorem
field: algebraic-geometry
msc: ["12J25", "14T10"]
level: undergrad
summary: 일차식의 곱으로 나뉘는 다항식에서는 열대화의 열대 근이 영이 아닌 근들의 값매김과 중복도까지 같다. 그래서 근을 구하지 않고도 계수의 값매김만으로 근의 값매김을 모두 읽을 수 있다.
requires: [tropicalization-of-a-polynomial, valuation-on-a-field, tropical-semiring, tropical-polynomial-in-one-variable, fundamental-theorem-of-tropical-algebra, least-coefficient-form, algebraically-closed-field, polynomial-ring, degree-of-a-polynomial, field, mathematical-induction]
proof: full
sources:
  - ref: einsiedler-kapranov-lind-amoebas
    loc: "2.1절, Theorem 2.1.1 (p.3), Example 2.1.3 (p.4)"
    checked: original
    note: "출처는 근의 값매김이 뉴턴 다각형의 변의 기울기에 음의 부호를 붙인 것이라고 적고 다른 책을 가리킨다. 변수가 하나인 Theorem 2.1.1 이 이 사실이고, (3)의 집합의 등식에 해당한다. 이 항목은 중복도까지 넣은 진술을 열대화의 곱의 성질로 증명한다."
  - ref: maclagan-introduction-to-tropical-geometry
    loc: "2절 Tropical varieties, Definition 2.2 (p.4)"
    checked: original
    note: "열대화의 정의."
  - ref: akian-bapat-gaubert-min-plus
    loc: "2.2절, Lemma 2.11 (p.8), 3.2절, Theorem 3.1과 그 뒤의 설명 (p.13)"
    checked: original
    note: "Lemma 2.11 은 열대 근이 주어진 수들인 것을 계수의 부등식과 근이 갈리는 자리의 등식으로 나타내며, (4)의 열대 다항식 쪽 꼴이다. Theorem 3.1 은 계수가 작은 매개변수의 거듭제곱처럼 움직이는 다항식의 근의 지수가 열대 근이라는 것이고, 이 항목의 값매김 대신 점근식을 다룬다."
  - ref: brugalle-et-al-tropical-geometry
    loc: "1.4절 Relation to classical algebra, Theorem 1.4 (p.5–6)"
    checked: original
    note: "출처는 최댓값 규약이고 부호를 바꾸어 읽는다. 매개변수를 갖는 복소 다항식의 근의 로그가 열대 근으로 수렴하고 열대 근의 위수가 그리로 가는 근의 개수라고 증명 없이 적는다. (2)와 같은 내용을 극한으로 적은 것이다."
status: reviewed
review_note: "2026-12-31 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-31
added: 2026-12-30
---

:::statement
$K$가 [[field|체]]이고 $\operatorname{val}$이 $K$의 [[valuation-on-a-field|값매김]]이라 하자. $n \ge 1$이 정수이고
$$
\begin{aligned}
f &= a_n(X - z_1) \cdots (X - z_n) \\
&= \sum_{i=0}^{n} a_iX^i \in K[X]
\end{aligned}
$$
이며 $a_n \ne 0$이고 $z_1, \dots, z_n \in K$라 하자. 같은 $z_j$가 여러 번 나와도 된다. $\operatorname{trop} f$는 [[tropicalization-of-a-polynomial|다항식의 열대화]]이고 열대 근과 중복도는 [[tropical-polynomial-in-one-variable|한 변수 열대 다항식과 열대 근]]의 것이다. 다음이 성립한다.

1. (열대화의 꼴) 모든 실수 $x$에서
   $$
   \begin{aligned}
   &(\operatorname{trop} f)(x) \\
   &\quad = \operatorname{val}(a_n) \\
   &\qquad + \sum_{j=1}^{n} \min\{x, \operatorname{val}(z_j)\}
   \end{aligned}
   $$
   이다. 여기서 $z_j = 0$이면 $\min\{x, \operatorname{val}(z_j)\}$는 $x$이다.
2. (중복도) $r$가 실수이면, $z_j \ne 0$이고 $\operatorname{val}(z_j) = r$인 $j$의 개수는 $\operatorname{trop} f$에서 $r$의 중복도이다. $z_j = 0$인 $j$의 개수는 $a_i \ne 0$인 가장 작은 $i$이다.
3. (대수적으로 닫힌 체) $K$가 [[algebraically-closed-field|대수적으로 닫힌 체]]이면 차수가 $1$ 이상인 모든 다항식이 위와 같은 꼴이다. 따라서 차수가 $1$ 이상인 $g \in K[X]$에 대하여, $\operatorname{trop} g$의 열대 근의 집합은 $g$의 $0$이 아닌 근의 값매김 전체의 집합과 같다. 특히 $\operatorname{trop} g$의 열대 근은 모두 값군의 원소이다.
4. (계수의 값매김) $z_1, \dots, z_n$이 모두 $0$이 아니고 $\operatorname{val}(z_1) \le \cdots \le \operatorname{val}(z_n)$이며 $0 \le i \le n$이라 하자. $a_i \ne 0$이면
   $$
   \operatorname{val}(a_i) \ge \operatorname{val}(a_n) + \sum_{j=1}^{n-i} \operatorname{val}(z_j)
   $$
   이다. $i = 0$이거나 $i = n$이거나 $\operatorname{val}(z_{n-i}) < \operatorname{val}(z_{n-i+1})$이면 $a_i \ne 0$이고 등호가 성립한다.
:::

:::english
Let $K$ be a field with a valuation $\operatorname{val}$, let $n \ge 1$, and let $f = a_n(X - z_1) \cdots (X - z_n) = \sum_{i=0}^{n} a_iX^i \in K[X]$ with $a_n \ne 0$ and $z_1, \dots, z_n \in K$, repetitions allowed.

1. (Shape of the tropicalization) For all real $x$, $(\operatorname{trop} f)(x) = \operatorname{val}(a_n) + \sum_{j=1}^{n} \min\{x, \operatorname{val}(z_j)\}$, where $\min\{x, \operatorname{val}(z_j)\}$ means $x$ if $z_j = 0$.
2. (Multiplicities) For a real number $r$, the number of $j$ with $z_j \ne 0$ and $\operatorname{val}(z_j) = r$ is the multiplicity of $r$ in $\operatorname{trop} f$. The number of $j$ with $z_j = 0$ is the least $i$ with $a_i \ne 0$.
3. (Algebraically closed fields) If $K$ is algebraically closed, every polynomial of degree at least $1$ has the form above. Hence for $g \in K[X]$ of degree at least $1$ the set of tropical roots of $\operatorname{trop} g$ is the set of valuations of the nonzero roots of $g$. In particular all tropical roots of $\operatorname{trop} g$ lie in the value group.
4. (Valuations of coefficients) Suppose that all $z_j$ are nonzero, $\operatorname{val}(z_1) \le \cdots \le \operatorname{val}(z_n)$ and $0 \le i \le n$. If $a_i \ne 0$, then $\operatorname{val}(a_i) \ge \operatorname{val}(a_n) + \sum_{j=1}^{n-i} \operatorname{val}(z_j)$. If $i = 0$, or $i = n$, or $\operatorname{val}(z_{n-i}) < \operatorname{val}(z_{n-i+1})$, then $a_i \ne 0$ and equality holds.
:::

## 직관

계수와 근은 서로를 정하지만, 계수에서 근을 구하는 일은 어렵습니다. 그런데 근의 크기만 알고 싶다면 계수의 크기만으로 충분합니다. 열대화 $\operatorname{trop} f$의 그래프를 그리고 꺾이는 자리를 읽으면 그것이 근들의 값매김이고, 기울기가 얼마나 줄어드는지가 그 값매김을 갖는 근의 개수입니다.

사람을 직접 보지 않고 발자국만으로 몇 명이 어떤 보폭으로 지나갔는지 알아내는 것과 비슷합니다. 발자국이 알려 주지 않는 것도 있습니다. 값매김이 같은 두 근은 구별되지 않습니다.

(4)는 같은 것을 계수 쪽에서 적은 것입니다. 점 $(i, \operatorname{val}(a_i))$를 평면에 찍으면 모두 어떤 꺾은선의 위나 그 선 위에 있고, 꺾이는 곳에서는 선 위에 있습니다. 이 꺾은선이 [[least-coefficient-form|최소 계수 꼴과 뉴턴 다각형]]의 (4)에서 본 뉴턴 다각형의 아래 경계이고, 변의 기울기는 근의 값매김에 음의 부호를 붙인 것입니다. (1)의 오른쪽은 [[fundamental-theorem-of-tropical-algebra|열대 대수학의 기본정리]]의 인수분해와 같은 꼴입니다.

## 증명

:::idea
일차식 $X - z$의 열대화는 $\min\{x, \operatorname{val}(z)\}$이다. 곱의 열대화가 함수로서 합이 된다는 것을 $n$번 쓰면 (1)이고, 중복도도 더해지므로 (2)가 나온다.
:::

:::hint
$z \ne 0$이면 $X - z$의 열대 근은 $\operatorname{val}(z)$ 하나이고 중복도는 $1$이다. $z = 0$이면 $X$의 열대 근은 없다.
:::

:::hint
(4)에서는 $x = \operatorname{val}(z_{n-i})$를 (1)에 넣어 $\operatorname{val}(a_i) + ix \ge (\operatorname{trop} f)(x)$와 견주라.
:::

:::proof
$F = \operatorname{trop} f$, $r_j = \operatorname{val}(z_j)$($z_j \ne 0$일 때)로 쓴다.

**(1)** 상수 다항식 $a_n$의 열대화는 값이 $\operatorname{val}(a_n)$인 상수함수이다. $z \ne 0$이면 $\operatorname{val}(-z) = \operatorname{val}(z)$이므로 $X - z$의 열대화는 $\min\{\operatorname{val}(z), x\}$이고, $X$의 열대화는 $x$이다. [[tropicalization-of-a-polynomial|다항식의 열대화]]의 (1)을 써서 인수의 개수에 대한 [[mathematical-induction|귀납법]]으로 모두 더하면 된다.

**(2)** 상수 다항식과 $X$의 열대화에는 지수가 하나뿐이므로 열대 근이 없다. $z \ne 0$이면 $X - z$의 열대화는 지수가 $0$과 $1$이고, 열대 근은 $\operatorname{val}(z)$ 하나이며 중복도는 $1$이다. 다항식의 열대화의 (1)에 의해 곱의 중복도는 인수들의 중복도의 합이므로, $r$의 중복도는 $z_j \ne 0$이고 $\operatorname{val}(z_j) = r$인 $j$의 개수이다. $z_j = 0$인 $j$의 개수를 $k$라 하면 $f = X^kh$이고 $h$의 상수항은 $a_n$과 $0$이 아닌 $-z_j$들의 곱이므로 $0$이 아니다. 따라서 $a_i \ne 0$인 가장 작은 $i$는 $k$이다.

**(3)** 대수적으로 닫힌 체 위의 차수가 $1$ 이상인 다항식은 일차식의 곱의 상수배이다([[algebraically-closed-field|대수적으로 닫힌 체]]의 (1)의 (나)). 그 $z_j$들이 정확히 근이므로 (2)에서 나온다.

**(4)** $r_1 \le \cdots \le r_n$이다. $a_i \ne 0$이면 모든 실수 $x$에서 $\operatorname{val}(a_i) + ix \ge F(x)$이다. $i < n$이면 $x = r_{n-i}$를 넣는다. $j \le n - i$이면 $\min\{x, r_j\} = r_j$이고 $j > n - i$이면 $\min\{x, r_j\} = x$이므로 (1)에 의해
$$
F(x) = \operatorname{val}(a_n) + \sum_{j=1}^{n-i} r_j + ix
$$
이고 부등식을 얻는다. $i = n$이면 양변이 같다.

등호를 보자. $i = n$이면 분명하다. $i = 0$이면 실수 $x > r_n$을, $0 < i < n$이고 $r_{n-i} < r_{n-i+1}$이면 $r_{n-i} < x < r_{n-i+1}$인 실수 $x$를 잡는다. (2)에 의해 $x$는 열대 근이 아니므로 $A_F(x)$의 원소는 하나이다. 그것을 $k$라 하자. $x$에 가까운 $y$에서 (1)에 의해 $F(y) = \operatorname{val}(a_n) + \sum_{j=1}^{n-i} r_j + iy$이고, 한 변수 열대 다항식 항목의 (3)의 (i)에 의해 $F(y) = F(x) + k(y - x)$이다. 따라서 $k = i$이다. 곧 $a_i \ne 0$이고 $\operatorname{val}(a_i) + ix = F(x)$이며, 이것이 등호이다.
:::

## 예시와 반례

:::example[근을 구하지 않고 읽기]
$\mathbb{Q}$에 $\operatorname{val}_5$를 주고 $f = X^3 - 88X^2 + 1005X - 2250$이라 합시다. $2250 = 2 \cdot 3^2 \cdot 5^3$이고 $1005 = 5 \cdot 201$이므로 열대화는 $\min\{3, 1 + x, 2x, 3x\}$입니다. 열대 근은 $0$, $1$, $2$이고 중복도는 모두 $1$입니다. 따라서 $f$가 $\mathbb{Q}$에서 일차식의 곱으로 나뉜다면 세 근의 값매김은 $0$, $1$, $2$입니다. 실제로 $f = (X - 3)(X - 10)(X - 75)$입니다.
:::

:::example[근이 0 인 경우]
$\mathbb{Q}$에 $\operatorname{val}_2$를 주고 $f = X^2(X - 2)$라 하면 $a_i \ne 0$인 가장 작은 $i$는 $2$이고, $z_j = 0$인 $j$도 둘입니다. 열대화는 $\min\{1 + 2x, 3x\} = 2x + \min\{1, x\}$이고, 열대 근은 $1$ 하나입니다. $0$은 열대 근으로 나타나지 않습니다.
:::

:::counterexample[일차식의 곱으로 나뉘지 않으면 열대 근이 근의 값매김이 아닐 수 있는 예]
$\mathbb{Q}$에 $\operatorname{val}_3$을 주면 $X^2 + 1$의 열대화는 $\min\{0, 2x\}$이고 열대 근은 $0$, 중복도는 $2$입니다. 그러나 $X^2 + 1$은 유리수인 근을 갖지 않습니다. $f$가 $K$에서 일차식의 곱으로 나뉜다는 가정이 (2)에 쓰입니다.
:::

## 확인 질문

:::check[근의 값매김을 모두 더하면 계수로 어떻게 나타날까요?]
근이 모두 $0$이 아니면 (4)에서 $i = 0$일 때 $\operatorname{val}(a_0) - \operatorname{val}(a_n)$입니다. $a_0 = (-1)^na_nz_1 \cdots z_n$의 값매김을 바로 계산한 것과 같습니다.
:::

:::check[서로 다른 두 다항식의 열대화가 같으면 두 다항식의 근도 같을까요?]
아닙니다. $\operatorname{val}_2$에서 $X - 2$와 $X - 6$의 열대화는 모두 $\min\{1, x\}$이지만 근은 $2$와 $6$입니다. 열대화는 근의 값매김만 정합니다.
:::
