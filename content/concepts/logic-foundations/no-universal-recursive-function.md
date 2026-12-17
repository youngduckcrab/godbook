---
title: 보편 재귀 함수는 없다
title_en: There Is No Universal Recursive Function
aliases: [보편 재귀 함수의 부재, 보편 재귀 함수, 전역 보편 함수, no universal computable function, no universal recursive function]
kind: theorem
field: logic-foundations
msc: ["03D20"]
level: undergrad
proof: full
summary: k ≥ 1 일 때, 모든 k자리 재귀 함수 f 에 수 e 가 있어 f 가 F(e, ·) 와 같아지는 (k+1)자리 재귀 함수 F 는 없다. 그런 F 가 있으면 대각선 함수 F(x₁, x₁, x₂, …, x_k) + 1 이 재귀 함수인데 어떤 F(e, ·) 와도 ⟨e, 0, …, 0⟩ 에서 값이 다르기 때문이다. 보편 부분 재귀 함수 Univ_k 는 이 성질을 가지므로 재귀 함수일 수 없고, k = 0 이면 사영 함수가 이 성질을 가진다.
requires: [universal-partial-recursive-function, partial-recursive-function, partial-functions-of-several-variables, primitive-recursive-function]
sources:
  - ref: open-logic-project-text
    loc: "No Universal Computable Function 절, Theorem thm:no-univ, content/computability/computability-theory/no-universal-function.tex:16–33"
    checked: original
    note: "출처는 모든 전역 계산 가능 함수 f(x) 에 어떤 k 가 있어 모든 x 에서 f(x) = Un′(k, x) 인 함수 Un′ 은 계산 가능하지 않다는 정리를 한 변수 꼴로 진술하고(16–22행), d(x) = Un′(x, x) + 1 이 전역이고 계산 가능하며 x = k 에서 Un′(k, ·) 와 값이 다르다는 대각선 논법으로 증명한다(24–33행). 이 항목의 (1), (2)는 같은 정리를 k자리 재귀 함수에 대해 진술한 것이고, k ≥ 2 에서는 대각선을 첫째 인자에만 두고 나머지 인자를 그대로 둔다. 출처 35–40행은 보편 부분 계산 가능 함수 Un 이 전역이 아니어서 이 논법을 피한다고 설명하고, 이 항목의 (3)이 같은 사실을 Univ_k 로 진술한다. 출처의 연습문제(43–49행)는 f(x) 를 Un(x, x) + 1 로 정한 부분함수의 e 에서의 값을 묻는데, 확인 질문 'Univ_1 로 만든 대각선 부분함수는 어디서 정의되지 않는가?' 가 같은 물음이다. 확인 질문 '(2)에서 F 가 부분 재귀 함수이기만 하면 무엇이 달라지는가?' 는 35–40행의 '부분함수에서는 대각선 논법이 통하지 않는다'는 설명과 같은 점을 묻는다."
status: reviewed
added: 2026-12-17
review_note: "2026-12-17 자기 검토와 지휘자의 확인(정의 조건 (ii)의 출처 주장을 원문 대조, k = 0 과 0 의 경우 대입)"
updated: 2026-12-17
---

:::statement
$W_k$, $k$자리 부분함수, 정의된다, 전역은 [[partial-functions-of-several-variables|여러 변수 부분함수의 합성과 원시 재귀]]의 것이고, 부분 재귀 함수와 재귀 함수는 [[partial-recursive-function|부분 재귀 함수와 재귀 함수]]의 것이며, $\operatorname{Proj}^k_i$, $\operatorname{Succ}$는 [[primitive-recursive-function|원시 재귀 함수]]의 것이다. $\operatorname{Univ}_k$는 [[universal-partial-recursive-function|보편 부분 재귀 함수]]의 것이다. $(k+1)$자리 부분함수 $F$, 수 $e$, $\vec{x} \in W_k$에 대해 $F(e, \vec{x})$는 $F$의 $\langle e \rangle \frown \vec{x}$에서의 값이다.

**재귀 함수에 대해 보편.** $k \ge 0$이라 하자. $(k+1)$자리 함수 $F$가 **$k$자리 재귀 함수에 대해 보편**이라는 것은, 모든 $k$자리 재귀 함수 $f$에 수 $e$가 있어 모든 $\vec{x} \in W_k$에서 $f(\vec{x}) = F(e, \vec{x})$라는 것이다. 같은 말을 $(k+1)$자리 부분함수 $F$에 대해서도 쓰며, 이때 $F$는 그런 $\langle e \rangle \frown \vec{x}$에서 모두 정의된다는 뜻을 함께 담는다.

다음이 성립한다.

1. (대각선 함수) $k \ge 1$이고 $F$가 $(k+1)$자리 재귀 함수라 하자. $\langle x_1, \dots, x_k \rangle$에서의 값이
   $$
   F(x_1, x_1, x_2, \dots, x_k) + 1
   $$
   인 $k$자리 함수 $d_F$는 재귀 함수이고, 모든 수 $e$에서
   $$
   d_F(e, \vec{0}) \ne F(e, e, \vec{0})
   $$
   이다. 여기서 $\vec{0}$은 모든 성분이 $0$인 길이 $k - 1$인 열이고, $d_F(e, \vec{0})$, $F(e, e, \vec{0})$은 $\langle e \rangle \frown \vec{0}$, $\langle e, e \rangle \frown \vec{0}$에서의 값이다. 곧 $d_F$는 어떤 $e$에서도 $\vec{x}$마다 값이 $F(e, \vec{x})$인 함수와 같지 않다.
2. (보편 재귀 함수는 없다) $k \ge 1$이면 $k$자리 재귀 함수에 대해 보편인 $(k+1)$자리 재귀 함수는 없다.
3. ($\operatorname{Univ}_k$) $\operatorname{Univ}_k$는 $k$자리 재귀 함수에 대해 보편인 $(k+1)$자리 부분 재귀 함수이다. 따라서 $k \ge 1$이면 $\operatorname{Univ}_k$는 전역이 아니다.
4. ($k = 0$) $\operatorname{Proj}^1_1$은 $0$자리 재귀 함수에 대해 보편인 $1$자리 재귀 함수이다.
:::

:::english
$W_k$, $k$-place partial functions, being defined and totality are as in "composition and primitive recursion of partial functions of several variables"; partial recursive and recursive functions are as in "partial recursive functions and recursive functions"; $\operatorname{Proj}^k_i$ and $\operatorname{Succ}$ are as in "primitive recursive function"; $\operatorname{Univ}_k$ is as in "universal partial recursive function". For a $(k+1)$-place partial function $F$, a number $e$ and $\vec{x} \in W_k$, $F(e, \vec{x})$ is the value of $F$ at $\langle e \rangle \frown \vec{x}$.

**Universal for recursive functions.** Let $k \ge 0$. A $(k+1)$-place function $F$ is **universal for the $k$-place recursive functions** if for every $k$-place recursive function $f$ there is a number $e$ with $f(\vec{x}) = F(e, \vec{x})$ for all $\vec{x} \in W_k$. The same phrase is used for a $(k+1)$-place partial function $F$, and then it includes that $F$ is defined at all such $\langle e \rangle \frown \vec{x}$.

The following hold.

1. (Diagonal function) Let $k \ge 1$ and let $F$ be a $(k+1)$-place recursive function. The $k$-place function $d_F$ with value $F(x_1, x_1, x_2, \dots, x_k) + 1$ at $\langle x_1, \dots, x_k \rangle$ is recursive, and $d_F(e, \vec{0}) \ne F(e, e, \vec{0})$ for every number $e$, where $\vec{0}$ is the sequence of length $k - 1$ all of whose entries are $0$. So for no $e$ is $d_F$ equal to the function with value $F(e, \vec{x})$ at each $\vec{x}$.
2. (No universal recursive function) If $k \ge 1$, no $(k+1)$-place recursive function is universal for the $k$-place recursive functions.
3. ($\operatorname{Univ}_k$) $\operatorname{Univ}_k$ is a $(k+1)$-place partial recursive function that is universal for the $k$-place recursive functions. Hence $\operatorname{Univ}_k$ is not total when $k \ge 1$.
4. ($k = 0$) $\operatorname{Proj}^1_1$ is a $1$-place recursive function that is universal for the $0$-place recursive functions.
:::

## 직관

$F$가 $k$자리 재귀 함수에 대해 보편이면, 수 $e = 0, 1, 2, \dots$를 차례로 넣은 $F(e, \cdot)$들이 $k$자리 재귀 함수를 하나도 빠뜨리지 않고 늘어놓습니다. $d_F$는 수 $e$에 대응하는 함수 $F(e, \cdot)$와 자리 $\langle e \rangle \frown \vec{0}$에서 값이 $1$만큼 다르게 만든 함수이므로, 늘어놓은 함수 가운데 어느 것과도 같지 않습니다. 그런데 $F$가 재귀 함수이면 $d_F$도 재귀 함수이므로 목록에 들어 있어야 하고, 이것이 모순입니다.

이 논법은 $F$가 전역이라는 것을 씁니다. $F(e, e, \vec{0})$이 정의되지 않으면 $F(e, e, \vec{0}) + 1$도 정의되지 않아 두 값이 "다르다"고 말할 수 없기 때문입니다. [[universal-partial-recursive-function|보편 부분 재귀 함수]]의 확인 질문 '보편 함수를 전역으로 만들 수 있는가?'는 $k = 1$인 경우에 이 논법을 보였고, 이 항목은 그것을 모든 $k \ge 1$에서 정리로 진술합니다. 그래서 보편 부분 재귀 함수 $\operatorname{Univ}_k$는 모순 없이 있을 수 있고, 그 대가로 전역이 아니어야 합니다((3)). 대각선을 만들려면 $e$를 넣을 인자 자리가 하나는 있어야 하므로 $k \ge 1$이 필요하고, 인자가 없는 $k = 0$에서는 보편 재귀 함수가 있습니다((4)).

## 증명

:::proof
[[partial-recursive-function|부분 재귀 함수와 재귀 함수]]를 "PRec"로 줄여 번호를 인용한다.

**(1)** $a : \{1, \dots, k+1\} \to \{1, \dots, k\}$를 $a(1) = 1$, $2 \le i \le k + 1$에서 $a(i) = i - 1$로 정한다. $k \ge 1$이므로 $a(1) = 1$은 $\{1, \dots, k\}$의 원소이다. $F$는 전역이므로 PRec의 (5)에 의해 $\langle x_1, \dots, x_k \rangle$에서 값이
$$
\begin{aligned}
&F(x_{a(1)}, x_{a(2)}, \dots, x_{a(k+1)}) \\
&= F(x_1, x_1, x_2, \dots, x_k)
\end{aligned}
$$
인 $k$자리 부분함수 $F'$은 부분 재귀 함수이고, 모든 $\langle x_1, \dots, x_k \rangle$에서 정의되므로 재귀 함수이다. $\operatorname{Succ}$는 기본 함수이므로 PRec의 (1)에 의해 부분 재귀 함수이고 전역이므로 재귀 함수이다. $d_F = \operatorname{Comp}_k(\operatorname{Succ}, F')$이므로 PRec의 (5)의 뒤 문장에 의해 $d_F$는 재귀 함수이다.

수 $e$에서 $\langle x_1, \dots, x_k \rangle = \langle e \rangle \frown \vec{0}$을 넣으면
$$
d_F(e, \vec{0}) = F(e, e, \vec{0}) + 1
$$
이고, 이것은 $F(e, e, \vec{0})$과 다르다. 그런데 $\vec{x}$마다 값이 $F(e, \vec{x})$인 함수의 $\langle e \rangle \frown \vec{0}$에서의 값은 $F(e, e, \vec{0})$이므로, $d_F$는 이 함수와 같지 않다.

**(2)** $k \ge 1$이고 $F$가 $k$자리 재귀 함수에 대해 보편인 $(k+1)$자리 재귀 함수라 하자. (1)에 의해 $d_F$는 $k$자리 재귀 함수이므로, 보편이라는 정의에 의해 수 $e$가 있어 모든 $\vec{x} \in W_k$에서 $d_F(\vec{x}) = F(e, \vec{x})$이다. $\vec{x} = \langle e \rangle \frown \vec{0}$에서 이것은 $d_F(e, \vec{0}) = F(e, e, \vec{0})$이고, (1)과 어긋난다.

**(3)** [[universal-partial-recursive-function|보편 부분 재귀 함수]]의 (1)에 의해 $\operatorname{Univ}_k$는 $(k+1)$자리 부분 재귀 함수이다. $f$가 $k$자리 재귀 함수이면 같은 항목의 (2)에 의해 $k$자리 표기 $e$가 있어, 모든 $\vec{x} \in W_k$에서 $f$가 $\vec{x}$에서 정의되는 것은 정확히 $\operatorname{Univ}_k$가 $\langle e \rangle \frown \vec{x}$에서 정의될 때이고 그때 $f(\vec{x}) = \operatorname{Univ}_k(e, \vec{x})$이다. $f$는 전역이므로 $\operatorname{Univ}_k$는 모든 $\langle e \rangle \frown \vec{x}$에서 정의되고 $f(\vec{x}) = \operatorname{Univ}_k(e, \vec{x})$이다. 따라서 $\operatorname{Univ}_k$는 $k$자리 재귀 함수에 대해 보편이다. $k \ge 1$이고 $\operatorname{Univ}_k$가 전역이라 하면, 전역인 부분 재귀 함수이므로 재귀 함수이고, 이것은 (2)와 어긋난다.

**(4)** $W_0$의 원소는 빈 열 $\varepsilon$ 하나뿐이다. $0$자리 재귀 함수 $f$가 주어지면 $e = f(\varepsilon)$으로 둔다. $\langle e \rangle \frown \varepsilon = \langle e \rangle$이므로 $\operatorname{Proj}^1_1(\langle e \rangle \frown \varepsilon) = e = f(\varepsilon)$이다. $\operatorname{Proj}^1_1$은 기본 함수이고 전역이므로 PRec의 (1)에 의해 재귀 함수이다.
:::

## 예시와 반례

:::example[덧셈으로 만든 대각선 함수]
$k = 1$이고 $F$가 $\langle x, y \rangle$에서 값이 $x + y$인 $2$자리 재귀 함수라 하면, $d_F(x) = F(x, x) + 1 = 2x + 1$입니다. 예를 들어 $e = 3$에서 $F(3, \cdot)$는 $y$에서 $3 + y$인 함수이고, $d_F(3) = 7$이지만 $F(3, 3) = 6$입니다. 실제로 $d_F$는 홀수만 값으로 갖는 함수이고, $F(e, \cdot)$들은 "$e$를 더하는" 함수들뿐이므로 이 $F$는 처음부터 보편과 거리가 멉니다. (1)은 $F$가 어떤 재귀 함수이든 이처럼 목록에서 빠지는 함수를 하나 만들어 줍니다.
:::

:::counterexample[인자가 없는 함수에는 대각선이 없다]
$k = 0$이면 $0$자리 함수는 빈 열 $\varepsilon$에서의 값 $c$ 하나로 정해지고, (4)의 $\operatorname{Proj}^1_1$에서 $e = c$를 잡으면 $\operatorname{Proj}^1_1(c) = c$입니다. 대각선 함수를 만들려면 수 $e$를 넣을 인자 자리가 있어야 하는데, $0$자리 함수에는 그런 자리가 없습니다. 그래서 (1), (2)에는 $k \ge 1$이라는 가정이 필요합니다.
:::

## 확인 질문

:::check[Univ_1 로 만든 대각선 부분함수는 어디서 정의되지 않는가?]
$x$에서의 값이 $\operatorname{Univ}_1(x, x) + 1$이고 $\operatorname{Univ}_1$이 $\langle x, x \rangle$에서 정의되는 $x$에서만 정의되는 $1$자리 부분함수 $g$는 [[partial-recursive-function|부분 재귀 함수와 재귀 함수]]의 (5), (1)에 의해 부분 재귀 함수이므로, [[universal-partial-recursive-function|보편 부분 재귀 함수]]의 (2)에 의해 $1$자리 표기 $e$가 있어 $g$가 $x$에서 정의되는 것은 정확히 $\operatorname{Univ}_1$이 $\langle e, x \rangle$에서 정의될 때이고 그때 두 값이 같습니다. $g$가 $e$에서 정의되면 $g(e) = \operatorname{Univ}_1(e, e) + 1$이면서 $g(e) = \operatorname{Univ}_1(e, e)$이므로 모순입니다. 따라서 $g$는 $e$에서 정의되지 않고, 그와 함께 $\operatorname{Univ}_1$도 $\langle e, e \rangle$에서 정의되지 않습니다. 대각선 논법은 모순을 내는 대신 정의되지 않는 자리를 하나 찾아 줍니다.
:::

:::check[(2)에서 F 가 부분 재귀 함수이기만 하면 무엇이 달라지는가?]
(2)의 증명은 $d_F$가 재귀 함수라는 것, 곧 모든 자리에서 정의된다는 것을 써서 "보편"의 정의를 $d_F$에 적용합니다. $F$가 전역이 아니면 $d_F$가 전역이 아닐 수 있어 재귀 함수의 목록에 들어 있다고 말할 수 없습니다. 실제로 (3)의 $\operatorname{Univ}_k$는 $k$자리 재귀 함수에 대해 보편인 부분 재귀 함수입니다. 보편 함수가 없다는 것은 전역인 함수에서만 성립합니다.
:::
