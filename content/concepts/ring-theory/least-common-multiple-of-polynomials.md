---
title: 다항식의 최소공배수
title_en: Least Common Multiple of Polynomials
aliases: [다항식의 최소공배수, 공배수, lcm of polynomials, least common multiple of polynomials]
kind: definition
field: ring-theory
msc: ["12E05", "13A05"]
level: undergrad
summary: 체 위의 영이 아닌 다항식 몇 개의 공배수 전체가 영이 아닌 아이디얼이라는 것을 보이고, 그 모닉 생성원을 최소공배수로 정의한다. 공배수는 정확히 최소공배수의 배수이고, 최소공배수는 영이 아닌 공배수 가운데 차수가 가장 작으며, 서로 다른 모닉 기약 다항식들의 최소공배수는 그 곱이라는 것을 증명한다.
requires: [set, function, finite-set, image-of-finite-set, ring, field, integral-domain, ideal, polynomial-ring, degree-of-a-polynomial, divisibility-in-integral-domains, principal-ideal-domain, irreducible-polynomial, finite-products-in-a-commutative-ring, product-over-a-finite-set-in-a-commutative-ring, integers-modulo-n, ring-examples, finite-integral-domain-is-a-field]
proof: full
sources:
  - ref: judson-abstract-algebra
    loc: "22장 Finite Fields, 22.2절 Polynomial Codes 의 BCH 부호의 정의, p.287; Theorem 22.22 의 증명, p.288; Example 22.23, pp.288–289; 2장 The Integers, 2.4절 Exercises 의 23–25, pp.25–26; 9장 Isomorphisms, 9.4절 Exercises 의 54, p.124"
    checked: original
    note: "출처는 BCH 부호의 생성 다항식을 g(x) = lcm[m_1(x), m_2(x), …, m_{2r}(x)] 로 정하고(p.287), Theorem 22.22 의 증명(p.288)에서 'The smallest such polynomial is g(t) = lcm[m_1(t), …, m_{2r}(t)]' 라고 쓴다. 출처 전체에서 'lcm', 'common multiple', 'least common' 을 찾으면 다항식의 최소공배수는 이 두 곳에만 나오고 정의는 없다. 정의가 있는 것은 정수의 경우로, 2.4절 연습문제 23(pp.25–26)은 영이 아닌 두 정수 a, b 의 최소공배수를 a 와 b 가 모두 나누고 a 와 b 가 함께 나누는 모든 정수를 나누는 음이 아닌 정수로 정의하고 존재와 유일성을 증명하게 하며, 연습문제 25(p.26)는 lcm(a, b) = ab 인 것이 정확히 gcd(a, b) = 1 일 때라는 것을 보이게 하는데 이것은 이 항목의 (5)의 정수판에 해당한다. 또 9.4절 연습문제 54(p.124)는 정수에서 ⟨m⟩ ∩ ⟨n⟩ = ⟨l⟩ 인 것이 정확히 l = lcm(m, n) 일 때라는 것을 증명하게 한다. 이 항목의 정의는 이 둘을 F[X] 로 옮긴 꼴이다(공배수의 아이디얼과 그 모닉 생성원). 출처 Example 22.23(pp.288–289)은 g(x) 를 ω 의 최소다항식과 ω³ 의 최소다항식(출처는 이것을 m_2(x) 로 적는다)의 곱으로 적으며, 서로 다른 두 모닉 기약 다항식의 곱이라는 점에서 이 항목의 (5)의 경우이다."
status: reviewed
added: 2026-12-20
review_note: "2026-12-20 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-20
---

:::statement
$F$가 [[field|체]]이고 $F[X]$가 [[polynomial-ring|다항식환]]이라 하자. 나누어떨어짐 $g \mid f$는 [[polynomial-ring|다항식환]]의 (6)의 것이고, 차수, 최고차계수, 모닉은 [[degree-of-a-polynomial|다항식의 차수]]의 것이며, 아이디얼과 주 아이디얼 $gF[X]$는 [[ideal|아이디얼]]의 것이고, 연관원은 [[divisibility-in-integral-domains|정역의 나누어떨어짐과 기약원]]의 것이며, 기약은 [[irreducible-polynomial|기약 다항식]]의 것이다. 유한집합 위의 곱 $\prod_{f \in S}$는 [[product-over-a-finite-set-in-a-commutative-ring|가환환 값의 유한집합 위의 곱]]의 것이다.

$S$가 공집합이 아니고 영다항식을 원소로 갖지 않는 $F[X]$의 유한 부분집합이라 하자. $h \in F[X]$가 모든 $f \in S$에서 $f \mid h$를 만족할 때 $h$를 $S$의 **공배수**(common multiple)라 하고, 공배수 전체의 집합을 $M(S)$로 쓴다($M(S)$는 이 항목에서 쓰는 이름이다).

1. (정의) $M(S)$는 $F[X]$의 아이디얼이고 $\prod_{f \in S} f \in M(S)$이며 $M(S) \ne \{0\}$이다. 따라서 $M(S) = gF[X]$인 모닉 다항식 $g$가 정확히 하나 있다. 이 $g$를 $S$의 **최소공배수**(least common multiple)라 하고 $\operatorname{lcm} S$로 쓴다.
2. (성질)
   - (i) $\operatorname{lcm} S$는 모닉 다항식이고 $S$의 공배수이다. 곧 모든 $f \in S$에서 $f \mid \operatorname{lcm} S$이다.
   - (ii) $h \in F[X]$가 $S$의 공배수인 것은 정확히 $\operatorname{lcm} S \mid h$일 때이다.
   - (iii) 영이 아닌 모든 공배수 $h$에서 $\deg(\operatorname{lcm} S) \le \deg h$이다.
   - (iv) $\operatorname{lcm} S \mid \prod_{f \in S} f$이다.
3. (판정) $g$가 모닉 다항식이고 $S$의 공배수이며, $S$의 모든 공배수 $h$에서 $g \mid h$이면 $g = \operatorname{lcm} S$이다. 또 $g$가 모닉 다항식이고 $S$의 공배수이며 $g \mid \operatorname{lcm} S$이어도 $g = \operatorname{lcm} S$이다.
4. (작은 경우와 합치기)
   - (i) $f \ne 0$이고 $c$가 $f$의 최고차계수이면 $\operatorname{lcm}\{f\} = c^{-1} f$이다. 특히 $f$가 모닉이면 $\operatorname{lcm}\{f\} = f$이다.
   - (ii) $T$도 (1)의 $S$와 같은 조건을 만족하고 $S \subseteq T$이면 $\operatorname{lcm} S \mid \operatorname{lcm} T$이다.
   - (iii) $g \in F[X]$, $g \ne 0$이면 $\operatorname{lcm}(S \cup \{g\}) = \operatorname{lcm}\{\operatorname{lcm} S, g\}$이다.
5. (서로 다른 모닉 기약 다항식) $S$의 원소가 모두 모닉 기약 다항식이면 $\operatorname{lcm} S = \prod_{f \in S} f$이다.
6. (열의 최소공배수) $r$이 자연수이고 $f_1, \dots, f_r$이 영이 아닌 $F[X]$의 원소의 열이면 $\{f_1, \dots, f_r\}$은 (1)의 조건을 만족한다. $\operatorname{lcm}(f_1, \dots, f_r)$은 $\operatorname{lcm}\{f_1, \dots, f_r\}$을 뜻한다. 따라서 항의 순서를 바꾸거나 같은 항을 되풀이해도 값이 같다.

기호 $\operatorname{lcm}$은 군론 2 강의에서 정의한 정수의 최소공배수와 같은 글자이지만, 이 항목의 $\operatorname{lcm}$은 $F[X]$의 원소이고 그 인자는 다항식이다.
:::

:::english
Let $F$ be a field and $F[X]$ the polynomial ring. Divisibility, degree, leading coefficients, monic polynomials, ideals and principal ideals $gF[X]$, associates, irreducibility and products $\prod_{f \in S}$ over finite sets are those of the corresponding entries.

Let $S$ be a nonempty finite subset of $F[X]$ not containing the zero polynomial. An $h \in F[X]$ with $f \mid h$ for every $f \in S$ is called a **common multiple** of $S$; the set of common multiples is written $M(S)$ (a name used in this entry).

1. (Definition) $M(S)$ is an ideal of $F[X]$, $\prod_{f \in S} f \in M(S)$ and $M(S) \ne \{0\}$. Hence there is exactly one monic polynomial $g$ with $M(S) = gF[X]$. This $g$ is called the **least common multiple** of $S$ and written $\operatorname{lcm} S$.
2. (Properties)
   - (i) $\operatorname{lcm} S$ is monic and a common multiple of $S$: $f \mid \operatorname{lcm} S$ for all $f \in S$.
   - (ii) $h$ is a common multiple of $S$ exactly when $\operatorname{lcm} S \mid h$.
   - (iii) $\deg(\operatorname{lcm} S) \le \deg h$ for every nonzero common multiple $h$.
   - (iv) $\operatorname{lcm} S \mid \prod_{f \in S} f$.
3. (Criterion) If $g$ is monic, a common multiple of $S$, and $g \mid h$ for every common multiple $h$, then $g = \operatorname{lcm} S$. Also, if $g$ is monic, a common multiple of $S$, and $g \mid \operatorname{lcm} S$, then $g = \operatorname{lcm} S$.
4. (Small cases and merging)
   - (i) If $f \ne 0$ has leading coefficient $c$, then $\operatorname{lcm}\{f\} = c^{-1} f$; in particular $\operatorname{lcm}\{f\} = f$ when $f$ is monic.
   - (ii) If $T$ satisfies the same conditions as $S$ and $S \subseteq T$, then $\operatorname{lcm} S \mid \operatorname{lcm} T$.
   - (iii) If $g \ne 0$, then $\operatorname{lcm}(S \cup \{g\}) = \operatorname{lcm}\{\operatorname{lcm} S, g\}$.
5. (Distinct monic irreducibles) If every element of $S$ is a monic irreducible polynomial, then $\operatorname{lcm} S = \prod_{f \in S} f$.
6. (Lcm of a sequence) If $r$ is a natural number and $f_1, \dots, f_r$ is a sequence of nonzero elements of $F[X]$, then $\{f_1, \dots, f_r\}$ satisfies the condition of (1), and $\operatorname{lcm}(f_1, \dots, f_r)$ means $\operatorname{lcm}\{f_1, \dots, f_r\}$. Hence reordering or repeating terms does not change the value.

The symbol $\operatorname{lcm}$ is the same as for the least common multiple of integers, but the $\operatorname{lcm}$ of this entry is an element of $F[X]$ and its arguments are polynomials.
:::

## 직관

정수에서 영이 아닌 $a$와 $b$의 공배수 전체는 $\mathbb{Z}$의 아이디얼 $a\mathbb{Z} \cap b\mathbb{Z}$이고, 그 아이디얼을 생성하는 $0$ 이상의 정수가 최소공배수입니다. 체 위의 다항식환도 주 아이디얼 정역이므로 같은 일을 할 수 있습니다. 다만 생성원은 영이 아닌 상수배만큼의 자유가 있어서, 모닉인 것을 골라 하나로 정합니다(이것은 "고르기"가 아니라 최고차계수로 나누는 계산입니다).

"최소"라는 이름은 (2)의 (iii)에서 옵니다. 영이 아닌 공배수 가운데 차수가 가장 작습니다. 그러나 정의에서 더 쓸모 있는 것은 (2)의 (ii)입니다. 어떤 다항식이 $S$의 모든 원소로 나누어떨어지는지 묻는 것은 그 다항식이 $\operatorname{lcm} S$ 하나로 나누어떨어지는지 묻는 것과 같습니다. 부호 이론에서 "여러 원소를 모두 근으로 갖는 다항식"을 다룰 때 이 성질이 그대로 쓰입니다.

서로 다른 모닉 기약 다항식들은 공통 인수가 없으므로 최소공배수가 그냥 곱입니다((5)). 겹치는 인수가 있으면 곱이 최소공배수가 아닐 수 있습니다(아래 예).

## 증명

:::idea
공배수 전체는 $\bigcap_{f \in S} fF[X]$이므로 아이디얼이고, 곱 $\prod_{f \in S} f$를 품으므로 $\{0\}$이 아니다. $F[X]$가 주 아이디얼 정역이라 모닉 생성원이 하나뿐이다. (5)는 원소의 개수에 대한 귀납법과 "기약원은 소원"으로 한다.
:::

:::hint
(5)에서 $t \in S$를 하나 두고, $S - \{t\}$의 곱이 $\operatorname{lcm} S$를 나눈다는 것(귀납 가정)과 $t$가 그 곱을 나누지 않는다는 것을 합친다.
:::

:::proof
**쓰는 사실.** [[polynomial-ring|다항식환]]을 "다항식환 항목", [[degree-of-a-polynomial|다항식의 차수]]를 "차수 항목", [[ideal|아이디얼]]을 "아이디얼 항목", [[divisibility-in-integral-domains|정역의 나누어떨어짐과 기약원]]을 "나누어떨어짐 항목", [[principal-ideal-domain|주 아이디얼 정역]]을 "PID 항목", [[irreducible-polynomial|기약 다항식]]을 "기약 항목", [[product-over-a-finite-set-in-a-commutative-ring|가환환 값의 유한집합 위의 곱]]을 "곱 항목"으로 줄여 부르고 그 번호로 인용한다. 차수 항목의 (6)에 의해 $F[X]$는 [[integral-domain|정역]]이다.

**1의 증명.** $M(S)$가 아이디얼임: 다항식환 항목의 (6)의 (i)에 의해 모든 $f$에서 $f \mid 0$이므로 $0 \in M(S)$이다. $h_1, h_2 \in M(S)$이고 $u \in F[X]$이면, 각 $f \in S$에서 다항식환 항목의 (6)의 (iii)에 의해 $f \mid h_1 - h_2$이고 $f \mid h_1 u$이다. $F[X]$는 가환이므로 아이디얼 항목의 (1)에 의해 $M(S)$는 아이디얼이다.

$P = \prod_{f \in S} f$라 하면 곱 항목의 (9)에 의해 모든 $f \in S$에서 $f \mid P$이므로 $P \in M(S)$이다. $S$의 원소는 모두 $0$이 아니고 $F[X]$가 정역이므로 곱 항목의 (8)에 의해 $P \ne 0$이고, $M(S) \ne \{0\}$이다. PID 항목의 (2)와 (4)의 (i)에 의해 $M(S) = gF[X]$인 모닉 다항식 $g$가 정확히 하나 있다.

**2의 증명.** (i) PID 항목의 (4)의 (i)에 의해 $\operatorname{lcm} S \in M(S)$이다. (ii) PID 항목의 (4)의 (i)에 의해 $h \in M(S)$인 것은 정확히 $\operatorname{lcm} S \mid h$일 때이다. (iii) PID 항목의 (4)의 (i)의 차수 부분이다. (iv) (1)의 증명에서 $P \in M(S)$이므로 (ii)에 의해서이다.

**3의 증명.** 첫 문장의 가정 아래에서는 (2)의 (i)에 의해 $\operatorname{lcm} S$가 공배수이므로 $g \mid \operatorname{lcm} S$이고, 둘째 문장의 가정이 성립한다. 따라서 둘째 문장만 보이면 된다. $g$가 공배수이므로 (2)의 (ii)에 의해 $\operatorname{lcm} S \mid g$이다. $g \mid \operatorname{lcm} S$와 합치면 나누어떨어짐 항목의 (1)에 의해 $gF[X] = (\operatorname{lcm} S)F[X] = M(S)$이고, (1)의 유일성에 의해 $g = \operatorname{lcm} S$이다.

**4의 증명.** (i) PID 항목의 (3)에 의해 $g = c^{-1} f$는 모닉이고 $gF[X] = fF[X]$이다. 나누어떨어짐 항목의 (1)에 의해 $fF[X]$는 정확히 $f$의 배수 전체, 곧 $M(\{f\})$이므로 (1)의 유일성에 의해 $\operatorname{lcm}\{f\} = g$이다. $f$가 모닉이면 $c = 1$이다.

(ii) $\operatorname{lcm} T$는 $T$의 공배수이고 $S \subseteq T$이므로 $S$의 공배수이다. (2)의 (ii)에 의해 $\operatorname{lcm} S \mid \operatorname{lcm} T$이다.

(iii) $S' = S \cup \{g\}$와 $S'' = \{\operatorname{lcm} S, g\}$는 둘 다 (1)의 조건을 만족한다(유한집합에 원소 하나를 더한 것이고 $\operatorname{lcm} S \ne 0$). $h \in F[X]$에 대하여, $h$가 $S'$의 공배수인 것은 정확히 $h$가 $S$의 공배수이고 $g \mid h$일 때이고, (2)의 (ii)에 의해 이것은 정확히 $\operatorname{lcm} S \mid h$이고 $g \mid h$일 때, 곧 $h$가 $S''$의 공배수일 때이다. 따라서 $M(S') = M(S'')$이고, (1)의 유일성에 의해 두 최소공배수는 같다.

**5의 증명.** 자연수 $n$에 대하여 "원소가 $n$개이고 원소가 모두 모닉 기약 다항식인 $F[X]$의 부분집합 $S$에서 $\operatorname{lcm} S = \prod_{f \in S} f$"를 $Q_n$이라 하고, $n$에 대한 귀납법을 쓴다.

$n = 1$이면 $S = \{f\}$이고 $f$가 모닉이므로 (4)의 (i)과 곱 항목의 (1)의 (iii)에 의해 $\operatorname{lcm} S = f = \prod_{x \in S} x$이다.

$Q_n$이 성립한다고 하고 $S$가 원소가 $n + 1$개인 그런 집합이라 하자. $S$는 공집합이 아니므로 $t \in S$가 있다. $S_0 = S - \{t\}$는 원소가 $n$개이고 원소가 모두 모닉 기약 다항식이다. $P_0 = \prod_{f \in S_0} f$, $P = \prod_{f \in S} f$라 하면 곱 항목의 (6)의 (iii)에 의해 $P = P_0\,t$이고, 귀납 가정에 의해 $\operatorname{lcm} S_0 = P_0$이다.

$g = \operatorname{lcm} S$라 하자. $g$는 $S_0$의 공배수이므로 (2)의 (ii)에 의해 $P_0 \mid g$, 곧 $g = P_0 u$인 $u$가 있다. 또 $t \mid g = P_0 u$이다. 기약 항목의 (1)에 의해 $t$는 $F[X]$의 기약원이고, PID 항목의 (2), (6)에 의해 소원이다. $t \mid P_0$이라 하자. $S_0$의 나열 $h : \{1, \dots, n\} \to S_0$으로 $P_0 = h(1) \cdots h(n)$이므로 PID 항목의 (7)에 의해 어떤 $j$에서 $t \mid h(j)$이고, $t$와 $h(j)$가 모닉 기약 다항식이므로 기약 항목의 (3)의 (iv)에 의해 $t = h(j) \in S_0$이다. 이것은 $t \notin S_0$과 어긋나므로 $t \nmid P_0$이다. 소원의 정의에 의해 $t \mid u$, 곧 $u = tv$인 $v$가 있고 $g = P_0 t v = Pv$, 곧 $P \mid g$이다.

$P$는 모닉 다항식들의 곱이므로 모닉이고(차수 항목의 (5)를 곱의 길이에 대한 귀납법으로 쓴다), (1)의 증명에서 $S$의 공배수이다. $P \mid g = \operatorname{lcm} S$이므로 (3)의 둘째 문장에 의해 $P = \operatorname{lcm} S$이다. 따라서 $Q_{n+1}$이 성립한다.

**6의 증명.** $\{f_1, \dots, f_r\}$은 함수 $\{1, \dots, r\} \to F[X]$의 상이므로 유한집합이고([[image-of-finite-set|유한집합의 상]]), $r \ge 1$이므로 공집합이 아니며 원소가 모두 $0$이 아니다. 순서를 바꾸거나 같은 항을 되풀이한 열도 같은 집합을 상으로 가지므로 값이 같다.
:::

## 예시와 반례

:::example[법 3의 정수 위의 두 이차식의 최소공배수]
$\mathbb{Z}_3$은 체이다([[finite-integral-domain-is-a-field|유한 정역은 체이다]], [[integers-modulo-n|법 n의 정수]]). 원소 $[k]$를 대괄호 없이 적는다. $\mathbb{Z}_3[X]$에서
$$
\begin{gathered}
X^2 - 1 = (X - 1)(X + 1), \\
X^2 + X = X(X + 1)
\end{gathered}
$$
이다. $g = X^3 - X$라 하면 $g = (X^2 - 1)X = (X^2 + X)(X - 1)$이므로 $g$는 $S = \{X^2 - 1, X^2 + X\}$의 공배수이고 모닉이다. 거꾸로 $h$가 $S$의 공배수이면 $X - 1$, $X + 1$, $X$가 모두 $h$를 나눈다. 이 셋은 서로 다른 모닉 일차식이므로 기약이고([[irreducible-polynomial|기약 다항식]]의 (3)의 (ii)), (5)에 의해 그 최소공배수는 곱 $X(X - 1)(X + 1) = X^3 - X = g$이며, (2)의 (ii)에 의해 $g \mid h$이다. (3)에 의해 $\operatorname{lcm}(X^2 - 1, X^2 + X) = X^3 - X$이다. 두 다항식의 곱 $X^4 + X^3 - X^2 - X$는 차수가 $4$이어서 최소공배수가 아니다. 공통 인수 $X + 1$이 한 번 겹쳐 있기 때문이다.
:::

:::counterexample[기약이 아닌 다항식이 섞인 경우의 곱]
(5)의 가정에서 "모두 기약"을 빼면 결론이 틀릴 수 있다. 아무 체 $F$에서 $S = \{X^2, X\}$라 하자. $X \mid X^2$이므로 $X^2$은 $S$의 공배수이고 모닉이며, 공배수는 모두 $X^2$의 배수이므로 (3)에 의해 $\operatorname{lcm} S = X^2$이다. 그러나 $\prod_{f \in S} f = X^3 \ne X^2$이다. $X^2$은 기약이 아니다([[irreducible-polynomial|기약 다항식]]의 (2)).
:::

## 확인 질문

:::check[$S$에 영다항식을 넣으면 왜 최소공배수를 정의하지 않는가?]
$0 \mid h$인 것은 $h = 0$일 때뿐이므로([[polynomial-ring|다항식환]]의 (6)의 정의) 공배수는 $0$뿐이고 $M(S) = \{0\}$이다. [[principal-ideal-domain|주 아이디얼 정역]]의 (4)의 (ii)에 의해 $\{0\}$을 생성하는 것은 영다항식뿐이고, 영다항식은 모닉이 아니다.
:::

:::check[$S$에 영이 아닌 상수 다항식 $c$를 더하면 최소공배수가 바뀌는가?]
바뀌지 않는다. $c$는 [[degree-of-a-polynomial|다항식의 차수]]의 (7)에 의해 가역원이라 모든 다항식을 나누므로([[divisibility-in-integral-domains|정역의 나누어떨어짐과 기약원]]의 (3)) 공배수 전체가 그대로이다. 특히 $\operatorname{lcm}\{c\} = 1$이다((4)의 (i)).
:::

:::check[$\mathbb{Z}_3[X]$에서 $\operatorname{lcm}\{[2]X + [2]\}$는 무엇인가?]
$X + [1]$이다. 최고차계수가 $[2]$이고 $[2]^{-1} = [2]$이므로 (4)의 (i)에 의해 $[2]([2]X + [2]) = [4]X + [4] = X + [1]$이다.
:::
