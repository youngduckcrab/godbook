---
written_by: Claude
status: reviewed
sources: []
added: 2026-12-29
---

:::exercise[생성원 다섯으로 만든 군의 길이표]
$M$이 $m(1, 2) = 5$, $m(3, 4) = 4$이고 $i \ne j$인 나머지 쌍에서 모두 $m(i, j) = 2$인 크기가 $5$인 콕세터 행렬이고, $W$가 그 콕세터 군이라 하자.

1. $\operatorname{Pc}_W(q)$를 $g_k = 1 + q + \cdots + q^{k-1}$의 곱으로 적고, $|W|$와 가장 긴 원소의 길이를 구하라.
2. 길이가 $3$인 원소와 길이가 $7$인 원소는 각각 몇 개인가?
:::

:::solution
**1.** $\{1, 2\}$, $\{3, 4\}$, $\{5\}$에서 서로 다른 두 집합의 원소 $i$, $j$는 $m(i, j) = 2$이다. [[poincare-polynomials-of-the-classical-types|고전형의 푸앵카레 다항식]]의 (4)에 의해 $W_{\{1, 2\}}$와 $W_{\{3, 4\}}$는 유한군이고 다항식은 $g_2g_5$와 $g_2g_4$이다. $W_{\{5\}} = \{1, s_5\}$의 다항식은 $1 + q = g_2$이다.

$W$가 유한군인 것을 보자. 서로 다른 두 집합의 생성원은 $(s_is_j)^2 = 1$이므로 교환한다. 그러므로 $W$의 모든 원소는 $W_{\{1, 2\}}$, $W_{\{3, 4\}}$, $W_{\{5\}}$의 원소를 하나씩 차례로 곱한 것이고, 이런 곱은 유한개이다. 이제 [[poincare-polynomial-of-a-coxeter-group|콕세터 군의 푸앵카레 다항식]]의 (4)를 두 번 쓰면
$$
\operatorname{Pc}_W(q) = g_2^3\,g_4\,g_5
$$
이다. 같은 항목의 (1)에 의해 $|W| = \operatorname{Pc}_W(1) = 8 \cdot 4 \cdot 5 = 160$이고, 가장 긴 원소의 길이는 다항식의 차수 $3 + 3 + 4 = 10$이다.

**2.** 전개하면
$$
\begin{aligned}
g_2^3 &= 1 + 3q + 3q^2 + q^3, \\
g_4g_5 &= 1 + 2q + 3q^2 + 4q^3 + \cdots
\end{aligned}
$$
이다. 곱에서 $q^3$의 계수는
$$
1 \cdot 4 + 3 \cdot 3 + 3 \cdot 2 + 1 \cdot 1 = 20
$$
이므로 길이가 $3$인 원소는 $20$개이다. $10 - 3 = 7$이므로 콕세터 군의 푸앵카레 다항식의 (5)에 의해 길이가 $7$인 원소도 $20$개이다.
:::

:::exercise[두 생성원을 함께 덮는 가장 작은 원소]
$(W; s_1, \dots, s_n)$이 콕세터 계이고 $n \ge 2$라 하자. $s_1 \sqsubseteq z$이고 $s_2 \sqsubseteq z$인 $z \in W$ 전체의 집합을 $U$라 하자.

1. $m(1, 2) = 2$이면 $s_1s_2 \in U$이고, 모든 $z \in U$에서 $s_1s_2 \sqsubseteq z$임을 보여라.
2. $m(1, 2) \ne 2$이면, 모든 $z \in U$에서 $z_0 \sqsubseteq z$인 $z_0 \in U$는 없음을 보여라.
:::

:::solution
$s_1 \ne s_2$이므로([[geometric-form-of-a-coxeter-matrix|콕세터 행렬의 쌍선형 형식과 기하 표현]]의 (5)) $s_1s_2 \ne 1$이고, [[length-and-positive-roots|길이와 뒤집히는 양근]]의 (1)의 (iii)에 의해 $s_1s_2$와 $s_2s_1$의 길이는 $2$이다. 두 글자 낱말 $12$와 $21$은 가장 짧은 낱말이고 $1$과 $2$를 부분낱말로 가지므로, [[bruhat-subword-property|브루하트 순서와 부분낱말]]의 (1)에 의해 $s_1s_2, s_2s_1 \in U$이다.

**1.** $s_1s_2 \in U$는 위에서 보았다. $z \in U$라 하고 $z$의 가장 짧은 낱말 $i_1 \cdots i_k$를 하나 잡자. 브루하트 순서와 부분낱말의 (1)의 (iii)에 의해 이 낱말의 부분낱말 가운데 $s_1$의 가장 짧은 낱말, 곧 $1$ 한 글자가 있다. 그러므로 $i_p = 1$인 $p$가 있고, 같은 이유로 $i_q = 2$인 $q$가 있다. $p \ne q$이고, 두 자리만 남긴 부분낱말은 $12$이거나 $21$이다. $m(1, 2) = 2$이면 $(s_1s_2)^2 = 1$이므로 $s_1s_2 = s_2s_1$이고, 어느 쪽이든 곱은 $s_1s_2$이다. 브루하트 순서와 부분낱말의 (1)에 의해 $s_1s_2 \sqsubseteq z$이다.

**2.** 그런 $z_0$이 있다고 하자. $s_1s_2, s_2s_1 \in U$이므로 $z_0 \sqsubseteq s_1s_2$이고 $z_0 \sqsubseteq s_2s_1$이다. [[bruhat-order|브루하트 순서]]의 (2)에 의해 $\operatorname{len}(z_0) \le 2$이다.

$\operatorname{len}(z_0) \le 1$일 수는 없다. $s_1 \sqsubseteq z_0$이므로 길이는 $1$ 이상이고, 길이가 $1$이면 같은 항목의 (2)의 등호 조건에 의해 $s_1 = z_0$이고 $s_2 = z_0$이 되어 $s_1 \ne s_2$에 어긋난다. 따라서 $\operatorname{len}(z_0) = 2$이고, 다시 등호 조건에 의해 $z_0 = s_1s_2$이고 $z_0 = s_2s_1$이다. 그러면 $(s_1s_2)^2 = s_1s_2 \cdot s_2s_1 = 1$이다. 그런데 $s_1s_2$의 위수는 $m(1, 2)$이고(콕세터 행렬의 쌍선형 형식과 기하 표현의 (5)) 이것은 $3$ 이상이거나 $\infty$이므로 모순이다.
:::

:::exercise[아래의 원소가 가장 많을 때]
$(W; s_1, \dots, s_n)$이 콕세터 계이고 $w \in W$, $k = \operatorname{len}(w)$라 하자. [[bruhat-subword-property|브루하트 순서와 부분낱말]]의 (4)에 의해 $w$ 아래의 원소, 곧 $y \sqsubseteq w$인 $y$는 $2^k$개 이하이다.

1. 글자가 모두 다른 낱말은 가장 짧은 낱말임을 보여라.
2. $w$ 아래의 원소가 정확히 $2^k$개인 것은 $w$의 가장 짧은 낱말 $i_1 \cdots i_k$의 글자가 모두 다를 때이고 그때뿐임을 보여라.
3. [[symmetric-group-as-a-coxeter-group|대칭군의 콕세터 표시]]의 $S_5$에서 $s_1s_3s_2s_4$ 아래의 원소는 몇 개인가? $s_1s_2s_1s_4$ 아래의 원소는 $2^4$개인가?
:::

:::solution
**1.** 글자가 모두 다른 낱말 $j_1 \cdots j_l$이 가장 짧은 낱말이 아니라고 하자. [[exchange-and-deletion-conditions|교환 조건과 삭제 조건]]의 (2)에 의해 두 자리 $p < q$의 글자를 지워도 곱이 같다. 곧
$$
\begin{aligned}
&s_{j_1} \cdots s_{j_{p-1}} \cdot s_{j_p} \cdot s_{j_{p+1}} \cdots s_{j_l} \\
&\quad = s_{j_1} \cdots \widehat{s_{j_p}} \cdots \widehat{s_{j_q}} \cdots s_{j_l}
\end{aligned}
$$
이다. 모자는 그 인수를 뺀다는 표시이다. 양변에 왼쪽 부분과 오른쪽 부분의 역원을 곱하면 $s_{j_p}$는 자리 $p$가 아닌 곳의 글자의 생성원만 곱한 것이 된다. $I = \{j_r : r \ne p\}$로 두면 $s_{j_p} \in W_I$이고, [[standard-parabolic-subgroup|표준 매개 부분군]]의 (3)의 (i)에 의해 $j_p \in I$이다. 글자가 모두 다르다는 것에 어긋난다.

**2.** 자리의 집합 $A \subseteq \{1, \dots, k\}$마다 그 자리의 글자만 남긴 부분낱말의 곱을 $y_A$라 하자. 브루하트 순서와 부분낱말의 (1)에 의해 $w$ 아래의 원소 전체는 $\{y_A : A \subseteq \{1, \dots, k\}\}$이다. $A$는 $2^k$개이므로, 아래의 원소가 정확히 $2^k$개인 것은 $A \ne A'$이면 언제나 $y_A \ne y_{A'}$인 것과 같다.

글자가 모두 다르다고 하자. $A$의 부분낱말도 글자가 모두 다르므로 1에 의해 가장 짧은 낱말이고, [[matsumoto-theorem|마쓰모토 정리]]의 (4)에 의해 $\operatorname{J}(y_A) = \{i_j : j \in A\}$이다. $A \ne A'$이면 글자가 모두 다르므로 이 집합이 다르고, 따라서 $y_A \ne y_{A'}$이다.

거꾸로 $p < q$이고 $i_p = i_q$라 하자. $A = \{p\}$와 $A' = \{q\}$는 다르지만 $y_A = s_{i_p} = y_{A'}$이다. 따라서 아래의 원소는 $2^k$개보다 적다.

**3.** 낱말 $1324$는 글자가 모두 다르므로 1에 의해 가장 짧은 낱말이고, 2에 의해 아래의 원소는 $2^4 = 16$개이다.

$s_1s_2s_1s_4$는 글자 $1$이 두 번 나온다. 낱말 $1214$가 가장 짧은 낱말이면 2에 의해 $2^4$개가 아니고, 가장 짧은 낱말이 아니면 길이가 $4$보다 작으므로 역시 $2^4$개가 아니다. 어느 쪽이든 답은 "아니다"이다.
:::

:::exercise[생성원 셋인 유한군의 위수]
$(W; s_1, s_2, s_3)$이 콕세터 계이고 $p = m(1, 2)$, $q = m(2, 3)$, $r = m(1, 3)$이라 하자.

1. $W$가 유한군이면
   $$
   |W| = \frac{4}{\dfrac{1}{p} + \dfrac{1}{q} + \dfrac{1}{r} - 1}
   $$
   임을 보여라.
2. $p$, $q$, $r$이 모두 유한하고 $\dfrac{1}{p} + \dfrac{1}{q} + \dfrac{1}{r} \le 1$이면 $W$는 무한군임을 보여라.
3. $p = q = r$이고 $W$가 유한군이면 $W \cong \mathbb{Z}_2 \times \mathbb{Z}_2 \times \mathbb{Z}_2$임을 보여라.
:::

:::solution
**1.** $W$가 유한군이므로 $p$, $q$, $r$은 유한하다. [[geometric-form-of-a-coxeter-matrix|콕세터 행렬의 쌍선형 형식과 기하 표현]]의 (5)에 의해 이들은 $W$의 원소의 위수이기 때문이다. 진부분집합 $I$에 대한 $|W_I|$는 $I = \emptyset$이면 $1$, 원소가 하나이면 $2$이고, [[two-generators-in-the-geometric-representation|두 생성원이 생성하는 부분군과 기하 표현]]의 (3)의 (ii)에 의해 $\{1, 2\}$, $\{2, 3\}$, $\{1, 3\}$에서 차례로 $2p$, $2q$, $2r$이다. $n = 3$은 홀수이므로 [[alternating-sum-over-parabolic-subgroups|매개 부분군의 번갈은 합]]의 (4)에 의해
$$
1 - \frac{3}{2} + \frac{1}{2p} + \frac{1}{2q} + \frac{1}{2r} = \frac{2}{|W|}
$$
이다. 양변에 $2$를 곱하면
$$
\frac{1}{p} + \frac{1}{q} + \frac{1}{r} - 1 = \frac{4}{|W|}
$$
이다. 오른쪽이 양수이므로 왼쪽도 $0$이 아니고, 역수를 취하면 원하는 식을 얻는다.

**2.** $W$가 유한군이라면 1의 증명의 마지막 식에서 $\tfrac{1}{p} + \tfrac{1}{q} + \tfrac{1}{r} - 1 = \tfrac{4}{|W|} > 0$이므로 가정에 어긋난다.

**3.** 1에 의해 $p$는 유한하고, 2에 의해 $\tfrac{3}{p} > 1$이므로 $p < 3$이다. $p \ge 2$이므로 $p = 2$이고, 1에 의해 $|W| = 4 / (\tfrac{3}{2} - 1) = 8$이다. $p = q = r = 2$이므로 세 생성원은 둘씩 교환한다. 따라서 $W$의 모든 원소는 $s_1^as_2^bs_3^c$($a, b, c \in \{0, 1\}$)이고, $s_i^2 = 1$이므로 $(a, b, c)$를 이 원소로 보내는 전사 준동형 $\mathbb{Z}_2 \times \mathbb{Z}_2 \times \mathbb{Z}_2 \to W$가 있다. 두 군의 원소가 모두 $8$개이므로 이것은 동형사상이다.
:::

:::exercise[가장 긴 원소 바로 아래]
$(W; s_1, \dots, s_n)$이 콕세터 계이고 $W$가 유한군이며 $n \ge 1$, $1 \le i \le n$이라 하자. $w_0$은 $W$의 가장 긴 원소이고 $K = \{1, \dots, n\} - \{i\}$, $w_K$는 $W_K$의 가장 긴 원소이다. $X = \{y \in W : y \sqsubseteq w_0s_i\}$라 하자.

1. $y \in W$에 대하여, $y \notin X$인 것은 정확히 $w_0y \in W_K$일 때임을 보여라.
2. $|X| = |W| - |W_K|$이고
   $$
   \begin{aligned}
   X(q) = {}&\operatorname{Pc}_W(q) - q^d \operatorname{Pc}_{W_K}(q), \\
   d = {}&\operatorname{len}(w_0) - \operatorname{len}(w_K)
   \end{aligned}
   $$
   임을 보여라.
3. [[symmetric-group-as-a-coxeter-group|대칭군의 콕세터 표시]]의 $S_4$에서 호환 $(1\ 4)$ 아래의 원소가 길이별로 몇 개씩인지 구하라.
:::

:::solution
**1.** [[bruhat-order-of-a-finite-coxeter-group|유한 콕세터 군의 브루하트 순서]]의 (2)에 의해 $y \sqsubseteq w_0s_i$인 것은 $w_0w_0s_i \sqsubseteq w_0y$인 것과 같다. [[longest-element-of-a-coxeter-group|콕세터 군의 가장 긴 원소]]의 (2)에 의해 $w_0^2 = 1$이므로 이것은 $s_i \sqsubseteq w_0y$이다.

$z = w_0y$라 하고 $z$의 가장 짧은 낱말을 하나 잡자. [[bruhat-subword-property|브루하트 순서와 부분낱말]]의 (1)의 (iii)에 의해 $s_i \sqsubseteq z$인 것은 이 낱말에 글자 $i$가 나올 때, 곧 $i \in \operatorname{J}(z)$일 때이다. [[standard-parabolic-subgroup|표준 매개 부분군]]의 (2)에 의해 $i \notin \operatorname{J}(z)$인 것은 $\operatorname{J}(z) \subseteq K$인 것, 곧 $z \in W_K$인 것과 같다. 따라서 $y \notin X$인 것은 정확히 $w_0y \in W_K$일 때이다.

**2.** $w_0^2 = 1$이므로 1에 의해 $X$에 속하지 않는 원소 전체는 $\{w_0v : v \in W_K\}$이고, $v$가 다르면 $w_0v$도 다르다. 따라서 $|X| = |W| - |W_K|$이다. $L = \operatorname{len}(w_0)$, $l = \operatorname{len}(w_K)$라 하자. 콕세터 군의 가장 긴 원소의 (3)에 의해 $\operatorname{len}(w_0v) = L - \operatorname{len}(v)$이므로
$$
\begin{aligned}
&\operatorname{Pc}_W(q) - X(q) \\
&\quad = \sum_{v \in W_K} q^{L - \operatorname{len}(v)} \\
&\quad = q^{L - l} \sum_{v \in W_K} q^{l - \operatorname{len}(v)}
\end{aligned}
$$
이고, $L - l = d$이다. $W_K$의 원소의 길이는 $W_K$의 콕세터 계에서 재어도 같고(표준 매개 부분군의 (2)), [[poincare-polynomial-of-a-coxeter-group|콕세터 군의 푸앵카레 다항식]]의 (5)에 의해 길이가 $l - k$인 $W_K$의 원소의 개수는 길이가 $k$인 것의 개수와 같다. 그러므로 마지막 합은 $\operatorname{Pc}_{W_K}(q)$이다.

**3.** 대칭군의 콕세터 표시의 (4)에 의해 $w_0$은 $j$를 $5 - j$로 보내는 치환 $(1\ 4)(2\ 3)$이고, $w_0s_2 = (1\ 4)(2\ 3)(2\ 3) = (1\ 4)$이다. $i = 2$이므로 $K = \{1, 3\}$이고, $s_1$과 $s_3$은 교환하므로 $\operatorname{Pc}_{W_K}(q) = (1 + q)^2$, $\operatorname{len}(w_K) = 2$이다. [[poincare-polynomials-of-the-classical-types|고전형의 푸앵카레 다항식]]의 (1)에 의해
$$
\begin{aligned}
\operatorname{Pc}_{S_4}(q) = {}&g_2g_3g_4 \\
= {}&1 + 3q + 5q^2 + 6q^3 \\
&+ 5q^4 + 3q^5 + q^6
\end{aligned}
$$
이고 $\operatorname{len}(w_0) = 6$이다. $q^4(1 + 2q + q^2)$을 빼면
$$
\begin{aligned}
X(q) = {}&1 + 3q + 5q^2 + 6q^3 \\
&+ 4q^4 + q^5
\end{aligned}
$$
이다. 길이 $0, 1, 2, 3, 4, 5$인 원소가 차례로 $1, 3, 5, 6, 4, 1$개이고, 모두 $20 = 24 - 4$개이다.
:::

:::exercise[끝에 올 수 있는 글자와 잉여류]
$(W; s_1, \dots, s_n)$이 콕세터 계이고 $w \in W$, $I \subseteq \{1, \dots, n\}$이며, 모든 $i \in I$에서 $\operatorname{len}(ws_i) < \operatorname{len}(w)$라 하자. $X = \{y \in W : y \sqsubseteq w\}$라 하자.

1. $y \in X$이면 $yW_I \subseteq X$임을 보이고, $W_I$가 유한군임을 결론지어라.
2. $X(q) = (X \cap W^I)(q) \cdot \operatorname{Pc}_{W_I}(q)$임을 보여라.
3. [[symmetric-group-as-a-coxeter-group|대칭군의 콕세터 표시]]의 $S_4$에서 $w = s_3s_1s_2s_1$ 아래의 원소가 길이별로 몇 개씩인지 구하라.
4. $\operatorname{len}(ws_i) < \operatorname{len}(w)$라는 가정이 없으면 1의 첫째 주장이 틀릴 수 있음을 $n = 2$, $m(1, 2) = 3$에서 보여라.
:::

:::solution
**1.** $y \in X$, $i \in I$라 하자. $\operatorname{len}(ws_i) < \operatorname{len}(w)$이므로 [[bruhat-lifting-property|브루하트 순서의 올림 성질]]의 (3)의 (i)을 (5)에 따라 오른쪽 곱으로 쓰면 $y \sqsubseteq w$에서 $ys_i \sqsubseteq w$를 얻는다. 곧 $ys_i \in X$이다. $W_I$의 원소는 $s_i$($i \in I$)를 유한 번 곱한 것이므로, 이것을 되풀이하면 $yW_I \subseteq X$이다.

$w \in X$이므로 $wW_I \subseteq X$이다. [[bruhat-subword-property|브루하트 순서와 부분낱말]]의 (4)에 의해 $X$는 유한집합이고 $wW_I$의 원소는 $W_I$의 원소와 개수가 같으므로 $W_I$는 유한군이다.

**2.** $X$의 원소 $y$를 [[minimal-coset-representatives|매개 부분군의 잉여류와 가장 짧은 대표]]의 (2)에 의해 $y = ab$($a \in W^I$, $b \in W_I$)로 쓰면 $a = yb^{-1} \in yW_I \subseteq X$이다. 거꾸로 $a \in X \cap W^I$이고 $b \in W_I$이면 1에 의해 $ab \in X$이다. 따라서 같은 (2)에 의해 $(a, b)$를 $ab$로 보내는 함수는 $(X \cap W^I) \times W_I$에서 $X$로의 전단사이고 $\operatorname{len}(ab) = \operatorname{len}(a) + \operatorname{len}(b)$이다. 그러므로
$$
\begin{aligned}
X(q) &= \sum_{a \in X \cap W^I}\ \sum_{b \in W_I} q^{\operatorname{len}(a) + \operatorname{len}(b)} \\
&= (X \cap W^I)(q) \cdot \operatorname{Pc}_{W_I}(q)
\end{aligned}
$$
이다.

**3.** $I = \{1, 2\}$라 하자. $s_1s_2s_1$은 $W_I$의 가장 긴 원소이다. $s_3$의 길이는 $1$이고 $s_3s_1$, $s_3s_2$의 길이는 $2$이므로 $s_3 \in W^I$이다. 따라서 $\operatorname{len}(w) = 1 + 3 = 4$이고 $i \in I$이면 $\operatorname{len}(ws_i) = 1 + \operatorname{len}(s_1s_2s_1s_i) = 3 < 4$이므로 가정이 성립한다.

$X \cap W^I$를 구하자. $3121$은 $w$의 가장 짧은 낱말이므로 브루하트 순서와 부분낱말의 (1)에 의해 $X$의 원소는 이 낱말의 부분낱말의 곱이고, $b$나 $s_3b$($b \in W_I$) 꼴이다. $1$과 $s_3$은 $W^I$의 원소이므로 분해의 유일성에 의해 이런 원소가 $W^I$에 드는 것은 $b = 1$일 때뿐이다. 따라서 $X \cap W^I = \{1, s_3\}$이고
$$
\begin{aligned}
X(q) &= (1 + q)(1 + 2q + 2q^2 + q^3) \\
&= 1 + 3q + 4q^2 + 3q^3 + q^4
\end{aligned}
$$
이다. 모두 $12$개이다.

**4.** $w = s_1s_2$, $I = \{1\}$이라 하자. $\operatorname{len}(ws_1) = \operatorname{len}(s_1s_2s_1) = 3 > 2$이므로 가정이 성립하지 않는다. $s_2 \sqsubseteq w$이지만 $s_2s_1$은 $w$와 길이가 같고 $w$와 다르므로 $s_2s_1 \sqsubseteq w$가 아니다. 따라서 $y = s_2$에서 $yW_I = \{s_2, s_2s_1\}$은 $X$에 포함되지 않는다.
:::
