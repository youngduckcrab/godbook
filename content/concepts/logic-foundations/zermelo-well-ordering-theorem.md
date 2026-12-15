---
title: 체르멜로의 정렬 정리
title_en: Zermelo's Well-Ordering Theorem
aliases: [정렬 정리, 체르멜로 정리, 선택함수가 있으면 정렬할 수 있다, well-ordering theorem, Zermelo's theorem]
kind: theorem
field: logic-foundations
msc: ["03E25"]
level: intro
proof: full
summary: "집합 X 에 선택함수 c 가 있으면 X 를 정렬할 수 있다는 것을, 하르톡스 정렬집합 H(X) 위에서 남은 원소에서 c 로 하나씩 꺼내는 초한 재귀로 증명한다. 각 원소가 '자기와 그 뒤의 원소 전체'에서 c 가 고른 원소인 정렬 순서는 하나뿐이고, 정렬 순서가 주는 선택함수에서 시작하면 그 정렬 순서로 돌아온다는 것도 보인다."
requires: [set, subset, power-set, cartesian-product, function, injective-surjective-bijective, inverse-function, recursion-theorem, family-of-sets, partial-order, bounds-in-a-partially-ordered-set, chain-and-initial-segment, order-preserving-map, well-ordered-set, comparison-of-well-ordered-sets, transfinite-recursion-theorem, well-orders-on-subsets, hartogs-theorem, choice-function, well-order-gives-choice-function]
sources:
  - ref: open-logic-project-text
    loc: "The Well-Ordering Problem 절, Theorem thmwochoice 의 증명의 오른쪽에서 왼쪽 방향, content/set-theory/choice/wellorderingproblem.tex:36–40, 48–76"
    checked: original
    note: "출처는 체르멜로가 선택 공리에서 정렬을, 정렬에서 선택 공리를 끌어냈다고 적고 ZF 에서 둘이 같다는 정리를 진술한다(36–40). 오른쪽에서 왼쪽 방향의 증명(48–76)은 집합 A 를 고정하고 𝒫(A) ∖ {∅} 의 선택함수 f 를 잡은 뒤, 서수 위의 초한 재귀로 g(0) = f(A), 그리고 A = g[α] 이면 멈추고 아니면 g(α) = f(A ∖ g[α]) 로 정한다(48–58). 출처의 f 는 이 항목의 'X 의 선택함수' c 이다. 이어서 f 가 선택함수이므로 g(α) ∉ g[α] 이고 그래서 g 가 단사임을 보이고(64–70), 멈추지 않는다면 모든 서수 α 에서 α ≺ 𝒫(A) ∖ {∅} 이 되어 하르톡스 보조정리에 어긋난다고 하며(72–73. 출처의 \\cardless 는 ≺ 이다, open-logic-config.sty:953), g 가 어떤 서수에서 A 로의 전단사이므로 그것으로 A 를 정렬한다고 끝낸다(75). 이 항목의 (1)은 같은 길을 서수 대신 정렬집합 H(X) 위에서 간 것이다. 멈추는 꼴의 재귀는 transfinite-recursion-theorem 의 (2)이고, 하르톡스 정리는 𝒫(X) − {∅} 이 아니라 X 자신에 쓴다. 출처의 'g(α) ∉ g[α]' 는 transfinite-recursion-theorem 의 (2)의 (iii)에 해당한다. 예 '원소 셋인 집합에서 꺼내기'는 출처의 g(0) = f(A), g(α) = f(A ∖ g[α]) 의 꺼내기를 원소 셋인 집합에서 따라간 것이다."
  - ref: sep-axiom-of-choice
    loc: "1. Origins and Chronology of the Axiom of Choice, sep-ac.txt:102–108, 198–201, 246–249; 4. Mathematical Applications of the Axiom of Choice, sep-ac.txt:577–581"
    checked: original
    note: "출처는 체르멜로가 선택 공리를 들여온 본래 목적이 '모든 집합은 정렬할 수 있다'는 칸토어 집합론의 원리를 세우는 것이었다고 적고(198–201), 연표의 1904/1908 항목에서 체르멜로가 선택 공리를 명시하고 그것으로 정렬 정리를 증명했다고 적는다(246–249). 4절은 'The Well-Ordering Theorem (Zermelo 1904, 1908). Every set can be well-ordered.' 을 선택 공리의 첫 응용으로 들고, 그 증명 뒤 둘이 같다는 것이 곧 알려졌다고 적는다(577–581). 이 사이트는 선택 공리를 받아들이지 않으므로 이 정리를 집합 하나에 대한 (1)의 꼴로 진술한다. 예 '유한집합에서는 가장 큰 원소를 주는 선택함수'의 가장 큰 원소를 주는 규칙은 출처가 실수의 쌍에서 큰 원소를 주는 함수를 선택함수의 예로 드는 것(102–108)과 같은 발상이다."
  - ref: sep-settheory-early
    loc: "3. Critical Period 절, sep-early.txt:700–703"
    checked: original
    note: "출처는 체르멜로가 선택 공리를 써서 모든 집합을 정렬할 수 있다는 증명을 1904년에 내놓았고, 이듬해 여러 나라의 수학자들이 선택 공리와 그 받아들일 만함을 논의했다고 적는다. '역사와 맥락'이 이 문단을 옮긴 것이다."
status: reviewed
review_note: "2026-12-15 자기 검토(docs/self-review.md)와 지휘자의 확인. 선택함수의 개수(3원소 24, 4원소 20736)와 정렬에서 온 것의 개수 재계산, OL·SEP 위치 대조."
added: 2026-12-15
---

:::statement
정렬 순서, 정렬할 수 있다는 것, 최소 원소 $\min E$는 [[well-ordered-set|정렬집합]]과 [[bounds-in-a-partially-ordered-set|부분순서집합의 상계와 최대·극대 원소]]의 것이고, "짧다"는 [[comparison-of-well-ordered-sets|정렬집합의 비교 정리]], $H(X)$와 그 위의 정렬 $\preceq_H$는 [[well-orders-on-subsets|부분집합 위의 정렬 전체]]와 [[hartogs-theorem|하르톡스 정리]]의 것이다. $X$의 선택함수는 [[choice-function|선택함수]]의 것이고, 정렬 순서 $\preceq$가 주는 선택함수 $c_{\preceq}$는 [[well-order-gives-choice-function|정렬할 수 있는 집합의 선택함수]]의 것이다. $X$ 위의 관계 $R$에 대하여 $(x, y) \in R$을 $x \mathrel{R} y$로도 쓴다.

$X$를 집합이라 하고 $c$를 $X$의 선택함수라 하자.

1. (체르멜로의 정렬 정리) $X$를 정렬할 수 있다. 곧 선택함수가 있는 집합은 정렬할 수 있다.
2. ($c$가 정하는 정렬 순서) $X$ 위의 정렬 순서 $R$로서
   $$
   \begin{gathered}
   \text{모든 } x \in X \text{에서} \\
   c\bigl(\{y \in X : x \mathrel{R} y\}\bigr) = x
   \end{gathered}
   $$
   인 것이 정확히 하나 있다. 이 $R$을 $c$**가 정하는 정렬 순서**라 한다. 정렬집합 $(X, R)$은 $(H(X), \preceq_H)$보다 짧다.
3. (정렬 순서에서 시작하면) $\preceq$가 $X$ 위의 정렬 순서이면 $c_{\preceq}$가 정하는 정렬 순서는 $\preceq$이다.
4. (선택함수로 돌아오면) $R$이 $c$가 정하는 정렬 순서이면, 모든 $x \in X$에서 $c$와 $c_R$는 $\{y \in X : x \mathrel{R} y\}$에서 같은 값 $x$를 갖는다. $c = c_R$인 것은 정확히 $c$가 $X$ 위의 어떤 정렬 순서가 주는 선택함수일 때이고, 그때 그 정렬 순서는 $R$이다.
:::

:::english
Let $X$ be a set and $c$ a choice function of $X$.

1. (Zermelo's well-ordering theorem) $X$ is well-orderable: every set that has a choice function can be well-ordered.
2. There is exactly one well-order $R$ on $X$ with $c(\{y \in X : x \mathrel{R} y\}) = x$ for every $x \in X$; it is called the well-order determined by $c$. The well-ordered set $(X, R)$ is shorter than $(H(X), \preceq_H)$.
3. If $\preceq$ is a well-order on $X$, the well-order determined by $c_{\preceq}$ is $\preceq$.
4. If $R$ is the well-order determined by $c$, then $c$ and $c_R$ agree on every set $\{y \in X : x \mathrel{R} y\}$. We have $c = c_R$ exactly when $c$ is the choice function given by some well-order on $X$, and that well-order is then $R$.
:::

## 직관

선택함수 $c$로 $X$의 원소를 한 줄로 세우는 방법은 이렇습니다. 맨 앞에 $c(X)$를 세우고, 그다음에는 아직 서지 않은 원소 전체에서 $c$가 고른 원소를 세우고, 이것을 남은 원소가 없을 때까지 되풀이합니다. 꺼내는 횟수를 자연수로 다 셀 수 있다는 보장이 없으므로, 되풀이의 차례로 정렬집합을 하나 정해 두고 그 위에서 [[transfinite-recursion-theorem|초한 재귀 정리]]의 (2)로 꺼냅니다. 차례로 쓸 정렬집합이 짧아서 원소를 다 꺼내기 전에 끝나면 안 되는데, $H(X)$는 $X$로 단사가 없으므로([[hartogs-theorem|하르톡스 정리]]의 (3)) 꺼내기가 $H(X)$의 어느 자리에서 반드시 멈추고, 그때 $X$의 원소가 모두 줄에 서 있습니다.

이렇게 세운 줄에서 원소 $x$가 꺼내질 때 남아 있던 원소들은 정확히 "$x$와 그 뒤에 설 원소들"입니다. (2)의 조건은 바로 이것, 곧 각 원소가 "자기와 자기 뒤의 원소 전체"에서 $c$가 고른 원소라는 것이고, 이 조건을 만족하는 줄은 하나뿐입니다. 줄을 정하는 데 쓰인 $c$의 값은 이런 "꼬리" 모양의 집합에서의 값뿐이므로, $c$가 다른 집합에서 무엇을 고르든 줄은 바뀌지 않습니다. (4)가 이것을 말합니다.

정리에 "선택함수가 있으면"이 붙어 있는 것이 이 사이트의 약속입니다. 정렬 순서를 만드는 데 $c$를 쓰는 곳은 재귀의 규칙 하나뿐이고, $H(X)$와 하르톡스 정리는 선택함수 없이 만들어집니다.

## 증명

:::idea
$W = H(X)$로 두고 [[transfinite-recursion-theorem|초한 재귀 정리]]의 (2)를 씁니다. 하르톡스 정리의 (3)에 의해 $W$에서 $X$로의 단사가 없으므로 꺼내기가 멈추고, 그 결과로 $X$의 정렬이 생깁니다. 유일성은, 조건을 만족하는 정렬 $Q$를 하르톡스 정리의 (2)로 $H(X)$의 앞부분과 맞대어 같은 재귀의 해를 하나 더 만든 뒤, 재귀의 해가 하나뿐이라는 것으로 보입니다.
:::

:::hint
(2)의 조건에서 $\{y \in X : x \mathrel{R} y\}$는 $X$에서 "$x$보다 엄격하게 앞에 있는 원소들"을 뺀 집합입니다. 재귀 정리의 (2)의 $R(a)$가 바로 "앞에서 꺼낸 원소들을 뺀 집합"이므로 두 집합을 맞대어 보세요.
:::

:::proof
아래에서 "재귀 (n)"은 [[transfinite-recursion-theorem|초한 재귀 정리]]의 번호, "하르톡스 (n)"은 [[hartogs-theorem|하르톡스 정리]]의 번호, "동형 (n)"은 [[order-preserving-map|순서를 지키는 함수와 순서동형]]의 번호이다. $X$ 위의 정렬 순서 $R$은 전순서이므로, $x, y \in X$에서 "$y \mathrel{R} x$이고 $y \ne x$"가 아닌 것은 정확히 $x \mathrel{R} y$일 때이다. 곧 다음 등식이 성립하고, 아래에서 이것을 (★)이라 부른다.

$$
\begin{aligned}
&X - \{y \in X : y \mathrel{R} x,\ y \ne x\} \\
&\quad = \{y \in X : x \mathrel{R} y\}
\end{aligned}
$$

**재귀의 준비.** $W = H(X)$, $\preceq = \preceq_H$로 두면 하르톡스 (1)에 의해 $(W, \preceq)$는 정렬집합이다. $c$는 $\mathscr{P}(X) - \{\emptyset\}$에서 $X$로의 함수이고 공집합이 아닌 모든 $E \subseteq X$에서 $c(E) \in E$이므로 재귀 (2)의 가정을 만족한다. 재귀 (2)의 함수 $F : W \to \mathscr{P}(X)$, 집합 $R(a)$ ($a \in W$), $D$, $e : D \to X$를 이 $W$와 $c$로 정한다. 하르톡스 (3)에 의해 $W$에서 $X$로의 단사가 없으므로, 재귀 (2)의 (v)에 의해 $D \ne W$이고 $a_0 = \min(W - D)$에 대하여 $D = W_{\prec a_0}$이며 $e : D \to X$는 전단사이고,

$$
\begin{aligned}
R_c = \{&(u, v) \in X \times X : \\
&e^{-1}(u) \preceq e^{-1}(v)\}
\end{aligned}
$$

는 $X$ 위의 정렬 순서이고 $e$는 $(D, \preceq)$에서 $(X, R_c)$로의 순서동형사상이다.

**1의 증명.** 위의 $R_c$가 $X$ 위의 정렬 순서이다.

**2의 증명.** *$R_c$가 조건을 만족한다.* $x \in X$라 하고 $a = e^{-1}(x) \in D$로 둔다. 재귀 (2)의 (i)에 의해 $D$는 $W$의 시작 마디이므로 $W_{\prec a} \subseteq D$이고, 재귀 (2)의 (ii)에 의해 $R(a) = X - e(W_{\prec a})$이다. $u \in X$이면 $e^{-1}(u) \in D$이므로, $u \in e(W_{\prec a})$인 것은 정확히 $e^{-1}(u) \prec a$일 때이고, $e$가 순서동형사상이므로 동형 (2)의 (c)에 의해 이것은 정확히 "$u \mathrel{R_c} x$이고 $u \ne x$"일 때이다. 따라서 (★)에 의해 $R(a) = \{y \in X : x \mathrel{R_c} y\}$이다. $a \in D$이므로 $e(a) = c(R(a))$이고 $e(a) = x$이므로

$$c\bigl(\{y \in X : x \mathrel{R_c} y\}\bigr) = x$$

이다.

*$(X, R_c)$는 $H(X)$보다 짧다.* $e$가 $(W_{\prec a_0}, \preceq)$에서 $(X, R_c)$로의 순서동형사상이므로 동형 (4)의 (iii)에 의해 $e^{-1}$은 $(X, R_c)$에서 $(H(X)_{\prec_H a_0}, \preceq_H)$로의 순서동형사상이다. "짧다"의 정의에 의해 $(X, R_c)$는 $(H(X), \preceq_H)$보다 짧다.

*유일성.* $Q$가 $X$ 위의 정렬 순서이고 모든 $x \in X$에서 $c(\{y \in X : x \mathrel{Q} y\}) = x$라 하자. $Q \subseteq X \times X$이므로 $p = (X, Q) \in \mathcal{W}(X)$이다. 하르톡스 (2)에 의해 함수 $\tau_p : X \to W$의 상은 $W_{\prec [p]}$이고, $\tau_p$는 $(X, Q)$에서 $(W_{\prec [p]}, \preceq)$로의 순서동형사상이다. 그 역함수를 $\sigma : W_{\prec [p]} \to X$라 하면 $\sigma$는 전단사이다. 함수 $F' : W \to \mathscr{P}(X)$를

$$
F'(a) =
\begin{cases}
\{\sigma(a)\} & a \prec [p] \text{일 때}, \\
\emptyset & [p] \preceq a \text{일 때}
\end{cases}
$$

로 정한다([[recursion-theorem|재귀 정리]]의 (1)로 함수가 된다. $\preceq$가 전순서이므로 두 경우 가운데 정확히 하나가 성립한다). $a \in W$마다

$$
\begin{aligned}
R'(a) = X - \bigcup \{&F'(b) : \\
&b \in W_{\prec a}\}
\end{aligned}
$$

로 두고, $F'$이 재귀 (2)의 규칙을 만족함을 보이자.

- $a \prec [p]$이면 $b \prec a$인 $b$는 $b \prec [p]$이므로 $F'(b) = \{\sigma(b)\}$이고, $\bigcup\{F'(b) : b \in W_{\prec a}\} = \{\sigma(b) : b \prec a\}$이다. $x = \sigma(a)$로 두면 $\tau_p(x) = a$이다. $y \in X$에 대하여 $y = \sigma(b)$인 $b \prec a$가 있는 것은 정확히 $\tau_p(y) \prec \tau_p(x)$일 때이고, 동형 (2)의 (c)에 의해 이것은 정확히 "$y \mathrel{Q} x$이고 $y \ne x$"일 때이다. 따라서 (★)에 의해 $R'(a) = \{y \in X : x \mathrel{Q} y\}$이다. 이 집합은 $x$를 원소로 가지므로 공집합이 아니고, $Q$에 대한 가정에 의해 $c(R'(a)) = x$이다. 곧 $F'(a) = \{x\} = \{c(R'(a))\}$이다.
- $[p] \preceq a$이면 모든 $b \prec [p]$에서 $b \prec a$이므로 $\bigcup\{F'(b) : b \in W_{\prec a}\}$는 $\{\sigma(b) : b \prec [p]\} = X$를 포함하고, 모든 $F'(b)$가 $X$의 부분집합이므로 $X$와 같다. 따라서 $R'(a) = \emptyset$이고 $F'(a) = \emptyset$이다.

재귀 (2)의 규칙을 만족하는 함수는 하나뿐이므로 $F' = F$이고, 모든 $a \in W$에서 $R'(a) = R(a)$이다. 재귀 (2)의 (ii)에 의해 $a \in D$이면 $F(a) = \{e(a)\} \ne \emptyset$이고 $a \notin D$이면 $F(a) = \emptyset$이다. 그러므로 $a \prec [p]$이면 $F(a) = \{\sigma(a)\}$에서 $a \in D$이고 $e(a) = \sigma(a)$이며, $[p] \preceq a$이면 $F(a) = \emptyset$에서 $a \notin D$이다. 곧 $D = W_{\prec [p]}$이고 $D$ 위에서 $e = \sigma$이다. 따라서 $e^{-1} = \tau_p$이고, $u, v \in X$에서 $u \mathrel{R_c} v$인 것은 정확히 $\tau_p(u) \preceq \tau_p(v)$일 때, 곧 ($\tau_p$가 순서동형사상이므로) $u \mathrel{Q} v$일 때이다. 따라서 $Q = R_c$이다.

**3의 증명.** $x \in X$이면 $T = \{y \in X : x \preceq y\}$는 $x$를 원소로 갖고 $x$는 $T$의 하계이므로 $x = \min T$이다. 곧 $c_{\preceq}(T) = x$이다. 그러므로 $\preceq$는 $c_{\preceq}$에 대한 (2)의 조건을 만족하는 정렬 순서이고, (2)의 유일성에 의해 $c_{\preceq}$가 정하는 정렬 순서는 $\preceq$이다.

**4의 증명.** $R$이 $c$가 정하는 정렬 순서이고 $x \in X$이면, (3)의 증명의 첫 문장을 $\preceq = R$로 쓰면 $c_R(\{y \in X : x \mathrel{R} y\}) = x$이고, (2)의 조건에 의해 $c(\{y \in X : x \mathrel{R} y\}) = x$이다.

$c = c_R$이면 $c$는 정렬 순서 $R$가 주는 선택함수이다. 거꾸로 $c = c_{\preceq}$인 $X$ 위의 정렬 순서 $\preceq$가 있으면, (3)에 의해 $c = c_{\preceq}$가 정하는 정렬 순서는 $\preceq$이고 이것이 $R$이므로 $\preceq = R$이며 $c = c_R$이다.
:::

## 예시와 반례

:::example[원소 셋인 집합에서 꺼내기]
$X = \{1, 2, 3\}$의 선택함수 $c$를 $c(X) = 1$, $c(\{1, 2\}) = 1$, $c(\{2, 3\}) = 2$, $c(\{1, 3\}) = 3$, 원소 하나인 집합에서는 그 원소로 정합시다. 꺼내기는 $c(X) = 1$, 남은 $\{2, 3\}$에서 $c(\{2, 3\}) = 2$, 남은 $\{3\}$에서 $3$의 차례이므로 $c$가 정하는 정렬 순서 $R$는 $1, 2, 3$의 차례입니다. 실제로 꼬리 $\{1, 2, 3\}$, $\{2, 3\}$, $\{3\}$에서 $c$의 값은 $1$, $2$, $3$입니다. 꼬리가 아닌 $\{1, 3\}$에서는 $c(\{1, 3\}) = 3$이지만 $c_R(\{1, 3\}) = 1$이므로 $c \ne c_R$이고, (4)에 의해 $c$는 어느 정렬 순서가 주는 선택함수도 아닙니다.
:::

:::example[유한집합에서는 가장 큰 원소를 주는 선택함수]
공집합이 아닌 $A \subseteq \mathbb{N}$이 [[finite-set|유한집합]]이면 $c(A)$를 $A$의 가장 큰 원소로, 유한집합이 아니면 $A$의 가장 작은 원소로 정합시다. 가장 큰 원소는 거꾸로 된 순서 $(\mathbb{N}, \ge)$([[partial-order|부분순서와 전순서]]의 (5)에 의해 전순서)에서의 최소 원소이므로([[bounds-in-a-partially-ordered-set|부분순서집합의 상계와 최대·극대 원소]]의 (1)) [[well-ordered-set|정렬집합]]의 (7)의 (iii)에 의해 있고, $c$는 $\mathbb{N}$의 선택함수입니다. 자연수 $x$의 꼬리 $\{y \in \mathbb{N} : x \le y\}$는 유한집합이 아닙니다(유한집합이라면 가장 큰 원소 $m$이 있는데 $m + 1$도 꼬리에 속합니다). 그래서 $c$는 꼬리에서 가장 작은 원소 $x$를 주고, $\le$가 (2)의 조건을 만족하므로 $c$가 정하는 정렬 순서는 보통의 순서 $\le$입니다. 그러나 $c(\{1, 2\}) = 2$이므로 $c$는 $c_{\le}$와 다릅니다.
:::

## 확인 질문

:::check[$X$가 유한집합이면 (1)은 새로운 것을 말하는가?]
말하지 않습니다. 원소가 $n$개인 $X$에는 전단사 $h : \{1, \dots, n\} \to X$가 있고, 그 역함수를 $X$에서 $\mathbb{N}$으로의 단사로 보면 [[well-ordered-set|정렬집합]]의 (5)의 (ii)로 $(\mathbb{N}, \le)$의 순서를 당겨 와 $X$를 정렬할 수 있습니다. 이때 선택함수는 쓰지 않습니다. 유한집합에서도 (2)는 새로운 것을 말합니다. 주어진 선택함수 $c$와 맞는 정렬 순서가 정확히 하나라는 것입니다.
:::

:::check[(2)의 정렬 순서를 정하는 데 $c$의 어떤 값이 쓰이는가?]
꼬리 $\{y \in X : x \mathrel{R} y\}$ 모양의 집합에서의 값뿐입니다. $X$의 원소가 $n$개이면 그런 집합은 $n$개이고, $c$를 다른 부분집합에서 어떻게 바꾸어도 (2)의 $R$은 그대로입니다. 위의 '원소 셋인 집합에서 꺼내기'에서 $c(\{1, 3\})$을 $1$로 바꾸면 $c = c_R$이 됩니다.
:::

## 역사와 맥락

스탠퍼드 철학 백과사전의 초기 집합론 항목은 체르멜로가 1904년에 선택 공리를 써서 모든 집합을 정렬할 수 있다는 증명을 내놓았고, 이듬해 독일, 프랑스, 이탈리아, 영국의 수학자들이 선택 공리와 그 받아들일 만함을 논의했다고 적습니다. 같은 백과사전의 선택 공리 항목은 체르멜로가 선택 공리를 들여온 본래 목적이 "모든 집합은 정렬할 수 있다"는 칸토어 집합론의 원리를 세우는 것이었다고 적습니다. 이 사이트는 선택 공리를 받아들이지 않으므로 이 정리를 "선택함수가 있는 집합은 정렬할 수 있다"는 집합 하나에 대한 꼴로 싣습니다.
