---
title: 1차 논리식의 유일한 읽기
title_en: Unique Readability of First-Order Formulas
aliases: [항의 유일한 읽기, 1차 논리식의 유일 판독성, 항과 논리식의 무게, unique readability of terms, unique readability of first-order formulas]
kind: theorem
field: logic-foundations
msc: ["03B10"]
level: intro
summary: 변수, 매개 상수, ⊥ 에 −1, k자리 함수 기호와 관계 기호에 k − 1, 같음 기호와 두 자리 연결사와 양화사에 1, 부정에 0 을 주는 무게로 보면, 항과 1차 논리식의 무게는 −1 이고 그 진앞부분의 무게는 0 이상이다. 그래서 항이나 논리식의 진앞부분은 항이나 논리식이 아니고, 항의 열을 이어 붙인 기호열은 한 가지로만 쪼개지며, 항과 1차 논리식은 각각 정확히 한 가지 꼴로, 한 가지 방법으로만 읽힌다.
requires: [term-and-first-order-formula, first-order-language, unique-readability-of-propositional-formulas, string-of-symbols]
proof: full
sources:
  - ref: open-logic-project-text
    loc: "Unique Readability 절, 설명 문단, 괄호의 개수에 관한 Lemma 와 그 증명, Definition Proper prefix, Lemma no-prefix, Proposition unique-atomic, Proposition Unique Readability 와 그 증명, content/first-order-logic/syntax-and-semantics/unique-readability.tex:13–200; Formation Sequences 절, Definition 과 Proposition, content/first-order-logic/syntax-and-semantics/formation-sequences.tex:40–108"
    checked: original
    note: "출처의 Unique Readability 절은 괄호 표기를 쓰는 논리식에 대해, 설명 문단(13–54행)에서 연결사 둘레의 괄호를 빼면 D → D → D 가 두 가지로 읽힌다는 것을 보이고, 논리식의 왼쪽 괄호와 오른쪽 괄호의 개수가 같다는 Lemma(56–111행. 항에 대한 같은 사실은 72–74행의 연습문제), 진앞부분의 정의(113–116행), 논리식의 진앞부분은 논리식이 아니라는 Lemma no-prefix(118–125행, 증명은 '연습문제'), 원자 논리식이 ⊥, ⊤, R(t_1, …, t_n), t_1 = t_2 가운데 정확히 하나이고 성분이 하나로 정해진다는 Proposition unique-atomic(131–153행, 증명은 '연습문제'이고 힌트는 '항에 대한 Lemma no-prefix 판을 세우고 증명하라'), 그리고 Proposition Unique Readability(155–180행)와 그 증명(182–200행)을 둔다. 출처의 증명은 두 자리 연결사의 경우만 쓰고, 첫째 기호가 여는 괄호, ¬, 양화사가 아니면 원자 논리식이라는 것과 Lemma no-prefix 로 (B ∗ C) 의 B 가 하나로 정해진다는 것을 보인다. 이 항목은 괄호 대신 무게로 같은 일을 한다. 출처의 Lemma no-prefix 와 Proposition unique-atomic 의 항 판은 이 항목의 (3), (5), (6)이고, 그 힌트의 '항에 대한 판'은 (3)의 항에 대한 부분이다. 출처의 진술은 ∀x B 에서 B 가 하나로 정해진다고 적고, 이 항목의 (6)은 변수 x 도 하나로 정해진다고 진술한다. 출처의 괄호 셈에서 같음의 경우(88–89행)는 l(A) = l(t_1) + l(t_2) 로 계산하는데, 이것은 terms-formulas.tex:102–104 의 줄임 표기 t_1 = t_2 의 괄호 수이고 같은 파일 41–80행의 Definition Formulas 가 쓰는 표기 =(t_1, t_2) 에는 괄호가 한 쌍 더 있다. Formation Sequences 절의 Definition(40–61행과 63–108행)은 항과 논리식을 만드는 목록으로 정의하는 다른 길이다. 예 '무게로 항을 끊기'의 항 f(g(x_1), c) 는 그 절의 예(51–61행)의 항 f^1_0(f^2_0(c_0, v_0)) 처럼 한 자리와 두 자리 함수 기호, 상수, 변수로 만든 항이다."
status: reviewed
added: 2026-12-16
review_note: "2026-12-16 자기 검토와 지휘자의 확인(출처의 기호 매크로 대조, 닫힌 항의 개수의 경우 나눔과 경계 경우). 독립 검토를 거치지 않았다."
updated: 2026-12-16
---

:::statement
어휘, 항 기호, 자리수 $\operatorname{ar}$, 논리 기호와 변수, 매개 상수는 [[first-order-language|1차 언어]]의 것이고, $M$-항, $M$-논리식, $\operatorname{cat}$, 화면 표기는 [[term-and-first-order-formula|항과 1차 논리식]]의 것이다. 기호열, 이어 붙이기, 앞부분과 진앞부분, 무게는 [[string-of-symbols|기호열]]의 것이다. 아래에서 $M$은 어휘이고, $\ast$, $\ast'$은 두 자리 연결사이다.

**항과 논리식의 무게.** 함수 $\nu : \Sigma \to \mathbb{Z}$를 다음과 같이 정하고, [[string-of-symbols|기호열]]의 (8)에 의해 $\nu$에 대한 무게 $W : \Sigma^* \to \mathbb{Z}$를 정한다. 이 항목에서 $W$는 늘 이 무게이다.
- 변수, 매개 상수, $\bot$에서 $-1$.
- $k$자리 함수 기호와 $k$자리 관계 기호에서 $k - 1$.
- $\doteq$, $\land$, $\lor$, $\to$, $\forall$, $\exists$에서 $1$.
- $\neg$와 $\Sigma$의 나머지 원소에서 $0$.

다음이 성립한다. 아래에서 $t$, $t'$은 $M$-항, $A$, $A'$, $B$, $B'$, $C$, $C'$은 $M$-논리식이고, $u, u' \in \Sigma^*$이다.

1. (무게) $W(t) = -1$이고 $W(A) = -1$이다.
2. (진앞부분의 무게) $w$가 $t$나 $A$의 진앞부분이면 $W(w) \ge 0$이다.
3. (진앞부분은 항도 논리식도 아니다) $M$-항의 진앞부분은 $M$-항이 아니고, $M$-논리식의 진앞부분은 $M$-논리식이 아니다.
4. (앞쪽은 하나로 정해진다)
   - (i) $t \frown u = t' \frown u'$이면 $t = t'$이고 $u = u'$이다. $A \frown u = A' \frown u'$이면 $A = A'$이고 $u = u'$이다.
   - (ii) $s$, $s'$이 길이가 같은 $\mathrm{Trm}_M$ 위의 기호열(항의 유한 열)이고 $\operatorname{cat}(s) \frown u = \operatorname{cat}(s') \frown u'$이면 $s = s'$이고 $u = u'$이다. 곧 $t_1 \cdots t_k u = t'_1 \cdots t'_k u'$이면 모든 $i$에서 $t_i = t'_i$이고 $u = u'$이다. 특히 $\operatorname{cat}(s) = \operatorname{cat}(s')$이면 $s = s'$이다.
5. (기호를 앞에 붙인 것) 아래에서 $f$, $g$는 $M$의 항 기호, $R$, $R'$은 $M$의 관계 기호, $x$, $x'$은 변수, $Q$, $Q'$은 각각 $\forall$이나 $\exists$이다.
   - (i) $f t_1 \dots t_k = g t'_1 \dots t'_m$이면 $f = g$, $k = m$이고 모든 $i$에서 $t_i = t'_i$이다.
   - (ii) $R t_1 \dots t_k = R' t'_1 \dots t'_m$이면 $R = R'$, $k = m$이고 모든 $i$에서 $t_i = t'_i$이다. ${\doteq}\, t_1 t_2 = {\doteq}\, t'_1 t'_2$이면 $t_1 = t'_1$, $t_2 = t'_2$이다.
   - (iii) $\neg B = \neg B'$이면 $B = B'$이다. $\ast B C = \ast' B' C'$이면 $\ast = \ast'$, $B = B'$, $C = C'$이다.
   - (iv) $Q x B = Q' x' B'$이면 $Q = Q'$, $x = x'$, $B = B'$이다.
6. (유일한 읽기)
   - (i) 모든 $M$-항 $t$는 변수 $x$의 $\langle x \rangle$이거나, $M$의 항 기호 $f$와 $M$-항 $t_1, \dots, t_k$ ($k = \operatorname{ar}(f)$)의 $f t_1 \dots t_k$이고, 둘 가운데 정확히 하나이다. 뒤의 경우 $f$와 $(t_1, \dots, t_k)$는 하나로 정해진다.
   - (ii) 모든 원자 $M$-논리식은 $\langle \bot \rangle$, $R t_1 \dots t_k$, ${\doteq}\, t_1 t_2$ 가운데 정확히 하나이고, $R$과 $t_1, \dots, t_k$, 또는 $t_1$, $t_2$는 하나로 정해진다.
   - (iii) 모든 $M$-논리식 $A$는 원자 논리식, $\neg B$, $(B \ast C)$, $\forall x B$, $\exists x B$ 가운데 정확히 한 꼴이고, 그 꼴의 $B$, 또는 $(\ast, B, C)$, 또는 $(x, B)$는 하나로 정해진다.
:::

:::english
Weigh variables, parameters and $\bot$ by $-1$, $k$-place function and relation symbols by $k - 1$, the symbols $\doteq$, $\land$, $\lor$, $\to$, $\forall$, $\exists$ by $1$, and $\neg$ and all other elements of $\Sigma$ by $0$, and let $W$ be the resulting weight on $\Sigma^*$. For a vocabulary $M$:

1. Every $M$-term and every $M$-formula has weight $-1$.
2. Every proper prefix of an $M$-term or an $M$-formula has weight $\ge 0$.
3. No proper prefix of a term is a term, and no proper prefix of a formula is a formula.
4. If $t \frown u = t' \frown u'$ for terms $t, t'$ then $t = t'$ and $u = u'$, and similarly for formulas; more generally $t_1 \cdots t_k u = t'_1 \cdots t'_k u'$ implies $t_i = t'_i$ for all $i$ and $u = u'$.
5. $f t_1 \dots t_k = g t'_1 \dots t'_m$ implies $f = g$ and $t_i = t'_i$; likewise for $R t_1 \dots t_k$ and ${\doteq} t_1 t_2$; $\neg B = \neg B'$, $\ast BC = \ast' B'C'$ and $QxB = Q'x'B'$ determine their components.
6. (Unique readability) Every term is either a variable or $f t_1 \dots t_k$ with $f$ and the $t_i$ unique; every atomic formula is exactly one of $\bot$, $R t_1 \dots t_k$, ${\doteq} t_1 t_2$ with unique components; every formula is exactly one of atomic, $\neg B$, $(B \ast C)$, $\forall x B$, $\exists x B$ with unique components.
:::

## 직관

[[unique-readability-of-propositional-formulas|명제 논리식의 유일한 읽기]]와 같은 생각입니다. 기호마다 "자기가 기호열을 하나 다 만들면 $-1$, 뒤에 $k$개의 덩어리를 더 받아야 하면 $k - 1$"인 무게를 줍니다. 기호열을 왼쪽부터 읽으며 무게를 더하면, 그 값에 $1$을 더한 것이 "아직 받아야 할 덩어리의 수"이고, 항이나 논리식 하나가 끝나는 순간 처음으로 $-1$이 됩니다.

$k$자리 함수 기호는 항 $k$개를, 같음 기호는 항 두 개를, 두 자리 연결사는 논리식 두 개를 받으므로 무게가 각각 $k - 1$, $1$, $1$입니다. 양화사 $\forall$는 변수 하나와 논리식 하나를 받으므로 무게가 $1$이고, 바로 뒤의 변수가 $-1$이어서 $\forall x$ 두 기호를 합친 무게는 $0$입니다. 곧 $\forall x$는 부정 $\neg$처럼 논리식 하나를 받는 기호처럼 셈에 들어갑니다.

항과 논리식에 같은 무게 $\nu$ 하나를 쓰므로, 원자 논리식 안의 항도 같은 셈에 들어갑니다. 예컨대 $R t_1 \dots t_k$의 무게는 $(k - 1) + k \cdot (-1) = -1$입니다.

## 증명

:::idea
명제 논리식과 같은 무게의 논법을, 먼저 항에 쓰고 다음에 논리식에 쓴다. 새로 필요한 것은 $k$개의 항을 이어 붙인 기호열의 진앞부분이 "앞의 $j$개 항과 다음 항의 진앞부분"이라는 기호열의 사실 하나이다.
:::

:::hint
$t_1 \frown \cdots \frown t_k$의 진앞부분 $v$는 $0 \le j < k$인 $j$와 $t_{j+1}$의 진앞부분 $v'$으로 $v = t_1 \cdots t_j v'$이다. 그러면 $W(v) = -j + W(v') \ge -j \ge -(k - 1)$이다.
:::

:::proof
$W(\langle a \rangle) = \nu(a)$와 $W(s \frown s') = W(s) + W(s')$는 [[string-of-symbols|기호열]]의 (8)이고, $\operatorname{cat}(\langle t_1, \dots, t_k \rangle) = t_1 \frown \cdots \frown t_k$는 [[term-and-first-order-formula|항과 1차 논리식]]의 (1)이다. 항과 논리식에 대한 귀납법은 그 항목의 (2)이다. 기호열의 (5)(i)에 의해 $w$가 $s$의 진앞부분인 것은 정확히 $w$가 $s$의 앞부분이고 $\operatorname{len}(w) < \operatorname{len}(s)$일 때이다.

**보조 사실.** $t_1, \dots, t_k$가 길이 $1$ 이상인 기호열이고 $v$가 $t_1 \frown \cdots \frown t_k$의 진앞부분이면, $0 \le j < k$인 정수 $j$와 $t_{j+1}$의 진앞부분 $v'$이 있어 $v = t_1 \frown \cdots \frown t_j \frown v'$이다.

$k$에 대한 귀납법으로 보인다. $k = 0$이면 빈 기호열 $\varepsilon$에는 진앞부분이 없다(길이가 $0$보다 작은 기호열은 없다). $v$가 $(t_1 \frown \cdots \frown t_k) \frown t_{k+1}$의 진앞부분이라 하자. 기호열의 (5)(iv)에 의해 $v$는 $t_1 \cdots t_k$의 앞부분이거나, $t_{k+1}$의 어떤 앞부분 $v'$으로 $v = t_1 \cdots t_k v'$이다. 앞의 경우 $v$가 $t_1 \cdots t_k$의 진앞부분이면 귀납 가정을 쓰고, $v = t_1 \cdots t_k$이면 $j = k$, $v' = \varepsilon$으로 둔다($\operatorname{len}(t_{k+1}) \ge 1$이므로 $\varepsilon$은 $t_{k+1}$의 진앞부분이다). 뒤의 경우 $v$가 전체와 다르므로 $v' \ne t_{k+1}$이고, $v'$은 $t_{k+1}$의 진앞부분이며 $j = k$이다.

**(1)과 (2)의 항.** 성질 "$W(t) = -1$이고 $t$의 모든 진앞부분의 무게가 $0$ 이상"을 항에 대한 귀납법으로 보인다. $\langle x \rangle$은 무게 $-1$이고 진앞부분은 $\varepsilon$뿐이다. $t = f t_1 \dots t_k$이고 각 $t_i$가 성질을 가진다고 하자. $W(t) = (k - 1) + k \cdot (-1) = -1$이다. $w$가 $t = \langle f \rangle \frown (t_1 \cdots t_k)$의 진앞부분이면 기호열의 (5)(iv)에 의해 $w$는 $\langle f \rangle$의 앞부분이거나 $t_1 \cdots t_k$의 앞부분 $v$로 $w = f v$이다.
- $w = \varepsilon$이면 $W(w) = 0$이다.
- $w = \langle f \rangle$이면 $w \ne t$이므로 $k \ge 1$이고 $W(w) = k - 1 \ge 0$이다.
- $w = f v$이고 $w \ne \langle f \rangle$, $w \ne t$이면 $v$는 $t_1 \cdots t_k$의 진앞부분이다. 항의 길이는 $1$ 이상이므로([[term-and-first-order-formula|항과 1차 논리식]]의 (3)) 보조 사실에 의해 $v = t_1 \cdots t_j v'$ ($0 \le j < k$, $v'$은 $t_{j+1}$의 진앞부분)이고, 귀납 가정에 의해 $W(w) = (k - 1) - j + W(v') \ge k - 1 - j \ge 0$이다.

**(1)과 (2)의 논리식.** 같은 성질을 논리식에 대한 귀납법으로 보인다.

$\langle \bot \rangle$은 무게 $-1$이고 진앞부분은 $\varepsilon$뿐이다. $R t_1 \dots t_k$는 위의 $f t_1 \dots t_k$와 같은 계산이다($k \ge 1$이고 $\nu(R) = k - 1$). ${\doteq}\, t_1 t_2$도 $\nu(\doteq) = 1 = 2 - 1$이므로 $k = 2$인 같은 계산이다. 이 계산들은 항에 대해 이미 보인 성질만 쓴다.

$\neg B$와 $\ast B C$는 [[unique-readability-of-propositional-formulas|명제 논리식의 유일한 읽기]]의 (1), (2)의 증명과 글자 그대로 같다. 그 증명은 무게가 $\nu(\neg) = 0$, $\nu(\ast) = 1$이라는 것, 기호열의 (5)(iv), 그리고 $B$, $C$에 대한 귀납 가정만 쓴다.

$Q x B$ ($Q$는 $\forall$이나 $\exists$)의 무게는 $1 + (-1) + (-1) = -1$이다. $w$가 $\langle Q, x \rangle \frown B$의 진앞부분이면 기호열의 (5)(iv)에 의해 $w$는 $\langle Q, x \rangle$의 앞부분 $\varepsilon$, $\langle Q \rangle$, $\langle Q, x \rangle$ 가운데 하나이고 무게가 $0$, $1$, $0$이거나, $B$의 앞부분 $v$로 $w = Q x v$이다. 뒤의 경우 $w$가 전체와 다르므로 $v$는 $B$의 진앞부분이고 $W(w) = 0 + W(v) \ge 0$이다.

**(3)** 진앞부분의 무게는 (2)에 의해 $0$ 이상이고 항과 논리식의 무게는 (1)에 의해 $-1$이다.

**(4)** (i)은 명제 논리식의 유일한 읽기의 (4)의 증명과 같다. 기호열의 (5)(iii)에 의해 $t$가 $t'$의 앞부분이거나 그 거꾸로이고, $t \ne t'$이면 한쪽이 다른 쪽의 진앞부분인 항이 되어 (3)에 어긋난다. 그러면 기호열의 (3)(iv)의 소거에 의해 $u = u'$이다. 논리식도 같다.

(ii)는 길이 $k$에 대한 귀납법으로 보인다. $k = 0$이면 $s = s' = \varepsilon$이고 $\operatorname{cat}(\varepsilon) = \varepsilon$이므로 $u = u'$이다. 길이가 $k + 1$이면 기호열의 (4)(ii)에 의해 $s = \langle t \rangle \frown s_1$, $s' = \langle t' \rangle \frown s'_1$ ($t$, $t'$은 항, $s_1$, $s'_1$은 길이 $k$인 항의 열)로 쓰이고, 항과 1차 논리식의 (1)에 의해
$$
\begin{aligned}
&t \frown (\operatorname{cat}(s_1) \frown u) \\
&= t' \frown (\operatorname{cat}(s'_1) \frown u')
\end{aligned}
$$
이다. (i)에 의해 $t = t'$이고 $\operatorname{cat}(s_1) \frown u = \operatorname{cat}(s'_1) \frown u'$이며, 귀납 가정에 의해 $s_1 = s'_1$, $u = u'$이다. 그래서 $s = s'$이다. 끝 문장은 $u = u' = \varepsilon$인 경우이다.

**(5)** (i) 첫째 기호를 비교하면 $f = g$이고, 따라서 $k = \operatorname{ar}(f) = m$이다. 소거에 의해 $\operatorname{cat}(\langle t_1, \dots, t_k \rangle) = \operatorname{cat}(\langle t'_1, \dots, t'_k \rangle)$이고, (4)(ii)와 기호열의 (2)에 의해 모든 $i$에서 $t_i = t'_i$이다. (ii)도 같다. (iii)은 명제 논리식의 유일한 읽기의 (5)의 증명에 (4)(i)을 쓴 것이다. (iv) 첫째 기호와 둘째 기호를 비교하면 $Q = Q'$, $x = x'$이고, 기호열의 (3)(iv)의 소거에 의해 $B = B'$이다.

**(6)** 항과 1차 논리식의 (3)에 의해 항은 첫째 기호가 변수이면 $\langle x \rangle$ 꼴, 아니면 $f t_1 \dots t_k$ 꼴이고, 두 꼴의 첫째 기호는 변수와 항 기호로 다르므로 정확히 하나이다. 논리식도 그 (3)에 의해 첫째 기호가 꼴을 정한다. 성분이 하나로 정해진다는 것은 (5)이다.
:::

## 예시와 반례

:::example[무게로 항을 끊기]
$f$를 두 자리, $g$를 한 자리 함수 기호, $c$를 상수 기호라 하고 항 $t = f\, g\, x_1\, c$, 곧 $f(g(x_1), c)$의 앞부분의 무게를 길이 $0$부터 차례로 적으면
$$
0,\ 1,\ 1,\ 0,\ -1
$$
입니다. 진앞부분의 무게는 모두 $0$ 이상이고 전체에서 처음으로 $-1$이 되어 (1), (2)와 맞습니다. $f$를 떼고 남은 $g\, x_1\, c$를 왼쪽부터 읽으면 무게는 $0$, $-1$, $-2$로 바뀌고, 처음으로 $-1$이 되는 것은 길이 $2$에서입니다. 그래서 $t = f t_1 t_2$로 읽으면 $t_1 = g\, x_1$, $t_2 = c$입니다.
:::

:::example[양화사가 들어간 논리식의 무게]
$R$을 두 자리 관계 기호라 하고 $A = \forall x_1\, \neg R\, x_1\, x_2$의 앞부분의 무게를 길이 $0$부터 적으면
$$
0,\ 1,\ 0,\ 0,\ 1,\ 0,\ -1
$$
입니다. $\forall x_1$ 두 기호를 읽은 뒤의 무게가 $0$이어서 $\neg$ 뒤와 같은 상태입니다. (6)에 의해 $A$는 $\forall x B$ 꼴이고 $x = x_1$, $B = \neg R\, x_1\, x_2$입니다.
:::

:::counterexample[자리수를 모르는 함수 기호]
함수 기호가 자리수를 스스로 정하지 않는다고 해 봅시다. 예컨대 같은 기호 $h$를 한 자리로도 두 자리로도 쓸 수 있게 하면, 기호열 $h\, h\, x_1\, x_2$는 $h(h(x_1, x_2))$로도 $h(h(x_1), x_2)$로도 읽힙니다. 이 강의에서는 [[first-order-language|1차 언어]]의 (2)에 의해 기호가 자리수를 하나로 정하므로 이런 일이 생기지 않습니다.
:::

:::counterexample[항이 아닌 조각으로 쪼개기]
$c$, $d$가 상수 기호이고 $f$가 두 자리 함수 기호일 때 $\langle f, c \rangle \frown \langle d \rangle = \langle f \rangle \frown \langle c, d \rangle$이지만 $\langle f, c \rangle \ne \langle f \rangle$입니다. (4)(i)에서 $t$와 $t'$이 항이라는 가정을 빼면 성립하지 않습니다. 앞쪽의 $\langle f, c \rangle$과 $\langle f \rangle$은 둘 다 항이 아닙니다.
:::

## 확인 질문

:::check[무게가 $-1$인 기호열은 모두 항이거나 논리식인가?]
아닙니다. $\langle x_1, x_2, f \rangle$($f$는 두 자리 함수 기호)의 무게는 $-1 - 1 + 1 = -1$이지만, 첫째 기호가 변수인데 길이가 $3$이므로 항과 1차 논리식의 (3)에 의해 항이 아니고, 첫째 기호가 논리 기호도 관계 기호도 아니므로 논리식도 아닙니다.
:::

:::check[$\forall x_1\, \bot$ 의 진앞부분의 무게는 각각 얼마인가?]
진앞부분은 $\varepsilon$, $\langle \forall \rangle$, $\langle \forall, x_1 \rangle$이고 무게는 $0$, $1$, $0$입니다. 전체의 무게는 $-1$입니다.
:::

:::check[같음 기호의 무게를 $1$로 두는 까닭은?]
같음 기호는 항 두 개를 받습니다. ${\doteq}\, t_1 t_2$의 무게가 $-1$이 되려면 $\nu(\doteq) + (-1) + (-1) = -1$, 곧 $\nu(\doteq) = 1$이어야 합니다. 두 자리 관계 기호와 같은 값입니다.
:::
