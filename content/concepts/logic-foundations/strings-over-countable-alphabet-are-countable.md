---
title: 가산 알파벳 위의 기호열 전체는 가산
title_en: Strings over a Countable Alphabet Form a Countable Set
aliases: [기호열의 부호, 기호열 전체의 가산성, 기호열의 열거, strings are countable, coding of strings]
kind: theorem
field: logic-foundations
msc: ["03E10", "03B05"]
level: intro
summary: 집합 X 에서 ℕ 으로의 단사가 주어지면, 짝짓기 함수로 기호열마다 자연수 하나를 대응시키는 단사 부호가 정해진다. 그래서 가산 알파벳 위의 기호열 전체는 가산이고, 알파벳이 공집합이 아니면 가산 무한이다. 알파벳이 유한하면 길이가 n 인 기호열은 유한 개뿐이다.
requires: [string-of-symbols, pairing-of-natural-numbers, countably-infinite-set, operations-on-countable-sets, natural-numbers-are-infinite, finite-set, subset-of-finite-set, injective-surjective-bijective, inverse-function, function, number-of-functions, number-of-elements-is-unique, mathematical-induction, prime-number, well-ordering-principle]
proof: full
sources:
  - ref: open-logic-project-text
    loc: "Pairing Functions and Codes 절, Definition Pairing function 과 Problem 'Define an enumeration of Bin*', content/sets-functions-relations/size-of-sets/pairing.tex:51–56, 75–77; Enumerations and Enumerable Sets 절, Definition defn:enumerable 과 Corollary cor:enum-nat, cor:enum-nat-bij, content/sets-functions-relations/size-of-sets/enumerability.tex:113–116, 208–211, 252–256; Cantor's Zig-Zag Method 절, Problem prob:posint-star, content/sets-functions-relations/size-of-sets/zig-zag.tex:122–124; Some Important Sets 절, Example Strings, content/sets-functions-relations/sets/important-sets.tex:45–60; Pairs, Tuples, Cartesian Products 절, 낱말의 집합 A* 의 Example, content/sets-functions-relations/sets/pairs-and-products.tex:115–127; Lindenbaum's Lemma 절, 증명의 첫 문장, content/first-order-logic/completeness/lindenbaums-lemma.tex:33–35; Henkin Expansion 절, Definition, content/first-order-logic/completeness/henkin-expansions.tex:51–55; 양상 논리 장의 Lindenbaum's Lemma 절, Theorem thm:lindenbaum 의 증명, content/normal-modal-logic/completeness/lindenbaums-lemma.tex:27–31; Coding Symbols 절, 기호 부호의 Definition 과 괴델 수의 Definition, 그 뒤의 Example, content/incompleteness/arithmetization-syntax/coding-symbols.tex:14–55, 68–109"
    checked: original
    note: "출처는 단사 f : A × B → ℕ 을 산술적 짝짓기 함수라 하고 f(x, y) 를 ⟨x, y⟩ 의 부호(code)라 부른다(pairing.tex:51–56). 이 항목이 기호열의 값을 짝짓기 함수 π 로 하나씩 넣어 부호를 만드는 것은 이 말을 따른 것이다. 0 과 1 로 된 기호열 전체 Bin* 를 열거하라는 것은 출처에서 연습문제(pairing.tex:75–77)이고, 예시 '0 과 1 의 기호열의 부호'가 같은 집합을 다룬다. 출처는 enumerable 을 비어 있거나 나열(ℤ⁺ 에서의 전사)이 있다는 것으로 정의하고(enumerability.tex:113–116), 그것이 비어 있거나 ℕ 또는 {0, …, n} 과의 전단사가 있다는 것과 같다고 Corollary cor:enum-nat-bij(252–256)로 증명한다. 이 항목의 '가산'은 이 사이트의 가산 무한 집합 항목의 뜻(유한이거나 ℕ 과 전단사)이다. pairs-and-products.tex:115–127 은 낱말의 집합을 A* = {∅} ∪ A ∪ A² ∪ … 로 쓴다. 완전성 정리의 증명은 '모든 문장의 열거 A₀, A₁, …'(lindenbaums-lemma.tex:34–35)과 '자유변수가 하나인 모든 논리식의 열거를 고정한다'(henkin-expansions.tex:53–54)로 시작하고 그런 열거가 있다는 것은 따로 보이지 않는다. 이 항목의 (3)이 가산 언어에서 그 열거를 준다. 출처의 양상 논리 장의 린덴바움 보조정리 증명(content/normal-modal-logic/completeness/lindenbaums-lemma.tex:27–31)은 그런 열거의 예로 p_0 을 먼저 놓고 단계 n ≥ 1 마다 p_0, …, p_n 만 쓰는 길이 n 인 논리식(유한 개)을 늘어놓는 방법을 들고, 되풀이를 허락한다. 불완전성 정리 부분의 coding-symbols.tex 는 기호 전체가 enumerable 이므로 자연수와의 전단사가 있다고 적은 뒤(14–23행) 기호마다 ⟨0, 0⟩, ⟨1, i⟩ 같은 수의 열의 부호를 주고(31–55행), 기호열 s₀, …, s_{n−1} 의 괴델 수를 기호 부호들의 열의 부호 ⟨⌜s₀⌝, …, ⌜s_{n−1}⌝⟩ 로 정한다(68–71행). 그 열의 부호는 소수의 거듭제곱 2^{k₀+1}·3^{k₁+1}⋯ 이고 지수에 1 을 더한다(83–109행). 이 항목의 부호 F_ι 는 같은 일을 소수의 거듭제곱 대신 짝짓기 함수 π 를 되풀이해 하고, 빈 기호열과 구별하려고 ι(a) 에 1 을 더한다. 출처 전체에서 'Bin^*', 'A^*', 'enumerat', 'finite sequences', 'words over' 를 검색했고, 가산 알파벳 위의 기호열 전체가 가산이라는 명제는 진술로 찾지 못했다. 그 경우로는 위 Bin* 의 연습문제와, 양의 정수의 유한 열 전체 (ℤ⁺)* 가 enumerable 임을 보이라는 연습문제(zig-zag.tex:122–124, 바로 앞의 (ℤ⁺)ⁿ 의 연습문제를 써도 된다고 한다)가 있다. 출처의 완전성 정리 부분은 뢰벤하임–스콜렘 정리의 증명에서 항의 집합이 denumerable 이라는 것을 이유 없이 쓴다(content/first-order-logic/completeness/downward-ls.tex:44–45)."
status: reviewed
added: 2026-12-16
review_note: "2026-12-16 자기 검토와 지휘자의 확인(출처 부정 주장 재검색, 부분논리식 상한의 경계값, 변수 집합 기호를 PV 로)"
updated: 2026-12-16
---

:::statement
기호열, $X^*$, 길이, $\varepsilon$, $\langle \dots \rangle$, 이어 붙이기 $\frown$는 [[string-of-symbols|기호열]]의 것이다. 짝짓기 함수 $\pi : \mathbb{N} \times \mathbb{N} \to \mathbb{N}$, $\pi(k, l) = 2^{k-1}(2l - 1)$과 $\kappa_1$, $\kappa_2$는 [[pairing-of-natural-numbers|ℕ × ℕ 과 ℕ 의 전단사]]의 것이다. 가산과 가산 무한은 [[countably-infinite-set|가산 무한 집합]]의 것이다. 아래에서 $X$는 집합이다.

**부호.** $\iota : X \to \mathbb{N}$이 단사라 하자. $\mathbb{N} \times X$에서 $\mathbb{N}$으로의 함수 $(k, a)$에서의 값이 $\pi(k, \iota(a) + 1)$인 것에 [[string-of-symbols|기호열]]의 (7)(기호열에 대한 재귀)을 써서
$$
\begin{gathered}
F_\iota(\varepsilon) = 1, \\
F_\iota(s \frown \langle a \rangle) = \pi\bigl(F_\iota(s),\ \iota(a) + 1\bigr) \\
(s \in X^*,\ a \in X)
\end{gathered}
$$
인 함수 $F_\iota : X^* \to \mathbb{N}$을 정하고, $F_\iota(s)$를 $s$의 ($\iota$에 대한) **부호**라 한다.

다음이 성립한다.

1. (부호는 단사)
   - (i) $F_\iota(s) = 1$인 것은 정확히 $s = \varepsilon$일 때이다.
   - (ii) $s = s' \frown \langle a \rangle$이면 $\kappa_1(F_\iota(s)) = F_\iota(s')$이고 $\kappa_2(F_\iota(s)) = \iota(a) + 1 \ge 2$이다.
   - (iii) $F_\iota : X^* \to \mathbb{N}$은 단사이다.
2. (가산) $X$가 가산집합이면 단사 $X \to \mathbb{N}$이 있다. 따라서 $X^*$는 가산이고, $X^*$의 모든 부분집합은 가산이다.
3. (가산 무한) $X$가 공집합이 아닌 가산집합이면 $X^*$는 가산 무한이다. 곧 전단사 $\mathbb{N} \to X^*$가 있다.
4. (길이가 정해진 기호열) $0$ 이상인 정수 $n$에 대하여 길이가 $n$인 기호열 전체의 집합은 $X^{\{1, \dots, n\}}$이다. $X$가 원소를 $m$개 갖는 유한집합이면 이 집합은 원소를 $m^n$개 갖는 유한집합이다.
:::

:::english
Strings, $X^*$, length, $\varepsilon$, $\langle \dots \rangle$ and concatenation $\frown$ are as in "string of symbols". The pairing function $\pi : \mathbb{N} \times \mathbb{N} \to \mathbb{N}$, $\pi(k, l) = 2^{k-1}(2l - 1)$, and $\kappa_1$, $\kappa_2$ are as in "the bijection between ℕ × ℕ and ℕ". Countable and countably infinite are as in "countably infinite set". Below, $X$ is a set.

**Codes.** Let $\iota : X \to \mathbb{N}$ be injective. Applying (7) of "string of symbols" (recursion on strings) to the function $\mathbb{N} \times X \to \mathbb{N}$ whose value at $(k, a)$ is $\pi(k, \iota(a) + 1)$, we define the function $F_\iota : X^* \to \mathbb{N}$ with $F_\iota(\varepsilon) = 1$ and $F_\iota(s \frown \langle a \rangle) = \pi(F_\iota(s), \iota(a) + 1)$ for $s \in X^*$, $a \in X$, and call $F_\iota(s)$ the **code** of $s$ (with respect to $\iota$).

The following hold.

1. (Codes are injective)
   - (i) $F_\iota(s) = 1$ exactly when $s = \varepsilon$.
   - (ii) If $s = s' \frown \langle a \rangle$, then $\kappa_1(F_\iota(s)) = F_\iota(s')$ and $\kappa_2(F_\iota(s)) = \iota(a) + 1 \ge 2$.
   - (iii) $F_\iota : X^* \to \mathbb{N}$ is injective.
2. (Countable) If $X$ is countable, there is an injection $X \to \mathbb{N}$. Hence $X^*$ is countable, and every subset of $X^*$ is countable.
3. (Countably infinite) If $X$ is a nonempty countable set, then $X^*$ is countably infinite; that is, there is a bijection $\mathbb{N} \to X^*$.
4. (Strings of a fixed length) For an integer $n \ge 0$, the set of strings of length $n$ is $X^{\{1, \dots, n\}}$. If $X$ is a finite set with $m$ elements, this set is finite with $m^n$ elements.
:::

## 직관

기호열을 자연수 하나로 바꾸어 적는 방법이 있으면, 서로 다른 기호열이 서로 다른 수가 되는 한 기호열은 자연수보다 많을 수 없습니다. 짝짓기 함수 $\pi$는 자연수 두 개를 자연수 하나로 묶고 다시 풀 수 있게 해 주므로, 기호열을 왼쪽부터 한 기호씩 읽으며 "지금까지의 부호"와 "새 기호의 번호"를 $\pi$로 묶어 나가면 됩니다. 빈 기호열이 아닌 기호열의 부호를 $\kappa_1$, $\kappa_2$로 풀면 맨 끝 기호와 그 앞까지의 부호가 나오고, 이것을 되풀이하면 기호열 전체가 되살아납니다((1)(ii)).

새 기호의 번호를 $\iota(a)$가 아니라 $\iota(a) + 1$로 넣는 까닭은 빈 기호열의 부호 $1 = \pi(1, 1)$과 겹치지 않게 하려는 것입니다. 둘째 성분이 $2$ 이상이므로 빈 기호열이 아닌 기호열의 부호는 $1$이 될 수 없습니다.

이 사이트의 이산 확률 강의에서 [[finite-sequences-are-countable|길이가 유한한 경로 전체는 가산]]이 같은 방법으로 $\{1, \dots, r\}$ 위의 유한 열을 다룹니다. 여기서는 알파벳이 가산이기만 하면 되고, 부호의 정의를 기호열에 대한 재귀로 합니다.

## 증명

:::idea
맨 끝 기호로 쪼개는 방법이 하나뿐이고 $\pi$가 전단사이므로, 같은 부호를 갖는 두 기호열은 맨 끝 기호와 그 앞까지의 부호가 같다. 길이에 대한 귀납법으로 두 기호열이 같다.
:::

:::hint
$F_\iota(s) = F_\iota(t)$이고 둘 다 빈 기호열이 아니면 $\kappa_1$과 $\kappa_2$를 양쪽에 적용해 본다.
:::

:::proof
**(1)** (i) $F_\iota(\varepsilon) = 1$이다. $s \ne \varepsilon$이면 $\operatorname{len}(s) \ge 1$이므로 [[string-of-symbols|기호열]]의 (4)(i)에 의해 $s = s' \frown \langle a \rangle$이고 $F_\iota(s) = \pi(F_\iota(s'), \iota(a) + 1)$이다. $\iota(a) \ge 1$이므로 $\iota(a) + 1 \ge 2$이다. 그런데 $\pi(1, 1) = 2^0 \cdot 1 = 1$이고 $\pi$는 단사이므로([[pairing-of-natural-numbers|짝짓기 함수]]의 (1)) $\pi(k, l) = 1$이면 $(k, l) = (1, 1)$이다. 따라서 $F_\iota(s) \ne 1$이다.

(ii) 짝짓기 함수의 (1)의 등식 $\kappa_1(\pi(k, l)) = k$, $\kappa_2(\pi(k, l)) = l$을 $k = F_\iota(s')$, $l = \iota(a) + 1$에 쓴다.

(iii) "모든 $t \in X^*$에서 $F_\iota(s) = F_\iota(t)$이면 $s = t$"를 $s$의 길이에 대한 [[mathematical-induction|귀납법]]으로 보인다(기호열의 (7)). $s = \varepsilon$이면 $F_\iota(t) = 1$이므로 (i)에 의해 $t = \varepsilon$이다. 길이가 $n$인 기호열에서 맞다고 하고 $s$의 길이가 $n + 1$이라 하자. $s = s' \frown \langle a \rangle$($s'$의 길이 $n$)이고 (i)에 의해 $F_\iota(t) = F_\iota(s) \ne 1$이므로 $t \ne \varepsilon$이고 $t = t' \frown \langle b \rangle$이다. (ii)에 의해
$$
\begin{aligned}
F_\iota(s') &= \kappa_1(F_\iota(s)) \\
&= \kappa_1(F_\iota(t)) = F_\iota(t'), \\
\iota(a) + 1 &= \kappa_2(F_\iota(s)) \\
&= \kappa_2(F_\iota(t)) = \iota(b) + 1
\end{aligned}
$$
이다. 귀납 가정에 의해 $s' = t'$이고, $\iota(a) = \iota(b)$이며 $\iota$가 단사이므로 $a = b$이다. 따라서 $s = t$이다.

**(2)** $X$가 유한집합이면 원소를 $n$개 가지므로 전단사 $h : \{1, \dots, n\} \to X$가 있고([[finite-set|유한집합]]), [[inverse-function|역함수]] $h^{-1} : X \to \{1, \dots, n\}$은 전단사이다((F3)). $\{1, \dots, n\} \subseteq \mathbb{N}$이므로 공역을 $\mathbb{N}$으로 선언한 $h^{-1}$은 단사 $X \to \mathbb{N}$이다([[function]]). $X$가 가산 무한이면 전단사 $f : \mathbb{N} \to X$가 있고, 같은 까닭으로 $f^{-1} : X \to \mathbb{N}$이 단사이다. 어느 경우든 단사 $\iota : X \to \mathbb{N}$을 하나 정해 (1)(iii)을 쓰면 $F_\iota : X^* \to \mathbb{N}$이 단사이다. $\mathbb{N}$은 가산이므로([[operations-on-countable-sets|가산집합의 연산]]의 (6)) 같은 항목의 (2)(ii)에 의해 $X^*$는 가산이고, 같은 항목의 (1)에 의해 그 부분집합도 가산이다.

**(3)** $a \in X$를 하나 잡는다. 자연수 $n$마다 길이가 $n - 1$이고 모든 자리의 값이 $a$인 기호열을 $g(n)$이라 하면 $g : \mathbb{N} \to X^*$는 함수이고, $g(n)$의 길이가 $n - 1$이므로 [[string-of-symbols|기호열]]의 (1)에 의해 단사이다. $X^*$가 유한집합이라 하자. 그러면 [[subset-of-finite-set|유한집합의 부분집합]]의 (1)에 의해 치역 $g(\mathbb{N})$이 유한집합이고, 공역을 $g(\mathbb{N})$으로 선언한 $g$는 [[injective-surjective-bijective|전단사]]이므로, 그 역함수 $g(\mathbb{N}) \to \mathbb{N}$은 전단사이고((F3)) (F4)에 의해 $\mathbb{N}$이 유한집합이 된다. 이것은 [[natural-numbers-are-infinite|자연수의 집합에 관한 정리]]의 (1)에 어긋난다. 따라서 $X^*$는 유한집합이 아니고, (2)에 의해 가산이므로 가산의 정의에 의해 가산 무한이다.

**(4)** 길이가 $n$인 기호열은 정의에 의해 $X^{\{1, \dots, n\}}$의 원소이고, 거꾸로 $X^{\{1, \dots, n\}}$의 원소는 $\{1, \dots, n\} \times X \subseteq \mathbb{Z} \times X$의 부분집합인 함수이므로 길이 $n$인 기호열이다. $\{1, \dots, n\}$은 원소를 $n$개 가지므로((F2)) [[number-of-functions|함수의 개수]]의 (3)에 의해 이 집합은 원소를 $m^n$개 갖는 유한집합이다.
:::

## 예시와 반례

:::example[0 과 1 의 기호열의 부호]
$X = \{0, 1\}$, $\iota(0) = 1$, $\iota(1) = 2$라 합시다. 새 기호가 $0$이면 둘째 성분이 $2$, $1$이면 $3$입니다. 길이 $2$ 이하의 기호열의 부호는
$$
\begin{gathered}
F_\iota(\varepsilon) = 1,\quad F_\iota(\langle 0 \rangle) = \pi(1, 2) = 3, \\
F_\iota(\langle 1 \rangle) = \pi(1, 3) = 5, \\
F_\iota(\langle 0, 0 \rangle) = \pi(3, 2) = 12, \\
F_\iota(\langle 0, 1 \rangle) = \pi(3, 3) = 20, \\
F_\iota(\langle 1, 0 \rangle) = \pi(5, 2) = 48, \\
F_\iota(\langle 1, 1 \rangle) = \pi(5, 3) = 80
\end{gathered}
$$
이고 모두 다릅니다. 길이 $3$인 $\langle 0, 1, 1 \rangle$의 부호는 $\pi(20, 3) = 2^{19} \cdot 5 = 2621440$입니다. 거꾸로 $80 = 2^4 \cdot 5$이므로 $\kappa_1(80) = 5$, $\kappa_2(80) = 3$이고, 맨 끝 기호는 $\iota(b) + 1 = 3$인 $b = 1$, 그 앞까지의 부호는 $5$입니다. $5 = 2^0 \cdot 5$에서 다시 $\kappa_1(5) = 1$, $\kappa_2(5) = 3$이므로 $80$은 $\langle 1, 1 \rangle$의 부호입니다.
:::

:::counterexample[모든 자연수가 부호인 것은 아니다]
위 예에서 $2 = 2^1 \cdot 1 = \pi(2, 1)$은 어떤 기호열의 부호도 아닙니다. $2 \ne 1$이므로 빈 기호열의 부호가 아니고, 빈 기호열이 아닌 기호열의 부호는 (1)(ii)에 의해 $\kappa_2$의 값이 $2$ 이상인데 $\kappa_2(2) = 1$이기 때문입니다. 그래서 $F_\iota$는 단사이지만 전사가 아니고, (3)의 전단사 $\mathbb{N} \to X^*$는 $F_\iota$의 역함수가 아닙니다. 그 전단사는 $X^*$가 무한인 가산집합이라는 것에서 가산 무한의 정의로 얻습니다.
:::

:::counterexample[알파벳이 가산이 아니면]
$X$가 가산이 아니면 $X^*$도 가산이 아닙니다. 기호 $a$에 길이 $1$인 기호열 $\langle a \rangle$을 대응시키는 함수 $X \to X^*$는 [[string-of-symbols|기호열]]의 (2)에 의해 단사이므로, $X^*$가 가산이면 [[operations-on-countable-sets|가산집합의 연산]]의 (2)(ii)에 의해 $X$도 가산이 되기 때문입니다. 그래서 (2)의 가정은 뺄 수 없습니다.
:::

## 확인 질문

:::check[$X$가 공집합이면 (3)은 어떻게 되는가?]
$X = \emptyset$이면 $X^* = \{\varepsilon\}$이어서 원소가 하나인 유한집합입니다. 가산이지만 가산 무한은 아닙니다. 그래서 (3)에는 $X$가 공집합이 아니라는 가정이 있습니다.
:::

:::check[$X = \{0, 1\}$, $\iota(0) = 1$, $\iota(1) = 2$일 때 부호가 $12$인 기호열은 무엇인가?]
$12 = 2^2 \cdot 3$이므로 $\kappa_1(12) = 3$, $\kappa_2(12) = 2$입니다. 맨 끝 기호는 $\iota(b) + 1 = 2$인 $b = 0$이고 그 앞까지의 부호는 $3 = \pi(1, 2)$, 곧 $\langle 0 \rangle$의 부호입니다. 따라서 $\langle 0, 0 \rangle$입니다.
:::
