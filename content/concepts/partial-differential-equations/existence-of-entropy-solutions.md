---
title: 엔트로피 해의 존재
title_en: Existence of Entropy Solutions
aliases: [스칼라 보존법칙의 존재 정리, 파면 추적으로 하는 존재 증명, existence of entropy solutions, existence theorem for scalar conservation laws]
kind: theorem
field: partial-differential-equations
msc: ["35L65", "35A01", "35L60"]
level: grad
summary: 유계이고 상자마다 적분가능한 모든 초깃값에 대하여 보존법칙의 엔트로피 해가 모든 시각에서 있고 하나뿐이라는 것을 증명한다. 초깃값을 계단으로, 유량함수를 꺾은선으로 바꾸어 푼 해들이 적분의 뜻으로 서로 가까워지고, 그 극한이 다시 리만 적분가능하다는 것을 보인다. 부분수열을 고르지 않는다.
requires: [integrable-functions-continuous-in-time, entropy-solution, l1-contraction-for-entropy-solutions, bounds-for-entropy-solutions, total-variation-on-the-line, front-tracking, stability-with-respect-to-the-flux, limits-of-uniformly-integrable-functions, continuously-differentiable, continuous-on-closed-interval-is-uniformly-continuous, mean-value-theorem, darboux-sums, darboux-sums-and-mesh, limit-superior-and-inferior, finite-sum-of-reals]
proof: full
sources:
  - ref: venkatesh-front-tracking
    loc: "3.2 절, Theorem 3.3 (p.14–16)"
    checked: original
    note: "출처는 꺾은선 유량함수와 계단 초깃값의 해에서 헬리의 정리와 대각선 논법으로 수렴하는 부분수열을 골라 존재를 얻는다. 파면 추적 해의 극한을 쓴다는 얼개만 따랐다. 이 항목의 증명은 유량에 대한 안정성과 비교로 근사해 전체의 수렴과 극한의 적분가능성을 보이는 것이고 이 사이트에서 썼다. 전변동이 유한하다는 가정을 두지 않는다."
  - ref: eymard-gallouet-herbin-finite-volume-methods
    loc: "Theorem 19.1 (인쇄 p.126), 21.5 절, Lemma 21.4 와 Corollary 21.1 (p.144–145), Theorem 29.1 (p.185–189)"
    checked: original
    note: "Theorem 19.1 은 연속미분가능한 유량함수와 L^∞ 에 드는 초깃값에서 엔트로피 해가 꼭 하나라는 진술이고, 출처는 증명의 내력을 적는다. 21.5 절은 초깃값이 유계변동일 때 유한부피법의 근사해에서 헬리의 정리의 따름(Lemma 21.4)으로 수렴하는 부분수열을 골라 존재를 얻는다. Theorem 29.1 은 더 약한 뜻의 해가 하나이고 그것이 엔트로피 해라는 것을 보인다. 이 항목의 증명은 두 길을 따르지 않는다."
  - ref: dionne-partial-differential-equations
    loc: "Existence and Uniqueness 소절, shock_waves.tex:800–836"
    checked: original
    note: "출처는 이계도함수가 양수인 유량함수에서 한쪽 조건을 만족하는 해의 존재와 유일성을 정리로 적고, 존재의 증명은 다른 책에 맡긴다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
$T$는 양의 실수이거나 $\infty$이고 $E_T$, 단면, 거의 같다는 말은 [[integrable-functions-continuous-in-time|시각에 이어지는 유계함수]]의 것이다. 국소 립시츠와 엔트로피 해는 [[entropy-solution|엔트로피 짝과 엔트로피 해]]의 것이고, $P$-계단함수와 파면 추적 해는 [[front-tracking|파면 추적]]의 것이며, 전변동 $\operatorname{TV}$는 [[total-variation-on-the-line|함수의 전변동]]의 것이다. $\alpha < \beta$는 실수이고, $F : \mathbb{R} \to \mathbb{R}$는 국소 립시츠이며 $F$를 $[\alpha, \beta]$로 제한한 것은 [[continuously-differentiable|연속미분가능]]하다. $\Lambda$는 $[\alpha, \beta]$에서의 $F$의 립시츠 상수이다. $f : \mathbb{R} \to [\alpha, \beta]$는 상자마다 적분가능하다. 유계이고 상자마다 적분가능한 함수는 $\alpha$, $\beta$를 알맞게 잡으면 모두 이런 $f$이다. 다음이 성립한다.

1. (**존재**) 초깃값이 $f$이고 값이 모두 $[\alpha, \beta]$에 드는 $E_\infty$ 위의 $F$의 엔트로피 해 $u$가 있다.
2. (유일성) $v$가 $E_T$ 위의 $F$의 엔트로피 해이고 $v(\cdot, 0)$이 $f$와 거의 같으면, $v$는 $u$를 $E_T$로 제한한 것과 거의 같다.
3. (값의 범위만 중요하다) $G : \mathbb{R} \to \mathbb{R}$가 국소 립시츠이고 어떤 실수 $c$가 있어 $[\alpha, \beta]$에서 $G = F + c$이면, $u$는 $G$의 엔트로피 해이기도 하다.
4. (파면 추적의 오차) $P \subseteq [\alpha, \beta]$가 유한집합이고 $\alpha, \beta \in P$이며, $G : \mathbb{R} \to \mathbb{R}$가 국소 립시츠이고 $P$의 이웃한 두 원소를 끝점으로 하는 구간마다 일차 이하의 다항식이라 하자. $g$가 $P$-계단함수이고 $v$가 $G$와 $g$의 파면 추적 해이며 $\ell$이 $[\alpha, \beta]$에서의 $F - G$의 립시츠 상수이면, $a \le b$와 $t \ge 0$에 대하여
   $$
   \begin{aligned}
   &\int_a^b |u(x, t) - v(x, t)|\,dx \\
   &\quad \le \int_{a - \Lambda t}^{b + \Lambda t} |f - g| \\
   &\qquad + t\,\ell\operatorname{TV}(g)
   \end{aligned}
   $$
   이다.
5. (다시 시작하기) $s_0 \ge 0$이고 $w$가 초깃값이 $u(\cdot, s_0)$인 $E_\infty$ 위의 $F$의 엔트로피 해이면, $w$는 $(x, t)$에서의 값이 $u(x, t + s_0)$인 함수와 거의 같다.
:::

:::english
$T$ is a positive real number or $\infty$, and $E_T$, sections and the phrase "almost equal" are those of the item on bounded functions continuous in time. Locally Lipschitz functions and entropy solutions are those of the item on entropy pairs and entropy solutions, $P$-step functions and front tracking solutions are those of the item on front tracking, and the total variation $\operatorname{TV}$ is that of the item on the total variation of a function. $\alpha < \beta$ are real, $F : \mathbb{R} \to \mathbb{R}$ is locally Lipschitz, and the restriction of $F$ to $[\alpha, \beta]$ is continuously differentiable. $\Lambda$ is a Lipschitz constant of $F$ on $[\alpha, \beta]$. $f : \mathbb{R} \to [\alpha, \beta]$ is integrable on every box. Every bounded function integrable on every box is such an $f$ for suitable $\alpha$, $\beta$. The following hold.

1. (**Existence**) There is an entropy solution $u$ of $F$ on $E_\infty$ with initial value $f$ and with all values in $[\alpha, \beta]$.
2. (Uniqueness) If $v$ is an entropy solution of $F$ on $E_T$ and $v(\cdot, 0)$ is almost equal to $f$, then $v$ is almost equal to the restriction of $u$ to $E_T$.
3. (Only the range of values matters) If $G : \mathbb{R} \to \mathbb{R}$ is locally Lipschitz and $G = F + c$ on $[\alpha, \beta]$ for some real $c$, then $u$ is also an entropy solution of $G$.
4. (Error of front tracking) Let $P \subseteq [\alpha, \beta]$ be a finite set with $\alpha, \beta \in P$, and let $G : \mathbb{R} \to \mathbb{R}$ be locally Lipschitz and a polynomial of degree at most one on every interval whose endpoints are neighbouring elements of $P$. If $g$ is a $P$-step function, $v$ is the front tracking solution for $G$ and $g$, and $\ell$ is a Lipschitz constant of $F - G$ on $[\alpha, \beta]$, then for $a \le b$ and $t \ge 0$
   $$
   \begin{aligned}
   &\int_a^b |u(x, t) - v(x, t)|\,dx \\
   &\quad \le \int_{a - \Lambda t}^{b + \Lambda t} |f - g| \\
   &\qquad + t\,\ell\operatorname{TV}(g).
   \end{aligned}
   $$
5. (Restarting) If $s_0 \ge 0$ and $w$ is an entropy solution of $F$ on $E_\infty$ with initial value $u(\cdot, s_0)$, then $w$ is almost equal to the function whose value at $(x, t)$ is $u(x, t + s_0)$.
:::

## 직관

계단 모양의 초깃값과 꺾은선 유량함수라면 해를 손으로 만들 수 있습니다. 일반 자료는 그런 것들로 어림합니다. 문제는 어림한 해들이 정말 무엇인가로 모이는지, 모인다면 그 극한이 다시 해인지입니다.

모인다는 것은 유량에 대한 안정성이 줍니다. 초깃값의 계단을 잘게 하면 전변동이 한없이 커질 수 있지만, 그 전변동을 보고 나서 유량함수의 꺾은선을 충분히 촘촘히 잡으면 둘의 곱이 작습니다. 순서가 중요합니다. 계단을 먼저 정하고 꺾은선을 나중에 정합니다.

극한이 리만 적분가능하다는 것은 비교에서 나옵니다. 초깃값을 좌우로 조금씩 흔들었을 때의 가장 큰 값과 가장 작은 값을 새 초깃값으로 삼으면, 그 두 해가 흔든 해들을 모두 위아래에서 가둡니다. 한 구간에서 잰 두 해의 간격의 적분은 그보다 조금 넓은 구간에서 잰 처음의 간격의 적분 이하이고, 처음의 간격은 $f$가 적분가능하므로 작습니다. 처음에 작던 오르내림의 합이 뒤의 시각에도 작게 남는 것입니다.

## 증명

:::idea
계단 초깃값 $f_m$과 꺾은선 유량함수 $F_m$으로 파면 추적 해 $u_m$을 만든다. 유량에 대한 안정성으로 $u_m$들의 거리를 어림하고, 비교로 $u_m$들의 오르내림을 $m$에 고르게 누른다. 그러면 앞의 보조정리가 리만 적분가능한 극한을 준다. 엔트로피 부등식은 극한에서 남는다.
:::

:::hint
$|z| \le b$인 모든 $z$에서 $u_m(x + z, t)$를 위에서 누르는 해를 찾아라. 초깃값을 무엇으로 잡으면 되는가?
:::

:::hint
너비가 $a$이고 시각의 길이가 $\tau$인 직사각형에서 $u_m$의 값은 아래 변의 시각에서 얼마나 넓은 구간의 값으로 정해지는가? [[bounds-for-entropy-solutions|엔트로피 해의 최대 원리와 변동]]의 (1)의 (ii)를 보라.
:::

:::proof
(1)의 증명을 일곱 걸음으로 나눈다. $m$은 자연수이다.

**① 계단 초깃값.** 정수 $j$가 $-m2^m \le j < m2^m$이고 $j2^{-m} \le x < (j + 1)2^{-m}$이면 $f_m(x) = f(j2^{-m})$으로, $x < -m$이거나 $x \ge m$이면 $f_m(x) = \alpha$로 둔다. $f_m$은 오른쪽에서 연속인 계단이고 값이 $[\alpha, \beta]$에 들며 값의 집합 $V_m$은 유한하다. [[total-variation-on-the-line|함수의 전변동]]의 (1)의 (v)에 의해 $\operatorname{TV}(f_m) < \infty$이다. $R$이 자연수이고 $m \ge R$이면, $[-R, R]$을 너비 $2^{-m}$인 칸으로 나눈 분할에서 칸마다 $|f_m - f|$는 그 칸에서의 $f$의 상한과 하한의 차 이하이다($x = R$ 한 점은 적분에 영향이 없다). 그러므로 $\int_{-R}^{R} |f_m - f|$는 그 분할의 [[darboux-sums|상합과 하합]]의 차 이하이고, [[darboux-sums-and-mesh|메시가 작으면 다르부 합이 적분에 가깝다]]의 (4)에 의해 $m \to \infty$일 때 $0$으로 간다. $R$이 자연수가 아닌 양수이면 더 큰 자연수로 누른다.

**② 꺾은선 유량함수.** 자연수 $N$에 대하여
$$
\begin{aligned}
&P_{m,N} = V_m \\
&\ \cup \{\alpha + (\beta - \alpha)\tfrac{i}{N} : 0 \le i \le N\}
\end{aligned}
$$
으로 둔다. $G_{m,N}$은 $[\alpha, \beta]$에서는 $P_{m,N}$의 점에서 $F$와 같고 이웃한 점 사이에서 일차식인 함수이고, $[\alpha, \beta]$ 밖에서는 $F$와 같은 함수라 하자. 이웃한 두 점 사이의 기울기는 $F$의 현의 기울기이므로 절댓값이 $\Lambda$ 이하이고, 따라서 $\Lambda$는 $[\alpha, \beta]$에서의 $G_{m,N}$의 립시츠 상수이다. $G_{m,N}$은 국소 립시츠이다.

$F'$은 $[\alpha, \beta]$에서 연속이므로 [[continuous-on-closed-interval-is-uniformly-continuous|고르게 연속]]이다. 이웃한 두 점 사이의 현의 기울기는 [[mean-value-theorem|평균값 정리]]에 의해 그 사이의 한 점에서의 $F'$의 값이고 두 점의 거리는 $(\beta - \alpha)/N$ 이하이다. 따라서 거리가 $(\beta - \alpha)/N$ 이하인 점에서의 $F'$의 값의 차가 모두 $\omega$ 이하이면, $F - G_{m,N}$은 조각마다 도함수의 절댓값이 $\omega$ 이하이다. 조각마다 평균값 정리를 써서 더하면 $\omega$는 $[\alpha, \beta]$에서의 $F - G_{m,N}$의 립시츠 상수이다. $N$이 크면 $\omega$를 얼마든지 작게 잡을 수 있다. 그러므로
$$
\begin{aligned}
&\ell_m = \\
&\ \frac{1}{m\bigl(1 + \max_{1 \le i \le m} \operatorname{TV}(f_i)\bigr)}
\end{aligned}
$$
이 $[\alpha, \beta]$에서의 $F - G_{m,N}$의 립시츠 상수가 되는 자연수 $N$이 있다. 그 가운데 가장 작은 $N$을 잡아 $P_m = P_{m,N}$, $F_m = G_{m,N}$으로 둔다.

**③ 근사해와 그 거리.** $f_m$은 $P_m$-계단함수이고 $F_m$은 $P_m$의 이웃한 점 사이에서 일차식이므로, [[front-tracking|파면 추적]]의 (2)에 의해 초깃값이 $f_m$인 $F_m$의 파면 추적 해 $u_m$이 $E_\infty$에서 하나 정해진다. 값은 $P_m \subseteq [\alpha, \beta]$에 든다. $m \le m'$이라 하자. $F_{m'} - F_m$은 $[\alpha, \beta]$에서 $\ell_{m'} + \ell_m$을 립시츠 상수로 갖고
$$
\begin{aligned}
&\ell_m\operatorname{TV}(f_m) \le \frac{1}{m}, \\
&\ell_{m'}\operatorname{TV}(f_m) \le \frac{1}{m'} \le \frac{1}{m}
\end{aligned}
$$
이다. 둘째 줄은 $\ell_{m'}$의 분모의 최댓값에 $\operatorname{TV}(f_m)$이 들어 있기 때문이다. [[stability-with-respect-to-the-flux|유량에 대한 안정성]]의 (1)을 $u_{m'}$과 $F_{m'}$, $u_m$과 $F_m$에 쓰면 모든 $R > 0$과 $t \ge 0$에서
$$
\begin{aligned}
&\int_{-R}^{R} |u_{m'} - u_m|(x, t)\,dx \\
&\ \le \int_{-R - \Lambda t}^{R + \Lambda t} |f_{m'} - f_m| + \frac{2t}{m}
\end{aligned}
$$
이다. 이 부등식을 **거리 어림**이라 하자. ①에 의해 $\int |f_{m'} - f_m| \le \int |f_{m'} - f| + \int |f - f_m|$은 $m \to \infty$일 때 작아진다.

**④ 가두는 두 해.** $b > 0$이라 하고
$$
\begin{aligned}
f_m^b(x) &= \max_{|z| \le b} f_m(x + z), \\
f_{m,b}(x) &= \min_{|z| \le b} f_m(x + z)
\end{aligned}
$$
로 둔다. $f_m$의 값은 유한 개이므로 최댓값과 최솟값이 있다. $f_m$이 구간 $[p_i, p_{i+1})$들에서 상수라 하면(양 끝의 두 구간은 한쪽이 무한하다), $f_m^b(x)$와 $f_{m,b}(x)$는 $[x - b, x + b]$와 만나는 구간들만으로 정해진다. $[p_i, p_{i+1})$이 만난다는 것은 $p_i \le x + b$이고 $x - b < p_{i+1}$이라는 것이다. 이 조건의 참·거짓은 $x$가 $p_i - b$와 $p_{i+1} + b$를 지날 때만 바뀌고, 그 점에서의 상태는 바로 오른쪽의 상태와 같다. 그러므로 $f_m^b$와 $f_{m,b}$도 오른쪽에서 연속인 계단이고 값이 $P_m$에 드는 $P_m$-계단함수이다. 초깃값이 이 둘인 $F_m$의 파면 추적 해를 차례로 $U_m$, $L_m$이라 하자.

$|z| \le b$이면 [[entropy-solution|엔트로피 짝과 엔트로피 해]]의 (6)의 (i)에 의해 $(x, t)$에서의 값이 $u_m(x + z, t)$인 함수는 초깃값이 $f_m(x + z)$인 $F_m$의 엔트로피 해이다. $f_{m,b}(x) \le f_m(x + z) \le f_m^b(x)$이므로 [[l1-contraction-for-entropy-solutions|엔트로피 해의 L¹ 축소와 유일성]]의 (3)에 의해 거의 $L_m(x, t) \le u_m(x + z, t) \le U_m(x, t)$이다. 시각 $t$를 정하면 세 함수는 $x$의 오른쪽에서 연속인 계단이다. 어느 점에서 부등식이 깨지면 그 오른쪽의 한 구간에서도 일정한 크기로 깨져 적분이 양수가 된다. 그러므로 모든 $x$, 모든 $t \ge 0$, $|z| \le b$인 모든 $z$에서
$$
\begin{aligned}
L_m(x, t) &\le u_m(x + z, t) \\
&\le U_m(x, t)
\end{aligned}
$$
이다. 이것을 **가두기**라 하자. 또 L¹ 축소의 (1)에 의해, $R > 0$과 $t \ge 0$에서
$$
\begin{aligned}
&\int_{-R}^{R} (U_m - L_m)(x, t)\,dx \\
&\quad \le \int_{-R - \Lambda t}^{R + \Lambda t} (f_m^b - f_{m,b})
\end{aligned}
$$
이다. 이것을 **간격 어림**이라 하자.

*직사각형에서의 오르내림.* $a > 0$, $\tau \ge 0$, $a + \Lambda\tau < b$이고 $s \ge 0$이며 $I = [c, c + a]$라 하자. 모든 $x \in I$와 모든 $(y, r) \in I \times [s, s + \tau]$에서
$$
\begin{aligned}
L_m(x, s) &\le u_m(y, r) \\
&\le U_m(x, s)
\end{aligned}
$$
임을 보인다. $\kappa = r - s \le \tau$라 하고 $a + \eta + \Lambda\tau \le b$인 $\eta > 0$을 잡는다. $y'$이 $[y - \Lambda\kappa, y + \eta + \Lambda\kappa]$의 점이면 $|y' - x| \le a + \eta + \Lambda\tau \le b$이므로 가두기에 의해 $u_m(y', s) \le U_m(x, s)$이다. 따라서 엔트로피 해의 최대 원리와 변동의 (1)의 (ii)를 시각 $s$와 $r$, 구간 $[y, y + \eta]$, $M = U_m(x, s)$로 쓰면 $\int_y^{y + \eta} (u_m(\cdot, r) - M)^+ = 0$이다. $u_m(\cdot, r)$은 $y$에서 오른쪽에서 연속이므로 $u_m(y, r) \le M$이다. 아래의 부등식도 같다.

그러므로 $I \times [s, s + \tau]$에서의 $u_m$의 상한과 하한의 차는 모든 $x \in I$에서 $(U_m - L_m)(x, s)$ 이하이고, 평균을 잡으면
$$
\frac{1}{a}\int_I (U_m - L_m)(x, s)\,dx
$$
이하이다.

*합.* $R > 0$, $0 \le s_0 < t_1$이라 하고 $R' = R + \Lambda t_1$로 둔다. $[-R, R]$을 너비 $a$인 칸으로, $[s_0, t_1]$을 너비 $\tau$인 칸으로 등분하되 $a + \Lambda\tau < b$가 되게 한다. 시각의 칸의 시작점을 $s_1', s_2', \dots$이라 하면, $[-R, R] \times [s_0, t_1]$의 이 분할에서 $u_m$의 상합과 하합의 차는
$$
\begin{aligned}
&\sum_j \tau\int_{-R}^{R} (U_m - L_m)(x, s_j')\,dx \\
&\quad \le (t_1 - s_0) \\
&\qquad \cdot \int_{-R'}^{R'} (f_m^b - f_{m,b})
\end{aligned}
$$
이하이다. 간격 어림과 $s_j' \le t_1$을 썼다. 이것을 **직사각형의 합**이라 하자. 시각 하나 $t \in [0, t_1]$에서 $[-R, R]$의 같은 분할로 잰 $u_m(\cdot, t)$의 상합과 하합의 차도, 직사각형의 어림을 $\tau = 0$으로 쓰면
$$
\int_{-R'}^{R'} (f_m^b - f_{m,b})
$$
이하이다. 이것을 **단면의 합**이라 하자. 두 분할은 $m$에 따르지 않는다.

**⑤ 처음의 간격은 작다.** $R' > 0$과 $\varepsilon > 0$에 대하여, $b > 0$과 $m_0$이 있어 $m \ge m_0$이면 $\int_{-R'}^{R'} (f_m^b - f_{m,b}) \le \varepsilon$임을 보인다. $R'$을 키워 자연수라 해도 된다. $f$는 $[-R' - 1, R' + 1]$에서 적분가능하므로, 자연수 $q$가 있어 이 구간을 너비 $w = 1/q$인 칸으로 나눈 분할에서 $f$의 상합과 하합의 차가 $\varepsilon/3$보다 작다. $b = w/2$로 두고 $m_0 \ge R' + 1$을 $2^{-m_0} \le w/2$가 되게 잡는다. $m \ge m_0$이라 하자.

$x \in [-R', R']$이 칸 $Q_i$에 든다고 하자. $b$와 $w$의 크기에서 $|z| \le b$이면 $|x + z| \le R' + \frac{1}{2} < m$이므로 $f_m(x + z) = f(y)$이고, $y$는 $x + z$가 든 너비 $2^{-m}$의 칸의 왼쪽 끝이다. 곧
$$
\begin{aligned}
x - w &\le x - b - 2^{-m} < y \\
&\le x + b < x + w
\end{aligned}
$$
이므로 $y$는 $Q_i$이거나 그 양옆의 칸에 든다. $w \le 1$이므로 이 칸들은 $[-R' - 1, R' + 1]$ 안에 있다. $Q_i$에서의 $f$의 상한과 하한의 차를 $o_i$라 하면, 이웃한 칸은 끝점을 함께 가지므로
$$
\begin{aligned}
&f_m^b(x) - f_{m,b}(x) \\
&\quad \le o_{i-1} + o_i + o_{i+1}
\end{aligned}
$$
이다. 적분하여 더하면 $\int_{-R'}^{R'} (f_m^b - f_{m,b}) \le 3\sum_i w\,o_i < \varepsilon$이다.

**⑥ 극한 함수.** $t > 0$과 실수 $x$, 자연수 $j$에 대하여
$$
\begin{aligned}
&A_j(x, t) = \\
&\ \lim_{m \to \infty} 2^{j-1}\int_{x - 2^{-j}}^{x + 2^{-j}} u_m(y, t)\,dy
\end{aligned}
$$
로 둔다. 거리 어림에 의해 $m$번째 항이 이 적분인 수열은 코시 수열이므로 극한이 있다. $t > 0$이면 [[limit-superior-and-inferior|상극한]]으로 $u(x, t) = \limsup_{j \to \infty} A_j(x, t)$, $t = 0$이면 $u(x, 0) = f(x)$로 정한다. 평균과 극한은 $[\alpha, \beta]$를 벗어나지 않으므로 $u$의 값은 모두 $[\alpha, \beta]$에 든다.

*시각 하나에서.* $t > 0$과 자연수 $R$을 정하고 [[limits-of-uniformly-integrable-functions|고르게 적분가능한 함수열의 극한]]을 $n = 1$, $K = [-R - 1, R + 1]$과 함수열 $u_m(\cdot, t)$에 쓴다. $M = |\alpha| + |\beta| + 1$로 두면 모든 값은 $[-M, M]$에 든다. 조건 (가)는 거리 어림에서, 조건 (나)는 단면의 합과 ⑤에서 나온다. $|x| \le R$이면 $x$에서 거리가 $2^{-j}$ 이하인 점은 모두 $K$에 들므로 그 항목이 정하는 극한 함수의 값이 $u(x, t)$이다. 그러므로 $u(\cdot, t)$는 $[-R, R]$에서 적분가능하고
$$
\int_{-R}^{R} |u_m(x, t) - u(x, t)|\,dx \to 0
$$
이며, $[c, d] \subseteq [-R, R]$이고 $c < x < d$이면
$$
\begin{aligned}
&\limsup_{m \to \infty}\,\inf_{[c, d]} u_m(\cdot, t) \\
&\ \le u(x, t) \\
&\ \le \liminf_{m \to \infty}\,\sup_{[c, d]} u_m(\cdot, t)
\end{aligned}
$$
이다. 이것을 **단면의 값의 범위**라 하자. $t = 0$에서는 ①이 $\int_{-R}^{R} |u_m(x, 0) - u(x, 0)|\,dx \to 0$을 준다.

*두 변수의 함수로.* $G_\infty$에 포함되는 비퇴화 닫힌 상자는 모두 어떤 $K = [-R, R] \times [s_0, t_1]$에 포함된다. 여기서 $R$은 자연수이고 $0 < s_0 < t_1$이다. 이 $K$에서 $n = 2$로 같은 항목의 (3)을 함수열 $u_m$과 $v = u$에 쓴다. $u_m \in \mathfrak{B}_\infty$이므로 $u_m$은 $K$에서 적분가능하다. 조건 (가): $S = [c, d] \times [r, r']$이면 시각에 이어지는 유계함수의 (2)의 (iii)에 의해
$$
\begin{aligned}
&\Bigl|\int_S u_{m'} - \int_S u_m\Bigr| \\
&\ \le \int_r^{r'} \int_c^d |u_{m'} - u_m|\,dx\,dt
\end{aligned}
$$
이고 오른쪽은 거리 어림에 의해 $m \to \infty$일 때 작아진다. 조건 (나)는 직사각형의 합과 ⑤에서 나온다. $(x, t)$가 $S$의 내부의 점이면 $c < x < d$, $r < t < r'$이고
$$
\begin{aligned}
&\inf_S u_m \le \inf_{[c, d]} u_m(\cdot, t), \\
&\sup_{[c, d]} u_m(\cdot, t) \le \sup_S u_m
\end{aligned}
$$
이므로 단면의 값의 범위에서 그 항목의 (2)의 부등식이 $u$에 대하여 나온다. 따라서 $u$는 $K$에서 적분가능하고 $\int_K |u_m - u| \to 0$이다.

**⑦ 극한은 엔트로피 해이다.** 거리 어림에서 $m' \to \infty$로 보내면 ⑥과 ①에 의해, 모든 $m$과 $R > 0$, $t \ge 0$에서
$$
\begin{aligned}
&\int_{-R}^{R} |u - u_m|(x, t)\,dx \\
&\quad \le \int_{-R - \Lambda t}^{R + \Lambda t} |f - f_m| + \frac{2t}{m}
\end{aligned}
$$
이다. $0 \le t \le T'$이면 오른쪽은 $\int_{-R - \Lambda T'}^{R + \Lambda T'} |f - f_m| + 2T'/m$ 이하이고 $m \to \infty$일 때 $0$으로 간다. ⑥에 의해 $u$는 시각에 이어지는 유계함수의 조건 (가)와 (나)를 만족하므로 그 항목의 (7)에 의해 $u \in \mathfrak{B}_\infty$이다.

⑥의 $M$에 대하여 $|u_m| \le M$, $|u| \le M$이다. $F_m$과 $F$는 $[\alpha, \beta]$ 밖에서 같고 $\alpha$에서도 같으므로 $[\alpha, \beta]$에서 $|F_m - F| \le \ell_m(\beta - \alpha)$이다. $\ell_m \le \frac{1}{m}$이므로 $\sup_{|s| \le M} |F_m(s) - F(s)| \to 0$이다. ⑥에 의해 $G_\infty$에 포함되는 모든 비퇴화 닫힌 상자에서 $|u_m - u|$의 적분이 $0$으로 간다. 엔트로피 짝과 엔트로피 해의 (10)에 의해 $u$는 $F$의 엔트로피 해이고, 정의에 의해 $u(\cdot, 0) = f$이다. 이것으로 (1)이 증명되었다.

**(2).** $E_\infty$ 위의 엔트로피 해를 $E_T$로 제한한 것은 $E_T$ 위의 엔트로피 해이므로 L¹ 축소의 (2)에서 나온다.

**(3).** $u$의 값이 $[\alpha, \beta]$에 들므로 엔트로피 짝과 엔트로피 해의 (7)에서 나온다.

**(4).** $v$의 값은 $P \subseteq [\alpha, \beta]$에 들고 $\operatorname{TV}(g) < \infty$이다. 유량에 대한 안정성의 (1)을 $u$, $F$와 $v$, $G$에 쓴다.

**(5).** 엔트로피 짝과 엔트로피 해의 (6)의 (i)에 의해 $(x, t)$에서의 값이 $u(x, t + s_0)$인 함수는 초깃값이 $u(\cdot, s_0)$인 엔트로피 해이고, L¹ 축소의 (2)를 쓴다.
:::

## 예시와 반례

:::example[전변동이 무한한 초깃값]
$F(s) = \frac{1}{2}s^2$이고 $0 < x \le 1$이면 $f(x) = \sin\frac{1}{x}$, 나머지에서 $0$이라 합시다. $f$는 $[-1, 1]$에 값을 갖고 불연속점이 $0$과 $1$뿐이므로 상자마다 적분가능하지만, $0$의 오른쪽에서 $1$과 $-1$ 사이를 한없이 오가므로 전변동은 $\infty$입니다. 이 정리는 이런 초깃값에도 해를 줍니다. 계단 $f_m$의 전변동은 $m$마다 유한하지만 $m$이 커지면 한없이 커집니다. 증명의 ②가 꺾은선의 촘촘함을 $f_m$을 본 뒤에 정하는 까닭입니다.
:::

:::example[유량함수가 값의 범위 밖에서 급히 자라도 된다]
$F(s) = e^{s^2}$이고 $f$의 값이 $[0, 1]$에 든다고 합시다. $F'(s) = 2se^{s^2}$은 직선 전체에서는 유계가 아니지만 $[0, 1]$에서는 $2e$ 이하입니다. 해의 값도 $[0, 1]$에 남으므로 $\Lambda = 2e$로 충분하고, 신호는 이보다 빨리 가지 않습니다. $F$를 $[0, 1]$ 밖에서 마음대로 바꾸어도 (3)에 의해 해는 그대로입니다.
:::

:::counterexample[초깃값이 적분가능하지 않으면 이 부류에는 해가 없다]
$f(x)$가 유리수에서 $1$, 무리수에서 $0$이면 $f$는 유계이지만 어느 닫힌구간에서도 리만 적분가능하지 않습니다. 엔트로피 해 $u$는 정의에 의해 모든 시각의 단면이 상자마다 적분가능하고 $u(\cdot, 0) = f$여야 하므로, $F$가 무엇이든 초깃값이 $f$인 엔트로피 해는 없습니다. 거의 모든 곳의 값만 보는 적분 이론에서라면 이 $f$는 $0$과 같은 초깃값으로 다루어집니다.
:::

## 확인 질문

:::check[$f$가 상수 $k$이면 증명의 근사해와 극한은 무엇인가?]
$\alpha < k < \beta$라 합시다. $f_m$은 $[-m, m)$에서 $k$이고 밖에서 $\alpha$이므로 상수가 아닙니다. 그러나 $[-R, R]$에 바깥의 도약이 영향을 주려면 $R + \Lambda t \ge m$이어야 합니다. $m$이 크면 $[-R, R]$에서 $u_m(\cdot, t) = k$이고 극한은 상수 $k$입니다.
:::

:::check[극한을 정할 때 $u_m(x, t)$의 상극한을 곧바로 쓰지 않은 까닭은 무엇인가?]
$u_m$은 적분의 뜻으로만 수렴하므로 점마다의 상극한이 적분의 극한과 다를 수 있습니다. 예를 들어 너비가 $0$으로 가는 높이 $1$의 칸이 $[0, 1]$을 되풀이해 훑으면 적분은 $0$으로 가지만 점마다의 상극한은 $1$입니다. 평균은 적분이므로 먼저 $m$에 대한 극한을 잡을 수 있습니다.
:::
