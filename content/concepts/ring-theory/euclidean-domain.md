---
title: 유클리드 정역
title_en: Euclidean Domain
aliases: [유클리드 함수, Euclidean function, Euclidean valuation, 유클리드 정역의 정의]
kind: definition
field: ring-theory
msc: ["13F07"]
level: undergrad
summary: 정역 D 에서 0 이 아닌 원소에 0 이상인 정수를 주는 함수 ν 가 곱해도 값이 작아지지 않고, 0 이 아닌 b 로 나누면 나머지가 0 이거나 ν 의 값이 b 보다 작게 할 수 있으면 ν 를 유클리드 함수, D 를 유클리드 정역이라 한다. 가역원과 1 의 값은 같고 가장 작으며, 연관원의 값은 같다. 정수 ℤ(ν(n) = n²), 체 위의 다항식환(차수), 체(상수함수)가 유클리드 정역이다.
requires: [prime-number, well-ordering-principle, even-and-odd, division-theorem, real-number-arithmetic, ring, ring-basic-properties, ring-examples, integral-domain, field, divisibility-in-integral-domains, polynomial-ring, degree-of-a-polynomial, division-algorithm-for-polynomials]
proof: full
sources:
  - ref: judson-abstract-algebra
    loc: "18.2절 Factorization in Integral Domains, Euclidean Domains 소절의 정의와 Example 18.18, Example 18.19 (p.231), Example 18.20 (p.231–232); 18.4절 Exercises, 연습문제 14, 15 (p.236); 부록 B 의 힌트 18.4.15 (p.331); 1.2절 Sets and Equivalence Relations, N 의 정의 (p.4)"
    checked: original
    note: "출처(p.231)는 정역 D 와 함수 ν : D \\ {0} → N 이 두 조건, 곧 0 이 아닌 a, b 에서 ν(a) ≤ ν(ab) 이고, b ≠ 0 이면 a = bq + r 이고 r = 0 이거나 ν(r) < ν(b) 인 q, r 이 있다는 것을 만족할 때 D 를 Euclidean domain, ν 를 Euclidean valuation 이라 한다. 이 항목의 (i), (ii)는 이 두 조건이다. 출처의 N 은 1.2절(p.4)에서 {1, 2, 3, …} 으로 정한 자연수 전체인데, Example 18.19(p.231)가 유클리드 함수라 하는 차수는 0 이 아닌 상수 다항식에서 0 이어서 N 의 값이 아니다. 그래서 이 항목은 ν 의 공역을 0 이상인 정수 전체로 둔다. 'Euclidean valuation' 은 이 사이트에서 '유클리드 함수'라 부른다. Example 18.18(p.231)은 ℤ 의 절댓값이 유클리드 함수라는 것을 증명 없이 적는다. 이 항목의 (2)는 같은 발상으로 크기를 재되 절댓값 대신 제곱 n² 을 쓰고, 증명은 이 사이트가 썼다. (2)의 증명이 0 이 아닌 정수의 n² ≥ 1 을 먼저 보이고 그것으로 (i)을 얻는 것은 Example 18.20(p.231)이 Z[i] 에서 0 이 아닌 z 의 ν(z) ≥ 1 로 ν(z) ≤ ν(z)ν(w) 를 얻는 것과 같은 발상이다. Example 18.19 는 (3)이고 증명이 없다. (1)의 둘째, 셋째 문장은 연습문제 14, 15(p.236)이고, 부록 B 의 힌트 18.4.15(p.331)는 a = ub 에서 ν(b) ≤ ν(ub) ≤ ν(a) 와 그 반대 부등식을 쓰라고 하며 (1)의 증명과 같은 방법이다. 예시 '$\\mathbb{Z}$에서 몫과 나머지가 두 쌍인 나눗셈'은 Example 18.20(p.231–232)이 몫의 실수부·허수부를 가장 가까운 정수로 잡아 15/8 = 2 − 1/8 처럼 음의 나머지를 쓰는 것과 같은 발상이다."
  - ref: stacks-project-algebra
    loc: "Basic notions 절(태그 00AR), algebra.tex:50–58 와 algebra.tex:97; Examples of spectra of rings 절, Example 00EZ, algebra.tex:4880 와 Example 00F0, algebra.tex:4902, 4919; Normal rings 절, Lemma 030A 의 증명, algebra.tex:8136–8137"
    checked: original
    note: "출처는 이 절을 일부는 정의하고 일부는 기본 개념으로 보아 정의하지 않는 개념의 목록이라고 소개하고(algebra.tex:54–56), 'R is a Euclidean domain' 을 그 목록에 정의 없이 넣는다(algebra.tex:97). 같은 책은 이 항목의 (3)의 경우를 증명 없이 쓴다. Example 00EZ 는 'Since Q[x] is a Euclidean domain'(algebra.tex:4880), Example 00F0 은 k(x)[y] 가 Euclidean domain 이라고(algebra.tex:4902, 4919), Lemma 030A 의 증명은 'K[x] is a euclidean domain'(algebra.tex:8136–8137)이라고 적는다."
status: reviewed
review_note: "2026-12-03 자기 검토. 지휘자가 체 위의 유클리드 함수가 상수뿐이라는 것과 5.3 의 출처 검색을 확인."
added: 2026-12-03
---

:::statement
$D$가 [[integral-domain|정역]]이라 하자. $0$, $1$, 곱 $ab$는 [[ring|환]]의 표기이고, 가역원, 역원 $a^{-1}$, $D^{\times}$, 체는 [[field|가역원과 체]]의 것이며, 연관원은 [[divisibility-in-integral-domains|정역의 나누어떨어짐과 기약원]]의 것이다. 다항식환 $F[X]$와 상수 다항식은 [[polynomial-ring|다항식환]]의 것이고, 차수 $\deg$는 [[degree-of-a-polynomial|다항식의 차수]]의 것이다. $D - \{0\}$은 $D$에서 $0$을 뺀 차집합이다.

함수 $\nu : D - \{0\} \to \{n \in \mathbb{Z} : n \ge 0\}$이 $D$의 **유클리드 함수**(Euclidean function)인 것은 정확히 다음 두 조건이 모두 성립할 때이다.

- (i) (곱해도 작아지지 않는다) $0$이 아닌 모든 $a, b \in D$에 대하여 $\nu(a) \le \nu(ab)$이다.
- (ii) (나머지가 있는 나눗셈) 모든 $a, b \in D$에 대하여 $b \ne 0$이면, $a = bq + r$이고 "$r = 0$이거나 $\nu(r) < \nu(b)$"인 $q, r \in D$가 있다.

$D$가 **유클리드 정역**(Euclidean domain)인 것은 정확히 $D$의 유클리드 함수가 있을 때이다. $\nu(0)$은 정하지 않는다.

다음이 성립한다.

1. (가역원과 연관원) $\nu$가 $D$의 유클리드 함수라 하자. $0$이 아닌 모든 $a \in D$에서 $\nu(1) \le \nu(a)$이다. $u \in D^{\times}$이면 $\nu(u) = \nu(1)$이다. $0$이 아닌 $a, b \in D$가 연관원이면 $\nu(a) = \nu(b)$이다.
2. (정수) 환 $\mathbb{Z}$는 [[ring-examples|환의 예]]의 (1)의 것이다. $0$이 아닌 정수 $n$은 $n^2 \ge 1$을 만족하고, $0$이 아닌 정수 $n$에서 $\nu(n) = n^2$인 함수 $\nu$는 $\mathbb{Z}$의 유클리드 함수이다. 따라서 $\mathbb{Z}$는 유클리드 정역이다.
3. (체 위의 다항식환) $F$가 체이면, $F[X]$의 영이 아닌 원소 $f$에서 값이 $\deg f$인 함수는 $F[X]$의 유클리드 함수이다. 따라서 $F[X]$는 유클리드 정역이다.
4. (체) $F$가 체이고 $\nu : F - \{0\} \to \{n \in \mathbb{Z} : n \ge 0\}$이 함수이면, $\nu$가 $F$의 유클리드 함수인 것은 정확히 $0$이 아닌 모든 $a, c \in F$에서 $\nu(a) = \nu(c)$일 때이다. 따라서 체는 유클리드 정역이다.
:::

:::english
Let $D$ be an integral domain. The notation $0$, $1$ and the product $ab$ is that of the entry on rings; units, inverses $a^{-1}$, $D^{\times}$ and fields are those of the entry on units and fields, and associates are those of the entry on divisibility in integral domains. The polynomial ring $F[X]$ and constant polynomials are those of the entry on polynomial rings, and the degree $\deg$ is that of the entry on degrees of polynomials. $D - \{0\}$ is the set difference of $D$ and $\{0\}$.

A function $\nu : D - \{0\} \to \{n \in \mathbb{Z} : n \ge 0\}$ is a **Euclidean function** on $D$ if and only if both of the following conditions hold.

- (i) (Multiplying does not decrease the value) For all nonzero $a, b \in D$, $\nu(a) \le \nu(ab)$.
- (ii) (Division with remainder) For all $a, b \in D$ with $b \ne 0$, there exist $q, r \in D$ such that $a = bq + r$ and "$r = 0$ or $\nu(r) < \nu(b)$".

$D$ is a **Euclidean domain** if and only if there exists a Euclidean function on $D$. The value $\nu(0)$ is not defined.

The following hold.

1. (Units and associates) Let $\nu$ be a Euclidean function on $D$. For every nonzero $a \in D$, $\nu(1) \le \nu(a)$. If $u \in D^{\times}$, then $\nu(u) = \nu(1)$. If nonzero $a, b \in D$ are associates, then $\nu(a) = \nu(b)$.
2. (Integers) The ring $\mathbb{Z}$ is that of item (1) of the entry on examples of rings. Every nonzero integer $n$ satisfies $n^2 \ge 1$, and the function $\nu$ with $\nu(n) = n^2$ for nonzero integers $n$ is a Euclidean function on $\mathbb{Z}$. Hence $\mathbb{Z}$ is a Euclidean domain.
3. (Polynomial rings over fields) If $F$ is a field, then the function whose value at a nonzero element $f$ of $F[X]$ is $\deg f$ is a Euclidean function on $F[X]$. Hence $F[X]$ is a Euclidean domain.
4. (Fields) If $F$ is a field and $\nu : F - \{0\} \to \{n \in \mathbb{Z} : n \ge 0\}$ is a function, then $\nu$ is a Euclidean function on $F$ if and only if $\nu(a) = \nu(c)$ for all nonzero $a, c \in F$. Hence every field is a Euclidean domain.
:::

## 직관

정수의 [[division-theorem|나눗셈 정리]]와 체 위의 [[division-algorithm-for-polynomials|다항식의 나눗셈 정리]]는 생김새가 같습니다. 나누는 수 $b$로 $a$를 나누면 몫 $q$와 나머지 $r$이 나오고, 나머지는 $b$보다 "작습니다". 정수에서는 $0 \le r < b$($b > 0$일 때)로, 다항식에서는 $\deg r < \deg b$로 작다는 것을 잽니다. 유클리드 정역은 이 "크기를 재는 자" $\nu$를 따로 떼어 내, 나머지가 $0$이거나 나누는 원소보다 작아지도록 늘 나눌 수 있는 정역을 말합니다.

사탕 $a$개를 한 봉지에 $b$개씩 담는 일에 빗대면, 다 담고 남은 사탕은 한 봉지를 채우지 못합니다. 남은 것이 한 봉지보다 적다는 것이 (ii)의 "$\nu(r) < \nu(b)$"이고, 남은 것이 없는 경우가 "$r = 0$"입니다. (i)은 봉지를 여러 개 묶으면 한 봉지보다 작아지지 않는다는 것, 곧 곱하면 크기가 줄지 않는다는 것에 해당합니다.

(ii)는 몫과 나머지가 하나뿐이라고 말하지 않습니다. 정수에서 $\nu(n) = n^2$으로 재면 음의 나머지도 허락되어, 같은 나눗셈에 두 쌍의 몫과 나머지가 있을 수 있습니다(아래 첫 예시). 출처는 정수의 크기를 절댓값으로 재지만, 이 항목은 정수의 곱셈과 순서만으로 계산하려고 제곱 $n^2$을 씁니다.

## 증명

:::idea
(1)은 (i)을 두 번 쓴다. (2)는 나눗셈 정리를 쓰고, 나머지를 제곱해도 순서가 유지됨을 정수의 순서 성질로 보인다. (3)은 차수의 덧셈과 다항식의 나눗셈 정리이다. (4)는 체에서는 나머지를 늘 $0$으로 할 수 있다는 것이다.
:::

:::hint
(1)의 $\nu(u) \le \nu(1)$은 $u$와 $u^{-1}$에 (i)을 쓰면 나옵니다. (2)에서 $0 < r < b$이면 $r^2 < b^2$임을 보이려면 $r + 1 \le b$의 양변에 $r$을 곱해 보세요.
:::

:::hint
(4)에서 $\nu$가 유클리드 함수이면 $0$이 아닌 $a$, $c$에 대하여 $c = a(a^{-1}c)$이므로 (i)에서 $\nu(a) \le \nu(c)$가 나옵니다.
:::

:::proof
**쓰는 사실.** 정수의 순서는 [[prime-number]]의 (Z1)–(Z3)과 [[well-ordering-principle|정렬 원리]]의 (Z5)–(Z8), (L2), 그리고 그 진술에서 받아들인 정수의 계산 법칙을 쓴다. 정수끼리의 곱이 정수라는 것은 [[even-and-odd]]에서 받아들인 사실이다. 체가 정역이라는 것은 [[field|가역원과 체]]의 (3)이다.

**1.** $a \ne 0$이면 (i)을 $1$과 $a$에 써서 $\nu(1) \le \nu(1a) = \nu(a)$이다. $u \in D^{\times}$이면 [[field|가역원과 체]]의 (1)에 의해 $0$은 가역원이 아니므로 $u \ne 0$이고, $u^{-1} = 0$이면 [[ring-basic-properties|환의 기본 성질]]의 (1)에 의해 $uu^{-1} = u0 = 0$이 되어 $1 \ne 0$과 어긋나므로 $u^{-1} \ne 0$이다. (i)을 $u$와 $u^{-1}$에 쓰면 $\nu(u) \le \nu(uu^{-1}) = \nu(1)$이고, 앞 문장에서 $\nu(1) \le \nu(u)$이므로 (L2)에 의해 $\nu(u) = \nu(1)$이다. 이제 $0$이 아닌 $a$, $b$가 연관원이라 하자. 연관원의 정의에 의해 $a = ub$인 $u \in D^{\times}$가 있고, $u^{-1}a = u^{-1}(ub) = (u^{-1}u)b = b$이다. $u \ne 0$, $u^{-1} \ne 0$이므로 (i)과 곱셈의 교환법칙에 의해 $\nu(b) \le \nu(bu) = \nu(a)$이고 $\nu(a) \le \nu(au^{-1}) = \nu(b)$이다. (L2)에 의해 $\nu(a) = \nu(b)$이다.

**2.** [[integral-domain|정역]]의 (2)에 의해 $\mathbb{Z}$는 정역이다. 환 $\mathbb{Z}$의 곱은 정수의 곱이다.

*가. $0$이 아닌 정수 $n$은 $n^2 \ge 1$이다.* (Z5)에 의해 $n > 0$이거나 $n < 0$이다. $n > 0$이면 (Z1)에 의해 $1 \le n$이고, (Z3)을 $n > 0$과 함께 쓰면 $1 \cdot n \le n \cdot n$, 곧 $n \le n^2$이다. (Z6)에 의해 $1 \le n^2$이다. $n < 0$이면 (Z7)에 의해 양변에 $-n$을 더해 $0 < -n$이므로, 앞의 경우에 의해 $(-n)(-n) \ge 1$이고 $(-n)(-n) = n \cdot n$이다. $n^2$은 정수이고, (Z8)과 (Z6)에 의해 $0 < 1 \le n^2$이므로 $\nu$의 값은 $0$ 이상인 정수이다.

*나. 정수 $r$, $b$가 $0 < r < b$이면 $r^2 < b^2$이다.* (Z1)에 의해 $r + 1 \le b$이다. (Z3)을 $r > 0$과 함께 쓰면 $(r + 1)r \le br$, 곧 $r^2 + r \le br$이다. $0 < r$에서 (Z7)에 의해 $r^2 < r^2 + r$이므로 (Z6)에 의해 $r^2 < br$이다. 또 $r \le b$이고 $b > 0$이므로 (Z3)에 의해 $rb \le bb$이다. (Z6)에 의해 $r^2 < b^2$이다.

*(i).* $a$, $b$가 $0$이 아닌 정수이면 $ab \ne 0$이고 $(ab)^2 = a^2 b^2$이다. 가에 의해 $b^2 \ge 1$이고 $a^2 \ge 1 > 0$이므로, (Z3)을 $a^2 > 0$과 함께 쓰면 $1 \cdot a^2 \le b^2 a^2$, 곧 $\nu(a) \le \nu(ab)$이다.

*(ii).* $a$, $b$가 정수이고 $b \ne 0$이라 하자. (Z5)에 의해 $b > 0$이거나 $b < 0$이다.

- $b > 0$이면 [[division-theorem|나눗셈 정리]]에 의해 $a = qb + r$이고 $0 \le r < b$인 정수 $q$, $r$이 있고, $a = bq + r$이다. $r \ne 0$이면 $0 \le r$과 (Z5)에서 $0 < r$이므로 나에 의해 $\nu(r) = r^2 < b^2 = \nu(b)$이다.
- $b < 0$이면 (Z7)에 의해 $0 < -b$이다. 나눗셈 정리에 의해 $a = q(-b) + r$이고 $0 \le r < -b$인 정수 $q$, $r$이 있고, $a = b(-q) + r$이다. $r \ne 0$이면 나를 $-b$에 써서 $\nu(r) = r^2 < (-b)^2 = b^2 = \nu(b)$이다.

따라서 $\nu$는 $\mathbb{Z}$의 유클리드 함수이고 $\mathbb{Z}$는 유클리드 정역이다.

**3.** $F$는 정역이므로 [[degree-of-a-polynomial|다항식의 차수]]의 (6)에 의해 $F[X]$는 정역이다. 영다항식이 아닌 $f$의 차수는 차수의 정의에 의해 $0$ 이상인 정수이다. (i): $f$, $g$가 영다항식이 아니면 같은 (6)에 의해 $\deg(fg) = \deg f + \deg g$이고, $0 \le \deg g$에서 (Z7)에 의해 $\deg f \le \deg f + \deg g = \deg(fg)$이다. (ii): $g \ne 0$이면 [[division-algorithm-for-polynomials|다항식의 나눗셈 정리]]의 (2)에 의해 $f = gq + r$이고 "$r = 0$이거나 $\deg r < \deg g$"인 $q, r \in F[X]$가 있다.

**4.** $F$는 정역이다. 먼저 (ii)는 모든 함수 $\nu$에서 성립한다. $b \ne 0$이면 $b$는 가역원이므로 $q = b^{-1}a$, $r = 0$으로 두면 $bq + r = (bb^{-1})a + 0 = a$이다. 따라서 $\nu$가 유클리드 함수인 것은 정확히 (i)이 성립할 때이다.

$0$이 아닌 모든 $a$, $c$에서 $\nu(a) = \nu(c)$라 하자. $a, b \ne 0$이면 $F$가 정역이므로 $ab \ne 0$이고 $\nu(a) = \nu(ab)$이므로 (i)이 성립한다. 거꾸로 (i)이 성립한다고 하자. $a$, $c$가 $0$이 아니면 $a^{-1}c \ne 0$이다($a^{-1}c = 0$이면 환의 기본 성질의 (1)에 의해 $c = a(a^{-1}c) = a0 = 0$). $c = a(a^{-1}c)$이므로 (i)에 의해 $\nu(a) \le \nu(c)$이고, $a$와 $c$의 자리를 바꾸면 $\nu(c) \le \nu(a)$이다. (L2)에 의해 $\nu(a) = \nu(c)$이다.

$0$이 아닌 모든 원소에서 값이 $0$인 함수는 앞 문단에 의해 $F$의 유클리드 함수이므로 $F$는 유클리드 정역이다. $\blacksquare$
:::

## 예시와 반례

:::example[$\mathbb{Z}$에서 몫과 나머지가 두 쌍인 나눗셈]
(2)의 $\nu(n) = n^2$으로 $a = -9$를 $b = 5$로 나눠 봅시다. $\nu(5) = 25$입니다.

- $-9 = 5 \cdot (-2) + 1$이고 $\nu(1) = 1 < 25$입니다.
- $-9 = 5 \cdot (-1) + (-4)$이고 $\nu(-4) = 16 < 25$입니다.

두 쌍 $(q, r) = (-2, 1)$, $(-1, -4)$가 모두 (ii)를 만족하므로, (ii)의 $q$와 $r$은 하나로 정해지지 않습니다. [[division-theorem|나눗셈 정리]]가 하나뿐이라고 말하는 것은 $0 \le r < 5$인 쌍 $(-2, 1)$입니다.
:::

:::counterexample[(ii)만 만족하는 함수에서 가역원의 값]
$0$이 아닌 정수 $n$에서 $n \ne -1$이면 $\nu'(n) = n^2$, $n = -1$이면 $\nu'(-1) = 2$인 함수 $\nu'$을 생각합시다. 이 $\nu'$은 (ii)를 만족하지만 (i)을 만족하지 않고, (1)의 결론도 깨집니다.

- (ii): $b \ne 0$이라 합시다. $b = 1$이나 $b = -1$이면 $bb = 1$이므로 $a = b(ba) + 0$입니다. 그 밖의 경우 (Z5)와 (Z1)에 의해 $b \ge 2$이거나 $-b \ge 2$이고, (Z3)을 두 번 쓰고 (Z6)을 쓰면 $b^2 \ge 2 \cdot 2 = 4$이므로 $\nu'(b) = b^2 \ge 4$입니다. (2)에 의해 $a = bq + r$이고 "$r = 0$이거나 $r^2 < b^2$"인 정수 $q$, $r$이 있습니다. $r \ne 0$이고 $r \ne -1$이면 $\nu'(r) = r^2 < b^2 = \nu'(b)$이고, $r = -1$이면 $\nu'(r) = 2 < 4 \le \nu'(b)$입니다.
- (i)과 (1): $-1$은 $\mathbb{Z}$의 가역원이지만([[field|가역원과 체]]의 (2)의 (i)) $\nu'(-1) = 2 \ne 1 = \nu'(1)$입니다. $a = b = -1$에서 $\nu'(a) = 2 > 1 = \nu'(ab)$이므로 (i)이 성립하지 않습니다.

(1)의 증명은 (i)만 쓰고, 이 예는 (ii)만으로는 (1)의 결론이 나오지 않음을 보여 줍니다.
:::

## 확인 질문

:::check[체 $\mathbb{R}$에서 $\nu(1) = 0$이고 $1$이 아닌 $0$이 아닌 실수 $a$에서 $\nu(a) = 1$인 함수 $\nu$는 유클리드 함수인가?]
아닙니다. [[field|가역원과 체]]의 (4)에 의해 $\mathbb{R}$은 체이고, [[real-number-arithmetic|실수의 계산 법칙]]의 (K7)에 의해 실수 $2$는 $0$도 $1$도 아니므로 $2^{-1}$이 있습니다. $2 \cdot 2^{-1} = 1$이므로 (i)이 성립하려면 $\nu(2) \le \nu(1)$, 곧 $1 \le 0$이어야 하는데 거짓입니다. (4)에 의해서도 값이 모두 같지 않은 이 함수는 유클리드 함수가 아닙니다.
:::

:::check[체 $F$ 위의 $F[X]$에서 $\nu(f) = \deg f$일 때, $\nu(f) = \nu(1)$인 $f$는 어떤 다항식인가?]
[[degree-of-a-polynomial|다항식의 차수]]의 (2)에 의해 $1$은 $0$이 아닌 상수 다항식이므로 $\nu(1) = 0$이고, 영다항식이 아닌 $f$가 $\deg f = 0$인 것은 정확히 $f$가 $0$이 아닌 상수 다항식일 때입니다. 같은 항목의 (7)에 의해 이것들은 정확히 $F[X]$의 가역원이므로, (1)이 말하는 "가역원의 값은 $\nu(1)$"이 이 경우에는 거꾸로도 성립합니다.
:::
