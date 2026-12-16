---
title: 기호열
title_en: String of Symbols
aliases: [문자열, 유한 기호열, 이어 붙이기, 앞부분, 진앞부분, 빈 기호열, string, concatenation, prefix, proper prefix, empty string]
kind: definition
field: logic-foundations
msc: ["03B05", "68R15"]
level: intro
summary: 집합 X 의 원소를 유한 개 늘어놓은 것, 곧 {1, …, n} 에서 X 로의 함수를 X 위의 기호열이라 하고 그 전체를 X* 로 쓴다. 길이, 빈 기호열, 이어 붙이기, 앞부분을 정의하고, 이어 붙이기의 결합법칙과 소거, 맨 끝 기호로 쪼개기의 유일성, 기호열에 대한 재귀와 무게를 진술한다.
requires: [set, subset, cartesian-product, power-set, function, image-and-preimage, finite-set, image-of-finite-set, adding-or-removing-an-element, number-of-functions, number-of-elements-is-unique, family-of-sets, prime-number, well-ordering-principle, even-and-odd, mathematical-induction, recursion-theorem]
sources:
  - ref: open-logic-project-text
    loc: "Some Important Sets 절, Example Strings, content/sets-functions-relations/sets/important-sets.tex:45–60; Formation Sequences 절, Definition Strings 와 그 뒤의 Example, content/first-order-logic/syntax-and-semantics/formation-sequences.tex:25–38; Formulas 절, Definition Syntactic identity 와 그 뒤의 문단, content/propositional-logic/syntax-and-semantics/formulas.tex:167–180; Unique Readability 절, Definition Proper prefix, content/first-order-logic/syntax-and-semantics/unique-readability.tex:113–116; Orders 절, extension 관계의 Example, content/sets-functions-relations/relations/orders.tex:71–79"
    checked: original
    note: "important-sets.tex:45–60 의 Example Strings 는 tagblock compsci 안에 있고, 이 항목은 open-logic-config.sty 에서 compsci 태그가 켜진 판(config 의 1661행)을 읽었다. 출처는 알파벳 A 위의 유한 기호열 전체를 A* 로 쓰고, 빈 기호열 Λ 를 A* 에 넣으며, 길이 n 인 기호열 x = x₁…x_n 의 길이를 len(x) = n 으로 쓰고, Bin* = {Λ, 0, 1, 00, 01, …} 을 늘어놓는다. 이 항목은 빈 기호열을 ε 로 쓰고, 기호열을 {1, …, n} 에서 X 로의 함수로 정의해 X* 를 𝒫(ℤ × X) 의 부분집합으로 만들었다. formation-sequences.tex:25–31 은 언어 L 의 기호의 유한 열을 L-string 이라 정의하고, 33–38행은 ')(v₀ → ∃' 가 기호열이지만 논리식이 아니라는 예를 든다. formulas.tex:167–171 은 두 기호열이 '같은 길이이고 각 자리에 같은 기호가 있을 때' 문법적으로 같다고 정의한다. 이 항목의 (1)이 같은 판정이고, 이 항목은 따로 기호를 두지 않고 함수의 같음 = 를 쓴다. 173–180행은 기호열을 이어 붙여 쓰는 표기를 설명한다. unique-readability.tex:113–116 은 B 에 빈 기호열이 아닌 기호열을 이어 붙여 A 가 되면 B 를 A 의 proper prefix 라 정의한다. 이 항목의 진앞부분과 같은 정의이다. orders.tex:71–79 의 Example 은 A* 위의 확장 관계(extension relation) s ⊑ s′ 를 정의하고 그때 s 를 s′ 의 initial segment 라 부르며, 그것이 부분순서이지만 선형순서가 아니라고 a ≠ b 이면 ab 와 ba 가 어느 쪽도 다른 쪽의 initial segment 가 아니라는 것으로 보인다. 이 항목의 (5)(ii)가 그 부분순서의 성질이고, 반례 '공통의 앞쪽이 없는 두 기호열'이 같은 발상이다. 이어 붙이기의 기호 ⌢ 는 출처도 쓴다(open-logic-config.sty 의 \\concat, content/turing-machines/machines-computations/configuration.tex:58–59 의 설명). 출처는 이어 붙이기의 결합법칙·소거, 앞부분의 비교((5)(iii)), 기호열에 대한 재귀를 따로 진술하지 않고 쓴다. 그 증명은 이 항목이 썼다."
status: reviewed
added: 2026-12-16
review_note: "2026-12-16 자기 검토와 지휘자의 확인(출처 부정 주장 재검색, 부분논리식 상한의 경계값, 변수 집합 기호를 PV 로)"
updated: 2026-12-16
---

:::statement
집합, 곱집합, 멱집합 $\mathscr{P}$, 함수와 함수의 같음은 [[set]], [[cartesian-product]], [[power-set]], [[function]]의 것이고, $\{1, \dots, n\}$은 [[finite-set|유한집합]]의 것이다. $B^A$와 "길이 $n$인 열"은 [[number-of-functions|함수의 개수]]의 것이다. 정수의 순서는 [[prime-number]]의 (Z1)–(Z3)과 [[well-ordering-principle]]의 (Z5)–(Z8), (L1)–(L3)으로 다룬다. 아래에서 $X$는 집합이다.

**기호열.** $0$ 이상인 정수 $n$에 대하여 집합 $X$의 원소의 길이 $n$인 열, 곧 $X^{\{1, \dots, n\}}$의 원소를 **$X$ 위의 길이 $n$인 기호열**(string over $X$)이라 한다. $\mathscr{P}(\mathbb{Z} \times X)$의 원소 $s$ 가운데 어떤 정수 $n \ge 0$에 대해 $\{1, \dots, n\}$에서 $X$로의 함수인 것 전체의 집합을 $X^*$로 쓰고, 그 원소를 **$X$ 위의 기호열**이라 한다. $\{1, \dots, n\} \times X \subseteq \mathbb{Z} \times X$이므로 $X$ 위의 길이 $n$인 기호열은 모두 $X^*$의 원소이다. 이 맥락에서 $X$를 **알파벳**, 그 원소를 **기호**라 부른다.

**길이와 빈 기호열.** $s \in X^*$의 정의역이 $\{1, \dots, n\}$일 때 $n$을 $s$의 **길이**(length)라 하고 $\operatorname{len}(s)$로 쓴다. 정의역이 공집합인 함수, 곧 공집합 $\emptyset$을 **빈 기호열**(empty string)이라 하고 $\varepsilon$으로 쓴다. 이 강의에서 $\varepsilon$은 늘 빈 기호열이다.

**늘어놓아 쓰기.** $a_1, \dots, a_n$이 $X$의 원소일 때 $1 \le i \le n$에서의 값이 $a_i$인 기호열을 $\langle a_1, \dots, a_n \rangle$으로 쓴다. 특히 $a \in X$이면 $\langle a \rangle$는 $1$에서의 값이 $a$인 길이 $1$인 기호열이다.

**이어 붙이기.** $s, t \in X^*$이고 $n = \operatorname{len}(s)$, $m = \operatorname{len}(t)$일 때, $\{1, \dots, n + m\}$에서 $X$로의 함수로서 $i \le n$에서의 값이 $s(i)$이고 $n < i \le n + m$에서의 값이 $t(i - n)$인 것을 $s \frown t$로 쓰고 $s$와 $t$를 **이어 붙인 기호열**(concatenation)이라 한다. 뜻이 분명할 때는 $s \frown t$를 $st$로, $\langle a \rangle \frown s$를 $as$로 줄여 쓴다.

**앞부분.** $s, t \in X^*$에 대하여 $t = s \frown u$인 $u \in X^*$가 있으면 $s$를 $t$의 **앞부분**(prefix)이라 하고, 그런 $u$ 가운데 $u \ne \varepsilon$인 것이 있으면 $s$를 $t$의 **진앞부분**(proper prefix)이라 한다. $0 \le k \le \operatorname{len}(t)$인 정수 $k$에 대하여 $t$를 $\{1, \dots, k\}$로 제한한 함수 $t \cap (\{1, \dots, k\} \times X)$, 곧 [[adding-or-removing-an-element|원소 하나를 더하거나 빼기]]의 제한 $t|_{\{1, \dots, k\}}$를 줄여 $t|_k$로 쓴다.

**나온다.** $a \in X$가 $s \in X^*$에 **나온다**(occurs in $s$)는 것은 $s(i) = a$인 $i \in \{1, \dots, \operatorname{len}(s)\}$가 있다는 것이다.

다음이 성립한다. 아래에서 $s, t, u, v, w \in X^*$이고 $a, b \in X$이다.

1. (길이와 같음) $s \in X^*$의 길이는 하나로 정해진다. $s = t$인 것은 정확히 $\operatorname{len}(s) = \operatorname{len}(t)$이고 $1 \le i \le \operatorname{len}(s)$인 모든 $i$에서 $s(i) = t(i)$일 때이다. 길이가 $0$인 기호열은 $\varepsilon$ 하나뿐이다.
2. (늘어놓아 쓰기) $\langle a_1, \dots, a_n \rangle = \langle b_1, \dots, b_m \rangle$인 것은 정확히 $n = m$이고 모든 $i$에서 $a_i = b_i$일 때이다. 길이가 $n \ge 1$인 기호열 $s$는 $\langle s(1), \dots, s(n) \rangle$이다.
3. (이어 붙이기) $s \frown t \in X^*$이고 다음이 성립한다.
   - (i) $\operatorname{len}(s \frown t) = \operatorname{len}(s) + \operatorname{len}(t)$이다.
   - (ii) $\varepsilon \frown s = s \frown \varepsilon = s$이다.
   - (iii) (결합법칙) $(s \frown t) \frown u = s \frown (t \frown u)$이다. 그래서 괄호 없이 $s \frown t \frown u$로 쓴다.
   - (iv) (소거) $s \frown t = s \frown u$이면 $t = u$이고, $t \frown s = u \frown s$이면 $t = u$이다.
   - (v) $s \frown t = \varepsilon$이면 $s = t = \varepsilon$이다.
   - (vi) $\langle a_1, \dots, a_n \rangle \frown \langle b_1, \dots, b_m \rangle = \langle a_1, \dots, a_n, b_1, \dots, b_m \rangle$이다.
4. (맨 끝 기호와 맨 앞 기호) $\operatorname{len}(s) \ge 1$이면
   - (i) $s = s' \frown \langle a \rangle$인 $s' \in X^*$와 $a \in X$의 쌍 $(s', a)$가 정확히 하나 있고, 그것은 $s' = s|_{n-1}$, $a = s(n)$이다($n = \operatorname{len}(s)$).
   - (ii) $s = \langle b \rangle \frown s''$인 $b \in X$와 $s'' \in X^*$의 쌍 $(b, s'')$가 정확히 하나 있고, 그것은 $b = s(1)$이다.
5. (앞부분)
   - (i) $s$가 $t$의 앞부분인 것은 정확히 $\operatorname{len}(s) \le \operatorname{len}(t)$이고 $1 \le i \le \operatorname{len}(s)$인 모든 $i$에서 $s(i) = t(i)$일 때, 곧 $s = t|_{\operatorname{len}(s)}$일 때이다. $t = s \frown u$인 $u$는 하나뿐이다. $s$가 $t$의 진앞부분인 것은 정확히 $s$가 $t$의 앞부분이고 $s \ne t$일 때, 곧 앞부분이고 $\operatorname{len}(s) < \operatorname{len}(t)$일 때이다.
   - (ii) $t$는 $t$의 앞부분이고 $\varepsilon$은 모든 기호열의 앞부분이다. $s$가 $t$의 앞부분이고 $t$가 $u$의 앞부분이면 $s$는 $u$의 앞부분이다. $s$가 $t$의 앞부분이고 $t$가 $s$의 앞부분이면 $s = t$이다.
   - (iii) (비교) $s$와 $t$가 둘 다 $w$의 앞부분이면 $s$가 $t$의 앞부분이거나 $t$가 $s$의 앞부분이다. 특히 $s \frown u = t \frown v$이면 $s$가 $t$의 앞부분이거나 $t$가 $s$의 앞부분이다.
   - (iv) $w$가 $t \frown u$의 앞부분이면 $w$는 $t$의 앞부분이거나, $u$의 어떤 앞부분 $u'$에 대해 $w = t \frown u'$이다.
6. (나오는 기호) $\varepsilon$에는 아무 기호도 나오지 않는다. $a$가 $\langle b \rangle$에 나오는 것은 정확히 $a = b$일 때이다. $a$가 $s \frown t$에 나오는 것은 정확히 $a$가 $s$에 나오거나 $t$에 나올 때이다. $s$에 나오는 기호 전체의 집합은 $s$의 치역 $s(\{1, \dots, \operatorname{len}(s)\})$이고, 유한집합이며 원소의 개수가 $\operatorname{len}(s)$ 이하이다.
7. (기호열에 대한 재귀) $Y$가 집합이고 $e \in Y$이며 $G : Y \times X \to Y$가 함수이면, 함수 $F : X^* \to Y$로서
   $$
   \begin{gathered}
   F(\varepsilon) = e, \\
   F(s \frown \langle a \rangle) = G(F(s), a) \\
   (s \in X^*,\ a \in X)
   \end{gathered}
   $$
   인 것이 정확히 하나 있다. 또 모든 $n \ge 0$에 대해 길이가 $n$인 모든 기호열이 어떤 성질을 가지면 모든 기호열이 그 성질을 가지므로, 기호열에 관한 명제는 길이에 대한 귀납법으로 증명할 수 있다.
8. (무게) $c : X \to \mathbb{Z}$가 함수이면 (7)에 의해 $W(\varepsilon) = 0$, $W(s \frown \langle a \rangle) = W(s) + c(a)$인 함수 $W : X^* \to \mathbb{Z}$가 하나로 정해지고, 이것을 $c$에 대한 **무게**라 한다. 모든 $s$, $t$, $a$에서
   $$
   \begin{gathered}
   W(\langle a \rangle) = c(a), \\
   W(s \frown t) = W(s) + W(t)
   \end{gathered}
   $$
   이다. 특히 $X$의 원소 $b$를 고정하고 $c(b) = 1$, $b$가 아닌 $a$에서 $c(a) = 0$으로 두면 $s(i) = b$인 $i \in \{1, \dots, \operatorname{len}(s)\}$ 전체의 집합은 원소를 $W(s)$개 갖는다. 이 $W(s)$를 $s$에 $b$가 **나오는 횟수**라 한다.
9. (부분 알파벳) $Y \subseteq X$이면 $Y^* \subseteq X^*$이고, $Y^*$는 $X^*$의 원소 가운데 나오는 기호가 모두 $Y$의 원소인 것 전체이다. $Y^*$의 원소의 길이, 이어 붙이기, 앞부분은 $X^*$의 원소로 보아 정한 것과 같다.
:::

:::english
Sets, Cartesian products, the power set $\mathscr{P}$, functions and equality of functions are as in the cited entries, and $\{1, \dots, n\}$ is as in "finite set". $B^A$ and "sequence of length $n$" are as in "number of functions". The order of the integers is handled by (Z1)–(Z3), (Z5)–(Z8), (L1)–(L3). Below, $X$ is a set.

**Strings.** For an integer $n \ge 0$, a sequence of length $n$ of elements of $X$, that is, an element of $X^{\{1, \dots, n\}}$, is called a **string of length $n$ over $X$**. The set of all $s \in \mathscr{P}(\mathbb{Z} \times X)$ that are functions from $\{1, \dots, n\}$ to $X$ for some integer $n \ge 0$ is written $X^*$, and its elements are called **strings over $X$**. Since $\{1, \dots, n\} \times X \subseteq \mathbb{Z} \times X$, every string of length $n$ over $X$ is an element of $X^*$. In this context $X$ is called the **alphabet** and its elements **symbols**.

**Length and the empty string.** If the domain of $s \in X^*$ is $\{1, \dots, n\}$, then $n$ is the **length** of $s$, written $\operatorname{len}(s)$. The function with empty domain, that is, the empty set $\emptyset$, is the **empty string**, written $\varepsilon$. In this course $\varepsilon$ always denotes the empty string.

**Listing.** If $a_1, \dots, a_n \in X$, the string whose value at $1 \le i \le n$ is $a_i$ is written $\langle a_1, \dots, a_n \rangle$. In particular, for $a \in X$, $\langle a \rangle$ is the string of length $1$ whose value at $1$ is $a$.

**Concatenation.** For $s, t \in X^*$ with $n = \operatorname{len}(s)$ and $m = \operatorname{len}(t)$, the function from $\{1, \dots, n + m\}$ to $X$ whose value is $s(i)$ for $i \le n$ and $t(i - n)$ for $n < i \le n + m$ is written $s \frown t$ and called the **concatenation** of $s$ and $t$. When the meaning is clear we abbreviate $s \frown t$ to $st$ and $\langle a \rangle \frown s$ to $as$.

**Prefixes.** For $s, t \in X^*$, if there is $u \in X^*$ with $t = s \frown u$, then $s$ is a **prefix** of $t$; if there is such a $u$ with $u \ne \varepsilon$, then $s$ is a **proper prefix** of $t$. For an integer $0 \le k \le \operatorname{len}(t)$, the restriction of $t$ to $\{1, \dots, k\}$, namely $t \cap (\{1, \dots, k\} \times X)$, the restriction $t|_{\{1, \dots, k\}}$ of "adding or removing an element", is abbreviated $t|_k$.

**Occurs.** A symbol $a \in X$ **occurs in** $s \in X^*$ if there is $i \in \{1, \dots, \operatorname{len}(s)\}$ with $s(i) = a$.

The following hold. Below, $s, t, u, v, w \in X^*$ and $a, b \in X$.

1. (Length and equality) The length of $s \in X^*$ is uniquely determined. $s = t$ holds exactly when $\operatorname{len}(s) = \operatorname{len}(t)$ and $s(i) = t(i)$ for all $1 \le i \le \operatorname{len}(s)$. The only string of length $0$ is $\varepsilon$.
2. (Listing) $\langle a_1, \dots, a_n \rangle = \langle b_1, \dots, b_m \rangle$ holds exactly when $n = m$ and $a_i = b_i$ for all $i$. A string $s$ of length $n \ge 1$ equals $\langle s(1), \dots, s(n) \rangle$.
3. (Concatenation) $s \frown t \in X^*$, and:
   - (i) $\operatorname{len}(s \frown t) = \operatorname{len}(s) + \operatorname{len}(t)$.
   - (ii) $\varepsilon \frown s = s \frown \varepsilon = s$.
   - (iii) (Associativity) $(s \frown t) \frown u = s \frown (t \frown u)$, so we write $s \frown t \frown u$ without parentheses.
   - (iv) (Cancellation) If $s \frown t = s \frown u$ then $t = u$, and if $t \frown s = u \frown s$ then $t = u$.
   - (v) If $s \frown t = \varepsilon$ then $s = t = \varepsilon$.
   - (vi) $\langle a_1, \dots, a_n \rangle \frown \langle b_1, \dots, b_m \rangle = \langle a_1, \dots, a_n, b_1, \dots, b_m \rangle$.
4. (Last and first symbol) If $\operatorname{len}(s) \ge 1$, then
   - (i) there is exactly one pair $(s', a)$ with $s' \in X^*$, $a \in X$ and $s = s' \frown \langle a \rangle$, namely $s' = s|_{n-1}$ and $a = s(n)$, where $n = \operatorname{len}(s)$;
   - (ii) there is exactly one pair $(b, s'')$ with $b \in X$, $s'' \in X^*$ and $s = \langle b \rangle \frown s''$, and $b = s(1)$.
5. (Prefixes)
   - (i) $s$ is a prefix of $t$ exactly when $\operatorname{len}(s) \le \operatorname{len}(t)$ and $s(i) = t(i)$ for all $1 \le i \le \operatorname{len}(s)$, that is, when $s = t|_{\operatorname{len}(s)}$. The $u$ with $t = s \frown u$ is unique. $s$ is a proper prefix of $t$ exactly when $s$ is a prefix of $t$ and $s \ne t$, that is, when it is a prefix and $\operatorname{len}(s) < \operatorname{len}(t)$.
   - (ii) $t$ is a prefix of $t$, and $\varepsilon$ is a prefix of every string. If $s$ is a prefix of $t$ and $t$ is a prefix of $u$, then $s$ is a prefix of $u$. If $s$ is a prefix of $t$ and $t$ is a prefix of $s$, then $s = t$.
   - (iii) (Comparison) If $s$ and $t$ are both prefixes of $w$, then $s$ is a prefix of $t$ or $t$ is a prefix of $s$. In particular, if $s \frown u = t \frown v$, then $s$ is a prefix of $t$ or $t$ is a prefix of $s$.
   - (iv) If $w$ is a prefix of $t \frown u$, then $w$ is a prefix of $t$, or $w = t \frown u'$ for some prefix $u'$ of $u$.
6. (Occurring symbols) No symbol occurs in $\varepsilon$. $a$ occurs in $\langle b \rangle$ exactly when $a = b$. $a$ occurs in $s \frown t$ exactly when $a$ occurs in $s$ or in $t$. The set of symbols occurring in $s$ is the range $s(\{1, \dots, \operatorname{len}(s)\})$ of $s$; it is a finite set with at most $\operatorname{len}(s)$ elements.
7. (Recursion on strings) If $Y$ is a set, $e \in Y$ and $G : Y \times X \to Y$ is a function, then there is exactly one function $F : X^* \to Y$ with $F(\varepsilon) = e$ and $F(s \frown \langle a \rangle) = G(F(s), a)$ for $s \in X^*$, $a \in X$. Moreover, if for every $n \ge 0$ all strings of length $n$ have some property, then all strings have it, so statements about strings can be proved by induction on the length.
8. (Weight) If $c : X \to \mathbb{Z}$ is a function, then by (7) there is a unique function $W : X^* \to \mathbb{Z}$ with $W(\varepsilon) = 0$ and $W(s \frown \langle a \rangle) = W(s) + c(a)$, called the **weight** for $c$. For all $s$, $t$, $a$ we have $W(\langle a \rangle) = c(a)$ and $W(s \frown t) = W(s) + W(t)$. In particular, if we fix $b \in X$ and set $c(b) = 1$ and $c(a) = 0$ for $a \ne b$, then the set of $i \in \{1, \dots, \operatorname{len}(s)\}$ with $s(i) = b$ has $W(s)$ elements. This $W(s)$ is called the **number of occurrences** of $b$ in $s$.
9. (Sub-alphabets) If $Y \subseteq X$, then $Y^* \subseteq X^*$, and $Y^*$ is the set of elements of $X^*$ all of whose occurring symbols lie in $Y$. Length, concatenation and prefixes of elements of $Y^*$ are the same as when they are regarded as elements of $X^*$.
:::

## 직관

글자를 몇 개 늘어놓은 것을 생각해 보세요. 그것을 정하는 데 필요한 정보는 "몇 번째 자리에 어떤 글자가 있는가"뿐입니다. 그래서 길이 $n$인 기호열을 $\{1, \dots, n\}$의 각 자리에 기호 하나를 대응시키는 함수로 정의합니다. 이렇게 하면 두 기호열이 같다는 것은 함수가 같다는 것, 곧 길이가 같고 자리마다 같은 기호가 있다는 것이 됩니다((1)).

길이가 서로 다른 기호열을 한 집합에 모으려면 그 집합이 무엇의 부분집합인지 정해야 합니다. 길이 $n$인 기호열은 $\{1, \dots, n\} \times X$의 부분집합이고 이것은 $\mathbb{Z} \times X$의 부분집합이므로, 모든 기호열을 $\mathscr{P}(\mathbb{Z} \times X)$ 안에서 조건으로 골라 $X^*$를 만듭니다. 빈 기호열 $\varepsilon$은 글자가 하나도 없는 기호열로, 이어 붙여도 아무것도 바뀌지 않습니다((3)(ii)).

이어 붙이기는 두 기호열을 차례로 쓰는 것입니다. 괄호를 어디에 치든 결과가 같지만((3)(iii)), 순서를 바꾸면 다른 기호열이 될 수 있습니다(아래 반례). 소거 법칙 (3)(iv)는 "앞이 같으면 뒤도 같다"는 것이고, 뒤 항목에서 논리식을 하나의 방식으로만 읽을 수 있다는 것을 보일 때 쓰입니다.

(7)은 기호열을 맨 끝 기호로 쪼개는 방식이 하나뿐이라는 (4)(i)에서 나옵니다. 빈 기호열에서의 값과 "끝에 기호 하나를 붙이면 값이 어떻게 바뀌는가"를 정하면 모든 기호열에서의 값이 하나로 정해집니다. 무게 (8)은 그 가장 간단한 예로, 기호마다 정수를 정해 두고 나오는 기호의 정수를 모두 더한 것입니다. 기호 하나에만 $1$을 주면 그 기호가 나오는 횟수가 됩니다.

## 성질의 증명

:::proof
정수에 관한 계산(합·차가 정수라는 것은 [[even-and-odd]])과 부등식은 [[prime-number]]의 (Z1)과 [[well-ordering-principle]]의 (Z5)–(Z7), (L1)–(L3)으로 한다. 길이 $n$인 열과 $X^{\{1, \dots, n\}}$은 [[number-of-functions|함수의 개수]]의 것이고, 값을 정해 함수를 만드는 것은 [[recursion-theorem|재귀 정리]]의 (1)로 한다. 그렇게 만든 함수 $\{1, \dots, n\} \to X$는 $\{1, \dots, n\} \times X \subseteq \mathbb{Z} \times X$의 부분집합이므로 $X^*$의 원소이다.

**(1)** $s$가 $\{1, \dots, n\}$에서의 함수이면서 $\{1, \dots, m\}$에서의 함수라 하자. [[function]]에 의해 정의역은 $s$에 속한 순서쌍의 첫째 성분 전체이므로 $\{1, \dots, n\} = \{1, \dots, m\}$이다. $n < m$이면 $m \ge n + 1 \ge 1$이므로((Z1)) $m \in \{1, \dots, m\}$이지만 $m \le n$이 아니므로((L1)) $m \notin \{1, \dots, n\}$이 되어 모순이다. 같은 까닭으로 $m < n$도 아니므로 (Z5)에 의해 $n = m$이다. 둘째 문장은 정의역이 같은 두 함수가 같을 조건([[function]]의 함수의 같음)이다. 길이가 $0$이면 $s \subseteq \{1, \dots, 0\} \times X$이고 (F1)에 의해 $\{1, \dots, 0\} = \emptyset$이므로 $s = \emptyset = \varepsilon$이다.

**(2)** $\langle a_1, \dots, a_n \rangle$의 길이는 $n$이고 $i$번째 값은 $a_i$이므로 (1)에서 바로 나온다. 둘째 문장도 두 기호열의 길이가 $n$이고 $i$번째 값이 모두 $s(i)$이므로 (1)에서 나온다.

**(3)** $n = \operatorname{len}(s)$, $m = \operatorname{len}(t)$, $k = \operatorname{len}(u)$라 하자. $n < i \le n + m$이면 (Z7)에 의해 $0 < i - n \le m$이고 (Z1)에 의해 $1 \le i - n$이므로 $t(i - n)$이 정해진다. 따라서 $\{1, \dots, n + m\}$의 각 $i$마다 값이 정해지고 $s \frown t$는 $X^*$의 원소이다.

(i) 정의역이 $\{1, \dots, n + m\}$이다.

(ii) $\varepsilon \frown s$는 길이가 $0 + n = n$이고, $1 \le i \le n$이면 $0 < i$이므로 값이 $s(i - 0) = s(i)$이다. $s \frown \varepsilon$는 길이가 $n$이고 $i \le n$에서 값이 $s(i)$이다. (1)에 의해 둘 다 $s$이다.

(iii) 두 쪽 모두 길이가 $n + m + k$이다. $i \le n$이면 두 쪽의 값이 모두 $s(i)$이다. $n < i \le n + m$이면 왼쪽의 값은 $(s \frown t)(i) = t(i - n)$이고, 오른쪽의 값은 $(t \frown u)(i - n)$인데 $i - n \le m$이므로 $t(i - n)$이다. $n + m < i$이면 왼쪽의 값은 $u(i - (n + m))$이고, 오른쪽의 값은 $(t \frown u)(i - n)$인데 $i - n > m$이므로 $u((i - n) - m)$이다. (1)에 의해 두 쪽은 같다.

(iv) $s \frown t = s \frown u$이면 (i)에 의해 $n + m = n + \operatorname{len}(u)$이고, 양변에서 $n$을 빼면((Z7)) $\operatorname{len}(u) = m$이다. $1 \le j \le m$이면 $t(j) = (s \frown t)(n + j) = (s \frown u)(n + j) = u(j)$이므로 (1)에 의해 $t = u$이다. $t \frown s = u \frown s$이면 같은 방법으로 $\operatorname{len}(t) = \operatorname{len}(u)$이고, $j \le \operatorname{len}(t)$이면 $t(j) = (t \frown s)(j) = (u \frown s)(j) = u(j)$이다.

(v) $n + m = 0$이고 $n, m \ge 0$이다. $n \ge 1$이면 $n + m \ge 1$이 되어((Z7)) 모순이므로 $n = 0$이고, 같은 까닭으로 $m = 0$이다. (1)에 의해 $s = t = \varepsilon$이다.

(vi) 두 쪽 모두 길이가 $n + m$이고, $i \le n$에서 값이 $a_i$, $n < i$에서 값이 $b_{i-n}$이다.

**(4)** $n = \operatorname{len}(s) \ge 1$이라 하자.

(i) $n - 1 \ge 0$이고 $s|_{n-1}$은 $\{1, \dots, n - 1\}$에서 $X$로의 함수이므로([[adding-or-removing-an-element|함수의 제한]]) $X^*$의 원소이다. $s|_{n-1} \frown \langle s(n) \rangle$은 길이가 $n$이고, $i \le n - 1$에서 값이 $s(i)$, $i = n$에서 값이 $\langle s(n) \rangle(1) = s(n)$이므로 (1)에 의해 $s$이다. 거꾸로 $s = s' \frown \langle a \rangle$이면 (3)(i)에 의해 $\operatorname{len}(s') = n - 1$이고, $i \le n - 1$에서 $s'(i) = s(i)$, 또 $a = s(n)$이다. (1)에 의해 $s' = s|_{n-1}$이다.

(ii) $1 \le i \le n - 1$에서 값이 $s(i + 1)$인 길이 $n - 1$인 기호열을 $s''$라 하면 $\langle s(1) \rangle \frown s''$는 길이가 $n$이고 $1$에서 값이 $s(1)$, $1 < i \le n$에서 값이 $s''(i - 1) = s(i)$이므로 $s$이다. 거꾸로 $s = \langle b \rangle \frown s''$이면 $b = s(1)$이고, 그러면 $\langle s(1) \rangle \frown s'' = \langle s(1) \rangle \frown s_0''$(위에서 만든 것을 $s_0''$라 하자)이므로 (3)(iv)에 의해 $s''$도 하나로 정해진다.

**(5)** (i) $t = s \frown u$이면 $\operatorname{len}(t) = \operatorname{len}(s) + \operatorname{len}(u) \ge \operatorname{len}(s)$이고 $i \le \operatorname{len}(s)$에서 $t(i) = s(i)$이다. 거꾸로 $k = \operatorname{len}(s) \le \operatorname{len}(t) = n$이고 $i \le k$에서 $s(i) = t(i)$라 하자. $1 \le j \le n - k$에서 값이 $t(k + j)$인 기호열을 $u$라 하면 $s \frown u$는 길이가 $n$이고 모든 자리에서 $t$와 값이 같으므로 $t = s \frown u$이다. $t|_k$는 길이가 $k$이고 $i \le k$에서 값이 $t(i)$이므로, 이 조건은 (1)에 의해 $s = t|_k$와 같다. $u$의 유일성은 (3)(iv)이다. $s$가 $t$의 진앞부분이면 $u \ne \varepsilon$이므로 $\operatorname{len}(u) \ge 1$이고((1), (Z1)) $\operatorname{len}(s) < \operatorname{len}(t)$이며, 그러면 (1)에 의해 $s \ne t$이다. 거꾸로 $s$가 $t$의 앞부분이고 $s \ne t$이면 $t = s \frown u$의 $u$는 $\varepsilon$이 아니다($u = \varepsilon$이면 (3)(ii)에 의해 $t = s$). 또 앞부분인 $s$의 길이가 $t$와 같으면 모든 자리에서 값이 같아 $s = t$이므로, 앞부분이고 $s \ne t$인 것은 앞부분이고 $\operatorname{len}(s) < \operatorname{len}(t)$인 것과 같다.

(ii) $t = t \frown \varepsilon$, $t = \varepsilon \frown t$는 (3)(ii)이다. $t = s \frown v_1$, $u = t \frown v_2$이면 (3)(iii)에 의해 $u = s \frown (v_1 \frown v_2)$이다. 서로 앞부분이면 (i)에 의해 길이가 서로 이하이므로 (L2)에 의해 길이가 같고, 그러면 (i)에 의해 $s = t$이다.

(iii) (i)에 의해 $i \le \operatorname{len}(s)$에서 $s(i) = w(i)$이고 $i \le \operatorname{len}(t)$에서 $t(i) = w(i)$이다. (Z5)에 의해 $\operatorname{len}(s) \le \operatorname{len}(t)$이거나 $\operatorname{len}(t) \le \operatorname{len}(s)$이다. 앞의 경우 $i \le \operatorname{len}(s)$에서 $s(i) = w(i) = t(i)$이므로 (i)에 의해 $s$는 $t$의 앞부분이다. 뒤의 경우도 같다. $s \frown u = t \frown v$이면 $s$와 $t$는 둘 다 이 기호열의 앞부분이다.

(iv) $k = \operatorname{len}(w)$, $n = \operatorname{len}(t)$라 하자. $i \le k$에서 $w(i) = (t \frown u)(i)$이다. $k \le n$이면 $i \le k$에서 $w(i) = t(i)$이므로 $w$는 $t$의 앞부분이다. $k > n$이면 $i \le n$에서 $t(i) = w(i)$이므로 $t$는 $w$의 앞부분이고, $w = t \frown u'$인 $u'$가 있다. $w$가 $t \frown u$의 앞부분이므로 $t \frown u = t \frown u' \frown v$인 $v$가 있고, (3)(iii), (iv)에 의해 $u = u' \frown v$이다. 곧 $u'$는 $u$의 앞부분이다.

**(6)** $\varepsilon$의 정의역은 공집합이다. $\langle b \rangle$의 정의역은 $\{1\}$이고 값은 $b$이다. $n = \operatorname{len}(s)$라 하자. $(s \frown t)(i) = a$이면 $i \le n$일 때 $s(i) = a$이고, $i > n$일 때 $t(i - n) = a$이다. 거꾸로 $s(i) = a$이면 $(s \frown t)(i) = a$이고, $t(j) = a$이면 $(s \frown t)(n + j) = a$이다. 넷째 문장의 첫 부분은 [[image-and-preimage|상]]의 정의이다. $\{1, \dots, n\}$은 원소를 $n$개 가지므로((F2)) [[image-of-finite-set|유한집합의 상]]의 (1)에 의해 그 상은 유한집합이고 원소의 개수가 $n$ 이하이다.

**(7)** *존재.* $\mathcal{S} = \mathscr{P}(X^* \times Y)$라 하자. $S \in \mathcal{S}$에 대하여
$$
\begin{aligned}
S^{+} = \{&(t, z) \in X^* \times Y : \\
&t = s \frown \langle a \rangle, \\
&z = G(y, a)\ \text{인}\ (s, y) \in S, \\
&a \in X\ \text{가 있다}\}
\end{aligned}
$$
는 $\mathcal{S}$의 원소이므로 재귀 정리의 (1)에 의해 $(k, S)$에서의 값이 $S^{+}$인 함수 $\mathbb{N} \times \mathcal{S} \to \mathcal{S}$가 정해진다. 재귀 정리에 의해 $H(1) = \{(\varepsilon, e)\}$, $H(k + 1) = H(k)^{+}$인 함수 $H : \mathbb{N} \to \mathcal{S}$가 있다. $0$ 이상인 정수 $n$에 대해 길이가 $n$인 기호열 전체를 $L_n$이라 하자.

"$H(k)$는 $L_{k-1}$에서 $Y$로의 함수이다"를 $k$에 대한 [[mathematical-induction|수학적 귀납법]]으로 보인다. $k = 1$이면 (1)에 의해 $L_0 = \{\varepsilon\}$이므로 맞다. $H(k)$가 $L_{k-1}$에서 $Y$로의 함수라 하자. $H(k + 1)$의 원소 $(s \frown \langle a \rangle, G(y, a))$에서 $s \in L_{k-1}$이므로 $s \frown \langle a \rangle \in L_k$이다. $t \in L_k$이면 $k \ge 1$이므로 (4)(i)에 의해 $t = t' \frown \langle a \rangle$, $t' = t|_{k-1} \in L_{k-1}$이고, $(t', H(k)(t')) \in H(k)$이므로 $(t, G(H(k)(t'), a)) \in H(k + 1)$이다. $(t, z)$와 $(t, z')$가 둘 다 $H(k + 1)$의 원소이면 $t = s \frown \langle a \rangle = s_1 \frown \langle a_1 \rangle$, $z = G(y, a)$, $z' = G(y_1, a_1)$인 $(s, y), (s_1, y_1) \in H(k)$가 있다. (4)(i)의 유일성에 의해 $s = s_1$, $a = a_1$이고, $H(k)$가 함수이므로 $y = y_1$이다. 따라서 $z = z'$이다.

$F = \bigcup \{H(k) : k \in \mathbb{N}\}$로 둔다([[family-of-sets|집합족]]의 식으로 정한 집합족, (9)). $s \in X^*$이고 $n = \operatorname{len}(s)$이면 $s \in L_n$이므로 $(s, H(n + 1)(s)) \in F$이다. $(s, z) \in F$이면 어떤 $k$에서 $(s, z) \in H(k)$이므로 $s \in L_{k-1}$이고, (1)에 의해 $k - 1 = n$이다. 따라서 $z = H(n + 1)(s)$이다. 곧 $F$는 $X^*$에서 $Y$로의 함수이고 $F(s) = H(\operatorname{len}(s) + 1)(s)$이다. 그러면 $F(\varepsilon) = H(1)(\varepsilon) = e$이고, 위의 계산에 의해 $F(s \frown \langle a \rangle) = H(n + 2)(s \frown \langle a \rangle) = G(H(n + 1)(s), a) = G(F(s), a)$이다.

*유일성.* $F'$도 두 등식을 만족한다고 하자. "길이가 $n$인 모든 $s$에서 $F'(s) = F(s)$"를 $n \ge 0$에 대한 귀납법으로 보인다. $n = 0$이면 $s = \varepsilon$이고 둘 다 $e$이다. 길이가 $n + 1$인 $s$는 (4)(i)에 의해 $s' \frown \langle a \rangle$($s'$의 길이 $n$)이므로 $F'(s) = G(F'(s'), a) = G(F(s'), a) = F(s)$이다.

마지막 문장은 모든 기호열이 어떤 길이 $n \ge 0$을 갖는다는 것에서 나온다.

**(8)** $G(w, a) = w + c(a)$는 재귀 정리의 (1)에 의해 $\mathbb{Z} \times X$에서 $\mathbb{Z}$로의 함수이므로 (7)이 $W$를 하나로 정한다. $W(\langle a \rangle) = W(\varepsilon \frown \langle a \rangle) = 0 + c(a)$이다. $W(s \frown t) = W(s) + W(t)$는 $t$의 길이에 대한 귀납법으로 보인다. $t = \varepsilon$이면 두 쪽이 $W(s)$이다. $t = t' \frown \langle a \rangle$이면 (3)(iii)에 의해 $s \frown t = (s \frown t') \frown \langle a \rangle$이므로 $W(s \frown t) = W(s \frown t') + c(a) = W(s) + W(t') + c(a) = W(s) + W(t)$이다.

$O(s) = \{i \in \{1, \dots, \operatorname{len}(s)\} : s(i) = b\}$가 원소를 $W(s)$개 갖는다는 것을 길이에 대한 귀납법으로 보인다. $s = \varepsilon$이면 $O(s) = \emptyset$이고 $W(s) = 0$이다((F2)). 길이가 $n$인 $s$에서 맞다고 하고 $s_1 = s \frown \langle a \rangle$라 하자. $i \le n$에서 $s_1(i) = s(i)$이므로 $O(s_1)$은 $a = b$이면 $O(s) \cup \{n + 1\}$, $a \ne b$이면 $O(s)$이다((F1)). $a = b$이면 $n + 1 \notin O(s)$이므로 [[adding-or-removing-an-element|원소 하나를 더하거나 빼기]]의 (a)에 의해 $O(s_1)$은 원소를 $W(s) + 1 = W(s_1)$개 갖는다. $a \ne b$이면 $c(a) = 0$이므로 $W(s_1) = W(s)$이다.

**(9)** $Y \subseteq X$이면 $\mathbb{Z} \times Y \subseteq \mathbb{Z} \times X$이고, $\{1, \dots, n\}$에서 $Y$로의 함수는 공역을 $X$로 선언해도 함수이므로([[function]]) $Y^* \subseteq X^*$이다. $s \in X^*$에 나오는 기호가 모두 $Y$의 원소이면 $s$의 치역이 $Y$의 부분집합이므로 $s$는 $\{1, \dots, n\}$에서 $Y$로의 함수이고 $s \in Y^*$이다. 거꾸로 $s \in Y^*$이면 그 치역은 $Y$의 부분집합이다. 길이와 이어 붙이기는 정의역과 값으로 정해지므로 같다. $s, t \in Y^*$이고 $X^*$ 안에서 $t = s \frown u$이면 (6)에 의해 $u$에 나오는 기호는 $t$에 나오므로 $u \in Y^*$이다. 따라서 앞부분도 같다.
:::

## 예시와 반례

:::example[0 과 1 로 된 기호열의 이어 붙이기]
$X = \{0, 1\}$이라 합시다. $s = \langle 0, 1 \rangle$, $t = \langle 1, 1, 0 \rangle$이면 (3)(vi)에 의해
$$
\begin{gathered}
s \frown t = \langle 0, 1, 1, 1, 0 \rangle, \\
t \frown s = \langle 1, 1, 0, 0, 1 \rangle
\end{gathered}
$$
이고 둘 다 길이가 $5$입니다. $s$는 $s \frown t$의 진앞부분이고, $s \frown t$의 앞부분은 $\varepsilon$, $\langle 0 \rangle$, $\langle 0, 1 \rangle$, $\langle 0, 1, 1 \rangle$, $\langle 0, 1, 1, 1 \rangle$, $\langle 0, 1, 1, 1, 0 \rangle$의 여섯 개입니다((5)(i)에 의해 길이 $0$부터 $5$까지 하나씩). $s \frown t$를 (4)(i)로 쪼개면 $\langle 0, 1, 1, 1 \rangle \frown \langle 0 \rangle$입니다.
:::

:::counterexample[순서를 바꾸어 이어 붙인 두 기호열]
위 예의 $s \frown t$와 $t \frown s$는 첫 자리의 값이 $0$과 $1$로 다르므로 (1)에 의해 다른 기호열입니다. 그래서 이어 붙이는 순서를 바꾸면 결과가 달라질 수 있습니다. 다만 알파벳의 원소가 하나뿐이면, 곧 $X = \{a\}$이면 길이가 같은 두 기호열은 모든 자리의 값이 $a$로 같으므로 같은 기호열입니다. 그때는 $s \frown t$와 $t \frown s$의 길이가 둘 다 $\operatorname{len}(s) + \operatorname{len}(t)$이므로 언제나 같습니다.
:::

:::counterexample[공통의 앞쪽이 없는 두 기호열]
$X = \{0, 1\}$에서 $\langle 0, 1 \rangle$과 $\langle 1 \rangle$은 어느 쪽도 다른 쪽의 앞부분이 아닙니다. 첫 자리의 값이 $0$과 $1$로 다르기 때문입니다((5)(i)). 그래서 (5)(iii)의 "둘 다 $w$의 앞부분"이라는 가정은 뺄 수 없습니다. 두 기호열이 같은 $w$의 앞부분이라면 둘 다 첫 자리의 값이 $w(1)$이어야 합니다.
:::

:::example[무게와 나오는 횟수]
$X = \{0, 1\}$에서 $c(0) = 0$, $c(1) = 1$로 두면 (8)의 무게 $W$는 $1$이 나오는 횟수입니다. $s = \langle 1, 0, 1, 1 \rangle$이면 $W(s) = 1 + 0 + 1 + 1 = 3$이고, 실제로 $s(i) = 1$인 자리는 $\{1, 3, 4\}$의 세 개입니다. 같은 알파벳에서 $c(0) = -1$, $c(1) = 1$로 두면 $W(s) = 1 - 1 + 1 + 1 = 2$이고, 이것은 $1$이 나오는 횟수에서 $0$이 나오는 횟수를 뺀 $3 - 1$입니다.
:::

## 확인 질문

:::check[$X$가 공집합이면 $X^*$는 무엇인가?]
$\{\varepsilon\}$입니다. $n \ge 1$이면 $\{1, \dots, n\}$은 공집합이 아니고 $X$에 원소가 없으므로 $\{1, \dots, n\}$에서 $X$로의 함수가 없습니다. 정의역이 공집합인 함수 $\varepsilon$은 $X$가 무엇이든 있으므로 $X^* = \{\varepsilon\}$입니다.
:::

:::check[$\langle a \rangle \frown s = \langle b \rangle \frown t$이면 $a = b$이고 $s = t$인가?]
그렇습니다. 두 기호열의 첫 자리의 값을 비교하면 $a = b$이고, 그러면 (3)(iv)의 소거에 의해 $s = t$입니다. (4)(ii)의 유일성이 바로 이것입니다.
:::

:::check[$s \frown t = t$이면 $s = \varepsilon$인가?]
그렇습니다. (3)(i)에 의해 $\operatorname{len}(s) + \operatorname{len}(t) = \operatorname{len}(t)$이므로 $\operatorname{len}(s) = 0$이고, (1)에 의해 $s = \varepsilon$입니다.
:::
