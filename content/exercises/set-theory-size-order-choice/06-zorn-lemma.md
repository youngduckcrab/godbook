---
written_by: Claude
status: reviewed
sources: []
added: 2026-12-15
---

:::exercise[두 원소 집합의 멱집합에서 가장 큰 좋은 사슬 구하기]
$X = \{1, 2\}$이고 $(\mathscr{P}(X), \subseteq)$가 [[partial-order|부분순서와 전순서]]의 (6)의 (iii)의 부분순서집합이라 하자. 사슬, 시작 마디는 [[chain-and-initial-segment|사슬과 시작 마디]]의 것, 좋은 사슬과 가장 큰 좋은 사슬은 [[good-chain|좋은 사슬]]의 것, $\operatorname{Ch}(\mathscr{P}(X))$와 $g_f$는 [[chain-bounding-lemma|사슬 유계 보조정리]]의 (1)의 것이다. 함수 $f : \operatorname{Ch}(\mathscr{P}(X)) \to \mathscr{P}(X)$를 사슬 $\mathcal{C}$마다 다음과 같이 정한다.
- $\bigcup \mathcal{C} \ne X$이면 $f(\mathcal{C}) = \bigcup \mathcal{C} \cup \{k\}$이다. 여기서 $k$는 $X - \bigcup \mathcal{C}$의 가장 작은 정수이다.
- $\bigcup \mathcal{C} = X$이면 $f(\mathcal{C}) = X$이다.

1. $g_f$에 대해 좋은 사슬을 모두 구하라.
2. 가장 큰 좋은 사슬 $U$와 $f(U)$를 구하고, $f(U)$가 $U$의 엄격한 상계가 아님을 직접 확인하라.
:::

:::solution
$\bigcup \mathcal{C}$는 [[family-of-sets|집합족]]의 합집합이고 $\bigcup \mathcal{C} \subseteq X$이다. $\bigcup \mathcal{C} \ne X$이면 $X - \bigcup \mathcal{C}$는 $\{1, 2\}$의 공집합이 아닌 부분집합이므로 가장 작은 정수 $k$가 있고, $f(\mathcal{C}) \subseteq X$이다. 따라서 $f$는 함수이다. 필요한 값은 다음 둘이다.
- $\bigcup \emptyset = \emptyset$([[chain-and-initial-segment|사슬과 시작 마디]]의 (2))이므로 $f(\emptyset) = \{1\}$이고 $g_f(\emptyset) = \{\{1\}\}$이다.
- $\bigcup \{\{1\}\} = \{1\}$이므로 $f(\{\{1\}\}) = \{1, 2\} = X$이고 $g_f(\{\{1\}\}) = \{\{1\}, X\}$이다.

**(1)** 좋은 사슬은 $\emptyset$, $\{\{1\}\}$, $\{\{1\}, X\}$의 셋이다.

먼저 공집합이 아닌 좋은 사슬 $\mathcal{C}$를 보자. [[chain-and-initial-segment|사슬과 시작 마디]]의 (3)에 의해 $\emptyset$은 $\mathcal{C}$의 시작 마디이고 $\emptyset \ne \mathcal{C}$이므로 진부분 시작 마디이다. 좋은 사슬의 정의의 조건 (나)에 의해 $g_f(\emptyset) = \{\{1\}\}$은 $\mathcal{C}$의 시작 마디이고, 특히 $\{1\} \in \mathcal{C}$이다. 또 집합 $\emptyset$(곧 $\mathscr{P}(X)$의 가장 작은 원소)이 $\mathcal{C}$에 속한다면 $\emptyset \subseteq \{1\}$이고 $\{1\}$은 시작 마디 $\{\{1\}\}$에 속하므로 $\emptyset \in \{\{1\}\}$이어야 하는데, $\emptyset \ne \{1\}$이므로 그렇지 않다. 따라서 $\emptyset \notin \mathcal{C}$이다. $\{2\}$는 $\{1\}$과 비교할 수 없으므로($\{1\} \not\subseteq \{2\}$이고 $\{2\} \not\subseteq \{1\}$) 사슬 $\mathcal{C}$에 속하지 않는다. 그래서 $\{\{1\}\} \subseteq \mathcal{C} \subseteq \{\{1\}, X\}$이고 $\mathcal{C}$는 $\{\{1\}\}$이거나 $\{\{1\}, X\}$이다.

이 둘이 실제로 좋은 사슬임을 보이자.
- $\{\{1\}\}$의 부분집합은 $\emptyset$과 자기 자신뿐이므로 진부분 시작 마디는 $\emptyset$뿐이다. $g_f(\emptyset) = \{\{1\}\}$이고 $\emptyset$은 $\{\{1\}\}$의 진부분 시작 마디이며(사슬과 시작 마디의 (3)), $\{\{1\}\}$은 자기 자신의 시작 마디이므로 조건 (가), (나)가 성립한다.
- $\mathcal{D} = \{\{1\}, X\}$의 시작 마디는 $\emptyset$, $\{\{1\}\}$, $\mathcal{D}$이다. $\{X\}$는 $\{1\} \subseteq X$인데 $\{1\} \notin \{X\}$이므로 시작 마디가 아니고, $\{\{1\}\}$은 $\{1\}$보다 작거나 같은 $\mathcal{D}$의 원소가 $\{1\}$뿐이므로 시작 마디이다. 진부분 시작 마디 $\emptyset$에서는 $g_f(\emptyset) = \{\{1\}\}$이 앞의 것과 같이 조건을 만족하고 $\mathcal{D}$의 시작 마디이다. 진부분 시작 마디 $\{\{1\}\}$에서는 $g_f(\{\{1\}\}) = \mathcal{D}$이고, $\{\{1\}\}$은 $\mathcal{D}$의 진부분 시작 마디이며 $\mathcal{D}$는 자기 자신의 시작 마디이다.

$\emptyset$은 [[good-chain|좋은 사슬]]의 (1)의 (i)에 의해 좋은 사슬이다. 따라서 좋은 사슬은 위의 셋이다.

**(2)** 좋은 사슬의 (4)에 의해 $U$는 좋은 사슬 전체의 합집합이므로
$$
U = \emptyset \cup \{\{1\}\} \cup \{\{1\}, X\} = \{\{1\}, X\}
$$
이다. $\bigcup U = \{1\} \cup X = X$이므로 $f(U) = X$이다. $X \in U$이고 $X = X$이므로 $X$는 $U$의 원소 $X$보다 엄격하게 크지 않다. 곧 $f(U)$는 $U$의 엄격한 상계가 아니고, 이것은 [[chain-bounding-lemma|사슬 유계 보조정리]]의 (1)의 결론과 맞는다. 이때 $g_f(U) = U \cup \{X\} = U$이다.

$\mathscr{P}(X)$의 원소 넷 가운데 $\emptyset$과 $\{2\}$는 가장 큰 좋은 사슬에 들어가지 않는다. 좋은 사슬은 $g_f(\emptyset)$에서 시작해 $f$가 가리키는 원소만 차례로 쌓기 때문이다.
:::

:::exercise[세 쌍의 부분 선택함수]
$X = \{1, 2, 3\}$이고 $\mathcal{A} = \{\{1, 2\}, \{2, 3\}, \{1, 3\}\}$이라 하자. 부분 선택함수와 $(\operatorname{Sel}(\mathcal{A}), \subseteq)$는 [[zorn-lemma-gives-choice-function|초른 보조정리에서 선택함수로]]의 것이고, 극대 원소는 [[bounds-in-a-partially-ordered-set|부분순서집합의 상계와 최대·극대 원소]]의 것이다.

1. $\operatorname{Sel}(\mathcal{A})$의 원소는 몇 개인가? 정의역의 원소가 $0$, $1$, $2$, $3$개인 것은 각각 몇 개인가?
2. $(\operatorname{Sel}(\mathcal{A}), \subseteq)$의 극대 원소는 몇 개인가?
3. $f \in \operatorname{Sel}(\mathcal{A})$의 정의역의 원소가 $k$개이면 $f \subseteq g$인 극대 원소 $g$는 몇 개인가?
4. $\mathcal{A}$의 선택함수 가운데 단사인 것을 모두 구하라.
:::

:::solution
**(1)** 부분 선택함수 $f$는 $\mathcal{A} \times X$의 부분집합이고, [[extension-order-on-partial-functions|부분함수의 확장 순서]]의 (1)에 의해 정의역 $\operatorname{dom} f$와 그 위의 값으로 정해진다. 거꾸로 $\mathcal{A}$의 부분집합 $D$를 정하고 $A \in D$마다 $A$의 원소 하나를 값으로 정하면 부분 선택함수가 하나 생긴다. 곧 $\mathcal{A}$의 세 집합마다 "값을 정하지 않는다" 또는 그 집합의 원소 둘 가운데 하나를 고르는 세 가지가 서로 상관없이 있다. 따라서
$$
|\operatorname{Sel}(\mathcal{A})| = 3^3 = 27
$$
이다. 정의역의 원소가 $k$개인 것은 정의역 $D$를 정하는 방법이 $\binom{3}{k}$가지이고 그 위의 값이 $2^k$가지이므로 $k = 0, 1, 2, 3$에서 차례로 $1$, $6$, $12$, $8$개이다. 합은 $27$이다.

**(2)** [[zorn-lemma-gives-choice-function|초른 보조정리에서 선택함수로]]의 (3)에 의해 극대 원소는 정확히 정의역이 $\mathcal{A}$인 부분 선택함수, 곧 $\mathcal{A}$의 선택함수이다. (1)에서 그런 것은 $8$개이다.

**(3)** $2^{3 - k}$개이다. [[extension-order-on-partial-functions|부분함수의 확장 순서]]의 (2)에 의해 $f \subseteq g$인 것은 정확히 $g$가 $f$의 확장일 때, 곧 $g$가 $\operatorname{dom} f$ 위에서 $f$와 같은 값을 가질 때이다. 극대 원소 $g$는 (2)에 의해 정의역이 $\mathcal{A}$이므로, 정해야 하는 것은 $\operatorname{dom} f$ 밖의 $3 - k$개 집합에서의 값이고 각각 $2$가지이다. 예를 들어 $f = \emptyset$이면 $8$개 모두이고, $f$가 극대 원소이면 $f$ 자신 하나이다.

**(4)** 선택함수 $c$가 단사이면 세 값 $c(\{1, 2\})$, $c(\{2, 3\})$, $c(\{1, 3\})$이 서로 다르다.
- $c(\{1, 2\}) = 1$이면 $c(\{1, 3\}) \ne 1$이므로 $c(\{1, 3\}) = 3$이고, 그러면 $c(\{2, 3\}) \ne 3$이므로 $c(\{2, 3\}) = 2$이다.
- $c(\{1, 2\}) = 2$이면 $c(\{2, 3\}) \ne 2$이므로 $c(\{2, 3\}) = 3$이고, 그러면 $c(\{1, 3\}) \ne 3$이므로 $c(\{1, 3\}) = 1$이다.

두 경우 모두 세 값이 $1, 2, 3$으로 서로 다르므로 실제로 단사이다. 따라서 단사인 선택함수는
$$
\begin{aligned}
&\{(\{1, 2\}, 1), (\{2, 3\}, 2), (\{1, 3\}, 3)\}, \\
&\{(\{1, 2\}, 2), (\{2, 3\}, 3), (\{1, 3\}, 1)\}
\end{aligned}
$$
의 둘이고, 나머지 $6$개의 선택함수는 단사가 아니다.
:::

:::exercise[사슬에 원소를 주는 함수의 좋은 사슬은 정렬되어 있다]
$(P, \preceq)$를 [[partial-order|부분순서집합]]이라 하고 $\prec$를 그 엄격한 부분이라 하자. 낱말과 기호는 [[good-chain|좋은 사슬]]과 [[chain-bounding-lemma|사슬 유계 보조정리]]의 것이고, 정렬 순서는 [[well-ordered-set|정렬집합]]의 것이다.

1. $f : \operatorname{Ch}(P) \to P$가 함수이고 $C$가 $g_f$에 대해 좋은 사슬이라 하자. $C$의 공집합이 아닌 모든 부분집합이 $(P, \preceq)$에서 최소 원소를 가짐을 보이고, $\preceq$를 $C$로 제한한 순서가 $C$ 위의 정렬 순서임을 보여라.
2. $(\mathbb{Z}, \le)$([[partial-order|부분순서와 전순서]]의 (6)의 (i))에서, $\mathbb{Z}$ 자신이 좋은 사슬이 되는 함수 $g : \mathscr{P}(\mathbb{Z}) \to \mathscr{P}(\mathbb{Z})$가 있음을 보여라. 곧 (1)의 결론은 $g$가 $g_f$ 꼴이 아니면 성립하지 않을 수 있다.
:::

:::solution
**(1)** $E \subseteq C$가 공집합이 아니라 하고
$$
S = \{x \in C : \text{모든 } e \in E \text{에서 } x \prec e\}
$$
로 두자.

$S$는 $C$의 시작 마디이다. $x \in S$이고 $y \in C$, $y \preceq x$라 하자. $e \in E$이면 $y \preceq x \preceq e$에서 $y \preceq e$이고, $y = e$라면 $e \preceq x$와 $x \preceq e$에서 $x = e$가 되어 $x \prec e$에 어긋나므로 $y \prec e$이다. 곧 $y \in S$이다. 또 $e_0 \in E$를 하나 잡으면 $e_0 \in C$이지만 $e_0 \prec e_0$가 아니므로 $e_0 \notin S$이다. 따라서 $S$는 $C$의 진부분 시작 마디이다.

$S \subseteq C$이므로 $S$는 사슬이고([[chain-and-initial-segment|사슬과 시작 마디]]의 (1)의 (i)) $g_f(S) = S \cup \{f(S)\}$이다. [[good-chain|좋은 사슬]]의 (1)의 (ii)에 의해 $S \subseteq g_f(S) \subseteq C$이고 $S \ne g_f(S)$이므로 $f(S) \in C$이고 $f(S) \notin S$이다. 또 좋은 사슬의 정의의 조건 (나)에 의해 $g_f(S)$는 $C$의 시작 마디이다.

$f(S) \notin S$이므로 $f(S) \prec e$가 아닌 $e \in E$가 있다. $C$가 사슬이므로 $f(S) \preceq e$이거나 $e \preceq f(S)$인데, 앞의 경우에는 $f(S) \prec e$가 아니므로 $e = f(S)$이다. 어느 경우에나 $e \preceq f(S)$이다. $g_f(S)$가 $C$의 시작 마디이고 $f(S) \in g_f(S)$이므로 $e \in g_f(S) = S \cup \{f(S)\}$이다. $e \prec e$가 아니므로 $e \notin S$이고, 따라서 $e = f(S)$이다. 곧 $f(S) \in E$이다.

$f(S)$가 $E$의 하계임을 보이자. $e' \in E$에서 $f(S) \preceq e'$가 아니라면, $C$가 사슬이므로 $e' \preceq f(S)$이고 $e' \ne f(S)$이다. 위와 같이 $e' \in g_f(S)$이고 $e' \notin S$이므로 $e' = f(S)$가 되어 어긋난다. 따라서 $f(S)$는 $E$의 최소 원소이다.

$C$의 공집합이 아닌 부분집합 $E$의 $(P, \preceq)$에서의 최소 원소는 [[bounds-in-a-partially-ordered-set|부분순서집합의 상계와 최대·극대 원소]]의 (8)의 (i)에 의해 제한한 순서 $(C, \preceq)$에서의 최소 원소이기도 하다. 따라서 [[well-ordered-set|정렬집합]]의 (1)에 의해 $\preceq$를 $C$로 제한한 순서는 $C$ 위의 정렬 순서이다. 특히 [[chain-bounding-lemma|사슬 유계 보조정리]]의 (1)의 사슬 $U$도 정렬되어 있다.

**(2)** 정수 $n$마다 $Z_{\le n} = \{x \in \mathbb{Z} : x \le n\}$로 쓰자. 먼저 $\mathbb{Z}$의 시작 마디는 $\emptyset$, $\mathbb{Z}$, $Z_{\le n}$ 꼴뿐임을 보이자. $S$가 $\mathbb{Z}$의 시작 마디이고 $S \ne \emptyset$, $S \ne \mathbb{Z}$라 하자. $z \in \mathbb{Z} - S$를 잡으면, $y \in S$에서 $z \le y$라면 시작 마디이므로 $z \in S$가 되어 어긋나므로 [[well-ordering-principle|정렬 원리]]의 (Z5)에 의해 $y < z$이다. 곧 $S$는 위로 유계이고 공집합이 아니므로 정렬 원리의 4번 명제에 의해 최대 원소 $n$을 갖는다. 그러면 $S \subseteq Z_{\le n}$이고, $x \le n$이면 시작 마디이므로 $x \in S$이어서 $S = Z_{\le n}$이다. $Z_{\le n}$의 최대 원소는 $n$이므로 $n$은 $Z_{\le n}$에서 하나로 정해진다(정렬 원리의 1번 명제).

이제 $g(\emptyset) = Z_{\le 0}$, 정수 $n$마다 $g(Z_{\le n}) = Z_{\le n + 1}$로 두고, 그 밖의 $A \subseteq \mathbb{Z}$에서는 $g(A) = A$로 두자. 위의 까닭으로 $g$는 함수이다. $\mathbb{Z}$는 $\le$가 전순서이므로 사슬이고([[chain-and-initial-segment|사슬과 시작 마디]]의 (1)의 (ii)), 그 진부분 시작 마디는 $\emptyset$과 $Z_{\le n}$들이다.
- $S = \emptyset$: $0 \in Z_{\le 0}$이므로 $\emptyset$은 $Z_{\le 0}$의 진부분 시작 마디이다(사슬과 시작 마디의 (3)).
- $S = Z_{\le n}$: $x \le y \le n$이면 (Z6)에 의해 $x \le n$이므로 $Z_{\le n}$은 $Z_{\le n + 1}$의 시작 마디이고, (L3)과 (L1)에 의해 $n + 1 \le n$이 아니므로 $n + 1 \notin Z_{\le n}$이어서 진부분이다.

또 $Z_{\le 0}$과 $Z_{\le n + 1}$은 위와 같은 까닭으로 $\mathbb{Z}$의 시작 마디이다. 따라서 조건 (가), (나)가 모두 성립하고 $\mathbb{Z}$는 $g$에 대해 좋은 사슬이다. 그런데 $\mathbb{Z}$ 자신은 최소 원소를 갖지 않는다. $x \in \mathbb{Z}$이면 (L3)에 의해 $x - 1 < x$이기 때문이다. 따라서 $\le$는 $\mathbb{Z}$ 위의 정렬 순서가 아니다.

(1)의 증명에서 쓴 것은 $g_f(S)$가 $S$에 원소를 꼭 하나 더한 것이라는 점이다. (2)의 $g$는 $\emptyset$에 원소를 무한히 많이 한꺼번에 더하므로 이 논법이 통하지 않는다.
:::

:::exercise[고정점이 하나뿐일 때와 가장 작은 고정점]
$(P, \preceq)$가 [[partial-order|부분순서집합]]이고 $P$의 모든 사슬이 $(P, \preceq)$에서 상한을 가지며, 함수 $h : P \to P$가 모든 $x \in P$에서 $x \preceq h(x)$를 만족한다고 하자. 고정점은 [[bourbaki-witt-theorem|부르바키–비트 고정점 정리]]의 것이다.

1. $h$의 고정점이 하나뿐이면 그것은 $P$의 최대 원소임을 보여라.
2. $P = \{m, a, b\}$(세 원소는 서로 다르다) 위의 관계 ${\preceq} = \{(m, m), (a, a), (b, b), (m, a), (m, b)\}$와 $h(m) = a$, $h(a) = a$, $h(b) = b$를 보자. 이것이 위의 가정을 만족함을 보이고, $m \preceq x$인 $h$의 고정점 $x$ 가운데 가장 작은 것이 없음을 보여라.
:::

:::solution
**(1)** 하나뿐인 고정점을 $x^*$라 하자. $a \in P$이면 [[bourbaki-witt-theorem|부르바키–비트 고정점 정리]]의 (3)에 의해 $a \preceq x$인 $h$의 고정점 $x$가 있고, 고정점은 $x^*$뿐이므로 $a \preceq x^*$이다. $x^* \in P$이고 $P$의 모든 원소보다 크거나 같으므로 $x^*$는 $P$의 최대 원소이다.

**(2)** 관계는 반사적이다. 대각선 밖의 쌍 $(m, a)$, $(m, b)$의 거꾸로 된 쌍이 없으므로 반대칭적이다. $x \preceq y$이고 $y \preceq z$일 때 두 쌍 가운데 하나가 대각선의 쌍이면 $(x, z)$는 다른 쌍과 같고, 대각선 밖의 두 쌍이 이어지는 경우는 없다($(m, a)$와 $(m, b)$의 둘째 자리 $a$, $b$에서 시작하는 대각선 밖의 쌍이 없다). 따라서 부분순서이다.

$a$와 $b$는 비교할 수 없으므로 사슬은 $\emptyset$, $\{m\}$, $\{a\}$, $\{b\}$, $\{m, a\}$, $\{m, b\}$의 여섯이다. $m$은 $P$의 최소 원소이므로 [[bounds-in-a-partially-ordered-set|부분순서집합의 상계와 최대·극대 원소]]의 (7)에 의해 $\sup \emptyset = m$이다. 나머지 다섯 사슬은 각각 최대 원소 $m$, $a$, $b$, $a$, $b$를 가지므로 같은 항목의 (4)에 의해 그것이 상한이다. 곧 모든 사슬이 상한을 갖는다. $m \preceq a = h(m)$, $a \preceq h(a)$, $b \preceq h(b)$이므로 $h$도 가정을 만족한다.

$h(m) = a \ne m$이므로 고정점은 $a$와 $b$이고, 둘 다 $m \preceq x$를 만족한다. 그 가운데 가장 작은 것이 있다면 $\{a, b\}$의 최소 원소인데, $a \preceq b$도 $b \preceq a$도 아니므로 $\{a, b\}$에는 최소 원소가 없다. 따라서 부르바키–비트 고정점 정리의 (3)이 주는 "$m$ 위의 고정점"은 하나로 정해지지 않을 수 있다. 이 $P$에는 최대 원소가 없고 고정점이 둘이므로 (1)과도 맞는다.

$h(m) = m$으로 바꾸면 $m$이 고정점이 되어 $m$ 위의 가장 작은 고정점 $m$이 생긴다. 가장 작은 고정점이 없게 만든 것은 $h$가 $m$을 $a$ 쪽으로 올려도 $b$가 그대로 고정점으로 남는 것이다.
:::

:::exercise[상한이 없어도 극대 원소가 고정점이 되는 경우]
$(P, \preceq)$를 [[partial-order|부분순서집합]]이라 하고 $\prec$를 그 엄격한 부분이라 하자. 사슬은 [[chain-and-initial-segment|사슬과 시작 마디]]의 것, 상계·상한·극대 원소는 [[bounds-in-a-partially-ordered-set|부분순서집합의 상계와 최대·극대 원소]]의 것, 선택함수는 [[choice-function|선택함수]]의 것이다.

1. $P$의 모든 사슬이 $P$ 안에 상계를 갖고 $P$에 선택함수가 있다고 하자. 모든 $x \in P$에서 $x \preceq h(x)$인 함수 $h : P \to P$는 고정점을 가짐을 보여라. 더 자세히, $P$의 극대 원소는 모두 $h$의 고정점이다.
2. $P = \{a, b, c, d\}$(네 원소는 서로 다르다) 위의 관계 ${\preceq} = \{(x, x) : x \in P\} \cup \{(a, c), (a, d), (b, c), (b, d)\}$를 보자. 사슬 $\emptyset$이 상한을 갖지 않아 [[bourbaki-witt-theorem|부르바키–비트 고정점 정리]]의 가정이 성립하지 않지만, 모든 $x \in P$에서 $x \preceq h(x)$인 함수 $h : P \to P$는 모두 고정점을 가짐을 보여라. 그런 $h$는 몇 개인가?
:::

:::solution
**(1)** [[zorn-lemma|초른 보조정리]]의 (3)에 의해 $P$는 극대 원소를 갖는다. $m$이 $P$의 극대 원소라 하자. 가정에 의해 $m \preceq h(m)$이고, $h(m) \ne m$이라면 $m \prec h(m)$이며 $h(m) \in P$이므로 $m$이 극대 원소라는 것에 어긋난다. 따라서 $h(m) = m$이다.

**(2)** 관계는 반사적이다. 대각선 밖의 네 쌍은 첫째 자리가 $a$, $b$이고 둘째 자리가 $c$, $d$이므로 거꾸로 된 쌍이 없어 반대칭적이고, $c$, $d$에서 시작하는 대각선 밖의 쌍이 없으므로 대각선 밖의 두 쌍이 이어지는 경우가 없어 추이적이다. 따라서 부분순서이다.

$a$, $b$는 비교할 수 없고 $c$, $d$도 비교할 수 없으므로 사슬은 $\emptyset$, 원소 하나인 넷, $\{a, c\}$, $\{a, d\}$, $\{b, c\}$, $\{b, d\}$의 아홉이다. 각 사슬은 상계를 갖는다. $\emptyset$은 모든 원소를 상계로 갖고([[bounds-in-a-partially-ordered-set|부분순서집합의 상계와 최대·극대 원소]]의 (7)), $\{a\}$와 $\{a, c\}$, $\{b, c\}$, $\{c\}$는 $c$를, $\{b\}$와 $\{a, d\}$, $\{b, d\}$, $\{d\}$는 $d$를 상계로 갖는다. 그런데 $P$에는 최소 원소가 없다($a$와 $b$가 비교할 수 없다). 같은 항목의 (7)에 의해 $\emptyset$은 상한을 갖지 않고, 부르바키–비트 고정점 정리의 가정이 성립하지 않는다.

$P$는 원소가 넷인 [[finite-set|유한집합]]이므로 [[choice-function|선택함수]]의 (4)에 의해 선택함수가 있다. 따라서 (1)을 쓸 수 있고, $P$의 극대 원소가 모두 고정점이다. $c$보다 엄격하게 큰 원소와 $d$보다 엄격하게 큰 원소가 없으므로 $c$와 $d$는 극대 원소이고, 모든 $h$에서 $h(c) = c$, $h(d) = d$이다. 이것은 직접도 보인다. $c \preceq h(c)$인 $h(c)$는 $c$뿐이고 $d$도 같다.

$h$를 세자. $h(c) = c$, $h(d) = d$로 정해지고, $a \preceq h(a)$인 값은 $a$, $c$, $d$의 셋, $b \preceq h(b)$인 값은 $b$, $c$, $d$의 셋이다. 따라서 그런 $h$는 $3 \cdot 3 = 9$개이고, 모두 $c$와 $d$를 고정점으로 갖는다.

(1)의 가정 "상계를 갖는다"는 부르바키–비트 고정점 정리의 가정 "상한을 갖는다"보다 약하다. 그 대신 (1)은 선택함수를 가정해 초른 보조정리를 쓴다. 이 $P$처럼 유한집합이면 선택함수를 따로 가정하지 않아도 된다.
:::
