---
title: 여러 변수의 다항식환이 물려받는 성질
title_en: Properties of Polynomial Rings in Several Variables
aliases: [여러 변수의 다항식환은 정역이다, 여러 변수의 다항식환은 유일 인수분해 정역이다, 여러 변수의 다항식환은 뇌터 환이다, polynomial ring in several variables is an integral domain, polynomial ring in several variables is a UFD, polynomial ring in several variables is Noetherian]
kind: corollary
field: ring-theory
msc: ["13"]
level: undergrad
summary: 계수환이 정역, 유일 인수분해 정역, 뇌터 환이면 부정원 n 개의 다항식환도 각각 그렇다는 것을 부정원의 개수에 대한 귀납으로 증명한다. 정역 위의 가역원은 상수뿐이고, 부정원이 둘 이상이면 주 아이디얼 정역이 아니다.
requires: [set, function, injective-surjective-bijective, mathematical-induction, exponent-vectors, ring, ring-examples, integral-domain, field, ring-homomorphism, ideal, finite-products-in-a-commutative-ring, polynomial-ring, divisibility-in-integral-domains, factorization-into-irreducibles, unique-factorization-domain, polynomial-ring-over-ufd-is-ufd, principal-ideal-domain, ideal-generated-by-finitely-many-elements, noetherian-ring, quotient-of-noetherian-ring, hilbert-basis-theorem, polynomial-ring-in-several-variables, substitution-in-several-variables, separating-one-indeterminate]
sources:
  - ref: grinberg-algebra-of-rings-and-fields
    loc: "6.2.3 Leading coefficients, monomials and terms, Corollary 6.2.11 과 그 뒤의 문장 (p.489); 2.15.2 Irreducible factorizations and UFDs, 정의 뒤의 예 (p.181); 6.1.4 More examples? (p.482), Warning 6.1.10 (p.483); 2.8.4 Other examples of ideals (p.78); 4.3.6 F[x] is a Euclidean domain, Warning 4.3.25 (p.360)"
    checked: original
    note: "출처는 여러 변수의 다항식환이 정역이라는 것을 단항식의 전순서로 얻고(Corollary 6.2.11), 부정원의 개수에 대한 귀납으로도 된다고 적는다. 이 항목의 (1)은 그 귀납의 길이다. 체 위의 부정원 둘의 다항식환이 주 아이디얼 정역이 아니라는 것은 6.1.4 에, Z[x] 와 Q[x, y] 가 유일 인수분해 정역이지만 주 아이디얼 정역이 아니라는 것은 2.15.2 의 예에 있다. p.78 과 Warning 4.3.25 는 Q[x, y] 에서 상수항이 0 인 다항식 전체의 아이디얼이 주 아이디얼이 아니라고 적는다. (4)에서 n = 2 인 경우이고, 반례 '생성원 하나로 적을 수 없는 아이디얼'도 이런 아이디얼이다. p.78 은 Z[x] 에서 상수항이 짝수인 다항식 전체도 주 아이디얼이 아니라고 적는다. 첫째 확인 질문의 답에 나오는 아이디얼이다. Warning 6.1.10 은 체 위의 부정원 둘의 다항식환에서 차수 d 인 단항식 전부가 생성하는 아이디얼이 d 개 이하의 원소로 생성되지 않는다고 적는다."
  - ref: macdonald-modern-algebra
    loc: "Domains 장, Principal Ideal Domains (PIDs) 절: Examples of Principal Ideals(ex-principal-ideals), source/main.ptx:12497–12500; Principal Ideal Domains 소절의 연습문제 'Polynomial Rings PID iff Field'(exe-fx-is-a-pid), 12518–12522; Unique Factorization Domains (UFDs) 절: Examples of UFDs(ex-ufd-exs), 12850–12854; 연습문제 ex-zx-not-a-pid, 12859–12865; 'Polynomial Rings over UFDs are UFDs'(thm-polynomials-over-ufd-ufd), 12875–12881"
    checked: original
    note: "출처는 체 F 위의 F[x₁, …, x_n] 의 모든 아이디얼이 유한생성이라는 것을 힐베르트 기저 정리의 결과로 증명 없이 적고(12497–12500), R 이 유일 인수분해 정역이면 R[x] 도 그렇다는 것에서 F[x₁, …, x_n] 이 유일 인수분해 정역임이 따른다고 적으며 n > 1 이면 주 아이디얼 정역이 아니라고 덧붙인다(12850–12854). exe-fx-is-a-pid 는 R[x] 가 주 아이디얼 정역인 것이 R 이 체일 때와 같다는 것이고, ex-zx-not-a-pid 는 Z[x] 에서 2 와 x 가 생성하는 아이디얼이 주 아이디얼이 아니라는 것이다. 첫째 확인 질문이 묻는 것과 같다."
  - ref: judson-abstract-algebra
    loc: "17.3절 Irreducible Polynomials, Example 17.21 (p.218); 17.5 Exercises 6, 7, 12, 27 (p.221–222); 18.2절 Factorization in Integral Domains, Corollary 18.32 (p.234)"
    checked: original
    note: "Example 17.21 은 F[x, y] 에서 x 와 y 로 생성한 아이디얼, 곧 상수항이 없는 다항식 전체가 주 아이디얼이 아니라는 것이다. 이 항목의 (4)는 같은 아이디얼을 정역 위의 부정원 n 개로 쓴다. 연습문제 12 와 27 은 체와 정역 위의 R[x₁, …, x_n] 이 정역이라는 것이고, 6 은 Z[x] 의 가역원을 묻는다. 7 은 Z₄[x] 에서 차수가 1 보다 큰 가역원을 찾으라는 것으로, 반례 '정역이 아닌 계수환의 상수가 아닌 가역원'과 같은 환에서 같은 현상을 다룬다. Corollary 18.32 는 D 가 유일 인수분해 정역이면 D[x₁, …, x_n] 도 그렇다는 것이다."
proof: full
status: reviewed
added: 2026-12-22
review_note: "2026-12-22 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-22
---

:::statement
$R$이 단위원을 갖는 가환환([[ring|환]]의 뜻)이고 $n$이 $0$ 이상인 정수이며 $P = R[X_1, \dots, X_n]$이 [[polynomial-ring-in-several-variables|여러 변수의 다항식환]]이라 하자. 정역은 [[integral-domain|영인자와 정역]]의 뜻이고, 가역원과 체는 [[field|가역원과 체]]의 것이며, 아이디얼 $a_1P + \cdots + a_sP$는 [[ideal-generated-by-finitely-many-elements|유한 개의 원소로 생성한 아이디얼]]의 것이다.

1. (정역) $P$가 정역인 것은 정확히 $R$이 정역일 때이다. $R$이 정역이면 $P$의 가역원은 정확히 $R$의 가역원 $u$로 만든 상수 다항식 $u$이다. 특히 $R$이 체이면 $P$의 가역원은 정확히 $0$이 아닌 상수 다항식이다.
2. (유일 인수분해 정역) $R$이 [[unique-factorization-domain|유일 인수분해 정역]]이면 $P$도 유일 인수분해 정역이다.
3. (뇌터 환) $R$이 [[noetherian-ring|뇌터 환]]이면 $P$도 뇌터 환이다.
4. (주 아이디얼 정역이 아니다) $R$이 정역이고 $n \ge 2$라 하자. 그러면 $X_1P + X_2P$는 $P$의 진아이디얼이고 주 아이디얼이 아니다. 따라서 $P$는 [[principal-ideal-domain|주 아이디얼 정역]]이 아니다.
5. (체 위에서) $F$가 체이면 $F[X_1, \dots, X_n]$은 정역이고 유일 인수분해 정역이며 뇌터 환이다. 이것이 주 아이디얼 정역인 것은 정확히 $n \le 1$일 때이다.
:::

:::english
Let $R$ be a commutative ring with unity (in the sense of the item on rings), let $n$ be an integer with $n \ge 0$, and let $P = R[X_1, \dots, X_n]$ be the polynomial ring in several variables. Integral domains, units, fields and the ideal $a_1P + \cdots + a_sP$ are those of the corresponding items.

1. (Integral domain) $P$ is an integral domain if and only if $R$ is an integral domain. If $R$ is an integral domain, the units of $P$ are exactly the constant polynomials $u$ with $u$ a unit of $R$. In particular, if $R$ is a field, the units of $P$ are exactly the nonzero constant polynomials.
2. (Unique factorization domain) If $R$ is a unique factorization domain, then so is $P$.
3. (Noetherian ring) If $R$ is a Noetherian ring, then so is $P$.
4. (Not a principal ideal domain) Let $R$ be an integral domain and $n \ge 2$. Then $X_1P + X_2P$ is a proper ideal of $P$ and is not a principal ideal. Hence $P$ is not a principal ideal domain.
5. (Over a field) If $F$ is a field, then $F[X_1, \dots, X_n]$ is an integral domain, a unique factorization domain and a Noetherian ring. It is a principal ideal domain if and only if $n \le 1$.
:::

## 직관

부정원이 하나인 다항식환에서 "계수환이 정역이면 다항식환도 정역이다", "계수환이 유일 인수분해 정역이면 다항식환도 그렇다", "계수환이 뇌터 환이면 다항식환도 그렇다"는 것을 이미 증명했습니다. 이 세 정리의 계수환은 체일 필요가 없습니다. 그래서 $R$에서 시작해 부정원을 하나씩 붙일 때마다 같은 정리를 다시 쓸 수 있습니다. 부정원 하나를 붙인 환이 다음 단계의 계수환이 됩니다.

주 아이디얼 정역이라는 성질은 이렇게 물려받지 못합니다. $F$가 체이면 $F[X]$는 주 아이디얼 정역이지만, $F[X, Y]$에서 $X$와 $Y$를 함께 나누는 다항식은 $0$이 아닌 상수뿐이고, 그런 상수는 $X$와 $Y$로 생성한 아이디얼에 들어 있지 않습니다. 이 아이디얼의 원소는 모두 상수항이 $0$입니다. 체 위의 한 변수에서는 모든 아이디얼을 생성원 하나로 적을 수 있지만, 여러 변수에서는 생성원 여러 개를 다루어야 합니다.

## 증명

:::idea
부정원의 개수 $n$에 대한 귀납법이다. $n = 0$이면 $P \cong R$이고, $n \ge 1$이면 $P \cong R[X_1, \dots, X_{n-1}][X]$에 한 변수의 정리를 쓴다. 성질이 환 동형사상으로 옮겨진다는 것을 확인한다.
:::

:::hint
(4)에서 $X_1P + X_2P = dP$라 하고, $d$가 $X_1$과 $X_2$를 모두 나눈다는 것에서 $X_k$에 대한 차수를 봅니다.
:::

:::proof
**쓰는 사실.** "다항식환의 (k)"는 [[polynomial-ring-in-several-variables|여러 변수의 다항식환]]의 (k), "떼기의 (k)"는 [[separating-one-indeterminate|부정원 하나 떼어 내기]]의 (k)이다. $n = 0$이면 $\kappa : R \to P$가 환 동형사상이고(다항식환의 (3)의 (ii)), $n \ge 1$이면 $B = R[X_1, \dots, X_{n-1}]$일 때 $P \cong B[X]$이다(떼기의 (3)).

**1의 증명.** $R$이 정역이고 $f, g \in P$가 $0$이 아니라 하자. $n = 0$이면 $P \cong R$이므로 $fg \ne 0$이고, $n \ge 1$이면 떼기의 (6)의 (i)에 의해 $fg \ne 0$이다. 거꾸로 $P$가 정역이고 $a, b \in R$이 $0$이 아니면, $\kappa$가 단사인 준동형이므로 $\kappa(ab) = \kappa(a)\kappa(b) \ne 0$이고 $ab \ne 0$이다.

$R$이 정역이고 $fg = 1$이라 하자. $1 \ne 0$이므로 $f \ne 0$, $g \ne 0$이다. 모든 $k \in \{1, \dots, n\}$에서 떼기의 (6)의 (i)에 의해 $\deg_k f + \deg_k g = \deg_k 1 = 0$이므로 $\deg_k f = \deg_k g = 0$이다. 따라서 $f$와 $g$의 받침은 $\{\mathbf{0}\}$에 포함되고, $f = \kappa(u)$, $g = \kappa(v)$인 $u, v \in R$이 있다. $\kappa(uv) = 1$이므로 $uv = 1$이다. 거꾸로 $uv = 1$이면 $\kappa(u)\kappa(v) = 1$이다.

**2의 증명.** 먼저 $D$가 유일 인수분해 정역이고 $\theta : D \to D'$이 환 동형사상이며 $D'$이 정역이면 $D'$도 유일 인수분해 정역임을 보인다. $\theta : D \to D'$은 전사이므로 $\theta(1) = 1$이다([[ring-homomorphism|환 준동형]]의 (5)). $\theta$와 $\theta^{-1}$은 곱과 $1$과 $0$을 지키므로, $a \in D$가 가역원인 것은 정확히 $\theta(a)$가 가역원일 때이고, $a, b$가 연관원인 것은 정확히 $\theta(a), \theta(b)$가 연관원일 때이며, $a$가 기약원인 것은 정확히 $\theta(a)$가 기약원일 때이다(정의가 $0$, 가역원, 곱만 쓴다. [[divisibility-in-integral-domains|정역의 나누어떨어짐과 기약원]]). $\theta(p_1 \cdots p_r) = \theta(p_1) \cdots \theta(p_r)$이므로([[finite-products-in-a-commutative-ring|가환환의 유한 곱과 거듭제곱]]의 (9)), $p_1, \dots, p_r$이 $a$의 [[factorization-into-irreducibles|기약원 분해]]인 것은 정확히 $\theta(p_1), \dots, \theta(p_r)$이 $\theta(a)$의 기약원 분해일 때이고, 본질적으로 같은 두 분해는 본질적으로 같은 두 분해로 옮겨진다. 따라서 $D'$의 분해의 존재와 유일성은 $D$의 것에서 나온다.

이제 $n$에 대한 [[mathematical-induction|귀납법]](시작점 $0$)을 쓴다. (1)에 의해 나오는 환은 모두 정역이다. $n = 0$이면 $P \cong R$이다. $n \ge 1$이고 $B$가 유일 인수분해 정역이면 [[polynomial-ring-over-ufd-is-ufd|UFD 위의 다항식환은 UFD 이다]]의 (1)에 의해 $B[X]$가 유일 인수분해 정역이고, $P \cong B[X]$이므로 $P$도 그렇다.

**3의 증명.** $n$에 대한 귀납법(시작점 $0$)이다. $n = 0$이면 $P \cong R$이므로 [[quotient-of-noetherian-ring|뇌터 환의 몫환과 준동형의 상]]의 (3)에 의해 $P$는 뇌터 환이다. $n \ge 1$이고 $B$가 뇌터 환이면 [[hilbert-basis-theorem|힐베르트 기저 정리]]의 (2)에 의해 $B[X]$가 뇌터 환이고, 같은 (3)에 의해 $P$도 뇌터 환이다.

**4의 증명.** $I = X_1P + X_2P$라 하자. $n$개의 항이 모두 $0$인 열에서의 대입 준동형([[substitution-in-several-variables|여러 변수의 대입 준동형]]의 (2))은 $X_1$과 $X_2$를 $0$으로 보내므로 $I$의 모든 원소를 $0$으로 보낸다. $1$은 $1 \ne 0$으로 보내므로 $1 \notin I$이고 $I$는 진아이디얼이다([[ideal|아이디얼]]의 (4)).

$I = dP$인 $d \in P$가 있다고 하자. $X_1, X_2 \in I$이므로 $X_1 = dq$, $X_2 = dq'$인 $q, q' \in P$가 있고, $d$, $q$, $q'$은 $0$이 아니다. $k \ne 1$이면 $\deg_k d + \deg_k q = \deg_k X_1 = 0$이므로 $\deg_k d = 0$이고, $\deg_1 d + \deg_1 q' = \deg_1 X_2 = 0$이므로 $\deg_1 d = 0$이다. 따라서 $d = \kappa(c)$인 $c \in R$이 있다. $X_1 = cq$의 $\mathbf{u}_1$에서의 계수를 비교하면 $1 = c \operatorname{coef}_{\mathbf{u}_1}(q)$이므로 $c$는 $R$의 가역원이고, (1)에 의해 $d$는 $P$의 가역원이다. 그러면 $1 = d d^{-1} \in dP = I$가 되어 모순이다.

**5의 증명.** 체는 정역이고([[field|가역원과 체]]의 (3)), 유일 인수분해 정역이며([[unique-factorization-domain|유일 인수분해 정역]]의 (1)), 뇌터 환이다([[noetherian-ring|뇌터 환]]의 (2)). 따라서 앞의 세 성질은 (1), (2), (3)이다. $n \ge 2$이면 (4)에 의해 주 아이디얼 정역이 아니다. $n = 0$이면 $P \cong F$이고 체 $F$는 주 아이디얼 정역이다(뇌터 환의 (2)). $n = 1$이면 떼기의 (4)의 (i)에 의해 $P \cong F[X]$이고 $F[X]$는 주 아이디얼 정역이다([[principal-ideal-domain|주 아이디얼 정역]]의 (2)). $\theta : D \to P$가 환 동형사상이고 $J$가 $P$의 아이디얼이면, $\{x \in D : \theta(x) \in J\}$는 $D$의 아이디얼이고, 이것이 $aD$이면 $J = \theta(a)P$이다. 그러므로 두 경우 모두 $P$는 주 아이디얼 정역이다.
:::

## 예시와 반례

:::example[두 부정원의 정수 계수 다항식환]
$\mathbb{Z}$는 유일 인수분해 정역이고 뇌터 환이므로 $\mathbb{Z}[X, Y]$도 유일 인수분해 정역이고 뇌터 환입니다. 가역원은 $1$과 $-1$뿐입니다. $X^2 - Y^2 = (X + Y)(X - Y) = (-X - Y)(Y - X)$의 두 분해는 인수마다 $-1$을 곱한 것이므로 본질적으로 같습니다.
:::

:::counterexample[정역이 아닌 계수환의 상수가 아닌 가역원]
$\mathbb{Z}_4[X, Y]$에서 $f = [1] + [2]XY$라 하면 $f^2 = [1] + [4]XY + [4]X^2Y^2 = [1]$입니다. $f$는 상수가 아닌 가역원입니다. (1)의 둘째 문장에서 $R$이 정역이라는 가정을 뺄 수 없습니다.
:::

:::counterexample[생성원 하나로 적을 수 없는 아이디얼]
$\mathbb{R}[X, Y]$에서 $I = X\,\mathbb{R}[X, Y] + Y\,\mathbb{R}[X, Y]$는 상수항이 $0$인 다항식 전체입니다. 상수항이 $0$인 다항식의 항은 모두 $X$나 $Y$로 나누어떨어지기 때문입니다. (4)에 의해 이 아이디얼은 주 아이디얼이 아닙니다. 한편 (3)이 말하는 대로 유한 개, 여기서는 두 개의 원소로 생성됩니다.
:::

## 확인 질문

:::check[$\mathbb{Z}[X]$와 동형인 $\mathbb{Z}[X_1]$은 주 아이디얼 정역인가? (4)에서 바로 나오는가?]
주 아이디얼 정역이 아니지만 (4)에서 바로 나오지는 않습니다. (4)는 $n \ge 2$일 때만 말합니다. $\mathbb{Z}[X_1]$에서는 $2$와 $X_1$로 생성한 아이디얼이 주 아이디얼이 아닙니다. 생성원 $d$가 있다면 $2$를 나누므로 $1$, $-1$, $2$, $-2$ 가운데 하나인데, $2$나 $-2$는 $X_1$을 나누지 않고, $1$이나 $-1$은 상수항이 짝수인 다항식만 있는 이 아이디얼에 들지 않습니다.
:::

:::check[(2)와 (3)의 귀납에서 $R$이 체인 경우만 다루면 왜 부족한가?]
귀납의 다음 단계에서 계수환은 $B = R[X_1, \dots, X_{n-1}]$입니다. $n \ge 2$이면 $R$이 체여도 $B$는 체가 아닙니다. $X_1$은 상수가 아니므로 (1)에 의해 가역원이 아니기 때문입니다. 그래서 한 변수의 정리가 체가 아닌 계수환에서도 성립한다는 것이 필요합니다.
:::
