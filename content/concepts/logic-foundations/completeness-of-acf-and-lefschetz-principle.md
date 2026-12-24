---
title: 레프셰츠 원리
title_en: The Lefschetz principle
aliases: [Lefschetz principle, 표수를 정한 대수적으로 닫힌 체의 이론, 대수적으로 닫힌 체의 이론의 완전성, completeness of ACF_p, 표수 사이의 옮김, transfer between characteristics]
kind: theorem
field: logic-foundations
msc: ["03C60", "03C35", "12L12"]
level: undergrad
summary: 표수를 정하면 대수적으로 닫힌 체의 이론은 모든 문장을 가른다. 그래서 환의 언어의 문장은 복소수체에서 참이면 표수가 0 인 대수적으로 닫힌 체 모두에서 참이고, 유한 개를 뺀 모든 소수 p 에서 표수가 p 인 대수적으로 닫힌 체 모두에서 참이다. 거꾸로 무한히 많은 소수 p 에서 참이면 복소수체에서 참이다.
requires: [quantifier-elimination-for-algebraically-closed-fields, algebraically-closed-field, fields-as-structures, quantifier-elimination, theories-that-decide-every-sentence, theory-and-elementary-equivalence, finitely-axiomatizable-class, compactness-with-parameters, formula-with-parameters, validity-and-entailment-first-order, satisfaction-depends-on-free-variables, free-variables-and-sentences, prime-number, infinitely-many-primes, divisibility, finite-set, subset-of-finite-set, field, characteristic-of-a-ring, integers-modulo-n, complex-field, field-of-algebraic-numbers, transcendence-of-e, polynomial-ring-in-several-variables]
proof: full
sources:
  - ref: mathlib4-model-theory
    loc: "ACF_isSatisfiable, ACF_isComplete, finite_ACF_prime_not_realize_of_ACF_zero_realize, ACF_zero_realize_iff_infinite_ACF_prime_realize, ACF_zero_realize_iff_finite_ACF_prime_not_realize, Mathlib/ModelTheory/Algebra/Field/IsAlgClosed.lean:127–137, 162–235"
    checked: original
    note: "ACF_isComplete 이 (1)의 (ii)이고, 비가산 범주성으로 증명한다. (2)의 (나)와 (라)의 동치가 ACF_zero_realize_iff_finite_ACF_prime_not_realize, (나)와 (마)의 동치가 ACF_zero_realize_iff_infinite_ACF_prime_realize 이다. 뒤의 두 정리의 설명 글은 이것을 'Lefschetz principle' 이라 부른다. 표수 0 에서 참인 문장이 유한 개를 뺀 표수에서 참이라는 증명은 귀결을 내는 유한 부분집합을 잡고 그 안에 나오는 소수만 피하는 것이며, 이 항목의 증명도 같은 길이다."
  - ref: zambella-creche-model-theory
    loc: "Some algebraic structures 장, Algebraically closed fields 절, Corollary(corol_acf_completa)와 증명, algebraic.tex:668–676"
    checked: original
    note: "표수를 정한 이론이 complete 이고 비가산인 크기마다 범주적이라는 따름정리이다. 앞부분이 (1)의 (ii)에 해당한다."
  - ref: serre-finite-fields-infinite-fields
    loc: "§1 Automorphisms of the affine n-space, Exercises 1, 2 (p.2)"
    checked: original
    note: "Exercise 2 는 정수 계수 다항식들이 ℂ 안에 공통근을 갖는 것, 무한히 많은 소수 p 에서 원소가 p 개인 체 안에 공통근을 갖는 것, 유한 개를 뺀 모든 p 에서 표수가 p 인 어떤 체 안에 공통근을 갖는 것이 서로 같음을 보이라는 문제이다. (5)는 그 가운데 첫째와 셋째 조건을 대수적으로 닫힌 체로 말한 것이다. 출처의 둘째 조건은 원소가 p 개인 체 안의 공통근을 요구하므로 (5)의 (다)보다 강하다."
status: reviewed
review_note: "2026-12-24 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-24
added: 2026-12-23
---

:::statement
언어 $L_{\mathrm{ring}}$, 숫자항 $\underline{k}$, 문장의 집합 $\mathrm{Ch}_p$($p$는 소수이거나 $0$)와 체를 구조로 보는 약속은 [[fields-as-structures|체를 구조로 보기]]의 것이고, 대수적으로 닫힌 체와 이론 $T_{\mathrm{acf}}$는 [[algebraically-closed-field|대수적으로 닫힌 체]]의 것이다. "모든 문장을 가른다"는 [[theories-that-decide-every-sentence|모든 문장을 가르는 이론]]의 것이고, 초등 동치 $\equiv$는 [[theory-and-elementary-equivalence|이론과 초등 동치]], "유한 개의 문장으로 말할 수 있다"는 [[finitely-axiomatizable-class|유한 개의 문장으로 말할 수 있는 성질]], 만족가능과 $T \models A$는 [[validity-and-entailment-first-order|타당, 만족가능, 논리적 귀결 (1차 논리)]]의 것이다. 표수는 [[characteristic-of-a-ring|환의 표수]]의 것이다. $T_{\mathrm{acf}} \cup \mathrm{Ch}_p$의 모형은 정확히 표수가 $p$인 대수적으로 닫힌 체이다(대수적으로 닫힌 체의 (7)의 (i)). "유한 개를 뺀 모든 소수"는 어떤 유한집합에 들지 않는 모든 소수를, "무한히 많은 소수"는 그런 소수의 집합이 무한집합임을 뜻한다. 다음이 성립한다.

1. (표수를 정한 이론) $p$가 소수이거나 $0$이라 하자.
   - (i) $T_{\mathrm{acf}} \cup \mathrm{Ch}_p$는 만족가능하고 양화사를 제거한다.
   - (ii) $T_{\mathrm{acf}} \cup \mathrm{Ch}_p$는 모든 $L_{\mathrm{ring}}$-문장을 가른다. 따라서 $F$와 $F'$이 표수가 같은 대수적으로 닫힌 체이면 $F \equiv F'$이다. $L_{\mathrm{ring}}$-문장 $A$가 표수가 $p$인 어떤 대수적으로 닫힌 체에서 참이면, 표수가 $p$인 모든 대수적으로 닫힌 체에서 참이다.
2. (레프셰츠 원리) $L_{\mathrm{ring}}$-문장 $A$에 대하여 다음은 서로 동치이다.
   - (가) $A$는 $\mathbb{C}$에서 참이다.
   - (나) $A$는 표수가 $0$인 모든 대수적으로 닫힌 체에서 참이다.
   - (다) $A$는 표수가 $0$인 어떤 대수적으로 닫힌 체에서 참이다.
   - (라) 유한 개를 뺀 모든 소수 $p$에서, $A$는 표수가 $p$인 모든 대수적으로 닫힌 체에서 참이다.
   - (마) 무한히 많은 소수 $p$에서, $A$는 표수가 $p$인 어떤 대수적으로 닫힌 체에서 참이다.
3. (표수 $0$은 유한 개로 말할 수 없다) $T_{\mathrm{acf}} \cup \mathrm{Ch}_0$은 유한 개의 문장으로 말할 수 없다.
4. (문장이 참인 표수) $L_{\mathrm{ring}}$-문장 $A$에 대하여, 표수가 $p$인 대수적으로 닫힌 체에서 $A$가 참인 소수 $p$ 전체의 집합을 $\operatorname{Pc}(A)$라 하자.
   - (i) $A$가 $\mathbb{C}$에서 참이면 $\operatorname{Pc}(A)$에 들지 않는 소수는 유한 개이고, $\mathbb{C}$에서 거짓이면 $\operatorname{Pc}(A)$는 유한집합이다.
   - (ii) 거꾸로 $S$가 소수의 집합이고 $S$가 유한집합이거나 $S$에 들지 않는 소수가 유한 개이면, $S = \operatorname{Pc}(A)$인 $L_{\mathrm{ring}}$-문장 $A$가 있다.
5. (정수 계수 연립방정식) $n, r \ge 0$이고 $f_1, \dots, f_r, g \in \mathbb{Z}[X_1, \dots, X_n]$이라 하자. 체 $F$와 $F$의 원소의 길이 $n$인 열 $\vec{a}$에 대한 조건 "모든 $i$에서 $f_i(\vec{a}) = 0$이고 $g(\vec{a}) \ne 0$"을 생각하자. 다음은 서로 동치이다.
   - (가) $\mathbb{C}$에 이 조건을 만족하는 $\vec{a}$가 있다.
   - (나) 유한 개를 뺀 모든 소수 $p$에서, 표수가 $p$인 모든 대수적으로 닫힌 체에 이 조건을 만족하는 $\vec{a}$가 있다.
   - (다) 무한히 많은 소수 $p$에서, 표수가 $p$인 어떤 대수적으로 닫힌 체에 이 조건을 만족하는 $\vec{a}$가 있다.
:::

:::english
The language $L_{\mathrm{ring}}$, the numerals $\underline{k}$, the sets of sentences $\mathrm{Ch}_p$ for $p$ a prime or $0$, and fields as structures are those of the entry on fields as structures; algebraically closed fields and the theory $T_{\mathrm{acf}}$ are those of the entry on algebraically closed fields. "Decides every sentence", elementary equivalence $\equiv$, "expressible by finitely many sentences", satisfiability, $T \models A$ and the characteristic are those of the corresponding entries. The models of $T_{\mathrm{acf}} \cup \mathrm{Ch}_p$ are exactly the algebraically closed fields of characteristic $p$. "All but finitely many primes" means all primes outside some finite set, and "infinitely many primes" means that the set of such primes is infinite.

1. (The theory with fixed characteristic) Let $p$ be a prime or $0$.
   - (i) $T_{\mathrm{acf}} \cup \mathrm{Ch}_p$ is satisfiable and has quantifier elimination.
   - (ii) $T_{\mathrm{acf}} \cup \mathrm{Ch}_p$ decides every $L_{\mathrm{ring}}$-sentence. Hence if $F$ and $F'$ are algebraically closed fields of the same characteristic, then $F \equiv F'$. If an $L_{\mathrm{ring}}$-sentence $A$ is true in some algebraically closed field of characteristic $p$, it is true in every algebraically closed field of characteristic $p$.
2. (Lefschetz principle) For an $L_{\mathrm{ring}}$-sentence $A$ the following are equivalent.
   - (가) $A$ is true in $\mathbb{C}$.
   - (나) $A$ is true in every algebraically closed field of characteristic $0$.
   - (다) $A$ is true in some algebraically closed field of characteristic $0$.
   - (라) For all but finitely many primes $p$, $A$ is true in every algebraically closed field of characteristic $p$.
   - (마) For infinitely many primes $p$, $A$ is true in some algebraically closed field of characteristic $p$.
3. (Characteristic $0$ is not finitely expressible) $T_{\mathrm{acf}} \cup \mathrm{Ch}_0$ is not expressible by finitely many sentences.
4. (The characteristics where a sentence holds) For an $L_{\mathrm{ring}}$-sentence $A$ let $\operatorname{Pc}(A)$ be the set of primes $p$ such that $A$ is true in the algebraically closed fields of characteristic $p$.
   - (i) If $A$ is true in $\mathbb{C}$, only finitely many primes are outside $\operatorname{Pc}(A)$; if $A$ is false in $\mathbb{C}$, then $\operatorname{Pc}(A)$ is finite.
   - (ii) Conversely, if $S$ is a set of primes such that $S$ is finite or only finitely many primes are outside $S$, then $S = \operatorname{Pc}(A)$ for some $L_{\mathrm{ring}}$-sentence $A$.
5. (Systems with integer coefficients) Let $n, r \ge 0$ and $f_1, \dots, f_r, g \in \mathbb{Z}[X_1, \dots, X_n]$. For a field $F$ and a sequence $\vec{a}$ of length $n$ of elements of $F$ consider the condition "$f_i(\vec{a}) = 0$ for all $i$ and $g(\vec{a}) \ne 0$". The following are equivalent.
   - (가) Some $\vec{a}$ in $\mathbb{C}$ satisfies this condition.
   - (나) For all but finitely many primes $p$, every algebraically closed field of characteristic $p$ contains an $\vec{a}$ satisfying this condition.
   - (다) For infinitely many primes $p$, some algebraically closed field of characteristic $p$ contains an $\vec{a}$ satisfying this condition.
:::

## 직관

양화사를 없애고 나면 문장에는 변수가 남지 않습니다. 남는 것은 "정수 $k$가 이 체에서 $0$인가"라는 물음을 연결사로 이은 것뿐이고, 그 답은 표수가 정합니다. 그래서 대수적으로 닫힌 체에서 환의 언어의 문장이 참인지는 표수만 알면 정해집니다. 복소수체에는 극한도 넓이도 있지만, 더하기와 곱하기만으로 적은 문장은 그런 것을 보지 못합니다.

표수가 $0$이라는 말은 "$2 \ne 0$, $3 \ne 0$, $5 \ne 0$, …"이라는 무한히 많은 문장입니다. 증명 하나는 이 가운데 유한 개만 쓸 수 있습니다. 표수가 $0$인 체에서 참인 문장이 $2$, $3$, $5$가 $0$이 아니라는 것만으로 증명된다면, 표수가 $7$인 체에서도 같은 증명이 통합니다. 콤팩트성 정리가 이 생각을 정확히 합니다.

쓸모가 있는 것은 거꾸로 된 방향입니다. 표수가 $p$인 대수적으로 닫힌 체 가운데에는 원소를 유한 개 잡으면 언제나 유한 부분체 안에 드는 것이 있습니다. 거기서는 개수를 세어 증명할 수 있습니다. 모든 소수에서 그렇게 증명한 문장은 복소수체에서도 참입니다. [[ax-grothendieck-theorem|액스–그로텐디크 정리]]가 그렇게 증명됩니다.

"레프셰츠 원리"는 위상수학의 "레프셰츠 고정점 정리"와 다른 것입니다.

## 증명

:::idea
양화사를 제거하는 이론이 모든 문장을 가르는지는 원자 문장만 보면 된다. 원자 $L_{\mathrm{ring}}$-문장은 어떤 정수가 $0$이라는 말이므로 표수가 답을 정한다. (2)는 이것과 콤팩트성 정리에서 나온다.
:::

:::hint
$n = 0$이면 $\mathbb{Z}[X_1, \dots, X_n]$의 원소는 정수이다. 원자 문장은 체에서 무엇을 말하는가?
:::

:::hint
(2)의 (마)에서 (가)는 $\neg A$에 (가)에서 (라)로 가는 방향을 쓰면 된다. 유한 개를 뺀 모든 소수와 무한히 많은 소수에는 공통의 소수가 있다.
:::

:::proof
"구조의 (n)"은 [[fields-as-structures|체를 구조로 보기]]의 (n), "닫힌 체의 (n)"은 [[algebraically-closed-field|대수적으로 닫힌 체]]의 (n)이다. 소수 전체의 집합은 무한집합이다. $2$가 소수이므로 공집합이 아니고, 유한집합이라면 그 원소를 모두 늘어놓은 $p_1, \dots, p_n$에 없는 소수가 있어([[infinitely-many-primes|소수는 무한히 많다]]) 모순이기 때문이다. 유한집합의 부분집합과 유한한 두 집합의 합집합은 유한집합이므로, 유한 개를 뺀 모든 소수의 집합은 무한집합이고, 무한히 많은 소수와 유한 개를 뺀 모든 소수에는 공통의 소수가 있다.

**1의 증명.** (i) 만족가능하다는 것은 닫힌 체의 (7)의 (i)이다. [[quantifier-elimination-for-algebraically-closed-fields|대수적으로 닫힌 체의 양화사 제거]]의 (2)와 [[quantifier-elimination|양화사 제거]]의 (7)에 의해 $T_{\mathrm{acf}} \cup \mathrm{Ch}_p$도 양화사를 제거한다.

(ii) (i)과 양화사 제거의 (6)의 (i)에 의해, 원자 논리식인 모든 문장 $C$에서 $T_{\mathrm{acf}} \cup \mathrm{Ch}_p \models C$이거나 $T_{\mathrm{acf}} \cup \mathrm{Ch}_p \models \neg C$임을 보이면 된다. 구조의 (4)의 (ii)를 $n = 0$에 쓰면, 어떤 정수 $k$가 있어 모든 체 $F$에서 $F \models C$인 것은 정확히 $F$에서 $k \cdot 1 = 0$일 때이다. [[characteristic-of-a-ring|환의 표수]]의 (1)에 의해 이것은 $F$의 표수가 $k$를 나눈다는 것과 같다. $T_{\mathrm{acf}} \cup \mathrm{Ch}_p$의 모형은 모두 표수가 $p$이므로, $p \mid k$이면 모든 모형에서 $C$가 참이고 아니면 모든 모형에서 $\neg C$가 참이다($p = 0$이면 $p \mid k$는 $k = 0$이라는 뜻이다).

나머지는 (i)의 만족가능과 [[theories-that-decide-every-sentence|모든 문장을 가르는 이론]]의 (2), 그리고 초등 동치의 뜻에서 나온다.

**2의 증명.** $\mathbb{C}$는 대수적으로 닫힌 체이고(닫힌 체의 (3)의 (i)) 표수는 $0$이다. 환 준동형 $\iota : \mathbb{R} \to \mathbb{C}$가 단사이고 $\mathbb{R}$의 표수가 $0$이기 때문이다([[complex-field|복소수체]]의 (2), 환의 표수의 (4), (5)). 그래서 (가)이면 (다)이고, (다)이면 (1)의 (ii)에 의해 (나)이며, (나)이면 (가)이다.

(나)에서 (라). $T_{\mathrm{acf}} \cup \mathrm{Ch}_0 \models A$이다. [[compactness-with-parameters|매개 상수와 원소가 있는 콤팩트성]]의 (2)에 의해 $\Gamma_0 \models A$인 유한 부분집합 $\Gamma_0 \subseteq T_{\mathrm{acf}} \cup \mathrm{Ch}_0$이 있다. $\neg\, \underline{q} \doteq \dot{0}$이 $\Gamma_0$의 원소인 소수 $q$ 전체의 집합 $S$는 유한집합이다. 소수 $p \notin S$와 표수가 $p$인 대수적으로 닫힌 체 $F$를 잡자. $F \models T_{\mathrm{acf}}$이다. $q \in S$이면 $q \ne p$인 소수이므로 $p$는 $q$를 나누지 않고, 구조의 (6)의 (i)에 의해 $F \models \neg\, \underline{q} \doteq \dot{0}$이다. 따라서 $F \models \Gamma_0$이고 $F \models A$이다.

(라)에서 (마). 유한 개를 뺀 모든 소수의 집합은 무한집합이고, 소수 $p$마다 표수가 $p$인 대수적으로 닫힌 체가 있다(닫힌 체의 (7)의 (i)).

(마)에서 (가). (가)가 아니면 $\neg A$가 $\mathbb{C}$에서 참이다. 이미 보인 (가)에서 (라)로 가는 방향을 $\neg A$에 쓰면, 유한 개를 뺀 모든 소수 $p$에서 표수가 $p$인 모든 대수적으로 닫힌 체에서 $\neg A$가 참이다. (마)의 소수 가운데 이런 $p$가 있고, 표수가 $p$이고 $A$가 참인 대수적으로 닫힌 체에서 $\neg A$도 참이 되어 모순이다.

**3의 증명.** 유한 개의 문장으로 말할 수 있다면 [[finitely-axiomatizable-class|유한 개의 문장으로 말할 수 있는 성질]]의 (2)의 (다)에 의해 $T_{\mathrm{acf}} \cup \mathrm{Ch}_0$과 $\{C\}$가 같은 모형을 갖는 $L_{\mathrm{ring}}$-문장 $C$가 있다. $C$는 $\mathbb{C}$에서 참이므로 (2)에 의해 어떤 소수 $p$와 표수가 $p$인 대수적으로 닫힌 체 $F$에서 참이다. 그러면 $F$는 $\mathrm{Ch}_0$의 모형이므로 표수가 $0$이어서 모순이다.

**4의 증명.** (1)의 (ii)에 의해 $p \in \operatorname{Pc}(A)$인 것은 표수가 $p$인 어떤 대수적으로 닫힌 체에서 $A$가 참이라는 것과도, 그런 모든 체에서 참이라는 것과도 같다. (i) $A$가 $\mathbb{C}$에서 참이면 (2)의 (라)가 주장이다. 거짓이면 $\neg A$가 $\mathbb{C}$에서 참이고, $\operatorname{Pc}(\neg A)$에 들지 않는 소수 전체가 $\operatorname{Pc}(A)$이다.

(ii) $S = \{p_1, \dots, p_k\}$가 유한집합이면 $A = \bigvee_{i=1}^{k} \underline{p_i} \doteq \dot{0}$으로 둔다($k = 0$이면 $\bot$). 표수가 소수 $p$인 체에서 $\underline{p_i} \doteq \dot{0}$이 참인 것은 정확히 $p \mid p_i$, 곧 $p = p_i$일 때이다(구조의 (6)의 (i)). $S$에 들지 않는 소수가 유한 개이면 그 소수들로 만든 문장의 부정을 $A$로 둔다.

**5의 증명.** $A = \exists x_1 \cdots \exists x_n \bigl(\bigwedge_{i=1}^{r} [f_i = 0] \land \neg\, [g = 0]\bigr)$으로 둔다. [[formula-with-parameters|원소를 넣은 논리식]]의 (2), (4), (8)과 구조의 (4)의 (i)에 의해, 체 $F$에서 $A$가 참인 것은 정확히 조건을 만족하는 $F$의 원소의 열이 있을 때이다. $A$에 (2)의 (가), (라), (마)를 쓴다.
:::

## 예시와 반례

:::example[근의 개수가 달라지는 표수]
$A$를 "$X_1^2 - 2 = 0$과 $X_2^2 - 2 = 0$을 만족하는 서로 다른 두 원소가 있다"는 문장이라 합시다. $\mathbb{C}$에서 참입니다. 표수가 $p$인 대수적으로 닫힌 체에는 $a^2 = 2$인 $a$가 있고, $-a$도 근입니다. $a = -a$인 것은 정확히 $2a = 0$일 때입니다. $p \ne 2$이면 $2 \ne 0$이고 $a^2 = 2 \ne 0$이므로 $a \ne -a$입니다. $p = 2$이면 $2 = 0$이어서 근은 $0$뿐입니다. 그래서 $\operatorname{Pc}(A)$는 $2$가 아닌 소수 전체입니다.
:::

:::example[복소수체와 대수적 수의 체]
$\mathbb{C}$와 $\mathbb{A}$는 둘 다 표수가 $0$인 대수적으로 닫힌 체이므로 $\mathbb{C} \equiv \mathbb{A}$입니다. 그러나 둘은 동형이 아닙니다. $\mathbb{C}$에는 초월수 $e$가 있습니다([[transcendence-of-e|e 는 초월수이다]]의 (2)). 환 동형사상 $\varphi : \mathbb{C} \to \mathbb{A}$가 있다면 $\varphi(e)$는 $0$이 아닌 정수 계수 다항식 $f$의 근이고, $\varphi$는 정수배를 지키는 단사이므로 $e$도 $f$의 근이 되어 모순입니다. 이 차이는 $L_{\mathrm{ring}}$-문장으로 적을 수 없습니다. "어떤 정수 계수 다항식의 근도 아니다"는 다항식마다 조건이 하나씩 붙는 무한히 많은 조건입니다.
:::

:::counterexample[대수적으로 닫혀 있지 않은 체 사이의 옮김]
(2)에서 대수적으로 닫혀 있다는 말을 뺄 수 없습니다. 문장 $\exists x_1 [X_1^2 + 1 = 0]$은 $\mathbb{R}$에서 거짓이지만, 표수가 $0$인 체 $\mathbb{C}$에서는 참입니다. 표수가 같아도 체에 따라 참과 거짓이 갈립니다.
:::

## 확인 질문

:::check[(2)의 (라)에서 "유한 개를 뺀"을 지울 수 있나요?]
지울 수 없습니다. 문장 $\neg\, \underline{2} \doteq \dot{0}$은 $\mathbb{C}$에서 참이지만 표수가 $2$인 체에서는 거짓입니다. 거꾸로 $\underline{2} \doteq \dot{0}$은 소수 하나에서 참이고 $\mathbb{C}$에서 거짓이므로, (마)의 "무한히 많은"을 "어떤"으로 바꿀 수도 없습니다.
:::

:::check[$T_{\mathrm{acf}}$는 모든 $L_{\mathrm{ring}}$-문장을 가르나요?]
가르지 않습니다. $\underline{2} \doteq \dot{0}$은 표수가 $2$인 모형에서 참이고 $\mathbb{C}$에서 거짓이므로, 이 문장도 그 부정도 $T_{\mathrm{acf}}$에서 따라 나오지 않습니다. $T_{\mathrm{acf}}$는 양화사를 제거하지만, 원자 문장 가운데 어느 것이 참인지는 표수를 알아야 정해집니다.
:::
