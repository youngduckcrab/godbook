---
written_by: Claude
status: reviewed
sources: []
added: 2026-12-15
---

:::exercise[앞 원소의 값에 1을 더하는 초한 재귀]
$(W, \preceq_2)$를 [[well-orders-of-products-and-sums|사전식 곱과 이어 붙인 합의 정렬]]의 (4)의 (iii)의 정렬집합 $(\mathbb{N}, \preceq_2)$(짝수 뒤에 홀수)라 하고, $Y = \{n \in \mathbb{Z} : 0 \le n\}$이라 하자. $\operatorname{Par}_{\mathrm{seg}}(W, Y)$는 [[transfinite-recursion-theorem|초한 재귀 정리]]의 것이다. $h \in \operatorname{Par}_{\mathrm{seg}}(W, Y)$에 대하여, $\operatorname{dom} h$가 $(W, \preceq_2)$에서 최대 원소 $m$을 가지면 $G(h) = h(m) + 1$, 그렇지 않으면 $G(h) = 0$으로 둔다.

1. $F(a) = G(F|_{W_{\prec_2 a}})$로 초한 재귀로 정의한 $F : W \to Y$를 구하라.
2. $F(a) = 0$인 $a$를 모두 구하라.
:::

:::solution
$\prec_2$는 $\preceq_2$의 엄격한 부분이다. 최대 원소는 있으면 하나뿐이므로([[bounds-in-a-partially-ordered-set|부분순서집합의 상계와 최대·극대 원소]]의 (2)) $G$는 $\operatorname{Par}_{\mathrm{seg}}(W, Y)$에서 $Y$로의 함수이다. 짝수인 자연수를 $2k$, 홀수인 자연수를 $2k - 1$($k \in \mathbb{N}$, [[even-and-odd|짝수와 홀수]])로 쓴다.

**(1)** $F^{*}(2k) = k - 1$, $F^{*}(2k - 1) = k - 1$로 정한 $F^{*} : W \to Y$가 재귀식을 만족함을 보이면, 초한 재귀 정리의 유일성에 의해 $F = F^{*}$이다. $\preceq_2$의 정의에서 $x \prec_2 y$인 것은 정확히 "$x$, $y$가 같은 홀짝이고 $x < y$"이거나 "$x$가 짝수, $y$가 홀수"일 때이다. 정수의 부등식은 [[prime-number]]의 (Z1)로 다룬다.

- $a = 2$: $W_{\prec_2 2}$는 $x < 2$인 짝수 전체인데 그런 짝수는 없으므로 공집합이다. 공집합은 최대 원소가 없으므로 $G(F^{*}|_{\emptyset}) = 0 = F^{*}(2)$이다.
- $a = 2k$, $k \ge 2$: $W_{\prec_2 a} = \{2, 4, \dots, 2k - 2\}$이고 최대 원소는 $2k - 2$이다($2k - 2 < x < 2k$인 짝수 $x$는 없다). 그래서 $G(F^{*}|_{W_{\prec_2 a}}) = F^{*}(2k - 2) + 1 = (k - 2) + 1 = k - 1 = F^{*}(a)$이다.
- $a = 1$: $W_{\prec_2 1}$은 짝수 전체이고, 짝수 $x$마다 $x \prec_2 x + 2$이므로 최대 원소가 없다. $G(F^{*}|_{W_{\prec_2 1}}) = 0 = F^{*}(1)$이다.
- $a = 2k - 1$, $k \ge 2$: $W_{\prec_2 a}$는 짝수 전체와 $2k - 1$보다 작은 홀수 $1, 3, \dots, 2k - 3$이다. 짝수는 모두 홀수보다 앞이므로 최대 원소는 $2k - 3$이고, $G(F^{*}|_{W_{\prec_2 a}}) = F^{*}(2k - 3) + 1 = (k - 2) + 1 = k - 1 = F^{*}(a)$이다.

따라서 $F(2k) = F(2k - 1) = k - 1$이다. 처음 몇 값은 $F(2) = 0$, $F(4) = 1$, $F(6) = 2$, $F(1) = 0$, $F(3) = 1$, $F(5) = 2$이다.

**(2)** $F(a) = 0$인 것은 $k = 1$일 때, 곧 $a = 2$와 $a = 1$이다. $2$는 최소 원소이고 $1$은 극한 원소이다([[well-orders-of-products-and-sums|사전식 곱과 이어 붙인 합의 정렬]]의 (4)의 (iii)). $G$는 앞부분에 최대 원소가 없을 때 $0$을 주므로, 값은 최소 원소와 극한 원소에서 $0$으로 돌아가고, 그 사이에서는 다음 원소로 갈 때마다 $1$씩 커진다.
:::

:::exercise[자연수의 순서쌍과 정수의 정렬을 재귀로 맞대기]
$A = \mathbb{N} \times \mathbb{N}$에 [[well-ordered-set-examples|정렬집합의 예]]의 (1)의 사전식 순서 $\preceq_{\mathrm{lex}}$를 준다. $B = \mathbb{Z}$에 다음 관계 $R$를 준다. $x R y$인 것은 정확히 "$0 \le x$, $0 \le y$이고 $x \le y$"이거나 "$x < 0$, $y < 0$이고 $y \le x$"이거나 "$0 \le x$이고 $y < 0$"일 때이다. $(\mathbb{Z}, R)$는 원소를 $0, 1, 2, \dots$ 뒤에 $-1, -2, \dots$의 차례로 놓은 정렬집합이다.

[[transfinite-recursion-examples|초한 재귀의 예]]의 (1)을 $(A, \preceq_{\mathrm{lex}})$와 $(B, R)$에 써서 $D$, $e$를 구하고, 두 정렬집합 가운데 어느 쪽이 짧은지 말하라.
:::

:::solution
$(\mathbb{Z}, R)$가 정렬집합이라는 것은 꼬리표를 붙여 이어 붙인 합 $(\mathbb{N}, \le)$ 뒤의 $(\mathbb{N}, \le)$에서 [[well-ordered-set|정렬집합]]의 (5)의 (ii)로 당겨 오면 얻는다($0 \le x$이면 $x$를 $(x + 1, 0)$으로, $x < 0$이면 $(-x, 1)$로 보낸다). $R$에 대한 최소 원소를 $\min_R$로 쓴다. 공집합이 아닌 $E \subseteq \mathbb{Z}$에서, $E$에 음이 아닌 정수가 있으면 $\min_R E$는 그 가운데 가장 작은 정수이고, 없으면 $E$의 원소 가운데 가장 큰 정수이다.

초한 재귀의 예의 (1)에서 $c(E) = \min_R E$이다. [[transfinite-recursion-theorem|초한 재귀 정리]]의 (2)의 (ii)에 의해 $R(a) = B - e(D \cap A_{\prec a})$이고, $a \in D$인 것은 정확히 $R(a) \ne \emptyset$일 때이며, 그때 $e(a) = \min_R R(a)$이다. 여기서 $A_{\prec a}$는 $\prec_{\mathrm{lex}}$에 대한 것이다. 정수의 부등식은 [[prime-number]]의 (Z1)로 다룬다.

**첫째 줄.** 자연수 $l$에 대한 명제 "$j \le l$인 모든 자연수 $j$에서 $(1, j) \in D$이고 $e((1, j)) = j - 1$이다"를 [[mathematical-induction|수학적 귀납법]]으로 보인다. $A_{\prec (1, l)} = \{(1, j) : j < l\}$이다. 첫째 성분이 $1$보다 작은 자연수는 없기 때문이다. $j < l$인 $(1, j)$가 모두 $D$에 속하고 $e((1, j)) = j - 1$이면 $D \cap A_{\prec (1, l)} = A_{\prec (1, l)}$이고 그 상은 $\{0, 1, \dots, l - 2\}$($l = 1$이면 공집합)이다. 그래서 $R((1, l)) = \mathbb{Z} - \{0, \dots, l - 2\}$는 $l - 1$을 품어 공집합이 아니고, 그 안의 음이 아닌 정수 가운데 가장 작은 것은 $l - 1$이다. 따라서 $(1, l) \in D$이고 $e((1, l)) = l - 1$이다. 기초 단계 $l = 1$과 귀납 단계가 모두 이 셈이다.

**둘째 줄.** 같은 방법으로 $l$에 대한 귀납으로 $(2, l) \in D$이고 $e((2, l)) = -l$이다. $A_{\prec (2, l)} = (\{1\} \times \mathbb{N}) \cup \{(2, j) : j < l\}$이고, 첫째 줄과 귀납 가정에 의해 그 상은 음이 아닌 정수 전체와 $\{-1, \dots, -(l - 1)\}$이다. 그래서 $R((2, l))$은 $x \le -l$인 정수 전체이고, 여기에는 음이 아닌 정수가 없으므로 $\min_R$은 가장 큰 원소 $-l$이다.

**멈추는 곳.** 정렬집합의 예의 (1)의 (iii)에 의해 $A_{\prec (3, 1)} = \{1, 2\} \times \mathbb{N}$이고, 이것은 모두 $D$에 속하며 그 상은 음이 아닌 정수 전체와 음의 정수 전체, 곧 $\mathbb{Z}$이다. 그래서 $R((3, 1)) = \emptyset$이고 $(3, 1) \notin D$이다. $D$는 초한 재귀 정리의 (2)의 (i)에 의해 $A$의 시작 마디이므로, $(3, 1) \preceq_{\mathrm{lex}} x$인 $x$는 $D$에 속하지 않는다(속하면 $(3, 1)$도 속한다). 따라서
$$
D = \{1, 2\} \times \mathbb{N} = A_{\prec (3, 1)}
$$
이고, $e((1, l)) = l - 1$, $e((2, l)) = -l$이며 $e(D) = \mathbb{Z}$이다.

초한 재귀의 예의 (1)의 (ii)에 의해 $e : D \to e(D) = \mathbb{Z}$는 $(A_{\prec (3, 1)}, \preceq_{\mathrm{lex}})$에서 $(\mathbb{Z}, R)$로의 순서동형사상이다. 그 역함수([[order-preserving-map|순서를 지키는 함수와 순서동형]]의 (4)의 (iii))로 $(\mathbb{Z}, R)$는 $(A_{\prec (3, 1)}, \preceq_{\mathrm{lex}})$와 순서동형이므로, [[comparison-of-well-ordered-sets|정렬집합의 비교 정리]]의 뜻으로 $(\mathbb{Z}, R)$가 $(\mathbb{N} \times \mathbb{N}, \preceq_{\mathrm{lex}})$보다 짧다. 초한 재귀의 예의 (1)의 (iii)의 두 경우 가운데 $e(D) = B$인 경우이다.
:::

:::exercise[단사가 있으면 하르톡스 정렬집합도 길어진다]
$X$, $Y$가 집합이고 $f : X \to Y$가 단사라 하자. $H(X)$, $H(Y)$와 그 위의 순서는 [[well-orders-on-subsets|부분집합 위의 정렬 전체]]와 [[hartogs-theorem|하르톡스 정리]]의 것이다. 두 순서를 모두 $\preceq_H$로 쓴다.

1. $(H(X), \preceq_H)$는 $(H(Y), \preceq_H)$와 순서동형이거나 $(H(Y), \preceq_H)$보다 짧음을 증명하라.
2. 특히 $X \subseteq Y$이면 $|H(X)| \le |H(Y)|$임을 보여라.
:::

:::solution
"짧다"는 [[comparison-of-well-ordered-sets|정렬집합의 비교 정리]]의 것이다. 하르톡스 정리의 (1)에 의해 두 집합은 정렬집합이다.

**(1)** 결론이 성립하지 않는다고 하자. 비교 정리의 (4)의 (iv)에 의해 $(H(Y), \preceq_H)$가 $(H(X), \preceq_H)$보다 짧다. 곧 $(H(Y), \preceq_H)$에서 $(H(X)_{\prec_H \gamma}, \preceq_H)$로의 순서동형사상 $\varphi$가 있는 $\gamma \in H(X)$가 있다. $H(X)$의 정의에 의해 $\gamma = [p]$인 $p = (S, R) \in \mathcal{W}(X)$가 있다. 하르톡스 정리의 (2)에 의해 $\tau_p$는 $S$에서 $H(X)_{\prec_H [p]}$로의 순서동형사상이므로 전단사이고, 그 역함수 $\tau_p^{-1} : H(X)_{\prec_H \gamma} \to S$는 전단사이다. $S \subseteq X$이다.

그러면 $H(Y)$의 원소 $\beta$에 $f\bigl(\tau_p^{-1}(\varphi(\beta))\bigr)$를 대응시키는 함수 $H(Y) \to Y$는 단사 $\varphi$, 단사 $\tau_p^{-1}$, $S$에서 $X$로 넣는 단사, 단사 $f$의 합성이므로 단사이다. 이것은 $Y$에 대한 하르톡스 정리의 (3)에 어긋난다. 따라서 $(H(X), \preceq_H)$는 $(H(Y), \preceq_H)$와 순서동형이거나 그보다 짧다.

**(2)** $X \subseteq Y$이면 $X$의 원소를 그대로 $Y$로 보내는 함수가 단사이므로 (1)이 성립한다. 순서동형이면 [[comparability-of-well-orderable-sets|정렬할 수 있는 두 집합의 크기 비교]]의 (1)의 (i)에 의해 $|H(X)| = |H(Y)|$이고 [[properties-of-cardinality-comparison|크기 비교의 성질]]의 (1)에 의해 $|H(X)| \le |H(Y)|$이다. 짧으면 그 (1)의 (ii)에 의해 $|H(X)| \le |H(Y)|$이다.
:::

:::exercise[자연수의 하르톡스 정렬집합에는 최대 원소가 없다]
$H(\mathbb{N})$과 $H(X)$는 [[hartogs-theorem|하르톡스 정리]]의 정렬집합이다.

1. $(\mathbb{N} \times \mathbb{N}, \preceq_{\mathrm{lex}})$([[well-ordered-set-examples|정렬집합의 예]]의 (1))가 $(H(\mathbb{N}), \preceq_H)$보다 짧음을 보여라.
2. $(H(\mathbb{N}), \preceq_H)$에는 최대 원소가 없음을 증명하라.
3. 거꾸로 $X$가 [[finite-set|유한집합]]이면 $(H(X), \preceq_H)$에는 최대 원소가 있음을 증명하라.
:::

:::solution
"짧다"는 [[comparison-of-well-ordered-sets|정렬집합의 비교 정리]]의 것이다.

**(1)** [[pairing-of-natural-numbers|자연수의 짝짓기]]의 짝짓기 함수는 $\mathbb{N} \times \mathbb{N}$에서 $\mathbb{N}$으로의 전단사이므로 단사이다. 하르톡스 정리의 (4)의 (i)에 의해 $(\mathbb{N} \times \mathbb{N}, \preceq_{\mathrm{lex}})$는 $(H(\mathbb{N}), \preceq_H)$보다 짧다.

**(2)** $\gamma$가 최대 원소라고 하자. $\gamma = [p]$인 $p = (S, R) \in \mathcal{W}(\mathbb{N})$이 있고, 하르톡스 정리의 (2)에 의해 $\tau_p$의 역함수 $j : H(\mathbb{N})_{\prec_H \gamma} \to S$는 전단사이며 $S \subseteq \mathbb{N}$이다. $\preceq_H$는 전순서이므로([[well-orders-on-subsets|부분집합 위의 정렬 전체]]의 (5)) $H(\mathbb{N})$의 원소는 $\gamma$이거나 $H(\mathbb{N})_{\prec_H \gamma}$에 속한다. 함수 $k : H(\mathbb{N}) \to \mathbb{N}$을 $\alpha \prec_H \gamma$이면 $k(\alpha) = j(\alpha) + 1$, $k(\gamma) = 1$로 정한다.

$k$는 단사이다. $\alpha, \alpha' \prec_H \gamma$이고 $j(\alpha) + 1 = j(\alpha') + 1$이면 $j(\alpha) = j(\alpha')$이고 $j$가 단사이므로 $\alpha = \alpha'$이다. $\alpha \prec_H \gamma$이면 $j(\alpha) \ge 1$이므로 $k(\alpha) \ge 2$이어서 $k(\alpha) \ne 1 = k(\gamma)$이다. 그러면 $H(\mathbb{N})$에서 $\mathbb{N}$으로의 단사가 있어 하르톡스 정리의 (3)에 어긋난다. 따라서 최대 원소는 없다.

**(3)** $X$가 원소를 $n$개 갖는다고 하자($n \ge 0$인 정수). 먼저 $X$ 위의 정렬 순서 $R_0$을 하나 만든다. 전단사 $h : \{1, \dots, n\} \to X$가 있고, $(\{1, \dots, n\}, \le)$는 유한 전순서집합이므로 [[well-ordered-set|정렬집합]]의 (7)의 (iii)에 의해 정렬집합이다. 정렬집합의 (5)의 (iii)을 단사 $h$에 쓰면 $h(\{1, \dots, n\}) = X$ 위의 정렬 순서 $R_0$이 생긴다. $q = (X, R_0) \in \mathcal{W}(X)$이다.

$[q]$가 최대 원소임을 보인다. $\alpha \in H(X)$이면 $\alpha = [p]$인 $p = (S, R) \in \mathcal{W}(X)$가 있다. $q$가 $p$보다 짧다고 하면 $q$에서 $(S, R)_{\prec a}$로의 순서동형사상이 있는 $a \in S$가 있고, $S_{\prec_R a} \subseteq S \subseteq X$이며 $a \notin S_{\prec_R a}$이므로 $S_{\prec_R a} \ne X$이다. 그러면 $X$에서 그 진부분집합 $S_{\prec_R a}$로의 단사가 생겨 [[subset-of-finite-set|유한집합의 부분집합]]의 (3)에 어긋난다. 따라서 비교 정리의 (4)의 (iv)에 의해 $p$는 $q$와 순서동형이거나 $q$보다 짧고, 부분집합 위의 정렬 전체의 (3)과 (4)에 의해 $[p] = [q]$이거나 $[p] \prec_H [q]$이다. 곧 $\alpha \preceq_H [q]$이다.

(2)의 논법이 유한집합에서 통하지 않는 것은 $k$를 만들 때 $j$의 값을 $1$씩 밀어 $1$을 비웠기 때문이다. $\mathbb{N}$은 $n$을 $n + 1$로 보내는 단사로 진부분집합 $\mathbb{N} - \{1\}$에 들어가지만, 유한집합은 진부분집합으로 단사가 없다.
:::

:::exercise[정렬되지 않은 순서 위에서 해가 여럿인 재귀 규칙]
1. 함수 $F : \mathbb{Z} \to \mathbb{Z}$에 대한 다음 규칙을 생각한다. 모든 $a \in \mathbb{Z}$에서, $\{x \in \mathbb{Z} : x < a\}$가 최대 원소 $m$을 가지면 $F(a) = F(m)$이고, 최대 원소가 없으면 $F(a) = 0$이다. 이 규칙을 만족하는 함수가 하나로 정해지지 않음을 보여라.
2. 같은 규칙을 $(\mathbb{N}, \le)$ 위에서 생각하면, 곧 모든 $a \in \mathbb{N}$에서 $\{x \in \mathbb{N} : x < a\}$가 최대 원소 $m$을 가지면 $F(a) = F(m)$이고 없으면 $F(a) = 0$인 $F : \mathbb{N} \to \mathbb{Z}$는 정확히 하나이며, 그것은 상수함수 $0$임을 보여라.
:::

:::solution
정수의 부등식은 [[prime-number]]의 (Z1)과 [[well-ordering-principle|정렬 원리]]의 (L1)–(L3)으로 다룬다.

**(1)** $a \in \mathbb{Z}$이면 $\{x \in \mathbb{Z} : x < a\}$의 최대 원소는 $a - 1$이다. $a - 1 < a$((L3))이고, $x < a$이면 (Z1)에 의해 $x + 1 \le a$, 곧 $x \le a - 1$이기 때문이다. 그래서 규칙은 "모든 $a \in \mathbb{Z}$에서 $F(a) = F(a - 1)$"이다. 정수 $t$마다 상수함수 $F_t(a) = t$는 이것을 만족하고, $t \ne t'$이면 $F_t(0) \ne F_{t'}(0)$이므로 $F_t \ne F_{t'}$이다. 따라서 규칙을 만족하는 함수는 하나로 정해지지 않는다. 최대 원소가 없는 경우의 값 $0$은 $\mathbb{Z}$에서 한 번도 쓰이지 않는다.

**(2)** $(\mathbb{N}, \le)$는 [[well-ordered-set|정렬집합]]의 (7)의 (i)에 의해 정렬집합이다. $h \in \operatorname{Par}_{\mathrm{seg}}(\mathbb{N}, \mathbb{Z})$([[transfinite-recursion-theorem|초한 재귀 정리]]의 것)에 대하여 $\operatorname{dom} h$가 최대 원소 $m$을 가지면 $G(h) = h(m)$, 그렇지 않으면 $G(h) = 0$으로 둔다. $\mathbb{N}_{< a} = \{x \in \mathbb{N} : x < a\}$이므로 규칙은 "모든 $a$에서 $F(a) = G(F|_{\mathbb{N}_{< a}})$"이고, 초한 재귀 정리에 의해 이것을 만족하는 $F$는 정확히 하나이다.

상수함수 $0$이 규칙을 만족한다. $\mathbb{N}_{< a}$가 최대 원소 $m$을 가지면 $F(a) = 0 = F(m)$이고, 없으면 $F(a) = 0$이다. 따라서 그 하나는 상수함수 $0$이다. $\mathbb{N}_{< 1} = \emptyset$은 최대 원소가 없어 $F(1) = 0$이 정해지고, 거기서부터 값이 이어진다. $\mathbb{Z}$에서는 이렇게 값을 처음 정하는 원소가 없다.
:::
