---
title: 부분 재귀 함수와 재귀 함수
title_en: Partial Recursive Functions and Recursive Functions
aliases: [부분 재귀 함수, 재귀 함수, 일반 재귀 함수, 전역 재귀 함수, 계산 가능한 함수, partial recursive function, recursive function, general recursive function, total recursive function, mu-recursive function]
kind: definition
field: logic-foundations
msc: ["03D20"]
level: undergrad
summary: 기본 함수에서 시작해 부분함수의 합성, 원시 재귀, 최소화로 닫은 가장 작은 집합의 원소를 부분 재귀 함수라 하고, 전역인 부분 재귀 함수를 재귀 함수라 한다. 이 강의에서 '계산할 수 있는 함수'는 재귀 함수를 뜻한다. 원시 재귀 함수는 모두 재귀 함수이고, 원시 재귀 관계의 최소화는 부분 재귀 함수이며 증인이 늘 있으면 재귀 함수이다. 최소화를 정칙인 함수에만 쓰는 일반 재귀 함수도 모두 재귀 함수이다.
requires: [unbounded-minimization, partial-functions-of-several-variables, primitive-recursive-function, basic-primitive-recursive-functions, primitive-recursive-relation, closure-under-operations, string-of-symbols]
sources:
  - ref: open-logic-project-text
    loc: "Partial Recursive Functions 절, content/computability/recursive-functions/partial-functions.tex:98–115; Equivalent Definitions of Computably Enumerable Sets 절, Theorem thm:ce-equiv 의 증명, content/computability/computability-theory/equiv-ce-defs.tex:49–50"
    checked: original
    note: "출처는 부분 재귀 함수 전체를 '0, 다음 수, 사영을 포함하고 합성, 원시 재귀, 유계가 없는 찾기에 대해 닫힌 가장 작은 부분함수의 집합'으로 정의하고(98–103행), 재귀 함수를 '전역인 부분 재귀 함수'로 정의한다(108–112행). 재귀 함수를 '전역 재귀 함수'라고도 부른다고 적는다(114–115행). 이 항목의 정의는 이것을 원시 재귀 함수 항목과 같이 규칙에 대한 닫힘 Clo 로 적은 것이다. 출처의 0 은 1자리 함수이고 이 항목의 기본 함수 Zero 는 0자리 함수이다(원시 재귀 함수 항목과 같다). (4)–(6)은 이 항목이 닫힘의 귀납 원리와 앞 두 항목으로 증명했다. 예시 '어디서도 정의되지 않는 부분 재귀 함수'는 출처가 공집합을 어디서도 정의되지 않는 부분 계산 가능 함수(the partial computable function that is nowhere defined)의 치역으로 드는 곳(equiv-ce-defs.tex:49–50)과 같은 대상이다."
  - ref: open-logic-project-text
    loc: "General Recursive Functions 절, content/computability/recursive-functions/general-recursive-functions.tex:12–39"
    checked: original
    note: "출처는 정칙 함수에만 유계가 없는 찾기를 쓰는 일반 재귀 함수를 정의하고(12–27행), 일반 재귀 함수는 모두 전역이라는 것과 두 정의가 겉보기와 달리 같은 집합을 준다는 것을 적는다(29–39행). 이 항목의 (7)은 앞의 것, 곧 일반 재귀 함수가 재귀 함수라는 한 방향을 닫힘의 귀납 원리로 증명한 것이다. 반례 '정칙이 아닌 함수의 최소화가 전역인 경우'는 출처 29–36행이 재귀 함수의 정의에서는 도중에 부분 재귀 함수를 써도 되고 끝에 얻은 함수만 전역이면 된다고 적는 것과 같은 발상이다."
status: reviewed
added: 2026-12-17
review_note: "2026-12-17 자기 검토와 지휘자 확인. 계산표 증명을 지휘자가 통독했고 계산표 판정을 프로그램으로 대조"
updated: 2026-12-17
---

:::statement
$k$자리 부분함수, $\operatorname{PFun}$, 정의된다, 전역, 부분함수의 합성 $\operatorname{Comp}_n$과 원시 재귀 $\operatorname{Rec}$는 [[partial-functions-of-several-variables|여러 변수 부분함수의 합성과 원시 재귀]]의 것이고, 최소화 $\operatorname{Mn}$, $\mu y\, [\dots]$, 정칙은 [[unbounded-minimization|최소화]]의 것이다. 기본 함수 $\operatorname{Zero}$, $\operatorname{Succ}$, $\operatorname{Proj}^k_i$와 그 집합 $B_{\mathrm{PR}}$, $\operatorname{Fun}$, 원시 재귀 함수와 그 집합 $\operatorname{PR}$, 규칙의 집합 $R_{\mathrm{PR}}$은 [[primitive-recursive-function|원시 재귀 함수]]의 것이다. 규칙과 닫힘 $\operatorname{Clo}_R(B)$는 [[closure-under-operations|규칙에 대해 닫힌 가장 작은 부분집합]]의 것이고, $k$자리 관계와 원시 재귀 관계는 [[primitive-recursive-relation|원시 재귀 관계]]의 것이고, $\operatorname{Const}^n_c$, $\mathbin{\dot{-}}$은 [[basic-primitive-recursive-functions|덧셈, 곱셈, 거듭제곱, 잘린 뺄셈은 원시 재귀 함수이다]]의 것이다.

**부분 재귀 함수.** $\operatorname{PFun}$ 위의 규칙의 집합 $R_{\mathrm{P}}$를 다음 세 종류의 규칙 전체로 정한다.
- (합성 규칙) $k, n \ge 0$이고 $f$가 $k$자리, $g_1, \dots, g_k$가 $n$자리 부분함수일 때, 규칙 $(s, h)$. 여기서 $s = \langle f, g_1, \dots, g_k \rangle$이고 $h = \operatorname{Comp}_n(f, g_1, \dots, g_k)$이다.
- (재귀 규칙) $k \ge 0$이고 $f$가 $k$자리, $g$가 $(k+2)$자리 부분함수일 때, 규칙 $(\langle f, g \rangle, \operatorname{Rec}(f, g))$.
- (최소화 규칙) $k \ge 0$이고 $g$가 $(k+1)$자리 부분함수일 때, 규칙 $(\langle g \rangle, \operatorname{Mn}(g))$.

$\operatorname{P} = \operatorname{Clo}_{R_{\mathrm{P}}}(B_{\mathrm{PR}})$로 쓰고, 그 원소를 **부분 재귀 함수**(partial recursive function)라 한다. 전역인 부분 재귀 함수를 **재귀 함수**(recursive function)라 한다. 이 강의에서 함수가 **계산 가능하다**(computable)는 것은 재귀 함수라는 것으로 정의한다.

**일반 재귀 함수.** 정칙인 $(k+1)$자리 함수 $g$($k \ge 0$)마다의 규칙 $(\langle g \rangle, \operatorname{Mn}(g))$ 전체를 $R_{\mathrm{reg}}$로 쓰고, $\operatorname{GR} = \operatorname{Clo}_{R_{\mathrm{PR}} \cup R_{\mathrm{reg}}}(B_{\mathrm{PR}})$($\operatorname{PFun}$의 부분집합으로서의 닫힘)의 원소를 **일반 재귀 함수**(general recursive function)라 한다.

다음이 성립한다.

1. (닫혀 있다) $B_{\mathrm{PR}} \subseteq \operatorname{P} \subseteq \operatorname{PFun}$이다. $f$가 $k$자리, $g_1, \dots, g_k$가 $n$자리 부분 재귀 함수이면 $\operatorname{Comp}_n(f, g_1, \dots, g_k)$는 부분 재귀 함수이다. $f$가 $k$자리, $g$가 $(k+2)$자리 부분 재귀 함수이면 $\operatorname{Rec}(f, g)$는 부분 재귀 함수이다. $g$가 $(k+1)$자리 부분 재귀 함수이면 $\operatorname{Mn}(g)$는 부분 재귀 함수이다.
2. (부분 재귀 함수에 대한 귀납 원리) $T \subseteq \operatorname{PFun}$이 다음 네 조건을 만족하면 $\operatorname{P} \subseteq T$이다.
   - (a) $B_{\mathrm{PR}} \subseteq T$이다.
   - (b) $f$가 $k$자리, $g_1, \dots, g_k$가 $n$자리 부분함수이고 모두 $\operatorname{P} \cap T$의 원소이면 $\operatorname{Comp}_n(f, g_1, \dots, g_k) \in T$이다.
   - (c) $f$가 $k$자리, $g$가 $(k+2)$자리 부분함수이고 둘 다 $\operatorname{P} \cap T$의 원소이면 $\operatorname{Rec}(f, g) \in T$이다.
   - (d) $g$가 $(k+1)$자리 부분함수이고 $\operatorname{P} \cap T$의 원소이면 $\operatorname{Mn}(g) \in T$이다.
3. (거꾸로 읽기) 부분 재귀 함수 $h$는 기본 함수이거나, 부분 재귀 함수 $f$, $g_1, \dots, g_k$로 $h = \operatorname{Comp}_n(f, g_1, \dots, g_k)$이거나, 부분 재귀 함수 $f$, $g$로 $h = \operatorname{Rec}(f, g)$이거나, 부분 재귀 함수 $g$로 $h = \operatorname{Mn}(g)$이다(자리 수는 각 규칙의 것).
4. (원시 재귀 함수) $\operatorname{PR} \subseteq \operatorname{P}$이다. 곧 원시 재귀 함수는 모두 재귀 함수이다.
5. (인자 바꾸기와 재귀 함수의 합성) $f$가 $k$자리 부분 재귀 함수이고 $n \ge 0$이며 $a : \{1, \dots, k\} \to \{1, \dots, n\}$이 함수이면, $\langle x_{a(1)}, \dots, x_{a(k)} \rangle \in \operatorname{dom} f$인 $\langle x_1, \dots, x_n \rangle$ 전체에서 정의되고 거기서 값이 $f(x_{a(1)}, \dots, x_{a(k)})$인 $n$자리 부분함수는 부분 재귀 함수이다. $f$, $g_1, \dots, g_k$가 재귀 함수이면 $\operatorname{Comp}_n(f, g_1, \dots, g_k)$는 재귀 함수이다.
6. (원시 재귀 관계의 최소화) $R$이 원시 재귀인 $(k+1)$자리 관계이면, $\mu y\, [R(\vec{x}, y)]$가 정의되는 $\vec{x}$에서 그 값을 갖는 $k$자리 부분함수는 부분 재귀 함수이다. 길이 $k$인 모든 $\vec{x}$에서 $R(\vec{x}, y)$인 수 $y$가 있으면 이것은 재귀 함수이고, 그 값은 $R(\vec{x}, y)$인 가장 작은 $y$이다.
7. (일반 재귀 함수) $\operatorname{PR} \subseteq \operatorname{GR}$이고, 일반 재귀 함수는 모두 재귀 함수이다.
:::

:::english
$k$-place partial functions, $\operatorname{PFun}$, "defined", total, and the composition $\operatorname{Comp}_n$ and primitive recursion $\operatorname{Rec}$ of partial functions are as in "composition and primitive recursion of partial functions of several variables"; minimization $\operatorname{Mn}$, $\mu y\, [\dots]$ and "regular" are as in "unbounded minimization". The basic functions $\operatorname{Zero}$, $\operatorname{Succ}$, $\operatorname{Proj}^k_i$ and their set $B_{\mathrm{PR}}$, $\operatorname{Fun}$, primitive recursive functions and their set $\operatorname{PR}$, and the rule set $R_{\mathrm{PR}}$ are as in "primitive recursive function". Rules and closures $\operatorname{Clo}_R(B)$ are as in "the smallest subset closed under rules", $k$-place relations and primitive recursive relations are as in "primitive recursive relation", and $\operatorname{Const}^n_c$ and $\mathbin{\dot{-}}$ are as in "addition, multiplication, powers and truncated subtraction are primitive recursive".

**Partial recursive functions.** Let $R_{\mathrm{P}}$ be the set of rules on $\operatorname{PFun}$ of the following three kinds: (composition rule) for $k, n \ge 0$, a $k$-place $f$ and $n$-place $g_1, \dots, g_k$, the rule $(\langle f, g_1, \dots, g_k \rangle, \operatorname{Comp}_n(f, g_1, \dots, g_k))$; (recursion rule) for $k \ge 0$, a $k$-place $f$ and a $(k+2)$-place $g$, the rule $(\langle f, g \rangle, \operatorname{Rec}(f, g))$; (minimization rule) for $k \ge 0$ and a $(k+1)$-place $g$, the rule $(\langle g \rangle, \operatorname{Mn}(g))$. Write $\operatorname{P} = \operatorname{Clo}_{R_{\mathrm{P}}}(B_{\mathrm{PR}})$; its elements are the **partial recursive functions**. A total partial recursive function is a **recursive function**. In this course a function is called **computable** when it is a recursive function.

**General recursive functions.** Let $R_{\mathrm{reg}}$ be the set of rules $(\langle g \rangle, \operatorname{Mn}(g))$ for regular $(k+1)$-place functions $g$ ($k \ge 0$), and call the elements of $\operatorname{GR} = \operatorname{Clo}_{R_{\mathrm{PR}} \cup R_{\mathrm{reg}}}(B_{\mathrm{PR}})$ (the closure as a subset of $\operatorname{PFun}$) the **general recursive functions**.

The following hold.

1. (Closure) $B_{\mathrm{PR}} \subseteq \operatorname{P} \subseteq \operatorname{PFun}$. Partial recursive functions are closed under $\operatorname{Comp}_n$, $\operatorname{Rec}$ and $\operatorname{Mn}$ (with the arities of the rules).
2. (Induction on partial recursive functions) If $T \subseteq \operatorname{PFun}$ satisfies (a) $B_{\mathrm{PR}} \subseteq T$, (b) $\operatorname{Comp}_n(f, g_1, \dots, g_k) \in T$ whenever $f$ ($k$-place) and $g_1, \dots, g_k$ ($n$-place) are in $\operatorname{P} \cap T$, (c) $\operatorname{Rec}(f, g) \in T$ whenever $f$ ($k$-place) and $g$ ($(k+2)$-place) are in $\operatorname{P} \cap T$, and (d) $\operatorname{Mn}(g) \in T$ whenever a $(k+1)$-place $g$ is in $\operatorname{P} \cap T$, then $\operatorname{P} \subseteq T$.
3. (Reading backwards) A partial recursive function is a basic function, or $\operatorname{Comp}_n$, $\operatorname{Rec}$ or $\operatorname{Mn}$ of partial recursive functions (with the arities of the rules).
4. (Primitive recursive functions) $\operatorname{PR} \subseteq \operatorname{P}$; every primitive recursive function is a recursive function.
5. (Changing arguments; composing recursive functions) If $f$ is a $k$-place partial recursive function, $n \ge 0$ and $a : \{1, \dots, k\} \to \{1, \dots, n\}$ is a function, then the $n$-place partial function defined exactly at those $\langle x_1, \dots, x_n \rangle$ with $\langle x_{a(1)}, \dots, x_{a(k)} \rangle \in \operatorname{dom} f$, with value $f(x_{a(1)}, \dots, x_{a(k)})$, is partial recursive. If $f, g_1, \dots, g_k$ are recursive functions then so is $\operatorname{Comp}_n(f, g_1, \dots, g_k)$.
6. (Minimization of a primitive recursive relation) If $R$ is a primitive recursive $(k+1)$-place relation, the $k$-place partial function with value $\mu y\, [R(\vec{x}, y)]$ wherever this is defined is partial recursive. If for every $\vec{x}$ of length $k$ there is $y$ with $R(\vec{x}, y)$, it is a recursive function whose value is the least such $y$.
7. (General recursive functions) $\operatorname{PR} \subseteq \operatorname{GR}$, and every general recursive function is a recursive function.
:::

## 직관

원시 재귀 함수는 모두 전역이고, 계산할 때 몇 번 되풀이할지가 처음부터 정해져 있습니다. 최소화는 "조건이 맞을 때까지 찾는다"는, 몇 번 되풀이할지 미리 모르는 계산을 더합니다. 그 대가로 찾기가 끝나지 않는 입력이 생기므로 결과는 부분함수입니다. 부분 재귀 함수는 이 세 가지 만드는 법으로 얻는 부분함수 전체이고, 그 가운데 모든 입력에서 끝나는 것이 재귀 함수입니다.

재귀 함수를 만드는 중간 단계에 전역이 아닌 부분 재귀 함수가 끼어도 됩니다(반례 '정칙이 아닌 함수의 최소화가 전역인 경우'). 최소화를 처음부터 정칙인 함수, 곧 찾기가 늘 끝나는 함수에만 쓰도록 좁힌 것이 일반 재귀 함수이고, 이것은 재귀 함수의 일부입니다((7)). 거꾸로 재귀 함수가 모두 일반 재귀 함수라는 것은 이 정의만으로는 바로 나오지 않습니다.

이 강의는 "계산 가능하다"를 재귀 함수라는 것으로 **정의**합니다. 이 정의가 직관적인 "계산할 수 있다"를 잘 담는다는 생각은 단원 글에서 설명합니다.

## 성질의 증명

:::proof
[[closure-under-operations|규칙에 대해 닫힌 가장 작은 부분집합]]을 "Clo", [[primitive-recursive-function|원시 재귀 함수]]를 "PRF", [[partial-functions-of-several-variables|여러 변수 부분함수의 합성과 원시 재귀]]를 "부분함수", [[unbounded-minimization|최소화]]를 "최소화"로 줄여 번호를 인용한다. 부분함수의 (1)(ii)에 의해 $\operatorname{Fun} \subseteq \operatorname{PFun}$이므로 $B_{\mathrm{PR}} \subseteq \operatorname{PFun}$이고, $R_{\mathrm{P}}$, $R_{\mathrm{PR}}$, $R_{\mathrm{reg}}$의 규칙은 모두 $\operatorname{PFun}^* \times \operatorname{PFun}$의 원소이다(부분함수의 (2), (3), 최소화의 (1)).

**(1)** $B_{\mathrm{PR}} \subseteq \operatorname{P} \subseteq \operatorname{PFun}$은 Clo의 (1)이고, 나머지는 Clo의 (2)를 세 종류의 규칙에 쓴 것이다($\langle f, g_1, \dots, g_k \rangle \in \operatorname{P}^*$).

**(2)** Clo의 (4)에서 조건 (b)를 규칙의 종류마다 나눈 것이다. 전제의 기호열 $s$가 $(\operatorname{P} \cap T)^*$에 드는 것은 $s$에 나오는 함수가 모두 $\operatorname{P} \cap T$에 드는 것이다.

**(3)** Clo의 (5)이다.

**(4)** $T = \operatorname{P} \cap \operatorname{Fun}$에 PRF의 (5)를 쓴다. (a) 기본 함수는 (1)에 의해 $\operatorname{P}$에 들고 $\operatorname{Fun}$의 원소이다. (b) $f$, $g_1, \dots, g_k$가 $\operatorname{PR} \cap T$의 원소이면 모두 전역이므로 부분함수의 (4)에 의해 PRF의 합성은 부분함수의 합성 $\operatorname{Comp}_n(f, g_1, \dots, g_k)$와 같고, 이것은 (1)에 의해 $\operatorname{P}$에 들며 전역이다. (c) 같은 방법으로 PRF의 $\operatorname{Rec}(f, g)$는 부분함수의 $\operatorname{Rec}(f, g)$와 같고 $T$에 든다. 따라서 $\operatorname{PR} \subseteq T \subseteq \operatorname{P}$이고, 원시 재귀 함수는 전역이므로 재귀 함수이다.

**(5)** $h = \operatorname{Comp}_n(f, \operatorname{Proj}^n_{a(1)}, \dots, \operatorname{Proj}^n_{a(k)})$로 두자. 사영은 전역이므로 부분함수의 합성의 정의에 의해 $h$의 정의역은 $\langle x_{a(1)}, \dots, x_{a(k)} \rangle \in \operatorname{dom} f$인 $\langle x_1, \dots, x_n \rangle$ 전체이고 값은 $f(x_{a(1)}, \dots, x_{a(k)})$이다($k = 0$이면 $h$는 $\varepsilon \in \operatorname{dom} f$일 때 값이 늘 $f(\varepsilon)$인 전역 함수이고 아니면 $\emptyset$이다). 사영은 기본 함수이므로 (1)에 의해 $h$는 부분 재귀 함수이다. 둘째 문장: (1)에 의해 $\operatorname{Comp}_n(f, g_1, \dots, g_k)$는 부분 재귀 함수이고, 부분함수의 (4)에 의해 전역이다.

**(6)** [[primitive-recursive-relation|원시 재귀 관계]]의 정의에 의해 $\chi_R$은 원시 재귀 함수이고, $\mathbin{\dot{-}}$과 $\operatorname{Const}^{k+1}_1$은 [[basic-primitive-recursive-functions|덧셈, 곱셈, 거듭제곱, 잘린 뺄셈은 원시 재귀 함수이다]]의 (5), (1)에 의해 원시 재귀 함수이다. (4)와 (1)에 의해 $\operatorname{Comp}_{k+1}(\mathbin{\dot{-}}, \operatorname{Const}^{k+1}_1, \chi_R)$와 그 최소화는 부분 재귀 함수이고, 최소화의 정의에 의해 그 최소화가 말한 $k$자리 부분함수이다. 모든 $\vec{x}$에 증인이 있으면 최소화의 (3)에 의해 이 부분함수는 모든 $\vec{x}$에서 정의되어 값이 가장 작은 증인이다.

**(7)** 먼저 $T = \operatorname{GR} \cap \operatorname{Fun}$에 PRF의 (5)를 쓴다. 기본 함수는 Clo의 (1)에 의해 $\operatorname{GR}$에 든다. $f$, $g_1, \dots, g_k$가 $\operatorname{PR} \cap T$의 원소이면 전제가 $\langle f, g_1, \dots, g_k \rangle$이고 결론이 $\operatorname{Comp}_n(f, g_1, \dots, g_k)$인 규칙이 $R_{\mathrm{PR}}$의 원소이므로 Clo의 (2)에 의해 그 결론은 $\operatorname{GR}$에 들고 전역이다. $\operatorname{Rec}$도 같다. 따라서 $\operatorname{PR} \subseteq T \subseteq \operatorname{GR}$이다. 다음으로 $T = \operatorname{P} \cap \operatorname{Fun}$에 Clo의 (4)를 $\operatorname{GR}$에 대해 쓴다. (a)는 (4)의 증명과 같다. 규칙 $(s, y) \in R_{\mathrm{PR}}$이고 $s$에 나오는 함수가 $T$에 들면, (4)의 증명의 (b), (c)와 같이 $y \in T$이다. 규칙 $(\langle g \rangle, \operatorname{Mn}(g)) \in R_{\mathrm{reg}}$이고 $g \in T$이면 (1)에 의해 $\operatorname{Mn}(g) \in \operatorname{P}$이고, $g$가 정칙이므로 최소화의 (4)에 의해 전역이다. 따라서 $\operatorname{GR} \subseteq T$이다.
:::

## 예시와 반례

:::example[어디서도 정의되지 않는 부분 재귀 함수]
$\operatorname{Succ}$는 $1$자리 기본 함수이고 모든 $y$에서 $\operatorname{Succ}(y) = y + 1 \ne 0$이므로 [[unbounded-minimization|최소화]]의 (2)에 의해 $0$자리 부분함수 $\operatorname{Mn}(\operatorname{Succ})$는 $\varepsilon$에서 정의되지 않습니다. 곧 $\operatorname{Mn}(\operatorname{Succ}) = \emptyset$이고, (1)에 의해 $\emptyset$은 부분 재귀 함수입니다. $\emptyset$은 모든 $k$에서 $k$자리 부분함수이므로 몇 자리로 읽어도 부분 재귀 함수이지만, 전역이 아니므로 재귀 함수는 아닙니다.
:::

:::example[완전제곱의 제곱근]
$R(x, y)$를 "$y \cdot y = x$"인 $2$자리 관계라 하면 원시 재귀 관계입니다(곱셈과 같음의 대입). (6)에 의해 $x$가 완전제곱수일 때 $\sqrt{x}$를 값으로 갖고 그 밖에서는 정의되지 않는 $1$자리 부분함수는 부분 재귀 함수입니다. "$y \cdot y \ge x$"로 바꾸면 모든 $x$에 증인 $y = x$가 있으므로, 값이 $\sqrt{x}$ 이상인 가장 작은 정수인 $1$자리 재귀 함수를 얻습니다.
:::

:::counterexample[정칙이 아닌 함수의 최소화가 전역인 경우]
$\emptyset$을 $3$자리 부분함수로 읽고 $g = \operatorname{Rec}(\operatorname{Const}^1_0, \emptyset)$이라 합시다. $g(x, 0) = 0$이고, $\emptyset$이 어디서도 정의되지 않으므로 $g$는 $y \ge 1$인 $\langle x, y \rangle$에서 정의되지 않습니다. $g$는 부분 재귀 함수이고($\operatorname{Const}^1_0$은 (4)에 의해, $\emptyset$은 앞의 예에 의해 부분 재귀 함수이므로 (1)) 전역이 아니므로 정칙이 아닙니다. 그런데 모든 $x$에서 $0$이 영점 후보이므로 $\operatorname{Mn}(g)$는 값이 늘 $0$인 $1$자리 재귀 함수입니다. 그래서 "최소화의 결과가 재귀 함수이면 최소화한 함수는 정칙이다"는 거짓이고, 재귀 함수를 만드는 중간에 전역이 아닌 부분 재귀 함수가 끼어도 됩니다.
:::

## 확인 질문

:::check[$\operatorname{P}$의 원소가 $\operatorname{Fun}$에 드는 것은 언제인가?]
$\operatorname{Fun}$은 전역 부분함수 전체이므로(부분함수의 (1)(ii)), 부분 재귀 함수가 $\operatorname{Fun}$에 드는 것은 정확히 재귀 함수일 때입니다. 곧 재귀 함수 전체는 $\operatorname{P} \cap \operatorname{Fun}$입니다.
:::

:::check[(6)에서 $R$이 원시 재귀가 아니라 아무 관계이면?]
증명은 $\chi_R$이 부분 재귀 함수라는 것만 씁니다. 그러니 $\chi_R$이 재귀 함수인 관계 $R$이면 (6)의 결론이 그대로 성립합니다. $\chi_R$이 재귀 함수가 아닌 관계에서는 이 증명이 쓰이지 않습니다.
:::
