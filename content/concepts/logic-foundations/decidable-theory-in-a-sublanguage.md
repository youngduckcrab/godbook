---
title: 부분 언어의 이론의 결정가능성
title_en: Decidability of theories in a sublanguage of arithmetic
aliases: [부분 언어에서 모든 문장을 가르는 이론, 이론의 결정가능성, 공리꼴의 결정가능성, 다음 수의 이론의 결정가능성, decidable theory, decidability of a complete theory, axiom schema]
kind: theorem
field: logic-foundations
msc: ["03B25", "03D35", "03C10"]
level: undergrad
summary: 산술의 언어의 기호 가운데 일부만 쓰는 언어 L 에서, 결정가능한 문장 집합 T 가 모든 L-문장을 가르면 T 에서 따라 나오는 L-문장 전체는 결정가능하다. 그래서 T 의 모형 하나에서 참인 L-문장 전체도 결정가능하다. 공리꼴로 주어진 무한한 공리 집합이 결정가능하다는 것을 확인하는 방법을 함께 증명하고, 정수에서 다음 수를 주는 함수의 이론에 쓴다.
requires: [complete-axiomatizable-theory-is-decidable, axiomatizable-theory, theories-that-decide-every-sentence, theory-and-elementary-equivalence, quantifier-elimination-criterion, completeness-theorem, derivability-first-order, validity-and-entailment-first-order, first-order-language, free-variables-and-sentences, term-and-first-order-formula, structure-for-a-language, satisfaction-depends-on-free-variables, reduct-and-expansion-of-structures, godel-numbering-of-strings, codes-of-terms-and-formulas-are-primitive-recursive, numeral-and-substitution-are-primitive-recursive, code-of-finite-sequence, primitive-recursive-function, partial-recursive-function, primitive-recursive-relation, decidable-set-and-relation, computably-enumerable-set, decidable-iff-set-and-complement-ce, robinson-arithmetic, q-is-undecidable, true-arithmetic-is-not-axiomatizable]
proof: full
sources:
  - ref: open-logic-project-text
    loc: "Theories and Computability 장, Axiomatizable Complete Theories are Decidable 절, content/incompleteness/theories-computability/complete-decidable.tex:13–37; Introduction to Incompleteness 장, Undecidability and Incompleteness 절, 정리와 그 증명, content/incompleteness/introduction/undecidability.tex:74–97"
    checked: original
    note: "출처의 Lemma(16–19행)는 공리화 가능하고 complete 인 이론이 결정가능하다는 것이고, 증명(21–37행)은 모순인 경우를 먼저 떼어 낸 뒤 A 와 ¬A 의 도출을 함께 찾거나, 여집합이 계산 가능 열거임을 보인다. 이 항목의 (3)은 둘째 길을 L-문장에만 쓴 것이다. T 가 L_A-문장을 모두 가르지 않아도 되므로, 출처의 Lemma 를 L_A 에 그대로 쓴 것이 아니라 같은 논법을 L 에서 다시 한다. undecidability.tex 의 정리는 같은 진술이고, 정리를 모두 늘어놓으며 A 나 ¬A 가 나타나기를 기다리는 증명을 적는다. 이 항목의 직관이 이 설명과 겹친다."
  - ref: cohen-mahboubi-real-closed-fields
    loc: "6.3. Decidability of the theory of real closed fields and consequences, 첫 문단, p.34"
    checked: original
    note: "출처는 양화사 제거에서 결정 가능성이 나온다는 것이 잘 알려져 있다고 적고, 실폐체의 이론에서 양화사를 없앤 뒤 참을 셈하는 절차를 만든다. (6)은 다음 수의 이론에서 양화사 제거로 모든 문장을 가른다는 것을 얻은 뒤 (3)을 쓰므로, 양화사 없는 논리식을 셈하는 대신 도출을 늘어놓는다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
언어는 [[first-order-language|1차 언어]]의 것이고, 산술의 언어 $L_A = \{\dot{0}, \dot{s}, \dot{+}, \dot{\times}, \dot{<}\}$는 [[structure-for-a-language|L-구조]]의 (4)의 것이며, $\mathrm{Sent}_L$은 [[free-variables-and-sentences|자유롭게 나오는 변수와 문장]]의 것이다. $T \models A$와 만족가능은 [[validity-and-entailment-first-order|타당, 만족가능, 논리적 귀결 (1차 논리)]]의 것이고, $\vdash_L$은 [[derivability-first-order|1차 논리의 도출 가능과 무모순]]의 것이며, $L$-이론과 $\operatorname{Th}(\mathfrak{M})$은 [[theory-and-elementary-equivalence|이론과 초등 동치]]의 것이고, "모든 문장을 가른다"는 [[theories-that-decide-every-sentence|모든 문장을 가르는 이론]]의 것이다. 괴델 수 $\ulcorner A \urcorner$, $\ulcorner Y \urcorner$와 $\operatorname{sc}[L]$은 [[godel-numbering-of-strings|기호열의 괴델 수]]의 것이다. 결정가능한 문장 집합은 [[axiomatizable-theory|결정가능한 공리 집합과 정리 전체]]의 것이고, $\Theta_\Gamma$는 [[complete-axiomatizable-theory-is-decidable|모든 문장을 가르는 결정가능한 공리 집합의 정리 전체는 결정가능하다]]의 것이다. $k$자리 함수, 원시 재귀 관계, 재귀 관계, 결정가능 집합, 계산 가능 열거 집합은 [[primitive-recursive-function|원시 재귀 함수]], [[primitive-recursive-relation|원시 재귀 관계]], [[decidable-set-and-relation|재귀 관계와 결정가능 집합]], [[computably-enumerable-set|계산 가능 열거 집합]]의 것이며, 재귀 함수는 [[partial-recursive-function|부분 재귀 함수와 재귀 함수]]의 것이다. $T_{\mathrm{suc}}$와 $\mathfrak{Z}$는 [[quantifier-elimination-criterion|양화사 제거의 판정]]의 것이다.

아래에서 $L$은 $L \subseteq L_A$인 언어이고 $T$는 $L$-이론이다. $\mathrm{Sent}_L \subseteq \mathrm{Sent}_{L_A}$이므로 $T$는 $L_A$-문장의 집합이기도 하다. $T$에서 따라 나오는 $L$-문장의 괴델 수 전체의 집합을
$$
\begin{aligned}
\Theta^L_T = \{&\ulcorner A \urcorner : A \in \mathrm{Sent}_L, \\
&T \models A\}
\end{aligned}
$$
로 쓴다. 다음이 성립한다.

1. (언어를 넓혀도 같다)
   - (i) $\operatorname{sc}[L]$과 $\ulcorner \mathrm{Sent}_L \urcorner$은 원시 재귀 관계이다.
   - (ii) $A$가 $L$-문장이면 $T \models A$인 것과 $T \vdash_L A$인 것과 $T \vdash_{L_A} A$인 것은 서로 같다. 그래서 $\Theta^L_T$는 $\Theta_T$의 원소 가운데 $L$-문장의 괴델 수인 것 전체이다. 특히 $\Theta^{L_A}_T = \Theta_T$이다.
2. (계산 가능 열거) $T$가 결정가능하면 $\Theta^L_T$는 계산 가능 열거 집합이다.
3. (결정가능) $T$가 결정가능하고 모든 $L$-문장을 가르면, 곧 모든 $L$-문장 $A$에서 $T \models A$이거나 $T \models \neg A$이면, $\Theta^L_T$는 결정가능 집합이다. $T$가 $L$에 들지 않는 기호가 나오는 $L_A$-문장까지 가를 필요는 없다.
4. (모형에서 참인 문장) $T$가 (3)의 가정을 만족하고 $L$-구조 $\mathfrak{M}$이 $T$의 모형이면, $\mathfrak{M}$에서 참인 $L$-문장 전체의 집합 $\operatorname{Th}(\mathfrak{M})$은 결정가능하다. 곧 $\{\ulcorner A \urcorner : A \in \mathrm{Sent}_L,\ \mathfrak{M} \models A\}$는 결정가능 집합이고, 이것은 $\Theta^L_T$와 같다.
5. (공리꼴)
   - (i) $\mathrm{Sent}_{L_A}$의 유한 부분집합은 결정가능하고, 결정가능한 두 문장 집합의 합집합은 결정가능하다.
   - (ii) $k \ge 1$이고 $f$가 $k$자리 재귀 함수로서, 모든 $\langle n_1, \dots, n_k \rangle$에서 $f(n_1, \dots, n_k)$가 $L$-문장의 괴델 수이고 $1 \le i \le k$인 모든 $i$에서 $n_i \le f(n_1, \dots, n_k)$라 하자. 그러면 괴델 수가 $f$의 값인 $L$-문장 전체의 집합은 결정가능하다.
6. (다음 수의 이론) $T_{\mathrm{suc}}$는 결정가능하다. 정의역이 $\mathbb{Z}$이고 $\dot{s}$를 $1$을 더하는 함수로 해석한 구조 $\mathfrak{Z}$에서 참인 $\{\dot{s}\}$-문장 전체의 집합은 결정가능하다.
:::

:::english
Let $L$ be a language with $L \subseteq L_A$ and $T$ an $L$-theory. Since $\mathrm{Sent}_L \subseteq \mathrm{Sent}_{L_A}$, $T$ is also a set of $L_A$-sentences. Write $\Theta^L_T = \{\ulcorner A \urcorner : A \in \mathrm{Sent}_L,\ T \models A\}$ for the set of Gödel numbers of the $L$-sentences that follow from $T$. The following hold.

1. (Enlarging the language changes nothing)
   - (i) $\operatorname{sc}[L]$ and $\ulcorner \mathrm{Sent}_L \urcorner$ are primitive recursive relations.
   - (ii) For an $L$-sentence $A$, the statements $T \models A$, $T \vdash_L A$ and $T \vdash_{L_A} A$ are equivalent. Hence $\Theta^L_T$ consists of the elements of $\Theta_T$ that are Gödel numbers of $L$-sentences. In particular $\Theta^{L_A}_T = \Theta_T$.
2. (Computable enumerability) If $T$ is decidable, then $\Theta^L_T$ is computably enumerable.
3. (Decidability) If $T$ is decidable and decides every $L$-sentence, that is, $T \models A$ or $T \models \neg A$ for every $L$-sentence $A$, then $\Theta^L_T$ is a decidable set. $T$ need not decide the $L_A$-sentences in which symbols outside $L$ occur.
4. (Sentences true in a model) If $T$ satisfies the hypotheses of (3) and the $L$-structure $\mathfrak{M}$ is a model of $T$, then the set $\operatorname{Th}(\mathfrak{M})$ of all $L$-sentences true in $\mathfrak{M}$ is decidable. That is, $\{\ulcorner A \urcorner : A \in \mathrm{Sent}_L,\ \mathfrak{M} \models A\}$ is a decidable set, and it equals $\Theta^L_T$.
5. (Axiom schemas)
   - (i) Finite subsets of $\mathrm{Sent}_{L_A}$ are decidable, and the union of two decidable sets of sentences is decidable.
   - (ii) Let $k \ge 1$ and let $f$ be a $k$-place recursive function such that for all $\langle n_1, \dots, n_k \rangle$, $f(n_1, \dots, n_k)$ is the Gödel number of an $L$-sentence and $n_i \le f(n_1, \dots, n_k)$ for all $1 \le i \le k$. Then the set of all $L$-sentences whose Gödel number is a value of $f$ is decidable.
6. (The theory of successor) $T_{\mathrm{suc}}$ is decidable. The set of all $\{\dot{s}\}$-sentences true in the structure $\mathfrak{Z}$ with domain $\mathbb{Z}$, in which $\dot{s}$ is interpreted as adding $1$, is decidable.
:::

## 직관

어떤 문장이 공리에서 따라 나오는지 알고 싶을 때, 도출을 차례로 만들어 보면 따라 나오는 문장은 언젠가 나타납니다. 나타나지 않을 때가 문제입니다. 아직 안 나온 것인지 영영 안 나올 것인지 알 수 없기 때문입니다. 이론이 모든 문장을 가르면 이 어려움이 없어집니다. 문장 자신과 그 부정 가운데 하나는 반드시 나타나므로 둘을 함께 기다리면 됩니다.

계산 가능성과 불완전성 정리 강의에서 이 논법을 산술의 언어 $L_A$에서 했습니다. 여기서는 $L_A$의 기호 가운데 일부만 쓰는 이론에 씁니다. 그런 이론은 쓰지 않는 기호가 나오는 문장을 가르지 못하는 것이 보통이므로 앞의 정리를 그대로 쓸 수 없습니다. 묻는 문장을 $L$-문장으로 한정하면 같은 논법이 통합니다.

이 정리는 어떤 함수가 재귀 함수라는 것만 말합니다. 답을 얻는 데 걸리는 시간에 대해서는 아무 말도 하지 않습니다.

## 증명

:::idea
$L$-문장이 $T$에서 따라 나오는 것은 $L$에서 도출되는 것과도, $L_A$에서 도출되는 것과도 같다. 그래서 $L_A$에 대해 만들어 둔 증명 관계를 그대로 쓰고, $L$-문장의 괴델 수인지를 판정하는 원시 재귀 관계를 함께 건다. $T$가 만족가능하고 모든 $L$-문장을 가르면 $\Theta^L_T$의 여집합도 계산 가능 열거 집합이다.
:::

:::hint
$a$가 $\Theta^L_T$의 원소가 아닌 까닭은 두 가지이다. $a$가 $L$-문장의 괴델 수가 아니거나, 어떤 $L$-문장 $A$의 괴델 수인데 $T \models \neg A$이다. 각각 무엇을 증인으로 삼으면 되는가?
:::

:::hint
(5)의 (ii)에서 $a = f(n_1, \dots, n_k)$이면 $n_i$는 모두 $a$ 이하이다. 찾아볼 곳이 유한하다.
:::

:::proof
**(1)** (i) $L$은 유한집합 $L_A$의 부분집합이므로 $\operatorname{sc}[L]$은 유한 개의 수 $e_1, \dots, e_r$에 대한 $\langle e_1 \rangle, \dots, \langle e_r \rangle$ 전체이다. $c = e$인 $\langle c \rangle$ 전체는 $\langle c, d \rangle$에 대한 관계 $c = d$에 $c$와 상수함수 $\operatorname{Const}^1_e$를 넣은 것이므로 원시 재귀 관계이다([[primitive-recursive-relation|원시 재귀 관계]]의 (1), (3)). $r \ge 1$이면 같은 항목의 (2)로 합집합을 만들고, $r = 0$이면 [[godel-numbering-of-strings|기호열의 괴델 수]]의 (4)의 (iii)을 쓴다. $\operatorname{sc}[L]$이 원시 재귀이므로 [[codes-of-terms-and-formulas-are-primitive-recursive|항과 논리식의 괴델 수는 원시 재귀로 판정된다]]의 (7)에 의해 $\ulcorner \mathrm{Sent}_L \urcorner$도 원시 재귀 관계이다.

(ii) $T$와 $A$는 $L$-문장으로도 $L_A$-문장으로도 볼 수 있고, [[validity-and-entailment-first-order|타당, 만족가능, 논리적 귀결 (1차 논리)]]의 (1)에 의해 $T \models A$는 어느 쪽으로 보아도 같은 말이다. [[completeness-theorem|완전성 정리]]의 (3)의 (i)을 언어 $L$과 $L_A$에 각각 쓰면 $T \vdash_L A$와 $T \vdash_{L_A} A$가 모두 $T \models A$와 같다. $\Theta_T$는 $T \vdash_{L_A} A$인 $L_A$-문장 $A$의 괴델 수 전체이고 괴델 수 매기기는 단사이므로(기호열의 괴델 수의 (2)의 (i)) 둘째 문장이 나온다.

**(2)** [[axiomatizable-theory|결정가능한 공리 집합과 정리 전체]]의 (5)에 의해 $\Theta_T$는 계산 가능 열거 집합이다. (1)의 (i)과 [[decidable-set-and-relation|재귀 관계와 결정가능 집합]]의 (1), (7)에 의해 $L$-문장의 괴델 수 전체의 집합은 결정가능 집합이고, [[computably-enumerable-set|계산 가능 열거 집합]]의 (1)에 의해 계산 가능 열거 집합이다. (1)의 (ii)에 의해 $\Theta^L_T$는 이 두 집합의 교집합이므로 같은 항목의 (2)를 쓴다.

**(3)** $T$가 만족 불가능하면 모든 $L$-문장 $A$에서 $T \models A$이므로 $\Theta^L_T$는 $L$-문장의 괴델 수 전체의 집합이고, (2)의 증명에서 보았듯 결정가능 집합이다.

$T$가 만족가능하다고 하자. $W_T$를 결정가능한 공리 집합과 정리 전체의 (5)의 $2$자리 재귀 관계라 하자. 곧 수 $a$에서 $a \in \Theta_T$인 것은 정확히 $W_T(a, d)$인 수 $d$가 있을 때이다. $\langle a, d \rangle$에 대한 관계 $V$를
$$
\begin{gathered}
a \notin \ulcorner \mathrm{Sent}_L \urcorner \text{이거나} \\
W_T(\operatorname{conc}(7, a), d)
\end{gathered}
$$
로 정한다. $\operatorname{conc}$은 [[code-of-finite-sequence|유한열의 부호]]의 원시 재귀 함수이고, $\langle a, d \rangle$에서의 값이 $\operatorname{conc}(7, a)$인 함수와 $d$인 함수는 원시 재귀 함수이다. 재귀 관계와 결정가능 집합의 (1), (2), (3)에 의해 $V$는 재귀 관계이다. 모든 수 $a$에서
$$
\begin{gathered}
a \notin \Theta^L_T \text{인 것은 정확히} \\
V(a, d) \text{인 수 } d \text{가 있을 때}
\end{gathered}
$$
임을 보인다. $a \notin \ulcorner \mathrm{Sent}_L \urcorner$이면 $a \notin \Theta^L_T$이고 모든 $d$에서 $V(a, d)$이다. $a \in \ulcorner \mathrm{Sent}_L \urcorner$이라 하고 $a = \ulcorner A \urcorner$인 하나뿐인 $L$-문장 $A$를 잡자. $\neg A$도 $L$-문장이고 [[numeral-and-substitution-are-primitive-recursive|숫자항과 닫힌 항의 대입은 원시 재귀이다]]의 (1)에 의해 $\operatorname{conc}(7, a) = \ulcorner \neg A \urcorner$이다. $V(a, d)$인 $d$가 있는 것은 $\ulcorner \neg A \urcorner \in \Theta_T$라는 것과, (1)의 (ii)에 의해 $T \models \neg A$라는 것과 같다. $T$가 만족가능하고 모든 $L$-문장을 가르므로 [[theories-that-decide-every-sentence|모든 문장을 가르는 이론]]의 (2)에 의해 이것은 $T \models A$가 아니라는 것, 곧 $a \notin \Theta^L_T$라는 것과 같다.

따라서 $\Theta^L_T$의 여집합은 계산 가능 열거 집합이다. (2)에 의해 $\Theta^L_T$도 그러하므로 [[decidable-iff-set-and-complement-ce|결정가능 집합은 그 집합과 여집합이 계산 가능 열거 집합인 집합이다]]의 (1)에 의해 $\Theta^L_T$는 결정가능 집합이다.

**(4)** 모형이 있으므로 $T$는 만족가능하다. 모든 문장을 가르는 이론의 (2)에 의해 $\operatorname{Th}(\mathfrak{M}) = \{A \in \mathrm{Sent}_L : T \models A\}$이므로 (3)을 쓴다.

**(5)** (i) 앞부분은 결정가능한 공리 집합과 정리 전체의 (4)이고, 뒷부분은 재귀 관계와 결정가능 집합의 (2)와 (7)이다.

(ii) $a$가 $f$의 값인 것은 정확히, $n_1 \le a$, …, $n_k \le a$인 어떤 $n_1, \dots, n_k$에서 $f(n_1, \dots, n_k) = a$일 때이다. $f(n_1, \dots, n_k) = a$이면 가정에 의해 $n_i \le a$이기 때문이다. $f$의 그래프는 재귀 관계이고(재귀 관계와 결정가능 집합의 (3)), 여기에 인자의 자리를 바꾸는 대입과 유계 한정을 $k$번 쓰면(같은 항목의 (3), (6)) $f$의 값인 $\langle a \rangle$ 전체는 $1$자리 재귀 관계이다. 같은 항목의 (7)에 의해 $f$의 값 전체의 집합은 결정가능 집합이고, 그 원소는 모두 $L$-문장의 괴델 수이므로 이것이 주장이다.

**(6)** $n \ge 0$에서 $B_n = \forall x_1\, \neg\, \dot{s}^{n+1} x_1 \doteq x_1$이라 하자. $T_{\mathrm{suc}}$는 문장 두 개와 $B_n$ ($n \ge 0$) 전체로 이루어져 있다. 기호열의 괴델 수의 (1)과 (2)에 의해 $\operatorname{sc}(x_1) = 12$이고 $\ulcorner \langle x_1 \rangle \urcorner = 25$이다. $1$자리 함수 $v$를 $v(0) = 25$, $v(n + 1) = \operatorname{conc}(161, v(n))$으로 정하면 $v$는 원시 재귀 함수이다. $\ulcorner \langle \dot{s} \rangle \urcorner = 161$이므로 $n$에 대한 귀납으로 $v(n) = \ulcorner \dot{s}^n x_1 \urcorner$이다(숫자항과 닫힌 항의 대입은 원시 재귀이다의 (1)과 기호열의 괴델 수의 (2)의 (ii)). 앞의 (1)의 등식들을 이어 쓰면 $f(n) = \ulcorner B_n \urcorner$은
$$
\begin{aligned}
f(n) = {}&\operatorname{conc}\bigl(\operatorname{app}(23, 12), \\
&\ \operatorname{conc}(7, \operatorname{conc}( \\
&\quad \operatorname{conc}(31, v(n + 1)), 25))\bigr)
\end{aligned}
$$
이고, $f$는 원시 재귀 함수, 따라서 재귀 함수이다. $B_n$의 길이는 $n + 7$이고 기호열의 괴델 수의 (3)에 의해 길이는 괴델 수 이하이므로 $n \le f(n)$이다. (5)에 의해 $T_{\mathrm{suc}}$는 결정가능하다. [[quantifier-elimination-criterion|양화사 제거의 판정]]의 (5)에 의해 $T_{\mathrm{suc}}$는 모든 $\{\dot{s}\}$-문장을 가르고 $\mathfrak{Z}$는 그 모형이므로 (4)를 $L = \{\dot{s}\}$에 쓴다.
:::

## 예시와 반례

:::example[다음 수의 이론이 가르지 않는 산술의 문장]
$T_{\mathrm{suc}}$를 $L_A$-문장의 집합으로 보면 모든 $L_A$-문장을 가르지는 않습니다. $\mathfrak{Z}$에 $\dot{0}$, $\dot{+}$, $\dot{\times}$, $\dot{<}$의 해석을 아무렇게나 더해도 $T_{\mathrm{suc}}$의 모형입니다([[reduct-and-expansion-of-structures|구조의 축소와 확장]]). $\dot{<}$를 공집합으로 해석하면 문장 $\exists x_1\, x_1 \mathrel{\dot{<}} x_1$이 거짓이고, 모든 쌍의 집합으로 해석하면 참입니다. 그래서 [[complete-axiomatizable-theory-is-decidable|모든 문장을 가르는 결정가능한 공리 집합의 정리 전체는 결정가능하다]]의 (1)은 $T_{\mathrm{suc}}$에 바로 쓸 수 없고, 묻는 문장을 $\{\dot{s}\}$-문장으로 한정한 (3)을 씁니다.
:::

:::counterexample[모든 문장을 가르지 않는 유한한 공리 집합]
[[robinson-arithmetic|로빈슨 산술]] $\mathsf{Q}$는 유한집합이므로 결정가능합니다. 그러나 [[q-is-undecidable|𝖰 의 정리 전체는 계산 가능 열거이지만 결정가능하지 않다]]의 (2)에 의해 $\Theta^{L_A}_{\mathsf{Q}}$는 결정가능 집합이 아닙니다. (2)는 이 집합이 계산 가능 열거 집합이라는 것까지만 줍니다. (3)에서 $T$가 모든 $L$-문장을 가른다는 가정을 뺄 수 없습니다.
:::

:::counterexample[결정가능하지 않은 공리 집합]
$T$를 산술의 표준 모형 $\mathfrak{N}$에서 참인 $L_A$-문장 전체의 집합이라 합시다. $T$는 모든 $L_A$-문장을 가르고 $\Theta^{L_A}_T$는 $T$의 원소의 괴델 수 전체입니다. [[true-arithmetic-is-not-axiomatizable|𝔑 에서 참인 문장 전체는 결정가능한 공리 집합의 정리 전체가 아니다]]의 (3)에 의해 이것은 결정가능 집합이 아닙니다. (3)에서 $T$가 결정가능하다는 가정을 뺄 수 없습니다.
:::

## 확인 질문

:::check[$L = \emptyset$이면 (1)의 (i)은 무엇을 말하는가?]
기호의 부호 전체인 $\operatorname{sc}[\emptyset]$은 공집합이고 원시 재귀 관계입니다. $\emptyset$-문장은 $\bot$과 변수 사이의 $\doteq$를 연결사와 양화사로 이어 만든 문장이고, 어떤 수가 그런 문장의 괴델 수인지는 원시 재귀로 판정됩니다. 예컨대 "서로 다른 두 원소가 있다"는 문장이 여기에 듭니다.
:::

:::check[(5)의 (ii)에서 $n_i \le f(n_1, \dots, n_k)$라는 가정은 어디에 쓰이는가?]
$a$가 $f$의 값인지 알려면 $f(n_1, \dots, n_k) = a$인 $n_1, \dots, n_k$를 찾아야 합니다. 이 가정이 있으면 $a$ 이하의 수만 찾아보고 끝낼 수 있습니다. 가정이 없으면 $f$의 값 전체가 계산 가능 열거 집합이라는 것까지는 같은 관계에서 나오지만, 이 증명으로 결정가능하다는 것을 얻지는 못합니다.
:::

:::check[(4)에서 $T$를 모르고 $\mathfrak{M}$만 알아도 $\operatorname{Th}(\mathfrak{M})$이 결정가능한가?]
그렇지 않을 수 있습니다. $\operatorname{Th}(\mathfrak{M})$은 언제나 모든 문장을 가르지만, 결정가능한 $T$로서 $\mathfrak{M}$을 모형으로 갖고 모든 $L$-문장을 가르는 것이 있어야 (4)를 쓸 수 있습니다. $\mathfrak{M} = \mathfrak{N}$에서는 그런 $T$가 없습니다. 있다면 (4)에 의해 $\operatorname{Th}(\mathfrak{N})$이 결정가능했을 것입니다.
:::
