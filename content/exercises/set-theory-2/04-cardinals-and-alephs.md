---
written_by: Claude
status: reviewed
sources: []
added: 2026-12-30
---

:::exercise[정준 순서에서 자리 찾기]
정준 순서 $\prec_{\mathrm{can}}$과 번호 $N(x, y)$는 [[canonical-order-on-pairs|순서쌍의 정준 순서]]의 것이다.

1. $0$ 이상인 정수의 쌍 $(3, 5)$, $(4, 4)$, $(5, 3)$의 번호를 구하고, 번호가 $30$인 쌍을 구하라.
2. $W = \{\alpha \in H(\mathbb{N}) : \alpha \preceq \omega\}$라 하자. $W \times W$에 정준 순서를 준 정렬집합의 $\mathbb{N}$에서의 순서형을 구하라.
3. (2)의 $W \times W$의 극한 원소를 모두 구하라.
:::

:::solution
**(1)** 순서쌍의 정준 순서의 (4)의 식에 넣는다.
$$
\begin{aligned}
N(3, 5) &= 5^2 + 3 = 28 \\
N(4, 4) &= 4^2 + 4 + 4 = 24 \\
N(5, 3) &= 5^2 + 5 + 3 = 33
\end{aligned}
$$
번호가 $30$이면 $5^2 \le 30 < 6^2$이므로 큰 쪽은 $5$이다. $30 = 5^2 + 5 + 0$이므로 쌍은 $(5, 0)$이다. $x < 5$이면 번호가 $29$ 이하이므로 다른 쌍은 없다.

**(2)** $S$를 유한 서수 전체의 집합이라 하면 $W = S \cup \{\omega\}$이다. $W \times W$는 앞에서부터 다음 세 부분으로 나뉜다.

- $S \times S$: $S$가 $W$의 시작 마디이므로 $W \times W$의 시작 마디이고, 그 순서는 $S$의 정준 순서이다(순서쌍의 정준 순서의 (3)). $S$는 $0$ 이상인 정수의 줄과 순서동형이므로([[finite-ordinals-and-omega|유한 서수와 ω]]의 (3)의 (i)) 순서쌍의 정준 순서의 (4)에 의해 순서형은 $\omega$이다.
- $x \in S$인 $(x, \omega)$ 전체: 큰 쪽이 모두 $\omega$이고 첫째 성분의 크기순으로 선다. 순서형은 $\omega$이다.
- $y \in W$인 $(\omega, y)$ 전체: 큰 쪽이 모두 $\omega$이고 첫째 성분이 같으므로 둘째 성분의 크기순으로 선다. 순서형은 $W$의 순서형 $\omega + 1$이다.

큰 쪽이 $\omega$인 쌍 가운데 첫째 성분이 유한 서수인 것은 첫째 성분이 $\omega$인 것보다 앞에 온다. [[ordinal-addition|서수의 합]]의 (2)를 두 번 쓰면 순서형은
$$
\omega + \omega + (\omega + 1) = \omega \cdot 3 + 1
$$
이다.

**(3)** 세 부분의 줄에서 앞에 원소가 있으면서 바로 앞 원소가 없는 것은 $(0, \omega)$, $(\omega, 0)$, $(\omega, \omega)$이다. 이들 앞에 선 원소 전체의 순서형은 차례로 $\omega$, $\omega \cdot 2$, $\omega \cdot 3$이어서 최대 원소가 없다. 나머지 쌍은 $(0, 0)$이거나, 자기가 든 부분 안에서 바로 앞 쌍을 갖는다. 따라서 극한 원소는 이 셋이다.
:::

:::exercise[ℵ₁로 하는 서수의 합과 곱]
$X$를 $|H(\mathbb{N})| \le |X|$인 [[self-pairing-set|짝지을 수 있는 집합]]이라 하자. $H(X)$에 $\aleph_1$이 있고 $\omega = \aleph_0 \prec \aleph_1$이다. 합과 곱은 서수의 합과 곱이다.

1. $\omega + \aleph_1 = \aleph_1$과 $\omega \cdot \aleph_1 = \aleph_1$을 보여라.
2. $\aleph_1 + \omega$와 $\aleph_1 \cdot \omega$는 $X$의 기수가 아님을 보이고, 각 서수 앞에 선 서수 전체의 집합의 기수를 구하라.
:::

:::solution
[[aleph-numbers|알레프]]의 (7)의 (i)에 의해 $\aleph_1 = \operatorname{ot}_X(H(\mathbb{N}))$이고, $\gamma \in H(X)$가 $\gamma \prec \aleph_1$인 것은 정확히 $H(X)_{\prec \gamma}$가 가산일 때이다. 또 $|H(X)_{\prec \aleph_1}| = |H(\mathbb{N})|$이다.

**(1)** $\gamma \prec \aleph_1$이라 하자. $H(X)_{\prec \omega + \gamma}$는 두 가산집합 $H(X)_{\prec \omega}$와 $H(X)_{\prec \gamma}$에 꼬리표를 붙여 이은 줄과 순서동형이고, $H(X)_{\prec \omega \cdot \gamma}$는 두 집합의 곱집합에 사전식 순서를 준 줄과 순서동형이다. 가산집합 둘의 합집합과 곱집합은 가산이므로([[operations-on-countable-sets|가산집합의 부분집합·상·곱집합]]의 (5), (3)) $\omega + \gamma \prec \aleph_1$이고 $\omega \cdot \gamma \prec \aleph_1$이다.

$\aleph_1$은 극한 서수이므로(알레프의 (6)) [[ordinal-addition|서수의 합]]의 (5)의 (ii)와 [[ordinal-multiplication|서수의 곱]]의 (4)의 (ii)에 의해 $\omega + \aleph_1$과 $\omega \cdot \aleph_1$은 각각 $\gamma \prec \aleph_1$에 대한 $\omega + \gamma$와 $\omega \cdot \gamma$의 상한이다. 그래서 둘 다 $\aleph_1$ 이하이다. 거꾸로 [[laws-of-ordinal-addition|서수의 합의 법칙]]의 (3)과 서수의 곱의 (7)의 (iii)에 의해 둘 다 $\aleph_1$ 이상이다.

**(2)** $\omega \ne 0$이므로 $\aleph_1 \prec \aleph_1 + \omega$이고, $1 \prec \omega$이므로 $\aleph_1 \prec \aleph_1 \cdot \omega$이다(서수의 합의 법칙의 (2), 서수의 곱의 (7)의 (i)).

$A = H(X)_{\prec \aleph_1}$이라 하자. 이것은 정렬할 수 있는 무한집합이다. $\aleph_1 + \omega$ 앞에 선 서수 전체는 $A \times \{0\}$과 가산 무한 집합의 합집합과 크기가 같으므로, [[sums-and-finite-sequences-of-infinite-cardinals|무한 기수의 합과 곱과 유한열]]의 (1)에 의해 $A$와 크기가 같다. $\aleph_1 \cdot \omega$ 앞에 선 서수 전체는 $H(X)_{\prec \omega} \times A$와 크기가 같으므로 그 항목의 (2)에 의해 역시 $A$와 크기가 같다. $\aleph_1$은 $X$의 기수이므로 [[initial-ordinals|초기 서수와 기수]]의 (2)와 (3)의 (i)에 의해 두 집합의 기수는 모두 $\aleph_1$이다.

두 서수는 자기 앞에 선 서수 전체의 기수 $\aleph_1$보다 크므로, 초기 서수와 기수의 (2)에 의해 $X$의 기수가 아니다.
:::

:::exercise[무한집합을 자기만큼 큰 조각으로 나누기]
$W$를 정렬할 수 있는 무한집합이라 하자.

1. 모든 $a \in W$에서 $|D_a| = |W|$이고, $a \ne b$이면 $D_a \cap D_b = \emptyset$이며, $\bigcup_{a \in W} D_a = W$인 함수 $D : W \to \mathscr{P}(W)$가 있음을 보여라.
2. $\mathcal{B} = \{S \subseteq W : |S| = |W| \text{이고 } |W - S| = |W|\}$라 하자. $|\mathcal{B}| = |\mathscr{P}(W)|$임을 증명하라.
3. $W$가 공집합이 아닌 유한집합이면 (2)의 결론이 성립하지 않음을 보여라.
:::

:::solution
**(1)** [[square-of-an-infinite-well-orderable-set|정렬할 수 있는 무한집합의 제곱]]의 (2)에 의해 전단사 $\varphi : W \times W \to W$가 있다. $D_a = \varphi(\{a\} \times W)$로 둔다. $x$를 $\varphi(a, x)$로 보내는 함수는 $W$에서 $D_a$로의 전단사이므로 $|D_a| = |W|$이다. 집합 $\{a\} \times W$들은 겹치지 않고 합집합이 $W \times W$이므로 $D_a$들은 겹치지 않고 합집합이 $W$이다.

**(2)** $\mathcal{B} \subseteq \mathscr{P}(W)$이므로 $|\mathcal{B}| \le |\mathscr{P}(W)|$이다. [[cantor-bernstein-theorem|칸토어–베른슈타인 정리]]에 의해 $\mathscr{P}(W)$에서 $\mathcal{B}$로의 단사를 만들면 된다.

$W$의 서로 다른 세 원소 $a$, $b$, $c$와 전단사 $\psi : W \to D_c$를 하나씩 잡고 $S \subseteq W$에 대하여
$$
G(S) = D_a \cup \psi(S)
$$
라 하자. $G(S)$는 $D_a$를 포함하고, $W - G(S)$는 $D_b$를 포함한다. 둘 다 $W$의 부분집합이고 $|D_a| = |D_b| = |W|$이므로 칸토어–베른슈타인 정리에 의해 $|G(S)| = |W - G(S)| = |W|$이다. 곧 $G(S) \in \mathcal{B}$이다. $G(S) \cap D_c = \psi(S)$이고 $\psi$가 단사이므로 $S$는 $G(S)$에서 하나로 정해진다. 따라서 $G$는 단사이다.

**(3)** 유한집합의 부분집합 $S$가 $|S| = |W|$이면 $S = W$이다([[subset-of-finite-set|유한집합의 부분집합]]의 (2)). 그러면 $W - S = \emptyset$이고 $W \ne \emptyset$이므로 $|W - S| \ne |W|$이다. 따라서 $\mathcal{B} = \emptyset$이지만 $\mathscr{P}(W)$는 공집합이 아니다.
:::

:::exercise[자기 자신으로의 전단사는 얼마나 많은가]
집합 $Z$에서 $Z$로의 전단사 전체의 집합을 이 문제에서 $\operatorname{Bij}(Z)$로 쓰자.

1. $X$가 [[self-pairing-set|짝지을 수 있는 집합]]이면 $|\operatorname{Bij}(X)| = |\mathscr{P}(X)|$임을 증명하라. 특히 $|\operatorname{Bij}(\mathbb{N})| = |\mathbb{R}|$이고 $|\operatorname{Bij}(\mathbb{R})| = |\mathscr{P}(\mathbb{R})|$임을 보여라.
2. $W$를 정렬할 수 있는 무한집합이라 하고, $\sigma(x) \ne x$인 $x \in W$가 유한 개뿐인 $\sigma \in \operatorname{Bij}(W)$ 전체의 집합을 $F$라 하자. $|F| = |W|$임을 증명하라.
:::

:::solution
**(1)** $x$를 $\{x\}$로 보내는 단사가 있으므로 $|X| \le |\mathscr{P}(X)|$이다. [[sizes-of-function-sets-between-infinite-sets|무한집합 사이의 함수 전체의 크기]]의 (2)를 세 집합이 모두 $X$인 경우에 쓰면 $|X^X| \le |\mathscr{P}(X)|$이고, $\operatorname{Bij}(X) \subseteq X^X$이므로 $|\operatorname{Bij}(X)| \le |\mathscr{P}(X)|$이다.

거꾸로 짝지을 수 있는 집합의 (1)에 의해 전단사 $\theta : \{0, 1\} \times X \to X$가 있다. $S \subseteq X$에 대하여, $x \in S$이면 $\theta(0, x)$와 $\theta(1, x)$를 맞바꾸고 $x \in X - S$이면 둘을 그대로 두는 함수를 $\sigma_S : X \to X$라 하자. $\sigma_S$를 두 번 합성하면 항등함수이므로 $\sigma_S$는 전단사이다. 또
$$
S = \{x \in X : \sigma_S(\theta(0, x)) \ne \theta(0, x)\}
$$
이므로 $S$를 $\sigma_S$로 보내는 함수는 단사이다. 따라서 $|\mathscr{P}(X)| \le |\operatorname{Bij}(X)|$이고, [[cantor-bernstein-theorem|칸토어–베른슈타인 정리]]에 의해 크기가 같다.

$\mathbb{N}$과 $\mathbb{R}$은 짝지을 수 있는 집합이고(짝지을 수 있는 집합의 (5)) $|\mathscr{P}(\mathbb{N})| = |\mathbb{R}|$이므로([[reals-and-power-set-of-naturals|실수 전체와 자연수의 멱집합의 크기]]의 (3)) 나머지 두 등식이 나온다. $\mathbb{R}$을 정렬할 수 있다는 가정은 쓰지 않았다.

**(2)** $\sigma \in F$에 $W \times W$의 유한 부분집합 $\{(x, \sigma(x)) : x \in W,\ \sigma(x) \ne x\}$를 대응시키자. 이 집합에 첫째 성분으로 나오지 않는 $x$에서는 $\sigma(x) = x$이므로 $\sigma$는 이 집합에서 정해지고, 이 대응은 단사이다. $W \times W$는 $W$와 크기가 같으므로([[square-of-an-infinite-well-orderable-set|정렬할 수 있는 무한집합의 제곱]]의 (2)) 정렬할 수 있는 무한집합이고, [[sums-and-finite-sequences-of-infinite-cardinals|무한 기수의 합과 곱과 유한열]]의 (7)에 의해 그 유한 부분집합 전체는 $W \times W$와, 따라서 $W$와 크기가 같다. 그러므로 $|F| \le |W|$이다.

거꾸로 $a \in W$를 하나 잡고 $x \in W - \{a\}$에 $a$와 $x$만 맞바꾸는 전단사를 대응시키면 $W - \{a\}$에서 $F$로의 단사이다. $|\{a\}| < |W|$이므로 무한 기수의 합과 곱과 유한열의 (5)에 의해 $|W - \{a\}| = |W|$이고 $|W| \le |F|$이다. 칸토어–베른슈타인 정리에 의해 $|F| = |W|$이다.

두 결과를 견주면, 정렬할 수 있는 무한집합의 전단사는 $|\mathscr{P}(W)|$만큼 많지만 그 가운데 유한 개의 원소만 움직이는 것은 $|W|$만큼뿐이다.
:::

:::exercise[한 집합을 정렬하는 모양의 수]
$A$를 정렬할 수 있는 무한집합, $X$를 $|H(A)| \le |X|$인 집합이라 하고 $\kappa = \operatorname{card}_X(A)$라 하자. $A$ 위의 정렬 순서의 순서형 전체의 집합을
$$
\begin{aligned}
O = \{&\operatorname{ot}_X(A, R) : \\
&R \text{는 } A \text{ 위의 정렬 순서}\}
\end{aligned}
$$
라 하자. 다음 기수 $\kappa^{+}$는 [[next-cardinal-after-a-well-orderable-set|바로 다음 크기]]의 (4)의 것이고, 그 (i)에 의해 $H(X)$에 있다.

1. $O = \{\beta \in H(X) : |H(X)_{\prec \beta}| = |A|\}$임을 보여라.
2. $O = \{\beta \in H(X) : \kappa \preceq \beta \prec \kappa^{+}\}$임을 증명하라.
3. $|O| = |H(A)|$이고 $\operatorname{ot}_X(O) = \kappa^{+}$임을 증명하라.
4. $A$가 유한집합이면 $O$의 원소는 몇 개인가?
:::

:::solution
$A$를 정렬할 수 있으므로 $|A| < |H(A)|$이고(바로 다음 크기의 (1)), 따라서 $|A| \le |X|$이고 $\kappa$가 정해진다.

**(1)** $\beta = \operatorname{ot}_X(A, R)$이면 $H(X)_{\prec \beta}$는 $(A, R)$와 순서동형이므로([[order-type-in-a-hartogs-set|순서형과 서수]]의 (4)) 크기가 $A$와 같다. 거꾸로 $|H(X)_{\prec \beta}| = |A|$이면 전단사 $f : A \to H(X)_{\prec \beta}$로 순서를 당겨 와 $A$ 위의 정렬 순서 $R$를 얻는다([[well-ordered-set|정렬집합]]의 (5)의 (ii)). $(A, R)$은 $H(X)_{\prec \beta}$와 순서동형이므로 순서형과 서수의 (1)과 (3)에 의해 $\operatorname{ot}_X(A, R) = \beta$이다.

**(2)** $|H(X)_{\prec \kappa}| = |A|$이고([[initial-ordinals|초기 서수와 기수]]의 (1)) $|H(X)_{\prec \kappa^{+}}| = |H(A)|$이다(바로 다음 크기의 (4)의 (i)). $\kappa$와 $\kappa^{+}$는 $X$의 기수이므로 초기 서수와 기수의 (4)에 의해, $\kappa \preceq \beta \prec \kappa^{+}$인 것은 정확히
$$
\begin{gathered}
|A| \le |H(X)_{\prec \beta}|, \\
|H(X)_{\prec \beta}| < |H(A)|
\end{gathered}
$$
일 때이다. $|H(X)_{\prec \beta}| = |A|$이면 두 부등식이 성립한다. 거꾸로 두 부등식이 성립하면, 바로 다음 크기의 (2)에 의해 $|H(X)_{\prec \beta}| \le |A|$이거나 $|H(X)_{\prec \beta}| = |H(A)|$인데 뒤의 것은 둘째 부등식에 어긋난다. 그래서 $|H(X)_{\prec \beta}| \le |A|$이고 첫째 부등식과 함께 $|H(X)_{\prec \beta}| = |A|$이다([[cantor-bernstein-theorem|칸토어–베른슈타인 정리]]). 이제 (1)을 쓴다.

**(3)** (2)에 의해 $O$는 $H(X)_{\prec \kappa^{+}}$에서 $H(X)_{\prec \kappa}$를 뺀 것이다. 앞의 것은 정렬할 수 있는 무한집합이고 크기가 $H(A)$와 같으며, 뺀 것의 크기는 $A$와 같아 그보다 작다. [[sums-and-finite-sequences-of-infinite-cardinals|무한 기수의 합과 곱과 유한열]]의 (5)에 의해 $|O| = |H(A)|$이다.

$O \subseteq H(X)_{\prec \kappa^{+}}$이므로 $\operatorname{ot}_X(O) \preceq \kappa^{+}$이다(순서형과 서수의 (5)와 (3)). 또 $|O| = |H(X)_{\prec \kappa^{+}}|$이므로 $\operatorname{card}_X(O) = \kappa^{+}$이고(초기 서수와 기수의 (2), (3)), 그 (1)에 의해 $\kappa^{+} \preceq \operatorname{ot}_X(O)$이다. 따라서 $\operatorname{ot}_X(O) = \kappa^{+}$이다.

**(4)** 하나이다. $A$가 원소를 $n$개 가지면 $A$ 위의 정렬 순서는 모두 순서형이 $n_X$이다([[finite-ordinals-and-omega|유한 서수와 ω]]의 (1)). $A = \mathbb{N}$이면 (3)에 의해 모양이 비가산으로 많다.
:::

:::exercise[서수의 거듭제곱은 크기를 키우지 않는다]
$\operatorname{FS}(B, A)$와 서수의 거듭제곱은 [[ordinal-exponentiation|서수의 거듭제곱]]의 것이다.

1. $C$를 정렬할 수 있는 무한집합, $A$와 $B$를 $|A| \le |C|$, $|B| \le |C|$인 정렬집합이라 하자. $|\operatorname{FS}(B, A)| \le |C|$임을 증명하라.
2. $X$를 [[self-pairing-set|짝지을 수 있는 집합]], $\kappa$를 $\omega \prec \kappa$인 $X$의 기수라 하자. $\gamma \prec \kappa$이면 $\omega^\gamma \prec \kappa$임을 보이고, $\omega^\kappa = \kappa$임을 증명하라.
3. (2)에서 $K = H(X)_{\prec \kappa}$라 하자. $K$에서 $\mathbb{N}$으로의 함수 전체의 집합 $\mathbb{N}^K$의 크기를 $\omega^\kappa$ 앞에 선 서수 전체의 크기와 비교하라.
:::

:::solution
**(1)** $A = \emptyset$이면 $\operatorname{FS}(B, A)$는 원소가 많아야 하나이므로 성립한다. $A \ne \emptyset$이라 하자. $f \in \operatorname{FS}(B, A)$에
$$
\{(b, f(b)) : b \in \operatorname{supp} f\}
$$
를 대응시킨다. 이것은 $B \times A$의 유한 부분집합이다. 받침 밖에서 $f$의 값은 $\min A$이므로 $f$는 이 집합에서 정해지고, 이 대응은 단사이다.

$|B \times A| \le |C \times C| = |C|$이므로([[square-of-an-infinite-well-orderable-set|정렬할 수 있는 무한집합의 제곱]]의 (2)) 단사 $B \times A \to C$가 있고, 유한 부분집합을 그 상으로 보내면 $B \times A$의 유한 부분집합 전체에서 $C$의 유한 부분집합 전체로의 단사이다. 뒤의 집합은 [[sums-and-finite-sequences-of-infinite-cardinals|무한 기수의 합과 곱과 유한열]]의 (7)에 의해 $C$와 크기가 같다. 따라서 $|\operatorname{FS}(B, A)| \le |C|$이다.

**(2)** $\gamma \prec \kappa$라 하고, $\omega$와 $\gamma$ 가운데 큰 쪽을 $\mu$라 하자. $\mu \prec \kappa$이다. $C = H(X)_{\prec \mu}$는 정렬할 수 있는 무한집합이고, $\kappa$가 기수이므로 $|C| < |H(X)_{\prec \kappa}|$이다. $\omega^\gamma$ 앞에 선 서수 전체는 $\operatorname{FS}(H(X)_{\prec \gamma}, H(X)_{\prec \omega})$와 순서동형이므로 (1)에 의해
$$
|H(X)_{\prec \omega^\gamma}| \le |C| < |H(X)_{\prec \kappa}|
$$
이다. [[initial-ordinals|초기 서수와 기수]]의 (4)에 의해 $\omega^\gamma \prec \kappa$이다.

$\omega \prec \kappa$이므로 $\kappa$는 무한 기수이고 극한 서수이다(초기 서수와 기수의 (6)). 서수의 거듭제곱의 (5)의 (ii)에 의해 $\omega^\kappa$는 $\gamma \prec \kappa$에 대한 $\omega^\gamma$의 상한이므로 $\omega^\kappa \preceq \kappa$이다. 거꾸로 $\kappa \preceq \omega^\kappa$이다([[laws-of-ordinal-exponentiation|서수의 지수법칙]]의 (3)의 (ii)). 따라서 $\omega^\kappa = \kappa$이다.

**(3)** (2)에 의해 $\omega^\kappa$ 앞에 선 서수 전체는 $K$ 자신이다. $K$는 정렬할 수 있는 무한집합이고 $|\mathbb{N}| \le |K|$이므로 [[sizes-of-function-sets-between-infinite-sets|무한집합 사이의 함수 전체의 크기]]의 (5)에 의해 $|\mathbb{N}^K| = |\mathscr{P}(K)|$이고, 이것은 $K$보다 크다([[cantors-theorem|칸토어 정리]]). 곧 $|K| < |\mathbb{N}^K|$이다. 서수의 거듭제곱은 유한 개의 자리에서만 $0$이 아닌 함수를 모으므로 크기가 늘지 않고, 함수를 모두 모으면 크기가 늘어난다.
:::

:::exercise[유한집합을 모은 합집합의 크기]
$I$를 정렬할 수 있는 무한집합, $Z$를 정렬할 수 있는 집합이라 하고, $A : I \to \mathscr{P}(Z)$를 함수라 하자. $i \in I$에서의 값을 $A_i$로 쓰고 $U = \bigcup_{i \in I} A_i$라 하자.

1. 모든 $A_i$가 유한집합이면 $|U| \le |I|$임을 증명하라.
2. 모든 $A_i$가 유한집합이고 $A$가 단사이면 $|U| = |I|$임을 증명하라.
3. (2)에서 "$A$가 단사이다"를 빼거나 "모든 $A_i$가 유한집합이다"를 빼면 결론이 성립하지 않을 수 있음을 예로 보여라.
:::

:::solution
$Z$ 위의 정렬 순서를 하나 잡아 $A_i$와 $U$에 제한한 순서를 준다.

**(1)** $A_i$는 유한집합이므로 $(\mathbb{N}, \le)$은 $A_i$보다 짧지 않다. 짧다면 $\mathbb{N}$에서 $A_i$로의 단사가 있어야 하기 때문이다. [[unions-of-subsets-of-a-well-ordered-set|정렬집합의 부분집합들의 합집합]]의 (2)를 $V = \mathbb{N}$에 쓰면 $|U| \le |I \times \mathbb{N}|$이다. $I$는 정렬할 수 있는 무한집합이므로 $|\mathbb{N}| \le |I|$이고([[finite-ordinals-and-omega|유한 서수와 ω]]의 (4)의 (i)), [[sums-and-finite-sequences-of-infinite-cardinals|무한 기수의 합과 곱과 유한열]]의 (2)에 의해 $|I \times \mathbb{N}| = |I|$이다.

집합 $A_i$마다 원소를 세는 방법을 따로 고르지 않았다. $Z$의 순서 하나가 모든 $A_i$의 원소를 한꺼번에 늘어놓는다.

**(2)** $A$는 $I$에서 $U$의 유한 부분집합 전체의 집합 $\mathcal{F}$로의 단사이므로 $|I| \le |\mathcal{F}|$이다. $U$가 유한집합이면 $\mathscr{P}(U)$가 유한집합이고([[number-of-functions|함수의 개수와 멱집합의 원소의 개수]]의 (5)의 (ii)) $\mathcal{F}$도 유한집합이 되어 $I$가 무한집합이라는 데 어긋난다. 그러므로 $U$는 정렬할 수 있는 무한집합이고, 무한 기수의 합과 곱과 유한열의 (7)에 의해 $|\mathcal{F}| = |U|$이다. 따라서 $|I| \le |U|$이고, (1)과 [[cantor-bernstein-theorem|칸토어–베른슈타인 정리]]에 의해 $|U| = |I|$이다.

**(3)** 단사를 뺀 예로 $I = Z = \mathbb{N}$이고 모든 $i$에서 $A_i = \{1\}$이면 $U = \{1\}$이므로 $|U| \ne |I|$이다.

유한하다는 것을 뺀 예로 $I = \mathbb{N}$, $Z = H(\mathbb{N})$이고 $A_n$이 $H(\mathbb{N})$에서 유한 서수 $n$ 하나를 뺀 집합이라 하자. $n \ne m$이면 $A_n \ne A_m$이므로 $A$는 단사이다. $U = A_1 \cup A_2 = H(\mathbb{N})$은 비가산이므로([[countable-ordinals|가산 서수 전체의 집합]]의 (1)) $|U| = |\mathbb{N}|$이 아니다.
:::
