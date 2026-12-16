---
title: 유일하게 읽히는 닫힘 위의 재귀 정리
title_en: Recursion Theorem on a Uniquely Readable Closure
aliases: [유일하게 읽힌다, 귀납적으로 정의된 집합 위의 재귀, 구조적 재귀, unique readability, structural recursion, recursion on an inductively defined set]
kind: theorem
field: logic-foundations
msc: ["03B10", "03E20"]
level: intro
summary: 연산의 족에 대한 닫힘 K 가 유일하게 읽히면, 곧 연산의 값이 출발점이 아니고 서로 다른 연산이나 재료에서 같은 값이 나오지 않으면, 출발점에서의 값과 "연산의 재료와 그 값에서 결과의 값을 정하는 규칙"을 주면 K 위의 함수가 정확히 하나 정해진다. 그런 함수가 둘 있을 수 없다는 것은 유일하게 읽히지 않아도 성립한다.
requires: [closure-under-operations, string-of-symbols, function, cartesian-product, function-composition, recursion-theorem, mathematical-induction]
proof: full
sources:
  - ref: open-logic-project-text
    loc: "Subformulas 절(1차 논리), 설명 문단, content/first-order-logic/syntax-and-semantics/subformulas.tex:70–87; Unique Readability 절(1차 논리), 설명 문단, content/first-order-logic/syntax-and-semantics/unique-readability.tex:13–54; Main operator 절(1차 논리), content/first-order-logic/syntax-and-semantics/main-operator.tex:22–69; Dedekind Algebras 절, content/sets-functions-relations/infinite/dedekind-induction.tex:66–71"
    checked: original
    note: "출처는 귀납적으로 정의된 집합(inductively defined set) 위의 함수의 정의가 그 함수 자신의 값을 쓰면 재귀적(recursive)이라 하고, 잘 정의되려면 정의하려는 인자보다 '앞에' 오는 인자의 값만 써야 한다고 설명한다(subformulas.tex:70–87). 또 유일한 읽기가 없으면 대부분의 정의와 증명이 되지 않는다고 하며, 괄호를 뺀 형성 규칙에서 주연산자가 하나로 정해지지 않는 예를 든다(unique-readability.tex:13–54). 주연산자의 정의(main-operator.tex:22–50)를 '원자가 아닌 논리식을 그 주연산자가 나오는 자리로 보내는 함수의 재귀적 정의'라 부른다(59–60행). 출처 전체를 검색어 'recursi', 'inductively defined', 'inductive definition', 'well-defined' 로 찾아본 바, 재귀적 정의를 정당화하는 정리로는 집합론 부분의 초한 재귀 정리(set-theory/spine/recursion.tex, 서수 위)가 있고, 연산에 대한 닫힘 위의 재귀 정리는 진술되어 있지 않다. 데데킨트 대수를 다루는 곳(dedekind-induction.tex:66–71)은 재귀적 정의를 '훨씬 뒤에, 훨씬 일반적인 맥락에서' 정당화하겠다고 한다. 이 항목의 진술과 증명(값의 쌍으로 된 닫힘 Γ 를 만들어 그것이 함수임을 보이는 것)은 이 사이트가 썼다. '유일하게 읽힌다'의 두 조건은 출처의 Unique Readability 명제가 논리식에 대해 말하는 '정확히 한 가지 꼴, 그 재료가 하나로 정해진다'를 연산의 족으로 옮긴 것이다."
status: reviewed
added: 2026-12-16
review_note: "2026-12-16 자기 검토와 지휘자의 확인(출처 부정 주장 재검색, 부분논리식 상한의 경계값, 변수 집합 기호를 PV 로)"
updated: 2026-12-16
---

:::statement
기호열, $X^*$, 길이, 빈 기호열 $\varepsilon$, "나온다"는 [[string-of-symbols|기호열]]의 것이다. 연산의 족 $\Lambda$, $n_\ell$, $o_\ell$, $R_o$와 닫힘 $\operatorname{Clo}_{R_o}$는 [[closure-under-operations|규칙에 대해 닫힌 가장 작은 부분집합]]의 (7)의 것이다. 함수의 합성은 [[function-composition|함수의 합성]]의 것이다.

아래에서 $X$는 집합이고, $\Lambda$, $n_\ell$, $o$는 $X$ 위의 연산의 족이며, $B \subseteq X$이고 $K = \operatorname{Clo}_{R_o}(B)$이다.

**유일하게 읽힌다.** $K$가 $B$와 연산 $o$에 대해 **유일하게 읽힌다**(uniquely readable)는 것은 다음 두 조건이 성립한다는 것이다.
- (a) $\ell \in \Lambda$이고 $s \in K^*$이며 $\operatorname{len}(s) = n_\ell$이면 $o_\ell(s) \notin B$이다.
- (b) $\ell, \ell' \in \Lambda$이고 $s, s' \in K^*$이며 $\operatorname{len}(s) = n_\ell$, $\operatorname{len}(s') = n_{\ell'}$이고 $o_\ell(s) = o_{\ell'}(s')$이면 $\ell = \ell'$이고 $s = s'$이다.

**값을 붙인 기호열.** $Y$가 집합일 때, $u \in (X \times Y)^*$에 대하여 길이가 $\operatorname{len}(u)$이고 $i$에서의 값이 $u(i)$의 첫째 성분인 $X$ 위의 기호열을 $\operatorname{fst}(u)$로 쓴다. $F : K \to Y$가 함수이고 $s \in K^*$이면, 길이가 $\operatorname{len}(s)$이고 $i$에서의 값이 $(s(i), F(s(i)))$인 $X \times Y$ 위의 기호열을 $s^F$로 쓴다. $\operatorname{fst}(s^F) = s$이다. 또 $F \circ s$는 $i$에서의 값이 $F(s(i))$인 $Y$ 위의 기호열이다.

**재귀 정리.** $Y$가 집합이고 $h : B \to Y$가 함수이며,
$$
\begin{aligned}
D' = \{&(\ell, u) \in \Lambda \times (X \times Y)^* : \\
&\operatorname{len}(u) = n_\ell\}
\end{aligned}
$$
에서 $Y$로의 함수 $G$가 주어져 있다고 하자. $G(\ell, u)$를 $G_\ell(u)$로 쓴다. $K$가 $B$와 연산 $o$에 대해 유일하게 읽히면, 함수 $F : K \to Y$로서
$$
\begin{gathered}
F(b) = h(b) \quad (b \in B), \\
F(o_\ell(s)) = G_\ell(s^F) \\
(\ell \in \Lambda,\ s \in K^*,\ \operatorname{len}(s) = n_\ell)
\end{gathered}
$$
인 것이 정확히 하나 있다. 이 $F$를 "$h$와 $G$로 $K$ 위에서 **재귀적으로 정의한** 함수"라 한다.

다음이 성립한다.

1. (유일성은 유일한 읽기 없이) $K$가 유일하게 읽히지 않더라도, 위의 두 등식을 만족하는 함수 $F, F' : K \to Y$가 있으면 $F = F'$이다.
2. (값만 쓰는 꼴) $H$가 $\{(\ell, v) \in \Lambda \times Y^* : \operatorname{len}(v) = n_\ell\}$에서 $Y$로의 함수이고 $H(\ell, v)$를 $H_\ell(v)$로 쓰면, $K$가 유일하게 읽힐 때 함수 $F : K \to Y$로서 $B$ 위에서 $F = h$이고 $F(o_\ell(s)) = H_\ell(F \circ s)$인 것이 정확히 하나 있다.
3. (자연수 위의 재귀) $X = \mathbb{Z}$, $B = \{1\}$, $\Lambda$가 원소 하나 $\ell$의 집합, $n_\ell = 1$, $o_\ell(\langle x \rangle) = x + 1$이면 $K = \mathbb{N}$이고 $K$는 유일하게 읽힌다. 이때 재귀 정리는 [[recursion-theorem|재귀 정리]]의 $x(1) = a$, $x(n + 1) = g(n, x(n))$과 같은 꼴의 함수를 준다.
:::

:::english
Strings, $X^*$, length, the empty string $\varepsilon$ and "occurs" are as in "string of symbols"; a family of operations $\Lambda$, $n_\ell$, $o_\ell$, $R_o$ and the closure $\operatorname{Clo}_{R_o}$ are as in (7) of "closure under rules". Below, $X$ is a set, $\Lambda$, $n_\ell$, $o$ is a family of operations on $X$, $B \subseteq X$ and $K = \operatorname{Clo}_{R_o}(B)$.

**Uniquely readable.** $K$ is uniquely readable with respect to $B$ and $o$ if (a) $o_\ell(s) \notin B$ whenever $\ell \in \Lambda$, $s \in K^*$ and $\operatorname{len}(s) = n_\ell$; and (b) whenever $s, s' \in K^*$ have lengths $n_\ell$, $n_{\ell'}$ and $o_\ell(s) = o_{\ell'}(s')$, we have $\ell = \ell'$ and $s = s'$.

**Strings with values.** For $u \in (X \times Y)^*$, $\operatorname{fst}(u)$ is the string of first components. For $F : K \to Y$ and $s \in K^*$, $s^F$ is the string with $s^F(i) = (s(i), F(s(i)))$, and $F \circ s$ is the string with value $F(s(i))$ at $i$.

**Recursion theorem.** Let $Y$ be a set, $h : B \to Y$ a function, and $G$ a function from $D' = \{(\ell, u) \in \Lambda \times (X \times Y)^* : \operatorname{len}(u) = n_\ell\}$ to $Y$, written $G_\ell(u)$. If $K$ is uniquely readable, there is exactly one function $F : K \to Y$ with $F(b) = h(b)$ for $b \in B$ and $F(o_\ell(s)) = G_\ell(s^F)$ for all $\ell \in \Lambda$ and $s \in K^*$ of length $n_\ell$.

1. (Uniqueness without unique readability) Even if $K$ is not uniquely readable, two functions $F, F' : K \to Y$ satisfying both equations are equal.
2. (Values only) If $H$ is a function from $\{(\ell, v) \in \Lambda \times Y^* : \operatorname{len}(v) = n_\ell\}$ to $Y$, written $H_\ell(v)$, and $K$ is uniquely readable, there is exactly one $F : K \to Y$ with $F = h$ on $B$ and $F(o_\ell(s)) = H_\ell(F \circ s)$.
3. (Recursion on the natural numbers) For $X = \mathbb{Z}$, $B = \{1\}$ and the single one-place operation sending $\langle x \rangle$ to $x + 1$, we get $K = \mathbb{N}$, $K$ is uniquely readable, and the theorem gives functions of the same form as in the recursion theorem.
:::

## 직관

$K$의 원소는 $B$에서 출발해 연산을 거듭 적용해서 얻습니다. $F$를 정의하는 등식은 "출발점에서는 $h$로, 연산의 결과에서는 재료와 재료의 값으로부터 $G$로 값을 정한다"는 것입니다. 이 등식이 함수를 정하려면 $K$의 원소 하나를 만드는 방법이 하나뿐이어야 합니다. 출발점을 연산으로도 만들 수 있으면 $h$가 주는 값과 $G$가 주는 값이 부딪칠 수 있고(조건 (a)), 같은 원소를 서로 다른 연산이나 서로 다른 재료로 만들 수 있으면 $G$가 주는 두 값이 부딪칠 수 있습니다(조건 (b)). 유일하게 읽힌다는 것은 이런 부딪침이 없다는 것입니다.

증명에서는 $F$를 짝 $(x, F(x))$의 집합으로 보고, 이 짝들을 원소와 값을 함께 만드는 연산에 대한 닫힘으로 만듭니다. 그 닫힘이 함수라는 것, 곧 모든 $x$에 값이 정확히 하나 붙는다는 것을 귀납 원리로 보이는데, "하나 이상"에는 닫힘이라는 것이, "하나 이하"에는 유일하게 읽힌다는 것이 쓰입니다.

## 증명

:::idea
$B$의 원소와 $h$의 값의 짝에서 출발해 "원소에는 $o_\ell$, 값에는 $G_\ell$"을 함께 적용하는 연산에 대한 닫힘 $\Gamma \subseteq X \times Y$를 잡으면, $\Gamma$ 자신이 구하는 함수이다.
:::

:::hint
$\Gamma$의 원소의 첫째 성분이 $K$에 든다는 것, $K$의 원소마다 $\Gamma$에 짝이 있다는 것, 짝이 하나뿐이라는 것을 차례로 [[closure-under-operations|닫힘]]의 (3), (4), (5)로 보인다. 마지막에 유일하게 읽힌다는 조건이 쓰인다.
:::

:::proof
닫힘의 (1)–(5)와 (7)은 [[closure-under-operations|규칙에 대해 닫힌 가장 작은 부분집합]]의 것이다. $S \subseteq X$이면 기호열의 (9)에 의해 $S^*$는 나오는 기호가 모두 $S$의 원소인 $X$ 위의 기호열 전체이다.

**유일성 ((1)).** $F$와 $F'$이 두 등식을 만족한다고 하고 $T = \{x \in K : F(x) = F'(x)\}$로 둔다. 닫힘의 (4)의 두 조건을 확인한다. (a) $b \in B$이면 $F(b) = h(b) = F'(b)$이다. (b) $(s, y) \in R_o$이고 $s \in (K \cap T)^*$라 하자. $R_o$의 정의에 의해 어떤 $\ell$에서 $\operatorname{len}(s) = n_\ell$, $y = o_\ell(s)$이다. $s$의 모든 항 $s(i)$에서 $F(s(i)) = F'(s(i))$이므로 $s^F = s^{F'}$이고, $F(y) = G_\ell(s^F) = G_\ell(s^{F'}) = F'(y)$이다. 또 $s \in K^*$이므로 $y \in K$이고, 그래서 $y \in T$이다. 닫힘의 (4)에 의해 $K \subseteq T$이므로 $F = F'$이다.

**존재.** $K$가 유일하게 읽힌다고 하자. $X \times Y$ 위의 연산의 족을 같은 $\Lambda$, $n_\ell$과
$$
\tilde{o}_\ell(u) = \bigl(o_\ell(\operatorname{fst}(u)),\ G_\ell(u)\bigr)
$$
로 정한다($u \in (X \times Y)^*$, $\operatorname{len}(u) = n_\ell$). $\operatorname{len}(\operatorname{fst}(u)) = \operatorname{len}(u)$이므로 $o_\ell(\operatorname{fst}(u))$는 정해져 있다. $B' = \{(b, h(b)) : b \in B\} \subseteq X \times Y$로 두고 $\Gamma = \operatorname{Clo}_{R_{\tilde{o}}}(B')$라 하자.

*주장 1. $(x, y) \in \Gamma$이면 $x \in K$이다.* $T_1 = \{(x, y) \in X \times Y : x \in K\}$로 둔다. $B' \subseteq T_1$이다. $u \in T_1^*$이고 $\operatorname{len}(u) = n_\ell$이면 $\operatorname{fst}(u) \in K^*$이고, $K$가 연산 $o$에 대해 닫혀 있으므로(닫힘의 (2), (7)) $o_\ell(\operatorname{fst}(u)) \in K$, 곧 $\tilde{o}_\ell(u) \in T_1$이다. 그래서 $T_1$은 연산 $\tilde{o}$에 대해 닫혀 있고, 닫힘의 (3)에 의해 $\Gamma \subseteq T_1$이다.

*주장 2. $x \in K$이면 $(x, y) \in \Gamma$인 $y \in Y$가 있다.* $T_2 = \{x \in X : (x, y) \in \Gamma \text{인 } y \in Y \text{가 있다}\}$로 두고 닫힘의 (4)의 두 조건을 확인한다. (a) $b \in B$이면 $(b, h(b)) \in B' \subseteq \Gamma$이다. (b) $(s, x) \in R_o$이고 $s \in (K \cap T_2)^*$라 하자. 어떤 $\ell$에서 $\operatorname{len}(s) = n_\ell = n$이고 $x = o_\ell(s)$이다. $0 \le k \le n$인 $k$에 대한 귀납법으로 "$\operatorname{fst}(u) = s|_k$인 $u \in \Gamma^*$가 있다"를 보인다. $k = 0$이면 $u = \varepsilon$이다. $k < n$에서 그런 $u$가 있으면, $s(k + 1) \in T_2$이므로 $(s(k + 1), y) \in \Gamma$인 $y$가 있고, $u \frown \langle (s(k + 1), y) \rangle$이 $k + 1$에서의 그런 기호열이다. $k = n$에서 얻은 $u$는 $\operatorname{fst}(u) = s$, $\operatorname{len}(u) = n_\ell$이고 $\Gamma$가 연산 $\tilde{o}$에 대해 닫혀 있으므로 $\tilde{o}_\ell(u) = (x, G_\ell(u)) \in \Gamma$이다. 그래서 $x \in T_2$이다. 닫힘의 (4)에 의해 $K \subseteq T_2$이다.

*주장 3. $x \in K$이고 $(x, y), (x, y') \in \Gamma$이면 $y = y'$이다.* 닫힘의 (5)를 $\Gamma$에 쓰면, $\Gamma$의 원소는 $B'$의 원소이거나, $u \in \Gamma^*$이고 $\operatorname{len}(u) = n_\ell$인 어떤 $\ell$, $u$로 $\tilde{o}_\ell(u)$이다. 뒤의 경우 주장 1에 의해 $\operatorname{fst}(u) \in K^*$이다. $T_3 = \{x \in X : (x, y), (x, y') \in \Gamma \text{이면 } y = y'\}$로 두고 닫힘의 (4)의 두 조건을 확인한다.
- (a) $b \in B$이고 $(b, y) \in \Gamma$라 하자. $(b, y) = \tilde{o}_\ell(u)$이면 $b = o_\ell(\operatorname{fst}(u))$이고 $\operatorname{fst}(u) \in K^*$이므로 유일하게 읽힌다는 조건 (a)에 어긋난다. 그래서 $(b, y) \in B'$이고, $B'$의 원소 가운데 첫째 성분이 $b$인 것은 $(b, h(b))$뿐이므로 $y = h(b)$이다. 따라서 $b \in T_3$이다.
- (b) $(s, x) \in R_o$이고 $s \in (K \cap T_3)^*$라 하자. 어떤 $\ell$에서 $\operatorname{len}(s) = n_\ell$이고 $x = o_\ell(s)$이다. $(x, y) \in \Gamma$라 하자. 조건 (a)에 의해 $x \notin B$이므로 $(x, y) \in B'$일 수 없고, 어떤 $\ell'$과 $u \in \Gamma^*$로 $(x, y) = \tilde{o}_{\ell'}(u)$이다. 그러면 $o_\ell(s) = x = o_{\ell'}(\operatorname{fst}(u))$이고 $s, \operatorname{fst}(u) \in K^*$이므로, 조건 (b)에 의해 $\ell' = \ell$이고 $\operatorname{fst}(u) = s$이다. 이제 $u(i) = (s(i), y_i) \in \Gamma$이고 $s(i) \in T_3$이므로, $y_i$는 $(s(i), z) \in \Gamma$인 $z$ 하나로 정해진다. 곧 $u$는 $\operatorname{fst}(u) = s$인 $\Gamma^*$의 원소로서 하나뿐인 기호열 $u_s$이고 $y = G_\ell(u_s)$이다. $(x, y')$도 $\Gamma$의 원소이면 같은 논법으로 $y' = G_\ell(u_s)$이므로 $y = y'$이다. 따라서 $x \in T_3$이다.

닫힘의 (4)에 의해 $K \subseteq T_3$이다.

*$\Gamma$가 구하는 함수이다.* 주장 1에 의해 $\Gamma \subseteq K \times Y$이고, 주장 2와 3에 의해 $K$의 모든 원소 $x$에 대해 $(x, y) \in \Gamma$인 $y$가 정확히 하나 있다. 그래서 [[function|함수]]의 정의에 의해 $F = \Gamma$는 $K$에서 $Y$로의 함수이다. $b \in B$이면 $(b, h(b)) \in \Gamma$이므로 $F(b) = h(b)$이다. $\ell \in \Lambda$, $s \in K^*$, $\operatorname{len}(s) = n_\ell$이면 $s^F$의 항 $(s(i), F(s(i)))$는 모두 $\Gamma$의 원소이므로 $s^F \in \Gamma^*$이고, $\Gamma$가 연산 $\tilde{o}$에 대해 닫혀 있으므로
$$
\tilde{o}_\ell(s^F) = \bigl(o_\ell(s),\ G_\ell(s^F)\bigr) \in \Gamma
$$
이다($\operatorname{fst}(s^F) = s$). 곧 $F(o_\ell(s)) = G_\ell(s^F)$이다. 유일성은 (1)이다.

**(2)** $(\ell, u) \in D'$에서 $G_\ell(u) = H_\ell(v_u)$로 둔다. 여기서 $v_u$는 $i$에서의 값이 $u(i)$의 둘째 성분인 $Y$ 위의 기호열이다. $G$는 $D'$에서 $Y$로의 함수이고 $v_{s^F} = F \circ s$이므로, 재귀 정리와 (1)을 이 $G$에 쓰면 된다.

**(3)** $K$는 $1$을 포함하고 연산 $o_\ell$에 대해 닫힌 $\mathbb{Z}$의 부분집합 가운데 가장 작다(닫힘의 (3), (7)). $\mathbb{N}$은 $1$을 포함하고 이 연산에 대해 닫혀 있으므로 $K \subseteq \mathbb{N}$이고, [[mathematical-induction|수학적 귀납법]]에 의해 모든 자연수가 $K$에 들므로 $K = \mathbb{N}$이다. $x \in \mathbb{N}$이면 $x + 1 \ge 2$이므로 $x + 1 \ne 1$이고(조건 (a)), $x + 1 = x' + 1$이면 $x = x'$이다(조건 (b)). $a$와 $g$가 주어지면 $h(1) = a$, $G_\ell(\langle (x, y) \rangle) = g(x, y)$($x \in \mathbb{N}$이 아닐 때는 $a$)로 두어 $F(1) = a$, $F(n + 1) = g(n, F(n))$을 얻는다.
:::

## 예시와 반례

:::example[짝수의 절반]
$X = \mathbb{Z}$, $B = \{0\}$, 한 자리 연산 하나 $o_\ell(\langle x \rangle) = x + 2$로 두면 $K$는 $0$ 이상인 짝수 전체입니다. $x + 2 = 0$인 $x \in K$가 없고 $x + 2 = x' + 2$이면 $x = x'$이므로 $K$는 유일하게 읽힙니다. $h(0) = 0$, $G_\ell(\langle (x, y) \rangle) = y + 1$로 두면 재귀 정리가 주는 $F$는 $F(0) = 0$, $F(x + 2) = F(x) + 1$이고, $F(2m) = m$입니다.
:::

:::counterexample[출발점으로 되돌아오는 연산]
$X = \mathbb{Z}$, $B = \{0\}$, 한 자리 연산 하나 $o_\ell(\langle x \rangle) = -x$로 두면 $K = \{0\}$입니다($\{0\}$이 이미 닫혀 있습니다). $o_\ell(\langle 0 \rangle) = 0 \in B$이므로 조건 (a)가 성립하지 않습니다. $h(0) = 0$, $G_\ell(\langle (x, y) \rangle) = y + 1$로 두면 두 등식은 $F(0) = 0$과 $F(0) = F(-0) = F(0) + 1$을 요구하므로 그런 $F$는 없습니다.
:::

:::counterexample[두 연산이 같은 값을 내는 경우]
$X = \mathbb{Z}$, $B = \{1\}$, $\Lambda = \{1, 2\}$, $n_1 = n_2 = 1$, $o_1(\langle x \rangle) = o_2(\langle x \rangle) = x + 1$로 두면 $K = \mathbb{N}$이고 조건 (a)는 성립하지만, $o_1(\langle 1 \rangle) = o_2(\langle 1 \rangle)$이므로 조건 (b)가 성립하지 않습니다. $G_1(\langle (x, y) \rangle) = 0$, $G_2(\langle (x, y) \rangle) = 1$로 두면 두 등식은 $F(2) = 0$과 $F(2) = 1$을 요구하므로 그런 $F$는 없습니다.
:::

## 확인 질문

:::check[유일하게 읽히지 않으면 그런 $F$는 늘 없는가?]
아닙니다. 반례 '두 연산이 같은 값을 내는 경우'에서 $G_1 = G_2$로 두면, 연산 하나일 때의 $F$가 두 등식을 모두 만족합니다. 유일하게 읽힌다는 것은 모든 $h$와 $G$에서 $F$가 있게 하는 충분조건입니다.
:::

:::check[반례 '출발점으로 되돌아오는 연산'에서 $G_\ell(\langle (x, y) \rangle) = y$로 두면 어떻게 되는가?]
두 등식은 $F(0) = h(0)$과 $F(0) = F(0)$이 되어 $F(0) = h(0)$인 $F$가 정확히 하나 있습니다. (1)에 의해 그런 $F$가 둘 있을 수는 없습니다.
:::
