---
title: 명제 논리식의 유일한 읽기
title_en: Unique Readability of Propositional Formulas
aliases: [유일한 읽기, 유일 판독성, 논리식의 무게, unique readability, unique parsing]
kind: theorem
field: logic-foundations
msc: ["03B05"]
level: intro
summary: 거짓 상수와 명제 변수에 −1, 부정에 0, 두 자리 연결사에 1 을 주는 무게로 보면, 명제 논리식의 무게는 −1 이고 그 진앞부분의 무게는 0 이상이다. 그래서 논리식의 진앞부분은 논리식이 아니고, 논리식은 원자, 한 논리식의 부정, 두 논리식을 한 두 자리 연결사로 묶은 것 가운데 정확히 한 가지로, 그리고 한 가지 방법으로만 읽힌다.
requires: [propositional-formula, string-of-symbols, closure-under-operations]
proof: full
sources:
  - ref: open-logic-project-text
    loc: "Preliminaries 절, Proposition balanced, Proposition noinit, Proposition Unique Readability 와 그 증명, content/propositional-logic/syntax-and-semantics/preliminaries.tex:41–89; Unique Readability 절(1차 논리), 설명 문단, Definition Proper prefix, Lemma no-prefix, Proposition Unique Readability 와 그 증명, content/first-order-logic/syntax-and-semantics/unique-readability.tex:13–54, 113–125, 155–200"
    checked: original
    note: "출처의 명제 논리 장은 논리식의 왼쪽 괄호와 오른쪽 괄호의 수가 같다는 것(Proposition balanced, preliminaries.tex:41–48)과 논리식의 진앞부분(proper initial segment)은 논리식이 아니라는 것(Proposition noinit, 50–56행)을 연습문제로 남기고, 유일한 읽기(58–80행)는 '논리식에 대한 귀납으로'라며 (B → C) 와 (B′ → C′) 의 한 경우만 보인다(81–88행). 그 경우의 논법은 B 와 B′ 가 다르면 하나가 다른 하나의 진앞부분이 된다는 것이다. 1차 논리 장의 증명(unique-readability.tex:182–200)도 같은 논법이고 진앞부분에 관한 Lemma no-prefix(118–125행)의 증명은 Exercise 로 남긴다. 이 항목은 괄호가 없는 폴란드 표기를 쓰므로 괄호의 수 대신 무게 W 로 진앞부분이 논리식이 아님을 (2), (3)에서 증명했고, 유일한 읽기는 (4), (5)의 같은 논법이다. 1차 논리 장의 설명 문단(13–54행)은 → 의 형성 규칙에서 괄호를 빼면 D → D → D 가 두 가지로 읽힌다는 예를 든다. 반례 '괄호 없이 가운데에 쓰는 표기'가 같은 예를 이 항목의 기호열로 옮긴 것이다."
status: reviewed
added: 2026-12-16
review_note: "2026-12-16 자기 검토와 지휘자의 확인(출처 부정 주장 재검색, 부분논리식 상한의 경계값, 변수 집합 기호를 PV 로)"
updated: 2026-12-16
---

:::statement
명제 논리의 기호, 논리식, 원자 논리식, 두 자리 연결사 $\ast$와 보통 표기는 [[propositional-formula|명제 논리식]]의 것이다. 기호열, 이어 붙이기, 앞부분과 진앞부분, 무게는 [[string-of-symbols|기호열]]의 것이다.

**논리식의 무게.** $c(\bot) = -1$, 모든 명제 변수 $p_n$에서 $c(p_n) = -1$, $c(\neg) = 0$, $c(\land) = c(\lor) = c(\to) = 1$이고 $\Sigma$의 나머지 원소에서 $0$인 함수 $c : \Sigma \to \mathbb{Z}$를 정하고, [[string-of-symbols|기호열]]의 (8)에 의해 $c$에 대한 무게 $W : \Sigma^* \to \mathbb{Z}$를 정한다. 이 항목에서 $W$는 늘 이 무게이다.

다음이 성립한다. 아래에서 $A$, $A'$, $B$, $B'$, $C$, $C'$은 논리식이고 $\ast$, $\ast'$은 두 자리 연결사이다.

1. (논리식의 무게) $W(A) = -1$이다.
2. (진앞부분의 무게) $w$가 $A$의 진앞부분이면 $W(w) \ge 0$이다.
3. (진앞부분은 논리식이 아니다) 논리식의 진앞부분은 논리식이 아니다.
4. (앞쪽의 논리식은 하나로 정해진다) $u, u' \in \Sigma^*$이고 $B \frown u = B' \frown u'$이면 $B = B'$이고 $u = u'$이다.
5. (연결사로 묶은 논리식) $\neg B = \neg B'$이면 $B = B'$이다. $\ast B C = \ast' B' C'$, 곧 $(B \ast C) = (B' \ast' C')$이면 $\ast = \ast'$, $B = B'$, $C = C'$이다. $\neg B \ne \ast B' C'$이다.
6. (유일한 읽기) 모든 논리식 $A$는 다음 가운데 정확히 하나이다.
   - (i) 원자 논리식이다.
   - (ii) $A = \neg B$인 논리식 $B$가 있다. 그런 $B$는 하나뿐이다.
   - (iii) $A = (B \ast C)$인 두 자리 연결사 $\ast$와 논리식 $B$, $C$가 있다. 그런 세 쌍 $(\ast, B, C)$는 하나뿐이다.
:::

:::english
The symbols, formulas, atomic formulas, two-place connectives $\ast$ and usual notation are as in "propositional formula". Strings, concatenation, prefixes and proper prefixes, and weights are as in "string of symbols".

**Weight of formulas.** Let $c : \Sigma \to \mathbb{Z}$ be the function with $c(\bot) = -1$, $c(p_n) = -1$ for every propositional variable, $c(\neg) = 0$, $c(\land) = c(\lor) = c(\to) = 1$, and $c = 0$ on the remaining elements of $\Sigma$, and let $W : \Sigma^* \to \mathbb{Z}$ be the weight for $c$ given by (8) of "string of symbols". In this entry $W$ always denotes this weight.

The following hold. Below, $A$, $A'$, $B$, $B'$, $C$, $C'$ are formulas and $\ast$, $\ast'$ are two-place connectives.

1. (Weight of a formula) $W(A) = -1$.
2. (Weight of proper prefixes) If $w$ is a proper prefix of $A$, then $W(w) \ge 0$.
3. (Proper prefixes are not formulas) No proper prefix of a formula is a formula.
4. (The leading formula is determined) If $u, u' \in \Sigma^*$ and $B \frown u = B' \frown u'$, then $B = B'$ and $u = u'$.
5. (Compound formulas) If $\neg B = \neg B'$ then $B = B'$. If $\ast B C = \ast' B' C'$, that is, $(B \ast C) = (B' \ast' C')$, then $\ast = \ast'$, $B = B'$ and $C = C'$. Also $\neg B \ne \ast B' C'$.
6. (Unique readability) Every formula $A$ is exactly one of the following: (i) an atomic formula; (ii) $\neg B$ for a formula $B$, and such a $B$ is unique; (iii) $(B \ast C)$ for a two-place connective $\ast$ and formulas $B$, $C$, and such a triple $(\ast, B, C)$ is unique.
:::

## 직관

연결사를 앞에 쓰는 기호열은 왼쪽부터 읽으면서 "앞으로 논리식이 몇 개 더 와야 하는가"를 세면 어디서 끝나는지 알 수 있습니다. 처음에는 논리식 $1$개가 와야 합니다. 두 자리 연결사를 읽으면 그 자리를 논리식 $2$개가 대신하므로 하나 늘고, 부정을 읽으면 그 자리를 논리식 $1$개가 대신하므로 그대로이며, 원자를 읽으면 하나 줄어듭니다. 무게 $W$는 이 증감을 더한 것이어서, 읽은 부분의 무게가 $w$이면 아직 $w + 1$개의 논리식이 더 와야 합니다. 논리식을 다 읽은 순간 처음으로 $0$개가 남고, 그 전에는 늘 $1$개 이상이 남습니다. 이것이 (1)과 (2)입니다.

그래서 논리식 바로 뒤에 무엇이 이어져 있든 논리식이 끝나는 자리는 하나로 정해집니다((4)). $\land B C$에서 $\land$ 다음부터 읽어 처음으로 무게가 $-1$이 되는 자리까지가 $B$이고 나머지가 $C$입니다. 이것이 유일한 읽기입니다.

괄호 없이 연결사를 가운데에 쓰면 이 성질이 깨집니다(아래 반례). 보통의 표기에서는 괄호가, 폴란드 표기에서는 연결사의 자리가 읽는 방법을 하나로 정합니다.

## 증명

:::idea
무게가 앞부분에서는 $0$ 이상이고 논리식 전체에서 처음으로 $-1$이 되므로, 논리식이 끝나는 자리는 그 뒤에 무엇이 오든 하나로 정해진다.
:::

:::hint
(2)는 논리식에 대한 귀납법으로 보인다. $\ast B C$의 진앞부분은 $\ast$ 하나, $\ast$ 다음에 $B$의 진앞부분, $\ast B$, $\ast B$ 다음에 $C$의 진앞부분 가운데 하나이다.
:::

:::proof
$W(\langle a \rangle) = c(a)$와 $W(s \frown t) = W(s) + W(t)$는 [[string-of-symbols|기호열]]의 (8)이다. 논리식에 대한 귀납법은 [[propositional-formula|명제 논리식]]의 (2)이다.

**(1)** 원자 논리식은 $\langle \bot \rangle$이나 $\langle p_n \rangle$이므로 무게가 $-1$이다. $W(A) = -1$이면 $W(\neg A) = 0 + (-1) = -1$이다. $W(A) = W(B) = -1$이면 $W(\ast A B) = 1 + (-1) + (-1) = -1$이다.

**(2)** 성질 "모든 진앞부분 $w$에서 $W(w) \ge 0$"을 논리식에 대한 귀납법으로 보인다. 기호열의 (5)(i)에 의해 $t$의 진앞부분은 길이가 $\operatorname{len}(t)$보다 작은 앞부분이다.

원자 논리식은 길이가 $1$이므로 진앞부분은 길이 $0$인 $\varepsilon$뿐이고 $W(\varepsilon) = 0$이다.

$w$가 $\neg A = \langle \neg \rangle \frown A$의 진앞부분이라 하자. 기호열의 (5)(iv)에 의해 $w$는 $\langle \neg \rangle$의 앞부분, 곧 $\varepsilon$이나 $\langle \neg \rangle$이고 무게가 $0$이거나, $A$의 어떤 앞부분 $u$에 대해 $w = \neg u$이다. 뒤의 경우 $w \ne \neg A$이므로 $u \ne A$이고, $u$는 $A$의 진앞부분이므로 귀납 가정에 의해 $W(w) = 0 + W(u) \ge 0$이다.

$w$가 $\ast A B = \langle \ast \rangle \frown (A \frown B)$의 진앞부분이라 하자. 기호열의 (5)(iv)에 의해 $w$가 $\varepsilon$이나 $\langle \ast \rangle$이면 무게가 $0$이나 $1$이다. 그렇지 않으면 $A \frown B$의 앞부분 $u$로 $w = \ast u$이고 $u \ne A \frown B$이다. 다시 (5)(iv)에 의해 $u$는 $A$의 앞부분이거나 $B$의 어떤 앞부분 $v$로 $u = A \frown v$이다.
- $u$가 $A$의 진앞부분이면 $W(w) = 1 + W(u) \ge 1$이다.
- $u = A$이면 (1)에 의해 $W(w) = 1 - 1 = 0$이다.
- $u = A \frown v$이면 $u \ne A \frown B$이므로 $v \ne B$이고, $v$는 $B$의 진앞부분이므로 $W(w) = 1 - 1 + W(v) \ge 0$이다.

**(3)** 진앞부분의 무게는 (2)에 의해 $0$ 이상이고 논리식의 무게는 (1)에 의해 $-1$이다.

**(4)** 기호열의 (5)(iii)에 의해 $B$가 $B'$의 앞부분이거나 $B'$이 $B$의 앞부분이다. 앞의 경우 $B \ne B'$이면 $B$는 논리식 $B'$의 진앞부분인 논리식이 되어 (3)에 어긋나므로 $B = B'$이다. 뒤의 경우도 같다. 그러면 기호열의 (3)(iv)의 소거에 의해 $u = u'$이다.

**(5)** $\langle \neg \rangle \frown B = \langle \neg \rangle \frown B'$이면 소거에 의해 $B = B'$이다. $\ast B C = \ast' B' C'$이면 첫째 기호를 비교해 $\ast = \ast'$이고, 소거에 의해 $B \frown C = B' \frown C'$이며, (4)에 의해 $B = B'$, $C = C'$이다. $\neg B$와 $\ast B' C'$는 첫째 기호가 $\neg$과 $\ast$로 다르다.

**(6)** 명제 논리식의 (3)에 의해 $A$는 (i), (ii), (iii) 가운데 정확히 하나의 꼴이다. (ii)의 $B$와 (iii)의 $(\ast, B, C)$가 하나뿐이라는 것은 (5)이다.
:::

## 예시와 반례

:::example[무게로 끊는 자리 찾기]
$A = (p_1 \land (p_2 \lor p_3))$, 곧 기호열 $\land p_1 \lor p_2 p_3$의 앞부분의 무게를 길이 $0$부터 차례로 적으면
$$
0,\ 1,\ 0,\ 1,\ 0,\ -1
$$
입니다. 진앞부분의 무게는 모두 $0$ 이상이고 전체에서 처음으로 $-1$이 되어 (1), (2)와 맞습니다. $\land$를 떼고 남은 $p_1 \lor p_2 p_3$를 왼쪽부터 읽으면 무게는 $-1$, $0$, $-1$, $-2$로 바뀌고, 처음으로 $-1$이 되는 것은 길이 $1$에서입니다. 그래서 $A$를 $\land B C$로 읽으면 $B = p_1$, $C = \lor p_2 p_3$입니다.
:::

:::counterexample[괄호 없이 가운데에 쓰는 표기]
두 자리 연산을 연결사가 가운데에 오는 $o(\langle B, C \rangle) = B \frown \langle \to \rangle \frown C$ 하나로 바꾸어 원자 논리식의 [[closure-under-operations|닫힘]]을 잡으면, 기호열 $\langle p_1, \to, p_1, \to, p_1 \rangle$은 두 가지로 만들어집니다. $B = p_1$, $C = \langle p_1, \to, p_1 \rangle$으로 읽을 수도 있고, $B = \langle p_1, \to, p_1 \rangle$, $C = p_1$로 읽을 수도 있습니다. 이 표기에서는 앞쪽이 닫힘의 원소라는 것만으로 끊는 자리가 정해지지 않으므로 (4)에 해당하는 사실이 성립하지 않습니다. 연결사를 앞에 쓰는 표기에서 $\to p_1 \to p_1 p_1$과 $\to \to p_1 p_1 p_1$은 다른 기호열입니다.
:::

:::counterexample[앞쪽이 논리식이 아닌 두 쪼개기]
$\langle \land \rangle \frown \langle p_1, p_2 \rangle = \langle \land, p_1 \rangle \frown \langle p_2 \rangle$이지만 $\langle \land \rangle \ne \langle \land, p_1 \rangle$입니다. 앞쪽이 논리식이 아니면 같은 기호열을 여러 방법으로 쪼갤 수 있습니다. (4)에서 $B$와 $B'$이 논리식이라는 가정은 뺄 수 없습니다.
:::

## 확인 질문

:::check[무게가 $-1$인 기호열은 모두 논리식인가?]
아닙니다. $\langle p_1, \neg \rangle$의 무게는 $-1 + 0 = -1$이지만, 첫째 기호가 명제 변수인데 길이가 $2$이므로 명제 논리식의 (3)의 (i)에 의해 논리식이 아닙니다. 무게는 논리식이 되기 위한 필요조건일 뿐입니다.
:::

:::check[$\neg \neg p_1$의 진앞부분의 무게는 각각 얼마인가?]
진앞부분은 $\varepsilon$, $\neg$, $\neg \neg$이고 무게는 모두 $0$입니다. 전체의 무게는 $-1$입니다.
:::
