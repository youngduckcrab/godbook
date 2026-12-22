---
title: 산술적 집합과 참인 문장
title_en: Arithmetical Sets and True Sentences
aliases: [산술적 관계, 산술적 집합, 참인 Σₙ 문장의 집합, arithmetical relation, arithmetical set, set of true Sigma_n sentences]
kind: theorem
field: logic-foundations
msc: ["03D55", "03F30"]
level: undergrad
proof: full
summary: 산술 위계의 어느 단에든 드는 관계를 산술적이라 하면, 산술적 관계는 정확히 산술의 표준 모형에서 정의가능한 관계이다. 참인 산술의 문장의 괴델 수 전체는 산술적이지 않고, 산술적 집합은 모두 이 집합으로 다대일 환원된다. 참인 문장을 Σₙ 문장으로 한정하면 그 괴델 수 전체는 Σ⁰ₙ-완전 집합이다.
requires: [arithmetical-hierarchy, arithmetical-hierarchy-and-formulas, closure-of-the-arithmetical-hierarchy, sigma-n-formulas, definable-relation-in-standard-model, tarski-undefinability-theorem, many-one-reduction, complete-sets-in-the-arithmetical-hierarchy, structure-for-a-language, free-variables-and-sentences, satisfaction-depends-on-free-variables, satisfaction-in-a-structure, godel-numbering-of-strings, codes-of-terms-and-formulas-are-primitive-recursive, numeral-and-substitution-are-primitive-recursive, bounded-quantifier-and-sigma1-formulas, course-of-values-recursion, code-of-finite-sequence, true-sigma1-sentences-are-provable-in-q, theorems-of-q-are-many-one-complete, robinson-arithmetic, first-level-of-the-arithmetical-hierarchy, term-and-first-order-formula, primitive-recursive-function, primitive-recursive-relation, partial-recursive-function, decidable-set-and-relation, mathematical-induction, substitution-of-closed-terms, nonstandard-model-of-arithmetic, many-one-complete-ce-set, pairing-on-nonnegative-integers, arithmetical-hierarchy-theorem]
sources:
  - ref: open-logic-project-text
    loc: "The Undefinability of Truth 절, content/incompleteness/incompleteness-provability/tarski-thm.tex:22–95"
    checked: original
    note: "(3)의 바탕인 타르스키 정리가 출처의 것이다(82–95행). 출처는 계산 가능한 관계와 정지 관계가 표준 모형에서 정의가능하다는 것을 보이고(37–71행) 참인 문장 전체는 그렇지 않다는 것을 보인다. 산술 위계는 이 절에 나오지 않는다. (2)와 (3)은 이것을 위계의 말로 옮긴 것이다."
  - ref: sep-recursive-functions
    loc: "3.6.1절 The arithmetical hierarchy, Definition 3.15 뒤의 설명, Theorem 3.10 뒤의 설명, Theorem 3.11 앞의 설명; 3.6.2절 The analytical hierarchy, Proposition 3.10 뒤의 설명"
    checked: original
    note: "출처는 모든 산술의 논리식이 관 꼴(prenex) 정리를 거쳐 어떤 n 의 Σ⁰ₙ 이나 Π⁰ₙ 논리식과 증명 가능하게 동치라고 말한다. (2)는 관 꼴 정리를 거치지 않고 논리식에 대한 귀납으로 관계를 바로 다룬다. 출처는 Theorem 3.10 뒤에서 Σ⁰ₙ 논리식의 참을 정의하는 Σ⁰ₙ 논리식 σ_{k,n} 이 있다고 하고, 위계 정리가 거짓말쟁이 역설을 단마다 나누어 타르스키 정리의 단계별 꼴을 준다고 적는다. (6)의 Tru(Σₙ) 이 Σ⁰ₙ-집합이라는 것은 그 논리식의 k = 0 인 경우에 해당한다. (3)은 출처가 3.6.2절에서, 타르스키 정리에 의해 TA 는 어떤 n 에서도 Σ⁰ₙ ∪ Π⁰ₙ 에 들지 않는다고 적는 것이다."
status: reviewed
review_note: "2026-12-22 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-22
added: 2026-12-22
---

:::statement
$\Sigma^0_n(k)$, $\Pi^0_n(k)$와 $\Sigma^0_n$-집합, $\Pi^0_n$-집합은 [[arithmetical-hierarchy|산술 위계]]의 것이고, $\Sigma^0_n$-완전과 $\Pi^0_n$-완전은 [[complete-sets-in-the-arithmetical-hierarchy|산술 위계의 단마다 있는 완전 집합]]의 것이며, 다대일 환원 $\le_{\mathrm{m}}$은 [[many-one-reduction|다대일 환원]]의 것이다. $L_A$와 $\mathfrak{N}$은 [[structure-for-a-language|L-구조]]의 (4)의 것이고, 문장과 $\mathrm{Sent}_{L_A}$는 [[free-variables-and-sentences|자유롭게 나오는 변수와 문장]]의 것이며, 문장의 참 $\mathfrak{N} \models A$는 [[satisfaction-depends-on-free-variables|만족은 자유변수의 값으로 정해진다]]의 것이다. Δ₀ 논리식은 [[bounded-quantifier-and-sigma1-formulas|유계 양화사와 Δ₀·Σ₁ 논리식]]의 것이고, Σₙ, Πₙ 논리식(Σ₀, Π₀ 논리식은 Δ₀ 논리식이다)과 $A^{\vec{w}}$는 [[sigma-n-formulas|Σₙ 논리식과 Πₙ 논리식]]의 것이며, $\mathfrak{N}$에서 정의가능하다는 것은 [[definable-relation-in-standard-model|𝔑 에서 정의가능한 관계]]의 것이다. 괴델 수 $\ulcorner A \urcorner$는 [[godel-numbering-of-strings|기호열의 괴델 수]]의 것이고, 원시 재귀 함수와 원시 재귀 관계는 [[primitive-recursive-function|원시 재귀 함수]]와 [[primitive-recursive-relation|원시 재귀 관계]]의 것이다. 결정가능 집합은 [[decidable-set-and-relation|재귀 관계와 결정가능 집합]]의 것이고, 다대일로 완전은 [[many-one-complete-ce-set|다대일로 완전한 계산 가능 열거 집합]]의 것이다. 아래에서 $k, n \ge 0$은 정수이다.

**산술적 관계.** $k$자리 관계 $R$이 어떤 $n$에서 $R \in \Sigma^0_n(k)$일 때 $R$을 **산술적**(arithmetical)이라 한다. $1$자리 관계 $\{\langle x \rangle : x \in A\}$가 산술적일 때 집합 $A \subseteq \mathbb{Z}_{\ge 0}$를 **산술적**이라 한다.

**참인 문장의 집합.** 문장인 Σₙ 논리식을 Σₙ 문장, 문장인 Πₙ 논리식을 Πₙ 문장이라 하고 다음과 같이 둔다.
$$
\begin{aligned}
\operatorname{Tru} = \{\ulcorner A \urcorner : {}&A \in \mathrm{Sent}_{L_A}, \\
&\mathfrak{N} \models A\}, \\
\operatorname{Tru}(\Sigma_n) = \{\ulcorner A \urcorner : {}&A \text{는 Σₙ 문장}, \\
&\mathfrak{N} \models A\}, \\
\operatorname{Tru}(\Pi_n) = \{\ulcorner A \urcorner : {}&A \text{는 Πₙ 문장}, \\
&\mathfrak{N} \models A\}
\end{aligned}
$$

다음이 성립한다.

1. (연산) $R$이 산술적인 것은 정확히 어떤 $n$에서 $R \in \Pi^0_n(k)$일 때이다. $R$, $S$가 $k$자리 산술적 관계이면 여집합과 $R \cap S$, $R \cup S$도 산술적이고, $R$이 $(k+1)$자리 산술적 관계이면 $\exists y\, R(\vec{x}, y)$와 $\forall y\, R(\vec{x}, y)$도 산술적이다. $A \le_{\mathrm{m}} B$이고 $B$가 산술적이면 $A$도 산술적이다.
2. (정의가능과 같다) $\vec{w}$가 서로 다른 변수의 열이고 $A$가 자유변수가 모두 $\vec{w}$의 변수인 $L_A$-논리식이면 $A^{\vec{w}}$는 산술적이다. $k$자리 관계 $R$이 산술적인 것은 정확히 $R$이 $\mathfrak{N}$에서 정의가능할 때이다.
3. (참인 문장 전체) $\operatorname{Tru}$는 산술적이지 않다. 곧 어떤 $n$에서도 $\Sigma^0_n$-집합이 아니고 $\Pi^0_n$-집합도 아니다.
4. (환원) $A$가 산술적 집합이면 $A \le_{\mathrm{m}} \operatorname{Tru}$이다. 환원하는 함수는 원시 재귀 함수로 잡을 수 있다.
5. (논리식의 괴델 수) 모든 $n$에서 Σₙ 논리식의 괴델 수 전체, Πₙ 논리식의 괴델 수 전체, Σₙ 문장의 괴델 수 전체, Πₙ 문장의 괴델 수 전체는 원시 재귀 관계이다. $n = 0$이면 이것은 Δ₀ 논리식과 Δ₀ 문장에 관한 것이다.
6. (단마다의 참) $\operatorname{Tru}(\Sigma_0) = \operatorname{Tru}(\Pi_0)$은 결정가능 집합이다. $n \ge 1$이면 $\operatorname{Tru}(\Sigma_n)$은 $\Sigma^0_n$-완전이고 $\operatorname{Tru}(\Pi_n)$은 $\Pi^0_n$-완전이다. 특히 $\mathfrak{N}$에서 참인 Σ₁ 문장의 괴델 수 전체는 $\Sigma^0_1$-완전, 곧 다대일로 완전하다.
:::

:::english
A $k$-place relation $R$ is **arithmetical** if $R \in \Sigma^0_n(k)$ for some $n$, and a set $A \subseteq \mathbb{Z}_{\ge 0}$ is arithmetical if $\{\langle x \rangle : x \in A\}$ is. Let $\operatorname{Tru}$ be the set of Gödel numbers of the $L_A$-sentences true in $\mathfrak{N}$, and let $\operatorname{Tru}(\Sigma_n)$, $\operatorname{Tru}(\Pi_n)$ be the sets of Gödel numbers of the true $\Sigma_n$- and $\Pi_n$-sentences.

1. $R$ is arithmetical iff $R \in \Pi^0_n(k)$ for some $n$. Arithmetical relations are closed under complement, intersection, union, $\exists y$ and $\forall y$, and a set many-one reducible to an arithmetical set is arithmetical.
2. If the free variables of the $L_A$-formula $A$ are in the list $\vec{w}$ of distinct variables, then $A^{\vec{w}}$ is arithmetical. A relation is arithmetical iff it is definable in $\mathfrak{N}$.
3. $\operatorname{Tru}$ is not arithmetical: it is not a $\Sigma^0_n$-set or a $\Pi^0_n$-set for any $n$.
4. Every arithmetical set is many-one reducible to $\operatorname{Tru}$, by a primitive recursive function.
5. For every $n$ the sets of Gödel numbers of $\Sigma_n$-formulas, $\Pi_n$-formulas, $\Sigma_n$-sentences and $\Pi_n$-sentences are primitive recursive.
6. $\operatorname{Tru}(\Sigma_0) = \operatorname{Tru}(\Pi_0)$ is decidable. For $n \ge 1$, $\operatorname{Tru}(\Sigma_n)$ is $\Sigma^0_n$-complete and $\operatorname{Tru}(\Pi_n)$ is $\Pi^0_n$-complete. In particular the set of true $\Sigma_1$-sentences is $\Sigma^0_1$-complete, that is, many-one complete.
:::

## 직관

산술 위계는 한 단 한 단이 유한한 높이입니다. 논리식도 하나하나는 양화사를 유한 개만 가집니다. 그래서 논리식 하나로 정의되는 관계는 어느 단엔가 듭니다. 그런데 참인 문장 전체에 관한 물음은 양화사가 몇 개인 문장이든 다 받아야 합니다. 어느 단 $n$에 머무르는 집합이라면 그보다 윗단의 물음을 다 처리할 수 없으므로, 참인 문장 전체는 모든 단의 위에 있습니다. (3)과 (4)를 함께 보면, 산술적 집합은 모두 참인 문장 전체로 환원되지만 참인 문장 전체는 산술적이지 않습니다.

문장을 Σₙ 문장으로 한정하면 사정이 다릅니다. Σₙ₊₁ 문장 $\exists v B$가 참이라는 것은 "Πₙ 문장 $B(\underline{m}/v)$가 참인 수 $m$이 있다"입니다. 문장의 참에 관한 물음이 한 단 아래의 참에 관한 물음에 "어떤 $m$"을 붙인 것이 되므로, 단을 하나 올릴 때 위계에서도 정확히 하나 올라갑니다. 출발점인 Δ₀ 문장의 참은 $\mathsf{Q}$에서 도출되는지로 가릴 수 있습니다.

## 증명

:::idea
(2)는 논리식에 대한 귀납이고, (3)은 (2)와 타르스키 정리이다. (4)는 정의하는 논리식에 숫자항을 대입하는 함수로 환원한다. (6)은 $n$에 대한 귀납으로, 양화사 하나를 떼고 숫자항을 대입하는 일이 괴델 수의 원시 재귀 함수라는 것을 쓴다.
:::

:::hint[(6)에서 Δ₀ 문장의 참이 결정가능한 까닭]
Δ₀ 문장 $A$가 참이면 $\mathsf{Q}$에서 $A$가 도출되고, 거짓이면 $\neg A$가 도출된다. 두 조건은 모두 계산 가능 열거이다.
:::

:::proof
[[arithmetical-hierarchy-and-formulas|산술 위계와 산술의 논리식]]을 "HF", [[closure-of-the-arithmetical-hierarchy|산술 위계가 닫혀 있는 연산]]을 "CL", 산술 위계를 "AH", 유계 양화사와 Δ₀·Σ₁ 논리식을 "BQ", [[codes-of-terms-and-formulas-are-primitive-recursive|항과 논리식의 괴델 수는 원시 재귀로 판정된다]]를 "CF", [[numeral-and-substitution-are-primitive-recursive|숫자항과 닫힌 항의 대입은 원시 재귀이다]]를 "NS"로 줄여 번호를 인용한다. $\operatorname{conc}$, $\operatorname{app}$, $\operatorname{lh}$, $(a)_i$는 [[code-of-finite-sequence|유한열의 부호]]의 것이고, $\operatorname{sc}$, $\operatorname{VarC}$, $\operatorname{Occ}$, $\operatorname{cut}$은 기호열의 괴델 수의 것이며, $\operatorname{num}$, $\operatorname{Sb}$는 NS의 것이다. 원시 재귀 함수는 [[partial-recursive-function|부분 재귀 함수와 재귀 함수]]의 (4)에 의해 재귀 함수이다.

**(1)** CL의 (2)에 의해 $\Sigma^0_n(k) \subseteq \Pi^0_{n+1}(k)$이고 $\Pi^0_n(k) \subseteq \Sigma^0_{n+1}(k)$이므로 첫 문장이 나온다. 여집합은 AH의 (3)이다. $R \in \Sigma^0_m(k)$, $S \in \Sigma^0_n(k)$이면 CL의 (2)에 의해 둘 다 $\Sigma^0_{m+n+1}(k)$에 들므로 CL의 (4)를 쓴다. $R$이 산술적인 $(k+1)$자리 관계이면 $R \in \Pi^0_n(k+1)$인 $n$과 $R \in \Sigma^0_{n'}(k+1)$인 $n'$이 있고, 정의에 의해 $\exists y\, R(\vec{x}, y) \in \Sigma^0_{n+1}(k)$, $\forall y\, R(\vec{x}, y) \in \Pi^0_{n'+1}(k)$이다. 환원에 관한 것은 재귀 함수의 대입이므로 CL의 (1)이다.

**(2)** [[term-and-first-order-formula|항과 1차 논리식]]의 (2)의 논리식에 대한 귀납으로, 자유변수를 모두 갖는 서로 다른 변수의 모든 열 $\vec{w}$에서 $A^{\vec{w}}$가 산술적임을 보인다. 원자 $L_A$-논리식은 Δ₀ 논리식이므로 HF의 (3)에 의해 재귀 관계, 곧 $\Sigma^0_0$-관계를 정한다. $\neg B$, $(B \land C)$, $(B \lor C)$, $(B \to C)$가 정하는 관계는 [[satisfaction-in-a-structure|항의 값과 만족]]의 (2)(iii)과 (iv)에 의해 $B^{\vec{w}}$와 $C^{\vec{w}}$에서 여집합, 교집합, 합집합으로 얻으므로 (1)을 쓴다. $A = \exists v B$이면 $v \notin \operatorname{FV}(A)$이므로 HF의 (1)에 의해 $v$가 $\vec{w}$의 변수가 아니라고 해도 된다. 그러면 Σₙ 논리식과 Πₙ 논리식의 (4)(iii)에 의해 $A^{\vec{w}}$는 $\exists y\, B^{\vec{w}, v}(\vec{x}, y)$이고, 귀납 가정과 (1)에 의해 산술적이다. $\forall v B$도 같다.

$R$이 $\mathfrak{N}$에서 정의가능하면 Σₙ 논리식과 Πₙ 논리식의 (5)에 의해 $R$은 어떤 $L_A$-논리식이 열 $\langle x_1, \dots, x_k \rangle$에서 정하는 관계이므로 산술적이다. 거꾸로 $R \in \Sigma^0_n(k)$이면 CL의 (2)에 의해 $n \ge 1$이라 해도 되고, HF의 (4)에 의해 $R$을 $\mathfrak{N}$에서 정의하는 Σₙ 논리식이 있다.

**(3)** [[tarski-undefinability-theorem|타르스키 정리]]의 (1)에 의해 $\operatorname{Tru}$는 $\mathfrak{N}$에서 정의가능하지 않으므로 (2)에 의해 산술적이지 않다. $\Pi^0_n$-집합도 아니라는 것은 (1)이다.

**(4)** (2)에 의해 $A$를 $\mathfrak{N}$에서 정의하는 $L_A$-논리식 $B$가 있다. $\operatorname{FV}(B) \subseteq \{x_1\}$이고, 모든 수 $x$에서 $x \in A$인 것은 정확히 $\mathfrak{N} \models B(\underline{x}/x_1)$일 때이다. 여기서 숫자항 $\underline{x}$는 [[nonstandard-model-of-arithmetic|산술의 비표준 모형]]의 것이고, $B(\underline{x}/x_1)$은 [[substitution-of-closed-terms|닫힌 항의 대입]]의 것이다. $f(x) = \operatorname{Sb}(\ulcorner B \urcorner, \operatorname{sc}(x_1), \operatorname{num}(x))$로 두면 NS의 (2)와 (4)에 의해 $f$는 원시 재귀 함수이고 $f(x) = \ulcorner B(\underline{x}/x_1) \urcorner$이다. $B(\underline{x}/x_1)$은 $L_A$-문장이므로([[definable-relation-in-standard-model|𝔑 에서 정의가능한 관계]]의 (1)) $x \in A$인 것은 정확히 $f(x) \in \operatorname{Tru}$일 때이다. $x_1 \notin \operatorname{FV}(B)$이면 $f$는 상수함수이고, 이때 $A$는 $\emptyset$이거나 $\mathbb{Z}_{\ge 0}$이다.

**(5)** *Δ₀ 논리식.* 수 $a$가 다음 넷 가운데 하나를 만족할 때 $a \in Z$라 하자.
- (i) $a \in \ulcorner \mathrm{At}_{L_A} \urcorner$이다.
- (ii) $a = \operatorname{conc}(7, \beta)$이고 $\beta \in Z$인 $\beta < a$가 있다.
- (iii) $e$가 $11$, $15$, $19$ 가운데 하나이고 $a = \operatorname{conc}(\operatorname{conc}(e, \beta), \gamma)$이며 $\beta, \gamma \in Z$인 $\beta, \gamma < a$가 있다.
- (iv) $\operatorname{VarC}(c)$, $\tau \in \ulcorner \mathrm{Trm}_{L_A} \urcorner$, $\beta \in Z$이고 $\operatorname{Occ}(c, \tau)$가 아니며, $(p, q)$가 $(11, 9)$이거나 $(13, 5)$일 때
  $$
  \begin{gathered}
  a = \operatorname{conc}(\operatorname{conc}(d, \tau), \beta), \\
  d = \operatorname{code}(p, c, q, 288, c)
  \end{gathered}
  $$
  인 $c, \tau, \beta < a$가 있다.

오른쪽의 "$\beta \in Z$"는 $\beta < a$에서만 쓰이므로, $Z$는 [[course-of-values-recursion|값의 경로 재귀와 동시 재귀]]의 (4)로 정해지는 관계이다. "$\beta \in Z$"는 값의 경로 $m$의 성분으로 $(m)_{\beta + 1} = 1$이라 적는다(같은 항목의 (1)(ii)). 나머지 조건은 CF의 (3)과 (8), CF의 (1), 기호열의 괴델 수의 (4)와 (6), 유한열의 부호의 (4), 원시 재귀 관계의 (1)–(4)에 의해 원시 재귀 관계이므로 $Z$는 원시 재귀 관계이다.

$Z$가 Δ₀ 논리식의 괴델 수 전체임을 보이자. 기호의 부호는 $\operatorname{sc}(\forall) = 11$, $\operatorname{sc}(\exists) = 13$, $\operatorname{sc}(\to) = 9$, $\operatorname{sc}(\land) = 5$, $\operatorname{sc}(\dot{<}) = 288$이고, 유계 양화는 기호열로
$$
\begin{aligned}
&(\forall v \mathrel{\dot{<}} t)\, B \\
&\quad = \langle \forall, v, \to, \dot{<}, v \rangle \frown t \frown B, \\
&(\exists v \mathrel{\dot{<}} t)\, B \\
&\quad = \langle \exists, v, \land, \dot{<}, v \rangle \frown t \frown B
\end{aligned}
$$
이다. 그래서 $c = \operatorname{sc}(v)$, $\tau = \ulcorner t \urcorner$, $\beta = \ulcorner B \urcorner$이면 (iv)의 $a$는 이 논리식의 괴델 수이고, $v \notin \operatorname{FV}(t)$인 것은 정확히 $\operatorname{Occ}(c, \tau)$가 아닐 때이다(기호열의 괴델 수의 (2)와 (6)). (ii)와 (iii)의 $a$는 NS의 (1)에 의해 $\neg B$와 $(B \ast C)$의 괴델 수이다. 기호열의 괴델 수의 (3)에 의해 $c$와 부분의 괴델 수는 모두 $a$보다 작다. 따라서 BQ의 (6)의 귀납에 의해 Δ₀ 논리식의 괴델 수는 모두 $Z$에 든다. 거꾸로 $a \in Z$이면 $a$가 Δ₀ 논리식의 괴델 수라는 것을 $a$에 대한 강한 귀납으로 보인다. (i)이면 원자 논리식이고, (ii)–(iv)이면 귀납 가정에 의해 $\beta$, $\gamma$가 Δ₀ 논리식의 괴델 수이고 (iv)의 $c$, $\tau$는 변수의 부호와 항의 괴델 수이므로, $a$는 BQ의 (6)의 규칙으로 얻은 논리식의 괴델 수이다.

*Σₙ, Πₙ 논리식.* $n$에 대한 [[mathematical-induction|수학적 귀납법]]이다. $a$가 Σₙ₊₁ 논리식의 괴델 수인 것은 정확히 $\operatorname{VarC}(c)$이고 $\beta$가 Πₙ 논리식의 괴델 수이며 $a = \operatorname{conc}(\operatorname{app}(27, c), \beta)$인 $c, \beta < a$가 있을 때이고(NS의 (1)), Πₙ₊₁에서는 $27$을 $23$으로, Πₙ을 Σₙ으로 바꾼다. 원시 재귀 관계의 (2)–(4)를 쓴다. 문장에 관한 것은 CF의 (7), (8)에 의해 $\ulcorner \mathrm{Sent}_{L_A} \urcorner$과의 교집합이다.

**(6)** *$n = 0$.* Δ₀ 문장의 괴델 수 전체를 $Z'$이라 하면 (5)에 의해 $Z'$은 원시 재귀 관계이다. 로빈슨 산술 $\mathsf{Q}$([[robinson-arithmetic|로빈슨 산술]])의 정리의 괴델 수 전체 $\Theta_{\mathsf{Q}}$는 [[theorems-of-q-are-many-one-complete|𝖰 의 정리 전체는 다대일로 완전하다]]의 (3)에 의해 계산 가능 열거 집합이다. [[true-sigma1-sentences-are-provable-in-q|𝔑 에서 참인 Σ₁ 문장은 𝖰 에서 도출된다]]의 (2)에 의해, $a = \ulcorner A \urcorner \in Z'$에서 $\mathfrak{N} \models A$인 것은 정확히 $a \in \Theta_{\mathsf{Q}}$일 때이고, $\mathfrak{N} \not\models A$인 것은 정확히 $\operatorname{conc}(7, a) = \ulcorner \neg A \urcorner \in \Theta_{\mathsf{Q}}$일 때이다. 그래서
$$
\operatorname{Tru}(\Sigma_0) = Z' \cap \Theta_{\mathsf{Q}}
$$
이고, 그 여집합은 $a \notin Z'$이거나, $a \in Z'$이고 $\operatorname{conc}(7, a) \in \Theta_{\mathsf{Q}}$인 $a$ 전체이다. [[first-level-of-the-arithmetical-hierarchy|산술 위계의 첫째 단]]의 (1)과 CL의 (1), (2), (4)에 의해 둘 다 $\Sigma^0_1$-집합이다. AH의 (3)에 의해 $\operatorname{Tru}(\Sigma_0)$은 $\Delta^0_1$-집합이고, 산술 위계의 첫째 단의 (2)에 의해 결정가능 집합이다.

*단.* $\operatorname{Tru}(\Sigma_n)$이 $\Sigma^0_n$-집합이고 $\operatorname{Tru}(\Pi_n)$이 $\Pi^0_n$-집합이라는 것을 $n$에 대한 귀납으로 보인다. $n = 0$은 위의 것이다. $a$가 Σₙ₊₁ 문장 $A$의 괴델 수라 하자. $A = \exists v B$이고 $B$는 Πₙ 논리식이며 $\operatorname{FV}(B) \subseteq \{v\}$이다(자유롭게 나오는 변수와 문장의 (4)). CF의 (5)(iv)에 의해 $\operatorname{sc}(v) = (a)_2$이고 $\ulcorner B \urcorner = a'$이다. 여기서 $a' = \operatorname{cut}(a, 2, \operatorname{lh}(a) \mathbin{\dot{-}} 2)$로 쓴다. NS의 (4)에 의해 모든 수 $m$에서
$$
\operatorname{Sb}(a', (a)_2, \operatorname{num}(m)) = \ulcorner B(\underline{m}/v) \urcorner
$$
이고, Σₙ 논리식과 Πₙ 논리식의 (2)에 의해 $B(\underline{m}/v)$는 Πₙ 문장이다. $\mathfrak{N} \models A$인 것은 정확히 $\mathfrak{N} \models B(\underline{m}/v)$인 $m$이 있을 때이므로(𝔑 에서 정의가능한 관계의 (1)), $a \in \operatorname{Tru}(\Sigma_{n+1})$인 것은 정확히 다음 두 조건이 성립할 때이다.
- $a$는 Σₙ₊₁ 문장의 괴델 수이다.
- $\operatorname{Sb}(a', (a)_2, \operatorname{num}(m)) \in \operatorname{Tru}(\Pi_n)$인 $m$이 있다.

앞의 조건은 (5)에 의해 재귀 관계이다. 뒤의 조건에서 $\langle a, m \rangle$의 관계는 귀납 가정과 CL의 (1)에 의해 $\Pi^0_n(2)$에 들므로 "$m$이 있다"를 붙인 것은 $\Sigma^0_{n+1}(1)$에 든다. CL의 (2)와 (4)에 의해 $\operatorname{Tru}(\Sigma_{n+1})$은 $\Sigma^0_{n+1}$-집합이다. $\operatorname{Tru}(\Pi_{n+1})$은 "$m$이 있다"를 "모든 $m$에서"로 바꾸어 같다.

*완전.* $n \ge 1$이고 $X$가 $\Sigma^0_n$-집합이라 하자. HF의 (5)에 의해 $X$를 $\mathfrak{N}$에서 정의하는 Σₙ 논리식 $B$가 있다. (4)의 증명의 함수 $f(x) = \ulcorner B(\underline{x}/x_1) \urcorner$은 재귀 함수이고, $B(\underline{x}/x_1)$은 Σₙ 논리식과 Πₙ 논리식의 (2)에 의해 Σₙ 문장이다. 따라서 $x \in X$인 것은 정확히 $f(x) \in \operatorname{Tru}(\Sigma_n)$일 때이고 $X \le_{\mathrm{m}} \operatorname{Tru}(\Sigma_n)$이다. $\Pi$도 같다. $n = 1$에서 다대일로 완전하다는 것은 산술 위계의 단마다 있는 완전 집합의 (5)이다.
:::

## 예시와 반례

:::example[아무 단에도 들지 않는 두 집합]
[[arithmetical-hierarchy-theorem|산술 위계 정리]]의 예에서, 단마다의 보편 관계를 한 줄로 모아 대각선을 뒤집은 집합도 어떤 단에도 들지 않았습니다. $\operatorname{Tru}$는 그런 집합의 다른 예입니다. 앞의 것은 대각선 논법을 직접 써서 만들었고, $\operatorname{Tru}$는 처음부터 뜻이 있는 집합입니다. 대각선 논법은 타르스키 정리의 증명 안에 들어 있습니다.
:::

:::example[Σ₁ 문장의 참]
$n = 1$이면 𝔑 에서 참인 Σ₁ 문장은 𝖰 에서 도출된다는 정리의 (3)에 의해 $\operatorname{Tru}(\Sigma_1)$은 Σ₁ 문장의 괴델 수 전체와 $\Theta_{\mathsf{Q}}$의 교집합이기도 합니다. 그래서 참인 Σ₁ 문장에는 도출이라는 증인이 있습니다. $\operatorname{Tru}(\Pi_1)$에는 이런 증인을 줄 수 없습니다. $\Pi^0_1$-완전이므로 계산 가능 열거 집합이 아니기 때문입니다.
:::

:::counterexample[단마다의 참을 모으면]
$\operatorname{Tru}(\Sigma_n)$은 단마다 산술적이지만 이것을 모두 받는 집합은 그렇지 않습니다. $a \in \operatorname{Tru}(\Sigma_{n+1})$인 $\operatorname{pair}(n, a)$ 전체의 집합을 $E$라 합시다. $\operatorname{pair}$는 [[pairing-on-nonnegative-integers|0 이상인 정수의 짝짓기]]의 것입니다. $E$가 $\Sigma^0_m$-집합이라면, $a$에 $\operatorname{pair}(m, a)$를 주는 함수가 $\operatorname{Tru}(\Sigma_{m+1})$을 $E$로 환원하므로 $\operatorname{Tru}(\Sigma_{m+1})$도 $\Sigma^0_m$-집합이 됩니다. $\Sigma^0_{m+1}$-완전 집합은 $\Sigma^0_m$-집합이 아니므로 모순입니다. 그래서 $E$는 산술적이지 않습니다. 단마다 하나씩 있다는 것에서 모두를 한꺼번에 다루는 것이 어느 단에 있다는 것은 나오지 않습니다.
:::

## 확인 질문

:::check[$\operatorname{Tru}$의 여집합은 $\operatorname{Tru}$로 다대일 환원되는가?]
환원됩니다. $a$가 $L_A$-문장의 괴델 수이면 $f(a) = \operatorname{conc}(7, a)$, 아니면 $f(a) = \ulcorner \neg \bot \urcorner$로 둡니다. $a = \ulcorner A \urcorner$이면 $f(a) = \ulcorner \neg A \urcorner$이고, $\neg A$가 참인 것은 정확히 $A$가 참이 아닐 때입니다. 문장의 괴델 수가 아닌 $a$는 여집합에 들고 $\neg \bot$은 참입니다. $n \ge 1$일 때 $\Sigma^0_n$-완전 집합에서는 이런 일이 없습니다. 여집합이 자신으로 환원되면 여집합도 $\Sigma^0_n$-집합이 되고, 그러면 완전 집합이 $\Pi^0_n$-집합이 되기 때문입니다.
:::

:::check[(4)를 (3)과 (1)에서 얻은 것과 견주면, $\operatorname{Tru} \le_{\mathrm{m}} A$인 산술적 집합 $A$가 있는가?]
없습니다. 있다면 (1)에 의해 $\operatorname{Tru}$가 산술적이 되어 (3)과 어긋납니다. 그래서 (4)의 환원은 어느 산술적 집합에서도 거꾸로 되지 않습니다.
:::
