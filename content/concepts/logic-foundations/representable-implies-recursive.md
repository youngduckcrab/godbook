---
title: 𝖰 에서 표현가능하면 재귀이다
title_en: Functions Representable in Q Are Recursive
aliases: [표현가능하면 계산 가능하다, 표현가능한 함수는 재귀 함수이다, 표현가능성과 재귀성, representable functions are recursive, representable in Q iff recursive]
kind: theorem
field: logic-foundations
msc: ["03F30", "03D20"]
level: undergrad
summary: 로빈슨 산술 𝖰 에서 표현가능한 함수는 재귀 함수이고, 표현가능한 관계는 재귀 관계이다. 표현하는 논리식에 숫자항을 넣은 문장의 괴델 수를 원시 재귀 함수로 계산하고, 그 문장의 도출의 부호와 값을 한 수에 담아 최소화로 찾는다. 앞 항목과 합치면 함수가 재귀인 것, 함수의 집합 C 에 드는 것, 𝖰 에서 표현가능한 것은 모두 같다.
requires: [representable-function-and-relation, recursive-functions-are-representable-in-q, class-c-functions, robinson-arithmetic, numeral-and-substitution-are-primitive-recursive, derivations-are-primitive-recursive, axiomatizable-theory, godel-numbering-of-strings, codes-of-terms-and-formulas-are-primitive-recursive, bounded-quantifier-and-sigma1-formulas, pairing-on-nonnegative-integers, code-of-finite-sequence, primitive-recursive-function, basic-primitive-recursive-functions, primitive-recursive-relation, partial-recursive-function, decidable-set-and-relation, unbounded-minimization, nonstandard-model-of-arithmetic, free-variables-and-sentences, derivability-first-order, mathematical-induction, composition-and-minimization-preserve-representability]
proof: full
sources:
  - ref: open-logic-project-text
    loc: "Representability in Q 장, Functions Representable in Q are Computable 절, Lemma rep-q 와 그 증명, 보조정리와 그 증명, content/incompleteness/representability-in-q/representable-comp.tex:10–111; Introduction 절, Theorem representable-iff-comp, content/incompleteness/representability-in-q/introduction.tex:91–98; Representing Relations 절, Theorem representing-rels 와 그 증명, content/incompleteness/representability-in-q/representing-relations.tex:24–36"
    checked: original
    note: "(1)은 출처 representable-comp.tex:50–52 의 'Every function that is representable in Q is computable' 이고, 증명(81–110행)과 같은 길이다. 출처는 A(n_0, …, n_k, m) 을 Subst 를 거듭 써서 정하고(82–86행), R(n_0, …, n_k, s) 를 Prf_Q((s)_0, A(n_0, …, n_k, (s)_1)) 로 두며(94–95행), f 를 (μs R(n_0, …, n_k, s))_1 로 적는다(109행). 이 항목의 cd_A, Wit_A, left, right 가 출처의 A(…), R, (s)_0, (s)_1 의 자리에 있다. 출처의 Subst 는 인자의 순서가 Subst(⌜A_f⌝, num(n_0), ⌜x_0⌝) 이고(84행), 이 항목의 Sb 는 Sb(⌜A⌝, sc(x), num(n)) 이다. 출처 99–100행은 'A_f(\\num{n_0}, \\dots, \\num{n_k}, (s)_1)' 로 마지막 자리에 \\num 을 붙이지 않는다. 출처는 'Note that R is regular'(103행)라 하고, 그 까닭으로 A_f(n_0, …, n_k, f(n_0, …, n_k)) 에 숫자항을 넣은 문장의 Q 에서의 도출 δ 로 만든 s = ⟨⌜δ⌝, f(n_0, …, n_k)⟩ 를 든다(103–106행). 출처는 찾은 값이 f 의 값이라는 것을 Lemma rep-q(16–24행)로 보이고, 그 증명(26–48행)은 서로 다른 숫자항이 다르다는 것의 도출(39–40행)과, Q 가 표준 모형에서 참이어서 무모순이라는 것(40–47행)을 쓴다. 이 항목에서 그 자리는 representable-function-and-relation 의 (2)이다. (2)는 출처 representing-relations.tex:24–27 의 Theorem representing-rels 의 한쪽 방향이다. 출처는 그 증명(30–36행)에서 A_R 에 숫자항을 넣은 문장의 도출과 그 부정의 도출을 'simultaneously search' 하는 방법으로 하고, 이 항목은 χ_R 을 표현하는 논리식으로 옮겨 (1)을 쓴다. (3)은 출처 introduction.tex:91–94 의 Theorem representable-iff-comp 'A function is representable in Q if and only if it is computable' 와 representing-rels 를 이 강의의 재귀 함수와 재귀 관계로 진술한 것이고, 출처 introduction.tex:96–98 은 'The left-to-right direction is fairly straightforward once arithmetization of syntax is in place' 라 적는다."
status: reviewed
added: 2026-12-17
updated: 2026-12-17
review_note: "2026-12-17 자기 검토와 지휘자 확인. 출처 representable-comp 의 (s)_1 에 숫자항 표시가 빠진 것을 원문으로 확인하고 증인 논법을 통독"
---

:::statement
로빈슨 산술 $\mathsf{Q}$는 [[robinson-arithmetic|로빈슨 산술]]의 것이고, 숫자항 $\underline{n}$은 [[nonstandard-model-of-arithmetic|산술의 비표준 모형]]의 것이다. 숫자항을 넣기 $A(\underline{\vec{n}})$, $A(\underline{\vec{n}}, t)$와 $\mathsf{Q}$에서의 표현, 표현가능은 [[representable-function-and-relation|𝖰 에서 표현가능한 함수와 관계]]의 것이고, 차례로 대입하기 $F(t_1/v_1, \dots, t_m/v_m)$은 [[bounded-quantifier-and-sigma1-formulas|유계 양화사와 Δ₀·Σ₁ 논리식]]의 것이다. 괴델 수 $\ulcorner s \urcorner$, $\ulcorner Y \urcorner$와 기호의 부호 $\operatorname{sc}$는 [[godel-numbering-of-strings|기호열의 괴델 수]]의 것이고, $\operatorname{num}$, $\operatorname{Sb}$는 [[numeral-and-substitution-are-primitive-recursive|숫자항과 닫힌 항의 대입은 원시 재귀이다]]의 것이며, $\operatorname{Prf}_\Gamma$는 [[derivations-are-primitive-recursive|도출의 부호는 원시 재귀로 판정된다]]의 것이다. $\operatorname{pair}$, $\operatorname{left}$, $\operatorname{right}$는 [[pairing-on-nonnegative-integers|0 이상인 정수의 짝짓기]]의 것이다. $k$자리 함수, $\operatorname{Comp}_n$, $\operatorname{Proj}^k_i$, 원시 재귀 함수는 [[primitive-recursive-function|원시 재귀 함수]]의 것이고, $\operatorname{Const}^n_c$는 [[basic-primitive-recursive-functions|덧셈, 곱셈, 거듭제곱, 잘린 뺄셈은 원시 재귀 함수이다]]의 것이며, $k$자리 관계, 특성함수 $\chi_R$, 원시 재귀 관계는 [[primitive-recursive-relation|원시 재귀 관계]]의 것이다. $\mu y\, [\dots]$는 [[unbounded-minimization|최소화]]의 것이고, 재귀 함수는 [[partial-recursive-function|부분 재귀 함수와 재귀 함수]]의 것이며, 재귀 관계는 [[decidable-set-and-relation|재귀 관계와 결정가능 집합]]의 것이고, $\operatorname{C}$와 "$\operatorname{C}$에 든다"는 [[class-c-functions|함수의 집합 C]]의 것이다. 아래에서 $k \ge 0$이고, $\vdash$는 $\vdash_{L_A}$이다.

**괴델 수를 계산하는 함수와 증인의 관계.** $A$가 $\operatorname{FV}(A) \subseteq \{x_1, \dots, x_{k+1}\}$인 $L_A$-논리식일 때, 길이 $k$인 $\vec{n}$과 $m \in \mathbb{Z}_{\ge 0}$에서 값이 $\ulcorner A(\underline{\vec{n}}, \underline{m}) \urcorner$인 $(k+1)$자리 함수를 $\operatorname{cd}_A$로 쓴다. 또 $\operatorname{Prf}_{\mathsf{Q}}(\operatorname{left}(s), \operatorname{cd}_A(\vec{n}, \operatorname{right}(s)))$인 $\langle \vec{n}, s \rangle$ 전체인 $(k+1)$자리 관계를 $\operatorname{Wit}_A$로 쓴다.

다음이 성립한다.

1. (함수) $A$가 $\operatorname{FV}(A) \subseteq \{x_1, \dots, x_{k+1}\}$인 $L_A$-논리식이라 하자.
   - (i) $\operatorname{cd}_A$는 원시 재귀 함수이고 $\operatorname{Wit}_A$는 원시 재귀 관계이다.
   - (ii) $\operatorname{Wit}_A(\vec{n}, s)$이면 $\mathsf{Q} \vdash A(\underline{\vec{n}}, \underline{\operatorname{right}(s)})$이다.
   - (iii) $A$가 $k$자리 함수 $f$를 $\mathsf{Q}$에서 표현하면, 길이 $k$인 모든 $\vec{n}$에서 $\operatorname{Wit}_A(\vec{n}, s)$인 수 $s$가 있고, 그런 모든 $s$에서 $\operatorname{right}(s) = f(\vec{n})$이다. 그래서
     $$
     \begin{aligned}
     &f(\vec{n}) \\
     &= \operatorname{right}\bigl(\mu s\, [\operatorname{Wit}_A(\vec{n}, s)]\bigr)
     \end{aligned}
     $$
     이고 $f$는 재귀 함수이다.
2. (관계) $\mathsf{Q}$에서 표현가능한 $k$자리 관계는 재귀 관계이다.
3. (같다) $k$자리 함수 $f$에 대해 다음은 서로 동치이다. (가) $f$는 재귀 함수이다. (나) $f \in \operatorname{C}$이다. (다) $f$는 $\mathsf{Q}$에서 표현가능하다. $k$자리 관계 $R$에 대해서도 다음은 서로 동치이다. (가) $R$은 재귀 관계이다. (나) $R$은 $\operatorname{C}$에 든다. (다) $R$은 $\mathsf{Q}$에서 표현가능하다.
:::

:::english
For an $L_A$-formula $A$ with free variables among $x_1, \dots, x_{k+1}$, let $\operatorname{cd}_A(\vec{n}, m) = \ulcorner A(\underline{\vec{n}}, \underline{m}) \urcorner$ and let $\operatorname{Wit}_A(\vec{n}, s)$ hold iff $\operatorname{Prf}_{\mathsf{Q}}(\operatorname{left}(s), \operatorname{cd}_A(\vec{n}, \operatorname{right}(s)))$. (1) $\operatorname{cd}_A$ and $\operatorname{Wit}_A$ are primitive recursive; $\operatorname{Wit}_A(\vec{n}, s)$ implies $\mathsf{Q} \vdash A(\underline{\vec{n}}, \underline{\operatorname{right}(s)})$; if $A$ represents $f$, then $\operatorname{Wit}_A(\vec{n}, \cdot)$ always has a witness, every witness $s$ has $\operatorname{right}(s) = f(\vec{n})$, so $f(\vec{n}) = \operatorname{right}(\mu s\,[\operatorname{Wit}_A(\vec{n}, s)])$ and $f$ is recursive. (2) Every relation representable in $\mathsf{Q}$ is recursive. (3) A function is recursive iff it is in $\operatorname{C}$ iff it is representable in $\mathsf{Q}$; likewise for relations.
:::

## 직관

$A$가 $f$를 표현하면 $f(\vec{n})$의 값은 "$\mathsf{Q} \vdash A(\underline{\vec{n}}, \underline{m})$인 $m$"으로 정해집니다. 그래서 값을 계산하려면 도출을 하나씩 살펴 $A(\underline{\vec{n}}, \underline{m})$ 꼴인 문장의 도출을 찾으면 됩니다. 6단원에서 도출을 수로 바꾸고 "이 수는 이 문장의 $\mathsf{Q}$에서의 도출의 부호이다"가 원시 재귀 관계라는 것을 보였으므로, 이 찾기는 최소화 한 번으로 적힙니다.

찾는 것은 도출의 부호 $d$와 값 $m$의 쌍입니다. $m$을 모르는 채로 $d$만 찾을 수는 없으므로 둘을 짝짓기로 한 수 $s = \operatorname{pair}(d, m)$에 담아 $s$를 찾습니다. 찾은 $s$의 오른쪽 성분이 $f(\vec{n})$인 것은 표현의 둘째 조건 덕분입니다. 첫째 조건만 있으면 찾기가 끝나기는 하지만 틀린 값을 낼 수 있습니다.

앞 항목과 합치면 세 가지 말, 곧 재귀 함수(계산 가능), 덧셈·곱셈·같음에서 합성과 정칙 최소화로 만들 수 있음, $\mathsf{Q}$에서 표현가능함이 모두 같은 함수를 가리킵니다.

## 증명

:::idea
$\operatorname{cd}_A$는 $\operatorname{Sb}$와 $\operatorname{num}$을 $k+1$번 합성한 것이다. $\mathsf{Q}$는 유한집합이므로 $\operatorname{Prf}_{\mathsf{Q}}$가 원시 재귀이고, 거기에 원시 재귀 함수를 넣은 $\operatorname{Wit}_A$도 원시 재귀이다. 증인은 $f(\vec{n})$과 $A(\underline{\vec{n}}, \underline{f(\vec{n})})$의 도출의 부호를 짝지은 수이고, 증인의 오른쪽 성분이 값이라는 것은 표현가능한 함수의 값이 하나로 정해진다는 것에서 나온다.
:::

:::proof
**(1)(i)** 이 문단에서만 $\vec{n}$은 길이 $k + 1$인 $\langle n_1, \dots, n_{k+1} \rangle$이다. $j = 0, 1, \dots, k + 1$에서 $\vec{n}$에서의 값이, $j = 0$이면 $\ulcorner A \urcorner$이고 $j \ge 1$이면 $\ulcorner A(\underline{n_1}/x_1, \dots, \underline{n_j}/x_j) \urcorner$인 $(k+1)$자리 함수를 $c_j$로 쓴다. [[bounded-quantifier-and-sigma1-formulas|유계 양화사와 Δ₀·Σ₁ 논리식]]의 (2)(i)에 의해 $A(\underline{n_1}/x_1, \dots, \underline{n_j}/x_j)$는 $L_A$-논리식이다. $j$에 대한 [[mathematical-induction|수학적 귀납법]]으로 $c_j$가 원시 재귀 함수임을 보인다. $c_0 = \operatorname{Const}^{k+1}_{\ulcorner A \urcorner}$는 [[basic-primitive-recursive-functions|덧셈, 곱셈, 거듭제곱, 잘린 뺄셈은 원시 재귀 함수이다]]의 (1)에 의해 원시 재귀 함수이다. $j < k + 1$에서 $c_j$가 원시 재귀 함수이면
$$
\begin{aligned}
&c_{j+1} = \operatorname{Comp}_{k+1}\bigl(\operatorname{Sb}, c_j, \\
&\qquad \operatorname{Const}^{k+1}_{\operatorname{sc}(x_{j+1})}, \\
&\qquad \operatorname{Comp}_{k+1}(\operatorname{num}, \operatorname{Proj}^{k+1}_{j+1})\bigr)
\end{aligned}
$$
이다. 실제로 오른쪽의 $\vec{n}$에서의 값은 $\operatorname{Sb}(c_j(\vec{n}), \operatorname{sc}(x_{j+1}), \operatorname{num}(n_{j+1}))$이고, $c_j(\vec{n})$이 $L_A$-논리식 $F$의 괴델 수이므로 [[numeral-and-substitution-are-primitive-recursive|숫자항과 닫힌 항의 대입은 원시 재귀이다]]의 (4)에 의해 이것은 $\ulcorner F(\underline{n_{j+1}}/x_{j+1}) \urcorner$이다. 유계 양화사와 Δ₀·Σ₁ 논리식의 (2)(ii)에 의해 이것이 $c_{j+1}(\vec{n})$이다($j = 0$이면 $F = A$이고 $F(\underline{n_1}/x_1)$이 $A(\underline{n_1}/x_1)$이다). 숫자항과 닫힌 항의 대입의 (2), (4)에 의해 $\operatorname{num}$, $\operatorname{Sb}$는 원시 재귀 함수이므로 [[primitive-recursive-function|원시 재귀 함수]]의 (4)에 의해 $c_{j+1}$도 원시 재귀 함수이다. 귀납이 끝나면 $c_{k+1}$이 원시 재귀 함수이고, 숫자항을 넣기의 정의에 의해 길이 $k$인 $\vec{n}'$과 $m$에서 $c_{k+1}(\vec{n}', m) = \ulcorner A(\underline{\vec{n}'}, \underline{m}) \urcorner$이므로 $\operatorname{cd}_A = c_{k+1}$이다.

[[robinson-arithmetic|로빈슨 산술]]의 (1)에 의해 $\mathsf{Q}$는 여덟 개의 $L_A$-문장의 집합이므로 [[axiomatizable-theory|결정가능한 공리 집합과 정리 전체]]의 (4)에 의해 $\ulcorner \mathsf{Q} \urcorner$은 원시 재귀 관계이다. [[derivations-are-primitive-recursive|도출의 부호는 원시 재귀로 판정된다]]의 (7)에 의해 $\operatorname{sc}[L_A]$가 원시 재귀이므로, 그 (6)(iv)에 의해 $\operatorname{Prf}_{\mathsf{Q}}$는 원시 재귀인 $2$자리 관계이다. $\operatorname{Wit}_A$는 이 관계에 다음 두 $(k+1)$자리 함수를 대입한 것이다.
$$
\begin{aligned}
&\operatorname{Comp}_{k+1}(\operatorname{left}, \operatorname{Proj}^{k+1}_{k+1}), \\
&\operatorname{Comp}_{k+1}\bigl(\operatorname{cd}_A, \operatorname{Proj}^{k+1}_1, \dots, \operatorname{Proj}^{k+1}_k, \\
&\qquad \operatorname{Comp}_{k+1}(\operatorname{right}, \operatorname{Proj}^{k+1}_{k+1})\bigr)
\end{aligned}
$$

[[pairing-on-nonnegative-integers|0 이상인 정수의 짝짓기]]의 (4)에 의해 $\operatorname{left}$, $\operatorname{right}$는 원시 재귀 함수이므로, 원시 재귀 함수의 (4)에 의해 두 함수는 원시 재귀 함수이고, [[primitive-recursive-relation|원시 재귀 관계]]의 (3)에 의해 $\operatorname{Wit}_A$는 원시 재귀 관계이다.

**(ii)** $\operatorname{Wit}_A(\vec{n}, s)$라 하고 $d = \operatorname{left}(s)$, $m = \operatorname{right}(s)$로 둔다. 그러면 $\operatorname{Prf}_{\mathsf{Q}}(d, \ulcorner A(\underline{\vec{n}}, \underline{m}) \urcorner)$이다. [[representable-function-and-relation|𝖰 에서 표현가능한 함수와 관계]]의 (1)(i)에 의해 $A(\underline{\vec{n}}, \underline{m})$은 $L_A$-문장이고 로빈슨 산술의 (1)에 의해 $\mathsf{Q} \subseteq \mathrm{Sent}_{L_A}$이므로, 도출의 부호는 원시 재귀로 판정된다의 (7)에 의해 $\mathsf{Q} \vdash A(\underline{\vec{n}}, \underline{m})$이다.

**(iii)** 길이 $k$인 $\vec{n}$을 고정하고 $u = f(\vec{n})$으로 둔다. 표현의 정의의 (a)에 의해 $\mathsf{Q} \vdash A(\underline{\vec{n}}, \underline{u})$이므로, 도출의 부호는 원시 재귀로 판정된다의 (7)에 의해 $\operatorname{Prf}_{\mathsf{Q}}(d, \ulcorner A(\underline{\vec{n}}, \underline{u}) \urcorner)$인 수 $d$가 있다. $s = \operatorname{pair}(d, u)$로 두면 0 이상인 정수의 짝짓기의 (2)에 의해 $\operatorname{left}(s) = d$, $\operatorname{right}(s) = u$이므로 $\operatorname{Wit}_A(\vec{n}, s)$이다.

$\operatorname{Wit}_A(\vec{n}, s)$인 아무 $s$에서 (ii)에 의해 $\mathsf{Q} \vdash A(\underline{\vec{n}}, \underline{\operatorname{right}(s)})$이므로, 𝖰 에서 표현가능한 함수와 관계의 (2)의 둘째 문장에 의해 $\operatorname{right}(s) = u$이다.

$\operatorname{Wit}_A$는 원시 재귀 관계이고 모든 $\vec{n}$에서 증인이 있으므로, [[partial-recursive-function|부분 재귀 함수와 재귀 함수]]의 (6)에 의해 $\vec{n}$에서의 값이 $\mu s\, [\operatorname{Wit}_A(\vec{n}, s)]$, 곧 $\operatorname{Wit}_A(\vec{n}, s)$인 가장 작은 $s$인 $k$자리 함수 $h$는 재귀 함수이다. $h(\vec{n})$은 증인이므로 $\operatorname{right}(h(\vec{n})) = f(\vec{n})$이고, 원시 재귀 함수의 (1)에 의해 $f = \operatorname{Comp}_k(\operatorname{right}, h)$이다. 부분 재귀 함수와 재귀 함수의 (4)에 의해 $\operatorname{right}$는 재귀 함수이므로 그 (5)에 의해 $f$는 재귀 함수이다.

**(2)** $B$가 $k$자리 관계 $R$을 $\mathsf{Q}$에서 표현하면 𝖰 에서 표현가능한 함수와 관계의 (4)(ii)에 의해 $\chi_R$을 $\mathsf{Q}$에서 표현하는 $L_A$-논리식이 있다. (1)(iii)에 의해 $\chi_R$은 재귀 함수이고, [[decidable-set-and-relation|재귀 관계와 결정가능 집합]]의 정의에 의해 $R$은 재귀 관계이다.

**(3)** 함수: (가)와 (나)가 동치인 것은 [[class-c-functions|함수의 집합 C]]의 (3)이다. (가)이면 [[recursive-functions-are-representable-in-q|재귀 함수는 𝖰 에서 표현가능하다]]의 (1)에 의해 (다)이고, (다)이면 (1)(iii)에 의해 (가)이다. 관계: (가)와 (나)가 동치인 것은 함수의 집합 C 의 (3)이다. (가)이면 재귀 함수는 𝖰 에서 표현가능하다의 (2)에 의해 (다)이고, (다)이면 (2)에 의해 (가)이다.
:::

## 예시와 반례

:::example[다음 수 함수의 값을 도출에서 찾기]
[[composition-and-minimization-preserve-representability|합성과 정칙 최소화는 𝖰 에서의 표현가능성을 지킨다]]의 (2)에 의해 $A = (x_2 \doteq \dot{s}\, x_1)$은 $\operatorname{Succ}$를 $\mathsf{Q}$에서 표현합니다. $k = 1$이고 $\operatorname{cd}_A(n, m) = \ulcorner \underline{m} \doteq \dot{s}\, \underline{n} \urcorner$입니다. $\dot{s}\, \underline{n}$은 숫자항 $\underline{n + 1}$이므로 [[numeral-and-substitution-are-primitive-recursive|숫자항과 닫힌 항의 대입은 원시 재귀이다]]의 (1)에 의해
$$
\begin{aligned}
&\operatorname{cd}_A(n, m) \\
&= \operatorname{conc}(\operatorname{conc}(31, \operatorname{num}(m)), \\
&\qquad \operatorname{num}(n + 1))
\end{aligned}
$$
입니다. $\operatorname{Wit}_A(n, s)$이면 (1)(iii)에 의해 $\operatorname{right}(s) = n + 1$이고, 찾기가 내는 값은 $\operatorname{Succ}(n) = n + 1$입니다.

이 찾기는 이론에서만 할 수 있는 것입니다. 숫자항의 괴델 수부터 빨리 커집니다. [[code-of-finite-sequence|유한열의 부호]]의 $\operatorname{app}$으로 쓰면 $\operatorname{num}(0) = 97$이고 $\operatorname{num}(1) = \operatorname{conc}(161, 97) = \operatorname{app}(161, 48) = 97 \cdot 2^{161}$이며, $\operatorname{num}(2) = \operatorname{app}(\operatorname{app}(161, 80), 48) = 97 \cdot 2^{161 \cdot 2^{161}}$입니다. 여기에 도출의 부호까지 짝지은 $s$를 $0$부터 하나씩 확인합니다.
:::

:::counterexample[첫째 조건만 만족하는 논리식으로 찾으면 틀린 값이 나올 수 있다]
$0$자리 함수 $\operatorname{Zero}$(값 $0$)와 $\operatorname{Const}^0_1$(값 $1$)을 생각합니다. $A = (x_1 \doteq x_1)$은 두 함수 모두에 대해 표현의 첫째 조건을 만족합니다. [[derivability-first-order|1차 논리의 도출 가능과 무모순]]의 (7)(viii)과 (3)에 의해 $\mathsf{Q} \vdash \underline{0} \doteq \underline{0}$이고 $\mathsf{Q} \vdash \underline{1} \doteq \underline{1}$이기 때문입니다. $k = 0$이므로 $\operatorname{Wit}_A$는 $1$자리 관계이고, $\mu s\, [\operatorname{Wit}_A(s)]$는 수 하나이며 그 오른쪽 성분도 수 하나입니다. 그 수가 $0$이면서 $1$일 수는 없으므로, 두 함수 가운데 적어도 하나에서 $\operatorname{right}(\mu s\, [\operatorname{Wit}_A(s)])$는 그 함수의 값이 아닙니다. $A$는 둘째 조건 $\mathsf{Q} \vdash \forall x_1\, (x_1 \doteq x_1 \to x_1 \doteq \underline{u})$를 어느 $u$에서도 만족하지 않습니다. 만족하면 같은 항목의 (7)(vi)로 $\underline{u + 1}$을 넣고 (7)(viii)의 $\underline{u + 1} \doteq \underline{u + 1}$과 (7)(iii)을 써서 $\mathsf{Q} \vdash \underline{u + 1} \doteq \underline{u}$가 되고, [[robinson-arithmetic|로빈슨 산술]]의 (3)에 의해 $\mathfrak{N} \models \underline{u + 1} \doteq \underline{u}$가 되어 틀립니다.
:::

## 확인 질문

:::check[(1)(iii)의 증명에서 $\mathsf{Q}$가 무모순이라는 것은 어디에 쓰이는가?]
증인의 오른쪽 성분이 $f(\vec{n})$이라는 단계에 쓰입니다. 그 단계가 인용하는 "$\mathsf{Q} \vdash A(\underline{\vec{n}}, \underline{m})$인 것은 정확히 $m = f(\vec{n})$일 때"는 [[representable-function-and-relation|𝖰 에서 표현가능한 함수와 관계]]의 (2)이고, 그 증명은 $m \ne f(\vec{n})$이면 $\mathsf{Q}$가 $\underline{m} \doteq \underline{f(\vec{n})}$과 그 부정을 둘 다 도출하게 되어 $\mathsf{Q}$의 무모순과 어긋난다는 것을 씁니다. 증인이 있다는 단계에는 쓰이지 않습니다.
:::

:::check[$\operatorname{Wit}_A$ 대신 "$\operatorname{Prf}_{\mathsf{Q}}(d, \operatorname{cd}_A(\vec{n}, m))$인 가장 작은 $d$"를 찾으면 왜 안 되는가?]
그 관계에는 $m$이 인자로 들어 있어서 $m$을 먼저 알아야 합니다. $m$은 바로 구하려는 값 $f(\vec{n})$입니다. 또 $m \ne f(\vec{n})$인 $m$을 넣으면 그런 $d$가 없으므로 그 최소화는 정칙이 아닙니다. 그래서 $d$와 $m$을 한 수 $s$에 담아 한꺼번에 찾습니다.
:::
