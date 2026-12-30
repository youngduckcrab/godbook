---
written_by: Claude
status: reviewed
added: 2026-12-30
---

:::exercise[합과 곱의 공종도 계산]
1. $H(\mathbb{N})$의 서수 $\omega \cdot 3 + 2$, $\omega \cdot 5$, $\omega \cdot \omega + \omega \cdot 4$, $(\omega \cdot \omega) \cdot 3$의 공종도를 구하라.
2. $X$가 $|H(\mathbb{N})| \le |X|$인 짝지을 수 있는 집합이라 하고 $\mu = \operatorname{cf}(\aleph_1)$로 쓰자. $\aleph_1 \cdot \omega$, $\omega \cdot \aleph_1$, $\omega + \aleph_1 \cdot 3$, $\aleph_1 \cdot \omega + \omega \cdot \omega$의 공종도를 $1$, $\omega$, $\mu$ 가운데에서 고르라. $\mu$가 무엇인지는 정하지 않아도 된다.
3. $\alpha \prec \beta$이면 $\operatorname{cf}(\alpha) \preceq \operatorname{cf}(\beta)$인가?
:::

:::solution
[[self-pairing-set|짝지을 수 있는 집합]]의 (5)에 의해 $\mathbb{N}$은 짝지을 수 있으므로 $H(\mathbb{N})$에서도 [[cofinality-of-aleph-limits|극한 번호 알레프의 공종도]]의 (3)을 쓸 수 있다. 그 (i), (ii), (iii)을 아래에서 그냥 (i), (ii), (iii)으로 부른다. [[regular-and-singular-cardinals|정칙과 특이]]의 (4)에 의해 $\omega$는 정칙 기수이므로 $\operatorname{cf}(\omega) = \omega$이다.

**1.**

- $\omega \cdot 3 + 2$: $2 \ne 0$이므로 (i)에 의해 공종도는 $\operatorname{cf}(2)$이다. $2 = 1 + 1$은 다음 서수이므로 [[cofinality|공종도]]의 (6)에 의해 $\operatorname{cf}(2) = 1$이다. 답은 $1$이다.
- $\omega \cdot 5 = \omega(4 + 1)$: (iii)에 의해 공종도는 $\operatorname{cf}(\omega) = \omega$이다.
- $\omega \cdot \omega + \omega \cdot 4$: $\omega \cdot 4 \ne 0$이므로 (i)에 의해 공종도는 $\operatorname{cf}(\omega \cdot 4)$이고, $\omega \cdot 4 = \omega(3 + 1)$이므로 (iii)에 의해 이것은 $\omega$이다.
- $(\omega \cdot \omega) \cdot 3 = (\omega \cdot \omega)(2 + 1)$: (iii)에 의해 공종도는 $\operatorname{cf}(\omega \cdot \omega)$이다. $\omega$는 극한 서수이므로 (ii)에 의해 이것은 $\operatorname{cf}(\omega) = \omega$이다.

**2.** [[aleph-numbers|알레프]]의 (7)의 (i)에 의해 $\aleph_1$은 $H(X)$에 있고, (6)에 의해 극한 서수이다. 특히 $\aleph_1 \ne 0$이다.

- $\aleph_1 \cdot \omega$: $\omega$가 극한 서수이므로 (ii)에 의해 $\operatorname{cf}(\omega) = \omega$이다.
- $\omega \cdot \aleph_1$: $\aleph_1$이 극한 서수이므로 (ii)에 의해 $\operatorname{cf}(\aleph_1) = \mu$이다.
- $\omega + \aleph_1 \cdot 3$: $\aleph_1 \cdot 3 \ne 0$이므로 (i)에 의해 $\operatorname{cf}(\aleph_1 \cdot 3)$이고, $\aleph_1 \cdot 3 = \aleph_1(2 + 1)$이므로 (iii)에 의해 $\mu$이다.
- $\aleph_1 \cdot \omega + \omega \cdot \omega$: (i)에 의해 $\operatorname{cf}(\omega \cdot \omega)$이고, 1에서처럼 (ii)에 의해 $\omega$이다.

**3.** 아니다. $\omega \cdot 3 \prec \omega \cdot 3 + 2$이지만 (iii)에 의해 $\operatorname{cf}(\omega \cdot 3) = \omega$이고, 1에서 $\operatorname{cf}(\omega \cdot 3 + 2) = 1$이다. $1 \prec \omega$이므로 부등호의 방향이 반대이다. 공종도는 서수가 얼마나 큰지가 아니라 끝에 어떻게 다가가는지를 잰다.
:::

:::exercise[갈수록 길어지는 토막으로 된 공종 함수]
$k$가 $0$ 이상인 정수일 때 $T_k = \dfrac{k(k + 1)}{2}$로 두자. 함수 $f : \mathbb{N} \to \mathbb{N}$을 $k \in \mathbb{N}$과 $1 \le j \le k$에 대하여 $f(T_{k-1} + j) = j$로 정한다. 값을 차례로 적으면 $1, 1, 2, 1, 2, 3, 1, 2, 3, 4, \dots$이다.

1. 모든 자연수 $n$이 $n = T_{k-1} + j$, $1 \le j \le k$ 꼴로 정확히 한 가지로 적힌다는 것을 보여라. 그래서 $f$가 정해진다.
2. $f$는 $(\mathbb{N}, \le)$에서 $(\mathbb{N}, \le)$로의 공종 함수이지만 순서를 지키지 않는다는 것을 보여라.
3. [[cofinality-by-cofinal-functions|공종 함수와 공종도]]의 (1)의 집합 $R$을 구하고, $f|_R$가 엄격하게 순서를 지키며 $f(R)$가 공종이라는 것을 직접 확인하라.
4. $\mathbb{N}$의 공종 부분집합 $E$에 $f$를 제한하면 $f(E)$는 늘 공종인가?
:::

:::solution
**1.** $T_k - T_{k-1} = k$이므로 $T_0 = 0 < T_1 < T_2 < \cdots$이고, $T_k \ge k$이다. $n$이 자연수이면 $n \le T_n$이므로 $n \le T_k$인 자연수 $k$가 있고, 그 가운데 가장 작은 것을 $k$라 하면 $T_{k-1} < n \le T_k$이다($k = 1$이면 $T_0 = 0 < n$이다). $j = n - T_{k-1}$로 두면 $1 \le j \le T_k - T_{k-1} = k$이다. 거꾸로 $n = T_{k-1} + j$이고 $1 \le j \le k$이면 $T_{k-1} < n \le T_k$이다. $T_k$가 순증가이므로 이런 $k$는 하나뿐이고, $j$도 하나로 정해진다.

**2.** 자연수 $m$마다 $f(T_m) = f(T_{m-1} + m) = m$이므로 $f(\mathbb{N}) = \mathbb{N}$이고 이것은 $\mathbb{N}$에서 공종이다. 한편 $3 < 4$이지만 $f(3) = 2$, $f(4) = 1$이므로 $f$는 순서를 지키지 않는다.

**3.** $R = \{T_k : k \in \mathbb{N}\} = \{1, 3, 6, 10, \dots\}$이다. $n = T_{k-1} + j$, $1 \le j \le k$라 하자.

*$j = k$일 때.* $n = T_k$이고 $f(n) = k$이다. $m < T_k$이면 $m$은 $k$보다 앞의 토막에 있거나, 같은 토막에서 $m = T_{k-1} + i$, $i < k$이다. 앞의 토막의 값은 $k - 1$ 이하이고 뒤의 경우 $f(m) = i < k$이므로, 어느 쪽이든 $f(m) < k = f(n)$이다. 따라서 $n \in R$이다.

*$j < k$일 때.* $k \ge 2$이므로 $m = T_{k-1}$은 자연수이고 $m < n$이다. $f(m) = k - 1 \ge j = f(n)$이므로 $n \notin R$이다.

$f(T_k) = k$이므로 $k < l$이면 $f(T_k) < f(T_l)$이다. 곧 $f|_R$는 엄격하게 순서를 지킨다. 또 $f(R) = \mathbb{N}$은 공종이다.

**4.** 아니다. $E = \{T_{k-1} + 1 : k \in \mathbb{N}\} = \{1, 2, 4, 7, \dots\}$은 위로 유계가 아니므로 [[cofinality|공종도]]의 (1)에 의해 공종이지만, $f(E) = \{1\}$은 $2$를 엄격한 상계로 가지므로 공종이 아니다. $R$에 제한했을 때 끝까지 가는 것은 $R$을 그렇게 골랐기 때문이다.
:::

:::exercise[서로소인 두 공종 부분집합]
$(W, \preceq)$가 공집합이 아닌 정렬집합이라 하자.

1. $W$에 최대 원소가 있으면 $W$의 두 공종 부분집합은 서로소일 수 없음을 보여라.
2. $W$에 최대 원소가 없으면 $W = D_0 \cup D_1$, $D_0 \cap D_1 = \emptyset$이고 둘 다 $W$에서 공종인 $D_0$, $D_1$이 있음을 보여라.
3. 2의 $D_0$과 $D_1$의 공종도를 비교하라.

2에서는 $W$의 원소를 앞에서부터 번갈아 두 색으로 칠하고, 극한 원소에서는 첫째 색부터 다시 시작해 본다.
:::

:::solution
**1.** $m$이 $W$의 최대 원소이면 [[cofinality|공종도]]의 (1)에 의해 공종 부분집합은 모두 $m$을 원소로 갖는다. 따라서 두 공종 부분집합의 교집합에는 $m$이 있다.

**2.** $\operatorname{Par}_{\mathrm{seg}}(W, \{0, 1\})$의 원소, 곧 $W$의 시작 마디에서 $\{0, 1\}$로의 함수 $h$에 대하여 $G(h)$를 다음과 같이 정한다. $\operatorname{dom} h$가 최대 원소 $b$를 가지면 $G(h) = 1 - h(b)$이고, 그렇지 않으면($\operatorname{dom} h = \emptyset$인 경우도 여기에 든다) $G(h) = 0$이다. [[transfinite-recursion-theorem|초한 재귀 정리]]에 의해 모든 $a \in W$에서 $p(a) = G(p|_{W_{\prec a}})$인 함수 $p : W \to \{0, 1\}$가 정확히 하나 있다. $i \in \{0, 1\}$에 대하여 $D_i = \{a \in W : p(a) = i\}$로 두면 $D_0 \cup D_1 = W$이고 $D_0 \cap D_1 = \emptyset$이다.

$w \in W$를 아무것이나 잡자. $W$에 최대 원소가 없으므로 $w$의 다음 원소 $w^{+}$가 있고, [[well-ordered-set|정렬집합]]의 (6)의 (i)에 의해 $W_{\prec w^{+}} = W_{\preceq w}$이다. 이 집합의 최대 원소는 $w$이므로 $p(w^{+}) = 1 - p(w)$이다. 곧 $w$와 $w^{+}$ 가운데 하나는 $D_0$에, 하나는 $D_1$에 든다. $w \preceq w$이고 $w \preceq w^{+}$이므로 $D_0$에도 $D_1$에도 $w$ 이상인 원소가 있다. $w$가 임의였으므로 둘 다 공종이다.

**3.** [[cofinality-by-cofinal-functions|공종 함수와 공종도]]의 (3)에 의해 공종 부분집합의 공종도는 $W$의 공종도와 같다. 따라서 $\operatorname{cf}(D_0) = \operatorname{cf}(D_1) = \operatorname{cf}(W)$이다.
:::

:::exercise[정칙인 집합의 비둘기집]
1. $W$가 정칙 정렬집합이고 $I$가 정렬할 수 있는 집합이며 $|I| < |W|$라 하자. 모든 함수 $f : W \to I$에 대하여 $|f^{-1}(\{i\})| = |W|$인 $i \in I$가 있음을 보여라.
2. $\kappa$가 $X$의 특이 기수이고 $K = H(X)_{\prec \kappa}$라 하자. $|I| < |K|$인 정렬할 수 있는 집합 $I$와 함수 $f : K \to I$로서 모든 $i \in I$에서 $|f^{-1}(\{i\})| < |K|$인 것이 있음을 보여라.
:::

:::solution
**1.** 그런 $i$가 없다고 하자. $i \in I$마다 $f^{-1}(\{i\}) \subseteq W$이므로 $|f^{-1}(\{i\})| \le |W|$이고, 크기가 같지 않으므로 [[comparing-cardinalities|크기의 비교]]의 뜻으로 $|f^{-1}(\{i\})| < |W|$이다. $i$에 $f^{-1}(\{i\})$를 대응시키는 함수 $I \to \mathscr{P}(W)$에 [[regular-and-singular-cardinals|정칙과 특이]]의 (3)의 (iv)를 $Z = W$로 두고 쓰면
$$
\Bigl|\bigcup_{i \in I} f^{-1}(\{i\})\Bigr| < |W|
$$
이다. 그런데 $x \in W$는 모두 $f^{-1}(\{f(x)\})$의 원소이므로 이 합집합은 $W$이다. $|W| < |W|$는 성립하지 않으므로 모순이다.

**2.** 정칙과 특이의 (6)의 (c)에 의해, 정렬할 수 있는 집합 $I$와 함수 $A : I \to \mathscr{P}(K)$로서 $|I| < |K|$이고 모든 $i \in I$에서 $|A_i| < |K|$이며 $K = \bigcup_{i \in I} A_i$인 것이 있다. $I$ 위의 정렬 순서를 하나 정하고, $x \in K$에 대하여 $f(x)$를 $x \in A_i$인 $i \in I$ 가운데 가장 작은 것으로 정한다. $K$가 $A_i$들의 합집합이므로 그런 $i$가 있다. $f(x) = i$이면 $x \in A_i$이므로 $f^{-1}(\{i\}) \subseteq A_i$이다. 따라서 $|f^{-1}(\{i\})| \le |A_i| < |K|$이고, [[consequences-of-cantor-bernstein|칸토어–베른슈타인 정리의 따름]]의 (4)에 의해 $|f^{-1}(\{i\})| < |K|$이다.

두 결과를 합치면, 무한 기수 $\kappa$가 정칙인 것은 $K$를 $K$보다 적은 개수의 칸에 어떻게 나누어 넣어도 $K$만큼 많이 든 칸이 생긴다는 것과 같다.
:::

:::exercise[가산 서수 전체를 가산집합의 열로 덮기]
$X$를 $|H(\mathbb{N})| \le |X|$인 집합이라 하자.

1. $\operatorname{cf}_X(H(\mathbb{N}))$은 $\omega$이거나 $\aleph_1$임을 보여라.
2. $\operatorname{cf}_X(H(\mathbb{N})) = \omega$인 것은 정확히 $H(\mathbb{N})$이 가산집합의 열의 합집합일 때, 곧 모든 $n \in \mathbb{N}$에서 값 $A_n$이 가산이고 $\bigcup_{n \in \mathbb{N}} A_n = H(\mathbb{N})$인 함수 $A : \mathbb{N} \to \mathscr{P}(H(\mathbb{N}))$이 있을 때임을 보여라.
3. $H(\mathbb{N})$이 가산집합의 열의 합집합이면 $\mathbb{R}$을 정렬할 수 없음을 보여라.
:::

:::solution
[[countable-ordinals|가산 서수 전체의 집합]]의 (1)과 (4)에 의해 $H(\mathbb{N})$은 비가산이고 최대 원소를 갖지 않는다. 또 [[aleph-numbers|알레프]]의 (7)의 (i)에 의해 $\operatorname{ot}_X(H(\mathbb{N})) = \aleph_1$이다. $\gamma = \operatorname{cf}_X(H(\mathbb{N}))$으로 쓰자.

**1.** [[cofinality-by-cofinal-functions|공종 함수와 공종도]]의 (4)에 의해 $\gamma$는 $X$의 무한 기수이고, [[cofinality|공종도]]의 (3)에 의해 $\gamma \preceq \aleph_1$이다. 알레프의 (1)에 의해 $\gamma = \aleph_\alpha$인 $\alpha$가 있고, $\alpha$에 $\aleph_\alpha$를 대응시키는 함수가 순서동형사상이므로 $\alpha \preceq 1$이다. 따라서 $\alpha$는 $0$이거나 $1$이고, 알레프의 (3)에 의해 $\aleph_0 = \omega$이므로 $\gamma$는 $\omega$이거나 $\aleph_1$이다.

**2.** *$\gamma = \omega$라 하자.* 공종 함수와 공종도의 (7)에 의해 $(\mathbb{N}, \le)$에서 $H(\mathbb{N})$으로의 공종 함수 $f$가 있다. $A_n = H(\mathbb{N})_{\prec f(n)}$으로 두면 가산 서수 전체의 집합의 (2)에 의해 $A_n$은 모두 가산이다. $\beta \in H(\mathbb{N})$이면 $\beta + 1 \in H(\mathbb{N})$이 있고, $f$가 공종 함수이므로 $\beta + 1 \preceq f(n)$인 $n$이 있다. 그러면 $\beta \prec f(n)$이므로 $\beta \in A_n$이다. 따라서 $\bigcup_{n} A_n = H(\mathbb{N})$이다.

*거꾸로 그런 $A$가 있다고 하자.* [[next-cardinal-after-a-well-orderable-set|바로 다음 크기]]의 (1)에 의해 $|\mathbb{N}| < |H(\mathbb{N})|$이다. $A_n$은 가산이므로 [[injections-and-surjections-compared|단사와 전사로 크기 비교하기]]의 (5)에 의해 $|A_n| \le |\mathbb{N}|$이고, [[consequences-of-cantor-bernstein|칸토어–베른슈타인 정리의 따름]]의 (4)에 의해 $|A_n| < |H(\mathbb{N})|$이다. $H(\mathbb{N})$이 정칙이라면 [[regular-and-singular-cardinals|정칙과 특이]]의 (3)의 (iv)를 $W = Z = H(\mathbb{N})$, $I = \mathbb{N}$으로 두고 써서 $|H(\mathbb{N})| < |H(\mathbb{N})|$을 얻는데 이것은 거짓이다. 따라서 $H(\mathbb{N})$은 정칙이 아니다. $H(\mathbb{N})$은 무한집합이므로 정칙의 정의에 의해 $\gamma \ne \operatorname{ot}_X(H(\mathbb{N})) = \aleph_1$이고, 1에 의해 $\gamma = \omega$이다.

**3.** 대우를 보인다. $\mathbb{R}$을 정렬할 수 있으면 [[regularity-of-the-next-cardinal|다음 기수의 정칙성]]의 (3)의 (ii)에 의해 $H(\mathbb{N})$은 정칙이고, 따라서 $\gamma = \aleph_1$이다. $\omega \prec \aleph_1$이므로 $\gamma \ne \omega$이고, 2에 의해 $H(\mathbb{N})$은 가산집합의 열의 합집합이 아니다.

이 문제는 $\gamma$가 두 값 가운데 어느 것인지를 가정 없이 정하지 않는다.
:::

:::exercise[빠진 함수 구하기]
$I = \mathbb{N}$, $Z = W = \mathbb{N}$이라 하고, $i \in \mathbb{N}$마다 $A_i = \{1, \dots, i\}$, $B_i = \{1, \dots, i + 1\}$이라 하자. $\Sigma_A$와 $\Pi_B$는 [[konig-theorem-on-cardinals|쾨니그 정리]]의 것이다. 함수 $g : \Sigma_A \to \Pi_B$에 대하여 $b_g : \mathbb{N} \to \mathbb{N}$을
$$
\begin{aligned}
b_g(i) = \min\{&c \in B_i : \text{모든 } a \in A_i \\
&\text{에서 } g(i, a)(i) \ne c\}
\end{aligned}
$$
로 정하자.

1. 모든 $g$에서 $b_g$가 정해지고 $b_g \in \Pi_B$이며 $b_g \notin g(\Sigma_A)$임을 보여라.
2. $g_1(i, a)(j) = \min\{a, j + 1\}$로 정한 $g_1$이 $\Sigma_A$에서 $\Pi_B$로의 함수임을 확인하고 $b_{g_1}$을 구하라.
3. $j = i$이면 $g_2(i, a)(j) = a + 1$, $j \ne i$이면 $g_2(i, a)(j) = 1$로 정한 $g_2$에 대하여 2와 같은 것을 하라.
4. $\Sigma_A$는 가산이고 $\Pi_B$는 비가산임을 보여라.
:::

:::solution
**1.** $i \in \mathbb{N}$이라 하자. $a$에 $g(i, a)(i)$를 대응시키는 함수의 상은 [[image-of-finite-set|유한집합의 상]]의 (1)에 의해 원소가 $i$개 이하이고, $B_i$의 원소는 $i + 1$개이다. 따라서 이 상에 들지 않는 $c \in B_i$가 있고, 그 가운데 가장 작은 것이 $b_g(i)$이다. 모든 $i$에서 $b_g(i) \in B_i$이므로 $b_g \in \Pi_B$이다. $(i, a) \in \Sigma_A$이면 $b_g(i) \ne g(i, a)(i)$이므로 $b_g$와 $g(i, a)$는 $i$에서의 값이 달라 서로 다른 함수이다. 따라서 $b_g \notin g(\Sigma_A)$이다.

**2.** $a \ge 1$이고 $j + 1 \ge 1$이므로 $1 \le \min\{a, j + 1\} \le j + 1$이다. 곧 모든 $j$에서 $g_1(i, a)(j) \in B_j$이므로 $g_1(i, a) \in \Pi_B$이다. $a \in A_i$이면 $a \le i < i + 1$이므로 $g_1(i, a)(i) = a$이고, $a$가 $A_i$를 움직일 때 이 값은 $1, \dots, i$를 모두 얻는다. $B_i$에서 남는 것은 $i + 1$ 하나이므로
$$
b_{g_1}(i) = i + 1
$$
이다. 실제로 $g_1(i, a)$의 값은 모두 $a$ 이하이지만 $b_{g_1}$의 값은 얼마든지 커진다.

**3.** $a \in A_i$이면 $2 \le a + 1 \le i + 1$이므로 $g_2(i, a)(i) \in B_i$이고, $j \ne i$이면 $1 \in B_j$이다. 따라서 $g_2(i, a) \in \Pi_B$이다. $g_2(i, a)(i) = a + 1$은 $2, \dots, i + 1$을 모두 얻으므로 남는 것은 $1$ 하나이고, 모든 $i$에서 $b_{g_2}(i) = 1$이다. 실제로 $g_2(i, a)$는 $i$에서 값이 $2$ 이상이므로 상수함수 $1$이 아니다.

**4.** $\Sigma_A \subseteq \mathbb{N} \times \mathbb{N}$이므로 [[operations-on-countable-sets|가산집합의 부분집합·상·곱집합]]의 (3)과 (1)에 의해 $\Sigma_A$는 가산이다. $i$를 $(i, 1)$로 보내는 함수가 $\mathbb{N}$에서 $\Sigma_A$로의 단사이므로, $\Sigma_A \ne \emptyset$이고 [[injections-and-surjections-compared|단사와 전사로 크기 비교하기]]의 (1)에 의해 전사 $q : \Sigma_A \to \mathbb{N}$이 있다. $\Pi_B$가 가산이라 하자. $\Pi_B$는 상수함수 $1$을 원소로 가지므로 공집합이 아니고, 같은 항목의 (5)에 의해 전사 $r : \mathbb{N} \to \Pi_B$가 있다. 그러면 $r \circ q$는 $\Sigma_A$에서 $\Pi_B$로의 전사인데, 1에 의해 그런 전사는 없다. 따라서 $\Pi_B$는 비가산이다.
:::

:::exercise[실수 전체의 크기가 될 수 없는 알레프]
$\mathbb{R}$을 정렬할 수 있다고 하고, $X$가 $|\mathbb{R}| \le |X|$인 짝지을 수 있는 집합이라 하자. $\operatorname{card}_X(\mathbb{R}) = \aleph_\lambda$라 하자.

1. $\lambda$가 극한 서수이면 $H(X)_{\prec \lambda}$는 비가산임을 보여라.
2. $5$, $\omega$, $\omega + 1$, $\omega \cdot 3$, $\omega \cdot \omega$, $\aleph_1$ 가운데 $\lambda$가 될 수 없다는 것을 1로 알 수 있는 것을 모두 고르라.
:::

:::solution
$\mathbb{R}$은 정렬할 수 있는 무한집합이므로 [[aleph-numbers|알레프]]의 (1)에 의해 $\operatorname{card}_X(\mathbb{R}) = \aleph_\lambda$인 $\lambda$가 정확히 하나 있다.

**1.** $\lambda$가 극한 서수라 하자. [[cofinality-of-aleph-limits|극한 번호 알레프의 공종도]]의 (2)의 (i)에 의해 $\operatorname{cf}(\aleph_\lambda) = \operatorname{cf}(\lambda)$이고, [[cofinality-of-the-power-set|멱집합의 크기의 공종도]]의 (3)에 의해 $\omega \prec \operatorname{cf}(\aleph_\lambda)$이다. 따라서 $\omega \prec \operatorname{cf}(\lambda)$이다.

$V = H(X)_{\prec \lambda}$가 가산이라 하자. $\operatorname{ot}_X(V) = \lambda$가 극한 서수이므로 [[successor-limit-and-supremum-of-ordinals|다음 서수, 극한 서수, 상한]]의 (5)의 (ii)에 의해 $V$는 공집합이 아니고 최대 원소를 갖지 않는다. [[cofinality-by-cofinal-functions|공종 함수와 공종도]]의 (7)에 의해 $\operatorname{cf}(\lambda) = \operatorname{cf}_X(V) = \omega$인데, 이것은 $\omega \prec \operatorname{cf}(\lambda)$에 어긋난다. 따라서 $V$는 비가산이다.

**2.** $\omega$, $\omega \cdot 3$, $\omega \cdot \omega$이다. 1이 막는 것은 극한 서수이면서 앞의 서수가 가산 개인 $\lambda$이다.

- $\omega$, $\omega \cdot 3$, $\omega \cdot \omega$는 극한 서수이다. $\omega$는 [[finite-ordinals-and-omega|유한 서수와 ω]]의 (3)의 (ii)에 의해, 뒤의 둘은 [[ordinal-multiplication|서수의 곱]]의 (8)에 의해 그렇다. $H(X)_{\prec \omega}$는 가산이다. $\eta$가 $3$이거나 $\omega$이면 곱의 정의에 의해 $\omega\eta$는 $H(X)_{\prec \eta} \times H(X)_{\prec \omega}$ 위의 정렬의 순서형이므로, [[order-type-in-a-hartogs-set|순서형과 서수]]의 (4)에 의해 $H(X)_{\prec \omega\eta}$는 이 곱집합과 크기가 같다. 가산집합의 곱집합은 가산이므로([[operations-on-countable-sets|가산집합의 부분집합·상·곱집합]]의 (3)) $H(X)_{\prec \omega\eta}$는 가산이다. 1에 의해 셋 다 $\lambda$가 아니다.
- $5$와 $\omega + 1$은 다음 서수이므로 1은 이 둘에 대하여 아무 말도 하지 않는다.
- $\aleph_1$은 극한 서수이지만, 비가산인 $\mathbb{R}$을 정렬할 수 있으므로 [[countable-ordinals|가산 서수 전체의 집합]]의 (5)에 의해 $|H(\mathbb{N})| \le |\mathbb{R}| \le |X|$이고, 알레프의 (7)의 (i)에 의해 $H(X)_{\prec \aleph_1}$은 비가산이다. 1의 결론과 어긋나지 않으므로 1로는 배제되지 않는다.

배제되지 않는다는 것은 $\lambda$가 그 값일 수 있음을 증명했다는 뜻이 아니다.
:::
