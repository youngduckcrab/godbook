---
title: 크기를 말하는 문장
title_en: Sentences Expressing the Size of a Structure
aliases: [적어도 n 개의 원소, 정확히 n 개의 원소, 무한 구조, A≥n, A=n, sentences about the size of the domain, at least n elements, infinite structure]
kind: proposition
field: logic-foundations
msc: ["03C07"]
level: intro
summary: 같음 기호와 변수만 쓰는 문장 A≥n 을 재귀로 정의하고, 그것이 구조에서 참인 것이 정확히 정의역이 원소 n 개인 부분집합을 가질 때임을 증명한다. 그래서 A≥n ∧ ¬A≥n+1 은 정의역이 원소를 정확히 n 개 가질 때 참이고, n ≤ m 이면 A≥m 이 A≥n 을 귀결하며, 모든 A≥n 의 집합의 모형은 정확히 정의역이 무한집합인 구조이다.
requires: [validity-and-entailment-first-order, reduct-and-expansion-of-structures, natural-numbers-are-infinite, string-of-symbols, satisfaction-depends-on-free-variables, satisfaction-in-a-structure, structure-for-a-language, free-variables-and-sentences, term-and-first-order-formula, first-order-language, recursion-theorem, mathematical-induction, finite-set, number-of-elements-is-unique, subset-of-finite-set, adding-or-removing-an-element, image-of-finite-set, injective-surjective-bijective, prime-number, well-ordering-principle, even-and-odd]
proof: full
sources:
  - ref: open-logic-project-text
    loc: "Expressing the Size of Structures 절, 설명, 적어도 n 개를 말하는 문장의 명제, 정확히 n 개를 말하는 문장의 명제, 무한 구조의 명제, 맺음 설명, content/first-order-logic/models-theories/size-of-structures.tex:13–70; Compactness Theorem 절의 예, content/first-order-logic/completeness/compactness.tex:169–197"
    checked: original
    note: "출처의 첫 명제(size-of-structures.tex:21–37)는 ∃x₁∃x₂…∃x_n 뒤에 i < j 인 모든 쌍의 x_i ≠ x_j 의 연언을 둔 문장 A_{≥n} 이 정확히 정의역이 적어도 n 개의 원소를 가질 때 참이고, 그래서 ¬A_{≥n+1} 이 정확히 많아야 n 개일 때 참이라고 하며, 연언을 '∧ … ∧' 와 '⋮' 로 적는다. 이 항목은 같은 문장을 재귀로 정의하고(괄호의 위치가 정해진다), n = 1 일 때 쌍이 없으므로 연언 자리에 x₁ ≐ x₁ 을 둔다. 출처의 둘째 명제(39–54)는 정확히 n 개를 A_{≥n} 의 연언 뒤에 ∀y(y = x₁ ∨ … ∨ y = x_n) 을 더한 문장으로 말한다. 이 항목의 (6)은 다른 문장 (A_{≥n} ∧ ¬A_{≥n+1}) 로 같은 조건을 말한다. 출처의 셋째 명제(56–61)는 구조가 무한인 것이 정확히 {A_{≥1}, A_{≥2}, …} 의 모형일 때라는 것이고 이 항목의 (8)이다. 출처의 세 명제에는 증명이 붙어 있지 않다. 맺음 설명(63–70)은 무한을 말하는 문장 하나는 없고 유한성은 문장의 집합으로도 말할 수 없다고 하며, 그것이 콤팩트성 정리와 뢰벤하임–스콜렘 정리에서 나온다고 한다. 출처 Compactness Theorem 절의 예(compactness.tex:170–196, FOL 태그를 켠 판)는 Δ = {A_{≥n} : n ≥ 1} 의 모형이 모두 무한이라고 적는데 이것은 (8)과 같은 내용이고, 같은 예가 Δ′ 에 든 가장 큰 n 을 잡아 유한 부분집합의 모형을 얻는 논법은 확인 질문 '$\\Gamma_\\infty$ 의 유한 부분집합은 만족가능한가?'와 같은 발상이다."
status: reviewed
added: 2026-12-16
review_note: "2026-12-16 자기 검토와 지휘자의 확인(Open Logic 의 오식·증명 없음 대조, 설명 글의 경계 경우 한 문장 수정). 독립 검토를 거치지 않았다."
updated: 2026-12-16
---

:::statement
변수 $x_n$, 같음 기호 $\doteq$, 어휘는 [[first-order-language|1차 언어]]의 것이고, $M$-논리식, $M$-문장, 화면 표기는 [[term-and-first-order-formula|항과 1차 논리식]]과 [[free-variables-and-sentences|자유롭게 나오는 변수와 문장]]의 것이다. 구조와 정의역은 [[structure-for-a-language|L-구조]]의 것이고, 할당과 $\mathfrak{M} \models A[s]$는 [[satisfaction-in-a-structure|항의 값과 만족]]의 것이며, $\mathfrak{M} \models A$와 모형은 [[satisfaction-depends-on-free-variables|만족은 자유변수의 값으로 정해진다]]의 것이고, $\models$는 [[validity-and-entailment-first-order|타당, 만족가능, 논리적 귀결 (1차 논리)]]의 것이다. "원소를 $n$개 갖는다", 유한집합, 무한집합은 [[finite-set]]의 것이고 원소의 개수 $|D|$는 [[number-of-elements-is-unique]]의 것이다. 아래의 재귀적 정의는 [[recursion-theorem|재귀 정리]]를 빈 어휘의 논리식 전체의 집합 $\mathrm{Frm}_\emptyset$에 쓴 것이다.

**앞 변수와 다르다.** 정수 $m \ge 2$마다 $\mathrm{New}_m(1) = \neg\, x_1 \doteq x_m$, 자연수 $j$에서 $\mathrm{New}_m(j + 1) = (\mathrm{New}_m(j) \land \neg\, x_{j+1} \doteq x_m)$으로 정하고 $\mathrm{New}_m = \mathrm{New}_m(m - 1)$로 둔다.

**서로 다르다.** $\mathrm{Dis}_1 = (x_1 \doteq x_1)$, 자연수 $n$에서 $\mathrm{Dis}_{n+1} = (\mathrm{Dis}_n \land \mathrm{New}_{n+1})$로 정한다.

**존재 양화사를 늘어놓기.** 자연수 $n$과 논리식 $E$에서 $P(1) = \exists x_n E$, 자연수 $k$에서 $k < n$이면 $P(k + 1) = \exists x_{n-k} P(k)$, $k \ge n$이면 $P(k + 1) = P(k)$로 정하고, $P(n)$을 $\exists x_1 \cdots \exists x_n E$로 쓴다.

**크기 문장.** 자연수 $n$에서 $A_{\ge n} = \exists x_1 \cdots \exists x_n \mathrm{Dis}_n$, $A_{= n} = (A_{\ge n} \land \neg A_{\ge n+1})$로 두고, $\Gamma_\infty = \{A_{\ge n} : n \in \mathbb{N}\}$으로 둔다. 예컨대 $A_{\ge 1} = \exists x_1\, x_1 \doteq x_1$이고 $A_{\ge 2} = \exists x_1 \exists x_2 (x_1 \doteq x_1 \land \neg\, x_1 \doteq x_2)$이다.

다음이 성립한다. 아래에서 $M$은 어휘, $\mathfrak{M}$은 정의역이 $D$인 $M$-구조, $s$는 $D$ 위의 할당이다.

1. (문장이다) $\mathrm{New}_m$, $\mathrm{Dis}_n$에 나오는 변수는 $x_1, \dots, x_m$ 또는 $x_1, \dots, x_n$ 가운데 있고, 이 논리식들과 $A_{\ge n}$, $A_{= n}$에는 논리 기호와 변수만 나온다. $A_{\ge n}$과 $A_{= n}$은 모든 어휘 $M$의 $M$-문장이고, $\Gamma_\infty$는 $M$-문장의 집합이다.
2. (서로 다른 값) $\mathfrak{M} \models \mathrm{New}_m[s]$인 것은 정확히 모든 $i \in \{1, \dots, m - 1\}$에서 $s(x_i) \ne s(x_m)$일 때이다. $\mathfrak{M} \models \mathrm{Dis}_n[s]$인 것은 정확히 $1 \le i < j \le n$인 모든 정수 $i$, $j$에서 $s(x_i) \ne s(x_j)$일 때, 곧 함수 $\{1, \dots, n\} \to D$, $i$에서의 값이 $s(x_i)$인 함수가 단사일 때이다.
3. (늘어놓은 존재 양화사) $E$가 $M$-논리식이면, $\mathfrak{M} \models (\exists x_1 \cdots \exists x_n E)[s]$인 것은 정확히 $x_1, \dots, x_n$이 아닌 모든 변수에서 $s$와 같은 값을 갖는 할당 $s'$으로서 $\mathfrak{M} \models E[s']$인 것이 있을 때이다.
4. (적어도 $n$개) $\mathfrak{M} \models A_{\ge n}$인 것은 정확히 $\{1, \dots, n\}$에서 $D$로의 단사가 있을 때이고, 정확히 $D$가 원소를 $n$개 갖는 부분집합을 가질 때이다. 특히 $A_{\ge 1}$은 타당하다.
5. (무한집합의 부분집합) $D$가 무한집합이면 모든 정수 $k \ge 0$에서 $D$는 원소를 $k$개 갖는 부분집합을 갖는다.
6. (많아야 $n$개, 정확히 $n$개) $\mathfrak{M} \models \neg A_{\ge n+1}$인 것은 정확히 $D$가 유한집합이고 $|D| \le n$일 때이다. $\mathfrak{M} \models A_{= n}$인 것은 정확히 $D$가 유한집합이고 $|D| = n$일 때이다.
7. (단조성) $n \le m$인 자연수 $n$, $m$에서 $\{A_{\ge m}\} \models A_{\ge n}$이다.
8. (무한) $\mathfrak{M} \models \Gamma_\infty$인 것은 정확히 $D$가 무한집합일 때이다.
:::

:::english
Define $\mathrm{New}_m = (\dots(\neg x_1 \doteq x_m \land \neg x_2 \doteq x_m) \land \dots \land \neg x_{m-1} \doteq x_m)$, $\mathrm{Dis}_1 = x_1 \doteq x_1$, $\mathrm{Dis}_{n+1} = (\mathrm{Dis}_n \land \mathrm{New}_{n+1})$, $A_{\ge n} = \exists x_1 \cdots \exists x_n \mathrm{Dis}_n$, $A_{=n} = A_{\ge n} \land \neg A_{\ge n+1}$ and $\Gamma_\infty = \{A_{\ge n} : n \in \mathbb{N}\}$. These are sentences of every vocabulary, and for every structure with domain $D$:

1. $\mathrm{Dis}_n$ is satisfied by $s$ iff $s(x_1), \dots, s(x_n)$ are pairwise distinct; $\exists x_1 \cdots \exists x_n E$ is satisfied by $s$ iff $E$ is satisfied by some $s'$ agreeing with $s$ off $x_1, \dots, x_n$.
2. $A_{\ge n}$ is true iff $D$ has a subset with $n$ elements; $A_{\ge 1}$ is valid.
3. An infinite set has subsets with $k$ elements for every $k \ge 0$.
4. $\neg A_{\ge n+1}$ is true iff $D$ is finite with $|D| \le n$; $A_{=n}$ is true iff $|D| = n$.
5. $A_{\ge m} \models A_{\ge n}$ for $n \le m$.
6. The models of $\Gamma_\infty$ are exactly the structures with infinite domain.
:::

## 증명

:::idea
$\mathrm{Dis}_n$은 "$x_1, \dots, x_n$의 값이 서로 다르다"를 말하는 논리식이고, 앞에 존재 양화사를 붙이면 "서로 다른 값 $n$개를 고를 수 있다"가 됩니다. 이것을 연언과 존재 양화사의 만족의 조건을 한 단계씩 쓰는 귀납법으로 확인하면, 나머지는 유한집합의 원소의 개수에 관한 사실입니다.
:::

:::hint
- (3)은 $k$번째 단계 $P(k) = \exists x_{n-k+1} \cdots \exists x_n E$에 대해 "$x_{n-k+1}, \dots, x_n$이 아닌 변수에서 $s$와 같은 $s'$이 있다"는 꼴로 $k$에 대한 귀납법을 합니다.
- (5)의 귀납 단계에서는 원소 $k$개인 부분집합 $S$가 유한집합이므로 $D$와 같지 않고, $D - S$의 원소 하나를 더합니다. 원소를 하나 잡는 일을 단계마다 하지만, 증명하는 것은 "그런 부분집합이 있다"는 존재 명제이므로 열을 고르지 않습니다.
:::

:::proof
정수의 계산과 순서는 [[prime-number]]의 (Z1)과 [[well-ordering-principle]]의 (Z5)–(Z8), (L1)을 쓰고, 정수의 합이 정수라는 것은 [[even-and-odd]]에서 받아들인 사실을 쓴다. 변수 $x_i$와 $x_j$가 같은 것은 정확히 $i = j$일 때이다([[first-order-language|1차 언어]]의 (1)). 만족의 조건은 [[satisfaction-in-a-structure|항의 값과 만족]]의 (2)이다. 재귀적 정의에서 함수 $j$에서의 값 $(E \land \neg\, x_{j+1} \doteq x_m)$, $(E \land \mathrm{New}_{n+1})$, $\exists x_{n-k} E$는 [[term-and-first-order-formula|항과 1차 논리식]]의 만드는 규칙에 의해 $\mathrm{Frm}_\emptyset$의 원소이다.

**(1)** $\mathrm{New}_m(j)$에 나오는 변수가 $x_1, \dots, x_{j}$와 $x_m$ 가운데 있다는 것을 $j$에 대한 귀납법([[mathematical-induction|수학적 귀납법]])으로, $\mathrm{Dis}_n$에 나오는 변수가 $x_1, \dots, x_n$ 가운데 있다는 것을 $n$에 대한 귀납법으로 보인다. $\neg\, x_i \doteq x_m$에 나오는 기호는 $\neg$, $\doteq$, $x_i$, $x_m$이고, $(B \land C)$에 나오는 기호는 $\land$와 $B$, $C$에 나오는 기호이므로([[string-of-symbols|기호열]]의 (6)) 바로 나온다. $P(k)$에 나오는 기호는 $\exists$, 변수와 $E$에 나오는 기호뿐이다. 그래서 이 논리식들에는 논리 기호와 변수만 나오고, 항과 1차 논리식의 (4)에 의해 모든 어휘 $M$의 $M$-논리식이다. [[free-variables-and-sentences|자유롭게 나오는 변수와 문장]]의 (3)에 의해 $\operatorname{FV}(\mathrm{Dis}_n) \subseteq \{x_1, \dots, x_n\}$이고, 정의 등식 $\operatorname{FV}(\exists x B) = \operatorname{FV}(B) - \{x\}$를 $k$번 쓰면 $\operatorname{FV}(P(k)) \subseteq \operatorname{FV}(E) - \{x_{n-k+1}, \dots, x_n\}$이므로 $A_{\ge n}$은 문장이고, 자유롭게 나오는 변수와 문장의 (4)에 의해 $A_{= n}$도 문장이다. $\Gamma_\infty$는 $\mathrm{Sent}_M$의 부분집합으로 정한 집합이다.

**(2)** $j$에 대한 귀납법으로 "$j \le m - 1$이면, $\mathfrak{M} \models \mathrm{New}_m(j)[s]$인 것은 정확히 모든 $i \in \{1, \dots, j\}$에서 $s(x_i) \ne s(x_m)$일 때"를 보인다. $j = 1$이면 만족의 조건 (iii)과 (ii)에 의해 $\mathfrak{M} \models (\neg\, x_1 \doteq x_m)[s]$는 $s(x_1) \ne s(x_m)$이다. $j + 1 \le m - 1$이면 조건 (iv)에 의해 $\mathrm{New}_m(j + 1)$의 만족은 $\mathrm{New}_m(j)$의 만족과 $s(x_{j+1}) \ne s(x_m)$이고, 귀납 가정에 의해 이것은 $i \in \{1, \dots, j + 1\}$ 모두에서의 조건이다. $j = m - 1$로 두면 첫 문장이다.

둘째 문장은 $n$에 대한 귀납법이다. $n = 1$이면 $\mathfrak{M} \models (x_1 \doteq x_1)[s]$는 늘 성립하고, $1 \le i < j \le 1$인 정수 쌍은 없으므로 오른쪽도 늘 성립한다. $n + 1$이면 조건 (iv)에 의해 $\mathrm{Dis}_{n+1}$의 만족은 $\mathrm{Dis}_n$의 만족과 $\mathrm{New}_{n+1}$의 만족이고, 귀납 가정과 첫 문장에 의해 이것은 "$1 \le i < j \le n$에서 $s(x_i) \ne s(x_j)$"와 "$1 \le i \le n$에서 $s(x_i) \ne s(x_{n+1})$"이며, 합치면 $1 \le i < j \le n + 1$인 모든 쌍에 대한 조건이다. 마지막 함수는 [[recursion-theorem|재귀 정리]]의 (1)로 정한 함수이고, 단사라는 것은 정의에 의해 서로 다른 $i$, $j$에서 값이 다르다는 것이다.

**(3)** $k \in \{1, \dots, n\}$에 대한 귀납법으로 "모든 할당 $s$에서, $\mathfrak{M} \models P(k)[s]$인 것은 정확히 $x_{n-k+1}, \dots, x_n$이 아닌 모든 변수에서 $s$와 같은 $s'$으로서 $\mathfrak{M} \models E[s']$인 것이 있을 때"를 보인다. 먼저, 두 할당 $s$, $s'$이 변수 $x$가 아닌 모든 변수에서 같으면 $s' = s[s'(x)/x]$이다(항의 값과 만족의 (3)의 (i)에 의해 두 할당은 모든 변수에서 값이 같다).

$k = 1$이면 조건 (v)에 의해 $\mathfrak{M} \models (\exists x_n E)[s]$는 $\mathfrak{M} \models E[s[a/x_n]]$인 $a \in D$가 있다는 것이다. 그런 $a$가 있으면 $s' = s[a/x_n]$이 $x_n$이 아닌 변수에서 $s$와 같다. 거꾸로 그런 $s'$이 있으면 $s' = s[s'(x_n)/x_n]$이므로 $a = s'(x_n)$이 된다.

$k + 1 \le n$이면 $P(k + 1) = \exists x_{n-k} P(k)$이다. $\mathfrak{M} \models P(k + 1)[s]$이면 $\mathfrak{M} \models P(k)[s[a/x_{n-k}]]$인 $a$가 있고, 귀납 가정에 의해 $x_{n-k+1}, \dots, x_n$이 아닌 변수에서 $s[a/x_{n-k}]$와 같은 $s'$이 $E$를 만족시킨다. 이 $s'$은 $x_{n-k}, \dots, x_n$이 아닌 변수에서 $s$와 같다. 거꾸로 $x_{n-k}, \dots, x_n$이 아닌 변수에서 $s$와 같은 $s'$이 $E$를 만족시키면 $a = s'(x_{n-k})$로 둔다. $n - k < n - k + 1$이므로 $x_{n-k}$는 $x_{n-k+1}, \dots, x_n$이 아니고, $s'$과 $s[a/x_{n-k}]$는 $x_{n-k}$에서 값이 $a$로 같으며 $x_{n-k}, \dots, x_n$이 아닌 변수에서 $s$의 값으로 같다. 그래서 귀납 가정에 의해 $\mathfrak{M} \models P(k)[s[a/x_{n-k}]]$이고 $\mathfrak{M} \models P(k + 1)[s]$이다. $k = n$으로 두면 (3)이다.

**(4)** [[satisfaction-depends-on-free-variables|만족은 자유변수의 값으로 정해진다]]의 (3)에 의해 할당 $s$ 하나를 잡아 $\mathfrak{M} \models A_{\ge n}[s]$를 보면 된다. 그것이 성립하면 (3)에 의해 $\mathfrak{M} \models \mathrm{Dis}_n[s']$인 $s'$이 있고, (2)에 의해 $i$에서의 값이 $s'(x_i)$인 함수 $g : \{1, \dots, n\} \to D$는 단사이다. 거꾸로 단사 $g : \{1, \dots, n\} \to D$가 있으면, $i \in \{1, \dots, n\}$에서 $x_i$의 값이 $g(i)$이고 다른 변수 $y$에서 값이 $s(y)$인 할당 $s'$을 재귀 정리의 (1)로 정한다($x_i$들이 서로 다르므로 값이 하나로 정해진다). (2)에 의해 $\mathfrak{M} \models \mathrm{Dis}_n[s']$이고, $s'$은 $x_1, \dots, x_n$이 아닌 변수에서 $s$와 같으므로 (3)에 의해 $\mathfrak{M} \models A_{\ge n}[s]$이다.

단사 $g$가 있으면, [[finite-set]]의 (F2)에 의해 $\{1, \dots, n\}$은 원소를 $n$개 갖고 $g$는 그 위에서 단사이므로 [[image-of-finite-set|유한집합의 상]]의 (2)에 의해 $g(\{1, \dots, n\})$은 원소를 $n$개 갖는 $D$의 부분집합이다. 거꾸로 $S \subseteq D$가 원소를 $n$개 가지면 전단사 $h : \{1, \dots, n\} \to S$가 있고, 공역을 $D$로 본 $h$는 단사이다. $n = 1$이면 $D$가 공집합이 아니므로 $a \in D$의 $\{(1, a)\}$가 단사이고, 그래서 $A_{\ge 1}$은 모든 구조에서 참이다.

**(5)** $k$에 대한 귀납법이다. $k = 0$이면 $\emptyset$이 원소를 $0$개 갖는다(finite-set의 (F2)). $S \subseteq D$가 원소를 $k$개 가지면 $S$는 유한집합이고 $D$는 무한집합이므로 $S \ne D$이고, $S \subseteq D$이므로 $d \in D$이고 $d \notin S$인 $d$가 있다. [[adding-or-removing-an-element|원소 하나를 더하거나 빼기]]의 (a)에 의해 $S \cup \{d\}$는 원소를 $k + 1$개 갖는 $D$의 부분집합이다.

**(6)** 먼저 "$D$가 원소를 $n + 1$개 갖는 부분집합을 갖지 않는 것은 정확히 $D$가 유한집합이고 $|D| \le n$일 때"를 보인다. $D$가 유한집합이고 $|D| \le n$인데 $S \subseteq D$가 원소를 $n + 1$개 가지면, [[subset-of-finite-set|유한집합의 부분집합]]의 (1)에 의해 $|S| \le |D| \le n < n + 1$이므로 [[number-of-elements-is-unique|원소의 개수는 하나로 정해진다]]의 (1)에 어긋난다. 거꾸로 $D$가 무한집합이면 (5)에 의해, $D$가 유한집합이고 $m = |D| \ge n + 1$이면 전단사 $h : \{1, \dots, m\} \to D$를 $\{1, \dots, n + 1\} \subseteq \{1, \dots, m\}$으로 제한한 단사의 상이 (4)의 둘째 문단과 같이 원소를 $n + 1$개 갖는 부분집합이다.

(4)와 [[satisfaction-depends-on-free-variables|만족은 자유변수의 값으로 정해진다]]의 (4)의 (ii)에 의해 $\mathfrak{M} \models \neg A_{\ge n+1}$인 것은 정확히 $D$가 원소를 $n + 1$개 갖는 부분집합을 갖지 않을 때이므로 첫 문장이 나온다. $\mathfrak{M} \models A_{= n}$이면 만족은 자유변수의 값으로 정해진다의 (4)의 (iii)과 첫 문장에 의해 $D$는 유한집합이고 $|D| \le n$이며 원소를 $n$개 갖는 부분집합 $S$를 가지므로, 유한집합의 부분집합의 (1)에 의해 $n = |S| \le |D|$이고 $|D| = n$이다. 거꾸로 $|D| = n$이면 $D$ 자신이 원소를 $n$개 갖는 부분집합이고 $|D| \le n$이다.

**(7)** $\mathfrak{M} \models A_{\ge m}$이면 (4)에 의해 단사 $g : \{1, \dots, m\} \to D$가 있고, $\{1, \dots, n\} \subseteq \{1, \dots, m\}$이므로 그 제한은 $\{1, \dots, n\}$에서 $D$로의 단사이다(원소 하나를 더하거나 빼기의 함수의 제한). (4)에 의해 $\mathfrak{M} \models A_{\ge n}$이다. 구조 $\mathfrak{M}$은 아무것이었으므로 $\{A_{\ge m}\} \models A_{\ge n}$이다.

**(8)** $D$가 무한집합이면 (5)와 (4)에 의해 모든 자연수 $n$에서 $\mathfrak{M} \models A_{\ge n}$이다. $D$가 유한집합이고 $|D| = m$이면 (6)에 의해 $\mathfrak{M} \models \neg A_{\ge m+1}$이므로 $\mathfrak{M} \not\models A_{\ge m+1}$이고, $A_{\ge m+1} \in \Gamma_\infty$이므로 $\mathfrak{M}$은 $\Gamma_\infty$의 모형이 아니다.
:::

## 예시와 반례

:::example[원소 셋인 정의역]
빈 어휘의 구조 $(\{1, 2, 3\}, \emptyset)$에서 (4)와 (6)에 의해 $A_{\ge 1}$, $A_{\ge 2}$, $A_{\ge 3}$은 참이고 $A_{\ge 4}$는 거짓이며 $A_{= 3}$이 참입니다. $A_{\ge 3}$이 참이라는 것을 직접 보면, $x_1$, $x_2$, $x_3$의 값을 $1$, $2$, $3$으로 주는 할당이
$\mathrm{Dis}_3 = (\mathrm{Dis}_2 \land \mathrm{New}_3)$, 곧
$$
\begin{aligned}
&\bigl((x_1 \doteq x_1 \land \neg\, x_1 \doteq x_2) \\
&\land (\neg\, x_1 \doteq x_3 \land \neg\, x_2 \doteq x_3)\bigr)
\end{aligned}
$$
을 만족시킵니다. 이 구조는 $\Gamma_\infty$의 모형이 아닙니다.
:::

:::example[산술의 표준 모형은 무한 구조]
[[structure-for-a-language|L-구조]]의 (4)의 $\mathfrak{N}$은 정의역 $\mathbb{Z}_{\ge 0}$이 $\mathbb{N}$을 부분집합으로 가지므로 무한집합이고([[natural-numbers-are-infinite|자연수의 집합은 무한집합]]의 (2)), (8)에 의해 $\Gamma_\infty$의 모형입니다. $A_{\ge n}$은 $L_A$의 기호를 쓰지 않으므로, 이 사실은 $\dot{+}$나 $\dot{<}$의 해석과 관계가 없습니다.
:::

:::counterexample[적어도 둘과 정확히 둘]
$A_{\ge 2}$는 $A_{= 2}$를 귀결하지 않습니다. 정의역이 $\{1, 2, 3\}$인 구조는 $A_{\ge 2}$의 모형이지만 $A_{\ge 3}$도 참이므로 $A_{= 2}$는 거짓입니다. 거꾸로 $\{A_{= 2}\} \models A_{\ge 2}$는 $A_{= 2}$가 $A_{\ge 2}$를 연언의 왼쪽에 담고 있으므로 성립합니다.
:::

## 확인 질문

:::check[$A_{\ge 1}$ 의 정의에서 $x_1 \doteq x_1$ 대신 $\neg\, x_1 \doteq x_1$ 을 두면 어떻게 되는가?]
$\exists x_1 \neg\, x_1 \doteq x_1$은 어느 구조에서도 거짓입니다. $x_1$의 값이 무엇이든 자기 자신과 같기 때문입니다. 원소가 서로 다르다는 조건은 쌍이 있어야 생기므로, 쌍이 없는 $n = 1$에서는 늘 만족되는 $x_1 \doteq x_1$을 두어 "원소가 하나 있다"를 말합니다.
:::

:::check[정의역이 $\{1, 2\}$ 인 구조에서 $x_1$, $x_2$ 의 값이 같은 할당은 $\mathrm{Dis}_2$ 를 만족시키는가?]
아닙니다. $\mathrm{Dis}_2 = (x_1 \doteq x_1 \land \neg\, x_1 \doteq x_2)$이고, 두 값이 같으면 둘째 연언이 거짓입니다. 그래도 $A_{\ge 2}$는 이 구조에서 참입니다. (3)에 의해 $x_1$, $x_2$의 값을 $1$, $2$로 바꾼 할당이 $\mathrm{Dis}_2$를 만족시키기 때문입니다.
:::

:::check[$\Gamma_\infty$ 의 유한 부분집합은 만족가능한가?]
그렇습니다. 유한 부분집합 $\Gamma_0$에 나오는 첨자 가운데 가장 큰 것을 $m$이라 하면(공집합이면 아무 구조나), 원소 $m$개인 정의역의 구조(그런 구조가 있다는 것은 [[reduct-and-expansion-of-structures|구조의 축소와 확장]]의 (4))가 (4)와 (7)에 의해 $\Gamma_0$의 모든 원소를 참으로 만듭니다. 그런데 그 구조들은 모두 $\Gamma_\infty$의 모형이 아닙니다.
:::
