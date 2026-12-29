---
title: 정규표현식
title_en: Regular Expression
aliases: [정규식, 정규표현식의 언어, 정규표현식에 대한 귀납법, regular expression, rational expression, language of a regular expression]
kind: definition
field: computer-science
msc: ["68Q45"]
level: undergrad
summary: 글자와 기호 𝟎, 𝟏 에서 시작해 더하기, 곱하기, 별을 유한 번 써서 만든 식이 정규표현식이다. 식을 기호열로 정의해 한 가지로만 읽힌다는 것을 보이고, 그것으로 식마다 언어를 하나씩 정한다. 서로 다른 식이 같은 언어를 나타낼 수 있다.
requires: [formal-language, string-of-symbols, closure-under-operations, recursion-on-uniquely-readable-closure, laws-of-language-operations, mathematical-induction, finite-set]
sources:
  - ref: moore-automata-languages-grammars
    loc: "6절, p.13 (정규표현식의 귀납적 정의 1–6 과 L(φ))"
    checked: original
    note: "식을 만드는 여섯 규칙과 언어를 정하는 여섯 등식은 출처와 같다. 출처는 식을 괄호가 있는 표현으로 말하고, 이 항목은 연산 기호를 앞에 쓰는 기호열로 정의해 읽는 방법이 하나라는 것을 증명한다. 출처의 ∅, ε 자리에 𝟎, 𝟏 을 쓴다."
  - ref: wingbrant-regular-languages-derivatives
    loc: "3장, Definition 20, p.26, 언어의 정의와 Definition 21, Example 8, p.27"
    checked: original
    note: "출처의 정규표현식은 교집합과 여집합의 기호도 갖고, 이 항목은 갖지 않는다. 출처는 같은 언어를 나타내는 두 식을 같다고 부르고, 이 항목은 식이 같은 것과 언어가 같은 것을 구별한다. '같은 언어를 나타내는 두 식'의 첫 예는 출처의 Example 8 c)에도 있다."
  - ref: mathlib4-formal-languages
    loc: "Mathlib/Computability/RegularExpressions.lean:48 (RegularExpression), 100 (matches')"
    checked: original
    note: "형식화는 식을 귀납적 자료형으로 두므로 유일한 읽기가 정의에 들어 있다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음. 보완: 정규표현식 재귀의 정의역, 별의 예의 화살표 방향, 아덴의 급수 조건"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
언어와 그 연산은 [[formal-language|언어와 언어의 연산]]의 것이고, 기호열과 앞부분, 무게는 [[string-of-symbols|기호열]]의 것이다. 연산에 대한 닫힘은 [[closure-under-operations|규칙에 대해 닫힌 가장 작은 부분집합]]의 (7)의 것이다. $\Sigma$가 알파벳이라 하자.

**기호.** $\Xi = \{(0, a) : a \in \Sigma\} \cup \{(1, 0), (1, 1), (1, 2), (1, 3), (1, 4)\}$라 하고, $(0, a)$를 다시 $a$로, 나머지 다섯을 차례로
$$
\mathbf{0},\quad \mathbf{1},\quad +,\quad \cdot,\quad \star
$$
로 쓴다. $\Sigma$에 수 $0$, $1$이 들어 있어도 굵은 $\mathbf{0}$, $\mathbf{1}$과 다른 기호이다.

**정규표현식.** $\Xi^*$ 위의 세 연산을, $\alpha, \beta \in \Xi^*$에서의 값이 각각 $\langle + \rangle \alpha \beta$, $\langle \cdot \rangle \alpha \beta$, $\langle \star \rangle \alpha$인 것으로 정한다. 앞의 둘은 $2$자리, 마지막은 $1$자리 연산이다. $\Xi^*$의 부분집합
$$
\{\langle a \rangle : a \in \Sigma\} \cup \{\langle \mathbf{0} \rangle, \langle \mathbf{1} \rangle\}
$$
의 이 연산에 대한 닫힘을 $\operatorname{Rex}(\Sigma)$로 쓰고, 그 원소를 $\Sigma$ 위의 **정규표현식**(regular expression)이라 한다. 세 연산의 값을 $(\alpha + \beta)$, $(\alpha \cdot \beta)$, $\alpha^{\star}$로 쓴다. $(\alpha \cdot \beta)$의 점은 줄여 $\alpha\beta$로 쓰고, 별, 곱하기, 더하기의 순서로 먼저 묶는 것으로 약속해 괄호를 줄인다. 같은 연산이 이어지면 왼쪽부터 묶는다.

**언어.** 정규표현식 $\alpha$마다 $\Sigma$ 위의 언어 $L(\alpha)$를 아래 (3)에 의해
$$
\begin{aligned}
L(\mathbf{0}) &= \emptyset,\quad L(\mathbf{1}) = \{\varepsilon\}, \\
L(a) &= \{a\}, \\
L(\alpha + \beta) &= L(\alpha) \cup L(\beta), \\
L(\alpha\beta) &= L(\alpha)L(\beta), \\
L(\alpha^{\star}) &= L(\alpha)^{\star}
\end{aligned}
$$
가 되도록 정하고, $\alpha$가 $L(\alpha)$를 **나타낸다**고 한다($a \in \Sigma$).

다음이 성립한다.

1. (귀납법) 정규표현식에 관한 성질이 $\mathbf{0}$, $\mathbf{1}$, 모든 글자 $a \in \Sigma$에서 성립하고, 정규표현식 $\alpha$, $\beta$에서 성립하면 $\alpha + \beta$, $\alpha\beta$, $\alpha^{\star}$에서도 성립하면, 모든 정규표현식에서 성립한다.
2. (유일한 읽기) 모든 정규표현식은 $\mathbf{0}$, $\mathbf{1}$, 글자 하나, $\alpha + \beta$, $\alpha\beta$, $\alpha^{\star}$ 꼴 가운데 정확히 하나이고, 뒤의 세 꼴에서 정규표현식 $\alpha$, $\beta$는 하나로 정해진다.
3. (재귀) $Y$가 집합이고 $y_0, y_1 \in Y$, 함수 $g : \Sigma \to Y$가 있으며, 정규표현식 $\alpha$, $\beta$와 $Y$의 원소 $y$, $z$마다 $Y$의 원소 $G_{+}(\alpha, \beta, y, z)$, $G_{\cdot}(\alpha, \beta, y, z)$, $G_{\star}(\alpha, y)$가 함수로 정해져 있다고 하자. 그러면
   $$
   \begin{aligned}
   &f(\mathbf{0}) = y_0,\quad f(\mathbf{1}) = y_1, \\
   &f(a) = g(a), \\
   &f(\alpha + \beta) \\
   &\quad = G_{+}(\alpha, \beta, f(\alpha), f(\beta)), \\
   &f(\alpha\beta) \\
   &\quad = G_{\cdot}(\alpha, \beta, f(\alpha), f(\beta)), \\
   &f(\alpha^{\star}) = G_{\star}(\alpha, f(\alpha))
   \end{aligned}
   $$
   인 함수 $f : \operatorname{Rex}(\Sigma) \to Y$가 정확히 하나 있다.
4. (유한 합과 유한 언어) $\mathcal{L}$이 정규표현식이 나타내는 언어들의 유한집합이면 $\bigcup \mathcal{L}$을 나타내는 정규표현식이 있다. $\Sigma$ 위의 모든 유한 언어는 어떤 정규표현식이 나타낸다.
:::

:::english
Languages and their operations are as in "languages and operations on languages", and strings, prefixes and weights are as in "string of symbols". Closure under operations is as in (7) of "the smallest subset closed under rules". Let $\Sigma$ be an alphabet.

**Symbols.** Let $\Xi = \{(0, a) : a \in \Sigma\} \cup \{(1, 0), (1, 1), (1, 2), (1, 3), (1, 4)\}$. We write $(0, a)$ again as $a$, and the remaining five, in order, as
$$
\mathbf{0},\quad \mathbf{1},\quad +,\quad \cdot,\quad \star.
$$
Even if the numbers $0$, $1$ belong to $\Sigma$, the bold $\mathbf{0}$, $\mathbf{1}$ are different symbols.

**Regular expressions.** Define three operations on $\Xi^*$ whose values at $\alpha, \beta \in \Xi^*$ are $\langle + \rangle \alpha \beta$, $\langle \cdot \rangle \alpha \beta$ and $\langle \star \rangle \alpha$ respectively. The first two are binary and the last is unary. The closure under these operations of the subset
$$
\{\langle a \rangle : a \in \Sigma\} \cup \{\langle \mathbf{0} \rangle, \langle \mathbf{1} \rangle\}
$$
of $\Xi^*$ is written $\operatorname{Rex}(\Sigma)$, and its elements are called **regular expressions** over $\Sigma$. The values of the three operations are written $(\alpha + \beta)$, $(\alpha \cdot \beta)$ and $\alpha^{\star}$. We drop the dot and write $\alpha\beta$ for $(\alpha \cdot \beta)$, and we save parentheses by agreeing that stars bind first, then products, then sums. Repeated uses of the same operation are grouped from the left.

**Languages.** To each regular expression $\alpha$ we assign a language $L(\alpha)$ over $\Sigma$, by (3) below, so that
$$
\begin{aligned}
L(\mathbf{0}) &= \emptyset,\quad L(\mathbf{1}) = \{\varepsilon\}, \\
L(a) &= \{a\}, \\
L(\alpha + \beta) &= L(\alpha) \cup L(\beta), \\
L(\alpha\beta) &= L(\alpha)L(\beta), \\
L(\alpha^{\star}) &= L(\alpha)^{\star},
\end{aligned}
$$
and we say that $\alpha$ **denotes** $L(\alpha)$ ($a \in \Sigma$).

The following hold.

1. (Induction) If a property of regular expressions holds for $\mathbf{0}$, $\mathbf{1}$ and every letter $a \in \Sigma$, and if it holds for $\alpha + \beta$, $\alpha\beta$ and $\alpha^{\star}$ whenever it holds for the regular expressions $\alpha$, $\beta$, then it holds for all regular expressions.
2. (Unique readability) Every regular expression is of exactly one of the forms $\mathbf{0}$, $\mathbf{1}$, a single letter, $\alpha + \beta$, $\alpha\beta$, $\alpha^{\star}$, and in the last three forms the regular expressions $\alpha$, $\beta$ are uniquely determined.
3. (Recursion) Let $Y$ be a set, $y_0, y_1 \in Y$, let $g : \Sigma \to Y$ be a function, and suppose that elements $G_{+}(\alpha, \beta, y, z)$, $G_{\cdot}(\alpha, \beta, y, z)$ and $G_{\star}(\alpha, y)$ of $Y$ are given as functions of regular expressions $\alpha$, $\beta$ and elements $y$, $z$ of $Y$. Then there is exactly one function $f : \operatorname{Rex}(\Sigma) \to Y$ with
   $$
   \begin{aligned}
   &f(\mathbf{0}) = y_0,\quad f(\mathbf{1}) = y_1, \\
   &f(a) = g(a), \\
   &f(\alpha + \beta) \\
   &\quad = G_{+}(\alpha, \beta, f(\alpha), f(\beta)), \\
   &f(\alpha\beta) \\
   &\quad = G_{\cdot}(\alpha, \beta, f(\alpha), f(\beta)), \\
   &f(\alpha^{\star}) = G_{\star}(\alpha, f(\alpha)).
   \end{aligned}
   $$
4. (Finite sums and finite languages) If $\mathcal{L}$ is a finite set of languages denoted by regular expressions, then some regular expression denotes $\bigcup \mathcal{L}$. Every finite language over $\Sigma$ is denoted by some regular expression.
:::

## 직관

언어를 말로 설명하는 대신 식으로 적어 봅시다. "$a$를 몇 번이든 쓴 뒤 $b$ 하나"는 $a^{\star}b$입니다. "$a$나 $b$로 된 아무 단어"는 $(a + b)^{\star}$이고, "$aba$를 품는 단어"는 $(a + b)^{\star}aba(a + b)^{\star}$입니다. 문서 편집기에서 글자의 꼴을 찾을 때 쓰는 식이 이것에서 나왔습니다. 오토마톤이 단어를 읽으며 판정하는 기계라면, 정규표현식은 언어가 어떻게 만들어지는지를 한 줄로 적은 설명서입니다.

식과 언어는 다른 대상입니다. 식 $a + b$는 기호 세 개로 된 유한한 물건이고, 그것이 나타내는 언어는 집합 $\{a, b\}$입니다. $3 + 4$와 $5 + 2$가 다른 식이면서 같은 수를 나타내듯, 다른 식이 같은 언어를 나타낼 수 있습니다.

정의에서 연산 기호를 앞에 쓴 것은 괄호 없이도 읽는 방법이 하나가 되게 하려는 것입니다. $(a + b)^{\star}$는 실제로는 기호열 $\star + a\,b$입니다. 읽을 때는 언제나 보통의 표기를 씁니다. 읽는 방법이 하나여야 식마다 언어를 하나씩 정할 수 있습니다. $a + bc$를 $(a + b)c$로도 읽을 수 있다면 이 식의 언어가 $\{a, bc\}$인지 $\{ac, bc\}$인지 정해지지 않습니다.

## 성질의 증명

:::proof
**(1)** [[closure-under-operations|규칙에 대해 닫힌 가장 작은 부분집합]]의 (4)와 (7)이다.

**(2)** 닫힘의 (5)와 (7)에 의해 모든 정규표현식은 여섯 꼴 가운데 하나이고, 첫째 기호가 각각 $\mathbf{0}$, $\mathbf{1}$, 글자, $+$, $\cdot$, $\star$로 다르므로 정확히 하나이다. $\alpha$와 $\beta$가 하나로 정해지는 것을 무게로 보인다. $\mathbf{0}$, $\mathbf{1}$, 글자에서 $-1$, $\star$에서 $0$, $+$와 $\cdot$에서 $1$인 함수에 대한 [[string-of-symbols|기호열]]의 (8)의 무게를 $W$라 하자. 정규표현식 $\alpha$마다 다음이 성립함을 (1)의 귀납법으로 보인다.

- (가) $W(\alpha) = -1$이다.
- (나) $w$가 $\alpha$의 진앞부분이면 $W(w) \ge 0$이다.

$\mathbf{0}$, $\mathbf{1}$, 글자는 길이가 $1$이고 무게가 $-1$이며 진앞부분은 $\varepsilon$뿐이다. $\alpha$, $\beta$에서 성립한다고 하자. $W(\alpha^{\star}) = 0 + W(\alpha) = -1$이고, $\circ$가 $+$이거나 $\cdot$이면 $W(\langle \circ \rangle \alpha\beta) = 1 - 1 - 1 = -1$이다. 기호열의 (5)(iv)에 의해 $\langle \star \rangle \alpha$의 진앞부분은 $\varepsilon$이거나, $\alpha$의 진앞부분 $u$로 $\langle \star \rangle u$이므로($u = \varepsilon$이면 $\langle \star \rangle$이다) 무게가 $0$ 이상이다. $\langle \circ \rangle \alpha\beta$의 진앞부분은 $\varepsilon$이거나, $\alpha$의 진앞부분 $u$로 $\langle \circ \rangle u$이거나, $\beta$의 진앞부분 $v$로 $\langle \circ \rangle \alpha v$이다($v = \varepsilon$인 경우가 $\langle \circ \rangle \alpha$이다). 무게는 각각 $0$, $1 + W(u) \ge 1$, $1 - 1 + W(v) \ge 0$이다.

(가)와 (나)에 의해 정규표현식의 진앞부분은 정규표현식이 아니다. $\langle \star \rangle \alpha = \langle \star \rangle \alpha'$이면 소거에 의해 $\alpha = \alpha'$이다. $\langle \circ \rangle \alpha\beta = \langle \circ \rangle \alpha'\beta'$이면 $\alpha\beta = \alpha'\beta'$이고, 기호열의 (5)(iii)에 의해 $\alpha$와 $\alpha'$ 가운데 하나가 다른 것의 앞부분이다. 진앞부분일 수는 없으므로 $\alpha = \alpha'$이고, 소거에 의해 $\beta = \beta'$이다.

**(3)** (2)에 의해 $\operatorname{Rex}(\Sigma)$는 [[recursion-on-uniquely-readable-closure|유일하게 읽히는 닫힘 위의 재귀]]의 조건 (a)와 (b)를 만족한다. (a)는 연산의 값이 $\mathbf{0}$, $\mathbf{1}$, 글자가 아니라는 것이고, (b)는 연산의 종류와 $\alpha$, $\beta$가 하나로 정해진다는 것이다. 정규표현식이 아닌 기호열이 섞인 곳에서 $G_{+}$, $G_{\cdot}$, $G_{\star}$의 값을 모두 $y_0$으로 두어 넓히면 그 항목의 재귀 정리가 이 문장이다. 언어 $L(\alpha)$는 $Y$를 $\Sigma$ 위의 언어 전체의 집합 $\mathscr{P}(\Sigma^*)$로 두고 얻는다.

**(4)** $\mathcal{L}$의 원소의 개수에 대한 [[mathematical-induction|수학적 귀납법]]으로 보인다. $\mathcal{L} = \emptyset$이면 $\mathbf{0}$이 $\bigcup \mathcal{L} = \emptyset$을 나타낸다. $\mathcal{L} = \mathcal{L}' \cup \{L(\beta)\}$이고 $\alpha$가 $\bigcup \mathcal{L}'$을 나타내면 $\alpha + \beta$가 $\bigcup \mathcal{L}$을 나타낸다. 단어 하나로 된 언어 $\{w\}$를 나타내는 정규표현식이 있다는 것을 $w$에 대한 귀납법으로 보인다. $\{\varepsilon\} = L(\mathbf{1})$이고, $\{w\} = L(\alpha)$이면 $\{wa\} = \{w\}\{a\} = L(\alpha a)$이다. 유한 언어 $K$는 유한집합 $\{\{w\} : w \in K\}$의 합집합이므로 앞 문장에 의해 어떤 정규표현식이 나타낸다.
:::

## 예시와 반례

:::example[같은 언어를 나타내는 두 식]
$(a + b)^{\star}$와 $(a^{\star}b^{\star})^{\star}$는 다른 식이고 같은 언어 $\{a, b\}^{\star}$를 나타냅니다. [[laws-of-language-operations|언어 연산의 법칙]]의 (7)에서 $L = \{a\}$, $M = \{b\}$로 둔 것입니다. $\mathbf{0}^{\star}$와 $\mathbf{1}$도 다른 식이고, 언어와 언어의 연산의 (6)에 의해 둘 다 $\{\varepsilon\}$을 나타냅니다.
:::

:::example[식의 언어를 안쪽부터 구하기]
$(ab + b)^{\star}a$의 언어를 구해 봅시다. $L(ab) = \{ab\}$, $L(ab + b) = \{ab, b\}$이고, 별을 하면 $ab$와 $b$를 몇 번이든 이은 단어 전체입니다. 끝에 $a$를 붙이면
$$
\begin{gathered}
a,\ ba,\ aba,\ bba, \\
abba,\ baba,\ bbba,\ \dots
\end{gathered}
$$
입니다. $aa$를 품지 않고 $a$로 끝나는 단어 전체입니다. 별 부분에서 $a$ 뒤에는 늘 $b$가 오고, 거꾸로 $aa$를 품지 않고 $a$로 끝나는 단어에서 마지막 $a$를 떼면 남은 $a$마다 바로 뒤에 $b$가 있어 $ab$와 $b$로 나눌 수 있습니다.
:::

:::counterexample[식에 쓴 글자가 언어에 나타나지 않을 수 있다]
$a\mathbf{0}$은 글자 $a$가 나오는 식이지만 $L(a\mathbf{0}) = \{a\}\emptyset = \emptyset$입니다. $\mathbf{0}$과 $\mathbf{1}$은 언어 $\emptyset$과 $\{\varepsilon\}$을 나타내는 기호이고, 그 자체가 언어나 단어인 것은 아닙니다.
:::

:::counterexample[괄호를 옮기면 언어가 달라진다]
$ab^{\star}$는 $a(b^{\star})$를 줄인 것이고 $a, ab, abb, \dots$를 나타냅니다. $(ab)^{\star}$는 $\varepsilon, ab, abab, \dots$를 나타냅니다. 두 언어에 함께 드는 단어는 $ab$ 하나입니다.
:::

## 확인 질문

:::check[글자 a, b 로 된 단어 가운데 a 가 정확히 한 번 나오는 것 전체를 나타내는 식은 무엇일까요?]
$b^{\star}ab^{\star}$입니다. $a$의 앞과 뒤에는 $b$만 몇 개든 올 수 있습니다. 적어도 한 번 나오는 것은 $(a + b)^{\star}a(a + b)^{\star}$로 적을 수 있습니다.
:::

:::check[알파벳이 비어 있으면 정규표현식은 어떤 언어를 나타낼까요?]
$\emptyset$과 $\{\varepsilon\}$뿐입니다. $\Sigma = \emptyset$이면 언어가 이 둘뿐이고(언어와 언어의 연산의 (6)), $\mathbf{0}$과 $\mathbf{1}$이 둘을 나타냅니다. 식은 $\mathbf{0} + \mathbf{1}$, $\mathbf{1}^{\star}$처럼 무한히 많습니다.
:::
