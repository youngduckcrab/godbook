---
title: 결정가능 집합으로 분리되지 않는 두 계산 가능 열거 집합
title_en: Two Computably Enumerable Sets That Are Computably Inseparable
aliases: [재귀적으로 분리되지 않는 집합, computably inseparable sets, recursively inseparable sets]
kind: theorem
field: logic-foundations
msc: ["03D25"]
level: undergrad
proof: full
summary: 자기 자신에서의 값이 0 인 수 전체와 1 인 수 전체는 서로소인 계산 가능 열거 집합이지만, 하나를 품고 다른 하나와 만나지 않는 결정가능 집합은 없다. 따라서 0 과 1 만 값으로 갖는 부분 재귀 함수 가운데 재귀 함수로 넓힐 수 없는 것이 있다. 분리되지 않는다는 성질은 두 집합을 함께 옮기는 재귀 함수를 따라 옮겨 간다.
requires: [kleene-normal-form-theorem, partial-functions-of-several-variables, halting-problem, computably-enumerable-set, decidable-set-and-relation, partial-recursive-function, many-one-complete-ce-set, computable-inseparability-of-q, kleene-t-predicate, primitive-recursive-relation, basic-primitive-recursive-functions, s-m-n-theorem, many-one-reduction, notation-for-partial-recursive-functions]
sources:
  - ref: open-logic-project-text
    loc: "Sentences Provable and Refutable in Q are Computably Inseparable 절, content/incompleteness/theories-computability/inseparability.tex:15–23; Rosser's Theorem 절 연습문제, content/incompleteness/incompleteness-provability/rosser-thm.tex:123–134"
    checked: original
    note: "출처는 서로소인 두 집합 A, B 에서 A ⊆ C 이고 B ⊆ C 의 여집합인 계산 가능 집합 C 가 없는 것을 계산 가능하게 분리되지 않는다고 하고(15–19행), 로빈슨 산술에서 도출되는 문장과 부정이 도출되는 문장의 짝이 그렇다고 진술한다(21–23행). 연습문제는 그것을 품는 무모순인 공리화 가능 이론으로 넓힌다. 이 항목은 같은 성질을 산술의 문장 대신 부분 재귀 함수의 값으로 정한 짝에서 다룬다. 본문의 정의는 서로소인 두 집합에 대한 것이고, 연습문제(123–134행)의 정의는 이 항목처럼 서로소를 요구하지 않는다."
status: reviewed
review_note: "2026-12-22 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-22
added: 2026-12-22
---

:::statement
$\llbracket e \rrbracket_1$은 [[kleene-normal-form-theorem|클리니 표준형 정리]]의 것이고, 정의된다는 [[partial-functions-of-several-variables|여러 변수 부분함수의 합성과 원시 재귀]]의 것이며, 정지 집합 $\mathrm{K}$는 [[halting-problem|정지 문제]]의 것이다. 계산 가능 열거 집합은 [[computably-enumerable-set|계산 가능 열거 집합]]의 것이고, 결정가능 집합과 특성함수 $\chi_C$는 [[decidable-set-and-relation|재귀 관계와 결정가능 집합]]의 것이며, 부분 재귀 함수와 재귀 함수는 [[partial-recursive-function|부분 재귀 함수와 재귀 함수]]의 것이고, 다대일로 완전은 [[many-one-complete-ce-set|다대일로 완전한 계산 가능 열거 집합]]의 것이다. 결정가능 집합으로 분리되지 않는다는 것과 결정가능한 분리는 [[computable-inseparability-of-q|𝖰 가 도출하는 문장과 부정을 도출하는 문장은 결정가능 집합으로 분리되지 않는다]]의 것이다. 곧 $X, Y \subseteq \mathbb{Z}_{\ge 0}$일 때 $X \subseteq C$이고 $C \cap Y = \emptyset$인 결정가능 집합 $C$가 $X$와 $Y$의 결정가능한 분리이고, 그런 $C$가 없으면 $X$와 $Y$는 결정가능 집합으로 분리되지 않는다.

**자기 자신에서의 값.** 수 $i$에 대하여 $\llbracket e \rrbracket_1$이 $\langle e \rangle$에서 정의되고 그 값이 $i$인 수 $e$ 전체를
$$
\mathrm{K}_{=i} = \{e \in \mathrm{K} : \llbracket e \rrbracket_1(e) = i\}
$$
로 쓴다.

다음이 성립한다.

1. (계산 가능 열거 집합) 모든 수 $i$에서 $\mathrm{K}_{=i}$는 계산 가능 열거 집합이고 다대일로 완전하다. $i \ne j$이면 $\mathrm{K}_{=i} \cap \mathrm{K}_{=j} = \emptyset$이다.
2. (분리되지 않는다) $\mathrm{K}_{=0}$과 $\mathrm{K}_{=1}$은 결정가능 집합으로 분리되지 않는다. 더 자세히, $C$가 결정가능 집합이고 $\chi_C = \llbracket e \rrbracket_1$이면, $e \in C \cap \mathrm{K}_{=1}$이거나 $e \in \mathrm{K}_{=0} - C$이다.
3. (넓혀지지 않는 부분 재귀 함수) $e \in \mathrm{K}_{=0}$이면 값이 $0$, $e \in \mathrm{K}_{=1}$이면 값이 $1$이고 다른 $e$에서는 정의되지 않는 $1$자리 부분함수 $\theta$는 부분 재귀 함수이다. $\theta$가 정의되는 모든 $\langle e \rangle$에서 $g(e) = \theta(e)$인 $1$자리 재귀 함수 $g$는 없다.
4. (분리되지 않는 짝의 성질) $X, Y, X', Y' \subseteq \mathbb{Z}_{\ge 0}$이라 하자.
   - (i) $X$와 $Y$가 결정가능 집합으로 분리되지 않으면 $Y$와 $X$도 그렇다.
   - (ii) $f$가 $1$자리 재귀 함수이고, $x \in X$이면 $f(x) \in X'$, $y \in Y$이면 $f(y) \in Y'$이라 하자. $X$와 $Y$가 결정가능 집합으로 분리되지 않으면 $X'$과 $Y'$도 그렇다.
   - (iii) $X \cap Y = \emptyset$이고 $X$와 $Y$가 결정가능 집합으로 분리되지 않으면 $X$도 $Y$도 결정가능 집합이 아니다.
:::

:::english
$\llbracket e \rrbracket_1$ is as in "Kleene normal form theorem", "defined" is as in "composition and primitive recursion of partial functions of several variables", and the halting set $\mathrm{K}$ is as in "the halting problem". Computably enumerable sets are as in "computably enumerable set", decidable sets and characteristic functions $\chi_C$ are as in "recursive relations and decidable sets", partial recursive functions and recursive functions are as in "partial recursive functions and recursive functions", and many-one completeness is as in "many-one complete computably enumerable set". Computable inseparability and decidable separations are as in "the sentences derivable from $\mathsf{Q}$ and the sentences whose negations are derivable are computably inseparable". That is, for $X, Y \subseteq \mathbb{Z}_{\ge 0}$, a decidable set $C$ with $X \subseteq C$ and $C \cap Y = \emptyset$ is a decidable separation of $X$ and $Y$, and $X$ and $Y$ are computably inseparable if there is no such $C$.

**Values at oneself.** For a number $i$, we write $\mathrm{K}_{=i} = \{e \in \mathrm{K} : \llbracket e \rrbracket_1(e) = i\}$ for the set of all numbers $e$ such that $\llbracket e \rrbracket_1$ is defined at $\langle e \rangle$ with value $i$.

The following hold.

1. (Computably enumerable) For every number $i$, $\mathrm{K}_{=i}$ is computably enumerable and many-one complete. If $i \ne j$, then $\mathrm{K}_{=i} \cap \mathrm{K}_{=j} = \emptyset$.
2. (Inseparable) $\mathrm{K}_{=0}$ and $\mathrm{K}_{=1}$ are computably inseparable. In more detail, if $C$ is decidable and $\chi_C = \llbracket e \rrbracket_1$, then $e \in C \cap \mathrm{K}_{=1}$ or $e \in \mathrm{K}_{=0} - C$.
3. (A partial recursive function that cannot be extended) The $1$-place partial function $\theta$ with value $0$ at $e \in \mathrm{K}_{=0}$ and value $1$ at $e \in \mathrm{K}_{=1}$, undefined at all other $e$, is partial recursive. There is no $1$-place recursive function $g$ with $g(e) = \theta(e)$ at every $\langle e \rangle$ where $\theta$ is defined.
4. (Properties of inseparable pairs) Let $X, Y, X', Y' \subseteq \mathbb{Z}_{\ge 0}$.
   - (i) If $X$ and $Y$ are computably inseparable, so are $Y$ and $X$.
   - (ii) Let $f$ be a $1$-place recursive function such that $f(x) \in X'$ for $x \in X$ and $f(y) \in Y'$ for $y \in Y$. If $X$ and $Y$ are computably inseparable, so are $X'$ and $Y'$.
   - (iii) If $X \cap Y = \emptyset$ and $X$ and $Y$ are computably inseparable, then neither $X$ nor $Y$ is decidable.
:::

## 직관

결정가능하지 않은 집합이라도 대강 가려내는 일은 될 수 있습니다. $X$의 원소에는 꼭 "예", $Y$의 원소에는 꼭 "아니요"라고 답하고, 어느 쪽도 아닌 수에는 아무렇게나 답해도 좋다고 합시다. 이런 느슨한 판정조차 할 수 없는 두 집합이 결정가능 집합으로 분리되지 않는 짝입니다.

$\mathrm{K}_{=0}$과 $\mathrm{K}_{=1}$은 판정하는 함수가 자기 자신에 대해 틀리게 답하도록 짠 짝입니다. 느슨한 판정을 하는 $\chi_C$의 표기를 $e$라 합시다. $\chi_C(e) = 1$이면 $e$는 자기 자신에서의 값이 $1$인 수이므로 $\mathrm{K}_{=1}$에 드는데, 판정은 "예", 곧 $\mathrm{K}_{=0}$ 쪽이라고 답했습니다. $\chi_C(e) = 0$이면 거꾸로 $e$는 $\mathrm{K}_{=0}$에 드는데 "아니요"라고 답했습니다. 전역인 함수는 자기 자신에서도 답을 해야 하고, 어느 답이나 틀립니다.

(3)은 같은 말을 함수로 한 것입니다. 부분 재귀 함수의 빈자리를 아무 값으로나 채워 재귀 함수로 만들 수 있을 것 같지만, 값이 $0$과 $1$뿐이어도 그럴 수 없는 것이 있습니다.

## 증명

:::idea
분리하는 결정가능 집합의 특성함수도 어떤 표기 $e$를 가지므로, 그 $e$에서의 답을 본다.
:::

:::hint
$\chi_C$는 전역이므로 $\chi_C(e)$는 $0$이나 $1$이고, $\chi_C = \llbracket e \rrbracket_1$이면 $e$는 $\mathrm{K}_{=0}$이나 $\mathrm{K}_{=1}$에 든다.
:::

:::proof
$\mathrm{T}_1$, $\mathrm{U}$는 [[kleene-t-predicate|클리니의 T 관계]]의 것이고 그 (1)에 의해 원시 재귀 관계와 원시 재귀 함수이다. 클리니 표준형 정리를 "NF"로 줄여 번호를 인용한다.

**(1)** NF의 (1)에 의해 $\llbracket e \rrbracket_1$이 $\langle e \rangle$에서 정의되는 것은 정확히 $\mathrm{T}_1(e, e, s)$인 $s$가 있을 때이고, 그때 그런 모든 $s$에서 $\mathrm{U}(s) = \llbracket e \rrbracket_1(e)$이다. 따라서
$$
\begin{aligned}
\mathrm{K}_{=i} = \{e : \exists s\, (&\mathrm{T}_1(e, e, s) \\
&\text{이고 } \mathrm{U}(s) = i)\}
\end{aligned}
$$
이고, 괄호 안의 관계는 [[primitive-recursive-relation|원시 재귀 관계]]의 (1), (2), (3)과 재귀 관계와 결정가능 집합의 (1)에 의해 재귀 관계이므로 $\mathrm{K}_{=i}$는 계산 가능 열거 집합이다. $i \ne j$이면 한 수에서의 값이 둘일 수 없으므로 두 집합은 서로소이다.

$B = \{x : \exists y\, R(x, y)\}$이고 $R$이 $2$자리 재귀 관계라 하자. 계산 가능 열거 집합의 (3)에 의해 $\langle x \rangle$에서 값이 $\mu y\, [R(x, y)]$인 부분함수는 부분 재귀 함수이고, 부분 재귀 함수와 재귀 함수의 (5)에 의해 $\langle x, z \rangle$에서 값이 $\mu y\, [R(x, y)]$인 $2$자리 부분함수도 그렇다. 여기에 값이 늘 $i$인 $1$자리 함수를 합성한 $h$는, [[basic-primitive-recursive-functions|덧셈, 곱셈, 거듭제곱, 잘린 뺄셈은 원시 재귀 함수이다]]의 (1)과 부분 재귀 함수와 재귀 함수의 (4), (1)에 의해 부분 재귀 함수이다. $h$는 $x \in B$이면 모든 $\langle x, z \rangle$에서 정의되어 값이 $i$이고, $x \notin B$이면 어느 $\langle x, z \rangle$에서도 정의되지 않는다. [[s-m-n-theorem|s-m-n 정리]]의 (5)에 의해 $1$자리 원시 재귀 함수 $\sigma$가 있어, $\llbracket \sigma(x) \rrbracket_1$이 $\langle z \rangle$에서 정의되는 것은 정확히 $h$가 $\langle x, z \rangle$에서 정의될 때이고 그때 값이 같다. $z = \sigma(x)$에서 읽으면 $x \in B$인 것은 정확히 $\sigma(x) \in \mathrm{K}_{=i}$일 때이다. $\sigma$는 부분 재귀 함수와 재귀 함수의 (4)에 의해 재귀 함수이므로 $B$는 $\mathrm{K}_{=i}$로 다대일 환원된다. $B$는 아무 계산 가능 열거 집합이었으므로 $\mathrm{K}_{=i}$는 다대일로 완전하다.

**(2)** $C$가 결정가능 집합이면 $\chi_C$는 재귀 함수이므로 NF의 (3)에 의해 $\chi_C = \llbracket e \rrbracket_1$인 수 $e$가 있다. 이런 $e$를 아무것이나 잡자. $e \in C$이면 $\llbracket e \rrbracket_1(e) = \chi_C(e) = 1$이므로 $e \in C \cap \mathrm{K}_{=1}$이다. $e \notin C$이면 $\llbracket e \rrbracket_1(e) = \chi_C(e) = 0$이므로 $e \in \mathrm{K}_{=0} - C$이다. 앞의 경우 $C \cap \mathrm{K}_{=1} \ne \emptyset$이고 뒤의 경우 $\mathrm{K}_{=0} \subseteq C$가 아니므로, $C$는 $\mathrm{K}_{=0}$과 $\mathrm{K}_{=1}$의 결정가능한 분리가 아니다.

**(3)** (1)의 첫 부분에서 본 것처럼, $\langle e \rangle$에서 값이
$$
\mathrm{U}(\mu s\, [\mathrm{T}_1(e, e, s) \text{이고 } \mathrm{U}(s) \le 1])
$$
인 부분함수가 $\theta$이다. 원시 재귀 관계의 (1), (2), (3)과 부분 재귀 함수와 재귀 함수의 (6), (4), (1)에 의해 $\theta$는 부분 재귀 함수이다. $\theta$가 정의되는 곳에서 $\theta$와 값이 같은 재귀 함수 $g$가 있다고 하고 $C = \{e : g(e) = 0\}$이라 하자. 재귀 관계와 결정가능 집합의 (3), (7)에 의해 $C$는 결정가능 집합이다. $e \in \mathrm{K}_{=0}$이면 $g(e) = 0$이므로 $\mathrm{K}_{=0} \subseteq C$이고, $e \in \mathrm{K}_{=1}$이면 $g(e) = 1$이므로 $C \cap \mathrm{K}_{=1} = \emptyset$이다. 이것은 (2)와 어긋난다.

**(4)** (i) $C$가 $Y$와 $X$의 결정가능한 분리이면 $\mathbb{Z}_{\ge 0} - C$는 재귀 관계와 결정가능 집합의 (7)에 의해 결정가능 집합이고, $X$를 품고 $Y$와 만나지 않는다. (ii) $C'$이 $X'$과 $Y'$의 결정가능한 분리라 하고 $C = \{x : f(x) \in C'\}$이라 하자. $f$가 $C$를 $C'$으로 다대일로 환원하므로 [[many-one-reduction|다대일 환원]]의 (3)에 의해 $C$는 결정가능 집합이다. $x \in X$이면 $f(x) \in X' \subseteq C'$이므로 $x \in C$이고, $y \in Y$이면 $f(y) \in Y'$이어서 $f(y) \notin C'$이므로 $y \notin C$이다. $C$는 $X$와 $Y$의 결정가능한 분리가 되어 모순이다. (iii) $X$가 결정가능 집합이면 $X \subseteq X$이고 $X \cap Y = \emptyset$이므로 $X$ 자신이 결정가능한 분리이다. $Y$가 결정가능 집합이면 $\mathbb{Z}_{\ge 0} - Y$가 결정가능한 분리이다.
:::

## 예시와 반례

:::example[두 집합에 드는 수]
값이 늘 $0$인 $1$자리 함수의 표기는 모두 $\mathrm{K}_{=0}$에 들고, 값이 늘 $1$인 $1$자리 함수의 표기는 모두 $\mathrm{K}_{=1}$에 듭니다. $\operatorname{Succ}$의 표기는 [[notation-for-partial-recursive-functions|부분 재귀 함수의 표기]]에서 $\operatorname{code}(1, 1) = 24$이고 $\llbracket 24 \rrbracket_1(24) = 25$이므로 $24 \in \mathrm{K}_{=25}$입니다. $24$는 $\mathrm{K}_{=0}$에도 $\mathrm{K}_{=1}$에도 들지 않습니다. $\mathrm{K}_{=0} \cup \mathrm{K}_{=1}$은 $\mathrm{K}$ 전체가 아닙니다.
:::

:::counterexample[둘 다 결정가능하지 않지만 분리되는 짝]
$X = \{2x : x \in \mathrm{K}\}$, $Y = \{2x + 1 : x \in \mathrm{K}\}$이라 합시다. $x$를 $2x$로 보내는 함수와 $2x + 1$로 보내는 함수가 $\mathrm{K}$를 각각 $X$와 $Y$로 환원하므로 $X$도 $Y$도 결정가능 집합이 아닙니다. 그러나 짝수 전체의 집합은 결정가능 집합이고 $X$를 품으며 $Y$와 만나지 않습니다. (4)의 (iii)의 거꾸로는 성립하지 않습니다.
:::

## 확인 질문

:::check[서로소인 두 집합의 여집합이 모두 계산 가능 열거 집합이면 두 집합은 분리되는가?]
그렇습니다. $X \cap Y = \emptyset$이고 $\mathbb{Z}_{\ge 0} - X = \{x : \exists y\, R(x, y)\}$, $\mathbb{Z}_{\ge 0} - Y = \{x : \exists y\, S(x, y)\}$이며 $R$, $S$가 재귀 관계라 합시다. $X$와 $Y$가 서로소이므로 모든 수는 두 여집합 가운데 하나에는 듭니다. 그래서 $h(x) = \mu y\, [R(x, y) \text{이거나 } S(x, y)]$는 모든 $x$에서 정의되고, [[decidable-set-and-relation|재귀 관계와 결정가능 집합]]의 (2), (5)에 의해 재귀 함수입니다. $C$를 $S(x, h(x))$인 수 $x$ 전체라 하면 같은 항목의 (3), (7)에 의해 $C$는 결정가능 집합입니다. $x \in X$이면 $R(x, y)$인 $y$가 없으므로 $S(x, h(x))$이고 $x \in C$입니다. $x \in Y$이면 $S(x, y)$인 $y$가 없으므로 $x \notin C$입니다. (2)의 두 집합은 계산 가능 열거 집합이지만 여집합은 계산 가능 열거 집합이 아니어서 이 논법이 통하지 않습니다.
:::

:::check[K₌₀ 과 K₌₁ 을 각각 더 큰 집합으로 바꾸어도 분리되지 않는가?]
그렇습니다. $\mathrm{K}_{=0} \subseteq X'$, $\mathrm{K}_{=1} \subseteq Y'$이면 (4)의 (ii)를 $f(x) = x$로 써서 $X'$과 $Y'$이 결정가능 집합으로 분리되지 않는다는 것을 얻습니다. $X'$과 $Y'$이 서로소가 아니면 분리하는 집합이 없는 것은 당연하므로, 이 말은 $X' \cap Y' = \emptyset$일 때 새롭습니다.
:::
