---
written_by: Claude
status: reviewed
added: 2026-12-29
---

:::exercise[회전하는 점이 앞 절반을 떠나는 횟수]
$\alpha$는 $0 < \alpha < \tfrac{1}{2}$인 무리수이고 $A = [0, \tfrac{1}{2})$이다. $x \in [0, 1)$과 자연수 $n$에 대하여, $0 \le k < n$이고 $R_\alpha^k(x) \in A$인 정수 $k$의 개수를 $a_n(x)$, 그 가운데 $R_\alpha^{k+1}(x) \notin A$인 것의 개수를 $c_n(x)$라 하자.

1. $B = \{x \in A : R_\alpha(x) \notin A\}$의 길이를 구하여라.
2. 모든 $x \in [0, 1)$에서 $\dfrac{c_n(x)}{n}$의 극한을 구하여라.
3. 모든 $x \in [0, 1)$에서 $n$이 커질 때 $\dfrac{a_n(x)}{c_n(x)}$의 극한을 구하고, $\alpha = \sqrt{2} - 1$일 때의 값을 적어라.
:::

:::solution
**1.** $B = A - (A \cap R_\alpha^{-1}(A))$이고 $\lfloor \alpha \rfloor = 0$이다. [[mixing-map|섞임 보측변환]]의 (5)의 (ii)에서 $k = 1$로 두면 $\lambda(A \cap R_\alpha^{-1}(A)) = \bigl|\tfrac{1}{2} - \alpha\bigr| = \tfrac{1}{2} - \alpha$이다. 따라서
$$
\lambda(B) = \tfrac{1}{2} - \bigl(\tfrac{1}{2} - \alpha\bigr) = \alpha
$$
이다.

**2.** $c_n(x)$는 $0 \le k < n$이고 $R_\alpha^k(x) \in B$인 정수 $k$의 개수이므로 $\dfrac{c_n(x)}{n} = \operatorname{Av}_n \chi_B(x)$이다. $B \in \mathcal{I}$이고 $\alpha$는 무리수이므로 [[ergodicity-of-circle-rotation|회전의 에르고딕성]]의 (1)의 (i)에 의해 모든 $x$에서 극한은 $\lambda(B) = \alpha$이다.

**3.** 같은 정리에 의해 $\dfrac{a_n(x)}{n}$은 $\tfrac{1}{2}$로 수렴한다. $\dfrac{c_n(x)}{n}$이 양수 $\alpha$로 수렴하므로 충분히 큰 모든 $n$에서 $c_n(x) > 0$이고, 그런 $n$에서
$$
\frac{a_n(x)}{c_n(x)} = \frac{a_n(x)/n}{c_n(x)/n}
$$
이다. [[limit-of-sum-and-product|극한의 사칙연산]]의 (4)에 의해 극한은 $\dfrac{1}{2\alpha}$이다. $\alpha = \sqrt{2} - 1$이면 $\dfrac{\sqrt{2} + 1}{2}$, 약 $1.207$이다.
:::

:::exercise[10진 정규수의 이웃한 숫자들]
$x$가 $10$진 정규이고 $d_n$이 $x$의 $n$번째 $10$진 숫자라 하자. $N$이 커질 때 다음 수의 극한을 구하여라.

1. 처음 $N$개의 숫자의 평균 $\dfrac{1}{N} \sum_{n=1}^{N} d_n$
2. $n \le N$이고 $d_n > d_{n+1}$인 자연수 $n$의 비율
3. $n \le N$이고 $d_n < d_{n+1} < d_{n+2}$인 자연수 $n$의 비율
4. 이웃한 두 숫자의 곱의 평균 $\dfrac{1}{N} \sum_{n=1}^{N} d_n d_{n+1}$
:::

:::solution
낱말 $u$가 시작하는 자리를 세는 $\operatorname{occ}(N; u)$를 쓴다. 길이가 같은 서로 다른 낱말은 같은 자리에서 시작할 수 없다. [[normal-number|정규수]]의 정의에 의해 길이 $l$인 모든 낱말 $u$에서 $\operatorname{occ}(N; u)/N$은 $10^{-l}$로 수렴한다. 아래의 합은 모두 유한 합이므로 [[limit-of-sum-and-product|극한의 사칙연산]]의 (1), (5)를 쓸 수 있다.

**1.** 평균은 $\sum_{a=0}^{9} a \cdot \dfrac{\operatorname{occ}(N; a)}{N}$이고 극한은 $\dfrac{0 + 1 + \cdots + 9}{10} = \dfrac{9}{2}$이다.

**2.** 비율은 $a > b$인 낱말 $ab$ 전체에 걸친 $\operatorname{occ}(N; ab)/N$의 합이다. 그런 낱말은 $\dfrac{10 \cdot 9}{2} = 45$개이므로 극한은 $\dfrac{45}{100} = \dfrac{9}{20}$이다.

**3.** $a < b < c$인 낱말 $abc$는 숫자 열 개에서 셋을 고르는 방법의 수인 $\dfrac{10 \cdot 9 \cdot 8}{6} = 120$개이다. 극한은 $\dfrac{120}{1000} = \dfrac{3}{25}$이다.

**4.** 평균은 길이 $2$인 낱말 $ab$ 전체에 걸친 $ab$의 두 숫자의 곱과 $\operatorname{occ}(N; ab)/N$의 곱의 합이다. 극한은
$$
\begin{aligned}
&\frac{1}{100} \sum_{a=0}^{9} \sum_{b=0}^{9} a \cdot b \\
&\quad = \frac{45 \cdot 45}{100} = \frac{81}{4}
\end{aligned}
$$
이다. 1의 극한의 제곱과 같다.
:::

:::exercise[3배 사상에서 앞 절반과 세 칸의 상관]
$T_3$은 $3$배 사상이고 $A = [0, \tfrac{1}{2})$이다. 또
$$
\begin{gathered}
B_0 = \bigl[0, \tfrac{1}{3}\bigr), \quad B_1 = \bigl[\tfrac{1}{3}, \tfrac{2}{3}\bigr), \\
B_2 = \bigl[\tfrac{2}{3}, 1\bigr)
\end{gathered}
$$
이라 하자. $k$는 $0$ 이상인 정수이다.

1. $\lambda(A \cap T_3^{-k}(B_0))$, $\lambda(A \cap T_3^{-k}(B_1))$, $\lambda(A \cap T_3^{-k}(B_2))$를 구하여라.
2. 세 수와 $\lambda(A)\,\lambda(B_i)$의 차를 [[multiplication-by-b-is-mixing|b배 사상은 섞임]]의 (2)가 주는 한계와 견주어라.
:::

:::solution
**1.** [[measure-preserving-map-examples|보측변환의 예]]의 (2)의 (iii)에 의해 $T_3^k = T_{3^k}$이다. 그 항목의 (2)의 (i)에 의해 $T_3^{-k}(B_i)$는 칸 $\bigl[\tfrac{j}{3^k}, \tfrac{j+1}{3^k}\bigr)$($0 \le j < 3^k$)마다 $B_i$를 $3^{-k}$배로 줄인 구간을 하나씩 갖는다.

$3^k$은 홀수이므로 $J = \dfrac{3^k - 1}{2}$은 정수이고 $\dfrac{1}{2} = \dfrac{J + 1/2}{3^k}$이다. 그러므로 $j < J$인 칸은 $A$에 포함되고, $j > J$인 칸은 $A$와 만나지 않으며, $j = J$인 칸은 앞 절반만 $A$에 든다. $j = J$인 칸이 주는 길이는 $3^{-k} \lambda(A \cap B_i)$이고, $\lambda(A \cap B_i)$는 $i = 0, 1, 2$에서 차례로 $\tfrac{1}{3}$, $\tfrac{1}{6}$, $0$이다. 따라서
$$
\begin{aligned}
&\lambda(A \cap T_3^{-k}(B_i)) \\
&\quad = \frac{1}{3^k}\Bigl(\frac{J}{3} + \lambda(A \cap B_i)\Bigr) \\
&\quad = \frac{1}{6} - \frac{1}{6 \cdot 3^k} + \frac{\lambda(A \cap B_i)}{3^k}
\end{aligned}
$$
이다. 구하는 값은 차례로
$$
\begin{gathered}
\frac{1}{6} + \frac{1}{6 \cdot 3^k}, \quad \frac{1}{6}, \\
\frac{1}{6} - \frac{1}{6 \cdot 3^k}
\end{gathered}
$$
이다. $k = 0$이면 $\tfrac{1}{3}$, $\tfrac{1}{6}$, $0$이 되어 $\lambda(A \cap B_i)$와 맞는다.

**2.** $\lambda(A)\,\lambda(B_i) = \tfrac{1}{6}$이므로 차의 절댓값은 차례로 $\dfrac{1}{6 \cdot 3^k}$, $0$, $\dfrac{1}{6 \cdot 3^k}$이다. $A$의 구간 조각은 하나이므로 한계는 $\dfrac{1}{4 \cdot 3^k}$이다. 세 차는 모두 이 한계보다 작고, $B_0$과 $B_2$에서는 한계의 $\tfrac{2}{3}$이다. $A$의 끝점 $\tfrac{1}{2}$은 어느 $3^{-m}$의 눈금에도 놓이지 않으므로 그 항목의 (1)은 $A$에 쓸 수 없고, 실제로 $B_0$에서는 아무리 큰 $k$에서도 상관이 $\tfrac{1}{6}$과 정확히 같아지지 않는다.
:::

:::exercise[정규수에 정수를 곱하기]
$b$는 $2$ 이상인 정수이고 $x$는 $b$진 정규인 실수이다.

1. 모든 자연수 $m$에서 $mx$가 $b$진 정규임을 보여라.
2. $-x$가 $b$진 정규임을 보여라.
3. $y$가 정규수이고 $m$, $l$이 정수이며 $m \ne 0$이면 $my + l$이 정규수임을 보여라. $m \ne 0$이라는 가정은 왜 필요한가?
:::

:::solution
자연수 $n$에 대하여 $t_n = b^n x - \lfloor b^n x \rfloor$로 둔다. [[normal-number|정규수]]의 (2)에 의해 $n$번째 항이 $b^n x$인 수열은 법 $1$로 등분포이다. $0 \le a < c \le 1$인 실수 $a$, $c$를 잡는다.

**1.** $m\,b^n x$와 $m t_n$의 차는 정수이므로 $s_n = m b^n x - \lfloor m b^n x \rfloor$는 $T_m(t_n)$과 같다. [[measure-preserving-map-examples|보측변환의 예]]의 (2)의 (i)에 의해 $a \le s_n < c$인 것은 정확히 $t_n$이 서로소인 $m$개의 구간
$$
\Bigl[\frac{j + a}{m},\ \frac{j + c}{m}\Bigr) \quad (0 \le j < m)
$$
가운데 하나에 들 때이다. 구간마다 $n \le N$이고 $t_n$이 거기에 드는 $n$의 비율은 $\dfrac{c - a}{m}$로 수렴하므로, $n \le N$이고 $a \le s_n < c$인 $n$의 비율은 $c - a$로 수렴한다. 곧 $n$번째 항이 $b^n (mx)$인 수열은 법 $1$로 등분포이고, 정규수의 (2)에 의해 $mx$는 $b$진 정규이다.

**2.** 정규수의 (3)에 의해 $x$는 무리수이고, 따라서 $b^n x$는 정수가 아니며 $0 < t_n < 1$이다. 그래서 $-b^n x$에서 그 바닥을 뺀 수는 $1 - t_n$이다. $a \le 1 - t_n < c$인 것은 $1 - c < t_n \le 1 - a$인 것과 같고 $0 \le 1 - c < 1 - a \le 1$이다. [[equidistributed-sequence|법 1로 등분포인 수열]]의 (2)의 (ii)에 의해 그런 $n$의 비율은 $(1 - a) - (1 - c) = c - a$로 수렴한다. 따라서 $-x$는 $b$진 정규이다.

**3.** $2$ 이상인 정수 $b$를 아무것이나 잡는다. $y$는 $b$진 정규이다. $m > 0$이면 1에 의해, $m < 0$이면 2에 의해 $-y$가 $b$진 정규이고 $my = |m|(-y)$이므로 다시 1에 의해 $my$는 $b$진 정규이다. 정규수의 (4)에 의해 $my + l$도 $b$진 정규이다. $b$는 아무것이나 잡았으므로 $my + l$은 정규수이다.

$m = 0$이면 $my + l = l$은 유리수이고, 정규수의 (3)에 의해 정규수가 될 수 없다.
:::

:::exercise[4진 단순 정규와 2진 단순 정규]
1. $x$가 $4$진 단순 정규이면 $2$진 단순 정규임을 보여라.
2. $\dfrac{2}{5}$의 $2$진 숫자와 $4$진 숫자를 구하고, 1의 역이 거짓임을 보여라.
:::

:::solution
**1.** $x$의 $n$번째 $2$진 숫자를 $d_n$, $4$진 숫자를 $e_n$이라 하자. [[normal-number|정규수]]의 숫자의 정의에 의해
$$
\begin{aligned}
&2 d_{2n-1} + d_{2n} \\
&\ = 2\lfloor 2^{2n-1} x \rfloor - 4 \lfloor 2^{2n-2} x \rfloor \\
&\quad + \lfloor 2^{2n} x \rfloor - 2 \lfloor 2^{2n-1} x \rfloor \\
&\ = \lfloor 4^n x \rfloor - 4 \lfloor 4^{n-1} x \rfloor = e_n
\end{aligned}
$$
이다. 곧 $e_n = 0, 1, 2, 3$에 따라 두 숫자 $d_{2n-1}d_{2n}$은 $00$, $01$, $10$, $11$이다.

처음 $M$개의 $2$진 숫자 가운데 $1$의 개수를 $f(M)$이라 하자. $f(2N)$은 처음 $N$개의 $4$진 숫자 가운데 $1$의 개수, $2$의 개수, $3$의 개수의 두 배를 더한 것이다. $x$가 $4$진 단순 정규이므로
$$
\begin{aligned}
&\lim_{N \to \infty} \frac{f(2N)}{2N} \\
&\quad = \frac{1}{2}\Bigl(\frac{1}{4} + \frac{1}{4} + \frac{2}{4}\Bigr) = \frac{1}{2}
\end{aligned}
$$
이다. 또 $f(2N) \le f(2N+1) \le f(2N) + 1$이므로 $\dfrac{f(2N+1)}{2N+1}$도 $\dfrac{1}{2}$로 수렴한다. 따라서 $\dfrac{f(M)}{M}$은 $\dfrac{1}{2}$로 수렴한다. 숫자 $0$의 비율은 $1 - \dfrac{f(M)}{M}$이므로 역시 $\dfrac{1}{2}$로 수렴한다.

**2.** 정규수의 (1)의 (i)로 $t_0 = \tfrac{2}{5}$에서 시작해 $2$배 하고 정수 부분을 떼어 나가면 $t_1, t_2, t_3, t_4$는 $\tfrac{4}{5}, \tfrac{3}{5}, \tfrac{1}{5}, \tfrac{2}{5}$이고 $d_1, d_2, d_3, d_4$는 $0, 1, 1, 0$이다. $t_4 = t_0$이므로 $2$진 숫자는 $0, 1, 1, 0$이 되풀이된다. 1의 등식에 의해 $4$진 숫자는 $1, 2$가 되풀이된다.

$f(M) - \tfrac{M}{2}$의 값은 $M = 0, 1, 2, 3$에서 $0, -\tfrac{1}{2}, 0, \tfrac{1}{2}$이고 네 자리마다 되풀이된다. 따라서 $\bigl|\tfrac{f(M)}{M} - \tfrac{1}{2}\bigr| \le \tfrac{1}{2M}$이고 $\tfrac{2}{5}$는 $2$진 단순 정규이다. 그러나 $4$진 숫자에 $0$이 한 번도 나오지 않으므로 $0$의 비율은 $\tfrac{1}{4}$이 아니라 $0$으로 수렴한다. $\tfrac{2}{5}$는 $4$진 단순 정규가 아니다.
:::

:::exercise[제곱하는 함수의 불변 평균 전부]
$X = \{x \in \mathbb{R} : 0 \le x \le 1\}$이고 $T(x) = x^2$으로 정한 $T : X \to X$를 생각한다. $X$는 [[closed-interval-is-compact|닫힌구간은 콤팩트이다]]의 (1)과 [[compact-metric-space-sequences|콤팩트 거리공간의 수열은 수렴하는 부분수열을 갖는다]]의 (3)에 의해 콤팩트 거리공간이고 $T$는 연속이다.

1. $f \in C(X)$와 $x \in X$마다 $\operatorname{Av}_n f(x)$의 극한을 구하여라.
2. $L$이 $T$의 불변 평균이고, $\iota(x) = x$로 정한 $\iota \in C(X)$에서 $s = L(\iota)$라 하자. $0 \le s \le 1$이고 모든 $f \in C(X)$에서 $L(f) = (1 - s) f(0) + s f(1)$임을 보여라.
3. $0 \le s \le 1$인 실수 $s$마다 2의 식이 $T$의 불변 평균을 정함을 보여라.
:::

:::solution
**1.** $x = 1$이면 모든 $k$에서 $T^k(1) = 1$이므로 $\operatorname{Av}_n f(1) = f(1)$이다. $0 \le x < 1$이면 $T^k(x) = x^{2^k}$이고, $k \ge 1$일 때 $2^k \ge k$이므로 $0 \le T^k(x) \le x^k$이다. [[geometric-sequence-limit|등비수열의 극한]]의 (1)에 의해 $T^k(x)$는 $0$으로 수렴하고, [[sequences-and-continuity|수열로 본 극한과 연속]]의 (2)에 의해 $f(T^k(x))$는 $f(0)$으로 수렴한다. 양의 실수 $\varepsilon$에 대하여 $k \ge K$이면 $|f(T^k(x)) - f(0)| \le \varepsilon$인 자연수 $K$를 잡으면 $n > K$일 때
$$
|\operatorname{Av}_n f(x) - f(0)| \le \frac{2K \lVert f \rVert_\infty}{n} + \varepsilon
$$
이다. 따라서 극한은 $f(0)$이다.

**2.** 모든 점에서 $0 \le \iota \le 1$이므로 (IM1), (IM2), (IM3)에 의해 $0 \le s \le 1$이다. $u = \iota - \iota \circ T$, 곧 $u(x) = x - x^2$으로 두면 (IM1)과 (IM4)에 의해 $L(u) = 0$이다. $u \ge 0$이다.

$f \in C(X)$에 대하여 $g = f - f(0) - (f(1) - f(0))\,\iota$로 두면 $g(0) = g(1) = 0$이다. $L(g) = 0$임을 보인다. 양의 실수 $\varepsilon$을 잡는다. $g$는 $0$과 $1$에서 연속이므로 $0 < \delta < \tfrac{1}{2}$인 $\delta$가 있어 $x \le \delta$이거나 $x \ge 1 - \delta$인 $x \in X$에서 $|g(x)| \le \varepsilon$이다. $\delta \le x \le 1 - \delta$이면
$$
\begin{aligned}
&u(x) - \delta(1 - \delta) \\
&\quad = (x - \delta)(1 - \delta - x) \ge 0
\end{aligned}
$$
이다. 그러므로 $C = \dfrac{\lVert g \rVert_\infty}{\delta(1 - \delta)}$로 두면 모든 점에서 $|g| \le \varepsilon + C u$이다. (IM1)–(IM3)을 $\varepsilon + Cu - g$와 $\varepsilon + Cu + g$에 쓰면 $|L(g)| \le \varepsilon + C L(u) = \varepsilon$이다. $\varepsilon$은 아무 양수이므로 $L(g) = 0$이다. 따라서
$$
\begin{aligned}
L(f) &= f(0) + (f(1) - f(0))\,s \\
&= (1 - s) f(0) + s f(1)
\end{aligned}
$$
이다.

**3.** $L(f) = (1 - s) f(0) + s f(1)$은 $f$에 대하여 선형이고, $f \ge 0$이면 $1 - s \ge 0$, $s \ge 0$이므로 $L(f) \ge 0$이다. $L(1) = 1$이다. $T(0) = 0$, $T(1) = 1$이므로 $L(f \circ T) = L(f)$이다. 따라서 [[uniquely-ergodic-map|유일 에르고딕 사상]]의 네 조건이 모두 성립한다. $L(\iota) = s$이므로 $s$가 다르면 $L$도 다르다. 곧 $T$의 불변 평균은 $0 \le s \le 1$인 실수 $s$와 하나씩 짝지어진다.
:::

:::exercise[드문드문 고른 시각의 평균]
$(X, \mathcal{A}, \mu)$는 집합대수 확률공간이고 $T$는 그 보측변환, $B \in \mathcal{A}$이다. $(n_i)$는 $n_i < n_{i+1}$인 자연수의 열이고
$$
F_N = \frac{1}{N} \sum_{i=1}^{N} \chi_B \circ T^{n_i}
$$
로 둔다.

1. $T$가 섞임이면 $n_i$를 어떻게 잡아도 $\displaystyle\int (F_N - \mu(B))^2\,d\mu$가 $N$이 커질 때 $0$으로 수렴함을 보여라.
2. $\alpha$가 무리수이고 $T = R_\alpha$, $B = [0, \tfrac{1}{2})$이라 하자. $k\alpha - \lfloor k\alpha \rfloor < \tfrac{1}{4}$인 자연수 $k$는 무한히 많음을 보이고, 이것들을 크기순으로 늘어놓은 것을 $(n_i)$로 잡으면 1의 결론이 거짓임을 보여라.
:::

:::solution
**1.** $m = \mu(B)$, $c_k = \mu(B \cap T^{-k}(B))$로 둔다. $n_i \le n_j$이면
$$
\begin{aligned}
&T^{-n_i}(B) \cap T^{-n_j}(B) \\
&\quad = T^{-n_i}\bigl(B \cap T^{-(n_j - n_i)}(B)\bigr)
\end{aligned}
$$
이고, [[measure-preserving-map|보측변환]]의 (1)의 (ii)에 의해 그 확률은 $c_{n_j - n_i}$이다. 또 $\int \chi_B \circ T^{n_i}\,d\mu = m$이다. 제곱을 펴면 [[simple-functions-on-a-set-algebra|집합대수 위의 단순함수와 적분]]의 (2)의 (i)에 의해
$$
\begin{aligned}
&\int (F_N - m)^2\,d\mu \\
&\quad = \frac{1}{N^2} \sum_{i=1}^{N} \sum_{j=1}^{N} \bigl(c_{|n_i - n_j|} - m^2\bigr)
\end{aligned}
$$
이다.

양의 실수 $\varepsilon$을 잡는다. $T$는 섞임이므로 자연수 $K$가 있어 $k \ge K$이면 $|c_k - m^2| \le \varepsilon$이다. $(n_i)$는 순증가하는 자연수의 열이므로 $|n_i - n_j| \ge |i - j|$이다. 따라서 $|i - j| \ge K$인 항의 절댓값은 $\varepsilon$ 이하이다. $|i - j| < K$인 쌍 $(i, j)$는 $2KN$개 이하이고 그 항의 절댓값은 $1$ 이하이다. 그러므로
$$
0 \le \int (F_N - m)^2\,d\mu \le \varepsilon + \frac{2K}{N}
$$
이고, $N \ge \dfrac{2K}{\varepsilon}$이면 오른쪽은 $2\varepsilon$ 이하이다.

**2.** [[ergodicity-of-circle-rotation|회전의 에르고딕성]]의 (1)의 (i)을 점 $0$과 $[0, \tfrac{1}{4})$에 쓰면, $R_\alpha^k(0) = k\alpha - \lfloor k\alpha \rfloor$이 $[0, \tfrac{1}{4})$에 드는 $k$의 비율은 $\tfrac{1}{4}$로 수렴한다. 유한 개뿐이면 비율은 $0$으로 가므로 그런 $k$는 무한히 많다.

$x \in [0, \tfrac{1}{4})$이면 $x + (n_i\alpha - \lfloor n_i\alpha \rfloor)$는 $0$ 이상이고 $\tfrac{1}{2}$보다 작으므로 $R_\alpha^{n_i}(x)$와 같고 $B$에 든다. 따라서 모든 $N$에서 $F_N$은 $[0, \tfrac{1}{4})$에서 $1$이고
$$
\begin{aligned}
&\int (F_N - \tfrac{1}{2})^2\,d\lambda \\
&\quad \ge \tfrac{1}{4}\bigl(1 - \tfrac{1}{2}\bigr)^2 = \tfrac{1}{16}
\end{aligned}
$$
이다. 이 수들은 $0$으로 수렴하지 않는다. 무리수만큼의 회전은 에르고딕이므로, 1에서 섞임을 에르고딕으로 바꿀 수 없다.
:::
