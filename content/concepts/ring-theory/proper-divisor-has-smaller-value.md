---
title: 0이 아니고 가역원이 아닌 인수를 곱하면 유클리드 함수의 값이 커진다
title_en: Multiplying by a Nonunit Increases a Euclidean Function
aliases: [유클리드 함수와 가역원, 유클리드 함수의 값으로 본 가역원, Euclidean function strictly increases]
kind: theorem
field: ring-theory
msc: ["13F07"]
level: undergrad
summary: 유클리드 정역에서 0 이 아닌 a 에 가역원이 아닌 0 이 아닌 b 를 곱하면 유클리드 함수의 값이 ν(a) < ν(ab) 로 커지고, ν(ab) = ν(a) 인 것은 정확히 b 가 가역원일 때이다. 0 이 아닌 원소가 가역원인 것은 정확히 값이 ν(1) 일 때이고, 0 이 아닌 원소를 나누되 그와 연관원이 아닌 원소는 값이 더 작다.
requires: [prime-number, well-ordering-principle, ring, ring-basic-properties, ring-examples, integral-domain, field, polynomial-ring, divisibility-in-integral-domains, euclidean-domain]
proof: full
sources:
  - ref: judson-abstract-algebra
    loc: "18.2절 Factorization in Integral Domains, Euclidean Domains 소절의 정의 (p.231); 18.4절 Exercises, 연습문제 14, 15 (p.236); 18.2절, Example 18.10 (p.228–229)과 기약원의 정의 (p.228)"
    checked: original
    note: "(1), (3), (4)와 (2)의 '값이 같으면 가역원' 방향을 진술한 곳은 출처에서 찾지 못했다(책 전체 검색: 'ν\\(a\\) < ν' 0건, 'proper divisor' 0건, 'not a unit|nonunit|non-unit' 6건은 모두 기약원과 ufd 의 정의·증명, 'ν\\([a-z]+\\) [<≤] ν' 9건은 정의, Example 18.20, Theorem 18.21, 힌트 18.4.15. 18.4절 연습문제 1–20 을 처음부터 읽었다). (2)의 'b 가 가역원이면 값이 같다' 방향은 연습문제 15(p.236)를 쓴 euclidean-domain 의 (1)에서 나온다. (1)의 증명은 이 사이트가 썼다. 출처는 유클리드 정역이 ufd 라는 Corollary 18.22(p.232)를 Theorem 18.21 바로 뒤에 증명 없이 적는다. 가까운 곳으로 Example 18.10(p.228–229)은 유클리드 정역이 아닌 Z[√3 i] 에서 곱셈적인 ν(z) = a² + 3b² 를 두고, ν(z) = 1 이면 z 가 가역원이라 하며, 2 가 기약원이 아니라면 2 = zw 에서 ν(z) = ν(w) = 2 여야 한다고 따진다. 가역원이 아닌 인수의 값을 비교하는 점에서 (3), (4)와 같은 발상이지만 그 ν 는 유클리드 함수로 다루어지지 않는다. 확인 질문 '유클리드 정역에서 $0$이 아닌 $a$가 $\\nu(a) = \\nu(1)$을 만족하면 $a$는 기약원일 수 있는가?'가 쓰는 '기약원은 가역원이 아니다'는 출처의 기약원의 정의(p.228, 'A nonzero element p ∈ D that is not a unit is said to be irreducible')에 있다."
status: reviewed
review_note: "2026-12-03 자기 검토. 지휘자가 체 위의 유클리드 함수가 상수뿐이라는 것과 5.3 의 출처 검색을 확인."
added: 2026-12-03
---

:::statement
$D$가 [[euclidean-domain|유클리드 정역]]이고 $\nu$가 $D$의 유클리드 함수라 하자. 가역원과 $D^{\times}$는 [[field|가역원과 체]]의 것이고, 연관원은 [[divisibility-in-integral-domains|정역의 나누어떨어짐과 기약원]]의 것이며, 나누어떨어짐 $c \mid a$는 [[polynomial-ring|다항식환]]의 (6)의 것이다. 아래에서 $a$, $b$는 $0$이 아닌 $D$의 원소이다.

1. (가역원이 아닌 인수) $b \notin D^{\times}$이면 $\nu(a) < \nu(ab)$이다.
2. (값이 같은 경우) $\nu(ab) = \nu(a)$인 것은 정확히 $b \in D^{\times}$일 때이다.
3. (가역원의 판정) $a \in D^{\times}$인 것은 정확히 $\nu(a) = \nu(1)$일 때이다.
4. (약수의 값) $c \in D$가 $c \mid a$를 만족하고 $c$와 $a$가 연관원이 아니면 $\nu(c) < \nu(a)$이다. 특히 $a = cd$인 $c, d \in D$가 모두 가역원이 아니면 $\nu(c) < \nu(a)$이고 $\nu(d) < \nu(a)$이다.
:::

:::english
Let $D$ be a Euclidean domain and let $\nu$ be a Euclidean function on $D$. Units and $D^{\times}$ are those of the entry on units and fields, associates are those of the entry on divisibility in integral domains, and divisibility $c \mid a$ is that of item (6) of the entry on polynomial rings. Below, $a$ and $b$ are nonzero elements of $D$.

1. (A nonunit factor) If $b \notin D^{\times}$, then $\nu(a) < \nu(ab)$.
2. (Equal values) $\nu(ab) = \nu(a)$ if and only if $b \in D^{\times}$.
3. (Detecting units) $a \in D^{\times}$ if and only if $\nu(a) = \nu(1)$.
4. (Values of divisors) If $c \in D$ satisfies $c \mid a$ and $c$ and $a$ are not associates, then $\nu(c) < \nu(a)$. In particular, if $a = cd$ with $c, d \in D$ both nonunits, then $\nu(c) < \nu(a)$ and $\nu(d) < \nu(a)$.
:::

## 직관

유클리드 함수의 조건 (i)은 곱해서 값이 "작아지지 않는다"고만 말합니다. 정수에서 $\nu(n) = n^2$이면 $2$를 곱할 때 값이 네 배가 되지만, 조건 (i)만 보면 값이 그대로일 수도 있어 보입니다. 이 항목은 나머지가 있는 나눗셈, 곧 조건 (ii)가 함께 있으면 $0$이 아닌 원소에 $0$도 가역원도 아닌 원소를 곱할 때 값이 반드시 **커진다**는 것을 보입니다.

열쇠는 $a$를 $ab$로 나누는 것입니다. 나머지 $r = a - (ab)q = a(1 - bq)$는 $a$의 배수이므로 (i)에 의해 값이 $\nu(a)$ 이상이고, 나머지이므로 값이 $\nu(ab)$보다 작습니다. 나머지가 $0$이라면 $bq = 1$이어서 $b$가 가역원이 되어 버립니다. 길이가 $a$의 배수인 막대만 다루는 상황에 빗대면, 막대 $a$를 더 긴 막대 $ab$로 잴 때 남는 토막도 $a$의 배수여서 $a$보다 짧을 수 없고, 나머지이므로 $ab$보다는 짧습니다. 이 비유에서 막대의 길이가 $\nu$의 값이고, "$a$의 배수는 $a$보다 짧지 않다"가 조건 (i)이며, "남는 토막은 재는 막대보다 짧다"가 조건 (ii)입니다.

(4)는 이것을 약수의 말로 바꾼 것입니다. $0$이 아닌 $a$를 가역원이 아닌 두 원소의 곱 $cd$로 쪼개면 두 조각 모두 값이 $\nu(a)$보다 작습니다. 값은 $0$ 이상인 정수이므로, 쪼개고 또 쪼개는 일이 끝없이 계속될 수 없다는 것을 이 사실로 셀 수 있습니다.

## 증명

:::idea
$a$를 $ab$로 나눈다. 나머지가 $0$이면 $b$가 가역원이 되고, $0$이 아니면 나머지 $a(1 - bq)$에 유클리드 함수의 조건 (i)을 써서 $\nu(a) \le \nu(r) < \nu(ab)$를 얻는다.
:::

:::hint
$a = (ab)q + r$에서 $r = 0$이라 하면 $a \cdot 1 = a(bq)$입니다. 정역의 소거법칙을 쓰세요.
:::

:::hint
(3)은 (2)를 $1$과 $a$에 쓰면 됩니다.
:::

:::proof
**쓰는 사실.** 유클리드 함수의 조건 (i), (ii)는 [[euclidean-domain|유클리드 정역]]의 것이다. $D$는 정역이므로 $0$이 아닌 두 원소의 곱은 $0$이 아니고, [[integral-domain|정역]]의 (1)에 의해 $0$이 아닌 원소를 양변에서 소거할 수 있다. 정수의 순서는 [[well-ordering-principle|정렬 원리]]의 (Z5), (Z6)과 (L1)을 쓴다.

**1.** $b \notin D^{\times}$라 하자. $ab \ne 0$이므로 (ii)를 $a$와 $ab$에 쓰면 $a = (ab)q + r$이고 "$r = 0$이거나 $\nu(r) < \nu(ab)$"인 $q, r \in D$가 있다.

$r = 0$이라 하자. 그러면 $a \cdot 1 = a = (ab)q = a(bq)$이고 $a \ne 0$이므로 소거하면 $bq = 1$이다. $D$는 가환환이므로 $qb = 1$이고, $b$는 가역원이 되어 가정과 어긋난다. 따라서 $r \ne 0$이고 $\nu(r) < \nu(ab)$이다.

$r = a - (ab)q = a \cdot 1 - a(bq) = a(1 - bq)$이다([[ring-basic-properties|환의 기본 성질]]의 (4)). $1 - bq = 0$이면 같은 항목의 (1)에 의해 $r = a0 = 0$이 되므로 $1 - bq \ne 0$이다. $a \ne 0$이므로 (i)에 의해 $\nu(a) \le \nu(a(1 - bq)) = \nu(r)$이다. (Z6)에 의해 $\nu(a) < \nu(ab)$이다.

**2.** $b \in D^{\times}$이면 $ab = ba$이므로 $ab$와 $a$는 연관원이고, $ab \ne 0$, $a \ne 0$이므로 [[euclidean-domain|유클리드 정역]]의 (1)에 의해 $\nu(ab) = \nu(a)$이다. 거꾸로 $b \notin D^{\times}$이면 (1)에 의해 $\nu(a) < \nu(ab)$이므로 (L1)에 의해 $\nu(ab) = \nu(a)$가 아니다. 대우에 의해 $\nu(ab) = \nu(a)$이면 $b \in D^{\times}$이다.

**3.** $1 \ne 0$이므로 (2)를 $1$과 $a$에 쓰면, $\nu(1a) = \nu(1)$인 것은 정확히 $a \in D^{\times}$일 때이다. $1a = a$이다.

**4.** $c \mid a$이므로 $a = ce$인 $e \in D$가 있다. $c = 0$이나 $e = 0$이면 $a = 0$이 되므로([[ring-basic-properties|환의 기본 성질]]의 (1)) $c \ne 0$, $e \ne 0$이다. $e \in D^{\times}$이면 $a = ec$이므로 $a$와 $c$가 연관원이 되어 가정과 어긋난다. 따라서 $e \notin D^{\times}$이고, (1)을 $c$와 $e$에 쓰면 $\nu(c) < \nu(ce) = \nu(a)$이다.

특히 $a = cd$이고 $c$, $d$가 모두 가역원이 아니라 하자. 앞 문단처럼 $c \ne 0$, $d \ne 0$이다. $d \notin D^{\times}$이므로 (1)을 $c$와 $d$에 쓰면 $\nu(c) < \nu(cd) = \nu(a)$이다. $c \notin D^{\times}$이므로 (1)을 $d$와 $c$에 쓰면 $\nu(d) < \nu(dc) = \nu(cd) = \nu(a)$이다. $\blacksquare$
:::

## 예시와 반례

:::example[$\mathbb{Z}$에서 증명의 나눗셈을 따라가기]
[[euclidean-domain|유클리드 정역]]의 (2)의 $\nu(n) = n^2$에서 $a = 3$, $b = -2$로 둡시다. $-2$는 $\mathbb{Z}$의 가역원이 아니므로([[field|가역원과 체]]의 (2)의 (i)) (1)에 의해 $\nu(3) < \nu(-6)$이어야 하고, 실제로 $9 < 36$입니다.

증명대로 $3$을 $ab = -6$으로 나누면, 예를 들어 $3 = (-6) \cdot (-1) + (-3)$입니다. 나머지 $-3$은 $3 \cdot \bigl(1 - (-2)(-1)\bigr) = 3 \cdot (-1)$로 $a = 3$의 배수이고, $\nu(3) = 9 \le \nu(-3) = 9 < 36 = \nu(-6)$입니다. 다른 쌍 $3 = (-6) \cdot 0 + 3$에서도 나머지 $3 = 3 \cdot (1 - (-2) \cdot 0)$은 $a$의 배수입니다.
:::

:::counterexample[가역원 $-1$을 곱한 경우]
(1)에서 $b$가 가역원이 아니라는 가정을 빼면 결론이 깨집니다. $\mathbb{Z}$에서 $\nu(n) = n^2$, $a = 5$, $b = -1$로 두면 $-1$은 가역원이고 $\nu(5) = 25 = \nu(-5) = \nu(ab)$이므로 $\nu(a) < \nu(ab)$가 아닙니다. 이것은 (2)가 말하는 경우입니다.
:::

## 확인 질문

:::check[유클리드 정역에서 $0$이 아닌 $a$가 $\nu(a) = \nu(1)$을 만족하면 $a$는 기약원일 수 있는가?]
없습니다. (3)에 의해 $a$는 가역원이고, [[divisibility-in-integral-domains|정역의 나누어떨어짐과 기약원]]의 기약원의 정의는 가역원이 아닐 것을 요구합니다.
:::

:::check[유클리드 정역에서 $\nu(1) = 0$이고 $\nu(a) = 2$인 $a$를 가역원이 아닌 세 원소 $b$, $c$, $d$로 $a = (bc)d$라고 쓸 수 있는가?]
쓸 수 없습니다. 그렇게 쓸 수 있다고 합시다. $a \ne 0$이므로 $b$, $c$, $d$, $bc$는 모두 $0$이 아닙니다. (1)을 $1$과 $b$에 쓰면 $0 = \nu(1) < \nu(b)$이므로 [[prime-number]]의 (Z1)에 의해 $\nu(b) \ge 1$입니다. (1)을 $b$와 $c$에 쓰면 $\nu(b) < \nu(bc)$이므로 (Z1)에 의해 $\nu(b) + 1 \le \nu(bc)$이고, $1 \le \nu(b)$에서 [[well-ordering-principle|정렬 원리]]의 (Z7), (Z6)에 의해 $2 \le \nu(bc)$입니다. 같은 방법으로 (1)을 $bc$와 $d$에 쓰면 $3 \le \nu(a)$입니다. 이것은 $\nu(a) = 2$와 어긋납니다(정렬 원리의 (L1)).
:::
