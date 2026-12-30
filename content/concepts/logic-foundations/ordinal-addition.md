---
title: 서수의 합
title_en: "Ordinal Addition"
aliases: [서수의 덧셈, ordinal addition, ordinal sum]
kind: definition
field: logic-foundations
msc: ["03E10"]
level: undergrad
proof: full
summary: "두 서수의 모양을 가진 줄을 차례로 이어 붙인 정렬집합의 순서형을 서수의 합으로 정하고, 어느 정렬로 더해도 같다는 것, 합보다 작은 서수의 꼴, 다음 서수와 극한 서수에서의 재귀식, 1 + ω = ω 이고 ω + 1 은 그보다 크다는 것을 증명한다."
requires: [self-pairing-set, order-type-in-a-hartogs-set, successor-limit-and-supremum-of-ordinals, finite-ordinals-and-omega, nested-hartogs-sets, lexicographic-and-ordered-sum, well-orders-of-products-and-sums, order-preserving-map]
sources:
  - ref: open-logic-project-text
    loc: "Ordinal Addition 절, defdissum, defordplus, ordsumlessiswo, ordadditionrecursion, ordsumnotcommute, content/set-theory/ord-arithmetic/addition.tex:25–116, 184–193"
    checked: original
    note: "출처의 서수는 폰 노이만 서수이고, 서로소 합에 둘째 성분을 먼저 보는 순서를 주어 그 순서형을 합으로 정한다. 이 항목은 X 의 서수 앞에 선 서수들의 집합을 이어 붙이고, 그 순서형이 X 의 서수로 정해지도록 X 를 짝지을 수 있는 집합으로 둔다. (4)의 α + 0 = α 와 둘째 문장, (5), (6)이 출처의 명제에 해당하고, ordsumnotcommute 의 1 + ω = ω 는 반례 '앞에 더하면 커지지 않을 수 있다'와도 겹친다. 출처는 극한 서수에서의 식을 엄격한 상계의 최솟값으로 적고 이 항목은 상한으로 적는다."
  - ref: mathlib4-set-theory
    loc: "add, type_sum_lex, SetTheory/Ordinal/Basic.lean:801, 820; lift_add, one_add_omega0, SetTheory/Ordinal/Arithmetic.lean:61, 1046"
    checked: original
    note: "출처도 이어 붙인 순서의 순서형을 합으로 정한다. (1)은 type_sum_lex, (6)은 one_add_omega0, (7)은 lift_add 에 해당한다."
  - ref: open-logic-project-text
    loc: "The General Idea of an Ordinal 절, content/set-theory/ordinals/idea.tex:41–62"
    checked: original
    note: "출처는 짝수를 모두 앞에, 홀수를 모두 뒤에 둔 자연수의 순서를 ω+ω 꼴의 줄로 든다. 예시 '짝수 뒤에 홀수를 세운 줄'과 같은 발상이다."
status: reviewed
review_note: "2026-12-30 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-30
added: 2026-12-30
---

:::statement
$X$를 [[self-pairing-set|짝지을 수 있는 집합]]이라 하자. $X$의 서수, $\operatorname{ot}_X$, $0$, $H(X)_{\prec \alpha}$는 [[order-type-in-a-hartogs-set|순서형과 서수]]의 것이고, 다음 서수, 극한 서수, 상한은 [[successor-limit-and-supremum-of-ordinals|다음 서수, 극한 서수, 상한]]의 것이며, 유한 서수와 $\omega$는 [[finite-ordinals-and-omega|유한 서수와 ω]]의 것이다. 정렬집합 $A$, $B$에 대하여 "$A$ 뒤에 $B$를 이어 붙인 정렬집합"은 $(A \times \{0\}) \cup (B \times \{1\})$에 [[lexicographic-and-ordered-sum|이어 붙인 순서]] $\preceq_{\mathrm{sum}}$을 준 것이다.

**합.** $\alpha, \beta \in H(X)$일 때, $H(X)_{\prec \alpha}$ 뒤에 $H(X)_{\prec \beta}$를 이어 붙인 정렬집합을 $U$라 하면 $|U| \le |X|$이다. $\alpha$와 $\beta$의 **합**(sum)을
$$\alpha + \beta = \operatorname{ot}_X(U)$$
로 정한다.

다음이 성립한다. 아래에서 $\alpha, \beta \in H(X)$이다.

1. (어느 정렬로 더해도 같다) $A$, $B$가 정렬집합이고 $|A| \le |X|$, $|B| \le |X|$이면, $A$ 뒤에 $B$를 이어 붙인 정렬집합의 $X$에서의 순서형은 $\operatorname{ot}_X(A) + \operatorname{ot}_X(B)$이다.
2. (앞과 뒤로 나누기) $W$가 정렬집합이고 $|W| \le |X|$이며 $S$가 $W$의 시작 마디이면 $\operatorname{ot}_X(W) = \operatorname{ot}_X(S) + \operatorname{ot}_X(W - S)$이다.
3. (합 앞의 서수들) $H(X)_{\prec \alpha + \beta} = H(X)_{\prec \alpha} \cup \{\alpha + \gamma : \gamma \in H(X),\ \gamma \prec \beta\}$이고 $\alpha \preceq \alpha + \beta$이다.
4. ($0$과 $1$) $\alpha + 0 = 0 + \alpha = \alpha$이다. $\alpha$에 유한 서수 $1$을 더한 합은 $\alpha$의 다음 원소이다. 따라서 $\alpha + 1$이라는 표기는 합으로 읽으나 다음 서수로 읽으나 같다.
5. (재귀식)
   - (i) $\alpha + (\beta + 1) = (\alpha + \beta) + 1$이다.
   - (ii) $\beta$가 극한 서수이면 $\alpha + \beta = \sup\{\alpha + \gamma : \gamma \in H(X),\ \gamma \prec \beta\}$이다.
6. (순서를 바꾸면) $1 + \omega = \omega$이고 $\omega \prec \omega + 1$이다. 따라서 $1 + \omega \ne \omega + 1$이다.
7. (집합을 키우기) $Y$도 짝지을 수 있는 집합이고 $|X| \le |Y|$이면, [[nested-hartogs-sets|집합을 키울 때의 서수]]의 $j = j_{X,Y}$에 대하여 $j(\alpha + \beta) = j(\alpha) + j(\beta)$이다.
:::

:::english
Let $X$ be a self-pairing set. Ordinals of $X$, $\operatorname{ot}_X$, $0$ and $H(X)_{\prec \alpha}$ are as in the entry on order types and ordinals; successor ordinals, limit ordinals and suprema are as in the entry on successors, limits and suprema; finite ordinals and $\omega$ are as in the entry on finite ordinals. For well-ordered sets $A$, $B$, "$A$ followed by $B$" is the set $(A \times \{0\}) \cup (B \times \{1\})$ with the ordered sum $\preceq_{\mathrm{sum}}$.

For $\alpha, \beta \in H(X)$ let $U$ be $H(X)_{\prec \alpha}$ followed by $H(X)_{\prec \beta}$; then $|U| \le |X|$. The **sum** of $\alpha$ and $\beta$ is
$$\alpha + \beta = \operatorname{ot}_X(U).$$

The following hold. Here $\alpha, \beta, \gamma, \delta \in H(X)$.

1. (Any representatives) If $A$, $B$ are well-ordered sets with $|A| \le |X|$ and $|B| \le |X|$, then the order type in $X$ of $A$ followed by $B$ is $\operatorname{ot}_X(A) + \operatorname{ot}_X(B)$.
2. (Splitting) If $W$ is a well-ordered set with $|W| \le |X|$ and $S$ is an initial segment of $W$, then $\operatorname{ot}_X(W) = \operatorname{ot}_X(S) + \operatorname{ot}_X(W - S)$.
3. (The ordinals below a sum) $H(X)_{\prec \alpha + \beta} = H(X)_{\prec \alpha} \cup \{\alpha + \gamma : \gamma \in H(X),\ \gamma \prec \beta\}$ and $\alpha \preceq \alpha + \beta$.
4. ($0$ and $1$) $\alpha + 0 = 0 + \alpha = \alpha$. The sum of $\alpha$ and the finite ordinal $1$ is the successor of $\alpha$. Hence the notation $\alpha + 1$ means the same whether read as a sum or as a successor.
5. (Recursion equations)
   - (i) $\alpha + (\beta + 1) = (\alpha + \beta) + 1$.
   - (ii) If $\beta$ is a limit ordinal, then $\alpha + \beta = \sup\{\alpha + \gamma : \gamma \in H(X),\ \gamma \prec \beta\}$.
6. (Changing the order) $1 + \omega = \omega$ and $\omega \prec \omega + 1$. Hence $1 + \omega \ne \omega + 1$.
7. (Enlarging the set) If $Y$ is also a self-pairing set with $|X| \le |Y|$, then for the map $j = j_{X,Y}$ of the entry on enlarging the set, $j(\alpha + \beta) = j(\alpha) + j(\beta)$.
:::

## 직관

서수는 줄의 모양입니다. $\alpha + \beta$는 $\alpha$ 모양의 줄을 먼저 세우고 그 뒤에 $\beta$ 모양의 줄을 이어 세운 것의 모양입니다. 유한한 줄이라면 사람 수를 더하는 것과 같으므로 어느 줄을 앞에 두어도 모양이 같습니다. 무한한 줄에서는 그렇지 않습니다. $1 + \omega$는 자연수의 줄 맨 앞에 한 사람을 세운 것이고, 번호를 하나씩 밀면 다시 자연수의 줄입니다. $\omega + 1$은 자연수의 줄이 모두 지나간 뒤에 한 사람을 세운 것이라 맨 뒤의 사람이 있습니다. 자연수의 줄에는 맨 뒤의 사람이 없으므로 두 모양은 다릅니다.

(3)은 이 단원에서 거듭 쓰는 사실입니다. 이어 붙인 줄에서 한 사람을 가리키면, 앞줄의 사람이거나 뒷줄의 사람입니다. 앞줄의 사람이면 그 앞에 선 사람들의 모양은 $\alpha$보다 작은 서수이고, 뒷줄의 사람이면 앞줄 전부와 뒷줄의 일부, 곧 $\alpha + \gamma$ 꼴입니다.

두 줄을 이어 붙인 것이 $X$에 들어가야 합이 $X$의 서수가 됩니다. $X$를 짝지을 수 있는 집합으로 두는 까닭이 이것입니다.

## 증명

:::idea
(1)–(3)은 정렬집합 사이의 순서동형사상을 적는 일입니다. 나머지는 (3)에서 나옵니다. 서수는 자기 앞의 서수들의 집합으로 정해지므로, 두 서수가 같다는 것은 앞의 서수들이 같다는 것으로 보일 수 있습니다.
:::

:::proof
"순서형 (n)"은 [[order-type-in-a-hartogs-set|순서형과 서수]], "상한 (n)"은 [[successor-limit-and-supremum-of-ordinals|다음 서수, 극한 서수, 상한]], "유한 (n)"은 [[finite-ordinals-and-omega|유한 서수와 ω]], "이음 (n)"은 [[lexicographic-and-ordered-sum|사전식 순서와 이어 붙인 순서]]의 번호이다. 정렬집합 $A$ 뒤에 $B$를 이어 붙인 것을 이 증명에서 $A \sqcup B$로 쓴다. 이것이 정렬집합이라는 것은 [[well-orders-of-products-and-sums|사전식 곱과 이어 붙인 합의 정렬]]의 (2)이다. $|A| \le |X|$이고 $|B| \le |X|$이면 [[self-pairing-set|짝지을 수 있는 집합]]의 (3)의 (ii)에 의해 $|A \sqcup B| \le |X|$이다. 순서형 (3)에 의해 $|H(X)_{\prec \alpha}| \le |X|$이고 $|H(X)_{\prec \beta}| \le |X|$이므로 $|U| \le |X|$이고, $\alpha + \beta$가 정해진다.

순서형 (3)에 의해 $\operatorname{ot}_X(H(X)_{\prec \alpha}) = \alpha$이므로 $H(X)_{\prec \alpha} = H(X)_{\prec \beta}$이면 $\alpha = \beta$이다. $X$는 무한집합이므로(짝지을 수 있는 집합의 (1)) 상한 (4)에 의해 모든 $\alpha \in H(X)$에 다음 원소가 있다.

**1의 증명.** $\alpha = \operatorname{ot}_X(A)$, $\beta = \operatorname{ot}_X(B)$라 하자. 순서형 (4)에 의해 순서동형사상 $\varphi : A \to H(X)_{\prec \alpha}$와 $\psi : B \to H(X)_{\prec \beta}$가 있다. $(a, 0)$을 $(\varphi(a), 0)$으로, $(b, 1)$을 $(\psi(b), 1)$로 보내는 함수는 $A \sqcup B$에서 $H(X)_{\prec \alpha} \sqcup H(X)_{\prec \beta}$로의 전단사이고, 이음 (5)의 세 경우에서 $\prec_{\mathrm{sum}}$을 양쪽으로 지킨다. 따라서 [[order-preserving-map|순서를 지키는 함수와 순서동형]]의 (2)에 의해 순서동형사상이고, 순서형 (1)에 의해 두 순서형이 같다.

**2의 증명.** $x \in S$를 $(x, 0)$으로, $x \in W - S$를 $(x, 1)$로 보내는 함수 $W \to S \sqcup (W - S)$는 전단사이다. $x \in S$이고 $y \in W - S$이면 $x \prec y$이다. 그렇지 않으면 $y \preceq x$이고, $S$가 시작 마디이므로 $y \in S$가 되기 때문이다. 따라서 이 함수는 엄격하게 순서를 지키고, 순서를 지키는 함수와 순서동형의 (3)의 (ii)에 의해 순서동형사상이다. $S$와 $W - S$는 $W$의 부분집합이므로 순서형 (5)에 의해 (1)을 쓸 수 있고, $\operatorname{ot}_X(W) = \operatorname{ot}_X(S) + \operatorname{ot}_X(W - S)$이다.

**3의 증명.** $U = H(X)_{\prec \alpha} \sqcup H(X)_{\prec \beta}$라 하자. 순서형 (4)에 의해 $H(X)_{\prec \alpha + \beta} = \{\operatorname{ot}_X(U_{\prec u}) : u \in U\}$이다. 이음 (6)의 (iv)를 쓴다. $\delta \prec \alpha$이고 $u = (\delta, 0)$이면 $U_{\prec u} = H(X)_{\prec \delta} \times \{0\}$은 $H(X)_{\prec \delta}$와 순서동형이므로(이음 (6)의 (i)) $\operatorname{ot}_X(U_{\prec u}) = \delta$이다. $\gamma \prec \beta$이고 $u = (\gamma, 1)$이면 $U_{\prec u} = H(X)_{\prec \alpha} \sqcup H(X)_{\prec \gamma}$이므로 $\operatorname{ot}_X(U_{\prec u}) = \alpha + \gamma$이다. 이것이 첫 등식이다. $H(X)_{\prec \alpha} \times \{0\}$은 $U$의 부분집합이고 순서형이 $\alpha$이므로 순서형 (5)에 의해 $\alpha \preceq \alpha + \beta$이다.

**4의 증명.** $H(X)_{\prec 0} = \emptyset$이므로 이음 (7)의 (i)에 의해 $\alpha + 0 = \alpha$이고 $0 + \alpha = \alpha$이다. 유한 (1)과 (2)에 의해 $\gamma \prec 1$인 $\gamma \in H(X)$는 $0$뿐이다. $\alpha$에 유한 서수 $1$을 더한 합을 $\sigma$라 하면 (3)에 의해
$$
\begin{aligned}
H(X)_{\prec \sigma} &= H(X)_{\prec \alpha} \cup \{\alpha + 0\} \\
&= H(X)_{\prec \alpha} \cup \{\alpha\}
\end{aligned}
$$
이다. 상한 (1)에 의해 이것은 $\alpha$의 다음 원소 앞의 서수 전체이므로 $\sigma$는 $\alpha$의 다음 원소이다.

**5의 증명.** (i) 상한 (1)에 의해 $\gamma \prec \beta + 1$인 것은 $\gamma \prec \beta$이거나 $\gamma = \beta$일 때이다. (3)을 두 번, 상한 (1)을 한 번 쓰면
$$
\begin{aligned}
&H(X)_{\prec \alpha + (\beta + 1)} \\
&\quad = H(X)_{\prec \alpha + \beta} \cup \{\alpha + \beta\} \\
&\quad = H(X)_{\prec (\alpha + \beta) + 1}
\end{aligned}
$$
이므로 $\alpha + (\beta + 1) = (\alpha + \beta) + 1$이다.

(ii) $\beta$가 극한 서수라 하고 $A = \{\alpha + \gamma : \gamma \prec \beta\}$라 하자. (3)에 의해 $A$의 원소는 모두 $\alpha + \beta$보다 작으므로 $\alpha + \beta$는 $A$의 상계이다. $\delta \prec \alpha + \beta$이면 $\delta \prec \varepsilon$인 $\varepsilon \in A$가 있음을 보인다. (3)에 의해 $\delta \prec \alpha$이거나, $\delta = \alpha + \gamma$인 $\gamma \prec \beta$가 있다. 앞의 경우에는 $0 \prec \beta$이므로 $\varepsilon = \alpha + 0 = \alpha$로 둔다. 뒤의 경우에는 상한 (2)에 의해 $\gamma + 1 \prec \beta$이므로 $\varepsilon = \alpha + (\gamma + 1) = (\alpha + \gamma) + 1$로 둔다. 따라서 $\alpha + \beta$보다 작은 상계는 없고, 상한 (3)의 (i)에 의해 $\alpha + \beta = \sup A$이다.

**6의 증명.** 원소가 하나인 정렬집합의 순서형은 유한 (1)에 의해 $1$이고 $\operatorname{ot}_X(\mathbb{N}, \le) = \omega$이다. 사전식 곱과 이어 붙인 합의 정렬의 (5)에 의해 원소가 하나인 정렬집합 뒤에 $(\mathbb{N}, \le)$를 이어 붙인 것은 $(\mathbb{N}, \le)$와 순서동형이므로, (1)에 의해 $1 + \omega = \omega$이다. (4)에 의해 $\omega + 1$은 $\omega$의 다음 원소이므로 $\omega \prec \omega + 1$이다.

**7의 증명.** $U$를 정의의 정렬집합이라 하자. [[nested-hartogs-sets|집합을 키울 때의 서수]]의 (1)에 의해 $j(\alpha + \beta) = \operatorname{ot}_Y(U)$이다. (1)을 $Y$에 쓰면 이것은 $\operatorname{ot}_Y(H(X)_{\prec \alpha}) + \operatorname{ot}_Y(H(X)_{\prec \beta})$이고, $j$의 정의에 의해 $j(\alpha) + j(\beta)$이다.
:::

## 예시와 반례

:::example[짝수 뒤에 홀수를 세운 줄]
$\mathbb{N}$에 짝수를 크기순으로 먼저 세우고 그 뒤에 홀수를 크기순으로 세운 순서를 줍니다. 짝수 전체 $S$는 시작 마디이고, $S$와 $\mathbb{N} - S$는 둘 다 $\mathbb{N}$의 무한 부분집합이라 순서형이 $\omega$입니다. (2)에 의해 이 줄의 순서형은 $\omega + \omega$입니다.
:::

:::example[$\omega + 3$ 앞의 서수들]
(3)에서 $\alpha = \omega$, $\beta = 3$으로 두면 $\omega + 3$보다 작은 서수는 유한 서수 전체와 $\omega + 0 = \omega$, $\omega + 1$, $\omega + 2$입니다. $\omega + 3$은 $\omega + 2$의 다음 서수입니다.
:::

:::counterexample[앞에 더하면 커지지 않을 수 있다]
(3)에 의해 $\alpha \preceq \alpha + \beta$이고, $\beta \ne 0$이면 $\alpha = \alpha + 0$이 $\alpha + \beta$ 앞에 있으므로 $\alpha \prec \alpha + \beta$입니다. 앞에 더할 때는 이렇게 되지 않습니다. $1 \ne 0$이지만 $1 + \omega = \omega$입니다.
:::

:::counterexample[극한 서수에서의 식은 왼쪽 자리에서 성립하지 않는다]
(5)의 (ii)는 오른쪽에 더하는 서수가 극한 서수일 때의 식입니다. 왼쪽 자리에서 같은 꼴을 쓰면 $\sup\{n + 1 : n \prec \omega\} = \omega$인데, $\omega + 1$은 $\omega$보다 큽니다.
:::

## 확인 질문

:::check[$2 + \omega$와 $\omega + 2$를 비교하면 어느 쪽이 큰가?]
$\omega + 2$가 큽니다. 원소가 둘인 줄 뒤에 자연수의 줄을 이어 붙이고 번호를 둘씩 밀면 자연수의 줄이므로 $2 + \omega = \omega$이고, $\omega = \omega + 0$은 (3)에 의해 $\omega + 2$보다 작습니다.
:::

:::check[$X$를 짝지을 수 있는 집합이 아니라 원소가 $5$개인 집합으로 두면 $3 + 4$를 $X$의 서수로 정할 수 있는가?]
정할 수 없습니다. 이어 붙인 정렬집합은 원소가 $7$개이므로 $X$로 단사로 들어가지 않고, $X$에서의 순서형이 정해지지 않습니다.
:::
