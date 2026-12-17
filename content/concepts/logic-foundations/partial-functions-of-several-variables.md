---
title: 여러 변수 부분함수의 합성과 원시 재귀
title_en: Composition and Primitive Recursion of Partial Functions of Several Variables
aliases: [k자리 부분함수, 여러 변수 부분함수, 부분함수의 합성, 부분함수의 원시 재귀, partial functions of several variables, k-place partial function, composition of partial functions, primitive recursion of partial functions]
kind: definition
field: logic-foundations
msc: ["03D20"]
level: undergrad
summary: 길이 k 인 수의 기호열 전체에서 0 이상인 정수로 가는 부분함수를 k자리 부분함수라 한다. 합성 Comp_n 은 안쪽 함수가 모두 정의되고 바깥 함수가 그 값들에서 정의될 때만 정의되고, 원시 재귀 Rec 는 y 에서 값이 정의되고 다음 단계의 함수가 그 값에서 정의될 때만 y + 1 에서 정의되도록 넓힌다. 그런 함수는 하나로 정해지고, 인자가 모두 전역이면 원시 재귀 함수 항목의 합성·원시 재귀와 같다.
requires: [primitive-recursive-function, basic-primitive-recursive-functions, extension-order-on-partial-functions, string-of-symbols, function, prime-number, well-ordering-principle, mathematical-induction]
sources:
  - ref: open-logic-project-text
    loc: "Partial Recursive Functions 절, content/computability/recursive-functions/partial-functions.tex:42–62"
    checked: original
    note: "출처는 0, 다음 수, 사영에서 시작해 합성과 원시 재귀로 닫는 것은 같고 그 두 정의만 부분함수에 맞게 고치면 된다고 한다(42–46행). 표기 f(x)↓, f(x)↑ 와 '둘 다 정의되지 않거나 둘 다 정의되어 같다'는 뜻의 f(x) ≃ g(x) 를 두고(46–52행), h(g_0(x⃗), …, g_k(x⃗)) 는 모든 g_i 가 x⃗ 에서 정의되고 h 가 그 값들에서 정의될 때만 정의된다는 약속을 둔 뒤, 합성과 원시 재귀의 정의에서 '=' 를 '≃' 로 바꾸면 된다고 한다(52–62행). 이 항목의 합성의 정의역은 그 약속을 집합으로 적은 것이고(예시 '바깥 함수가 인자를 쓰지 않아도'는 그 약속이 바깥 함수가 쓰지 않는 안쪽 값에도 걸리는 경우이다), 원시 재귀의 (2)(i)(ii)는 출처의 두 등식을 '≃' 로 읽은 것이다. 이 항목은 ≃ 를 쓰지 않고 정의역과 값으로 적는다. 그런 h 가 있고 하나뿐이라는 (3)은 이 항목이 0 에서 시작하는 재귀를 값의 집합 ℤ≥0 ∪ {−1} 에 써서 증명했다. 출처는 부분함수를 '자연수에서 자연수로의 부분함수(여러 자리)'로 말하고(98–102행), 이 항목은 집합론 기초의 부분함수 Par(X, Y) 를 X = 길이 k 인 기호열 전체에 쓴 것이다."
status: reviewed
added: 2026-12-17
review_note: "2026-12-17 자기 검토와 지휘자 확인. 계산표 증명을 지휘자가 통독했고 계산표 판정을 프로그램으로 대조"
updated: 2026-12-17
---

:::statement
기호열, $\varepsilon$, $\langle \dots \rangle$, 이어 붙이기 $\frown$, 길이 $\operatorname{len}$은 [[string-of-symbols|기호열]]의 것이고, 부분함수, 정의역 $\operatorname{dom}$, $\operatorname{Par}(X, Y)$는 [[extension-order-on-partial-functions|부분함수와 확장 순서]]의 것이다. $k$자리 함수, $\operatorname{Fun}$, $\vec{x}$와 $f(\vec{x}, y)$의 뜻, 원시 재귀 함수의 합성과 원시 재귀는 [[primitive-recursive-function|원시 재귀 함수]]의 것이고, $\operatorname{Const}^n_c$는 [[basic-primitive-recursive-functions|덧셈, 곱셈, 거듭제곱, 잘린 뺄셈은 원시 재귀 함수이다]]의 것이다. 아래에서 $k, n \ge 0$은 정수이고, $W_k$는 $\mathbb{Z}_{\ge 0}$ 위의 길이 $k$인 기호열 전체의 집합 $(\mathbb{Z}_{\ge 0})^{\{1, \dots, k\}}$이다.

**$k$자리 부분함수.** $\operatorname{Par}(W_k, \mathbb{Z}_{\ge 0})$의 원소, 곧 $W_k$에서 $\mathbb{Z}_{\ge 0}$으로의 부분함수를 **$k$자리 부분함수**($k$-place partial function)라 한다. $k$자리 부분함수는 $(\mathbb{Z}_{\ge 0})^* \times \mathbb{Z}_{\ge 0}$의 부분집합이다. 어떤 $k \ge 0$에 대하여 $k$자리 부분함수인 것 전체의 집합을 $\operatorname{PFun}$으로 쓴다. $\vec{x} \in \operatorname{dom} f$일 때 "$f$는 $\vec{x}$에서 **정의된다**"고 하고, 값을 $f(\vec{x})$로 쓴다. $\operatorname{dom} f = W_k$인 $k$자리 부분함수를 **전역**(total)이라 한다.

**합성.** $f$가 $k$자리, $g_1, \dots, g_k$가 $n$자리 부분함수일 때, $\operatorname{Comp}_n(f, g_1, \dots, g_k)$는 정의역이
$$
\begin{aligned}
\{&\vec{x} \in W_n : \vec{x} \in \operatorname{dom} g_i \ (1 \le i \le k), \\
&\langle g_1(\vec{x}), \dots, g_k(\vec{x}) \rangle \in \operatorname{dom} f\}
\end{aligned}
$$
이고 거기서 값이 $f(g_1(\vec{x}), \dots, g_k(\vec{x}))$인 $n$자리 부분함수이다. 곧 안쪽 함수가 모두 정의되고 바깥 함수가 그 값들에서 정의될 때만 정의된다. $k = 0$이면 $\varepsilon \in \operatorname{dom} f$일 때 값이 늘 $f(\varepsilon)$인 전역 $n$자리 부분함수이고, 아니면 $\emptyset$이다.

**원시 재귀.** $f$가 $k$자리, $g$가 $(k+2)$자리 부분함수일 때, $(k+1)$자리 부분함수 $h$로서 모든 $\vec{x} \in W_k$와 $y \in \mathbb{Z}_{\ge 0}$에서 다음 둘을 만족하는 것은 아래 (3)에 의해 정확히 하나 있다. 이것을 $\operatorname{Rec}(f, g)$로 쓴다.
- (i) $h$가 $\langle \vec{x}, 0 \rangle$에서 정의되는 것은 정확히 $f$가 $\vec{x}$에서 정의될 때이고, 그때 $h(\vec{x}, 0) = f(\vec{x})$이다.
- (ii) $h$가 $\langle \vec{x}, y + 1 \rangle$에서 정의되는 것은 정확히 $h$가 $\langle \vec{x}, y \rangle$에서 정의되고 $g$가 $\langle \vec{x}, y, h(\vec{x}, y) \rangle$에서 정의될 때이고, 그때
  $$
  h(\vec{x}, y + 1) = g(\vec{x}, y, h(\vec{x}, y))
  $$
  이다.

다음이 성립한다.

1. (자리 수와 전역 함수)
   - (i) $\emptyset$은 모든 $k$에서 $k$자리 부분함수이다. $\emptyset$이 아닌 $f \in \operatorname{PFun}$이 $k$자리이고 $k'$자리이면 $k = k'$이다.
   - (ii) $f$가 전역 $k$자리 부분함수인 것은 정확히 $f$가 $k$자리 함수일 때이다. 특히 $\operatorname{Fun} \subseteq \operatorname{PFun}$이다.
   - (iii) 두 $k$자리 부분함수 $f$, $f'$이 같은 것은 정확히 $\operatorname{dom} f = \operatorname{dom} f'$이고 그 모든 원소 $\vec{x}$에서 $f(\vec{x}) = f'(\vec{x})$일 때이다.
2. (합성) $\operatorname{Comp}_n(f, g_1, \dots, g_k)$는 $n$자리 부분함수이다. $f = \emptyset$이거나 어떤 $g_i$가 $\emptyset$이면 $\operatorname{Comp}_n(f, g_1, \dots, g_k) = \emptyset$이다.
3. (원시 재귀) $f$가 $k$자리, $g$가 $(k+2)$자리 부분함수이면 위의 (i), (ii)를 만족하는 $(k+1)$자리 부분함수가 있고, 그것을 만족하는 $(k+1)$자리 부분함수는 모두 같다. 또 $h = \operatorname{Rec}(f, g)$에 대하여 다음이 성립한다.
   - (i) $h$가 $\langle \vec{x}, y \rangle$에서 정의되고 $y' \le y$이면 $h$는 $\langle \vec{x}, y' \rangle$에서 정의된다.
   - (ii) $f = \emptyset$이면 $h = \emptyset$이다. 따라서 $\operatorname{Rec}(f, g)$는 $k$의 선택과 관계없이 집합 $f$, $g$로 정해진다($f \ne \emptyset$이면 $k$는 $f$로 정해지고, $f = \emptyset$이면 어느 $k$로 읽어도 $h = \emptyset$이다).
4. (전역일 때의 일치) $f$, $g_1, \dots, g_k$가 전역이면 $\operatorname{Comp}_n(f, g_1, \dots, g_k)$는 전역이고 [[primitive-recursive-function|원시 재귀 함수]]의 합성 $\operatorname{Comp}_n(f, g_1, \dots, g_k)$와 같다. $f$, $g$가 전역이면 $\operatorname{Rec}(f, g)$는 전역이고 [[primitive-recursive-function|원시 재귀 함수]]의 원시 재귀 $\operatorname{Rec}(f, g)$와 같다. 그래서 이 항목의 $\operatorname{Comp}_n$, $\operatorname{Rec}$는 원시 재귀 함수의 것을 부분함수로 넓힌 것이고 같은 기호로 쓴다.
:::

:::english
Strings, $\varepsilon$, $\langle \dots \rangle$, concatenation $\frown$ and the length $\operatorname{len}$ are as in "string of symbols", and partial functions, the domain $\operatorname{dom}$ and $\operatorname{Par}(X, Y)$ are as in "partial functions and the extension order". $k$-place functions, $\operatorname{Fun}$, the meaning of $\vec{x}$ and $f(\vec{x}, y)$, and the composition and primitive recursion of primitive recursive functions are as in "primitive recursive function"; $\operatorname{Const}^n_c$ is as in "addition, multiplication, powers and truncated subtraction are primitive recursive". Below, $k, n \ge 0$ are integers and $W_k$ is the set $(\mathbb{Z}_{\ge 0})^{\{1, \dots, k\}}$ of strings of length $k$ over $\mathbb{Z}_{\ge 0}$.

**$k$-place partial functions.** An element of $\operatorname{Par}(W_k, \mathbb{Z}_{\ge 0})$, that is, a partial function from $W_k$ to $\mathbb{Z}_{\ge 0}$, is called a **$k$-place partial function**. It is a subset of $(\mathbb{Z}_{\ge 0})^* \times \mathbb{Z}_{\ge 0}$. The set of all things that are $k$-place partial functions for some $k \ge 0$ is denoted $\operatorname{PFun}$. If $\vec{x} \in \operatorname{dom} f$ we say that $f$ is **defined** at $\vec{x}$ and write its value as $f(\vec{x})$. A $k$-place partial function with $\operatorname{dom} f = W_k$ is called **total**.

**Composition.** For a $k$-place partial function $f$ and $n$-place partial functions $g_1, \dots, g_k$, $\operatorname{Comp}_n(f, g_1, \dots, g_k)$ is the $n$-place partial function whose domain is the set of $\vec{x} \in W_n$ such that $\vec{x} \in \operatorname{dom} g_i$ for all $i$ and $\langle g_1(\vec{x}), \dots, g_k(\vec{x}) \rangle \in \operatorname{dom} f$, with value $f(g_1(\vec{x}), \dots, g_k(\vec{x}))$ there. For $k = 0$ it is the total $n$-place partial function with constant value $f(\varepsilon)$ if $\varepsilon \in \operatorname{dom} f$, and $\emptyset$ otherwise.

**Primitive recursion.** For a $k$-place partial function $f$ and a $(k+2)$-place partial function $g$, by (3) below there is exactly one $(k+1)$-place partial function $h$ such that for all $\vec{x} \in W_k$ and $y \in \mathbb{Z}_{\ge 0}$: (i) $h$ is defined at $\langle \vec{x}, 0 \rangle$ exactly when $f$ is defined at $\vec{x}$, and then $h(\vec{x}, 0) = f(\vec{x})$; (ii) $h$ is defined at $\langle \vec{x}, y + 1 \rangle$ exactly when $h$ is defined at $\langle \vec{x}, y \rangle$ and $g$ is defined at $\langle \vec{x}, y, h(\vec{x}, y) \rangle$, and then $h(\vec{x}, y + 1) = g(\vec{x}, y, h(\vec{x}, y))$. It is denoted $\operatorname{Rec}(f, g)$.

The following hold.

1. (Arity and total functions) (i) $\emptyset$ is a $k$-place partial function for every $k$. If a nonempty $f \in \operatorname{PFun}$ is $k$-place and $k'$-place then $k = k'$. (ii) $f$ is a total $k$-place partial function exactly when $f$ is a $k$-place function. In particular $\operatorname{Fun} \subseteq \operatorname{PFun}$. (iii) Two $k$-place partial functions $f$, $f'$ are equal exactly when $\operatorname{dom} f = \operatorname{dom} f'$ and $f(\vec{x}) = f'(\vec{x})$ for every $\vec{x}$ in it.
2. (Composition) $\operatorname{Comp}_n(f, g_1, \dots, g_k)$ is an $n$-place partial function. If $f = \emptyset$ or some $g_i$ is $\emptyset$, then $\operatorname{Comp}_n(f, g_1, \dots, g_k) = \emptyset$.
3. (Primitive recursion) If $f$ is $k$-place and $g$ is $(k+2)$-place, there is a $(k+1)$-place partial function satisfying (i) and (ii) above, and any two such are equal. Moreover, for $h = \operatorname{Rec}(f, g)$: (i) if $h$ is defined at $\langle \vec{x}, y \rangle$ and $y' \le y$, then $h$ is defined at $\langle \vec{x}, y' \rangle$; (ii) if $f = \emptyset$ then $h = \emptyset$. Hence $\operatorname{Rec}(f, g)$ is determined by the sets $f$ and $g$, independently of the choice of $k$.
4. (Agreement for total functions) If $f, g_1, \dots, g_k$ are total, then $\operatorname{Comp}_n(f, g_1, \dots, g_k)$ is total and equals the composition of "primitive recursive function". If $f$, $g$ are total, then $\operatorname{Rec}(f, g)$ is total and equals the primitive recursion of "primitive recursive function". So $\operatorname{Comp}_n$ and $\operatorname{Rec}$ here extend those of primitive recursive functions to partial functions, and we use the same symbols.
:::

## 직관

계산하는 절차는 어떤 입력에서는 끝나지 않을 수 있습니다. 그런 절차가 정하는 함수는 끝나는 입력에서만 값을 갖는 부분함수입니다. 원시 재귀 함수의 두 만드는 법을 부분함수로 넓힐 때 지키는 원칙은 하나입니다: **쓰는 값이 하나라도 정의되지 않으면 결과도 정의되지 않는다.** 합성은 안쪽 값을 모두 구한 뒤 바깥 함수에 넣고, 원시 재귀는 $0$에서부터 한 단계씩 값을 쌓아 가므로, 중간 한 단계에서 막히면 그 뒤로는 모두 막힙니다((3)의 (i)).

$\emptyset$, 곧 아무 데서도 정의되지 않는 부분함수는 정의역이 비어 있어서 자리 수를 정해 주지 않습니다((1)의 (i)). 그래도 합성과 원시 재귀의 결과는 $\emptyset$을 몇 자리로 읽든 같으므로((2), (3)의 (ii)) 문제가 생기지 않습니다.

## 성질의 증명

:::proof
[[primitive-recursive-function|원시 재귀 함수]]를 "PRF", [[extension-order-on-partial-functions|부분함수와 확장 순서]]를 "Par", [[string-of-symbols|기호열]]을 "기호열"로 줄여 번호를 인용한다. 정수의 순서는 [[prime-number]]의 (Z1)–(Z3)과 [[well-ordering-principle]]의 (Z5)–(Z7)로 다룬다.

**(1)** (i) $\emptyset \in \operatorname{Par}(W_k, \mathbb{Z}_{\ge 0})$은 Par의 (1)(i)이다. $(\vec{x}, v) \in f$이면 $\vec{x} \in W_k$이고 $\vec{x} \in W_{k'}$이므로 $k = \operatorname{len}(\vec{x}) = k'$이다(기호열 (1)). (ii) Par의 (1)(ii)와 PRF의 $k$자리 함수의 정의이다. (iii) Par의 (1)에 의해 부분함수는 정의역 위의 함수이므로 [[function|함수]]의 같음이다.

**(2)** 위에 적은 정의역을 $D$라 하면 $D \subseteq W_n$이고, $D$의 원소마다 값이 하나로 정해지므로 $D$에서 $\mathbb{Z}_{\ge 0}$으로의 함수가 있고 Par의 (1)(ii)에 의해 $n$자리 부분함수이다. $f = \emptyset$이면 $\operatorname{dom} f = \emptyset$이므로 $D = \emptyset$이고, $g_i = \emptyset$이면 $\vec{x} \in \operatorname{dom} g_i$가 거짓이므로 $D = \emptyset$이다.

**(3)** 존재: $-1 \notin \mathbb{Z}_{\ge 0}$이고 $Y = \mathbb{Z}_{\ge 0} \cup \{-1\}$로 둔다. $\vec{x} \in W_k$마다 $a_{\vec{x}} \in Y$를 $\vec{x} \in \operatorname{dom} f$이면 $f(\vec{x})$, 아니면 $-1$로 두고, 함수 $G_{\vec{x}} : \mathbb{Z}_{\ge 0} \times Y \to Y$를 $t \ne -1$이고 $\langle \vec{x}, y, t \rangle \in \operatorname{dom} g$이면 $G_{\vec{x}}(y, t) = g(\vec{x}, y, t)$, 아니면 $-1$로 둔다. PRF의 (2)에 의해 $u_{\vec{x}}(0) = a_{\vec{x}}$, $u_{\vec{x}}(y + 1) = G_{\vec{x}}(y, u_{\vec{x}}(y))$인 함수 $u_{\vec{x}} : \mathbb{Z}_{\ge 0} \to Y$가 정확히 하나 있다. 그러면
$$
\begin{aligned}
h = \{&(\vec{x} \frown \langle y \rangle, v) : \vec{x} \in W_k, \\
&y \ge 0,\ v = u_{\vec{x}}(y) \ne -1\}
\end{aligned}
$$
는 $W_{k+1} \times \mathbb{Z}_{\ge 0}$의 부분집합이다($u_{\vec{x}}$는 $\vec{x}$마다 하나뿐이므로 고르는 것이 없다). 기호열 (4)(i)에 의해 $\vec{x} \frown \langle y \rangle$은 $\vec{x}$와 $y$를 정하므로 각 원소에서 $v$는 하나로 정해지고, Par의 (1)에 의해 $h$는 $(k+1)$자리 부분함수이며, $\langle \vec{x}, y \rangle \in \operatorname{dom} h$인 것은 정확히 $u_{\vec{x}}(y) \ne -1$일 때이고 그때 $h(\vec{x}, y) = u_{\vec{x}}(y)$이다. 이제 (i): $u_{\vec{x}}(0) = a_{\vec{x}} \ne -1$인 것은 정확히 $\vec{x} \in \operatorname{dom} f$일 때이고 그때 값은 $f(\vec{x})$이다. (ii): $u_{\vec{x}}(y + 1) \ne -1$인 것은 정확히 $t = u_{\vec{x}}(y) \ne -1$이고 $\langle \vec{x}, y, t \rangle \in \operatorname{dom} g$일 때이고, 그때 값은 $g(\vec{x}, y, t)$이다.

유일성: $h'$도 (i), (ii)를 만족하는 $(k+1)$자리 부분함수라 하자. $\vec{x}$를 고정하고 $y$에 대한 [[mathematical-induction|수학적 귀납법]]으로 "$\langle \vec{x}, y \rangle \in \operatorname{dom} h$인 것은 정확히 $\langle \vec{x}, y \rangle \in \operatorname{dom} h'$일 때이고, 그때 $h(\vec{x}, y) = h'(\vec{x}, y)$"를 보인다. $y = 0$이면 둘 다 (i)에 의해 $\vec{x} \in \operatorname{dom} f$와 같고 값은 $f(\vec{x})$이다. $y$에서 성립하면 (ii)의 조건 "$\langle \vec{x}, y \rangle$에서 정의되고 $g$가 $\langle \vec{x}, y, (\text{그 값}) \rangle$에서 정의된다"가 $h$와 $h'$에서 같고 값도 같다. (1)의 (iii)에 의해 $h = h'$이다.

(i): $y$에 대한 귀납법으로, $\langle \vec{x}, y + 1 \rangle \in \operatorname{dom} h$이면 (ii)에 의해 $\langle \vec{x}, y \rangle \in \operatorname{dom} h$이다. 그러므로 $y - y'$에 대한 귀납법으로 $y' \le y$에서 $\langle \vec{x}, y' \rangle \in \operatorname{dom} h$이다. (ii): $f = \emptyset$이면 (i)의 조건에 의해 모든 $\vec{x}$에서 $\langle \vec{x}, 0 \rangle \notin \operatorname{dom} h$이고, 방금 보인 (i)의 대우에 의해 모든 $y$에서 $\langle \vec{x}, y \rangle \notin \operatorname{dom} h$이므로 $h = \emptyset$이다. $f \ne \emptyset$이면 (1)의 (i)에 의해 $k$는 $f$로 정해지고, $f = \emptyset$이면 어느 $k$로 읽어도 결과는 $\emptyset$이다.

**(4)** $f$, $g_i$가 전역이면 모든 $\vec{x} \in W_n$에서 $\vec{x} \in \operatorname{dom} g_i$이고 $\langle g_1(\vec{x}), \dots, g_k(\vec{x}) \rangle \in W_k = \operatorname{dom} f$이므로 정의역은 $W_n$이고 값은 PRF의 합성의 값과 같다. (1)의 (iii)에 의해 둘은 같다. $f$, $g$가 전역이고 $h = \operatorname{Rec}(f, g)$이면 $y$에 대한 귀납법으로 모든 $\langle \vec{x}, y \rangle$에서 $h$가 정의된다: $y = 0$은 (i)이고, $\langle \vec{x}, y \rangle$에서 정의되면 $g$가 전역이므로 (ii)에 의해 $\langle \vec{x}, y + 1 \rangle$에서 정의된다. 그러면 $h$는 PRF의 원시 재귀의 두 등식을 만족하는 $(k+1)$자리 함수이므로 PRF의 (3)에 의해 PRF의 $\operatorname{Rec}(f, g)$와 같다.
:::

## 예시와 반례

:::example[바깥 함수가 인자를 쓰지 않아도]
$f$를 값이 늘 $0$인 $1$자리 함수 $\operatorname{Const}^1_0$, $g$를 $\langle 0 \rangle$에서만 정의되고 값이 $0$인 $1$자리 부분함수 $\{(\langle 0 \rangle, 0)\}$이라 합시다. $\operatorname{Comp}_1(f, g)$는 $f$가 인자를 쓰지 않는데도 $g$가 정의되는 $\langle 0 \rangle$에서만 정의됩니다. 곧 $\operatorname{Comp}_1(f, g) = \{(\langle 0 \rangle, 0)\}$이고, 전역인 $\operatorname{Const}^1_0$과 다릅니다. 안쪽 값을 먼저 모두 구한다는 원칙 때문입니다.
:::

:::example[한 번 막히면 그 뒤로 모두 막히는 재귀]
$f = \operatorname{Const}^0_0$, 곧 값이 $0$인 $0$자리 함수이고, $g$를 $t \le 2$인 $\langle y, t \rangle$에서만 정의되고 값이 $t + 1$인 $2$자리 부분함수라 합시다. $h = \operatorname{Rec}(f, g)$는 $h(0) = 0$, $h(1) = g(0, 0) = 1$, $h(2) = 2$, $h(3) = 3$이고, $g$가 $\langle 3, 3 \rangle$에서 정의되지 않으므로 $h$는 $4$에서 정의되지 않습니다. (3)의 (i)에 의해 $5$ 이상에서도 정의되지 않으므로 $\operatorname{dom} h = \{\langle 0 \rangle, \langle 1 \rangle, \langle 2 \rangle, \langle 3 \rangle\}$입니다.
:::

:::counterexample[$\emptyset$의 자리 수]
$\emptyset$은 $0$자리이기도 하고 $1$자리이기도 합니다. 그래서 "$\emptyset$의 자리 수"는 정해지지 않고, [[primitive-recursive-function|원시 재귀 함수]]의 (1)처럼 자리 수를 하나로 정하는 진술은 부분함수에서 $\emptyset$을 빼야 참입니다((1)의 (i)). 정의역이 비어 있지 않은 부분함수는 정의역의 기호열의 길이가 자리 수를 정합니다.
:::

## 확인 질문

:::check[$\operatorname{Comp}_2(\operatorname{Proj}^2_1, \operatorname{Proj}^2_2, g)$는 어디서 정의되는가?]
$\operatorname{Proj}^2_1$, $\operatorname{Proj}^2_2$는 전역이므로, $g$가 $2$자리 부분함수이면 정의역은 $\operatorname{dom} g$이고 값은 $\langle x_1, x_2 \rangle$에서 $x_2$입니다. 바깥 함수 $\operatorname{Proj}^2_1$이 둘째 값 $g(x_1, x_2)$를 쓰지 않아도 $g$가 정의되어야 합니다.
:::

:::check[$f$가 전역이고 $g = \emptyset$이면 $\operatorname{Rec}(f, g)$는?]
(i)에 의해 모든 $\vec{x}$에서 $\langle \vec{x}, 0 \rangle$에서 정의되어 값이 $f(\vec{x})$이고, (ii)에 의해 $g$가 어디서도 정의되지 않으므로 $1$ 이상의 $y$에서는 정의되지 않습니다. 곧 정의역은 $\{\vec{x} \frown \langle 0 \rangle : \vec{x} \in W_k\}$입니다.
:::
