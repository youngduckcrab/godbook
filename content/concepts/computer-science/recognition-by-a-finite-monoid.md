---
title: 유한 모노이드로 언어 알아보기
title_en: Recognizing a Language by a Finite Monoid
aliases: [모노이드가 언어를 알아본다, 모노이드로 인식되는 언어, 준동형으로 언어 알아보기, language recognized by a monoid, recognition by a homomorphism]
kind: theorem
field: computer-science
msc: ["68Q70", "68Q45", "20M35"]
level: undergrad
summary: 단어를 모노이드의 원소로 보내는 준동형의 값만 보고 단어가 언어에 드는지 알 수 있으면 그 준동형이 언어를 알아본다고 한다. 유한 모노이드가 알아보는 언어는 정규언어이다. 모노이드의 원소를 상태로 삼고, 글자를 읽을 때마다 그 글자의 값을 오른쪽에 곱하면 되기 때문이다.
requires: [monoid, free-monoid, formal-language, deterministic-finite-automaton, reversal-and-homomorphisms-of-regular-languages, image-and-preimage, string-of-symbols]
proof: full
sources:
  - ref: bojanczyk-languages-finite-semigroups
    loc: "1.1절, p.5, Example 1.2 의 (5); p.8, Definition 1.5, pp.8–9, Theorem 1.6의 (2)에서 (1); p.11, Exercise 11; 2장, p.37, Example 5"
    checked: original
    note: "받아들이는 부분집합을 출처는 F, 이 항목은 P 로 쓴다. (1)은 Definition 1.5 의 첫 문장과 둘째 문장이 같다는 것이고, (2)의 오토마톤은 출처의 것과 같다. 예시 'a 가 짝수 번 나오는 단어'는 Exercise 11 에 나오는, 글자의 횟수를 나머지로 정한 언어의 하나이다. 길이가 짝수인 단어의 언어는 Example 5 에 있다. 예시 'a 로 끝나는 단어'의 모노이드는 Example 1.2 의 (5)에서 오른쪽 성분을 남기는 반군에 항등원을 더한 것이다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자 확인. 작은 언어에서 구문 모노이드와 단어의 개수를 셈해 맞추고 곱과 합성의 순서를 다시 따졌다."
updated: 2026-12-29
added: 2026-12-29
---

:::statement
모노이드, 항등원 $e_M$, 모노이드 준동형은 [[monoid|모노이드]]의 것이고, $\Sigma^*$는 [[free-monoid|기호열의 모노이드]]의 (1)에 의해 이어 붙이기로 모노이드이다. 언어는 [[formal-language|언어와 언어의 연산]]의 것이고, 정규언어는 [[deterministic-finite-automaton|결정적 유한 오토마톤]]의 것이다. $\Sigma$가 알파벳이고 $L \subseteq \Sigma^*$라 하자.

$M$이 모노이드이고 $h : \Sigma^* \to M$이 모노이드 준동형이라 하자. $L = h^{-1}(P)$인 $P \subseteq M$이 있으면 $h$가 $L$을 **알아본다**(recognize)고 한다. 곧 모든 $w \in \Sigma^*$에서 $w \in L$인 것이 정확히 $h(w) \in P$일 때이다. $L$을 알아보는 모노이드 준동형 $\Sigma^* \to M$이 있으면 모노이드 $M$이 $L$을 알아본다고 한다.

다음이 성립한다.

1. (값이 같으면 답이 같다) 모노이드 준동형 $h : \Sigma^* \to M$이 $L$을 알아보는 것은 정확히, $h(u) = h(v)$인 모든 $u, v \in \Sigma^*$에서 $u \in L$과 $v \in L$이 함께 성립하거나 함께 성립하지 않을 때이다. 이때 $P = h(L)$로 잡을 수 있다.
2. (유한 모노이드이면 정규언어) $M$이 원소가 $n$개인 유한집합이고 준동형 $h : \Sigma^* \to M$이 $L = h^{-1}(P)$로 $L$을 알아보면, $\delta(m, a) = m\,h(a)$로 둔
   $$
   (M, \Sigma, \delta, e_M, P)
   $$
   는 상태가 $n$개인 결정적 유한 오토마톤이고 $L$을 받아들인다. 따라서 $L$은 정규언어이다.
3. (같은 모노이드로 알아보는 언어) $h : \Sigma^* \to M$이 $L$을 알아보면 $h$는 $\Sigma^* - L$도 알아본다. $\Gamma$가 알파벳이고 $g : \Gamma^* \to \Sigma^*$가 모노이드 준동형이면 $h \circ g$는 $g^{-1}(L)$을 알아본다.
:::

:::english
Monoids, the identity $e_M$ and monoid homomorphisms are as in "monoid"; $\Sigma^*$ is a monoid under concatenation by (1) of "monoid of strings". Languages are as in "languages and operations on languages", and regular languages are as in "deterministic finite automaton". Let $\Sigma$ be an alphabet and $L \subseteq \Sigma^*$.

Let $M$ be a monoid and $h : \Sigma^* \to M$ a monoid homomorphism. We say that $h$ **recognizes** $L$ if $L = h^{-1}(P)$ for some $P \subseteq M$; that is, for every $w \in \Sigma^*$, $w \in L$ holds exactly when $h(w) \in P$. We say that a monoid $M$ recognizes $L$ if some monoid homomorphism $\Sigma^* \to M$ recognizes $L$.

The following hold.

1. (Equal values give equal answers) A monoid homomorphism $h : \Sigma^* \to M$ recognizes $L$ exactly when, for all $u, v \in \Sigma^*$ with $h(u) = h(v)$, either both or neither of $u \in L$ and $v \in L$ hold. In that case one can take $P = h(L)$.
2. (A finite monoid gives a regular language) If $M$ is a finite set with $n$ elements and a homomorphism $h : \Sigma^* \to M$ recognizes $L$ with $L = h^{-1}(P)$, then, with $\delta(m, a) = m\,h(a)$,
   $$
   (M, \Sigma, \delta, e_M, P)
   $$
   is a deterministic finite automaton with $n$ states, and it accepts $L$. Hence $L$ is regular.
3. (Languages recognized by the same monoid) If $h : \Sigma^* \to M$ recognizes $L$, then $h$ also recognizes $\Sigma^* - L$. If $\Gamma$ is an alphabet and $g : \Gamma^* \to \Sigma^*$ is a monoid homomorphism, then $h \circ g$ recognizes $g^{-1}(L)$.
:::

## 직관

긴 단어를 여러 사람이 나누어 읽는다고 합시다. 각자 자기 조각을 읽고 짧은 쪽지를 하나씩 적습니다. 쪽지만 모아서, 원래 단어가 언어에 드는지 답할 수 있을까요? 이웃한 두 쪽지를 하나로 합치는 규칙이 있고, 어떤 순서로 합쳐도 결과가 같고, 마지막 쪽지만 보고 답할 수 있으면 됩니다. 쪽지 전체가 모노이드 $M$, 합치는 규칙이 곱셈, 단어를 쪽지로 바꾸는 것이 준동형 $h$, "예"라고 답할 쪽지들이 $P$입니다. 아무것도 적지 않은 쪽지는 항등원입니다.

오토마톤은 단어를 왼쪽부터 차례로 읽어야 하지만 모노이드는 가운데에서 끊어도 됩니다. 그래도 알아보는 언어는 같습니다. (2)는 쪽지를 왼쪽부터 하나씩 합쳐 가는 것이 바로 오토마톤이라고 말합니다. 준동형은 글자마다의 값으로 정해지므로, 언어 하나를 유한 모노이드의 곱셈표와 글자마다의 값, 그리고 $P$로 다 적을 수 있습니다.

## 증명

:::idea
오토마톤의 상태에 "지금까지 읽은 단어의 $h$ 값"을 적는다. 글자 $a$를 더 읽으면 값은 $h(wa) = h(w)h(a)$로 바뀐다.
:::

:::hint
결정적 유한 오토마톤의 (5)를 $s = h$에 써 봅시다.
:::

:::proof
**(1)** $L = h^{-1}(P)$이고 $h(u) = h(v)$이면 $u \in L$, $h(u) \in P$, $h(v) \in P$, $v \in L$은 함께 성립하거나 함께 성립하지 않는다. 거꾸로 뒤의 조건을 가정하고 $P = h(L)$로 두자. $w \in L$이면 $h(w) \in P$이다. $h(w) \in P$이면 $h(w) = h(v)$인 $v \in L$이 있고, 가정에 의해 $w \in L$이다. 따라서 $L = h^{-1}(P)$이다.

**(2)** $M$은 유한집합이고 $\delta$는 $M \times \Sigma$에서 $M$으로의 함수이므로 주어진 것은 상태가 $n$개인 결정적 유한 오토마톤이다. $h(\varepsilon) = e_M$이고 모든 $w \in \Sigma^*$와 $a \in \Sigma$에서
$$
h(wa) = h(w)h(a) = \delta(h(w), a)
$$
이다. 결정적 유한 오토마톤의 (5)에 의해 $\hat{\delta}(e_M, w) = h(w)$이다. 따라서 $w$가 받아들여지는 것은 정확히 $h(w) \in P$, 곧 $w \in L$일 때이다.

**(3)** $h(w) \in P$가 아닌 것은 정확히 $h(w) \in M - P$일 때이므로 $\Sigma^* - L = h^{-1}(M - P)$이다. 모노이드의 (3)에 의해 $h \circ g$는 모노이드 준동형이고, $(h \circ g)^{-1}(P) = g^{-1}(h^{-1}(P)) = g^{-1}(L)$이다.
:::

## 예시와 반례

:::example[a 가 짝수 번 나오는 단어]
$\Sigma = \{a, b\}$이고 $M = \{1, -1\}$을 정수의 곱셈으로 모노이드로 봅시다. $h(a) = -1$, $h(b) = 1$로 정하면 $h(w) = (-1)^{|w|_a}$입니다. $P = \{1\}$로 두면 $h$는 $a$가 짝수 번 나오는 단어 전체를 알아봅니다. $abba$는 $(-1) \cdot 1 \cdot 1 \cdot (-1) = 1$이므로 언어에 들고, 가운데에서 끊어 $ab$와 $ba$의 값 $-1$, $-1$을 따로 구한 뒤 곱해도 $1$입니다.
:::

:::example[a 로 끝나는 단어]
$M = \{1, x, y\}$에서 $1$은 항등원이고, 나머지는 $xx = yx = x$, $xy = yy = y$로 곱한다고 합시다. $1$이 아닌 원소끼리의 곱은 늘 오른쪽 것이므로 결합법칙이 성립합니다. $h(a) = x$, $h(b) = y$이면 $h(w)$는 끝 글자가 $a$일 때 $x$, $b$일 때 $y$, $w = \varepsilon$일 때 $1$입니다. $P = \{x\}$로 두면 $a$로 끝나는 단어 전체를 알아봅니다.
:::

:::counterexample[유한하지 않은 모노이드는 언어를 가려내지 못한다]
$M = \Sigma^*$이고 $h$가 항등함수이면 $P = L$로 두어 어떤 언어 $L$이든 알아볼 수 있습니다. 정규언어가 아닌 언어도 그렇습니다. 그러므로 (2)에서 $M$이 유한하다는 가정을 뺄 수 없습니다.
:::

## 확인 질문

:::check[원소가 하나뿐인 모노이드가 알아보는 언어는 무엇일까요?]
$\emptyset$과 $\Sigma^*$입니다. 모든 단어의 값이 같으므로 (1)에 의해 모든 단어가 들거나 하나도 들지 않습니다. $P$를 공집합과 전체로 잡은 경우입니다.
:::

:::check[h 가 L 을 알아볼 때 P 는 하나로 정해질까요?]
$h$가 전사가 아니면 그렇지 않을 수 있습니다. $h$의 값으로 나오지 않는 원소는 $P$에 넣어도 빼도 $h^{-1}(P)$가 같습니다. $h$가 전사이면 $P = h(L)$ 하나뿐입니다.
:::
