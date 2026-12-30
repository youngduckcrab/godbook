---
title: 서수의 거듭제곱
title_en: "Ordinal Exponentiation"
aliases: [유한한 받침을 갖는 함수의 정렬, ordinal exponentiation, ordinal power]
kind: definition
field: logic-foundations
msc: ["03E10"]
level: undergrad
proof: full
summary: "값이 최소 원소가 아닌 자리가 유한 개인 함수 전체에 마지막으로 다른 자리를 먼저 비교하는 순서를 주면 정렬집합이 된다는 것을 증명하고, 그 순서형으로 서수의 거듭제곱을 정하며, 다음 서수와 극한 서수에서의 재귀식과 2 의 ω 제곱이 ω 라는 것을 보인다."
requires: [ordinal-addition, ordinal-multiplication, self-pairing-set, order-type-in-a-hartogs-set, successor-limit-and-supremum-of-ordinals, finite-ordinals-and-omega, nested-hartogs-sets, well-orders-on-subsets, well-ordered-set, transfinite-induction, initial-segments-of-well-ordered-sets, order-preserving-map, finite-set, number-of-functions, counting-by-fibres, subset-of-finite-set, strictly-order-preserving-maps-on-well-ordered-sets, mathematical-induction]
sources:
  - ref: open-logic-project-text
    loc: "Ordinal Exponentiation 절, finfun 의 정의, ordexporecursion 과 절 끝의 문제, content/set-theory/ord-arithmetic/exponentiation.tex:11–57"
    checked: original
    note: "출처는 유한 개의 자리에서만 0 이 아닌 함수의 순서형이라는 정의를 소개하고(11–19) 재귀식을 정의로 삼으며(35–41), 두 정의가 같다는 것을 연습문제로 둔다(52–57). 출처의 finfun(α, β) 는 α 에서 β 로 가는 함수를 모은 것이고, 이 항목은 지수 쪽에서 밑 쪽으로 가는 함수를 쓴다. 출처의 극한 서수에서의 식을 밑이 0 일 때도 쓰면 0 의 ω 제곱이 1 이 되지만, 이 항목의 정의에서는 0 이다. 그래서 (5)의 (ii)에 밑이 0 이 아니라는 조건을 둔다. 출처는 재귀식 뒤에 2 의 ω 제곱이 ω 라는 것과 ω 의 제곱이 ω · ω 라는 것을 적으며(43–50), (6)과 겹친다."
  - ref: mathlib4-set-theory
    loc: "instPow, zero_opow, opow_zero, opow_add_one, opow_limit, opow_one, one_opow, opow_le_opow_right, SetTheory/Ordinal/Exponential.lean:34, 51, 55, 61, 71, 87, 91, 182; opow_natCast, SetTheory/Ordinal/Exponential.lean:120; natCast_opow_omega0, SetTheory/Ordinal/Principal.lean:461"
    checked: original
    note: "출처는 밑이 0 인 경우를 따로 두고 나머지를 재귀식으로 정한다. 밑이 0 일 때의 값은 이 항목과 같다. (3)의 둘째 문장이 opow_le_opow_right 에, (4)와 (5)가 나머지 정리들에 해당한다. (6)은 opow_natCast 와 natCast_opow_omega0 과 견줄 수 있다. 이 항목은 (1)을 시작 마디에 대한 초한 귀납법으로 증명한다."
status: reviewed
review_note: "2026-12-30 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-30
added: 2026-12-30
---

:::statement
$B^A$ 꼴의 함수 전체의 집합은 [[number-of-functions|함수의 개수와 멱집합의 원소의 개수]]의 것이고, 유한집합은 [[finite-set|유한집합과 원소의 개수]]의 것이다.

**유한한 받침을 갖는 함수.** $(A, \preceq_A)$와 $(B, \preceq_B)$를 [[well-ordered-set|정렬집합]]이라 하자. $A \ne \emptyset$이면 $0_A = \min A$로 쓰고, 함수 $f : B \to A$의 **받침**(support)을 $\operatorname{supp} f = \{b \in B : f(b) \ne 0_A\}$라 하며,
$$
\begin{aligned}
\operatorname{FS}(B, A) = \{&f \in A^B : \\
&\operatorname{supp} f \text{는 유한집합}\}
\end{aligned}
$$
로 쓴다. $A = \emptyset$이면 $\operatorname{FS}(B, \emptyset) = \emptyset^B$으로 정한다. 곧 $\operatorname{FS}(\emptyset, \emptyset) = \{\emptyset\}$이고, $B \ne \emptyset$이면 $\operatorname{FS}(B, \emptyset) = \emptyset$이다.

$f, g \in \operatorname{FS}(B, A)$가 다르면 $\{b \in B : f(b) \ne g(b)\}$는 공집합이 아닌 유한집합이므로 최대 원소 $d$를 갖는다. $f(d) \prec_A g(d)$일 때 $f \prec_{\mathrm{fs}} g$로 정하고, $f \prec_{\mathrm{fs}} g$이거나 $f = g$일 때 $f \preceq_{\mathrm{fs}} g$로 쓴다. 곧 값이 다른 자리 가운데 가장 뒤의 자리에서 비교한다.

**거듭제곱.** $X$를 [[self-pairing-set|짝지을 수 있는 집합]]이라 하자. $\operatorname{ot}_X$, $0$, $H(X)_{\prec \alpha}$는 [[order-type-in-a-hartogs-set|순서형과 서수]]의 것이다. $\alpha, \beta \in H(X)$일 때 **거듭제곱**(power)을
$$
\begin{aligned}
\alpha^\beta = \operatorname{ot}_X\bigl(&\operatorname{FS}(H(X)_{\prec \beta}, H(X)_{\prec \alpha}), \\
&\preceq_{\mathrm{fs}}\bigr)
\end{aligned}
$$
로 정한다. 오른쪽의 순서형이 정해진다는 것은 (1)과 (2)이다. $H(X)$의 원소에 붙은 지수는 늘 이 뜻이고, 함수 전체의 집합 $A^B$와 다르다. 거듭제곱을 곱보다 먼저 계산한다.

다음이 성립한다. 아래에서 $A$, $B$는 정렬집합이고, $\alpha, \beta, \gamma \in H(X)$이며, 합과 곱은 [[ordinal-addition|서수의 합]]과 [[ordinal-multiplication|서수의 곱]]의 것이다.

1. (정렬) $(\operatorname{FS}(B, A), \preceq_{\mathrm{fs}})$는 정렬집합이다. $A \ne \emptyset$이면 최소 원소는 모든 값이 $0_A$인 함수이다.
2. (어느 정렬로 만들어도 같다) $|A| \le |X|$이고 $|B| \le |X|$이면 $|\operatorname{FS}(B, A)| \le |X|$이고 $\operatorname{ot}_X(\operatorname{FS}(B, A), \preceq_{\mathrm{fs}}) = \operatorname{ot}_X(A)^{\operatorname{ot}_X(B)}$이다.
3. (받침이 앞부분에 있는 함수) $A \ne \emptyset$이고 $T$가 $B$의 시작 마디이면 $\{f \in \operatorname{FS}(B, A) : \operatorname{supp} f \subseteq T\}$는 $\operatorname{FS}(B, A)$의 시작 마디이고 $\operatorname{FS}(T, A)$와 순서동형이다. 따라서 $\alpha \ne 0$이고 $\gamma \preceq \beta$이면 $\alpha^\gamma \preceq \alpha^\beta$이다.
4. ($0$과 $1$) $\alpha^0 = 1$이고, 특히 $0^0 = 1$이다. $\beta \ne 0$이면 $0^\beta = 0$이다. $1^\beta = 1$이고 $\alpha^1 = \alpha$이다. $\alpha^\beta = 0$인 것은 정확히 $\alpha = 0$이고 $\beta \ne 0$일 때이다.
5. (재귀식)
   - (i) $\alpha^{\beta + 1} = \alpha^\beta \cdot \alpha$이다.
   - (ii) $\alpha \ne 0$이고 $\beta$가 극한 서수이면 $\alpha^\beta = \sup\{\alpha^\gamma : \gamma \in H(X),\ \gamma \prec \beta\}$이다.
6. (유한 서수와 $\omega$) $n$, $m$이 $0$ 이상인 정수이면 $(n_X)^{m_X} = (n^m)_X$이다. 오른쪽의 $n^m$은 [[number-of-functions|함수의 개수와 멱집합의 원소의 개수]]의 (3)의 정수의 거듭제곱이고 $n^0 = 1$이다. $n \ge 2$이면 $(n_X)^\omega = \omega$이다. $\omega^2 = \omega \cdot \omega$이다.
7. (집합을 키우기) $Y$도 짝지을 수 있는 집합이고 $|X| \le |Y|$이면, [[nested-hartogs-sets|집합을 키울 때의 서수]]의 $j = j_{X,Y}$에 대하여 $j(\alpha^\beta) = j(\alpha)^{j(\beta)}$이다.
8. (정렬에서 정렬로) $\mathcal{W}(X)$와 $[p]$는 [[well-orders-on-subsets|부분집합 위의 정렬 전체]]의 것이다. $A$가 공집합이 아닌 정렬집합이고 $|A| \le |X|$이면, 모든 $p \in \mathcal{W}(X)$에서 $[E(p)] = \operatorname{ot}_X(A)^{[p]}$인 함수 $E : \mathcal{W}(X) \to \mathcal{W}(X)$가 있다.
:::

:::english
Sets of all functions, written $B^A$, are as in the entry on the number of functions, and finite sets are as in the entry of that name.

Let $(A, \preceq_A)$ and $(B, \preceq_B)$ be well-ordered sets. If $A \ne \emptyset$, write $0_A = \min A$, call $\operatorname{supp} f = \{b \in B : f(b) \ne 0_A\}$ the **support** of a function $f : B \to A$, and put
$$
\begin{aligned}
\operatorname{FS}(B, A) = \{&f \in A^B : \\
&\operatorname{supp} f \text{ is finite}\}.
\end{aligned}
$$
If $A = \emptyset$, put $\operatorname{FS}(B, \emptyset) = \emptyset^B$. That is, $\operatorname{FS}(\emptyset, \emptyset) = \{\emptyset\}$, and $\operatorname{FS}(B, \emptyset) = \emptyset$ if $B \ne \emptyset$.

If $f, g \in \operatorname{FS}(B, A)$ are different, $\{b \in B : f(b) \ne g(b)\}$ is a non-empty finite set and so has a greatest element $d$. Put $f \prec_{\mathrm{fs}} g$ when $f(d) \prec_A g(d)$, and write $f \preceq_{\mathrm{fs}} g$ when $f \prec_{\mathrm{fs}} g$ or $f = g$. That is, functions are compared at the last place where their values differ.

Let $X$ be a self-pairing set, with $\operatorname{ot}_X$, $0$ and $H(X)_{\prec \alpha}$ as in the entry on order types and ordinals. For $\alpha, \beta \in H(X)$ the **power** is
$$
\begin{aligned}
\alpha^\beta = \operatorname{ot}_X\bigl(&\operatorname{FS}(H(X)_{\prec \beta}, H(X)_{\prec \alpha}), \\
&\preceq_{\mathrm{fs}}\bigr)
\end{aligned}
$$
That the order type on the right is defined is (1) and (2). An exponent on an element of $H(X)$ always has this meaning, which differs from the set $A^B$ of all functions. Powers are computed before products.

The following hold. Here $A$, $B$ are well-ordered sets, $\alpha, \beta, \gamma \in H(X)$, and sums and products are as in the entries on ordinal addition and ordinal multiplication.

1. (Well-order) $(\operatorname{FS}(B, A), \preceq_{\mathrm{fs}})$ is a well-ordered set. If $A \ne \emptyset$, its least element is the function all of whose values are $0_A$.
2. (Any representatives) If $|A| \le |X|$ and $|B| \le |X|$, then $|\operatorname{FS}(B, A)| \le |X|$ and $\operatorname{ot}_X(\operatorname{FS}(B, A), \preceq_{\mathrm{fs}}) = \operatorname{ot}_X(A)^{\operatorname{ot}_X(B)}$.
3. (Functions supported in an initial part) If $A \ne \emptyset$ and $T$ is an initial segment of $B$, then $\{f \in \operatorname{FS}(B, A) : \operatorname{supp} f \subseteq T\}$ is an initial segment of $\operatorname{FS}(B, A)$ and is order-isomorphic to $\operatorname{FS}(T, A)$. Hence $\alpha^\gamma \preceq \alpha^\beta$ if $\alpha \ne 0$ and $\gamma \preceq \beta$.
4. ($0$ and $1$) $\alpha^0 = 1$, and in particular $0^0 = 1$. If $\beta \ne 0$, then $0^\beta = 0$. Also $1^\beta = 1$ and $\alpha^1 = \alpha$. Moreover $\alpha^\beta = 0$ exactly when $\alpha = 0$ and $\beta \ne 0$.
5. (Recursion equations)
   - (i) $\alpha^{\beta + 1} = \alpha^\beta \cdot \alpha$.
   - (ii) If $\alpha \ne 0$ and $\beta$ is a limit ordinal, then $\alpha^\beta = \sup\{\alpha^\gamma : \gamma \in H(X),\ \gamma \prec \beta\}$.
6. (Finite ordinals and $\omega$) For integers $n, m \ge 0$, $(n_X)^{m_X} = (n^m)_X$, where $n^m$ on the right is the power of integers and $n^0 = 1$. If $n \ge 2$, then $(n_X)^\omega = \omega$. Moreover $\omega^2 = \omega \cdot \omega$.
7. (Enlarging the set) If $Y$ is also a self-pairing set with $|X| \le |Y|$, then for the map $j = j_{X,Y}$ of the entry on enlarging the set, $j(\alpha^\beta) = j(\alpha)^{j(\beta)}$.
8. (From well-orders to well-orders) Let $\mathcal{W}(X)$ and $[p]$ be as in the entry on well-orders on subsets. If $A$ is a non-empty well-ordered set with $|A| \le |X|$, there is a function $E : \mathcal{W}(X) \to \mathcal{W}(X)$ with $[E(p)] = \operatorname{ot}_X(A)^{[p]}$ for all $p \in \mathcal{W}(X)$.
:::

## 직관

십진법으로 적은 자연수를 떠올려 봅시다. 자리마다 $0$부터 $9$까지의 숫자가 있고, $0$이 아닌 숫자는 유한 개의 자리에만 있으며, 두 수를 비교할 때는 숫자가 다른 자리 가운데 가장 높은 자리를 봅니다. $\operatorname{FS}(B, A)$는 이 그림을 그대로 넓힌 것입니다. $B$의 원소가 자리이고 $A$의 원소가 숫자이며, 뒤의 자리일수록 높은 자리입니다. $\alpha^\beta$는 숫자가 $\alpha$만큼, 자리가 $\beta$만큼 있을 때 적을 수 있는 수를 크기순으로 세운 줄의 모양입니다.

$2^\omega$는 이진법으로 적은 자연수의 줄이므로 $\omega$입니다. 집합의 크기에서 $2$의 거듭제곱이 가리키는 함수 전체 $\{0, 1\}^{\mathbb{N}}$과는 다른 것입니다. 거기에는 $1$이 무한히 많은 자리에 나오는 함수도 들어 있습니다.

받침이 유한하다는 조건은 두 군데에서 쓰입니다. 다른 자리가 유한 개라 그 가운데 가장 뒤의 자리가 있고, 그래서 비교를 할 수 있습니다. 또 $\beta$가 극한 서수일 때 함수 하나의 받침은 $\beta$ 앞의 어느 자리에서 끝나므로, $\alpha^\beta$가 앞의 거듭제곱들의 상한이 됩니다.

## 증명

:::idea
(1)에서는 공집합이 아닌 $E$의 가장 작은 원소를 높은 자리부터 정해 갑니다. 가장 높은 자리가 가장 낮은 것들, 그 자리의 값이 가장 작은 것들로 좁힌 다음, 그 자리를 지우면 받침이 더 앞에 있는 함수들의 문제가 됩니다. 받침이 들어 있는 시작 마디에 대한 초한 귀납법으로 적습니다. 나머지는 함수를 앞부분과 뒷부분으로 나누는 순서동형사상에서 나옵니다.
:::

:::hint
(5)의 (i)에서는 $f$를 맨 뒤 자리의 값 $f(\beta)$와 나머지 자리로의 제한으로 나눕니다. 비교할 때 맨 뒤 자리를 먼저 보므로 사전식 순서가 됩니다.
:::

:::proof
"순서형 (n)"은 [[order-type-in-a-hartogs-set|순서형과 서수]], "상한 (n)"은 [[successor-limit-and-supremum-of-ordinals|다음 서수, 극한 서수, 상한]], "유한 (n)"은 [[finite-ordinals-and-omega|유한 서수와 ω]], "곱 (n)"은 [[ordinal-multiplication|서수의 곱]], "정렬 (n)"은 [[well-ordered-set|정렬집합]], "짝 (n)"은 [[self-pairing-set|짝지을 수 있는 집합]]의 번호이다. 전순서집합에서 정렬집합으로의 엄격하게 순서를 지키는 전사가 순서동형사상이라는 것은 [[order-preserving-map|순서를 지키는 함수와 순서동형]]의 (3)의 (ii)이고, 순서동형인 두 정렬집합의 순서형이 같다는 것은 순서형 (1)이다.

**정의의 확인.** $A \ne \emptyset$이고 $f, g \in \operatorname{FS}(B, A)$가 다르면 $\{b : f(b) \ne g(b)\}$는 공집합이 아니고 $U = \operatorname{supp} f \cup \operatorname{supp} g$에 들어 있다. $\operatorname{supp} f$의 원소를 $0$으로, $U$의 나머지 원소를 $1$로 보내는 함수 $U \to \{0, 1\}$에 [[counting-by-fibres|섬유로 나누어 세기]]의 (2)를 쓰면, 두 섬유가 유한집합 $\operatorname{supp} f$와 $\operatorname{supp} g$의 부분집합이므로 $U$는 유한집합이다([[subset-of-finite-set|유한집합의 부분집합]]의 (1)). 같은 까닭으로 $U$의 부분집합도 유한집합이다. 거꾸로 된 순서도 전순서이므로 정렬 (7)의 (iii)에 의해 전순서집합의 공집합이 아닌 유한 부분집합은 최대 원소를 갖는다. $A = \emptyset$이면 $\operatorname{FS}(B, \emptyset)$은 [[number-of-functions|함수의 개수와 멱집합의 원소의 개수]]의 (1)에 의해 원소가 많아야 하나이므로 다른 두 원소가 없다.

**1의 증명.** $A = \emptyset$이면 정렬 (3)이다. $A \ne \emptyset$이라 하고, 모든 값이 $0_A$인 함수를 $z$라 하자. 정렬 (2)의 (가)와 (나)를 $R = {\prec_{\mathrm{fs}}}$에 대하여 보인다. (가)는 $f \ne g$이면 가장 뒤의 다른 자리 $d$에서 $f(d) \prec_A g(d)$이거나 $g(d) \prec_A f(d)$라는 것이다.

(나)를 위하여 $B$의 시작 마디 $T$에 대한 다음 문장을 $P(T)$라 하자.

모든 $f \in E$에서 $\operatorname{supp} f \subseteq T$인 공집합이 아닌 모든 $E \subseteq \operatorname{FS}(B, A)$에, $f \prec_{\mathrm{fs}} m$인 $f \in E$가 없는 $m \in E$가 있다.

$P(B)$가 (나)이다. [[initial-segments-of-well-ordered-sets|정렬집합의 시작 마디]]의 (3)의 (i)에 의해 $B$의 시작 마디 전체는 포함 관계로 정렬집합이므로, [[transfinite-induction|초한 귀납법]]의 (1)에 의해 $T$에 들어가고 $T$와 다른 모든 시작 마디 $T'$에서 $P(T')$을 가정하고 $P(T)$를 보이면 된다. $E$를 $P(T)$의 집합이라 하자.

$z \in E$이면 $m = z$로 둔다. $f \prec_{\mathrm{fs}} z$이면 어떤 $d$에서 $f(d) \prec_A 0_A$인데 $0_A$는 최소 원소이므로 이런 $f$는 없다.

$z \notin E$라 하자. $f \in E$이면 $\operatorname{supp} f$는 공집합이 아닌 유한집합이므로 $b_f = \max \operatorname{supp} f$가 있다. 다음과 같이 둔다.
$$
\begin{aligned}
b &= \min\{b_f : f \in E\}, \\
c &= \min\{f(b) : f \in E,\ b_f = b\}, \\
E' &= \{f \in E : b_f = b,\ f(b) = c\}
\end{aligned}
$$
$E' \ne \emptyset$이고 $c \ne 0_A$이다. $f \in E'$에 대하여 $b$에서의 값만 $0_A$로 바꾼 함수를 $f^-$라 하면 $\operatorname{supp} f^- \subseteq B_{\prec b}$이다. $b \in T$이므로 $B_{\prec b}$는 $T$에 들어가고 $T$와 다른 시작 마디이다. $P(B_{\prec b})$에 의해 $\{f^- : f \in E'\}$에 그 가운데 어느 것도 $\prec_{\mathrm{fs}}$로 더 작지 않은 원소가 있다. 그것을 $m^-$로 갖는 $m \in E'$은 $b$에서의 값이 $c$이고 다른 자리의 값이 $m^-$와 같은 함수로 정해진다.

$f \in E$이고 $f \prec_{\mathrm{fs}} m$이라 가정하고, $f$와 $m$이 다른 가장 뒤의 자리를 $d$라 하자. $f(d) \prec_A m(d)$이므로 $m(d) \ne 0_A$이고 $d \in \operatorname{supp} m$, 따라서 $d \preceq_B b$이다. $b$보다 뒤의 자리에서 $f$의 값은 $m$의 값과 같아 $0_A$이다.

- $d \prec_B b$이면 $f(b) = m(b) = c$이므로 $b_f = b$이고 $f \in E'$이다. $f^-$와 $m^-$가 다른 가장 뒤의 자리도 $d$이므로 $f^- \prec_{\mathrm{fs}} m^-$가 되어 $m^-$를 잡은 것에 어긋난다.
- $d = b$이고 $f(b) \ne 0_A$이면 $b_f = b$이고 $f(b) \prec_A c$이므로 $c$를 잡은 것에 어긋난다.
- $d = b$이고 $f(b) = 0_A$이면 $\operatorname{supp} f \subseteq B_{\prec b}$이므로 $b_f \prec_B b$가 되어 $b$를 잡은 것에 어긋난다.

따라서 $P(T)$가 성립한다. 정렬 (2)에 의해 $\preceq_{\mathrm{fs}}$는 정렬 순서이고 그 엄격한 부분은 $\prec_{\mathrm{fs}}$이다. $f \ne z$이면 가장 뒤의 다른 자리 $d$에서 $0_A \prec_A f(d)$이므로 $z \prec_{\mathrm{fs}} f$이다. 곧 $z$가 최소 원소이다.

**2의 증명.** $|A| \le |X|$, $|B| \le |X|$라 하자. $A = \emptyset$이면 $\operatorname{FS}(B, A)$의 원소가 많아야 하나이므로 $|\operatorname{FS}(B, A)| \le |X|$이다. $A \ne \emptyset$이고 $f \in \operatorname{FS}(B, A)$의 받침이 원소를 $n$개 가지면, [[nested-hartogs-sets|집합을 키울 때의 서수]]의 (5)와 [[strictly-order-preserving-maps-on-well-ordered-sets|정렬집합 위의 엄격하게 순서를 지키는 함수]]의 (3)에 의해 순서동형사상 $s_f : \{1, \dots, n\} \to \operatorname{supp} f$가 정확히 하나 있다. $k$를 $\bigl(s_f(k), f(s_f(k))\bigr)$로 보내는 길이 $n$인 열을 $\lambda(f) \in (B \times A)^{<\omega}$라 하자. $\lambda(f)$의 상은 $\{(b, f(b)) : b \in \operatorname{supp} f\}$이고 이것에서 $f$가 정해지므로 $\lambda$는 단사이다. 짝 (3)의 (i)과 (iii)에 의해 $|(B \times A)^{<\omega}| \le |X|$이므로 $|\operatorname{FS}(B, A)| \le |X|$이다. 특히 $\alpha^\beta$가 정해진다.

$\alpha = \operatorname{ot}_X(A)$, $\beta = \operatorname{ot}_X(B)$라 하고 $\varphi : A \to H(X)_{\prec \alpha}$와 $\psi : B \to H(X)_{\prec \beta}$를 순서동형사상이라 하자. $f$를 $\varphi \circ f \circ \psi^{-1}$로 보내는 함수를 생각한다. $A \ne \emptyset$이면 $\varphi(0_A)$는 $H(X)_{\prec \alpha}$의 최소 원소이므로 받침은 $\psi$로 옮겨지고, 다른 자리와 그 자리에서의 순서도 옮겨진다. 따라서 이 함수는 $\operatorname{FS}(B, A)$에서 $\operatorname{FS}(H(X)_{\prec \beta}, H(X)_{\prec \alpha})$로의 순서동형사상이다. $A = \emptyset$이면 $H(X)_{\prec \alpha} = \emptyset$이고, $B$와 $H(X)_{\prec \beta}$는 함께 공집합이거나 함께 공집합이 아니다. 앞의 경우에는 두 집합이 모두 $\{\emptyset\}$이고 뒤의 경우에는 모두 $\emptyset$이다. 어느 경우든 순서형이 같다.

**3의 증명.** $F_T = \{f \in \operatorname{FS}(B, A) : \operatorname{supp} f \subseteq T\}$라 하자. $f \in F_T$이고 $g \prec_{\mathrm{fs}} f$이며 둘이 다른 가장 뒤의 자리가 $d$이면 $f(d) \ne 0_A$이므로 $d \in T$이다. $b \in B - T$이면 $T$가 시작 마디이므로 $d \prec_B b$이고 $g(b) = f(b) = 0_A$이다. 따라서 $g \in F_T$이고 $F_T$는 시작 마디이다. $f$를 제한 $f|_T$로 보내는 함수 $F_T \to \operatorname{FS}(T, A)$는 전단사이고(역은 $T$ 밖의 값을 $0_A$로 두는 것이다), 다른 자리가 모두 $T$ 안에 있으므로 순서동형사상이다.

$\alpha \ne 0$이고 $\gamma \preceq \beta$이면 $T = H(X)_{\prec \gamma}$는 $B = H(X)_{\prec \beta}$의 시작 마디이다. $A = H(X)_{\prec \alpha}$로 두면 순서형 (5)에 의해 $\alpha^\gamma = \operatorname{ot}_X(F_T) \preceq \alpha^\beta$이다.

**4의 증명.** $A = H(X)_{\prec \alpha}$, $B = H(X)_{\prec \beta}$라 하자. $B = \emptyset$이면 $\operatorname{FS}(\emptyset, A) = \{\emptyset\}$이고 원소가 하나이므로 유한 (1)에 의해 $\alpha^0 = 1$이다. $A = \emptyset$이고 $B \ne \emptyset$이면 $\operatorname{FS}(B, A) = \emptyset$이므로 $0^\beta = 0$이다. $A \ne \emptyset$이면 $z \in \operatorname{FS}(B, A)$이므로 $\alpha^\beta \ne 0$이다. $\alpha = 1$이면 $A$의 원소가 하나라 $\operatorname{FS}(B, A) = \{z\}$이고 $1^\beta = 1$이다. $\beta = 1$이면 $B = \{0\}$이고, $\alpha \ne 0$일 때 $f$를 $f(0)$으로 보내는 함수는 $\operatorname{FS}(B, A)$에서 $A$로의 순서동형사상이므로 $\alpha^1 = \alpha$이다. $\alpha = 0$이면 $0^1 = 0$이다.

**5의 증명.** (i) $\alpha = 0$이면 $0^{\beta + 1} = 0 = 0^\beta \cdot 0$이다. $\alpha \ne 0$이라 하고 $A = H(X)_{\prec \alpha}$, $B = H(X)_{\prec \beta}$라 하자. 상한 (1)에 의해 $H(X)_{\prec \beta + 1} = B \cup \{\beta\}$이고 $\beta$가 그 최대 원소이다. $f$를 $(f(\beta), f|_B)$로 보내는 함수
$$
\operatorname{FS}(B \cup \{\beta\}, A) \to A \times \operatorname{FS}(B, A)
$$
는 전단사이다. $f \prec_{\mathrm{fs}} g$라 하자. $f(\beta) \ne g(\beta)$이면 가장 뒤의 다른 자리가 $\beta$이므로 $f(\beta) \prec g(\beta)$이다. $f(\beta) = g(\beta)$이면 가장 뒤의 다른 자리가 $B$ 안에 있으므로 $f|_B \prec_{\mathrm{fs}} g|_B$이다. 따라서 오른쪽에 사전식 순서를 주면 이 함수는 엄격하게 순서를 지킨다. 곱 (1)에 의해 오른쪽의 순서형은 $\operatorname{ot}_X(\operatorname{FS}(B, A)) \cdot \operatorname{ot}_X(A) = \alpha^\beta \cdot \alpha$이다.

(ii) $\alpha \ne 0$이고 $\beta$가 극한 서수라 하자. (3)에 의해 $\alpha^\beta$는 $\{\alpha^\gamma : \gamma \prec \beta\}$의 상계이다. $\delta \prec \alpha^\beta$라 하고 $W = \operatorname{FS}(B, A)$라 하면 순서형 (4)에 의해 $\delta = \operatorname{ot}_X(W_{\prec f})$인 $f \in W$가 있다. $\operatorname{supp} f = \emptyset$이면 $\gamma = 0$, 아니면 $\gamma = \max \operatorname{supp} f + 1$로 둔다. 상한 (2)에 의해 $\gamma \prec \beta$이고 $\operatorname{supp} f \subseteq T = H(X)_{\prec \gamma}$이다. (3)의 $F_T$는 $f$를 원소로 갖는 시작 마디이므로 $W_{\prec f} = (F_T)_{\prec f}$이고, 순서형 (4)에 의해 $\delta \prec \operatorname{ot}_X(F_T) = \alpha^\gamma$이다. 따라서 $\alpha^\beta$보다 작은 상계는 없다.

**6의 증명.** $m$에 대한 [[mathematical-induction|귀납법]]을 쓴다. $(n_X)^0 = 1$이다. $(n_X)^{m_X} = (n^m)_X$이면 (5)의 (i)과 곱 (9)에 의해 $(n_X)^{(m + 1)_X} = (n^m)_X \cdot n_X = (n^{m + 1})_X$이다.

$n \ge 2$라 하자. (5)의 (ii)에 의해 $(n_X)^\omega = \sup\{(n^m)_X : m \ge 0\} \preceq \omega$이다. $m$에 대한 귀납법으로 $m < n^m$이므로 모든 유한 서수 $m_X$가 $(n_X)^\omega$보다 작고, 유한 (3)의 (iii)에 의해 $\omega \preceq (n_X)^\omega$이다. 마지막으로 $2 = 1 + 1$이므로 (5)의 (i)과 (4)에 의해 $\omega^2 = \omega^1 \cdot \omega = \omega \cdot \omega$이다.

**7의 증명.** $A = H(X)_{\prec \alpha}$, $B = H(X)_{\prec \beta}$라 하자. 집합을 키울 때의 서수의 (1)에 의해 $j(\alpha^\beta) = \operatorname{ot}_Y(\operatorname{FS}(B, A))$이고, (2)를 $Y$에 쓰면 이것은 $\operatorname{ot}_Y(A)^{\operatorname{ot}_Y(B)} = j(\alpha)^{j(\beta)}$이다.

**8의 증명.** 단사 $i : A \to X$를 하나 잡는다. 짝 (3)의 (iii)에 의해 $|(X \times X)^{<\omega}| \le |X|$이므로 단사 $e : (X \times X)^{<\omega} \to X$도 하나 잡는다. $p = (S, R) \in \mathcal{W}(X)$라 하자. (2)의 $s_f$를 써서, $f \in \operatorname{FS}(S, A)$를 $k$에서의 값이 $\bigl(s_f(k), i(f(s_f(k)))\bigr)$인 $(X \times X)^{<\omega}$의 열로 보낸 뒤 $e$로 보내는 함수를 $e_p : \operatorname{FS}(S, A) \to X$라 하자. (2)에서와 같은 까닭으로 $e_p$는 단사이다. [[well-orders-on-subsets|부분집합 위의 정렬 전체]]의 (2)에 의해, $e_p$의 상에 $\preceq_{\mathrm{fs}}$를 옮긴 것을 $E(p)$라 하면 $E(p) \in \mathcal{W}(X)$이고 $E(p)$는 $\operatorname{FS}(S, A)$와 순서동형이다. $E(p)$는 $p$, $i$, $e$로 정해지므로 $E$는 함수이다. 순서형 (1)과 (2)에 의해
$$
\begin{aligned}
[E(p)] &= \operatorname{ot}_X(\operatorname{FS}(S, A)) \\
&= \operatorname{ot}_X(A)^{\operatorname{ot}_X(p)} \\
&= \operatorname{ot}_X(A)^{[p]}
\end{aligned}
$$
이다.
:::

## 예시와 반례

:::example[이진법과 $\operatorname{FS}$]
$A = \{0, 1\}$, $B = \{0, 1, 2, \dots\}$에 보통의 순서를 줍니다. $f \in \operatorname{FS}(B, A)$에 $f(b) = 1$인 자리 $b$마다 $2^b$을 더한 정수를 대응시키면 이진법 표기에 의해 $0$ 이상인 정수 전체로의 전단사이고, 두 수의 크기는 숫자가 다른 가장 높은 자리에서 정해집니다. 그래서 순서형이 $\omega$이고, (6)의 $2^\omega = \omega$와 맞습니다.
:::

:::example[$\omega^2$ 앞의 서수들]
$\omega^2$는 자리가 둘이고 숫자가 유한 서수인 표기의 줄입니다. 높은 자리의 값이 $m$, 낮은 자리의 값이 $n$인 함수 앞에 선 것들의 모양은 $\omega \cdot m + n$입니다. $m$을 먼저 비교하고 그다음에 $n$을 비교합니다.
:::

:::counterexample[함수 전체의 집합과 다르다]
$2^\omega = \omega$이므로 $H(\mathbb{N})$에서 보면 $2^\omega$ 앞의 서수는 가산 개입니다. 반면 $\mathbb{N}$에서 $\{0, 1\}$로의 함수 전체의 집합 $\{0, 1\}^{\mathbb{N}}$은 $\mathscr{P}(\mathbb{N})$과 크기가 같고 가산이 아닙니다. 같은 모양의 기호라도 밑과 지수가 서수인지 집합인지에 따라 뜻이 다릅니다.
:::

:::counterexample[밑이 0 일 때의 극한 서수에서의 식]
(5)의 (ii)에서 $\alpha \ne 0$을 뺄 수 없습니다. $0^0 = 1$이고 $n \ge 1$이면 $0^n = 0$이므로 $\sup\{0^n : n \prec \omega\} = 1$이지만 $0^\omega = 0$입니다. (3)의 둘째 문장도 $\alpha = 0$에서는 $0^1 = 0 \prec 1 = 0^0$이라 성립하지 않습니다.
:::

## 확인 질문

:::check[비교하는 방법을 바꾸어 값이 다른 자리 가운데 가장 앞의 자리에서 비교하면 $\operatorname{FS}(\mathbb{N}, \{0, 1\})$은 정렬집합이 되는가?]
되지 않습니다. $n$에서만 값이 $1$인 함수를 $e_n$이라 하면, 가장 앞의 다른 자리에서 비교할 때 $e_{n+1}$이 $e_n$보다 작습니다. $e_1$, $e_2$, $e_3$, …이 끝없이 작아지므로 $\{e_n : n \in \mathbb{N}\}$에 최소 원소가 없습니다.
:::

:::check[$2^{\omega + 1}$은 무엇인가?]
(5)의 (i)에 의해 $2^\omega \cdot 2 = \omega \cdot 2$입니다. $2 \cdot 2^\omega = 2 \cdot \omega = \omega$와 다르므로 곱하는 순서를 지켜야 합니다.
:::
