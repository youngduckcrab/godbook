---
title: 초한 재귀 정리
title_en: Transfinite Recursion Theorem
aliases: [초한 재귀, 정렬집합 위의 재귀, 초한 재귀적 정의, 근사 함수, transfinite recursion, definition by transfinite recursion, recursion on a well-ordered set]
kind: theorem
field: logic-foundations
msc: ["03E10"]
level: intro
proof: full
summary: "정렬집합 W 와 집합 Y 에 대하여, W 의 시작 마디 위의 부분함수마다 Y 의 원소를 주는 규칙 G 가 있으면 모든 a 에서 F(a) 가 a 보다 앞의 값들에 G 를 쓴 값인 함수 F : W → Y 가 정확히 하나 있다는 것을 분리 공리만으로 증명하고, 남은 원소가 없어지면 멈추는 꼴과 W = ℕ 에서 재귀 정리와 같다는 것을 진술한다."
requires: [set, subset, set-operations, cartesian-product, power-set, function, injective-surjective-bijective, image-and-preimage, adding-or-removing-an-element, family-of-sets, finite-set, recursion-theorem, partial-order, bounds-in-a-partially-ordered-set, chain-and-initial-segment, extension-order-on-partial-functions, well-ordered-set, transfinite-induction, initial-segments-of-well-ordered-sets]
sources:
  - ref: open-logic-project-text
    loc: "The Transfinite Recursion Theorem(s) 절, content/set-theory/spine/recursion.tex:13–16, 18–20 (α-approximation 의 정의), 22–49 (Lemma Bounded Recursion 과 증명), 88–125 (Theorem Simple Recursion 과 증명); Z and ZF: A Milestone 절, content/set-theory/spine/zf.tex:29–32"
    checked: original
    note: "출처는 서수 α 와 항(term) τ 에 대하여 정의역이 α 이고 모든 β ∈ α 에서 f(β) = τ(f|β) 인 함수를 α-approximation 이라 하고(recursion.tex:18–20), α-approximation 이 정확히 하나 있다는 Bounded Recursion 을 증명한다(22–49). 증명은 두 근사의 값이 공통 정의역에서 같다는 것을 초한 귀납으로 먼저 보이고(29–31), 존재는 서수에 대한 세 갈래의 귀납으로 보이며 극한 단계에서는 δ < γ 인 δ 마다의 δ-approximation g_δ 를 모아 합집합을 잡는다(42–46). 출처는 '초한 귀납과 치환 공리가 초한 재귀를 정당화한다'고 적고(13–16), 뒤에서 '초한 재귀의 증명에 치환 공리를 썼다'고 적는다(zf.tex:29–32). 이 항목은 서수 대신 정렬집합 W 와 고정된 집합 Y 를 두고, 근사 함수를 정의역이 W 의 시작 마디인 부분함수로 정해 근사 함수 전체를 Par(W, Y) 안의 분리로 한꺼번에 모은 뒤 그 합집합이 W 전체에서 정의됨을 보인다. 그래서 극한 단계를 따로 두지 않고 치환 공리를 쓰지 않는다. 근사가 공통 정의역에서 같다는 첫 단계는 출처와 같은 길이다. 출처의 Simple Recursion(88–125)은 공집합·다음 서수·극한 서수에서 값을 따로 주는 꼴을 정의역의 모양으로 경우를 나눈 항 ξ 로 바꾸어 얻는다(101–112). 이 항목의 (3)이 G 를 dom h 의 모양으로 나누어 정하는 것도 같은 발상이다."
  - ref: open-logic-project-text
    loc: "The Well-Ordering Problem 절, content/set-theory/choice/wellorderingproblem.tex:48–62"
    checked: original
    note: "출처는 선택함수 f 로 g(α) = f(A ∖ g[α]) 를 재귀로 정하고 A = g[α] 가 되면 'stop!' 한다는 약속을 쓰며, 이것이 줄여 쓴 것이라 하고 'A = g[α] 가 처음 되면 δ ≤ α 인 모든 δ 에서 g(δ) = A 로 둔다'고 적는다(55–62). 적힌 그대로의 'δ ≤ α' 는 이미 정한 앞의 값까지 A 로 바꾸는 말이 된다. 이 항목의 (2)는 값을 𝒫(X) 에 두어, 남은 집합이 공집합이 아니면 선택된 원소 하나의 한원소집합을, 공집합이면 ∅ 을 값으로 주는 것으로 '멈춤'을 나타낸다."
status: reviewed
review_note: "2026-12-15 자기 검토(docs/self-review.md)와 지휘자의 확인. OL 오식 세 곳 원문 대조, 짝수 꺼내기 예와 |𝒲(X)|·|H(X)| 재계산."
added: 2026-12-15
---

:::statement
$(W, \preceq)$를 [[well-ordered-set|정렬집합]]이라 하고 $\prec$를 엄격한 부분이라 하자. 시작 마디와 $W_{\prec a}$, $W_{\preceq a}$는 [[chain-and-initial-segment|사슬과 시작 마디]]의 것이고, $\operatorname{Seg}(W)$는 [[initial-segments-of-well-ordered-sets|정렬집합의 시작 마디]]의 것이다. 부분함수, 정의역 $\operatorname{dom} h$, $\operatorname{Par}(W, Y)$는 [[extension-order-on-partial-functions|부분함수의 확장 순서]]의 것이고, 함수의 제한 $F|_D$는 [[adding-or-removing-an-element|원소 하나를 더하거나 빼기]]의 것이다. $Y$를 집합이라 하고

$$
\begin{aligned}
&\operatorname{Par}_{\mathrm{seg}}(W, Y) \\
&\quad = \{h \in \operatorname{Par}(W, Y) : \\
&\qquad \operatorname{dom} h \in \operatorname{Seg}(W)\}
\end{aligned}
$$

으로 쓴다. 곧 $W$의 시작 마디에서 $Y$로의 함수 전체의 집합이다.

**초한 재귀 정리.** $G : \operatorname{Par}_{\mathrm{seg}}(W, Y) \to Y$가 함수이면, 함수 $F : W \to Y$로서

$$
\begin{gathered}
\text{모든 } a \in W \text{에서} \\
F(a) = G\bigl(F|_{W_{\prec a}}\bigr)
\end{gathered}
$$

인 것이 정확히 하나 있다. 이 $F$를 "$F(a) = G(F|_{W_{\prec a}})$로 **초한 재귀로 정의한**(defined by transfinite recursion) 함수"라 한다.

**근사 함수.** $S \in \operatorname{Seg}(W)$일 때 함수 $h : S \to Y$가 모든 $a \in S$에서 $h(a) = G(h|_{W_{\prec a}})$를 만족하면 $h$를 $S$ **위의 근사 함수**라 한다.

다음이 성립한다.

1. (근사 함수) 위의 $F$와 $S \in \operatorname{Seg}(W)$에 대하여 $F|_S$는 $S$ 위의 근사 함수이고, $S$ 위의 근사 함수는 $F|_S$ 하나뿐이다. 또 $h$와 $h'$이 각각 $S$, $S'$ 위의 근사 함수이면 모든 $a \in S \cap S'$에서 $h(a) = h'(a)$이다.
2. (멈추는 꼴) $X$를 집합이라 하고 $c : \mathscr{P}(X) - \{\emptyset\} \to X$를 공집합이 아닌 모든 $E \subseteq X$에서 $c(E) \in E$인 함수라 하자. 그러면 함수 $F : W \to \mathscr{P}(X)$로서 모든 $a \in W$에서, 집합족의 합집합으로
   $$
   \begin{aligned}
   R(a) = X - \bigcup \{&F(b) : \\
   &b \in W_{\prec a}\}
   \end{aligned}
   $$
   이라 할 때 $R(a) \ne \emptyset$이면 $F(a) = \{c(R(a))\}$이고 $R(a) = \emptyset$이면 $F(a) = \emptyset$인 것이 정확히 하나 있다. 이 $F$에 대하여 $D = \{a \in W : R(a) \ne \emptyset\}$으로 두고 $e : D \to X$를 $e(a) = c(R(a))$로 정하면 다음이 성립한다.
   - (i) $a, b \in W$이고 $a \preceq b$이면 $R(b) \subseteq R(a)$이다. $D$는 $W$의 시작 마디이다.
   - (ii) $a \in D$이면 $F(a) = \{e(a)\}$이고 $e(a) \in R(a)$이며, $a \notin D$이면 $F(a) = \emptyset$이다. 모든 $a \in W$에서 $R(a) = X - e(D \cap W_{\prec a})$이다.
   - (iii) $e$는 단사이고, $a, b \in D$이며 $a \prec b$이면 $e(a) \notin R(b)$이다.
   - (iv) $D = W$이면 $e : W \to X$는 단사이다. $D \ne W$이면 $a_0 = \min(W - D)$가 있고 $D = W_{\prec a_0}$이며 $e : W_{\prec a_0} \to X$는 전단사이다.
   - (v) $W$에서 $X$로의 단사가 없으면 $D \ne W$이고, (iv)의 $a_0$에 대하여 $e : W_{\prec a_0} \to X$는 전단사이며, $X$를 정렬할 수 있다. 이때 $X$ 위의 관계 $\{(u, v) \in X \times X : e^{-1}(u) \preceq e^{-1}(v)\}$는 정렬 순서이고 $e$는 $(W_{\prec a_0}, \preceq)$에서 이 순서를 준 $X$로의 순서동형사상이다.
3. (자연수에서) $(W, \preceq) = (\mathbb{N}, \le)$라 하고 $Y$의 원소 $y_1$과 함수 $g : \mathbb{N} \times Y \to Y$가 주어졌다고 하자. $h \in \operatorname{Par}_{\mathrm{seg}}(\mathbb{N}, Y)$에 대하여, 어떤 자연수 $m$에서 $\operatorname{dom} h = \{1, \dots, m\}$이면 $G(h) = g(m, h(m))$, 그렇지 않으면(곧 $\operatorname{dom} h$가 $\emptyset$이거나 $\mathbb{N}$이면) $G(h) = y_1$로 두면 $G : \operatorname{Par}_{\mathrm{seg}}(\mathbb{N}, Y) \to Y$는 함수이다. 이 $G$로 초한 재귀로 정의한 함수 $F$는 [[recursion-theorem|재귀 정리]]의 $x(1) = y_1$, $x(n+1) = g(n, x(n))$으로 재귀적으로 정의한 함수 $x : \mathbb{N} \to Y$와 같다.
:::

:::english
Let $(W, \preceq)$ be a well-ordered set with strict part $\prec$. Initial segments, $W_{\prec a}$ and $W_{\preceq a}$ are as for chains and initial segments, $\operatorname{Seg}(W)$ is the set of initial segments of $W$, partial functions, $\operatorname{dom} h$ and $\operatorname{Par}(W, Y)$ are as for the extension order, and $F|_D$ is the restriction. For a set $Y$, write $\operatorname{Par}_{\mathrm{seg}}(W, Y)$ for the set of $h \in \operatorname{Par}(W, Y)$ with $\operatorname{dom} h \in \operatorname{Seg}(W)$, that is, the functions from initial segments of $W$ to $Y$.

**Transfinite recursion theorem.** If $G : \operatorname{Par}_{\mathrm{seg}}(W, Y) \to Y$ is a function, then there is exactly one function $F : W \to Y$ such that $F(a) = G(F|_{W_{\prec a}})$ for every $a \in W$. This $F$ is called the function defined by transfinite recursion by $F(a) = G(F|_{W_{\prec a}})$.

**Approximations.** For $S \in \operatorname{Seg}(W)$, a function $h : S \to Y$ is an approximation on $S$ if $h(a) = G(h|_{W_{\prec a}})$ for every $a \in S$.

The following hold.

1. (Approximations) For the $F$ above and $S \in \operatorname{Seg}(W)$, $F|_S$ is an approximation on $S$, and it is the only one. If $h$ and $h'$ are approximations on $S$ and $S'$, then $h(a) = h'(a)$ for every $a \in S \cap S'$.
2. (Stopping form) Let $X$ be a set and $c : \mathscr{P}(X) - \{\emptyset\} \to X$ a function with $c(E) \in E$ for every nonempty $E \subseteq X$. There is exactly one function $F : W \to \mathscr{P}(X)$ such that for every $a \in W$, with $R(a) = X - \bigcup \{F(b) : b \in W_{\prec a}\}$, we have $F(a) = \{c(R(a))\}$ if $R(a) \ne \emptyset$ and $F(a) = \emptyset$ if $R(a) = \emptyset$. Let $D = \{a \in W : R(a) \ne \emptyset\}$ and $e : D \to X$, $e(a) = c(R(a))$.
   - (i) If $a \preceq b$ then $R(b) \subseteq R(a)$. $D$ is an initial segment of $W$.
   - (ii) For $a \in D$, $F(a) = \{e(a)\}$ and $e(a) \in R(a)$; for $a \notin D$, $F(a) = \emptyset$. For every $a \in W$, $R(a) = X - e(D \cap W_{\prec a})$.
   - (iii) $e$ is injective, and if $a, b \in D$ with $a \prec b$ then $e(a) \notin R(b)$.
   - (iv) If $D = W$ then $e : W \to X$ is injective. If $D \ne W$ then $a_0 = \min(W - D)$ exists, $D = W_{\prec a_0}$, and $e : W_{\prec a_0} \to X$ is a bijection.
   - (v) If there is no injection from $W$ to $X$, then $D \ne W$, $e : W_{\prec a_0} \to X$ is a bijection, and $X$ can be well-ordered: $\{(u, v) \in X \times X : e^{-1}(u) \preceq e^{-1}(v)\}$ is a well-order on $X$ and $e$ is an order isomorphism from $(W_{\prec a_0}, \preceq)$ onto $X$ with this order.
3. (On the natural numbers) Let $(W, \preceq) = (\mathbb{N}, \le)$, $y_1 \in Y$ and $g : \mathbb{N} \times Y \to Y$. For $h \in \operatorname{Par}_{\mathrm{seg}}(\mathbb{N}, Y)$ put $G(h) = g(m, h(m))$ if $\operatorname{dom} h = \{1, \dots, m\}$ for some natural number $m$, and $G(h) = y_1$ otherwise (that is, if $\operatorname{dom} h$ is $\emptyset$ or $\mathbb{N}$). Then $G$ is a function, and the function $F$ defined by transfinite recursion from $G$ equals the function $x : \mathbb{N} \to Y$ defined recursively by $x(1) = y_1$, $x(n+1) = g(n, x(n))$ in the recursion theorem.
:::

## 직관

재귀 정리는 $x(1)$을 정하고, $x(n)$에서 $x(n+1)$을 정하는 규칙을 주면 수열 전체가 정해진다는 것이었습니다. 정렬집합에는 "바로 앞 원소"가 없는 원소, 곧 극한 원소가 있을 수 있고, 그런 원소에서는 "바로 앞 값 하나에서 다음 값을 정한다"는 규칙이 값을 정하지 못합니다. 그래서 $a$에서의 값을 $a$보다 앞의 **값 전체**, 곧 함수 $F|_{W_{\prec a}}$에서 정합니다. 규칙 $G$는 그런 앞부분 함수마다 값을 하나 주는 함수입니다.

증명은 $F$를 한 번에 만들지 않고, 시작 마디 위에서만 규칙을 지키는 함수, 곧 근사 함수를 모두 모읍니다. 두 근사 함수는 겹치는 곳에서 같은 값을 가지므로(초한 귀납) 근사 함수 전체를 합집합으로 붙일 수 있고, 그 합집합도 근사 함수입니다. 그 정의역이 $W$ 전체가 아니라면 정의역 바로 뒤의 원소 하나에 $G$의 값을 붙여 더 큰 근사 함수를 만들 수 있는데, 이것은 "모든 근사 함수의 합집합"보다 크므로 모순입니다. 근사 함수 전체는 $\operatorname{Par}(W, Y)$의 부분집합으로 조건 하나로 정해지므로 분리 공리로 충분합니다.

(2)는 집합 $X$의 원소를 $W$의 순서대로 하나씩 꺼내는 일입니다. $a$ 차례에 아직 꺼내지 않은 원소들 $R(a)$가 남아 있으면 그 가운데 $c$가 가리키는 원소를 꺼내고, 남은 것이 없으면 아무것도 꺼내지 않습니다. 값이 $X$의 원소가 아니라 원소 하나의 집합이나 $\emptyset$인 것은 "멈췄다"를 함수의 값으로 나타내려는 것입니다. 꺼낸 원소는 서로 다르므로, $W$가 $X$에 단사로 들어가지 못할 만큼 길면 꺼내는 일이 $W$ 안에서 끝나고 $X$의 원소가 모두 $W$의 앞부분에 하나씩 대응합니다.

## 증명

:::idea
겹치는 곳에서 두 근사 함수가 같다는 것을 가장 작은 반례가 없다는 것으로 보이고, 근사 함수 전체의 합집합 $F_0$이 다시 근사 함수임을 봅니다. $\operatorname{dom} F_0$가 $W$의 진부분 시작 마디 $W_{\prec a}$이면 $F_0 \cup \{(a, G(F_0))\}$가 근사 함수가 되어 $a \in \operatorname{dom} F_0$이 되므로 모순입니다.
:::

:::hint
$S$, $S'$ 위의 근사 함수 $h$, $h'$에 대하여 $E = \{a \in W : a \notin S \cap S' \text{ 이거나 } h(a) = h'(a)\}$가 [[transfinite-induction|초한 귀납법]]의 (1)의 조건을 만족하는지 보세요. $W_{\prec a} \subseteq E$이고 $a \in S \cap S'$이면 $h|_{W_{\prec a}}$와 $h'|_{W_{\prec a}}$는 어떤 관계일까요?
:::

:::proof
아래에서 "사슬 (n)"은 [[chain-and-initial-segment|사슬과 시작 마디]]의 번호, "정렬 (n)"은 [[well-ordered-set|정렬집합]]의 번호, "귀납 (n)"은 [[transfinite-induction|초한 귀납법]]의 번호, "마디 (n)"은 [[initial-segments-of-well-ordered-sets|정렬집합의 시작 마디]]의 번호, "확장 (n)"은 [[extension-order-on-partial-functions|부분함수의 확장 순서]]의 번호이다.

**준비.** $S \in \operatorname{Seg}(W)$이고 $h : S \to Y$가 함수이며 $a \in S$이면, $x \prec a$인 $x \in W$는 $x \preceq a$이므로 시작 마디의 정의에 의해 $x \in S$이다. 따라서 $W_{\prec a} \subseteq S$이고, 사슬 (3)에 의해 $W_{\prec a} \in \operatorname{Seg}(W)$이며, 확장 (1)의 (ii)와 (iii)에 의해 $h|_{W_{\prec a}} \in \operatorname{Par}(W, Y)$이고 그 정의역은 $W_{\prec a}$이다. 곧 $h|_{W_{\prec a}} \in \operatorname{Par}_{\mathrm{seg}}(W, Y)$이므로 근사 함수의 정의의 $G(h|_{W_{\prec a}})$는 뜻이 있다. 함수 $F : W \to Y$에 대해서도 $S = W$로 같다.

**(1)의 마지막 문장(근사 함수는 겹치는 곳에서 같다).** $h$, $h'$이 각각 $S$, $S'$ 위의 근사 함수라 하고
$$
\begin{aligned}
E = \{&a \in W : a \notin S \cap S' \\
&\text{이거나 } h(a) = h'(a)\}
\end{aligned}
$$
로 두자. $a \in W$이고 $W_{\prec a} \subseteq E$라 하자. $a \notin S \cap S'$이면 $a \in E$이다. $a \in S \cap S'$이면 준비에 의해 $W_{\prec a} \subseteq S \cap S'$이고, $x \in W_{\prec a}$이면 $x \in E$이고 $x \in S \cap S'$이므로 $h(x) = h'(x)$이다. 두 함수 $h|_{W_{\prec a}}$와 $h'|_{W_{\prec a}}$는 정의역이 같고 값이 모두 같으므로 같다. 따라서
$$
\begin{aligned}
h(a) &= G\bigl(h|_{W_{\prec a}}\bigr) \\
&= G\bigl(h'|_{W_{\prec a}}\bigr) = h'(a)
\end{aligned}
$$
이고 $a \in E$이다. 귀납 (1)에 의해 $E = W$이고, 모든 $a \in S \cap S'$에서 $h(a) = h'(a)$이다.

**정리의 존재.** 근사 함수 전체를 $\operatorname{Par}(W, Y)$ 안의 조건으로
$$
\begin{aligned}
\mathcal{T} = \{&h \in \operatorname{Par}_{\mathrm{seg}}(W, Y) : \\
&h \text{는 } \operatorname{dom} h \text{ 위의 근사 함수}\}
\end{aligned}
$$
로 정한다. 확장 (1)의 (ii)에 의해 $S \in \operatorname{Seg}(W)$ 위의 근사 함수는 모두 $\mathcal{T}$에 속한다. 앞 문단에 의해 $\mathcal{T}$의 어느 두 원소도 서로 맞으므로, 확장 (5)에 의해 $F_0 = \bigcup \mathcal{T}$는 $\operatorname{Par}(W, Y)$에 속하고
$$
\begin{aligned}
\operatorname{dom} F_0 = \bigcup \{&\operatorname{dom} h : \\
&h \in \mathcal{T}\}
\end{aligned}
$$
이며, $h \in \mathcal{T}$이고 $x \in \operatorname{dom} h$이면 $F_0(x) = h(x)$이다. $\operatorname{dom} h$들은 모두 $W$의 시작 마디이므로 사슬 (5)에 의해 $\operatorname{dom} F_0$는 $W$의 시작 마디이다.

*$F_0 \in \mathcal{T}$이다.* $a \in \operatorname{dom} F_0$이면 $a \in \operatorname{dom} h$인 $h \in \mathcal{T}$가 있다. 준비에 의해 $W_{\prec a} \subseteq \operatorname{dom} h$이므로 $W_{\prec a}$의 모든 $x$에서 $F_0(x) = h(x)$이고, $F_0|_{W_{\prec a}} = h|_{W_{\prec a}}$이다. 따라서 $F_0(a) = h(a) = G(h|_{W_{\prec a}}) = G(F_0|_{W_{\prec a}})$이다.

*$\operatorname{dom} F_0 = W$이다.* 아니라고 하자. $\operatorname{dom} F_0$는 $W$의 진부분 시작 마디이므로 마디 (1)에 의해 $a = \min(W - \operatorname{dom} F_0)$가 있고 $\operatorname{dom} F_0 = W_{\prec a}$이다. $F_0 \in \operatorname{Par}_{\mathrm{seg}}(W, Y)$이므로 $y = G(F_0)$가 정해진다. $\{(a, y)\}$는 정의역이 $\{a\}$인 부분함수이고 $a \notin \operatorname{dom} F_0$이므로 $F_0$와 서로 맞는다. 확장 (4)의 (i)에 의해 $h^{+} = F_0 \cup \{(a, y)\}$는 $\operatorname{Par}(W, Y)$에 속하고, 마디 (5)에 의해
$$
\operatorname{dom} h^{+} = W_{\prec a} \cup \{a\} = W_{\preceq a}
$$
이며, 사슬 (3)에 의해 이것은 $W$의 시작 마디이다. $h^{+}$가 근사 함수임을 보이자. $x \in W_{\prec a}$이면 준비에 의해 $W_{\prec x} \subseteq W_{\prec a}$이므로 $h^{+}|_{W_{\prec x}} = F_0|_{W_{\prec x}}$이고 $h^{+}(x) = F_0(x) = G(F_0|_{W_{\prec x}}) = G(h^{+}|_{W_{\prec x}})$이다. $x = a$이면 $h^{+}|_{W_{\prec a}} = F_0$이므로 $h^{+}(a) = y = G(h^{+}|_{W_{\prec a}})$이다. 따라서 $h^{+} \in \mathcal{T}$이고 $h^{+} \subseteq \bigcup \mathcal{T} = F_0$이므로 $a \in \operatorname{dom} F_0 = W_{\prec a}$인데, 이는 사슬 (3)의 $a \notin W_{\prec a}$에 어긋난다.

확장 (1)의 (ii)에 의해 정의역이 $W$인 부분함수 $F = F_0$는 $W$에서 $Y$로의 함수이고, $F_0 \in \mathcal{T}$이므로 모든 $a \in W$에서 $F(a) = G(F|_{W_{\prec a}})$이다.

**정리의 유일성과 (1).** $F$, $F'$이 둘 다 정리의 조건을 만족하면 둘은 $W$ 위의 근사 함수이므로, (1)의 마지막 문장에 의해 모든 $a \in W$에서 $F(a) = F'(a)$이고 $F = F'$이다. $S \in \operatorname{Seg}(W)$이면 준비에 의해 $a \in S$에서 $W_{\prec a} \subseteq S$이므로 $(F|_S)|_{W_{\prec a}} = F|_{W_{\prec a}}$이고 $F|_S(a) = F(a) = G((F|_S)|_{W_{\prec a}})$이다. 곧 $F|_S$는 $S$ 위의 근사 함수이다. $h$가 $S$ 위의 근사 함수이면 (1)의 마지막 문장을 $h$와 $F$에 쓰면 모든 $a \in S$에서 $h(a) = F(a)$이므로 $h = F|_S$이다.

**2의 증명.** $h \in \operatorname{Par}_{\mathrm{seg}}(W, \mathscr{P}(X))$에 대하여 $\{h(b) : b \in \operatorname{dom} h\}$는 $X$의 부분집합들의 [[family-of-sets|집합족]]이므로
$$
\begin{aligned}
r(h) = X - \bigcup \{&h(b) : \\
&b \in \operatorname{dom} h\}
\end{aligned}
$$
가 정해진다. $r(h) \ne \emptyset$이면 $G(h) = \{c(r(h))\}$, $r(h) = \emptyset$이면 $G(h) = \emptyset$으로 두면, 값이 식으로 정해지므로 [[recursion-theorem|재귀 정리]]의 (1)에 의해 $G : \operatorname{Par}_{\mathrm{seg}}(W, \mathscr{P}(X)) \to \mathscr{P}(X)$는 함수이다. $F : W \to \mathscr{P}(X)$가 함수이면 $r(F|_{W_{\prec a}}) = R(a)$이므로, (2)의 조건은 정확히 모든 $a$에서 $F(a) = G(F|_{W_{\prec a}})$라는 것이다. 따라서 정리에 의해 그런 $F$가 정확히 하나 있다.

(i) $a \preceq b$이면 $W_{\prec a} \subseteq W_{\prec b}$이므로 $\bigcup \{F(x) : x \in W_{\prec a}\} \subseteq \bigcup \{F(x) : x \in W_{\prec b}\}$이고 $R(b) \subseteq R(a)$이다. $b \in D$이고 $a \in W$, $a \preceq b$이면 $\emptyset \ne R(b) \subseteq R(a)$이므로 $a \in D$이다. 따라서 $D$는 $W$의 시작 마디이다.

(ii) 앞의 두 문장은 $F$의 정의와 $c(R(a)) \in R(a)$이다. $x \in W$이면 $F(x)$는 $x \in D$일 때 $\{e(x)\}$, 아닐 때 $\emptyset$이므로 $\bigcup \{F(x) : x \in W_{\prec a}\} = e(D \cap W_{\prec a})$이고, $R(a) = X - e(D \cap W_{\prec a})$이다.

(iii) $a, b \in D$이고 $a \prec b$이면 $e(a) \in e(D \cap W_{\prec b})$이므로 (ii)에 의해 $e(a) \notin R(b)$이고, $e(b) \in R(b)$이므로 $e(a) \ne e(b)$이다. $\preceq$는 전순서이므로 $D$의 서로 다른 두 원소는 한쪽이 다른 쪽보다 엄격하게 작고, 따라서 $e$는 단사이다.

(iv) $D = W$이면 (iii)이다. $D \ne W$이면 (i)과 마디 (1)에 의해 $a_0 = \min(W - D)$가 있고 $D = W_{\prec a_0}$이다. $a_0 \notin D$이므로 $R(a_0) = \emptyset$이고, (ii)에 의해 $X = e(D \cap W_{\prec a_0}) = e(W_{\prec a_0})$이다. 따라서 $e : W_{\prec a_0} \to X$는 전사이고 (iii)에 의해 단사이다.

(v) $D = W$이면 (iv)에 의해 $W$에서 $X$로의 단사가 있으므로 $D \ne W$이다. 마디 (4)에 의해 $(W_{\prec a_0}, \preceq)$는 정렬집합이고, $e : W_{\prec a_0} \to X$는 단사이며 상이 $X$이므로, 정렬 (5)의 (iii)을 $(W_{\prec a_0}, \preceq)$와 $g = e$에 쓰면 나머지가 나온다.

**3의 증명.** $h \in \operatorname{Par}_{\mathrm{seg}}(\mathbb{N}, Y)$이면 마디 (1)과 정렬 (7)의 (i)에 의해 $\operatorname{dom} h$는 $\mathbb{N}$이거나 어떤 자연수 $n$에 대한 $\mathbb{N}_{< n} = \{1, \dots, n - 1\}$이고, 마디 (1)의 유일성에 의해 그 $n$은 하나뿐이다. 따라서 $\operatorname{dom} h = \{1, \dots, m\}$인 자연수 $m$은 있으면 하나뿐이고($m = n - 1$, $n \ge 2$), 그때 $m \in \operatorname{dom} h$이다. 그러므로 $G(h)$는 $h$마다 $Y$의 원소로 하나 정해지고, 재귀 정리의 (1)에 의해 $G$는 함수이다.

$F$를 이 $G$로 초한 재귀로 정의한 함수라 하자. $\mathbb{N}_{< 1} = \emptyset$이므로 $F(1) = G(F|_{\emptyset}) = G(\emptyset) = y_1$이다. 자연수 $n$에서 $\mathbb{N}_{< n+1} = \{1, \dots, n\}$이므로
$$
\begin{aligned}
F(n+1) &= G\bigl(F|_{\{1, \dots, n\}}\bigr) \\
&= g(n, F(n))
\end{aligned}
$$
이다. 따라서 $F$는 $F(1) = y_1$이고 모든 자연수 $n$에서 $F(n+1) = g(n, F(n))$인 함수 $\mathbb{N} \to Y$이고, 재귀 정리의 유일성에 의해 $F = x$이다.
:::

## 예시와 반례

:::example[원소마다 앞의 원소 전체]
$Y = \mathscr{P}(W)$로 두고 $G(h) = \operatorname{dom} h$로 정하면, 초한 재귀로 정의한 $F$는 모든 $a$에서 $F(a) = \operatorname{dom}(F|_{W_{\prec a}}) = W_{\prec a}$입니다. 곧 $F$는 [[initial-segments-of-well-ordered-sets|정렬집합의 시작 마디]]의 (3)의 (iv)의 $\sigma_W$를 $\mathscr{P}(W)$로 가는 함수로 본 것입니다. 이 $F$는 재귀 없이 $\{(a, W_{\prec a}) : a \in W\}$로 바로 정할 수도 있습니다. 규칙 $G$가 앞의 값들을 쓰지 않고 정의역만 쓰기 때문입니다.
:::

:::example[원소 셋인 정렬집합에서 꺼내기]
$W = \{1, 2, 3\}$에 $\le$를 주고, $X = \{p, q\}$이며 $c$를 $c(\{p\}) = p$, $c(\{q\}) = q$, $c(\{p, q\}) = q$로 정해 (2)를 써 봅시다. $R(1) = X$이므로 $F(1) = \{q\}$이고, $R(2) = X - \{q\} = \{p\}$이므로 $F(2) = \{p\}$이며, $R(3) = X - \{p, q\} = \emptyset$이므로 $F(3) = \emptyset$입니다. $D = \{1, 2\} = W_{< 3}$이고 $a_0 = 3$이며, $e(1) = q$, $e(2) = p$인 $e : \{1, 2\} \to X$는 전단사입니다. (2)의 (v)의 순서로 $X$는 $q$가 $p$보다 앞인 정렬집합이 됩니다.
:::

## 확인 질문

:::check[$W = \emptyset$이면 초한 재귀로 정의한 함수는 무엇인가?]
공집합에서 $Y$로의 함수는 공함수 $\emptyset$ 하나뿐이고, 조건 "모든 $a \in W$에서 …"는 확인할 $a$가 없어 저절로 성립합니다. 그래서 $F = \emptyset$입니다. 이때도 $G$는 $\operatorname{Par}_{\mathrm{seg}}(\emptyset, Y) = \{\emptyset\}$에서 $Y$로의 함수여야 하므로, $Y = \emptyset$이면 그런 $G$가 없어 정리의 가정이 성립하지 않습니다.
:::

:::check[$G$가 정의역이 $W$ 자신인 $h$에서 주는 값은 $F$에 영향을 주는가?]
주지 않습니다. $F(a)$를 정할 때 쓰는 것은 $G(F|_{W_{\prec a}})$이고, [[chain-and-initial-segment|사슬과 시작 마디]]의 (3)에 의해 $W_{\prec a}$는 늘 $W$의 진부분 시작 마디입니다. (3)에서 $\operatorname{dom} h = \mathbb{N}$일 때의 값을 아무렇게나 $y_1$로 둔 것도 이 때문입니다.
:::
