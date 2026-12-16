---
title: 1차 논리식과 문장 전체는 가산
title_en: The Formulas and Sentences of a Countable Language Are Countable
aliases: [논리식의 열거, 문장의 열거, 닫힌 항의 열거, 항 전체는 가산, enumeration of formulas, enumeration of sentences, countably many formulas]
kind: proposition
field: logic-foundations
msc: ["03B10"]
level: intro
summary: 어휘마다 항, 닫힌 항, 원자 논리식, 1차 논리식, 문장 전체의 집합은 가산이고, 닫힌 항을 뺀 넷은 가산 무한이다. 닫힌 항 전체는 0자리 항 기호가 없으면 공집합이고, 0자리 항 기호와 자리수가 1 이상인 항 기호가 함께 있거나 0자리 항 기호가 무한히 많으면 가산 무한이다. 그래서 언어 L 에서 L(𝔞)-문장 전체와 닫힌 L(𝔞)-항 전체는 가산 무한이다.
requires: [first-order-language, term-and-first-order-formula, free-variables-and-sentences, string-of-symbols, strings-over-countable-alphabet-are-countable, operations-on-countable-sets, countably-infinite-set, natural-numbers-are-infinite, finite-set, subset-of-finite-set, function, injective-surjective-bijective, image-and-preimage, recursion-theorem, mathematical-induction]
proof: full
sources:
  - ref: open-logic-project-text
    loc: "First-Order Languages 절, 기호의 목록, content/first-order-logic/syntax-and-semantics/first-order-languages.tex:49–60; Lindenbaum's Lemma 의 증명 첫머리, content/first-order-logic/completeness/lindenbaums-lemma.tex:33–35; Henkin Expansion 절, Proposition lang-exp 와 Definition henkin-exp, content/first-order-logic/completeness/henkin-expansions.tex:32–68; Downward Löwenheim–Skolem 절의 두 정리와 증명, content/first-order-logic/completeness/downward-ls.tex:20–46; 연습문제 Define an enumeration of B*, content/sets-functions-relations/size-of-sets/pairing.tex:75–77"
    checked: original
    note: "출처의 기호 목록(first-order-languages.tex:49–60)은 변수, 각 자리수의 술어 기호, 상수 기호, 각 자리수의 함수 기호를 모두 denumerable 집합으로 둔다. Lindenbaum's Lemma 의 증명(lindenbaums-lemma.tex:33–35)은 'L 의 문장 전체의 열거 A_0, A_1, …'을 잡고 시작하며, Definition henkin-exp(henkin-expansions.tex:51–68)는 L 에 denumerable 개의 새 상수를 더한 언어 L′ 의 '자유변수가 하나인 논리식 전체의 열거'를 잡는다. downward-ls.tex:40–46 의 증명은 '항 전체 Trm[L′] 이 denumerable 이므로' 구조가 denumerable 이라고 적는다. 이 항목의 (1), (3), (5)는 이 세 곳이 쓰는 열거와 셈을 정리로 진술하고 증명한 것이다. 출처의 문장의 열거는 이 항목에서 Sent_{L(𝔞)} 가 가산 무한이라는 것(5)에 해당하고, 출처의 L′ 은 이 사이트에서 매개 상수를 더한 L(𝔞)에 해당한다. 증명은 이 사이트의 strings-over-countable-alphabet-are-countable 에 기댄다. 출처의 연습문제 pairing.tex:75–77 은 0 과 1 로 된 유한 기호열 전체 B* 의 열거를 만들라고 하는데, 그것은 알파벳이 원소 둘인 경우의 strings-over-countable-alphabet-are-countable 이다."
status: reviewed
added: 2026-12-16
review_note: "2026-12-16 자기 검토와 지휘자의 확인(출처의 기호 매크로 대조, 닫힌 항의 개수의 경우 나눔과 경계 경우). 독립 검토를 거치지 않았다."
updated: 2026-12-16
---

:::statement
어휘, 변수, 매개 상수, 함수 기호, 자리수 $\operatorname{ar}$, 항 기호, 언어 $L$과 $L(\mathfrak{a})$, 알파벳 $\Sigma$는 [[first-order-language|1차 언어]]의 것이고, $\mathrm{Trm}_M$, $\mathrm{CTrm}_M$, $\mathrm{At}_M$, $\mathrm{Frm}_M$은 [[term-and-first-order-formula|항과 1차 논리식]]의 것이며, $\mathrm{Sent}_M$은 [[free-variables-and-sentences|자유롭게 나오는 변수와 문장]]의 것이다. 가산과 가산 무한은 [[countably-infinite-set|가산 무한 집합]]의 것이고, 유한집합은 [[finite-set]]의 것이다. $\mathbb{N}$은 양의 정수의 집합이다. 아래에서 $M$은 어휘이다.

1. (가산) $\mathrm{Trm}_M$, $\mathrm{CTrm}_M$, $\mathrm{At}_M$, $\mathrm{Frm}_M$, $\mathrm{Sent}_M$은 가산이다. 일반적으로 $\Sigma^*$의 모든 부분집합은 가산이다.
2. (가산 무한의 판정) $S \subseteq \Sigma^*$이고 단사 $g : \mathbb{N} \to S$가 있으면 $S$는 가산 무한이다.
3. (가산 무한) $\mathrm{Trm}_M$, $\mathrm{At}_M$, $\mathrm{Frm}_M$, $\mathrm{Sent}_M$은 가산 무한이다.
4. (닫힌 항) $M$의 $0$자리 항 기호(곧 $M$의 상수 기호와 $M$의 매개 상수) 전체의 집합을 $C_0$이라 하자.
   - (i) $C_0 = \emptyset$이면 $\mathrm{CTrm}_M = \emptyset$이다.
   - (ii) $M$에 자리수가 $1$ 이상인 항 기호가 없으면 $\mathrm{CTrm}_M = \{\langle c \rangle : c \in C_0\}$이고, $c$에 $\langle c \rangle$을 짝짓는 함수는 $C_0$에서 $\mathrm{CTrm}_M$으로의 전단사이다. 그래서 이때 $\mathrm{CTrm}_M$은 $C_0$이 유한집합이면 유한집합이고, 아니면 가산 무한이다.
   - (iii) $C_0 \ne \emptyset$이고 $M$에 자리수가 $1$ 이상인 항 기호가 있으면 $\mathrm{CTrm}_M$은 가산 무한이다.
   - (iv) $C_0$이 무한집합이면 $\mathrm{CTrm}_M$은 가산 무한이다.
5. (매개 상수를 더한 언어) 모든 언어 $L$에서 $\mathrm{Frm}_{L(\mathfrak{a})}$, $\mathrm{Sent}_{L(\mathfrak{a})}$, $\mathrm{CTrm}_{L(\mathfrak{a})}$은 가산 무한이다. 곧 전단사 $\mathbb{N} \to \mathrm{Sent}_{L(\mathfrak{a})}$와 전단사 $\mathbb{N} \to \mathrm{CTrm}_{L(\mathfrak{a})}$가 있다. $\mathrm{Sent}_L$도 가산 무한이고, $\mathrm{CTrm}_L$은 $L$에 상수 기호가 없으면 공집합이다.
:::

:::english
Let $M$ be a vocabulary.

1. $\mathrm{Trm}_M$, $\mathrm{CTrm}_M$, $\mathrm{At}_M$, $\mathrm{Frm}_M$, $\mathrm{Sent}_M$ (indeed all subsets of $\Sigma^*$) are countable.
2. A subset of $\Sigma^*$ admitting an injection from $\mathbb{N}$ is countably infinite.
3. $\mathrm{Trm}_M$, $\mathrm{At}_M$, $\mathrm{Frm}_M$, $\mathrm{Sent}_M$ are countably infinite.
4. Let $C_0$ be the set of $0$-place term symbols of $M$. If $C_0 = \emptyset$ there are no closed terms; if $M$ has no term symbol of positive arity, the closed terms are exactly the $\langle c \rangle$, $c \in C_0$; if $C_0 \ne \emptyset$ and $M$ has a term symbol of positive arity, or if $C_0$ is infinite, then $\mathrm{CTrm}_M$ is countably infinite.
5. For every language $L$, $\mathrm{Frm}_{L(\mathfrak{a})}$, $\mathrm{Sent}_{L(\mathfrak{a})}$ and $\mathrm{CTrm}_{L(\mathfrak{a})}$ are countably infinite, so they can be enumerated by bijections from $\mathbb{N}$; $\mathrm{Sent}_L$ is countably infinite, and $\mathrm{CTrm}_L = \emptyset$ if $L$ has no constant symbols.
:::

## 직관

이 강의는 가산 언어만 다룹니다. 기호가 모두 $\Sigma = \mathbb{Z} \times \mathbb{Z}$의 원소이고 항과 논리식은 그 위의 기호열이므로, 가산 알파벳 위의 기호열 전체가 가산이라는 사실에서 항과 논리식 전체도 가산입니다(1).

"가산 무한"이라는 것은 전단사 $\mathbb{N} \to \mathrm{Sent}_{L(\mathfrak{a})}$가 있다는 것, 곧 문장 전체에 빠짐없이 겹치지 않게 번호를 매길 수 있다는 것입니다. 무한이라는 것은 서로 다른 문장을 번호마다 하나씩 식으로 적어 보이면 됩니다. $\forall x_n\, \bot$은 $n$마다 다른 문장입니다.

닫힌 항은 사정이 다릅니다. 상수 기호가 없으면 닫힌 항이 없고, 상수 기호가 유한 개이고 자리수가 $1$ 이상인 함수 기호가 없으면 닫힌 항도 유한 개입니다(4). 매개 상수를 더한 $L(\mathfrak{a})$에서는 $\langle \mathfrak{a}_n \rangle$이 $n$마다 다른 닫힌 항이므로 언어가 무엇이든 닫힌 항 전체가 가산 무한입니다(5).

## 증명

:::idea
(1)은 가산 알파벳 위의 기호열 전체가 가산이라는 것에서 나온다. 무한임은 $\mathbb{N}$에서 오는 단사를 식으로 적어 (2)를 쓴다.
:::

:::hint
(4)(iii)에서는 $c$에서 시작해 $f$를 앞에 붙이고 같은 항을 $k$번 늘어놓는 항의 열을 재귀로 정하고, 길이가 늘어난다는 것으로 단사임을 보인다.
:::

:::proof
**(1)** [[first-order-language|1차 언어]]의 (3)에 의해 $\Sigma$는 가산이므로 [[strings-over-countable-alphabet-are-countable|가산 알파벳 위의 기호열 전체는 가산]]의 (2)에 의해 $\Sigma^*$의 모든 부분집합은 가산이다. 다섯 집합은 $\Sigma^*$의 부분집합이다.

**(2)** (1)에 의해 $S$는 가산이다. $S$가 유한집합이라 하자. 그러면 상 $g(\mathbb{N}) \subseteq S$는 [[subset-of-finite-set|유한집합의 부분집합]]의 (1)에 의해 유한집합이다. 한편 $g$를 공역이 $g(\mathbb{N})$인 함수로 보면 단사이고 전사이므로([[image-and-preimage|상과 역상]], [[injective-surjective-bijective|단사, 전사, 전단사]]) 전단사이고, $g(\mathbb{N})$은 가산 무한이다. [[natural-numbers-are-infinite|자연수의 집합은 무한집합이다]]의 (3)에 의해 $g(\mathbb{N})$은 무한집합이므로 모순이다. 그래서 $S$는 유한집합이 아니고, 가산이므로 [[countably-infinite-set|가산 무한 집합]]의 정의에 의해 가산 무한이다.

**(3)** 1차 언어의 (1)에 의해 $n \ne m$이면 $x_n \ne x_m$이다. 그러면 [[string-of-symbols|기호열]]의 (2)에 의해 $\langle x_n \rangle$, $\langle \doteq, x_n, x_n \rangle$, $\langle \forall, x_n, \bot \rangle$은 각각 $n$마다 다르다. 곧 함수
$$
\begin{gathered}
n \text{에 } \langle x_n \rangle, \quad n \text{에 } x_n \doteq x_n, \\
n \text{에 } \forall x_n\, \bot
\end{gathered}
$$
은 단사이다. $\langle x_n \rangle$은 $M$-항이고 $x_n \doteq x_n$은 원자 $M$-논리식이며([[term-and-first-order-formula|항과 1차 논리식]]의 정의), [[free-variables-and-sentences|자유롭게 나오는 변수와 문장]]의 (5)에 의해 $\forall x_n\, \bot$은 $M$-문장이고 $M$-논리식이다. (2)에 의해 네 집합은 가산 무한이다.

**(4)** (i)은 항과 1차 논리식의 (5)이다.

(ii) $c \in C_0$이면 $\langle c \rangle$은 닫힌 $M$-항이다(항과 1차 논리식의 (5)). 거꾸로 $t$가 닫힌 $M$-항이면 $t$에는 변수가 나오지 않으므로 항과 1차 논리식의 (3)에 의해 $t(1)$은 $M$의 항 기호 $f$이고 $t = f t_1 \dots t_k$($k = \operatorname{ar}(f)$)이다. 가정에 의해 $k = 0$이므로 $f \in C_0$이고 $t = \langle f \rangle$이다. 기호열의 (2)에 의해 $\langle c \rangle = \langle c' \rangle$이면 $c = c'$이므로 $c$에 $\langle c \rangle$을 짝짓는 함수는 전단사이다. 그래서 $C_0$이 원소를 $n$개 가지면 $\mathrm{CTrm}_M$도 원소를 $n$개 갖고([[finite-set]]의 정의와 전단사의 합성), $C_0$이 유한집합이 아니면 $\mathrm{CTrm}_M$도 유한집합이 아니며(전단사의 역함수로 같은 논법), (1)에 의해 가산이므로 가산 무한이다.

(iii) $c \in C_0$이고 $f$가 자리수 $k \ge 1$인 $M$의 항 기호라 하자. 함수 $\mathbb{N} \times \Sigma^* \to \Sigma^*$, $(n, w)$에서의 값이 $f$ 뒤에 $w$를 $k$번 이어 붙인 기호열 $o_f(\langle w, \dots, w \rangle)$인 것에 [[recursion-theorem|재귀 정리]]를 써서
$$
\begin{gathered}
u(1) = \langle c \rangle, \\
u(n + 1) = f\, u(n) \cdots u(n)
\end{gathered}
$$
($u(n)$을 $k$번)인 함수 $u : \mathbb{N} \to \Sigma^*$를 정한다. [[mathematical-induction|수학적 귀납법]]으로, 항과 1차 논리식의 (5)에 의해 모든 $u(n)$은 닫힌 $M$-항이다. 기호열의 (3)(i)과 항과 1차 논리식의 (1)에 의해
$$
\begin{aligned}
\operatorname{len}(u(n + 1)) &= 1 + k \operatorname{len}(u(n)) \\
&> \operatorname{len}(u(n))
\end{aligned}
$$
이다($k \ge 1$이고 $\operatorname{len}(u(n)) \ge 0$). 그래서 $m$에 대한 귀납법으로 $n < m$이면 $\operatorname{len}(u(n)) < \operatorname{len}(u(m))$이고, $n \ne m$이면 $u(n)$과 $u(m)$의 길이가 달라 $u(n) \ne u(m)$이다. 곧 $u$는 $\mathbb{N}$에서 $\mathrm{CTrm}_M$으로의 단사이고, (2)에 의해 $\mathrm{CTrm}_M$은 가산 무한이다.

(iv) 1차 언어의 (3)과 [[operations-on-countable-sets|가산집합의 연산]]의 (1)에 의해 $C_0 \subseteq \Sigma$는 가산이다. 무한집합이므로 가산 무한이고, 전단사 $e : \mathbb{N} \to C_0$이 있다. 기호열의 (2)에 의해 $n$에 $\langle e(n) \rangle$을 짝짓는 함수는 $\mathbb{N}$에서 $\mathrm{CTrm}_M$으로의 단사이므로 (2)에 의해 $\mathrm{CTrm}_M$은 가산 무한이다.

**(5)** $\mathrm{Frm}_{L(\mathfrak{a})}$, $\mathrm{Sent}_{L(\mathfrak{a})}$, $\mathrm{Sent}_L$은 (3)이다. 1차 언어의 (1)에 의해 $n \ne m$이면 $\mathfrak{a}_n \ne \mathfrak{a}_m$이므로 $n$에 $\langle \mathfrak{a}_n \rangle$을 짝짓는 함수는 $\mathbb{N}$에서 $\mathrm{CTrm}_{L(\mathfrak{a})}$으로의 단사이고(항과 1차 논리식의 (5)), (2)에 의해 $\mathrm{CTrm}_{L(\mathfrak{a})}$은 가산 무한이다. 가산 무한의 정의에 의해 전단사 $\mathbb{N} \to \mathrm{Sent}_{L(\mathfrak{a})}$와 $\mathbb{N} \to \mathrm{CTrm}_{L(\mathfrak{a})}$가 있다. 언어에는 매개 상수가 없으므로 $L$의 $0$자리 항 기호는 $L$의 상수 기호이고, 끝 문장은 (4)(i)이다.
:::

## 예시와 반례

:::example[산술의 언어의 닫힌 항]
산술의 언어 $L_A$([[first-order-language|1차 언어]])에는 상수 기호 $\dot{0}$과 한 자리 함수 기호 $\dot{s}$가 있으므로 (4)(iii)에 의해 닫힌 $L_A$-항 전체는 가산 무한입니다. 증명의 열은 $u(1) = \dot{0}$, $u(2) = \dot{s}\, \dot{0}$, $u(3) = \dot{s}\, \dot{s}\, \dot{0}$이고 길이는 $1$, $2$, $3$입니다. 두 자리 함수 기호 $\dot{+}$로 만들면 $\dot{0}$, $\dot{+}\, \dot{0}\, \dot{0}$, $\dot{+}\, \dot{+} \dot{0} \dot{0}\, \dot{+} \dot{0} \dot{0}$이고 길이는 $1$, $3$, $7$입니다.
:::

:::example[빈 언어]
빈 언어 $L = \emptyset$에는 항 기호가 없으므로 (4)(i)에 의해 닫힌 $L$-항이 없고, 원자 $L$-논리식은 $\bot$과 변수 둘로 된 $x_n \doteq x_m$뿐입니다. 그래도 (3)에 의해 $\mathrm{Sent}_L$은 가산 무한입니다. $L(\mathfrak{a})$에는 자리수가 $1$ 이상인 항 기호가 없으므로 (4)(ii)에 의해 닫힌 $L(\mathfrak{a})$-항은 정확히 $\langle \mathfrak{a}_n \rangle$들입니다.
:::

:::counterexample[닫힌 항이 유한 개인 언어]
상수 기호 $f^0_1$, $f^0_2$와 두 자리 관계 기호 $R^2_1$로 된 언어 $L$에서는 자리수가 $1$ 이상인 항 기호가 없으므로 (4)(ii)에 의해 $\mathrm{CTrm}_L = \{\langle f^0_1 \rangle, \langle f^0_2 \rangle\}$이고 원소가 두 개입니다. "닫힌 항 전체는 가산 무한"은 모든 언어에서 성립하지는 않고, (5)는 매개 상수를 더한 $L(\mathfrak{a})$에 대한 것입니다.
:::

## 확인 질문

:::check[$\mathrm{Frm}_M$ 이 유한집합인 어휘 $M$ 이 있는가?]
없습니다. (3)에 의해 $\mathrm{Frm}_M$은 어떤 어휘에서나 가산 무한입니다. $n$에 $\forall x_n\, \bot$을 짝짓는 함수는 어휘와 관계없이 $\mathbb{N}$에서 $\mathrm{Frm}_M$으로의 단사입니다.
:::

:::check[한 자리 함수 기호 $\dot{s}$ 하나로 된 언어의 닫힌 항은?]
없습니다. $0$자리 항 기호가 없으므로 (4)(i)에 의해 닫힌 항이 없습니다. 자리수가 $1$ 이상인 항 기호만으로는 닫힌 항을 시작할 수 없습니다.
:::

:::check[$\mathrm{Sent}_{L(\mathfrak{a})}$ 로의 단사를 매개 상수로 하나 적어 보라.]
$n$에 원자 문장 $\mathfrak{a}_n \doteq \mathfrak{a}_n$을 짝짓는 함수가 그렇습니다. $\mathfrak{a}_n$들이 서로 다르므로 기호열의 (2)에 의해 단사이고, 그 안의 항이 닫힌 항이므로 [[free-variables-and-sentences|자유롭게 나오는 변수와 문장]]의 (2)에 의해 문장입니다.
:::
