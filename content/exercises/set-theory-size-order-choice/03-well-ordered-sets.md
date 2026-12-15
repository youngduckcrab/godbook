---
written_by: Claude
status: reviewed
sources:
  - ref: open-logic-project-text
    loc: "The General Idea of an Ordinal 절, content/set-theory/ordinals/idea.tex:21–62"
    note: "문제 '음이 아닌 정수 뒤에 음의 정수를 둔 정렬'의 순서는 출처 idea.tex:42–62 의 '짝수 뒤에 홀수를 둔 순서'(출처는 'ω-sequence 뒤에 또 하나의 ω-sequence'라고 적는다)와 같은 모양이고, 문제의 3이 그 순서동형사상을 구한다. 문제 '1을 맨 뒤로 보낸 정렬의 시작 마디 전체'가 쓰는 순서는 출처 idea.tex:21–39 의 '0 을 맨 뒤로 옮긴 순서'와 같은 모양이다(출처는 0 부터 센다)."
added: 2026-12-15
---

:::exercise[음이 아닌 정수 뒤에 음의 정수를 둔 정렬]
정수 전체의 집합 $\mathbb{Z}$ 위의 관계 $R$를, $x, y \in \mathbb{Z}$에 대하여 $x R y$인 것이 정확히 다음 셋 가운데 하나가 성립할 때로 정한다.

- $0 \le x$, $0 \le y$이고 $x \le y$이다.
- $x < 0$, $y < 0$이고 $y \le x$이다.
- $0 \le x$이고 $y < 0$이다.

곧 원소를 앞부터 적으면 $0, 1, 2, \dots$가 끝없이 이어지고 그 모두의 뒤에 $-1, -2, -3, \dots$가 온다.

1. $R$이 $\mathbb{Z}$ 위의 정렬 순서임을 보여라.
2. $(\mathbb{Z}, R)$의 최소 원소, $5$의 다음 원소, $-5$의 다음 원소를 구하고, 극한 원소를 모두 구하라. 최대 원소가 있는가?
3. $(\mathbb{Z}, R)$은 $(\mathbb{N}, \le)$와 순서동형인가? [[well-orders-of-products-and-sums|사전식 곱과 이어 붙인 합의 정렬]]의 (4)의 (iii)의 $(\mathbb{N}, \preceq_2)$(짝수 뒤에 홀수를 둔 순서)와는 순서동형인가?
:::

:::solution
낱말은 [[well-ordered-set|정렬집합]]의 것이다. 정수의 부등식은 [[prime-number]]의 (Z1)과 [[well-ordering-principle|정렬 원리]]의 (Z5)–(Z8), (L1)–(L3)으로 다룬다.

**(1)** $(\mathbb{N}, \le)$는 정렬집합의 (7)의 (i)에 의해 정렬집합이다. $(\mathbb{N}, \le)$ 뒤에 $(\mathbb{N}, \le)$를 이어 붙인 $(U, \preceq_{\mathrm{sum}})$([[lexicographic-and-ordered-sum|사전식 순서와 이어 붙인 순서]]의 것, $U = (\mathbb{N} \times \{0\}) \cup (\mathbb{N} \times \{1\})$)은 사전식 곱과 이어 붙인 합의 정렬의 (2)에 의해 정렬집합이다. 함수 $g : \mathbb{Z} \to U$를
$$
g(x) = \begin{cases} (x + 1, 0) & (0 \le x) \\ (-x, 1) & (x < 0) \end{cases}
$$
로 정한다. $0 \le x$이면 $1 \le x + 1$이고, $x < 0$이면 $0 < -x$이므로 (Z1)에 의해 $1 \le -x$여서 두 값은 $U$의 원소이다. $g(x) = g(y)$라 하자. 사전식 순서와 이어 붙인 순서의 (4)에 의해 꼬리표가 같으므로, 둘 다 $0$이면 $x + 1 = y + 1$에서 $x = y$이고, 둘 다 $1$이면 $-x = -y$에서 $x = y$이다. 따라서 $g$는 단사이다.

정렬집합의 (5)의 (ii)에 의해 $R_g = \{(x, y) \in \mathbb{Z} \times \mathbb{Z} : g(x) \preceq_{\mathrm{sum}} g(y)\}$는 $\mathbb{Z}$ 위의 정렬 순서이다. $R_g = R$임을 $\preceq_{\mathrm{sum}}$의 정의로 경우를 나눠 본다.

- $0 \le x$, $0 \le y$: 두 꼬리표가 $0$이므로 $g(x) \preceq_{\mathrm{sum}} g(y)$인 것은 정확히 $x + 1 \le y + 1$, 곧 $x \le y$일 때이다.
- $x < 0$, $y < 0$: 두 꼬리표가 $1$이므로 정확히 $-x \le -y$, 곧 $y \le x$일 때이다.
- $0 \le x$, $y < 0$: 꼬리표가 $0$과 $1$이므로 늘 성립한다.
- $x < 0$, $0 \le y$: 꼬리표가 $1$과 $0$이므로 성립하지 않는다. 이때 $R$의 세 조건도 모두 깨진다.

따라서 $R = R_g$는 정렬 순서이다.

**(2)** $R$의 엄격한 부분을 $\prec$로 쓴다. (1)의 경우 나누기에서 $x \prec y$인 것은 정확히 "$0 \le x < y$", "$y < x < 0$", "$0 \le x$이고 $y < 0$" 가운데 하나일 때이다.

- 최소 원소는 $0$이다. $0 \le y$이면 $0 \le y$이므로 $0 R y$이고, $y < 0$이면 셋째 조건으로 $0 R y$이다.
- $5$보다 뒤의 원소는 $5 < y$인 정수와 음의 정수 전체이다. $5 < y$이면 (Z1)에 의해 $6 \le y$이므로 $6 R y$이고, 음의 정수 $y$에도 $6 R y$이다. $5 \prec 6$이므로 $5$의 다음 원소는 $6$이다.
- $-5$보다 뒤의 원소는 $y < -5$인 정수 $y$이다. 그런 $y$는 (Z1)에 의해 $y + 1 \le -5$, 곧 $y \le -6$이므로 $-6 R y$이다. $-5 \prec -6$이므로 $-5$의 다음 원소는 $-6$이다.
- 같은 셈으로 $0 \le b$이면 $b$의 다음 원소는 $b + 1$이고, $b < 0$이면 $b$의 다음 원소는 $b - 1$이다. 그래서 $1$ 이상인 $a$는 $a - 1$의 다음 원소이고, $-2$ 이하인 $a$는 $a + 1$의 다음 원소이다($a \le -2$이면 $a + 1 \le -1 < 0$이고 $(a + 1) - 1 = a$). 이런 $a$와 최소 원소 $0$은 정렬집합의 (6)의 (ii)에 의해 극한 원소가 아니다.
- $-1$은 극한 원소이다. $-1 < x < 0$인 정수 $x$는 없으므로((Z1)) $-1$보다 앞의 원소는 음이 아닌 정수 전체이고, 이 집합은 공집합이 아니며, 그 원소 $b$마다 $b \prec b + 1$이므로 최대 원소를 갖지 않는다.

정수는 $0$이거나, $1$ 이상이거나, $-1$이거나, $-2$ 이하이므로(Z1), 극한 원소는 $-1$ 하나뿐이다. 모든 $b$에 다음 원소가 있으므로 정렬집합의 (6)의 (i)에 의해 어느 원소도 최대 원소가 아니다. 최대 원소는 없다.

**(3)** $(\mathbb{N}, \le)$에는 극한 원소가 없고(정렬집합의 (7)의 (i)) $(\mathbb{Z}, R)$에는 극한 원소 $-1$이 있으므로, 사전식 곱과 이어 붙인 합의 정렬의 (3)의 마지막 문장에 의해 둘은 순서동형이 아니다.

$(\mathbb{N}, \preceq_2)$와는 순서동형이다. 자연수는 짝수이거나 홀수이고 둘 다는 아니다([[even-and-odd|짝수와 홀수]]). 짝수인 자연수는 자연수 $k$로 $2k$로, 홀수인 자연수는 자연수 $k$로 $2k - 1$로 쓰고, 이 $k$는 하나뿐이다. 함수 $\varphi : \mathbb{N} \to \mathbb{Z}$를 $\varphi(2k) = k - 1$, $\varphi(2k - 1) = -k$로 정한다. 짝수의 상은 음이 아닌 정수 전체이고 홀수의 상은 음의 정수 전체이며, 각 부분에서 $k$가 다르면 값이 다르므로 $\varphi$는 전단사이다. 경우를 나눠 $x \preceq_2 y$와 $\varphi(x) R \varphi(y)$가 같은 조건임을 본다.

- $x = 2k$, $y = 2l$: $x \preceq_2 y$인 것은 정확히 $2k \le 2l$, 곧 $k \le l$일 때이고, $\varphi(x) R \varphi(y)$인 것은 정확히 $k - 1 \le l - 1$, 곧 $k \le l$일 때이다.
- $x = 2k - 1$, $y = 2l - 1$: 앞의 것은 정확히 $k \le l$일 때이고, 뒤의 것은 둘 다 음수이므로 정확히 $-l \le -k$, 곧 $k \le l$일 때이다.
- $x$가 짝수, $y$가 홀수: 둘 다 성립한다. $x$가 홀수, $y$가 짝수: 둘 다 성립하지 않는다.

따라서 $\varphi$는 $(\mathbb{N}, \preceq_2)$에서 $(\mathbb{Z}, R)$로의 순서동형사상이다. [[strictly-order-preserving-maps-on-well-ordered-sets|정렬집합 위의 엄격하게 순서를 지키는 함수]]의 (3)에 의해 이런 순서동형사상은 $\varphi$ 하나뿐이다. $\varphi(1) = -1$은 $(\mathbb{N}, \preceq_2)$의 극한 원소 $1$이 $(\mathbb{Z}, R)$의 극한 원소 $-1$로 간다는 것이고, 사전식 곱과 이어 붙인 합의 정렬의 (3)의 (iii)과 맞는다.
:::

:::exercise[1을 맨 뒤로 보낸 정렬의 시작 마디 전체]
$(W, \preceq_1)$을 [[well-orders-of-products-and-sums|사전식 곱과 이어 붙인 합의 정렬]]의 (4)의 (ii)의 정렬집합 $(\mathbb{N}, \preceq_1)$($1$을 맨 뒤로 보낸 순서)이라 하고, $\operatorname{Seg}(W)$를 [[initial-segments-of-well-ordered-sets|정렬집합의 시작 마디]]의 것이라 하자.

1. $\operatorname{Seg}(W)$의 원소를 모두 적어라.
2. 정렬집합 $(\operatorname{Seg}(W), \subseteq)$의 최대 원소와 극한 원소를 모두 구하라.
3. $(\operatorname{Seg}(W), \subseteq)$는 $(W, \preceq_1)$과 순서동형인가?
:::

:::solution
$\prec_1$은 $\preceq_1$의 엄격한 부분이고, 낱말은 [[well-ordered-set|정렬집합]]의 것이다. $\preceq_1$의 정의에서 $x \prec_1 y$인 것은 정확히 "$x \ne 1$, $y \ne 1$이고 $x < y$"이거나 "$x \ne 1$이고 $y = 1$"일 때이다.

**(1)** 정렬집합의 시작 마디의 (1)에 의해 $W$의 시작 마디는 $W = \mathbb{N}$ 자신과 $a \in \mathbb{N}$에 대한 $W_{\prec_1 a}$이다. 위의 꼴에서 $W_{\prec_1 1} = \mathbb{N} - \{1\}$이고, $n \ge 2$이면 $W_{\prec_1 n} = \{x \in \mathbb{N} : x \ne 1,\ x < n\} = \{2, \dots, n - 1\}$이다($n = 2$이면 공집합). 따라서
$$
\begin{aligned}
\operatorname{Seg}(W) = \{&\emptyset, \{2\}, \{2, 3\}, \\
&\{2, 3, 4\}, \dots\} \\
&\cup \{\mathbb{N} - \{1\}, \mathbb{N}\}
\end{aligned}
$$
이다. 곧 $\operatorname{Seg}(W)$의 원소는 $n \ge 2$인 $\{2, \dots, n - 1\}$과 $\mathbb{N} - \{1\}$과 $\mathbb{N}$이다.

**(2)** 정렬집합의 시작 마디의 (3)의 (i)에 의해 최대 원소는 $\mathbb{N}$이다.

- $\mathbb{N} - \{1\}$은 극한 원소이다. 이것보다 엄격하게 작은 원소는 $\{2, \dots, n - 1\}$($n \ge 2$) 꼴 전체이다. 이 집합은 $\emptyset$을 품어 공집합이 아니고, 그 원소 $\{2, \dots, n - 1\}$마다 더 큰 원소 $\{2, \dots, n\}$이 있으므로 최대 원소가 없다.
- $\mathbb{N}$은 $\mathbb{N} - \{1\}$의 다음 원소이다. $\mathbb{N}$보다 엄격하게 작은 원소는 $\mathbb{N}$이 아닌 원소 전체이고, 그 가운데 최대 원소는 $\mathbb{N} - \{1\}$이다($\{2, \dots, n - 1\} \subseteq \mathbb{N} - \{1\}$). 정렬집합의 (6)의 (ii)에 의해 $\mathbb{N}$은 극한 원소가 아니다.
- $\emptyset$은 최소 원소이고, $n \ge 3$이면 $\{2, \dots, n - 1\}$은 $\{2, \dots, n - 2\}$의 다음 원소이다. $\{2, \dots, n - 2\}$보다 엄격하게 큰 원소는 $m \ge n$인 $\{2, \dots, m - 1\}$과 $\mathbb{N} - \{1\}$, $\mathbb{N}$이고 그 가운데 가장 작은 것이 $\{2, \dots, n - 1\}$이기 때문이다. 정렬집합의 (6)의 (ii)에 의해 이들은 극한 원소가 아니다.

따라서 극한 원소는 $\mathbb{N} - \{1\}$ 하나뿐이다.

**(3)** 순서동형이 아니다. $(W, \preceq_1)$의 최대 원소 $1$은 극한 원소이다. $W_{\prec_1 1} = \mathbb{N} - \{1\}$은 공집합이 아니고, 그 원소 $x$마다 $x \prec_1 x + 1$이며 $x + 1 \ne 1$이어서 최대 원소가 없기 때문이다. 순서동형사상 $\psi : W \to \operatorname{Seg}(W)$가 있다면 [[well-orders-of-products-and-sums|사전식 곱과 이어 붙인 합의 정렬]]의 (3)의 (i)에 의해 $\psi(1)$은 최대 원소 $\mathbb{N}$이고, (3)의 (iii)에 의해 $\mathbb{N}$은 극한 원소여야 한다. (2)에서 $\mathbb{N}$은 극한 원소가 아니므로 어긋난다.

실제로는 정렬집합의 시작 마디의 (3)의 (iv)에 의해 $\sigma_W$가 $(W, \preceq_1)$에서 $(\operatorname{Seg}(W) - \{W\}, \subseteq)$로의 순서동형사상이고, $\operatorname{Seg}(W) - \{W\}$는 $\operatorname{Seg}(W)$에서 $W$보다 엄격하게 작은 원소 전체이므로, [[comparison-of-well-ordered-sets|정렬집합의 비교 정리]]의 뜻으로 $(W, \preceq_1)$은 $(\operatorname{Seg}(W), \subseteq)$보다 짧다.
:::

:::exercise[거꾸로 해도 정렬인 정렬집합]
$(W, \preceq)$가 정렬집합이라 하자. 거꾸로 된 순서 $(W, \succeq)$([[partial-order|부분순서와 전순서]]의 (5))도 정렬 순서인 것은 정확히 $W$가 [[finite-set|유한집합]]일 때임을 증명하라.
:::

:::solution
낱말은 [[well-ordered-set|정렬집합]]의 것이고 $\prec$는 $\preceq$의 엄격한 부분이다.

**$W$가 유한이면.** $\preceq$는 정렬 순서이므로 전순서이고, 부분순서와 전순서의 (5)에 의해 $\succeq$도 전순서이다. 정렬집합의 (7)의 (iii)에 의해 유한집합 위의 전순서 $\succeq$는 정렬 순서이다.

**$\succeq$가 정렬 순서이면.** [[bounds-in-a-partially-ordered-set|부분순서집합의 상계와 최대·극대 원소]]의 (1)에 의해 $(W, \succeq)$에서의 최소 원소는 $(W, \preceq)$에서의 최대 원소이다. 그래서 가정은 "$W$의 공집합이 아닌 부분집합은 모두 $(W, \preceq)$에서 최대 원소를 갖는다"는 것이다.

$S = \{a \in W : W_{\preceq a} \text{가 유한집합이다}\}$로 두고 [[transfinite-induction|초한 귀납법]]의 (1)로 $S = W$를 보인다. $a \in W$이고 $W_{\prec a} \subseteq S$라 하자.

- $W_{\prec a} = \emptyset$이면 $W_{\preceq a} = \{a\}$이다([[initial-segments-of-well-ordered-sets|정렬집합의 시작 마디]]의 (5)). 이것은 원소를 $1$개 갖는 유한집합이다.
- $W_{\prec a} \ne \emptyset$이면 가정에 의해 그 최대 원소 $b$가 있다. $W_{\prec a} = W_{\preceq b}$이다. $x \prec a$이면 $x \preceq b$이고, $x \preceq b$이면 $b \prec a$와 [[partial-order|부분순서와 전순서]]의 (1)의 (iv)에 의해 $x \prec a$이기 때문이다. $b \in W_{\prec a} \subseteq S$이므로 $W_{\prec a} = W_{\preceq b}$는 원소를 $n$개 갖는 유한집합이다($n \ge 0$인 정수). $a \notin W_{\prec a}$이므로 [[adding-or-removing-an-element|원소 하나를 더하거나 빼기]]의 (a)에 의해 $W_{\preceq a} = W_{\prec a} \cup \{a\}$는 원소를 $n + 1$개 갖는다.

어느 경우나 $a \in S$이므로 $S = W$이다. 이제 $W = \emptyset$이면 $W$는 유한집합이다. $W \ne \emptyset$이면 가정에 의해 $W$의 최대 원소 $M$이 있고, $W_{\preceq M} = W$이므로($M \in S$) $W$는 유한집합이다.

예를 들어 $(\mathbb{N}, \le)$는 정렬집합이고 $\mathbb{N}$은 유한집합이 아니므로([[natural-numbers-are-infinite|자연수 전체는 무한집합]]) $(\mathbb{N}, \ge)$는 정렬 순서가 아니다.
:::

:::exercise[짝수 뒤에 홀수를 둔 정렬과 자연수의 순서쌍]
$(\mathbb{N}, \preceq_2)$를 [[well-orders-of-products-and-sums|사전식 곱과 이어 붙인 합의 정렬]]의 (4)의 (iii)의 정렬집합(짝수 뒤에 홀수)이라 하고, $(\mathbb{N} \times \mathbb{N}, \preceq_{\mathrm{lex}})$를 [[well-ordered-set-examples|정렬집합의 예]]의 (1)의 정렬집합이라 하자.

1. $(\mathbb{N}, \preceq_2)$가 $(\mathbb{N} \times \mathbb{N}, \preceq_{\mathrm{lex}})$보다 짧음을 보이고, $(\mathbb{N}, \preceq_2)$와 $\{x \in \mathbb{N} \times \mathbb{N} : x \prec_{\mathrm{lex}} b\}$가 순서동형인 $b$를 구하라. 그런 $b$는 몇 개인가?
2. $(\mathbb{N} \times \mathbb{N}, \preceq_{\mathrm{lex}})$에서 $(\mathbb{N}, \preceq_2)$로의 엄격하게 순서를 지키는 함수가 있는가? 두 집합의 크기는 어떤가?
:::

:::solution
"짧다"는 [[comparison-of-well-ordered-sets|정렬집합의 비교 정리]]의 것이다.

**(1)** $b = (3, 1)$로 둔다. 정렬집합의 예의 (1)의 (iii)에 의해 $(3, 1)$보다 엄격하게 작은 원소 전체는 $\{1, 2\} \times \mathbb{N}$이다. 짝수인 자연수를 $2k$, 홀수인 자연수를 $2k - 1$($k \in \mathbb{N}$, [[even-and-odd|짝수와 홀수]])로 쓰고, $\psi : \mathbb{N} \to \{1, 2\} \times \mathbb{N}$을 $\psi(2k) = (1, k)$, $\psi(2k - 1) = (2, k)$로 정한다. $\psi$는 전단사이다(짝수는 $\{1\} \times \mathbb{N}$으로, 홀수는 $\{2\} \times \mathbb{N}$으로 하나씩 간다). [[lexicographic-and-ordered-sum|사전식 순서와 이어 붙인 순서]]의 (1)에 의해 $(a, c) \prec_{\mathrm{lex}} (a', c')$인 것은 정확히 "$a < a'$이거나, $a = a'$이고 $c < c'$"일 때이다. 엄격한 부분으로 경우를 나눈다.

- $x = 2k$, $y = 2l$: $x \prec_2 y$인 것은 정확히 $k < l$일 때이고, $(1, k) \prec_{\mathrm{lex}} (1, l)$인 것도 정확히 $k < l$일 때이다.
- $x = 2k - 1$, $y = 2l - 1$: 둘 다 정확히 $k < l$일 때이다.
- $x$가 짝수, $y$가 홀수: $x \prec_2 y$이고 $1 < 2$이므로 $\psi(x) \prec_{\mathrm{lex}} \psi(y)$이다. $x$가 홀수, $y$가 짝수: 둘 다 성립하지 않는다.

[[order-preserving-map|순서를 지키는 함수와 순서동형]]의 (2)에 의해 $\psi$는 $(\mathbb{N}, \preceq_2)$에서 $(\{1, 2\} \times \mathbb{N}, \preceq_{\mathrm{lex}})$로의 순서동형사상이다. 따라서 $(\mathbb{N}, \preceq_2)$는 $(\mathbb{N} \times \mathbb{N}, \preceq_{\mathrm{lex}})$보다 짧다. 정렬집합의 비교 정리의 (1)에 의해 이런 $b$는 하나뿐이므로 $b = (3, 1)$ 하나이다.

같은 결론을 다른 $b$로 확인해 볼 수도 있다. $b = (2, 1)$이면 앞의 원소 전체는 $\{1\} \times \mathbb{N}$이고 이것은 사전식 순서와 이어 붙인 순서의 (3)의 (i)에 의해 $(\mathbb{N}, \le)$와 순서동형이며, $(\mathbb{N}, \le)$와 $(\mathbb{N}, \preceq_2)$는 사전식 곱과 이어 붙인 합의 정렬의 (4)에 의해 순서동형이 아니다.

**(2)** 없다. (1)에서 $(\mathbb{N}, \preceq_2)$가 $(\mathbb{N} \times \mathbb{N}, \preceq_{\mathrm{lex}})$보다 짧으므로, 정렬집합의 비교 정리의 (5)에 의해 $(\mathbb{N} \times \mathbb{N}, \preceq_{\mathrm{lex}})$에서 $(\mathbb{N}, \preceq_2)$로의 엄격하게 순서를 지키는 함수는 없다.

그래도 두 집합의 크기는 같다. [[pairing-of-natural-numbers|자연수의 짝짓기]]의 짝짓기 함수가 $\mathbb{N} \times \mathbb{N}$에서 $\mathbb{N}$으로의 전단사이기 때문이다. 이 전단사는 두 정렬을 지키지 않는다. 크기의 비교는 단사 하나만 찾으면 되지만 "짧다"는 순서까지 맞는 함수를 찾는 비교이다.
:::

:::exercise[정렬할 수 있는 두 집합의 합집합과 곱집합]
$A$와 $B$가 같은 집합 $Z$의 부분집합이고 둘 다 정렬할 수 있는 집합이라 하자.

1. $A \times B$와 $A \cup B$를 정렬할 수 있음을 증명하라.
2. $C$도 정렬할 수 있는 집합이면 $|A \cup B| \le |C|$이거나 $|C| \le |A \cup B|$임을 보여라.
:::

:::solution
낱말은 [[well-ordered-set|정렬집합]]의 것이다. $A$ 위의 정렬 순서 $\preceq_A$와 $B$ 위의 정렬 순서 $\preceq_B$가 있으므로 그것을 하나씩 잡는다. 이것은 "있다"는 문장에서 그 원소에 이름을 붙이는 것이고 선택 공리를 쓰지 않는다. 아래에서 고르는 것은 이 두 순서뿐이다.

**(1)** [[well-orders-of-products-and-sums|사전식 곱과 이어 붙인 합의 정렬]]의 (1)에 의해 $(A \times B, \preceq_{\mathrm{lex}})$는 정렬집합이다. 따라서 $A \times B$를 정렬할 수 있다.

$A \cup B = \{z \in Z : z \in A \text{ 또는 } z \in B\}$: $(A, \preceq_A)$ 뒤에 $(B, \preceq_B)$를 이어 붙인 $(U, \preceq_{\mathrm{sum}})$([[lexicographic-and-ordered-sum|사전식 순서와 이어 붙인 순서]]의 것)은 사전식 곱과 이어 붙인 합의 정렬의 (2)에 의해 정렬집합이다. 함수 $h : A \cup B \to U$를
$$
h(x) = \begin{cases} (x, 0) & (x \in A) \\ (x, 1) & (x \notin A) \end{cases}
$$
로 정한다. $x \notin A$이면 $x \in B$이므로 $(x, 1) \in U$이다. 이 $h$는 조건으로 정한 함수이고, $A$와 $B$에 함께 속하는 원소는 늘 $(x, 0)$으로 보낸다. $h(x) = h(y)$이면 두 값의 둘째 성분이 같고 첫째 성분이 각각 $x$, $y$이므로 $x = y$이다. 따라서 $h$는 단사이고, 정렬집합의 (5)의 (ii)에 의해 $\{(x, y) \in (A \cup B) \times (A \cup B) : h(x) \preceq_{\mathrm{sum}} h(y)\}$는 $A \cup B$ 위의 정렬 순서이다.

**(2)** (1)에 의해 $A \cup B$를 정렬할 수 있고 $C$도 정렬할 수 있으므로, [[comparability-of-well-orderable-sets|정렬할 수 있는 두 집합의 크기 비교]]의 (2)에 의해 $|A \cup B| \le |C|$이거나 $|C| \le |A \cup B|$이다. 같은 까닭으로 $|A \times B|$와 $|A \cup B|$도 어느 한쪽이 다른 쪽 이하이다.
:::

:::exercise[정렬이 아니거나 엄격하지 않을 때의 순서 함수]
[[strictly-order-preserving-maps-on-well-ordered-sets|정렬집합 위의 엄격하게 순서를 지키는 함수]]의 (1)과 (4)에 대하여 다음을 보여라.

1. $(\mathbb{Z}, \le)$에서 $t(x) = x + 1$로 정한 $t : \mathbb{Z} \to \mathbb{Z}$는 $(\mathbb{Z}, \le)$에서 $(\mathbb{Z}, \le)$로의 순서동형사상이지만 항등함수가 아니다. 그래서 (4)에서 정렬집합이라는 가정은 뺄 수 없다.
2. $(\mathbb{N}, \le)$에서 모든 자연수를 $1$로 보내는 함수 $c$는 순서를 지키는 함수이지만 $n \le c(n)$이 성립하지 않는 자연수 $n$이 있다. 그래서 (1)에서 "엄격하게"는 "순서를 지키는"으로 약하게 할 수 없다.
:::

:::solution
낱말은 [[order-preserving-map|순서를 지키는 함수와 순서동형]]의 것이다. 정수의 부등식은 [[well-ordering-principle|정렬 원리]]의 (Z7), (L1)–(L3)이다.

**(1)** $s(x) = x - 1$로 두면 $t(s(x)) = x$이고 $s(t(x)) = x$이므로 $t$는 전단사이다. (Z7)에 의해 $x \le y$이면 $x + 1 \le y + 1$이고, 양변에 $-1$을 더하면 거꾸로도 된다. 따라서 $x \le y$인 것은 정확히 $t(x) \le t(y)$일 때이고, $t$는 순서동형사상이다. (L3)에 의해 $0 < 1 = t(0)$이므로 $t(0) \ne 0$이어서 $t$는 항등함수가 아니다.

$t(\mathbb{Z}) = \mathbb{Z}$는 $\mathbb{Z}$의 시작 마디이므로 (4)의 다른 가정은 모두 성립한다. 깨진 것은 $(\mathbb{Z}, \le)$가 정렬집합이라는 가정뿐이다([[well-ordered-set|정렬집합]]의 (7)의 (ii)).

**(2)** $m \le n$이면 $c(m) = 1 \le 1 = c(n)$이므로 $c$는 순서를 지키는 함수이다. 그러나 (L3)에 의해 $1 < 2$이므로 $c(2) = 1 < 2$이고, (L1)에 의해 $2 \le c(2)$는 성립하지 않는다. $1 < 2$인데 $c(1) = c(2)$이므로 $c$는 엄격하게 순서를 지키는 함수가 아니고, (1)의 가정에서 깨진 것은 이것뿐이다($(\mathbb{N}, \le)$는 정렬집합이다).
:::
