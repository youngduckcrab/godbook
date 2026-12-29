---
title: 경로 추적법
title_en: The Path-Following Method
aliases: [경로 추적법, 내점법, path-following method, interior-point method]
kind: theorem
field: optimization
msc: ["90C51", "90C05", "90C25"]
level: undergrad
summary: 매개변수 t 를 일정한 비율로 키우면서 그때마다 뉴턴 걸음을 한 번씩만 걸으면 점들이 중심 경로 가까이에 머문다. 콤팩트 볼록집합에서 일차함수의 값을 최솟값과 ε 이하의 차이로 만드는 데 드는 걸음의 수는 √ν 와 ln(1/ε) 로 눌린다. 부등식 m 개의 로그 장벽에서는 ν = m 이다.
requires: [standard-inner-product, euclidean-metric-on-rn, central-path, convex-set, self-concordant-barrier, newton-decrement-and-quadratic-convergence, damped-newton-method, matrix, bland-rule, self-concordant-function, natural-logarithm]
proof: full
sources:
  - ref: bubeck-convex-optimization
    loc: "5.3.4 ν-self-concordant barriers, (5.12) p.326, 5.3.5 Path-following scheme, Theorem 5.6 과 증명 pp.326–327, 5.3.6 IPMs for LPs and SDPs pp.327–328"
    checked: original
    note: "(1)–(3)은 Theorem 5.6 의 방법을 따랐다. 출처의 상수 13 을 15 로 바꾸었다. 그 책이 인용하는 Theorem 5.4 의 가정(감소량 1/4 이하)이 그 자리의 어림에서 확인되지 않아 상수를 바꾸었다. 출처는 Theorem 5.6 앞에서 걸음 수를 O(√ν log(ν/(t₀ε))) 로 적는다. 걸음 수를 16√ν ln(2ν/(t₀ε)) 이라는 식으로 적은 것은 이 항목의 계산이다. 시작점을 얻는 방법은 출처와 다르다. 출처는 다른 중심 경로를 거꾸로 따라간다. 5.3.6 은 Rⁿ₊ 의 로그 장벽을 들어 선형계획에 쓰는 경우를 말한다. (5)는 다면체의 로그 장벽에 쓴 것이다."
  - ref: chewi-lectures-on-optimization
    loc: "13.3 Barrier calculus and applications, Linear programs 의 문단 p.136, 13.4 Convergence analysis, Main stage p.138, Lemma 13.16 뒤의 문단과 Preliminary stage p.139"
    checked: original
    note: "출처의 Main stage 는 t 를 (1 + c₀/√ν) 배로 키우고 c₀ ≤ 1/16 이면 충분하다고 적는다. (1)의 논법은 이것과 같다. p.139 는 걸음 수를 O(√ν log(ν/(εt₀))) 로 적고, p.136 은 로그 장벽을 쓴 선형계획의 계산량을 어림한다. (3)의 (ii)와 (5)에 해당하는 내용이다. (4)는 줄인 뉴턴 걸음으로 해석적 중심 가까이에 가서 t₀ 을 정하는 것이고, 이 항목에서 증명을 새로 적은 것이다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
$n$은 자연수이고 $\mathbb{R}^n$에는 [[standard-inner-product|표준내적]] $\langle \cdot, \cdot \rangle$과 [[euclidean-metric-on-rn|유클리드 거리]]를 준다. $K$, $F$, $\nu$, $c$, $F_t$, $m_*$는 [[central-path|중심 경로]]의 것이다. 곧 $K \subseteq \mathbb{R}^n$은 $\operatorname{Int} K \ne \emptyset$인 콤팩트 [[convex-set|볼록집합]], $F$는 $K$의 [[self-concordant-barrier|ν-자기일치 장벽]], $c \ne 0_{\mathbb{R}^n}$이고, $F_t(x) = t\langle c, x \rangle + F(x)$, $m_* = \min\{\langle c, y \rangle : y \in K\}$이다. 뉴턴 걸음 $\operatorname{step}$과 감소량 $\operatorname{dec}$은 [[newton-decrement-and-quadratic-convergence|뉴턴 감소량과 이차 수렴]]의 것이다. $\nu \ge 1$이다.
$$
\delta = \frac{1}{15\sqrt{\nu}}
$$
로 둔다.

1. (한 단계) $t > 0$, $x \in \operatorname{Int} K$, $\operatorname{dec}_{F_t}(x) \le \tfrac{1}{4}$이고 $t' = (1 + \delta)t$이면 $\operatorname{dec}_{F_{t'}}(x) \le \tfrac{1}{3}$이다. $x' = x + \operatorname{step}_{F_{t'}}(x)$는 $\operatorname{Int} K$의 점이고 $\operatorname{dec}_{F_{t'}}(x') \le \tfrac{1}{4}$이다.

$t_0 > 0$이고 $x_0 \in \operatorname{Int} K$가 $\operatorname{dec}_{F_{t_0}}(x_0) \le \tfrac{1}{4}$을 만족한다고 하자. $0$ 이상인 모든 정수 $k$에서
$$
\begin{aligned}
t_{k+1} &= (1 + \delta)t_k, \\
x_{k+1} &= x_k + \operatorname{step}_{F_{t_{k+1}}}(x_k)
\end{aligned}
$$
로 정한 점열 $(x_k)$를 $(t_0, x_0)$에서 시작하는 **경로 추적법**(path-following method)이라 한다. (1)에 의해 모든 $x_k$가 $\operatorname{Int} K$에 있으므로 점열이 정해진다.

2. (값의 어림) $0$ 이상인 모든 정수 $k$에서 $\operatorname{dec}_{F_{t_k}}(x_k) \le \tfrac{1}{4}$이고
   $$
   \langle c, x_k \rangle - m_* \le \frac{2\nu}{t_0}(1 + \delta)^{-k}
   $$
   이다.
3. (**걸음의 수**) $\varepsilon > 0$이라 하자.
   - (i) $t_0\varepsilon \ge 2\nu$이면 $0$ 이상인 모든 정수 $k$에서 $\langle c, x_k \rangle - m_* \le \varepsilon$이다.
   - (ii) $t_0\varepsilon < 2\nu$이면
     $$
     k \ge 16\sqrt{\nu}\,\ln\frac{2\nu}{t_0\varepsilon}
     $$
     인 모든 정수 $k$에서 $\langle c, x_k \rangle - m_* \le \varepsilon$이다. 오른쪽은 양수이다.
4. (시작점) $y \in \operatorname{Int} K$라 하고 $m_F$를 $F$의 최솟값, $M = \max\{\langle c, z \rangle : z \in K\} - m_*$라 하자. $M > 0$이다.
   - (i) $y$에서 시작하여 $F$에 [[damped-newton-method|걸음을 줄인 뉴턴 방법]]을 쓰면 $0 \le k \le 144(F(y) - m_F)$인 어떤 $k$번째 점 $x_0$에서 $\operatorname{dec}_F(x_0) \le \tfrac{1}{8}$이다.
   - (ii) $x_0 \in \operatorname{Int} K$이고 $\operatorname{dec}_F(x_0) \le \tfrac{1}{8}$이면, $a = \sqrt{\langle \operatorname{Hess} F(x_0)^{-1}c, c \rangle}$는 양수이고 $t_0 = \dfrac{1}{8a}$에 대하여 $\operatorname{dec}_{F_{t_0}}(x_0) \le \tfrac{1}{4}$이다. 또 $a \le \dfrac{M}{2}$이고 $t_0 \ge \dfrac{1}{4M}$이다.
   - (iii) (ii)의 $(t_0, x_0)$에서 시작하는 경로 추적법과 양수 $\varepsilon$에 대하여, $\varepsilon \ge 8\nu M$이면 $0$ 이상인 모든 정수 $k$에서, $\varepsilon < 8\nu M$이면 $k \ge 16\sqrt{\nu}\,\ln\dfrac{8\nu M}{\varepsilon}$인 모든 정수 $k$에서 $\langle c, x_k \rangle - m_* \le \varepsilon$이다.
5. (선형계획) $m$이 자연수이고 $A$가 $m \times n$ [[matrix|행렬]], $b \in \mathbb{R}^m$이며, $K = \{x \in \mathbb{R}^n : Ax \le b\}$가 콤팩트이고 $Ax \le b$의 모든 부등식을 $<$로 만족하는 점이 있으면, 그 로그 장벽을 $F$로 하여 (1)–(4)가 $\nu = m$으로 성립한다.
:::

:::english
Let $n$ be a natural number and give $\mathbb{R}^n$ the standard inner product $\langle \cdot, \cdot \rangle$ and the Euclidean metric. Let $K$, $F$, $\nu$, $c$, $F_t$, $m_*$ be as in the item on the central path. That is, $K \subseteq \mathbb{R}^n$ is a compact convex set with $\operatorname{Int} K \ne \emptyset$, $F$ is a $\nu$-self-concordant barrier of $K$, $c \ne 0_{\mathbb{R}^n}$, $F_t(x) = t\langle c, x \rangle + F(x)$ and $m_* = \min\{\langle c, y \rangle : y \in K\}$. $\operatorname{step}$ and $\operatorname{dec}$ are the Newton step and the Newton decrement. We have $\nu \ge 1$. Put
$$
\delta = \frac{1}{15\sqrt{\nu}}.
$$

1. (One stage) If $t > 0$, $x \in \operatorname{Int} K$, $\operatorname{dec}_{F_t}(x) \le \tfrac{1}{4}$ and $t' = (1 + \delta)t$, then $\operatorname{dec}_{F_{t'}}(x) \le \tfrac{1}{3}$. The point $x' = x + \operatorname{step}_{F_{t'}}(x)$ lies in $\operatorname{Int} K$ and $\operatorname{dec}_{F_{t'}}(x') \le \tfrac{1}{4}$.

Let $t_0 > 0$ and let $x_0 \in \operatorname{Int} K$ satisfy $\operatorname{dec}_{F_{t_0}}(x_0) \le \tfrac{1}{4}$. The sequence $(x_k)$ defined for all integers $k \ge 0$ by
$$
\begin{aligned}
t_{k+1} &= (1 + \delta)t_k, \\
x_{k+1} &= x_k + \operatorname{step}_{F_{t_{k+1}}}(x_k)
\end{aligned}
$$
is called the **path-following method** started at $(t_0, x_0)$. By (1) every $x_k$ lies in $\operatorname{Int} K$, so the sequence is defined.

2. (Estimate of the value) For all integers $k \ge 0$ we have $\operatorname{dec}_{F_{t_k}}(x_k) \le \tfrac{1}{4}$ and
   $$
   \langle c, x_k \rangle - m_* \le \frac{2\nu}{t_0}(1 + \delta)^{-k}.
   $$
3. (**Number of steps**) Let $\varepsilon > 0$.
   - (i) If $t_0\varepsilon \ge 2\nu$, then $\langle c, x_k \rangle - m_* \le \varepsilon$ for all integers $k \ge 0$.
   - (ii) If $t_0\varepsilon < 2\nu$, then $\langle c, x_k \rangle - m_* \le \varepsilon$ for all integers $k$ with
     $$
     k \ge 16\sqrt{\nu}\,\ln\frac{2\nu}{t_0\varepsilon}.
     $$
     The right-hand side is positive.
4. (Starting point) Let $y \in \operatorname{Int} K$, let $m_F$ be the minimum value of $F$ and $M = \max\{\langle c, z \rangle : z \in K\} - m_*$. Then $M > 0$.
   - (i) If the damped Newton method is applied to $F$ from $y$, then $\operatorname{dec}_F(x_0) \le \tfrac{1}{8}$ at its $k$-th point $x_0$ for some $k$ with $0 \le k \le 144(F(y) - m_F)$.
   - (ii) If $x_0 \in \operatorname{Int} K$ and $\operatorname{dec}_F(x_0) \le \tfrac{1}{8}$, then $a = \sqrt{\langle \operatorname{Hess} F(x_0)^{-1}c, c \rangle}$ is positive and $\operatorname{dec}_{F_{t_0}}(x_0) \le \tfrac{1}{4}$ for $t_0 = \dfrac{1}{8a}$. Moreover $a \le \dfrac{M}{2}$ and $t_0 \ge \dfrac{1}{4M}$.
   - (iii) For the path-following method started at the $(t_0, x_0)$ of (ii) and positive $\varepsilon$, we have $\langle c, x_k \rangle - m_* \le \varepsilon$ for all integers $k \ge 0$ if $\varepsilon \ge 8\nu M$, and for all integers $k \ge 16\sqrt{\nu}\,\ln\dfrac{8\nu M}{\varepsilon}$ if $\varepsilon < 8\nu M$.
5. (Linear programming) Let $m$ be a natural number, $A$ an $m \times n$ matrix and $b \in \mathbb{R}^m$, and suppose that $K = \{x \in \mathbb{R}^n : Ax \le b\}$ is compact and that some point satisfies every inequality of $Ax \le b$ with $<$. Then (1)–(4) hold with the logarithmic barrier of the system as $F$ and $\nu = m$.
:::

## 직관

중심 경로 위의 점 $x(t)$는 $t$가 클수록 좋은 답입니다. 그러면 처음부터 아주 큰 $t$를 잡고 $F_t$의 최소점을 뉴턴 방법으로 찾으면 되지 않을까요? 그러면 시작점의 감소량이 너무 커서 뉴턴 방법의 빠른 구간에 들지 못할 수 있습니다. 그래서 $t$를 조금씩 키웁니다. $t$를 조금 키우면 최소점도 조금만 옮겨 가고, 지금의 점은 새 최소점의 빠른 구간 안에 남아 있습니다. 뉴턴 걸음 한 번이면 다시 경로에 바짝 붙습니다.

숫자로 보면 이렇습니다. 감소량 $\tfrac{1}{4}$에서 시작합니다. $t$를 키우면 감소량이 $\tfrac{1}{3}$까지 커질 수 있습니다. 뉴턴 걸음 한 번이 이것을 $\left(\tfrac{1/3}{2/3}\right)^2 = \tfrac{1}{4}$로 되돌립니다. $\delta$는 이 셈이 꼭 맞도록 고른 것입니다.

얼마나 크게 키워도 되는지는 장벽의 매개변수가 정합니다. $\operatorname{grad} F$의 크기가 국소 노름으로 $\sqrt{\nu}$까지 될 수 있으므로 $t$를 $\delta$의 비율로 키우면 감소량이 $\delta\sqrt{\nu}$쯤 늘 수 있고, 그래서 $\delta$를 $1/\sqrt{\nu}$에 비례하게 잡습니다. $t$가 두 배가 되는 데 드는 걸음은 대략 $\sqrt{\nu}$에 비례합니다. 이것이 걸음 수에 $\sqrt{\nu}$가 나오는 까닭입니다. 정확도 $\varepsilon$은 로그 안에만 있습니다. $\varepsilon$을 $1/10$로 줄여도 (3)의 (ii)의 수는 $16\sqrt{\nu}\ln 10$만 늘어납니다.

걸음을 셀 때 한 걸음의 값도 생각해야 합니다. 뉴턴 걸음은 변수가 $n$개인 연립일차방정식을 푸는 일입니다. 이 항목이 재는 것은 걸음의 수뿐이고 산술 연산의 수가 아닙니다.

[[bland-rule|블랜드 규칙]]을 쓰는 심플렉스 방법과 견주어 봅시다. 그쪽의 정리는 가능한 기저 번호 집합의 개수, 따라서 $C(m, n)$ 이하의 단계로 끝난다고 말하고, 끝났을 때 얻는 것은 정확한 최적해입니다. 여기의 정리는 $\sqrt{m}$과 $\ln(1/\varepsilon)$으로 걸음 수를 누르고, 얻는 것은 값이 $\varepsilon$ 이내인 점입니다. 두 수는 모두 위쪽 어림이므로 실제로 어느 쪽이 빠른지를 말해 주지는 않습니다.

## 증명

:::idea
$\operatorname{grad} F_{t'} = (1 + \delta)\operatorname{grad} F_t - \delta\operatorname{grad} F$로 적으면 앞의 항은 감소량 $\tfrac{1}{4}$로, 뒤의 항은 장벽의 부등식으로 눌립니다. 그다음은 이차 수렴 한 번과, $t_k$가 등비수열이라는 것입니다.
:::

:::hint
국소 노름은 $t$에 따라 달라지지 않습니다. 그래서 $\operatorname{dec}_{F_{t'}}(x)$를 $\lVert h \rVert_x \le 1$인 $h$에 대한 $\langle \operatorname{grad} F_{t'}(x), h \rangle$의 최댓값으로 보면 두 항을 따로 누를 수 있습니다.
:::

:::hint
(4)의 (ii)에서는 $x_0$에서 $\pm\operatorname{Hess} F(x_0)^{-1}c$의 방향으로 국소 노름이 $1$보다 조금 작은 만큼 걸어 보세요. 자기일치 함수의 정의에 의해 두 점 모두 $K$에 있습니다.
:::

:::proof
"감소량 (n)", "경로 (n)"은 뉴턴 감소량과 이차 수렴, 중심 경로의 번호이다. $\nu \ge 1$은 자기일치 장벽의 (1)의 (iii)이다. $F_t$는 비퇴화 [[self-concordant-function|자기일치 함수]]이고 그 국소 노름은 $t$에 따라 달라지지 않는다. 이것을 $\lVert \cdot \rVert_x$로 쓴다.

**(1).** $\operatorname{grad} F_t(x) = tc + \operatorname{grad} F(x)$이므로
$$
\begin{aligned}
\operatorname{grad} F_{t'}(x) &= (1 + \delta)\operatorname{grad} F_t(x) \\
&\quad - \delta\operatorname{grad} F(x)
\end{aligned}
$$
이다. $\lVert h \rVert_x \le 1$이면 감소량 (1)의 (ii)와 자기일치 장벽의 정의에 의해
$$
\begin{aligned}
&\langle \operatorname{grad} F_{t'}(x), h \rangle \\
&\quad \le \frac{1 + \delta}{4} + \delta\sqrt{\nu} \\
&\quad \le \frac{1}{4}\cdot\frac{16}{15} + \frac{1}{15} = \frac{1}{3}
\end{aligned}
$$
이다. $\nu \ge 1$이므로 $\delta \le \tfrac{1}{15}$인 것을 썼다. 다시 감소량 (1)의 (ii)에 의해 $\operatorname{dec}_{F_{t'}}(x) \le \tfrac{1}{3}$이다. 감소량 (2)에 의해 $x' \in \operatorname{Int} K$이고, $\lambda(1 - \lambda)^{-1}$은 $0 \le \lambda < 1$에서 증가하므로 $\operatorname{dec}_{F_{t'}}(x') \le \left(\tfrac{1/3}{2/3}\right)^2 = \tfrac{1}{4}$이다.

**(2).** 감소량의 부등식은 (1)과 $k$에 대한 귀납법에서 나온다. $t_k = (1 + \delta)^kt_0$이므로 경로 (3)에 의해 $\langle c, x_k \rangle - m_* \le 2\nu t_k^{-1}$이 (2)의 부등식이다.

**(3).** (i)은 (2)에서 $(1 + \delta)^{-k} \le 1$인 것이다. (ii)를 보이자. $L = \ln\dfrac{2\nu}{t_0\varepsilon} > 0$이다. [[natural-logarithm|자연로그]]의 (6)에 의해
$$
\begin{aligned}
\ln(1 + \delta) &\ge 1 - \frac{1}{1 + \delta} = \frac{1}{15\sqrt{\nu} + 1} \\
&\ge \frac{1}{16\sqrt{\nu}}
\end{aligned}
$$
이다. 따라서 $k \ge 16\sqrt{\nu}\,L$이면 $k\ln(1 + \delta) \ge L$이고 $(1 + \delta)^k \ge 2\nu(t_0\varepsilon)^{-1}$이다. (2)의 오른쪽은 $\varepsilon$ 이하이다.

**(4)의 (i).** $K$가 유계이므로 자기일치 장벽의 (4)에 의해 $F$는 최솟값 $m_F$를 갖는다. 걸음을 줄인 뉴턴 방법의 (2)를 $m_F$에 쓴다.

**(4)의 (ii).** $u = \operatorname{Hess} F(x_0)^{-1}c$로 두자. $c \ne 0_{\mathbb{R}^n}$이므로 $u \ne 0_{\mathbb{R}^n}$이고 $a^2 = \langle u, c \rangle = \langle u, \operatorname{Hess} F(x_0)u \rangle = \lVert u \rVert_{x_0}^2 > 0$이다. 자기일치 함수의 (1)의 (i)에 의해 $|\langle c, h \rangle| = |\langle \operatorname{Hess} F(x_0)u, h \rangle| \le a\lVert h \rVert_{x_0}$이다. 따라서 $\lVert h \rVert_{x_0} \le 1$이면
$$
\begin{aligned}
&\langle t_0c + \operatorname{grad} F(x_0), h \rangle \\
&\quad \le t_0a + \operatorname{dec}_F(x_0) \le \frac{1}{8} + \frac{1}{8} = \frac{1}{4}
\end{aligned}
$$
이고, 감소량 (1)의 (ii)에 의해 $\operatorname{dec}_{F_{t_0}}(x_0) \le \tfrac{1}{4}$이다.

$0 < \theta < 1$이면 $\theta a^{-1}u$의 국소 노름은 $\theta < 1$이므로, 자기일치 함수의 정의의 (a)에 의해 $x_0 + \theta a^{-1}u$와 $x_0 - \theta a^{-1}u$는 $\operatorname{Int} K$의 점이다. 두 점에서의 $\langle c, \cdot \rangle$의 값의 차이는 $2\theta a^{-1}\langle c, u \rangle = 2\theta a$이므로 $2\theta a \le M$이다. $\theta$는 $1$에 얼마든지 가까우므로 $2a \le M$이다. 따라서 $M > 0$이고 $t_0 = (8a)^{-1} \ge (4M)^{-1}$이다. $\operatorname{dec}_F(x_0) \le \tfrac{1}{8}$인 $x_0$이 (i)에 의해 있으므로 $M > 0$은 늘 성립한다.

**(4)의 (iii).** $t_0 \ge (4M)^{-1}$이므로 $2\nu(t_0\varepsilon)^{-1} \le 8\nu M\varepsilon^{-1}$이다. $\varepsilon \ge 8\nu M$이면 $t_0\varepsilon \ge 2\nu$이므로 (3)의 (i)이다. $\varepsilon < 8\nu M$일 때, $t_0\varepsilon \ge 2\nu$이면 (3)의 (i)에 의해, $t_0\varepsilon < 2\nu$이면 $\ln$이 증가하므로 (3)의 (ii)에 의해 성립한다.

**(5).** 경로 (5)의 증명에서 보인 대로 로그 장벽은 $K$의 $m$-자기일치 장벽이다. 이는 $K$가 유계일 때 자기일치 함수의 (2)의 (ii)와 (5), 자기일치 장벽의 (3)의 (ii)에서 나온다.
:::

## 예시와 반례

:::example[구간에서 세어 보기]
$K = [0, 1]$, $c = 1$, $F(x) = -\ln x - \ln(1 - x)$이면 $\nu = 2$, $M = 1$입니다. 해석적 중심 $x_0 = \tfrac{1}{2}$에서 시작합시다. $\operatorname{dec}_F(x_0) = 0$이고 $F''(\tfrac{1}{2}) = 8$이므로 $a = 1/\sqrt{8}$, $t_0 = \sqrt{8}/8 \approx 0.354$입니다. $\varepsilon = 0.001$로 두면 (3)의 (ii)의 수는 약 $211.2$이므로 $212$걸음이면 충분하다는 것이 정리의 말입니다. 실제로 계산해 보면 $x_k \le 0.001$이 처음 되는 것은 $k = 173$입니다.
:::

:::example[두 위쪽 어림]
변수가 $20$개, 부등식이 $40$개인 콤팩트한 다면체를 생각합시다. 블랜드 규칙의 정리가 주는 위쪽 어림은 $C(40, 20) = 137846528820$입니다. 경로 추적법에서 $M = 1$, $\varepsilon = 10^{-6}$이면 (4)의 (iii)의 수 $16\sqrt{40}\,\ln(3.2 \times 10^8)$은 약 $1982$입니다. 앞의 것은 정확한 최적해까지, 뒤의 것은 값의 차이가 $10^{-6}$ 이하인 점까지의 어림이고, 뒤의 것에는 시작점을 찾는 걸음이 들어 있지 않습니다.
:::

:::counterexample[너무 크게 키우면]
앞의 구간의 예에서 $t$를 한 번에 $4$로 올려 봅시다. $x = \tfrac{1}{2}$에서 $F_4'(x) = 4$, $F_4''(x) = 8$이므로 뉴턴 걸음은 $-\tfrac{1}{2}$이고, 다음 점은 $0$입니다. 이 점은 구간의 끝이어서 $F$의 정의역에 없습니다. 감소량은 $4/\sqrt{8} = \sqrt{2}$로 $1$보다 큽니다.
:::

## 확인 질문

:::check[정확도를 더 높이기]
$\nu = 100$일 때, $\varepsilon$을 $1/10$로 줄이면 (3)의 (ii)의 수는 얼마나 늘어납니까?

---

$16\sqrt{100}\,\ln 10 = 160\ln 10$만큼 늘어나고, 이것은 약 $368.4$입니다. 처음의 $\varepsilon$이 얼마였는지는 상관없습니다.
:::

:::check[부등식을 네 배로]
로그 장벽에서 부등식의 수 $m$이 네 배가 되면 $t$를 키우는 비율 $\delta$와 $t$가 두 배가 될 때까지의 걸음 수는 어떻게 달라집니까?

---

$\delta = 1/(15\sqrt{m})$이므로 절반이 됩니다. $t$가 두 배가 되려면 $(1 + \delta)^k \ge 2$여야 하므로 $k$는 $\ln 2/\ln(1 + \delta)$ 이상이고, 이 수는 대략 두 배가 됩니다.
:::
