---
title: 덧셈, 곱셈, 거듭제곱, 잘린 뺄셈은 원시 재귀 함수이다
title_en: Addition, Multiplication, Powers and Truncated Subtraction Are Primitive Recursive
aliases: [잘린 뺄셈, 앞 수 함수, 상수함수, 계승 함수, truncated subtraction, predecessor function, monus]
kind: theorem
field: logic-foundations
msc: ["03D20"]
level: undergrad
summary: 상수함수, 덧셈, 곱셈, 거듭제곱 x^y, 앞 수 함수, 잘린 뺄셈 x ∸ y, 차의 절댓값, 최댓값과 최솟값, 계승은 모두 원시 재귀 함수이다. 원시 재귀의 두 등식을 그 함수가 만족한다는 것을 보이고 원시 재귀로 정의한 함수의 유일성을 쓴다.
requires: [primitive-recursive-function, structure-for-a-language, prime-number, well-ordering-principle, real-number-arithmetic, power-of-a-real-number, factorial, mathematical-induction]
proof: full
sources:
  - ref: open-logic-project-text
    loc: "Primitive Recursive Functions 절, Proposition(Add), Proposition prop:mult-pr 와 그 Problem, content/computability/recursive-functions/pr-functions.tex:82–131; Examples of Primitive Recursive Functions 절, 상수함수를 말하는 문단과 exp, pred, fac, 잘린 뺄셈, 차의 절댓값, max 의 Proposition, Proposition prop:min-pr 와 그 Problem, examples.tex:13–153; Primitive Recursion 절, primitive-recursion.tex:52–97"
    checked: original
    note: "출처는 덧셈의 원시 재귀 정의를 Add = Rec_1[Proj^1_0, Comp_{1,3}[Succ, Proj^3_2]](notation-pr-functions.tex:30–43, 0 부터 번호)로 적는다. (2)의 덧셈은 같은 정의를 1 부터의 번호로 쓴 것이다. 곱셈은 출처에서 Exercise 로 남는다(pr-functions.tex:116–131). 상수함수는 출처가 'Zero 와 Succ 의 합성을 거듭해 정의할 수 있다'고만 적는다(examples.tex:16–18). 거듭제곱의 둘째 등식을 출처는 exp(x, y+1) = Mult(x, exp(x, y)) 로 쓰고(32–42행), (3)은 x^y·x 순서로 쓴다. 출처는 Proposition 에서 exp(x, y) = x^y 라고 적고(26행) 0^0 의 값을 따로 말하지 않는다(content/computability/ 와 content/incompleteness/ 에서 '0^0', '0^{0}', 'exp}(0' 으로 찾아 걸린 것이 없다). (3)은 그 값이 실수의 거듭제곱(0^0 = 1)과 같음을 진술한다. 출처는 pred 와 fac 를 정의하려고 쓸데없는 인자를 더한 두 자리 함수를 먼저 만든다(58–97행). 이 항목은 0자리 함수에서 시작하는 원시 재귀로 1자리 함수를 직접 정의한다. 출처의 fac 는 fac(0) = 1 을 포함하는 정의(86–87행)이고 'x! = 1·2·3·…·x' 라고 쓴다. 이 항목의 (7)은 fac(n) = n! 을 n ≥ 1 에서만 진술한다(정수론 입문의 계승은 0! 을 정의하지 않는다). 잘린 뺄셈의 재귀 x ∸ (y+1) = pred(x ∸ y), 차의 절댓값 (x ∸ y) + (y ∸ x), 최댓값 x + (y ∸ x) 는 출처(99–140행)와 같다. 최솟값은 출처에서 Exercise 이고(142–153행), (6)의 x ∸ (x ∸ y) 와 그 증명은 이 사이트가 썼다. 예시 '잘린 뺄셈을 재귀로 계산하기'의 계산은 출처 primitive-recursion.tex:89–97 이 Mult(2, 3) 을 재귀 등식으로 풀어 계산하는 것과 같은 종류의 계산이다."
status: reviewed
added: 2026-12-17
review_note: "2026-12-17 자기 검토와 지휘자 확인. 출처 오식 지적을 원문으로 대조, 경계 경우 확인"
updated: 2026-12-17
---

:::statement
$k$자리 함수, $\operatorname{Zero}$, $\operatorname{Succ}$, $\operatorname{Proj}^k_i$, $\operatorname{Comp}_n$, $\operatorname{Rec}$, 원시 재귀 함수는 [[primitive-recursive-function|원시 재귀 함수]]의 것이다. 실수의 거듭제곱 $a^n$은 [[power-of-a-real-number|실수의 거듭제곱]]의 것이고, 계승 $n!$은 [[factorial|계승]]의 것이다. 아래 함수는 모두 원시 재귀 함수이다. 아래에서 $x, y, c \in \mathbb{Z}_{\ge 0}$이다.

1. (상수함수) $n \ge 0$이고 $c \in \mathbb{Z}_{\ge 0}$일 때 값이 늘 $c$인 $n$자리 함수를 $\operatorname{Const}^n_c$로 쓴다. $\operatorname{Const}^0_0 = \operatorname{Zero}$, $\operatorname{Const}^0_{c+1} = \operatorname{Comp}_0(\operatorname{Succ}, \operatorname{Const}^0_c)$, $\operatorname{Const}^n_c = \operatorname{Comp}_n(\operatorname{Const}^0_c)$이다.
2. (덧셈과 곱셈) $x$, $y$에서 값이 $x + y$인 $2$자리 함수와 $x \cdot y$인 $2$자리 함수. 앞의 것은 $\operatorname{Rec}(\operatorname{Proj}^1_1, \operatorname{Comp}_3(\operatorname{Succ}, \operatorname{Proj}^3_3))$이고, 그것을 $\operatorname{add}$로 쓰면 뒤의 것은
   $$
   \begin{aligned}
   &\operatorname{Rec}\bigl(\operatorname{Const}^1_0, \\
   &\quad \operatorname{Comp}_3(\operatorname{add}, \operatorname{Proj}^3_3, \operatorname{Proj}^3_1)\bigr)
   \end{aligned}
   $$
   이다. 곧
   $$
   \begin{aligned}
   x + 0 &= x, \\
   x + (y + 1) &= (x + y) + 1, \\
   x \cdot 0 &= 0, \\
   x \cdot (y + 1) &= x \cdot y + x
   \end{aligned}
   $$
   가 두 함수의 원시 재귀 정의이다.
3. (거듭제곱) $x$, $y$에서 값이 $x^y$인 $2$자리 함수. $x^y$은 $x$를 실수로 본 거듭제곱이고, $0$ 이상인 정수이며, 특히 $x^0 = 1$, $0^0 = 1$이다. 곱셈의 함수를 $\operatorname{mult}$로 쓰면 이 함수는
   $$
   \begin{aligned}
   &\operatorname{Rec}\bigl(\operatorname{Const}^1_1, \\
   &\quad \operatorname{Comp}_3(\operatorname{mult}, \operatorname{Proj}^3_3, \operatorname{Proj}^3_1)\bigr)
   \end{aligned}
   $$
   곧 $x^0 = 1$, $x^{y+1} = x^y \cdot x$로 정의한 함수이다.
4. (앞 수 함수) $\operatorname{pred}(0) = 0$이고 $y \ge 0$에서 $\operatorname{pred}(y + 1) = y$인 $1$자리 함수 $\operatorname{pred}$. 이것은 $\operatorname{Rec}(\operatorname{Zero}, \operatorname{Proj}^2_1)$이다.
5. (잘린 뺄셈) $y \le x$이면 $x \mathbin{\dot{-}} y = x - y$이고 $x < y$이면 $x \mathbin{\dot{-}} y = 0$인 $2$자리 함수 $\mathbin{\dot{-}}$. 이것은 $\operatorname{Rec}(\operatorname{Proj}^1_1, \operatorname{Comp}_3(\operatorname{pred}, \operatorname{Proj}^3_3))$, 곧 $x \mathbin{\dot{-}} 0 = x$, $x \mathbin{\dot{-}} (y + 1) = \operatorname{pred}(x \mathbin{\dot{-}} y)$로 정의한 함수이다. $x \mathbin{\dot{-}} y = 0$인 것은 정확히 $x \le y$일 때이다.
6. (차의 절댓값, 최댓값, 최솟값) $x$, $y$에서 값이 $|x - y|$, $\max(x, y)$, $\min(x, y)$인 $2$자리 함수. 다음이 성립한다.
   $$
   \begin{aligned}
   |x - y| &= (x \mathbin{\dot{-}} y) + (y \mathbin{\dot{-}} x), \\
   \max(x, y) &= x + (y \mathbin{\dot{-}} x), \\
   \min(x, y) &= x \mathbin{\dot{-}} (x \mathbin{\dot{-}} y)
   \end{aligned}
   $$
7. (계승) $\operatorname{fac}(0) = 1$이고 $\operatorname{fac}(y + 1) = \operatorname{fac}(y) \cdot (y + 1)$인 $1$자리 함수 $\operatorname{fac}$. 이것은 $\operatorname{Rec}(\operatorname{Const}^0_1, g)$이고, 여기서
   $$
   \begin{aligned}
   g &= \operatorname{Comp}_2\bigl(\operatorname{mult}, \operatorname{Proj}^2_2, \\
   &\qquad \operatorname{Comp}_2(\operatorname{Succ}, \operatorname{Proj}^2_1)\bigr)
   \end{aligned}
   $$
   이다. $n \ge 1$이면 $\operatorname{fac}(n) = n!$이다.
:::

:::english
$k$-place functions, $\operatorname{Zero}$, $\operatorname{Succ}$, $\operatorname{Proj}^k_i$, $\operatorname{Comp}_n$, $\operatorname{Rec}$ and primitive recursive functions are as in "primitive recursive function". The power $a^n$ of a real number is as in "powers of a real number", and the factorial $n!$ is as in "factorial". All functions below are primitive recursive. Below, $x, y, c \in \mathbb{Z}_{\ge 0}$.

1. (Constant functions) For $n \ge 0$ and $c \in \mathbb{Z}_{\ge 0}$, the $n$-place function whose value is always $c$ is denoted $\operatorname{Const}^n_c$. We have $\operatorname{Const}^0_0 = \operatorname{Zero}$, $\operatorname{Const}^0_{c+1} = \operatorname{Comp}_0(\operatorname{Succ}, \operatorname{Const}^0_c)$ and $\operatorname{Const}^n_c = \operatorname{Comp}_n(\operatorname{Const}^0_c)$.
2. (Addition and multiplication) The $2$-place functions with values $x + y$ and $x \cdot y$. The former is $\operatorname{Rec}(\operatorname{Proj}^1_1, \operatorname{Comp}_3(\operatorname{Succ}, \operatorname{Proj}^3_3))$; writing it as $\operatorname{add}$, the latter is
   $$
   \begin{aligned}
   &\operatorname{Rec}\bigl(\operatorname{Const}^1_0, \\
   &\quad \operatorname{Comp}_3(\operatorname{add}, \operatorname{Proj}^3_3, \operatorname{Proj}^3_1)\bigr).
   \end{aligned}
   $$
   That is, $x + 0 = x$, $x + (y + 1) = (x + y) + 1$, $x \cdot 0 = 0$, $x \cdot (y + 1) = x \cdot y + x$ are primitive recursive definitions of the two functions.
3. (Powers) The $2$-place function with value $x^y$. Here $x^y$ is the power of $x$ regarded as a real number; it is an integer $\ge 0$, and in particular $x^0 = 1$ and $0^0 = 1$. Writing $\operatorname{mult}$ for multiplication, this function is
   $$
   \begin{aligned}
   &\operatorname{Rec}\bigl(\operatorname{Const}^1_1, \\
   &\quad \operatorname{Comp}_3(\operatorname{mult}, \operatorname{Proj}^3_3, \operatorname{Proj}^3_1)\bigr),
   \end{aligned}
   $$
   that is, the function defined by $x^0 = 1$, $x^{y+1} = x^y \cdot x$.
4. (Predecessor) The $1$-place function $\operatorname{pred}$ with $\operatorname{pred}(0) = 0$ and $\operatorname{pred}(y + 1) = y$ for $y \ge 0$. It is $\operatorname{Rec}(\operatorname{Zero}, \operatorname{Proj}^2_1)$.
5. (Truncated subtraction) The $2$-place function $\mathbin{\dot{-}}$ with $x \mathbin{\dot{-}} y = x - y$ if $y \le x$ and $x \mathbin{\dot{-}} y = 0$ if $x < y$. It is $\operatorname{Rec}(\operatorname{Proj}^1_1, \operatorname{Comp}_3(\operatorname{pred}, \operatorname{Proj}^3_3))$, that is, the function defined by $x \mathbin{\dot{-}} 0 = x$, $x \mathbin{\dot{-}} (y + 1) = \operatorname{pred}(x \mathbin{\dot{-}} y)$. We have $x \mathbin{\dot{-}} y = 0$ exactly when $x \le y$.
6. (Distance, maximum, minimum) The $2$-place functions with values $|x - y|$, $\max(x, y)$, $\min(x, y)$. We have $|x - y| = (x \mathbin{\dot{-}} y) + (y \mathbin{\dot{-}} x)$, $\max(x, y) = x + (y \mathbin{\dot{-}} x)$ and $\min(x, y) = x \mathbin{\dot{-}} (x \mathbin{\dot{-}} y)$.
7. (Factorial) The $1$-place function $\operatorname{fac}$ with $\operatorname{fac}(0) = 1$ and $\operatorname{fac}(y + 1) = \operatorname{fac}(y) \cdot (y + 1)$. It is $\operatorname{Rec}(\operatorname{Const}^0_1, g)$ with
   $$
   \begin{aligned}
   g &= \operatorname{Comp}_2\bigl(\operatorname{mult}, \operatorname{Proj}^2_2, \\
   &\qquad \operatorname{Comp}_2(\operatorname{Succ}, \operatorname{Proj}^2_1)\bigr),
   \end{aligned}
   $$
   and $\operatorname{fac}(n) = n!$ for $n \ge 1$.
:::

## 직관

초등학교에서 곱셈을 "같은 수를 거듭 더하기"로, 거듭제곱을 "같은 수를 거듭 곱하기"로 배웁니다. 원시 재귀는 이 "거듭"을 정확히 하는 방법입니다. 덧셈은 다음 수 함수를 $y$번, 곱셈은 $x$를 더하는 일을 $y$번, 거듭제곱은 $x$를 곱하는 일을 $y$번 되풀이합니다. 비유와 맞는 곳은 되풀이 횟수가 마지막 인자 $y$로 미리 정해져 있다는 점이고, 다른 곳은 $y = 0$에서의 값($x$, $0$, $1$)을 따로 정해 주어야 한다는 점입니다.

뺄셈은 $2 - 3 = -1$처럼 수의 범위를 벗어나므로, 음수가 될 때는 $0$에서 멈추게 한 잘린 뺄셈 $\mathbin{\dot{-}}$를 씁니다. 잘린 뺄셈은 "앞 수"를 $y$번 취하는 것이고, $0$의 앞 수를 $0$으로 정했기 때문에 $0$에 닿으면 더 내려가지 않습니다. 이것 하나로 크기 비교($x \mathbin{\dot{-}} y = 0$인 것은 $x \le y$일 때), 최댓값과 최솟값을 덧셈과 합성만으로 적을 수 있습니다.

## 증명

:::idea
각 함수가 원시 재귀의 두 등식을 만족한다는 것을 보이면, 원시 재귀로 정의한 함수가 하나뿐이므로 그 함수가 곧 $\operatorname{Rec}(f, g)$이다. 합성으로 적은 것은 값이 같으므로 같은 함수이다.
:::

:::hint
$\operatorname{add}$의 경우 $g = \operatorname{Comp}_3(\operatorname{Succ}, \operatorname{Proj}^3_3)$의 값은 $g(x, y, t) = t + 1$이다. 값이 $x + y$인 함수가 $x + 0 = x$와 $x + (y + 1) = g(x, y, x + y)$를 만족하는지 본다.
:::

:::hint
잘린 뺄셈의 등식 $x \mathbin{\dot{-}} (y + 1) = \operatorname{pred}(x \mathbin{\dot{-}} y)$는 $y + 1 \le x$인 경우와 $x \le y$인 경우로 나눈다.
:::

:::proof
[[primitive-recursive-function|원시 재귀 함수]]의 번호를 그대로 쓴다. 두 $k$자리 함수가 같은지는 그 (1)로 값을 비교해 보이고, 어떤 $(k+1)$자리 함수가 $\operatorname{Rec}(f, g)$인지는 그 (3)의 유일성으로, 곧 그 함수가 원시 재귀의 두 등식을 만족함을 보여 확인한다. 원시 재귀 함수의 합성과 원시 재귀가 원시 재귀 함수라는 것은 그 (4)이다. 정수의 계산과 순서는 [[prime-number]]의 (Z1)–(Z3), [[well-ordering-principle]]의 (Z5)–(Z8), (L1)–(L3)과 그 항목에서 받아들인 계산 법칙으로 다루고, $0$ 이상인 정수의 합과 곱이 $0$ 이상이라는 것은 (Z7)과 (Z3)으로 쓴다(이것으로 아래 함수들의 값이 $\mathbb{Z}_{\ge 0}$에 있다).

**(1)** $c$에 대한 [[mathematical-induction|수학적 귀납법]](시작점 $0$)으로 $\operatorname{Const}^0_c$가 $0$자리 원시 재귀 함수이고 그 값이 $c$임을 보인다. $c = 0$이면 $\operatorname{Zero}$는 기본 함수이고 값이 $0$이다. $\operatorname{Const}^0_c$가 그렇다면 $\operatorname{Comp}_0(\operatorname{Succ}, \operatorname{Const}^0_c)$는 원시 재귀 함수이고 그 값은 $\operatorname{Succ}(c) = c + 1$이다. $\operatorname{Comp}_n(\operatorname{Const}^0_c)$는 원시 재귀 함수이고 값이 늘 $\operatorname{Const}^0_c(\varepsilon) = c$이다.

**(2)** $g = \operatorname{Comp}_3(\operatorname{Succ}, \operatorname{Proj}^3_3)$이면 $g(x, y, t) = t + 1$이다. $x$, $y$에서 값이 $x + y$인 $2$자리 함수는 $x + 0 = x = \operatorname{Proj}^1_1(x)$와 $x + (y + 1) = (x + y) + 1 = g(x, y, x + y)$를 만족하므로 $\operatorname{Rec}(\operatorname{Proj}^1_1, g) = \operatorname{add}$이고 원시 재귀 함수이다. $g' = \operatorname{Comp}_3(\operatorname{add}, \operatorname{Proj}^3_3, \operatorname{Proj}^3_1)$이면 $g'(x, y, t) = t + x$이다. $x \cdot 0 = 0 = \operatorname{Const}^1_0(x)$이고 분배법칙에 의해 $x \cdot (y + 1) = x \cdot y + x = g'(x, y, x \cdot y)$이므로 곱셈의 함수는 $\operatorname{Rec}(\operatorname{Const}^1_0, g')$이다.

**(3)** [[real-number-arithmetic|실수의 계산 법칙]]의 (K7)에 의해 정수 $x$는 실수이고 정수끼리의 곱은 실수로서의 곱과 같다. [[power-of-a-real-number|실수의 거듭제곱]]의 (7)에 의해 $x^y$은 정수이고, $0 \le x$이므로 그 (6)(i)에 의해 $0 \le x^y$이다. 그래서 $x$, $y$에서 값이 $x^y$인 $2$자리 함수가 있다. 그 항목의 정의에 의해 $x^0 = 1$(특히 $0^0 = 1$)이고 그 (1)에 의해 $x^{y+1} = x^y \cdot x$이다. $g'' = \operatorname{Comp}_3(\operatorname{mult}, \operatorname{Proj}^3_3, \operatorname{Proj}^3_1)$이면 $g''(x, y, t) = t \cdot x$이므로 이 함수는 $x^0 = 1 = \operatorname{Const}^1_1(x)$, $x^{y+1} = g''(x, y, x^y)$를 만족하고, $\operatorname{Rec}(\operatorname{Const}^1_1, g'')$이다.

**(4)** $\operatorname{Rec}(\operatorname{Zero}, \operatorname{Proj}^2_1)$은 원시 재귀 함수의 (3)에 의해 $h(0) = \operatorname{Zero}(\varepsilon) = 0$, $h(y + 1) = \operatorname{Proj}^2_1(y, h(y)) = y$인 $1$자리 함수이므로 $\operatorname{pred}$이다.

**(5)** 먼저 $\mathbin{\dot{-}}$가 $2$자리 함수임을 본다. (Z5)에 의해 $y \le x$와 $x < y$ 가운데 정확히 하나가 성립하고, 앞의 경우 $x - y \ge 0$이다((Z7)). 이제 $x \mathbin{\dot{-}} 0 = x - 0 = x = \operatorname{Proj}^1_1(x)$이다. $x \mathbin{\dot{-}} (y + 1) = \operatorname{pred}(x \mathbin{\dot{-}} y)$를 두 경우로 보인다.
- $y + 1 \le x$이면 $y < x$이고 $x \mathbin{\dot{-}} y = x - y = (x - y - 1) + 1$이며 $x - y - 1 \ge 0$이므로, $\operatorname{pred}(x \mathbin{\dot{-}} y) = x - (y + 1) = x \mathbin{\dot{-}} (y + 1)$이다.
- $x < y + 1$이면 (Z1)에 의해 $x \le y$이다. $x = y$이면 $x \mathbin{\dot{-}} y = x - x = 0$이고, $x < y$이면 정의에 의해 $x \mathbin{\dot{-}} y = 0$이다. 어느 쪽이든 $\operatorname{pred}(x \mathbin{\dot{-}} y) = \operatorname{pred}(0) = 0 = x \mathbin{\dot{-}} (y + 1)$이다.

$g = \operatorname{Comp}_3(\operatorname{pred}, \operatorname{Proj}^3_3)$이면 $g(x, y, t) = \operatorname{pred}(t)$이므로 $\mathbin{\dot{-}}$는 $\operatorname{Rec}(\operatorname{Proj}^1_1, g)$이다. 마지막 문장: $x \le y$이면 위에서 본 것처럼 $x \mathbin{\dot{-}} y = 0$이다. $x > y$이면 $x \mathbin{\dot{-}} y = x - y > 0$이다.

**(6)** 원시 재귀 함수의 (7)에 의해 $x$, $y$에서 값이 $y \mathbin{\dot{-}} x$인 $2$자리 함수는 원시 재귀 함수이다(인자의 순서를 바꾼 것). 그래서 세 식의 오른쪽은 $\operatorname{add}$, $\mathbin{\dot{-}}$, 사영의 합성으로 쓰이는 원시 재귀 함수이다. 세 등식을 $x \le y$와 $y < x$로 나누어 보인다.
- $x \le y$이면 (5)의 마지막 문장에 의해 $x \mathbin{\dot{-}} y = 0$이고 $y \mathbin{\dot{-}} x = y - x$이다. 그래서 $(x \mathbin{\dot{-}} y) + (y \mathbin{\dot{-}} x) = y - x = |x - y|$, $x + (y \mathbin{\dot{-}} x) = y = \max(x, y)$, $x \mathbin{\dot{-}} (x \mathbin{\dot{-}} y) = x \mathbin{\dot{-}} 0 = x = \min(x, y)$이다.
- $y < x$이면 $x \mathbin{\dot{-}} y = x - y$이고 $y \mathbin{\dot{-}} x = 0$이다. 그래서 첫 식은 $x - y = |x - y|$, 둘째 식은 $x = \max(x, y)$이다. $x - y \le x$이므로 $x \mathbin{\dot{-}} (x - y) = x - (x - y) = y = \min(x, y)$이다.

**(7)** $g(y, t) = t \cdot (y + 1)$이므로, 원시 재귀 함수의 (3)에 의해 $\operatorname{Rec}(\operatorname{Const}^0_1, g)$는 $\operatorname{fac}(0) = 1$, $\operatorname{fac}(y + 1) = \operatorname{fac}(y) \cdot (y + 1)$인 $1$자리 함수이다. $n \ge 1$에 대한 수학적 귀납법으로 $\operatorname{fac}(n) = n!$을 보인다. $\operatorname{fac}(1) = 1 \cdot 1 = 1 = 1!$이다([[factorial|계승]]의 (1)). $\operatorname{fac}(n) = n!$이면 $\operatorname{fac}(n + 1) = n! \cdot (n + 1) = (n + 1)!$이다(같은 (1)).
:::

## 예시와 반례

:::example[잘린 뺄셈을 재귀로 계산하기]
(5)의 재귀로 $3 \mathbin{\dot{-}} 2$와 $2 \mathbin{\dot{-}} 3$을 계산합니다.
$$
\begin{aligned}
3 \mathbin{\dot{-}} 2 &= \operatorname{pred}(3 \mathbin{\dot{-}} 1) \\
&= \operatorname{pred}(\operatorname{pred}(3)) = 1, \\
2 \mathbin{\dot{-}} 3 &= \operatorname{pred}(2 \mathbin{\dot{-}} 2) \\
&= \operatorname{pred}(\operatorname{pred}(\operatorname{pred}(2))) \\
&= \operatorname{pred}(0) = 0
\end{aligned}
$$
둘째 계산에서 $\operatorname{pred}$를 세 번 취하는 동안 두 번째에 이미 $0$에 닿고, 세 번째는 $\operatorname{pred}(0) = 0$이어서 더 내려가지 않습니다. 그래서 (6)의 식에서 $\min(2, 3) = 2 \mathbin{\dot{-}} (2 \mathbin{\dot{-}} 3) = 2 \mathbin{\dot{-}} 0 = 2$입니다.
:::

:::counterexample[$2 \mathbin{\dot{-}} 3$에 $3$을 더하면]
정수의 뺄셈 $x - y$는 $2 - 3 = -1 \notin \mathbb{Z}_{\ge 0}$이므로 $2$자리 함수가 아니고, 그래서 원시 재귀 함수인지를 물을 수도 없습니다. 그 대신 쓰는 잘린 뺄셈은 정수의 뺄셈과 다른 계산 법칙을 갖습니다. $(x \mathbin{\dot{-}} y) + y = x$는 $y \le x$일 때만 맞고, $x = 2$, $y = 3$이면 $(2 \mathbin{\dot{-}} 3) + 3 = 3 \ne 2$입니다. 실제로 늘 $(x \mathbin{\dot{-}} y) + y = \max(x, y)$입니다((6)의 둘째 식에서 $x$와 $y$의 자리를 바꾸어 읽은 것).
:::

## 확인 질문

:::check[$\min(x, y)$를 $y \mathbin{\dot{-}} (y \mathbin{\dot{-}} x)$로 써도 되는가?]
됩니다. (6)의 셋째 식에서 $x$와 $y$의 자리를 바꾸면 $y \mathbin{\dot{-}} (y \mathbin{\dot{-}} x) = \min(y, x)$이고, $\min(y, x) = \min(x, y)$입니다. 예를 들어 $x = 5$, $y = 2$이면 $2 \mathbin{\dot{-}} (2 \mathbin{\dot{-}} 5) = 2 \mathbin{\dot{-}} 0 = 2$입니다.
:::

:::check[$\operatorname{fac}$의 정의에서 $\operatorname{Const}^0_1$을 $\operatorname{Zero}$로 바꾸면 어떤 함수가 되는가?]
모든 $y$에서 값이 $0$인 $1$자리 함수입니다. $h(0) = 0$이고 $h(y + 1) = h(y) \cdot (y + 1)$이므로, $h(y) = 0$이면 $h(y + 1) = 0$이어서 $y$에 대한 귀납법으로 늘 $0$입니다.
:::
