---
title: 유한체 위의 모닉 기약 다항식의 곱
title_en: The Product of the Monic Irreducible Polynomials over a Finite Field
aliases: [X^(q^d) − X 의 분해, 유한체 위의 기약 다항식의 곱, product of monic irreducible polynomials, factorization of x^(q^d) - x]
kind: theorem
field: field-theory
msc: ["11T06", "12E20"]
level: undergrad
proof: full
summary: 원소가 q 개인 유한체 F 와 자연수 d 에 대하여, F 위의 모닉 기약 다항식이 X^(q^d) − X 를 나누는 것은 정확히 그 차수가 d 를 나눌 때이고, X^(q^d) − X 는 그런 다항식을 모두 한 번씩 곱한 것이다. d 가 소수일 때 차수가 d 인 모닉 기약 다항식의 개수를 얻고, 원소가 q^d 개인 확대체의 원소의 최소다항식과 잇는다.
requires: [squarefree-polynomial-test, prime-number, prime-power-divisors, divisibility, division-theorem, mathematical-induction, finite-set, number-of-elements-is-unique, disjoint-union-count, field, finite-products-in-a-commutative-ring, product-over-a-finite-set-in-a-commutative-ring, polynomial-ring, degree-of-a-polynomial, evaluation-homomorphism, formal-derivative, irreducible-polynomial, coprime-polynomials-and-bezout, subfield, extension-field, order-of-a-finite-field, frobenius-map, existence-and-uniqueness-of-finite-fields, kronecker-theorem, separable-polynomial, splitting-field, algebraic-element-and-minimal-polynomial]
sources:
  - ref: grinberg-algebra-of-rings-and-fields
    loc: "5.5절, Theorem 5.5.9 와 그 증명 (p.422), Exercise 5.5.5, Exercise 5.5.6 (p.424)"
    checked: original
    note: "출처는 F = Z/p 에서만 다룬다. Theorem 5.5.9 는 차수가 m 인 기약 다항식이 x^{p^m} − x 를 나눈다는 것이고 증명은 몫환 S[x]/f 가 원소 p^m 개인 체라는 것을 쓴다. 이 항목의 (1)의 한 방향이 같은 증명이다. Exercise 5.5.5 가 두 방향의 진술이고 Exercise 5.5.6 이 'the product of all monic irreducible polynomials' 의 꼴이다. 이 항목은 원소가 q 개인 유한체로 넓혔다. 출처의 예는 p = 2, m = 3 과 p = 2, m = 4 이고, 예시 '법 $3$의 정수 위의 $X^9 - X$'와 같은 종류의 계산이다. m = 3 의 예는 x^8 − x 를 x, x + 1 과 삼차식 둘로 나눈다. 반례 '$X^8 - X$를 나누지 않는 $X^2 + X + 1$'이 다루는 다항식과 같다."
  - ref: bhargav-dwivedi-saxena-factoring-primer
    loc: "1.1절, 세 단계 가운데 2. Distinct Degree Factorisation (pp.4–5)"
    checked: original
    note: "출처는 이 사실을 'A classical result from field theory' 라고 하고 증명 없이 인수분해의 둘째 단계에 쓴다. 그 자리의 식은 gcd(x^{q^i} − x, f) 이고, (1)에 의해 이것은 차수가 i 의 약수인 인수의 곱이다."
  - ref: judson-abstract-algebra
    loc: "17.5절 Exercises, 연습문제 9, 24 (p.221); 22.1절 Structure of a Finite Field, Theorem 22.7 의 증명 (p.280); 22.2절 Polynomial Codes, Example 22.23 (p.288); 22.4절 Exercises, 연습문제 7 (p.289), 18 (p.290)"
    checked: original
    note: "17.5절 연습문제 9 는 Z_2 위의 차수가 2 와 3 인 기약다항식을 모두 찾게 한다. (3)에서 q = 2, d = 2 와 d = 3 인 경우의 개수를 직접 세는 문제이다. 연습문제 24 는 (2)에서 q = p, d = 1 인 경우이다. Theorem 22.7 의 증명은 m | n 이면 x^{p^m} − x 가 x^{p^n} − x 를 나눈다는 것을 쓰고, 이것은 (2)에서 바로 나온다. 22.4절 연습문제 18 은 원소가 q 개인 체 위에서 차수가 n 인 원소를 붙인 체의 원소가 q^n 개라는 것으로 (4)와 (1)의 증명이 쓰는 셈이다. Example 22.23 은 Z_2 위의 x^15 − 1 을 기약다항식 다섯의 곱으로 적는다. x 를 곱하면 (2)에서 q = 2, d = 4 인 경우이다. 22.4절 연습문제 7 은 Z_2 위의 x^5 − 1, x^9 − 1 따위의 인수분해이다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
$F$가 [[order-of-a-finite-field|유한체]]이고 $q = |F|$, $p = \operatorname{char} F$라 하자. 유한체의 원소 개수의 (3)에 의해 $q = p^n$인 자연수 $n$이 있다. 정수의 거듭제곱은 [[prime-power-divisors|소수의 거듭제곱과 그 약수]]의 것이고, 다항식환 $F[X]$와 나누어떨어짐은 [[polynomial-ring|다항식환]], 차수와 모닉은 [[degree-of-a-polynomial|다항식의 차수]], 기약은 [[irreducible-polynomial|기약 다항식]], 제곱 인수가 없다는 말은 [[squarefree-polynomial-test|제곱 인수가 없는 다항식의 판정]]의 것이다. $d$가 자연수일 때 $F[X]$의 원소 $X^{q^d} - X$를 생각한다.

1. (나누는 기약 다항식) $g \in F[X]$가 모닉 기약 다항식이라 하자. $g \mid X^{q^d} - X$인 것은 정확히 $\deg g \mid d$일 때이다.
2. (곱) $F$ 위의 모닉 기약 다항식 가운데 차수가 $d$를 나누는 것 전체의 집합을 $S$라 하자. $S$는 유한집합이고 $X^{q^d} - X$는 제곱 인수가 없으며
   $$
   X^{q^d} - X = \prod_{g \in S} g
   $$
   이다. 특히 $d = 1$이면 $X^q - X = \prod_{c \in F} (X - c)$이다.
3. ($d$가 소수일 때의 개수) $d$가 소수이면, 차수가 $d$인 $F$ 위의 모닉 기약 다항식의 개수를 $N$이라 할 때 $dN = q^d - q$이다.
4. (원소가 $q^d$개인 확대체) $E$가 유한체이고 $F$가 $E$의 [[subfield|부분체]]이며 [[extension-field|차수]] $[E : F]$가 $d$라 하자. 그러면 $|E| = q^d$이고, (2)의 $S$는 $E$의 원소의 $F$ 위의 [[algebraic-element-and-minimal-polynomial|최소다항식]] 전체의 집합이다. $S$의 원소는 모두 $E$에서 [[splitting-field|분해된다]].
:::

:::english
Let $F$ be a finite field, $q = |F|$ and $p = \operatorname{char} F$. By (3) of the entry on the order of a finite field there is a natural number $n$ with $q = p^n$. Integer powers are those of the entry on prime powers and their divisors; the polynomial ring $F[X]$ and divisibility, degree and monic, irreducibility, and squarefreeness are those of the corresponding entries. For a natural number $d$ consider the element $X^{q^d} - X$ of $F[X]$.

1. (Irreducible divisors) Let $g \in F[X]$ be a monic irreducible polynomial. Then $g \mid X^{q^d} - X$ if and only if $\deg g \mid d$.
2. (Product) Let $S$ be the set of all monic irreducible polynomials over $F$ whose degree divides $d$. Then $S$ is finite, $X^{q^d} - X$ is squarefree, and
   $$
   X^{q^d} - X = \prod_{g \in S} g.
   $$
   In particular, for $d = 1$ we have $X^q - X = \prod_{c \in F} (X - c)$.
3. (Number for prime $d$) If $d$ is prime and $N$ is the number of monic irreducible polynomials over $F$ of degree $d$, then $dN = q^d - q$.
4. (Extension fields with $q^d$ elements) Let $E$ be a finite field, $F$ a subfield of $E$, and let the degree $[E : F]$ be $d$. Then $|E| = q^d$, and the set $S$ of (2) is the set of all minimal polynomials over $F$ of elements of $E$. Every element of $S$ splits in $E$.
:::

## 직관

기약 다항식 $g$의 차수가 $e$이면 $F[X]/gF[X]$는 원소가 $q^e$개인 체입니다. 이 체의 모든 원소는 $q^e$제곱해도 제자리입니다. $e$가 $d$의 약수이면 $q^e$제곱을 여러 번 되풀이해 $q^d$제곱을 만들 수 있으므로, $q^d$제곱해도 제자리입니다. $X$의 잉여류에 이 말을 쓴 것이 "$g$가 $X^{q^d} - X$를 나눈다"입니다.

거꾸로 $X$의 잉여류가 $q^d$제곱해서 제자리이면 이 체의 모든 원소가 그렇습니다. 제자리에 있는 원소들이 부분체를 이루기 때문입니다. $d$를 $e$로 나눈 나머지가 $r$이면 모든 원소가 $q^r$제곱해도 제자리인데, $r \ge 1$이면 차수가 $q^r$인 다항식이 그보다 많은 $q^e$개의 근을 갖게 됩니다. 그래서 $r = 0$입니다.

$X^{q^d} - X$의 도함수가 $-1$이므로 되풀이되는 인수도 없습니다. 그래서 이 다항식 하나에 차수가 $d$의 약수인 모닉 기약 다항식이 정확히 한 번씩 들어 있습니다. 차수를 견주면 개수를 셀 수 있고, 어떤 다항식 $f$와의 최대공약원을 구하면 $f$의 인수를 차수에 따라 골라낼 수 있습니다.

(4)는 같은 집합을 체의 쪽에서 본 것입니다. [[existence-and-uniqueness-of-finite-fields|유한체의 존재와 유일성]]에서 원소가 $q^d$개인 체는 $X^{q^d} - X$의 근을 모은 것이었습니다. 그 근들을 최소다항식이 같은 것끼리 묶으면 묶음마다 $S$의 원소가 하나씩 대응합니다.

## 증명

:::idea
(1)은 크로네커 정리의 체 $F[X]/gF[X]$에서 $X$의 잉여류의 $q^d$제곱을 본다. (2)는 도함수로 제곱 인수가 없음을 보이고 (1)과 모닉 기약 분해를 쓴다. (3)은 (2)의 양변의 차수를 견준다. (4)는 $E$의 원소가 모두 $X^{q^d} - X$의 근이라는 것에서 나온다.
:::

:::hint
$e = \deg g$라 하고 $L = F[X]/gF[X]$라 하세요. $L$의 원소는 몇 개입니까? $q^e$제곱을 $b$번 되풀이하면 몇 제곱입니까?
:::

:::hint
역방향에서는 $d = eb + r$, $0 \le r < e$로 나누고, $L$의 모든 원소가 $y^{q^r} = y$를 만족함을 보인 뒤 근의 개수를 세세요.
:::

:::proof
**1의 증명.** $e = \deg g$라 하고 [[kronecker-theorem|크로네커 정리]]를 $K = F$, $h = g$에 써서 체 $L = F[X]/gF[X]$, 단사인 환 준동형 $\iota : F \to L$, $\alpha = X + gF[X]$를 얻는다. 그 (4)에 의해 $|L| = q^e$이므로 [[order-of-a-finite-field|유한체의 원소 개수]]의 (6)에 의해 모든 $y \in L$에서 $y^{q^e} = y$이다. $b$에 대한 [[mathematical-induction|귀납법]]으로, $0$ 이상인 모든 정수 $b$에서 $y^{q^{eb}} = y$이다. $q^{e(b+1)} = q^{eb} q^e$이므로 $y^{q^{e(b+1)}} = (y^{q^{eb}})^{q^e} = y$이기 때문이다. 크로네커 정리의 (1)의 (iv)와 대입의 계산에 의해, $g \mid X^{q^d} - X$인 것은 정확히 $\alpha^{q^d} = \alpha$일 때이다.

$e \mid d$이면 $d = eb$이므로 $\alpha^{q^d} = \alpha$이고 $g \mid X^{q^d} - X$이다.

거꾸로 $\alpha^{q^d} = \alpha$라 하자. $\iota$가 단사이고 $\iota(1) = 1$이므로 $\operatorname{char} L = p$이고 $q^d = p^{nd}$이다. [[frobenius-map|프로베니우스 사상]]의 (4)의 (ii)에 의해 $L_0 = \{y \in L : y^{q^d} = y\}$는 $L$의 부분체이다. $c \in F$이면 $c^q = c$를 $d$번 되풀이해 $c^{q^d} = c$이므로 $\iota(c) \in L_0$이다. 또 $\alpha \in L_0$이다. 크로네커 정리의 (2)의 (iv)에 의해 $L_0 = L$이다. [[division-theorem|나눗셈 정리]]로 $d = eb + r$, $0 \le r < e$라 하자. 모든 $y \in L$에서 $q^d = q^{eb} q^r$이므로
$$
y = y^{q^d} = \bigl(y^{q^{eb}}\bigr)^{q^r} = y^{q^r}
$$
이다. $r \ge 1$이면 $q^r = p^{nr}$이고 $nr$은 자연수이므로 [[existence-and-uniqueness-of-finite-fields|유한체의 존재와 유일성]]의 (1)에 의해 $\{y \in L : y^{q^r} = y\}$의 원소는 $q^r$개 이하이다. 그런데 이 집합은 $L$이고 $q^r < q^e$이므로 모순이다. 따라서 $r = 0$이고 $e \mid d$이다.

**2의 증명.** $f = X^{q^d} - X$라 하자. $q^d \ge 2$이므로 $f$는 차수가 $q^d$인 모닉 다항식이다. $q^d = p^{nd}$이므로 [[formal-derivative|형식적 도함수]]의 (6)에 의해 $f' = -1$이다. [[coprime-polynomials-and-bezout|서로소인 다항식과 베주 항등식]]의 (2)에 의해 $f$와 $f'$은 서로소이고, 제곱 인수가 없는 다항식의 판정의 (4)에 의해 $f$는 제곱 인수가 없다. (1)에 의해 $f$의 모닉 기약 인수 전체의 집합 $\operatorname{Fac}(f)$는 $S$이다. 그 항목의 (2)의 (i), (ii)에 의해 $S$는 유한집합이고 $f$는 $S$의 원소의 곱이다. $d = 1$이면 $S$는 차수가 $1$인 모닉 다항식 전체, 곧 $c \in F$에 대한 $X - c$ 전체이고([[irreducible-polynomial|기약 다항식]]의 (3)의 (ii)), 서로 다른 $c$는 서로 다른 다항식을 준다.

**3의 증명.** $d$의 양의 약수는 $1$과 $d$뿐이고 $d \ne 1$이다. $S$는 차수가 $1$인 것 전체와 차수가 $d$인 것 전체의 서로소인 합집합이다. [[product-over-a-finite-set-in-a-commutative-ring|유한집합 위의 곱]]의 (6)의 (i)과 (2)에 의해
$$
X^{q^d} - X = (X^q - X)\,v
$$
이고 $v$는 차수가 $d$인 모닉 기약 다항식 $N$개의 곱이다. [[degree-of-a-polynomial|다항식의 차수]]의 (6)을 되풀이해 쓰면 $\deg v = dN$이다. 양변의 차수를 견주면 $q^d = q + dN$이다.

**4의 증명.** 유한체의 원소 개수의 (4)에 의해 $|E| = q^d$이고, 그 (6)에 의해 $E$의 모든 원소는 $f = X^{q^d} - X$의 근이다. 따라서 $E$의 모든 원소는 $F$ 위에서 대수적이다. $a \in E$의 $F$ 위의 최소다항식은 모닉 기약 다항식이고 $f$를 나누므로([[algebraic-element-and-minimal-polynomial|대수적 원소와 최소다항식]]의 (3)의 (i), (4)) $S$에 속한다. 거꾸로 $g \in S$라 하자. 유한체의 존재와 유일성의 (7)에 의해 $f$는 $E$에서 분해되고 $g$는 $f$의 $F$ 위의 모닉 기약 인수이므로, [[separable-polynomial|근이 서로 다른 다항식]]의 (3)의 (i)에 의해 $g$는 $E$에서 분해된다. $\deg g \ge 1$이므로 $g$는 $E$에 근 $a$를 갖고, 대수적 원소와 최소다항식의 (5)에 의해 $g$는 $a$의 최소다항식이다.
:::

## 예시와 반례

:::example[법 $3$의 정수 위의 $X^9 - X$]
$F = \mathbb{Z}_3$, $d = 2$입니다. 계수의 대괄호는 생략합니다. (3)에 의해 차수가 $2$인 모닉 기약 다항식의 개수는 $2N = 9 - 3$에서 $N = 3$입니다. 근이 없는 이차식을 찾으면 $X^2 + 1$, $X^2 + X + 2$, $X^2 + 2X + 2$입니다. (2)는
$$
\begin{aligned}
X^9 - X = {} & X(X + 1)(X + 2) \\
&\cdot (X^2 + 1)(X^2 + X + 2) \\
&\cdot (X^2 + 2X + 2)
\end{aligned}
$$
라는 말입니다. 첫 줄의 곱은 $X^3 - X$입니다.
:::

:::counterexample[$X^8 - X$를 나누지 않는 $X^2 + X + 1$]
$F = \mathbb{Z}_2$에서 $X^2 + X + 1$은 기약입니다. $d = 3$이면 $q^d = 8$이고 $2$는 $3$의 약수가 아닙니다. $X^3 - 1 = (X - 1)(X^2 + X + 1)$이므로 $X^2 + X + 1$로 나눈 나머지로 따지면 $X^3$은 $1$과 같고 $X^8$은 $X^2$과 같습니다. 그래서 $X^8 - X$는 $X^2 + X$, 곧 $1$과 같고 나머지가 $1$입니다. 차수가 $d$보다 작다는 것만으로는 $X^{q^d} - X$를 나누지 않습니다.
:::

:::counterexample[유리수 위에서 끝없이 나타나는 이차 기약 다항식]
유리수를 계수로 하면 자연수 $m$마다 $X^2 + m^2$이 기약입니다. 유리수의 제곱은 $0$ 이상이어서 $\mathbb{Q}$ 안에 근이 없기 때문입니다. 이런 다항식이 무한히 많으므로 차수가 $2$인 모닉 기약 다항식을 모두 품는 다항식은 없습니다. (2)의 집합 $S$가 유한집합이라는 것은 $F$가 유한체라서 성립합니다.
:::

## 확인 질문

:::check[원소가 $2$개인 체 위에서 차수가 $5$인 모닉 기약 다항식은 몇 개입니까?]
$5$는 소수이므로 (3)에 의해 $5N = 2^5 - 2 = 30$이고 $N = 6$입니다.
:::

:::check[$d = 4$일 때 $X^{q^4} - X$에 차수가 $3$인 기약 인수가 있습니까?]
없습니다. $3$은 $4$의 약수가 아닙니다. 기약 인수의 차수는 $1$, $2$, $4$뿐입니다.
:::
