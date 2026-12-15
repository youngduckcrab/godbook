---
written_by: Claude
status: reviewed
sources: []
added: 2026-12-15
---

:::exercise[원소 셋인 집합 위의 부분순서의 개수]
$A = \{1, 2, 3\}$ 위의 부분순서는 모두 몇 개인가? 그 가운데 전순서는 몇 개인가?
:::

:::solution
낱말은 [[partial-order|부분순서와 전순서]]의 것이다. 그 (2)에 의해 $A$ 위의 부분순서와 $A$ 위의 엄격한 부분순서는 엄격한 부분을 잡는 것과 $R^{+}$를 만드는 것으로 하나씩 짝지어지므로, 엄격한 부분순서를 세면 된다. $R$이 $A$ 위의 엄격한 부분순서이면 비반사적이므로 $(x, x)$ 꼴의 쌍을 갖지 않고, (2)의 첫 문장에 의해 $xRy$와 $yRx$가 함께 성립하지 않는다. 그래서 서로 다른 두 원소의 쌍 $\{1, 2\}$, $\{1, 3\}$, $\{2, 3\}$ 각각에서 $R$은 많아야 한 방향의 순서쌍을 갖고, $R$의 원소의 개수 $k$는 $0$, $1$, $2$, $3$ 가운데 하나이다. 비반사적이고 위의 성질을 갖는 $R$이 추이적인지만 따지면 된다. 추이성은 "$xRy$이고 $yRz$이면 $xRz$"이다. $xRy$이고 $yRx$인 경우는 없으므로 이때 $x$, $y$, $z$는 서로 다르다.

- $k = 0$: $R = \emptyset$이고 추이성은 저절로 성립한다. $1$개.
- $k = 1$: $R = \{(x, y)\}$이면 $yRz$인 $z$가 없으므로($y$를 첫째 성분으로 하는 쌍이 없다) 추이성은 저절로 성립한다. 서로 다른 $x$, $y$의 순서쌍은 $6$개이므로 $6$개.
- $k = 2$: 두 쌍은 서로 다른 두 짝에서 오고, 세 짝 가운데 두 짝은 원소 하나 $c$를 함께 가지므로 두 쌍은 $\{a, c\}$와 $\{b, c\}$에서 온다($\{a, b, c\} = A$). 방향은 넷이다. $\{(a, c), (b, c)\}$와 $\{(c, a), (c, b)\}$에서는 한 쌍의 둘째 성분이 다른 쌍의 첫째 성분인 경우가 없어 추이적이다. $\{(a, c), (c, b)\}$에서는 $aRc$, $cRb$인데 $(a, b) \notin R$이고, $\{(b, c), (c, a)\}$에서는 $bRc$, $cRa$인데 $(b, a) \notin R$이므로 추이적이 아니다. $c$를 고르는 방법이 $3$이고 각각 $2$개이므로 $6$개.
- $k = 3$: 세 짝 모두에서 한 방향씩 갖는 $R$은 $2 \cdot 2 \cdot 2 = 8$개이다. $xRy$, $yRz$이면 짝 $\{x, z\}$의 방향은 $xRz$이거나 $zRx$이다. 따라서 $R$이 추이적이 아닌 것은 정확히 $xRy$, $yRz$, $zRx$인 서로 다른 $x$, $y$, $z$가 있을 때, 곧 $R$이 $\{(1, 2), (2, 3), (3, 1)\}$이거나 $\{(2, 1), (3, 2), (1, 3)\}$일 때이다. $8 - 2 = 6$개.

모두 $1 + 6 + 6 + 6 = 19$개의 부분순서가 있다.

부분순서 $\preceq$가 전순서인 것은 (3)에 의해 정확히 서로 다른 모든 $x$, $y$에서 $x \prec y$이거나 $y \prec x$일 때, 곧 엄격한 부분이 세 짝 모두에서 한 방향을 가질 때이다. 이것은 $k = 3$인 경우이므로 전순서는 $6$개이다. $6$개는 $1$, $2$, $3$을 한 줄로 늘어놓는 차례의 개수와 같다.
:::

:::exercise[유한 부분순서집합의 극대 원소]
$(P, \preceq)$가 부분순서집합이고 $P$가 공집합이 아닌 유한집합이라 하자. 낱말은 [[bounds-in-a-partially-ordered-set|부분순서집합의 상계와 최대·극대 원소]]의 것이다.

1. $P$는 극대 원소를 가짐을 증명하라.
2. $P$의 극대 원소가 정확히 하나이면 그것은 $P$의 최대 원소임을 증명하라.
:::

:::solution
**(1)** 자연수 $n$에 대한 명제 "원소를 $n$개 갖는 부분순서집합은 극대 원소를 갖는다"를 [[mathematical-induction|수학적 귀납법]]으로 보인다. 원소를 갖는다는 말은 [[finite-set|유한집합]]의 것이다. $P$가 공집합이 아닌 유한집합이면 원소를 $n$개 갖는 정수 $n \ge 0$이 있고, (F2)에 의해 $n \ne 0$이므로 $n$은 자연수이다.

기초 단계: $P$가 원소를 $1$개 가지면 전단사 $\{1\} \to P$가 있으므로 $P = \{a\}$이다. $a \prec x$인 $x \in P$는 $x = a$뿐인데 [[partial-order|부분순서와 전순서]]의 (1)(ii)에 의해 $a \prec a$는 성립하지 않는다. 따라서 $a$는 극대 원소이다.

귀납 단계: $n$에서 명제가 참이고 $P$가 원소를 $n + 1$개 갖는다고 하자. [[adding-or-removing-an-element|원소 하나를 더하거나 빼기]]의 (b)에 의해 전단사 $g : \{1, \dots, n+1\} \to P$가 있고 $a = g(n+1)$이라 하면 $Q = P - \{a\}$는 원소를 $n$개 갖는다. 부분순서와 전순서의 (4)에 의해 $(Q, \preceq)$는 부분순서집합이고, 귀납 가정에 의해 $(Q, \preceq)$의 극대 원소 $m$이 있다. 상계의 항목의 (8)(i)에 의해 $m$은 $(P, \preceq)$에서도 $Q$의 극대 원소이다.

- $m \prec a$이면 $a$가 $P$의 극대 원소이다. $a \prec x$인 $x \in P$가 있다면 $x \ne a$이므로 $x \in Q$이고, 부분순서와 전순서의 (1)(ii)에 의해 $m \prec x$가 되어 $m$이 $Q$의 극대 원소라는 것에 어긋난다.
- $m \prec a$가 아니면 $m$이 $P$의 극대 원소이다. $m \prec x$인 $x \in P$가 있다면 $x \ne a$이므로 $x \in Q$이고, $m$이 $Q$의 극대 원소라는 것에 어긋난다.

**(2)** $m$이 $P$의 하나뿐인 극대 원소라 하고 $x \in P$라 하자. $Q_x = \{y \in P : x \preceq y\}$는 반사성에 의해 $x$를 원소로 가지므로 공집합이 아니고, [[subset-of-finite-set|유한집합의 부분집합]]의 (1)에 의해 유한집합이다. (1)을 부분순서집합 $(Q_x, \preceq)$에 쓰면 그 극대 원소 $q$가 있다.

$q$는 $P$의 극대 원소이다. $q \prec z$인 $z \in P$가 있다면 $x \preceq q$이고 $q \preceq z$이므로 추이성에 의해 $x \preceq z$, 곧 $z \in Q_x$이다. 그러면 $q$가 $Q_x$의 극대 원소라는 것에 어긋난다($Q_x$ 안에서의 $\prec$는 부분순서와 전순서의 (4)에 의해 $P$의 $\prec$와 같다). 극대 원소는 $m$뿐이므로 $q = m$이고, $q \in Q_x$이므로 $x \preceq m$이다. $x$가 $P$의 아무 원소였으므로 $m$은 $P$의 상계이고 $m \in P$이므로 최대 원소이다.
:::

:::exercise[확장 순서에서의 하한]
$X$, $Y$가 집합이고 $(\operatorname{Par}(X, Y), \subseteq)$는 [[extension-order-on-partial-functions|부분함수의 확장 순서]]의 부분순서집합이다. 하한과 최대 원소는 [[bounds-in-a-partially-ordered-set|부분순서집합의 상계와 최대·극대 원소]]의 것이다.

1. $\mathcal{A}$가 $\operatorname{Par}(X, Y)$의 공집합이 아닌 부분집합이면, $X \times Y$의 집합족으로 본 교집합 $\bigcap \mathcal{A}$가 $\operatorname{Par}(X, Y)$의 원소이고 $(\operatorname{Par}(X, Y), \subseteq)$에서 $\mathcal{A}$의 하한임을 증명하라.
2. $f, g \in \operatorname{Par}(X, Y)$이면 $\operatorname{dom}(f \cap g) = \{x \in \operatorname{dom} f \cap \operatorname{dom} g : f(x) = g(x)\}$임을 보여라.
3. $X = \{1\}$, $Y = \{0, 1\}$이면 공집합 $\emptyset \subseteq \operatorname{Par}(X, Y)$은 $(\operatorname{Par}(X, Y), \subseteq)$에서 하한을 갖지 않음을 보여라.
:::

:::solution
**(1)** $\mathcal{A} \ne \emptyset$이므로 $f_0 \in \mathcal{A}$가 있고, [[family-of-sets|집합족]]의 (1)에 의해 $\bigcap \mathcal{A} \subseteq f_0$이다. $(x, y), (x, y') \in \bigcap \mathcal{A}$이면 둘 다 $f_0$에 속하고 $f_0$은 부분함수이므로 부분함수의 확장 순서의 (1)에 의해 $y = y'$이다. $\bigcap \mathcal{A} \subseteq X \times Y$이므로 다시 (1)에 의해 $\bigcap \mathcal{A} \in \operatorname{Par}(X, Y)$이다.

상계의 항목의 (10)(ii)에 의해 $\bigcap \mathcal{A}$는 $(\mathscr{P}(X \times Y), \subseteq)$에서 $\mathcal{A}$의 하한이다. 확장 순서는 $\subseteq$를 $\operatorname{Par}(X, Y)$로 제한한 순서이고 $\bigcap \mathcal{A} \in \operatorname{Par}(X, Y)$이므로, 상계의 항목의 (8)(iii)에 의해 $\bigcap \mathcal{A}$는 $(\operatorname{Par}(X, Y), \subseteq)$에서도 $\mathcal{A}$의 하한이다.

**(2)** 집합족의 (3)에 의해 $\bigcap \{f, g\} = f \cap g$이므로, (1)에 의해 $f \cap g \in \operatorname{Par}(X, Y)$이다. $x \in \operatorname{dom}(f \cap g)$이면 $(x, y) \in f \cap g$인 $y$가 있고, $(x, y) \in f$이므로 $x \in \operatorname{dom} f$이고 $f(x) = y$이며, 같은 까닭으로 $x \in \operatorname{dom} g$이고 $g(x) = y$이다. 따라서 $f(x) = g(x)$이다. 거꾸로 $x \in \operatorname{dom} f \cap \operatorname{dom} g$이고 $f(x) = g(x) = y$이면 $(x, y) \in f$이고 $(x, y) \in g$이므로 $x \in \operatorname{dom}(f \cap g)$이다.

**(3)** 상계의 항목의 (7)에 의해 $\emptyset$의 하한이 있는 것은 정확히 $\operatorname{Par}(X, Y)$의 최대 원소가 있을 때이다. $X = \{1\} \ne \emptyset$이고 $Y$에 서로 다른 두 원소 $0$, $1$이 있으므로, 부분함수의 확장 순서의 (3)(v)에 의해 최대 원소가 없다. 따라서 $\emptyset$은 하한을 갖지 않는다. 직접 보면, 정의역이 $X$인 부분함수 $\{(1, 0)\}$과 $\{(1, 1)\}$은 서로 다르고 둘 다 극대 원소여서((3)(ii)) 어느 것도 다른 것보다 크지 않다.

(1)과 (3)의 차이는 집합족의 교집합의 정의에서 온다. 공집합의 교집합은 전체 $X \times Y$이고, $X \times Y$는 $\{(1, 0), (1, 1)\}$처럼 부분함수가 아닐 수 있다.
:::

:::exercise[두 줄을 엮은 자연수의 사전식 순서]
$\{1, 2\}$와 $\mathbb{N}$에 정수의 $\le$를 제한한 순서를 주고, 사전식 순서는 [[lexicographic-and-ordered-sum|사전식 순서와 이어 붙인 순서]]의 것이다.

1. $f(n, j) = 2n - 2 + j$로 정한 $f : \mathbb{N} \times \{1, 2\} \to \mathbb{N}$이 $(\mathbb{N} \times \{1, 2\}, \preceq_{\mathrm{lex}})$에서 $(\mathbb{N}, \le)$로의 순서동형사상임을 보여라.
2. $(\{1, 2\} \times \mathbb{N}, \preceq_{\mathrm{lex}})$는 $(\mathbb{N} \times \{1, 2\}, \preceq_{\mathrm{lex}})$와 순서동형이 아님을 보여라.
:::

:::solution
순서를 지키는 함수와 순서동형사상은 [[order-preserving-map|순서를 지키는 함수와 순서동형]]의 것이다.

**(1)** $n \ge 1$, $j \ge 1$이므로 $2n - 2 + j \ge 1$이고 $f$의 값은 자연수이다. 사전식 순서의 (2)(i)에 의해 $\preceq_{\mathrm{lex}}$는 전순서이다.

$f$는 엄격하게 순서를 지킨다. 사전식 순서의 (1)에 의해 $(n, j) \prec_{\mathrm{lex}} (n', j')$이면 $n < n'$이거나 $n = n'$이고 $j < j'$이다. 앞의 경우 $n' \ge n + 1$이고 $j' \ge 1$, $j \le 2$이므로 $2n' - 2 + j' \ge 2n + 1 > 2n \ge 2n - 2 + j$이다. 뒤의 경우 $2n - 2 + j < 2n - 2 + j'$이다.

$f$는 전사이다. $m \in \mathbb{N}$이 짝수이면 $m = 2k$인 자연수 $k$가 있고 $f(k, 2) = 2k = m$이다. $m$이 홀수이면 $m = 2k + 1$인 정수 $k \ge 0$이 있고 $f(k + 1, 1) = 2k + 1 = m$이다. 모든 자연수는 [[even-and-odd|짝수와 홀수]]에서 받아들인 사실에 의해 둘 가운데 하나이다.

순서를 지키는 함수의 (3)(ii)에 의해 $f$는 순서동형사상이다.

**(2)** 순서동형사상 $F : (\{1, 2\} \times \mathbb{N}, \preceq_{\mathrm{lex}}) \to (\mathbb{N} \times \{1, 2\}, \preceq_{\mathrm{lex}})$가 있다고 하자. 순서를 지키는 함수의 (4)(ii)에 의해 $h = f \circ F$는 $(\{1, 2\} \times \mathbb{N}, \preceq_{\mathrm{lex}})$에서 $(\mathbb{N}, \le)$로의 순서동형사상이다. $N = h(2, 1)$이라 하자.

사전식 순서의 (1)에 의해 $(a, b) \prec_{\mathrm{lex}} (2, 1)$인 것은 정확히 $a < 2$이거나 $a = 2$이고 $b < 1$일 때이고, $b \ge 1$이므로 정확히 $a = 1$일 때이다. 곧 $(2, 1)$보다 엄격하게 작은 원소 전체는 $\{1\} \times \mathbb{N}$이다. 한편 $(\mathbb{N}, \le)$에서 $N$보다 작은 원소 전체는 $\{1, \dots, N - 1\}$이다. 순서를 지키는 함수의 (6)(iv)를 $C = \{1, 2\} \times \mathbb{N}$, $a = (2, 1)$에 쓰면 $h(\{1\} \times \mathbb{N}) = \{1, \dots, N - 1\}$이고, $h$는 단사이므로 $h$를 $\{1\} \times \mathbb{N}$으로 제한한 함수는 $\{1\} \times \mathbb{N}$에서 $\{1, \dots, N - 1\}$로의 전단사이다. [[finite-set|유한집합]]의 (F3)에 의해 $\{1\} \times \mathbb{N}$은 원소를 $N - 1$개 갖는 유한집합이다.

그런데 $b$를 $(1, b)$로 보내는 함수는 $\mathbb{N}$에서 $\{1\} \times \mathbb{N}$으로의 전단사이므로 $\{1\} \times \mathbb{N}$은 [[countably-infinite-set|가산 무한]]이고, [[natural-numbers-are-infinite|자연수의 집합에 관한 정리]]의 (3)에 의해 무한집합이다. 모순이므로 두 부분순서집합은 순서동형이 아니다.

(1)의 순서에서는 모든 원소 앞에 원소가 유한 개 있고, (2)의 순서에서는 $(2, 1)$ 앞에 원소가 끝없이 있다.
:::

:::exercise[멱집합의 자기 순서동형사상]
$X = \{1, 2, 3\}$이고 $(\mathscr{P}(X), \subseteq)$는 [[partial-order|부분순서와 전순서]]의 (6)(iii)의 부분순서집합이다. 전단사 $\sigma : X \to X$마다 $F_\sigma(A) = \sigma(A)$(상)로 정한 $F_\sigma : \mathscr{P}(X) \to \mathscr{P}(X)$를 생각한다.

1. $F_\sigma$는 $(\mathscr{P}(X), \subseteq)$에서 자기 자신으로의 순서동형사상임을 보여라.
2. $(\mathscr{P}(X), \subseteq)$에서 자기 자신으로의 순서동형사상 $F$는 모두 어떤 전단사 $\sigma$의 $F_\sigma$임을 증명하라.
3. $(\mathscr{P}(X), \subseteq)$에서 자기 자신으로의 순서동형사상은 몇 개인가?
:::

:::solution
순서동형사상의 성질은 [[order-preserving-map|순서를 지키는 함수와 순서동형]]의 번호이고, 극소 원소, 최소 원소, 상한은 [[bounds-in-a-partially-ordered-set|부분순서집합의 상계와 최대·극대 원소]]의 것이다. 상은 [[image-and-preimage|상과 역상]]의 것이다.

**(1)** $A \subseteq X$이면 $\sigma(A) \subseteq X$이므로 $F_\sigma$는 $\mathscr{P}(X)$에서 $\mathscr{P}(X)$로의 함수이다. $\sigma^{-1}$도 $X$에서 $X$로의 전단사이고([[finite-set|유한집합]]의 (F3)), 상의 정의에 의해 $F_{\sigma^{-1}}(F_\sigma(A)) = A$이고 $F_\sigma(F_{\sigma^{-1}}(B)) = B$이므로 $F_\sigma$는 전단사이다. $A \subseteq B$이면 $\sigma(A) \subseteq \sigma(B)$이고, 거꾸로 $\sigma(A) \subseteq \sigma(B)$이면 $x \in A$에서 $\sigma(x) = \sigma(y)$인 $y \in B$가 있고 $\sigma$가 단사이므로 $x = y \in B$이다. 따라서 $F_\sigma$는 순서동형사상이다.

**(2)** $F$를 순서동형사상이라 하자. 상계의 항목의 (10)(i)에 의해 $\emptyset$은 $\mathscr{P}(X)$의 최소 원소이므로, 순서를 지키는 함수의 (6)(ii)를 $E = \mathscr{P}(X)$에 쓰면 $F(\emptyset)$은 $F(\mathscr{P}(X)) = \mathscr{P}(X)$의 최소 원소, 곧 $F(\emptyset) = \emptyset$이다. $Q = \mathscr{P}(X) - \{\emptyset\}$이라 하면 $F$가 전단사이고 $F(\emptyset) = \emptyset$이므로 $F(Q) = Q$이다.

$Q$의 극소 원소는 정확히 $\{x\}$($x \in X$) 꼴의 집합이다. $\{x\} \in Q$이고 $\{x\}$의 진부분집합은 $\emptyset$뿐인데 $\emptyset \notin Q$이므로 $\{x\}$는 극소 원소이다. 거꾸로 $A \in Q$의 원소가 둘 이상이면 $x \in A$에 대하여 $\{x\} \in Q$이고 $\{x\} \subseteq A$, $\{x\} \ne A$이므로 $A$는 극소 원소가 아니다. 순서를 지키는 함수의 (6)(ii)를 $E = Q$에 쓰면 $F$는 $Q$의 극소 원소를 $F(Q) = Q$의 극소 원소로 보낸다. 그래서 $x \in X$마다 $F(\{x\}) = \{y\}$인 $y \in X$가 하나 있고, 이것을 $\sigma(x)$라 하면 $\sigma : X \to X$는 함수이다. 순서를 지키는 함수의 (4)(iii)에 의해 $F^{-1}$도 순서동형사상이므로 같은 방법으로 $F^{-1}(\{y\}) = \{\tau(y)\}$인 함수 $\tau : X \to X$가 있고, $\{\tau(\sigma(x))\} = F^{-1}(F(\{x\})) = \{x\}$, $\{\sigma(\tau(y))\} = \{y\}$이므로 $\sigma$는 전단사이고 $\tau$가 그 역함수이다.

$A \subseteq X$라 하고 $\mathcal{S}_A = \{\{x\} : x \in A\}$라 하자. [[family-of-sets|집합족]]의 (9)에 의해 $\bigcup \mathcal{S}_A = A$이고, 상계의 항목의 (10)(ii)에 의해 $A$는 $(\mathscr{P}(X), \subseteq)$에서 $\mathcal{S}_A$의 상한이다. 순서를 지키는 함수의 (6)(ii)에 의해 $F(A)$는 $F(\mathcal{S}_A) = \{\{\sigma(x)\} : x \in A\}$의 상한이고, 다시 (10)(ii)와 상한의 유일성(상계의 항목의 (2))에 의해
$$
\begin{aligned}
F(A) &= \bigcup \{\{\sigma(x)\} : x \in A\} \\
&= \sigma(A) = F_\sigma(A)
\end{aligned}
$$
이다. $A = \emptyset$이면 $\mathcal{S}_A = \emptyset$이고 두 쪽 모두 $\emptyset$이다. 따라서 $F = F_\sigma$이다.

**(3)** (1)과 (2)에 의해 순서동형사상 전체는 $\{F_\sigma : \sigma \in S_X\}$이다($S_X$는 [[symmetric-group|대칭군]]의 $X$의 치환 전체). $F_\sigma = F_\tau$이면 모든 $x$에서 $\{\sigma(x)\} = F_\sigma(\{x\}) = F_\tau(\{x\}) = \{\tau(x)\}$이므로 $\sigma = \tau$이다. 따라서 순서동형사상의 개수는 $X$의 치환의 개수와 같고, [[order-of-symmetric-group|대칭군의 위수]]의 (6)에 의해 $|S_3| = 6$이므로 $6$개이다.
:::

:::exercise[극대 원소가 하나뿐인데 최대 원소가 없는 예]
$P = (\mathbb{N} \times \{0\}) \cup \{(1, 1)\}$ 위의 관계 $\preceq$를
$$
\begin{aligned}
\preceq = {}&\{((a, 0), (b, 0)) : a, b \in \mathbb{N},\ a \le b\} \\
&\cup \{((1, 1), (1, 1))\}
\end{aligned}
$$
로 정한다.

1. $\preceq$가 $P$ 위의 부분순서임을 보여라.
2. $(1, 1)$이 $P$의 하나뿐인 극대 원소이지만 $P$의 최대 원소가 아님을 보여라. 이것은 앞 문제 "유한 부분순서집합의 극대 원소"의 2에서 $P$가 유한집합이라는 가정을 뺄 수 없음을 보여 준다.
:::

:::solution
부분순서는 [[partial-order|부분순서와 전순서]]의 것이고 극대 원소와 최대 원소는 [[bounds-in-a-partially-ordered-set|부분순서집합의 상계와 최대·극대 원소]]의 것이다. $(1, 1) \notin \mathbb{N} \times \{0\}$이다(둘째 성분이 다르다).

**(1)** 반사성: $a \le a$이므로 $(a, 0) \preceq (a, 0)$이고, $(1, 1) \preceq (1, 1)$이다. 반대칭성: $p \preceq q$이고 $q \preceq p$라 하자. $p = (1, 1)$이거나 $q = (1, 1)$이면 관계의 정의에 의해 두 원소가 모두 $(1, 1)$이다. 아니면 $p = (a, 0)$, $q = (b, 0)$이고 $a \le b$, $b \le a$에서 [[well-ordering-principle|정렬 원리]]의 (L2)에 의해 $a = b$, 곧 $p = q$이다. 추이성: $p \preceq q$이고 $q \preceq r$이라 하자. 셋 가운데 하나라도 $(1, 1)$이면 관계의 정의에 의해 셋 모두 $(1, 1)$이고 $p \preceq r$이다. 아니면 $p = (a, 0)$, $q = (b, 0)$, $r = (c, 0)$이고 $a \le b \le c$에서 (Z6)에 의해 $a \le c$이므로 $p \preceq r$이다.

**(2)** $(1, 1) \prec q$인 $q$는 없다. $(1, 1) \preceq q$이면 $q = (1, 1)$이기 때문이다. 따라서 $(1, 1)$은 극대 원소이다. $(a, 0)$은 극대 원소가 아니다. $a + 1 \in \mathbb{N}$이고 $a < a + 1$이므로 $(a, 0) \prec (a + 1, 0)$이다. 그러므로 극대 원소는 $(1, 1)$ 하나뿐이다.

그러나 $(1, 0) \preceq (1, 1)$이 아니므로(관계에 $((1, 0), (1, 1))$이 없다) $(1, 1)$은 $P$의 상계가 아니고 최대 원소가 아니다. 상계의 항목의 (3)(i)에 의해 최대 원소가 있다면 그것이 하나뿐인 극대 원소 $(1, 1)$이어야 하므로, $P$는 최대 원소를 갖지 않는다.

유한한 경우의 증명은 $x$보다 크거나 같은 원소들 가운데 극대 원소를 잡았다. 여기서 $x = (1, 0)$이면 그런 원소들 $\{(b, 0) : b \in \mathbb{N}\}$에는 극대 원소가 없다.
:::
