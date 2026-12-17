---
title: 원시 재귀 함수
title_en: Primitive Recursive Function
aliases: [원시 재귀, 기본 함수, 사영 함수, 합성, k자리 함수, primitive recursion, primitive recursive function, composition, projection function]
kind: definition
field: logic-foundations
msc: ["03D20"]
level: undergrad
summary: 0 이상인 정수의 길이 k 인 기호열에서 0 이상인 정수로 가는 함수를 k자리 함수라 한다. 0자리 영함수, 다음 수 함수, 사영 함수에서 출발해 합성과 원시 재귀라는 두 규칙에 대해 닫힌 가장 작은 집합의 원소를 원시 재귀 함수라 한다. 원시 재귀로 정의한 함수는 하나로 정해지고, 원시 재귀 함수 전체에 대해 귀납법을 쓸 수 있으며, 인자의 순서를 바꾸거나 인자를 더하거나 겹쳐도 원시 재귀 함수이다.
requires: [set, cartesian-product, power-set, function, finite-set, number-of-functions, string-of-symbols, closure-under-operations, recursion-theorem, structure-for-a-language, well-ordering-principle, mathematical-induction]
sources:
  - ref: open-logic-project-text
    loc: "Primitive Recursive Functions 절, Definition defn:primitive-recursion, Definition defn:composition, 기본 함수를 정하는 문단, 원시 재귀 함수의 집합의 Definition 과 그 뒤의 explain, content/computability/recursive-functions/pr-functions.tex:15–80; Primitive Recursion 절, primitive-recursion.tex:42–50, 99–113; Composition 절, composition.tex:17–88; Primitive Recursive Notations 절, notation-pr-functions.tex:12–45"
    checked: original
    note: "출처는 인자를 x_0 부터 번호 매기고 사영을 i < n 인 Proj^n_i 로 쓴다(pr-functions.tex:37–42). 이 항목은 인자를 1 부터 매기고 Proj^k_i 의 i 를 1 ≤ i ≤ k 로 둔다. 출처의 Zero 는 한 자리 함수 Zero(x) = 0 이고(42행), 원시 재귀의 Definition 은 f 가 k ≥ 1 자리일 때만 정한다(16–17행). 그래서 출처의 Example(133–162행)은 h(0) = 1, h(y+1) = 2h(y) 를 쓰려고 쓸데없는 인자를 하나 더한다. 이 항목은 0자리 함수를 허락하고 Zero 를 0자리 함수로 두며, 원시 재귀를 k = 0 에서도 정한다. 원시 재귀 함수의 집합의 Definition(44–61행)은 '귀납적으로 정의한다'고 하고, explain(63–80행)은 그것을 기본 함수를 포함하고 합성과 원시 재귀에 대해 닫힌 가장 작은 집합이라 고쳐 말하며, 단계 S_i 의 합집합으로도 설명한다. 이 항목은 가장 작은 집합 쪽을 closure-under-operations 의 닫힘 Clo 로 정의했다. 재귀 변수를 마지막 인자에 두는 것은 출처와 같다. 출처는 원시 재귀의 두 등식을 만족하는 함수가 하나뿐이라는 것을 '자연수의 특성이 보장한다'고만 적는다(primitive-recursion.tex:42–44). 이 항목은 그것을 (2)와 (3)으로 재귀 정리에서 증명했다. 인자의 순서를 바꾸거나 겹치는 데 사영을 쓰는 것은 출처 Composition 절(composition.tex:48–88)의 설명이고, (7)은 그것을 함수 a : {1, …, k} → {1, …, n} 하나로 묶어 진술한 것이다. 같은 절 27행은 h 의 인자를 x_0, …, x_{k−1} 로 적는데 h 는 n자리 함수이므로 x_{n−1} 까지여야 한다. 출처의 Comp_{k,n}[F, G_0, …], Rec_k[F, G](notation-pr-functions.tex:15–28)는 함수에 붙이는 기호(notation)의 이름이다. 이 항목의 Comp_n, Rec 는 기호가 아니라 함수에서 함수를 만드는 연산의 이름이다. 예시 '0자리 함수에서 시작하는 재귀'는 출처 Example(pr-functions.tex:133–162)과 같이 상수 1 에서 시작하는 재귀이다."
status: reviewed
added: 2026-12-17
review_note: "2026-12-17 자기 검토와 지휘자 확인. 출처 오식 지적을 원문으로 대조, 경계 경우 확인"
updated: 2026-12-17
---

:::statement
기호열, $X^*$, 길이 $\operatorname{len}$, 빈 기호열 $\varepsilon$, $\langle \dots \rangle$, 이어 붙이기 $\frown$, "나온다"는 [[string-of-symbols|기호열]]의 것이고, 규칙과 닫힘 $\operatorname{Clo}_R(B)$는 [[closure-under-operations|규칙에 대해 닫힌 가장 작은 부분집합]]의 것이다. $\mathbb{Z}_{\ge 0} = \{n \in \mathbb{Z} : n \ge 0\}$은 [[structure-for-a-language|L-구조]]의 (4)의 것이고, $B^A$는 [[number-of-functions|함수의 개수와 멱집합의 원소의 개수]]의 것이다. 이 강의에서 **수**는 $\mathbb{Z}_{\ge 0}$의 원소이다.

**$k$자리 함수.** $k \ge 0$인 정수 $k$에 대하여 $(\mathbb{Z}_{\ge 0})^{\{1, \dots, k\}}$, 곧 $\mathbb{Z}_{\ge 0}$ 위의 길이 $k$인 기호열 전체의 집합에서 $\mathbb{Z}_{\ge 0}$으로의 함수를 **$k$자리 함수**($k$-place function)라 한다. $k$자리 함수 $f$의 값 $f(\langle x_1, \dots, x_k \rangle)$를 $f(x_1, \dots, x_k)$로 쓴다. $k = 0$이면 정의역은 $\{\varepsilon\}$이고 $f$의 값은 $f(\varepsilon)$ 하나뿐이다. 아래에서 $\vec{x}$는 $\mathbb{Z}_{\ge 0}$ 위의 기호열이고, $f(\vec{x}, y_1, \dots, y_m)$은 $f(\vec{x} \frown \langle y_1, \dots, y_m \rangle)$을 뜻한다. 어떤 $k \ge 0$에 대하여 $k$자리 함수인 것 전체의 집합, 곧 $\mathscr{P}((\mathbb{Z}_{\ge 0})^* \times \mathbb{Z}_{\ge 0})$의 원소 가운데 어떤 $k$자리 함수인 것 전체를 $\operatorname{Fun}$으로 쓴다.

**기본 함수.** 다음 함수를 **기본 함수**(basic function)라 하고, 그 전체의 집합을 $B_{\mathrm{PR}}$로 쓴다.
- $\operatorname{Zero}$는 $\operatorname{Zero}(\varepsilon) = 0$인 $0$자리 함수이다.
- $\operatorname{Succ}$는 $\operatorname{Succ}(x) = x + 1$인 $1$자리 함수이다(**다음 수 함수**).
- $1 \le i \le k$인 정수 $i$, $k$에 대하여 $\operatorname{Proj}^k_i$는 $\operatorname{Proj}^k_i(x_1, \dots, x_k) = x_i$인 $k$자리 함수이다(**사영**, projection).

**합성.** $k, n \ge 0$이고 $f$가 $k$자리 함수, $g_1, \dots, g_k$가 $n$자리 함수일 때, 길이 $n$인 모든 $\vec{x}$에서
$$
\begin{aligned}
&\operatorname{Comp}_n(f, g_1, \dots, g_k)(\vec{x}) \\
&\quad = f(g_1(\vec{x}), \dots, g_k(\vec{x}))
\end{aligned}
$$
인 $n$자리 함수를 $\operatorname{Comp}_n(f, g_1, \dots, g_k)$로 쓰고, $f$와 $g_1, \dots, g_k$의 **합성**(composition)이라 한다. $k = 0$이면 그 값은 늘 $f(\varepsilon)$이다.

**원시 재귀.** $k \ge 0$이고 $f$가 $k$자리 함수, $g$가 $(k+2)$자리 함수일 때, $(k+1)$자리 함수 $h$로서 길이 $k$인 모든 $\vec{x}$와 모든 $y \in \mathbb{Z}_{\ge 0}$에서
$$
\begin{gathered}
h(\vec{x}, 0) = f(\vec{x}), \\
h(\vec{x}, y + 1) = g(\vec{x}, y, h(\vec{x}, y))
\end{gathered}
$$
인 것은 아래 (3)에 의해 정확히 하나 있다. 이것을 $\operatorname{Rec}(f, g)$로 쓰고, $f$와 $g$에서 **원시 재귀**(primitive recursion)로 정의한 함수라 한다. 재귀가 진행되는 인자 $y$는 늘 마지막 자리에 있다.

**원시 재귀 함수.** $\operatorname{Fun}$ 위의 규칙의 집합 $R_{\mathrm{PR}}$을 다음 두 종류의 규칙 전체로 정한다.
- (합성 규칙) $k, n \ge 0$이고 $f$가 $k$자리, $g_1, \dots, g_k$가 $n$자리 함수일 때, 규칙 $(s, h)$. 여기서 $s = \langle f, g_1, \dots, g_k \rangle$이고 $h = \operatorname{Comp}_n(f, g_1, \dots, g_k)$이다.
- (재귀 규칙) $k \ge 0$이고 $f$가 $k$자리, $g$가 $(k+2)$자리 함수일 때, 규칙 $(\langle f, g \rangle, \operatorname{Rec}(f, g))$.

$\operatorname{PR} = \operatorname{Clo}_{R_{\mathrm{PR}}}(B_{\mathrm{PR}})$로 쓰고, 그 원소를 **원시 재귀 함수**(primitive recursive function)라 한다.

다음이 성립한다.

1. (자리 수) $f \in \operatorname{Fun}$이 $k$자리 함수이고 $k'$자리 함수이면 $k = k'$이다. 이 $k$를 $f$의 **자리 수**라 한다. 두 $k$자리 함수 $f$, $f'$이 같은 것은 정확히 길이 $k$인 모든 $\vec{x}$에서 $f(\vec{x}) = f'(\vec{x})$일 때이다.
2. ($0$에서 시작하는 재귀) $Y$가 집합이고 $a \in Y$이며 $G : \mathbb{Z}_{\ge 0} \times Y \to Y$가 함수이면, 함수 $u : \mathbb{Z}_{\ge 0} \to Y$로서 $u(0) = a$이고 모든 $y \in \mathbb{Z}_{\ge 0}$에서 $u(y + 1) = G(y, u(y))$인 것이 정확히 하나 있다.
3. (합성과 원시 재귀가 주는 함수) $\operatorname{Comp}_n(f, g_1, \dots, g_k)$는 $n$자리 함수이다. $f$가 $k$자리, $g$가 $(k+2)$자리 함수이면 원시 재귀의 두 등식을 만족하는 $(k+1)$자리 함수가 있고, 그것을 만족하는 $(k+1)$자리 함수는 모두 $\operatorname{Rec}(f, g)$와 같다. 특히 $k = 0$이면 $\operatorname{Rec}(f, g)$는 $h(0) = f(\varepsilon)$, $h(y + 1) = g(y, h(y))$인 $1$자리 함수 $h$이다.
4. (닫혀 있다) $B_{\mathrm{PR}} \subseteq \operatorname{PR} \subseteq \operatorname{Fun}$이다. $f$가 $k$자리, $g_1, \dots, g_k$가 $n$자리 원시 재귀 함수이면 $\operatorname{Comp}_n(f, g_1, \dots, g_k)$는 원시 재귀 함수이다. $f$가 $k$자리, $g$가 $(k+2)$자리 원시 재귀 함수이면 $\operatorname{Rec}(f, g)$는 원시 재귀 함수이다.
5. (원시 재귀 함수에 대한 귀납 원리) $T \subseteq \operatorname{Fun}$이 다음 세 조건을 만족하면 $\operatorname{PR} \subseteq T$이다.
   - (a) $B_{\mathrm{PR}} \subseteq T$이다.
   - (b) $f$가 $k$자리, $g_1, \dots, g_k$가 $n$자리 함수이고 모두 $\operatorname{PR} \cap T$의 원소이면 $\operatorname{Comp}_n(f, g_1, \dots, g_k) \in T$이다.
   - (c) $f$가 $k$자리, $g$가 $(k+2)$자리 함수이고 둘 다 $\operatorname{PR} \cap T$의 원소이면 $\operatorname{Rec}(f, g) \in T$이다.
6. (거꾸로 읽기) 원시 재귀 함수 $h$는 기본 함수이거나, 어떤 $k, n \ge 0$과 $k$자리 원시 재귀 함수 $f$, $n$자리 원시 재귀 함수 $g_1, \dots, g_k$에 대해 $h = \operatorname{Comp}_n(f, g_1, \dots, g_k)$이거나, 어떤 $k \ge 0$과 $k$자리 원시 재귀 함수 $f$, $(k+2)$자리 원시 재귀 함수 $g$에 대해 $h = \operatorname{Rec}(f, g)$이다.
7. (인자 바꾸기) $f$가 $k$자리 원시 재귀 함수이고 $n \ge 0$이며 $a : \{1, \dots, k\} \to \{1, \dots, n\}$이 함수이면, 길이 $n$인 모든 $\langle x_1, \dots, x_n \rangle$에서
   $$
   \begin{aligned}
   &h(x_1, \dots, x_n) \\
   &\quad = f(x_{a(1)}, \dots, x_{a(k)})
   \end{aligned}
   $$
   인 $n$자리 함수 $h$는 원시 재귀 함수이다. 특히 인자의 순서를 바꾸거나($f(x_2, x_1)$), 같은 인자를 겹쳐 넣거나($f(x_1, x_1)$), 쓰지 않는 인자를 더해도($n > k$, $a(i) = i$) 원시 재귀 함수이다. $k = 0$이면 $h$는 값이 늘 $f(\varepsilon)$인 $n$자리 함수이다.
:::

:::english
Strings, $X^*$, the length $\operatorname{len}$, the empty string $\varepsilon$, $\langle \dots \rangle$, concatenation $\frown$ and "occurs" are as in "string of symbols", and rules and the closure $\operatorname{Clo}_R(B)$ are as in "the smallest subset closed under rules". $\mathbb{Z}_{\ge 0} = \{n \in \mathbb{Z} : n \ge 0\}$ is as in (4) of "L-structure", and $B^A$ is as in "number of functions and number of subsets". In this course a **number** is an element of $\mathbb{Z}_{\ge 0}$.

**$k$-place functions.** For an integer $k \ge 0$, a function from $(\mathbb{Z}_{\ge 0})^{\{1, \dots, k\}}$, that is, from the set of all strings of length $k$ over $\mathbb{Z}_{\ge 0}$, to $\mathbb{Z}_{\ge 0}$ is called a **$k$-place function**. For a $k$-place function $f$ we write $f(x_1, \dots, x_k)$ for $f(\langle x_1, \dots, x_k \rangle)$. If $k = 0$, the domain is $\{\varepsilon\}$ and $f$ has the single value $f(\varepsilon)$. Below, $\vec{x}$ is a string over $\mathbb{Z}_{\ge 0}$, and $f(\vec{x}, y_1, \dots, y_m)$ means $f(\vec{x} \frown \langle y_1, \dots, y_m \rangle)$. The set of all functions that are $k$-place for some $k \ge 0$, that is, of all elements of $\mathscr{P}((\mathbb{Z}_{\ge 0})^* \times \mathbb{Z}_{\ge 0})$ that are $k$-place functions for some $k$, is denoted $\operatorname{Fun}$.

**Basic functions.** The following functions are called **basic functions**, and the set of them is denoted $B_{\mathrm{PR}}$.
- $\operatorname{Zero}$ is the $0$-place function with $\operatorname{Zero}(\varepsilon) = 0$.
- $\operatorname{Succ}$ is the $1$-place function with $\operatorname{Succ}(x) = x + 1$ (the **successor function**).
- For integers $i$, $k$ with $1 \le i \le k$, $\operatorname{Proj}^k_i$ is the $k$-place function with $\operatorname{Proj}^k_i(x_1, \dots, x_k) = x_i$ (a **projection**).

**Composition.** If $k, n \ge 0$, $f$ is a $k$-place function and $g_1, \dots, g_k$ are $n$-place functions, the $n$-place function with $\operatorname{Comp}_n(f, g_1, \dots, g_k)(\vec{x}) = f(g_1(\vec{x}), \dots, g_k(\vec{x}))$ for every $\vec{x}$ of length $n$ is denoted $\operatorname{Comp}_n(f, g_1, \dots, g_k)$ and called the **composition** of $f$ with $g_1, \dots, g_k$. If $k = 0$, its value is always $f(\varepsilon)$.

**Primitive recursion.** If $k \ge 0$, $f$ is a $k$-place function and $g$ is a $(k+2)$-place function, then by (3) below there is exactly one $(k+1)$-place function $h$ with $h(\vec{x}, 0) = f(\vec{x})$ and $h(\vec{x}, y + 1) = g(\vec{x}, y, h(\vec{x}, y))$ for every $\vec{x}$ of length $k$ and every $y \in \mathbb{Z}_{\ge 0}$. It is denoted $\operatorname{Rec}(f, g)$ and called the function defined by **primitive recursion** from $f$ and $g$. The argument $y$ along which the recursion proceeds is always in the last place.

**Primitive recursive functions.** Let $R_{\mathrm{PR}}$ be the set of rules on $\operatorname{Fun}$ consisting of the following two kinds of rules.
- (Composition rules) The rule $(s, h)$ with $s = \langle f, g_1, \dots, g_k \rangle$ and $h = \operatorname{Comp}_n(f, g_1, \dots, g_k)$, where $k, n \ge 0$, $f$ is $k$-place and $g_1, \dots, g_k$ are $n$-place.
- (Recursion rules) The rule $(\langle f, g \rangle, \operatorname{Rec}(f, g))$, where $k \ge 0$, $f$ is $k$-place and $g$ is $(k+2)$-place.

We write $\operatorname{PR} = \operatorname{Clo}_{R_{\mathrm{PR}}}(B_{\mathrm{PR}})$ and call its elements **primitive recursive functions**.

The following hold.

1. (Arity) If $f \in \operatorname{Fun}$ is a $k$-place function and a $k'$-place function, then $k = k'$. This $k$ is called the **arity** of $f$. Two $k$-place functions $f$, $f'$ are equal exactly when $f(\vec{x}) = f'(\vec{x})$ for every $\vec{x}$ of length $k$.
2. (Recursion starting at $0$) If $Y$ is a set, $a \in Y$, and $G : \mathbb{Z}_{\ge 0} \times Y \to Y$ is a function, there is exactly one function $u : \mathbb{Z}_{\ge 0} \to Y$ with $u(0) = a$ and $u(y + 1) = G(y, u(y))$ for every $y \in \mathbb{Z}_{\ge 0}$.
3. (Functions given by composition and primitive recursion) $\operatorname{Comp}_n(f, g_1, \dots, g_k)$ is an $n$-place function. If $f$ is $k$-place and $g$ is $(k+2)$-place, there is a $(k+1)$-place function satisfying the two equations of primitive recursion, and every $(k+1)$-place function satisfying them equals $\operatorname{Rec}(f, g)$. In particular, if $k = 0$, $\operatorname{Rec}(f, g)$ is the $1$-place function $h$ with $h(0) = f(\varepsilon)$ and $h(y + 1) = g(y, h(y))$.
4. (Closure) $B_{\mathrm{PR}} \subseteq \operatorname{PR} \subseteq \operatorname{Fun}$. If $f$ is a $k$-place and $g_1, \dots, g_k$ are $n$-place primitive recursive functions, then $\operatorname{Comp}_n(f, g_1, \dots, g_k)$ is primitive recursive. If $f$ is a $k$-place and $g$ a $(k+2)$-place primitive recursive function, then $\operatorname{Rec}(f, g)$ is primitive recursive.
5. (Induction principle for primitive recursive functions) If $T \subseteq \operatorname{Fun}$ satisfies the following three conditions, then $\operatorname{PR} \subseteq T$.
   - (a) $B_{\mathrm{PR}} \subseteq T$.
   - (b) If $f$ is $k$-place, $g_1, \dots, g_k$ are $n$-place, and all of them lie in $\operatorname{PR} \cap T$, then $\operatorname{Comp}_n(f, g_1, \dots, g_k) \in T$.
   - (c) If $f$ is $k$-place, $g$ is $(k+2)$-place, and both lie in $\operatorname{PR} \cap T$, then $\operatorname{Rec}(f, g) \in T$.
6. (Reading backwards) A primitive recursive function $h$ is a basic function, or $h = \operatorname{Comp}_n(f, g_1, \dots, g_k)$ for some $k, n \ge 0$, a $k$-place primitive recursive $f$ and $n$-place primitive recursive $g_1, \dots, g_k$, or $h = \operatorname{Rec}(f, g)$ for some $k \ge 0$, a $k$-place primitive recursive $f$ and a $(k+2)$-place primitive recursive $g$.
7. (Changing arguments) If $f$ is a $k$-place primitive recursive function, $n \ge 0$, and $a : \{1, \dots, k\} \to \{1, \dots, n\}$ is a function, then the $n$-place function $h$ with $h(x_1, \dots, x_n) = f(x_{a(1)}, \dots, x_{a(k)})$ for every $\langle x_1, \dots, x_n \rangle$ of length $n$ is primitive recursive. In particular, permuting arguments ($f(x_2, x_1)$), repeating an argument ($f(x_1, x_1)$) or adding unused arguments ($n > k$, $a(i) = i$) yields primitive recursive functions. If $k = 0$, $h$ is the $n$-place function whose value is always $f(\varepsilon)$.
:::

## 직관

원시 재귀 함수는 요리에 비유할 수 있습니다. 재료는 기본 함수 셋($0$, 다음 수, 인자 하나를 골라 내는 사영)이고, 조리법은 두 가지입니다. 하나는 이미 만든 함수들의 값을 다른 함수에 넣는 합성이고, 다른 하나는 $y = 0$에서의 값을 정한 뒤 $y + 1$에서의 값을 $y$에서의 값으로 정하는 원시 재귀입니다. 원시 재귀 함수는 이 재료에서 이 두 조리법을 유한 번 써서 얻는 함수이고, 정의의 닫힘 $\operatorname{Clo}$가 "이렇게 얻는 것만"을 정확히 합니다. 비유와 다른 점은, 같은 함수를 서로 다른 조리법으로 얻을 수 있고 그래도 결과는 같은 하나의 함수라는 것입니다. $\operatorname{PR}$은 조리법의 집합이 아니라 함수의 집합입니다.

원시 재귀 함수의 값은 기계적으로 계산할 수 있습니다. $\operatorname{Rec}(f, g)$의 값 $h(\vec{x}, y)$는 $f(\vec{x})$에서 시작해 $g$를 정확히 $y$번 적용하면 나오므로, 몇 번 되풀이할지가 계산을 시작하기 전에 정해져 있습니다. 이 강의에서 다루는 "계산할 수 있는 함수"의 첫 번째 모임이 이것입니다.

$0$자리 함수는 값이 하나뿐인 함수, 곧 상수 하나입니다. 이것을 허락하면 $\operatorname{Zero}$를 상수 $0$으로 둘 수 있고, $k = 0$인 원시 재귀가 $1$자리 함수를 직접 정의합니다. 인자의 순서나 개수가 맞지 않을 때는 사영과 합성으로 맞추면 되고, (7)이 그것을 한꺼번에 말합니다.

## 성질의 증명

:::proof
기호열에 관한 사실은 [[string-of-symbols|기호열]]의 번호로 인용한다. 길이 $k$인 기호열은 $\mathbb{Z}_{\ge 0}$ 위의 길이 $k$인 기호열을 뜻한다.

**(1)** $f$가 $k$자리 함수이면 [[function|함수]]에 의해 그 정의역은 집합 $f$에서 정해지고 $(\mathbb{Z}_{\ge 0})^{\{1, \dots, k\}}$이다. $k'$자리 함수이기도 하면 정의역은 $(\mathbb{Z}_{\ge 0})^{\{1, \dots, k'\}}$이기도 하므로 두 집합은 같다. $\{1, \dots, k\}$의 모든 원소에서 값이 $0$인 함수는 길이 $k$인 기호열이므로 $(\mathbb{Z}_{\ge 0})^{\{1, \dots, k'\}}$의 원소, 곧 길이 $k'$인 기호열이다($k = 0$이면 그것은 $\varepsilon$이다). 기호열의 (1)에 의해 길이는 하나로 정해지므로 $k = k'$이다. 둘째 문장은 [[function|함수]]의 "정의역이 같은 두 함수의 같음"이다.

**(2)** [[recursion-theorem|재귀 정리]]의 (1)에 의해 $n \in \mathbb{N}$, $t \in Y$에서 값이 $G(n - 1, t)$인 함수 $g : \mathbb{N} \times Y \to Y$가 있다($n \ge 1$이므로 $n - 1 \in \mathbb{Z}_{\ge 0}$). 재귀 정리에 의해 $x(1) = a$이고 모든 $n \in \mathbb{N}$에서 $x(n+1) = g(n, x(n)) = G(n - 1, x(n))$인 $x : \mathbb{N} \to Y$가 정확히 하나 있다. $y \in \mathbb{Z}_{\ge 0}$이면 $y + 1 \in \mathbb{N}$이므로 재귀 정리의 (1)에 의해 $y$에서 값이 $x(y + 1)$인 함수 $u : \mathbb{Z}_{\ge 0} \to Y$가 있다. 그러면 $u(0) = x(1) = a$이고 $u(y + 1) = x(y + 2) = G(y, x(y + 1)) = G(y, u(y))$이다.

유일성: $v : \mathbb{Z}_{\ge 0} \to Y$도 $v(0) = a$, $v(y + 1) = G(y, v(y))$를 만족한다고 하자. $n \in \mathbb{N}$에서 값이 $v(n - 1)$인 함수 $x' : \mathbb{N} \to Y$를 잡으면 $x'(1) = v(0) = a$이고 $x'(n + 1) = v(n) = G(n - 1, v(n - 1)) = g(n, x'(n))$이다. 재귀 정리의 유일성에 의해 $x' = x$이므로 모든 $y \in \mathbb{Z}_{\ge 0}$에서 $v(y) = x'(y + 1) = x(y + 1) = u(y)$이고, [[function|함수]]의 같음에 의해 $v = u$이다.

**(3)** 길이 $n$인 $\vec{x}$마다 $\langle g_1(\vec{x}), \dots, g_k(\vec{x}) \rangle$은 길이 $k$인 기호열이므로 $f$에서의 값이 하나 정해지고, 재귀 정리의 (1)에 의해 $\operatorname{Comp}_n(f, g_1, \dots, g_k)$는 $n$자리 함수이다.

이제 $f$가 $k$자리, $g$가 $(k+2)$자리 함수라 하자. 길이 $k$인 $\vec{x}$마다 $y, t \in \mathbb{Z}_{\ge 0}$에서 값이 $g(\vec{x}, y, t)$인 함수 $G_{\vec{x}} : \mathbb{Z}_{\ge 0} \times \mathbb{Z}_{\ge 0} \to \mathbb{Z}_{\ge 0}$이 있고($\vec{x} \frown \langle y, t \rangle$는 기호열의 (3)(i)에 의해 길이 $k + 2$이다), (2)에 의해 $u_{\vec{x}}(0) = f(\vec{x})$, $u_{\vec{x}}(y + 1) = G_{\vec{x}}(y, u_{\vec{x}}(y))$인 $u_{\vec{x}} : \mathbb{Z}_{\ge 0} \to \mathbb{Z}_{\ge 0}$이 정확히 하나 있다. 길이 $k + 1$인 기호열 $s$는 기호열의 (4)(i)에 의해 $s = s' \frown \langle y \rangle$으로 정확히 한 가지로 쓰이고, $s' = s|_k$는 길이 $k$이다. 그래서 재귀 정리의 (1)에 의해 $s$에서 값이 $u_{s'}(y)$인 $(k+1)$자리 함수 $h$가 있다. 길이 $k$인 $\vec{x}$와 $y$에서 $\vec{x} \frown \langle y \rangle$의 이 분해는 $(\vec{x}, y)$ 자신이므로 $h(\vec{x}, y) = u_{\vec{x}}(y)$이고, 따라서
$$
\begin{aligned}
h(\vec{x}, 0) &= f(\vec{x}), \\
h(\vec{x}, y + 1) &= g(\vec{x}, y, h(\vec{x}, y))
\end{aligned}
$$
이다. 유일성: $(k+1)$자리 함수 $h'$도 두 등식을 만족하면, 길이 $k$인 $\vec{x}$마다 $y$에서 값이 $h'(\vec{x}, y)$인 함수 $v : \mathbb{Z}_{\ge 0} \to \mathbb{Z}_{\ge 0}$은 $v(0) = f(\vec{x})$, $v(y + 1) = G_{\vec{x}}(y, v(y))$를 만족하므로 (2)의 유일성에 의해 $v = u_{\vec{x}}$이다. 곧 모든 $\vec{x}$, $y$에서 $h'(\vec{x}, y) = h(\vec{x}, y)$이다. 길이 $k + 1$인 기호열은 모두 이 꼴이므로 (1)에 의해 $h' = h$이다. $k = 0$이면 $\vec{x} = \varepsilon$뿐이고 기호열의 (3)(ii)에 의해 $\varepsilon \frown \langle y \rangle = \langle y \rangle$이므로 마지막 문장이 나온다.

**(4), (5), (6)의 준비.** (3)에 의해 합성 규칙과 재귀 규칙의 결론은 $\operatorname{Fun}$의 원소이고, 전제 $\langle f, g_1, \dots, g_k \rangle$, $\langle f, g \rangle$는 $\operatorname{Fun}$ 위의 기호열이므로 $R_{\mathrm{PR}}$은 $\operatorname{Fun}$ 위의 규칙의 집합이다. $B_{\mathrm{PR}} \subseteq \operatorname{Fun}$이다. 늘어놓아 쓰기와 "나온다"의 정의에 의해 $\langle f, g_1, \dots, g_k \rangle$에 나오는 것은 정확히 $f, g_1, \dots, g_k$이다. 그래서 기호열의 (9)에 의해, $S \subseteq \operatorname{Fun}$일 때 $\langle f, g_1, \dots, g_k \rangle \in S^*$인 것은 정확히 $f, g_1, \dots, g_k$가 모두 $S$의 원소일 때이다.

**(4)** [[closure-under-operations|규칙에 대해 닫힌 가장 작은 부분집합]]의 (1)에 의해 $B_{\mathrm{PR}} \subseteq \operatorname{PR} \subseteq \operatorname{Fun}$이다. $f$, $g_1, \dots, g_k$가 원시 재귀 함수이면 준비에 의해 $\langle f, g_1, \dots, g_k \rangle \in \operatorname{PR}^*$이고, 그 합성 규칙의 결론 $\operatorname{Comp}_n(f, g_1, \dots, g_k)$는 같은 항목의 (2)에 의해 $\operatorname{PR}$의 원소이다. 재귀 규칙도 같은 방법으로, $\langle f, g \rangle \in \operatorname{PR}^*$이므로 $\operatorname{Rec}(f, g) \in \operatorname{PR}$이다.

**(5)** [[closure-under-operations|규칙에 대해 닫힌 가장 작은 부분집합]]의 (4)를 $K = \operatorname{PR}$에 쓴다. (a)는 그 (4)(a)이다. 그 (4)(b)를 보이려고 $(s, h) \in R_{\mathrm{PR}}$이고 $s \in (\operatorname{PR} \cap T)^*$라 하자. 합성 규칙이면 $s = \langle f, g_1, \dots, g_k \rangle$, $h = \operatorname{Comp}_n(f, g_1, \dots, g_k)$이고 준비에 의해 $f$, $g_1, \dots, g_k$가 모두 $\operatorname{PR} \cap T$의 원소이므로 이 진술의 (b)에 의해 $h \in T$이다. 재귀 규칙이면 $s = \langle f, g \rangle$, $h = \operatorname{Rec}(f, g)$이고 $f, g \in \operatorname{PR} \cap T$이므로 (c)에 의해 $h \in T$이다. 따라서 $\operatorname{PR} \subseteq T$이다.

**(6)** [[closure-under-operations|규칙에 대해 닫힌 가장 작은 부분집합]]의 (5)에 의해 $h \in \operatorname{PR}$은 $B_{\mathrm{PR}}$의 원소이거나, $(s, h) \in R_{\mathrm{PR}}$인 $s \in \operatorname{PR}^*$가 있다. 뒤의 경우 그 규칙이 합성 규칙이면 $h = \operatorname{Comp}_n(f, g_1, \dots, g_k)$이고 준비에 의해 $f, g_1, \dots, g_k \in \operatorname{PR}$이며, 재귀 규칙이면 $h = \operatorname{Rec}(f, g)$이고 $f, g \in \operatorname{PR}$이다.

**(7)** $k = 0$이면 $h = \operatorname{Comp}_n(f)$이다. 실제로 둘 다 $n$자리 함수이고 값이 늘 $f(\varepsilon)$이므로 (1)에 의해 같고, (4)에 의해 원시 재귀 함수이다. $k \ge 1$이면 $a(1) \in \{1, \dots, n\}$이므로 $n \ge 1$이고, $1 \le i \le k$마다 $\operatorname{Proj}^n_{a(i)}$는 기본 함수이다. 길이 $n$인 모든 $\vec{x} = \langle x_1, \dots, x_n \rangle$에서
$$
\begin{aligned}
&\operatorname{Comp}_n(f, \operatorname{Proj}^n_{a(1)}, \dots, \operatorname{Proj}^n_{a(k)})(\vec{x}) \\
&\quad = f(x_{a(1)}, \dots, x_{a(k)}) = h(\vec{x})
\end{aligned}
$$
이므로 (1)에 의해 $h$는 이 합성이고, (4)에 의해 원시 재귀 함수이다. 마지막 문장의 세 경우는 각각 $n = 2$, $a(1) = 2$, $a(2) = 1$인 경우, $n = 1$, $a(1) = a(2) = 1$인 경우, $a(i) = i$인 경우이다.
:::

## 예시와 반례

:::example[$x + 2$를 두 가지로 만들기]
$h_1 = \operatorname{Comp}_1(\operatorname{Succ}, \operatorname{Comp}_1(\operatorname{Succ}, \operatorname{Proj}^1_1))$과 $h_2 = \operatorname{Comp}_1(\operatorname{Succ}, \operatorname{Succ})$는 (4)에 의해 둘 다 원시 재귀 함수입니다. 안쪽의 $\operatorname{Comp}_1(\operatorname{Succ}, \operatorname{Proj}^1_1)$은 $x$에서 $\operatorname{Succ}(x) = x + 1$이므로 (1)에 의해 $\operatorname{Succ}$ 자신이고, 그래서 $h_1(x) = (x + 1) + 1 = x + 2$입니다. $h_2(x) = \operatorname{Succ}(\operatorname{Succ}(x)) = x + 2$이기도 하므로 (1)에 의해 $h_1 = h_2$입니다. 만드는 과정은 다르지만 얻은 함수는 하나입니다.
:::

:::example[0자리 함수에서 시작하는 재귀]
$e = \operatorname{Comp}_0(\operatorname{Succ}, \operatorname{Zero})$는 $e(\varepsilon) = \operatorname{Succ}(\operatorname{Zero}(\varepsilon)) = 1$인 $0$자리 원시 재귀 함수입니다. $h = \operatorname{Rec}(e, \operatorname{Proj}^2_2)$는 (3)에 의해 $h(0) = e(\varepsilon) = 1$, $h(y + 1) = \operatorname{Proj}^2_2(y, h(y)) = h(y)$인 $1$자리 함수이고, $y$에 대한 [[mathematical-induction|수학적 귀납법]](시작점 $0$)으로 모든 $y$에서 $h(y) = 1$입니다. (7)의 $k = 0$인 경우가 주는 $\operatorname{Comp}_1(e)$도 값이 늘 $1$인 $1$자리 함수이므로 (1)에 의해 $h = \operatorname{Comp}_1(e)$입니다.
:::

:::counterexample[자리 수가 다른 두 영함수]
$\operatorname{Zero}$와 $z = \operatorname{Comp}_1(\operatorname{Zero})$는 값이 모두 $0$이지만 다른 함수입니다. $\operatorname{Zero}$의 정의역은 $\{\varepsilon\}$이고 $z$의 정의역은 길이 $1$인 기호열 전체이므로, $\operatorname{Zero} = \{(\varepsilon, 0)\}$은 $(\langle 3 \rangle, 0)$을 원소로 갖지 않고 $z$는 갖습니다. 그래서 "값이 $0$인 함수"라고만 말하면 어느 함수인지 정해지지 않고, 자리 수를 함께 밝혀야 합니다. 같은 까닭으로 $\operatorname{Rec}(\operatorname{Succ}, \operatorname{Succ})$에는 뜻이 없습니다. $\operatorname{Succ}$는 $1$자리이므로 둘째 자리에는 $3$자리 함수가 와야 합니다.
:::

## 확인 질문

:::check[$\operatorname{Comp}_1(\operatorname{Proj}^1_1, \operatorname{Proj}^1_1)$은 어떤 함수인가?]
$x$에서의 값이 $\operatorname{Proj}^1_1(\operatorname{Proj}^1_1(x)) = x$인 $1$자리 함수이므로, (1)에 의해 $\operatorname{Proj}^1_1$ 자신입니다.
:::

:::check[$\operatorname{Rec}(\operatorname{Proj}^1_1, \operatorname{Proj}^3_1)$은 어떤 함수인가?]
$\operatorname{Proj}^2_1$입니다. $\operatorname{Proj}^2_1(x, 0) = x = \operatorname{Proj}^1_1(x)$이고 $\operatorname{Proj}^2_1(x, y + 1) = x = \operatorname{Proj}^3_1(x, y, \operatorname{Proj}^2_1(x, y))$이므로 $\operatorname{Proj}^2_1$은 원시 재귀의 두 등식을 만족하는 $2$자리 함수이고, (3)에 의해 $\operatorname{Rec}(\operatorname{Proj}^1_1, \operatorname{Proj}^3_1)$과 같습니다.
:::
