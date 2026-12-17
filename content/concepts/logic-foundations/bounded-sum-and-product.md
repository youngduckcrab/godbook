---
title: 유계 합과 유계 곱
title_en: Bounded Sums and Bounded Products
aliases: [유계 합, 유계 곱, bounded sum, bounded product, Sum_f, Prod_f]
kind: theorem
field: logic-foundations
msc: ["03D20"]
level: undergrad
summary: 원시 재귀 함수 f 에서 f(x⃗, 0) + ⋯ + f(x⃗, y − 1) 과 f(x⃗, 0) ⋯ f(x⃗, y − 1) 을 마지막 인자 y 에 대한 재귀로 정의한 함수 Sum_f, Prod_f 는 원시 재귀이다. 합은 각 항 이상이고 y 에 대해 증가하며, 곱이 0 인 것은 어떤 항이 0 일 때이다. 두 함수의 값은 실수의 유한 합과 정수의 유한 곱과 같다.
requires: [primitive-recursive-function, basic-primitive-recursive-functions, finite-sum-of-reals, finite-product, sequence, prime-number, well-ordering-principle, mathematical-induction]
proof: full
sources:
  - ref: open-logic-project-text
    loc: "Examples of Primitive Recursive Functions 절, 유한 합과 유한 곱의 Proposition 과 증명, content/computability/recursive-functions/examples.tex:170–193"
    checked: original
    note: "출처의 Proposition(examples.tex:170–193)은 f(x⃗, z) 가 원시 재귀이면 g(x⃗, y) = Σ_{z=0}^{y} f(x⃗, z) 와 h(x⃗, y) = Π_{z=0}^{y} f(x⃗, z) 가 원시 재귀라고 진술하고, 증명은 합에 대해서만 'For example' 로 g(x⃗, 0) = f(x⃗, 0), g(x⃗, y + 1) = g(x⃗, y) + f(x⃗, y + 1) 을 적는다. 이 항목의 Sum_f, Prod_f 는 z < y 까지의 합과 곱이어서 출처의 g(x⃗, y), h(x⃗, y) 는 이 항목의 Sum_f(x⃗, y + 1), Prod_f(x⃗, y + 1) 이고, y = 0 에서 빈 합 0 과 빈 곱 1 을 갖는다. 곱의 재귀식, (2)–(4)는 이 항목이 증명을 썼다. 출처는 이 Proposition 에서 두 함수를 g, h 로만 쓴다. 예시 '처음 몇 개의 홀수 더하기'에서 2y 를 Comp_1(add, Proj^1_1, Proj^1_1) 로 적는 것은 출처 Composition 절의 h(x₀) = Add(Proj^1_0(x₀), Proj^1_0(x₀)) (content/computability/recursive-functions/composition.tex:48–57)와 같다."
status: reviewed
added: 2026-12-17
review_note: "2026-12-17 자기 검토와 지휘자 확인. 출처 오식 지적을 원문으로 대조, 경계 경우 확인"
updated: 2026-12-17
---

:::statement
$k$자리 함수, 원시 재귀 함수, $\operatorname{Rec}$, $\operatorname{Comp}_n$, $\operatorname{Proj}^n_i$, $\operatorname{Const}^n_c$, $\operatorname{add}$, $\operatorname{mult}$는 [[primitive-recursive-function|원시 재귀 함수]]와 [[basic-primitive-recursive-functions|덧셈, 곱셈, 거듭제곱, 잘린 뺄셈은 원시 재귀 함수이다]]의 것이다. 실수의 유한 합 $\sum_{i=1}^{n}$은 [[finite-sum-of-reals|실수의 유한 합]]의 것이고, 정수의 열의 곱은 [[finite-product|유한 개의 정수의 곱]]의 것이다.

$k \ge 0$이고 $f$가 $(k + 1)$자리 함수라 하자. 길이 $k$인 기호열 $\vec{x}$와 $y \in \mathbb{Z}_{\ge 0}$에서
$$
\begin{aligned}
\operatorname{Sum}_f(\vec{x}, 0) &= 0, \\
\operatorname{Sum}_f(\vec{x}, y + 1) &= \operatorname{Sum}_f(\vec{x}, y) \\
&\qquad + f(\vec{x}, y), \\
\operatorname{Prod}_f(\vec{x}, 0) &= 1, \\
\operatorname{Prod}_f(\vec{x}, y + 1) &= \operatorname{Prod}_f(\vec{x}, y) \\
&\qquad \cdot f(\vec{x}, y)
\end{aligned}
$$
를 만족하는 $(k + 1)$자리 함수 $\operatorname{Sum}_f$, $\operatorname{Prod}_f$를 $f$의 **유계 합**과 **유계 곱**이라 한다. 이런 함수는 하나씩 있다. $\operatorname{Sum}_f(\vec{x}, y)$는 $f(\vec{x}, 0) + \cdots + f(\vec{x}, y - 1)$을, $\operatorname{Prod}_f(\vec{x}, y)$는 $f(\vec{x}, 0) \cdots f(\vec{x}, y - 1)$을 뜻한다(아래 (4)).

1. (원시 재귀성) $f$가 원시 재귀 함수이면 $\operatorname{Sum}_f$와 $\operatorname{Prod}_f$도 원시 재귀 함수이다.
2. (합의 크기) $z < y$이면 $f(\vec{x}, z) \le \operatorname{Sum}_f(\vec{x}, y)$이다. 또 $y \le y'$이면 $\operatorname{Sum}_f(\vec{x}, y) \le \operatorname{Sum}_f(\vec{x}, y')$이다.
3. (곱이 $0$인 때) $\operatorname{Prod}_f(\vec{x}, y) = 0$인 것은 정확히 $f(\vec{x}, z) = 0$인 $z < y$가 있을 때이다. 그렇지 않으면 $\operatorname{Prod}_f(\vec{x}, y) \ge 1$이다.
4. (유한 합과 유한 곱과의 일치) $\vec{x}$와 $y$를 고정하고, 자연수 $i$마다 $i$번째 항이 $f(\vec{x}, i - 1)$인 수열의 항을 $a_i$로 쓴다. 그러면 $\operatorname{Sum}_f(\vec{x}, y) = \sum_{i=1}^{y} a_i$이다. 또 $y \ge 1$이면 $\operatorname{Prod}_f(\vec{x}, y)$는 길이 $y$인 정수의 열 $a_1, \dots, a_y$의 곱 $a_1 \cdots a_y$이다.
:::

:::english
$k$-place functions, primitive recursive functions, $\operatorname{Rec}$, $\operatorname{Comp}_n$, $\operatorname{Proj}^n_i$, $\operatorname{Const}^n_c$, $\operatorname{add}$ and $\operatorname{mult}$ are as in "primitive recursive function" and "addition, multiplication, powers and truncated subtraction are primitive recursive". Finite sums of reals $\sum_{i=1}^{n}$ are as in "finite sum of reals", and the product of a sequence of integers is as in "product of finitely many integers".

Let $k \ge 0$ and let $f$ be a $(k + 1)$-place function. The $(k + 1)$-place functions $\operatorname{Sum}_f$ and $\operatorname{Prod}_f$ satisfying, for every string $\vec{x}$ of length $k$ and $y \in \mathbb{Z}_{\ge 0}$,
$$
\begin{aligned}
\operatorname{Sum}_f(\vec{x}, 0) &= 0, \\
\operatorname{Sum}_f(\vec{x}, y + 1) &= \operatorname{Sum}_f(\vec{x}, y) \\
&\qquad + f(\vec{x}, y), \\
\operatorname{Prod}_f(\vec{x}, 0) &= 1, \\
\operatorname{Prod}_f(\vec{x}, y + 1) &= \operatorname{Prod}_f(\vec{x}, y) \\
&\qquad \cdot f(\vec{x}, y)
\end{aligned}
$$
are called the **bounded sum** and the **bounded product** of $f$. There is exactly one such function of each kind. $\operatorname{Sum}_f(\vec{x}, y)$ stands for $f(\vec{x}, 0) + \cdots + f(\vec{x}, y - 1)$ and $\operatorname{Prod}_f(\vec{x}, y)$ for $f(\vec{x}, 0) \cdots f(\vec{x}, y - 1)$ (see (4) below).

1. (Primitive recursiveness) If $f$ is primitive recursive, then so are $\operatorname{Sum}_f$ and $\operatorname{Prod}_f$.
2. (Size of the sum) If $z < y$, then $f(\vec{x}, z) \le \operatorname{Sum}_f(\vec{x}, y)$. If $y \le y'$, then $\operatorname{Sum}_f(\vec{x}, y) \le \operatorname{Sum}_f(\vec{x}, y')$.
3. (When the product is $0$) $\operatorname{Prod}_f(\vec{x}, y) = 0$ exactly when there is $z < y$ with $f(\vec{x}, z) = 0$. Otherwise $\operatorname{Prod}_f(\vec{x}, y) \ge 1$.
4. (Agreement with finite sums and products) Fix $\vec{x}$ and $y$, and for each natural number $i$ let $a_i$ be the $i$-th term of the sequence whose $i$-th term is $f(\vec{x}, i - 1)$. Then $\operatorname{Sum}_f(\vec{x}, y) = \sum_{i=1}^{y} a_i$. Moreover, if $y \ge 1$, then $\operatorname{Prod}_f(\vec{x}, y)$ is the product $a_1 \cdots a_y$ of the integer sequence $a_1, \dots, a_y$ of length $y$.
:::

## 직관

"$0$부터 $y - 1$까지 더한다"는 것은 한 항씩 더해 가는 과정이고, 그 과정이 곧 마지막 인자 $y$에 대한 원시 재귀입니다. 그래서 원시 재귀 함수를 유계인 범위에서 더하거나 곱해도 원시 재귀 함수가 남습니다. 범위의 끝을 $y$ 자신이 아니라 $y - 1$로 둔 것은 $y = 0$일 때 아무것도 더하지 않는 경우(빈 합 $0$, 빈 곱 $1$)를 자연스럽게 넣기 위해서입니다.

곱이 $0$이 되는 것은 어느 한 항이 $0$일 때뿐이라는 (3)은, 유계 곱을 "어떤 $z < y$에서 $f(\vec{x}, z) = 0$인가"를 묻는 데 쓸 수 있다는 뜻입니다.

## 증명

:::idea
$\operatorname{Sum}_f$와 $\operatorname{Prod}_f$를 $\operatorname{Rec}$으로 직접 적고, (2)–(4)는 $y$에 대한 귀납으로 보인다.
:::

:::hint
재귀 규칙의 $g$는 $(k + 2)$자리 함수이고 인자는 $\vec{x}$, 재귀 변수 $y$, 앞의 값의 순서이다. $g$를 $\operatorname{Comp}_{k+2}(\operatorname{add}, \operatorname{Proj}^{k+2}_{k+2}, f')$ 꼴로 적는데, $f'$는 앞 $k + 1$개 인자에 $f$를 쓴 함수이다.
:::

:::hint
(3)은 두 음 아닌 정수의 곱이 $0$인 것이 한쪽이 $0$일 때뿐이라는 것과 $y$에 대한 귀납이다.
:::

:::proof
[[primitive-recursive-function|원시 재귀 함수]]의 정의와 진술 번호를 "PRF"로 줄여 인용한다. 정수의 계산과 순서는 [[prime-number]]의 (Z1)–(Z4)와 [[well-ordering-principle]]의 (Z5)–(Z8), (L1)–(L3)으로 다룬다.

**있음과 하나뿐임, (1).** $f'$를 $(k + 2)$자리 함수 $\operatorname{Comp}_{k+2}(f, \operatorname{Proj}^{k+2}_1, \dots, \operatorname{Proj}^{k+2}_{k+1})$로 두면 $f'(\vec{x}, y, t) = f(\vec{x}, y)$이다. 
$$
\begin{aligned}
g_{\Sigma} &= \operatorname{Comp}_{k+2}(\operatorname{add}, \operatorname{Proj}^{k+2}_{k+2}, f'), \\
g_{\Pi} &= \operatorname{Comp}_{k+2}(\operatorname{mult}, \operatorname{Proj}^{k+2}_{k+2}, f')
\end{aligned}
$$
로 두면 $g_{\Sigma}(\vec{x}, y, t) = t + f(\vec{x}, y)$, $g_{\Pi}(\vec{x}, y, t) = t \cdot f(\vec{x}, y)$이다. PRF의 (3)에 의해 $\operatorname{Rec}(\operatorname{Const}^k_0, g_{\Sigma})$와 $\operatorname{Rec}(\operatorname{Const}^k_1, g_{\Pi})$는 $(k + 1)$자리 함수이고, $\operatorname{Rec}$의 정의에 의해 각각 $\operatorname{Sum}_f$와 $\operatorname{Prod}_f$의 식을 만족한다. 그 식을 만족하는 두 함수는 $\vec{x}$마다 $y$에 대한 귀납으로 모든 $y$에서 값이 같으므로 하나뿐이다. $f$가 원시 재귀 함수이면 $\operatorname{Proj}$, $\operatorname{Const}$, $\operatorname{add}$, $\operatorname{mult}$가 원시 재귀 함수이므로([[basic-primitive-recursive-functions|덧셈, 곱셈, 거듭제곱, 잘린 뺄셈은 원시 재귀 함수이다]]의 (1), (2)) PRF의 (4)에 의해 $f'$, $g_{\Sigma}$, $g_{\Pi}$와 두 $\operatorname{Rec}$이 원시 재귀 함수이다.

**(2).** $y \le y'$이면 $\operatorname{Sum}_f(\vec{x}, y) \le \operatorname{Sum}_f(\vec{x}, y')$임을 $y'$에 대한 귀납으로 보인다. $y' = y$이면 등호이다. $y \le y'$에서 성립하면 $f(\vec{x}, y') \ge 0$이므로 $\operatorname{Sum}_f(\vec{x}, y) \le \operatorname{Sum}_f(\vec{x}, y') \le \operatorname{Sum}_f(\vec{x}, y') + f(\vec{x}, y') = \operatorname{Sum}_f(\vec{x}, y' + 1)$이다. 이제 $z < y$이면 (Z1)에 의해 $z + 1 \le y$이고 $\operatorname{Sum}_f(\vec{x}, z) \ge 0$이므로 $f(\vec{x}, z) \le \operatorname{Sum}_f(\vec{x}, z) + f(\vec{x}, z) = \operatorname{Sum}_f(\vec{x}, z + 1) \le \operatorname{Sum}_f(\vec{x}, y)$이다.

**(3).** $y$에 대한 귀납으로 "$\operatorname{Prod}_f(\vec{x}, y) = 0$ 이거나 $\ge 1$이고, $0$인 것은 정확히 $f(\vec{x}, z) = 0$인 $z < y$가 있을 때"를 보인다. $y = 0$이면 값은 $1$이고 $z < 0$인 $z \in \mathbb{Z}_{\ge 0}$은 없다. $y$에서 성립한다고 하자. $p = \operatorname{Prod}_f(\vec{x}, y)$, $c = f(\vec{x}, y)$로 두면 $\operatorname{Prod}_f(\vec{x}, y + 1) = pc$이다. $p = 0$이거나 $c = 0$이면 $pc = 0$이다. $p \ge 1$이고 $c \ge 1$이면 (Z3)에 의해 $pc \ge 1 \cdot c \ge 1$이다. $z < y + 1$이면 (Z1)과 (Z7)에 의해 $z \le y$이고, $z \le y$는 $z < y$이거나 $z = y$라는 뜻이므로, "$f(\vec{x}, z) = 0$인 $z < y + 1$이 있다"는 "$p = 0$이거나 $c = 0$"과 같다.

**(4).** $(a_i)$는 $\mathbb{N}$ 위에서 정해진 실수(정수)의 수열이다. $y$에 대한 귀납으로 합의 등식을 보인다. $y = 0$이면 [[finite-sum-of-reals]]의 (2)에 의해 $\sum_{i=1}^{0} a_i = 0 = \operatorname{Sum}_f(\vec{x}, 0)$이다. $y$에서 성립하면 같은 항목의 (3)에 의해
$$
\begin{aligned}
\sum_{i=1}^{y+1} a_i &= \sum_{i=1}^{y} a_i + a_{y+1} \\
&= \operatorname{Sum}_f(\vec{x}, y) + f(\vec{x}, y)
\end{aligned}
$$
이고 이것은 $\operatorname{Sum}_f(\vec{x}, y + 1)$이다.

곱은 $y \ge 1$에 대한 귀납이다. $y = 1$이면 $\operatorname{Prod}_f(\vec{x}, 1) = 1 \cdot f(\vec{x}, 0) = a_1$이고, 길이 $1$인 열의 곱은 정의에 의해 $a_1$이다. $y \ge 1$에서 성립하면, 길이 $y + 1$인 열 $a_1, \dots, a_{y+1}$의 처음 $y$개로 이루어진 열은 열 $a_1, \dots, a_y$와 모든 자리에서 같으므로 [[finite-product|유한 개의 정수의 곱]]의 정의에 의해 $a_1 \cdots a_{y+1} = (a_1 \cdots a_y) \cdot a_{y+1} = \operatorname{Prod}_f(\vec{x}, y) \cdot f(\vec{x}, y) = \operatorname{Prod}_f(\vec{x}, y + 1)$이다.
:::

## 예시와 반례

:::example[처음 몇 개의 홀수 더하기]
$f(y) = 2y + 1$인 $1$자리 함수 $f$를 생각합니다. $f$는 $y$에서 값이 $2y$인 함수 $\operatorname{Comp}_1(\operatorname{add}, \operatorname{Proj}^1_1, \operatorname{Proj}^1_1)$에 $\operatorname{Succ}$를 합성한 것이므로 원시 재귀 함수이고, (1)에 의해 $\operatorname{Sum}_f$도 그렇습니다. 값은 $\operatorname{Sum}_f(0) = 0$, $\operatorname{Sum}_f(1) = 1$, $\operatorname{Sum}_f(2) = 1 + 3 = 4$, $\operatorname{Sum}_f(3) = 4 + 5 = 9$, $\operatorname{Sum}_f(4) = 9 + 7 = 16$으로, 처음 $y$개의 홀수의 합 $y^2$입니다. 이것이 모든 $y$에서 맞다는 것은 $y^2 + (2y + 1) = (y + 1)^2$으로 $y$에 대한 귀납입니다.
:::

:::example[내려가며 곱하기]
$\operatorname{Prod}_f(x, y) = x(x \mathbin{\dot{-}} 1) \cdots (x \mathbin{\dot{-}} (y - 1))$은 $y \le x$이면 $x$부터 $y$개의 수를 내려가며 곱한 것이지만 $y > x$이면 $z = x$의 항 $x \mathbin{\dot{-}} x = 0$ 때문에 $0$입니다. 예를 들어 $\operatorname{Prod}_f(3, 3) = 3 \cdot 2 \cdot 1 = 6$, $\operatorname{Prod}_f(3, 4) = 6 \cdot 0 = 0$입니다. $f(x, z) = x \mathbin{\dot{-}} z$로 둔 것입니다. 잘린 뺄셈 때문에 항이 음수가 되지 않고 $0$에 머무르므로, (3)처럼 곱 전체가 $0$이 됩니다.
:::

## 확인 질문

:::check[$\operatorname{Prod}_f(\vec{x}, 0)$을 $0$으로 정하면 무엇이 깨지는가?]
그러면 재귀식 $\operatorname{Prod}_f(\vec{x}, y + 1) = \operatorname{Prod}_f(\vec{x}, y) \cdot f(\vec{x}, y)$에 의해 모든 $y$에서 값이 $0$이 됩니다. 빈 곱을 $1$로 두어야 $\operatorname{Prod}_f(\vec{x}, 1) = f(\vec{x}, 0)$이 되고 (3)의 "어떤 항이 $0$일 때만 $0$"이 맞습니다.
:::

:::check[$f$가 상수함수 $1$이면 $\operatorname{Sum}_f(\vec{x}, y)$와 $\operatorname{Prod}_f(\vec{x}, y)$는 무엇인가?]
$\operatorname{Sum}_f(\vec{x}, y) = y$이고 $\operatorname{Prod}_f(\vec{x}, y) = 1$입니다. 둘 다 재귀식에 넣어 $y$에 대한 귀납으로 확인됩니다($y + 1 = y + 1$, $1 \cdot 1 = 1$).
:::
