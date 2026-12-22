---
title: 산술 위계의 보편 관계
title_en: Universal Relations in the Arithmetical Hierarchy
aliases: [보편 Σ⁰ₙ-관계, 산술 위계의 열거 정리, universal Sigma-n relation, enumeration theorem for the arithmetical hierarchy]
kind: theorem
field: logic-foundations
msc: ["03D55"]
level: undergrad
proof: full
summary: n 이 1 이상이면, 인자가 하나 더 많은 Σ⁰ₙ-관계 V 하나가 있어 k자리 Σ⁰ₙ-관계를 모두 담는다. 곧 k자리 관계가 Σ⁰ₙ 인 것은 정확히 V 의 첫 인자에 어떤 수 e 를 넣은 것일 때이다. Π⁰ₙ-관계는 그 여집합이 모두 담는다. n = 0, 곧 재귀 관계에는 이런 관계가 없다.
requires: [arithmetical-hierarchy, partial-functions-of-several-variables, primitive-recursive-relation, kleene-t-predicate, halting-problem, closure-of-the-arithmetical-hierarchy, first-level-of-the-arithmetical-hierarchy, power-set, string-of-symbols, recursion-theorem, decidable-set-and-relation, basic-primitive-recursive-functions, primitive-recursive-function, kleene-normal-form-theorem, no-universal-recursive-relation, notation-for-partial-recursive-functions, code-of-finite-sequence]
sources:
  - ref: sep-recursive-functions
    loc: "3.6.1절 The arithmetical hierarchy, Theorem 3.9, Proposition 3.9 와 Theorem 3.10 의 앞뒤"
    checked: original
    note: "Theorem 3.9(출처는 클리니 1943년의 것이라고 적는다)는 k마다 보편 Σ⁰₁-논리식 σ_{k,1}(x, y⃗) 이 있다는 것이고, 이 항목의 n = 1 에 해당한다. 출처의 Proposition 3.9 는 그것을 T 관계로 읽은 꼴이다. 일반의 n 에 대해 출처는 Theorem 3.10 뒤에서, Σ⁰ₙ-논리식의 참을 정의하는 Σ⁰ₙ-논리식 σ_{k,n}(x, y⃗) 이 있다고 괴델 수로 적고 증명은 다른 책에 맡긴다. 이 항목은 논리식과 괴델 수 대신 클리니의 T 관계로 만든 관계에서 시작하고, 한 단 올릴 때마다 여집합을 잡고 '어떤 y' 를 붙인다."
status: reviewed
review_note: "2026-12-22 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-22
added: 2026-12-22
---

:::statement
$\Sigma^0_n(k)$, $\Pi^0_n(k)$, $\exists y\, R(\vec{x}, y)$, $\Sigma^0_n$-집합은 [[arithmetical-hierarchy|산술 위계]]의 것이고, $W_k$는 [[partial-functions-of-several-variables|여러 변수 부분함수의 합성과 원시 재귀]]의 것이며, $k$자리 관계는 [[primitive-recursive-relation|원시 재귀 관계]]의 것이다. $\mathrm{T}_k$는 [[kleene-t-predicate|클리니의 T 관계]]의 것이고, 정지 관계 $\mathrm{H}$와 정지 집합 $\mathrm{K}$는 [[halting-problem|정지 문제]]의 것이다. 아래에서 $n \ge 1$, $k \ge 0$은 정수이고 $e$는 수이다.

**보편 관계.** $(k+1)$자리 관계 $\mathrm{V}^n_k$를 모든 $k$에 대해 한꺼번에, $n$에 대한 재귀로 다음과 같이 정한다. $\vec{x} \in W_k$일 때
- $\mathrm{V}^1_k(e, \vec{x})$인 것은 정확히 $\mathrm{T}_k(e, \vec{x}, s)$인 수 $s$가 있을 때이다.
- $\mathrm{V}^{n+1}_k(e, \vec{x})$인 것은 정확히 $\mathrm{V}^n_{k+1}(e, \vec{x}, y)$가 아닌 수 $y$가 있을 때이다.

$\mathrm{V}^n_k$를 $k$자리 $\Sigma^0_n$-관계의 **보편 관계**(universal relation)라 한다. 위 첨자 $n$은 거듭제곱이 아니다.

다음이 성립한다.

1. (단) $\mathrm{V}^n_k \in \Sigma^0_n(k+1)$이다.
2. (보편성) $k$자리 관계 $R$이 $\Sigma^0_n(k)$의 원소인 것은 정확히 수 $e$가 있어 모든 $\vec{x} \in W_k$에서 "$R(\vec{x})$인 것은 정확히 $\mathrm{V}^n_k(e, \vec{x})$일 때"가 성립할 때이다. 특히 $A \subseteq \mathbb{Z}_{\ge 0}$가 $\Sigma^0_n$-집합인 것은 정확히 어떤 수 $e$로 $A = \{x : \mathrm{V}^n_1(e, x)\}$일 때이다.
3. ($\Pi$ 쪽) $W_{k+1} - \mathrm{V}^n_k \in \Pi^0_n(k+1)$이고, $k$자리 관계 $R$이 $\Pi^0_n(k)$의 원소인 것은 정확히 수 $e$가 있어 모든 $\vec{x} \in W_k$에서 "$R(\vec{x})$인 것은 정확히 $\mathrm{V}^n_k(e, \vec{x})$가 아닐 때"가 성립할 때이다.
4. (정지 관계) $\mathrm{V}^1_1 = \mathrm{H}$이고, $\mathrm{V}^1_1(e, e)$인 것은 정확히 $e \in \mathrm{K}$일 때이다.
:::

:::english
Let $n \ge 1$ and $k \ge 0$.

**Universal relations.** Define $(k+1)$-place relations $\mathrm{V}^n_k$, for all $k$ at once, by recursion on $n$: $\mathrm{V}^1_k(e, \vec{x})$ holds iff $\mathrm{T}_k(e, \vec{x}, s)$ for some $s$, and $\mathrm{V}^{n+1}_k(e, \vec{x})$ holds iff there is a number $y$ such that $\mathrm{V}^n_{k+1}(e, \vec{x}, y)$ does not hold.

1. $\mathrm{V}^n_k \in \Sigma^0_n(k+1)$.
2. (Universality) A $k$-place relation $R$ is in $\Sigma^0_n(k)$ iff there is a number $e$ such that, for all $\vec{x}$, $R(\vec{x})$ iff $\mathrm{V}^n_k(e, \vec{x})$. In particular the $\Sigma^0_n$-sets are exactly the sets $\{x : \mathrm{V}^n_1(e, x)\}$.
3. The complement of $\mathrm{V}^n_k$ is in $\Pi^0_n(k+1)$, and $R \in \Pi^0_n(k)$ iff for some $e$, for all $\vec{x}$, $R(\vec{x})$ holds iff $\mathrm{V}^n_k(e, \vec{x})$ fails.
4. $\mathrm{V}^1_1$ is the halting relation $\mathrm{H}$, and $\mathrm{V}^1_1(e, e)$ iff $e \in \mathrm{K}$.
:::

## 직관

첫째 단에서는 수 $e$ 하나가 부분 재귀 함수 하나를 정하고, 그 정의역이 $\Sigma^0_1$-관계 하나입니다. 그래서 $e$를 바꾸면 $\Sigma^0_1$-관계가 모두 나옵니다. 둘째 단의 관계는 "이런 $y$가 있어 $\Pi^0_1$이다", 곧 "이런 $y$가 있어 $\Sigma^0_1$이 아니다"입니다. 가운데 놓인 $\Sigma^0_1$-관계를 $e$로 정하면 둘째 단의 관계도 $e$로 정해집니다. 이것을 되풀이하면 모든 단에서 수 하나가 관계 하나를 정합니다.

이 표를 갖고 있으면 대각선 논법을 쓸 수 있습니다. $\mathrm{V}^n_1(x, x)$의 답을 뒤집은 집합은 표의 어느 줄과도 다르므로 $\Sigma^0_n$이 아닙니다. 재귀 관계에는 이런 표가 재귀 관계로는 없습니다. 있으면 뒤집은 집합이 다시 재귀 관계가 되어 표에 들어야 하기 때문입니다. $\Sigma^0_n$에서는 뒤집으면 $\Pi^0_n$으로 옮겨 가므로 모순이 생기지 않습니다.

## 증명

:::idea
$n$에 대한 귀납이고, 모든 $k$를 한꺼번에 다룬다. $n = 1$은 클리니 표준형 정리에서 나온 첫째 단의 사실이고, 한 단 올릴 때는 $\Pi^0_n$-관계의 여집합에 귀납 가정을 쓴다.
:::

:::hint[한 단 올리기]
$R \in \Sigma^0_{n+1}(k)$이면 $R$은 어떤 $S \in \Pi^0_n(k+1)$의 $\exists y\, S(\vec{x}, y)$이다. $S$의 여집합에 $k + 1$자리의 귀납 가정을 쓴다.
:::

:::proof
[[arithmetical-hierarchy|산술 위계]]를 "AH", [[closure-of-the-arithmetical-hierarchy|산술 위계가 닫혀 있는 연산]]을 "CL", [[first-level-of-the-arithmetical-hierarchy|산술 위계의 첫째 단]]을 "FL"로 줄여 번호를 인용한다.

**정의가 뜻을 갖는다.** $X$를 $\mathbb{Z}_{\ge 0}$에서 $\mathscr{P}((\mathbb{Z}_{\ge 0})^*)$로의 함수 전체의 집합이라 하자([[power-set]], [[string-of-symbols|기호열]]). $a \in X$를 $a(k) = \{\langle e \rangle \frown \vec{x} : \vec{x} \in W_k \text{이고 } \mathrm{T}_k(e, \vec{x}, s) \text{인 } s \text{가 있다}\}$로 두고, $n \in \mathbb{N}$과 $F \in X$에서 $g(n, F) = F'$을, $F'(k)$가 $\langle e \rangle \frown \vec{x} \frown \langle y \rangle \notin F(k+1)$인 $y$가 있는 $\langle e \rangle \frown \vec{x}$($\vec{x} \in W_k$) 전체인 함수로 정한다. [[recursion-theorem|재귀 정리]]로 얻는 $u : \mathbb{N} \to X$에서 $\mathrm{V}^n_k = u(n)(k)$이다. 이것이 $W_{k+1}$의 부분집합이라는 것은 $a$와 $F'$의 정의에서 바로 나온다.

**(1)** $n$에 대한 귀납으로 모든 $k$에 대해 보인다. $\mathrm{T}_k$는 클리니의 T 관계의 (1)에 의해 원시 재귀 관계이고 [[decidable-set-and-relation|재귀 관계와 결정가능 집합]]의 (1)에 의해 재귀 관계이므로 $\mathrm{V}^1_k \in \Sigma^0_1(k+1)$이다. $\mathrm{V}^n_{k+1} \in \Sigma^0_n(k+2)$이면 AH의 (3)에 의해 그 여집합은 $\Pi^0_n(k+2)$의 원소이고, $\mathrm{V}^{n+1}_k$는 이 여집합에서 마지막 자리를 "어떤 $y$"로 없앤 것이므로 $\Sigma^0_{n+1}(k+1)$의 원소이다.

**(2)** 수 $e$가 주어지면 $\mathrm{V}^n_k(e, \vec{x})$인 $\vec{x} \in W_k$ 전체는 $\mathrm{V}^n_k$에 상수함수 $\operatorname{Const}^k_e$([[basic-primitive-recursive-functions|덧셈, 곱셈, 거듭제곱, 잘린 뺄셈은 원시 재귀 함수이다]]의 (1))와 사영 $\operatorname{Proj}^k_1, \dots, \operatorname{Proj}^k_k$([[primitive-recursive-function|원시 재귀 함수]])를 넣은 것이다. (1)과 CL의 (1)에 의해 이것은 $\Sigma^0_n(k)$의 원소이다.

거꾸로 $R \in \Sigma^0_n(k)$이면 그런 $e$가 있음을 $n$에 대한 귀납으로 모든 $k$에 대해 보인다. $n = 1$이면 FL의 (3)이다. $n$에서 성립한다고 하고 $R \in \Sigma^0_{n+1}(k)$라 하자. $S \in \Pi^0_n(k+1)$이 있어 $R$은 $\exists y\, S(\vec{x}, y)$이다. AH의 (3)에 의해 $W_{k+1} - S \in \Sigma^0_n(k+1)$이므로 귀납 가정에 의해 수 $e$가 있어, 모든 $\vec{x} \in W_k$와 $y$에서 $S(\vec{x}, y)$가 아닌 것은 정확히 $\mathrm{V}^n_{k+1}(e, \vec{x}, y)$일 때이다. 그러면 $R(\vec{x})$인 것은 정확히 $\mathrm{V}^n_{k+1}(e, \vec{x}, y)$가 아닌 $y$가 있을 때, 곧 $\mathrm{V}^{n+1}_k(e, \vec{x})$일 때이다. 마지막 문장은 $R = \{\langle x \rangle : x \in A\}$에 쓴 것이다.

**(3)** 앞부분은 (1)과 AH의 (3)이다. AH의 (3)에 의해 $R \in \Pi^0_n(k)$인 것은 정확히 $W_k - R \in \Sigma^0_n(k)$일 때이므로, 뒷부분은 $W_k - R$에 (2)를 쓴 것이다.

**(4)** 정지 문제의 (1)에 의해 $\mathrm{H}(e, x)$인 것은 정확히 $\mathrm{T}_1(e, x, s)$인 $s$가 있을 때이고, 이것은 $\mathrm{V}^1_1(e, x)$의 정의이다. $\mathrm{K}$의 정의에 의해 $\mathrm{H}(e, e)$인 것은 정확히 $e \in \mathrm{K}$일 때이다.
:::

## 예시와 반례

:::example[둘째 단과 셋째 단을 풀어 쓰기]
정의를 풀면 $\mathrm{V}^2_k(e, \vec{x})$는 "어떤 $y$가 있어 모든 $s$에서 $\mathrm{T}_{k+1}(e, \vec{x}, y, s)$가 아니다"입니다. $\mathrm{V}^3_k(e, \vec{x})$는 "어떤 $y$가 있어 $\mathrm{V}^2_{k+1}(e, \vec{x}, y)$가 아니다", 곧 "어떤 $y$가 있어 모든 $z$마다 $\mathrm{T}_{k+2}(e, \vec{x}, y, z, s)$인 $s$가 있다"입니다. 단이 하나 오를 때마다 $\mathrm{T}$의 자리가 하나 늘고, 맨 안쪽의 $\mathrm{T}$는 부정된 것과 부정되지 않은 것이 번갈아 나옵니다.
:::

:::example[둘째 단의 줄 하나]
$\operatorname{add}$는 $x + y$를 값으로 갖는 $2$자리 재귀 함수이므로 전역이고, [[kleene-normal-form-theorem|클리니 표준형 정리]]의 (3)에 의해 $\operatorname{add} = \llbracket e \rrbracket_2$인 $e$가 있습니다. 이 $e$에서 $\mathrm{V}^1_2(e, x, y)$는 늘 참이고, 그래서 $\mathrm{V}^2_1(e, x)$는 모든 $x$에서 거짓입니다. 곧 이 $e$가 둘째 단에서 정하는 $\Sigma^0_2$-집합은 $\emptyset$입니다. 같은 수 $e$라도 몇 단의 표에서 읽는지, 몇 자리로 읽는지에 따라 다른 관계를 정합니다.
:::

:::counterexample[$n = 0$이면 보편인 것이 없다]
$2$자리 재귀 관계 $V$가 있어 모든 결정가능 집합 $A$를 어떤 $e$로 $A = \{x : V(e, x)\}$로 쓸 수 있다고 하면, $V$는 보편 재귀 관계입니다. [[no-universal-recursive-relation|보편 재귀 관계는 없다]]의 (2)에 의해 그런 $V$는 없습니다. 그래서 정의는 $n = 1$에서 시작합니다.
:::

## 확인 질문

:::check[$e = 0$이면 $\mathrm{V}^n_k(0, \vec{x})$는 어떤 관계인가?]
[[notation-for-partial-recursive-functions|부분 재귀 함수의 표기]]의 (1)에 의해 표기는 모두 길이가 $1$ 이상인 유한열의 부호이고, [[code-of-finite-sequence|유한열의 부호]]의 (1)에 의해 그런 부호는 $0$이 아닙니다. 그래서 $0$은 표기가 아니고, [[kleene-t-predicate|클리니의 T 관계]]의 (3)에 의해 $\mathrm{T}_k(0, \vec{x}, s)$인 것은 없습니다. 따라서 $\mathrm{V}^1_k(0, \vec{x})$는 늘 거짓이고, $\mathrm{V}^2_k(0, \vec{x})$는 늘 참이고, $\mathrm{V}^3_k(0, \vec{x})$는 다시 늘 거짓입니다. $n$이 홀수이면 $\emptyset$, 짝수이면 $W_k$를 정합니다.
:::

:::check[(2)의 $e$는 하나뿐인가?]
아닙니다. $n = 1$이면 [[kleene-normal-form-theorem|클리니 표준형 정리]]의 (4)에 의해, 같은 부분함수를 정하는 수가 하나 있으면 얼마든지 큰 것도 있습니다. $n = 1$에서 $k + 1$자리의 같은 관계를 정하는 두 수는 정의에 의해 $n = 2$에서 $k$자리의 같은 관계를 정하고, 이렇게 단을 올려도 마찬가지입니다. (2)는 그런 $e$가 적어도 하나 있다고만 말합니다.
:::
