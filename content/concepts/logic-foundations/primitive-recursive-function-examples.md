---
title: 원시 재귀 함수와 관계의 예
title_en: Examples of Primitive Recursive Functions and Relations
aliases: [2의 거듭제곱의 원시 재귀성, 완전제곱수의 원시 재귀성, 거듭 적용, iteration of a function, examples of primitive recursive functions]
kind: proposition
field: logic-foundations
msc: ["03D20"]
level: undergrad
summary: 2^y, 완전제곱수의 집합, x 이하의 가장 큰 소수를 내는 함수, 원시 재귀인 1자리 함수 f 를 y 번 거듭 적용한 함수 It_f(x, y) 가 원시 재귀임을 보인다. 앞의 것들은 원시 재귀를 직접 쓰거나, 유계 한정과 유계 최소화로 적어 얻는다.
requires: [primitive-recursive-function, basic-primitive-recursive-functions, primitive-recursive-relation, bounded-minimization, division-and-primes-are-primitive-recursive, power-of-a-real-number, prime-number, well-ordering-principle, mathematical-induction]
proof: full
sources:
  - ref: open-logic-project-text
    loc: "Primitive Recursive Functions 절, 2 의 거듭제곱의 Example, content/computability/recursive-functions/pr-functions.tex:133–162; Examples of Primitive Recursive Functions 절, 거듭제곱 탑의 Problem, examples.tex:155–160; Primes 절, nextPrime 의 문단, primes.tex:41–62; Primitive Recursion 절, primitive-recursion.tex:26–41; Non-Primitive Recursive Functions 절, non-pr-functions.tex:31–37"
    checked: original
    note: "(1)의 h(0) = 1, h(y + 1) = 2·h(y) 는 출처 pr-functions.tex:133–162 의 Example 과 같은 함수이고, 출처 Primitive Recursion 절도 같은 두 등식을 원시 재귀의 첫 보기로 들어 h(x) = 2^x 를 얻는다(primitive-recursion.tex:26–41). 출처는 k = 0 인 재귀가 정의에 맞지 않아 군더더기 인자 x₀ 을 넣은 h′ 을 만든 뒤 사영으로 h 를 얻는다. 이 항목은 0자리 함수에서 시작하는 재귀를 허락하므로(primitive-recursive-function 의 Rec) 군더더기 인자 없이 Rec 하나로 적는다. (4)의 예시 '거듭제곱 탑'은 출처 examples.tex:155–160 의 Problem(y 개의 2 로 쌓은 탑 위에 x 를 놓은 함수가 원시 재귀임을 보이라)이 묻는 함수이고, 이 항목은 그것을 (4)의 거듭 적용으로 푼다. (4)의 거듭 적용 It_f(x, y) 는 출처 Non-Primitive Recursive Functions 절이 g 를 n 번 거듭 적용한 것을 g^n(x) 로 적는 기호(non-pr-functions.tex:31–32)와 같은 대상이다. (3)의 '가장 큰 소수'를 유계 최소화로 적는 발상은 출처가 '다음 소수' nextPrime(x) 를 μy ≤ x! + 1 로 적는 것(primes.tex:41–62)과 같은 종류이다. 출처는 그 상한을 유클리드의 정리로 정당화하고, (3)은 상한 x 안에 증인이 들어 있어 그 정리가 필요 없다. 출처 Sequences 절은 소수 거듭제곱 부호 s 의 길이를 구하려고 'p_i 가 s 를 나누는 가장 큰 소수'인 i 를 유계 최소화 μi < s 로 찾는데(content/computability/recursive-functions/sequences.tex:49–67), 가장 큰 것을 '가장 작은 증인'으로 바꿔 찾는 점이 (3)과 같다."
status: reviewed
added: 2026-12-17
review_note: "2026-12-17 자기 검토와 지휘자 확인. 출처 오식 지적을 원문으로 대조, 경계 경우 확인"
updated: 2026-12-17
---

:::statement
$k$자리 함수·관계, 원시 재귀 함수와 관계, $\operatorname{Zero}$, $\operatorname{Succ}$, $\operatorname{Proj}^k_i$, $\operatorname{Comp}_n$, $\operatorname{Rec}$, $\operatorname{Const}^n_c$, $\operatorname{add}$, $\mathbin{\dot{-}}$, 유계 한정, $\mu z \le y\, [\dots]$, $\operatorname{Prime}$은 [[primitive-recursive-function|원시 재귀 함수]], [[basic-primitive-recursive-functions|덧셈, 곱셈, 거듭제곱, 잘린 뺄셈은 원시 재귀 함수이다]], [[primitive-recursive-relation|원시 재귀 관계]], [[bounded-minimization|유계 최소화]], [[division-and-primes-are-primitive-recursive|나누어떨어짐, 몫과 나머지, 소수는 원시 재귀이다]]의 것이다. 아래에서 $\operatorname{Prime}$은 $x$가 소수인 $\langle x \rangle$ 전체인 $1$자리 관계이다.

1. (2의 거듭제곱) $y$에서 값이 $2^y$인 $1$자리 함수는 $g = \operatorname{Comp}_2(\operatorname{add}, \operatorname{Proj}^2_2, \operatorname{Proj}^2_2)$에 대해 $\operatorname{Rec}(\operatorname{Const}^0_1, g)$이고, 원시 재귀 함수이다.
2. (완전제곱수) 어떤 정수 $c$에서 $x = c^2$인 $x \in \mathbb{Z}_{\ge 0}$ 전체인 $1$자리 관계는 $\exists z \le x\, (z \cdot z = x)$가 참인 $\langle x \rangle$ 전체와 같고, 원시 재귀 관계이다.
3. (가장 큰 소수) $x \ge 2$이면 $x$ 이하의 소수 가운데 가장 큰 것을, $x \le 1$이면 $0$을 $\operatorname{lp}(x)$로 쓴다. 그러면
   $$
   \begin{aligned}
   &\operatorname{lp}(x) \\
   &\quad = x \mathbin{\dot{-}} \mu z \le x\, [\operatorname{Prime}(x \mathbin{\dot{-}} z)]
   \end{aligned}
   $$
   이고 $\operatorname{lp}$는 $1$자리 원시 재귀 함수이다.
4. (거듭 적용) $f$가 $1$자리 함수일 때, $\operatorname{It}_f(x, 0) = x$이고 $\operatorname{It}_f(x, y + 1) = f(\operatorname{It}_f(x, y))$인 $2$자리 함수 $\operatorname{It}_f$가 하나 있고, 그것은 $\operatorname{Rec}(\operatorname{Proj}^1_1, \operatorname{Comp}_3(f, \operatorname{Proj}^3_3))$이다. $\operatorname{It}_f(x, y)$는 $x$에 $f$를 $y$번 거듭 적용한 값이다. $f$가 원시 재귀 함수이면 $\operatorname{It}_f$도 그렇다.
:::

:::english
$k$-place functions and relations, primitive recursive functions and relations, $\operatorname{Zero}$, $\operatorname{Succ}$, $\operatorname{Proj}^k_i$, $\operatorname{Comp}_n$, $\operatorname{Rec}$, $\operatorname{Const}^n_c$, $\operatorname{add}$, $\mathbin{\dot{-}}$, bounded quantification, $\mu z \le y\, [\dots]$ and $\operatorname{Prime}$ are as in "primitive recursive function", "addition, multiplication, powers and truncated subtraction are primitive recursive", "primitive recursive relation", "bounded minimization" and "divisibility, quotient and remainder, and primes are primitive recursive". Below, $\operatorname{Prime}$ is the $1$-place relation consisting of all $\langle x \rangle$ with $x$ prime.

1. (Powers of 2) The $1$-place function with value $2^y$ at $y$ is $\operatorname{Rec}(\operatorname{Const}^0_1, g)$ with $g = \operatorname{Comp}_2(\operatorname{add}, \operatorname{Proj}^2_2, \operatorname{Proj}^2_2)$, and it is primitive recursive.
2. (Perfect squares) The $1$-place relation consisting of all $x \in \mathbb{Z}_{\ge 0}$ with $x = c^2$ for some integer $c$ equals the set of all $\langle x \rangle$ with $\exists z \le x\, (z \cdot z = x)$, and it is primitive recursive.
3. (Largest prime) Let $\operatorname{lp}(x)$ be the largest prime not exceeding $x$ if $x \ge 2$, and $0$ if $x \le 1$. Then
   $$
   \begin{aligned}
   &\operatorname{lp}(x) \\
   &\quad = x \mathbin{\dot{-}} \mu z \le x\, [\operatorname{Prime}(x \mathbin{\dot{-}} z)]
   \end{aligned}
   $$
   and $\operatorname{lp}$ is a $1$-place primitive recursive function.
4. (Iteration) For a $1$-place function $f$ there is exactly one $2$-place function $\operatorname{It}_f$ with $\operatorname{It}_f(x, 0) = x$ and $\operatorname{It}_f(x, y + 1) = f(\operatorname{It}_f(x, y))$, namely $\operatorname{Rec}(\operatorname{Proj}^1_1, \operatorname{Comp}_3(f, \operatorname{Proj}^3_3))$. $\operatorname{It}_f(x, y)$ is the result of applying $f$ to $x$ $y$ times. If $f$ is primitive recursive, then so is $\operatorname{It}_f$.
:::

## 직관

이 항목은 원시 재귀임을 두 가지 방법으로 보입니다. 하나는 값을 하나 앞의 값으로 정하는 재귀식을 쓰고 그 재귀의 두 재료($y = 0$에서의 값과 한 단계)가 원시 재귀임을 보이는 것이고((1), (4)), 다른 하나는 이미 원시 재귀인 관계를 유계 한정과 유계 최소화로 묶어 적는 것입니다((2), (3)). 둘째 방법에서는 "찾는 범위의 상한"을 원시 재귀 함수로 줄 수 있어야 합니다. 완전제곱수 $x = z^2$의 $z$는 $x$를 넘지 않고, $x$ 이하의 가장 큰 소수와 $x$의 차이도 $x$를 넘지 않습니다.

## 증명

:::idea
(1), (4)는 $\operatorname{Rec}$의 정의를 펼쳐 재귀식과 맞추고, (2), (3)은 찾는 수가 상한 안에 있음을 보인 뒤 유계 한정과 유계 최소화의 원시 재귀성을 쓴다.
:::

:::hint
(3)에서 $x \ge 2$이면 $z = x - 2$가 증인이므로 가장 작은 증인 $m$은 $x - 2$ 이하이고, $x - m$은 $x$ 이하의 소수이다. $z < m$이면 $x - z$는 소수가 아니다.
:::

:::proof
[[primitive-recursive-function|원시 재귀 함수]]를 "PRF", [[primitive-recursive-relation|원시 재귀 관계]]를 "PRR", [[bounded-minimization|유계 최소화]]를 "BM"으로 줄여 진술 번호를 인용한다. 정수의 계산과 순서는 [[prime-number]]의 (Z1)–(Z4)와 [[well-ordering-principle]]의 (Z5)–(Z8), (L1)–(L3)으로 다룬다.

**(1)** $g = \operatorname{Comp}_2(\operatorname{add}, \operatorname{Proj}^2_2, \operatorname{Proj}^2_2)$는 $g(y, t) = t + t$인 $2$자리 함수이다. PRF의 (3)에 의해 $h = \operatorname{Rec}(\operatorname{Const}^0_1, g)$는 $h(0) = \operatorname{Const}^0_1(\varepsilon) = 1$, $h(y + 1) = g(y, h(y)) = 2h(y)$인 $1$자리 함수이다. $y$에 대한 귀납으로 $h(y) = 2^y$이다: $2^0 = 1$이고 [[power-of-a-real-number]]의 정의에 의해 $2^{y+1} = 2^y \cdot 2 = 2^y + 2^y$이다. $\operatorname{Const}^0_1$, $\operatorname{add}$, $\operatorname{Proj}$는 원시 재귀 함수이므로([[basic-primitive-recursive-functions|덧셈, 곱셈, 거듭제곱, 잘린 뺄셈은 원시 재귀 함수이다]]의 (1), (2)) PRF의 (4)에 의해 $h$도 그렇다.

**(2)** $z \cdot z = x$인 $\langle x, z \rangle$ 전체는 PRR의 (1), (3)에 의해 원시 재귀이고, PRR의 (4)의 함수 상한 꼴($b(x) = x$)에 의해 $\exists z \le x\, (z \cdot z = x)$인 $\langle x \rangle$ 전체는 원시 재귀이다. 두 집합이 같음을 보인다. $z \le x$이고 $z \cdot z = x$인 $z \in \mathbb{Z}_{\ge 0}$이 있으면 $c = z$로 $x = c^2$이다. 거꾸로 $x = c^2$이라 하자. $c \ge 0$이면 $z = c$로, $c < 0$이면 $z = -c$로 두면 $z \ge 0$이고 $z \cdot z = c^2 = x$이다. $z = 0$이면 $z \le x$이다. $z \ge 1$이면 (Z3)에 의해 $z = 1 \cdot z \le z \cdot z = x$이다.

**(3)** $x$를 고정하고 $m = \mu z \le x\, [\operatorname{Prime}(x \mathbin{\dot{-}} z)]$로 둔다.

$x \le 1$이라 하자. $z \le x$이면 $x \mathbin{\dot{-}} z \le x \le 1$이므로 [[division-and-primes-are-primitive-recursive|나누어떨어짐, 몫과 나머지, 소수는 원시 재귀이다]]의 (3)에 의해 $x \mathbin{\dot{-}} z$는 소수가 아니다. 그래서 BM의 (1)($\le$ 꼴은 상한 $x + 1$의 $<$ 꼴)에 의해 $m = x + 1$이고 $x \mathbin{\dot{-}} m = 0 = \operatorname{lp}(x)$이다.

$x \ge 2$라 하자. $z_0 = x - 2$는 $0 \le z_0 \le x$이고 $x \mathbin{\dot{-}} z_0 = 2$는 소수이므로, BM의 (1)에 의해 $m \le z_0 = x - 2$이고 $\operatorname{Prime}(x \mathbin{\dot{-}} m)$이며 $z < m$인 어떤 $z$에서도 $x \mathbin{\dot{-}} z$는 소수가 아니다. $m \le x$이므로 $p = x \mathbin{\dot{-}} m = x - m$이고, $p$는 $x$ 이하의 소수이다. $q$가 $x$ 이하의 소수이고 $q > p$라 하면 $z = x - q$는 $0 \le z < x - p = m$이고 $x \mathbin{\dot{-}} z = q$는 소수여서 어긋난다. 그래서 $p$는 $x$ 이하의 소수 가운데 가장 크고 $p = \operatorname{lp}(x)$이다.

원시 재귀성: $\operatorname{Prime}(x \mathbin{\dot{-}} z)$인 $\langle x, z \rangle$ 전체는 PRR의 (3)에 의해 원시 재귀이므로, BM의 (4)($b(x) = x$)에 의해 $x$에서 값이 $m$인 $1$자리 함수는 원시 재귀이고, $\operatorname{lp}(x) = x \mathbin{\dot{-}} m$은 원시 재귀 함수의 합성이다.

**(4)** $u = \operatorname{Comp}_3(f, \operatorname{Proj}^3_3)$는 $u(x, y, t) = f(t)$인 $3$자리 함수이다. PRF의 (3)에 의해 $\operatorname{Rec}(\operatorname{Proj}^1_1, u)$는 $2$자리 함수이고, $x$에서 $\operatorname{Proj}^1_1(x) = x$, $\langle x, y + 1 \rangle$에서 $u(x, y, \operatorname{Rec}(\dots)(x, y)) = f(\operatorname{Rec}(\dots)(x, y))$의 값을 가지므로 $\operatorname{It}_f$의 식을 만족한다. 그 식을 만족하는 두 함수는 $x$마다 $y$에 대한 귀납으로 값이 같으므로 하나뿐이다. $f$가 원시 재귀 함수이면 PRF의 (4)에 의해 $u$와 $\operatorname{It}_f$도 그렇다.
:::

## 예시와 반례

:::example[거듭제곱 탑]
(1)의 $1$자리 함수, 곧 $y$에서 값이 $2^y$인 함수를 $e$로 쓰면 $\operatorname{It}_e(x, y)$는 $x$ 위에 $2$를 $y$개 쌓은 탑입니다. $\operatorname{It}_e(1, 0) = 1$, $\operatorname{It}_e(1, 1) = 2$, $\operatorname{It}_e(1, 2) = 4$, $\operatorname{It}_e(1, 3) = 16$, $\operatorname{It}_e(1, 4) = 2^{16} = 65536$입니다. (4)에 의해 이 $2$자리 함수는 원시 재귀 함수입니다.
:::

:::example[가장 큰 소수를 몇 개 계산하기]
$x = 10$이면 $z = 0, 1, 2$에서 $10 \mathbin{\dot{-}} z$는 $10, 9, 8$이고 소수가 아니며, $z = 3$에서 $7$이 소수이므로 $m = 3$, $\operatorname{lp}(10) = 7$입니다. $x = 2$이면 $z = 0$에서 $2$가 소수이므로 $\operatorname{lp}(2) = 2$입니다. $x = 1$이면 $z = 0, 1$에서 $1, 0$은 소수가 아니어서 $m = 2$, $\operatorname{lp}(1) = 1 \mathbin{\dot{-}} 2 = 0$입니다.
:::

:::counterexample[아래에서부터 찾은 소수]
(3)에서 $\mu z \le x\, [\operatorname{Prime}(z)]$를 쓰면 $x \ge 2$일 때 값은 늘 $x$ 이하의 가장 작은 소수 $2$입니다($z = 0, 1$은 소수가 아니고 $z = 2$는 소수이다). $x = 10$이면 값은 $2$이지만 $\operatorname{lp}(10) = 7$입니다. 유계 최소화는 늘 가장 작은 증인을 내므로, 가장 큰 것을 찾으려면 (3)처럼 $x$에서 $z$만큼 내려간 수 $x \mathbin{\dot{-}} z$가 소수인 가장 작은 $z$를 찾습니다.
:::

## 확인 질문

:::check[$f$가 $\operatorname{Succ}$이면 $\operatorname{It}_f(x, y)$는 무엇인가?]
$x + y$입니다. $\operatorname{It}_f(x, 0) = x$이고 $\operatorname{It}_f(x, y + 1) = \operatorname{It}_f(x, y) + 1$이므로, $y$에 대한 귀납으로 $\operatorname{It}_f(x, y) = x + y$입니다.
:::

:::check[(3)의 식에서 $\mu z \le x$ 대신 $\mu z < x$를 쓰면 $\operatorname{lp}(2)$는 무엇이 되는가?]
여전히 $2$입니다. $z = 0$에서 $2 \mathbin{\dot{-}} 0 = 2$가 소수이므로 $m = 0$입니다. $x \ge 2$이면 증인 $x - 2$가 $x$보다 작으므로 두 식은 같은 값을 냅니다. $x \le 1$이면 $\mu z < x$의 값은 $x$이고 $x \mathbin{\dot{-}} x = 0$이어서 이것도 같습니다.
:::
