---
title: 세 변수 대각형의 국소–대역 원리
title_en: Local-Global Principle for Ternary Diagonal Forms
aliases: [ax² + by² + cz² = 0 의 국소–대역 원리, 세 변수 하세–민코프스키 정리, 세 변수 하세 원리, Hasse principle for ternary diagonal forms, Hasse–Minkowski theorem in three variables]
kind: theorem
field: number-theory
msc: ["11D09", "11E12"]
level: undergrad
summary: "a, b, c 가 0 이 아닌 유리수일 때 ax² + by² + cz² = 0 이 (0, 0, 0) 이 아닌 유리수해를 갖는 것은 정확히 실수체와 모든 p진수체에서 그런 해를 가질 때이다. 계수가 정수이면 실수체와 abc 를 나누는 홀수인 소수만 살피면 되고, 2진수체의 조건은 나머지 조건에서 저절로 나온다. 홀수인 소수마다의 조건을 이차잉여로 바꾸어 르장드르 정리에 넣는다."
requires: [local-solvability, ternary-form-with-unit-coefficients, reduction-of-ternary-diagonal-forms, legendre-theorem, squares-in-p-adic-numbers, p-adic-numbers, rational-numbers-field, ring-homomorphism, squarefree-integer-for-quadratic-fields, greatest-common-divisor, prime-number, euclids-lemma, inverse-modulo-n, congruence-arithmetic, chinese-remainder-theorem, quadratic-residue, legendre-symbol, square-root-exists, order-properties-of-reals]
proof: full
sources:
  - ref: aitken-lemmermeyer-hasse
    loc: "2. Background, Theorem 1–3, p.2–3; Example 1, p.3; 2절 끝의 Exercise 1–4, p.5"
    checked: original
    note: "출처의 Exercise 1–4 는 abc 가 0 이 아니고 제곱 인수가 없는 정수일 때 르장드르 정리에서 이 원리를 끌어내라는 문제이고, 풀이는 싣지 않는다. Exercise 1 과 2 는 법 p² 의 원시해에서 좌표 둘이 p 로 나누어떨어질 수 없음을 보이고 −bc 가 법 p 의 제곱임을 얻는 것으로, (3)의 증명의 앞부분과 같은 길이다. Exercise 3 은 abc 를 나누는 홀수인 소수와 실수의 조건만으로 정수해를 얻으라는 것이고 (4)와 겹친다. 출처는 국소의 조건을 pᵏ 을 법으로 하는 합동식으로 적고(Theorem 2), p진수체로 적은 꼴은 Theorem 3 이다. 이차 동차식 전체에 대한 Theorem 1–3 은 출처도 증명하지 않는다."
  - ref: stein-algebraic-number-theory
    loc: "14.2.4절 The Local-to-Global Principle of Hasse and Minkowski, Theorem 14.2.14, p.153"
    checked: original
    note: "출처의 정리는 변수가 n 개인 대각형 a₁x₁² + ⋯ + aₙxₙ² = 0 에 대한 것이고 증명은 다른 책을 가리킨다. (1)은 n = 3 인 경우이다."
  - ref: caruso-p-adic-computations
    loc: "1.3.2절 Local-global principle, Theorem 1.10, p.15"
    checked: original
    note: "출처는 전체 차수가 2 인 다항식 P(x₁, …, xₙ) 에 대하여 같은 원리를 진술하고 증명은 다른 책을 가리킨다. 대각형이 아니어도 되고 상수항이 있어도 된다."
  - ref: liu-mcosker-legendre
    loc: "1절 Introduction 의 마지막 문단, p.2; 2절 Hasse invariant and Jacobi symbol, 첫 문단, p.3; 4절 Examples, Example 4.1, 4.2, p.7"
    checked: original
    note: "출처는 (1)을 하세–민코프스키 원리라는 이름으로 인용하고 그것으로 르장드르 정리를 증명한다. 이 항목은 방향이 반대이다. 하세–민코프스키 원리를 쓰지 않고 증명한 르장드르 정리에서 (1)을 끌어낸다. 4절은 르장드르 정리로 3x² + 5y² − 2z² = 0 은 풀리고 3x² − 5y² + z² = 0 은 풀리지 않는다고 판정한다. 예시 '5x² + 7y² = 3z²' 과 '소수 11 하나로 끝나는 5x² = 6y² + 11z²' 은 계수를 바꾸어 같은 일을 한다."
status: reviewed
review_note: "2026-12-22 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-22
added: 2026-12-22
---

:::statement
방정식이 $\mathbb{Q}$, $\mathbb{R}$, $\mathbb{Q}_p$에서 **풀린다**는 말과 **모든 곳에서 국소에서 풀린다**는 말은 [[local-solvability|국소에서 풀린다는 것]]의 뜻이다. 곧 $(0, 0, 0)$이 아닌 해가 있는지를 묻는다. $\mathbb{Q}_p$와 유리수를 그 원소로 읽는 약속은 [[p-adic-numbers|p진수체]]의 것이고, "제곱 인수가 없는 정수"는 [[squarefree-integer-for-quadratic-fields|제곱 인수가 없는 정수]], 서로소는 [[greatest-common-divisor|최대공약수]], 이차잉여는 [[quadratic-residue|이차잉여]]의 것이다. "홀수인 소수"는 $2$가 아닌 [[prime-number|소수]]이다.

$a$, $b$, $c$는 $0$이 아닌 유리수이고, 방정식
$$
ax^2 + by^2 + cz^2 = 0
$$
을 생각한다.

1. (국소–대역 원리) 이 방정식이 $\mathbb{Q}$에서 풀리는 것은 정확히 모든 곳에서 국소에서 풀릴 때이다.
2. (실수) 이 방정식이 $\mathbb{R}$에서 풀리는 것은 정확히 $a$, $b$, $c$가 모두 양수도 아니고 모두 음수도 아닐 때이다.
3. (계수를 나누는 홀수인 소수) $a$, $b$, $c$가 저마다 제곱 인수가 없는 정수이고 둘씩 서로소이며, $p$가 홀수인 소수라 하자.
   - (i) $p \mid a$이면, 이 방정식이 $\mathbb{Q}_p$에서 풀리는 것은 정확히 $-bc$가 법 $p$의 이차잉여일 때이다.
   - (ii) $p \mid b$이면, 이 방정식이 $\mathbb{Q}_p$에서 풀리는 것은 정확히 $-ca$가 법 $p$의 이차잉여일 때이다.
   - (iii) $p \mid c$이면, 이 방정식이 $\mathbb{Q}_p$에서 풀리는 것은 정확히 $-ab$가 법 $p$의 이차잉여일 때이다.
4. (유한 개의 소수) $a$, $b$, $c$가 정수라 하자. 이 방정식이 $\mathbb{Q}$에서 풀리는 것은 정확히, $\mathbb{R}$에서 풀리고 $abc$를 나누는 모든 홀수인 소수 $p$에 대하여 $\mathbb{Q}_p$에서 풀릴 때이다.
5. ($2$진수체의 조건은 빼도 된다) 이 방정식이 $\mathbb{R}$에서 풀리고 모든 홀수인 소수 $p$에 대하여 $\mathbb{Q}_p$에서 풀리면, $\mathbb{Q}$에서 풀린다. 따라서 이때 $\mathbb{Q}_2$에서도 풀린다.
:::

:::english
"Solvable" in $\mathbb{Q}$, $\mathbb{R}$ or $\mathbb{Q}_p$ and "everywhere locally solvable" are meant in the sense of the item on local solvability. That is, we ask whether there is a solution other than $(0, 0, 0)$. The field $\mathbb{Q}_p$ and the convention of reading rational numbers as its elements are those of the item on $p$-adic numbers, "squarefree integer" is that of the item on squarefree integers, coprimality that of the item on greatest common divisors, and quadratic residues are those of the item on quadratic residues. An "odd prime" is a prime different from $2$.

Let $a$, $b$, $c$ be nonzero rational numbers, and consider the equation
$$
ax^2 + by^2 + cz^2 = 0.
$$

1. (Local-global principle) This equation is solvable in $\mathbb{Q}$ if and only if it is everywhere locally solvable.
2. (Real numbers) This equation is solvable in $\mathbb{R}$ if and only if $a$, $b$, $c$ are neither all positive nor all negative.
3. (Odd primes dividing a coefficient) Suppose that $a$, $b$, $c$ are squarefree integers that are pairwise coprime, and let $p$ be an odd prime.
   - (i) If $p \mid a$, then this equation is solvable in $\mathbb{Q}_p$ if and only if $-bc$ is a quadratic residue modulo $p$.
   - (ii) If $p \mid b$, then this equation is solvable in $\mathbb{Q}_p$ if and only if $-ca$ is a quadratic residue modulo $p$.
   - (iii) If $p \mid c$, then this equation is solvable in $\mathbb{Q}_p$ if and only if $-ab$ is a quadratic residue modulo $p$.
4. (Finitely many primes) Suppose that $a$, $b$, $c$ are integers. This equation is solvable in $\mathbb{Q}$ if and only if it is solvable in $\mathbb{R}$ and solvable in $\mathbb{Q}_p$ for every odd prime $p$ dividing $abc$.
5. (The condition at $2$ may be dropped) If this equation is solvable in $\mathbb{R}$ and solvable in $\mathbb{Q}_p$ for every odd prime $p$, then it is solvable in $\mathbb{Q}$. Hence it is then solvable in $\mathbb{Q}_2$ as well.
:::

## 직관

유리수해가 하나 있으면 그것은 실수해이고 $p$진수해입니다. 이 정리는 거꾸로를 말합니다. 실수해 하나와 소수마다의 $p$진수해는 서로 아무 관계 없이 따로 찾은 것이어도 됩니다. 그 해들을 이어 붙여 유리수해를 만드는 것은 아닙니다. 해가 있다는 사실에서 계수에 관한 정보만 꺼내고, 그 정보로 [[legendre-theorem|르장드르 정리]]가 새로 유리수해를 찾습니다.

꺼내는 정보는 이런 것입니다. 실수해가 있으면 세 계수의 부호가 섞여 있습니다. 계수를 정리해 두면, 홀수인 소수 $p$가 $a$를 나눌 때 $\mathbb{Q}_p$의 해는 $-bc$가 법 $p$에서 어떤 정수의 제곱과 합동이라는 것을 알려 줍니다. 르장드르 정리가 요구하는 것이 바로 이 두 가지입니다. $p$진수체의 해가 지닌 끝없이 많은 자릿수 가운데 실제로 쓰이는 것은 처음 두 자리, 곧 법 $p^2$에서의 값뿐입니다.

이 증명은 $\mathbb{Q}_2$를 한 번도 보지 않습니다. 르장드르 정리의 합동 조건에서 법 $2$는 아무것도 요구하지 않기 때문입니다. 그래서 (5)가 덤으로 나옵니다. 이런 꼴의 방정식이 $\mathbb{Q}_2$에서 풀리지 않으면, 실수체에서나 어떤 홀수인 소수에서도 풀리지 않습니다. [[form-without-local-solutions|x² + y² = 3z² 이 풀리는 곳과 풀리지 않는 곳]]의 방정식이 $\mathbb{Q}_2$와 $\mathbb{Q}_3$에서 함께 막힌 것도 이와 맞습니다.

$ax^2 + by^2 + cz^2$처럼 변수가 셋인 경우뿐 아니라 변수의 개수가 몇이든 같은 원리가 성립한다는 정리가 하세–민코프스키 정리입니다. 변수가 더 많은 경우의 증명에는 다른 준비가 필요하고, 이 강의는 그것을 증명하지 않습니다. 그 증명은 강의 "이차형식과 하세–민코프스키 정리"에 있습니다.

## 증명

:::idea
계수를 정리한 뒤 실수해에서 부호의 조건을, 셋 모두 $p$로 나누어떨어지지는 않는 법 $p^2$의 정수해에서 이차잉여의 조건을 얻어 르장드르 정리에 넣는다. (2)와 (3)을 먼저 증명하고, 그것으로 (5), (4), (1)을 차례로 얻는다.
:::

:::hint
$p \mid a$일 때 법 $p^2$에서 셋 모두 $p$로 나누어떨어지지는 않는 정수해 $(x, y, z)$를 잡습니다. $p \mid z$이면 $y$와 $x$는 어떻게 됩니까?
:::

:::hint
(3)에서 거꾸로 $-bc$가 $\mathbb{Q}_p$에서 $w^2$과 같다면, $x = 0$인 해를 $c$와 $w$로 적을 수 있습니다.
:::

:::hint
(5)에서 $\mathbb{Q}_2$의 가정 없이도 되는 까닭은 [[legendre-theorem|르장드르 정리]]의 (2)에 홀수인 소수만 나온다는 데 있습니다.
:::

:::proof
**(2)의 증명.** $a$, $b$, $c$가 모두 양수이거나 모두 음수이고 $(x, y, z)$가 $(0, 0, 0)$이 아닌 실수의 순서쌍이면, $0$이 아닌 실수의 제곱은 양수이므로([[order-properties-of-reals|실수의 순서의 성질]]의 (5)의 (i)) $ax^2$, $by^2$, $cz^2$은 $0$이거나 $a$와 부호가 같고 적어도 하나는 $0$이 아니다. 따라서 합은 $0$이 아니고, 방정식은 $\mathbb{R}$에서 풀리지 않는다.

거꾸로 $a$, $b$, $c$가 모두 양수도 아니고 모두 음수도 아니면 부호가 다른 두 계수가 있다. 계수와 변수의 자리를 함께 바꾸어도 풀리는지는 달라지지 않으므로 $ab < 0$이라 하자. $-ab > 0$이므로 $\sqrt{-ab}$가 있고([[square-root-exists|제곱근의 존재]]의 (1))
$$
a \cdot b^2 + b\bigl(\sqrt{-ab}\bigr)^2 = ab^2 - ab^2 = 0
$$
이다. $b \ne 0$이므로 $(b, \sqrt{-ab}, 0)$은 $(0, 0, 0)$이 아닌 해이다.

**(3)의 증명.** 방정식과 가정은 $a$, $b$, $c$와 $x$, $y$, $z$의 자리를 함께 바꾸어도 그대로이므로 (i)만 보이면 된다. $p \mid a$라 하자. $a$는 $b$, $c$와 서로소이므로 $p \nmid b$이고 $p \nmid c$이며, [[euclids-lemma|유클리드 보조정리]]의 (1)에 의해 $p \nmid -bc$이다.

*풀리면 이차잉여이다.* 방정식이 $\mathbb{Q}_p$에서 풀린다고 하자. [[local-solvability|국소에서 풀린다는 것]]의 (3)의 (ii)를 $n = 2$에 쓰면
$$
ax^2 + by^2 + cz^2 \equiv 0 \pmod{p^2}
$$
이고 적어도 하나가 $p$로 나누어떨어지지 않는 정수 $x$, $y$, $z$가 있다.

먼저 $p \nmid z$이다. $p \mid z$라 하자. $p \mid a$이고 $p$는 $ax^2 + by^2 + cz^2$을 나누므로 $p \mid by^2$이고, $p \nmid b$이므로 유클리드 보조정리에 의해 $p \mid y$이다. 그러면 $p^2 \mid by^2 + cz^2$이므로 $p^2 \mid ax^2$이다. $a = pa_1$이라 하면 $p \mid a_1x^2$이다. $a$는 제곱 인수가 없는 정수이므로 $p^2 \nmid a$이고([[squarefree-integer-for-quadratic-fields|제곱 인수가 없는 정수]]의 (1)의 (i)), 따라서 $p \nmid a_1$이다. 유클리드 보조정리에 의해 $p \mid x$이다. 그러면 $p$가 $x$, $y$, $z$를 모두 나누게 되어 모순이다.

$p$는 소수이고 $p \nmid z$이므로 $\gcd(z, p) = 1$이고, [[inverse-modulo-n|법 n에 대한 역원]]의 (1)에 의해 $zh \equiv 1 \pmod p$인 정수 $h$가 있다. $p \mid a$이므로 $by^2 \equiv -cz^2 \pmod p$이다. 양변에 $bh^2$을 곱하면([[congruence-arithmetic|합동은 덧셈, 곱셈과 양립한다]])
$$
\begin{aligned}
(byh)^2 &\equiv -bc\,(zh)^2 \\
&\equiv -bc \pmod p
\end{aligned}
$$
이다. $p \nmid -bc$이므로 $-bc$는 법 $p$의 이차잉여이다.

*이차잉여이면 풀린다.* $-bc$가 법 $p$의 이차잉여이면 $p \nmid -bc$이고 그 [[legendre-symbol|르장드르 기호]]가 $1$이므로, [[squares-in-p-adic-numbers|홀수인 p 의 제곱수]]의 (2)의 (i)에 의해 $w^2 = -bc$인 $w \in \mathbb{Q}_p$가 있다. $\mathbb{Q}_p$에서
$$
\begin{aligned}
a \cdot 0^2 + b \cdot c^2 + c \cdot w^2 &= bc^2 - bc^2 \\
&= 0
\end{aligned}
$$
이다. $c \ne 0$이므로 $(0, c, w)$는 $(0, 0, 0)$이 아닌 해이다.

**(5)의 증명.** 방정식이 $\mathbb{R}$에서 풀리고 모든 홀수인 소수 $p$에 대하여 $\mathbb{Q}_p$에서 풀린다고 하자.

*계수를 정리하기.* [[reduction-of-ternary-diagonal-forms|세 변수 대각형의 계수 정리하기]]의 (1)이 주는, 저마다 제곱 인수가 없고 둘씩 서로소인 정수 $a'$, $b'$, $c'$을 하나 잡는다. $K$가 $\mathbb{Q}$, $\mathbb{R}$이거나 어떤 $\mathbb{Q}_p$이면, 유리수를 $K$의 원소로 읽는 함수 $\mathbb{Q} \to K$는 단사인 [[ring-homomorphism|환 준동형]]이다($\mathbb{Q}_p$에서는 [[p-adic-numbers|p진수체]]의 (5)의 (i)). 그래서 그 항목의 (3)에 의해 방정식
$$
a'x^2 + b'y^2 + c'z^2 = 0
$$
이 $K$에서 풀리는 것은 정확히 처음 방정식이 $K$에서 풀릴 때이다. 특히 정리한 방정식은 $\mathbb{R}$에서 풀리고, 모든 홀수인 소수 $p$에 대하여 $\mathbb{Q}_p$에서 풀린다.

*르장드르 정리의 조건.* (2)에 의해 $a'$, $b'$, $c'$은 모두 양수도 아니고 모두 음수도 아니다. 이것이 [[legendre-theorem|르장드르 정리]]의 (1)의 (i)이다. $p$가 홀수인 소수라 하자. (3)에 의해 $p \mid a'$이면 $-b'c'$은 법 $p$의 이차잉여이고, $p \mid b'$이면 $-c'a'$이, $p \mid c'$이면 $-a'b'$이 법 $p$의 이차잉여이다. 르장드르 정리의 (2)의 (ii)에 의해, 이렇게 소수마다 얻은 조건은 세 수 $-b'c'$, $-c'a'$, $-a'b'$이 차례로 법 $|a'|$, $|b'|$, $|c'|$에서 어떤 정수의 제곱과 합동이라는 조건, 곧 르장드르 정리의 (1)의 (ii)와 같다.

이 마지막 단계에서 소수마다의 조건이 법 $|a'|$의 조건 하나로 모인다. $|a'|$은 제곱 인수가 없으므로 서로 다른 소수의 곱이고, 소수마다 얻은 제곱근을 [[chinese-remainder-theorem|중국인의 나머지 정리]]로 맞춘 것이 르장드르 정리의 (2)의 (i)이다. $a'$이 짝수여도 법 $2$에서 따로 요구할 것은 없다. 모든 정수 $k$에 대하여 $k^2 - k = k(k - 1)$이 짝수여서 $k^2 \equiv k \pmod 2$이기 때문이다. $b'$, $c'$에서도 같다.

*결론.* 르장드르 정리의 (1)에 의해 정리한 방정식은 $(0, 0, 0)$이 아닌 정수해를 갖는다. 정수는 유리수이므로([[rational-numbers-field|유리수체]]의 (1)) 이 방정식은 $\mathbb{Q}$에서 풀리고, 따라서 처음 방정식도 $\mathbb{Q}$에서 풀린다. 국소에서 풀린다는 것의 (1)에 의해 처음 방정식은 $\mathbb{Q}_2$에서도 풀린다.

**(4)의 증명.** $\mathbb{Q}$에서 풀리면 국소에서 풀린다는 것의 (1)에 의해 $\mathbb{R}$와 모든 $\mathbb{Q}_p$에서 풀린다. 거꾸로 $\mathbb{R}$에서 풀리고 $abc$를 나누는 모든 홀수인 소수 $p$에 대하여 $\mathbb{Q}_p$에서 풀린다고 하자. 홀수인 소수 $p$가 $abc$를 나누지 않으면 $p$는 $a$, $b$, $c$를 어느 것도 나누지 않으므로, [[ternary-form-with-unit-coefficients|가역원을 계수로 갖는 세 변수 대각형]]의 (2)에 의해 방정식은 $\mathbb{Q}_p$에서 풀린다. 따라서 모든 홀수인 소수 $p$에 대하여 $\mathbb{Q}_p$에서 풀리고, (5)에 의해 $\mathbb{Q}$에서 풀린다.

**(1)의 증명.** $\mathbb{Q}$에서 풀리면 국소에서 풀린다는 것의 (1)에 의해 모든 곳에서 국소에서 풀린다. 거꾸로 모든 곳에서 국소에서 풀리면 (5)의 가정이 성립하므로 $\mathbb{Q}$에서 풀린다.
:::

실제로 판정할 때는 (4)로 살필 소수를 추리고, 계수가 정리되어 있으면 (2)와 (3)으로 부호와 르장드르 기호만 계산하면 됩니다. $abc$를 나누는 홀수인 소수가 없으면 부호만 보면 끝납니다.

## 예시와 반례

:::example[5x² + 7y² = 3z²]
$a = 5$, $b = 7$, $c = -3$이라 하면 둘씩 서로소이고 제곱 인수가 없으며 부호가 섞여 있습니다. 홀수인 소수 셋을 (3)으로 살핍니다.

- $p = 5$: $-bc = 21 \equiv 1 = 1^2 \pmod 5$
- $p = 7$: $-ca = 15 \equiv 1 = 1^2 \pmod 7$
- $p = 3$: $-ab = -35 \equiv 1 = 1^2 \pmod 3$

세 곳에서 모두 풀리므로 (4)에 의해 유리수해가 있습니다. 실제로 $5 + 7 = 3 \cdot 4$이므로 $(1, 1, 2)$가 해입니다. $\mathbb{Q}_2$는 살피지 않았지만 (5)에 의해 거기서도 풀립니다.
:::

:::example[소수 11 하나로 끝나는 5x² = 6y² + 11z²]
$a = 5$, $b = -6$, $c = -11$이라 합시다. 부호는 섞여 있으므로 $\mathbb{R}$에서는 풀립니다. $11$은 $2$와 $3$으로 나누어떨어지지 않고 $4^2 > 11$이므로 소수입니다([[quadratic-residue|이차잉여]]의 (8)). $p = 11$에서 $-ab = 30 \equiv 8 \pmod{11}$입니다. $1$부터 $5$까지의 제곱은 법 $11$로 차례로 $1$, $4$, $9$, $5$, $3$이므로 $8$은 이차잉여가 아닙니다(같은 항목의 (6)의 (ii)). (3)의 (iii)에 의해 $\mathbb{Q}_{11}$에서 풀리지 않고, 유리수해는 $(0, 0, 0)$뿐입니다. 없다는 것을 보일 때는 막힌 곳 하나면 충분합니다.
:::

:::counterexample[x² + y² + z² = 0 에서 실수의 조건을 빼면]
$a = b = c = 1$이면 $abc = 1$을 나누는 홀수인 소수가 없고, 모든 홀수인 소수 $p$에 대하여 $\mathbb{Q}_p$에서 풀립니다([[ternary-form-with-unit-coefficients|가역원을 계수로 갖는 세 변수 대각형]]의 (2)). 그러나 (2)에 의해 $\mathbb{R}$에서 풀리지 않으므로 유리수해는 $(0, 0, 0)$뿐입니다. (4)와 (5)에서 실수의 조건은 뺄 수 없습니다.
:::

:::counterexample[제곱 인수가 있는 −9x² + y² + z² = 0 에 (3)을 쓰면]
$a = -9$, $b = c = 1$, $p = 3$이라 합시다. $p \mid a$이고 $-bc = -1 \equiv 2 \pmod 3$은 법 $3$의 이차비잉여입니다. 그런데 $(1, 3, 0)$이 해이므로 이 방정식은 $\mathbb{Q}_3$에서 풀립니다. $a$가 $3^2$으로 나누어떨어져 (3)의 가정에 맞지 않기 때문입니다. $x$ 대신 $3x$를 변수로 하면 계수가 $-1$, $1$, $1$이 되고, 이 방정식에서는 $3$이 계수를 나누지 않습니다. (4)는 계수가 정리되지 않아도 쓸 수 있지만 (3)은 정리한 뒤에 써야 합니다.
:::

## 확인 질문

:::check[$x^2 = 3y^2 + 13z^2$은 $\mathbb{Q}$에서 풀립니까?]
풀립니다. $a = 1$, $b = -3$, $c = -13$이라 하면 부호가 섞여 있고, $abc = 39$를 나누는 소수는 $3$과 $13$입니다($13$은 $2$와 $3$으로 나누어떨어지지 않고 $4^2 > 13$이므로 소수입니다). $p = 3$에서는 $-ca = 13 \equiv 1 \pmod 3$이고, $p = 13$에서는 $-ab = 3 \equiv 16 = 4^2 \pmod{13}$입니다. (3)과 (4)에 의해 풀립니다. $16 = 3 + 13$이므로 $(4, 1, 1)$이 해입니다.
:::

:::check[$\mathbb{Q}_2$에서만 풀리지 않고 $\mathbb{R}$와 다른 모든 $\mathbb{Q}_p$에서는 풀리는 방정식 $ax^2 + by^2 + cz^2 = 0$이 있습니까?]
없습니다($a$, $b$, $c$는 $0$이 아닌 유리수). $\mathbb{R}$와 모든 홀수인 소수에서 풀리면 (5)에 의해 $\mathbb{Q}$에서 풀리고, 그 유리수해는 $\mathbb{Q}_2$에서도 해입니다.
:::
