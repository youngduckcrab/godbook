---
title: 베시코비치 집합
title_en: Besicovitch Sets
aliases: [가케야 집합, 카케야 집합, Kakeya set, Besicovitch set]
kind: theorem
field: measure-theory
msc: ["28A75", "28A80"]
level: undergrad
summary: "모든 방향의 길이 1 인 선분을 품는 콤팩트 집합을 가케야 집합이라 하고, 부피가 0 인 가케야 집합이 평면에 있다는 것을 이진 전개로 선분을 배열하는 구성으로 증명한다."
requires: [set, set-operations, real-number-arithmetic, order-properties-of-reals, absolute-value, interval, power-of-a-real-number, floor-function, finite-sum-of-reals, linearity-and-order-of-finite-sums, telescoping-sum, sum-of-a-series, metric-space-examples, uniformly-continuous-map, max-metric-and-product-topology, compact-space, closed-interval-is-compact, product-of-compact-spaces, continuous-image-of-compact, space-of-infinite-sequences-of-letters, real-function-space, euclidean-metric-on-rn, closed-box-in-rn, set-of-content-zero, jordan-measurable-set]
proof: full
sources:
  - ref: hickman-kakeya-conjecture
    loc: "1.1절과 Definition 1.1 (p.1), Figure 1 (p.2), 1.2절 (p.1–4), Theorem 1.2 (p.3)"
    checked: original
    note: "가케야 집합의 정의는 출처의 것을 평면에서 쓴 것이다. 출처는 넓이가 0 인 가케야 집합이 있다는 정리를 베시코비치의 것으로 적고, 삼각형을 잘라 밀어 겹치는 방법으로 넓이를 작게 하는 줄거리를 그림과 함께 소개한다. 이 항목은 삼각형을 자르는 대신 기울기의 이진 전개로 선분을 놓으며, 증명은 이 사이트에서 썼다. 부피 0 은 유한 개의 상자로 덮는 뜻이고, 출처의 |K| = 0 은 르베그 측도의 말이다. 예시 '넓이가 있는 가케야 집합'의 원판은 출처의 Figure 1 의 (a)이고, 반례 '만나는 자리를 한곳에 모으면 넓이가 남는다'의 삼각형은 출처가 한 끝을 꼭짓점에 고정하고 선분을 쓸어 정삼각형을 설명하는 것과 같은 생각이다."
  - ref: babichenko-kakeya-hunter
    loc: "Theorem 1.6 (p.3)"
    checked: original
    note: "출처는 0 이상 1 이하인 t 마다 기울기가 t 인 선분을 확률 과정의 값 X_t 가 정하는 높이에 놓은 집합 하나와 그것을 45도씩 돌린 것 셋을 합쳐 가케야 집합을 만든다. 기울기가 0 과 1 사이인 선분만 모은 집합과 그 복사본 셋을 합친다는 점이 (3)과 같다. 이 항목은 높이를 확률 없이 이진 전개로 정하고, 돌리는 대신 좌표를 바꾸고 뒤집는다."
status: reviewed
review_note: "2026-12-30 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-30
added: 2026-12-30
---

:::statement
$\mathbb{R}^2$에는 [[euclidean-metric-on-rn|유클리드 거리]]를 준다. 콤팩트 부분집합은 [[compact-space]], 부피가 $0$인 집합은 [[set-of-content-zero]], 조르당 가측과 부피 $\operatorname{vol}$은 [[jordan-measurable-set]], $\sum_{i=1}^{\infty}$는 [[sum-of-a-series|급수의 합의 기호]]의 것이다. $u_1^2 + u_2^2 = 1$인 $u = (u_1, u_2) \in \mathbb{R}^2$를 단위벡터라 한다.

**가케야 집합과 베시코비치 집합.** $\mathbb{R}^2$의 콤팩트 부분집합 $K$가 **가케야 집합**(Kakeya set)인 것은 정확히, 모든 단위벡터 $u$에 대하여 $0 \le t \le 1$인 모든 $t$에서 $q + tu \in K$인 $q \in \mathbb{R}^2$가 있을 때이다. 부피가 $0$인 가케야 집합을 **베시코비치 집합**(Besicovitch set)이라 한다.

**구성.** $n = 1, 2, 3, \dots$의 차례로, 각 $n$에서는 $j = 0, 1, \dots, n$의 차례로, 수 $\frac{j}{n}$을 $n$번 되풀이해 늘어놓은 수열을 $(\tau_i)$라 한다. 곧
$$
0,\ 1,\ 0,\ 0,\ \tfrac{1}{2},\ \tfrac{1}{2},\ 1,\ 1,\ 0,\ 0,\ 0,\ \dots
$$
이다. 더 자세히, $L_n = \sum_{l=1}^{n-1} l(l + 1)$이라 하면 $0 \le j \le n$이고 $L_n + jn < i \le L_n + (j + 1)n$인 $i$에서 $\tau_i = \frac{j}{n}$이다. 모든 항이 $0$이거나 $1$인 수열 $a = (a_i)$와 $0 \le t \le 1$인 실수 $t$에 대하여
$$
y(a, t) = \sum_{i=1}^{\infty} \frac{(t - \tau_i)\,a_i}{2^i}
$$
로 두고
$$
\begin{aligned}
B = \{&(t, y(a, t)) : 0 \le t \le 1, \\
&\ \text{모든 } i \text{에서 } a_i \in \{0, 1\}\}
\end{aligned}
$$
라 한다.

1. (기울기가 $0$ 이상 $1$ 이하인 선분) $B$는 $\mathbb{R}^2$의 콤팩트 부분집합이다. $0 \le m \le 1$인 모든 실수 $m$에 대하여, $0 \le t \le 1$인 모든 $t$에서 $(t, mt + c) \in B$인 실수 $c$가 있다.
2. (부피) $B$는 부피가 $0$이다. 곧 $B$는 조르당 가측이고 $\operatorname{vol}(B) = 0$이다.
3. (베시코비치 집합) $K$를 $B$와 세 집합
   $$
   \begin{gathered}
   \{(y, x) : (x, y) \in B\}, \\
   \{(-x, y) : (x, y) \in B\}, \\
   \{(-y, x) : (x, y) \in B\}
   \end{gathered}
   $$
   의 합집합이라 하면 $K$는 베시코비치 집합이다. 따라서 $\mathbb{R}^2$에는 부피가 $0$인 가케야 집합이 있다.
:::

:::english
$\mathbb{R}^2$ carries the Euclidean metric. Compact subsets, sets of content zero, Jordan measurability with the volume $\operatorname{vol}$, and $\sum_{i=1}^{\infty}$ are those of the corresponding entries. A vector $u = (u_1, u_2) \in \mathbb{R}^2$ with $u_1^2 + u_2^2 = 1$ is called a unit vector.

**Kakeya sets and Besicovitch sets.** A compact subset $K$ of $\mathbb{R}^2$ is a **Kakeya set** if and only if for every unit vector $u$ there is $q \in \mathbb{R}^2$ with $q + tu \in K$ for all $t$ with $0 \le t \le 1$. A Kakeya set of content zero is called a **Besicovitch set**.

**Construction.** Let $(\tau_i)$ be the sequence that lists, for $n = 1, 2, 3, \dots$ in turn and for each $n$ for $j = 0, 1, \dots, n$ in turn, the number $\frac{j}{n}$ repeated $n$ times. That is,
$$
0,\ 1,\ 0,\ 0,\ \tfrac{1}{2},\ \tfrac{1}{2},\ 1,\ 1,\ 0,\ 0,\ 0,\ \dots.
$$
In detail, if $L_n = \sum_{l=1}^{n-1} l(l + 1)$, then $\tau_i = \frac{j}{n}$ for $0 \le j \le n$ and $L_n + jn < i \le L_n + (j + 1)n$. For a sequence $a = (a_i)$ all of whose terms are $0$ or $1$ and a real number $t$ with $0 \le t \le 1$ put
$$
y(a, t) = \sum_{i=1}^{\infty} \frac{(t - \tau_i)\,a_i}{2^i},
$$
and let
$$
\begin{aligned}
B = \{&(t, y(a, t)) : 0 \le t \le 1, \\
&\ a_i \in \{0, 1\} \text{ for all } i\}.
\end{aligned}
$$

1. (Segments of slope between $0$ and $1$) $B$ is a compact subset of $\mathbb{R}^2$. For every real $m$ with $0 \le m \le 1$ there is a real $c$ with $(t, mt + c) \in B$ for all $t$ with $0 \le t \le 1$.
2. (Volume) $B$ has content zero. That is, $B$ is Jordan measurable and $\operatorname{vol}(B) = 0$.
3. (A Besicovitch set) Let $K$ be the union of $B$ and the three sets
   $$
   \begin{gathered}
   \{(y, x) : (x, y) \in B\}, \\
   \{(-x, y) : (x, y) \in B\}, \\
   \{(-y, x) : (x, y) \in B\}.
   \end{gathered}
   $$
   Then $K$ is a Besicovitch set. Hence $\mathbb{R}^2$ contains a Kakeya set of content zero.
:::

## 직관

기울기가 $m$인 선분을 $0 \le m \le 1$인 모든 $m$에 대해 하나씩 놓되, 서로 많이 겹치게 놓고 싶습니다. $m$을 이진수로 쓰면 $m = \sum a_i 2^{-i}$이고, 선분을 $y = \sum (t - \tau_i) a_i 2^{-i}$로 놓으면 기울기가 $m$입니다. $i$번째 자리는 $t = \tau_i$에서 아무 일도 하지 않습니다. 곧 $i$번째 자리만 다른 두 선분은 $t = \tau_i$인 세로줄에서 만납니다.

$t = \frac{j}{n}$ 가까이의 좁은 세로 띠를 봅시다. $\tau_i = \frac{j}{n}$인 자리가 $n$개 이어지는 곳이 있습니다. 그 앞의 자리가 $p$개라면 앞의 자리를 정하는 방법은 $2^p$가지입니다. 앞의 자리를 정하고 나면 이어지는 $n$개 자리는 띠 안에서 거의 힘을 쓰지 못하고, 그 뒤의 자리는 모두 합쳐 $2^{-p-n}$만큼만 움직일 수 있습니다. 그래서 $n$이 크면 띠 안의 $B$는 두께가 $2^{-p}$보다 훨씬 얇은 조각 $2^p$개에 들어가고, 넓이의 합이 띠의 폭보다 훨씬 작습니다.

이런 자리의 묶음을 모든 $n$과 모든 $j$에 대해 마련해 두면 띠 $n + 1$개로 $[0, 1]$을 다 덮으면서 넓이를 얼마든지 작게 할 수 있습니다. 선분 하나하나는 그대로 두고 겹치는 방법만 바꾸어 넓이를 없앤 것입니다.

기울기마다 선분의 자리를 정하는 규칙은 식 하나로 적혀 있습니다. 좌표를 서로 바꾸고 부호를 뒤집은 복사본을 더하면 나머지 방향이 채워집니다.

## 증명

:::idea
콤팩트는 글자의 무한 열의 공간과 $[0, 1]$의 곱의 연속 상이라는 것으로 보입니다. 부피는 $[0, 1]$을 $\frac{j}{n}$을 중심으로 한 띠 $n + 1$개로 덮고, 띠마다 $B$를 얇은 평행사변형으로, 다시 작은 상자로 덮어 어림합니다.
:::

:::hint
$m$의 이진 자리는 $a_i = \lfloor 2^i m \rfloor - 2\lfloor 2^{i-1} m \rfloor$로 쓸 수 있습니다. $\sum_{i=1}^{N} a_i 2^{-i}$은 무엇입니까?
:::

:::hint
$p = L_n + jn$이고 $\left|t - \frac{j}{n}\right| \le \frac{1}{2n}$입니다. $y(a, t)$에서 $i > p$인 항을 모두 더한 것의 절댓값은 얼마 이하입니까? $p < i \le p + n$인 항과 $i > p + n$인 항을 나누어 보십시오.
:::

:::proof
$0 \le t \le 1$이고 $0 \le \tau_i \le 1$이므로 언제나 $|t - \tau_i| \le 1$이다. 따라서 $y(a, t)$의 $i$번째 항의 절댓값은 $2^{-i}$ 이하이고, $\sum_{i=1}^{\infty} 2^{-i} = 1$이므로 급수는 수렴한다([[sum-of-a-series]]의 (4)와 (5)). 모든 $N \ge 0$에서 $\sum_{i=N+1}^{\infty} 2^{-i} = 2^{-N}$이라는 것을 거듭 쓴다. 자연수 $n$마다 수 $\frac{0}{n}, \dots, \frac{n}{n}$이 $n$번씩 $n(n + 1)$개의 자리를 차지하므로 $n$의 차례는 $L_n + 1$번째 자리에서 시작하고 $L_{n+1}$번째 자리에서 끝난다.

**1의 증명.** *콤팩트.* 글자 $1$, $2$의 무한 열의 공간 $E = \{1, 2\}^{\mathbb{N}}$에 [[space-of-infinite-sequences-of-letters|유한 개 글자의 무한 열의 공간]]의 거리 $d$를 준다. $s \in E$에 대하여 $a_i = s_i - 1$인 수열을 $a(s)$라 하면, $s$가 $E$를 움직일 때 $a(s)$는 항이 모두 $0$이나 $1$인 수열을 모두 지난다. $E \times [0, 1]$에 최대 거리 $d_{\max}$를 주고 $F(s, t) = (t, y(a(s), t))$로 정한 $F : E \times [0, 1] \to \mathbb{R}^2$를 보자. $F$의 상은 $B$이다.

$s, s' \in E$의 처음 $N$글자가 같고 $t, t' \in [0, 1]$이라 하자. $a = a(s)$, $a' = a(s')$으로 쓰면
$$
\begin{aligned}
&y(a, t) - y(a', t') \\
&\quad = \sum_{i=1}^{\infty} \frac{(t - t')\,a_i}{2^i} \\
&\qquad + \sum_{i=1}^{\infty} \frac{(t' - \tau_i)(a_i - a'_i)}{2^i}
\end{aligned}
$$
이다. 첫째 합의 절댓값은 $|t - t'|$ 이하이고, 둘째 합에서 $i \le N$인 항은 $0$이므로 그 절댓값은 $2^{-N}$ 이하이다. [[euclidean-metric-on-rn|유클리드 거리]]의 (3)의 (ii)에 의해 $F(s, t)$와 $F(s', t')$의 거리는 $2|t - t'| + 2^{-N}$ 이하이다.

$\varepsilon > 0$이면 $2^{-N} < \frac{\varepsilon}{2}$인 자연수 $N$을 잡고 $\eta = \min\left\{\frac{1}{N}, \frac{\varepsilon}{4}\right\}$로 두자. $d_{\max}((s, t), (s', t')) < \eta$이면 $d(s, s') < \frac{1}{N}$이라 처음 $N$글자가 같고([[space-of-infinite-sequences-of-letters|무한 열의 공간]]의 (2)) $|t - t'| < \frac{\varepsilon}{4}$이므로, 두 상의 거리는 $\varepsilon$보다 작다. 곧 $F$는 고르게 연속이고 연속이다([[uniformly-continuous-map]]의 (2)). $E$는 콤팩트이고([[space-of-infinite-sequences-of-letters|무한 열의 공간]]의 (5)) $[0, 1]$도 콤팩트이므로([[closed-interval-is-compact|닫힌구간은 콤팩트이다]]의 (1)), [[max-metric-and-product-topology|최대 거리의 위상은 곱위상이다]]의 (1)과 [[product-of-compact-spaces|두 콤팩트 공간의 곱]]의 (2)에 의해 $E \times [0, 1]$은 콤팩트이다. [[continuous-image-of-compact|콤팩트 공간의 연속 상]]의 (1)에 의해 $B$는 콤팩트이다.

*선분.* $0 \le m < 1$이라 하고 $a_i = \lfloor 2^i m \rfloor - 2\lfloor 2^{i-1} m \rfloor$로 두자. $z = 2^{i-1}m$이면 $2\lfloor z \rfloor \le 2z < 2\lfloor z \rfloor + 2$이므로 $\lfloor 2z \rfloor$는 $2\lfloor z \rfloor$이거나 $2\lfloor z \rfloor + 1$이고, $a_i$는 $0$이거나 $1$이다. $a_i 2^{-i} = 2^{-i}\lfloor 2^i m \rfloor - 2^{-(i-1)}\lfloor 2^{i-1} m \rfloor$이고 $\lfloor m \rfloor = 0$이므로 [[telescoping-sum|망원 합]]으로
$$
\sum_{i=1}^{N} \frac{a_i}{2^i} = \frac{\lfloor 2^N m \rfloor}{2^N}
$$
이다. 이 수와 $m$의 차는 $2^{-N}$보다 작으므로 $\sum_{i=1}^{\infty} a_i 2^{-i} = m$이다. $m = 1$이면 모든 $i$에서 $a_i = 1$로 두면 된다. 어느 경우에나 $c = -\sum_{i=1}^{\infty} \tau_i a_i 2^{-i}$로 두면 $0 \le t \le 1$인 모든 $t$에서
$$
\begin{aligned}
y(a, t) &= t\sum_{i=1}^{\infty} \frac{a_i}{2^i} - \sum_{i=1}^{\infty} \frac{\tau_i a_i}{2^i} \\
&= mt + c
\end{aligned}
$$
이고, $(t, mt + c) \in B$이다.

**2의 증명.** $n$을 자연수라 하고 $0 \le j \le n$인 정수 $j$를 고정하자. $H_j = \left[\frac{j}{n} - \frac{1}{2n}, \frac{j}{n} + \frac{1}{2n}\right]$, $p = L_n + jn$,
$$
r = \frac{1}{2^p}\left(\frac{1}{2n} + \frac{1}{2^n}\right)
$$
로 둔다. $p < i \le p + n$이면 $\tau_i = \frac{j}{n}$이다.

*띠 안의 $B$.* $t \in H_j \cap [0, 1]$이고 $a$의 항이 모두 $0$이나 $1$이라 하자. $p < i \le p + n$이면 $|t - \tau_i| \le \frac{1}{2n}$이므로
$$
\begin{aligned}
&\Bigl| \sum_{i=p+1}^{\infty} \frac{(t - \tau_i)\,a_i}{2^i} \Bigr| \\
&\quad \le \frac{1}{2n} \sum_{i=p+1}^{p+n} \frac{1}{2^i} + \sum_{i=p+n+1}^{\infty} \frac{1}{2^i} \\
&\quad \le \frac{1}{2n} \cdot \frac{1}{2^p} + \frac{1}{2^{p+n}} = r
\end{aligned}
$$
이다. 길이 $p$이고 항이 $0$이나 $1$인 열 $v = (v_1, \dots, v_p)$에 대하여 $\ell_v(t) = \sum_{i=1}^{p} (t - \tau_i) v_i 2^{-i}$로 쓰면($p = 0$이면 빈 열 하나뿐이고 $\ell_v = 0$이다), 처음 $p$항이 $v$인 모든 $a$에서
$$
|y(a, t) - \ell_v(t)| \le r
$$
이다. $\ell_v$는 기울기가 $\sum_{i=1}^{p} v_i 2^{-i}$인 일차함수이고, 이 기울기는 $0$ 이상 $1$ 미만이다. $v$는 모두 $2^p$개이다.

*상자로 덮기.* $\frac{1}{nN} \le 2r$인 자연수 $N$을 잡고 $H_j$를 길이 $\frac{1}{nN}$인 닫힌구간 $N$개로 나눈다. 그 하나를 $[g, g + \frac{1}{nN}]$이라 하자. 여기서 $\ell_v(g) \le \ell_v(t) \le \ell_v(g) + \frac{1}{nN}$이므로, 이 구간과 $[0, 1]$에 함께 드는 $t$와 처음 $p$항이 $v$인 $a$에 대하여 점 $(t, y(a, t))$는 닫힌 상자
$$
\begin{aligned}
&\Bigl[g,\ g + \frac{1}{nN}\Bigr] \\
&\ \times \Bigl[\ell_v(g) - r,\ \ell_v(g) + \frac{1}{nN} + r\Bigr]
\end{aligned}
$$
에 든다. 이 상자의 부피는 $\frac{1}{nN}\bigl(2r + \frac{1}{nN}\bigr) \le \frac{4r}{nN}$이다. $v$가 $2^p$가지이고 구간이 $N$개이므로, 첫 좌표가 $H_j$에 드는 $B$의 점은 부피의 합이
$$
2^p \cdot N \cdot \frac{4r}{nN} = \frac{2}{n}\left(\frac{1}{n} + \frac{1}{2^{n-1}}\right)
$$
이하인 유한 개의 닫힌 상자로 덮인다.

*모든 띠.* $0 \le t \le 1$이면 $j = \left\lfloor nt + \frac{1}{2} \right\rfloor$는 $0 \le j \le n$인 정수이고 $j \le nt + \frac{1}{2} < j + 1$에서 $\left|t - \frac{j}{n}\right| \le \frac{1}{2n}$이다. 곧 $H_0, \dots, H_n$은 $[0, 1]$을 덮는다. 따라서 $B$는 부피의 합이
$$
\begin{aligned}
&(n + 1) \cdot \frac{2}{n}\left(\frac{1}{n} + \frac{1}{2^{n-1}}\right) \\
&\qquad \le 4\left(\frac{1}{n} + \frac{1}{2^{n-1}}\right)
\end{aligned}
$$
이하인 유한 개의 닫힌 상자로 덮인다. $n$은 아무 자연수여도 되고 오른쪽은 $n$이 크면 어떤 양수보다도 작으므로, $B$는 부피가 $0$이다. [[jordan-measurable-set|조르당 가측 집합과 부피]]의 (3)에 의해 이것은 $B$가 조르당 가측이고 $\operatorname{vol}(B) = 0$이라는 말과 같다.

**3의 증명.** $(x, y)$를 $(x, y)$, $(y, x)$, $(-x, y)$, $(-y, x)$로 보내는 네 함수 $\mathbb{R}^2 \to \mathbb{R}^2$를 $g_1, \dots, g_4$라 하면 $K = g_1(B) \cup \dots \cup g_4(B)$이다. 네 함수는 성분을 바꾸거나 부호를 바꾸므로 두 점의 거리를 바꾸지 않고, 모든 $q, w \in \mathbb{R}^2$와 실수 $t$에서 $g_i(q + tw) = g_i(q) + t g_i(w)$이다. 또 닫힌 상자를 부피가 같은 닫힌 상자로 보낸다.

*콤팩트와 부피.* $g_i$는 거리를 바꾸지 않으므로 연속이고 $g_i(B)$는 콤팩트이다. [[compact-space]]의 (6)에 의해 $K$는 콤팩트이다. $B$의 유한 상자 덮개를 $g_i$로 옮기면 부피의 합이 같은 $g_i(B)$의 유한 상자 덮개이므로 $g_i(B)$는 부피가 $0$이고, [[set-of-content-zero]]의 (2)의 (ii)에 의해 $K$도 부피가 $0$이다.

*방향.* $w = (w_1, w_2)$가 $0 \le w_2 \le w_1$인 단위벡터라 하자. $w_1 > 0$이고 $w_1 \le 1$이다. $m = \frac{w_2}{w_1}$은 $0 \le m \le 1$이므로 (1)의 $c$가 있다. $q = (0, c)$로 두면 $0 \le t \le 1$에서
$$
q + tw = (tw_1,\ m \cdot tw_1 + c)
$$
이고 $0 \le tw_1 \le 1$이므로 $q + tw \in B$이다. 따라서 $g_i(q) + t g_i(w) \in K$이다.

$u = (u_1, u_2)$가 단위벡터라 하자. $u_2 \ge 0$이면 $w_1 = \max\{|u_1|, u_2\}$, $w_2 = \min\{|u_1|, u_2\}$로 둔 $w$는 $0 \le w_2 \le w_1$인 단위벡터이고, $u$는 $(w_1, w_2)$, $(w_2, w_1)$, $(-w_1, w_2)$, $(-w_2, w_1)$ 가운데 하나이므로 어떤 $i$에서 $u = g_i(w)$이다. 앞 문단에 의해 $g_i(q)$가 $u$에 대한 점이다. $u_2 < 0$이면 $-u$에 대한 점 $q'$을 잡고 $q'' = q' - u$로 두자. $0 \le t \le 1$에서 $q'' + tu = q' + (1 - t)(-u) \in K$이므로 $q''$이 $u$에 대한 점이다. 그러므로 $K$는 가케야 집합이고, 부피가 $0$이므로 베시코비치 집합이다.
:::

## 예시와 반례

:::example[띠에서 넓이가 줄어드는 모습]
$n = 2$, $j = 1$이면 $L_2 = 2$이므로 $p = 2 + 2 = 4$이고 $\tau_5 = \tau_6 = \frac{1}{2}$입니다. 띠 $H_1 = \left[\frac{1}{4}, \frac{3}{4}\right]$에서 $r = \frac{1}{16}\left(\frac{1}{4} + \frac{1}{4}\right) = \frac{1}{32}$이라, 이 띠의 $B$는 폭 $\frac{1}{2}$, 높이 $2r = \frac{1}{16}$인 평행사변형 $16$개에 들고 넓이의 합은 $\frac{1}{2}$입니다. 아직 별로 작지 않습니다.

일반적으로 띠 $n + 1$개의 평행사변형의 넓이를 모두 더하면 $\frac{n + 1}{n}\left(\frac{1}{n} + 2^{1-n}\right)$입니다. $n = 2$이면 $1.5$, $n = 10$이면 약 $0.112$, $n = 20$이면 약 $0.053$입니다. 줄기는 하지만 $\frac{1}{n}$쯤으로 천천히 줍니다.
:::

:::example[넓이가 있는 가케야 집합]
반지름이 $\frac{1}{2}$인 닫힌 원판은 가케야 집합입니다. 중심을 지나는 지름이 모든 방향의 길이 $1$인 선분이기 때문입니다. 이 집합은 비퇴화 닫힌 상자를 포함하므로 부피가 $0$이 아니고, 베시코비치 집합이 아닙니다.
:::

:::counterexample[만나는 자리를 한곳에 모으면 넓이가 남는다]
모든 $i$에서 $\tau_i = 0$으로 두면 $y(a, t) = mt$이고, 선분은 모두 $(0, 0)$에서 만납니다. 이때 $B$는 꼭짓점이 $(0, 0)$, $(1, 0)$, $(1, 1)$인 삼각형 전체이고 넓이가 $\frac{1}{2}$입니다. $t = 0$ 가까이에서는 선분이 잘 겹치지만 $t = 1$ 가까이에서는 다 펼쳐집니다. $\tau_i$가 $[0, 1]$의 모든 곳을 되풀이해 찾아가야 하는 까닭입니다.
:::

## 확인 질문

:::check[베시코비치 집합의 내부는 공집합인가?]
그렇습니다. 부피가 $0$인 집합은 비퇴화 닫힌 상자를 부분집합으로 갖지 않으므로([[set-of-content-zero]]의 (5)) 내부가 공집합입니다. 모든 방향의 선분을 품으면서도 아주 작은 원판 하나 품지 못합니다.
:::

:::check[$\frac{j}{n}$을 $n$번이 아니라 한 번씩만 늘어놓으면 (2)의 증명은 어디에서 막히는가?]
한 번만 놓으면 $p$ 다음의 한 자리만 띠 안에서 힘을 쓰지 못하고, 그 뒤의 자리들은 $2^{-p-1}$까지 움직일 수 있습니다. $r$는 $2^{-p}\left(\frac{1}{4n} + \frac{1}{2}\right)$이 되고, 띠 하나의 평행사변형의 넓이의 합 $2^p \cdot \frac{1}{n} \cdot 2r$은 $\frac{1}{n}$보다 큽니다. 띠 $n + 1$개를 더하면 $1$보다 커서 $n$을 키워도 어림이 $0$으로 가지 않습니다.
:::
