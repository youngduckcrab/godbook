---
title: 시각에 이어지는 유계함수
title_en: Bounded Functions Continuous in Time in the Integral Sense
aliases: [거의 같다, 거의 같은 함수, bounded functions continuous in time with values in L1 loc, almost equal]
kind: definition
field: partial-differential-equations
msc: ["35D30", "26B15", "35L65"]
level: grad
summary: 보존법칙의 약한 해를 찾을 자리로, 상자마다 적분가능하고 시각이 움직일 때 단면이 적분의 뜻으로 이어지는 유계함수의 모임을 정한다. 이 모임이 연속함수와의 합성, 시각 이어 붙이기, 고른 극한에 닫혀 있다는 것을 보이고, 불연속점의 자리로 판정하는 법과 두 함수가 거의 같다는 말을 마련한다.
requires: [euclidean-metric-on-rn, open-set-in-metric-space, compact-space, continuous-map, closed-box-in-rn, riemann-integral, riemann-integral-on-a-box, set-of-content-zero, null-set-in-rn, null-sets-and-content-zero, slices-of-content-zero, oscillation-in-rn, riemann-lebesgue-criterion-in-rn, iterated-integrals-on-a-box, integral-on-an-open-set, iterated-integrals-on-open-sets, change-of-variables-on-open-sets, continuous-on-compact-is-uniformly-continuous, heine-borel-in-rn, rn-identifications-and-concatenation]
proof: full
sources:
  - ref: bressan-conservation-laws-past-and-future
    loc: "2.2 Weak solutions, Definition 2.2 (p.3–4)"
    checked: original
    note: "출처는 초깃값 문제의 약한 해를, t 에 u(t, ·) 를 짝짓는 사상이 L¹ 에 값을 갖는 연속사상이고 시각 0 에서의 값이 초깃값인 것으로 정한다. 조건 (다)는 이 연속성을 유계 구간마다의 리만 적분으로 적은 것이다. 모임을 따로 떼어 이름을 붙인 것과 (1)–(7)의 진술의 꼴과 증명은 이 사이트에서 마련했다."
  - ref: eymard-gallouet-herbin-finite-volume-methods
    loc: "Remark 19.5 (인쇄 p.127)"
    checked: original
    note: "출처의 함수는 F(s) = s² 일 때 영함수와 초깃값이 같은 둘째 해로, |x| < √t 에서 x/(2t) 이고 다른 곳에서 0 이다. '유계가 아닌 함수와 시각 0'은 이 함수의 단면의 적분을 이 항목의 조건 (다)에 넣어 본 것이다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
$\mathbb{R}^2$의 점을 $(x, t)$로 쓰고 둘째 좌표 $t$를 시각이라 부른다. $T$는 양의 실수이거나 $\infty$이고
$$
\begin{aligned}
E_T &= \{(x, t) \in \mathbb{R}^2 : 0 \le t < T\}, \\
G_T &= \{(x, t) \in \mathbb{R}^2 : 0 < t < T\}
\end{aligned}
$$
로 둔다. $G_T$는 [[open-set-in-metric-space|열린집합]]이다. 열린집합에서 상자마다 적분가능하다는 말과 열린집합 위의 적분은 [[integral-on-an-open-set|열린집합 위의 적분]]의 것이고, $\int_a^b$는 [[riemann-integral|리만 적분]]이다. 함수 $g : \mathbb{R} \to \mathbb{R}$가 $\mathbb{R}$에서 상자마다 적분가능한 것은 정확히 모든 $a < b$에서 $g$가 $[a, b]$에서 리만 적분가능할 때이다. $\mathbb{R}^2$의 상자 안에서 영집합은 [[null-set-in-rn|ℝⁿ 의 영집합]]의 것이다. 실수 $a$에 대하여 $a^+ = \max(a, 0)$이다. $u : E_T \to \mathbb{R}$와 $t \in [0, T)$에 대하여, $x$에서의 값이 $u(x, t)$인 함수 $u(\cdot, t) : \mathbb{R} \to \mathbb{R}$를 $u$의 시각 $t$에서의 **단면**이라 한다.

**시각에 이어지는 유계함수.** 유계인 함수 $u : E_T \to \mathbb{R}$가 다음 셋을 만족하면 $u$를 $E_T$에서 **시각에 이어지는 유계함수**라 하고, 이런 함수 전체의 집합을 $\mathfrak{B}_T$로 쓴다.

- (가) $u$의 $G_T$로의 제한은 $G_T$에서 상자마다 적분가능하다.
- (나) 모든 $t \in [0, T)$에서 $u(\cdot, t)$는 $\mathbb{R}$에서 상자마다 적분가능하다.
- (다) 모든 $R > 0$과 $t_0 \in [0, T)$에서, $t \in [0, T)$가 $t_0$으로 갈 때
  $$
  \int_{-R}^{R} |u(x, t) - u(x, t_0)|\,dx \to 0
  $$
  이다.

값이 $\mathbb{R}^N$에 있는 함수 $u = (u_1, \dots, u_N) : E_T \to \mathbb{R}^N$은 모든 성분이 $\mathfrak{B}_T$의 원소일 때 시각에 이어지는 유계함수라 한다. $\mathfrak{B}_T$는 이 강의의 기호이고, 땋임군을 나타내는 글자와는 관계가 없다.

**거의 같다.** 상자마다 적분가능한 $g, h : \mathbb{R} \to \mathbb{R}$가 모든 $R > 0$에서 $\int_{-R}^{R} (g - h)^+ = 0$이면 **거의 $g \le h$**라 하고, 모든 $R > 0$에서 $\int_{-R}^{R} |g - h| = 0$이면 $g$와 $h$가 **거의 같다**고 한다. $u, v \in \mathfrak{B}_T$가 모든 $t \in [0, T)$에서 거의 $u(\cdot, t) \le v(\cdot, t)$이면 거의 $u \le v$라 하고, 모든 $t \in [0, T)$에서 $u(\cdot, t)$와 $v(\cdot, t)$가 거의 같으면 $u$와 $v$가 거의 같다고 한다. 값이 $\mathbb{R}^N$에 있으면 성분마다 읽는다. 이것은 리만 적분으로 정한 이 강의의 말이고, 확률이나 측도에서 쓰는 "거의 확실히", "거의 모든 점에서"와는 다른 말이다.

다음이 성립한다. $u$, $v$는 $\mathfrak{B}_T$의 원소이다.

1. (연속함수와의 합성) $N$이 자연수, $D \subseteq \mathbb{R}^N$이 [[compact-space|콤팩트]], $\Psi : D \to \mathbb{R}$가 연속이고, $u_1, \dots, u_N \in \mathfrak{B}_T$가 $E_T$의 모든 점에서 $(u_1, \dots, u_N) \in D$를 만족하면, $E_T$의 점에서의 값이 $\Psi(u_1, \dots, u_N)$인 함수는 $\mathfrak{B}_T$의 원소이다. $\mathbb{R}^N$ 전체에서 연속인 $\Psi$에는 $D$에 관한 조건이 필요 없다. 특히 $\mathfrak{B}_T$는 벡터공간이고, $uv$, $|u|$, $\max(u, v)$, $u^+$도 $\mathfrak{B}_T$의 원소이다.
2. (연속함수와 시각의 적분)
   - (i) 유계인 연속함수 $E_T \to \mathbb{R}$는 $\mathfrak{B}_T$의 원소이다. $g : \mathbb{R} \to \mathbb{R}$가 유계이고 상자마다 적분가능하면 $(x, t)$에서의 값이 $g(x)$인 함수도 $\mathfrak{B}_T$의 원소이다.
   - (ii) $a < b$이면 $t$에서의 값이 $\int_a^b u(x, t)\,dx$인 함수 $[0, T) \to \mathbb{R}$는 연속이고, 그 절댓값은 $(b - a)\sup|u|$ 이하이다.
   - (iii) $a < b$, $0 \le s < t$이고 $t < T$이거나 $t = T < \infty$라 하자. $W = \{(x, \tau) : a < x < b,\ s < \tau < t\}$이면
     $$
     \begin{aligned}
     &\int_W u \\
     &\quad = \int_s^t \Bigl(\int_a^b u(x, \tau)\,dx\Bigr)\,d\tau
     \end{aligned}
     $$
     이다. 오른쪽은 유계인 연속함수의 열린구간 $(s, t)$ 위의 적분이다. 어떤 $R$이 있어 $|x| > R$인 모든 점에서 $u(x, \tau) = 0$이면 $a = -\infty$, $b = \infty$로 두어도 된다.
3. (변수의 일차 변환과 이어 붙이기)
   - (i) $\lambda \ne 0$, $\mu > 0$, $x_0 \in \mathbb{R}$, $t_0 \in [0, T)$이고 $T' = (T - t_0)/\mu$라 하자($T = \infty$이면 $T' = \infty$). $(x, t)$에서의 값이 $u(\lambda x + x_0, \mu t + t_0)$인 함수는 $\mathfrak{B}_{T'}$의 원소이다. 특히 $u(-x, t)$와 $u(x, t + t_0)$가 그렇다.
   - (ii) $0 < s < T$이고 $T''$이 양의 실수이거나 $\infty$이며 $w \in \mathfrak{B}_{T''}$이고 $w(\cdot, 0)$이 $u(\cdot, s)$와 거의 같다고 하자. $t < s$이면 $z(x, t) = u(x, t)$, $s \le t < s + T''$이면 $z(x, t) = w(x, t - s)$로 정한 함수 $z$는 $\mathfrak{B}_{s + T''}$의 원소이다.
4. (거의 같다는 것의 여러 꼴) 다음 다섯은 서로 같은 말이다.
   - (i) $u$와 $v$가 거의 같다.
   - (ii) $\int_{G_T} |u - v| = 0$이다.
   - (iii) $u$와 $v$가 모두 연속인 $G_T$의 모든 점에서 $u = v$이다.
   - (iv) 모든 $t \in [0, T)$와, $u(\cdot, t)$와 $v(\cdot, t)$가 모두 연속인 모든 $x$에서 $u(x, t) = v(x, t)$이다.
   - (v) $G_T$에 포함되는 모든 비퇴화 [[closed-box-in-rn|닫힌 상자]] $B$에서 $\{p \in B : u(p) \ne v(p)\}$는 $\mathbb{R}^2$의 영집합이다.

   거의 $u \le v$라는 것에도, $|u - v|$를 $(u - v)^+$로, $u = v$를 $u \le v$로, $u(p) \ne v(p)$를 $u(p) > v(p)$로 바꾼 다섯이 서로 같은 말이다. 거의 같다는 것은 동치관계이고, $u$와 $v$가 거의 같은 것은 정확히 거의 $u \le v$이고 거의 $v \le u$일 때이다. 거의 $u \le v$이고 거의 $v \le w$이면 거의 $u \le w$이다. $u_i$와 $v_i$가 거의 같으면 (1)의 $\Psi(u_1, \dots, u_N)$과 $\Psi(v_1, \dots, v_N)$도 거의 같다.
5. (진동으로 하는 판정) $u : E_T \to \mathbb{R}$가 유계라 하자. $p \in E_T$와 $\delta > 0$에 대하여 $p$에서의 거리가 $\delta$보다 작은 $E_T$의 점 $p'$, $p''$ 전체에서 잡은 $|u(p') - u(p'')|$의 상한을 $o(u, p, \delta)$, 그것을 모든 $\delta > 0$에서 본 하한을 $o(u, p)$로 쓰고 $u$의 $p$에서의 진동이라 한다. $\varepsilon > 0$, $R > 0$, $t_0 \in [0, T)$에 대하여
   $$
   \begin{aligned}
   &S_{\varepsilon, R}(t_0) = \{x \in [-R, R] : \\
   &\qquad \varepsilon \le o(u, (x, t_0))\}
   \end{aligned}
   $$
   로 둔다.
   - (i) 모든 $\varepsilon$, $R$과 모든 $t_0 \in (0, T)$에서 $S_{\varepsilon, R}(t_0)$이 유한집합이면, $u$는 (가)를 만족하고, 모든 $t_0 \in (0, T)$에서 (나)와 (다)의 조건을 만족한다.
   - (ii) (i)의 가정에 더하여, 모든 $\varepsilon$, $R$에서 $S_{\varepsilon, R}(0)$이 유한집합이거나, $u(\cdot, 0)$이 상자마다 적분가능하고 모든 $R > 0$에서 $t \to 0$일 때 $\int_{-R}^{R} |u(x, t) - u(x, 0)|\,dx \to 0$이면, $u \in \mathfrak{B}_T$이다.
6. (불연속점의 자리로 하는 판정) $u : E_T \to \mathbb{R}$가 유계이고 $Z \subseteq E_T$라 하자. $u$가 $E_T - Z$의 모든 점에서 연속이고, 모든 $t_0 \in [0, T)$와 $R > 0$에서 $\{x \in [-R, R] : (x, t_0) \in Z\}$가 유한집합이면 $u \in \mathfrak{B}_T$이다. 특히 $Z$가, $[0, T)$의 부분집합에서 정한 유한 개의 함수 $\gamma$에 대한 곡선 $x = \gamma(t)$들과 유한 개의 점을 모은 것이면 그렇다.
7. (고른 극한) $u : E_T \to \mathbb{R}$가 유계이고 (가)와 (나)를 만족하며, $(u_m)$이 $\mathfrak{B}_T$의 원소의 열이고, $0 < T' < T$인 모든 실수 $T'$과 모든 $R > 0$에서
   $$
   \begin{aligned}
   &\sup_{0 \le t \le T'} \int_{-R}^{R} |(u_m - u)(x, t)|\,dx \\
   &\quad \to 0
   \end{aligned}
   $$
   이면 $u \in \mathfrak{B}_T$이다.
:::

:::english
Write points of $\mathbb{R}^2$ as $(x, t)$ and call the second coordinate $t$ the time. Let $T$ be a positive real number or $\infty$, and put
$$
\begin{aligned}
E_T &= \{(x, t) \in \mathbb{R}^2 : 0 \le t < T\}, \\
G_T &= \{(x, t) \in \mathbb{R}^2 : 0 < t < T\}.
\end{aligned}
$$
The set $G_T$ is open. Integrability on every box in an open set and the integral over an open set are as in the entry on the integral on an open set, and $\int_a^b$ is the Riemann integral. A function $g : \mathbb{R} \to \mathbb{R}$ is integrable on every box in $\mathbb{R}$ exactly when it is Riemann integrable on $[a, b]$ for all $a < b$. Null sets in $\mathbb{R}^2$ are as in the entry on null sets in $\mathbb{R}^n$. For a real number $a$ let $a^+ = \max(a, 0)$. For $u : E_T \to \mathbb{R}$ and $t \in [0, T)$ the function $u(\cdot, t) : \mathbb{R} \to \mathbb{R}$ with value $u(x, t)$ at $x$ is called the **slice** of $u$ at time $t$.

**Bounded functions continuous in time.** A bounded function $u : E_T \to \mathbb{R}$ is called a **bounded function continuous in time** on $E_T$ if it satisfies the following three conditions. The set of all such functions is denoted by $\mathfrak{B}_T$.

- (a) The restriction of $u$ to $G_T$ is integrable on every box in $G_T$.
- (b) For every $t \in [0, T)$ the function $u(\cdot, t)$ is integrable on every box in $\mathbb{R}$.
- (c) For all $R > 0$ and $t_0 \in [0, T)$, as $t \in [0, T)$ tends to $t_0$,
  $$
  \int_{-R}^{R} |u(x, t) - u(x, t_0)|\,dx \to 0.
  $$

A function $u = (u_1, \dots, u_N) : E_T \to \mathbb{R}^N$ is called a bounded function continuous in time if all its components are elements of $\mathfrak{B}_T$. The symbol $\mathfrak{B}_T$ belongs to this course and has nothing to do with the letter used for braid groups.

**Almost equal.** Let $g, h : \mathbb{R} \to \mathbb{R}$ be integrable on every box. If $\int_{-R}^{R} (g - h)^+ = 0$ for all $R > 0$ we say that **almost $g \le h$**, and if $\int_{-R}^{R} |g - h| = 0$ for all $R > 0$ we say that $g$ and $h$ are **almost equal**. For $u, v \in \mathfrak{B}_T$ we say that almost $u \le v$ if almost $u(\cdot, t) \le v(\cdot, t)$ for all $t \in [0, T)$, and that $u$ and $v$ are almost equal if $u(\cdot, t)$ and $v(\cdot, t)$ are almost equal for all $t \in [0, T)$. For values in $\mathbb{R}^N$ this is read componentwise. These are terms of this course, defined by Riemann integrals, and they differ from "almost surely" and "almost everywhere" in probability and measure theory.

The following hold. Here $u$, $v$ are elements of $\mathfrak{B}_T$.

1. (Composition with continuous functions) Let $N$ be a natural number, $D \subseteq \mathbb{R}^N$ compact, $\Psi : D \to \mathbb{R}$ continuous, and let $u_1, \dots, u_N \in \mathfrak{B}_T$ satisfy $(u_1, \dots, u_N) \in D$ at every point of $E_T$. Then the function with value $\Psi(u_1, \dots, u_N)$ at the points of $E_T$ is an element of $\mathfrak{B}_T$. For $\Psi$ continuous on all of $\mathbb{R}^N$ no condition on $D$ is needed. In particular $\mathfrak{B}_T$ is a vector space, and $uv$, $|u|$, $\max(u, v)$, $u^+$ are elements of $\mathfrak{B}_T$.
2. (Continuous functions and integration in time)
   - (i) Every bounded continuous function $E_T \to \mathbb{R}$ is an element of $\mathfrak{B}_T$. If $g : \mathbb{R} \to \mathbb{R}$ is bounded and integrable on every box, then the function with value $g(x)$ at $(x, t)$ is also an element of $\mathfrak{B}_T$.
   - (ii) If $a < b$, then the function $[0, T) \to \mathbb{R}$ with value $\int_a^b u(x, t)\,dx$ at $t$ is continuous, and its absolute value is at most $(b - a)\sup|u|$.
   - (iii) Let $a < b$, $0 \le s < t$, and either $t < T$ or $t = T < \infty$. If $W = \{(x, \tau) : a < x < b,\ s < \tau < t\}$, then
     $$
     \begin{aligned}
     &\int_W u \\
     &\quad = \int_s^t \Bigl(\int_a^b u(x, \tau)\,dx\Bigr)\,d\tau.
     \end{aligned}
     $$
     The right-hand side is the integral of a bounded continuous function over the open interval $(s, t)$. If there is $R$ such that $u(x, \tau) = 0$ at all points with $|x| > R$, one may take $a = -\infty$, $b = \infty$.
3. (Affine changes of variables and gluing)
   - (i) Let $\lambda \ne 0$, $\mu > 0$, $x_0 \in \mathbb{R}$, $t_0 \in [0, T)$ and $T' = (T - t_0)/\mu$ (with $T' = \infty$ if $T = \infty$). The function with value $u(\lambda x + x_0, \mu t + t_0)$ at $(x, t)$ is an element of $\mathfrak{B}_{T'}$. In particular this holds for $u(-x, t)$ and $u(x, t + t_0)$.
   - (ii) Let $0 < s < T$, let $T''$ be a positive real number or $\infty$, let $w \in \mathfrak{B}_{T''}$, and suppose that $w(\cdot, 0)$ and $u(\cdot, s)$ are almost equal. Then the function $z$ defined by $z(x, t) = u(x, t)$ for $t < s$ and $z(x, t) = w(x, t - s)$ for $s \le t < s + T''$ is an element of $\mathfrak{B}_{s + T''}$.
4. (Forms of almost equality) The following five are equivalent.
   - (i) $u$ and $v$ are almost equal.
   - (ii) $\int_{G_T} |u - v| = 0$.
   - (iii) $u = v$ at every point of $G_T$ at which both $u$ and $v$ are continuous.
   - (iv) $u(x, t) = v(x, t)$ for all $t \in [0, T)$ and all $x$ at which both $u(\cdot, t)$ and $v(\cdot, t)$ are continuous.
   - (v) For every nondegenerate closed box $B$ contained in $G_T$ the set $\{p \in B : u(p) \ne v(p)\}$ is a null set in $\mathbb{R}^2$.

   For the relation almost $u \le v$ the five statements obtained by replacing $|u - v|$ by $(u - v)^+$, $u = v$ by $u \le v$, and $u(p) \ne v(p)$ by $u(p) > v(p)$ are also equivalent. Almost equality is an equivalence relation, and $u$ and $v$ are almost equal exactly when almost $u \le v$ and almost $v \le u$. If almost $u \le v$ and almost $v \le w$, then almost $u \le w$. If $u_i$ and $v_i$ are almost equal, then so are $\Psi(u_1, \dots, u_N)$ and $\Psi(v_1, \dots, v_N)$ in (1).
5. (Criterion by oscillation) Let $u : E_T \to \mathbb{R}$ be bounded. For $p \in E_T$ and $\delta > 0$ let $o(u, p, \delta)$ be the supremum of $|u(p') - u(p'')|$ over all points $p'$, $p''$ of $E_T$ whose distance from $p$ is less than $\delta$, and let $o(u, p)$, the oscillation of $u$ at $p$, be the infimum of these over all $\delta > 0$. For $\varepsilon > 0$, $R > 0$, $t_0 \in [0, T)$ put
   $$
   \begin{aligned}
   &S_{\varepsilon, R}(t_0) = \{x \in [-R, R] : \\
   &\qquad \varepsilon \le o(u, (x, t_0))\}.
   \end{aligned}
   $$
   - (i) If $S_{\varepsilon, R}(t_0)$ is finite for all $\varepsilon$, $R$ and all $t_0 \in (0, T)$, then $u$ satisfies (a), and it satisfies the conditions in (b) and (c) at all $t_0 \in (0, T)$.
   - (ii) Suppose in addition to the assumption of (i) either that $S_{\varepsilon, R}(0)$ is finite for all $\varepsilon$, $R$, or that $u(\cdot, 0)$ is integrable on every box and $\int_{-R}^{R} |u(x, t) - u(x, 0)|\,dx \to 0$ as $t \to 0$ for all $R > 0$. Then $u \in \mathfrak{B}_T$.
6. (Criterion by the position of discontinuities) Let $u : E_T \to \mathbb{R}$ be bounded and $Z \subseteq E_T$. If $u$ is continuous at every point of $E_T - Z$ and the set $\{x \in [-R, R] : (x, t_0) \in Z\}$ is finite for all $t_0 \in [0, T)$ and $R > 0$, then $u \in \mathfrak{B}_T$. In particular this holds if $Z$ consists of curves $x = \gamma(t)$, for finitely many functions $\gamma$ defined on subsets of $[0, T)$, and finitely many points.
7. (Uniform limits) Let $u : E_T \to \mathbb{R}$ be bounded and satisfy (a) and (b), let $(u_m)$ be a sequence of elements of $\mathfrak{B}_T$, and suppose that for all real $T'$ with $0 < T' < T$ and all $R > 0$
   $$
   \begin{aligned}
   &\sup_{0 \le t \le T'} \int_{-R}^{R} |(u_m - u)(x, t)|\,dx \\
   &\quad \to 0.
   \end{aligned}
   $$
   Then $u \in \mathfrak{B}_T$.
:::

## 직관

보존법칙의 해에는 시간이 지나면 뛰는 곳이 생깁니다. 그래서 해를 연속함수에서 찾을 수 없고, 더 넓은 모임이 필요합니다. 넓히기만 하면 이번에는 초깃값의 뜻이 없어집니다. 상자마다 적분가능하다는 조건만 두면 시각 $0$의 값을 마음대로 바꾸어도 $G_T$ 위의 적분이 달라지지 않기 때문입니다.

(다)가 둘 사이를 잇습니다. 한 점 $x$에서 시각에 따라 값이 연속일 것을 요구하지는 않습니다. 충격파가 지나가는 순간 그 점의 값은 뜁니다. 그 대신 구간 $[-R, R]$ 전체에서 잰 차이가 작을 것을 요구합니다. 빠르기 $c$로 움직이는 계단은 시각이 $h$만큼 지나는 동안 너비 $|c|h$인 자리에서만 값이 바뀌므로 이 조건을 만족합니다. 계단이 옆으로 움직이는 것은 괜찮고, 모든 자리에서 한꺼번에 값이 뛰는 것은 안 됩니다. (6)의 판정은 바로 이것을 말합니다. 불연속점을 모은 그림을 수평선으로 잘랐을 때 점이 유한 개씩만 걸리면 됩니다.

적분으로 정한 조건이므로 이 모임의 두 함수를 가르는 잣대도 적분입니다. 계단의 뛰는 점에서 값을 $0$으로 정하든 $1$로 정하든 적분은 같습니다. 이런 차이를 무시하고 같다고 보는 말이 "거의 같다"이고, 보존법칙의 해가 하나뿐이라는 정리는 모두 이 뜻으로 읽습니다.

## 증명

:::idea
상자마다 적분가능한지는 불연속점이 영집합인지로 판정하고(리만–르베그 판정), (다)는 값의 차이가 작은 자리와 짧은 구간으로 덮은 자리로 나누어 어림한다. (4)에서는 단면의 적분이 시각의 연속함수라는 것이, 이차원의 적분 하나가 $0$이라는 말을 모든 시각의 말로 바꾸어 준다.
:::

:::hint
(1)에서 콤팩트 집합 위의 $\Psi$는 고르게 연속이고 유계이므로, $|\Psi(a) - \Psi(b)|$는 $\varepsilon$과 $\lVert a - b \rVert$의 상수배의 합으로 눌린다.
:::

:::hint
(5)에서 진동이 $\frac{1}{k}$ 이상인 점의 집합은 상자 안에서 콤팩트이다. 이 집합의 모든 수평 단면이 유한집합이면 넓이는 얼마인가?
:::

:::hint
(5)의 (다)에서는 진동이 $\varepsilon$ 이상인 유한 개의 $x$를 아주 짧은 구간으로 덮고, 남은 콤팩트 집합에서 하이네–보렐 정리로 공통의 $\delta$를 얻는다.
:::

:::proof
열린집합 위의 적분의 번호를 "[[integral-on-an-open-set|적분]] (1)"처럼, [[riemann-lebesgue-criterion-in-rn|ℝⁿ 의 상자 위의 리만–르베그 판정]]의 (1)을 "판정"이라 적는다. 이름이 이어 붙인 벡터로 적힌 정리에서는 $\mathbb{R}^1$의 점 $xe_1$을 실수 $x$로, $(x, t)$를 $xe_1 \frown te_1$로 읽는다([[rn-identifications-and-concatenation|ℝ¹, ℝ² 와의 대응과 벡터 이어 붙이기]]).

**(1).** $w = \Psi(u_1, \dots, u_N)$라 하자. $B \subseteq G_T$가 비퇴화 닫힌 상자이면 모든 $u_i$가 $B$의 점 $p$에서 연속일 때 $w$도 $p$에서 연속이다. 따라서 $B$에서 $w$의 불연속점은 $u_1, \dots, u_N$의 불연속점의 집합의 합집합에 들고, 이것은 판정과 영집합의 (5)에 의해 영집합이다. $\Psi$는 콤팩트 집합 $D$에서 유계이므로 $w$도 유계이고, 판정에 의해 $B$에서 적분가능하다. 단면도 $\mathbb{R}$의 닫힌구간에서 같다. 이로써 (가)와 (나)가 나온다.

$|\Psi| \le \beta$라 하고 $\varepsilon > 0$이라 하자. $\Psi$는 [[continuous-on-compact-is-uniformly-continuous|고르게 연속]]이므로, $a, b \in D$이고 $\lVert a - b \rVert < \delta$이면 $|\Psi(a) - \Psi(b)| \le \varepsilon$인 $\delta > 0$이 있다. $\lVert a - b \rVert \ge \delta$이면 $|\Psi(a) - \Psi(b)| \le 2\beta \le \frac{2\beta}{\delta}\lVert a - b \rVert$이다. $\lVert a - b \rVert \le |a_1 - b_1| + \dots + |a_N - b_N|$이므로 $D$의 모든 $a$, $b$에서
$$
\begin{aligned}
&|\Psi(a) - \Psi(b)| \\
&\quad \le \varepsilon + \frac{2\beta}{\delta}\bigl(|a_1 - b_1| \\
&\qquad\quad + \dots + |a_N - b_N|\bigr)
\end{aligned}
$$
이다. $a$, $b$에 시각 $t$와 $t_0$에서의 값을 넣어 $[-R, R]$에서 적분하면, $t \to t_0$일 때 오른쪽의 적분은 $2R\varepsilon$으로 간다. $\varepsilon$은 임의이므로 (다)가 성립한다.

$\Psi$가 $\mathbb{R}^N$에서 연속이면 $u_1, \dots, u_N$의 값이 모두 드는 닫힌 상자를 $D$로 잡는다([[heine-borel-in-rn|하이네–보렐 정리]]의 (1)). 합, 상수배, 곱, 절댓값, 최댓값은 모두 연속함수이므로 마지막 문장이 나온다.

**(2).** (i) 유계인 연속함수 $u$는 적분 (2)의 (ii)에 의해 (가)와 (나)를 만족한다. $R > 0$이고 $t_0 < t_1 < T$이면 $u$는 콤팩트 집합 $[-R, R] \times [0, t_1]$에서 고르게 연속이므로 (다)의 적분은 $0$으로 간다. $g$에서 만든 함수는 [[iterated-integrals-on-open-sets|열린집합 위의 반복적분]]의 (4)를 $g$와 상수 $1$에 써서 (가)를 얻고, 단면이 모두 $g$이므로 (나)와 (다)는 분명하다.

(ii) $[a, b] \subseteq [-R, R]$이면 두 시각에서의 적분의 차이는 $\int_{-R}^{R} |u(x, t) - u(x, t_0)|\,dx$ 이하이므로 연속이다. 크기의 어림은 분명하다.

(iii) $W$에서 $u$는 상자마다 적분가능하고 $|u| \le \beta$이다. $W$는 유계인 상자이므로 적분 (4)의 (iii)에 의해 $u$는 $W$에서 절대적분가능하다. 좌표의 순서를 바꾼 함수 $(\tau, x) \in (s, t) \times (a, b)$에서의 값 $u(x, \tau)$는 [[change-of-variables-on-open-sets|열린집합 위의 변수 바꾸기]]의 (6)의 (i)에 의해 상자마다 적분가능하고 적분이 같다. 그 단면은 (나)에 의해 상자마다 적분가능하고, $(a, b)$에서 적분이 유한한 상수 $\beta$로 눌린다. 따라서 반복적분의 (3)에 의해 단면 조건을 만족하고 (2)의 (ii)가 식을 준다. $(a, b)$ 위의 적분이 $[a, b]$ 위의 리만 적분과 같다는 것은 적분 (8)의 (i)이다.

$|x| > R$에서 $u = 0$이라 하자. $\mathbb{R} \times (s, t)$에서 두 직선 $x = \pm(R + 1)$을 빼면 적분은 바뀌지 않고(적분 (6)의 (i), (ii)), 남은 세 열린집합 가운데 바깥의 둘에서 적분은 $0$이다(적분 (5)의 (iii)). 가운데 것에 앞의 식을 쓴다. 안쪽 적분도 $\int_{-R-1}^{R+1}$과 $\int_{\mathbb{R}}$가 같다.

**(4).** $w = |u - v|$라 하자. (1)에 의해 $w \in \mathfrak{B}_T$이고 $0 \le w$이다. $W_R(t) = \int_{-R}^{R} w(x, t)\,dx$는 (2)의 (ii)에 의해 $[0, T)$에서 연속이고 $0$ 이상이다.

(i)이면 모든 $W_R$이 $0$이고, (2)의 (iii)에 의해 $(-R, R) \times (0, t)$ 위의 $w$의 적분은 모두 $0$이다. $G_T$의 모든 콤팩트 집합은 이런 상자에 포함되므로 (ii)가 나온다. 거꾸로 (ii)이면 모든 $t < T$에서 $\int_0^t W_R = 0$이고, $W_R$은 연속이고 $0$ 이상이므로 적분 (7)의 (i)에 의해 $(0, T)$에서 $0$이며, 연속이므로 $W_R(0) = 0$이다. 곧 (i)이다.

(ii)이면 적분 (7)의 (i)에 의해 $w$가 연속인 점에서 $w = 0$이므로 (iii)이다. (iii)이면 $\{p \in B : w(p) \ne 0\}$은 $B$의 경계와, $B$에서 본 $u$의 불연속점, $v$의 불연속점을 모은 집합에 든다. 경계는 퇴화 상자 넷의 합집합이므로 영집합의 (3)과 (5), 그리고 판정에 의해 이 집합은 영집합이고 (v)가 나온다. (v)이면 $w$는 $G_T$에서 영집합 밖에서 $0$과 같으므로 적분 (6)의 (iv)에 의해 (ii)이다.

(i)이면 시각마다 적분 (7)의 (i)을 $\mathbb{R}$에서 써서 (iv)를 얻는다. (iv)이면 $\{x \in [-R, R] : w(x, t) \ne 0\}$은 두 끝점과, $[-R, R]$에서 본 두 단면의 불연속점을 모은 집합에 들어 영집합이므로 적분 (6)의 (iv)에 의해 $W_R(t) = 0$이고 (i)이다.

$w = (u - v)^+$로 두고 같은 말을 되풀이하면 거의 $u \le v$라는 것의 다섯 꼴이 나온다. $w(p) \ne 0$인 것이 정확히 $u(p) > v(p)$일 때이기 때문이다. 나머지는 $|a - b| = (a - b)^+ + (b - a)^+$, $|a - c| \le |a - b| + |b - c|$, $(a - c)^+ \le (a - b)^+ + (b - c)^+$을 적분한 것이다. $\Psi(u_1, \dots, u_N)$과 $\Psi(v_1, \dots, v_N)$의 값이 다른 점에서는 어떤 $i$에서 $u_i \ne v_i$이므로 (v)에 의해 둘은 거의 같다.

**(3).** (i) $z(x, t) = u(\lambda x + x_0, \mu t + t_0)$라 하자. 변수 바꾸기의 (1)과 (5)에 의해 $z$는 $G_{T'}$에서 상자마다 적분가능하고, 시각마다 $z(\cdot, t)$도 $\mathbb{R}$에서 그렇다. $R' = |x_0| + |\lambda|R$이면
$$
\begin{aligned}
&\int_{-R}^{R} |z(x, t) - z(x, t_1)|\,dx \\
&\quad \le \frac{1}{|\lambda|}\int_{-R'}^{R'} |u(y, \mu t + t_0) \\
&\qquad\qquad - u(y, \mu t_1 + t_0)|\,dy
\end{aligned}
$$
이고 $t \to t_1$일 때 오른쪽은 $0$으로 간다.

(ii) $z$는 유계이고, $G_{s + T''}$에서 직선 $t = s$를 뺀 열린집합에서 (i)과 적분 (2)의 (iii)에 의해 상자마다 적분가능하다. 직선은 뺄 수 있는 집합이므로 적분 (6)의 (iii)에 의해 (가)가 성립한다. (나)는 분명하다. (다)는 $t_0 \ne s$이면 $u$나 $w$의 (다)이다. $t_0 = s$일 때 $t \ge s$이면 적분은 $\int_{-R}^{R} |w(x, t - s) - w(x, 0)|\,dx$이고, $t < s$이면 $\int_{-R}^{R} |u(x, s) - w(x, 0)|\,dx = 0$이므로 $\int_{-R}^{R} |u(x, t) - u(x, s)|\,dx$ 이하이다. 둘 다 $0$으로 간다.

**(5).** $|u| \le \beta$라 하자. (i)의 가정을 둔다.

*(가).* $B \subseteq G_T$가 비퇴화 닫힌 상자이고 $k$가 자연수라 하자. $B$에서 $u|_B$의 진동이 $\frac{1}{k}$ 이상인 점의 집합을 $S_k$라 하면, $S_k$는 [[oscillation-in-rn|ℝⁿ 의 상자 위의 함수의 진동]]의 (3)의 (ii)에 의해 콤팩트이다. $u|_B$의 진동은 $u$의 진동 이하이므로 $S_k$를 수평선 $t = t_0$으로 자른 집합은 어떤 $S_{1/k, R}(t_0)$에 들어 유한집합이고, 따라서 부피가 $0$이다. 두 좌표를 맞바꾸는 사상 $\tau$는 거리를 지키므로 $\tau(S_k)$는 콤팩트이고, 첫 좌표로 자른 단면이 모두 부피 $0$이므로 [[slices-of-content-zero|단면이 모두 부피 0 인 콤팩트 집합]]의 (2)에 의해 부피가 $0$이다. [[iterated-integrals-on-a-box|상자 위의 반복 적분]]의 (3)의 (v)에 의해 $S_k$도 부피가 $0$이다.

$u|_B$의 불연속점의 집합은 모든 $S_k$의 합집합이다(같은 항목의 (2)). [[null-sets-and-content-zero|영집합과 부피가 0 인 집합]]의 (1)은 부피가 $0$인 집합마다 그 집합만으로 정해지는 상자 덮개열을 주므로, $S_k$마다의 상자 덮개열을 고르지 않고 한꺼번에 얻는다. 따라서 영집합의 (4)에 의해 합집합은 영집합이고, 판정에 의해 $u$는 $B$에서 적분가능하다.

*(나).* $t_0 \in (0, T)$이고 $R > 0$이라 하자. $[-R, R]$에서 $u(\cdot, t_0)$의 진동이 $\frac{1}{k}$ 이상인 점은 $S_{1/k, R}(t_0)$에 들므로 유한 개이다. 유한집합은 부피가 $0$이므로 바로 위와 같이 불연속점의 집합은 영집합이고, $u(\cdot, t_0)$은 $[-R, R]$에서 적분가능하다.

*(다).* $t_0 \in [0, T)$에서 모든 $S_{\varepsilon, R}(t_0)$이 유한집합이고, $t_0$을 비롯하여 $t_0$에 가까운 모든 시각의 단면이 상자마다 적분가능하다고 하자. $\varepsilon > 0$이고 $S_{\varepsilon, R}(t_0)$의 원소가 $m$개라 하자. $4\beta m\eta \le \varepsilon$인 $\eta > 0$을 잡고, $S_{\varepsilon, R}(t_0)$의 점 $x$마다의 열린구간 $(x - \eta, x + \eta)$의 합집합을 $J$, $L = [-R, R] - J$라 하자. $L$은 콤팩트이다. $x \in L$이면 $o(u, (x, t_0)) < \varepsilon$이므로 $o(u, (x, t_0), 2\delta) < \varepsilon$인 $\delta > 0$이 있다. $x \in L$과 $\delta > 0$이 이 부등식을 만족하는 쌍 전체에서, 열린구간 $(x - \delta, x + \delta)$들은 $L$을 덮는다. 그 가운데 유한 개 $(x_i - \delta_i, x_i + \delta_i)$가 $L$을 덮고, $\delta_i$의 최솟값을 $\delta$라 하자($L = \emptyset$이면 $\delta = 1$).

$t \in [0, T)$이고 $|t - t_0| < \delta$라 하자. $y \in L$이면 $|y - x_i| < \delta_i$인 $i$가 있고, $(y, t)$와 $(y, t_0)$은 $(x_i, t_0)$에서의 거리가 $2\delta_i$보다 작으므로 $|u(y, t) - u(y, t_0)| < \varepsilon$이다. $y \in J$에서 이 차이는 $2\beta$ 이하이고, $J$는 길이의 합이 $2m\eta$인 유한 개의 구간으로 덮인다. 따라서
$$
\begin{aligned}
&\int_{-R}^{R} |u(x, t) - u(x, t_0)|\,dx \\
&\quad \le 2R\varepsilon + 2\beta \cdot 2m\eta \le (2R + 1)\varepsilon
\end{aligned}
$$
이다. $t_0 > 0$이면 가까운 시각이 모두 양수이므로 (나)에 의해 이 논증을 쓸 수 있다. 이로써 (i)이 증명되었다.

(ii) 첫째 경우에는 (나)와 (다)의 논증이 $t_0 = 0$에서도 그대로 된다. 둘째 경우에는 $t_0 = 0$에서의 (나)와 (다)가 가정이다.

**(6).** $u$가 $p$에서 연속이면 $o(u, p) = 0$이다. 따라서 $0 < o(u, p)$인 $p$는 모두 $Z$의 점이고 모든 $S_{\varepsilon, R}(t_0)$은 유한집합이다. (5)의 (ii)를 쓴다. 곡선 $x = \gamma(t)$는 수평선과 많아야 한 점에서 만나므로 마지막 문장이 나온다.

**(7).** $t_0 \in [0, T)$, $R > 0$, $\varepsilon > 0$이라 하고 $t_0 < T' < T$인 $T'$을 잡는다. 가정의 상한이 $\varepsilon$ 이하인 $m$을 하나 잡으면 $0 \le t \le T'$에서
$$
\begin{aligned}
&\int_{-R}^{R} |u(x, t) - u(x, t_0)|\,dx \\
&\quad \le 2\varepsilon \\
&\qquad + \int_{-R}^{R} |u_m(x, t) - u_m(x, t_0)|\,dx
\end{aligned}
$$
이고, $t$가 $t_0$에 가까우면 마지막 적분은 $\varepsilon$ 이하이다.
:::

## 예시와 반례

:::example[움직이는 계단]
$c$가 실수일 때 $x > ct$이면 $u(x, t) = 1$, $x \le ct$이면 $u(x, t) = 0$이라 합시다. 불연속점은 직선 $x = ct$ 위의 점뿐이므로 (6)에 의해 $u \in \mathfrak{B}_\infty$입니다. 시각 $t$와 $t_0$의 단면은 $ct$와 $ct_0$ 사이에서만 다르므로 (다)의 적분은 $|c||t - t_0|$ 이하입니다. 그러나 한 점 $x$에서 시각의 함수로 본 $u(x, \cdot)$은 $c \ne 0$이면 $t = x/c$에서 뜁니다(그 시각이 양수일 때).

$x = ct$에서의 값을 $0$ 대신 $1$로 바꾼 함수도 $\mathfrak{B}_\infty$의 원소이고, 앞의 함수와 거의 같습니다.
:::

:::example[한 점에서 퍼지는 부채]
$t > 0$일 때 $x \le 0$이면 $u = 0$, $0 < x < t$이면 $u = x/t$, $x \ge t$이면 $u = 1$이고, $t = 0$일 때 $x \le 0$이면 $u = 0$, $x > 0$이면 $u = 1$이라 합시다. $E_\infty$에서 $u$의 불연속점은 $(0, 0)$ 하나입니다. 따라서 (6)에 의해 $u \in \mathfrak{B}_\infty$입니다. $\int_{-R}^{R} |u(x, t) - u(x, 0)|\,dx = \int_0^t (1 - x/t)\,dx = t/2$가($t \le R$) $t \to 0$일 때 $0$으로 가는 것도 바로 보입니다.
:::

:::counterexample[모든 자리에서 한꺼번에 뛰는 함수]
$t < 1$이면 $u = 0$, $t \ge 1$이면 $u = 1$이라 합시다. 불연속점은 직선 $t = 1$ 위에 있으므로 (가)와 (나)가 성립합니다. 그러나 $t < 1$일 때 $\int_{-R}^{R} |u(x, t) - u(x, 1)|\,dx = 2R$이므로 (다)가 깨지고 $u \notin \mathfrak{B}_\infty$입니다. (6)의 $Z$가 수평 선분을 품으면 안 되는 까닭입니다.
:::

:::counterexample[시각 $0$에서만 값이 다른 함수]
$t > 0$이면 $u = 1$, $t = 0$이면 $u = 0$이라 합시다. 이 함수도 (가)와 (나)를 만족하고 (다)는 $t_0 = 0$에서만 깨집니다. $G_\infty$에서는 상수함수이므로 $G_\infty$ 위의 적분만 보는 조건은 이 함수와 상수함수 $1$을 가르지 못합니다. (다)를 $t_0 = 0$에서도 요구하는 까닭입니다.
:::

:::counterexample[유계가 아닌 함수와 시각 0]
$t > 0$이고 $|x| < \sqrt{t}$이면 $u(x, t) = x/(2t)$, 다른 점에서는 $u = 0$이라 합시다. $t > 0$에서 $|u|$의 상한은 $1/(2\sqrt{t})$이므로 $u$는 유계가 아닙니다. $R \ge \sqrt{t}$이면
$$
\begin{aligned}
&\int_{-R}^{R} |u(x, t) - u(x, 0)|\,dx \\
&\quad = 2\int_0^{\sqrt{t}} \frac{x}{2t}\,dx = \frac{1}{2}
\end{aligned}
$$
이므로 (다)도 $t_0 = 0$에서 깨집니다. 시각 $0$의 단면은 영함수이지만, 단면들은 적분의 뜻으로 영함수에서 시작하지 않습니다.
:::

## 확인 질문

:::check[$x = t$인 점에서 $1$이고 다른 점에서 $0$인 함수는 시각에 이어지는 유계함수인가? 영함수와는 어떤 사이인가?]
불연속점이 직선 $x = t$에 모두 있으므로 (6)에 의해 $\mathfrak{B}_\infty$의 원소입니다. 시각마다 단면은 한 점 밖에서 $0$이므로 영함수와 거의 같습니다. 두 함수가 모두 연속인 점에서는 값이 같다는 (4)의 (iii)도 맞습니다.
:::

:::check[$t > 0$에서 $u(x, t) = \sin(1/t)$이고 $u(x, 0) = 0$인 함수는 $\mathfrak{B}_\infty$의 원소인가?]
아닙니다. 유계이고 (가), (나)를 만족하며 $t_0 > 0$에서는 연속이어서 (다)도 됩니다. 그러나 $t_0 = 0$에서 적분은 $2R|\sin(1/t)|$이고, $t \to 0$일 때 $0$으로 가지 않습니다. 시각 $0$의 값을 다른 함수로 바꾸어도 마찬가지입니다.
:::

:::check[$u \in \mathfrak{B}_T$이면 시각을 먼저 적분한 $\int_a^b \bigl(\int_s^t u(x, \tau)\,d\tau\bigr)\,dx$도 언제나 쓸 수 있는가?]
그렇지 않습니다. (2)의 (iii)은 $x$를 먼저 적분하는 순서만 말합니다. $x$를 고정하고 시각의 함수로 본 $u(x, \cdot)$이 적분가능하다는 조건은 없습니다. 예를 들어 $u(0, t)$를 $t$가 유리수이면 $1$, 무리수이면 $0$으로 정하고 $x \ne 0$에서 $u = 0$으로 두면 $u \in \mathfrak{B}_\infty$이지만 $x = 0$에서 시각의 적분이 없습니다.
:::
