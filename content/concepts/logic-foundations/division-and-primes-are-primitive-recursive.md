---
title: 나누어떨어짐, 몫과 나머지, 소수는 원시 재귀이다
title_en: Divisibility, Quotient and Remainder, and Primes Are Primitive Recursive
aliases: [몫 함수, 나머지 함수, 소수 관계, quotient function, remainder function, divisibility relation, prime relation]
kind: theorem
field: logic-foundations
msc: ["03D20", "11A41"]
level: undergrad
summary: x 가 y 를 나눈다는 2자리 관계, y 를 x 로 나눈 몫과 나머지(x = 0 이면 몫 0, 나머지 y), 소수의 집합은 원시 재귀이다. 나누어떨어짐은 y 이하의 수에서 증인을 찾는 유계 한정으로, 몫은 유계 최소화로, 소수는 x 이하의 약수만 보는 유계 한정으로 적는다.
requires: [divisibility, division-theorem, prime-number, well-ordering-principle, primitive-recursive-function, basic-primitive-recursive-functions, primitive-recursive-relation, bounded-minimization]
proof: full
sources:
  - ref: open-logic-project-text
    loc: "Primes 절, 나누어떨어짐과 소수 관계의 정의 문단, nextPrime 의 문단과 Problem, content/computability/recursive-functions/primes.tex:12–78; Examples of Primitive Recursive Functions 절, 정수 나눗셈의 Problem, examples.tex:162–168; Other Recursions 절, 나머지 함수의 Problem, other-recursions.tex:50–55; Beta Function Lemma 절, rem 의 정의, content/incompleteness/representability-in-q/beta-function.tex:142–143 과 Problem 174–179"
    checked: original
    note: "(1)의 식 ∃z ≤ y (x·z = y) 와 (3)의 식 x ≥ 2 ∧ ∀y ≤ x (y | x → y = 1 ∨ y = x) 는 출처의 정의(primes.tex:15–39)와 같다. 출처는 x·z = y 인 z 가 있으면 '그런 z 는 모두 y 이하여야 한다(Obviously)'고 적는데(19–20행), x = y = 0 이면 모든 z 가 x·z = y 를 만족하므로 그 문장은 거짓이다. 그런 z 가운데 y 이하인 것이 있다는 것은 맞고, (1)은 그것을 증명한다. 출처 18행은 'the remainder when dividing x by y' 라고 적는데 문맥상 y 를 x 로 나눈 나머지이다. 몫과 나머지의 인자 순서와 이름은 출처 Beta Function Lemma 절의 rem(x, y)('y 를 x 로 나눈 나머지', beta-function.tex:142–143)를 따랐고, 출처는 그곳에서 x = 0 일 때를 정하지 않는다. 출처의 다른 두 Problem 은 순서와 0 에서의 값이 다르다: 정수 나눗셈 d(x, y) = ⌊x/y⌋ 는 x 를 y 로 나누고 d(x, 0) = 0 으로 정하며(examples.tex:162–168), 나머지 r(x, y) 는 x 를 y 로 나누고 r(x, 0) = 0 으로 정한다(other-recursions.tex:50–55). 또 Defining Functions using Self-Reference 절의 mod(v, u) 는 v 를 u 로 나눈 나머지이다(content/computability/computability-theory/def-functions-self-reference.tex:43–44). 이 항목은 나누는 수가 0 일 때 rem(0, y) = y 로 두어 늘 y = quo(x, y)·x + rem(x, y) 이고 'x | y 인 것은 정확히 rem(x, y) = 0 일 때'가 x = 0 에서도 성립하게 했다. 몫을 유계 최소화로 적는 것은 출처 primes.tex:76–78 의 Problem(정수 나눗셈을 유계 최소화로 정의하라)이 묻는 것이다. 출처 beta-function.tex:174–179 의 Problem 은 x < y, x | y, rem(x, y) 를 원시 재귀 없이 덧셈·곱셈·같음의 특성함수·사영과 유계 최소화·유계 한정으로 정의하라고 하는데, 이 항목의 (1)의 식은 그 목록의 재료만 쓰고, (2)(iv)의 식은 그 목록에 없는 잘린 뺄셈과 경우 나누기를 쓴다. 출처의 n번째 소수 p(x) 와 nextPrime(41–74행)은 이 항목에 싣지 않았다."
status: reviewed
added: 2026-12-17
review_note: "2026-12-17 자기 검토와 지휘자 확인. 출처 오식 지적을 원문으로 대조, 경계 경우 확인"
updated: 2026-12-17
---

:::statement
나누어떨어짐 $a \mid b$는 [[divisibility|나누어떨어짐]]의 것이고, 소수는 [[prime-number|소수]]의 것이며, 몫과 나머지는 [[division-theorem|나눗셈 정리]]의 것이다. $k$자리 함수·관계, 원시 재귀, $\mathbin{\dot{-}}$, 유계 한정, $\mu z \le y\, [\dots]$는 [[primitive-recursive-function|원시 재귀 함수]], [[basic-primitive-recursive-functions|덧셈, 곱셈, 거듭제곱, 잘린 뺄셈은 원시 재귀 함수이다]], [[primitive-recursive-relation|원시 재귀 관계]], [[bounded-minimization|유계 최소화]]의 것이다. 아래에서 $x, y \in \mathbb{Z}_{\ge 0}$이다.

1. (나누어떨어짐) $x \mid y$인 $\langle x, y \rangle$ 전체는 원시 재귀인 $2$자리 관계이다. 또 $x \mid y$인 것은 정확히 $x \cdot z = y$인 $z \in \mathbb{Z}_{\ge 0}$이 $z \le y$에서 있을 때, 곧 $\exists z \le y\, (x \cdot z = y)$일 때이다. 특히 모든 $x$에서 $x \mid 0$이고, $y \ge 1$이면 $0 \nmid y$이다.
2. (몫과 나머지) $x \ge 1$이면 $y$를 $x$로 나눈 몫과 나머지를 $\operatorname{quo}(x, y)$, $\operatorname{rem}(x, y)$로 쓰고, $x = 0$이면 $\operatorname{quo}(0, y) = 0$, $\operatorname{rem}(0, y) = y$로 정한다. 그러면 $\operatorname{quo}$와 $\operatorname{rem}$은 $2$자리 원시 재귀 함수이고 다음이 성립한다.
   - (i) $y = \operatorname{quo}(x, y) \cdot x + \operatorname{rem}(x, y)$이고, $\operatorname{quo}(x, y) \le y$, $\operatorname{rem}(x, y) \le y$이다.
   - (ii) $x \ge 1$이면 $\operatorname{rem}(x, y) < x$이다.
   - (iii) $x \mid y$인 것은 정확히 $\operatorname{rem}(x, y) = 0$일 때이다($x = 0$에서도).
   - (iv) $x \ge 1$이면 $\operatorname{quo}(x, y) = \mu z \le y\, [y < (z + 1) \cdot x]$이고, 모든 $x$에서 $\operatorname{rem}(x, y) = y \mathbin{\dot{-}} \operatorname{quo}(x, y) \cdot x$이다.
3. (소수) $x$가 소수인 $\langle x \rangle$ 전체는 원시 재귀인 $1$자리 관계이다. 또 $x$가 소수인 것은 정확히 $x \ge 2$이고 $\forall y \le x\, (y \mid x \Rightarrow (y = 1 \lor y = x))$일 때이다. $0$과 $1$은 소수가 아니다.
:::

:::english
Divisibility $a \mid b$ is as in "divisibility", primes are as in "prime number", and quotient and remainder are as in "division theorem". $k$-place functions and relations, primitive recursiveness, $\mathbin{\dot{-}}$, bounded quantification and $\mu z \le y\, [\dots]$ are as in "primitive recursive function", "addition, multiplication, powers and truncated subtraction are primitive recursive", "primitive recursive relation" and "bounded minimization". Below, $x, y \in \mathbb{Z}_{\ge 0}$.

1. (Divisibility) The set of all $\langle x, y \rangle$ with $x \mid y$ is a primitive recursive $2$-place relation. Moreover, $x \mid y$ exactly when there is $z \in \mathbb{Z}_{\ge 0}$ with $z \le y$ and $x \cdot z = y$, that is, when $\exists z \le y\, (x \cdot z = y)$. In particular, $x \mid 0$ for every $x$, and $0 \nmid y$ if $y \ge 1$.
2. (Quotient and remainder) For $x \ge 1$, the quotient and remainder of $y$ divided by $x$ are denoted $\operatorname{quo}(x, y)$ and $\operatorname{rem}(x, y)$; for $x = 0$ we set $\operatorname{quo}(0, y) = 0$ and $\operatorname{rem}(0, y) = y$. Then $\operatorname{quo}$ and $\operatorname{rem}$ are $2$-place primitive recursive functions and the following hold.
   - (i) $y = \operatorname{quo}(x, y) \cdot x + \operatorname{rem}(x, y)$, $\operatorname{quo}(x, y) \le y$ and $\operatorname{rem}(x, y) \le y$.
   - (ii) If $x \ge 1$, then $\operatorname{rem}(x, y) < x$.
   - (iii) $x \mid y$ exactly when $\operatorname{rem}(x, y) = 0$ (also for $x = 0$).
   - (iv) If $x \ge 1$, then $\operatorname{quo}(x, y) = \mu z \le y\, [y < (z + 1) \cdot x]$, and for every $x$, $\operatorname{rem}(x, y) = y \mathbin{\dot{-}} \operatorname{quo}(x, y) \cdot x$.
3. (Primes) The set of all $\langle x \rangle$ with $x$ prime is a primitive recursive $1$-place relation. Moreover, $x$ is prime exactly when $x \ge 2$ and $\forall y \le x\, (y \mid x \Rightarrow (y = 1 \lor y = x))$. Neither $0$ nor $1$ is prime.
:::

## 직관

나누어떨어지는지, 소수인지는 모두 "찾아보면 되는" 질문입니다. $x \mid y$는 $x \cdot z = y$인 $z$를 찾으면 되는데, 찾을 범위를 $0$부터 $y$까지로 줄일 수 있다는 것이 핵심입니다($y \ge 1$이면 몫은 $y$를 넘지 않고, $y = 0$이면 $z = 0$이 됩니다). 범위가 정해진 탐색은 유계 한정으로 적히므로 원시 재귀입니다. 소수 판정도 약수를 $x$ 이하에서만 찾으면 됩니다.

$x \ge 1$일 때 몫은 "$x$를 $z + 1$번 더하면 처음으로 $y$를 넘는" 수 $z$, 곧 $y < (z + 1) x$가 되는 가장 작은 $z$이므로 유계 최소화로 적습니다. $0$으로 나누는 것은 뜻이 없지만, 함수는 모든 인자에서 값이 있어야 하므로 몫 $0$, 나머지 $y$로 정했습니다. 그러면 $y = \operatorname{quo} \cdot x + \operatorname{rem}$이 늘 맞고, "$0$이 $y$를 나누는 것은 $y = 0$일 때뿐"과 "$\operatorname{rem}(0, y) = 0$인 것은 $y = 0$일 때뿐"이 같은 말이 됩니다.

## 증명

:::idea
각 관계를 같음·대소에 원시 재귀 함수를 대입하고 유계 한정으로 묶은 꼴로 적고, 그 꼴이 정말 같은 관계임을 정수의 부등식으로 보인다. 몫은 나눗셈 정리의 몫이 유계 최소화의 가장 작은 증인임을 보인다.
:::

:::hint
$y \ge 1$이고 $y = xc$이면 $x \ge 1$, $c \ge 1$이어서 $c \le xc = y$이다.
:::

:::hint
몫 $q$는 $y < (q + 1)x$를 만족하고, $z < q$이면 $(z + 1)x \le qx \le y$이다.
:::

:::proof
[[primitive-recursive-relation|원시 재귀 관계]]를 "PRR", [[bounded-minimization|유계 최소화]]를 "BM"으로 줄여 번호를 인용한다. 정수의 계산과 순서는 [[prime-number]]의 (Z1)–(Z4)와 [[well-ordering-principle]]의 (Z5)–(Z8), (L1), (L2)로 다룬다.

**(1)** $x \cdot z = y$인 $\langle x, y, z \rangle$ 전체는 PRR의 (1)의 같음 관계에 원시 재귀 함수 $x \cdot z$와 $y$를 대입한 것이므로 PRR의 (3)에 의해 원시 재귀이고, PRR의 (4)의 함수 상한 꼴($b(x, y) = y$)에 의해 $\exists z \le y\, (x \cdot z = y)$인 $\langle x, y \rangle$ 전체는 원시 재귀인 $2$자리 관계이다. 이것이 $x \mid y$인 $\langle x, y \rangle$ 전체와 같음을 보인다.

$x \cdot z = y$인 $z \in \mathbb{Z}_{\ge 0}$이 있으면 $z$는 정수이므로 $x \mid y$이다. 거꾸로 $x \mid y$, 곧 어떤 정수 $c$에서 $y = xc$라 하자. $y = 0$이면 $z = 0$이 $x \cdot 0 = 0 = y$, $0 \le y$를 만족한다. $y \ge 1$이면 $x = 0$일 때 $y = 0$이 되어 어긋나므로 $x \ge 1$이다. $c \le 0$이면 (Z2)에 의해 $xc \le 0$이 되어 어긋나므로 $c > 0$이고 (Z1)에 의해 $c \ge 1$이다. $1 \le x$와 $c > 0$에 (Z3)을 쓰면 $c \le xc = y$이므로 $z = c$가 조건을 만족한다.

마지막 문장: $x \cdot 0 = 0$이므로 $x \mid 0$이다. $y \ge 1$이고 $0 \mid y$이면 위에서 본 것처럼 $0 \ge 1$이 되어 어긋난다.

**(2)** 먼저 $x \ge 1$이라 하자. 나눗셈 정리를 $a = y$, $b = x$에 쓰면 $y = qx + r$, $0 \le r < x$인 정수 $q$, $r$이 하나씩 있고 $\operatorname{quo}(x, y) = q$, $\operatorname{rem}(x, y) = r$이다. $q < 0$이면 (Z1)에 의해 $q \le -1$이고 (Z3)에 의해 $qx \le -x$이고, $r < x$이므로 $y = qx + r \le -x + r < -x + x = 0$이 되어 어긋난다. 그래서 $q \ge 0$이다. $q > 0$이면 $1 \le x$에 (Z3)을 써서 $q \le xq$이고, $q = 0$이어도 $q \le xq$이다. $r \ge 0$이므로 $q \le qx \le qx + r = y$이다. $qx \ge 0$이므로 $r \le qx + r = y$이다. 그래서 $q, r \in \mathbb{Z}_{\ge 0}$이고 (i), (ii)가 성립한다. $x = 0$이면 $\operatorname{quo}(0, y) \cdot 0 + \operatorname{rem}(0, y) = y$이고 $0 \le y$, $y \le y$이므로 (i)이 성립한다.

(iii) $x \ge 1$이고 $r = 0$이면 $y = qx$이므로 $x \mid y$이다. $x \mid y$이면 $y = xc$인 정수 $c$가 있고, $(c, 0)$은 $y = cx + 0$, $0 \le 0 < x$를 만족하므로 나눗셈 정리의 유일성에 의해 $r = 0$이다. $x = 0$이면 (1)의 마지막 문장에 의해 $0 \mid y$인 것은 정확히 $y = 0$일 때이고, 그것은 $\operatorname{rem}(0, y) = y = 0$일 때이다.

(iv) $x \ge 1$이라 하자. $(q + 1)x = qx + x > qx + r = y$이므로 $y < (q + 1) x$이다. $z < q$이면 (Z1)에 의해 $z + 1 \le q$이고 (Z3)에 의해 $(z + 1)x \le qx \le y$이므로 (L1)에 의해 $y < (z + 1)x$가 아니다. $q \le y$이므로 $q$는 $z \le y$이고 $y < (z + 1)x$인 $z$ 가운데 가장 작은 것이고, BM의 정의에 의해 $q = \mu z \le y\, [y < (z + 1) \cdot x]$이다. 나머지의 식: $x \ge 1$이면 $qx \le y$이므로 $y \mathbin{\dot{-}} qx = y - qx = r$이다. $x = 0$이면 $y \mathbin{\dot{-}} 0 \cdot 0 = y = \operatorname{rem}(0, y)$이다.

원시 재귀성: $y < (z + 1) \cdot x$인 $\langle x, y, z \rangle$ 전체는 PRR의 (1), (3)에 의해 원시 재귀이므로, BM의 (4)($b(x, y) = y$)에 의해 $\langle x, y \rangle$에서 값이 $\mu z \le y\, [y < (z + 1) \cdot x]$인 $2$자리 함수 $u$는 원시 재귀 함수이다. $x = 0$인 $\langle x, y \rangle$ 전체를 $R_1$로 두면 PRR의 (1), (3)에 의해 원시 재귀이고, PRR의 (5)에 의해 $R_1$ 위에서 $0$, 그 밖에서 $u$인 함수는 원시 재귀 함수이다. 위에서 본 것에 의해 이 함수가 $\operatorname{quo}$이다. $\operatorname{rem}(x, y) = y \mathbin{\dot{-}} \operatorname{quo}(x, y) \cdot x$는 원시 재귀 함수의 합성이다.

**(3)** 먼저 식이 소수를 가리킴을 보인다. $x$가 소수이면 [[prime-number|소수]]의 정의에 의해 $x$는 자연수이고 $1$은 소수가 아니므로 $x \ge 2$이다. $y \le x$이고 $y \mid x$라 하자. $y = 0$이면 $x = 0 \cdot c = 0$이 되어 어긋나므로 $y \ge 1$이고, $y$는 $x$의 양의 약수이므로 소수의 정의에 의해 $y = 1$이거나 $y = x$이다. 거꾸로 $x \ge 2$이고 식의 조건이 성립한다고 하자. $x$는 자연수이다. $d$가 $x$의 양의 약수이면 소수의 진술에 의해 $1 \le d \le x$이므로 조건에 의해 $d = 1$이거나 $d = x$이다. $1$과 $x$는 $x$의 양의 약수이고 $x \ge 2$이므로 서로 다르다. 그래서 $x$의 양의 약수는 정확히 둘이고 $x$는 소수이다. $0$과 $1$은 $x \ge 2$를 만족하지 않으므로 소수가 아니다.

원시 재귀성: $y \mid x$인 $\langle x, y \rangle$ 전체는 (1)의 관계의 인자를 바꾼 것이어서 PRR의 (3)에 의해 원시 재귀이고, $y = 1$, $y = x$인 $\langle x, y \rangle$ 전체는 PRR의 (1), (3)에 의해 원시 재귀이다. $y \mid x \Rightarrow (y = 1 \lor y = x)$가 참인 $\langle x, y \rangle$ 전체는 앞의 것의 여집합과 뒤의 두 관계의 합집합이므로 PRR의 (2)에 의해 원시 재귀이다. PRR의 (4)의 함수 상한 꼴($b(x) = x$)에 의해 $\forall y \le x\, (\dots)$인 $\langle x \rangle$ 전체는 원시 재귀이고, $2 \le x$인 $\langle x \rangle$ 전체와의 교집합은 PRR의 (1)–(3)에 의해 원시 재귀이다.
:::

## 예시와 반례

:::example[7을 3으로, 7을 0으로 나누기]
$x = 3$, $y = 7$이면 $7 = 2 \cdot 3 + 1$이므로 $\operatorname{quo}(3, 7) = 2$, $\operatorname{rem}(3, 7) = 1$입니다. (iv)의 유계 최소화로 보면 $z = 0, 1, 2$에서 $(z + 1) \cdot 3$은 $3, 6, 9$이고 $7 < 9$가 처음 성립하는 $z = 2$가 몫입니다. $x = 0$이면 정한 대로 $\operatorname{quo}(0, 7) = 0$, $\operatorname{rem}(0, 7) = 7$이고, $\operatorname{rem}(0, 7) \ne 0$은 $0 \nmid 7$과 맞습니다. $x = 7$, $y = 3$이면 $\operatorname{quo}(7, 3) = 0$, $\operatorname{rem}(7, 3) = 3$입니다.
:::

:::counterexample[상한을 $z < y$로 줄이면]
$x \mid y$를 $\exists z < y\, (x \cdot z = y)$로 적으면 틀립니다. $x = y = 1$이면 $z < 1$인 $z$는 $0$뿐이고 $1 \cdot 0 = 0 \ne 1$이어서 거짓이 되지만 $1 \mid 1$입니다. 몫이 $y$ 자신이 되는 경우($x = 1$)가 있어 상한 $y$를 포함해야 합니다.
:::

## 확인 질문

:::check[$x = 0$, $y = 0$이면 $x \cdot z = y$인 $z$는 모두 $y$ 이하인가?]
아닙니다. $0 \cdot z = 0$이 모든 $z$에서 성립하므로 $z = 5$도 그런 $z$이고 $5 > 0$입니다. (1)이 말하는 것은 그런 $z$ 가운데 $y$ 이하인 것이 있다는 것($z = 0$)이고, 그것으로 $0 \mid 0$이 $\exists z \le 0\, (0 \cdot z = 0)$과 맞습니다.
:::

:::check[(3)의 식에서 $x \ge 2$를 빼면 어떤 수가 더 들어오는가?]
$0$과 $1$입니다. $x = 0$이면 $y \le 0$인 $y$는 $0$뿐이고 $0 \mid 0$이며 $y = x$이므로 조건이 참입니다. $x = 1$이면 $y = 0$은 $0 \nmid 1$이고, $y = 1$은 $y = 1$이므로 조건이 참입니다. $x = 4$이면 $y = 2$에서 $2 \mid 4$인데 $2 \ne 1$, $2 \ne 4$이므로 거짓입니다.
:::
