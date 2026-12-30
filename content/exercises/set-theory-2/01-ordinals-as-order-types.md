---
written_by: Claude
status: reviewed
sources: []
added: 2026-12-30
---

:::exercise[원소 넷인 집합의 서수를 동치류로 세기]
$X$를 원소가 $4$개인 집합, $Y$를 원소가 $6$개이고 $X \subseteq Y$인 집합이라 하자.

1. $\mathcal{W}(X)$는 원소를 몇 개 갖는가? $X$의 서수는 몇 개이고, 서수 하나하나는 동치류로서 원소를 몇 개 갖는가?
2. [[nested-hartogs-sets|집합을 키울 때의 서수]]의 $j_{X,Y}$에 대하여 $j_{X,Y}(2_X)$를 구하고, 이것이 $2_X$와 같은 집합인지 말하라.
3. $j_{X,Y}$의 상에 들지 않는 $Y$의 서수를 모두 구하라.
:::

:::solution
**(1)** 집합을 키울 때의 서수의 (5)에 의해 $X$의 서수는 $0_X, 1_X, 2_X, 3_X, 4_X$의 다섯이다. $n_X$는 [[finite-ordinals-and-omega|유한 서수와 ω]]의 표기이다.

$0 \le k \le 4$라 하자. $k_X$의 원소는 원소가 $k$개인 $S \subseteq X$와 $S$ 위의 정렬 순서 $R$의 쌍 $(S, R)$이다. 그런 쌍마다 $(\{1, \dots, k\}, \le)$에서 $(S, R)$로의 순서동형사상이 정확히 하나 있고([[comparison-of-well-ordered-sets|정렬집합의 비교 정리]]의 (1)), 이것을 $X$로의 함수로 보면 단사이다. 거꾸로 단사 $h : \{1, \dots, k\} \to X$는 상 $S$ 위에 정렬 순서를 하나 옮겨 놓고, $h$는 그 순서로의 순서동형사상이다([[well-orders-on-subsets|부분집합 위의 정렬 전체]]의 (2)). 그래서 $k_X$의 원소는 $\{1, \dots, k\}$에서 $X$로의 단사와 하나씩 짝지어진다. [[number-of-injections|단사의 개수와 순열의 수]]의 (7), (1), (2)에 의해 그 개수는 $k = 0, 1, 2, 3, 4$에서 차례로
$$
1, \quad 4, \quad 4 \cdot 3 = 12, \quad 24, \quad 24
$$
이다. 동치류들은 $\mathcal{W}(X)$를 나누므로 $\mathcal{W}(X)$는 원소를 $1 + 4 + 12 + 24 + 24 = 65$개 갖는다.

**(2)** 유한 서수와 ω의 (5)에 의해 $j_{X,Y}(2_X) = 2_Y$이다. (1)과 같은 셈으로 $2_Y$는 원소를 $6 \cdot 5 = 30$개 갖고 $2_X$는 $12$개 가지므로 둘은 다른 집합이다. 두 서수를 같은 글자 $2$로 쓰는 것은 줄의 모양이 같다는 약속이고, 동치류로서 같다는 뜻이 아니다.

**(3)** $H(Y)$의 원소는 $0_Y, \dots, 6_Y$이고, 유한 서수와 ω의 (5)에 의해 $j_{X,Y}$의 상은 $\{0_Y, \dots, 4_Y\}$이다. 남는 것은 $5_Y$와 $6_Y$이다.
:::

:::exercise[제곱수를 앞에 세운 자연수의 줄]
$\mathbb{N}$에 제곱수를 크기순으로 먼저 세우고 그 뒤에 제곱수가 아닌 수를 크기순으로 세운 순서를 준다.
$$
1, 4, 9, 16, \dots, \quad 2, 3, 5, 6, 7, 8, 10, \dots
$$
이 순서를 $\preceq$로 쓰고, $w \in \mathbb{N}$ 앞의 원소 전체를 $\mathbb{N}_{\prec w}$로 쓴다. 순서형은 모두 $\operatorname{ot}_{\mathbb{N}}$이다.

1. $\preceq$가 정렬 순서임을 보이고, $\mathbb{N}_{\prec 100}$, $\mathbb{N}_{\prec 2}$, $\mathbb{N}_{\prec 6}$의 순서형을 구하라.
2. $(\mathbb{N}, \preceq)$의 순서형이 극한 서수임을 보여라.
3. $Q \subseteq \mathbb{N}$에 제곱수가 유한 개, 제곱수가 아닌 수가 무한히 많이 들어 있으면 $(Q, \preceq)$의 순서형이 $\omega$임을 증명하라.
:::

:::solution
**(1)** 제곱수 $n$을 $(0, n)$으로, 제곱수가 아닌 $n$을 $(1, n)$으로 보내는 함수는 $\mathbb{N}$에서 $\{0, 1\} \times \mathbb{N}$으로의 단사이다. $\preceq$는 사전식 순서를 이 단사로 당겨 온 것이므로 정렬 순서이다([[well-orders-of-products-and-sums|사전식 곱과 이어 붙인 합의 정렬]]의 (1), [[well-ordered-set|정렬집합]]의 (5)의 (ii)).

$100 = 10^2$ 앞에는 $1^2, \dots, 9^2$의 $9$개가 있으므로 $\mathbb{N}_{\prec 100}$의 순서형은 $9$이다([[finite-ordinals-and-omega|유한 서수와 ω]]의 (1)).

$2$는 제곱수가 아닌 가장 작은 수이므로 $\mathbb{N}_{\prec 2}$는 제곱수 전체이고, $\preceq$는 거기서 보통의 순서이다. 제곱수는 무한히 많으므로 유한 서수와 ω의 (3)의 (iv)에 의해 순서형은 $\omega$이다.

$\mathbb{N}_{\prec 6}$은 제곱수 전체에 $2, 3, 5$를 덧붙인 것이다. $\mathbb{N}_{\prec 3}$, $\mathbb{N}_{\prec 5}$, $\mathbb{N}_{\prec 6}$의 최대 원소는 차례로 $2$, $3$, $5$이므로 [[successor-limit-and-supremum-of-ordinals|다음 서수, 극한 서수, 상한]]의 (5)의 (i)을 세 번 쓰면 순서형은 차례로 $\omega + 1$, $(\omega + 1) + 1$, $((\omega + 1) + 1) + 1$이다. $\mathbb{N}_{\prec 6}$의 순서형은 $\omega$에서 다음 서수로 세 번 옮겨 간 것이다.

**(2)** 다음 서수, 극한 서수, 상한의 (5)의 (ii)에 의해 최대 원소가 없음을 보이면 된다. $w \in \mathbb{N}$이라 하자. $w^2 < w^2 + 1 < (w + 1)^2$이므로 $u = w^2 + 1$은 제곱수가 아니고 $w < u$이다. $w$가 제곱수이든 아니든 $w \prec u$이므로 $w$는 최대 원소가 아니다.

**(3)** $\alpha = \operatorname{ot}_{\mathbb{N}}(Q, \preceq)$라 하자. $H(\mathbb{N})_{\prec \alpha}$는 $Q$와 순서동형이므로([[order-type-in-a-hartogs-set|순서형과 서수]]의 (4)) 무한집합이고, 유한 서수와 ω의 (3)의 (ii)에 의해 $\omega \preceq \alpha$이다.

$\omega \prec \alpha$라고 가정하자. 순서형과 서수의 (4)에 의해 $\operatorname{ot}_{\mathbb{N}}(Q_{\prec q}) = \omega$인 $q \in Q$가 있고, 이 $Q_{\prec q}$는 무한집합이다. 그런데 $Q_{\prec q}$의 원소는 $Q$에 든 제곱수이거나 $q$보다 작은 자연수이다. 앞의 것은 가정에 의해 유한 개이고 뒤의 것도 유한 개이므로 $Q_{\prec q}$는 유한집합이다. 모순이므로 $\alpha = \omega$이다.

제곱수가 유한 개뿐이면 앞줄은 끝나는 줄이고, 그 뒤에 자연수의 줄이 이어져도 모양은 자연수의 줄 하나이다.
:::

:::exercise[정규함수는 다음 원소에서의 값으로 정해진다]
$(W, \preceq)$와 $(V, \preceq)$를 정렬집합이라 하고 $W \ne \emptyset$이라 하자. $a \in W$가 최대 원소가 아니면 $a^{+}$는 $a$의 다음 원소이다.

1. $F, G : W \to V$가 [[normal-functions-on-well-ordered-sets|정규함수]]이고 $F(\min W) = G(\min W)$이며, 최대 원소가 아닌 모든 $a \in W$에서 $F(a^{+}) = G(a^{+})$라 하자. $F = G$임을 증명하라.
2. $F$와 $G$가 엄격하게 순서를 지키는 함수이고 $F$만 정규함수이면 결론이 성립하지 않을 수 있음을, $W = \{\alpha \in H(\mathbb{N}) : \alpha \preceq \omega + 1\}$과 $V = H(\mathbb{N})$에서 예를 들어 보여라.
:::

:::solution
**(1)** [[well-ordered-set|정렬집합]]의 (6)의 (ii)에 의해 $W$의 원소는 최소 원소이거나 다음 원소이거나 극한 원소이다. 앞의 두 경우에는 가정이 $F(a) = G(a)$를 준다. $a$를 극한 원소라 하자.

$x \prec a$이면 $x^{+} \prec a$이다. $W_{\prec a}$에는 최대 원소가 없으므로 $x \prec y \prec a$인 $y$가 있고, $x^{+}$는 $x$보다 큰 가장 작은 원소이므로 $x^{+} \preceq y \prec a$이기 때문이다. 그래서
$$
S_F = \{F(x^{+}) : x \prec a\}
$$
는 $F(W_{\prec a})$의 부분집합이다. 또 $x \prec a$이면 $F(x) \prec F(x^{+}) \in S_F$이다. 따라서 $V$의 원소가 $F(W_{\prec a})$의 상계인 것은 정확히 $S_F$의 상계일 때이다. $F$가 정규함수이므로 $F(a) = \sup F(W_{\prec a})$이고, 이것은 $S_F$의 상한이다.

같은 논증으로 $G(a)$는 $S_G = \{G(x^{+}) : x \prec a\}$의 상한이다. 가정에 의해 $S_F = S_G$이므로 $F(a) = G(a)$이다.

**(2)** $W$의 원소는 유한 서수들과 $\omega$, $\omega + 1$이다. $n$이 유한 서수일 때 $F(n) = G(n) = n$이라 하고
$$
\begin{gathered}
F(\omega) = \omega, \quad G(\omega) = \omega + 1, \\
F(\omega + 1) = G(\omega + 1) = (\omega + 1) + 1
\end{gathered}
$$
로 정한다. 두 함수 모두 엄격하게 순서를 지킨다. $W$의 극한 원소는 $\omega$뿐이고, 유한 서수 전체의 상한은 $\omega$이므로([[finite-ordinals-and-omega|유한 서수와 ω]]의 (3)의 (iii)) $F$는 정규함수이고 $G$는 아니다. 최소 원소 $0$과, 다음 원소인 $1, 2, 3, \dots$과 $\omega + 1$에서 두 함수의 값이 같지만 $F(\omega) \ne G(\omega)$이다.

극한 원소에서의 값을 앞의 값들이 정해 주는 것은 정규함수의 둘째 조건 덕분이다.
:::

:::exercise[집합을 키웠는데 서수가 늘지 않을 때]
$X$와 $Y$를 $|X| \le |Y|$인 집합이라 하고 $j = j_{X,Y}$를 [[nested-hartogs-sets|집합을 키울 때의 서수]]의 함수라 하자.

1. $H(X)$와 $H(Y)$가 순서동형인 것은 정확히 $j$가 $H(Y)$로의 전사일 때임을 보여라.
2. $j$가 $H(Y)$로의 전사인 것은 정확히 정렬할 수 있는 모든 $S \subseteq Y$에서 $|S| \le |X|$일 때임을 증명하라.
3. $Y$를 정렬할 수 있으면, $H(X)$와 $H(Y)$가 순서동형인 것은 정확히 $|X| = |Y|$일 때임을 보여라.
:::

:::solution
집합을 키울 때의 서수의 (2)에 의해 $j$는 엄격하게 순서를 지키고 그 상은 $H(Y)$의 시작 마디 $\{\beta \in H(Y) : |H(Y)_{\prec \beta}| \le |X|\}$이다.

**(1)** $j$가 전사이면 [[order-preserving-map|순서를 지키는 함수와 순서동형]]의 (3)의 (ii)에 의해 $j$는 순서동형사상이다. 거꾸로 $\varphi : H(X) \to H(Y)$가 순서동형사상이면 $\varphi$는 엄격하게 순서를 지키고 상이 $H(Y)$ 전체, 곧 $H(Y)$의 시작 마디이다. 그런 함수는 $j$뿐이므로(집합을 키울 때의 서수의 (2)) $\varphi = j$이고 $j$는 전사이다.

**(2)** 정렬할 수 있는 모든 $S \subseteq Y$에서 $|S| \le |X|$라 하자. $\beta \in H(Y)$는 어떤 $S \subseteq Y$ 위의 정렬 $(S, R)$의 순서형이다([[order-type-in-a-hartogs-set|순서형과 서수]]의 (1)). $H(Y)_{\prec \beta}$는 $(S, R)$와 순서동형이므로(순서형과 서수의 (4)) $|H(Y)_{\prec \beta}| = |S| \le |X|$이고, $\beta$는 $j$의 상에 든다. 따라서 $j$는 전사이다.

거꾸로 $j$가 전사이고 $S \subseteq Y$를 정렬할 수 있다고 하자. $S$ 위의 정렬 순서 $R$를 하나 잡고 $\beta = \operatorname{ot}_Y(S, R)$라 하면 $\beta$가 $j$의 상에 드므로 $|S| = |H(Y)_{\prec \beta}| \le |X|$이다.

**(3)** $|X| = |Y|$이면 집합을 키울 때의 서수의 (4)에 의해 순서동형이다. 거꾸로 순서동형이면 (1)과 (2)에 의해 정렬할 수 있는 모든 $S \subseteq Y$에서 $|S| \le |X|$이다. $S = Y$로 두면 $|Y| \le |X|$이고, [[cantor-bernstein-theorem|칸토어–베른슈타인 정리]]에 의해 $|X| = |Y|$이다.

$Y$를 정렬할 수 있다는 가정은 $S = Y$로 두는 데에 쓰였다. 이 가정이 없으면 (2)가 말하는 것은 $Y$의 정렬할 수 있는 부분에 관한 것뿐이다.
:::

:::exercise[ω 뒤에 유한 개를 세운 줄들의 상한]
자연수 $n$에 대하여 $\mathbb{N}$ 위의 관계 $\preceq_n$을 다음과 같이 정한다. $x \preceq_n y$인 것은 정확히 "$x > n$이고 $y \le n$"이거나, "$x$, $y$가 둘 다 $n$보다 크거나 둘 다 $n$ 이하이고 $x \le y$"일 때이다. 곧 $n + 1, n + 2, \dots$를 먼저 세우고 그 뒤에 $1, \dots, n$을 세운 줄이다. $\alpha_n = \operatorname{ot}_{\mathbb{N}}(\mathbb{N}, \preceq_n)$이라 하자.

1. $\alpha_1 = \omega + 1$이고 모든 자연수 $n$에서 $\alpha_{n+1} = \alpha_n + 1$임을 보여라.
2. $\beta$를 $\mathbb{N}$에 짝수를 크기순으로 먼저 세우고 그 뒤에 홀수를 크기순으로 세운 정렬의 순서형이라 하자. $\sup\{\alpha_n : n \in \mathbb{N}\} = \beta$임을 증명하라.
3. $\beta$가 $\omega$보다 큰 극한 서수 가운데 가장 작음을 보여라.
:::

:::solution
$\preceq_n$은 $x > n$이면 $(0, x)$로, $x \le n$이면 $(1, x)$로 보내는 단사로 $\{0, 1\} \times \mathbb{N}$의 사전식 순서를 당겨 온 것이므로 정렬 순서이다([[well-orders-of-products-and-sums|사전식 곱과 이어 붙인 합의 정렬]]의 (1), [[well-ordered-set|정렬집합]]의 (5)의 (ii)).

**(1)** $(\mathbb{N}, \preceq_n)$의 최대 원소는 $n$이므로 [[successor-limit-and-supremum-of-ordinals|다음 서수, 극한 서수, 상한]]의 (5)의 (i)에 의해 $\alpha_n$은 $\mathbb{N} - \{n\}$에 $\preceq_n$을 준 정렬의 순서형의 다음 서수이다.

$n = 1$이면 $\mathbb{N} - \{1\} = \{2, 3, \dots\}$이고 순서가 보통의 순서이므로 그 순서형은 $\omega$이다([[finite-ordinals-and-omega|유한 서수와 ω]]의 (3)의 (iv)). 따라서 $\alpha_1 = \omega + 1$이다.

$n$을 $n + 1$로 바꾸어 $(\mathbb{N}, \preceq_{n+1})$에서 최대 원소 $n + 1$을 뺀 것을 본다. $x > n + 1$이면 $x$를 $x - 1$로, $x \le n$이면 $x$를 $x$로 보내는 함수는 $\mathbb{N} - \{n + 1\}$에서 $\mathbb{N}$으로의 전단사이다. $n + 1$보다 큰 수는 $n$보다 큰 수로, $n$ 이하인 수는 $n$ 이하인 수로 가고 각 부분에서 크기순이 지켜지므로 이것은 $(\mathbb{N}, \preceq_n)$으로의 순서동형사상이다. 따라서 $\alpha_{n+1} = \alpha_n + 1$이다.

**(2)** 짝수 뒤에 홀수를 둔 정렬을 $(\mathbb{N}, \preceq_{\mathrm{e}})$, $w$ 앞의 원소 전체의 순서형을 $\tau(w)$로 쓰자. [[order-type-in-a-hartogs-set|순서형과 서수]]의 (4)에 의해 $\beta$보다 작은 서수는 정확히 $\tau(w)$ 꼴의 서수들이다.

- $w$가 짝수이면 $w$ 앞의 원소가 유한 개이므로 $\tau(w)$는 유한 서수이다.
- $1$ 앞의 원소 전체는 짝수 전체이므로 $\tau(1) = \omega$이다.
- $n$이 자연수이면 $2n + 1$ 앞의 원소 가운데 최대 원소는 $2n - 1$이므로 $\tau(2n + 1) = \tau(2n - 1) + 1$이다. $\tau(1) = \omega$에서 시작해 (1)과 견주면 귀납법으로 $\tau(2n + 1) = \alpha_n$이다.

그래서 $\beta$보다 작은 서수는 유한 서수들과 $\omega$와 $\alpha_1, \alpha_2, \dots$뿐이다. 특히 모든 $\alpha_n$이 $\beta$보다 작으므로 $\beta$는 상계이다. $\delta \prec \beta$이면 $\delta$는 상계가 아니다. $\delta$가 유한 서수이거나 $\omega$이면 $\delta \prec \alpha_1$이고, $\delta = \alpha_n$이면 $\delta \prec \alpha_{n+1}$이기 때문이다. 따라서 $\beta$가 상한이다.

상한이 $H(\mathbb{N})$에 있다는 것만은 $\beta$를 모르고도 [[supremum-of-represented-ordinals|대표가 주어진 서수들의 상한]]의 (4)에서 나온다. $n$마다 정렬 $\preceq_n$을 식으로 적어 두었으므로 그 항목의 함수 $p$가 주어져 있다.

**(3)** $\preceq_{\mathrm{e}}$에는 최대 원소가 없으므로 $\beta$는 극한 서수이고(다음 서수, 극한 서수, 상한의 (5)의 (ii)), $\omega = \tau(1) \prec \beta$이다. $\omega \prec \gamma \prec \beta$인 $\gamma$는 (2)에 의해 어떤 $\alpha_n$이고, (1)에 의해 $\alpha_n$은 모두 다음 서수이다. 따라서 $\omega$와 $\beta$ 사이에 극한 서수가 없다.
:::

:::exercise[가산 서수 전체의 비가산 부분집합]
$H(\mathbb{N})$의 부분집합에는 제한한 순서를 준다. 가산과 비가산에 관해서는 [[countable-ordinals|가산 서수 전체의 집합]]을 쓴다.

1. $A \subseteq H(\mathbb{N})$이 비가산이면 $A$가 $H(\mathbb{N})$과 순서동형임을 증명하라.
2. 가산인 다음 서수 전체의 집합 $S = \{\alpha + 1 : \alpha \in H(\mathbb{N})\}$이 $H(\mathbb{N})$과 순서동형임을 보여라. 또 모든 $A \subseteq H(\mathbb{N})$에 대하여 $A$와 $H(\mathbb{N}) - A$ 가운데 적어도 하나가 $H(\mathbb{N})$과 순서동형임을 보여라.
3. $W$가 비가산 정렬집합이고 $W$의 모든 비가산 부분집합이 $W$와 순서동형이면, $W$가 $H(\mathbb{N})$과 순서동형임을 증명하라.
:::

:::solution
**(1)** $a \in A$이면 $A_{\prec a} \subseteq H(\mathbb{N})_{\prec a}$이고 오른쪽은 가산 서수 전체의 집합의 (2)에 의해 가산이다. 가산집합의 부분집합은 가산이므로([[operations-on-countable-sets|가산집합의 부분집합·상·곱집합]]의 (1)) $A_{\prec a}$는 가산이다. $A$는 비가산 정렬집합이고 모든 $A_{\prec a}$가 가산이므로 가산 서수 전체의 집합의 (3)에 의해 $H(\mathbb{N})$과 순서동형이다.

**(2)** 가산 서수 전체의 집합의 (4)에 의해 모든 $\alpha \in H(\mathbb{N})$에서 $\alpha + 1$이 있고, $\alpha$를 $\alpha + 1$로 보내는 함수는 단사이다([[successor-limit-and-supremum-of-ordinals|다음 서수, 극한 서수, 상한]]의 (1)). $S$가 가산이면 $H(\mathbb{N})$도 가산이 되어(가산집합의 부분집합·상·곱집합의 (2)의 (ii)) 가산 서수 전체의 집합의 (1)에 어긋난다. 그러므로 $S$는 비가산이고 (1)을 쓴다.

$A$와 $H(\mathbb{N}) - A$가 둘 다 가산이면 그 합집합 $H(\mathbb{N})$이 가산이 되어(가산집합의 부분집합·상·곱집합의 (5)) 모순이다. 적어도 하나는 비가산이고, 그것에 (1)을 쓴다.

**(3)** 가산 서수 전체의 집합의 (3)에 의해, 모든 $w \in W$에서 $W_{\prec w}$가 가산임을 보이면 된다. $W_{\prec w}$가 비가산인 $w \in W$가 있다고 가정하자. 이것은 $W$의 비가산 부분집합이므로 가정에 의해 $W$와 순서동형이다. 그런데 $W_{\prec w}$는 $W$보다 짧고([[comparison-of-well-ordered-sets|정렬집합의 비교 정리]]의 (4)의 (v)), 짧은 것과 순서동형인 것은 함께 성립하지 않는다(그 (4)의 (iv)). 모순이다.

(1)과 (3)을 합치면, $H(\mathbb{N})$은 비가산인 부분을 어떻게 골라도 모양이 바뀌지 않는 비가산 정렬집합이고, 그런 것은 순서동형인 것을 같게 보면 하나뿐이다.
:::
