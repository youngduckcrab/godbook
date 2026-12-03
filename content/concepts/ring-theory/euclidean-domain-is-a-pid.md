---
title: 유클리드 정역은 주 아이디얼 정역이다
title_en: Every Euclidean Domain Is a Principal Ideal Domain
aliases: [유클리드 정역의 아이디얼, Euclidean domain is a PID, ED implies PID]
kind: theorem
field: ring-theory
msc: ["13F07", "13F10"]
level: undergrad
summary: 유클리드 정역에서 0 이 아닌 아이디얼 I 의 0 이 아닌 원소 b 가 I 를 생성하는 것은 정확히 유클리드 함수의 값 ν(b) 가 I 의 0 이 아닌 원소들의 값 가운데 가장 작을 때이고, 그런 b 는 늘 있다. 따라서 유클리드 정역은 주 아이디얼 정역이고, 그 기약원은 소원이다.
requires: [well-ordering-principle, ring, ring-basic-properties, ring-examples, integral-domain, field, ideal, polynomial-ring, divisibility-in-integral-domains, degree-of-a-polynomial, principal-ideal-domain, euclidean-domain]
proof: full
sources:
  - ref: judson-abstract-algebra
    loc: "18.2절 Factorization in Integral Domains, Euclidean Domains 소절, Theorem 18.21 (p.232); 16.3절 Ring Homomorphisms and Ideals, Theorem 16.25 (p.196); 17.3절 Irreducible Polynomials, Ideals in F[x] 소절, Theorem 17.20 (p.218); 2.2절 The Division Algorithm, Theorem 2.10 (p.20–21); 17.2절 The Division Algorithm, Proposition 17.10 (p.214); 18.2절 Factorization in Integral Domains, Principal Ideal Domains 소절, Lemma 18.11 (p.229)"
    checked: original
    note: "Theorem 18.21(p.232)은 유클리드 정역이 pid 라는 것이고, 증명은 nontrivial ideal I 에서 ν(b) 가 가장 작은 0 이 아닌 b 를 잡고, I 의 원소 a 를 b 로 나눈 나머지 r = a − bq 가 I 에 있으므로 b 의 최소성에 의해 r = 0 이라 하여 a = bq, I = ⟨b⟩ 를 얻는다. 이 항목의 (1)의 '거꾸로' 부분과 (2)는 이 증명과 같다. 출처는 I = {0} 인 경우를 따로 적지 않고, ⟨b⟩ ⊆ I 쪽을 적지 않는다. (1)의 '정확히 ~일 때' 가운데 생성원의 값이 가장 작다는 방향은 이 사이트가 덧붙여 증명했다. 출처의 Theorem 16.25(p.196)는 ℤ 의 모든 아이디얼이 주 아이디얼이라는 것을 I 에 든 가장 작은 양의 정수로, Theorem 17.20(p.218)은 F[x] 의 경우를 차수가 가장 작은 0 이 아닌 다항식으로 증명하며, 둘 다 이 항목의 증명과 같은 방법이다. 예시 '$\\mathbb{Z}$의 아이디얼 $12\\mathbb{Z} + 18\\mathbb{Z}$의 생성원'은 Theorem 2.10(p.20–21)이 gcd(a, b) 를 am + bn 꼴의 양수 가운데 가장 작은 것으로 잡아 ar + bs 로 쓰는 것과 같은 발상이고, 예시 '$\\mathbb{R}[X]$에서 두 다항식이 생성하는 아이디얼'은 Proposition 17.10(p.214)이 두 다항식의 최대공약원을 f(x)p(x) + g(x)q(x) 꼴의 다항식 가운데 차수가 가장 작은 모닉 다항식으로 잡는 것과 같은 발상이다. 확인 질문 '유클리드 정역 $D$에서 (2)를 $I = D$에 쓰면 $b$는 어떤 원소인가?'가 쓰는 'bD = D 인 것은 정확히 b 가 가역원일 때'는 Lemma 18.11 (3)(p.229)이고, 확인 질문 '$\\mathbb{Z}$에서 $\\nu(n) = n^2$일 때 $I = 5\\mathbb{Z}$에 (2)를 쓰면 $b$는 하나로 정해지는가?'의 마지막 문장은 Lemma 18.11 (2)와 같은 사실이다."
  - ref: stacks-project-algebra
    loc: "Normal rings 절, Lemma 030A 의 증명, algebra.tex:8135–8138"
    checked: original
    note: "출처는 정규 정역 R 위의 R[x] 가 정규 정역이라는 Lemma 030A 를 증명하면서 'K[x] is a euclidean domain and hence a principal ideal domain' 이라고 이 항목의 (3)을 증명 없이 쓴다."
status: reviewed
review_note: "2026-12-03 자기 검토. 지휘자가 체 위의 유클리드 함수가 상수뿐이라는 것과 5.3 의 출처 검색을 확인."
added: 2026-12-03
---

:::statement
$D$가 [[euclidean-domain|유클리드 정역]]이고 $\nu$가 $D$의 유클리드 함수라 하자. 아이디얼과 주 아이디얼 $bD$는 [[ideal|아이디얼]]의 것이고, 주 아이디얼 정역은 [[principal-ideal-domain|주 아이디얼 정역]]의 것이며, 기약원과 소원은 [[divisibility-in-integral-domains|정역의 나누어떨어짐과 기약원]]의 것이다.

1. (생성원의 판정) $I$가 $D$의 아이디얼이고 $b \in I$, $b \ne 0$이라 하자. $I = bD$인 것은 정확히 $0$이 아닌 모든 $a \in I$에서 $\nu(b) \le \nu(a)$일 때이다.
2. (값이 가장 작은 원소) $I$가 $D$의 아이디얼이고 $I \ne \{0\}$이면, $0$이 아닌 모든 $a \in I$에서 $\nu(b) \le \nu(a)$인 $b \in I$, $b \ne 0$이 있고, 이 $b$에 대하여 $I = bD$이다.
3. (주 아이디얼 정역) $D$는 주 아이디얼 정역이다.
4. (기약원은 소원) $D$의 기약원은 소원이다. 따라서 $D$에서 원소가 기약원인 것은 정확히 소원일 때이다.
:::

:::english
Let $D$ be a Euclidean domain and let $\nu$ be a Euclidean function on $D$. Ideals and principal ideals $bD$ are those of the entry on ideals, principal ideal domains are those of the entry on principal ideal domains, and irreducible and prime elements are those of the entry on divisibility in integral domains.

1. (Criterion for a generator) Let $I$ be an ideal of $D$ and let $b \in I$ with $b \ne 0$. Then $I = bD$ if and only if $\nu(b) \le \nu(a)$ for every nonzero $a \in I$.
2. (An element of smallest value) If $I$ is an ideal of $D$ with $I \ne \{0\}$, then there is $b \in I$ with $b \ne 0$ such that $\nu(b) \le \nu(a)$ for every nonzero $a \in I$, and for this $b$ we have $I = bD$.
3. (Principal ideal domain) $D$ is a principal ideal domain.
4. (Irreducibles are prime) Every irreducible element of $D$ is prime. Hence an element of $D$ is irreducible if and only if it is prime.
:::

## 직관

정수의 아이디얼이 모두 $n\mathbb{Z}$ 꼴이라는 것은 아이디얼에 든 가장 작은 양의 정수 $n$을 잡아 보일 수 있습니다. 아이디얼의 아무 원소나 $n$으로 나누면 나머지도 아이디얼에 들어 있는데, 그 나머지는 $n$보다 작으므로 $0$일 수밖에 없습니다. 체 위의 다항식환에서는 "가장 작은 양의 정수" 대신 "차수가 가장 작은 영이 아닌 다항식"을 잡아 같은 일을 합니다. 이 항목은 이 논법을 유클리드 함수 $\nu$로 한꺼번에 합니다.

자로 길이를 재는 일에 빗대면, 아이디얼 $I$에 든 막대 가운데 가장 짧은 것 $b$를 고르면 다른 막대는 모두 $b$로 남김없이 잴 수 있습니다. 남는 토막이 있다면 그것도 $I$에 들고 $b$보다 짧아서, $b$가 가장 짧다는 것과 어긋나기 때문입니다. "가장 짧다"가 (1)과 (2)의 "$\nu(b)$가 가장 작다"이고, "남김없이 잰다"가 $I = bD$입니다.

(1)은 이 방향만이 아니라 거꾸로도 말합니다. $I$를 생성하는 $0$이 아닌 $b$는 반드시 값이 가장 작습니다. 그래서 $I \ne \{0\}$이면 $I$의 생성원을 찾는 일은 값이 가장 작은 $0$이 아닌 원소를 찾는 일과 같습니다. $I = \{0\}$의 생성원은 $0$뿐이고 $\nu(0)$은 정하지 않습니다.

## 증명

:::idea
$I$의 원소 $a$를 $b$로 나눈 나머지 $r = a - bq$는 $I$에 들어 있으므로, $\nu(b)$가 가장 작으면 $r$은 $0$일 수밖에 없다. 거꾸로 $I = bD$이면 $I$의 $0$이 아닌 원소는 $bc$ 꼴이고, 유클리드 함수의 조건 (i)에 의해 $\nu(b) \le \nu(bc)$이다.
:::

:::hint
(1)에서 $I = bD$를 보이려면 두 포함을 따로 보이세요. $bD \subseteq I$는 $b \in I$와 [[ideal|아이디얼]]의 (6)의 (ii)에서 나옵니다.
:::

:::hint
(2)에서 $\{\nu(a) : a \in I,\ a \ne 0\}$은 $0$ 이상인 정수의 집합입니다. 공집합이 아니면 정렬 원리로 최소 원소를 가집니다.
:::

:::proof
**쓰는 사실.** 유클리드 함수의 조건 (i), (ii)는 [[euclidean-domain|유클리드 정역]]의 것이다. 정수의 순서는 [[well-ordering-principle|정렬 원리]]의 (Z5), (Z6)과 (L1), 그리고 (가)를 쓴다. [[ideal|아이디얼]]의 (6)의 (ii)에 의해 $b \in bD$이고, $b \in J$인 $D$의 모든 아이디얼 $J$에서 $bD \subseteq J$이다.

**1.** *$0$이 아닌 모든 $a \in I$에서 $\nu(b) \le \nu(a)$이면 $I = bD$이다.* $b \in I$이므로 $bD \subseteq I$이다. 거꾸로 $a \in I$라 하자. $b \ne 0$이므로 (ii)에 의해 $a = bq + r$이고 "$r = 0$이거나 $\nu(r) < \nu(b)$"인 $q, r \in D$가 있다. $bq \in bD \subseteq I$이고 $I$는 덧셈군의 부분군이므로 $r = a - bq \in I$이다. $r \ne 0$이면 가정에 의해 $\nu(b) \le \nu(r)$인데 $\nu(r) < \nu(b)$이므로 (L1)과 어긋난다. 따라서 $r = 0$이고 $a = bq \in bD$이다. 그러므로 $I \subseteq bD$이고 $I = bD$이다.

*$I = bD$이면 $0$이 아닌 모든 $a \in I$에서 $\nu(b) \le \nu(a)$이다.* $a \in I = bD$이고 $a \ne 0$이면 $a = bc$인 $c \in D$가 있다. $c = 0$이면 $a = b0 = 0$이므로([[ring-basic-properties|환의 기본 성질]]의 (1)) $c \ne 0$이다. $b \ne 0$, $c \ne 0$이므로 (i)에 의해 $\nu(b) \le \nu(bc) = \nu(a)$이다.

**2.** $I \ne \{0\}$이고 $0 \in I$이므로 $a_0 \ne 0$인 $a_0 \in I$가 있다. $0$이 아닌 $a \in I$에서의 값 $\nu(a)$ 전체의 집합을 $A$라 하자. $A$는 정수의 집합이고 $\nu(a_0) \in A$이므로 공집합이 아니며, 모든 원소가 $0$ 이상이므로 아래로 유계이다. [[well-ordering-principle|정렬 원리]]의 (가)에 의해 $A$는 최소 원소 $m$을 가진다. $m \in A$이므로 $\nu(b) = m$인 $b \in I$, $b \ne 0$이 있고, 최소 원소의 정의에 의해 $0$이 아닌 모든 $a \in I$에서 $\nu(b) = m \le \nu(a)$이다. (1)에 의해 $I = bD$이다.

**3.** $D$는 정역이다. $I$가 $D$의 아이디얼이라 하자. $I = \{0\}$이면 $0D = \{0r : r \in D\} = \{0\}$이므로([[ring-basic-properties|환의 기본 성질]]의 (1)) $I = 0D$이다. $I \ne \{0\}$이면 (2)에 의해 $I = bD$인 $b$가 있다. 따라서 $D$의 모든 아이디얼은 주 아이디얼이고, $D$는 주 아이디얼 정역이다.

**4.** (3)과 [[principal-ideal-domain|주 아이디얼 정역]]의 (6)에서 나온다. $\blacksquare$
:::

## 예시와 반례

:::example[$\mathbb{Z}$의 아이디얼 $12\mathbb{Z} + 18\mathbb{Z}$의 생성원]
[[euclidean-domain|유클리드 정역]]의 (2)의 $\nu(n) = n^2$을 씁니다. [[ideal|아이디얼]]의 (8)의 (ii)에 의해 $I = 12\mathbb{Z} + 18\mathbb{Z}$는 $\mathbb{Z}$의 아이디얼이고, $6 = 12 \cdot (-1) + 18 \cdot 1 \in I$입니다. $I$의 원소는 정수 $x$, $y$에 대하여 $12x + 18y = 6(2x + 3y)$ 꼴이므로, $0$이 아닌 원소 $a$는 정수 $k$에 대하여 $a = 6k$이고, $6 \cdot 0 = 0$이므로 $k \ne 0$입니다. 유클리드 함수의 조건 (i)에 의해 $\nu(6) \le \nu(6k) = \nu(a)$이므로, (1)에 의해 $I = 6\mathbb{Z}$입니다. 이것은 [[ideal|아이디얼]]의 (8)의 (iii)이 주는 $\gcd(12, 18)\mathbb{Z} = 6\mathbb{Z}$와 같습니다.
:::

:::example[$\mathbb{R}[X]$에서 두 다항식이 생성하는 아이디얼]
[[euclidean-domain|유클리드 정역]]의 (3)의 $\nu(f) = \deg f$를 씁니다. $\mathbb{R}$은 체이고([[field|가역원과 체]]의 (4)), $I = (X^2 - 1)\mathbb{R}[X] + (X^2 - 3X + 2)\mathbb{R}[X]$는 [[ideal|아이디얼]]의 (8)의 (ii)에 의해 $\mathbb{R}[X]$의 아이디얼입니다. 두 생성원의 차 $(X^2 - 1) - (X^2 - 3X + 2) = 3X - 3$은 $I$에 들고 차수가 $1$입니다.

$X^2 - 1 = (X - 1)(X + 1)$이고 $X^2 - 3X + 2 = (X - 1)(X - 2)$이므로 $I$의 원소는 $(X - 1)\bigl((X + 1)g + (X - 2)h\bigr)$ 꼴입니다. 영다항식이 아닌 원소는 $(X - 1)k$이고 $k \ne 0$이므로, [[degree-of-a-polynomial|다항식의 차수]]의 (2)에 의해 $\deg(X - 1) = 1$이고 같은 항목의 (6)에 의해 차수가 $1 + \deg k \ge 1$입니다. 따라서 (1)에 의해 $I = (3X - 3)\mathbb{R}[X]$이고, [[principal-ideal-domain|주 아이디얼 정역]]의 (3)에 의해 이것은 모닉 다항식 $X - 1$이 생성하는 $(X - 1)\mathbb{R}[X]$와 같습니다.
:::

:::counterexample[$I$에 들지만 값이 가장 작지 않은 원소 $X^2 - 1$]
바로 앞 예시의 $I$에서 $X^2 - 1 \in I$이지만 $\deg(X^2 - 1) = 2 > 1 = \deg(3X - 3)$이므로, (1)에 의해 $(X^2 - 1)\mathbb{R}[X] \ne I$입니다. 실제로 $3X - 3 \in I$인데, $3X - 3 = (X^2 - 1)k$라면 $k \ne 0$이고 [[degree-of-a-polynomial|다항식의 차수]]의 (6)에 의해 차수가 $2 + \deg k \ge 2$여야 하므로 그런 $k$는 없습니다. $I$에 든다는 것만으로는 생성원이 되지 않습니다.
:::

## 확인 질문

:::check[유클리드 정역 $D$에서 (2)를 $I = D$에 쓰면 $b$는 어떤 원소인가?]
(1)에 의해 $D = bD$이고, [[divisibility-in-integral-domains|정역의 나누어떨어짐과 기약원]]의 (3)에 의해 $bD = D$인 것은 정확히 $b$가 가역원일 때입니다. 거꾸로 [[euclidean-domain|유클리드 정역]]의 (1)에 의해 가역원 $u$는 $\nu(u) = \nu(1) \le \nu(a)$($a \ne 0$)이므로 (1)의 조건을 만족합니다. 그러니 $I = D$에서 $b$로 쓸 수 있는 원소는 정확히 가역원입니다.
:::

:::check[$\mathbb{Z}$에서 $\nu(n) = n^2$일 때 $I = 5\mathbb{Z}$에 (2)를 쓰면 $b$는 하나로 정해지는가?]
아닙니다. $0$이 아닌 원소 $5k$($k \ne 0$)에서 조건 (i)에 의해 $\nu(5) \le \nu(5k)$이고, $\nu(-5) = 25 = \nu(5)$이므로 $5$와 $-5$가 모두 조건을 만족합니다. 일반적으로 조건을 만족하는 두 원소 $b$, $b'$은 (1)에 의해 $bD = I = b'D$이므로 [[divisibility-in-integral-domains|정역의 나누어떨어짐과 기약원]]의 (2)에 의해 연관원입니다.
:::
