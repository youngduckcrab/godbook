---
title: 복소수의 사전식 순서
title_en: The Lexicographic Order on Complex Numbers
aliases: [실수부를 먼저 견주는 순서, lexicographic order on complex numbers]
kind: definition
field: complex-analysis
msc: ["06A05", "06F20"]
level: undergrad
summary: "복소수를 실수부부터 견주고 실수부가 같으면 허수부를 견주는 순서를 정한다. 이 순서가 전순서이고 덧셈과 유한 합에 맞으며, 공집합이 아닌 유한집합마다 가장 작은 원소와 가장 큰 원소가 하나씩 있고, 곱셈과는 맞지 않는다는 것을 증명한다."
requires: [set, relation, mathematical-induction, finite-set, adding-or-removing-an-element, number-of-elements-is-unique, partial-order, real-order-axioms, order-properties-of-reals, complex-number, complex-field, sum-over-a-finite-set-in-an-abelian-group]
sources:
  - ref: afp-transcendental-numbers
    loc: "The lexicographic ordering on complex numbers 절, Complex_Lexorder.thy:10–24 (정의와 linordered_ab_group_add), :30–32 (sum_mono_complex_lex), :34–55 (sum_strict_mono_ex1_complex_lex)"
    checked: original
    note: "출처의 정의 less_complex_lex 가 이 항목의 정의이고, less_eq_complex_lex 가 이 항목의 '같거나 앞선다' 이다. 출처는 설명 글에서 이 순서가 'of course not compatible with multiplication, but it is compatible with addition' 이라고 적는다. (1)과 (2)의 (i), (ii)는 출처가 전순서가 붙은 아벨군임을 밝히는 해석(:22–24)에, (2)의 (iii)은 두 합 보조정리(:30–55)에 해당한다. (2)의 (iii)에서 한 항을 떼어 내는 방법은 출처 :34–55 의 것과 같다."
  - ref: popescu-lindemann-weierstrass
    loc: "3절, formula (3.4) 아래의 문단 (p.12), formula (3.18) 뒤의 문단 (p.15–16)"
    checked: original
    note: "출처는 (C, +) 의 사전식 순서에서 가장 큰 원소를 고르는 일을 두 곳에서 쓴다. 둘째 곳(p.15–16)은 그 원소가 하나뿐이라는 것을 수들이 서로 다르다는 데에서 얻는다고 적고, 첫째 곳(p.12)은 가장 큰 원소를 고른다고만 적는다. (3)이 그런 원소가 있고 하나뿐이라는 것이다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
복소수, 실수부 $\operatorname{Re} z$, 허수부 $\operatorname{Im} z$, $i$는 [[complex-number|복소수]]의 것이고, 함수 $\iota$와 $\mathbb{C}$의 연산은 [[complex-field|복소수체]], 실수의 순서 $<$는 [[real-order-axioms|실수의 순서]]의 것이다. 관계는 [[relation|관계]], 전순서와 엄격한 전순서, 엄격한 부분은 [[partial-order|부분순서와 전순서]]의 뜻이다. 유한집합은 [[finite-set|유한집합]]의 것이고, 유한집합 $G$ 위의 복소수의 합 $\sum_{g \in G} u(g)$는 [[sum-over-a-finite-set-in-an-abelian-group|아벨군 값의 유한집합 위의 합]]을 덧셈군 $(\mathbb{C}, +)$에 쓴 것이다.

**복소수의 사전식 순서.** 복소수 $z$, $w$에 대하여 $z \prec_{\mathrm{lex}} w$인 것은 정확히 다음 둘 가운데 하나가 성립할 때이다.

- $\operatorname{Re} z < \operatorname{Re} w$이다.
- $\operatorname{Re} z = \operatorname{Re} w$이고 $\operatorname{Im} z < \operatorname{Im} w$이다.

이 관계를 **복소수의 사전식 순서**(lexicographic order on complex numbers)라 한다. $z \preceq_{\mathrm{lex}} w$는 "$z \prec_{\mathrm{lex}} w$이거나 $z = w$"를 뜻한다. 부정원이 여럿인 다항식에서 단항식을 늘어놓는 사전식 순서도 같은 이름과 기호를 쓰지만 서로 다른 순서이다. 복소수 사이에 쓴 것은 늘 이 항목의 것이다. 복소수 사이에 $<$와 $\le$는 쓰지 않는다.

다음이 성립한다. 아래에서 $z$, $w$, $v$, $z'$, $w'$은 복소수이고 $x$, $y$는 실수이다.

1. (전순서) $\prec_{\mathrm{lex}}$는 $\mathbb{C}$ 위의 엄격한 전순서이고, $\preceq_{\mathrm{lex}}$는 $\mathbb{C}$ 위의 전순서이며 그 엄격한 부분은 $\prec_{\mathrm{lex}}$이다. 곧 $z \prec_{\mathrm{lex}} w$이고 $w \prec_{\mathrm{lex}} v$이면 $z \prec_{\mathrm{lex}} v$이고, 모든 $z$, $w$에서 $z \prec_{\mathrm{lex}} w$, $z = w$, $w \prec_{\mathrm{lex}} z$ 가운데 정확히 하나가 성립한다.
2. (덧셈과 순서)
   - (i) $z \prec_{\mathrm{lex}} w$인 것은 정확히 $z + v \prec_{\mathrm{lex}} w + v$일 때이다.
   - (ii) $z \preceq_{\mathrm{lex}} w$이고 $z' \preceq_{\mathrm{lex}} w'$이면 $z + z' \preceq_{\mathrm{lex}} w + w'$이다. 두 가정 가운데 적어도 하나가 $\prec_{\mathrm{lex}}$로 성립하면 $z + z' \prec_{\mathrm{lex}} w + w'$이다.
   - (iii) (유한 합) $G$가 유한집합이고 $u, t : G \to \mathbb{C}$가 함수이며 모든 $g \in G$에서 $u(g) \preceq_{\mathrm{lex}} t(g)$이면
     $$
     \sum_{g \in G} u(g) \preceq_{\mathrm{lex}} \sum_{g \in G} t(g)
     $$
     이다. 또 $u(g) \prec_{\mathrm{lex}} t(g)$인 $g \in G$가 적어도 하나 있으면 두 합 사이에 $\prec_{\mathrm{lex}}$가 성립한다.
3. (유한집합의 가장 작은 원소와 가장 큰 원소) $S$가 $\mathbb{C}$의 공집합이 아닌 유한 부분집합이면, 모든 $s \in S$에서 $a \preceq_{\mathrm{lex}} s$인 $a \in S$가 정확히 하나 있고, 모든 $s \in S$에서 $s \preceq_{\mathrm{lex}} b$인 $b \in S$가 정확히 하나 있다. $a$를 $S$의 ($\prec_{\mathrm{lex}}$로) 가장 작은 원소, $b$를 가장 큰 원소라 한다.
4. (실수) $\iota(x) \prec_{\mathrm{lex}} \iota(y)$인 것은 정확히 $x < y$일 때이다.
5. (곱셈과는 맞지 않는다) $0 \prec_{\mathrm{lex}} i$이지만 $i \cdot i = -1 \prec_{\mathrm{lex}} 0$이다. 곧 $0$보다 뒤에 있는 두 수의 곱이 $0$보다 앞에 있을 수 있다.
:::

:::english
The real part $\operatorname{Re} z$, the imaginary part $\operatorname{Im} z$ and $i$ are those of complex numbers. For a finite set $G$, the sum $\sum_{g \in G} u(g)$ of complex numbers is taken in the additive group $(\mathbb{C}, +)$.

**The lexicographic order on complex numbers.** For complex numbers $z$, $w$ we write $z \prec_{\mathrm{lex}} w$ if and only if one of the following holds.

- $\operatorname{Re} z < \operatorname{Re} w$.
- $\operatorname{Re} z = \operatorname{Re} w$ and $\operatorname{Im} z < \operatorname{Im} w$.

This relation is called the **lexicographic order on complex numbers**. We write $z \preceq_{\mathrm{lex}} w$ for "$z \prec_{\mathrm{lex}} w$ or $z = w$". It is not the lexicographic order on monomials used for polynomials in several indeterminates, although the two share a name and a symbol. We never write $<$ or $\le$ between complex numbers.

Below, $z$, $w$, $v$, $z'$, $w'$ are complex numbers and $x$, $y$ are real numbers.

1. (Total order) $\prec_{\mathrm{lex}}$ is a strict total order on $\mathbb{C}$, and $\preceq_{\mathrm{lex}}$ is a total order on $\mathbb{C}$ whose strict part is $\prec_{\mathrm{lex}}$. That is, $z \prec_{\mathrm{lex}} w$ and $w \prec_{\mathrm{lex}} v$ imply $z \prec_{\mathrm{lex}} v$, and exactly one of $z \prec_{\mathrm{lex}} w$, $z = w$, $w \prec_{\mathrm{lex}} z$ holds for all $z$, $w$.
2. (Addition and order)
   - (i) $z \prec_{\mathrm{lex}} w$ if and only if $z + v \prec_{\mathrm{lex}} w + v$.
   - (ii) If $z \preceq_{\mathrm{lex}} w$ and $z' \preceq_{\mathrm{lex}} w'$, then $z + z' \preceq_{\mathrm{lex}} w + w'$. If at least one of the two hypotheses holds with $\prec_{\mathrm{lex}}$, then $z + z' \prec_{\mathrm{lex}} w + w'$.
   - (iii) (Finite sums) If $G$ is a finite set, $u, t : G \to \mathbb{C}$ are functions and $u(g) \preceq_{\mathrm{lex}} t(g)$ for every $g \in G$, then
     $$
     \sum_{g \in G} u(g) \preceq_{\mathrm{lex}} \sum_{g \in G} t(g).
     $$
     If moreover $u(g) \prec_{\mathrm{lex}} t(g)$ for at least one $g \in G$, then $\prec_{\mathrm{lex}}$ holds between the two sums.
3. (Least and greatest elements of finite sets) If $S$ is a nonempty finite subset of $\mathbb{C}$, there is exactly one $a \in S$ with $a \preceq_{\mathrm{lex}} s$ for all $s \in S$, and exactly one $b \in S$ with $s \preceq_{\mathrm{lex}} b$ for all $s \in S$. They are called the least and the greatest element of $S$ (for $\prec_{\mathrm{lex}}$).
4. (Real numbers) $\iota(x) \prec_{\mathrm{lex}} \iota(y)$ if and only if $x < y$.
5. (Not compatible with multiplication) $0 \prec_{\mathrm{lex}} i$, but $i \cdot i = -1 \prec_{\mathrm{lex}} 0$. So the product of two numbers which come after $0$ may come before $0$.
:::

## 직관

사전에서 낱말을 찾을 때는 첫 글자를 먼저 견주고, 첫 글자가 같을 때만 둘째 글자를 봅니다. 여기서는 실수부가 첫 글자이고 허수부가 둘째 글자입니다. 복소평면에 그리면, 더 오른쪽에 있는 점이 뒤에 오고, 같은 세로선 위에서는 더 위에 있는 점이 뒤에 옵니다.

복소수에는 "크기순"이라고 부를 만한 자연스러운 순서가 없습니다. 그런데도 이런 순서를 정하는 것은 유한 개의 복소수 가운데 하나를 규칙으로 골라내고 싶을 때가 있기 때문입니다. (3)이 그 일을 합니다. 가장 큰 것은 언제나 하나뿐이어서 누가 골라도 같은 수가 나옵니다.

(2)의 (iii)은 여러 묶음에서 하나씩 골라 더하는 장면을 떠올리면 좋습니다. 묶음마다 가장 큰 수를 고르면 합도 가장 크고, 한 묶음에서라도 다른 수를 고르면 합은 반드시 더 앞에 옵니다. 그래서 가장 큰 합을 만드는 고르기는 한 가지뿐입니다.

(5)는 이 순서로 할 수 없는 일을 말해 줍니다. 어떤 순서도 실수의 순서가 지키는 네 법칙을 모두 지키면서 복소수에 놓일 수는 없습니다(복소수체의 (6)). 사전식 순서에서 깨지는 것은 곱셈에 관한 법칙입니다.

## 증명

:::idea
모든 것을 실수부의 비교와 허수부의 비교로 풀어 씁니다. 유한 합은 원소를 하나씩 떼어 내는 귀납법으로, 부등호가 엄격한 항이 있으면 그 항을 먼저 떼어 냅니다.
:::

:::hint
추이성은 두 부등식의 까닭이 "실수부"인지 "허수부"인지에 따라 네 경우로 나누면 됩니다.
:::

:::hint
$z + v$와 $w + v$의 실수부는 같은 수를 더한 것입니다. 실수의 순서는 같은 수를 더해도 바뀌지 않습니다.
:::

:::hint
(3)은 원소를 하나 뺀 집합의 가장 작은 원소와 뺀 원소를 견줍니다.
:::

:::proof
실수의 순서에 관하여 실수의 순서의 (W1)–(W3)과 [[order-properties-of-reals|실수의 순서의 성질]]의 (2)를 쓴다.

**(1)** $z \prec_{\mathrm{lex}} z$는 성립하지 않는다. $\operatorname{Re} z < \operatorname{Re} z$도 $\operatorname{Im} z < \operatorname{Im} z$도 (W1)에 의해 거짓이기 때문이다.

$z \prec_{\mathrm{lex}} w$이고 $w \prec_{\mathrm{lex}} v$라 하자. 그러면 $\operatorname{Re} z \le \operatorname{Re} w \le \operatorname{Re} v$이다. 둘 가운데 하나라도 $<$이면 실수의 순서의 성질의 (1)의 (v)에 의해 $\operatorname{Re} z < \operatorname{Re} v$이므로 $z \prec_{\mathrm{lex}} v$이다. 둘 다 등호이면 정의에 의해 $\operatorname{Im} z < \operatorname{Im} w$이고 $\operatorname{Im} w < \operatorname{Im} v$이므로 (W2)에 의해 $\operatorname{Im} z < \operatorname{Im} v$이고, $\operatorname{Re} z = \operatorname{Re} v$이므로 $z \prec_{\mathrm{lex}} v$이다.

$z \ne w$라 하자. $\operatorname{Re} z \ne \operatorname{Re} w$이면 (W1)에 의해 $\operatorname{Re} z < \operatorname{Re} w$이거나 $\operatorname{Re} w < \operatorname{Re} z$이므로 $z \prec_{\mathrm{lex}} w$이거나 $w \prec_{\mathrm{lex}} z$이다. $\operatorname{Re} z = \operatorname{Re} w$이면 복소수의 (1)에 의해 $\operatorname{Im} z \ne \operatorname{Im} w$이므로 허수부에 (W1)을 써서 같은 결론을 얻는다. 따라서 $\prec_{\mathrm{lex}}$는 엄격한 전순서이다. 부분순서와 전순서의 (2)에 의해 $\preceq_{\mathrm{lex}}$는 전순서이고 그 엄격한 부분은 $\prec_{\mathrm{lex}}$이며, 그 (3)에 의해 셋 가운데 정확히 하나가 성립한다.

**(2)** (i) 복소수의 (2)에 의해 $\operatorname{Re}(z + v) = \operatorname{Re} z + \operatorname{Re} v$이고 허수부도 그렇다. 실수의 순서의 성질의 (2)의 (ii)에 의해 $\operatorname{Re} z < \operatorname{Re} w$인 것은 정확히 $\operatorname{Re}(z + v) < \operatorname{Re}(w + v)$일 때이고, 등호와 허수부의 부등식도 마찬가지이다. 따라서 정의의 두 조건이 $z$, $w$와 $z + v$, $w + v$에서 각각 동치이다.

(ii) (i)에 의해 $z \preceq_{\mathrm{lex}} w$이면 $z + z' \preceq_{\mathrm{lex}} w + z'$이고, $z' \preceq_{\mathrm{lex}} w'$이면 $w + z' \preceq_{\mathrm{lex}} w + w'$이다. 가정이 $\prec_{\mathrm{lex}}$로 성립하면 이에 대응하는 결론도 $\prec_{\mathrm{lex}}$이다. 부분순서의 추이성과 부분순서와 전순서의 (1)의 (ii), (iv)에 의해 결론이 나온다.

(iii) 앞의 문장을 $n = |G|$에 대한 [[mathematical-induction|수학적 귀납법]]으로 보인다. $n = 0$이면 $G = \emptyset$이고 두 합은 아벨군 값의 유한집합 위의 합의 (1)의 (ii)에 의해 $0$이다. $n$에서 성립하고 $|G| = n + 1$이라 하자. $a \in G$를 하나 잡으면 [[adding-or-removing-an-element|원소 하나를 더하거나 빼기]]의 (b)에 의해 $G' = G - \{a\}$는 원소를 $n$개 갖고, 아벨군 값의 유한집합 위의 합의 (7)의 (ii)와 (1)의 (iii)에 의해
$$
\sum_{g \in G} u(g) = u(a) + \sum_{g \in G'} u(g)
$$
이며 $t$에서도 같다. 귀납 가정에 의해 $\sum_{g \in G'} u(g) \preceq_{\mathrm{lex}} \sum_{g \in G'} t(g)$이고 $u(a) \preceq_{\mathrm{lex}} t(a)$이므로 (ii)에 의해 $G$에서도 성립한다.

$u(a) \prec_{\mathrm{lex}} t(a)$인 $a \in G$가 있으면 이 $a$로 같은 식을 쓴다. $G' = G - \{a\}$ 위의 합 사이에는 앞의 문장에 의해 $\preceq_{\mathrm{lex}}$가 성립하고, (ii)의 뒤의 문장에 의해 $\sum_{g \in G} u(g) \prec_{\mathrm{lex}} \sum_{g \in G} t(g)$이다.

**(3)** 가장 작은 원소의 존재를 $n = |S| \ge 1$에 대한 귀납법으로 보인다. $n = 1$이면 $S = \{a\}$이고 $a \preceq_{\mathrm{lex}} a$이다. $n$에서 성립하고 $|S| = n + 1$이라 하자. $c \in S$를 하나 잡으면 $S - \{c\}$는 원소를 $n$개 가지므로 가장 작은 원소 $a'$이 있다. (1)에 의해 $a' \preceq_{\mathrm{lex}} c$이거나 $c \prec_{\mathrm{lex}} a'$이다. 앞의 경우 $a'$이 $S$의 가장 작은 원소이고, 뒤의 경우 추이성에 의해 $c$가 $S$의 가장 작은 원소이다. $a$와 $a_1$이 둘 다 가장 작은 원소이면 $a \preceq_{\mathrm{lex}} a_1$이고 $a_1 \preceq_{\mathrm{lex}} a$이므로 반대칭성에 의해 $a = a_1$이다. 가장 큰 원소는 부분순서와 전순서의 (5)의 거꾸로 된 순서에 같은 논증을 쓰면 된다.

**(4)** 복소수체의 (2)의 (ii)에 의해 $\operatorname{Re} \iota(x) = x$이고 $\operatorname{Im} \iota(x) = 0$이며 $y$도 그렇다. 허수부가 같으므로 정의의 둘째 조건은 성립하지 않고, 첫째 조건은 $x < y$이다.

**(5)** $\operatorname{Re} 0 = 0 = \operatorname{Re} i$이고 $\operatorname{Im} 0 = 0 < 1 = \operatorname{Im} i$이므로 $0 \prec_{\mathrm{lex}} i$이다. 복소수체의 (5)에 의해 $i \cdot i = -1$이고 $\operatorname{Re}(-1) = -1 < 0 = \operatorname{Re} 0$이므로 $-1 \prec_{\mathrm{lex}} 0$이다.
:::

## 예시와 반례

:::example[다섯 복소수를 차례로 놓기]
$1 - i$, $2$, $-3 + 5i$, $1 + i$, $1$을 사전식 순서로 놓으면
$$
\begin{aligned}
-3 + 5i &\prec_{\mathrm{lex}} 1 - i \prec_{\mathrm{lex}} 1 \\
&\prec_{\mathrm{lex}} 1 + i \prec_{\mathrm{lex}} 2
\end{aligned}
$$
입니다. $-3 + 5i$는 허수부가 가장 크지만 실수부가 가장 작아 맨 앞에 옵니다. 실수부가 $1$로 같은 세 수만 허수부로 차례가 정해집니다.
:::

:::example[두 묶음에서 하나씩 골라 더하기]
$\{i, -i\}$와 $\{1, 2 - i\}$에서 하나씩 골라 더한 합은 $1 + i$, $2$, $1 - i$, $2 - 2i$입니다. 묶음마다 가장 큰 것은 $i$와 $2 - i$이고, 그 합 $2$가 네 합 가운데 가장 큽니다. 실수부가 $2$인 것은 $2$와 $2 - 2i$이고 허수부가 $-2 < 0$이기 때문입니다. (2)의 (iii)을 원소가 둘인 $G$에 쓴 것입니다.
:::

:::counterexample[절댓값으로 견주는 방법]
"$|z| < |w|$이면 $z$가 앞"이라고 정하면 전순서가 되지 않습니다. $1$과 $i$는 절댓값이 같지만 같은 수가 아니어서 차례가 정해지지 않습니다. 덧셈과도 맞지 않습니다. $|1| < |-2|$이지만 두 수에 $2$를 더하면 $|3| > |0|$입니다.
:::

:::counterexample[실수부가 음수인 수 전체의 가장 큰 원소]
(3)에서 유한하다는 조건은 필요합니다. $\operatorname{Re} z < 0$인 복소수 전체의 집합에는 가장 큰 원소가 없습니다. 그 집합의 $z$마다 $z + i$도 그 집합에 들고 $z \prec_{\mathrm{lex}} z + i$이기 때문입니다.
:::

## 확인 질문

:::check[(2)의 (iii)의 앞 문장은 G 가 공집합이면 무엇을 말하는가?]
두 합이 모두 빈 합 $0$이므로 $0 \preceq_{\mathrm{lex}} 0$이라는 말이고, 이것은 참입니다. 뒤 문장은 $u(g) \prec_{\mathrm{lex}} t(g)$인 $g$가 하나는 있어야 하므로 공집합에는 쓸 수 없습니다.
:::

:::check[z ≺ w 이면 켤레복소수도 같은 차례인가?]
아닐 수 있습니다. $0 \prec_{\mathrm{lex}} i$이지만 켤레를 취하면 $0$과 $-i$이고 $-i \prec_{\mathrm{lex}} 0$입니다. 실수부가 서로 다르면 켤레를 취해도 실수부가 그대로이므로 차례가 바뀌지 않습니다.
:::
