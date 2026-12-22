---
title: 산술 위계와 산술의 논리식
title_en: The Arithmetical Hierarchy and Formulas of Arithmetic
aliases: [Σ⁰ₙ-관계와 Σₙ 논리식, 위계와 논리식의 일치, Δ₀ 논리식이 정하는 관계, Sigma^0_n relations are Sigma_n definable, Delta_0 definable relations are primitive recursive]
kind: theorem
field: logic-foundations
msc: ["03D55", "03F30"]
level: undergrad
proof: full
summary: n 이 1 이상일 때 관계가 Σ⁰ₙ-관계인 것은 정확히 표준 모형에서 Σₙ 논리식이 정하는 관계일 때이고, Π 도 같다. 관계로 정의한 위계와 논리식으로 정의한 위계가 일치한다는 정리이다. 그 바탕으로 항의 값이 원시 재귀 함수이고 Δ₀ 논리식이 정하는 관계가 원시 재귀 관계임을 증명한다. n = 0 에서는 한쪽만 성립한다.
requires: [sigma-n-formulas, bounded-graph-formulas, arithmetical-hierarchy, bounded-quantifier-and-sigma1-formulas, structure-for-a-language, free-variables-and-sentences, primitive-recursive-function, primitive-recursive-relation, basic-primitive-recursive-functions, partial-functions-of-several-variables, definable-relation-in-standard-model, decidable-set-and-relation, satisfaction-in-a-structure, term-and-first-order-formula, first-order-language, mathematical-induction, primitive-recursive-functions-are-enumerable-not-exhaustive, closure-of-the-arithmetical-hierarchy]
sources:
  - ref: sep-recursive-functions
    loc: "3.6.1절 The arithmetical hierarchy, Definition 3.14–Theorem 3.10"
    checked: original
    note: "출처는 산술 위계를 처음부터 논리식의 부류로 정의하고(Definition 3.14, 3.15), n = 1 에서 그것이 계산 가능 열거 관계와 계산 가능한 관계를 준다는 것을 Proposition 3.8 로 진술한다. 증명은 줄거리로 적고 자세한 것은 다른 책에 맡긴다. 이 항목은 관계로 정의한 위계와 논리식의 위계가 모든 n ≥ 1 에서 같다는 것을 보이므로, 이 정리를 거치면 두 정의가 같은 관계를 준다. 출처의 Σ⁰ₙ 논리식은 양화사 하나의 자리에 여러 변수의 묶음(빈 묶음도 허락한다)을 두고, 이 사이트의 Σₙ 논리식은 변수 하나씩만 둔다. (3)에 해당하는 것(Δ⁰₀ 로 정의되는 관계는 모두 원시 재귀 관계이다)은 출처가 Theorem 3.9 뒤에서 2.1.2절의 관찰로 충분하다고만 말한다."
status: reviewed
review_note: "2026-12-22 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-22
added: 2026-12-22
---

:::statement
$L_A$와 $\mathfrak{N}$은 [[structure-for-a-language|L-구조]]의 (4)의 것이고, $\operatorname{FV}$는 [[free-variables-and-sentences|자유롭게 나오는 변수와 문장]]의 것이며, Δ₀ 논리식은 [[bounded-quantifier-and-sigma1-formulas|유계 양화사와 Δ₀·Σ₁ 논리식]]의 것이다. Σₙ, Πₙ 논리식, 항의 값 $t[\vec{n}/\vec{w}]$, 논리식 $A$가 열 $\vec{w}$에서 정하는 관계 $A^{\vec{w}}$는 [[sigma-n-formulas|Σₙ 논리식과 Πₙ 논리식]]의 것이다. $\Sigma^0_n(k)$, $\Pi^0_n(k)$는 [[arithmetical-hierarchy|산술 위계]]의 것이고, $W_k$는 [[partial-functions-of-several-variables|여러 변수 부분함수의 합성과 원시 재귀]]의 것이다. $k$자리 원시 재귀 함수와 원시 재귀 관계는 [[primitive-recursive-function|원시 재귀 함수]]와 [[primitive-recursive-relation|원시 재귀 관계]]의 것이고, $\mathfrak{N}$에서 정의한다는 것은 [[definable-relation-in-standard-model|𝔑 에서 정의가능한 관계]]의 것이다. 아래에서 $k \ge 0$은 정수이고, 열 $\vec{w} = \langle w_1, \dots, w_k \rangle$은 서로 다른 변수의 열이며, "$\vec{w}$의 변수"는 $w_1, \dots, w_k$이다.

다음이 성립한다.

1. (묶인 변수 비켜 놓기) $A$가 자유변수가 모두 $\vec{w}$의 변수인 $L_A$-논리식이고 $v$가 $v \notin \operatorname{FV}(A)$인 변수라 하자. 그러면 $A$의 자유변수를 모두 갖고 $v$를 갖지 않는, 서로 다른 $k$개 변수의 열 $\vec{w}'$으로 $A^{\vec{w}} = A^{\vec{w}'}$인 것이 있다.
2. (항의 값) $t$가 자유변수가 모두 $\vec{w}$의 변수인 $L_A$-항이면, $\vec{n} \in W_k$에서 값이 $t[\vec{n}/\vec{w}]$인 $k$자리 함수는 원시 재귀 함수이다.
3. (Δ₀ 논리식) $A$가 자유변수가 모두 $\vec{w}$의 변수인 Δ₀ 논리식이면 $A^{\vec{w}}$는 $k$자리 원시 재귀 관계이고, 따라서 재귀 관계이다.
4. (위계와 논리식) $n \ge 1$이고 $R$이 $k$자리 관계라 하자. 다음은 서로 동치이다.
   - (i) $R \in \Sigma^0_n(k)$이다.
   - (ii) 서로 다른 $k$개 변수의 **모든** 열 $\vec{w}$마다, 자유변수가 모두 $\vec{w}$의 변수이고 $A^{\vec{w}} = R$인 Σₙ 논리식 $A$가 있다.
   - (iii) 서로 다른 $k$개 변수의 **어떤** 열 $\vec{w}$와, 자유변수가 모두 $\vec{w}$의 변수인 Σₙ 논리식 $A$로 $A^{\vec{w}} = R$이다.
   - (iv) $R$을 $\mathfrak{N}$에서 정의하는 Σₙ 논리식이 있다.

   $\Sigma$를 모두 $\Pi$로 바꾸어도 같다.
5. (수의 집합) $n \ge 1$일 때 $X \subseteq \mathbb{Z}_{\ge 0}$가 $\Sigma^0_n$-집합인 것은 정확히 $X$를 $\mathfrak{N}$에서 정의하는 Σₙ 논리식이 있을 때이고, $\Pi^0_n$-집합인 것은 정확히 $X$를 $\mathfrak{N}$에서 정의하는 Πₙ 논리식이 있을 때이다.
:::

:::english
Let $\vec{w} = \langle w_1, \dots, w_k \rangle$ be a list of distinct variables, $k \ge 0$, and let $A^{\vec{w}}$ be the relation determined by $A$ along $\vec{w}$ in $\mathfrak{N}$.

1. If the free variables of the $L_A$-formula $A$ are in $\vec{w}$ and $v \notin \operatorname{FV}(A)$, there is a list $\vec{w}'$ of $k$ distinct variables that contains all free variables of $A$ but not $v$, with $A^{\vec{w}} = A^{\vec{w}'}$.
2. If the variables of the $L_A$-term $t$ are in $\vec{w}$, then the $k$-place function with value $t[\vec{n}/\vec{w}]$ at $\vec{n}$ is primitive recursive.
3. If $A$ is a $\Delta_0$-formula whose free variables are in $\vec{w}$, then $A^{\vec{w}}$ is a primitive recursive relation, hence recursive.
4. For $n \ge 1$ and a $k$-place relation $R$ the following are equivalent: (i) $R \in \Sigma^0_n(k)$; (ii) for **every** list $\vec{w}$ of $k$ distinct variables, $R = A^{\vec{w}}$ for some $\Sigma_n$-formula $A$ with free variables in $\vec{w}$; (iii) the same for **some** list $\vec{w}$; (iv) some $\Sigma_n$-formula defines $R$ in $\mathfrak{N}$. The same holds with $\Pi$ in place of $\Sigma$ throughout.
5. For $n \ge 1$, a set $X \subseteq \mathbb{Z}_{\ge 0}$ is a $\Sigma^0_n$-set iff some $\Sigma_n$-formula defines it in $\mathfrak{N}$, and a $\Pi^0_n$-set iff some $\Pi_n$-formula does.
:::

## 직관

산술 위계는 "재귀 관계에 한정 기호를 몇 번 번갈아 붙이는가"를 재고, Σₙ 논리식은 "Δ₀ 논리식에 양화사를 몇 번 번갈아 붙이는가"를 잽니다. 붙이는 방법은 똑같고 출발점만 다릅니다. Δ₀ 논리식이 정하는 관계는 모두 재귀 관계이지만, 재귀 관계가 모두 Δ₀ 논리식으로 정해지는 것은 아닙니다. 그런데도 한 번 붙이고 나면 둘이 같아집니다. 재귀 관계에 "어떤 $y$"를 붙인 것은 Δ₀ 논리식에 $\exists$ 하나를 붙인 것으로 늘 바꿀 수 있기 때문입니다. 이것이 앞 항목 "재귀 함수의 그래프를 정하는 Δ₀ 논리식"의 결론이고, 그다음부터는 한 단씩 나란히 올라갑니다.

증명에서 조심할 것은 변수의 이름입니다. 논리식 $\exists x_1\, (x_1 \mathbin{\dot{+}} x_1 \doteq x_2)$를 열 $\langle x_1, x_2 \rangle$로 읽으면 $x_1$은 열에 있는 변수이면서 $\exists$가 묶은 변수입니다. 열의 첫째 자리에 넣은 수는 이 논리식의 참과 아무 관계가 없습니다. 그래서 첫째 자리의 이름을 쓰지 않는 변수로 바꾸어도 정하는 관계가 같습니다. (1)은 이것을 적은 것이고, 이것으로 묶인 변수가 열 밖에 있는 경우만 다루면 됩니다.

## 증명

:::idea
(2)와 (3)은 항과 Δ₀ 논리식을 만드는 규칙을 따라가는 귀납이다. (4)는 $n$에 대한 귀납이고, 시작에서 관계 쪽은 유계 그래프 논리식을, 논리식 쪽은 (3)을 쓴다. 양화사를 만날 때마다 (1)로 묶인 변수를 열 밖으로 보낸다.
:::

:::hint[(3)의 유계 양화]
$(\exists v \mathrel{\dot{<}} t)\, B$에서 $v$가 열 밖에 있으면 이 논리식이 정하는 관계는 "$m < t[\vec{n}/\vec{w}]$인 어떤 $m$에서 $B^{\vec{w}, v}(\vec{n}, m)$"이다. 원시 재귀 관계의 유계 한정에 관한 사실이 그대로 맞는다.
:::

:::proof
Σₙ 논리식과 Πₙ 논리식을 "SN", 유계 양화사와 Δ₀·Σ₁ 논리식을 "BQ", 원시 재귀 관계를 "PR"로 줄여 번호를 인용한다. $\vec{w}, v$는 열 $\vec{w}$의 끝에 $v$를 더한 열이다.

**(1)** $v$가 $\vec{w}$의 변수가 아니면 $\vec{w}' = \vec{w}$이다. $v = w_i$라 하자. $\vec{w}$의 변수가 아닌 변수 $v'$을 하나 잡고([[first-order-language|1차 언어]]의 변수는 $x_1, x_2, \dots$로 끝이 없으므로 있다) $w_i$를 $v'$으로 바꾼 열을 $\vec{w}'$이라 하자. $\vec{w}'$은 서로 다른 변수의 열이고 $v$를 갖지 않는다. $\operatorname{FV}(A)$의 원소는 $\vec{w}$의 변수이면서 $v = w_i$가 아니므로 모두 $\vec{w}'$에도 같은 자리에 있다. 그래서 $\vec{n} \in W_k$를 두 열에 넣으면 $A$의 자유변수마다 같은 수를 주고, SN의 (4)(i)에 의해 $A^{\vec{w}}(\vec{n})$인 것은 정확히 $A^{\vec{w}'}(\vec{n})$일 때이다.

**(2)** [[term-and-first-order-formula|항과 1차 논리식]]의 (2)의 항에 대한 귀납이다. $\vec{w}$, $\vec{n}$에 맞는 할당에 [[satisfaction-in-a-structure|항의 값과 만족]]의 (1)을 쓴다. $t$가 변수이면 어떤 $w_i$이고 함수는 $\operatorname{Proj}^k_i$이다. $t = \dot{0}$이면 값이 늘 $0$인 상수함수이다. $t$가 $\dot{s}\, t_1$, $t_1 \mathbin{\dot{+}} t_2$, $t_1 \mathbin{\dot{\times}} t_2$ 가운데 하나이면 $t_1$, $t_2$의 자유변수도 모두 $\vec{w}$의 변수이고, 값은 $t_1$, $t_2$의 값에 다음 수 함수, 덧셈, 곱셈을 합성한 것이다. 이 세 함수와 상수함수는 원시 재귀 함수이므로([[basic-primitive-recursive-functions|덧셈, 곱셈, 거듭제곱, 잘린 뺄셈은 원시 재귀 함수이다]]의 (1)과 (2)) 귀납 가정에서 결론이 나온다.

**(3)** BQ의 (6)의 귀납으로, "자유변수를 모두 갖는 서로 다른 변수의 **모든** 열 $\vec{w}$에서 $A^{\vec{w}}$가 원시 재귀 관계이다"를 보인다. 열의 길이도 정해 두지 않는다.

*원자 논리식.* 원자 $L_A$-논리식은 $\bot$, $t_1 \doteq t_2$, $t_1 \mathrel{\dot{<}} t_2$이다. $\bot$은 $\emptyset$을 정하고, $\emptyset$의 특성함수는 상수함수이다. 나머지 둘은 SN의 (4)(ii)에 의해 $t_1[\vec{n}/\vec{w}]$와 $t_2[\vec{n}/\vec{w}]$가 같다는 조건과 앞의 것이 더 작다는 조건이므로 (2)와 PR의 (1), (3)에 의해 원시 재귀 관계이다.

*연결사.* $\neg B$와 $(B \land C)$, $(B \lor C)$가 정하는 관계는 SN의 (4)(ii)에 의해 $B^{\vec{w}}$의 여집합과, $B^{\vec{w}}$, $C^{\vec{w}}$의 교집합, 합집합이다. $(B \to C)$는 항의 값과 만족의 (2)(iv)에 의해 $B^{\vec{w}}$의 여집합과 $C^{\vec{w}}$의 합집합을 정한다. PR의 (2)를 쓴다.

*유계 양화.* $A = (\exists v \mathrel{\dot{<}} t)\, B$라 하자. $v \notin \operatorname{FV}(t)$이고 BQ의 (5)(i)에 의해 $\operatorname{FV}(A) = \operatorname{FV}(t) \cup (\operatorname{FV}(B) - \{v\})$이므로 $v \notin \operatorname{FV}(A)$이다. (1)에 의해 $v$가 $\vec{w}$의 변수가 아니라고 해도 된다. 그러면 $B$의 자유변수는 모두 $\vec{w}, v$의 변수이고 $t$의 변수는 모두 $\vec{w}$의 변수이다. SN의 (4)(iii)에 의해 $A^{\vec{w}}(\vec{n})$인 것은 정확히 $m < t[\vec{n}/\vec{w}]$인 어떤 $m$에서 $B^{\vec{w}, v}(\vec{n}, m)$일 때이다. 귀납 가정에 의해 $B^{\vec{w}, v}$는 $(k+1)$자리 원시 재귀 관계이고 (2)에 의해 상한은 $\vec{n}$의 원시 재귀 함수이므로, PR의 (4)에 의해 $A^{\vec{w}}$는 원시 재귀 관계이다. $(\forall v \mathrel{\dot{<}} t)\, B$도 "모든 $m$"으로 같다.

재귀 관계라는 것은 [[decidable-set-and-relation|재귀 관계와 결정가능 집합]]의 (1)이다.

**(4)** (ii)이면 $\vec{w} = \langle x_1, \dots, x_k \rangle$로 두고 SN의 (5)를 쓰면 (iv)이고, (iv)이면 같은 열과 SN의 (5)에 의해 (iii)이다. (i)이면 (ii)라는 것과 (iii)이면 (i)이라는 것을 $\Sigma$와 $\Pi$, 모든 $k$와 모든 열에 대해 한꺼번에 $n$에 대한 [[mathematical-induction|수학적 귀납법]]으로 보인다.

*(i)이면 (ii)이다.* $n = 1$이면 산술 위계의 (2)(i)에 의해 $R$은 $(k+1)$자리 재귀 관계 $S$의 $\exists y\, S(\vec{x}, y)$($\Pi$이면 $\forall y\, S(\vec{x}, y)$)이고, [[bounded-graph-formulas|재귀 함수의 그래프를 정하는 Δ₀ 논리식]]의 (4)가 열 $\vec{w}$에서 이것을 정하는 Σ₁ 논리식(Π₁ 논리식)을 준다. $n$에서 성립한다고 하고 $R \in \Sigma^0_{n+1}(k)$, 열 $\vec{w}$가 주어졌다고 하자. 정의에 의해 $R$은 어떤 $S \in \Pi^0_n(k+1)$의 $\exists y\, S(\vec{x}, y)$이다. $\vec{w}$의 변수가 아닌 변수 $v$를 잡으면 귀납 가정에 의해 $B^{\vec{w}, v} = S$인 Πₙ 논리식 $B$가 있다. $\exists v B$는 Σₙ₊₁ 논리식이고 자유변수가 모두 $\vec{w}$의 변수이며, SN의 (4)(iii)에 의해 $(\exists v B)^{\vec{w}}(\vec{n})$인 것은 정확히 $S(\vec{n}, m)$인 $m$이 있을 때, 곧 $R(\vec{n})$일 때이다. $R \in \Pi^0_{n+1}(k)$이면 $\exists$와 $\forall$을 바꾼다.

*(iii)이면 (i)이다.* $n \ge 1$이고 $A$가 자유변수가 모두 $\vec{w}$의 변수인 Σₙ 논리식이라 하자. $A = \exists v B$이고 $B$는 Πₙ₋₁ 논리식이다. $v \notin \operatorname{FV}(A)$이므로 (1)에 의해 $v$가 $\vec{w}$의 변수가 아니라고 해도 된다. 그러면 $B$의 자유변수는 모두 $\vec{w}, v$의 변수이고, SN의 (4)(iii)에 의해 $A^{\vec{w}}$는 $\exists y\, B^{\vec{w}, v}(\vec{x}, y)$이다. $n = 1$이면 $B$는 Δ₀ 논리식이므로 (3)에 의해 $B^{\vec{w}, v}$는 재귀 관계, 곧 $\Pi^0_0(k+1)$의 원소이다. $n \ge 2$이면 귀납 가정에 의해 $B^{\vec{w}, v} \in \Pi^0_{n-1}(k+1)$이다. 어느 쪽이든 정의에 의해 $A^{\vec{w}} \in \Sigma^0_n(k)$이다. Πₙ 논리식은 $\exists$와 $\forall$을 바꾼다.

**(5)** $k = 1$이고 $R = \{\langle x \rangle : x \in X\}$인 (4)의 (i)과 (iv)이다. $X$를 정의한다는 것은 이 $1$자리 관계를 정의한다는 것이다.
:::

## 예시와 반례

:::example[묶인 변수가 열 안에 있는 논리식]
$A$를 $(\exists x_1 \mathrel{\dot{<}} x_2)\, (x_1 \mathbin{\dot{+}} x_1 \doteq x_2)$라 하면 $\operatorname{FV}(A) = \{x_2\}$입니다. 열 $\langle x_1, x_2 \rangle$에서 정하는 관계 $A^{\langle x_1, x_2 \rangle}$는, $m + m = q$인 $m < q$가 있는 $\langle p, q \rangle$ 전체, 곧 $q$가 $2$ 이상인 짝수이고 $p$는 아무 수인 순서쌍 전체입니다. $x_1$ 자리에 넣은 $p$를 $\exists$가 묶은 $x_1$에 넣어 "$p + p = q$"로 읽으면 틀립니다. (1)이 주는 열은 이를테면 $\langle x_3, x_2 \rangle$이고, 여기서는 이름이 겹치지 않습니다.
:::

:::example[전역성을 정의하는 논리식]
$\llbracket e \rrbracket_1$이 전역인 수 $e$ 전체는 산술 위계 항목의 예에서 본 대로 $\Pi^0_2$-집합입니다. (5)에 의해 이 집합을 $\mathfrak{N}$에서 정의하는 Π₂ 논리식, 곧 Δ₀ 논리식 $B$로 $\forall v \exists u B$ 꼴인 논리식이 있습니다. 논리식을 직접 적지 않고도 양화사 둘로 된다는 것을 압니다.
:::

:::counterexample[$n = 0$에서는 한쪽만 성립한다]
(4)에서 $n = 0$으로 두면 (iii)이면 (i)이라는 것은 (3)에 의해 참이지만, (i)이면 (iii)이라는 것은 거짓입니다. [[primitive-recursive-functions-are-enumerable-not-exhaustive|원시 재귀 함수를 늘어놓는 재귀 함수]]의 $2$자리 재귀 함수 $g$를 쓰면, 그 항목의 (3)에 의해 $1$자리 원시 재귀 함수는 모두 어떤 수 $e$에서 "$y$에서의 값이 $g(e, y)$인 함수"입니다. $R$을 $g(x, x) = 0$인 $\langle x \rangle$ 전체라 합시다. $R$은 $g$의 그래프에 재귀 함수를 대입한 것이므로 재귀 관계입니다. $R$이 원시 재귀 관계라면 특성함수 $\chi_R$이 원시 재귀 함수이므로 모든 $y$에서 $\chi_R(y) = g(e, y)$인 $e$가 있습니다. 그러면 $R(e)$인 것은 정확히 $g(e, e) = 0$일 때, 곧 $\chi_R(e) = 0$일 때, 곧 $R(e)$가 아닐 때이므로 모순입니다. 그래서 $R$은 재귀 관계이지만 원시 재귀 관계가 아니고, (3)에 의해 어떤 Δ₀ 논리식도 어떤 열에서도 $R$을 정하지 않습니다.
:::

## 확인 질문

:::check[Σ₁ 논리식의 부정이 정하는 관계는 어느 단에 드는가?]
$A$가 Σ₁ 논리식이면 $(\neg A)^{\vec{w}}$는 $A^{\vec{w}}$의 여집합이므로 (4)와 산술 위계의 (3)에 의해 $\Pi^0_1(k)$에 듭니다. $\neg A$ 자체는 첫째 기호가 $\neg$이므로 Π₁ 논리식이 아니지만, (4)에 의해 같은 관계를 정하는 Π₁ 논리식이 있습니다.
:::

:::check[$\exists x_1 \exists x_2 B$($B$는 Δ₀ 논리식)는 Σ₁ 논리식이 아닐 수 있다. 이것이 정하는 관계는 어느 단에 드는가?]
$\Sigma^0_1$입니다. (1)에 의해 $x_1$이 열 $\vec{w}$ 밖에 있다고 해도 됩니다. 그러면 안쪽의 $\exists x_2 B$가 열 $\vec{w}, x_1$에서 정하는 관계는 (4)에 의해 $\Sigma^0_1(k+1)$에 들며, 같은 쪽의 한정 기호를 하나 더 붙인 것은 [[closure-of-the-arithmetical-hierarchy|산술 위계가 닫혀 있는 연산]]의 (3)에 의해 단이 오르지 않습니다. (4)에 의해 같은 관계를 정하는 Σ₁ 논리식도 있습니다.
:::
