---
title: 자원을 나누는 경쟁의 배제 원리
title_en: Competitive Exclusion with Shared Resources
aliases: [경쟁 배제 원리, 볼테라의 배제 원리, competitive exclusion principle, Volterra exclusion principle]
kind: theorem
field: mathematical-biology
msc: ["92D25", "34D05"]
level: undergrad
proof: full
summary: "종의 수보다 적은 개수의 자원에 성장률이 일차식으로 기대는 방정식에서, 로그의 일차결합이 시간에 대하여 정확히 일차식임을 보인다. 그 기울기가 0 이 아니면 유계인 해에서 가장 적은 종의 수가 0 으로 가며, 모든 종이 함께 있는 평형점도 없다."
requires: [set, subset, real-number-arithmetic, real-order-axioms, order-properties-of-reals, absolute-value, derivative-and-monotonicity, limit-at-infinity, natural-logarithm, exponential-function, laws-of-logarithm, finite-sum-of-vectors, linear-map, rank-and-nullity, dimension, independent-and-spanning-bounds, rank-nullity-theorem, continuity-of-maps-into-rn, open-set-in-metric-space, rules-for-k-times-continuously-differentiable-maps, continuously-differentiable-maps-are-locally-lipschitz, heine-borel-in-rn, equilibrium-and-stability, flow-of-an-autonomous-system, population-equation-in-product-form, competitive-lotka-volterra-classification]
sources:
  - ref: hong-pego-lotka-volterra
    loc: "1절 Introduction 둘째 문단 (p.2)"
    checked: original
    note: "볼테라가 1928년에 한 공통 자원을 쓰는 두 종이 안정하게 공존할 수 없음을 보였고 그것이 경쟁 배제 원리의 발전에 큰 영향을 주었다고 배경으로 소개한다. 이 항목의 진술과 증명은 이 사이트가 썼다. 출처가 말하는 안정한 공존 대신 (2), (3), (4)의 문장으로 적었다."
  - ref: hofbauer-schreiber-invasion-graphs
    loc: "4.3절 첫 문단과 식 (5) (pp.10–11)"
    checked: original
    note: "자원이 하나일 때 대체로 손익분기점이 가장 낮은 종이 나머지를 밀어낸다는 알려진 결과를 말하고, 자원의 유입이 시간에 따라 변하면 세 종이 함께 있을 수 있다고 한다. (4)의 조건에 나오는 비는 이 손익분기점에 해당한다. 이 항목의 성장률은 시간에 직접 기대지 않고 자원의 일차식이다."
status: reviewed
review_note: "2027-01-01 자기 검토. 작성자가 경계에서 거짓이던 설명 문장과 빠진 유계 가정, 출처 메모 한 문장을 고쳤다. 지휘자가 진술·증명과 예시의 값을 확인했다."
updated: 2027-01-01
added: 2027-01-01
---

:::statement
$m$, $n$은 $m < n$인 자연수이고 $U$는 $\mathbb{R}^n$의 열린집합이다. $j \in \{1, \dots, m\}$마다 연속함수 $R_j : U \to \mathbb{R}$가 있고, $i \in \{1, \dots, n\}$, $j \in \{1, \dots, m\}$에 대하여 실수 $b_{ij}$와 $d_i$가 정해져 있다고 하자. $x \in U$에서
$$
\begin{aligned}
&g_i(x) = b_{i1}R_1(x) + \cdots \\
&\qquad + b_{im}R_m(x) - d_i, \\
&f_i(x) = x_i\,g_i(x)
\end{aligned}
$$
라 하고, $f = (f_1, \dots, f_n)$이 [[equilibrium-and-stability|평형점과 점근 안정]]의 가정을 만족한다고 하자. 최대 해 $\varphi_x : I_x \to \mathbb{R}^n$과 평형점은 그 항목의 것이고, $x' = f(x)$는 [[population-equation-in-product-form|성장률이 곱해진 방정식]]이다. $R_j(x)$는 종의 수가 $x$일 때 쓸 수 있는 $j$번째 자원의 양, $b_{ij}$는 $i$번째 종의 한 개체가 그 자원 한 단위에서 얻는 성장, $d_i$는 자원이 없을 때의 감소로 읽는다. $\ln$은 [[natural-logarithm|자연로그]]이다. $x \in U$이고 모든 $i$에서 $0 < x_i$라 하며, $\varphi_x(t)$의 $i$번째 성분을 $u_i(t)$로 쓴다. 이 성분은 모두 양수이다. 다음이 성립한다.

1. (로그의 일차결합) 모든 $j \in \{1, \dots, m\}$에서
   $$
   c_1b_{1j} + \cdots + c_nb_{nj} = 0
   $$
   이고 모두 $0$은 아닌 실수 $c_1, \dots, c_n$이 있다. 그런 $c_1, \dots, c_n$마다 $\alpha = c_1d_1 + \cdots + c_nd_n$이라 하면, 모든 $t \in I_x$에서
   $$
   \begin{aligned}
   &c_1\ln u_1(t) + \cdots + c_n\ln u_n(t) \\
   &\quad = c_1\ln x_1 + \cdots \\
   &\qquad + c_n\ln x_n - \alpha t
   \end{aligned}
   $$
   이다.
2. (배제) (1)의 $c_1, \dots, c_n$ 가운데 $\alpha \ne 0$인 것이 있다고 하고, $c = |c_1| + \cdots + |c_n|$이라 하자.
   - (i) $t_1$, $t_2 \in I_x$, $t_1 < t_2$이고 양수 $\delta \le \beta$가 있어 모든 $i$에서 $u_i(t_1)$과 $u_i(t_2)$가 $\delta$ 이상 $\beta$ 이하이면
     $$
     |\alpha|(t_2 - t_1) \le c\ln\frac{\beta}{\delta}
     $$
     이다.
   - (ii) $0 \le t$인 모든 실수 $t$가 $I_x$에 들고, 실수 $\beta$가 있어 그 모든 $t$와 모든 $i$에서 $u_i(t) \le \beta$라 하자. 그러면 모든 양수 $\varepsilon$에 대하여 실수 $T$가 있어, $T < t$인 모든 실수 $t$마다 $u_i(t) < \varepsilon$인 $i$가 있다. $i$는 $t$마다 달라도 된다.
3. (함께 있는 평형점) 모든 좌표가 양수인 평형점이 $U$에 있으면, (1)의 모든 $c_1, \dots, c_n$에서 $\alpha = 0$이다.
4. (자원이 하나일 때) $m = 1$이고 $b_i = b_{i1}$이라 하자. $i \ne k$이고 $b_i$와 $b_k$가 양수이며
   $$
   \frac{d_k}{b_k} < \frac{d_i}{b_i}
   $$
   라 하자. $0 \le t$인 모든 실수 $t$가 $I_x$에 들고, 그 $t$에서 $u_k(t)$의 값이 위로 유계이면, $u_i(t)$는 $t$가 $\infty$로 갈 때 $0$으로 수렴한다.
:::

:::english
Let $m$, $n$ be natural numbers with $m < n$ and let $U$ be an open set in $\mathbb{R}^n$. Suppose that for each $j \in \{1, \dots, m\}$ there is a continuous function $R_j : U \to \mathbb{R}$, and that for each $i \in \{1, \dots, n\}$ and $j \in \{1, \dots, m\}$ there are real numbers $b_{ij}$ and $d_i$. For $x \in U$ put
$$
\begin{aligned}
&g_i(x) = b_{i1}R_1(x) + \cdots \\
&\qquad + b_{im}R_m(x) - d_i, \\
&f_i(x) = x_i\,g_i(x),
\end{aligned}
$$
and suppose that $f = (f_1, \dots, f_n)$ satisfies the hypothesis of the entry on equilibrium points and asymptotic stability. The maximal solution $\varphi_x : I_x \to \mathbb{R}^n$ and equilibrium points are those of that entry, and $x' = f(x)$ is a population equation in product form. We read $R_j(x)$ as the amount of the $j$-th resource available when the numbers of the species are $x$, $b_{ij}$ as the growth that one individual of the $i$-th species gains from one unit of that resource, and $d_i$ as the decline without resources. $\ln$ is the natural logarithm. Let $x \in U$ with $0 < x_i$ for every $i$, and write $u_i(t)$ for the $i$-th component of $\varphi_x(t)$. These components are all positive. The following hold.

1. (A linear combination of logarithms) There are real numbers $c_1, \dots, c_n$, not all $0$, such that for every $j \in \{1, \dots, m\}$
   $$
   c_1b_{1j} + \cdots + c_nb_{nj} = 0.
   $$
   For any such $c_1, \dots, c_n$, if $\alpha = c_1d_1 + \cdots + c_nd_n$, then for every $t \in I_x$
   $$
   \begin{aligned}
   &c_1\ln u_1(t) + \cdots + c_n\ln u_n(t) \\
   &\quad = c_1\ln x_1 + \cdots \\
   &\qquad + c_n\ln x_n - \alpha t.
   \end{aligned}
   $$
2. (Exclusion) Suppose that among the $c_1, \dots, c_n$ of (1) there is a choice with $\alpha \ne 0$, and put $c = |c_1| + \cdots + |c_n|$.
   - (i) If $t_1$, $t_2 \in I_x$, $t_1 < t_2$, and there are positive numbers $\delta \le \beta$ such that for every $i$ both $u_i(t_1)$ and $u_i(t_2)$ are at least $\delta$ and at most $\beta$, then
     $$
     |\alpha|(t_2 - t_1) \le c\ln\frac{\beta}{\delta}.
     $$
   - (ii) Suppose that every real $t$ with $0 \le t$ belongs to $I_x$ and that there is a real $\beta$ with $u_i(t) \le \beta$ for all those $t$ and every $i$. Then for every positive $\varepsilon$ there is a real $T$ such that for every real $t$ with $T < t$ there is an $i$ with $u_i(t) < \varepsilon$. The index $i$ may differ from one $t$ to another.
3. (Equilibrium points with all species) If $U$ contains an equilibrium point all of whose coordinates are positive, then $\alpha = 0$ for every choice of $c_1, \dots, c_n$ in (1).
4. (A single resource) Let $m = 1$ and $b_i = b_{i1}$. Suppose that $i \ne k$, that $b_i$ and $b_k$ are positive, and that
   $$
   \frac{d_k}{b_k} < \frac{d_i}{b_i}.
   $$
   If every real $t$ with $0 \le t$ belongs to $I_x$ and the values $u_k(t)$ for those $t$ are bounded above, then $u_i(t)$ converges to $0$ as $t$ tends to $\infty$.
:::

## 직관

종마다 로그를 취하면 $\ln u_i$의 변화율은 한 개체당 성장률이고, 성장률은 자원의 양 $R_1, \dots, R_m$의 일차식입니다. 자원의 양은 시간에 따라 복잡하게 변할 수 있습니다. 그런데 종이 자원보다 많으면, 종들의 성장률에 알맞은 수를 곱해 더해서 자원의 양을 모두 지울 수 있습니다. 미지수 $c_1, \dots, c_n$이 식의 개수 $m$보다 많기 때문입니다. 자원을 지우고 남는 것은 상수 $-\alpha$뿐입니다.

그래서 로그의 그 일차결합은 해가 어떻게 움직이든 시간의 일차함수입니다. $\alpha$가 $0$이 아니면 이 값은 끝없이 커지거나 작아집니다. 모든 종의 수가 두 양수 사이에 머물면 로그도 유계이므로 그럴 수 없습니다. 수가 위로 유계라면, 남는 길은 어떤 종의 수가 $0$에 가까워지는 것뿐입니다.

결론이 말하는 것은 "가장 적은 종의 수가 $0$으로 간다"는 것이고, 어느 종이 그렇게 되는지는 (2)가 정하지 않습니다. 자원이 하나이면 두 종씩 견줄 수 있어 더 많이 알 수 있습니다. $R_1$의 값이 $d_i/b_i$일 때 $i$번째 종의 성장률이 $0$입니다. 이 값이 작은 종일수록 적은 자원으로 버팁니다. (4)는 더 적은 자원으로 버티는 종의 수가 위로 유계이면 다른 종의 수가 $0$으로 간다는 말입니다.

이것은 위의 꼴을 가진 방정식에 대한 정리입니다. 성장률이 자원의 일차식이라는 것, 자원이 종의 수만으로 정해진다는 것이 모두 가정입니다.

## 증명

:::idea
$c_1, \dots, c_n$은 $\mathbb{R}^n$에서 $\mathbb{R}^m$으로 가는 선형사상의 핵에서 찾는다. 로그의 변화율이 성장률이라는 식을 $c_i$배 해서 더하면 자원이 모두 지워진다.
:::

:::hint
$m < n$일 때 $\mathbb{R}^n$에서 $\mathbb{R}^m$으로 가는 선형사상의 핵의 차원은 얼마 이상인가?
:::

:::hint
(4)에서 두 종만 쓰는 $c_1, \dots, c_n$을 만들어 보라. $c_ib_i + c_kb_k = 0$이면 된다.
:::

:::proof
$i$번째 식의 성장률이 $g_i$이므로, [[population-equation-in-product-form|성장률이 곱해진 방정식]]의 (1)에 의해 $u_i$는 모두 양수이고, 그 (2)의 (i)에 의해 모든 $t \in I_x$에서
$$
\ln u_i(t) - \ln x_i = \int_0^t g_i(\varphi_x(s))\,ds
$$
이다. 이 식을 (가)라 하자.

**(1)** $c \in \mathbb{R}^n$에 대하여 $j$번째 성분이 $c_1b_{1j} + \cdots + c_nb_{nj}$인 $\mathbb{R}^m$의 벡터를 대응시키는 사상 $S : \mathbb{R}^n \to \mathbb{R}^m$은 선형사상이다. 그 상의 기저는 $\mathbb{R}^m$의 일차독립인 벡터의 열이므로 [[independent-and-spanning-bounds|일차독립인 열과 생성하는 열의 길이]]의 (1)에 의해 길이가 $m$ 이하이다. [[rank-nullity-theorem|차원 정리]]에 의해 $S$의 핵의 차원은 $n - m$ 이상이고, $m < n$이므로 $1$ 이상이다. 따라서 핵에 $0$이 아닌 벡터 $(c_1, \dots, c_n)$이 있다.

그런 $c_1, \dots, c_n$을 잡으면 모든 $y \in U$에서
$$
\begin{aligned}
&c_1g_1(y) + \cdots + c_ng_n(y) \\
&\quad = (c_1b_{11} + \cdots + c_nb_{n1})R_1(y) \\
&\qquad + \cdots \\
&\qquad + (c_1b_{1m} + \cdots + c_nb_{nm})R_m(y) \\
&\qquad - \alpha \\
&\quad = -\alpha
\end{aligned}
$$
이다. (가)에 $c_i$를 곱해 더하면 적분하는 함수가 상수 $-\alpha$가 되어 (1)의 식을 얻는다.

**(2)** (i) (1)의 식을 $t_1$과 $t_2$에서 쓰고 빼면
$$
\begin{aligned}
&-\alpha(t_2 - t_1) = c_1\ln\frac{u_1(t_2)}{u_1(t_1)} \\
&\qquad + \cdots + c_n\ln\frac{u_n(t_2)}{u_n(t_1)}
\end{aligned}
$$
이다. 모든 $i$에서 $\delta/\beta \le u_i(t_2)/u_i(t_1) \le \beta/\delta$이므로 각 로그의 절댓값은 $\ln(\beta/\delta)$ 이하이다.

(ii) $\varepsilon$이 양수라 하자. $x_1, \dots, x_n$과 $\varepsilon$ 가운데 가장 작은 것을 $\delta$라 하면 $0 < \delta \le x_1 \le \beta$이다. $T = c\,|\alpha|^{-1}\ln(\beta/\delta)$라 하면 $0 \le T$이다. $T < t$인 $t$에서 모든 $u_i(t)$가 $\varepsilon$ 이상이라 하자. 그러면 모든 $i$에서 $u_i(0) = x_i$와 $u_i(t)$는 $\delta$ 이상 $\beta$ 이하이므로, (i)을 $t_1 = 0$, $t_2 = t$로 쓰면 $|\alpha|t \le c\ln(\beta/\delta)$, 곧 $t \le T$이다. 모순이다.

**(3)** $q \in U$가 모든 좌표가 양수인 평형점이면 성장률이 곱해진 방정식의 (4)에 의해 모든 $i$에서 $g_i(q) = 0$이다. (1)의 증명의 식을 $y = q$에 쓰면 $0 = -\alpha$이다.

**(4)** $c_i = b_k$, $c_k = -b_i$로 두고 나머지를 $0$으로 두면 $c_ib_i + c_kb_k = 0$이고 $c_i \ne 0$이므로 (1)의 것이다. 이때 $\alpha = b_kd_i - b_id_k$이고, 가정의 부등식에 양수 $b_ib_k$를 곱하면 $0 < \alpha$이다. $0 \le t$에서 $u_k(t) \le \beta$인 양수 $\beta$를 잡으면 (1)에 의해
$$
\begin{aligned}
b_k\ln u_i(t) &= b_k\ln x_i - b_i\ln x_k \\
&\quad + b_i\ln u_k(t) - \alpha t \\
&\le b_k\ln x_i - b_i\ln x_k \\
&\quad + b_i\ln\beta - \alpha t
\end{aligned}
$$
이다. 오른쪽은 $t$가 커질 때 모든 실수보다 작아지고 $0 < b_k$이므로 $\ln u_i(t)$도 그렇다. 로그가 순증가이므로, 모든 양수 $\varepsilon$에 대하여 $t$가 충분히 크면 $\ln u_i(t) < \ln\varepsilon$, 곧 $0 < u_i(t) < \varepsilon$이다.
:::

## 예시와 반례

:::example[한 자원을 쓰는 두 종]
수는 계산을 보이려고 만든 것입니다. $n = 2$, $m = 1$, $U = \mathbb{R}^2$이고 $R_1(x) = 3 - x_1 - x_2$, $b_1 = 2$, $b_2 = 3$, $d_1 = 1$, $d_2 = 2$라 합시다. 곧
$$
\begin{aligned}
x_1' &= x_1(2(3 - x_1 - x_2) - 1), \\
x_2' &= x_2(3(3 - x_1 - x_2) - 2)
\end{aligned}
$$
입니다. $c_1 = 3$, $c_2 = -2$이면 $3 \cdot 2 - 2 \cdot 3 = 0$이고 $\alpha = 3 \cdot 1 - 2 \cdot 2 = -1$이므로, $3\ln u_1(t) - 2\ln u_2(t)$는 정확히 $t$와 상수의 합입니다.

두 좌표가 양수인 해는 유계입니다. $u_i$가 $3$보다 큰 동안에는 $R_1$의 값이 음수이고 $u_i' < 0$이므로, $u_i(t)$는 $3$과 $x_i$ 가운데 큰 것을 넘지 못합니다. 그래서 해는 모든 $0 \le t$에서 있습니다. $d_1/b_1 = 1/2$이 $d_2/b_2 = 2/3$보다 작으므로 (4)에 의해 $u_2(t)$는 $0$으로 갑니다. 둘째 종이 같은 자원에서 더 많이 얻는데도($b_2 > b_1$) 수가 $0$으로 가는 쪽은 둘째 종입니다. 견주어야 하는 것은 $b_i$가 아니라 $d_i/b_i$입니다.
:::

:::counterexample[비가 같은 두 종]
$\alpha = 0$이면 배제가 일어나지 않을 수 있습니다. 위의 $R_1$에 $b_1 = b_2 = 1$, $d_1 = d_2 = 1$을 쓰면 두 성장률이 모두 $2 - x_1 - x_2$입니다. $x_1 + x_2 = 2$인 점은 모두 평형점이므로, 예를 들어 $(1, 1)$에서 출발한 해는 그 자리에 머뭅니다. 이때 $c_1 + c_2 = 0$이면 언제나 $\alpha = c_1 + c_2 = 0$입니다.
:::

:::counterexample[자원이 종만큼 있을 때]
$m < n$을 뺄 수 없습니다. $n = m = 2$이고 $R_1(x) = 1 - x_1 - ax_2$, $R_2(x) = 1 - x_2 - bx_1$, $b_{11} = b_{22} = 1$, $b_{12} = b_{21} = 0$, $d_1 = d_2 = 0$이라 합시다. 이것은 $\rho = 1$인 두 종의 경쟁 방정식입니다. $0 < a < 1$이고 $0 < b < 1$이면 [[competitive-lotka-volterra-classification|경쟁 모형의 네 가지 결말]]의 (4)에 의해 두 종이 함께 남습니다. 여기서 (1)의 조건을 만족하는 $c_1$, $c_2$는 $0$뿐입니다.
:::

:::counterexample[끝없이 늘어나는 해]
(2)의 (ii)에서 위로 유계라는 가정을 뺄 수 없습니다. $n = 2$, $m = 1$이고 $R_1$이 값이 $1$인 상수함수, $b_1 = 2$, $b_2 = 3$, $d_1 = d_2 = 1$이면 해는 $u_1(t) = x_1\exp(t)$, $u_2(t) = x_2\exp(2t)$입니다. $c_1 = 3$, $c_2 = -2$에서 $\alpha = 1$이지만 두 종 모두 늘어나기만 합니다.
:::

## 확인 질문

:::check[(2)의 (ii)는 어떤 종 하나가 사라진다는 뜻인가?]
그렇게 말하지 않습니다. 시각마다 가장 적은 종의 수가 $0$으로 간다는 뜻입니다. 가장 적은 종이 시각에 따라 바뀌는 해를 이 진술만으로는 제외할 수 없습니다. 또 수가 $0$으로 가더라도 어느 시각에도 $0$이 되지는 않습니다. 자원이 하나이고 (4)의 부등식이 성립하면 어느 종의 수가 $0$으로 가는지 말할 수 있습니다.
:::

:::check[종이 셋이고 자원이 하나이면 (1)의 $c_1, c_2, c_3$은 얼마나 많은가?]
핵의 차원이 $2$ 이상이므로 서로 비례하지 않는 것이 적어도 둘 있습니다. 그 가운데 하나라도 $\alpha \ne 0$이면 (2)를 쓸 수 있습니다. 세 종이 모두 있는 평형점이 있으려면 (3)에 의해 모든 선택에서 $\alpha = 0$이어야 합니다. $b_1$, $b_2$, $b_3$이 양수이면 이것은 세 비 $d_i/b_i$가 모두 같다는 뜻입니다.
:::
