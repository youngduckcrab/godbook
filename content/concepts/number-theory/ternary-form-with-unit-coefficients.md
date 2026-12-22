---
title: 가역원을 계수로 갖는 세 변수 대각형
title_en: Ternary Diagonal Forms with Unit Coefficients
aliases: [가역원 계수의 세 변수 이차 형식, 법 p 의 ax² + by² = e, "ternary form with unit coefficients"]
kind: theorem
field: number-theory
msc: ["11D88", "11E95", "11T06"]
level: undergrad
summary: "p 가 홀수인 소수이고 a, b, c 가 p진 정수환의 가역원이면 ax² + by² + cz² = 0 은 p진수체에서 (0, 0, 0) 이 아닌 해를 갖고, z = 1 인 p진 정수해도 갖는다. 법 p 에서 ax² 의 값과 e − by² 의 값을 세면 겹치는 것이 있고, 그 해를 단순근 올리기로 p진 정수해로 올린다. p = 2 이면 성립하지 않는 예가 있다."
requires: [prime-number, number-of-elements-is-unique, disjoint-union-count, integers-modulo-n, congruence-modulo-n, even-and-odd, field, formal-derivative, squares-in-a-finite-field, p-adic-numbers, p-adic-integers, hensel-lemma-simple-roots, local-solvability]
proof: full
sources:
  - ref: aitken-lemmermeyer-hasse
    loc: "3. Parametrizing Conics, Lemma 3 과 그 증명, 뒤의 두 Remark, p.7"
    checked: original
    note: "출처의 Lemma 3 은 소수 p 와 원소가 p 개인 체의 0 이 아닌 a, b 에 대하여 ax₀² + by₀² = 1 인 x₀, y₀ 이 있다는 것이고, p = 2 도 넣는다. (1)은 p 가 홀수일 때 오른쪽을 아무 e 로 둔 것이다. 출처의 증명은 b⁻¹(1 − at²) 이 모든 t 에서 제곱이 아니라고 하고 오일러의 판정법으로 근이 너무 많은 다항식을 얻는 것이다. 이 항목은 다항식을 쓰지 않고 두 집합의 원소를 센다. 출처의 Remark 는 이 결과를 오일러의 것이라 하고 네 제곱수의 합의 문제에서 나왔다고 적는다. 거기에 쓰이는 방정식으로 든 원소가 p 개인 체의 −x² − y² = 1 은 확인 질문 '$x^2 + y^2 + z^2 = 0$은 어느 $\\mathbb{Q}_p$에서 풀립니까?' 에서 p 가 홀수인 경우와 같은 방정식이다. 둘째 Remark 는 원소가 7 개인 체에서 x² + y² = 1 의 점 8 개를 그린 그림을 들고, 예시 '법 7 에서 3x² + 5y² = 1 풀기' 는 계수가 다른 같은 꼴의 방정식이다."
  - ref: aitken-lemmermeyer-hasse
    loc: "2. Background 의 Example 1, p.3 과 Exercise 1–4, p.5; Appendix A, Proposition 5, p.16"
    checked: original
    note: "출처의 연습문제는 곱 abc 가 0 이 아니고 제곱 인수가 없을 때 ax² + by² + cz² = 0 의 국소에서의 해와 르장드르 정리의 관계를 묻는다. 살펴야 할 소수로 홀수인 소수 p | abc 만 남는 까닭이 (2)이다. Proposition 5 는 단순근을 올리는 헨젤 보조정리이고, (2)의 증명의 마지막 단계와 같은 도구이다."
status: reviewed
review_note: "2026-12-22 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-22
added: 2026-12-22
---

:::statement
$p$는 [[prime-number|소수]]이고 $\mathbb{Z}_p$는 [[integers-modulo-n|법 p의 정수]]의 체이다. $p$진수체 $\mathbb{Q}_p$와 유리수를 그 원소로 읽는 약속은 [[p-adic-numbers|p진수체]]의 것이고, $p$진 정수환 $\widehat{\mathbb{Z}}_p$와 그 가역원의 군 $\widehat{\mathbb{Z}}_p^{\times}$은 [[p-adic-integers|p진 정수환]]의 것이다.

1. (법 $p$의 해) $p$가 홀수이고 $a, b, e \in \mathbb{Z}_p$이며 $a \ne [0]$, $b \ne [0]$이라 하자. 그러면 $ax^2 + by^2 = e$인 $x, y \in \mathbb{Z}_p$가 있다.
2. ($\mathbb{Q}_p$의 해) $p$가 홀수이고 $a, b, c \in \widehat{\mathbb{Z}}_p^{\times}$이라 하자. 그러면
   $$
   ax^2 + by^2 + c = 0
   $$
   인 $x, y \in \widehat{\mathbb{Z}}_p$가 있다. 따라서 $ax^2 + by^2 + cz^2 = 0$은 $\mathbb{Q}_p$에서 $(0, 0, 0)$이 아닌 해 $(x, y, 1)$을 갖는다. 특히 $a$, $b$, $c$가 $p$로 나누어떨어지지 않는 정수이면, $ax^2 + by^2 + cz^2 = 0$은 [[local-solvability|국소에서 풀린다는 것]]의 뜻으로 $\mathbb{Q}_p$에서 풀린다.
3. ($p = 2$의 반례) $1 \in \widehat{\mathbb{Z}}_2^{\times}$이지만, $\mathbb{Q}_2$에서 $x^2 + y^2 + z^2 = 0$의 해는 $(0, 0, 0)$뿐이다.
:::

:::english
Let $p$ be a prime number and let $\mathbb{Z}_p$ be the field of integers modulo $p$. The field $\mathbb{Q}_p$ of $p$-adic numbers and the convention of reading rational numbers as its elements are those of the entry on $p$-adic numbers, and the ring $\widehat{\mathbb{Z}}_p$ of $p$-adic integers with its group of units $\widehat{\mathbb{Z}}_p^{\times}$ is that of the entry on $p$-adic integers.

1. (Solutions modulo $p$) Let $p$ be odd and let $a, b, e \in \mathbb{Z}_p$ with $a \ne [0]$ and $b \ne [0]$. Then there are $x, y \in \mathbb{Z}_p$ with $ax^2 + by^2 = e$.
2. (Solutions in $\mathbb{Q}_p$) Let $p$ be odd and let $a, b, c \in \widehat{\mathbb{Z}}_p^{\times}$. Then there are $x, y \in \widehat{\mathbb{Z}}_p$ with
   $$
   ax^2 + by^2 + c = 0.
   $$
   Hence $ax^2 + by^2 + cz^2 = 0$ has the solution $(x, y, 1)$ in $\mathbb{Q}_p$, which is different from $(0, 0, 0)$. In particular, if $a$, $b$, $c$ are integers not divisible by $p$, then $ax^2 + by^2 + cz^2 = 0$ is solvable in $\mathbb{Q}_p$ in the sense of the entry on local solvability.
3. (Counterexample for $p = 2$) We have $1 \in \widehat{\mathbb{Z}}_2^{\times}$, but the only solution of $x^2 + y^2 + z^2 = 0$ in $\mathbb{Q}_2$ is $(0, 0, 0)$.
:::

## 직관

$ax^2 + by^2 + cz^2 = 0$이 모든 곳에서 국소에서 풀리는지 알려면 소수를 끝없이 살펴야 할 것처럼 보입니다. (2)는 그럴 필요가 없다고 말합니다. $a$, $b$, $c$가 $0$이 아닌 정수이면 $2abc$를 나누는 소수는 유한 개이고, 나머지 소수에서는 계수가 무엇이든 풀립니다.

왜 그럴까요? 법 $p$에서는 제곱인 원소가 전체의 절반보다 조금 많습니다. $p = 2m + 1$이면 $[0]$을 넣어 $m + 1$개입니다. $ax^2$ 꼴의 값도 $m + 1$개, $e - by^2$ 꼴의 값도 $m + 1$개인데 자리는 $2m + 1$개뿐이므로 두 값이 만나는 곳이 있습니다. 한 변수로는 모자라지만 두 변수의 제곱이면 법 $p$의 모든 값을 얻습니다.

법 $p$의 해를 $p$진수체의 해로 바꾸는 일은 헨젤 보조정리가 합니다. 한 변수를 고정하고 나머지 한 변수의 이차방정식으로 보는데, 이때 움직일 변수의 값이 $[0]$이 아니어야 단순근이 됩니다. $c$가 가역원이라는 가정이 여기서 쓰입니다. 법 $p$에서 $ax^2 + by^2 = -c$이고 오른쪽이 $[0]$이 아니므로 $x$와 $y$가 함께 $[0]$일 수는 없습니다.

$p = 2$에서는 두 단계가 모두 달라집니다. 법 $2$에서 해를 찾는 것은 쉽지만, 이차식의 도함수 $2ax$가 법 $2$에서 $[0]$이 되어 단순근이 없습니다. (3)은 증명만 막히는 것이 아니라 결론도 거짓이 될 수 있음을 보여 줍니다.

## 증명

:::idea
(1)은 $\{ax^2\}$과 $\{e - by^2\}$의 원소를 세어 두 집합이 만남을 보인다. (2)는 (1)의 해에서 $[0]$이 아닌 좌표를 단순근으로 하는 이차식을 만들어 올린다. (3)은 원시해를 법 $4$로 줄인다.
:::

:::hint
$p = 2m + 1$일 때 $\mathbb{Z}_p$에서 제곱인 원소는 $[0]$까지 $m + 1$개입니다.
:::

:::hint
$x_0 \ne [0]$이면 $y$를 고정하고 $aX^2 + (by^2 + c)$를 $X$의 다항식으로 봅니다.
:::

:::proof
**(1)의 증명.** [[squares-in-a-finite-field|유한체의 제곱인 원소]]의 (1)에 의해 $p = 2m + 1$인 자연수 $m$이 있고 $\mathbb{Z}_p$의 $[0]$이 아닌 제곱인 원소는 $m$개이다. $[0] = [0]^2$이므로 제곱인 원소 전체의 집합 $Q$의 원소는 $m + 1$개이다. $a \ne [0]$이고 $b \ne [0]$이므로 $\mathbb{Z}_p$에서 $\mathbb{Z}_p$로 가는 두 함수, 곧 $u$에 $au$를 대응시키는 것과 $u$에 $e - bu$를 대응시키는 것은 단사이다. 따라서
$$
\begin{gathered}
A = \{ax^2 : x \in \mathbb{Z}_p\}, \\
B = \{e - by^2 : y \in \mathbb{Z}_p\}
\end{gathered}
$$
는 $Q$의 두 단사 함수에 의한 상이고 원소가 $m + 1$개씩이다([[number-of-elements-is-unique|원소의 개수는 하나로 정해진다]]의 (2)). $A \cap B$가 공집합이라면 [[disjoint-union-count|서로소인 합집합의 원소의 개수]]의 (1)에 의해 $A \cup B$의 원소는 $2m + 2$개이다. 그러나 $A \cup B \subseteq \mathbb{Z}_p$이고 $\mathbb{Z}_p$의 원소는 $2m + 1$개이므로 [[number-of-elements-is-unique|원소의 개수는 하나로 정해진다]]의 (3)에 어긋난다. 따라서 $ax^2 = e - by^2$인 $x, y \in \mathbb{Z}_p$가 있다.

**(2)의 증명.** $\operatorname{red}_1 : \widehat{\mathbb{Z}}_p \to \mathbb{Z}_p$는 [[p-adic-integers|p진 정수환]]의 (5)의 법 $p$로 줄이는 환 준동형이다. $\bar a = \operatorname{red}_1(a)$, $\bar b = \operatorname{red}_1(b)$, $\bar c = \operatorname{red}_1(c)$라 하자. $a$, $b$, $c$가 가역원이므로 셋 다 $[0]$이 아니다(그 항목의 (5)의 (iv)). (1)에 의해
$$
\bar a x_0^2 + \bar b y_0^2 = -\bar c
$$
인 $x_0, y_0 \in \mathbb{Z}_p$가 있다. $-\bar c \ne [0]$이므로 $x_0$, $y_0$ 가운데 적어도 하나는 $[0]$이 아니다. $a$, $b$의 자리와 $x$, $y$의 자리를 함께 바꾸어도 가정과 결론이 그대로이므로 $x_0 \ne [0]$이라 해도 된다.

$\operatorname{red}_1(y) = y_0$인 $y \in \widehat{\mathbb{Z}}_p$를 하나 잡고(그 항목의 (5)의 (ii))
$$
f = aX^2 + (by^2 + c) \in \widehat{\mathbb{Z}}_p[X]
$$
라 하자. $f$를 법 $p$로 줄인 다항식은 $\bar f = \bar a X^2 + (\bar b y_0^2 + \bar c)$이고 $\bar f(x_0) = [0]$이다. $\bar f$의 [[formal-derivative|형식적 도함수]]의 $x_0$에서의 값은 $[2]\bar a x_0$이다. $p$가 홀수인 소수이므로 $p \nmid 2$이고, 세 인수가 모두 $[0]$이 아니므로 이 값은 체 $\mathbb{Z}_p$에서 $[0]$이 아니다. 곧 $x_0$은 $\bar f$의 단순근이다. [[hensel-lemma-simple-roots|단순근 올리기]]의 (2)의 (i)에 의해 $f(x) = 0$인 $x \in \widehat{\mathbb{Z}}_p$가 있다. 이것이 $ax^2 + by^2 + c = 0$이다. $(x, y, 1)$은 셋째 좌표가 $0$이 아니다. $p$로 나누어떨어지지 않는 정수는 $\widehat{\mathbb{Z}}_p$의 가역원이므로(그 항목의 (2)의 (iv)) 마지막 문장도 성립한다.

**(3)의 증명.** $(0, 0, 0)$이 아닌 해가 있다고 하자. [[local-solvability|국소에서 풀린다는 것]]의 (3)의 (ii)를 $p = 2$, 지수 $2$, $n = 2$에 쓰면, $x^2 + y^2 + z^2 \equiv 0 \pmod 4$이고 적어도 하나가 홀수인 정수 $x$, $y$, $z$가 있다. 짝수의 제곱은 $4$의 배수이고, 홀수의 제곱은 $(2j + 1)^2 = 4(j^2 + j) + 1$이므로 법 $4$로 $1$과 합동이다. 셋 가운데 홀수의 개수를 $h$라 하면 $x^2 + y^2 + z^2 \equiv h \pmod 4$이고 $1 \le h \le 3$이므로 $0$과 합동일 수 없다. 모순이다.
:::

(1)의 셈은 $a$, $b$가 $[0]$이 아니라는 것과 $p$가 홀수라는 것만 씁니다. $e = [0]$이어도 되지만, 그때 얻는 해는 $([0], [0])$일 수도 있습니다.

## 예시와 반례

:::example[법 7 에서 3x² + 5y² = 1 풀기]
$7 = 2 \cdot 3 + 1$이고 법 $7$의 제곱은 $0$, $1$, $2$, $4$의 네 개입니다. $3x^2$의 값은 $0$, $3$, $6$, $5$이고, $1 - 5y^2$의 값은 $1$, $3$, $5$, $2$입니다. 네 개씩이므로 겹쳐야 하고, 실제로 $3$과 $5$가 겹칩니다. $3$은 $x^2 = 1$과 $y^2 = 1$에서 나왔으므로 $x = y = [1]$이 해입니다. $3 + 5 = 8 \equiv 1$입니다.
:::

:::example[5진수체에서 x² + 2y² + 3z² = 0]
$1$, $2$, $3$은 $5$로 나누어떨어지지 않으므로 (2)를 쓸 수 있습니다. 법 $5$에서 $1^2 + 2 \cdot 1^2 = 3 \not\equiv -3$이지만 $2^2 + 2 \cdot 2^2 = 12 \equiv 2 \equiv -3$입니다. $y = 2$를 고정하면 $f = X^2 + 11$이고 $f(2) = 15 \equiv 0$, $f'(2) = 4 \not\equiv 0 \pmod 5$입니다. 따라서 $x^2 = -11$이고 $x \equiv 2 \pmod 5$인 $x \in \widehat{\mathbb{Z}}_5$가 있고, $(x, 2, 1)$이 해입니다. 세 계수가 모두 양수이므로 실수해는 $(0, 0, 0)$뿐입니다.
:::

:::counterexample[계수 하나가 3 으로 나누어떨어지는 x² + y² − 3z² = 0]
가역원이라는 가정이 하나만 깨져도 (2)의 결론이 거짓이 될 수 있습니다. $p = 3$에서 $x^2 + y^2 \equiv 3z^2 \pmod 9$라 합시다. 법 $3$에서 $x^2 + y^2 \equiv 0$이고 제곱은 $0$이나 $1$이므로 $x$, $y$가 모두 $3$의 배수입니다. 그러면 $9 \mid 3z^2$이므로 $z$도 $3$의 배수입니다. [[local-solvability|국소에서 풀린다는 것]]의 (3)의 (ii)에 의해 이 방정식은 $\mathbb{Q}_3$에서 풀리지 않습니다.
:::

:::counterexample[변수가 둘인 x² − 2y² = 0]
세 변수의 제곱이 있다는 것도 중요합니다. $\mathbb{Q}_5$에서 $1$과 $-2$는 가역원이지만 $x^2 - 2y^2 = 0$의 해는 $(0, 0)$뿐입니다. $y \ne 0$이면 $(x/y)^2 = 2$인데, $\mathbb{Q}_5$에서 $X^2 - 2$의 근은 $\widehat{\mathbb{Z}}_5$에 들고([[hensel-lemma-simple-roots|단순근 올리기]]의 (4)) 법 $5$로 줄이면 제곱하여 $2$가 됩니다. 법 $5$의 제곱은 $0$, $1$, $4$뿐입니다.
:::

## 확인 질문

:::check[$x^2 + y^2 + z^2 = 0$은 어느 $\mathbb{Q}_p$에서 풀립니까?]
세 계수 $1$은 어느 $p$에서나 가역원입니다. $p$가 홀수이면 (2)에 의해 풀리고, $p = 2$이면 (3)에 의해 풀리지 않습니다. $\mathbb{R}$에서도 풀리지 않습니다.
:::

:::check[(2)의 증명에서 $c$가 가역원이 아니고 $c = p$이면 어느 문장이 깨집니까?]
$\bar c = [0]$이므로 (1)이 주는 해가 $x_0 = y_0 = [0]$일 수 있고, 그러면 올릴 단순근이 없습니다. $\bar a x_0^2 + \bar b y_0^2 = [0]$이 $([0], [0])$이 아닌 해를 가지면 증명은 그대로 이어집니다. 예를 들어 $p = 5$, $a = b = 1$, $c = 5$이면 $1^2 + 2^2 \equiv 0 \pmod 5$이므로 $\mathbb{Q}_5$에서 풀립니다.
:::
