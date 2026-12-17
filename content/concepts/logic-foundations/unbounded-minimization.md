---
title: 최소화
title_en: Unbounded Minimization
aliases: [무계 최소화, 유계가 없는 최소화, 뮤 연산자, 정칙 함수, unbounded minimization, unbounded search, mu operator, regular function]
kind: definition
field: logic-foundations
msc: ["03D20"]
level: undergrad
summary: (k+1)자리 부분함수 g 의 최소화 Mn(g) 는, g(x⃗, y) 가 정의되어 0 이고 그보다 작은 모든 y′ 에서 g(x⃗, y′) 가 정의되어 0 이 아닌 y 가 있을 때 그 y 를 값으로 갖는 k자리 부분함수이다. 값은 μy[g(x⃗, y) = 0] 로 쓰고 최소화하는 변수는 마지막 자리에 있다. 관계 R 에는 μy[R(x⃗, y)] 를 둔다. g 가 전역이고 모든 x⃗ 에 g(x⃗, y) = 0 인 y 가 있으면 g 를 정칙이라 하고, 그때 최소화는 전역이다.
requires: [partial-functions-of-several-variables, primitive-recursive-function, basic-primitive-recursive-functions, primitive-recursive-relation, bounded-minimization, string-of-symbols, prime-number, well-ordering-principle, mathematical-induction]
sources:
  - ref: open-logic-project-text
    loc: "Partial Recursive Functions 절, content/computability/recursive-functions/partial-functions.tex:64–96"
    checked: original
    note: "출처는 부분함수 f(x, z⃗) 에서 μx f(x, z⃗) 를 'f(0, z⃗), f(1, z⃗), …, f(x, z⃗) 가 모두 정의되고 f(x, z⃗) = 0 인 가장 작은 x' 로, 그런 x 가 없으면 정의되지 않는 것으로 정의하고 이것이 μx f(x, z⃗) 를 하나로 정한다고 한다(64–73행). 관계 R(x, z⃗) 에는 μx R(x, z⃗) := μx(1 ∸ χ_R(x, z⃗)) 로 두고, f 가 전역이면 μx f(x, z⃗) 는 μx(f(x, z⃗) = 0) 와 같다고 한다(89–96행). 이 항목의 정의역의 조건과 (3)의 관계 꼴은 이것과 같다. 출처는 최소화하는 변수를 첫 자리에 두고, 이 항목은 원시 재귀의 재귀 변수와 맞추어 마지막 자리에 둔다. '그런 y 가 많아야 하나'라는 (1)의 증명은 이 항목이 썼다. 반례 '뒤에 영점이 있어도 정의되지 않는 경우'는 출처의 정의(69–73행)가 앞의 값이 모두 정의될 것을 요구하는 점, 그리고 explain(75–87행)이 중간 계산 가운데 하나라도 끝나지 않으면 μx f(x, z⃗) 의 계산도 끝나지 않는다고 적는 것과 같은 발상이다."
  - ref: open-logic-project-text
    loc: "General Recursive Functions 절, content/computability/recursive-functions/general-recursive-functions.tex:12–18"
    checked: original
    note: "출처는 전역 함수 f(x, z⃗) 가 모든 z⃗ 에서 f(x, z⃗) = 0 인 x 를 가지면 정칙(regular)이라 하고, 정칙 함수가 최소화를 써서 전역 함수를 얻을 수 있는 함수라고 설명한다. 이 항목의 '정칙'과 (4)는 이것을 최소화 변수가 마지막 자리인 꼴로 적은 것이다."
status: reviewed
added: 2026-12-17
review_note: "2026-12-17 자기 검토와 지휘자 확인. 계산표 증명을 지휘자가 통독했고 계산표 판정을 프로그램으로 대조"
updated: 2026-12-17
---

:::statement
$k$자리 부분함수, $W_k$, 정의된다, 전역, $\operatorname{Comp}_n$은 [[partial-functions-of-several-variables|여러 변수 부분함수의 합성과 원시 재귀]]의 것이다. $k$자리 함수, $\vec{x}$와 $g(\vec{x}, y)$의 뜻은 [[primitive-recursive-function|원시 재귀 함수]]의 것이고, $\operatorname{Const}^n_c$, $\mathbin{\dot{-}}$은 [[basic-primitive-recursive-functions|덧셈, 곱셈, 거듭제곱, 잘린 뺄셈은 원시 재귀 함수이다]]의 것이다. $k$자리 관계, $R(\vec{x})$, 특성함수 $\chi_R$은 [[primitive-recursive-relation|원시 재귀 관계]]의 것이고, $\mu z \le b\, [\dots]$는 [[bounded-minimization|유계 최소화]]의 것이다. 아래에서 $k \ge 0$이고 $\vec{x} \in W_k$이다.

**최소화.** $g$가 $(k+1)$자리 부분함수일 때, $\vec{x} \in W_k$에서 다음 조건을 만족하는 수 $y$를 $g$의 **$\vec{x}$에서의 영점 후보**라 부르자.
- $g$는 $\langle \vec{x}, y \rangle$에서 정의되고 $g(\vec{x}, y) = 0$이다.
- $y' < y$인 모든 수 $y'$에서 $g$는 $\langle \vec{x}, y' \rangle$에서 정의되고 $g(\vec{x}, y') \ne 0$이다.

아래 (1)에 의해 영점 후보는 많아야 하나이다. 영점 후보가 있는 $\vec{x}$ 전체를 정의역으로 하고 거기서 값이 그 영점 후보인 $k$자리 부분함수를 $\operatorname{Mn}(g)$로 쓰고, $g$의 **최소화**(minimization)라 한다. $\vec{x} \in \operatorname{dom} \operatorname{Mn}(g)$일 때 그 값을
$$
\mu y\, [g(\vec{x}, y) = 0]
$$
로 쓴다. 최소화하는 변수 $y$는 $g$의 마지막 자리에 있다.

**관계의 최소화.** $R$이 $(k+1)$자리 관계일 때, $k$자리 부분함수 $\operatorname{Mn}(\operatorname{Comp}_{k+1}(\mathbin{\dot{-}}, \operatorname{Const}^{k+1}_1, \chi_R))$의 $\vec{x}$에서의 값을
$$
\mu y\, [R(\vec{x}, y)]
$$
로 쓴다.

**정칙.** $(k+1)$자리 부분함수 $g$가 전역이고 모든 $\vec{x} \in W_k$에서 $g(\vec{x}, y) = 0$인 수 $y$가 있으면 $g$를 **정칙**(regular)이라 한다.

다음이 성립한다.

1. (하나뿐인 값) $\vec{x}$에서의 영점 후보는 많아야 하나이다. 따라서 $\operatorname{Mn}(g)$는 $k$자리 부분함수이다. $g = \emptyset$이면 $\operatorname{Mn}(g) = \emptyset$이다.
2. (전역인 $g$) $g$가 전역이면 $\vec{x} \in \operatorname{dom} \operatorname{Mn}(g)$인 것은 정확히 $g(\vec{x}, y) = 0$인 수 $y$가 있을 때이고, 그때 $\mu y\, [g(\vec{x}, y) = 0]$은 그런 $y$ 가운데 가장 작은 것이다.
3. (관계) $\operatorname{Comp}_{k+1}(\mathbin{\dot{-}}, \operatorname{Const}^{k+1}_1, \chi_R)$는 $\langle \vec{x}, y \rangle$에서 값이 $1 \mathbin{\dot{-}} \chi_R(\vec{x}, y)$인 $(k+1)$자리 함수이고, 그 값이 $0$인 것은 정확히 $R(\vec{x}, y)$일 때이다. 따라서 $\mu y\, [R(\vec{x}, y)]$가 정의되는 것은 정확히 $R(\vec{x}, y)$인 수 $y$가 있을 때이고, 그때 그 값은 $R(\vec{x}, y)$인 가장 작은 $y$이다. 또 $b \in \mathbb{Z}_{\ge 0}$이고 $R(\vec{x}, z)$인 $z \le b$가 있으면
   $$
   \mu y\, [R(\vec{x}, y)] = \mu z \le b\, [R(\vec{x}, z)]
   $$
   이다.
4. (정칙이면 전역) $g$가 정칙이면 $\operatorname{Mn}(g)$는 전역 $k$자리 부분함수, 곧 $k$자리 함수이다.
:::

:::english
$k$-place partial functions, $W_k$, "defined", total and $\operatorname{Comp}_n$ are as in "composition and primitive recursion of partial functions of several variables". $k$-place functions and the meaning of $\vec{x}$ and $g(\vec{x}, y)$ are as in "primitive recursive function", and $\operatorname{Const}^n_c$ and $\mathbin{\dot{-}}$ are as in "addition, multiplication, powers and truncated subtraction are primitive recursive". $k$-place relations, $R(\vec{x})$ and characteristic functions $\chi_R$ are as in "primitive recursive relation", and $\mu z \le b\, [\dots]$ is as in "bounded minimization". Below, $k \ge 0$ and $\vec{x} \in W_k$.

**Minimization.** For a $(k+1)$-place partial function $g$, call a number $y$ a **zero candidate of $g$ at $\vec{x}$** if $g$ is defined at $\langle \vec{x}, y \rangle$ with $g(\vec{x}, y) = 0$, and for every $y' < y$, $g$ is defined at $\langle \vec{x}, y' \rangle$ with $g(\vec{x}, y') \ne 0$. By (1) below there is at most one. The $k$-place partial function whose domain is the set of $\vec{x}$ having a zero candidate and whose value there is that candidate is denoted $\operatorname{Mn}(g)$ and called the **minimization** of $g$. For $\vec{x} \in \operatorname{dom} \operatorname{Mn}(g)$ its value is written $\mu y\, [g(\vec{x}, y) = 0]$. The minimized variable $y$ is the last argument of $g$.

**Minimization of a relation.** For a $(k+1)$-place relation $R$, write $\mu y\, [R(\vec{x}, y)]$ for the value at $\vec{x}$ of the $k$-place partial function $\operatorname{Mn}(\operatorname{Comp}_{k+1}(\mathbin{\dot{-}}, \operatorname{Const}^{k+1}_1, \chi_R))$.

**Regular.** A $(k+1)$-place partial function $g$ is **regular** if it is total and for every $\vec{x} \in W_k$ there is a number $y$ with $g(\vec{x}, y) = 0$.

The following hold.

1. (Unique value) There is at most one zero candidate at $\vec{x}$. Hence $\operatorname{Mn}(g)$ is a $k$-place partial function. If $g = \emptyset$ then $\operatorname{Mn}(g) = \emptyset$.
2. (Total $g$) If $g$ is total, then $\vec{x} \in \operatorname{dom} \operatorname{Mn}(g)$ exactly when there is $y$ with $g(\vec{x}, y) = 0$, and then $\mu y\, [g(\vec{x}, y) = 0]$ is the least such $y$.
3. (Relations) $\operatorname{Comp}_{k+1}(\mathbin{\dot{-}}, \operatorname{Const}^{k+1}_1, \chi_R)$ is the $(k+1)$-place function with value $1 \mathbin{\dot{-}} \chi_R(\vec{x}, y)$, and its value is $0$ exactly when $R(\vec{x}, y)$. Hence $\mu y\, [R(\vec{x}, y)]$ is defined exactly when there is $y$ with $R(\vec{x}, y)$, and then it is the least such $y$. If $b \in \mathbb{Z}_{\ge 0}$ and there is $z \le b$ with $R(\vec{x}, z)$, then $\mu y\, [R(\vec{x}, y)] = \mu z \le b\, [R(\vec{x}, z)]$.
4. (Regular implies total) If $g$ is regular then $\operatorname{Mn}(g)$ is total, that is, a $k$-place function.
:::

## 직관

$\mu y\, [g(\vec{x}, y) = 0]$은 "$y = 0, 1, 2, \dots$ 차례로 $g(\vec{x}, y)$를 계산해 처음으로 $0$이 나오는 $y$"입니다. 찾는 범위에 상한이 없으므로 $0$이 끝내 나오지 않으면 찾기가 끝나지 않고, 그래서 값이 정의되지 않습니다. 원시 재귀 함수의 유계 최소화 $\mu z \le b\, [\dots]$는 상한 $b$까지만 찾고 없으면 $b + 1$을 내므로 늘 끝납니다. 최소화는 이 상한을 없앤 것이고, 그 대가로 부분함수가 생깁니다.

중간에 $g(\vec{x}, y')$이 정의되지 않는 $y'$을 만나면, 그 뒤에 $0$이 있어도 찾기는 거기서 멈춥니다. 그래서 정의는 "가장 작은 영점"이 아니라 "앞의 값이 모두 정의되어 $0$이 아닌 영점"입니다. $g$가 전역이면 두 말은 같습니다((2)).

## 성질의 증명

:::proof
[[partial-functions-of-several-variables|여러 변수 부분함수의 합성과 원시 재귀]]를 "부분함수"로 줄여 번호를 인용한다. 정수의 순서는 [[prime-number]]의 (Z1)–(Z3)과 [[well-ordering-principle]]의 (Z5)–(Z7)로 다룬다.

**(1)** $y_1$, $y_2$가 둘 다 $\vec{x}$에서의 영점 후보이고 $y_1 \ne y_2$라 하자. (Z5)에 의해 $y_1 < y_2$이거나 $y_2 < y_1$이다. $y_1 < y_2$이면 $y_2$의 둘째 조건에 의해 $g(\vec{x}, y_1) \ne 0$인데, $y_1$의 첫째 조건에 의해 $g(\vec{x}, y_1) = 0$이므로 모순이다. 다른 경우도 같다. 그러므로 영점 후보가 있는 $\vec{x}$ 전체를 $D \subseteq W_k$라 하면 $D$에서 $\mathbb{Z}_{\ge 0}$으로의 함수가 하나로 정해지고, 이것은 $k$자리 부분함수이다. $g = \emptyset$이면 첫째 조건이 늘 거짓이므로 $D = \emptyset$이다.

**(2)** $g$가 전역이면 영점 후보의 조건에서 "정의된다"는 늘 참이다. $g(\vec{x}, y) = 0$인 $y$가 있으면 그런 $y$ 전체는 $\mathbb{Z}_{\ge 0}$의 공집합이 아닌 부분집합이므로 [[well-ordering-principle|정렬 원리]]에 의해 가장 작은 것 $y_0$이 있고, $y' < y_0$에서 $g(\vec{x}, y') \ne 0$이므로 $y_0$은 영점 후보이다. 거꾸로 영점 후보 $y$가 있으면 $g(\vec{x}, y) = 0$이고, 둘째 조건에 의해 그것이 가장 작은 것이다.

**(3)** $\chi_R$의 값은 $0$이나 $1$이므로 $1 \mathbin{\dot{-}} \chi_R(\vec{x}, y)$는 $\chi_R(\vec{x}, y) = 1$, 곧 $R(\vec{x}, y)$일 때 $0$이고 아니면 $1$이다([[basic-primitive-recursive-functions|덧셈, 곱셈, 거듭제곱, 잘린 뺄셈은 원시 재귀 함수이다]]의 (5)). $\operatorname{Const}^{k+1}_1$, $\chi_R$, $\mathbin{\dot{-}}$이 전역이므로 부분함수의 (4)에 의해 $\operatorname{Comp}_{k+1}(\mathbin{\dot{-}}, \operatorname{Const}^{k+1}_1, \chi_R)$는 $\langle \vec{x}, y \rangle$에서 값이 $1 \mathbin{\dot{-}} \chi_R(\vec{x}, y)$인 $(k+1)$자리 함수, 곧 전역 부분함수이다. (2)를 쓰면 앞의 두 문장이 나온다. $z \le b$이고 $R(\vec{x}, z)$이면 가장 작은 $y_0$은 $y_0 \le z \le b$이고, [[bounded-minimization|유계 최소화]]의 정의에서 $\mu z \le b\, [R(\vec{x}, z)]$는 $z \le b$이고 $R(\vec{x}, z)$인 가장 작은 $z$이므로 $y_0$과 같다.

**(4)** $g$가 정칙이면 모든 $\vec{x}$에서 $g(\vec{x}, y) = 0$인 $y$가 있으므로 (2)에 의해 $\operatorname{dom} \operatorname{Mn}(g) = W_k$이다.
:::

## 예시와 반례

:::example[나누어떨어지는 몫을 찾기]
$g(x_1, x_2, y) = |x_1 \cdot y - x_2|$인 $3$자리 함수 $g$는 전역입니다. (2)에 의해 $\operatorname{Mn}(g)$는 $x_1 y = x_2$인 $y$가 있는 $\langle x_1, x_2 \rangle$에서만 정의되고 값은 그런 가장 작은 $y$입니다. 예를 들어 $\mu y\, [g(3, 12, y) = 0] = 4$이고, $\langle 3, 7 \rangle$에서는 정의되지 않습니다. $x_1 = 0$이면 $x_2 = 0$일 때만 정의되고 값은 $0$입니다.
:::

:::counterexample[뒤에 영점이 있어도 정의되지 않는 경우]
$1$자리 부분함수 $g$를 $\langle 0 \rangle$에서는 정의되지 않고 $y \ge 1$인 $\langle y \rangle$에서 값이 $0$인 것이라 합시다. $g(1) = 0$이지만 $g$가 $\langle 0 \rangle$에서 정의되지 않으므로 $1$은 영점 후보가 아니고, $0$도 영점 후보가 아닙니다. 따라서 $\operatorname{Mn}(g) = \emptyset$, 곧 $0$자리 부분함수로서 $\varepsilon$에서 정의되지 않습니다. "$g(y) = 0$인 가장 작은 $y$"로 정의했다면 값이 $1$이 되었을 것입니다.
:::

## 확인 질문

:::check[$k = 0$이면 $\operatorname{Mn}(g)$는 무엇인가?]
$g$는 $1$자리 부분함수이고 $\operatorname{Mn}(g)$는 $0$자리 부분함수입니다. 영점 후보 $y$가 있으면 $\operatorname{Mn}(g) = \{(\varepsilon, y)\}$이고, 없으면 $\emptyset$입니다. 예를 들어 $g = \operatorname{Succ}$이면 $\operatorname{Succ}(y) = y + 1 \ne 0$이므로 $\operatorname{Mn}(\operatorname{Succ}) = \emptyset$입니다.
:::

:::check[$\mu y\, [R(\vec{x}, y)]$와 $\mu z \le b\, [R(\vec{x}, z)]$가 다른 것은 언제인가?]
$R(\vec{x}, z)$인 $z \le b$가 있으면 (3)에 의해 같습니다. 그런 $z$가 없으면 $\mu z \le b\, [R(\vec{x}, z)] = b + 1$인데, $\mu y\, [R(\vec{x}, y)]$는 $b$보다 큰 증인이 있으면 그 가장 작은 것이고 증인이 아예 없으면 정의되지 않습니다. 앞의 경우 둘이 같은 것은 가장 작은 증인이 $b + 1$일 때뿐입니다.
:::
