---
title: 식 위의 재귀 함수
title_en: Recursive Functions on Parenthesized Expressions
aliases: [식의 값, 식의 깊이, 식의 계산, 식에 대입하기, 식 위의 재귀, evaluation of expressions, depth of an expression, substitution into an expression, structural recursion]
kind: theorem
field: logic-foundations
msc: ["68R15", "03B10"]
level: undergrad
summary: 변수에서의 값과, 두 식의 값에서 묶은 식의 값을 정하는 방법을 주면 괄호를 친 식 전체에서 정의된 함수가 정확히 하나 정해진다. 이것으로 식의 값과 깊이와 대입을 정의하고, 연산 기호가 N 개이고 깊이가 d 인 식에서 변수가 나오는 횟수가 N+1 이고 2 의 d 제곱 이하라는 것, 대입한 식의 값은 대입한 값으로 계산한 것과 같다는 것을 구조적 귀납법으로 보인다.
requires: [unique-readability-of-parenthesized-expressions, parenthesized-expression, structural-induction, recursion-on-uniquely-readable-closure, string-of-symbols, adding-or-removing-an-element, absolute-value, power-of-a-real-number, prime-number, well-ordering-principle, even-and-odd, mathematical-induction]
proof: full
sources:
  - ref: open-logic-project-text
    loc: "Relations and Functions 절, Definition depth 와 그 앞뒤의 설명, 마지막 두 Exercise, content/methods/induction/relations.tex:110–179; Inductive Definitions 절, 마지막 Proposition 과 증명, content/methods/induction/inductive-definitions.tex:96–138; Preliminaries 절(명제 논리), Definition Uniform Substitution 과 그 뒤의 마지막 문제, content/propositional-logic/syntax-and-semantics/preliminaries.tex:91–98, 114–117"
    checked: original
    note: "출처는 깊이 f(t) 를 글자에서 0, [s₁ ∘ s₂] 에서 max(f(s₁), f(s₂)) + 1 로 정의하고(114–123행), 읽는 방법이 하나뿐이어야 이 정의가 뜻을 갖는다고 설명한다(135–168행). 이 항목의 d 가 그것이고, 이 항목에서 재귀를 정당화하는 것은 유일하게 읽히는 닫힘 위의 재귀 정리이다. 반례 '괄호를 빼면 정해지지 않는 값'은 출처가 괄호 없는 항 a ∘ b ∘ c ∘ d 의 깊이가 3 도 되고 2 도 된다고 보이는 것(147–168행)과 같은 발상을 식의 값으로 옮긴 것이다. 마지막 Exercise(175–179행)는 깊이가 길이보다 작다는 것을 묻는다. 이 항목의 (3)에서 d ≤ N < 4N + 1 이므로 이것이 나온다. inductive-definitions.tex:96–138 은 길이가 n 인 항에 여는 괄호가 n/2 개보다 적게 나온다는 것을 길이에 대한 강한 귀납법으로 증명하며, 묶은 항의 길이를 두 길이의 합에 3 을 더한 것으로 센다. (3)의 둘째 등식도 길이를 같은 방법으로 센다. preliminaries.tex:91–98 은 논리식의 변수를 다른 논리식으로 바꾸는 대입을 말로 정하고, 114–117행의 문제는 그것을 귀납적으로 정의하라고 한다. 이 항목의 (4)가 식에서의 그런 정의이다."
  - ref: doerr-levasseur-applied-discrete-structures
    loc: "10.4절 Binary Trees, 연습문제 6, 7 과 7 의 풀이, S104.xml:344–371"
    checked: original
    note: "연습문제 7 은 꽉 찬 이진 나무에서 잎의 수가 잎이 아닌 꼭짓점의 수보다 하나 많다는 것이고, 풀이는 꼭짓점의 수에 대한 귀납법으로 왼쪽과 오른쪽 나무의 등식을 더한다. 식을 나무로 보면 변수가 나오는 자리가 잎, 연산 기호가 나오는 자리가 잎이 아닌 꼭짓점이므로 이 항목의 (3)의 첫 등식과 같은 내용이고 계산도 같다. 연습문제 6 은 이진 나무의 level k 에 놓이는 꼭짓점이 많아야 2ᵏ 개라는 것이다. (3)의 마지막 부등식과 같은 종류의 사실이다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
변수의 집합 $V$, $\Sigma$, 연산 기호 $\ast$($+$ 또는 $\times$), $(s \ast t)$, 식과 그 전체 $\mathrm{Expr}_V$는 [[parenthesized-expression|괄호를 친 식]]의 것이다. 길이 $\operatorname{len}$은 [[string-of-symbols|기호열]]의 것이고, $\max$는 [[absolute-value|절댓값]] 항목의 두 수의 최대이며, $2^d$은 [[power-of-a-real-number|실수의 거듭제곱]]의 것이다. 아래에서 $\mathbb{Z}_{\ge 0}$은 $0$ 이상인 정수 전체의 집합이다.

1. (식 위의 재귀) $Y$가 집합이고 $g : V \to Y$, $M_+ : Y \times Y \to Y$, $M_\times : Y \times Y \to Y$가 함수이면, 함수 $F : \mathrm{Expr}_V \to Y$로서 모든 $v \in V$, 모든 연산 기호 $\ast$, 모든 식 $s$, $t$에서
   $$
   \begin{gathered}
   F(\langle v \rangle) = g(v), \\
   F\bigl((s \ast t)\bigr) = M_\ast(F(s), F(t))
   \end{gathered}
   $$
   인 것이 정확히 하나 있다.
2. (값과 깊이) 함수 $a : V \to \mathbb{Z}$를 $V$의 **값 정하기**라 하자. (1)에 의해 다음 두 함수가 하나씩 정해진다. 아래의 둘째, 셋째 등식에서 오른쪽의 $+$와 $\cdot$는 정수의 덧셈과 곱셈이다.
   - (i) $a$에서의 **식의 값** $\operatorname{val}_a : \mathrm{Expr}_V \to \mathbb{Z}$는
     $$
     \begin{aligned}
     \operatorname{val}_a(\langle v \rangle) &= a(v), \\
     \operatorname{val}_a\bigl((s + t)\bigr) &= \operatorname{val}_a(s) \\
     &\quad + \operatorname{val}_a(t), \\
     \operatorname{val}_a\bigl((s \times t)\bigr) &= \operatorname{val}_a(s) \\
     &\quad \cdot \operatorname{val}_a(t)
     \end{aligned}
     $$
     인 함수이다.
   - (ii) **식의 깊이** $d : \mathrm{Expr}_V \to \mathbb{Z}_{\ge 0}$은 $d(\langle v \rangle) = 0$이고
     $$
     \begin{aligned}
     &d\bigl((s \ast t)\bigr) \\
     &\quad = 1 + \max\{d(s), d(t)\}
     \end{aligned}
     $$
     인 함수이다.
3. (개수와 깊이) 식 $s$에서 변수가 나오는 자리, 곧 $s(i) \in V$인 $i \in \{1, \dots, \operatorname{len}(s)\}$의 개수를 $L(s)$, 연산 기호가 나오는 자리, 곧 $s(i) \in \{+, \times\}$인 $i$의 개수를 $N(s)$라 하면
   $$
   \begin{gathered}
   L(s) = N(s) + 1, \\
   \operatorname{len}(s) = 4N(s) + 1, \\
   d(s) \le N(s), \qquad L(s) \le 2^{d(s)}
   \end{gathered}
   $$
   이다.
4. (대입) $\sigma : V \to \mathrm{Expr}_V$가 함수이면, (1)에 의해 $\operatorname{sub}_\sigma(\langle v \rangle) = \sigma(v)$이고 $\operatorname{sub}_\sigma\bigl((s \ast t)\bigr) = \bigl(\operatorname{sub}_\sigma(s) \ast \operatorname{sub}_\sigma(t)\bigr)$인 함수 $\operatorname{sub}_\sigma : \mathrm{Expr}_V \to \mathrm{Expr}_V$가 하나 정해진다. 값 정하기 $a$에 대하여 $b(v) = \operatorname{val}_a(\sigma(v))$인 값 정하기 $b$를 두면, 모든 식 $s$에서
   $$
   \operatorname{val}_a\bigl(\operatorname{sub}_\sigma(s)\bigr) = \operatorname{val}_b(s)
   $$
   이다.

기호 $\operatorname{val}_a$, $d$, $L$, $N$은 이 항목 안에서만 이 뜻으로 쓴다.
:::

:::english
The set of variables $V$, $\Sigma$, an operation symbol $\ast$ ($+$ or $\times$), $(s \ast t)$, expressions and the set $\mathrm{Expr}_V$ of all of them are as in "fully parenthesized expression". The length $\operatorname{len}$ is as in "string of symbols", $\max$ is the maximum of two numbers, and $2^d$ is a power of a real number. Below, $\mathbb{Z}_{\ge 0}$ is the set of integers that are at least $0$.

1. (Recursion on expressions) If $Y$ is a set and $g : V \to Y$, $M_+ : Y \times Y \to Y$, $M_\times : Y \times Y \to Y$ are functions, then there is exactly one function $F : \mathrm{Expr}_V \to Y$ such that $F(\langle v \rangle) = g(v)$ and $F\bigl((s \ast t)\bigr) = M_\ast(F(s), F(t))$ for all $v \in V$, all operation symbols $\ast$ and all expressions $s$, $t$.
2. (Value and depth) Call a function $a : V \to \mathbb{Z}$ an **assignment of values** to $V$. By (1) each of the following two functions is uniquely determined. On the right-hand sides of the second and third equations below, $+$ and $\cdot$ are addition and multiplication of integers.
   - (i) The **value** of expressions at $a$ is the function $\operatorname{val}_a : \mathrm{Expr}_V \to \mathbb{Z}$ with
     $$
     \begin{aligned}
     \operatorname{val}_a(\langle v \rangle) &= a(v), \\
     \operatorname{val}_a\bigl((s + t)\bigr) &= \operatorname{val}_a(s) \\
     &\quad + \operatorname{val}_a(t), \\
     \operatorname{val}_a\bigl((s \times t)\bigr) &= \operatorname{val}_a(s) \\
     &\quad \cdot \operatorname{val}_a(t).
     \end{aligned}
     $$
   - (ii) The **depth** of expressions is the function $d : \mathrm{Expr}_V \to \mathbb{Z}_{\ge 0}$ with $d(\langle v \rangle) = 0$ and $d\bigl((s \ast t)\bigr) = 1 + \max\{d(s), d(t)\}$.
3. (Counts and depth) For an expression $s$, let $L(s)$ be the number of positions occupied by variables, that is, of $i \in \{1, \dots, \operatorname{len}(s)\}$ with $s(i) \in V$, and let $N(s)$ be the number of positions occupied by operation symbols, that is, of $i$ with $s(i) \in \{+, \times\}$. Then
   $$
   \begin{gathered}
   L(s) = N(s) + 1, \\
   \operatorname{len}(s) = 4N(s) + 1, \\
   d(s) \le N(s), \qquad L(s) \le 2^{d(s)}.
   \end{gathered}
   $$
4. (Substitution) If $\sigma : V \to \mathrm{Expr}_V$ is a function, then by (1) there is exactly one function $\operatorname{sub}_\sigma : \mathrm{Expr}_V \to \mathrm{Expr}_V$ with $\operatorname{sub}_\sigma(\langle v \rangle) = \sigma(v)$ and $\operatorname{sub}_\sigma\bigl((s \ast t)\bigr) = \bigl(\operatorname{sub}_\sigma(s) \ast \operatorname{sub}_\sigma(t)\bigr)$. For an assignment of values $a$, let $b$ be the assignment of values with $b(v) = \operatorname{val}_a(\sigma(v))$. Then $\operatorname{val}_a\bigl(\operatorname{sub}_\sigma(s)\bigr) = \operatorname{val}_b(s)$ for every expression $s$.

The symbols $\operatorname{val}_a$, $d$, $L$, $N$ have these meanings only in this entry.
:::

## 직관

$x = 2$, $y = 3$, $z = 4$일 때 $((x \times y) + z)$의 값을 구해 봅시다. 먼저 바깥의 $+$를 보고 "왼쪽 값과 오른쪽 값을 더한다"로 일을 나눕니다. 왼쪽 $(x \times y)$의 값은 다시 $2$와 $3$을 곱한 $6$이고, 오른쪽 값은 $4$이므로 답은 $10$입니다. 큰 식의 값을 작은 식의 값으로 미루고, 변수에 이르면 멈춥니다. (1)은 이런 식으로 정한 것이 정말로 함수라는 정리입니다. 변수에서 무엇을 할지($g$)와 묶을 때 무엇을 할지($M_+$, $M_\times$)만 정하면 나머지는 저절로 정해집니다.

여기에서 [[unique-readability-of-parenthesized-expressions|유일한 읽기]]가 쓰입니다. 바깥 연산 기호가 둘 있을 수 있다면 일을 나누는 방법이 둘이고, 답도 둘이 될 수 있습니다. 구조적 귀납법은 이런 걱정 없이 쓸 수 있습니다. 한 원소를 만드는 방법이 여럿이어도 성질을 증명하는 데에는 문제가 없기 때문입니다. 정의에는 유일한 읽기가 필요하고 증명에는 필요하지 않다는 것이 둘의 차이입니다.

깊이는 괄호가 가장 깊이 겹친 곳의 겹친 수입니다. 괄호를 안쪽부터 동시에 계산할 수 있다고 하면 깊이는 몇 단계 만에 계산이 끝나는지를 나타냅니다. (3)의 부등식 $L(s) \le 2^{d(s)}$은 한 단계마다 식이 많아야 두 개씩 합쳐지므로, $d$단계로는 변수를 $2^d$번까지만 다룰 수 있다는 것입니다.

대입에 관한 (4)는 "변수 자리에 식을 써넣고 계산하는 것"과 "그 식을 먼저 계산한 값을 변수에 넣는 것"이 같다는 것입니다. 괄호가 있어서 안전합니다. 괄호 없이 $x \times y$의 $x$ 자리에 $y + z$를 글자 그대로 써넣으면 $y + z \times y$가 되어, 보통의 약속으로는 다른 계산이 됩니다. 논리식의 대입에도 같은 정리가 있습니다([[uniform-substitution|균일 대입]]).

## 증명

:::idea
(1)은 일반 재귀 정리를 유일하게 읽히는 집합 $\mathrm{Expr}_V$에 쓴 것이다. (3)과 (4)는 모두 구조적 귀납법이다. 변수에서 확인하고, $s$와 $t$에서 성립한다고 가정해 $(s \ast t)$에서 확인한다.
:::

:::hint
$L$과 $N$이 이어 붙이기에서 더해진다는 것을 먼저 보인다. 그러면 $L\bigl((s \ast t)\bigr) = L(s) + L(t)$이고 $N\bigl((s \ast t)\bigr) = N(s) + N(t) + 1$이다.
:::

:::hint
마지막 부등식에서는 $m = \max\{d(s), d(t)\}$로 두고 $2^{d(s)}$과 $2^{d(t)}$을 둘 다 $2^m$으로 어림한다.
:::

:::proof
정수의 합과 곱이 정수라는 것은 [[even-and-odd]]에서, 정수의 계산과 순서는 [[well-ordering-principle]]의 (Z5)–(Z8)과 [[prime-number]]의 (Z1), (Z3)에서 받아들인 것을 쓴다.

**(1)** [[unique-readability-of-parenthesized-expressions|괄호를 친 식의 유일한 읽기]]의 (2)에 의해 $\mathrm{Expr}_V$는 출발점 $\{\langle v \rangle : v \in V\}$와 연산 $o_+$, $o_\times$에 대해 유일하게 읽힌다. [[recursion-on-uniquely-readable-closure|재귀 정리]]의 (2)를 다음과 같이 쓴다. 출발점에서의 값은 $\langle v \rangle$에서 $g(v)$이다($\langle v \rangle$이 $v$를 정하므로 이것은 함수이다). 연산 $o_\ast$에서는 $Y$ 위의 길이 $2$인 기호열 $\langle y, y' \rangle$에서의 값을 $H_\ast(\langle y, y' \rangle) = M_\ast(y, y')$으로 둔다. 그러면 $F$가 출발점에서 정해진 값을 갖고 $F(o_\ast(\langle s, t \rangle)) = H_\ast(\langle F(s), F(t) \rangle)$인 함수 $F : \mathrm{Expr}_V \to Y$가 정확히 하나 있고, 이 두 조건이 (1)의 두 등식이다.

**(2)** (i)은 (1)에서 $Y = \mathbb{Z}$, $g = a$, $M_+(y, y') = y + y'$, $M_\times(y, y') = y \cdot y'$으로 둔 것이다. (ii)는 $Y = \mathbb{Z}_{\ge 0}$, $g(v) = 0$, $M_+(y, y') = M_\times(y, y') = 1 + \max\{y, y'\}$으로 둔 것이다. $\max\{y, y'\}$은 $y$이거나 $y'$이므로([[absolute-value|절댓값]]의 (10)) $1 + \max\{y, y'\}$은 $0$ 이상인 정수이다.

**(3)** $L$과 $N$을 모든 기호열 $w \in \Sigma^*$에서 같은 말로 정한다. 곧 $L(w)$는 $w(i) \in V$인 자리 $i$의 개수이고 $N(w)$는 $w(i) \in \{+, \times\}$인 자리 $i$의 개수이다.

*이어 붙이기.* $r \in \Sigma$라 하자. $w \frown \langle r \rangle$에서 $V$의 기호가 나오는 자리 전체의 집합은, $r \notin V$이면 $w$에서의 집합과 같고, $r \in V$이면 그 집합에 새 자리 $\operatorname{len}(w) + 1$을 더한 것이다. 뒤의 경우 원소의 개수는 $1$ 늘어난다([[adding-or-removing-an-element|원소 하나를 더하거나 빼기]]의 (a)). 따라서 $L$은 $c(r) = 1$($r \in V$), $c(r) = 0$($r \notin V$)인 함수 $c$에 대한 [[string-of-symbols|기호열]]의 (8)의 무게이다($L(\varepsilon) = 0$이다). 같은 방법으로 $N$은 연산 기호에서 $1$이고 나머지에서 $0$인 함수에 대한 무게이다. 기호열의 (8)에 의해 두 함수는 이어 붙이면 더해진다. 괄호는 변수도 연산 기호도 아니고, 연산 기호는 변수가 아니며, 변수는 연산 기호가 아니므로 모든 식 $s$, $t$에서
$$
\begin{aligned}
L\bigl((s \ast t)\bigr) &= L(s) + L(t), \\
N\bigl((s \ast t)\bigr) &= N(s) + N(t) + 1
\end{aligned}
$$
이다.

*구조적 귀납법.* 식 $s$에 대하여 (3)의 네 관계식이 모두 성립한다는 것을 $P(s)$로 두고 [[structural-induction|구조적 귀납법]]을 쓴다.

기저 단계: $s = \langle v \rangle$이면 $L = 1$, $N = 0$, $\operatorname{len} = 1$, $d = 0$이고 $1 = 0 + 1$, $1 = 4 \cdot 0 + 1$, $0 \le 0$, $1 \le 2^0 = 1$이다.

재귀 단계: $P(s)$와 $P(t)$를 가정하고 $u = (s \ast t)$라 하자. $N(s), N(t) \ge 0$이다.

- $L(u) = L(s) + L(t) = (N(s) + 1) + (N(t) + 1) = N(u) + 1$이다.
- [[parenthesized-expression|괄호를 친 식]]의 (1)에 의해
  $$
  \begin{aligned}
  &\operatorname{len}(u) \\
  &= \operatorname{len}(s) + \operatorname{len}(t) + 3 \\
  &= (4N(s) + 1) \\
  &\quad + (4N(t) + 1) + 3 \\
  &= 4(N(s) + N(t) + 1) + 1 \\
  &= 4N(u) + 1
  \end{aligned}
  $$
  이다.
- $d(s) \le N(s) \le N(s) + N(t)$이고 $d(t) \le N(t) \le N(s) + N(t)$이므로 절댓값의 (10)에 의해 $\max\{d(s), d(t)\} \le N(s) + N(t)$이다. 양변에 $1$을 더하면 $d(u) \le N(u)$이다.
- $m = \max\{d(s), d(t)\}$라 하자. $0 \le e \le m$인 정수 $e$에서 $2^m = 2^e \cdot 2^{m - e}$이고 $2^{m-e} \ge 1$, $2^e > 0$이므로([[power-of-a-real-number|실수의 거듭제곱]]의 (2)의 (i), (6)의 (i)과 (iv)) (Z3)에 의해 $2^e \le 2^m$이다. 이것을 $e = d(s)$와 $e = d(t)$에 쓰면
  $$
  \begin{aligned}
  L(u) &= L(s) + L(t) \\
  &\le 2^{d(s)} + 2^{d(t)} \\
  &\le 2^m + 2^m = 2^m \cdot 2 \\
  &= 2^{m+1} = 2^{d(u)}
  \end{aligned}
  $$
  이다.

따라서 $P(u)$이고, 구조적 귀납법에 의해 모든 식에서 (3)이 성립한다.

**(4)** 앞부분은 (1)에서 $Y = \mathrm{Expr}_V$, $g = \sigma$, $M_\ast(s, t) = (s \ast t)$로 둔 것이다. $s$, $t$가 식이면 $(s \ast t)$도 식이므로 $M_\ast$는 $Y \times Y$에서 $Y$로의 함수이다.

식 $s$에 대하여 $P(s)$를 "$\operatorname{val}_a(\operatorname{sub}_\sigma(s)) = \operatorname{val}_b(s)$"로 두고 구조적 귀납법을 쓴다. $s = \langle v \rangle$이면 왼쪽은 $\operatorname{val}_a(\sigma(v)) = b(v)$이고 오른쪽도 $b(v)$이다. $P(s)$와 $P(t)$를 가정하면
$$
\begin{aligned}
&\operatorname{val}_a\bigl(\operatorname{sub}_\sigma((s + t))\bigr) \\
&\quad = \operatorname{val}_a\bigl((\operatorname{sub}_\sigma(s) + \operatorname{sub}_\sigma(t))\bigr) \\
&\quad = \operatorname{val}_a(\operatorname{sub}_\sigma(s)) + \operatorname{val}_a(\operatorname{sub}_\sigma(t)) \\
&\quad = \operatorname{val}_b(s) + \operatorname{val}_b(t) \\
&\quad = \operatorname{val}_b\bigl((s + t)\bigr)
\end{aligned}
$$
이다. 차례로 $\operatorname{sub}_\sigma$의 등식, $\operatorname{val}_a$의 등식, 귀납 가정, $\operatorname{val}_b$의 등식을 썼다. $(s \times t)$에서도 정수의 덧셈을 곱셈으로 바꾸어
$$
\begin{aligned}
&\operatorname{val}_a\bigl(\operatorname{sub}_\sigma((s \times t))\bigr) \\
&\quad = \operatorname{val}_a(\operatorname{sub}_\sigma(s)) \cdot \operatorname{val}_a(\operatorname{sub}_\sigma(t)) \\
&\quad = \operatorname{val}_b(s) \cdot \operatorname{val}_b(t) \\
&\quad = \operatorname{val}_b\bigl((s \times t)\bigr)
\end{aligned}
$$
이다. 따라서 모든 식에서 $P(s)$이다.
:::

## 예시와 반례

:::example[한 식의 값, 개수, 깊이]
$V = \{x, y, z\}$이고 $a(x) = 2$, $a(y) = 3$, $a(z) = 4$라 합시다. 식 $s = ((x \times y) + (x \times (y + z)))$를 안쪽부터 계산합니다.

| 식 | $\operatorname{val}_a$ | $d$ | $L$ | $N$ |
|---|---|---|---|---|
| $x$ | 2 | 0 | 1 | 0 |
| $(x \times y)$ | $2 \cdot 3 = 6$ | 1 | 2 | 1 |
| $(y + z)$ | $3 + 4 = 7$ | 1 | 2 | 1 |
| $(x \times (y + z))$ | $2 \cdot 7 = 14$ | 2 | 3 | 2 |
| $s$ | $6 + 14 = 20$ | 3 | 5 | 4 |

(3)을 확인하면 $5 = 4 + 1$, 길이는 $4 \cdot 4 + 1 = 17$, $3 \le 4$, $5 \le 2^3 = 8$입니다.
:::

:::example[대입하고 계산하기와 계산하고 대입하기]
위의 $a$를 그대로 쓰고 $s = (x \times y)$, $\sigma(x) = (y + z)$, $\sigma(y) = y$, $\sigma(z) = z$라 합시다. 대입하면 $\operatorname{sub}_\sigma(s) = ((y + z) \times y)$이고 그 값은 $(3 + 4) \cdot 3 = 21$입니다. 한편 $b(x) = \operatorname{val}_a((y + z)) = 7$, $b(y) = 3$이므로 $\operatorname{val}_b(s) = 7 \cdot 3 = 21$입니다. $x$ 자리에 들어간 $(y + z)$의 괄호가 그대로 남아 있어서 더하기가 먼저 계산됩니다.
:::

:::example[두 부등식에서 등호가 되는 식]
$e_0 = x$에서 시작해 $e_{k+1} = (e_k + x)$로 오른쪽에 하나씩 붙여 가면 $N(e_k) = k$이고 $d(e_k) = k$이므로 $d \le N$이 등식입니다. $f_0 = x$에서 시작해 $f_{k+1} = (f_k + f_k)$로 같은 것 둘을 묶어 가면 $d(f_k) = k$이고 $L(f_k) = 2^k$이므로 $L \le 2^d$이 등식입니다. 예를 들어 $f_2 = ((x + x) + (x + x))$에서는 깊이 $2$에 변수가 네 번 나옵니다. 두 계산 모두 $k$에 대한 [[mathematical-induction|수학적 귀납법]]입니다. 더하는 횟수가 같아도 묶는 모양에 따라 깊이가 달라집니다.
:::

:::counterexample[괄호를 빼면 정해지지 않는 값]
변수에서 시작해 괄호 없이 $s \frown \langle + \rangle \frown t$, $s \frown \langle \times \rangle \frown t$로 만든 기호열의 집합 $W$에서 값을 같은 방법으로 정하려고 해 봅시다. $a(x) = 2$, $a(y) = 3$, $a(z) = 4$일 때 함수 $F : W \to \mathbb{Z}$가 변수에서 $a$의 값을 갖고, $+$로 이은 것에서는 두 값의 합, $\times$로 이은 것에서는 두 값의 곱이라 합시다.

기호열 $x \times y + z$를 $x \times y$와 $z$를 $+$로 이은 것으로 보면 $F = 2 \cdot 3 + 4 = 10$이고, $x$와 $y + z$를 $\times$로 이은 것으로 보면 $F = 2 \cdot (3 + 4) = 14$입니다. $10 \ne 14$이므로 그런 함수 $F$는 없습니다. (1)의 증명에서 유일한 읽기를 뺄 수 없다는 것을 보여 주는 예입니다.
:::

## 확인 질문

:::check[연산 기호가 3번 나오는 식의 깊이로 가능한 값은 무엇일까요?]
$2$와 $3$입니다. (3)에 의해 $d \le N = 3$이고, $L = N + 1 = 4 \le 2^d$이므로 $d \ge 2$입니다($2^0 = 1$, $2^1 = 2$는 $4$보다 작습니다). 두 값은 실제로 나옵니다. $((x + x) + (x + x))$의 깊이는 $2$이고 $(((x + x) + x) + x)$의 깊이는 $3$입니다.
:::

:::check[식에서 $+$와 $\times$를 모두 서로 바꾸는 함수를 (1)로 정의하고, 두 번 바꾸면 원래대로 돌아온다는 것을 보일 수 있을까요?]
(1)에서 $Y = \mathrm{Expr}_V$, $g(v) = \langle v \rangle$, $M_+(s, t) = (s \times t)$, $M_\times(s, t) = (s + t)$로 두면 $F\bigl((s + t)\bigr) = (F(s) \times F(t))$, $F\bigl((s \times t)\bigr) = (F(s) + F(t))$인 함수 $F$가 하나 정해집니다. $F(F(s)) = s$는 구조적 귀납법으로 보입니다. 변수에서는 $F(F(\langle v \rangle)) = \langle v \rangle$이고, $s$와 $t$에서 성립하면 $F(F((s + t))) = F\bigl((F(s) \times F(t))\bigr) = (F(F(s)) + F(F(t))) = (s + t)$입니다. $(s \times t)$에서도 두 기호의 역할을 바꾸면 $F(F((s \times t))) = F\bigl((F(s) + F(t))\bigr) = (s \times t)$입니다.
:::
