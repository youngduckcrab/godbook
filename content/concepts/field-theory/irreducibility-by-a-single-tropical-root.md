---
title: 열대 근이 하나인 다항식의 기약성
title_en: Irreducibility from a Single Tropical Root
aliases: [뒤마의 기약성 판정법, 아이젠슈타인 판정법의 일반화, Eisenstein–Dumas criterion, Dumas criterion]
kind: theorem
field: field-theory
msc: ["12E05", "12J25"]
level: undergrad
summary: 값매김의 값이 정수일 때, 다항식의 열대화가 열대 근을 하나만 갖고 그 근을 분수로 적은 분모가 차수와 같으면 다항식은 기약이다. 아이젠슈타인 판정법은 그 특별한 경우이다.
requires: [valuation-on-a-field, tropicalization-of-a-polynomial, tropical-polynomial-in-one-variable, irreducible-polynomial, degree-of-a-polynomial, polynomial-ring, greatest-common-divisor, coprime-divides-product, eisenstein-criterion, field]
proof: full
sources:
  - ref: einsiedler-kapranov-lind-amoebas
    loc: "2.1절, Example 2.1.3 (p.4)"
    checked: original
    note: "출처에서 쓴 것은 근의 값매김과 뉴턴 다각형의 관계이다. 이 관계로 기약성을 판정하는 진술은 표준적인 것이고, 근을 쓰지 않는 증명을 이 사이트에서 썼다."
status: reviewed
review_note: "2026-12-31 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-31
added: 2026-12-30
---

:::statement
$K$가 [[field|체]]이고 $\operatorname{val}$이 값군이 $\mathbb{Z}$에 포함되는 $K$의 [[valuation-on-a-field|값매김]]이라 하자. 기약은 [[irreducible-polynomial|기약 다항식]]의 뜻이고, $\gcd$는 [[greatest-common-divisor|최대공약수]]이다. 다음이 성립한다.

1. (판정법) $n \ge 1$이 정수이고 $f = \sum_{i=0}^{n} a_iX^i \in K[X]$이며 $a_n \ne 0$, $a_0 \ne 0$이라 하자. $h = \operatorname{val}(a_0) - \operatorname{val}(a_n)$으로 둔다. $\gcd(h, n) = 1$이고, $a_i \ne 0$인 모든 $i$에서
   $$
   \operatorname{val}(a_i) \ge \operatorname{val}(a_0) - \frac{ih}{n}
   $$
   이면 $f$는 $K$ 위에서 기약이다.
2. ([[eisenstein-criterion|아이젠슈타인 판정법]]의 조건) $p$가 소수이고, $n \ge 1$이며 $f = \sum_{i=0}^{n} a_iX^i \in \mathbb{Z}[X]$가 $p \nmid a_n$, $0 \le i \le n - 1$에서 $p \mid a_i$, $p^2 \nmid a_0$을 만족하면, $f$는 $\mathbb{Q}$와 $\operatorname{val}_p$에 대하여 (1)의 조건을 $h = 1$로 만족한다.
3. (이항식) $n \ge 1$이고 $a \in K$, $a \ne 0$이며 $\gcd(\operatorname{val}(a), n) = 1$이면 $X^n - a$는 $K$ 위에서 기약이다.
:::

:::english
Let $K$ be a field with a valuation $\operatorname{val}$ whose value group is contained in $\mathbb{Z}$.

1. (Criterion) Let $n \ge 1$ and $f = \sum_{i=0}^{n} a_iX^i \in K[X]$ with $a_n \ne 0$ and $a_0 \ne 0$, and put $h = \operatorname{val}(a_0) - \operatorname{val}(a_n)$. If $\gcd(h, n) = 1$ and $\operatorname{val}(a_i) \ge \operatorname{val}(a_0) - \frac{ih}{n}$ for all $i$ with $a_i \ne 0$, then $f$ is irreducible over $K$.
2. (Eisenstein's condition) Let $p$ be a prime, $n \ge 1$ and $f = \sum_{i=0}^{n} a_iX^i \in \mathbb{Z}[X]$ with $p \nmid a_n$, $p \mid a_i$ for $0 \le i \le n - 1$ and $p^2 \nmid a_0$. Then $f$ satisfies the condition of (1) for $\mathbb{Q}$ and $\operatorname{val}_p$ with $h = 1$.
3. (Binomials) If $n \ge 1$, $a \in K$, $a \ne 0$ and $\gcd(\operatorname{val}(a), n) = 1$, then $X^n - a$ is irreducible over $K$.
:::

## 직관

점 $(i, \operatorname{val}(a_i))$를 평면에 찍어 봅시다. 부등식은 모든 점이 $(0, \operatorname{val}(a_0))$과 $(n, \operatorname{val}(a_n))$을 잇는 선분의 위나 그 선분 위에 있다는 뜻입니다. $\gcd(h, n) = 1$은 이 선분 위의 정수점이 두 끝점뿐이라는 뜻입니다.

$f$가 두 다항식의 곱이면 이 선분은 두 인수의 선분을 이어 붙인 것이 됩니다. 두 인수의 선분도 양 끝이 정수점이므로 이은 자리가 정수점이어야 합니다. 그런데 안쪽에는 정수점이 없으니 나눌 자리가 없습니다. 눈금이 있는 곳에서만 자를 수 있는 자인데 안쪽에 눈금이 하나도 없는 셈입니다.

열대화의 말로는, 열대 근이 $\frac{h}{n}$ 하나이고 중복도가 $n$이라는 것입니다. 열대 근의 분모가 이미 차수만큼 큽니다.

## 증명

:::idea
$r = \frac{h}{n}$은 $\operatorname{trop} f$의 중복도가 $n$인 열대 근이다. $f = gk$이면 중복도가 $\deg g$와 $\deg k$로 나뉘어 꽉 찬다. $g$의 양 끝 계수의 값매김을 비교하면 $(\deg g)\,r$가 정수가 된다.
:::

:::hint
차수가 $m$인 다항식 $g$의 열대화에서 어느 실수의 중복도도 $m$을 넘지 않는다. $m$과 같으면 지수 $0$과 $m$이 모두 최솟값을 준다.
:::

:::proof
**(1)** $r = \frac{h}{n}$, $F = \operatorname{trop} f$라 하자. $a_i \ne 0$이면 가정에 의해 $\operatorname{val}(a_i) + ir \ge \operatorname{val}(a_0)$이고, $i = 0$과 $i = n$에서는 등호가 성립한다. 따라서 $F(r) = \operatorname{val}(a_0)$이고 $0$과 $n$이 최솟값을 주는 지수이므로, $r$의 중복도는 $n$이다.

$f$가 기약이 아니라고 하자. [[irreducible-polynomial|기약 다항식]]의 (2)에 의해 $f = gk$이고 $m = \deg g \ge 1$, $\deg k = n - m \ge 1$인 $g, k \in K[X]$가 있다. $\operatorname{trop} g$에서 최솟값을 주는 지수는 $0$ 이상 $m$ 이하이므로 $r$의 중복도는 $m$ 이하이고, 마찬가지로 $\operatorname{trop} k$에서 $r$의 중복도는 $n - m$ 이하이다. [[tropicalization-of-a-polynomial|다항식의 열대화]]의 (1)에 의해 두 중복도의 합은 $n$이므로, $\operatorname{trop} g$에서 $r$의 중복도는 $m$이다. 따라서 $g$의 상수항 $b_0$과 최고차계수 $b_m$은 $0$이 아니고
$$
\operatorname{val}(b_0) = \operatorname{val}(b_m) + mr
$$
이다. 값군이 $\mathbb{Z}$에 포함되므로 $mr = \frac{mh}{n}$은 정수이다. 곧 $n \mid mh$이다. $\gcd(n, h) = 1$이므로 $n \mid m$이다([[coprime-divides-product]]). $1 \le m < n$이므로 모순이다.

**(2)** $\operatorname{val}_p(a_n) = 0$이고 $\operatorname{val}_p(a_0) = 1$이므로 $h = 1$이다. $a_i \ne 0$이고 $0 \le i \le n - 1$이면 $\operatorname{val}_p(a_i) \ge 1 \ge 1 - \frac{i}{n}$이고, $i = n$이면 $\operatorname{val}_p(a_n) = 0 = 1 - \frac{n}{n}$이다. $a_0 \ne 0$인 것은 $p^2 \nmid a_0$에서 나온다.

**(3)** $a_0 = -a$, $a_n = 1$이므로 $h = \operatorname{val}(a)$이다. 다른 계수는 $0$이고, $i = 0$과 $i = n$에서 부등식은 등호로 성립한다. (1)을 쓴다.
:::

## 예시와 반례

:::example[아이젠슈타인 판정법으로는 안 되는 삼차식]
$f = X^3 + 4X + 4$를 $\mathbb{Q}$ 위에서 봅시다. 아이젠슈타인 판정법을 쓸 수 있는 소수는 $4$를 나누는 $2$뿐인데 $4 \mid 4$이므로 조건이 깨집니다. (1)에서 $p = 2$이면 $\operatorname{val}_2(4) = 2$, $h = 2$, $n = 3$이고 $\gcd(2, 3) = 1$입니다. $i = 1$에서 $2 \ge 2 - \frac{2}{3}$이므로 조건이 성립하고, $f$는 기약입니다.
:::

:::example[상수항이 제곱수인 이항식]
$X^5 - 4$에 $\operatorname{val}_2$를 쓰면 $\operatorname{val}_2(4) = 2$이고 $\gcd(2, 5) = 1$이므로 (3)에 의해 $\mathbb{Q}$ 위에서 기약입니다. $2 \mid 4$이지만 $2^2 \mid 4$이므로 아이젠슈타인 판정법은 이 다항식에 바로 쓸 수 없습니다.
:::

:::counterexample[서로소라는 조건이 빠지면 기약이 아닐 수 있는 예]
$X^2 - 4$에 $p = 2$를 쓰면 $h = 2$, $n = 2$이고 부등식은 성립하지만 $\gcd(2, 2) = 2$입니다. $X^2 - 4 = (X - 2)(X + 2)$는 기약이 아닙니다.
:::

:::counterexample[판정법의 조건이 깨져도 기약인 예]
$X^2 + 1$은 $\mathbb{Q}$ 위에서 기약이지만, 어느 소수 $p$에서도 $h = 0$이고 $\gcd(0, 2) = 2$이므로 (1)의 조건이 성립하지 않습니다. 판정법은 충분조건일 뿐입니다.
:::

## 확인 질문

:::check[h = 0 이면 판정법은 언제 쓸 수 있을까요?]
$\gcd(0, n) = n$이므로 $n = 1$일 때뿐입니다. 일차식은 언제나 기약이므로 새로 얻는 것은 없습니다.
:::

:::check[h 가 음수여도 될까요?]
됩니다. 증명에서 $h$의 부호는 쓰지 않았습니다. $4X^3 + 4X^2 + 1$은 $p = 2$에서 $h = 0 - 2 = -2$, $n = 3$입니다. $i = 2$에서 $2 \ge 0 + \frac{4}{3}$이므로 조건이 성립하고 이 다항식은 기약입니다.
:::
