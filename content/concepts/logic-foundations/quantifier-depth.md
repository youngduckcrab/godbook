---
title: 양화사 깊이
title_en: Quantifier depth
aliases: [양화사 계수, n-동치, quantifier rank, quantifier depth, n-equivalence, elementary equivalence up to quantifier depth n]
kind: definition
field: logic-foundations
msc: ["03C07", "03B10"]
level: undergrad
summary: 논리식 안에서 양화사가 가장 깊이 겹친 횟수를 양화사 깊이라 한다. 변수를 바꾸어도 깊이가 그대로임을 보이고, 깊이가 n 이하인 문장으로는 구별되지 않는다는 관계를 정한다. 깊이가 하나 큰 논리식을 비교하는 일이 원자 논리식과 존재 양화사 하나로 시작하는 논리식을 비교하는 일로 줄어든다는 것을 증명한다.
requires: [first-order-language, term-and-first-order-formula, recursion-on-terms-and-formulas, free-variables-and-sentences, structure-for-a-language, satisfaction-depends-on-free-variables, formula-with-parameters, quantifier-free-formulas-and-embeddings, sentences-about-size, theory-and-elementary-equivalence, maximum-of-finite-set, mathematical-induction, partial-isomorphism, orders-and-graphs-as-structures]
sources:
  - ref: open-logic-project-text
    loc: "Partial Isomorphisms 절, quantifier rank 의 Definition, content/model-theory/basics/partial-iso.tex:113–120"
    checked: original
    note: "출처는 겹친 양화사의 가장 큰 개수를 'quantifier rank' 라 하고, 그 값이 n 이하인 모든 문장에서 참이 일치하는 두 구조를 'n-equivalent' 라 한다. 이 항목의 qr 과 ≡_n 이 이것이다. 출처의 n 은 0 이상이고, 말로 적은 'recursively defined as the highest number of nested quantifiers' 를 이 항목은 연결사와 양화사마다의 등식으로 적는다."
  - ref: pikhurko-verbitsky-logical-complexity
    loc: "1.1절, 식 (1), p.3, D(Φ)의 정의와 식 (4), p.4; 1.2.1절, 부정을 안으로 옮기는 문단, p.5; 2.2절, ≡_k 의 정의, p.8, Lemma 2.1 의 증명, p.9"
    checked: original
    note: "출처는 겹친 양화사의 사슬의 가장 긴 길이를 quantifier depth 라 부르고 D(Φ)로 쓰며, 깊이가 k 이하가 아니라 k 인 문장으로 G ≡_k H 를 말한다. 문장 앞에 ∀x₁ 을 붙이면 뜻은 그대로이고 깊이만 1 늘어나므로 같은 관계이다. p.4 의 식 (4)는 거리가 n 이하라는 논리식을 가운데 꼭짓점으로 나누어 깊이를 log₂ n 쯤으로 줄이고, '가운데 점으로 나누어 말하는 거리' 예시가 그 가운데 n 이 2의 거듭제곱인 경우이다. 식 (1)은 거리가 n 이하라는 것을 가운데 꼭짓점 n − 1 개를 한꺼번에 늘어놓아 말하며, 출처는 그 깊이를 n − 1 로 적는다. p.5 는 부정을 관계 기호 앞까지 옮겨도 깊이가 바뀌지 않는다고 적고, 확인 질문 '$\\neg \\exists x_1 \\neg A$와 $\\forall x_1 A$의 깊이를 비교하면?'이 그 한 경우이다. p.9 는 깊이가 하나 큰 식으로 구별되면 ∃ 하나로 시작하는 식으로 구별된다는 것을 쉽게 보인다고 적는데, (5)가 그것이다. 거기서 새로 양화하는 변수를 x_{s+1} 로 맞춘 식(normal)만 쓰는 것이 확인 질문 '(5)의 증명에서 양화하는 변수를 $x_{k+1}$로 맞추는 까닭은 무엇인가?'와 같은 규칙이다. 같은 쪽은 ≡₁ 의 동치류가 그래프 전체 하나뿐이라고 적으며, 반례 '깊이 1까지는 같고 깊이 2에서 갈리는 두 구조'가 빈 언어에서 같은 일을 본다."
status: reviewed
review_note: "2026-12-24 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-24
added: 2026-12-23
---

:::statement
어휘와 항 기호는 [[first-order-language|1차 언어]]의 것이고, $M$-논리식, $\mathrm{Frm}_M$, 원자 $M$-논리식은 [[term-and-first-order-formula|항과 1차 논리식]]의 것이며, 재귀로 정의한 함수와 $\operatorname{cq}$는 [[recursion-on-terms-and-formulas|항과 1차 논리식 위의 재귀]]의 것이고, 문장은 [[free-variables-and-sentences|자유롭게 나오는 변수와 문장]]의 것이다. 구조와 정의역은 [[structure-for-a-language|L-구조]]의 것이고, 문장의 참은 [[satisfaction-depends-on-free-variables|만족은 자유변수의 값으로 정해진다]]의 것이다. $k$-논리식, $\mathfrak{M} \models A[\vec{a}]$, 유한 연언 $\bigwedge$와 선언 $\bigvee$, 변수 바꾸기 $A_{\tau, m}$, $A_\sigma$, 닫기 $Q x_1 \cdots Q x_k A$는 [[formula-with-parameters|원소를 넣은 논리식]]의 것이다. 양화사 없는 논리식은 [[quantifier-free-formulas-and-embeddings|양화사 없는 논리식과 매장]]의 것이고, 크기 문장 $A_{\ge n}$, $A_{= n}$은 [[sentences-about-size|크기를 말하는 문장]]의 것이며, 초등 동치 $\equiv$는 [[theory-and-elementary-equivalence|이론과 초등 동치]]의 것이다. 정수의 유한집합의 최댓값 $\max$는 [[maximum-of-finite-set|유한집합의 최댓값과 최솟값]]의 것이다. 아래에서 $M$은 어휘, $\mathfrak{M}$과 $\mathfrak{M}'$은 정의역이 $D$, $D'$인 $M$-구조이고, $n$, $k$는 $0$ 이상인 정수, $\ast$는 두 자리 연결사, $Q$는 $\forall$이나 $\exists$이다.

**양화사 깊이.** 항과 1차 논리식 위의 재귀의 (4)에 의해, 원자 $M$-논리식 $A_0$, $M$-논리식 $A$, $B$, 변수 $x$에서
$$
\begin{gathered}
\operatorname{qr}(A_0) = 0, \qquad
\operatorname{qr}(\neg A) = \operatorname{qr}(A), \\
\operatorname{qr}((A \ast B)) \\
= \max\{\operatorname{qr}(A), \operatorname{qr}(B)\}, \\
\operatorname{qr}(Q x A) = \operatorname{qr}(A) + 1
\end{gathered}
$$
인 함수 $\operatorname{qr} : \mathrm{Frm}_M \to \mathbb{Z}$가 하나로 정해진다. $\operatorname{qr}(A)$를 $A$의 **양화사 깊이**(quantifier rank), 줄여서 **깊이**라 한다.

**깊이 $n$까지의 초등 동치.** $\operatorname{qr}(A) \le n$인 모든 $M$-문장 $A$에서 $\mathfrak{M} \models A$인 것이 정확히 $\mathfrak{M}' \models A$일 때, $\mathfrak{M} \equiv_n \mathfrak{M}'$으로 쓴다. 아래첨자가 있는 $\equiv_n$의 양쪽에는 구조가 온다. 정수의 합동 $a \equiv b \pmod n$과 모양이 비슷하지만 다른 관계이다.

다음이 성립한다.

1. (기본 성질) $A$가 $M$-논리식이면 $0 \le \operatorname{qr}(A) \le \operatorname{cq}(A)$이고, $\operatorname{qr}(A) = 0$인 것은 정확히 $A$가 양화사 없는 논리식일 때이다. $M \subseteq M'$이면 $\operatorname{qr}(A)$는 $A$를 $M'$-논리식으로 보아도 같다.
2. (깊이의 계산)
   - (i) $A_1, \dots, A_l$이 $M$-논리식이고 $l \ge 1$이면 $\bigwedge_{i=1}^{l} A_i$와 $\bigvee_{i=1}^{l} A_i$의 깊이는 $\max\{\operatorname{qr}(A_1), \dots, \operatorname{qr}(A_l)\}$이다. $l = 0$이면 $0$이다.
   - (ii) 모든 $M$-논리식 $A$, 함수 $\tau : \mathbb{N} \to \mathbb{N}$, 정수 $m \ge 0$에서 $\operatorname{qr}(A_{\tau, m}) = \operatorname{qr}(A)$이다. 따라서 $\operatorname{qr}(A_\sigma) = \operatorname{qr}(A)$이다.
   - (iii) $\operatorname{qr}(Q x_1 \cdots Q x_k A) = \operatorname{qr}(A) + k$이다.
   - (iv) 자연수 $n$에서 $\operatorname{qr}(A_{\ge n}) = n$이고 $\operatorname{qr}(A_{= n}) = n + 1$이다.
3. ($\equiv_n$의 성질)
   - (i) $\mathfrak{M} \equiv_n \mathfrak{M}$이다. $\mathfrak{M} \equiv_n \mathfrak{M}'$이면 $\mathfrak{M}' \equiv_n \mathfrak{M}$이고, $\mathfrak{M}''$이 $M$-구조이고 $\mathfrak{M} \equiv_n \mathfrak{M}'$, $\mathfrak{M}' \equiv_n \mathfrak{M}''$이면 $\mathfrak{M} \equiv_n \mathfrak{M}''$이다. $n \le m$이고 $\mathfrak{M} \equiv_m \mathfrak{M}'$이면 $\mathfrak{M} \equiv_n \mathfrak{M}'$이다.
   - (ii) $\mathfrak{M} \equiv \mathfrak{M}'$인 것은 정확히 모든 정수 $n \ge 0$에서 $\mathfrak{M} \equiv_n \mathfrak{M}'$일 때이다.
4. (작은 $n$)
   - (i) $M$에 $0$자리 항 기호가 없으면 어떤 두 $M$-구조에서도 $\mathfrak{M} \equiv_0 \mathfrak{M}'$이다.
   - (ii) $n$이 자연수이고 $\mathfrak{M} \equiv_n \mathfrak{M}'$이면, $D$가 원소를 $n$개 갖는 부분집합을 갖는 것은 정확히 $D'$이 그럴 때이다.
5. (양화사 하나를 벗기기) $\vec{a}$가 $D$의, $\vec{b}$가 $D'$의 원소의 길이 $k$인 열이고 다음 두 조건이 성립한다고 하자.
   - (가) 원자 $M$-논리식인 모든 $k$-논리식 $A$에서 $\mathfrak{M} \models A[\vec{a}]$인 것은 정확히 $\mathfrak{M}' \models A[\vec{b}]$일 때이다.
   - (나) $\operatorname{qr}(B) \le n$인 모든 $(k+1)$-논리식 $B$에서 $\mathfrak{M} \models (\exists x_{k+1} B)[\vec{a}]$인 것은 정확히 $\mathfrak{M}' \models (\exists x_{k+1} B)[\vec{b}]$일 때이다.

   그러면 $\operatorname{qr}(A) \le n + 1$인 모든 $k$-논리식 $A$에서 $\mathfrak{M} \models A[\vec{a}]$인 것은 정확히 $\mathfrak{M}' \models A[\vec{b}]$일 때이다.
:::

:::english
Let $M$ be a vocabulary, let $\mathfrak{M}$ and $\mathfrak{M}'$ be $M$-structures with domains $D$ and $D'$, let $n, k \ge 0$ be integers, let $\ast$ be a binary connective and let $Q$ be $\forall$ or $\exists$.

**Quantifier rank.** By recursion on formulas there is exactly one function $\operatorname{qr} : \mathrm{Frm}_M \to \mathbb{Z}$ such that
$$
\begin{gathered}
\operatorname{qr}(A_0) = 0, \qquad
\operatorname{qr}(\neg A) = \operatorname{qr}(A), \\
\operatorname{qr}((A \ast B)) \\
= \max\{\operatorname{qr}(A), \operatorname{qr}(B)\}, \\
\operatorname{qr}(Q x A) = \operatorname{qr}(A) + 1
\end{gathered}
$$
for atomic $M$-formulas $A_0$, $M$-formulas $A$, $B$ and variables $x$. We call $\operatorname{qr}(A)$ the **quantifier rank** of $A$.

**Elementary equivalence up to rank $n$.** We write $\mathfrak{M} \equiv_n \mathfrak{M}'$ if $\mathfrak{M} \models A$ if and only if $\mathfrak{M}' \models A$ for every $M$-sentence $A$ with $\operatorname{qr}(A) \le n$. The two sides of $\equiv_n$ are structures; the relation differs from congruence $a \equiv b \pmod n$ of integers.

The following hold.

1. (Basic properties) For every $M$-formula $A$ we have $0 \le \operatorname{qr}(A) \le \operatorname{cq}(A)$, and $\operatorname{qr}(A) = 0$ if and only if $A$ is quantifier-free. If $M \subseteq M'$, then $\operatorname{qr}(A)$ is the same when $A$ is regarded as an $M'$-formula.
2. (Computing the rank)
   - (i) If $A_1, \dots, A_l$ are $M$-formulas and $l \ge 1$, then $\bigwedge_{i=1}^{l} A_i$ and $\bigvee_{i=1}^{l} A_i$ have rank $\max\{\operatorname{qr}(A_1), \dots, \operatorname{qr}(A_l)\}$. For $l = 0$ the rank is $0$.
   - (ii) $\operatorname{qr}(A_{\tau, m}) = \operatorname{qr}(A)$ for every $M$-formula $A$, every function $\tau : \mathbb{N} \to \mathbb{N}$ and every integer $m \ge 0$. Hence $\operatorname{qr}(A_\sigma) = \operatorname{qr}(A)$.
   - (iii) $\operatorname{qr}(Q x_1 \cdots Q x_k A) = \operatorname{qr}(A) + k$.
   - (iv) For every natural number $n$, $\operatorname{qr}(A_{\ge n}) = n$ and $\operatorname{qr}(A_{= n}) = n + 1$.
3. (Properties of $\equiv_n$)
   - (i) $\mathfrak{M} \equiv_n \mathfrak{M}$. If $\mathfrak{M} \equiv_n \mathfrak{M}'$, then $\mathfrak{M}' \equiv_n \mathfrak{M}$; if $\mathfrak{M}''$ is an $M$-structure, $\mathfrak{M} \equiv_n \mathfrak{M}'$ and $\mathfrak{M}' \equiv_n \mathfrak{M}''$, then $\mathfrak{M} \equiv_n \mathfrak{M}''$. If $n \le m$ and $\mathfrak{M} \equiv_m \mathfrak{M}'$, then $\mathfrak{M} \equiv_n \mathfrak{M}'$.
   - (ii) $\mathfrak{M} \equiv \mathfrak{M}'$ if and only if $\mathfrak{M} \equiv_n \mathfrak{M}'$ for every integer $n \ge 0$.
4. (Small $n$)
   - (i) If $M$ has no $0$-ary term symbols, then $\mathfrak{M} \equiv_0 \mathfrak{M}'$ for any two $M$-structures.
   - (ii) If $n$ is a natural number and $\mathfrak{M} \equiv_n \mathfrak{M}'$, then $D$ has a subset with $n$ elements if and only if $D'$ does.
5. (Removing one quantifier) Let $\vec{a}$ and $\vec{b}$ be sequences of length $k$ in $D$ and $D'$ such that the following two conditions hold.
   - (a) For every $k$-formula $A$ that is an atomic $M$-formula, $\mathfrak{M} \models A[\vec{a}]$ if and only if $\mathfrak{M}' \models A[\vec{b}]$.
   - (b) For every $(k+1)$-formula $B$ with $\operatorname{qr}(B) \le n$, $\mathfrak{M} \models (\exists x_{k+1} B)[\vec{a}]$ if and only if $\mathfrak{M}' \models (\exists x_{k+1} B)[\vec{b}]$.

   Then for every $k$-formula $A$ with $\operatorname{qr}(A) \le n + 1$, $\mathfrak{M} \models A[\vec{a}]$ if and only if $\mathfrak{M}' \models A[\vec{b}]$.
:::

## 직관

논리식이 구조에 관해 얼마나 많은 것을 말할 수 있는지를 재는 방법은 여럿입니다. 길이를 재거나 양화사의 개수를 셀 수도 있습니다. 깊이는 양화사의 개수가 아니라 겹친 횟수를 셉니다. $\exists x_1$ 안에서 $\exists x_2$를 말하고, 그 말을 끝낸 뒤 다시 $\exists x_2$를 말하면 양화사는 셋이지만 깊이는 $2$입니다.

겹친 횟수를 세는 까닭은 원소를 차례로 잡는 일과 맞기 때문입니다. 깊이가 $2$인 논리식의 참을 따질 때는 원소를 하나 잡고, 그 원소를 손에 쥔 채로 하나를 더 잡습니다. 동시에 쥐고 있는 원소의 개수가 깊이를 넘지 않습니다. 그래서 원소를 $n$번 잡아 보아도 두 구조에서 차이가 드러나지 않으면, 깊이가 $n$ 이하인 문장도 차이를 말하지 못할 것이라고 기대할 수 있습니다.

(5)는 이 기대를 증명으로 옮길 때 쓰는 도구입니다. 깊이가 $n + 1$ 이하인 논리식은 아주 많지만, 모두 원자 논리식과 "$\exists x_{k+1}$ 뒤에 깊이 $n$ 이하"인 논리식을 연결사로 이은 것처럼 다룰 수 있습니다. 그래서 두 구조를 비교할 때 이 두 종류만 확인하면 됩니다.

## 성질의 증명

:::proof
**(1)** $\operatorname{qr}(A) \ge 0$과 $\operatorname{qr}(A) \le \operatorname{cq}(A)$는 논리식에 대한 귀납([[term-and-first-order-formula|항과 1차 논리식]]의 (2))으로 나온다. $\max\{p, q\} \le p + q + 1$ ($p, q \ge 0$)을 쓴다. 셋째 주장도 논리식에 대한 귀납으로 보인다. 원자 논리식은 깊이가 $0$이고 양화사 없는 논리식이다. $\neg A$와 $(A \ast B)$는 [[quantifier-free-formulas-and-embeddings|양화사 없는 논리식과 매장]]의 (1)과 $\operatorname{qr}$의 등식에서 나온다. $Q x A$는 깊이가 $1$ 이상이고 양화사 없는 논리식이 아니다. 마지막으로 $M'$에 대한 깊이 함수를 $\mathrm{Frm}_M$으로 제한한 것은 $M$에 대한 네 등식을 만족하므로, [[recursion-on-terms-and-formulas|항과 1차 논리식 위의 재귀]]의 (4)의 유일성에 의해 $M$에 대한 깊이 함수와 같다.

**(2)** (i) $\top = \neg \bot$과 $\bot$의 깊이는 $0$이다. 유한 연언과 선언은 열의 끝에 논리식을 하나씩 붙이는 재귀로 정해지므로, $l$에 대한 [[mathematical-induction|귀납법]]으로 나온다($l = 1$이면 $(\top \land A_1)$의 깊이는 $\max\{0, \operatorname{qr}(A_1)\} = \operatorname{qr}(A_1)$이다).

(ii) 논리식에 대한 귀납으로, 모든 $\tau$와 $m$에서 한꺼번에 등식이 성립함을 보인다. $A$가 원자 논리식이면 [[formula-with-parameters|원소를 넣은 논리식]]의 (6)의 (iii)에 의해 $A_{\tau, m}$도 원자 논리식이다. $(\neg A)_{\tau, m} = \neg\, A_{\tau, m}$과 $(A \ast B)_{\tau, m} = (A_{\tau, m} \ast B_{\tau, m})$에서는 귀납 가정을 쓰면 된다. $(Q x_j A)_{\tau, m} = Q x_{m+1}\, A_{\tau[m+1/j],\, m+1}$의 깊이는 함수 $\tau[m+1/j]$와 정수 $m + 1$에 대한 귀납 가정에 의해 $\operatorname{qr}(A) + 1$이다. $A_\sigma$는 어떤 $\tau$에 대한 $A_{\tau, m}$이다.

(iii) $Q x_1 \cdots Q x_k A$는 양화사를 $k$번 앞에 붙인 것이다.

(iv) $\mathrm{Dis}_n$은 크기를 말하는 문장의 정의에 의해 원자 논리식과 $\neg$, $\land$만으로 만든 것이므로 깊이가 $0$이다. (iii)에 의해 $\operatorname{qr}(A_{\ge n}) = n$이고, $A_{= n} = (A_{\ge n} \land \neg A_{\ge n+1})$의 깊이는 $\max\{n, n + 1\}$이다.

**(3)** (i)은 정의에서 바로 나온다. (ii) $M$-문장 $A$는 $n = \operatorname{qr}(A)$에 대하여 깊이가 $n$ 이하인 문장이다.

**(4)** (i) [[partial-isomorphism|부분 동형사상]]의 (6)의 (ii)에 의해 $\emptyset$은 $\mathfrak{M}$에서 $\mathfrak{M}'$으로의 부분 동형사상이다. 깊이가 $0$인 문장은 (1)에 의해 양화사 없는 $0$-논리식이므로, 부분 동형사상의 (2)를 $n = 0$에 쓰면 두 구조에서 참이 같다. (ii) $\operatorname{qr}(A_{\ge n}) = n$과 [[sentences-about-size|크기를 말하는 문장]]의 (4)에서 나온다.

**(5)** 논리식에 대한 귀납으로, 모든 $M$-논리식 $A$가 "$A$가 $k$-논리식이고 $\operatorname{qr}(A) \le n + 1$이면 $\mathfrak{M} \models A[\vec{a}]$인 것은 정확히 $\mathfrak{M}' \models A[\vec{b}]$일 때"라는 성질을 가짐을 보인다.

- $A$가 원자 논리식이면 (가)이다.
- $A = \neg B$나 $(B \ast C)$이면 $B$와 $C$도 $k$-논리식이고 깊이가 $n + 1$ 이하이다. 원소를 넣은 논리식의 (2)의 (i)과 귀납 가정에서 나온다.
- $A = Q x_j B$이면 $\operatorname{qr}(B) \le n$이다. 원소를 넣은 논리식의 (7)에 의해 $(k+1)$-논리식 $B' = B_\sigma$가 있어, 모든 $M$-구조와 그 정의역의 원소의 길이 $k$인 모든 열에서 $Q x_j B$와 $Q x_{k+1} B'$의 만족이 같다. (2)의 (ii)에 의해 $\operatorname{qr}(B') = \operatorname{qr}(B) \le n$이다. $Q = \exists$이면 $B'$에 (나)를 쓴다. $Q = \forall$이면, 원소를 넣은 논리식의 (2)에 의해 $\mathfrak{M} \models (\forall x_{k+1} B')[\vec{a}]$인 것은 정확히 $\mathfrak{M} \not\models (\exists x_{k+1} \neg B')[\vec{a}]$일 때이고 $\mathfrak{M}'$과 $\vec{b}$에서도 같다. $\operatorname{qr}(\neg B') \le n$이므로 $\neg B'$에 (나)를 쓴다.
:::

## 예시와 반례

:::example[양화사가 셋이고 깊이가 2인 문장]
순서의 언어에서 "앞에도 뒤에도 원소가 있는 원소가 있다"를
$$
\begin{aligned}
\exists x_1 \bigl(&\exists x_2\, x_2 \mathrel{\dot{<}} x_1 \\
&\land \exists x_2\, x_1 \mathrel{\dot{<}} x_2\bigr)
\end{aligned}
$$
로 적으면 양화사는 셋이고 깊이는 $1 + \max\{1, 1\} = 2$입니다. 같은 뜻을 $\exists x_1 \exists x_2 \exists x_3 (x_2 \mathrel{\dot{<}} x_1 \land x_1 \mathrel{\dot{<}} x_3)$으로 적으면 깊이는 $3$입니다. 깊이는 뜻이 아니라 적은 모양에 붙는 수입니다. 전순서에서 이 문장은 원소가 $3$개 이상이라는 뜻이고, 순서를 쓰지 않는 $A_{\ge 3}$의 깊이는 $3$입니다.
:::

:::example[가운데 점으로 나누어 말하는 거리]
그래프의 언어에서 $B_0 = (x_1 \doteq x_2 \lor x_1 \mathrel{\tilde{R}} x_2)$로 두고, $0$ 이상인 정수 $j$에서
$$
B_{j+1} = \exists x_3 \bigl((B_j)_\sigma \land (B_j)_{\sigma'}\bigr)
$$
로 정합니다. $\sigma$와 $\sigma'$은 $\{1, 2\}$에서 $\{1, 2, 3\}$으로의 함수이고 $\sigma(1) = 1$, $\sigma(2) = 3$, $\sigma'(1) = 3$, $\sigma'(2) = 2$입니다. 그래프에서 $B_j$는 $x_1$에서 $x_2$로 가는 길이 $2^j$ 이하인 걸음이 있다는 뜻이고, (2)의 (ii)에 의해 깊이가 $j$입니다. [[orders-and-graphs-as-structures|순서와 그래프를 구조로 보기]]의 (4)의 $\delta_d$는 길이 $d$ 이하인 걸음이 있다는 뜻인데 깊이가 $d$입니다. 걸음을 한 칸씩 늘리지 않고 반으로 나누면 깊이가 크게 줄어듭니다.
:::

:::counterexample[깊이 1까지는 같고 깊이 2에서 갈리는 두 구조]
빈 언어에서 정의역이 $\{1\}$인 구조와 $\{1, 2\}$인 구조를 봅시다. $A_{\ge 2}$는 깊이가 $2$이고 둘째 구조에서만 참이므로 $\equiv_2$가 성립하지 않습니다. $\equiv_1$은 성립합니다. (5)를 $k = 0$, $n = 0$으로 쓰면 됩니다. 조건 (가)는 $\bot$에 관한 것뿐이고, 조건 (나)의 $B$는 $\bot$과 $x_1 \doteq x_1$을 연결사로 이은 것이어서 어느 원소에서도 참이 같습니다.
:::

## 확인 질문

:::check[$\neg \exists x_1 \neg A$와 $\forall x_1 A$의 깊이를 비교하면?]
둘 다 $\operatorname{qr}(A) + 1$입니다. $\neg$는 깊이를 바꾸지 않습니다. 연결사와 양화사의 개수 $\operatorname{cq}$는 앞의 것이 $2$만큼 큽니다.
:::

:::check[(5)의 증명에서 양화하는 변수를 $x_{k+1}$로 맞추는 까닭은 무엇인가?]
$k$-논리식 $Q x_j B$에서 $j$는 아무 자연수나 될 수 있습니다. $j \le k$이면 $x_j$는 열 $\vec{a}$의 $j$번째 원소가 들어가는 변수와 번호가 같습니다. 그대로 두면 새로 잡은 원소를 열의 끝에 붙인다는 말과 맞지 않습니다. 번호를 맞추어도 깊이가 그대로라는 (2)의 (ii)가 있어야 귀납이 이어집니다.
:::

:::check[어휘에 $0$자리 항 기호 $c$, $d$가 있으면 (4)의 (i)은 어떻게 되는가?]
성립하지 않을 수 있습니다. $c \doteq d$는 깊이가 $0$인 문장이고, $c$와 $d$를 같은 원소로 해석한 구조와 다른 원소로 해석한 구조에서 참이 다릅니다.
:::
