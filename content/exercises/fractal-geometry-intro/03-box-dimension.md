---
written_by: Claude
status: reviewed
sources: []
added: 2026-12-30
---

:::exercise[네 점의 덮개 수]
$\mathbb{R}$의 부분집합 $E = \{1, 2, 4, 8\}$에 대하여 $\operatorname{cvn}(E, \delta)$를 모든 실수 $\delta > 0$에서 구하라.
:::

:::solution
답은 다음과 같다.

| $\delta$의 범위 | $\operatorname{cvn}(E, \delta)$ |
|---|---|
| $0 < \delta < 1$ | $4$ |
| $1 \le \delta < 3$ | $3$ |
| $3 \le \delta < 7$ | $2$ |
| $7 \le \delta$ | $1$ |

[[covering-number-at-a-scale|눈금마다의 덮개 수]]의 (1)의 (ii)에 의해, 지름이 $\delta$ 이하인 집합 $N$개로 덮으면 덮개 수는 $N$ 이하이다. 또 (1)의 (v)에 의해, 서로의 거리가 모두 $\delta$보다 큰 점이 $N$개 있으면 덮개 수는 $N$ 이상이다. 범위마다 두 가지를 하나씩 찾는다.

- $0 < \delta < 1$: 한 점 집합 넷으로 덮는다. 네 점의 거리는 모두 $1$ 이상이므로 $\delta$보다 크다.
- $1 \le \delta < 3$: $\{1, 2\}$, $\{4\}$, $\{8\}$로 덮고 지름은 $1$, $0$, $0$이다. $1$, $4$, $8$의 거리는 $3$, $4$, $7$로 모두 $\delta$보다 크다.
- $3 \le \delta < 7$: $\{1, 2, 4\}$, $\{8\}$로 덮고 지름은 $3$, $0$이다. $1$과 $8$의 거리는 $7$로 $\delta$보다 크다.
- $7 \le \delta$: $E$ 자신의 지름이 $7$이므로 하나로 덮는다. 덮개 수는 자연수이므로 $1$이다.
:::

:::exercise[지수와 멈춤 낱말 계산]
$r_1 = r_2 = \dfrac14$, $r_3 = \dfrac{1}{16}$이라 하고 그 지수를 $s$라 하자([[similarity-exponent|축소비의 지수와 상자 차원의 위 어림]]).

1. $s$를 로그로 나타내어라.
2. $\delta = \dfrac{1}{16}$일 때 멈춤 낱말의 집합 $W_\delta$의 원소를 모두 적고, $\sum_{u \in W_\delta} r_u^s = 1$과 $\delta^{-s} \le |W_\delta| \le (r_{\min}\,\delta)^{-s}$을 직접 확인하라.
3. $N \ge 2$이고 $0 < r_i < 1$인 $r_1, \dots, r_N$에서 하나를 빼면 지수가 작아짐을 보여라. 여기서 $r_1, \dots, r_N$은 이 문제의 셋이 아니어도 된다.
:::

:::solution
**1.** $q = \bigl(\frac14\bigr)^s$로 두면 $\bigl(\frac{1}{16}\bigr)^s = q^2$이고([[real-power|양수의 실수 거듭제곱]]의 (4)), 지수의 식은 $2q + q^2 = 1$이다. $(q + 1)^2 = 2$이고 $q > 0$이므로 $q = \sqrt2 - 1 = \dfrac{1}{1 + \sqrt2}$이다. $4^{-s} = \frac{1}{1 + \sqrt2}$에서 로그를 잡으면
$$
s = \frac{\ln(1 + \sqrt2)}{\ln 4} = 0.6357\cdots
$$
이다.

**2.** $r_u \le \frac{1}{16} < r_{u^-}$인 낱말을 찾는다. 길이 $1$인 낱말 가운데 $r_u \le \frac{1}{16}$인 것은 $3$뿐이고, $r_{u^-} = 1$이므로 $3 \in W_\delta$이다. 다른 멈춤 낱말은 $3$으로 시작할 수 없으므로(같은 항목의 (2)의 (i)) $1$이나 $2$로 시작한다. $r_1 = r_2 = \frac14 > \frac{1}{16}$이고 여기에 어느 글자를 붙여도 $\frac14 \cdot \frac14 = \frac{1}{16}$ 이하가 되므로, 나머지는 $1$이나 $2$로 시작하는 길이 $2$인 낱말 전부이다. 따라서
$$
W_\delta = \{3, 11, 12, 21, 22, 13, 23\}
$$
이고 $|W_\delta| = 7$이다.

$r_u^s$의 값은 $3$에서 $q^2$, $11, 12, 21, 22$에서 $q^2$, $13, 23$에서 $q \cdot q^2 = q^3$이다. 합은 $5q^2 + 2q^3 = q^2(5 + 2q)$이고 $q^2 = 1 - 2q$이므로
$$
\begin{aligned}
q^2(5 + 2q) &= (1 - 2q)(5 + 2q) \\
&= 5 - 8q - 4q^2 \\
&= 5 - 8q - 4(1 - 2q) = 1
\end{aligned}
$$
이다.

부등식에서 $r_{\min} = \frac{1}{16}$이다. $\delta^{-s} = 16^s = q^{-2} = (1 + \sqrt2)^2 = 3 + 2\sqrt2 = 5.82\cdots$이고, $(r_{\min}\,\delta)^{-s} = 256^s = q^{-4} = (3 + 2\sqrt2)^2 = 17 + 12\sqrt2 = 33.97\cdots$이다. $7$은 두 수 사이에 있다.

**3.** 번호를 바꾸어 $r_N$을 뺀다고 하자. $r_1, \dots, r_N$의 지수를 $s$, $r_1, \dots, r_{N-1}$의 지수를 $s'$이라 하면
$$
\sum_{i=1}^{N-1} r_i^s = 1 - r_N^s < 1
$$
이다. 축소비의 지수 항목의 (1)의 (ii)를 $r_1, \dots, r_{N-1}$과 $t = s$에 쓰면 $s > s'$이다.
:::

:::exercise[가까운 두 집합의 덮개 수]
$(X, d)$는 거리공간이고 $A$, $B$는 $X$의 공집합이 아닌 콤팩트 부분집합이다.

1. $\varepsilon \ge 0$이고 $\operatorname{hdist}(A, B) \le \varepsilon$이면, 모든 실수 $\delta > 0$에서 $\operatorname{cvn}(B, \delta + 2\varepsilon) \le \operatorname{cvn}(A, \delta)$임을 보여라.
2. 그러나 하우스도르프 거리로 가까운 두 집합의 상자 차원은 가깝지 않을 수 있다. $\mathbb{R}$의 공집합이 아닌 콤팩트 부분집합의 수열 $(A_m)$, $(B_m)$과 콤팩트 집합 $A$, $B$로서, $(A_m)$은 $A$로, $(B_m)$은 $B$로 $\operatorname{hdist}$로 수렴하고, 모든 $m$에서 $\dim_{\mathrm B} A_m = 0$이지만 $\dim_{\mathrm B} A = 1$이며, 모든 $m$에서 $\dim_{\mathrm B} B_m = 1$이지만 $\dim_{\mathrm B} B = 0$인 예를 찾아라.
:::

:::solution
**1.** 콤팩트 집합은 완전유계이므로([[totally-bounded|완전유계]]의 (4)) 두 덮개 수가 정해진다. $N = \operatorname{cvn}(A, \delta)$라 하면 [[covering-number-at-a-scale|눈금마다의 덮개 수]]의 (1)의 (iii)에 의해 공집합이 아닌 $A_1, \dots, A_N$이 있어 모든 $j$에서 $\operatorname{diam} A_j \le \delta$이고 $A = A_1 \cup \dots \cup A_N$이다.
$$
\begin{aligned}
B_j = \{b \in B : {}&d(a, b) \le \varepsilon \text{인} \\
&a \in A_j \text{가 있다}\}
\end{aligned}
$$
로 두자. [[hausdorff-distance|하우스도르프 거리]]의 (1)에 의해 모든 $b \in B$에 대하여 $d(a, b) \le \varepsilon$인 $a \in A$가 있고, 이 $a$는 어떤 $A_j$에 든다. 따라서 $B = B_1 \cup \dots \cup B_N$이다.

$b, b' \in B_j$이면 $d(a, b) \le \varepsilon$, $d(a', b') \le \varepsilon$인 $a, a' \in A_j$가 있고
$$
\begin{aligned}
&d(b, b') \\
&\quad \le d(b, a) + d(a, a') + d(a', b') \\
&\quad \le \delta + 2\varepsilon
\end{aligned}
$$
이다. 그러므로 공집합이 아닌 $B_j$의 지름은 $\delta + 2\varepsilon$ 이하이다. $B \ne \emptyset$이므로 공집합이 아닌 $B_j$가 있고, 공집합인 $B_j$는 그것으로 바꾸어 넣어도 덮개이다. 같은 항목의 (1)의 (ii)에 의해 $\operatorname{cvn}(B, \delta + 2\varepsilon) \le N$이다.

**2.** 닫힌구간 $[a, b]$($a < b$)의 상자 차원은 [[box-dimension|상자 차원]]의 (5)와 (4)의 (ii)에 의해 $1$이고, 유한집합의 상자 차원은 (4)의 (i)에 의해 $0$이다. 다음과 같이 둔다.
$$
\begin{gathered}
A_m = \Bigl\{\frac{j}{m} : j = 0, 1, \dots, m\Bigr\}, \\
A = [0, 1], \\
B_m = \Bigl[0, \frac1m\Bigr], \quad B = \{0\}
\end{gathered}
$$
차원은 요구한 대로이다. $A_m \subseteq A$이고, $[0, 1]$의 모든 점은 $A_m$의 어떤 점에서 $\frac1m$ 이하로 떨어져 있으므로 하우스도르프 거리의 (1)에 의해 $\operatorname{hdist}(A_m, A) \le \frac1m$이다. $B \subseteq B_m$이고 $B_m$의 모든 점은 $0$에서 $\frac1m$ 이하로 떨어져 있으므로 $\operatorname{hdist}(B_m, B) \le \frac1m$이다. 두 수열 모두 수렴한다.

1은 $\varepsilon$보다 훨씬 큰 눈금에서만 두 덮개 수를 견주어 준다. 상자 차원은 $\delta$가 $0$으로 갈 때의 값이므로, $\varepsilon$이 정해지면 1에서 상자 차원에 관한 정보가 나오지 않는다.
:::

:::exercise[제곱수의 역수의 집합]
$E = \{0\} \cup \Bigl\{\dfrac{1}{m^2} : m \in \mathbb{N}\Bigr\}$이라 하자.

1. $\dim_{\mathrm B} E = \dfrac13$임을 보여라.
2. $H = \{0\} \cup \{1/m : m \in \mathbb{N}\}$의 상자 차원 $\frac12$과 [[properties-of-box-dimension|상자 차원의 성질]]의 (4), (5)만으로 $\underline{\dim}_{\mathrm B} E$와 $\overline{\dim}_{\mathrm B} E$에 대하여 알 수 있는 것을 구하라.
:::

:::solution
**1.** $k$를 자연수, $q = \lfloor 2^{k/3} \rfloor$이라 하자. $q \le 2^{k/3} < q + 1$이고 $q \ge 1$이다. $q \ge 1$이므로 $2^{k/3} < q + 1 \le 2q$이고, $q > \frac12 \cdot 2^{k/3}$이다.

*아래에서.* $q$개의 점 $1, \frac14, \dots, \frac{1}{q^2}$을 본다. $2 \le M \le q$이면 이웃한 두 점의 거리는
$$
\begin{aligned}
&\frac{1}{(M-1)^2} - \frac{1}{M^2} \\
&\quad = \frac{2M - 1}{(M-1)^2 M^2} > \frac{2(M - 1)}{(M-1)^2 M^2} \\
&\quad = \frac{2}{(M-1)M^2} > \frac{2}{M^3} \\
&\quad \ge \frac{2}{q^3} \ge 2 \cdot 2^{-k}
\end{aligned}
$$
이다. 이웃하지 않은 두 점의 거리는 그 사이의 이웃한 거리들의 합이므로 역시 $2^{-k}$보다 크다. [[covering-number-at-a-scale|눈금마다의 덮개 수]]의 (1)의 (v)에 의해 $\operatorname{cvn}_k(E) \ge q > \frac12 \cdot 2^{k/3}$이다($q = 1$이어도 점 하나로 성립한다).

*위에서.* 위의 $q$개의 점은 한 점 집합 $q$개로 덮는다. 나머지 점은 모두 $0$ 이상이고 $\frac{1}{(q+1)^2} < 2^{-2k/3}$ 이하이다. 구간 $[0, 2^{-2k/3}]$은 길이가 $2^{-k}$인 닫힌구간 $2^{k/3} + 1$개 이하로 덮인다. $2^{-2k/3} = 2^{k/3} \cdot 2^{-k}$이기 때문이다. 따라서
$$
\operatorname{cvn}_k(E) \le q + 2^{k/3} + 1 \le 3 \cdot 2^{k/3}
$$
이다.

모든 자연수 $k$에서 $\frac12 \cdot 2^{k/3} \le \operatorname{cvn}_k(E) \le 3 \cdot 2^{k/3}$이므로 [[box-dimension|상자 차원]]의 (1)의 (v)를 $b = 2$, $t = \frac13$으로 쓰면 $\underline{\dim}_{\mathrm B} E \ge \frac13$이고 $\overline{\dim}_{\mathrm B} E \le \frac13$이다. 따라서 상자 차원이 있고 $\frac13$이다.

**2.** 성질 (4), (5)는 $\mathbb{R}^n$의 부분집합에 관한 것이므로 상자 차원의 (5)에 의해 $\mathbb{R}$의 부분집합을 $\mathbb{R}^1$의 부분집합으로 바꾸어 쓴다. 두 상자 차원과 두 점 사이의 거리는 그대로이다.

$x$를 $x^2$으로 보내는 함수는 $H$를 $E$로 전사로 보내고, $x, y \in H \subseteq [0, 1]$이면 $|x^2 - y^2| = (x + y)|x - y| \le 2|x - y|$이다. 성질 (5)에 의해 $\overline{\dim}_{\mathrm B} E \le \frac12$이다.

$x$를 $\sqrt{x}$로 보내는 함수는 $E$를 $H$로 전사로 보낸다. $x > y \ge 0$이면 $\sqrt{x} + \sqrt{y} \ge \sqrt{x - y}$이므로(양변을 제곱하면 $x + y + 2\sqrt{xy} \ge x - y$이다)
$$
\sqrt{x} - \sqrt{y} = \frac{x - y}{\sqrt{x} + \sqrt{y}} \le |x - y|^{1/2}
$$
이다. 성질 (4)를 $L = 1$, $\eta = \frac12$로 쓰면 $\frac12 = \underline{\dim}_{\mathrm B} H \le 2\,\underline{\dim}_{\mathrm B} E$이고, $\underline{\dim}_{\mathrm B} E \ge \frac14$이다.

이렇게 얻는 것은 $\frac14 \le \underline{\dim}_{\mathrm B} E \le \overline{\dim}_{\mathrm B} E \le \frac12$뿐이다. 값 $\frac13$은 이 범위 안에 있지만, 1처럼 직접 세어야 나온다.
:::

:::exercise[세지 않고 구하는 아래 상자 차원]
$b = 4$일 때의 [[digit-sets-as-attractors|자릿수로 정한 집합]] $K = K_{\{0, 1\}}$을 생각하자.

1. $\overline{\dim}_{\mathrm B} K \le \frac12$임을 보여라.
2. $\{s + 2t : s, t \in K\} = [0, 1]$임을 보여라.
3. $K$의 덮개를 아래에서 세지 않고, 2와 [[box-dimension-of-products|곱의 상자 차원]]을 써서 $\dim_{\mathrm B} K = \frac12$임을 보여라.
:::

:::solution
**1.** $K$는 축소 상수가 $\frac14$인 사상 두 개의 끌개이다. [[similarity-exponent|축소비의 지수와 상자 차원의 위 어림]]의 (1)의 (iii)에 의해 지수는 $\frac{\ln 2}{\ln 4} = \frac12$이고, (3)의 (ii)에 의해 $\overline{\dim}_{\mathrm B} K \le \frac12$이다.

**2.** $p, p' \in \{0, 1\}$일 때 $p + 2p'$은 $0, 1, 2, 3$을 한 번씩 갖는다. $s = \sum_{k=1}^{\infty} p_k 4^{-k}$, $t = \sum_{k=1}^{\infty} p'_k 4^{-k}$이 $K$의 원소이면 [[sum-of-a-series|급수의 합의 기호]]의 (3)에 의해 $s + 2t = \sum_{k=1}^{\infty} (p_k + 2p'_k) 4^{-k}$이고, 자릿수로 정한 집합의 (2)에 의해 $[0, 1]$에 든다. 거꾸로 $y \in [0, 1]$이면 같은 (2)에 의해 $e_k \in \{0, 1, 2, 3\}$으로 $y = \sum_{k=1}^{\infty} e_k 4^{-k}$이고, 자리마다 $e_k = p_k + 2p'_k$로 나누면 $y = s + 2t$인 $s, t \in K$를 얻는다.

**3.** $P = \{(s, t) : s, t \in K\} \subseteq \mathbb{R}^2$로 두고 $h : P \to \mathbb{R}^1$을 $h(s, t) = (s + 2t)e_1$로 정하자.
$$
\begin{aligned}
&|(s + 2t) - (s' + 2t')| \\
&\quad \le |s - s'| + 2|t - t'| \\
&\quad \le 3\,\lVert (s, t) - (s', t') \rVert
\end{aligned}
$$
이므로 $h$는 립시츠 사상이다. 2에 의해 $h(P) = \{ye_1 : 0 \le y \le 1\}$이고, 이것은 $\mathbb{R}^1$의 비퇴화 닫힌 상자이므로 [[box-dimension|상자 차원]]의 (4)의 (ii)에 의해 상자 차원이 $1$이다. [[properties-of-box-dimension|상자 차원의 성질]]의 (5)와 곱의 상자 차원의 (4), (2)에 의해
$$
\begin{aligned}
1 &= \underline{\dim}_{\mathrm B} h(P) \le \underline{\dim}_{\mathrm B} P \\
&\le \underline{\dim}_{\mathrm B} K + \overline{\dim}_{\mathrm B} K \\
&\le \underline{\dim}_{\mathrm B} K + \frac12
\end{aligned}
$$
이다. 따라서 $\frac12 \le \underline{\dim}_{\mathrm B} K \le \overline{\dim}_{\mathrm B} K \le \frac12$이고 $\dim_{\mathrm B} K = \frac12$이다.
:::

:::exercise[상자 차원이 없는 두 집합]
자연수 $k$에 대하여 $4^i \le k < 4^{i+1}$인 정수 $i \ge 0$이 정확히 하나 있다. 이때 $k < 2 \cdot 4^i$이면 $k$를 앞쪽 자리, $2 \cdot 4^i \le k$이면 뒤쪽 자리라 하자. $E$는 모든 앞쪽 자리에서 $d_k = 0$이고 뒤쪽 자리에서는 $d_k \in \{0, 1\}$인 수 $\sum_{k=1}^{\infty} d_k 2^{-k}$ 전체의 집합이고, $F$는 앞쪽과 뒤쪽을 바꾸어 정한 집합이다.

1. $e_k$를 $k$ 이하인 뒤쪽 자리의 개수라 하자. 모든 자연수 $k$에서 $\dfrac{k - 1}{3} \le e_k \le \dfrac{2k}{3}$이고, 두 등호가 각각 끝없이 많은 $k$에서 성립함을 보여라.
2. $\underline{\dim}_{\mathrm B} E = \underline{\dim}_{\mathrm B} F = \frac13$이고 $\overline{\dim}_{\mathrm B} E = \overline{\dim}_{\mathrm B} F = \frac23$임을 보여라.
3. $\{(s, t) : s \in E,\ t \in F\}$는 상자 차원이 있고 그 값이 $1$임을 보여라. [[box-dimension-of-products|곱의 상자 차원]]의 (2)의 양 끝과 견주어라.
4. $\underline{\dim}_{\mathrm B}(E \cup F) \ge \frac12$임을 보여라. 이로써 [[properties-of-box-dimension|상자 차원의 성질]]의 (3)의 둘째 부등식은 등호가 아닐 수 있다.
:::

:::solution
**1.** $4^i \le k < 4^{i+1}$이라 하자. $j < i$인 토막 $4^j \le l < 4^{j+1}$에는 뒤쪽 자리가 $2 \cdot 4^j$개 있고, 그 합은 $\sum_{j=0}^{i-1} 2 \cdot 4^j = \frac{2(4^i - 1)}{3}$이다. 이 수를 $c_i$라 하면
$$
\begin{aligned}
k < 2 \cdot 4^i:\quad &e_k = c_i, \\
2 \cdot 4^i \le k:\quad &e_k = c_i + k - 2 \cdot 4^i + 1
\end{aligned}
$$
이다.

*$k$가 앞쪽 자리일 때.* $4^i \le k \le 2 \cdot 4^i - 1$이므로 $e_k \le \frac{2(k - 1)}{3} \le \frac{2k}{3}$이고 $\frac{k - 1}{3} \le \frac{2 \cdot 4^i - 2}{3} = e_k$이다. $k = 2 \cdot 4^i - 1$이면 뒤의 것이 등호이다.

*$k$가 뒤쪽 자리일 때.* 이 범위에서 $k$가 $1$ 늘면 $e_k$도 $1$ 늘므로 $e_k - \frac{2k}{3}$와 $e_k - \frac{k - 1}{3}$은 $k$에 대하여 증가한다. 앞의 것은 마지막 자리 $k = 4^{i+1} - 1$에서 가장 크고, 그 값은 $e_k = \frac{2(4^{i+1} - 1)}{3} = \frac{2k}{3}$이므로 $0$이다. 뒤의 것은 첫 자리 $k = 2 \cdot 4^i$에서 가장 작고, 그 값은 $\frac{2(4^i - 1)}{3} + 1 - \frac{2 \cdot 4^i - 1}{3} = \frac23 > 0$이다.

그러므로 두 부등식이 언제나 성립하고, 왼쪽 등호는 $k = 2 \cdot 4^i - 1$, 오른쪽 등호는 $k = 4^{i+1} - 1$($i = 0, 1, 2, \dots$)에서 성립한다.

**2.** *세기.* $x = \sum_{j=1}^{\infty} d_j 2^{-j} \in E$이고 $k$가 자연수라 하자. $M = \sum_{j=1}^{k} d_j 2^{k-j}$은 정수이고
$$
2^k x = M + 2^k \sum_{j=k+1}^{\infty} d_j 2^{-j}
$$
이다. $k$보다 큰 앞쪽 자리가 있고 거기서 $d_j = 0$이므로 둘째 항은 $0$ 이상이고 $2^k \sum_{j=k+1}^{\infty} 2^{-j} = 1$보다 작다. 따라서 $\lfloor 2^k x \rfloor = M$이다. $M$은 앞 $k$자리로 정해지고, 앞 $k$자리가 다르면 $M$도 다르다. 처음으로 다른 자리가 $m$이면 그 자리에서 $2^{k-m}$의 차이가 나고, 그 뒤의 자리들이 만드는 차이는 $\sum_{j=m+1}^{k} 2^{k-j} = 2^{k-m} - 1$ 이하이기 때문이다.

앞 $k$자리로 나올 수 있는 것은 $2^{e_k}$가지이다. 자유로운 자리가 $e_k$개이고, 나머지 자리를 $0$으로 채우면 $E$의 원소가 되기 때문이다. [[covering-number-at-a-scale|눈금마다의 덮개 수]]의 (4)의 (i)에 의해, $E^* = \{te_1 : t \in E\}$와 만나는 수준 $k$의 이진 정육면체의 개수는 $\lfloor 2^k x \rfloor$($x \in E$)가 갖는 값의 개수이다. 곧
$$
G(E^*, 2^{-k}) = 2^{e_k}
$$
이다. $F$에서는 앞쪽 자리가 자유롭고 그 개수가 $k - e_k$이며, $k$보다 큰 뒤쪽 자리도 있으므로 같은 논의로 $G(F^*, 2^{-k}) = 2^{k - e_k}$이다.

*차원.* [[box-dimension-by-grids|격자, 공, 떨어진 점으로 세기]]의 (4)와 (6)에 의해 $E$의 두 상자 차원은 $\frac{\ln 2^{e_k}}{k \ln 2} = \frac{e_k}{k}$의 하극한과 상극한이다. 1에 의해
$$
2^{-1/3} \cdot 2^{k/3} \le 2^{e_k} \le 2^{2k/3}
$$
이 언제나 성립하고 두 등호가 각각 끝없이 많은 $k$에서 성립하므로, [[box-dimension|상자 차원]]의 (1)의 (v)에 의해 하극한은 $\frac13$, 상극한은 $\frac23$이다. $F$에서는 1에서 $\frac{k}{3} \le k - e_k \le \frac{2k + 1}{3}$이므로
$$
2^{k/3} \le 2^{k - e_k} \le 2^{1/3} \cdot 2^{2k/3}
$$
이고, 역시 두 등호가 각각 끝없이 많은 $k$에서 성립하므로 하극한은 $\frac13$, 상극한은 $\frac23$이다.

**3.** 이 집합은 $E^* \frown F^*$이다. 곱의 상자 차원의 (1)에 의해 모든 자연수 $k$에서
$$
\begin{aligned}
&G(E^* \frown F^*, 2^{-k}) \\
&\quad = G(E^*, 2^{-k})\, G(F^*, 2^{-k}) \\
&\quad = 2^{e_k} \cdot 2^{k - e_k} = 2^k
\end{aligned}
$$
이다. 격자 항목의 (4)에 의해 두 상자 차원은 값이 언제나 $1$인 수열의 하극한과 상극한이므로 상자 차원이 있고 $1$이다. 곱의 상자 차원의 (2)의 왼쪽 끝은 $\frac13 + \frac13 = \frac23$, 오른쪽 끝은 $\frac23 + \frac23 = \frac43$이므로, 이 예에서는 양 끝의 부등식이 모두 등호가 아니다. 가운데 두 값은 $\frac13 + \frac23 = 1$이다.

**4.** $E \cup F$와 만나는 칸은 $E$와 만나는 칸과 $F$와 만나는 칸을 모두 포함한다. $e_k$와 $k - e_k$ 가운데 큰 쪽은 $\frac{k}{2}$ 이상이므로
$$
\begin{aligned}
G\bigl((E \cup F)^*, 2^{-k}\bigr) &\ge \max\{2^{e_k}, 2^{k - e_k}\} \\
&\ge 2^{k/2}
\end{aligned}
$$
이다. 상자 차원의 (1)의 (v)에 의해 $\underline{\dim}_{\mathrm B}(E \cup F) \ge \frac12$이다. $\max\{\underline{\dim}_{\mathrm B} E, \underline{\dim}_{\mathrm B} F\} = \frac13 < \frac12$이므로 등호가 아니다.
:::
